"""The watch: brings back thermostats that lost their state and repairs ones that do not heat.

Two things go wrong without anyone noticing. After a restart a thermostat can come back switched off,
and the plan only sets presets. And a Versatile Thermostat can ask for heat while the thermostat it
drives (the valve) does not follow. The first is switched on again, the second off and on once.
"""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from datetime import datetime, timedelta
import logging
from typing import TYPE_CHECKING, Any

from homeassistant.components.climate import DOMAIN as CLIMATE_DOMAIN, SERVICE_SET_HVAC_MODE
from homeassistant.const import ATTR_ENTITY_ID
from homeassistant.core import Event, EventStateChangedData, State, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import (
    area_registry as ar,
    device_registry as dr,
    entity_registry as er,
    issue_registry as ir,
)
from homeassistant.helpers.event import async_call_later, async_track_state_change_event
from homeassistant.util import dt as dt_util

from .const import (
    DOMAIN,
    EVENT_CLEARED,
    EVENT_FAILED,
    EVENT_REPAIRED,
    EVENT_RESTORED,
    FAULT_MINUTES,
    FORGET_HOURS,
    PRESET_NONE,
    REPAIR_OFF_SECONDS,
    REPAIR_SETTLE_SECONDS,
    RETRY_LONG_MINUTES,
    RETRY_MINUTES,
    RETRY_SHORT_COUNT,
)
from .health import Health, device_health, hysteresis
from .logic import (
    FAULT_OWN_SENSOR,
    FAULT_UNREACHABLE,
    HVAC_OFF,
    Fault,
    beneath,
    find_fault,
    held_off,
    rests,
    usable,
)

if TYPE_CHECKING:
    from .engine import ScheduleEngine

_LOGGER = logging.getLogger(__name__)

# Only reported: a device that cannot be reached cannot be switched, and one that closes because of
# its own sensor does so again after switching.
NOT_SWITCHED = (FAULT_UNREACHABLE, FAULT_OWN_SENSOR)


@dataclass(slots=True)
class ActiveFault:
    """A fault that is there now."""

    fault: Fault
    since: datetime
    confirmed: bool = False
    attempts: int = 0
    failed: bool = False

    def as_dict(self) -> dict[str, Any]:
        return {
            **self.fault.as_dict(),
            "since": self.since.isoformat(),
            "attempts": self.attempts,
        }


@dataclass(slots=True)
class Tries:
    """Repairs of a thermostat, kept after the fault is gone so a flapping one is not switched all the time."""

    count: int
    last: datetime


class HeatingWatch:
    """Watches the thermostats of all zones for the engine."""

    def __init__(self, engine: ScheduleEngine) -> None:
        self.engine = engine
        self.hass = engine.hass
        self.faults: dict[str, ActiveFault] = {}
        # Switched off by a restart, waiting to be switched on (window open, not allowed, or the call failed).
        self.lost: set[str] = set()
        self._tries: dict[str, Tries] = {}
        # Being switched off and on: its states say nothing.
        self._repairing: set[str] = set()
        self._back_since: dict[str, datetime] = {}
        self._started = dt_util.utcnow()
        self._timers: dict[str, Callable[[], None]] = {}
        self._beneath: set[str] = set()
        self._unsub_beneath: Callable[[], None] | None = None

    # ---------------------------------------------------------------- lifecycle

    async def async_ready(self) -> None:
        """Home Assistant has started and the thermostats had time to settle."""
        for entity_id in self._thermostats():
            await self.async_settled(entity_id)
        self._listen_beneath()

    @callback
    def async_stop(self) -> None:
        # A thermostat caught between off and on is remembered as on, so the next start brings it back.
        for unsub in self._timers.values():
            unsub()
        self._timers.clear()
        if self._unsub_beneath:
            self._unsub_beneath()
            self._unsub_beneath = None
        self._beneath = set()
        # The next start knows nothing of these faults and could not take the issues back.
        for entity_id in self.faults:
            ir.async_delete_issue(self.hass, DOMAIN, self._issue_id(entity_id))

    async def async_sync(self) -> None:
        """Zones or settings changed."""
        if not self.engine.ready:
            return
        known = set(self._thermostats())
        for entity_id in [e for e in self.faults if e not in known]:
            self._drop(entity_id)
        self.lost &= known
        for entity_id in known:
            if self.engine.store.record(entity_id).hvac_mode is None:
                await self.async_settled(entity_id)
            active = self.faults.get(entity_id)
            if active and active.confirmed and entity_id not in self._timers:
                self._schedule(entity_id, 1, self._due)
            elif entity_id in self.lost and entity_id not in self._timers:
                self._schedule(entity_id, 1, self.async_settled)
        self._listen_beneath()

    def _thermostats(self) -> list[str]:
        return [t for zone in self.engine.zones.values() for t in zone.thermostats]

    def _allowed(self, entity_id: str) -> bool:
        """Whether this thermostat may be switched."""
        zone = self.engine.zone_of(entity_id)
        return bool(zone and zone.enabled and self.engine.active and self.engine.settings.repair)

    @callback
    def _listen_beneath(self) -> None:
        ids: set[str] = set()
        for entity_id in self._thermostats():
            if (state := self.hass.states.get(entity_id)) is not None:
                ids.update(beneath(state))
        if ids == self._beneath:
            return
        if self._unsub_beneath:
            self._unsub_beneath()
            self._unsub_beneath = None
        self._beneath = ids
        if ids:
            self._unsub_beneath = async_track_state_change_event(
                self.hass, sorted(ids), self._on_beneath
            )

    @callback
    def _schedule(self, entity_id: str, seconds: float, action: Callable[[str], Any]) -> None:
        """One timer per thermostat."""
        self._cancel(entity_id)

        async def _run(_: datetime) -> None:
            self._timers.pop(entity_id, None)
            await action(entity_id)

        self._timers[entity_id] = async_call_later(self.hass, seconds, _run)

    @callback
    def _cancel(self, entity_id: str) -> None:
        if unsub := self._timers.pop(entity_id, None):
            unsub()

    # ------------------------------------------------------------ state changes

    @callback
    def async_changed(self, event: Event[EventStateChangedData], settling: bool) -> None:
        """A thermostat of a zone changed. ``settling``: it has only just come back."""
        entity_id = event.data["entity_id"]
        old, new = event.data["old_state"], event.data["new_state"]
        if not usable(new):
            self._drop(entity_id)
            return
        assert new is not None
        if not usable(old):
            self._back_since[entity_id] = dt_util.utcnow()
        elif (
            new.state == HVAC_OFF
            and old is not None
            and old.state != HVAC_OFF
            and event.context.user_id
        ):
            # Someone switched it off, also in the middle of a repair: that counts at once.
            self._repairing.discard(entity_id)
            self.lost.discard(entity_id)
            self._drop(entity_id)
            self._remember(entity_id, HVAC_OFF)
            return
        if not self.engine.ready or settling or entity_id in self._repairing:
            return
        if entity_id in self.lost:
            if new.state == HVAC_OFF:
                if not held_off(new) and entity_id not in self._timers:
                    self._schedule(entity_id, REPAIR_SETTLE_SECONDS, self.async_settled)
                return
            self.lost.discard(entity_id)
            self._cancel(entity_id)
        self._remember_state(entity_id, new)
        self._listen_beneath()
        self._evaluate(entity_id)

    @callback
    def _on_beneath(self, event: Event[EventStateChangedData]) -> None:
        changed = event.data["entity_id"]
        if not self.engine.ready:
            return
        for entity_id in self._thermostats():
            state = self.hass.states.get(entity_id)
            if state is not None and changed in beneath(state):
                before = self.faults.get(entity_id)
                self._evaluate(entity_id)
                if before is not self.faults.get(entity_id):
                    self.engine.async_notify()

    @callback
    def _remember_state(self, entity_id: str, state: State) -> None:
        # Off because of an open window or the like is not a choice to remember.
        if state.state != HVAC_OFF or not held_off(state):
            self._remember(entity_id, state.state)

    @callback
    def _remember(self, entity_id: str, mode: str) -> None:
        record = self.engine.store.record(entity_id)
        if record.hvac_mode != mode:
            record.hvac_mode = mode
            self.engine.store.async_schedule_runtime_save()

    # ----------------------------------------------------------- lost after restart

    async def async_settled(self, entity_id: str) -> None:
        """A thermostat is back and had time to settle: is it still in the mode it had before?"""
        state = self.hass.states.get(entity_id)
        if not usable(state) or entity_id in self._repairing:
            return
        assert state is not None
        mode = self.engine.store.record(entity_id).hvac_mode
        if self.engine.zone_of(entity_id) is None:
            self.lost.discard(entity_id)
            return
        if state.state != HVAC_OFF or mode in (None, HVAC_OFF):
            self.lost.discard(entity_id)
            self._remember_state(entity_id, state)
            self._evaluate(entity_id)
            return
        self.lost.add(entity_id)
        if held_off(state) or not self._allowed(entity_id):
            return  # Goes on once the window is closed, or switching is allowed again.
        if not await self._async_set_mode(entity_id, mode):
            self._schedule(entity_id, FAULT_MINUTES * 60, self.async_settled)
            return
        self.lost.discard(entity_id)
        _LOGGER.info("%s was off after a restart and is on again", entity_id)
        self._log(entity_id, EVENT_RESTORED)
        # The preset can be lost too; it then looks like a manual change that nobody made.
        since = self.engine.store.record(entity_id).manual_since
        back = self._back_since.get(entity_id, self._started) - timedelta(seconds=1)
        if state.attributes.get("preset_mode") == PRESET_NONE and (since is None or since >= back):
            await self.engine.async_resume(entity_id=entity_id)
        self.engine.async_notify()

    # --------------------------------------------------------------- not heating

    @callback
    def _evaluate(self, entity_id: str) -> None:
        if entity_id in self._repairing or entity_id in self.lost:
            return
        state = self.hass.states.get(entity_id)
        if not usable(state):
            return
        assert state is not None
        devices = beneath(state)
        fault = find_fault(
            state,
            [self.hass.states.get(e) for e in devices],
            {e: hysteresis(self.hass, e) for e in devices},
        )
        active = self.faults.get(entity_id)
        if fault is None:
            if active:
                self._cleared(entity_id, active)
        elif active:
            back = active.fault.reason in NOT_SWITCHED and fault.reason not in NOT_SWITCHED
            active.fault = fault
            if back:
                self._schedule(entity_id, FAULT_MINUTES * 60, self._due)
        else:
            now = dt_util.utcnow()
            tries = self._tries.get(entity_id)
            if tries and now - tries.last > timedelta(hours=FORGET_HOURS):
                del self._tries[entity_id]
            self.faults[entity_id] = ActiveFault(fault, now)
            self._schedule(entity_id, FAULT_MINUTES * 60, self._due)

    @callback
    def _cleared(self, entity_id: str, active: ActiveFault) -> None:
        if active.attempts:
            self._log(entity_id, EVENT_REPAIRED, active.fault)
        elif active.confirmed:
            self._log(entity_id, EVENT_CLEARED, active.fault)
        self._drop(entity_id)

    @callback
    def _drop(self, entity_id: str) -> None:
        if self.faults.pop(entity_id, None) is None:
            return
        # A thermostat caught between off and on still has to be switched on.
        if entity_id not in self._repairing:
            self._cancel(entity_id)
        ir.async_delete_issue(self.hass, DOMAIN, self._issue_id(entity_id))

    async def _due(self, entity_id: str) -> None:
        """The fault lasted long enough, a repair had time to work, or the next try is due."""
        self._evaluate(entity_id)
        if (active := self.faults.get(entity_id)) is None:
            self.engine.async_notify()
            return
        active.confirmed = True
        if active.fault.reason in NOT_SWITCHED:
            self._report(entity_id, active)
            self._schedule(entity_id, RETRY_MINUTES * 60, self._due)
            self.engine.async_notify()
            return
        if active.attempts and not active.failed:
            active.failed = True
            _LOGGER.warning("%s still does not heat after switching it off and on", entity_id)
            self._log(entity_id, EVENT_FAILED, active.fault)
        if active.failed:
            self._report(entity_id, active)
        if self._allowed(entity_id):
            wait = self._wait(entity_id)
            if wait > 0:
                self._schedule(entity_id, wait, self._due)
            else:
                await self._async_repair(entity_id, active)
        self.engine.async_notify()

    @callback
    def _report(self, entity_id: str, active: ActiveFault) -> None:
        """Create the repair issue, or bring its battery and radio values up to date."""
        health = self._health(active)
        fault = active.fault
        own = fault.reason == FAULT_OWN_SENSOR
        if own:
            key = "not_heating_own_sensor"
        elif health.battery_low:
            key = "not_heating_battery"
        elif health.radio_bad:
            key = "not_heating_radio"
        else:
            key = "not_heating"
        seen = dt_util.as_local(health.last_seen) if health.last_seen else None
        ir.async_create_issue(
            self.hass,
            DOMAIN,
            self._issue_id(entity_id),
            is_fixable=False,
            severity=ir.IssueSeverity.WARNING,
            translation_key=key,
            translation_placeholders={
                "name": self._name(entity_id),
                "entity_id": entity_id,
                "battery": f"{health.battery} %" if health.battery is not None else "?",
                "link": f"{health.link} / 255" if health.link is not None else "?",
                "last_seen": seen.strftime("%Y-%m-%d %H:%M") if seen else "?",
                **({"measured": f"{fault.got:g}", "target": f"{fault.want:g}"} if own else {}),
            },
        )

    def _health(self, active: ActiveFault) -> Health:
        return device_health(self.hass, active.fault.device) if active.fault.device else Health()

    def _wait(self, entity_id: str) -> float:
        """Seconds until the next repair is allowed."""
        if (tries := self._tries.get(entity_id)) is None:
            return 0
        minutes = RETRY_MINUTES if tries.count < RETRY_SHORT_COUNT else RETRY_LONG_MINUTES
        return (tries.last + timedelta(minutes=minutes) - dt_util.utcnow()).total_seconds()

    async def _async_repair(self, entity_id: str, active: ActiveFault) -> None:
        state = self.hass.states.get(entity_id)
        assert state is not None
        self._remember(entity_id, state.state)
        active.attempts += 1
        tries = self._tries.get(entity_id)
        self._tries[entity_id] = Tries(tries.count + 1 if tries else 1, dt_util.utcnow())
        _LOGGER.info("%s does not heat (%s), switching it off and on", entity_id, active.fault.reason)
        self._repairing.add(entity_id)
        if await self._async_set_mode(entity_id, HVAC_OFF):
            self._schedule(entity_id, REPAIR_OFF_SECONDS, self._async_switch_on)
        else:
            self._repairing.discard(entity_id)
            self._schedule(entity_id, FAULT_MINUTES * 60, self._due)

    async def _async_switch_on(self, entity_id: str) -> None:
        if entity_id not in self._repairing:
            return
        mode = self.engine.store.record(entity_id).hvac_mode
        if mode in (None, HVAC_OFF):
            self._repairing.discard(entity_id)
            return
        assert mode is not None
        if await self._async_set_mode(entity_id, mode):
            self._schedule(entity_id, REPAIR_SETTLE_SECONDS, self._async_repaired)
        else:
            self._schedule(entity_id, REPAIR_SETTLE_SECONDS, self._async_switch_on)

    async def _async_repaired(self, entity_id: str) -> None:
        self._repairing.discard(entity_id)
        if self.engine.zone_of(entity_id) is None:
            return
        state = self.hass.states.get(entity_id)
        if usable(state) and state is not None and state.state == HVAC_OFF:
            # Off again, for example by a window opened meanwhile.
            self._drop(entity_id)
            await self.async_settled(entity_id)
        else:
            if entity_id in self.faults:
                self._schedule(entity_id, FAULT_MINUTES * 60, self._due)
            self._evaluate(entity_id)
        self.engine.async_notify()

    # -------------------------------------------------------------------- helpers

    async def _async_set_mode(self, entity_id: str, mode: str) -> bool:
        try:
            await self.hass.services.async_call(
                CLIMATE_DOMAIN,
                SERVICE_SET_HVAC_MODE,
                {ATTR_ENTITY_ID: entity_id, "hvac_mode": mode},
                blocking=True,
            )
        except (HomeAssistantError, ValueError) as err:
            _LOGGER.warning("Could not switch %s to %s: %s", entity_id, mode, err)
            return False
        return True

    @callback
    def _log(self, entity_id: str, kind: str, fault: Fault | None = None) -> None:
        self.engine.store.add_event(
            {
                "time": dt_util.utcnow().isoformat(),
                "entity_id": entity_id,
                "kind": kind,
                **(fault.as_dict() if fault else {}),
            }
        )

    @staticmethod
    def _issue_id(entity_id: str) -> str:
        return f"not_heating_{entity_id}"

    def _name(self, entity_id: str) -> str:
        """The room, as thermostats are often all called the same."""
        if entry := er.async_get(self.hass).async_get(entity_id):
            area_id = entry.area_id
            if area_id is None and entry.device_id:
                device = dr.async_get(self.hass).async_get(entry.device_id)
                area_id = device.area_id if device else None
            if area_id and (area := ar.async_get(self.hass).async_get_area(area_id)):
                return area.name
        state = self.hass.states.get(entity_id)
        return state.name if state else entity_id

    def status(self, entity_id: str) -> dict[str, Any] | None:
        """The fault to show, once it lasted long enough."""
        if entity_id in self.lost:
            state = self.hass.states.get(entity_id)
            if state is not None and rests(state):
                return None
            return {"reason": "lost", "want": None, "got": None, "since": None, "attempts": 0}
        active = self.faults.get(entity_id)
        if active is None or not active.confirmed:
            return None
        return {**active.as_dict(), "health": self._health(active).as_dict()}

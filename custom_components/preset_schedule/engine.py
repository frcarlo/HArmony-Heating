"""The scheduler: works out what each zone wants and sets the thermostats."""

from __future__ import annotations

import asyncio
from collections.abc import Callable, Iterable
from datetime import datetime, timedelta
import logging
from typing import Any

from homeassistant.components.climate import (
    DOMAIN as CLIMATE_DOMAIN,
    SERVICE_SET_PRESET_MODE,
    SERVICE_SET_TEMPERATURE,
)
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import (
    ATTR_ENTITY_ID,
    EVENT_HOMEASSISTANT_STARTED,
    STATE_HOME,
    STATE_UNAVAILABLE,
    STATE_UNKNOWN,
)
from homeassistant.core import Event, EventStateChangedData, HomeAssistant, State, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.event import (
    async_call_later,
    async_track_point_in_time,
    async_track_state_change_event,
)
from homeassistant.util import dt as dt_util, slugify

from .const import (
    DOMAIN,
    PRESENCE_AUTO,
    PRESENCE_AWAY,
    PRESENCE_HOME,
    PRESET_NONE,
    PRESET_UNSET,
    REJOIN_SECONDS,
    REPORT_SECONDS,
    REPORT_TRIES,
    RETURN_DELAY_SECONDS,
    SETTLE_SECONDS,
    SIGNAL_UPDATED,
)
from .logic import (
    HOLD_OFF,
    HOLD_UNAVAILABLE,
    Decision,
    beneath,
    decide,
    desired_preset,
    manual_until,
    usable,
)
from .models import (
    Boost,
    Settings,
    Zone,
    next_boundary,
    schedule_helper_to_intervals,
    week_from_intervals,
)
from .store import ScheduleStore
from .virtual import ROUNDING, Pending, fit, is_virtual, same, target
from .watch import HeatingWatch

_LOGGER = logging.getLogger(__name__)

ATTR_PRESET_MODE = "preset_mode"


def preset_of(state: State | None) -> str | None:
    """The preset a thermostat reports, or None while it is unavailable or not ready."""
    if state is None or state.state in (STATE_UNAVAILABLE, STATE_UNKNOWN):
        return None
    if state.attributes.get("is_ready") is False:
        return None
    return state.attributes.get(ATTR_PRESET_MODE)


class ScheduleEngine:
    """Owns the plans and drives the thermostats."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry, store: ScheduleStore) -> None:
        self.hass = hass
        self.entry = entry
        self.store = store
        self.away = False
        # Device registry id of the integration's own device; zone devices hang off it.
        self.hub_device_id: str | None = None
        # Set once Home Assistant has started and the thermostats had time to settle.
        self.ready = False
        # Dry run: what would have been set while control is off.
        self.would_set: dict[str, str] = {}
        self.watch = HeatingWatch(self)
        self._last_desired: dict[str, str] = {}
        self._lock = asyncio.Lock()
        self._unsub_listeners: list[Callable[[], None]] = []
        self._unsub_tick: Callable[[], None] | None = None
        self._unsub_away: Callable[[], None] | None = None
        self._unsub_start: Callable[[], None] | None = None
        self._manual_timers: dict[str, Callable[[], None]] = {}
        self._return_timers: dict[str, Callable[[], None]] = {}
        # Thermostats without presets: temperatures on their way, and ones just switched on.
        self._pending: dict[str, Pending] = {}
        self._rejoin_timers: dict[str, Callable[[], None]] = {}
        # Entity platforms add a new zone's entities through these.
        self._zone_adders: list[Callable[[list[Zone]], None]] = []

    # ------------------------------------------------------------- accessors

    @property
    def zones(self) -> dict[str, Zone]:
        return self.store.zones

    @property
    def settings(self) -> Settings:
        return self.store.settings

    @property
    def boost(self) -> Boost:
        return self.store.boost

    @property
    def active(self) -> bool:
        return self.store.active

    def zone_of(self, entity_id: str) -> Zone | None:
        for zone in self.zones.values():
            if entity_id in zone.thermostats:
                return zone
        return None

    def desired(self, zone: Zone, now: datetime | None = None) -> str:
        return desired_preset(
            zone, self.boost, now or dt_util.now(), self.away, self.settings.away_preset
        )

    def next_change(self, zone: Zone) -> tuple[datetime, str] | None:
        """When the zone's wanted preset next changes, and to what."""
        now = dt_util.now()
        current = self.desired(zone, now)
        moment = now
        for _ in range(64):
            moment = next_boundary(zone, self.boost, moment)
            if moment is None:
                return None
            preset = self.desired(zone, moment)
            if preset != current:
                return moment, preset
        return None

    # -------------------------------------------------------------- lifecycle

    async def async_start(self) -> None:
        self._listen()
        self._update_presence(initial=True)
        self._last_desired = {zone.id: self.desired(zone) for zone in self.zones.values()}
        self._schedule_tick()
        now = dt_util.now()
        for zone in self.zones.values():
            for entity_id in zone.thermostats:
                self._track_manual(entity_id, self.current(entity_id), now)
        if self.hass.is_running:
            self._unsub_start = async_call_later(self.hass, SETTLE_SECONDS, self._on_ready)
        else:

            @callback
            def _started(_: Event) -> None:
                self._unsub_start = async_call_later(
                    self.hass, self.settings.start_delay_seconds, self._on_ready
                )

            self._unsub_start = self.hass.bus.async_listen_once(
                EVENT_HOMEASSISTANT_STARTED, _started
            )

    @callback
    def async_stop(self) -> None:
        for unsub in self._unsub_listeners:
            unsub()
        self._unsub_listeners.clear()
        for unsub in (self._unsub_tick, self._unsub_away, self._unsub_start):
            if unsub:
                unsub()
        self._unsub_tick = self._unsub_away = self._unsub_start = None
        for entity_id in list(self._pending):
            self._forget_pending(entity_id)
        for timers in (self._manual_timers, self._return_timers, self._rejoin_timers):
            for unsub in timers.values():
                unsub()
            timers.clear()
        self.watch.async_stop()

    async def _on_ready(self, _: Any = None) -> None:
        self._unsub_start = None
        self.ready = True
        _LOGGER.debug("Scheduler ready, syncing all zones")
        await self.async_sync()
        await self.watch.async_ready()
        self.async_notify()

    def _listen(self) -> None:
        for unsub in self._unsub_listeners:
            unsub()
        self._unsub_listeners.clear()
        thermostats = sorted({t for zone in self.zones.values() for t in zone.thermostats})
        if thermostats:
            self._unsub_listeners.append(
                async_track_state_change_event(self.hass, thermostats, self._on_thermostat)
            )
        if self.settings.persons:
            self._unsub_listeners.append(
                async_track_state_change_event(
                    self.hass, self.settings.persons, self._on_person
                )
            )

    @callback
    def async_notify(self) -> None:
        async_dispatcher_send(self.hass, SIGNAL_UPDATED)

    # ------------------------------------------------------- zone entities

    @callback
    def register_zone_adder(self, adder: Callable[[list[Zone]], None]) -> Callable[[], None]:
        """Let a platform add entities for zones created later."""
        self._zone_adders.append(adder)
        return lambda: self._zone_adders.remove(adder)

    def _zone_device(self, zone_id: str) -> dr.DeviceEntry | None:
        return dr.async_get(self.hass).async_get_device_by_identifier(
            (DOMAIN, f"{self.entry.entry_id}_{zone_id}"), self.entry.entry_id
        )

    @callback
    def _zones_added(self, zones: list[Zone]) -> None:
        for adder in list(self._zone_adders):
            adder(zones)

    @callback
    def _zone_renamed(self, zone: Zone) -> None:
        if (device := self._zone_device(zone.id)) is not None:
            dr.async_get(self.hass).async_update_device(device.id, name=zone.name)

    @callback
    def _zone_removed(self, zone_id: str) -> None:
        """Removing the zone's device removes its entities too."""
        if (device := self._zone_device(zone_id)) is not None:
            dr.async_get(self.hass).async_update_device(
                device.id, remove_config_entry_id=self.entry.entry_id
            )

    # ------------------------------------------------------------ thermostats

    @callback
    def _on_thermostat(self, event: Event[EventStateChangedData]) -> None:
        entity_id = event.data["entity_id"]
        old = preset_of(event.data["old_state"])
        new = preset_of(event.data["new_state"])
        now = dt_util.now()
        if is_virtual(event.data["new_state"]):
            old, new = self._on_virtual(event)
        if not usable(event.data["new_state"]):
            new = None
            if unsub := self._return_timers.pop(entity_id, None):
                unsub()
        elif not usable(event.data["old_state"]):
            # Back after being unavailable (or after VTherm got ready).
            self._schedule_return(entity_id)
        if new is not None and new != old:
            self._track_manual(entity_id, new, now)
        self.watch.async_changed(event, settling=entity_id in self._return_timers)
        self.async_notify()

    # ------------------------------------------------ thermostats without presets

    def current(self, entity_id: str) -> str | None:
        """The preset a thermostat is on; for one without presets, what its temperature stands for."""
        state = self.hass.states.get(entity_id)
        return self._virtual_preset(entity_id, state) if is_virtual(state) else preset_of(state)

    def _virtual_preset(self, entity_id: str, state: State | None) -> str | None:
        if (temperature := target(state)) is None:
            return None
        record = self.store.record(entity_id)
        if entity_id in self._rejoin_timers or record.temperature is None or record.last_applied is None:
            return PRESET_UNSET
        # A temperature on its way: what the thermostat reports until then is not a manual change.
        if entity_id in self._pending or same(temperature, record.temperature):
            return record.last_applied
        return PRESET_NONE

    @callback
    def _on_virtual(self, event: Event[EventStateChangedData]) -> tuple[str | None, str | None]:
        """A thermostat without presets changed: its preset before (None: look again) and now."""
        entity_id = event.data["entity_id"]
        old, new = event.data["old_state"], event.data["new_state"]
        temperature = target(new)
        if temperature is None:
            # Switched off: nothing to follow, and a manual temperature is over.
            self._forget_virtual(entity_id)
            self._clear_manual(entity_id)
            return None, None
        if usable(old) and target(old) is None:
            self._schedule_rejoin(entity_id)
        pending = self._pending.get(entity_id)
        if pending and same(temperature, self.store.record(entity_id).wanted):
            pending.taken = True
        elif (
            pending
            and event.context.user_id
            and (pending.taken or not same(temperature, pending.before))
        ):
            # Someone chose another temperature right after the plan set one.
            self._forget_pending(entity_id)
        return None, self._virtual_preset(entity_id, new)

    @callback
    def _schedule_rejoin(self, entity_id: str) -> None:
        """Switched on: it may restore an old temperature first, then it gets the plan's."""
        if unsub := self._rejoin_timers.pop(entity_id, None):
            unsub()

        async def _rejoin(_: datetime) -> None:
            self._rejoin_timers.pop(entity_id, None)
            self.store.record(entity_id).temperature = None
            await self.async_apply(entities=[entity_id])

        self._rejoin_timers[entity_id] = async_call_later(self.hass, REJOIN_SECONDS, _rejoin)

    @callback
    def _forget_pending(self, entity_id: str) -> None:
        if pending := self._pending.pop(entity_id, None):
            pending.unsub()

    @callback
    def _forget_virtual(self, entity_id: str) -> None:
        self._forget_pending(entity_id)
        if unsub := self._rejoin_timers.pop(entity_id, None):
            unsub()

    def _temperature(self, zone: Zone, preset: str, state: State) -> float:
        return fit(zone.temperatures.get(preset, self.settings.temperatures[preset]), state)

    async def _async_set_virtual(self, entity_id: str, zone: Zone, preset: str) -> None:
        state = self.hass.states.get(entity_id)
        if state is None or (before := target(state)) is None:
            return
        record = self.store.record(entity_id)
        previous = (record.last_applied, record.wanted, record.temperature, record.manual_since)
        wanted = self._temperature(zone, preset, state)
        self._forget_virtual(entity_id)
        self._clear_manual(entity_id)
        record.last_applied, record.wanted, record.temperature = preset, wanted, wanted
        self.store.async_schedule_runtime_save()
        if same(before, wanted):
            return
        if not await self._async_send(entity_id, wanted, before):
            self._forget_pending(entity_id)
            record.last_applied, record.wanted, record.temperature, record.manual_since = previous
            until = manual_until(record, self.settings.manual_minutes)
            if until is not None and until > dt_util.now():
                self._schedule_manual(entity_id)

    async def _async_send(self, entity_id: str, temperature: float, before: float, tries: int = 1) -> bool:
        async def _reported(_: datetime) -> None:
            await self._async_reported(entity_id)

        self._pending[entity_id] = Pending(
            before, async_call_later(self.hass, REPORT_SECONDS, _reported), tries
        )
        _LOGGER.debug("Setting %s to %s", entity_id, temperature)
        try:
            await self.hass.services.async_call(
                CLIMATE_DOMAIN,
                SERVICE_SET_TEMPERATURE,
                {ATTR_ENTITY_ID: entity_id, "temperature": temperature},
                blocking=True,
            )
        except (HomeAssistantError, ValueError) as err:
            _LOGGER.warning("Could not set %s to %s: %s", entity_id, temperature, err)
            return False
        return True

    async def _async_reported(self, entity_id: str) -> None:
        """The thermostat had time to report the temperature: what did it make of it?"""
        pending = self._pending.pop(entity_id)
        state = self.hass.states.get(entity_id)
        record = self.store.record(entity_id)
        if not usable(state) or (now := target(state)) is None or record.wanted is None:
            return
        if same(now, record.wanted):
            return
        if same(now, pending.before):
            zone = self.zone_of(entity_id)
            if not self.active or zone is None or not zone.enabled:
                record.temperature = None  # Starts afresh once it is controlled again.
                return
            if pending.tries < REPORT_TRIES:
                await self._async_send(entity_id, record.wanted, pending.before, pending.tries + 1)
                return
            _LOGGER.warning("%s does not take %s and stays at %s", entity_id, record.wanted, now)
            record.temperature = now
        elif abs(now - record.wanted) <= ROUNDING:
            record.temperature = now
        self.store.async_schedule_runtime_save()
        self._track_manual(entity_id, self.current(entity_id), dt_util.now())
        self.async_notify()

    # ------------------------------------------------------------------- manual

    @callback
    def _track_manual(self, entity_id: str, preset: str | None, now: datetime) -> None:
        """Start or stop the manual time when a thermostat enters or leaves preset none."""
        if preset is None:
            return
        record = self.store.record(entity_id)
        if preset == PRESET_NONE:
            if record.manual_since is None:
                record.manual_since = now
                self.store.async_schedule_runtime_save()
            self._schedule_manual(entity_id)
        else:
            if record.manual_since is not None:
                record.manual_since = None
                self.store.async_schedule_runtime_save()
            if unsub := self._manual_timers.pop(entity_id, None):
                unsub()

    @callback
    def _schedule_manual(self, entity_id: str) -> None:
        if unsub := self._manual_timers.pop(entity_id, None):
            unsub()
        until = manual_until(self.store.record(entity_id), self.settings.manual_minutes)
        if until is None:
            return

        async def _expired(_: datetime) -> None:
            self._manual_timers.pop(entity_id, None)
            await self.async_apply(entities=[entity_id])

        self._manual_timers[entity_id] = async_track_point_in_time(
            self.hass, _expired, max(until, dt_util.now() + timedelta(seconds=1))
        )

    @callback
    def _schedule_return(self, entity_id: str) -> None:
        if unsub := self._return_timers.pop(entity_id, None):
            unsub()

        async def _back(_: Any) -> None:
            self._return_timers.pop(entity_id, None)
            await self.async_apply(entities=[entity_id])
            if self.ready:
                await self.watch.async_settled(entity_id)
                self.async_notify()

        self._return_timers[entity_id] = async_call_later(
            self.hass, RETURN_DELAY_SECONDS, _back
        )

    # --------------------------------------------------------------- presence

    def _raw_away(self) -> bool:
        mode = self.store.presence_mode
        if mode == PRESENCE_AWAY:
            return True
        if mode == PRESENCE_HOME:
            return False
        states = [self.hass.states.get(p) for p in self.settings.persons]
        known = [
            s.state for s in states if s and s.state not in (STATE_UNKNOWN, STATE_UNAVAILABLE)
        ]
        return bool(known) and all(state != STATE_HOME for state in known)

    @callback
    def _on_person(self, _: Event[EventStateChangedData]) -> None:
        self._update_presence()

    @callback
    def _update_presence(self, initial: bool = False) -> None:
        raw = self._raw_away()
        if raw == self.away:
            if self._unsub_away:
                self._unsub_away()
                self._unsub_away = None
            return
        if not raw:
            if self._unsub_away:
                self._unsub_away()
                self._unsub_away = None
            self._set_away(False)
            return
        delay = self.settings.away_delay_minutes
        if initial or delay == 0 or self.store.presence_mode == PRESENCE_AWAY:
            self._set_away(True)
            return
        if self._unsub_away is None:

            @callback
            def _gone(_: datetime) -> None:
                self._unsub_away = None
                if self._raw_away():
                    self._set_away(True)

            self._unsub_away = async_call_later(self.hass, delay * 60, _gone)

    @callback
    def _set_away(self, away: bool) -> None:
        if away == self.away:
            return
        self.away = away
        _LOGGER.debug("Presence is now %s", "away" if away else "home")
        self.hass.async_create_task(self.async_apply_changed())

    async def async_set_presence_mode(self, mode: str) -> None:
        if mode not in (PRESENCE_AUTO, PRESENCE_HOME, PRESENCE_AWAY):
            raise HomeAssistantError(f"Unknown presence mode {mode}")
        self.store.presence_mode = mode
        self.store.async_schedule_runtime_save()
        self._update_presence()
        self.async_notify()

    # ------------------------------------------------------------ the schedule

    @callback
    def _schedule_tick(self) -> None:
        if self._unsub_tick:
            self._unsub_tick()
            self._unsub_tick = None
        now = dt_util.now()
        moments = [
            moment
            for zone in self.zones.values()
            if zone.enabled and zone.thermostats
            if (moment := next_boundary(zone, self.boost, now)) is not None
        ]
        if moments:
            self._unsub_tick = async_track_point_in_time(self.hass, self._on_tick, min(moments))

    async def _on_tick(self, _: datetime) -> None:
        self._unsub_tick = None
        await self.async_apply_changed()

    async def async_apply_changed(self) -> None:
        """Set the zones whose wanted preset changed since last time."""
        changed = []
        for zone in self.zones.values():
            preset = self.desired(zone)
            if self._last_desired.get(zone.id) != preset:
                changed.append(zone.id)
            self._last_desired[zone.id] = preset
        self._schedule_tick()
        if changed:
            await self.async_apply(zone_ids=changed)
        else:
            self.async_notify()

    async def async_sync(self, zone_ids: Iterable[str] | None = None) -> None:
        """Bring thermostats in line with the plan, keeping manual and kept presets."""
        for zone in self.zones.values():
            self._last_desired[zone.id] = self.desired(zone)
        self._schedule_tick()
        await self.async_apply(zone_ids=zone_ids)

    async def async_apply(
        self,
        zone_ids: Iterable[str] | None = None,
        entities: Iterable[str] | None = None,
        force: bool = False,
    ) -> None:
        """Decide and set presets for the given zones or thermostats (default: all)."""
        zone_filter = set(zone_ids) if zone_ids is not None else None
        entity_filter = set(entities) if entities is not None else None
        async with self._lock:
            now = dt_util.now()
            for zone in list(self.zones.values()):
                if not zone.enabled:
                    continue
                if zone_filter is not None and zone.id not in zone_filter:
                    continue
                desired = self.desired(zone, now)
                for entity_id in zone.thermostats:
                    if entity_filter is not None and entity_id not in entity_filter:
                        continue
                    decision = self._decide(entity_id, zone, desired, now, force=force)
                    if decision.preset is None:
                        self.would_set.pop(entity_id, None)
                        continue
                    if not self.ready and not force:
                        continue
                    await self._async_set(entity_id, zone, decision.preset)
        self.async_notify()

    def _decide(
        self, entity_id: str, zone: Zone, desired: str, now: datetime, *, force: bool = False
    ) -> Decision:
        state = self.hass.states.get(entity_id)
        record = self.store.record(entity_id)
        decision = decide(
            self.current(entity_id), desired, record, now, self.settings.manual_minutes, force=force
        )
        if state is not None and is_virtual(state):
            if target(state) is None:
                return Decision(hold=HOLD_OFF)
            # On the right preset, but what it stands for was edited.
            if decision == Decision() and not same(
                record.wanted, self._temperature(zone, desired, state)
            ):
                return Decision(preset=desired)
        return decision

    @callback
    def _clear_manual(self, entity_id: str) -> None:
        record = self.store.record(entity_id)
        if record.manual_since is not None:
            record.manual_since = None
            self.store.async_schedule_runtime_save()
        if unsub := self._manual_timers.pop(entity_id, None):
            unsub()

    async def _async_set(self, entity_id: str, zone: Zone, preset: str) -> None:
        if not self.active:
            self.would_set[entity_id] = preset
            return
        self.would_set.pop(entity_id, None)
        if is_virtual(self.hass.states.get(entity_id)):
            await self._async_set_virtual(entity_id, zone, preset)
            return
        record = self.store.record(entity_id)
        previous = record.last_applied
        record.last_applied = preset
        self.store.async_schedule_runtime_save()
        _LOGGER.debug("Setting %s to preset %s", entity_id, preset)
        try:
            await self.hass.services.async_call(
                CLIMATE_DOMAIN,
                SERVICE_SET_PRESET_MODE,
                {ATTR_ENTITY_ID: entity_id, "preset_mode": preset},
                blocking=True,
            )
        except (HomeAssistantError, ValueError) as err:
            record.last_applied = previous
            _LOGGER.warning("Could not set %s to preset %s: %s", entity_id, preset, err)

    # ------------------------------------------------------------- user actions

    async def async_resume(
        self, zone_id: str | None = None, entity_id: str | None = None
    ) -> None:
        """Back to the schedule: drop manual and kept presets."""
        if entity_id is not None:
            if self.zone_of(entity_id) is None:
                raise HomeAssistantError(f"{entity_id} is not in any zone")
            entities = [entity_id]
        elif zone_id is not None:
            if zone_id not in self.zones:
                raise HomeAssistantError(f"Unknown zone {zone_id}")
            entities = list(self.zones[zone_id].thermostats)
        else:
            entities = [t for zone in self.zones.values() for t in zone.thermostats]
        for entity in entities:
            self._clear_manual(entity)
        await self.async_apply(entities=entities, force=True)

    async def async_set_active(self, active: bool) -> None:
        self.store.active = active
        self.store.async_schedule_save()
        if active:
            await self.async_sync()
            await self.watch.async_sync()
        self.async_notify()

    async def async_set_repair(self, enabled: bool) -> None:
        self.settings.repair = enabled
        self.store.async_schedule_save()
        await self.watch.async_sync()
        self.async_notify()

    async def async_set_boost_enabled(self, enabled: bool) -> None:
        self.store.boost.enabled = enabled
        self.store.async_schedule_save()
        await self.async_apply_changed()

    async def async_set_zone_enabled(self, zone_id: str, enabled: bool) -> None:
        zone = self._zone(zone_id)
        zone.enabled = enabled
        self.store.async_schedule_save()
        self._schedule_tick()
        if enabled:
            await self.async_sync([zone_id])
            await self.watch.async_sync()
        else:
            for entity_id in zone.thermostats:
                self.would_set.pop(entity_id, None)
            self.async_notify()

    def _zone(self, zone_id: str) -> Zone:
        if zone_id not in self.zones:
            raise HomeAssistantError(f"Unknown zone {zone_id}")
        return self.zones[zone_id]

    def _check_thermostats(self, zone: Zone) -> None:
        old = self.zones.get(zone.id)
        driven = {
            device: state.entity_id
            for state in self.hass.states.async_all(CLIMATE_DOMAIN)
            for device in beneath(state)
        }
        for entity_id in zone.thermostats:
            if entity_id in driven and not (old and entity_id in old.thermostats):
                raise HomeAssistantError(
                    f"{entity_id} is controlled by {driven[entity_id]}, add that one instead"
                )
            for device, above in driven.items():
                if above != entity_id or (old and entity_id in old.thermostats):
                    continue
                owner = zone if device in zone.thermostats else self.zone_of(device)
                if owner is not None and (owner is zone or owner.id != zone.id):
                    raise HomeAssistantError(
                        f"{entity_id} controls {device}, remove that one from {owner.name} first"
                    )
            other = self.zone_of(entity_id)
            if other is not None and other.id != zone.id:
                raise HomeAssistantError(f"{entity_id} is already in zone {other.name}")

    def new_zone_id(self, name: str) -> str:
        base = slugify(name) or "zone"
        zone_id, number = base, 2
        while zone_id in self.zones:
            zone_id, number = f"{base}_{number}", number + 1
        return zone_id

    async def async_save_zone(self, zone: Zone) -> Zone:
        """Add a zone (no id) or replace one."""
        added = renamed = False
        if zone.id and zone.id in self.zones:
            self._check_thermostats(zone)
            old = self.zones[zone.id]
            renamed = old.name != zone.name
            for entity_id in set(old.thermostats) - set(zone.thermostats):
                self.would_set.pop(entity_id, None)
                self._release(entity_id)
            self.zones[zone.id] = zone
        else:
            zone.id = self.new_zone_id(zone.name)
            self._check_thermostats(zone)
            self.zones[zone.id] = zone
            added = True
        self.store.async_schedule_save()
        self._listen()
        if added:
            self._zones_added([zone])
        elif renamed:
            self._zone_renamed(zone)
        now = dt_util.now()
        for entity_id in zone.thermostats:
            self._track_manual(entity_id, self.current(entity_id), now)
        await self.async_sync([zone.id])
        await self.watch.async_sync()
        return zone

    @callback
    def _release(self, entity_id: str) -> None:
        """Not in a zone any more; added again later, a thermostat without presets starts afresh."""
        self._forget_virtual(entity_id)
        self.store.record(entity_id).temperature = None

    async def async_delete_zone(self, zone_id: str) -> None:
        zone = self._zone(zone_id)
        del self.zones[zone_id]
        self._last_desired.pop(zone_id, None)
        for entity_id in zone.thermostats:
            self.would_set.pop(entity_id, None)
            self._clear_manual(entity_id)
            self._release(entity_id)
        self.store.async_schedule_save()
        self._zone_removed(zone_id)
        self._listen()
        self._schedule_tick()
        await self.watch.async_sync()
        self.async_notify()

    async def async_save_boost(self, boost: Boost) -> None:
        self.store.boost = boost
        self.store.async_schedule_save()
        await self.async_apply_changed()

    async def async_save_settings(self, settings: Settings) -> None:
        old = self.store.settings
        self.store.settings = settings
        self.store.async_schedule_save()
        self._listen()
        for entity_id, record in self.store.records.items():
            if record.manual_since is not None:
                self._schedule_manual(entity_id)
        if old.persons != settings.persons or old.away_delay_minutes != settings.away_delay_minutes:
            self._update_presence()
        await self.watch.async_sync()
        await self.async_apply_changed()
        if old.temperatures != settings.temperatures:
            await self.async_apply()

    async def async_import(
        self, zones: list[dict[str, Any]], boost_schedule: str | None = None
    ) -> dict[str, Any]:
        """Take plans over from schedule helpers: inside a block comfort, outside eco."""
        helpers = [z["schedule"] for z in zones] + ([boost_schedule] if boost_schedule else [])
        if not helpers:
            raise HomeAssistantError("Nothing to import")
        response = await self.hass.services.async_call(
            "schedule",
            "get_schedule",
            {ATTR_ENTITY_ID: helpers},
            blocking=True,
            return_response=True,
        )
        assert response is not None
        imported: list[str] = []
        added: list[Zone] = []
        for item in zones:
            raw = response.get(item["schedule"])
            if raw is None:
                raise HomeAssistantError(f"{item['schedule']} returned no schedule")
            week = week_from_intervals(schedule_helper_to_intervals(raw))
            name = item.get("name") or self._helper_name(item["schedule"])
            existing = next((z for z in self.zones.values() if z.name == name), None)
            zone = Zone(
                id=existing.id if existing else "",
                name=name,
                icon=item.get("icon") or (existing.icon if existing else "mdi:home-thermometer"),
                thermostats=list(item.get("thermostats") or (existing.thermostats if existing else [])),
                boost=bool(item.get("boost", existing.boost if existing else False)),
                enabled=existing.enabled if existing else True,
                temperatures=dict(existing.temperatures) if existing else {},
                week=week,
            )
            if not zone.id:
                zone.id = self.new_zone_id(name)
                added.append(zone)
            self._check_thermostats(zone)
            self.zones[zone.id] = zone
            imported.append(zone.id)
        if boost_schedule:
            raw = response.get(boost_schedule)
            if raw is None:
                raise HomeAssistantError(f"{boost_schedule} returned no schedule")
            self.store.boost = Boost(enabled=True, week=schedule_helper_to_intervals(raw))
        self.store.async_schedule_save()
        self._listen()
        if added:
            self._zones_added(added)
        await self.async_sync(imported)
        await self.watch.async_sync()
        return {"zones": imported, "boost": bool(boost_schedule)}

    def _helper_name(self, entity_id: str) -> str:
        state = self.hass.states.get(entity_id)
        name = state.name if state else entity_id.split(".", 1)[1]
        for prefix in ("Heizplan ", "Heating schedule ", "Heating plan "):
            if name.startswith(prefix):
                return name[len(prefix):]
        return name

    # ------------------------------------------------------------------ state

    def thermostat_status(self, entity_id: str, zone: Zone) -> dict[str, Any]:
        state = self.hass.states.get(entity_id)
        current = self.current(entity_id)
        record = self.store.record(entity_id)
        decision = self._decide(entity_id, zone, self.desired(zone), dt_util.now())
        return {
            "entity_id": entity_id,
            "zone": zone.id,
            "preset": None if current == PRESET_UNSET else current,
            "virtual": is_virtual(state),
            "available": decision.hold != HOLD_UNAVAILABLE,
            "hold": decision.hold,
            "until": decision.until.isoformat() if decision.until else None,
            "would_set": self.would_set.get(entity_id),
            "last_applied": record.last_applied,
            "fault": self.watch.status(entity_id),
        }

    def zone_status(self, zone: Zone) -> dict[str, Any]:
        change = self.next_change(zone)
        return {
            "desired": self.desired(zone),
            "next_change": change[0].isoformat() if change else None,
            "next_preset": change[1] if change else None,
        }

    def as_dict(self) -> dict[str, Any]:
        return {
            "active": self.active,
            "ready": self.ready,
            "presence": {"mode": self.store.presence_mode, "away": self.away},
            "settings": self.settings.as_dict(),
            "boost": self.boost.as_dict(),
            "zones": [
                {**zone.as_dict(), "status": self.zone_status(zone)}
                for zone in self.zones.values()
            ],
            "thermostats": {
                entity_id: self.thermostat_status(entity_id, zone)
                for zone in self.zones.values()
                for entity_id in zone.thermostats
            },
            "events": self.store.events,
        }

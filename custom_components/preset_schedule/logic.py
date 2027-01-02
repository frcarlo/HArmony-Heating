"""Pure decisions: which preset a zone wants and what to do with a thermostat.

Nothing here calls Home Assistant, so it is easy to test.
"""

from __future__ import annotations

from dataclasses import dataclass
from datetime import datetime, timedelta
from typing import Any

from homeassistant.const import STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import State

from .const import (
    FAULT_BELOW_TARGET,
    FAULT_SETPOINT,
    FAULT_VALVE,
    FOLLOWING_PRESETS,
    PLAN_PRESETS,
    PRESET_BOOST,
    PRESET_COMFORT,
    PRESET_ECO,
    PRESET_NONE,
    PRESET_UNSET,
)
from .models import Boost, Zone, in_intervals, preset_at


def lower(first: str, second: str) -> str:
    """The lower of two plan presets (frost < eco < comfort < boost)."""
    return min(first, second, key=PLAN_PRESETS.index)


def desired_preset(
    zone: Zone, boost: Boost, now: datetime, away: bool, away_preset: str
) -> str:
    """The preset the zone should run on now.

    Away caps the plan at the away preset (a frost block stays frost) and
    skips boost. The boost window lifts eco and comfort blocks of zones that
    take part; frost blocks stay frost.
    """
    plan = preset_at(zone.week, now)
    if away:
        return lower(plan, away_preset)
    if (
        zone.boost
        and boost.enabled
        and plan in (PRESET_ECO, PRESET_COMFORT)
        and in_intervals(boost.week, now)
    ):
        return PRESET_BOOST
    return plan


@dataclass(slots=True)
class ThermostatRecord:
    """What the scheduler remembers about one thermostat."""

    last_applied: str | None = None
    manual_since: datetime | None = None
    # The mode it should be in, so a restart that loses it can be put right.
    hvac_mode: str | None = None
    # Without presets: the temperature asked for, and the one the thermostat made of it.
    wanted: float | None = None
    temperature: float | None = None

    def as_dict(self) -> dict[str, Any]:
        return {
            "last_applied": self.last_applied,
            "manual_since": self.manual_since.isoformat() if self.manual_since else None,
            "hvac_mode": self.hvac_mode,
            "wanted": self.wanted,
            "temperature": self.temperature,
        }


# Why a thermostat is left alone.
HOLD_MANUAL = "manual"  # preset none, within the manual time
HOLD_KEPT = "kept"  # frost or boost that someone else chose
HOLD_UNAVAILABLE = "unavailable"
HOLD_OFF = "off"  # without presets and not heating: the plan does not switch it on


@dataclass(slots=True, frozen=True)
class Decision:
    """``preset`` to set, or ``hold`` with the reason it is left alone."""

    preset: str | None = None
    hold: str | None = None
    until: datetime | None = None


def manual_until(record: ThermostatRecord, manual_minutes: int) -> datetime | None:
    if record.manual_since is None:
        return None
    return record.manual_since + timedelta(minutes=manual_minutes)


def decide(
    current: str | None,
    desired: str,
    record: ThermostatRecord,
    now: datetime,
    manual_minutes: int,
    *,
    force: bool = False,
) -> Decision:
    """What to do with one thermostat.

    - Unavailable thermostats are skipped.
    - ``force`` (back to schedule) always sets the plan.
    - Preset none is a manual change: it holds for ``manual_minutes``.
    - Frost or boost that the scheduler did not set was chosen on purpose and
      holds until someone goes back to the schedule.
    - Eco, comfort and whatever the scheduler set itself follow the plan.
    """
    if current is None:
        return Decision(hold=HOLD_UNAVAILABLE)
    if force:
        return Decision(preset=None if current == desired else desired)
    if current == PRESET_UNSET:
        return Decision(preset=desired)
    if current == PRESET_NONE:
        until = manual_until(record, manual_minutes)
        if until is None or now < until:
            return Decision(hold=HOLD_MANUAL, until=until)
        return Decision(preset=desired)
    if current not in FOLLOWING_PRESETS and current != record.last_applied:
        return Decision(hold=HOLD_KEPT)
    if current == desired:
        return Decision()
    return Decision(preset=desired)


# ------------------------------------------------------------------ the watch

HVAC_OFF = "off"
HVAC_HEAT = "heat"
# Reasons Versatile Thermostat gives for being off that are someone's choice; all others are its own.
CHOSEN_OFF_REASONS = (None, "hvac_off_manual")
WINDOW_OFF_REASON = "hvac_off_window_detection"

FAULT_DEVICE_OFF = "device_off"  # the thermostat beneath is switched off
FAULT_DEVICE_SETPOINT = "setpoint"  # it is set lower
FAULT_UNREACHABLE = "unreachable"  # it cannot be reached
FAULT_OWN_SENSOR = "own_sensor"  # the same, as its own sensor at the radiator is warm enough
FAULT_NOT_HEATING = "not_heating"  # it says it does not heat although the valve should be open


@dataclass(slots=True, frozen=True)
class Fault:
    """Why a thermostat does not heat although it should; ``want`` and ``got`` in degrees or percent."""

    reason: str
    want: float | None = None
    got: float | None = None
    device: str | None = None

    def as_dict(self) -> dict[str, Any]:
        return {"reason": self.reason, "want": self.want, "got": self.got}


def usable(state: State | None) -> bool:
    """Whether a thermostat's state says anything."""
    return (
        state is not None
        and state.state not in (STATE_UNAVAILABLE, STATE_UNKNOWN)
        and state.attributes.get("is_ready") is not False
    )


def _part(state: State, attribute: str) -> dict[str, Any]:
    value = state.attributes.get(attribute)
    return dict(value) if isinstance(value, dict) else {}


def _number(value: Any) -> float | None:
    return float(value) if isinstance(value, (int, float)) and not isinstance(value, bool) else None


def beneath(state: State) -> list[str]:
    """The thermostats a Versatile Thermostat drives."""
    ids = _part(state, "vtherm_over_climate").get("underlying_entities")
    if not isinstance(ids, (list, tuple)):
        return []
    return [e for e in ids if isinstance(e, str) and e.startswith("climate.")]


def window_open(state: State) -> bool:
    manager = _part(state, "window_manager")
    return "on" in (manager.get("window_state"), manager.get("window_auto_state"))


def held_off(state: State) -> bool:
    """Whether a Versatile Thermostat keeps itself off, for example for an open window."""
    reason = _part(state, "specific_states").get("hvac_off_reason")
    return window_open(state) or reason not in CHOSEN_OFF_REASONS


def rests(state: State) -> bool:
    """Whether a Versatile Thermostat is off on purpose, for example by auto start/stop: no fault."""
    reason = _part(state, "specific_states").get("hvac_off_reason")
    return held_off(state) and not window_open(state) and reason != WINDOW_OFF_REASON


def find_fault(
    state: State, devices: list[State | None], hysteresis: dict[str, float] | None = None
) -> Fault | None:
    """Whether a thermostat wants heat that one of the thermostats beneath it does not give.

    ``hysteresis``: how far the room must be below the target before a device starts to heat.
    """
    target = _number(state.attributes.get("temperature"))
    current = _number(state.attributes.get("current_temperature"))
    if state.state != HVAC_HEAT or target is None or current is None:
        return None
    if target - current < FAULT_BELOW_TARGET or window_open(state):
        return None
    if _part(state, "safety_manager").get("safety_state") == "on":
        return None
    valve = _number(state.attributes.get("valve_open_percent"))
    for device in devices:
        if device is None:
            continue
        name = device.entity_id
        if device.state == STATE_UNAVAILABLE:
            return Fault(FAULT_UNREACHABLE, device=name)
        if not usable(device):
            continue
        if device.state == HVAC_OFF:
            return Fault(FAULT_DEVICE_OFF, device=name)
        setpoint = _number(device.attributes.get("temperature"))
        if setpoint is not None and setpoint < target - FAULT_SETPOINT:
            return Fault(FAULT_DEVICE_SETPOINT, target, setpoint, name)
        if (
            valve is not None
            and valve >= FAULT_VALVE
            and device.attributes.get("hvac_action") in ("idle", "off")
            # Within its hysteresis the device is right to wait.
            and round(target - current, 2) > (hysteresis or {}).get(name, 0)
        ):
            own = _number(device.attributes.get("current_temperature"))
            if own is not None and setpoint is not None and own >= setpoint:
                return Fault(FAULT_OWN_SENSOR, setpoint, own, name)
            return Fault(FAULT_NOT_HEATING, valve, device=name)
    return None

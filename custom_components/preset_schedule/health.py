"""Battery and radio of the device behind a thermostat, read from the other entities of that device."""

from __future__ import annotations

from dataclasses import dataclass
from datetime import datetime, timedelta
from typing import Any

from homeassistant.const import STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util

from .const import BATTERY_LOW, LINK_WEAK, SILENT_HOURS


@dataclass(slots=True, frozen=True)
class Health:
    """None: the device does not tell."""

    battery: int | None = None
    battery_low: bool = False
    link: int | None = None
    last_seen: datetime | None = None
    radio_bad: bool = False

    def as_dict(self) -> dict[str, Any]:
        return {
            "battery": self.battery,
            "battery_low": self.battery_low,
            "link": self.link,
            "last_seen": self.last_seen.isoformat() if self.last_seen else None,
            "radio_bad": self.radio_bad,
        }


def _siblings(hass: HomeAssistant, entity_id: str) -> list[er.RegistryEntry]:
    registry = er.async_get(hass)
    entry = registry.async_get(entity_id)
    if entry is None or entry.device_id is None:
        return []
    return er.async_entries_for_device(registry, entry.device_id)


def _number(text: str) -> float | None:
    try:
        return float(text)
    except ValueError:
        return None


def device_health(hass: HomeAssistant, entity_id: str) -> Health:
    """What the device says about its battery and its radio connection."""
    levels: list[float] = []
    flags: list[bool] = []
    link: float | None = None
    last_seen: datetime | None = None
    for entry in _siblings(hass, entity_id):
        state = hass.states.get(entry.entity_id)
        if state is None or state.state in (STATE_UNAVAILABLE, STATE_UNKNOWN):
            continue
        battery = state.attributes.get("device_class") == "battery"
        if entry.domain == "binary_sensor":
            if battery:
                flags.append(state.state == "on")
        elif entry.domain == "sensor":
            number = _number(state.state)
            if battery:
                if number is not None:
                    levels.append(number)
            # Zigbee2MQTT and ZHA; both keep these entities disabled until someone enables them.
            elif state.attributes.get("unit_of_measurement") == "lqi" or entry.unique_id.endswith("-lqi"):
                link = number
            elif "last_seen" in entry.unique_id:
                last_seen = dt_util.parse_datetime(state.state)
    if last_seen is not None and last_seen.tzinfo is None:
        last_seen = None
    level = min(levels) if levels else None
    own = hass.states.get(entity_id)
    return Health(
        battery=round(level) if level is not None else None,
        # The device's own warning knows its battery type better than a fixed limit.
        battery_low=any(flags) if flags else level is not None and level <= BATTERY_LOW,
        link=round(link) if link is not None else None,
        last_seen=last_seen,
        radio_bad=(own is not None and own.state == STATE_UNAVAILABLE)
        or (link is not None and link < LINK_WEAK)
        or (last_seen is not None and dt_util.utcnow() - last_seen > timedelta(hours=SILENT_HOURS)),
    )


def hysteresis(hass: HomeAssistant, entity_id: str) -> float:
    """How far the room must be below the target before the device heats, 0 when it does not tell.

    Sonoff TRVZB: ``temperature_accuracy``, from -1.0 to -0.2.
    """
    for entry in _siblings(hass, entity_id):
        if entry.domain == "number" and "temperature_accuracy" in entry.unique_id:
            state = hass.states.get(entry.entity_id)
            if state is not None and (value := _number(state.state)) is not None:
                return abs(value)
    return 0

"""Virtual presets: thermostats without presets get the temperature a preset stands for.

Such a thermostat cannot say which preset it is on. What the scheduler set last is remembered, and a
different target temperature is a manual change. Nothing here calls Home Assistant.
"""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from typing import Any

from homeassistant.core import State

from .const import PRESET_COMFORT, PRESET_ECO
from .logic import beneath, usable

# Modes in which the target is a temperature to heat to. In the others the plan waits.
HEATING_MODES = ("heat", "auto", "heat_cool")
# A device that rounds the temperature by this much has still taken it.
ROUNDING = 0.5


@dataclass(slots=True)
class Pending:
    """A temperature was sent and the thermostat has a while to report it."""

    before: float
    unsub: Callable[[], None]
    tries: int = 1
    taken: bool = False  # it was reported once, so the old one is not just a late report


def is_virtual(state: State | None) -> bool:
    """Whether the scheduler has to set temperatures, as the plan's presets are missing."""
    if state is None or not usable(state) or beneath(state):
        return False
    modes = state.attributes.get("preset_modes") or []
    return "temperature" in state.attributes and not {PRESET_ECO, PRESET_COMFORT} <= set(modes)


def target(state: State | None) -> float | None:
    """The target temperature, or None while the thermostat is off or not heating."""
    if state is None or state.state not in HEATING_MODES:
        return None
    value: Any = state.attributes.get("temperature")
    return float(value) if isinstance(value, (int, float)) else None


def same(first: float | None, second: float | None) -> bool:
    return first is not None and second is not None and abs(first - second) < 0.05


def fit(temperature: float, state: State) -> float:
    """The temperature within the thermostat's range and on its steps."""
    step = state.attributes.get("target_temp_step")
    if isinstance(step, (int, float)) and step > 0:
        temperature = round(temperature / step) * step
    low, high = state.attributes.get("min_temp"), state.attributes.get("max_temp")
    if isinstance(low, (int, float)):
        temperature = max(temperature, low)
    if isinstance(high, (int, float)):
        temperature = min(temperature, high)
    return round(float(temperature), 2)

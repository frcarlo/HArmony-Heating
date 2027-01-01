"""Battery, radio and hysteresis of the device behind a thermostat."""

from __future__ import annotations

from datetime import timedelta

from homeassistant.const import STATE_UNAVAILABLE
from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr, entity_registry as er
from homeassistant.util import dt as dt_util
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.preset_schedule.health import device_health, hysteresis
from custom_components.preset_schedule.logic import find_fault

from .test_engine import advance, setup
from .test_watch import DEVICE, VT, ZONE, house, issue, kinds, valve, vtherm  # noqa: F401


@pytest.fixture
def add(hass: HomeAssistant):
    """Adds an entity to the device of the valve."""
    entry = MockConfigEntry(domain="mqtt")
    entry.add_to_hass(hass)
    device = dr.async_get(hass).async_get_or_create(
        config_entry_id=entry.entry_id, identifiers={("mqtt", "valve")}
    )
    registry = er.async_get(hass)

    def _add(domain: str, key: str, state: str | None = None, **attrs) -> str:
        entity_id = registry.async_get_or_create(
            domain, "mqtt", f"0x1_{key}_zigbee2mqtt", suggested_object_id=f"valve_{key}", device_id=device.id
        ).entity_id
        if state is not None:
            hass.states.async_set(entity_id, state, attrs)
        return entity_id

    valve_entry = registry.async_get_or_create(
        "climate", "mqtt", "0x1_climate_zigbee2mqtt", suggested_object_id="valve", device_id=device.id
    )
    assert valve_entry.entity_id == DEVICE  # Taken if the house fixture comes first.
    return _add


def ago(**delta: float) -> str:
    return (dt_util.utcnow() - timedelta(**delta)).isoformat()


async def test_healthy_device(hass: HomeAssistant, add) -> None:
    add("sensor", "battery", "57", device_class="battery", unit_of_measurement="%")
    add("binary_sensor", "battery_low", "off", device_class="battery")
    add("sensor", "linkquality", "127", unit_of_measurement="lqi")
    add("sensor", "last_seen", ago(minutes=10), device_class="timestamp")
    health = device_health(hass, DEVICE)
    assert (health.battery, health.battery_low, health.link, health.radio_bad) == (57, False, 127, False)
    assert health.last_seen is not None


async def test_unknown_values_are_no_problem(hass: HomeAssistant, add) -> None:
    add("sensor", "battery", STATE_UNAVAILABLE, device_class="battery")
    add("sensor", "last_seen", "nonsense")
    for entity_id in (DEVICE, "climate.not_registered"):
        health = device_health(hass, entity_id)
        assert health.battery is None and health.link is None and health.last_seen is None
        assert not health.battery_low and not health.radio_bad


async def test_battery_low(hass: HomeAssistant, add) -> None:
    level = add("sensor", "battery", "15", device_class="battery", unit_of_measurement="%")
    assert device_health(hass, DEVICE).battery_low
    flag = add("binary_sensor", "battery_low", "off", device_class="battery")
    assert not device_health(hass, DEVICE).battery_low
    hass.states.async_set(level, "40", {"device_class": "battery"})
    hass.states.async_set(flag, "on", {"device_class": "battery"})
    assert device_health(hass, DEVICE).battery_low


async def test_radio_bad(hass: HomeAssistant, add) -> None:
    link = add("sensor", "linkquality", "12", unit_of_measurement="lqi")
    assert device_health(hass, DEVICE).radio_bad
    hass.states.async_set(link, "90", {"unit_of_measurement": "lqi"})
    assert not device_health(hass, DEVICE).radio_bad
    seen = add("sensor", "last_seen", ago(hours=4))
    assert device_health(hass, DEVICE).radio_bad
    hass.states.async_set(seen, ago(hours=1))
    assert not device_health(hass, DEVICE).radio_bad
    hass.states.async_set(DEVICE, STATE_UNAVAILABLE)
    assert device_health(hass, DEVICE).radio_bad


async def test_within_hysteresis_is_no_fault(hass: HomeAssistant, add) -> None:
    assert hysteresis(hass, DEVICE) == 0
    add("number", "temperature_accuracy", "-1.0")
    waits = {DEVICE: hysteresis(hass, DEVICE)}
    assert waits == {DEVICE: 1.0}
    idle = valve(hvac_action="idle")
    for current, fault in ((23.1, False), (23.0, False), (22.9, True)):
        assert bool(find_fault(vtherm(current_temperature=current), [idle], waits)) is fault
    # A device that is off is a fault all the same.
    assert find_fault(vtherm(current_temperature=23.1), [valve("off")], waits)


@pytest.mark.parametrize(
    ("battery", "link", "key"),
    [("57", "127", "not_heating"), ("5", "127", "not_heating_battery"), ("57", "9", "not_heating_radio")],
)
async def test_issue_names_the_cause(
    hass: HomeAssistant, hass_storage, add, house, freezer, battery, link, key  # noqa: F811
) -> None:
    add("sensor", "battery", battery, device_class="battery", unit_of_measurement="%")
    add("sensor", "linkquality", link, unit_of_measurement="lqi")
    entry = await setup(hass, hass_storage, zones=[ZONE])
    await advance(hass, freezer, seconds=3)
    house.stuck = True
    house.device(action="idle")
    await hass.async_block_till_done()
    for _ in range(80):
        await advance(hass, freezer, seconds=10)
    found = issue(hass)
    assert found.translation_key == key
    assert found.translation_placeholders["battery"] == f"{battery} %"
    assert found.translation_placeholders["link"] == f"{link} / 255"
    assert found.translation_placeholders["last_seen"] == "?"
    status = entry.runtime_data.watch.status(VT)
    assert (status["health"]["battery"], status["health"]["link"]) == (int(battery), int(link))


async def test_unreachable_is_reported_but_not_switched(
    hass: HomeAssistant, hass_storage, house, freezer  # noqa: F811
) -> None:
    entry = await setup(hass, hass_storage, zones=[ZONE])
    await advance(hass, freezer, seconds=3)
    hass.states.async_set(DEVICE, STATE_UNAVAILABLE)
    await hass.async_block_till_done()
    await advance(hass, freezer, minutes=4)
    assert issue(hass) is None
    for _ in range(60):
        await advance(hass, freezer, minutes=1)
    assert house.modes == []
    assert issue(hass).translation_key == "not_heating_radio"
    assert hass.states.get("binary_sensor.bedroom_heating_fault").state == "on"
    house.device()
    await hass.async_block_till_done()
    assert issue(hass) is None
    assert kinds(entry) == ["cleared"]

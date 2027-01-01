"""Thermostats without presets: the plan sets the temperatures the presets stand for."""

from __future__ import annotations

from typing import Any

from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import Context, HomeAssistant, ServiceCall
from homeassistant.exceptions import HomeAssistantError
import pytest
import voluptuous as vol

from custom_components.preset_schedule.const import DOMAIN
from custom_components.preset_schedule.models import settings_from_dict, zone_from_dict

from .test_engine import DAYS, FakeThermostats, advance, day, setup

ID = "climate.simple"
ZONE = {
    "id": "simple",
    "name": "Simple",
    "thermostats": [ID],
    "boost": False,
    "week": {d: day((0, "eco"), (450, "comfort"), (1350, "eco")) for d in DAYS},
}


class Simple:
    """A thermostat without presets. `reports` says what it makes of a temperature (None: nothing)."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self.calls: list[float] = []
        self.reports: Any = lambda temperature: temperature
        self.error = False
        hass.services.async_register("climate", "set_temperature", self._handle)

    def set(self, temperature: float | None, mode: str = "heat", **more: Any) -> None:
        context = more.pop("context", None)
        attributes = {"temperature": temperature, "min_temp": 5, "max_temp": 30, "target_temp_step": 0.5}
        self.hass.states.async_set(ID, mode, {**attributes, **more}, context=context)

    async def _handle(self, call: ServiceCall) -> None:
        self.calls.append(call.data["temperature"])
        if self.error:
            raise HomeAssistantError("no radio")
        if (value := self.reports(call.data["temperature"])) is not None:
            self.set(value)


@pytest.fixture
async def simple(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> Simple:
    await hass.config.async_set_time_zone("Europe/Berlin")
    freezer.move_to("2026-12-14 06:00:00+01:00")  # Monday, eco until 07:30
    return Simple(hass)


async def start(hass, hass_storage, freezer, **more: Any):
    entry = await setup(hass, hass_storage, zones=[more.pop("zone", ZONE)], **more)
    await advance(hass, freezer, seconds=3)
    return entry.runtime_data


def status(engine) -> dict[str, Any]:
    return engine.as_dict()["thermostats"][ID]


async def test_follows_the_plan(hass, hass_storage, simple, freezer) -> None:
    simple.set(20)
    engine = await start(hass, hass_storage, freezer)
    assert simple.calls == [18]
    assert status(engine)["preset"] == "eco"
    assert status(engine)["virtual"] is True
    await advance(hass, freezer, hours=1, minutes=30)
    assert simple.calls == [18, 21]
    assert status(engine)["preset"] == "comfort"


async def test_manual_change_ends(hass, hass_storage, simple, freezer) -> None:
    simple.set(18)
    engine = await start(hass, hass_storage, freezer)
    assert simple.calls == []
    simple.set(22)
    await hass.async_block_till_done()
    assert status(engine)["hold"] == "manual"
    await advance(hass, freezer, hours=1, minutes=45)  # past the block change
    assert simple.calls == []
    await advance(hass, freezer, minutes=16)
    assert simple.calls == [21]
    assert status(engine)["hold"] is None


async def test_set_back_by_hand_ends_manual(hass, hass_storage, simple, freezer) -> None:
    simple.set(18)
    engine = await start(hass, hass_storage, freezer)
    simple.set(22)
    await hass.async_block_till_done()
    simple.set(18)
    await hass.async_block_till_done()
    assert status(engine)["hold"] is None
    assert engine.store.record(ID).manual_since is None


async def test_resume(hass, hass_storage, simple, freezer) -> None:
    simple.set(18)
    engine = await start(hass, hass_storage, freezer)
    simple.set(22)
    await hass.async_block_till_done()
    await engine.async_resume(entity_id=ID)
    assert simple.calls == [18]
    assert status(engine)["hold"] is None


@pytest.mark.parametrize("before_report", [True, False])
async def test_late_and_rounded_report_is_not_manual(
    hass, hass_storage, simple, freezer, before_report
) -> None:
    simple.set(20)
    simple.reports = lambda _: None
    engine = await start(hass, hass_storage, freezer)
    if before_report:
        simple.set(20, current_temperature=19.5)  # still the old target
        await hass.async_block_till_done()
        assert status(engine)["hold"] is None
    await advance(hass, freezer, seconds=30)
    simple.set(18.5)
    await hass.async_block_till_done()
    await advance(hass, freezer, seconds=31)
    assert status(engine)["hold"] is None
    assert simple.calls == [18]
    simple.set(19.5)  # by hand
    await hass.async_block_till_done()
    assert status(engine)["hold"] == "manual"


async def test_sent_again_three_times_in_total(hass, hass_storage, simple, freezer) -> None:
    simple.set(20)
    simple.reports = lambda _: None
    engine = await start(hass, hass_storage, freezer)
    for _ in range(5):
        await advance(hass, freezer, seconds=61)
    assert simple.calls == [18, 18, 18]
    assert status(engine)["hold"] is None


async def test_not_sent_again_in_dry_run(hass, hass_storage, simple, freezer) -> None:
    simple.set(20)
    simple.reports = lambda _: None
    engine = await start(hass, hass_storage, freezer)
    await engine.async_set_active(False)
    await advance(hass, freezer, seconds=61)
    assert simple.calls == [18]


@pytest.mark.parametrize("temperature", [23, 20])  # 20: back to what it was before
async def test_user_change_right_after_the_plan(
    hass, hass_storage, simple, freezer, temperature
) -> None:
    simple.set(20)
    engine = await start(hass, hass_storage, freezer)
    assert simple.calls == [18]
    simple.set(temperature, context=Context(user_id="someone"))
    await hass.async_block_till_done()
    assert status(engine)["hold"] == "manual"
    await advance(hass, freezer, seconds=61)
    assert simple.calls == [18]


async def test_off_stays_off_and_joins_when_switched_on(hass, hass_storage, simple, freezer) -> None:
    simple.set(20, "off")
    engine = await start(hass, hass_storage, freezer)
    await advance(hass, freezer, hours=2)
    assert simple.calls == []
    assert status(engine)["hold"] == "off"
    simple.set(20)
    await hass.async_block_till_done()
    assert simple.calls == []
    await advance(hass, freezer, seconds=11)
    assert simple.calls == [21]
    assert status(engine)["hold"] is None


async def test_dry_run(hass, hass_storage, simple, freezer) -> None:
    simple.set(20)
    engine = await start(hass, hass_storage, freezer, active=False)
    assert simple.calls == []
    assert status(engine)["would_set"] == "eco"


async def test_error_keeps_the_manual_change(hass, hass_storage, simple, freezer) -> None:
    simple.set(18)
    engine = await start(hass, hass_storage, freezer)
    simple.set(22)
    await hass.async_block_till_done()
    simple.error = True
    await advance(hass, freezer, hours=2, minutes=1)
    assert 21 in simple.calls  # for the block change, and as the manual time is over
    simple.calls.clear()
    await advance(hass, freezer, seconds=5)
    assert simple.calls == []  # not again every second
    assert status(engine)["preset"] == "none"
    assert engine.store.record(ID).temperature == 18


async def test_edited_temperatures_are_applied(hass, hass_storage, simple, freezer) -> None:
    simple.set(18)
    engine = await start(hass, hass_storage, freezer)
    await engine.async_save_settings(
        settings_from_dict({"temperatures": {"eco": 17}}, engine.settings)
    )
    assert simple.calls == [17]
    assert engine.settings.temperatures["comfort"] == 21
    await engine.async_save_zone(zone_from_dict({**ZONE, "temperatures": {"eco": 16.2, "boost": None}}))
    assert simple.calls == [17, 16]  # on the thermostat's steps
    assert engine.zones["simple"].temperatures == {"eco": 16.2}


async def test_edited_temperatures_leave_manual_alone(hass, hass_storage, simple, freezer) -> None:
    simple.set(18)
    engine = await start(hass, hass_storage, freezer)
    simple.set(22)
    await hass.async_block_till_done()
    await engine.async_save_settings(
        settings_from_dict({"temperatures": {"eco": 17}}, engine.settings)
    )
    assert simple.calls == []


async def test_manual_survives_a_reload(hass, hass_storage, simple, freezer) -> None:
    simple.set(18)
    engine = await start(hass, hass_storage, freezer)
    simple.set(22)
    await hass.async_block_till_done()
    await advance(hass, freezer, seconds=30)
    assert await hass.config_entries.async_reload(engine.entry.entry_id)
    await advance(hass, freezer, seconds=3)
    engine = hass.config_entries.async_entries(DOMAIN)[0].runtime_data
    assert simple.calls == []
    assert status(engine)["hold"] == "manual"


async def test_mixed_zone(hass, hass_storage, simple, freezer) -> None:
    fake = FakeThermostats(hass)
    fake.set("climate.living", "comfort")
    simple.set(20)
    await start(hass, hass_storage, freezer, zone={**ZONE, "thermostats": [ID, "climate.living"]})
    assert simple.calls == [18]
    assert fake.calls == [("climate.living", "eco")]


async def test_device_beneath_a_vtherm_is_refused(hass, hass_storage, simple, freezer) -> None:
    simple.set(18)
    engine = await start(hass, hass_storage, freezer)
    for vtherm, device in (("climate.v1", "climate.d1"), ("climate.v2", ID)):
        hass.states.async_set(
            vtherm,
            "heat",
            {"preset_mode": "eco", "preset_modes": ["eco", "comfort"],
             "vtherm_over_climate": {"underlying_entities": [device]}},
        )
    for thermostat in ("climate.d1", "climate.v2"):
        with pytest.raises(HomeAssistantError, match="control"):
            await engine.async_save_zone(
                zone_from_dict({**ZONE, "id": None, "name": "New", "thermostats": [thermostat]})
            )
    # Swapping the device for its VTherm in one go is fine.
    await engine.async_save_zone(zone_from_dict({**ZONE, "thermostats": ["climate.v2"]}))


def test_temperatures_are_checked() -> None:
    with pytest.raises(vol.Invalid):
        settings_from_dict({"temperatures": {"eco": 23}})  # above comfort
    with pytest.raises(vol.Invalid):
        zone_from_dict({**ZONE, "temperatures": {"warm": 20}})
    assert settings_from_dict({"temperatures": {"eco": 19}}).temperatures["eco"] == 19

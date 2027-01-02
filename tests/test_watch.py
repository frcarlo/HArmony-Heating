"""The watch: thermostats lost by a restart, and ones that ask for heat without getting it."""

from __future__ import annotations

from typing import Any

from freezegun.api import FrozenDateTimeFactory
from homeassistant.const import EVENT_HOMEASSISTANT_STARTED, STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import Context, CoreState, HomeAssistant, ServiceCall, State
from homeassistant.helpers import issue_registry as ir
from homeassistant.setup import async_setup_component
import pytest

from custom_components.preset_schedule.const import DOMAIN, RUNTIME_STORAGE_KEY
from custom_components.preset_schedule.logic import find_fault, held_off
from custom_components.preset_schedule.panel import async_register_static_path

from .test_engine import BEDROOM, DAYS, advance, day, setup

VT, DEVICE = "climate.bedroom", "climate.valve"
ZONE = {**BEDROOM, "week": {d: day((0, "comfort")) for d in DAYS}}
TEMPS = {"none": 7, "frost": 7, "eco": 18, "comfort": 21, "boost": 24}


class FakeHouse:
    """A Versatile Thermostat over a valve. ``stuck`` keeps the valve from following."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self.modes: list[str] = []
        self.presets: list[str] = []
        self.stuck = False
        self.window = "off"
        self.preset = "comfort"
        self.mode = "heat"
        self.reason: str | None = None
        hass.services.async_register("climate", "set_hvac_mode", self._mode)
        hass.services.async_register("climate", "set_preset_mode", self._preset)
        self.write()
        self.device()

    def write(self, context: Context | None = None, **attrs: Any) -> None:
        self.hass.states.async_set(
            VT,
            self.mode,
            {
                "preset_mode": self.preset,
                "is_ready": True,
                "temperature": TEMPS[self.preset],
                "current_temperature": 19.0,
                "valve_open_percent": 100,
                "vtherm_over_climate": {"underlying_entities": [DEVICE]},
                "window_manager": {"window_state": self.window},
                "specific_states": {"hvac_off_reason": self.reason},
                **attrs,
            },
            context=context,
        )

    def device(self, mode: str = "heat", temperature: float = 21, action: str = "heating") -> None:
        self.hass.states.async_set(DEVICE, mode, {"temperature": temperature, "hvac_action": action})

    async def _mode(self, call: ServiceCall) -> None:
        self.mode = call.data["hvac_mode"]
        self.modes.append(self.mode)
        self.write()
        if not self.stuck:
            self.device(self.mode, TEMPS[self.preset], "heating" if self.mode == "heat" else "off")

    async def _preset(self, call: ServiceCall) -> None:
        self.preset = call.data["preset_mode"]
        self.presets.append(self.preset)
        self.write()


@pytest.fixture
async def house(hass: HomeAssistant) -> FakeHouse:
    await hass.config.async_set_time_zone("Europe/Berlin")
    return FakeHouse(hass)


def kinds(entry) -> list[str]:
    return [e["kind"] for e in entry.runtime_data.store.events]


def remembered(hass_storage, mode: str | None, manual_since: str | None = None) -> None:
    hass_storage[RUNTIME_STORAGE_KEY] = {
        "version": 1,
        "minor_version": 1,
        "key": RUNTIME_STORAGE_KEY,
        "data": {
            "presence_mode": "auto",
            "records": {
                VT: {"last_applied": "comfort", "manual_since": manual_since, "hvac_mode": mode}
            },
        },
    }


def issue(hass: HomeAssistant):
    return ir.async_get(hass).async_get_issue(DOMAIN, f"not_heating_{VT}")


# ------------------------------------------------------------------ decisions


def vtherm(state: str = "heat", **attrs: Any) -> State:
    return State(VT, state, {"temperature": 24, "current_temperature": 19, "valve_open_percent": 100, **attrs})


def valve(state: str = "heat", **attrs: Any) -> State:
    return State(DEVICE, state, {"temperature": 24, "hvac_action": "heating", **attrs})


@pytest.mark.parametrize(
    ("state", "device", "reason"),
    [
        (vtherm(), valve(), None),
        (vtherm(), valve("off"), "device_off"),
        (vtherm(), valve(temperature=15), "setpoint"),
        (vtherm(), valve(hvac_action="idle"), "not_heating"),
        (vtherm(), valve(hvac_action="idle", current_temperature=23.9), "not_heating"),
        (vtherm(), valve(hvac_action="idle", current_temperature=25.5), "own_sensor"),
        (vtherm(), valve(current_temperature=25.5), None),
        (vtherm(valve_open_percent=10), valve(hvac_action="idle"), None),
        # A thermostat that reports nothing about itself proves nothing.
        (vtherm(), State(DEVICE, "heat", {"temperature": 24}), None),
        (vtherm(), State(DEVICE, STATE_UNKNOWN), None),
        (vtherm(), State(DEVICE, STATE_UNAVAILABLE), "unreachable"),
        (vtherm(), None, None),
        # No heat wanted.
        (vtherm("off"), valve("off"), None),
        (vtherm(current_temperature=23.8), valve(hvac_action="idle"), None),
        (vtherm(window_manager={"window_state": "on"}), valve("off"), None),
        (vtherm(safety_manager={"safety_state": "on"}), valve("off"), None),
        (vtherm(current_temperature=None), valve("off"), None),
    ],
)
def test_find_fault(state: State, device: State | None, reason: str | None) -> None:
    fault = find_fault(state, [device])
    assert (fault.reason if fault else None) == reason


def test_held_off() -> None:
    assert not held_off(vtherm("off"))
    assert not held_off(vtherm("off", specific_states={"hvac_off_reason": "hvac_off_manual"}))
    assert held_off(vtherm("off", specific_states={"hvac_off_reason": "hvac_off_window_detection"}))
    assert held_off(vtherm("off", window_manager={"window_state": "on"}))


# --------------------------------------------------------------- lost by restart


async def start(hass, hass_storage, freezer, **kwargs):
    """Home Assistant starts with the integration, thermostats are there already."""
    hass.set_state(CoreState.not_running)
    entry = await setup(hass, hass_storage, zones=[ZONE], **kwargs)
    hass.set_state(CoreState.running)
    hass.bus.async_fire(EVENT_HOMEASSISTANT_STARTED)
    await hass.async_block_till_done()
    return entry


async def test_restart_lost_state_is_switched_on_with_the_plan(
    hass: HomeAssistant, hass_storage, house: FakeHouse, freezer: FrozenDateTimeFactory
) -> None:
    remembered(hass_storage, "heat")
    house.mode, house.preset = "off", "none"
    house.write()
    entry = await start(hass, hass_storage, freezer)
    await advance(hass, freezer, seconds=60)
    assert house.modes == []
    await advance(hass, freezer, seconds=61)
    assert house.modes == ["heat"]
    assert house.presets == ["comfort"]
    assert kinds(entry) == ["restored"]
    assert entry.runtime_data.store.record(VT).hvac_mode == "heat"


async def test_restart_keeps_a_manual_change_from_before(
    hass: HomeAssistant, hass_storage, house: FakeHouse, freezer: FrozenDateTimeFactory
) -> None:
    freezer.move_to("2026-12-14 12:00:00+01:00")
    remembered(hass_storage, "heat", "2026-12-14T11:30:00+01:00")
    house.mode, house.preset = "off", "none"
    house.write()
    await start(hass, hass_storage, freezer)
    await advance(hass, freezer, seconds=121)
    assert house.modes == ["heat"]
    assert house.presets == []


@pytest.mark.parametrize("mode", ["off", None])
async def test_restart_leaves_a_chosen_off_alone(
    hass: HomeAssistant, hass_storage, house: FakeHouse, freezer: FrozenDateTimeFactory, mode
) -> None:
    remembered(hass_storage, mode)
    house.mode = "off"
    house.write()
    entry = await start(hass, hass_storage, freezer)
    await advance(hass, freezer, seconds=200)
    assert house.modes == []
    assert entry.runtime_data.store.record(VT).hvac_mode == "off"


async def test_restart_with_window_open_waits(
    hass: HomeAssistant, hass_storage, house: FakeHouse, freezer: FrozenDateTimeFactory
) -> None:
    remembered(hass_storage, "heat")
    house.mode, house.window = "off", "on"
    house.write()
    await start(hass, hass_storage, freezer)
    await advance(hass, freezer, seconds=121)
    assert house.modes == []
    assert hass.states.get("binary_sensor.bedroom_heating_fault").state == "on"
    house.window = "off"
    house.write()
    await hass.async_block_till_done()
    await advance(hass, freezer, seconds=31)
    assert house.modes == ["heat"]
    assert hass.states.get("binary_sensor.bedroom_heating_fault").state == "off"


@pytest.mark.parametrize("kwargs", [{"active": False}, {"settings": {"repair": False}}])
async def test_restart_nothing_switched_when_not_allowed(
    hass: HomeAssistant, hass_storage, house: FakeHouse, freezer: FrozenDateTimeFactory, kwargs
) -> None:
    remembered(hass_storage, "heat")
    house.mode = "off"
    house.write()
    entry = await start(hass, hass_storage, freezer, **kwargs)
    await advance(hass, freezer, seconds=400)
    assert house.modes == []
    # Reported and not forgotten: it is switched on once that is allowed.
    assert hass.states.get("binary_sensor.bedroom_heating_fault").state == "on"
    assert entry.runtime_data.store.record(VT).hvac_mode == "heat"
    await entry.runtime_data.async_set_active(True)
    await entry.runtime_data.async_set_repair(True)
    await advance(hass, freezer, seconds=2)
    assert house.modes == ["heat"]
    assert hass.states.get("binary_sensor.bedroom_heating_fault").state == "off"


async def test_restart_off_by_auto_stop_is_no_fault(
    hass: HomeAssistant, hass_storage, house: FakeHouse, freezer: FrozenDateTimeFactory
) -> None:
    remembered(hass_storage, "heat")
    house.mode, house.reason = "off", "hvac_off_auto_start_stop"
    house.write()
    await start(hass, hass_storage, freezer)
    await advance(hass, freezer, seconds=400)
    assert house.modes == []
    assert hass.states.get("binary_sensor.bedroom_heating_fault").state == "off"


async def test_lost_after_being_unavailable(
    hass: HomeAssistant, hass_storage, house: FakeHouse, freezer: FrozenDateTimeFactory
) -> None:
    entry = await setup(hass, hass_storage, zones=[ZONE])
    await advance(hass, freezer, seconds=3)
    assert entry.runtime_data.store.record(VT).hvac_mode == "heat"
    hass.states.async_set(VT, STATE_UNAVAILABLE)
    await hass.async_block_till_done()
    house.mode = "off"
    house.write()
    await hass.async_block_till_done()
    assert entry.runtime_data.store.record(VT).hvac_mode == "heat"
    await advance(hass, freezer, seconds=61)
    assert house.modes == ["heat"]


async def test_mode_is_remembered_across_reload(
    hass: HomeAssistant, hass_storage, house: FakeHouse, freezer: FrozenDateTimeFactory
) -> None:
    entry = await setup(hass, hass_storage, zones=[ZONE])
    await advance(hass, freezer, seconds=3)
    # Off because of the window is not a choice.
    house.mode, house.window, house.reason = "off", "on", "hvac_off_window_detection"
    house.write()
    await hass.async_block_till_done()
    assert entry.runtime_data.store.record(VT).hvac_mode == "heat"
    house.window, house.reason = "off", "hvac_off_manual"
    house.write()
    await hass.async_block_till_done()
    assert await hass.config_entries.async_unload(entry.entry_id)
    records = hass_storage[RUNTIME_STORAGE_KEY]["data"]["records"]
    assert records[VT]["hvac_mode"] == "off"


# ------------------------------------------------------------------ not heating


async def test_fault_is_repaired(
    hass: HomeAssistant, hass_storage, house: FakeHouse, freezer: FrozenDateTimeFactory
) -> None:
    entry = await setup(hass, hass_storage, zones=[ZONE])
    await advance(hass, freezer, seconds=3)
    house.device(temperature=15)
    await hass.async_block_till_done()
    await advance(hass, freezer, minutes=4)
    assert house.modes == []
    assert hass.states.get("binary_sensor.bedroom_heating_fault").state == "off"
    await advance(hass, freezer, minutes=1, seconds=1)
    assert house.modes == ["off"]
    # Its own switching off is not a choice, also when Home Assistant stops now.
    assert entry.runtime_data.store.record(VT).hvac_mode == "heat"
    sensor = hass.states.get("binary_sensor.bedroom_heating_fault")
    assert sensor.state == "on"
    assert sensor.attributes["reasons"] == {VT: "setpoint"}
    await advance(hass, freezer, seconds=26)
    assert house.modes == ["off", "heat"]
    await advance(hass, freezer, seconds=31)
    assert hass.states.get("binary_sensor.bedroom_heating_fault").state == "off"
    (event,) = entry.runtime_data.store.events
    assert (event["kind"], event["want"], event["got"]) == ("repaired", 21, 15)
    assert house.presets == []
    assert issue(hass) is None
    await advance(hass, freezer, hours=3)
    assert house.modes == ["off", "heat"]


async def test_short_fault_is_left_alone(
    hass: HomeAssistant, hass_storage, house: FakeHouse, freezer: FrozenDateTimeFactory
) -> None:
    entry = await setup(hass, hass_storage, zones=[ZONE])
    await advance(hass, freezer, seconds=3)
    house.device(action="idle")
    await hass.async_block_till_done()
    await advance(hass, freezer, minutes=3)
    house.device()
    await hass.async_block_till_done()
    await advance(hass, freezer, minutes=10)
    assert house.modes == []
    assert kinds(entry) == []


async def test_failed_repair_reports_and_backs_off(
    hass: HomeAssistant, hass_storage, house: FakeHouse, freezer: FrozenDateTimeFactory
) -> None:
    entry = await setup(hass, hass_storage, zones=[ZONE])
    await advance(hass, freezer, seconds=3)
    house.stuck = True
    house.device(action="idle")
    await hass.async_block_till_done()

    async def minutes(count: int) -> int:
        """Goes on in small steps and counts the repairs."""
        before = house.modes.count("off")
        for _ in range(count * 6):
            await advance(hass, freezer, seconds=10)
        return house.modes.count("off") - before

    assert await minutes(8) == 1
    assert issue(hass) is None
    assert await minutes(4) == 0
    assert issue(hass) is not None
    assert kinds(entry) == ["failed"]
    assert await minutes(20) == 0
    assert await minutes(6) == 1  # 30 minutes after the first
    assert await minutes(31) == 1
    assert await minutes(100) == 0  # now two hours apart
    assert await minutes(25) == 1
    assert kinds(entry) == ["failed"]  # said once
    assert house.mode == "heat"

    house.stuck = False
    house.device()
    await hass.async_block_till_done()
    await minutes(1)
    assert issue(hass) is None
    assert kinds(entry) == ["repaired", "failed"]


async def test_flapping_fault_is_not_switched_all_the_time(
    hass: HomeAssistant, hass_storage, house: FakeHouse, freezer: FrozenDateTimeFactory
) -> None:
    await setup(hass, hass_storage, zones=[ZONE])
    await advance(hass, freezer, seconds=3)
    for _ in range(3):  # breaks again right after each repair, for 21 minutes
        house.device(temperature=15)
        await hass.async_block_till_done()
        for _ in range(42):
            await advance(hass, freezer, seconds=10)
    assert house.modes == ["off", "heat"]


async def test_switched_off_by_someone_during_repair(
    hass: HomeAssistant, hass_storage, house: FakeHouse, freezer: FrozenDateTimeFactory
) -> None:
    entry = await setup(hass, hass_storage, zones=[ZONE])
    await advance(hass, freezer, seconds=3)
    house.device("off")
    await hass.async_block_till_done()
    await advance(hass, freezer, minutes=5, seconds=1)
    await advance(hass, freezer, seconds=26)
    assert house.modes == ["off", "heat"]
    house.mode = "off"
    house.write(context=Context(user_id="someone"))
    await hass.async_block_till_done()
    for _ in range(10):
        await advance(hass, freezer, minutes=5)
    assert house.modes == ["off", "heat"]
    assert entry.runtime_data.store.record(VT).hvac_mode == "off"


async def test_repair_off_only_reports(
    hass: HomeAssistant, hass_storage, house: FakeHouse, freezer: FrozenDateTimeFactory
) -> None:
    await setup(hass, hass_storage, zones=[ZONE], settings={"repair": False})
    await advance(hass, freezer, seconds=3)
    house.device("off")
    await hass.async_block_till_done()
    await advance(hass, freezer, minutes=6)
    assert house.modes == []
    assert hass.states.get("binary_sensor.bedroom_heating_fault").state == "on"
    switch = "switch.harmony_heating_repair_heating_faults"
    assert hass.states.get(switch).state == "off"
    await hass.services.async_call("switch", "turn_on", {"entity_id": switch}, blocking=True)
    await advance(hass, freezer, seconds=2)
    assert house.modes == ["off"]
    await advance(hass, freezer, seconds=26)
    assert house.modes == ["off", "heat"]


async def test_reload_during_repair_switches_on(
    hass: HomeAssistant, hass_storage, house: FakeHouse, freezer: FrozenDateTimeFactory
) -> None:
    entry = await setup(hass, hass_storage, zones=[ZONE])
    await advance(hass, freezer, seconds=3)
    house.device("off")
    await hass.async_block_till_done()
    await advance(hass, freezer, minutes=5, seconds=1)
    assert house.modes == ["off"]
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    await advance(hass, freezer, seconds=3)
    assert house.modes == ["off", "heat"]


async def start_repair(hass, hass_storage, house, freezer):
    """Up to the point where the repair has switched the thermostat off."""
    entry = await setup(hass, hass_storage, zones=[ZONE])
    await advance(hass, freezer, seconds=3)
    house.device("off")
    await hass.async_block_till_done()
    await advance(hass, freezer, minutes=5, seconds=1)
    assert house.modes == ["off"]
    return entry


@pytest.mark.parametrize("away", [5, 120])
async def test_unavailable_during_repair_is_switched_on(
    hass: HomeAssistant, hass_storage, house: FakeHouse, freezer: FrozenDateTimeFactory, away: int
) -> None:
    await start_repair(hass, hass_storage, house, freezer)

    async def ignored(call: ServiceCall) -> None:
        """Home Assistant skips unavailable entities without an error."""

    hass.states.async_set(VT, STATE_UNAVAILABLE)
    hass.services.async_register("climate", "set_hvac_mode", ignored)
    await hass.async_block_till_done()
    for _ in range(away // 5):
        await advance(hass, freezer, seconds=5)
    hass.services.async_register("climate", "set_hvac_mode", house._mode)
    house.write()
    await hass.async_block_till_done()
    for _ in range(30):
        await advance(hass, freezer, seconds=5)
    assert house.modes == ["off", "heat"]
    # And it is watched again.
    house.device("off")
    await hass.async_block_till_done()
    for _ in range(40):
        await advance(hass, freezer, minutes=1)
    assert house.modes == ["off", "heat", "off", "heat"]


async def test_zone_deleted_during_repair_is_switched_on(
    hass: HomeAssistant, hass_storage, house: FakeHouse, freezer: FrozenDateTimeFactory
) -> None:
    entry = await start_repair(hass, hass_storage, house, freezer)
    engine = entry.runtime_data
    await engine.async_delete_zone(next(iter(engine.zones)))
    for _ in range(10):
        await advance(hass, freezer, minutes=1)
    assert house.modes == ["off", "heat"]
    assert not engine.watch.faults and not engine.watch.lost


async def test_reload_takes_the_issue_back(
    hass: HomeAssistant, hass_storage, house: FakeHouse, freezer: FrozenDateTimeFactory
) -> None:
    entry = await setup(hass, hass_storage, zones=[ZONE])
    await advance(hass, freezer, seconds=3)
    house.stuck = True
    house.device(action="idle")
    await hass.async_block_till_done()
    for _ in range(80):
        await advance(hass, freezer, seconds=10)
    assert issue(hass) is not None
    assert await hass.config_entries.async_unload(entry.entry_id)
    assert issue(hass) is None


async def test_state_reaches_the_panel(
    hass: HomeAssistant, hass_storage, house: FakeHouse, freezer: FrozenDateTimeFactory, hass_ws_client
) -> None:
    assert await async_setup_component(hass, "http", {})
    await async_register_static_path(hass)
    await setup(hass, hass_storage, zones=[ZONE])
    await advance(hass, freezer, seconds=3)
    house.device("off")
    await hass.async_block_till_done()
    await advance(hass, freezer, minutes=5, seconds=1)
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": f"{DOMAIN}/subscribe"})
    assert (await client.receive_json())["success"]
    state = (await client.receive_json())["event"]
    assert state["settings"]["repair"] is True
    assert state["events"] == []
    fault = state["thermostats"][VT]["fault"]
    assert (fault["reason"], fault["attempts"]) == ("device_off", 1)


async def test_own_sensor_is_reported_but_not_switched(
    hass: HomeAssistant, hass_storage, house: FakeHouse, freezer: FrozenDateTimeFactory
) -> None:
    entry = await setup(hass, hass_storage, zones=[ZONE])
    await advance(hass, freezer, seconds=3)

    def write(action: str, current: float) -> None:
        hass.states.async_set(
            DEVICE, "heat", {"temperature": 21, "hvac_action": action, "current_temperature": current}
        )

    write("idle", 25.5)
    await hass.async_block_till_done()
    await advance(hass, freezer, minutes=4)
    assert issue(hass) is None
    for _ in range(3):
        await advance(hass, freezer, minutes=31)
    assert house.modes == []
    found = issue(hass)
    assert found.translation_key == "not_heating_own_sensor"
    assert (found.translation_placeholders["measured"], found.translation_placeholders["target"]) == ("25.5", "21")
    assert entry.runtime_data.watch.status(VT)["reason"] == "own_sensor"
    # Still not heating when its own sensor is cold: now switching is worth a try, after the usual time.
    write("idle", 19)
    await hass.async_block_till_done()
    assert house.modes == []
    await advance(hass, freezer, minutes=5, seconds=1)
    assert house.modes == ["off"]

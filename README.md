# HArmony Heating

Weekly heating plans for Home Assistant that switch thermostat **presets** per zone instead of setting
temperatures. It was made for [Versatile Thermostat](https://github.com/jmcollin78/versatile_thermostat) (VTherm),
where the temperatures live in the thermostat's presets (`frost`, `eco`, `comfort`, `boost`) and a plan only has to
say which preset is on. VTherm is not required, and thermostats without presets work too: see
[Requirements](#requirements).

It belongs to the HArmony family with [HArmony 3D](https://github.com/frcarlo/HArmony-3D) and
[HArmony Strategy](https://github.com/frcarlo/ha-auto-dashboard), and works without them. Up to version 0.3.0 it was called
*Preset Heating Schedule*. The domain is still `preset_schedule`, so entities, plans and automations stay as they are.

A sidebar panel shows each zone's week as a timeline, in steps of 15 minutes.

![The panel with three zones, their weekly plans and thermostats](https://raw.githubusercontent.com/frcarlo/HArmony-Heating/main/docs/panel.png)

## Features

- **Zones**: one plan for several thermostats (for example living room, dining room and kitchen).
- **Blocks choose a preset**, not a temperature: frost, eco, comfort or boost. Each day is a run of blocks from 00:00 to 24:00.
- **Boost window**: a shared weekly window (for example Mon–Fri 05:30–08:00). Zones that take part run on boost in it,
  over their eco and comfort blocks; frost blocks stay frost. When the window ends, the zone goes back to its plan.
- **Manual changes**: when a thermostat is turned by hand (VTherm switches to preset `none`), it is left alone for a
  set time (default 2 hours), even across block changes, and then goes back to the plan.
- **Kept presets**: frost or boost that someone else chose (by hand, an automation, VTherm's own timed preset) is not
  overwritten. It stays until *Back to schedule*.
- **Back to schedule** per thermostat, per zone (button entity) or for everything (action).
- **Away**: when all chosen persons are away (after a delay, default 10 minutes), every zone runs at most on eco
  (or frost, if you choose). When someone comes home, the plan is back at once. Persons whose location is unknown do
  not count. A select entity forces home or away, for example on holiday.
- **After a restart**, and when a thermostat comes back after being unavailable, it is set to the plan's preset
  (keeping manual and kept presets).
- **Back on after a restart**: a thermostat that was heating before and comes back switched off is switched on again.
- **Heating faults**: notices when a Versatile Thermostat asks for heat but the thermostat beneath it does not follow,
  switches it off and on once, and keeps a log in the panel. If that does not help, it shows up under *Repairs*.
- **Dry run**: with *Control thermostats* off nothing is set; the panel shows what would be set. Use it to compare
  with an existing automation before switching over.
- **Import from schedule helpers**: each `schedule` helper becomes a zone (inside a block comfort, outside eco), and
  one helper can become the boost window.

## Requirements

Home Assistant 2026.10 or newer. Versatile Thermostat is recommended, but **not required**:

| | Versatile Thermostat (*over climate*) | Other thermostat with presets | Thermostat without presets |
| --- | --- | --- | --- |
| Weekly plan, boost window, away | yes | yes | yes, with [temperatures](#thermostats-without-presets) |
| Manual changes end after a set time | yes | if it switches to preset `none` when turned by hand | yes |
| Heating faults and their repair | yes | no | no |

The presets must be named exactly `frost`, `eco`, `comfort` and `boost`. A thermostat that lacks `eco` or `comfort`
counts as one without presets. One that has both but lacks `frost` or `boost` works as long as its plan does not use them.

## Installation

[![Open HArmony Heating in HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=frcarlo&repository=HArmony-Heating&category=integration)

1. Use the button, or search for *HArmony Heating* in HACS, and download it. If the search does not find it, add
   `https://github.com/frcarlo/HArmony-Heating` in HACS as a custom repository of the type *Integration*.
2. Restart Home Assistant.
3. Add *HArmony Heating* under *Settings → Devices & services*.

Without HACS: copy `custom_components/preset_schedule` into your `config/custom_components`, then go on with step 2.

Then open **HArmony Heating** in the sidebar, add zones (or import schedule helpers), pick the thermostats of each
zone, check the plans in dry run, and turn on **Control thermostats**.

## Entities

| Entity | What it does |
| --- | --- |
| `switch.…_control_thermostats` | Off: dry run, nothing is set. |
| `switch.…_boost_window` | Turns the boost window on or off (for example in school holidays). |
| `switch.…_repair_heating_faults` | Off: faults are only reported, nothing is switched off or on. |
| `select.…_presence_mode` | Automatic, home or away. |
| `sensor.…_presence` | Home or away, as the scheduler sees it. |
| `sensor.<zone>_preset` | The preset the zone wants now; attributes `next_change`, `next_preset`, `manual`, `kept`. |
| `switch.<zone>_schedule` | Off: the zone's thermostats are left alone. |
| `binary_sensor.<zone>_heating_fault` | On while a thermostat of the zone has a fault; attributes `thermostats`, `reasons`. |
| `button.<zone>_back_to_schedule` | Ends manual and kept presets in the zone. |

## Actions

- `preset_schedule.resume`: back to schedule for a `zone_id`, an `entity_id`, or everything.
- `preset_schedule.import_schedules`: create or update zones from schedule helpers, for example

  ```yaml
  action: preset_schedule.import_schedules
  data:
    zones:
      - schedule: schedule.heating_living_area
        name: Living area
        thermostats: [climate.living_room, climate.kitchen]
        boost: true
    boost_schedule: schedule.heating_boost_morning
  ```

## How it decides

The zone's wanted preset is worked out from three things, in this order:

1. Away: the plan's preset, at most the away preset.
2. Boost window, if the zone takes part and the block is eco or comfort: boost.
3. Otherwise the block's preset.

Thermostats are set when the wanted preset changes (block change, boost start or end, coming home, leaving), when the
plan is edited, after a restart and when a thermostat comes back. A thermostat on eco or comfort, or on a preset the
scheduler set itself, follows the plan. Preset `none` is a manual change. Frost or boost set by someone else is kept.

## Thermostats without presets

They get the temperature a preset stands for. By default frost is 7°, eco 18°, comfort 21° and boost 24°. Change them
in the panel's settings, or for one zone in the zone's dialog. A zone can mix thermostats with and without presets.

- Any other target temperature is a manual change. It ends after the set time, like on a VTherm.
- The plan does not switch a thermostat on. While it is off or not heating it is left alone, and about 10 seconds after
  it is switched on it gets the plan's temperature.
- If a thermostat rounds a temperature (up to 0.5°) or takes up to a minute to report it, that is not a manual change. If
  it does not take the temperature at all, it is sent again, three times in total.
- A thermostat that a VTherm controls cannot be added. Add the VTherm instead.

## Heating faults

A fault is reported when it lasts 5 minutes. The thermostat must be in heat mode, at least 0.5° below its target, with
no window open and VTherm's safety mode off. Then one of these is a fault:

- the thermostat beneath it is off,
- its target is more than 1° below the VTherm's,
- the thermostat beneath it cannot be reached (it is only reported, as switching cannot reach it either),
- the valve is asked to open 50 % or more, but the thermostat beneath it reports that it is not heating. If the device has
  a hysteresis that Home Assistant knows (Sonoff TRVZB: *temperature accuracy*), the room must be further below the target
  than that.

One case is reported but not switched: the device closes because its own sensor at the warm radiator has reached the
target, while the room is still colder. Let the device use the room temperature then (Sonoff TRVZB: set *Temperature
sensor* to `remote_temperature` and have the VTherm send the room temperature to it).

The panel and the message under *Repairs* show the battery, signal strength and last contact of the device and say when
one of them is the likely cause. They come from the other entities of the device. Zigbee2MQTT and ZHA keep the sensors for
link quality and last contact disabled; enable them on the device's page to have them checked.

This needs a VTherm of the type *over climate*. The repair switches the VTherm off, waits 25 seconds and switches it back
to the mode it had. The next try is at the earliest 30 minutes later, after the third try 2 hours. A thermostat that
someone switched off stays off, and one that is off for an open window is switched on only after the window is closed.
Nothing is switched in dry run or in zones that are turned off. A thermostat that a restart switched off is then only
reported, and switched on once switching is allowed again.

## Development

```bash
uv venv -p 3.14 .venv
uv pip install -p .venv/bin/python -r requirements_test.txt
.venv/bin/python -m pytest
```

The sidebar panel is built with [Lit](https://lit.dev). Its sources are in `frontend/src` (one module per component:
panel, zone card, week, dialog frame and the day, zone, settings and import editors). esbuild bundles them into
`custom_components/preset_schedule/frontend/preset-schedule-panel.js`, which is committed so HACS installs work
without a build. After changing the sources, rebuild and commit the bundle too; CI checks that it is up to date.

```bash
cd frontend
npm ci
npm run build   # or: npm run watch
```

`dev/run.sh` starts a local Home Assistant on <http://localhost:8124> with the integration and fake VTherm-like
thermostats (`dev/fake_vtherm`), with login bypassed for 127.0.0.1. It needs a few more packages in the venv
(`home-assistant-frontend`, `pyspeex-noise`, `pymicro-vad`, `hassil`, `home-assistant-intents`, in the versions of
Home Assistant's `package_constraints.txt`).

## License

MIT

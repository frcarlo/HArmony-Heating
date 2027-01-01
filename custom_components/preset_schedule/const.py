"""Constants for HArmony Heating."""

from __future__ import annotations

DOMAIN = "preset_schedule"
TITLE = "HArmony Heating"
# Until 0.3.0. An entry that still has it as its title gets the new one.
OLD_TITLE = "Preset Heating Schedule"

STORAGE_KEY = DOMAIN
STORAGE_VERSION = 1
RUNTIME_STORAGE_KEY = f"{DOMAIN}.runtime"
RUNTIME_STORAGE_VERSION = 1
SAVE_DELAY = 5

SIGNAL_UPDATED = f"{DOMAIN}_updated"

PANEL_URL_PATH = "preset-schedule"
PANEL_COMPONENT = "preset-schedule-panel"
PANEL_FILENAME = "preset-schedule-panel.js"
PANEL_ICON = "mdi:radiator"
STATIC_URL = f"/{DOMAIN}_static"

WEEKDAYS = ("mon", "tue", "wed", "thu", "fri", "sat", "sun")
SLOT_MINUTES = 15
MINUTES_PER_DAY = 24 * 60

PRESET_NONE = "none"
PRESET_FROST = "frost"
PRESET_ECO = "eco"
PRESET_COMFORT = "comfort"
PRESET_BOOST = "boost"
# Internal: a thermostat without presets that the scheduler has not set yet.
PRESET_UNSET = "unset"
# Presets a block can choose, lowest to highest.
PLAN_PRESETS = (PRESET_FROST, PRESET_ECO, PRESET_COMFORT, PRESET_BOOST)
# Presets the schedule may replace even when it did not set them itself.
FOLLOWING_PRESETS = (PRESET_ECO, PRESET_COMFORT)

PRESENCE_AUTO = "auto"
PRESENCE_HOME = "home"
PRESENCE_AWAY = "away"
PRESENCE_MODES = (PRESENCE_AUTO, PRESENCE_HOME, PRESENCE_AWAY)

DEFAULT_MANUAL_MINUTES = 120
DEFAULT_AWAY_PRESET = PRESET_ECO
DEFAULT_AWAY_DELAY_MINUTES = 10
DEFAULT_START_DELAY_SECONDS = 120
# What the presets stand for on thermostats that have none, in °C and °F.
DEFAULT_TEMPERATURES_C = {PRESET_FROST: 7.0, PRESET_ECO: 18.0, PRESET_COMFORT: 21.0, PRESET_BOOST: 24.0}
DEFAULT_TEMPERATURES_F = {PRESET_FROST: 45.0, PRESET_ECO: 64.0, PRESET_COMFORT: 70.0, PRESET_BOOST: 75.0}
# Such a thermostat has this long to report a temperature, and is asked this often.
REPORT_SECONDS = 60
REPORT_TRIES = 3
# Switched on, it may first restore its old temperature.
REJOIN_SECONDS = 10
# Wait this long after a thermostat comes back before syncing it.
RETURN_DELAY_SECONDS = 60
# Let changes that happen at the same moment settle before acting.
SETTLE_SECONDS = 2

# The watch: a thermostat that should heat but does not, for this long, is switched off and on.
FAULT_MINUTES = 5
REPAIR_OFF_SECONDS = 25
REPAIR_SETTLE_SECONDS = 30
# When that did not help: the first tries this far apart, later ones further.
RETRY_MINUTES = 30
RETRY_SHORT_COUNT = 3
RETRY_LONG_MINUTES = 120
FORGET_HOURS = 6
# Room this far below the target, device this far below the thermostat, valve at least this far open.
FAULT_BELOW_TARGET = 0.5
FAULT_SETPOINT = 1.0
FAULT_VALVE = 50
# Device behind a fault: battery in percent, Zigbee link quality (0-255), hours without a message.
BATTERY_LOW = 15
LINK_WEAK = 30
SILENT_HOURS = 3

EVENT_RESTORED = "restored"
EVENT_REPAIRED = "repaired"
EVENT_CLEARED = "cleared"
EVENT_FAILED = "failed"
MAX_EVENTS = 50

ATTR_ZONE_ID = "zone_id"
ATTR_ENTITY_ID = "entity_id"

"""Binary sensors: whether a zone has a thermostat that does not heat although it should."""

from __future__ import annotations

from typing import Any

from homeassistant.components.binary_sensor import BinarySensorDeviceClass, BinarySensorEntity
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import PresetScheduleConfigEntry
from .entity import ZoneEntity
from .models import Zone


async def async_setup_entry(
    hass: HomeAssistant,
    entry: PresetScheduleConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    engine = entry.runtime_data

    @callback
    def add_zones(zones: list[Zone]) -> None:
        async_add_entities(ZoneFaultSensor(engine, zone, "fault") for zone in zones)

    add_zones(list(engine.zones.values()))
    entry.async_on_unload(engine.register_zone_adder(add_zones))


class ZoneFaultSensor(ZoneEntity, BinarySensorEntity):
    _attr_translation_key = "fault"
    _attr_device_class = BinarySensorDeviceClass.PROBLEM

    def _faults(self) -> dict[str, dict[str, Any]]:
        zone = self.zone
        if zone is None:
            return {}
        found = {t: self.engine.watch.status(t) for t in zone.thermostats}
        return {entity_id: fault for entity_id, fault in found.items() if fault}

    @property
    def is_on(self) -> bool:
        return bool(self._faults())

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        faults = self._faults()
        return {
            "thermostats": list(faults),
            "reasons": {entity_id: fault["reason"] for entity_id, fault in faults.items()},
        }

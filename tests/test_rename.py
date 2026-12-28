"""The integration was called Preset Heating Schedule until 0.3.0."""

from __future__ import annotations

from homeassistant.components.frontend import DATA_PANELS
from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr, entity_registry as er
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.preset_schedule.const import DOMAIN, PANEL_URL_PATH, TITLE


@pytest.mark.parametrize(
    ("title", "expected"),
    [("Preset Heating Schedule", "HArmony Heating"), ("My heating", "My heating")],
)
async def test_existing_installation(hass: HomeAssistant, title: str, expected: str) -> None:
    """The old title is replaced, one chosen by the user is not, and entity ids stay."""
    entry = MockConfigEntry(domain=DOMAIN, unique_id=DOMAIN, title=title)
    entry.add_to_hass(hass)
    dr.async_get(hass).async_get_or_create(
        config_entry_id=entry.entry_id,
        identifiers={(DOMAIN, entry.entry_id)},
        name="Preset Heating Schedule",
    )
    registry = er.async_get(hass)
    old = registry.async_get_or_create(
        "switch",
        DOMAIN,
        f"{entry.entry_id}_repair",
        config_entry=entry,
        suggested_object_id="preset_heating_schedule_repair_heating_faults",
    )
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()

    assert entry.title == expected
    hub = dr.async_get(hass).async_get_device_by_identifier((DOMAIN, entry.entry_id), entry.entry_id)
    assert hub is not None and hub.name == "HArmony Heating"
    assert old.entity_id == "switch.preset_heating_schedule_repair_heating_faults"
    assert hass.states.get(old.entity_id) is not None
    assert registry.async_get_entity_id("switch", DOMAIN, f"{entry.entry_id}_repair") == old.entity_id


@pytest.mark.parametrize("language", ["de", "en"])
async def test_sidebar_shows_the_name(hass: HomeAssistant, language: str) -> None:
    hass.config.language = language
    entry = MockConfigEntry(domain=DOMAIN, unique_id=DOMAIN, title=TITLE)
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert hass.data[DATA_PANELS][PANEL_URL_PATH].sidebar_title == TITLE

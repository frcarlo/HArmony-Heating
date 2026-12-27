// What the watch found and repaired, newest first.
import { LitElement, css, html } from "lit";
import { base } from "./styles.js";
import { translator } from "./i18n.js";
import { define, fire, formatDateTime, thermostatName } from "./util.js";

const SHORT = 5;

class PresetScheduleFaultLog extends LitElement {
  static properties = {
    hass: { attribute: false },
    events: { attribute: false },
    _all: { state: true },
  };

  constructor() {
    super();
    this._all = false;
  }

  render() {
    const { hass, events } = this;
    if (!events?.length) return "";
    const { t, event } = translator(hass);
    const shown = this._all ? events : events.slice(0, SHORT);
    return html`
      <ul>
        ${shown.map((e) => html`
          <li class=${e.kind}>
            <ha-icon icon=${e.kind === "failed" ? "mdi:alert" : "mdi:check"}></ha-icon>
            <time datetime=${e.time}>${formatDateTime(hass, e.time)}</time>
            <button class="name" @click=${() => fire(this, "hass-more-info", { entityId: e.entity_id })}>
              ${thermostatName(hass, e.entity_id)}</button>
            <span>${event(e)}</span>
          </li>`)}
      </ul>
      ${events.length > SHORT ? html`
        <button class="text" aria-expanded=${this._all} @click=${() => { this._all = !this._all; }}>
          ${this._all ? t.log_less : t.log_more}</button>` : ""}`;
  }

  static styles = [base, css`
    :host { display: block; }
    ul { list-style: none; margin: 0; padding: 0; }
    li {
      display: grid; grid-template-columns: 20px 92px 140px 1fr; gap: 4px 10px; align-items: center;
      padding: 8px 0; font-size: 14px; --mdc-icon-size: 18px;
    }
    li + li { border-top: 1px solid var(--divider-color); }
    ha-icon { color: var(--success-color, #43a047); }
    .failed ha-icon { color: var(--warning-color, #ffa600); }
    time { color: var(--secondary-text-color); font-size: 13px; font-variant-numeric: tabular-nums; }
    .name {
      border: 0; background: none; padding: 0; font-weight: 500; text-align: left;
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    }
    @media (max-width: 600px) {
      li { grid-template-columns: 20px auto 1fr; }
      li span { grid-column: 2 / -1; }
      .name { order: 0; }
    }
  `];
}

define("preset-schedule-fault-log", PresetScheduleFaultLog);

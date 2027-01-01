// Number fields for what the presets stand for on thermostats without presets.
import { html } from "lit";
import { PRESETS } from "./util.js";

// An empty field is left out; `fallback` shows what applies then.
export const temperatureFields = ({ values, fallback = {}, preset, unit, onChange }) => html`
  <div class="form-grid temperatures">
    ${PRESETS.map((p) => html`<label>${preset(p)} (${unit})
      <input type="number" min="0" max="100" step="0.5" .value=${values[p] == null ? "" : String(values[p])}
        placeholder=${fallback[p] ?? ""} @change=${(ev) => {
          const next = { ...values };
          if (ev.target.value === "") delete next[p];
          else next[p] = Number(ev.target.value);
          onChange(next);
        }}></label>`)}
  </div>`;

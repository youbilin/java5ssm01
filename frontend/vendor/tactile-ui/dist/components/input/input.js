import { css as h, nothing as s, html as l } from "lit";
import { property as r, state as p, query as c } from "lit/decorators.js";
import { FormControlElement as v } from "../../primitives/form-control.js";
import { fieldStyles as b } from "../../styles/primitives.js";
import { sharedStyles as f } from "../../styles/shared.js";
var m = Object.defineProperty, e = (n, t, o, y) => {
  for (var i = void 0, d = n.length - 1, u; d >= 0; d--)
    (u = n[d]) && (i = u(t, o, i) || i);
  return i && m(t, o, i), i;
};
class a extends v {
  constructor() {
    super(...arguments), this.value = "", this.type = "text", this.label = "", this.placeholder = "", this.hint = "", this.error = "", this.clearable = !1, this.readonly = !1, this.focused = !1, this.defaultValue = "", this.handleInput = (t) => {
      this.value = t.target.value, this.dispatchEvent(
        new CustomEvent("t-input", {
          detail: { value: this.value },
          bubbles: !0,
          composed: !0
        })
      );
    }, this.handleChange = () => {
      this.dispatchEvent(
        new CustomEvent("t-change", {
          detail: { value: this.value },
          bubbles: !0,
          composed: !0
        })
      );
    }, this.handleClear = () => {
      this.value = "", this.inputEl?.focus(), this.dispatchEvent(
        new CustomEvent("t-input", {
          detail: { value: "" },
          bubbles: !0,
          composed: !0
        })
      ), this.dispatchEvent(
        new CustomEvent("t-change", {
          detail: { value: "" },
          bubbles: !0,
          composed: !0
        })
      );
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.defaultValue = this.value;
  }
  static {
    this.styles = [
      f,
      b,
      h`
      :host {
        display: block;
        width: 100%;
      }

      .well {
        display: flex;
        align-items: center;
        gap: var(--t-space-2);
        height: var(--t-input-height, var(--t-control-h-md));
        padding: 0 var(--t-space-2-5);
        border: 0;
        border-radius: var(--t-input-radius, var(--t-radius-md));
        background-color: var(--t-bg-surface);
        box-shadow: inset 0 0 0 1px var(--t-hairline-control);
        transition:
          background-color var(--t-dur-fast) var(--t-ease-out),
          box-shadow 170ms var(--t-ease-out);
      }

      .well:hover:not([data-disabled]):not([data-focused]) {
        box-shadow: inset 0 0 0 1px var(--t-hairline-strong);
      }

      .well[data-focused] {
        background-color: var(--t-bg-surface);
        box-shadow: var(--t-shadow-field-focus);
      }

      .well[data-invalid] {
        box-shadow: inset 0 0 0 1px var(--t-danger);
      }

      .well[data-invalid][data-focused] {
        box-shadow: var(--t-shadow-field-invalid-focus);
      }

      .well[data-disabled] {
        opacity: 0.45;
        cursor: not-allowed;
      }

      input {
        flex: 1;
        min-width: 0;
        height: 100%;
        padding: 0;
        margin: 0;
        border: 0;
        background: transparent;
        color: var(--t-fg-primary);
        font-family: inherit;
        font-size: var(--t-text-md);
        font-variant-numeric: tabular-nums;
        outline: none;
      }

      input::placeholder {
        color: var(--t-fg-muted);
      }

      .clear-btn {
        position: relative;
        display: inline-grid;
        place-items: center;
        width: 18px;
        height: 18px;
        padding: 0;
        border: 0;
        border-radius: var(--t-radius-pill);
        background: var(--t-hover-fill);
        color: var(--t-fg-secondary);
        cursor: pointer;
        flex-shrink: 0;
        opacity: 0;
        transform: scale3d(0.72, 0.72, 1);
        pointer-events: none;
        will-change: transform, opacity;
        transition:
          opacity 140ms var(--t-ease-out),
          transform 160ms var(--t-ease-out),
          background-color var(--t-dur-fast) var(--t-ease-out),
          color var(--t-dur-fast) var(--t-ease-out);
      }

      .clear-btn::after {
        content: '';
        position: absolute;
        inset: -6px;
      }

      .clear-btn[data-visible] {
        opacity: 1;
        transform: scale3d(1, 1, 1);
        pointer-events: auto;
      }

      .clear-btn:hover {
        background: var(--t-active-fill);
        color: var(--t-fg-primary);
      }

      .clear-btn:active {
        transform: scale3d(0.95, 0.95, 1);
      }
    `
    ];
  }
  updated(t) {
    super.updated(t), (t.has("value") || t.has("required") || t.has("error") || t.has("disabled")) && this.syncFormState();
  }
  syncFormState() {
    this.syncValidity({
      formValue: this.value,
      isEmpty: !this.value.trim(),
      error: this.error,
      anchor: this.inputEl
    });
  }
  formResetCallback() {
    this.value = this.defaultValue;
  }
  focus(t) {
    this.inputEl?.focus(t);
  }
  render() {
    const t = this.clearable && !!this.value && !this.disabled && !this.readonly, o = !!this.error;
    return l`
      <div class="field">
        ${this.label ? l`
              <label class="label" part="label" @click=${() => this.focus()}>
                <span>${this.label}</span>
                ${this.required ? l`<span class="req" aria-hidden="true">*</span>` : s}
              </label>
            ` : s}

        <div
          part="well"
          class="well"
          ?data-focused=${this.focused}
          ?data-invalid=${o}
          ?data-disabled=${this.disabled}
        >
          <slot name="prefix"></slot>
          <input
            part="input"
            .type=${this.type}
            .value=${this.value}
            placeholder=${this.placeholder}
            ?disabled=${this.disabled}
            ?readonly=${this.readonly}
            ?required=${this.required}
            minlength=${this.minlength ?? s}
            maxlength=${this.maxlength ?? s}
            aria-invalid=${o ? "true" : "false"}
            @focus=${() => {
      this.focused = !0;
    }}
            @blur=${() => {
      this.focused = !1;
    }}
            @input=${this.handleInput}
            @change=${this.handleChange}
          />
          ${this.clearable ? l`
                <button
                  type="button"
                  class="clear-btn"
                  part="clear"
                  aria-label="Clear input"
                  aria-hidden=${t ? "false" : "true"}
                  tabindex=${t ? 0 : -1}
                  ?data-visible=${t}
                  @click=${this.handleClear}
                >
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.75"
                    stroke-linecap="round"
                  >
                    <path d="M2 2L8 8M8 2L2 8" />
                  </svg>
                </button>
              ` : s}
          <slot name="suffix"></slot>
        </div>

        ${this.error ? l`<div class="meta error" part="error" role="alert">
              ${this.error}
            </div>` : this.hint ? l`<div class="meta" part="hint">${this.hint}</div>` : s}
      </div>
    `;
  }
}
e([
  r({ type: String })
], a.prototype, "value");
e([
  r({ type: String })
], a.prototype, "type");
e([
  r({ type: String })
], a.prototype, "label");
e([
  r({ type: String })
], a.prototype, "placeholder");
e([
  r({ type: String })
], a.prototype, "hint");
e([
  r({ type: String })
], a.prototype, "error");
e([
  r({ type: Boolean, reflect: !0 })
], a.prototype, "clearable");
e([
  r({ type: Boolean, reflect: !0 })
], a.prototype, "readonly");
e([
  r({ type: Number })
], a.prototype, "minlength");
e([
  r({ type: Number })
], a.prototype, "maxlength");
e([
  p()
], a.prototype, "focused");
e([
  c("input")
], a.prototype, "inputEl");
export {
  a as TInput
};

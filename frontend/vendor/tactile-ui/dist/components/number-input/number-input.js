import { css as m, nothing as l, html as h } from "lit";
import { property as o, state as c, query as b } from "lit/decorators.js";
import { FormControlElement as f } from "../../primitives/form-control.js";
import { fieldStyles as v } from "../../styles/primitives.js";
import { sharedStyles as y } from "../../styles/shared.js";
var g = Object.defineProperty, a = (u, t, e, s) => {
  for (var i = void 0, r = u.length - 1, d; r >= 0; r--)
    (d = u[r]) && (i = d(t, e, i) || i);
  return i && g(t, e, i), i;
};
class n extends f {
  constructor() {
    super(...arguments), this.value = 0, this.min = -1 / 0, this.max = 1 / 0, this.step = 1, this.label = "", this.hint = "", this.error = "", this.unit = "", this.size = "md", this.readonly = !1, this.scrub = !1, this.focused = !1, this.draft = null, this.defaultValue = 0, this.scrubStartX = 0, this.scrubStartValue = 0, this.scrubPointerId = -1, this.scrubChanged = !1, this.stopHold = () => {
      window.clearTimeout(this.holdDelayTimer), window.clearInterval(this.holdRepeatTimer), this.holdDelayTimer = void 0, this.holdRepeatTimer = void 0;
    }, this.finishHold = () => {
      const t = this.holdRepeatTimer !== void 0;
      this.stopHold(), t && this.emitValue("t-change", this.value);
    }, this.handleInput = (t) => {
      const e = t.target.value;
      this.draft = e;
      const s = Number.parseFloat(e);
      if (Number.isFinite(s)) {
        const i = this.clampValue(s);
        i !== this.value && (this.value = i, this.emitValue("t-input", i));
      }
    }, this.handleBlur = () => {
      this.focused = !1, this.commitDraft();
    }, this.handleKeyDown = (t) => {
      if (this.disabled || this.readonly) return;
      const e = t.shiftKey ? 10 : 1;
      switch (t.key) {
        case "ArrowUp":
          t.preventDefault(), this.stepBy(1, e, !0);
          return;
        case "ArrowDown":
          t.preventDefault(), this.stepBy(-1, e, !0);
          return;
        case "Home":
          Number.isFinite(this.min) && (t.preventDefault(), this.applyValue(this.min, !0));
          return;
        case "End":
          Number.isFinite(this.max) && (t.preventDefault(), this.applyValue(this.max, !0));
          return;
        case "Enter":
          this.commitDraft();
          return;
      }
    }, this.handleLabelPointerDown = (t) => {
      if (!this.scrub || this.disabled || this.readonly || t.button !== 0) return;
      const e = t.currentTarget;
      this.scrubPointerId = t.pointerId, this.scrubStartX = t.clientX, this.scrubStartValue = this.value, this.scrubChanged = !1, e.setPointerCapture(t.pointerId);
    }, this.handleLabelPointerMove = (t) => {
      if (t.pointerId !== this.scrubPointerId) return;
      const e = t.clientX - this.scrubStartX, s = Math.trunc(e / 6), i = t.shiftKey ? 10 : 1, r = this.clampValue(this.scrubStartValue + s * this.step * i);
      r !== this.value && (this.scrubChanged = !0, this.value = r, this.draft = null, this.emitValue("t-input", r));
    }, this.handleLabelPointerUp = (t) => {
      if (t.pointerId !== this.scrubPointerId) return;
      const e = t.currentTarget;
      e.hasPointerCapture(t.pointerId) && e.releasePointerCapture(t.pointerId), this.scrubPointerId = -1, this.scrubChanged && (this.scrubChanged = !1, this.emitValue("t-change", this.value));
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.value = this.clampValue(this.value), this.defaultValue = this.value;
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.stopHold();
  }
  static {
    this.styles = [
      y,
      v,
      m`
      :host {
        display: block;
        width: 100%;
      }

      .label {
        width: fit-content;
      }

      :host([scrub]:not([disabled]):not([readonly])) .label {
        cursor: ew-resize;
        user-select: none;
      }

      .well {
        display: flex;
        align-items: stretch;
        height: var(--t-number-height, var(--t-control-h-md));
        border: 0;
        border-radius: var(--t-input-radius, var(--t-radius-md));
        background-color: var(--t-bg-surface);
        box-shadow: inset 0 0 0 1px var(--t-hairline-control);
        overflow: hidden;
        transition:
          background-color var(--t-dur-fast) var(--t-ease-out),
          box-shadow 170ms var(--t-ease-out);
      }

      :host([size='sm']) .well {
        height: var(--t-control-h-sm);
        border-radius: var(--t-input-radius, var(--t-radius-sm));
      }

      :host([size='lg']) .well {
        height: var(--t-control-h-lg);
        border-radius: var(--t-input-radius, var(--t-radius-lg));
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

      .input-wrap {
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 0 var(--t-space-2-5);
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

      :host([size='sm']) input {
        font-size: var(--t-text-xs);
      }

      input:disabled {
        cursor: not-allowed;
      }

      .unit {
        font-family: var(--t-font-mono);
        font-size: 11px;
        color: var(--t-fg-muted);
        user-select: none;
        flex-shrink: 0;
      }

      .stepper {
        display: inline-flex;
        align-items: stretch;
        flex-shrink: 0;
        border-left: 1px solid var(--t-divider);
      }

      .step-btn {
        appearance: none;
        width: 28px;
        border: 0;
        margin: 0;
        padding: 0;
        background: transparent;
        color: var(--t-fg-secondary);
        display: inline-grid;
        place-items: center;
        cursor: pointer;
        user-select: none;
        outline: none;
        transform: translate3d(0, 0, 0) scale3d(1, 1, 1);
        transition:
          transform 90ms cubic-bezier(0.22, 1, 0.36, 1),
          background-color 65ms var(--t-ease-out),
          color 65ms var(--t-ease-out);
      }

      :host([size='sm']) .step-btn {
        width: 24px;
      }

      :host([size='lg']) .step-btn {
        width: 32px;
      }

      .step-btn + .step-btn {
        border-left: 1px solid var(--t-divider);
      }

      .step-btn:hover:not(:disabled) {
        background-color: var(--t-hover-fill);
        color: var(--t-fg-primary);
      }

      .step-btn:active:not(:disabled) {
        background-color: var(--t-active-fill);
        transform: translate3d(0, 0, 0) scale3d(0.92, 0.92, 1);
        transition:
          transform 26ms cubic-bezier(0.2, 0, 0, 1),
          background-color 30ms var(--t-ease-out),
          color 30ms var(--t-ease-out);
      }

      .step-btn:disabled {
        opacity: 0.34;
        cursor: not-allowed;
      }

      .step-btn svg {
        width: 12px;
        height: 12px;
      }
    `
    ];
  }
  getDecimals() {
    if (this.precision !== void 0 && Number.isFinite(this.precision))
      return Math.max(0, Math.floor(this.precision));
    const t = String(this.step), e = t.indexOf(".");
    return e === -1 ? 0 : t.length - e - 1;
  }
  clampValue(t) {
    const e = Number.isFinite(t) ? t : Number.isFinite(this.min) ? this.min : 0, s = Number.isFinite(this.min) ? this.min : -1 / 0, i = Number.isFinite(this.max) ? this.max : 1 / 0, r = Math.min(i, Math.max(s, e)), p = 10 ** this.getDecimals();
    return Math.round(r * p) / p;
  }
  formatValue(t) {
    const e = this.getDecimals();
    return e > 0 ? t.toFixed(e) : String(t);
  }
  updated(t) {
    super.updated(t), (t.has("value") || t.has("min") || t.has("max") || t.has("precision") || t.has("required") || t.has("error") || t.has("disabled")) && this.syncFormState();
  }
  syncFormState() {
    const t = this.clampValue(this.value);
    this.syncValidity({
      formValue: this.formatValue(t),
      isEmpty: !Number.isFinite(this.value),
      error: this.error,
      anchor: this.inputEl
    });
  }
  formResetCallback() {
    this.draft = null, this.value = this.clampValue(this.defaultValue);
  }
  focus(t) {
    this.inputEl?.focus(t);
  }
  emitValue(t, e) {
    this.dispatchEvent(
      new CustomEvent(t, {
        detail: { value: e },
        bubbles: !0,
        composed: !0
      })
    );
  }
  applyValue(t, e) {
    const s = this.clampValue(t), i = s !== this.value;
    this.value = s, this.draft = null, i && (this.emitValue("t-input", s), e && this.emitValue("t-change", s));
  }
  stepBy(t, e = 1, s = !0) {
    if (this.disabled || this.readonly) return;
    const i = this.draft !== null ? Number.parseFloat(this.draft) : this.value, r = Number.isFinite(i) ? i : this.value;
    this.applyValue(r + t * this.step * e, s);
  }
  startHold(t, e) {
    if (this.disabled || this.readonly || e.button !== 0) return;
    e.preventDefault();
    const s = e.shiftKey ? 10 : 1;
    this.inputEl?.focus({ preventScroll: !0 }), this.stepBy(t, s, !0), this.stopHold(), this.holdDelayTimer = window.setTimeout(() => {
      this.holdRepeatTimer = window.setInterval(() => {
        this.stepBy(t, s, !1);
      }, 75);
    }, 380);
  }
  commitDraft() {
    if (this.draft === null) return;
    const t = this.draft.trim();
    if (t === "" || t === "-" || t === ".") {
      this.draft = null;
      return;
    }
    const e = Number.parseFloat(t);
    Number.isFinite(e) ? this.applyValue(e, !0) : this.draft = null;
  }
  render() {
    const t = !!this.error, e = Number.isFinite(this.min) && this.value <= this.min, s = Number.isFinite(this.max) && this.value >= this.max, i = this.draft !== null ? this.draft : this.formatValue(this.clampValue(this.value));
    return h`
      <div class="field">
        ${this.label ? h`
              <label
                class="label"
                part="label"
                @click=${() => {
      this.scrubChanged || this.focus();
    }}
                @pointerdown=${this.handleLabelPointerDown}
                @pointermove=${this.handleLabelPointerMove}
                @pointerup=${this.handleLabelPointerUp}
                @pointercancel=${this.handleLabelPointerUp}
              >
                <span>${this.label}</span>
                ${this.required ? h`<span class="req" aria-hidden="true">*</span>` : l}
              </label>
            ` : l}

        <div
          part="well"
          class="well"
          ?data-focused=${this.focused}
          ?data-invalid=${t}
          ?data-disabled=${this.disabled}
        >
          <div class="input-wrap">
            <input
              part="input"
              type="text"
              inputmode="decimal"
              role="spinbutton"
              .value=${i}
              aria-valuenow=${String(this.clampValue(this.value))}
              aria-valuemin=${Number.isFinite(this.min) ? String(this.min) : l}
              aria-valuemax=${Number.isFinite(this.max) ? String(this.max) : l}
              aria-invalid=${t ? "true" : "false"}
              ?disabled=${this.disabled}
              ?readonly=${this.readonly}
              ?required=${this.required}
              @focus=${() => {
      this.focused = !0;
    }}
              @blur=${this.handleBlur}
              @input=${this.handleInput}
              @keydown=${this.handleKeyDown}
            />
            ${this.unit ? h`<span class="unit" part="unit">${this.unit}</span>` : l}
          </div>

          <div class="stepper" aria-hidden="true">
            <button
              type="button"
              class="step-btn"
              part="decrement"
              tabindex="-1"
              aria-label="Decrease"
              ?disabled=${this.disabled || this.readonly || e}
              @pointerdown=${(r) => this.startHold(-1, r)}
              @pointerup=${this.finishHold}
              @pointerleave=${this.finishHold}
              @pointercancel=${this.finishHold}
            >
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round">
                <path d="M2.5 6h7" />
              </svg>
            </button>
            <button
              type="button"
              class="step-btn"
              part="increment"
              tabindex="-1"
              aria-label="Increase"
              ?disabled=${this.disabled || this.readonly || s}
              @pointerdown=${(r) => this.startHold(1, r)}
              @pointerup=${this.finishHold}
              @pointerleave=${this.finishHold}
              @pointercancel=${this.finishHold}
            >
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round">
                <path d="M6 2.5v7M2.5 6h7" />
              </svg>
            </button>
          </div>
        </div>

        ${this.error ? h`<div class="meta error" part="error" role="alert">${this.error}</div>` : this.hint ? h`<div class="meta" part="hint">${this.hint}</div>` : l}
      </div>
    `;
  }
}
a([
  o({ type: Number })
], n.prototype, "value");
a([
  o({ type: Number })
], n.prototype, "min");
a([
  o({ type: Number })
], n.prototype, "max");
a([
  o({ type: Number })
], n.prototype, "step");
a([
  o({ type: Number })
], n.prototype, "precision");
a([
  o({ type: String })
], n.prototype, "label");
a([
  o({ type: String })
], n.prototype, "hint");
a([
  o({ type: String })
], n.prototype, "error");
a([
  o({ type: String })
], n.prototype, "unit");
a([
  o({ type: String, reflect: !0 })
], n.prototype, "size");
a([
  o({ type: Boolean, reflect: !0 })
], n.prototype, "readonly");
a([
  o({ type: Boolean, reflect: !0 })
], n.prototype, "scrub");
a([
  c()
], n.prototype, "focused");
a([
  c()
], n.prototype, "draft");
a([
  b("input")
], n.prototype, "inputEl");
export {
  n as TNumberInput
};

import { css as c, nothing as l, html as s } from "lit";
import { property as a, query as g } from "lit/decorators.js";
import { DismissableController as u } from "../../controllers/dismissable.js";
import { SpringController as v } from "../../controllers/spring-controller.js";
import { positionFloating as m, autoUpdateFloating as f } from "../../primitives/floating.js";
import { applyPanelSpringFrame as b, floatingOriginForSide as y, PANEL_OPEN_SPRING as S, PANEL_CLOSE_SPRING as x } from "../../primitives/floating-panel.js";
import { FormControlElement as E } from "../../primitives/form-control.js";
import { fieldStyles as w, popoverPanelStyles as $ } from "../../styles/primitives.js";
import { sharedStyles as k } from "../../styles/shared.js";
var C = Object.defineProperty, e = (p, t, o, n) => {
  for (var i = void 0, h = p.length - 1, d; h >= 0; h--)
    (d = p[h]) && (i = d(t, o, i) || i);
  return i && C(t, o, i), i;
};
class r extends E {
  constructor() {
    super(), this.mode = "single", this.value = "", this.rangeStart = "", this.rangeEnd = "", this.min = "", this.max = "", this.locale = "en-US", this.todayLabel = "Today", this.label = "", this.hint = "", this.error = "", this.placeholder = "Select date...", this.clearable = !1, this.size = "md", this.open = !1, this.springs = new v(this), this.currentSide = "bottom", this.handleCalendarChange = (t) => {
      t.stopPropagation();
      const { value: o, rangeStart: n, rangeEnd: i } = t.detail;
      this.value = o, this.rangeStart = n, this.rangeEnd = i, this.syncFormState(), this.dispatchEvent(
        new CustomEvent("t-change", {
          detail: { value: o, rangeStart: n, rangeEnd: i },
          bubbles: !0,
          composed: !0
        })
      ), (this.mode === "single" || this.mode === "range" && n && i) && (this.open = !1);
    }, this.handleClear = (t) => {
      t.stopPropagation(), this.value = "", this.rangeStart = "", this.rangeEnd = "", this.syncFormState(), this.dispatchEvent(
        new CustomEvent("t-change", {
          detail: { value: "", rangeStart: "", rangeEnd: "" },
          bubbles: !0,
          composed: !0
        })
      );
    }, new u(this, {
      isOpen: () => this.open,
      onDismiss: () => {
        this.open = !1;
      },
      getBoundary: () => this
    });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.cleanupFloating?.(), this.cleanupFloating = void 0;
  }
  formResetCallback() {
    this.value = "", this.rangeStart = "", this.rangeEnd = "", this.open = !1, this.syncFormState();
  }
  static {
    this.styles = [
      k,
      w,
      $,
      c`
      :host {
        display: block;
      }

      .trigger {
        appearance: none;
        width: 100%;
        height: var(--t-control-h-md);
        padding: 0 10px;
        border: 0;
        border-radius: var(--t-radius-md);
        background-color: var(--t-bg-surface);
        box-shadow: inset 0 0 0 1px var(--t-hairline-control);
        color: var(--t-fg-primary);
        font-family: var(--t-font-sans);
        font-size: var(--t-text-sm);
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        outline: none;
        text-align: left;
        transition:
          box-shadow 150ms var(--t-ease-out),
          background-color var(--t-dur-fast) var(--t-ease-out);
      }

      :host([size='sm']) .trigger {
        height: var(--t-control-h-sm);
        padding: 0 8px;
      }

      :host([size='lg']) .trigger {
        height: var(--t-control-h-lg);
        padding: 0 12px;
      }

      .trigger:hover:not(:disabled):not(:focus-visible):not([data-open]):not([data-invalid]) {
        box-shadow: inset 0 0 0 1px var(--t-hairline-strong);
      }

      .trigger:focus-visible,
      .trigger[data-open] {
        box-shadow: var(--t-shadow-field-focus);
      }

      .trigger[data-invalid] {
        box-shadow: inset 0 0 0 1px var(--t-danger);
      }

      .trigger[data-invalid]:focus-visible,
      .trigger[data-invalid][data-open] {
        box-shadow: var(--t-shadow-field-invalid-focus);
      }

      .trigger:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      .cal-icon {
        width: 14px;
        height: 14px;
        color: var(--t-fg-muted);
        flex-shrink: 0;
      }

      .text {
        flex: 1;
        min-width: 0;
        font-variant-numeric: tabular-nums;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .text[data-empty] {
        color: var(--t-fg-muted);
      }

      .clear-btn {
        appearance: none;
        width: 18px;
        height: 18px;
        padding: 0;
        border: 0;
        border-radius: 4px;
        background: transparent;
        color: var(--t-fg-muted);
        display: inline-grid;
        place-items: center;
        cursor: pointer;
        flex-shrink: 0;
        transition:
          background-color 120ms var(--t-ease-out),
          color 120ms var(--t-ease-out);
      }

      .clear-btn:hover {
        background-color: var(--t-bg-sunken);
        color: var(--t-fg-primary);
      }

      .chevron {
        width: 13px;
        height: 13px;
        color: var(--t-fg-muted);
        flex-shrink: 0;
        transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
      }

      .trigger[data-open] .chevron {
        transform: rotate(180deg);
        color: var(--t-fg-secondary);
      }

      .panel[popover] {
        padding: 0;
        border-radius: var(--t-radius-xl);
        background: transparent;
        box-shadow: var(--t-shadow-popover);
        --t-calendar-shadow: none;
      }
    `
    ];
  }
  firstUpdated() {
    this.panelSpring = this.springs.create(
      0,
      "snappy",
      (t) => {
        this.panelEl && b(this.panelEl, t, this.currentSide);
      },
      () => {
        !this.open && this.panelEl?.matches(":popover-open") && (this.panelEl.removeAttribute("data-closing"), this.panelEl.hidePopover(), this.cleanupFloating?.(), this.cleanupFloating = void 0);
      }
    ), this.syncFormState();
  }
  updated(t) {
    super.updated(t), (t.has("value") || t.has("rangeStart") || t.has("rangeEnd") || t.has("error") || t.has("required") || t.has("disabled")) && this.syncFormState(), t.has("open") && this.syncPopover();
  }
  syncFormState() {
    const t = this.mode === "range" ? this.rangeStart && this.rangeEnd ? `${this.rangeStart}..${this.rangeEnd}` : "" : this.value;
    this.syncValidity({
      formValue: t || null,
      isEmpty: !t,
      error: this.error,
      anchor: this.triggerEl
    });
  }
  positionPanel() {
    if (!this.triggerEl || !this.panelEl) return;
    const t = m(this.triggerEl, this.panelEl, {
      placement: "bottom-start",
      offset: 6
    });
    this.currentSide = t.side, this.panelEl.style.transformOrigin = y(t.side);
  }
  syncPopover() {
    const t = this.panelEl;
    !t || !this.panelSpring || (this.open && !this.disabled ? (t.removeAttribute("data-closing"), t.matches(":popover-open") || (t.showPopover(), this.panelSpring.jump(0)), this.positionPanel(), !this.cleanupFloating && this.triggerEl && (this.cleanupFloating = f(this.triggerEl, t, () => {
      this.positionPanel();
    })), this.panelSpring.setParams(S), this.panelSpring.set(1), this.panelSpring.step(1 / 120)) : t.matches(":popover-open") && (t.setAttribute("data-closing", ""), this.panelSpring.setParams(x), this.panelSpring.set(0), this.panelSpring.step(1 / 120)));
  }
  getDisplayText() {
    return this.mode === "range" ? this.rangeStart && this.rangeEnd ? `${this.rangeStart}  →  ${this.rangeEnd}` : this.rangeStart ? `${this.rangeStart}  →  …` : "" : this.value;
  }
  render() {
    const t = this.getDisplayText(), o = this.clearable && !!t && !this.disabled;
    return s`
      <div class="field">
        ${this.label ? s`
              <label class="label" @click=${() => this.triggerEl?.focus()}>
                ${this.label}
                ${this.required ? s`<span class="req">*</span>` : l}
              </label>
            ` : l}

        <button
          type="button"
          class="trigger"
          part="trigger"
          ?disabled=${this.disabled}
          ?data-open=${this.open}
          ?data-invalid=${!!this.error}
          aria-haspopup="dialog"
          aria-expanded=${this.open ? "true" : "false"}
          @click=${() => {
      this.disabled || (this.open = !this.open);
    }}
        >
          <svg
            class="cal-icon"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <rect x="2" y="3" width="12" height="11" rx="2" />
            <path d="M5 1.8v2.4M11 1.8v2.4M2 6.5h12" />
          </svg>
          <span class="text" ?data-empty=${!t}>${t || this.placeholder}</span>
          ${o ? s`
                <span
                  class="clear-btn"
                  role="button"
                  tabindex="-1"
                  aria-label="Clear date"
                  @click=${this.handleClear}
                >
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
                    <path d="M3 3l6 6M9 3l-6 6" />
                  </svg>
                </span>
              ` : l}
          <svg
            class="chevron"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            stroke-width="1.65"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M4.2 6.2L8 10l3.8-3.8" />
          </svg>
        </button>

        <div class="panel" part="panel" popover="manual">
          <t-calendar
            .mode=${this.mode}
            .value=${this.value}
            .rangeStart=${this.rangeStart}
            .rangeEnd=${this.rangeEnd}
            .min=${this.min}
            .max=${this.max}
            .locale=${this.locale}
            .todayLabel=${this.todayLabel}
            @t-change=${this.handleCalendarChange}
          ></t-calendar>
        </div>

        ${this.error ? s`<div class="meta error">${this.error}</div>` : this.hint ? s`<div class="meta">${this.hint}</div>` : l}
      </div>
    `;
  }
}
e([
  a({ type: String, reflect: !0 })
], r.prototype, "mode");
e([
  a({ type: String })
], r.prototype, "value");
e([
  a({ type: String, attribute: "range-start" })
], r.prototype, "rangeStart");
e([
  a({ type: String, attribute: "range-end" })
], r.prototype, "rangeEnd");
e([
  a({ type: String })
], r.prototype, "min");
e([
  a({ type: String })
], r.prototype, "max");
e([
  a({ type: String })
], r.prototype, "locale");
e([
  a({ type: String, attribute: "today-label" })
], r.prototype, "todayLabel");
e([
  a({ type: String })
], r.prototype, "label");
e([
  a({ type: String })
], r.prototype, "hint");
e([
  a({ type: String })
], r.prototype, "error");
e([
  a({ type: String })
], r.prototype, "placeholder");
e([
  a({ type: Boolean, reflect: !0 })
], r.prototype, "clearable");
e([
  a({ type: String, reflect: !0 })
], r.prototype, "size");
e([
  a({ type: Boolean, reflect: !0 })
], r.prototype, "open");
e([
  g(".trigger")
], r.prototype, "triggerEl");
e([
  g(".panel")
], r.prototype, "panelEl");
export {
  r as TDatePicker
};

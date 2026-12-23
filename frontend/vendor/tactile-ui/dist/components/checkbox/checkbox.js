import { css as p, html as b } from "lit";
import { property as h, query as d } from "lit/decorators.js";
import { SpringController as m } from "../../controllers/spring-controller.js";
import { FormControlElement as u } from "../../primitives/form-control.js";
import { sharedStyles as f } from "../../styles/shared.js";
var g = Object.defineProperty, r = (c, e, t, o) => {
  for (var s = void 0, n = c.length - 1, l; n >= 0; n--)
    (l = c[n]) && (s = l(e, t, s) || s);
  return s && g(e, t, s), s;
};
const a = class i extends u {
  constructor() {
    super(...arguments), this.checked = !1, this.indeterminate = !1, this.value = "on", this.springs = new m(this), this.initialized = !1, this.pressed = !1, this.defaultChecked = !1, this.handlePointerDown = (e) => {
      this.disabled || e.button !== 0 || (this.pressed = !0, this.boxSpring?.setParams(i.BOX_PRESS), this.boxSpring?.set(0.85), this.boxSpring?.step(1 / 120));
    }, this.handlePointerRelease = () => {
      this.pressed && (this.pressed = !1, this.boxSpring?.setParams(i.BOX_POP), this.boxSpring?.set(1));
    }, this.toggle = () => {
      if (this.disabled) return;
      const e = this.indeterminate ? !0 : !this.checked, t = new CustomEvent("t-change", {
        detail: { checked: e, indeterminate: !1 },
        bubbles: !0,
        composed: !0,
        cancelable: !0
      });
      this.dispatchEvent(t) && (this.indeterminate = !1, this.checked = e);
    };
  }
  static {
    this.BOX_POP = { stiffness: 420, damping: 16, mass: 1, precision: 1e-3 };
  }
  static {
    this.BOX_PRESS = { stiffness: 920, damping: 36, mass: 1, precision: 1e-3 };
  }
  static {
    this.CHECK_SPRING = { stiffness: 400, damping: 24, mass: 1, precision: 2e-3 };
  }
  static {
    this.DASH_SPRING = { stiffness: 420, damping: 24, mass: 1, precision: 2e-3 };
  }
  connectedCallback() {
    super.connectedCallback(), this.defaultChecked = this.checked;
  }
  static {
    this.styles = [
      f,
      p`
      :host {
        display: inline-flex;
        align-items: center;
        vertical-align: middle;
        user-select: none;
        -webkit-tap-highlight-color: transparent;
      }

      .wrapper {
        display: inline-flex;
        align-items: center;
        gap: var(--t-space-2);
        cursor: pointer;
      }

      :host([disabled]) .wrapper {
        opacity: 0.42;
        cursor: not-allowed;
      }

      .box {
        position: relative;
        display: inline-grid;
        place-items: center;
        width: 18px;
        height: 18px;
        padding: 0;
        margin: 0;
        border: 0;
        border-radius: 4.5px;
        background-color: var(--t-btn-sec-bg);
        box-shadow: var(--t-shadow-control);
        color: var(--t-accent-fg);
        cursor: inherit;
        outline: none;
        flex-shrink: 0;
        will-change: transform;
        transform: translate3d(0, 0, 0) scale3d(1, 1, 1);
        transition:
          background-color 170ms var(--t-ease-out),
          box-shadow 170ms var(--t-ease-out);
      }

      /* Invisible expanded touch target around the crisp 18px box */
      .box::after {
        content: '';
        position: absolute;
        inset: -7px;
      }

      .wrapper:hover:not([data-disabled]) .box {
        background-color: var(--t-btn-sec-bg-hover);
      }

      :host([checked]) .box,
      :host([indeterminate]) .box {
        background-color: var(--t-btn-pri-bg);
        box-shadow: var(--t-btn-pri-shadow);
      }

      :host([checked]) .wrapper:hover:not([data-disabled]) .box,
      :host([indeterminate]) .wrapper:hover:not([data-disabled]) .box {
        background-color: var(--t-btn-pri-bg-hover);
      }

      .wrapper:active:not([data-disabled]) .box {
        background-color: var(--t-btn-sec-bg-active);
        box-shadow: var(--t-shadow-control-down);
      }

      :host([checked]) .wrapper:active:not([data-disabled]) .box,
      :host([indeterminate]) .wrapper:active:not([data-disabled]) .box {
        background-color: var(--t-btn-pri-bg-active);
        box-shadow: var(--t-btn-pri-shadow-down);
      }

      .box:focus-visible {
        box-shadow: var(--t-focus-ring);
      }

      :host([checked]) .box:focus-visible,
      :host([indeterminate]) .box:focus-visible {
        box-shadow: var(--t-focus-ring);
      }

      svg {
        width: 12px;
        height: 12px;
        fill: none;
        stroke: currentColor;
        stroke-width: 2.3;
        stroke-linecap: round;
        stroke-linejoin: round;
      }

      .check-path {
        stroke-dasharray: 20;
        stroke-dashoffset: 20;
        opacity: 0;
      }

      .dash-path {
        stroke-dasharray: 12;
        stroke-dashoffset: 12;
        opacity: 0;
      }

      .label {
        font-size: var(--t-text-md);
        color: var(--t-fg-primary);
        line-height: var(--t-leading-tight);
      }
    `
    ];
  }
  firstUpdated() {
    this.boxSpring = this.springs.create(1, "tactile", (e) => {
      if (!this.boxEl) return;
      const t = Math.max(0.75, e), o = e < 1 ? 1 + (1 - e) * 0.42 : t, s = t;
      this.boxEl.style.transform = `translate3d(0, 0, 0) scale3d(${o.toFixed(4)}, ${s.toFixed(4)}, 1)`;
    }), this.checkSpring = this.springs.create(
      this.checked && !this.indeterminate ? 1 : 0,
      "tactile",
      (e) => {
        if (!this.checkEl) return;
        const t = Math.max(0, Math.min(1, e));
        this.checkEl.style.strokeDashoffset = ((1 - t) * 20).toFixed(2), this.checkEl.style.opacity = String(Math.min(1, t * 1.8));
      }
    ), this.checkSpring.setParams(i.CHECK_SPRING), this.dashSpring = this.springs.create(
      this.indeterminate ? 1 : 0,
      "tactile",
      (e) => {
        if (!this.dashEl) return;
        const t = Math.max(0, Math.min(1, e));
        this.dashEl.style.strokeDashoffset = ((1 - t) * 12).toFixed(2), this.dashEl.style.opacity = String(Math.min(1, t * 1.8));
      }
    ), this.dashSpring.setParams(i.DASH_SPRING), this.initialized = !0, this.boxSpring.jump(1), this.checkSpring.jump(this.checked && !this.indeterminate ? 1 : 0), this.dashSpring.jump(this.indeterminate ? 1 : 0);
  }
  updated(e) {
    if (super.updated(e), (e.has("checked") || e.has("indeterminate") || e.has("value") || e.has("disabled")) && (this.internals.setFormValue(
      this.checked && !this.indeterminate && !this.disabled ? this.value : null
    ), this.setCustomState("checked", this.checked), this.setCustomState("indeterminate", this.indeterminate)), this.initialized && (e.has("checked") || e.has("indeterminate"))) {
      const t = this.checked && !this.indeterminate, o = this.indeterminate;
      this.checkSpring?.set(t ? 1 : 0), this.dashSpring?.set(o ? 1 : 0), t || o ? (this.boxSpring?.setParams(i.BOX_POP), this.boxSpring?.set(1, 5.6), this.boxSpring?.step(1 / 120)) : (this.boxSpring?.setParams(i.BOX_POP), this.boxSpring?.set(1, -2.4));
    }
  }
  formResetCallback() {
    this.checked = this.defaultChecked, this.indeterminate = !1;
  }
  render() {
    const e = this.indeterminate ? "mixed" : this.checked ? "true" : "false";
    return b`
      <label
        class="wrapper"
        ?data-disabled=${this.disabled}
        @pointerdown=${this.handlePointerDown}
        @pointerup=${this.handlePointerRelease}
        @pointercancel=${this.handlePointerRelease}
        @pointerleave=${this.handlePointerRelease}
        @click=${(t) => {
      t.preventDefault(), this.toggle();
    }}
      >
        <button
          part="control"
          class="box"
          type="button"
          role="checkbox"
          aria-checked=${e}
          ?disabled=${this.disabled}
          @keydown=${(t) => {
      t.key === " " && (t.preventDefault(), this.toggle());
    }}
        >
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path class="check-path" d="M2.2 6.3 L4.8 9.0 L9.8 3.2" />
            <path class="dash-path" d="M2.5 6 L9.5 6" />
          </svg>
        </button>
        <span class="label" part="label"><slot></slot></span>
      </label>
    `;
  }
};
r([
  h({ type: Boolean, reflect: !0 })
], a.prototype, "checked");
r([
  h({ type: Boolean, reflect: !0 })
], a.prototype, "indeterminate");
r([
  h({ type: String })
], a.prototype, "value");
r([
  d(".box")
], a.prototype, "boxEl");
r([
  d(".check-path")
], a.prototype, "checkEl");
r([
  d(".dash-path")
], a.prototype, "dashEl");
let y = a;
export {
  y as TCheckbox
};

import { css as f, nothing as v, html as p } from "lit";
import { property as o, state as b, query as l } from "lit/decorators.js";
import { SpringController as x } from "../../controllers/spring-controller.js";
import { FormControlElement as y } from "../../primitives/form-control.js";
import { sharedStyles as w } from "../../styles/shared.js";
var E = Object.defineProperty, a = (d, t, e, s) => {
  for (var i = void 0, n = d.length - 1, h; n >= 0; n--)
    (h = d[n]) && (i = h(t, e, i) || i);
  return i && E(t, e, i), i;
};
const S = [0, 1, 2, 3, 4, 5, 6, 7, 8];
class r extends y {
  constructor() {
    super(...arguments), this.min = 0, this.max = 100, this.step = 1, this.value = 50, this.label = "", this.unit = "", this.showValue = !1, this.dragging = !1, this.springs = new x(this), this.pointerActive = !1, this.hovering = !1, this.lastClientX = 0, this.preciseValue = 50, this.defaultValue = 50, this.initialized = !1, this.paintTransform = () => {
      if (!this.ratioSpring || !this.activeSpring) return;
      const t = Math.min(1, Math.max(0, this.ratioSpring.value)), e = this.activeSpring.value;
      if (this.fillEl) {
        const s = (t - 1) * 100;
        this.fillEl.style.transform = `translate3d(${s.toFixed(3)}%, 0, 0)`;
      }
      if (this.pipEl) {
        const s = 1 + 0.32 * e;
        this.pipEl.style.transform = `scale3d(1, ${s.toFixed(3)}, 1)`, this.pipEl.style.opacity = (0.68 + 0.32 * e).toFixed(3);
      }
    }, this.paintOverdrag = (t) => {
      if (!this.channelEl) return;
      if (Math.abs(t) < 0.01) {
        this.channelEl.style.transform = "";
        return;
      }
      const e = 1 + Math.min(0.014, Math.abs(t) * 45e-4), s = 1 - Math.min(0.025, Math.abs(t) * 8e-3);
      this.channelEl.style.transformOrigin = t < 0 ? "right center" : "left center", this.channelEl.style.transform = `translate3d(${t.toFixed(2)}px, 0, 0) scale3d(${e.toFixed(4)}, ${s.toFixed(4)}, 1)`;
    }, this.handlePointerEnter = () => {
      this.disabled || (this.hovering = !0, this.pointerActive || this.activeSpring?.set(0.45));
    }, this.handlePointerLeave = () => {
      this.hovering = !1, this.ghostEl && (this.ghostEl.style.opacity = "0"), this.pointerActive || this.activeSpring?.set(0);
    }, this.handlePointerDown = (t) => {
      if (this.disabled || t.button !== 0) return;
      t.currentTarget.setPointerCapture(t.pointerId), this.pointerActive = !0, this.dragging = !0, this.lastClientX = t.clientX, this.preciseValue = this.value, this.ghostEl && (this.ghostEl.style.opacity = "0"), this.activeSpring?.set(1), this.updateFromPointer(t.clientX, !1), this.railEl?.focus({ preventScroll: !0 });
    }, this.handlePointerMove = (t) => {
      this.disabled || (this.pointerActive ? this.updateFromPointer(t.clientX, t.shiftKey) : this.updateGhost(t.clientX));
    }, this.handlePointerUp = () => {
      this.pointerActive && (this.pointerActive = !1, this.dragging = !1, this.activeSpring?.set(this.hovering ? 0.45 : 0), this.overdragSpring?.setParams({ stiffness: 520, damping: 28, mass: 1, precision: 0.02 }), this.overdragSpring?.set(0), this.dispatchEvent(
        new CustomEvent("t-change", {
          detail: { value: this.value },
          bubbles: !0,
          composed: !0
        })
      ));
    }, this.handleDoubleClick = () => {
      this.disabled || this.value === this.defaultValue || (this.value = this.defaultValue, this.preciseValue = this.defaultValue, this.dispatchEvent(
        new CustomEvent("t-input", {
          detail: { value: this.value },
          bubbles: !0,
          composed: !0
        })
      ), this.dispatchEvent(
        new CustomEvent("t-change", {
          detail: { value: this.value },
          bubbles: !0,
          composed: !0
        })
      ));
    }, this.handleKeyDown = (t) => {
      if (this.disabled) return;
      const e = this.step > 0 ? this.step : 1, s = t.shiftKey ? e * 5 : e;
      let i = this.value;
      switch (t.key) {
        case "ArrowRight":
        case "ArrowUp":
          i = this.clampAndSnap(this.value + s);
          break;
        case "ArrowLeft":
        case "ArrowDown":
          i = this.clampAndSnap(this.value - s);
          break;
        case "PageUp":
          i = this.clampAndSnap(this.value + e * 10);
          break;
        case "PageDown":
          i = this.clampAndSnap(this.value - e * 10);
          break;
        case "Home":
          i = this.min;
          break;
        case "End":
          i = this.max;
          break;
        default:
          return;
      }
      t.preventDefault(), i !== this.value && (this.value = i, this.dispatchEvent(
        new CustomEvent("t-input", {
          detail: { value: this.value },
          bubbles: !0,
          composed: !0
        })
      ), this.dispatchEvent(
        new CustomEvent("t-change", {
          detail: { value: this.value },
          bubbles: !0,
          composed: !0
        })
      ));
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.defaultValue = this.value, this.preciseValue = this.value;
  }
  static {
    this.styles = [
      w,
      f`
      :host {
        display: block;
        width: 100%;
        user-select: none;
        touch-action: none;
        -webkit-tap-highlight-color: transparent;
      }

      .header {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: var(--t-space-2);
        margin-bottom: 6px;
      }

      .label {
        font-size: var(--t-text-sm);
        font-weight: 500;
        color: var(--t-fg-primary);
      }

      .readout {
        font-family: var(--t-font-mono);
        font-size: var(--t-text-xs);
        font-variant-numeric: tabular-nums;
        color: var(--t-fg-secondary);
        transition: color var(--t-dur-fast) var(--t-ease-out);
      }

      :host([data-dragging]) .readout,
      .rail[data-dragging] ~ .readout,
      .header[data-dragging] .readout {
        color: var(--t-fg-primary);
      }

      /* Generous 26px invisible grab area around the sleek 14px machined bar */
      .rail {
        position: relative;
        padding: 6px 0;
        cursor: ew-resize;
        outline: none;
      }

      :host([disabled]) .rail {
        opacity: 0.42;
        cursor: not-allowed;
      }

      /* Concentric 14px machined shell (5px outer / 3px inner) — zero protrusion */
      .channel {
        position: relative;
        width: 100%;
        height: 14px;
        padding: 2px;
        border-radius: var(--t-radius-sm);
        background-color: var(--t-bg-sunken);
        box-shadow: inset 0 0 0 1px var(--t-hairline);
        will-change: transform;
        transition: box-shadow var(--t-dur-fast) var(--t-ease-out);
      }

      .rail:hover:not([data-disabled]) .channel,
      .rail[data-dragging] .channel {
        box-shadow: inset 0 0 0 1px var(--t-hairline-strong);
      }

      .rail:focus-visible .channel {
        box-shadow: var(--t-focus-ring);
      }

      /* Flush 10px sight-glass viewport */
      .slot {
        position: relative;
        width: 100%;
        height: 100%;
        border-radius: 3px;
        overflow: hidden;
      }

      /* Subtle internal calibration hairlines inside the unfilled trough */
      .ticks {
        position: absolute;
        inset: 0;
        padding: 0 7px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        pointer-events: none;
      }

      .tick {
        width: 1px;
        height: 3px;
        border-radius: 1px;
        background-color: var(--t-fg-secondary);
        opacity: 0.22;
      }

      .tick[data-center] {
        height: 5px;
        opacity: 0.4;
      }

      /* Whisper-subtle hover aim line before clicking */
      .ghost {
        position: absolute;
        top: 1px;
        bottom: 1px;
        left: 0;
        width: 1px;
        border-radius: 1px;
        background-color: var(--t-fg-primary);
        opacity: 0;
        pointer-events: none;
        will-change: transform, opacity;
        transition: opacity 120ms var(--t-ease-out);
      }

      /* Undistorted GPU translate3d active bar with flush internal index pip */
      .fill {
        position: absolute;
        inset: 0;
        border-radius: 3px;
        background-color: var(--t-accent);
        box-shadow: inset 0 -1px 0 rgba(0, 0, 0, 0.14);
        will-change: transform;
        pointer-events: none;
      }

      .pip {
        position: absolute;
        top: 50%;
        right: 4px;
        width: 2px;
        height: 5px;
        margin-top: -2.5px;
        border-radius: 1px;
        background-color: var(--t-accent-fg);
        opacity: 0.68;
        will-change: transform, opacity;
        pointer-events: none;
      }
    `
    ];
  }
  get targetRatio() {
    const t = this.max - this.min;
    return t <= 0 ? 0 : Math.min(1, Math.max(0, (this.value - this.min) / t));
  }
  firstUpdated() {
    this.ratioSpring = this.springs.create(
      this.targetRatio,
      "weighted",
      this.paintTransform
    ), this.activeSpring = this.springs.create(0, "tactile", this.paintTransform), this.overdragSpring = this.springs.create(0, "snappy", this.paintOverdrag), this.overdragSpring.setParams({ stiffness: 520, damping: 28, mass: 1, precision: 0.02 }), this.initialized = !0, this.paintTransform();
  }
  updated(t) {
    super.updated(t), (t.has("value") || t.has("disabled")) && this.internals.setFormValue(this.disabled ? null : String(this.value)), t.has("dragging") && this.setCustomState("dragging", this.dragging), this.initialized && this.ratioSpring && (t.has("value") || t.has("min") || t.has("max")) && (this.springs.refresh(this.ratioSpring, "weighted"), this.ratioSpring.set(this.targetRatio));
  }
  formResetCallback() {
    this.value = this.defaultValue;
  }
  clampAndSnap(t) {
    const e = Math.min(this.max, Math.max(this.min, t)), s = this.step > 0 ? this.step : 1, i = Math.round((e - this.min) / s) * s + this.min, n = (s.toString().split(".")[1] ?? "").length;
    return Number(Math.min(this.max, Math.max(this.min, i)).toFixed(n));
  }
  updateFromPointer(t, e = !1) {
    const s = this.slotEl ?? this.railEl;
    if (!s) return;
    const i = s.getBoundingClientRect();
    if (i.width <= 0) return;
    const n = (t - i.left) / i.width, h = this.max - this.min;
    if (e) {
      const c = (t - this.lastClientX) / i.width * 0.25;
      this.preciseValue = Math.min(this.max, Math.max(this.min, this.preciseValue + c * h)), this.overdragSpring?.set(0);
    } else {
      const c = Math.min(1, Math.max(0, n));
      if (this.preciseValue = this.min + c * h, n < 0 || n > 1) {
        const u = n < 0 ? n : n - 1, m = Math.sign(u) * Math.min(2.6, Math.abs(u) * 10 / (1 + Math.abs(u) * 2.4));
        this.overdragSpring?.setParams({ stiffness: 860, damping: 48, mass: 1, precision: 0.02 }), this.overdragSpring?.set(m);
      } else
        this.overdragSpring?.set(0);
    }
    this.lastClientX = t;
    const g = this.clampAndSnap(this.preciseValue);
    g !== this.value && (this.value = g, this.dispatchEvent(
      new CustomEvent("t-input", {
        detail: { value: this.value },
        bubbles: !0,
        composed: !0
      })
    ));
  }
  updateGhost(t) {
    if (!this.ghostEl || !this.slotEl) return;
    if (this.pointerActive || this.disabled || !this.hovering) {
      this.ghostEl.style.opacity = "0";
      return;
    }
    const e = this.slotEl.getBoundingClientRect();
    if (e.width <= 0) return;
    const s = Math.min(e.width - 1, Math.max(0, t - e.left));
    this.ghostEl.style.transform = `translate3d(${s.toFixed(1)}px, 0, 0)`, this.ghostEl.style.opacity = "0.24";
  }
  render() {
    return p`
      ${this.label || this.showValue ? p`
            <div class="header" ?data-dragging=${this.dragging}>
              <span class="label" part="label">${this.label}</span>
              ${this.showValue ? p`<span class="readout" part="value"
                    >${this.value}${this.unit}</span
                  >` : v}
            </div>
          ` : v}
      <div
        class="rail"
        part="rail"
        role="slider"
        tabindex=${this.disabled ? -1 : 0}
        aria-label=${this.label || "Slider"}
        aria-valuemin=${this.min}
        aria-valuemax=${this.max}
        aria-valuenow=${this.value}
        aria-disabled=${this.disabled ? "true" : "false"}
        ?data-disabled=${this.disabled}
        ?data-dragging=${this.dragging}
        @dblclick=${this.handleDoubleClick}
        @pointerenter=${this.handlePointerEnter}
        @pointerleave=${this.handlePointerLeave}
        @pointerdown=${this.handlePointerDown}
        @pointermove=${this.handlePointerMove}
        @pointerup=${this.handlePointerUp}
        @pointercancel=${this.handlePointerUp}
        @keydown=${this.handleKeyDown}
      >
        <div class="channel" part="track">
          <div class="slot">
            <div class="ticks" part="ticks" aria-hidden="true">
              ${S.map(
      (t) => p`<span class="tick" ?data-center=${t === 4}></span>`
    )}
            </div>
            <div class="ghost" aria-hidden="true"></div>
            <div class="fill" part="fill">
              <span class="pip" part="thumb" aria-hidden="true"></span>
            </div>
          </div>
        </div>
      </div>
    `;
  }
}
a([
  o({ type: Number })
], r.prototype, "min");
a([
  o({ type: Number })
], r.prototype, "max");
a([
  o({ type: Number })
], r.prototype, "step");
a([
  o({ type: Number })
], r.prototype, "value");
a([
  o({ type: String })
], r.prototype, "label");
a([
  o({ type: String })
], r.prototype, "unit");
a([
  o({ type: Boolean, attribute: "show-value" })
], r.prototype, "showValue");
a([
  b()
], r.prototype, "dragging");
a([
  l(".rail")
], r.prototype, "railEl");
a([
  l(".channel")
], r.prototype, "channelEl");
a([
  l(".slot")
], r.prototype, "slotEl");
a([
  l(".fill")
], r.prototype, "fillEl");
a([
  l(".pip")
], r.prototype, "pipEl");
a([
  l(".ghost")
], r.prototype, "ghostEl");
export {
  r as TSlider
};

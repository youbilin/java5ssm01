import { css as p, html as g } from "lit";
import { property as c, query as l } from "lit/decorators.js";
import { SpringController as u } from "../../controllers/spring-controller.js";
import { FormControlElement as f } from "../../primitives/form-control.js";
import { sharedStyles as k } from "../../styles/shared.js";
var b = Object.defineProperty, h = (d, t, s, n) => {
  for (var e = void 0, i = d.length - 1, o; i >= 0; i--)
    (o = d[i]) && (e = o(t, s, e) || e);
  return e && b(t, s, e), e;
};
const r = class a extends f {
  constructor() {
    super(...arguments), this.checked = !1, this.value = "on", this.size = "md", this.springs = new u(this), this.defaultChecked = !1, this.initialized = !1, this.pointerDownActive = !1, this.dragging = !1, this.dragStartX = 0, this.dragStartChecked = !1, this.dragProgress = 0, this.suppressNextClick = !1, this.renderThumbTransform = () => {
      if (!this.thumbEl || !this.posSpring || !this.squishSpring) return;
      const t = this.posSpring.value, s = this.squishSpring.value, n = 1 + 0.09 * s, e = 1 - 0.035 * s, i = (t > 0.5 ? -1 : 1) * s * 0.9, o = t * this.travelPx + i;
      this.thumbEl.style.transform = `translate3d(${o.toFixed(2)}px, 0, 0) scale3d(${n.toFixed(4)}, ${e.toFixed(4)}, 1)`;
    }, this.handlePointerDown = (t) => {
      this.disabled || t.button !== 0 || (this.pointerDownActive = !0, this.dragging = !1, this.dragStartX = t.clientX, this.dragStartChecked = this.checked, this.dragProgress = this.checked ? 1 : 0, t.currentTarget.setPointerCapture(t.pointerId), this.squishSpring && (this.squishSpring.setParams(a.SQUISH_DOWN), this.squishSpring.set(1), this.squishSpring.step(1 / 120)));
    }, this.handlePointerMove = (t) => {
      if (!this.pointerDownActive || this.disabled || !this.posSpring) return;
      const s = t.clientX - this.dragStartX;
      if (!this.dragging && Math.abs(s) > 4 && (this.dragging = !0, this.posSpring.setParams(a.DRAG_FOLLOW)), !this.dragging) return;
      const n = this.dragStartChecked ? 1 : 0, e = Math.min(1, Math.max(0, n + s / this.travelPx));
      this.dragProgress = e, this.posSpring.set(e);
      const i = e >= 0.5;
      this.trackEl && (this.trackEl.toggleAttribute("data-drag-on", i && !this.checked), this.trackEl.toggleAttribute("data-drag-off", !i && this.checked));
    }, this.handlePointerUp = () => {
      if (this.pointerDownActive && (this.pointerDownActive = !1, this.squishSpring && (this.squishSpring.velocity > 0 && (this.squishSpring.velocity = 0), this.squishSpring.setParams(a.SQUISH_UP), this.squishSpring.set(0), this.squishSpring.step(1 / 120)), this.dragging)) {
        this.dragging = !1, this.suppressNextClick = !0, queueMicrotask(() => {
          this.suppressNextClick = !1;
        }), this.clearDragPreview();
        const t = this.dragProgress >= 0.5;
        this.posSpring && this.springs.refresh(this.posSpring, "glide"), t !== this.checked ? this.commitChecked(t) : this.posSpring?.set(this.checked ? 1 : 0);
      }
    }, this.toggle = () => {
      this.disabled || this.commitChecked(!this.checked);
    };
  }
  static {
    this.SQUISH_DOWN = { stiffness: 6400, damping: 160, mass: 1, precision: 1e-3 };
  }
  static {
    this.SQUISH_UP = { stiffness: 2800, damping: 90, mass: 1, precision: 1e-3 };
  }
  static {
    this.DRAG_FOLLOW = { stiffness: 960, damping: 54, mass: 1, precision: 1e-3 };
  }
  connectedCallback() {
    super.connectedCallback(), this.defaultChecked = this.checked;
  }
  static {
    this.styles = [
      k,
      p`
      :host {
        display: inline-flex;
        align-items: center;
        vertical-align: middle;
        user-select: none;
        touch-action: pan-y;
        -webkit-tap-highlight-color: transparent;
        --_track-w: 48px;
        --_track-h: 22px;
        --_pad: 3px;
        --_thumb: 16px;
      }

      :host([size='sm']) {
        --_track-w: 40px;
        --_track-h: 19px;
        --_pad: 2.5px;
        --_thumb: 14px;
      }

      .wrapper {
        display: inline-flex;
        align-items: center;
        gap: var(--t-space-2-5);
        cursor: pointer;
      }

      :host([disabled]) .wrapper {
        opacity: 0.42;
        cursor: not-allowed;
      }

      .track {
        position: relative;
        display: inline-block;
        width: var(--_track-w);
        height: var(--_track-h);
        padding: 0;
        margin: 0;
        border: 0;
        border-radius: var(--t-radius-pill);
        background-color: var(--t-track-off);
        cursor: inherit;
        outline: none;
        flex-shrink: 0;
        transition:
          background-color 160ms var(--t-ease-out),
          box-shadow var(--t-dur-fast) var(--t-ease-out);
      }

      /* Invisible expanded touch target without bulking up the sleek visual pill */
      .track::after {
        content: '';
        position: absolute;
        inset: -7px -5px;
      }

      .wrapper:hover:not([data-disabled]) .track {
        background-color: var(--t-bg-sunken-hover);
      }

      :host([checked]) .track:not([data-drag-off]),
      :host([checked]) .wrapper:hover:not([data-disabled]) .track:not([data-drag-off]),
      .track[data-drag-on] {
        background-color: var(--t-accent);
      }

      .track:focus-visible {
        box-shadow: var(--t-focus-ring);
      }

      .thumb {
        position: absolute;
        top: var(--_pad);
        left: var(--_pad);
        width: var(--_thumb);
        height: var(--_thumb);
        border-radius: var(--t-radius-pill);
        background: var(--t-knob-bg);
        box-shadow: var(--t-shadow-knob);
        transform-origin: center center;
        will-change: transform;
        transition: background-color 160ms var(--t-ease-out);
      }

      :host([checked]) .track:not([data-drag-off]) .thumb,
      .track[data-drag-on] .thumb {
        background: var(--t-accent-fg);
      }

      .label {
        font-size: var(--t-text-md);
        color: var(--t-fg-primary);
        line-height: var(--t-leading-tight);
      }
    `
    ];
  }
  get travelPx() {
    return this.size === "sm" ? 21 : 26;
  }
  firstUpdated() {
    const t = this.checked ? 1 : 0;
    this.posSpring = this.springs.create(t, "glide", this.renderThumbTransform), this.squishSpring = this.springs.create(0, "tactile", this.renderThumbTransform), this.squishSpring.setParams(a.SQUISH_UP), this.initialized = !0, this.renderThumbTransform();
  }
  updated(t) {
    super.updated(t), (t.has("checked") || t.has("value") || t.has("disabled")) && (this.internals.setFormValue(
      this.checked && !this.disabled ? this.value : null
    ), this.setCustomState("checked", this.checked)), this.initialized && !this.dragging && this.posSpring && (t.has("checked") || t.has("size")) && (this.springs.refresh(this.posSpring, "glide"), this.posSpring.set(this.checked ? 1 : 0));
  }
  formResetCallback() {
    this.checked = this.defaultChecked;
  }
  clearDragPreview() {
    this.trackEl?.removeAttribute("data-drag-on"), this.trackEl?.removeAttribute("data-drag-off");
  }
  commitChecked(t) {
    const s = new CustomEvent("t-change", {
      detail: { checked: t },
      bubbles: !0,
      composed: !0,
      cancelable: !0
    });
    this.dispatchEvent(s) ? this.checked = t : this.posSpring && (this.springs.refresh(this.posSpring, "glide"), this.posSpring.set(this.checked ? 1 : 0));
  }
  render() {
    return g`
      <label
        class="wrapper"
        ?data-disabled=${this.disabled}
        @pointerdown=${this.handlePointerDown}
        @pointermove=${this.handlePointerMove}
        @pointerup=${this.handlePointerUp}
        @pointercancel=${this.handlePointerUp}
        @click=${(t) => {
      t.preventDefault(), !this.suppressNextClick && this.toggle();
    }}
      >
        <button
          part="track"
          class="track"
          type="button"
          role="switch"
          aria-checked=${this.checked ? "true" : "false"}
          ?disabled=${this.disabled}
          @keydown=${(t) => {
      (t.key === " " || t.key === "Enter") && (t.preventDefault(), this.toggle());
    }}
        >
          <span class="thumb" part="thumb"></span>
        </button>
        <span class="label" part="label"><slot></slot></span>
      </label>
    `;
  }
};
h([
  c({ type: Boolean, reflect: !0 })
], r.prototype, "checked");
h([
  c({ type: String })
], r.prototype, "value");
h([
  c({ type: String, reflect: !0 })
], r.prototype, "size");
h([
  l(".track")
], r.prototype, "trackEl");
h([
  l(".thumb")
], r.prototype, "thumbEl");
let y = r;
export {
  y as TSwitch
};

import { LitElement as p, css as g, nothing as b, html as h } from "lit";
import { property as o, query as d } from "lit/decorators.js";
import { SpringController as u } from "../../controllers/spring-controller.js";
import { sharedStyles as v } from "../../styles/shared.js";
var f = Object.defineProperty, a = (c, t, i, m) => {
  for (var r = void 0, n = c.length - 1, l; n >= 0; n--)
    (l = c[n]) && (r = l(t, i, r) || r);
  return r && f(t, i, r), r;
};
const s = class e extends p {
  constructor() {
    super(...arguments), this.value = "", this.checked = !1, this.disabled = !1, this.groupDisabled = !1, this.variant = "default", this.description = "", this.springs = new u(this), this.initialized = !1, this.pressed = !1, this.handlePointerDown = (t) => {
      this.isDisabled || t.button !== 0 || (this.pressed = !0, this.ringSpring?.setParams(e.PRESS_SPRING), this.ringSpring?.set(0.86), this.ringSpring?.step(1 / 120), this.variant === "card" && (this.cardSpring?.setParams(e.PRESS_SPRING), this.cardSpring?.set(0.975), this.cardSpring?.step(1 / 120)));
    }, this.handlePointerRelease = () => {
      this.pressed && (this.pressed = !1, this.ringSpring?.setParams(e.RING_POP), this.ringSpring?.set(1), this.variant === "card" && (this.cardSpring?.setParams(e.CARD_POP), this.cardSpring?.set(1)));
    }, this.handleSelect = () => {
      this.isDisabled || this.dispatchEvent(
        new CustomEvent("t-radio-select", {
          detail: { value: this.value || this.getAttribute("value") || "" },
          bubbles: !0,
          composed: !0
        })
      );
    };
  }
  static {
    this.DOT_IN = { stiffness: 460, damping: 18, mass: 1, precision: 2e-3 };
  }
  static {
    this.DOT_OUT = { stiffness: 520, damping: 28, mass: 1, precision: 2e-3 };
  }
  static {
    this.RING_POP = { stiffness: 420, damping: 17, mass: 1, precision: 1e-3 };
  }
  static {
    this.PRESS_SPRING = { stiffness: 900, damping: 36, mass: 1, precision: 1e-3 };
  }
  static {
    this.CARD_POP = { stiffness: 420, damping: 20, mass: 1, precision: 1e-3 };
  }
  get isDisabled() {
    return this.disabled || this.groupDisabled;
  }
  connectedCallback() {
    super.connectedCallback(), this.setAttribute("role", "radio");
  }
  static {
    this.styles = [
      v,
      g`
      :host {
        display: inline-flex;
        vertical-align: middle;
        outline: none;
        user-select: none;
        -webkit-tap-highlight-color: transparent;
      }

      :host([variant='card']) {
        display: flex;
        width: 100%;
      }

      .item {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: var(--t-space-2);
        cursor: pointer;
        color: var(--t-fg-primary);
        will-change: transform;
        transform: translate3d(0, 0, 0) scale3d(1, 1, 1);
      }

      :host([variant='card']) .item {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        width: 100%;
        padding: 10px 12px;
        border-radius: var(--t-radius-lg);
        background-color: var(--t-bg-surface);
        box-shadow: inset 0 0 0 1px var(--t-hairline-control);
        transition:
          background-color 180ms var(--t-ease-out),
          box-shadow 180ms var(--t-ease-out);
      }

      :host([variant='card']:not([checked]):hover:not([disabled]):not([data-group-disabled])) .item {
        background-color: var(--t-btn-sec-bg-hover);
        box-shadow: inset 0 0 0 1px var(--t-hairline-strong);
      }

      :host([variant='card']:not([checked]):not([disabled]):not([data-group-disabled])) .item:active {
        background-color: var(--t-btn-sec-bg-active);
      }

      :host([variant='card'][checked]) .item {
        background-color: color-mix(in oklch, var(--t-accent) 4%, var(--t-bg-surface));
        box-shadow: inset 0 0 0 1.5px var(--t-accent);
      }

      :host([disabled]) .item,
      :host([data-group-disabled]) .item {
        opacity: 0.44;
        cursor: not-allowed;
      }

      .ring {
        position: relative;
        display: inline-grid;
        place-items: center;
        width: 18px;
        height: 18px;
        border-radius: var(--t-radius-pill);
        background-color: var(--t-btn-sec-bg);
        box-shadow: var(--t-shadow-control);
        flex-shrink: 0;
        will-change: transform;
        transform: translate3d(0, 0, 0) scale3d(1, 1, 1);
        transition:
          background-color 180ms var(--t-ease-out),
          box-shadow 180ms var(--t-ease-out);
      }

      :host([variant='card']) .ring {
        margin-top: 1px;
      }

      /* Expanded invisible touch target for default inline radios */
      :host(:not([variant='card'])) .ring::after {
        content: '';
        position: absolute;
        inset: -7px;
      }

      :host(:not([variant='card']):not([checked]):hover:not([disabled]):not([data-group-disabled])) .ring {
        background-color: var(--t-btn-sec-bg-hover);
      }

      :host([checked]) .ring {
        background-color: var(--t-btn-pri-bg);
        box-shadow: var(--t-btn-pri-shadow);
      }

      :host(:not([variant='card'])[checked]:hover:not([disabled]):not([data-group-disabled])) .ring {
        background-color: var(--t-btn-pri-bg-hover);
      }

      :host(:not([variant='card']):not([disabled]):not([data-group-disabled])) .item:active .ring {
        background-color: var(--t-btn-sec-bg-active);
        box-shadow: var(--t-shadow-control-down);
      }

      :host(:not([variant='card'])[checked]:not([disabled]):not([data-group-disabled])) .item:active .ring {
        background-color: var(--t-btn-pri-bg-active);
        box-shadow: var(--t-btn-pri-shadow-down);
      }

      :host(:focus-visible) .ring {
        box-shadow: var(--t-focus-ring);
      }

      :host([variant='card']:focus-visible) .item {
        box-shadow:
          inset 0 0 0 1.5px var(--t-accent),
          var(--t-focus-ring);
      }

      :host([variant='card']:focus-visible) .ring {
        box-shadow: var(--t-shadow-control);
      }

      :host([variant='card'][checked]:focus-visible) .ring {
        box-shadow: var(--t-btn-pri-shadow);
      }

      .dot {
        width: 7px;
        height: 7px;
        border-radius: var(--t-radius-pill);
        background-color: var(--t-accent-fg);
        transform: scale3d(0, 0, 1);
        will-change: transform, opacity;
        opacity: 0;
      }

      .copy {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
      }

      .label {
        font-size: var(--t-text-sm);
        font-weight: 500;
        color: var(--t-fg-primary);
        line-height: var(--t-leading-tight);
      }

      :host(:not([variant='card'])) .label {
        font-size: var(--t-text-md);
        font-weight: 400;
      }

      .desc {
        font-size: var(--t-text-xs);
        color: var(--t-fg-secondary);
        line-height: 1.4;
      }
    `
    ];
  }
  firstUpdated() {
    this.dotSpring = this.springs.create(this.checked ? 1 : 0, "tactile", (t) => {
      if (!this.dotEl) return;
      const i = Math.max(0, t);
      this.dotEl.style.transform = `scale3d(${i.toFixed(4)}, ${i.toFixed(4)}, 1)`, this.dotEl.style.opacity = String(Math.min(1, Math.max(0, t * 1.4)));
    }), this.ringSpring = this.springs.create(1, "tactile", (t) => {
      if (!this.ringEl) return;
      const i = Math.max(0.76, t);
      this.ringEl.style.transform = `translate3d(0, 0, 0) scale3d(${i.toFixed(4)}, ${i.toFixed(4)}, 1)`;
    }), this.cardSpring = this.springs.create(1, "tactile", (t) => {
      if (!this.itemEl || this.variant !== "card") return;
      const i = Math.max(0.94, t);
      this.itemEl.style.transform = `translate3d(0, 0, 0) scale3d(${i.toFixed(4)}, ${i.toFixed(4)}, 1)`;
    }), this.initialized = !0, this.dotSpring.jump(this.checked ? 1 : 0), this.ringSpring.jump(1), this.cardSpring.jump(1);
  }
  updated(t) {
    this.setAttribute("aria-checked", this.checked ? "true" : "false"), this.setAttribute("aria-disabled", this.isDisabled ? "true" : "false"), this.initialized && t.has("checked") && (this.checked ? (this.dotSpring?.setParams(e.DOT_IN), this.dotSpring?.set(1), this.dotSpring?.step(1 / 120), this.ringSpring?.setParams(e.RING_POP), this.ringSpring?.set(1, 5.2), this.ringSpring?.step(1 / 120), this.variant === "card" && (this.cardSpring?.setParams(e.CARD_POP), this.cardSpring?.set(1, 1.8), this.cardSpring?.step(1 / 120))) : (this.dotSpring?.setParams(e.DOT_OUT), this.dotSpring?.set(0), this.ringSpring?.setParams(e.RING_POP), this.ringSpring?.set(1, -2)));
  }
  render() {
    return h`
      <div
        class="item"
        part="base"
        @pointerdown=${this.handlePointerDown}
        @pointerup=${this.handlePointerRelease}
        @pointercancel=${this.handlePointerRelease}
        @pointerleave=${this.handlePointerRelease}
        @click=${this.handleSelect}
      >
        <span class="ring" part="control">
          <span class="dot" part="dot"></span>
        </span>
        <span class="copy">
          <span class="label" part="label"><slot></slot></span>
          ${this.description ? h`<span class="desc" part="description">${this.description}</span>` : b}
        </span>
      </div>
    `;
  }
};
a([
  o({ type: String, reflect: !0 })
], s.prototype, "value");
a([
  o({ type: Boolean, reflect: !0 })
], s.prototype, "checked");
a([
  o({ type: Boolean, reflect: !0 })
], s.prototype, "disabled");
a([
  o({ type: Boolean, reflect: !0, attribute: "data-group-disabled" })
], s.prototype, "groupDisabled");
a([
  o({ type: String, reflect: !0 })
], s.prototype, "variant");
a([
  o({ type: String })
], s.prototype, "description");
a([
  d(".dot")
], s.prototype, "dotEl");
a([
  d(".ring")
], s.prototype, "ringEl");
a([
  d(".item")
], s.prototype, "itemEl");
let P = s;
export {
  P as TRadio
};

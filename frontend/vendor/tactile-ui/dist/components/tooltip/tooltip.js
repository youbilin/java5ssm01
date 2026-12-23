import { LitElement as b, css as y, nothing as w, html as d } from "lit";
import { property as p, query as u } from "lit/decorators.js";
import { SpringController as v } from "../../controllers/spring-controller.js";
import { positionFloating as x } from "../../primitives/floating.js";
import { sharedStyles as S } from "../../styles/shared.js";
var E = Object.defineProperty, n = (c, t, e, r) => {
  for (var i = void 0, l = c.length - 1, h; l >= 0; l--)
    (h = c[l]) && (i = h(t, e, i) || i);
  return i && E(t, e, i), i;
};
const T = 400;
let m = 0, s = null;
const o = class a extends b {
  constructor() {
    super(...arguments), this.content = "", this.shortcut = "", this.placement = "top", this.delay = 320, this.disabled = !1, this.springs = new v(this), this.isOpen = !1, this.currentSide = "top", this.handleEsc = (t) => {
      t.key === "Escape" && this.isOpen && this.hide(!0);
    }, this.scheduleShow = () => {
      if (this.disabled || !this.content || this.isOpen) return;
      window.clearTimeout(this.openTimer), !!(s && s !== this) || performance.now() - m < T ? this.showNow() : this.openTimer = window.setTimeout(() => {
        this.showNow();
      }, Math.max(0, this.delay));
    }, this.handleFocusIn = (t) => {
      t.target?.matches?.(":focus-visible") && this.showNow();
    };
  }
  static {
    this.ENTER_SPRING = { stiffness: 680, damping: 42, mass: 1, precision: 2e-3 };
  }
  static {
    this.EXIT_SPRING = { stiffness: 2e3, damping: 82, mass: 1, precision: 8e-3 };
  }
  disconnectedCallback() {
    super.disconnectedCallback(), window.clearTimeout(this.openTimer), document.removeEventListener("keydown", this.handleEsc, !0), s === this && (s = null);
  }
  static {
    this.styles = [
      S,
      y`
      :host {
        display: inline-block;
        vertical-align: middle;
      }

      .trigger {
        display: inline-flex;
        align-items: center;
      }

      .bubble[popover] {
        position: fixed;
        inset: auto;
        margin: 0;
        padding: 5px 8px;
        border: 0;
        border-radius: var(--t-radius-sm);
        background-color: var(--t-tooltip-bg);
        color: var(--t-tooltip-fg);
        box-shadow: var(--t-tooltip-shadow);
        font-size: var(--t-text-xs);
        font-weight: 500;
        line-height: 1.25;
        white-space: nowrap;
        pointer-events: none;
        will-change: transform, opacity;
      }

      .row {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }

      .kbd {
        display: inline-grid;
        place-items: center;
        min-width: 17px;
        height: 17px;
        padding: 0 4px;
        border-radius: 3px;
        background: rgba(255, 255, 255, 0.14);
        color: rgba(255, 255, 255, 0.9);
        font-family: var(--t-font-mono);
        font-size: 10.5px;
        font-weight: 500;
        line-height: 1;
      }
    `
    ];
  }
  firstUpdated() {
    this.motionSpring = this.springs.create(
      0,
      "snappy",
      (t) => {
        const e = this.bubbleEl;
        if (!e) return;
        const r = this.currentSide === "left" || this.currentSide === "right" ? "x" : "y", i = this.currentSide === "top" || this.currentSide === "left" ? 1 : -1, l = (1 - t) * 4 * i, h = 0.94 + 0.06 * t, f = r === "x" ? l : 0, g = r === "y" ? l : 0;
        e.style.opacity = String(Math.min(1, Math.max(0, t * 1.3))), e.style.transform = `translate3d(${f.toFixed(2)}px, ${g.toFixed(2)}px, 0) scale3d(${h.toFixed(4)}, ${h.toFixed(4)}, 1)`;
      },
      () => {
        !this.isOpen && this.bubbleEl?.matches(":popover-open") && this.bubbleEl.hidePopover();
      }
    );
  }
  getAnchorEl() {
    return this.firstElementChild ?? this.triggerEl;
  }
  showNow() {
    const t = this.bubbleEl, e = this.getAnchorEl();
    if (this.disabled || !this.content || !t || !e || !this.motionSpring) return;
    s && s !== this && s.hide(!0), s = this, this.isOpen = !0, document.addEventListener("keydown", this.handleEsc, !0), t.matches(":popover-open") || (t.showPopover(), this.motionSpring.jump(0));
    const r = x(e, t, {
      placement: this.placement,
      offset: 6
    });
    this.currentSide = r.side;
    const i = {
      top: "center bottom",
      bottom: "center top",
      left: "right center",
      right: "left center"
    };
    t.style.transformOrigin = i[r.side], this.motionSpring.setParams(a.ENTER_SPRING), this.motionSpring.set(1);
  }
  hide(t = !1) {
    if (window.clearTimeout(this.openTimer), !this.isOpen) return;
    this.isOpen = !1, m = performance.now(), document.removeEventListener("keydown", this.handleEsc, !0), s === this && (s = null);
    const e = this.bubbleEl;
    !e || !this.motionSpring || (t ? (this.motionSpring.jump(0), e.matches(":popover-open") && e.hidePopover()) : (this.motionSpring.setParams(a.EXIT_SPRING), this.motionSpring.set(0)));
  }
  render() {
    return d`
      <span
        class="trigger"
        @pointerenter=${this.scheduleShow}
        @pointerleave=${() => this.hide(!1)}
        @pointerdown=${() => this.hide(!0)}
        @focusin=${this.handleFocusIn}
        @focusout=${() => this.hide(!0)}
      >
        <slot></slot>
      </span>

      <div class="bubble" popover="manual" role="tooltip" part="base">
        <span class="row">
          <span>${this.content}</span>
          ${this.shortcut ? d`<kbd class="kbd">${this.shortcut}</kbd>` : w}
        </span>
      </div>
    `;
  }
};
n([
  p({ type: String })
], o.prototype, "content");
n([
  p({ type: String })
], o.prototype, "shortcut");
n([
  p({ type: String })
], o.prototype, "placement");
n([
  p({ type: Number })
], o.prototype, "delay");
n([
  p({ type: Boolean, reflect: !0 })
], o.prototype, "disabled");
n([
  u(".trigger")
], o.prototype, "triggerEl");
n([
  u(".bubble")
], o.prototype, "bubbleEl");
let _ = o;
export {
  _ as TTooltip
};

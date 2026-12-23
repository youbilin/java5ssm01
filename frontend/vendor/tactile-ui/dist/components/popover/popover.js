import { LitElement as d, css as c, nothing as f, html as l } from "lit";
import { property as o, state as m, query as h } from "lit/decorators.js";
import { DismissableController as u } from "../../controllers/dismissable.js";
import { SpringController as v } from "../../controllers/spring-controller.js";
import { positionFloating as b, autoUpdateFloating as y } from "../../primitives/floating.js";
import { applyPanelSpringFrame as E, floatingOriginForSide as S, PANEL_OPEN_SPRING as P, PANEL_CLOSE_SPRING as x } from "../../primitives/floating-panel.js";
import { popoverPanelStyles as w } from "../../styles/primitives.js";
import { sharedStyles as F } from "../../styles/shared.js";
var C = Object.defineProperty, s = (n, t, e, g) => {
  for (var i = void 0, a = n.length - 1, p; a >= 0; a--)
    (p = n[a]) && (i = p(t, e, i) || i);
  return i && C(t, e, i), i;
};
class r extends d {
  constructor() {
    super(), this.open = !1, this.placement = "bottom-start", this.offset = 8, this.trigger = "click", this.heading = "", this.hasFooter = !1, this.springs = new v(this), this.currentSide = "bottom", this.handleTriggerClick = (t) => {
      this.trigger !== "click" || this.getTriggerEl()?.hasAttribute("disabled") || t.composedPath().some((i) => i instanceof HTMLElement && i.hasAttribute("disabled") && i !== this) || this.toggle();
    }, this.handleFooterSlotChange = (t) => {
      const e = t.target;
      this.hasFooter = e.assignedElements({ flatten: !0 }).length > 0;
    }, new u(this, {
      isOpen: () => this.open,
      onDismiss: (t) => {
        this.hide(t === "escape");
      },
      getBoundary: () => this
    });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.cleanupFloating?.(), this.cleanupFloating = void 0;
  }
  static {
    this.styles = [
      F,
      w,
      c`
      :host {
        display: inline-block;
        vertical-align: middle;
      }

      .trigger-wrap {
        display: inline-flex;
        align-items: center;
      }

      .panel[popover] {
        padding: 0;
        min-width: var(--t-popover-min-width, 220px);
        max-width: min(360px, calc(100vw - 16px));
        overflow: hidden;
      }

      .header {
        padding: 10px 14px 8px;
        border-bottom: 1px solid var(--t-divider);
        font-size: var(--t-text-sm);
        font-weight: 600;
        letter-spacing: var(--t-tracking-tight);
        color: var(--t-fg-primary);
      }

      .body {
        padding: 12px 14px;
        font-size: var(--t-text-sm);
        line-height: var(--t-leading-normal);
        color: var(--t-fg-secondary);
      }

      .footer {
        display: none;
        align-items: center;
        justify-content: flex-end;
        gap: 8px;
        padding: 9px 12px;
        border-top: 1px solid var(--t-divider);
        background-color: var(--t-bg-sidebar);
      }

      .footer[data-visible] {
        display: flex;
      }
    `
    ];
  }
  getTriggerEl() {
    return this.querySelector('[slot="trigger"]') ?? this.triggerWrapEl;
  }
  firstUpdated() {
    this.panelSpring = this.springs.create(
      0,
      "snappy",
      (t) => {
        const e = this.panelEl;
        e && E(e, t, this.currentSide);
      },
      () => {
        !this.open && this.panelEl?.matches(":popover-open") && (this.panelEl.removeAttribute("data-closing"), this.panelEl.hidePopover(), this.cleanupFloating?.(), this.cleanupFloating = void 0);
      }
    ), this.open && this.syncPopover();
  }
  updated(t) {
    t.has("open") && this.syncPopover(), (t.has("placement") || t.has("offset")) && this.open && this.positionPanel();
  }
  positionPanel() {
    const t = this.getTriggerEl();
    if (!t || !this.panelEl) return;
    const e = b(t, this.panelEl, {
      placement: this.placement,
      offset: this.offset
    });
    this.currentSide = e.side, this.panelEl.style.transformOrigin = S(e.side);
  }
  syncPopover() {
    const t = this.panelEl;
    if (!t || !this.panelSpring) return;
    const e = this.getTriggerEl();
    e && (e.setAttribute("aria-haspopup", "dialog"), e.setAttribute("aria-expanded", this.open ? "true" : "false")), this.open ? (t.removeAttribute("data-closing"), t.matches(":popover-open") || (t.showPopover(), this.panelSpring.jump(0)), this.positionPanel(), !this.cleanupFloating && e && (this.cleanupFloating = y(e, t, () => {
      this.positionPanel();
    })), this.panelSpring.setParams(P), this.panelSpring.set(1), this.panelSpring.step(1 / 120)) : t.matches(":popover-open") && (t.setAttribute("data-closing", ""), this.panelSpring.setParams(x), this.panelSpring.set(0), this.panelSpring.step(1 / 120));
  }
  show() {
    this.open || (this.open = !0, this.dispatchEvent(new CustomEvent("t-open", { bubbles: !0, composed: !0 })));
  }
  hide(t = !1) {
    this.open && (this.open = !1, t && this.getTriggerEl()?.focus({ preventScroll: !0 }), this.dispatchEvent(new CustomEvent("t-close", { bubbles: !0, composed: !0 })));
  }
  toggle() {
    this.open ? this.hide(!1) : this.show();
  }
  render() {
    return l`
      <span class="trigger-wrap" @click=${this.handleTriggerClick}>
        <slot name="trigger"></slot>
      </span>

      <div
        class="panel"
        part="panel"
        popover="manual"
        role="dialog"
        aria-label=${this.heading || "Popover"}
      >
        ${this.heading ? l`<div class="header" part="header">${this.heading}</div>` : f}
        <div class="body" part="body">
          <slot></slot>
        </div>
        <div class="footer" part="footer" ?data-visible=${this.hasFooter}>
          <slot name="footer" @slotchange=${this.handleFooterSlotChange}></slot>
        </div>
      </div>
    `;
  }
}
s([
  o({ type: Boolean, reflect: !0 })
], r.prototype, "open");
s([
  o({ type: String })
], r.prototype, "placement");
s([
  o({ type: Number })
], r.prototype, "offset");
s([
  o({ type: String })
], r.prototype, "trigger");
s([
  o({ type: String })
], r.prototype, "heading");
s([
  m()
], r.prototype, "hasFooter");
s([
  h(".trigger-wrap")
], r.prototype, "triggerWrapEl");
s([
  h(".panel")
], r.prototype, "panelEl");
export {
  r as TPopover
};

import { LitElement as E, css as y, html as x } from "lit";
import { property as u, state as S, query as c } from "lit/decorators.js";
import { DismissableController as I } from "../../controllers/dismissable.js";
import { SpringController as P } from "../../controllers/spring-controller.js";
import { positionFloating as w, autoUpdateFloating as A } from "../../primitives/floating.js";
import { applyPanelSpringFrame as T, HIGHLIGHT_GLIDE_SPRING as d, floatingOriginForSide as k, PANEL_OPEN_SPRING as O, PANEL_CLOSE_SPRING as F } from "../../primitives/floating-panel.js";
import { popoverPanelStyles as D, matteScrollbarStyles as C } from "../../styles/primitives.js";
import { sharedStyles as H } from "../../styles/shared.js";
var M = Object.defineProperty, a = (p, t, e, i) => {
  for (var s = void 0, n = p.length - 1, r; n >= 0; n--)
    (r = p[n]) && (s = r(t, e, s) || s);
  return s && M(t, e, s), s;
};
class o extends E {
  constructor() {
    super(), this.open = !1, this.placement = "bottom-start", this.activeIndex = -1, this.springs = new P(this), this.currentSide = "bottom", this.hlVisible = !1, this.focusFirstOnOpen = !1, this.handleTriggerClick = () => {
      this.open ? this.close(!1) : this.show(!1);
    }, this.handleKeyDown = (t) => {
      const e = this.getEnabledIndices(), i = this.getItems();
      if (!this.open) {
        (t.key === "ArrowDown" || t.key === "ArrowUp") && (t.preventDefault(), this.show(!0));
        return;
      }
      switch (t.key) {
        case "ArrowDown": {
          if (t.preventDefault(), e.length === 0) return;
          const s = e.indexOf(this.activeIndex), n = s === -1 ? e[0] : e[(s + 1) % e.length];
          this.setActiveIndex(n, !0, !0);
          return;
        }
        case "ArrowUp": {
          if (t.preventDefault(), e.length === 0) return;
          const s = e.indexOf(this.activeIndex), n = s === -1 ? e[e.length - 1] : e[(s - 1 + e.length) % e.length];
          this.setActiveIndex(n, !0, !0);
          return;
        }
        case "Home": {
          t.preventDefault(), e.length > 0 && this.setActiveIndex(e[0], !0, !0);
          return;
        }
        case "End": {
          t.preventDefault(), e.length > 0 && this.setActiveIndex(e[e.length - 1], !0, !0);
          return;
        }
        case "Enter":
        case " ": {
          t.preventDefault();
          const s = i[this.activeIndex];
          s && this.selectItem(s, !0);
          return;
        }
        case "Tab":
          this.close(!1);
      }
    }, this.handlePanelPointerMove = (t) => {
      const e = t.composedPath().find((s) => s instanceof HTMLElement && s.tagName === "T-MENU-ITEM");
      if (!e || e.disabled || e.hasAttribute("disabled"))
        return;
      const i = this.getItems().indexOf(e);
      i !== -1 && i !== this.activeIndex && this.setActiveIndex(i, !0, !1);
    }, this.handlePanelPointerLeave = () => {
      this.highlightEl && (this.highlightEl.style.opacity = "0", this.highlightEl.removeAttribute("data-danger")), this.hlVisible = !1, this.activeIndex = -1;
    }, this.handlePanelClick = (t) => {
      const e = t.composedPath().find((i) => i instanceof HTMLElement && i.tagName === "T-MENU-ITEM");
      e && this.selectItem(e, !0);
    }, new I(this, {
      isOpen: () => this.open,
      onDismiss: (t) => {
        this.close(t === "escape");
      },
      getBoundary: () => this
    });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.cleanupFloating?.(), this.cleanupFloating = void 0;
  }
  static {
    this.styles = [
      H,
      D,
      C,
      y`
      :host {
        display: inline-block;
        vertical-align: middle;
      }

      .trigger-wrap {
        display: inline-flex;
        align-items: center;
      }

      .panel[popover] {
        padding: 4px;
        min-width: var(--t-menu-min-width, 176px);
        max-width: min(320px, calc(100vw - 16px));
        max-height: min(360px, calc(100dvh - 16px));
        overflow-y: auto;
      }

      .highlight {
        position: absolute;
        top: 0;
        left: 4px;
        right: 4px;
        z-index: 0;
        border-radius: var(--t-radius-xs);
        background-color: var(--t-bg-hover);
        pointer-events: none;
        opacity: 0;
        will-change: transform, height, opacity;
        transition:
          opacity 110ms var(--t-ease-out),
          background-color 110ms var(--t-ease-out);
      }

      .highlight[data-danger] {
        background-color: color-mix(in oklch, var(--t-danger) 10%, transparent);
      }
    `
    ];
  }
  getItems() {
    return Array.from(this.children).filter(
      (t) => t.tagName === "T-MENU-ITEM"
    );
  }
  getEnabledIndices() {
    const t = [], e = this.getItems();
    for (let i = 0; i < e.length; i++)
      !e[i].disabled && !e[i].hasAttribute("disabled") && t.push(i);
    return t;
  }
  getTriggerEl() {
    return this.querySelector('[slot="trigger"]') ?? this.triggerWrapEl;
  }
  firstUpdated() {
    this.panelSpring = this.springs.create(
      0,
      "snappy",
      (e) => {
        const i = this.panelEl;
        i && T(i, e, this.currentSide);
      },
      () => {
        !this.open && this.panelEl?.matches(":popover-open") && (this.panelEl.removeAttribute("data-closing"), this.panelEl.hidePopover(), this.cleanupFloating?.(), this.cleanupFloating = void 0, this.hlVisible = !1, this.highlightEl && (this.highlightEl.style.opacity = "0", this.highlightEl.removeAttribute("data-danger")));
      }
    );
    const t = () => {
      const e = this.highlightEl;
      !e || !this.hlYSpring || !this.hlHSpring || (e.style.transform = `translate3d(0, ${this.hlYSpring.value.toFixed(2)}px, 0)`, e.style.height = `${Math.max(0, this.hlHSpring.value).toFixed(2)}px`);
    };
    this.hlYSpring = this.springs.create(0, "glide", t), this.hlHSpring = this.springs.create(0, "glide", t), this.hlYSpring.setParams(d), this.hlHSpring.setParams(d);
  }
  updated(t) {
    t.has("open") && this.syncPopover(), t.has("placement") && this.open && this.positionPanel();
  }
  positionPanel() {
    const t = this.getTriggerEl();
    if (!t || !this.panelEl) return;
    const e = w(t, this.panelEl, {
      placement: this.placement,
      offset: 6
    });
    this.currentSide = e.side, this.panelEl.style.transformOrigin = k(e.side);
  }
  syncPopover() {
    const t = this.panelEl;
    if (!t || !this.panelSpring) return;
    const e = this.getTriggerEl();
    if (e && (e.setAttribute("aria-haspopup", "menu"), e.setAttribute("aria-expanded", this.open ? "true" : "false")), this.open) {
      t.removeAttribute("data-closing"), t.matches(":popover-open") || (t.showPopover(), this.panelSpring.jump(0)), this.positionPanel();
      const i = this.getTriggerEl();
      !this.cleanupFloating && i && (this.cleanupFloating = A(i, t, () => {
        this.positionPanel();
      })), this.hlVisible = !1;
      const s = this.getEnabledIndices();
      this.focusFirstOnOpen && s.length > 0 ? this.setActiveIndex(s[0], !1, !0) : this.setActiveIndex(-1, !1, !1), this.focusFirstOnOpen = !1, t.focus({ preventScroll: !0 }), this.panelSpring.setParams(O), this.panelSpring.set(1), this.panelSpring.step(1 / 120);
    } else t.matches(":popover-open") && (t.setAttribute("data-closing", ""), this.panelSpring.setParams(F), this.panelSpring.set(0), this.panelSpring.step(1 / 120));
  }
  setActiveIndex(t, e, i = !1) {
    const s = this.getItems();
    this.activeIndex = t, s.forEach((v, b) => {
      v.active = b === t;
    });
    const n = s[t], r = this.panelEl, l = this.highlightEl;
    if (!n || !r || !l || !this.hlYSpring || !this.hlHSpring) {
      this.hlVisible = !1, l && (l.style.opacity = "0", l.removeAttribute("data-danger"));
      return;
    }
    i && n.scrollIntoView({ block: "nearest" });
    const f = r.getBoundingClientRect(), h = n.getBoundingClientRect();
    if (h.height <= 0) return;
    const g = h.top - f.top + r.scrollTop - r.clientTop, m = n.tone === "danger" || n.getAttribute("tone") === "danger";
    l.toggleAttribute("data-danger", m), e && this.hlVisible ? (this.hlYSpring.set(g), this.hlHSpring.set(h.height)) : (this.hlYSpring.jump(g), this.hlHSpring.jump(h.height), this.hlVisible = !0), l.style.opacity = "1";
  }
  show(t = !1) {
    this.open || (this.focusFirstOnOpen = t, this.open = !0);
  }
  close(t = !1) {
    this.open && (this.open = !1, t && this.getTriggerEl()?.focus({ preventScroll: !0 }));
  }
  selectItem(t, e = !0) {
    if (t.disabled || t.hasAttribute("disabled")) return;
    const i = t.value || t.getAttribute("value") || t.textContent?.trim() || "";
    this.close(e), this.dispatchEvent(
      new CustomEvent("t-select", {
        detail: { value: i, item: t },
        bubbles: !0,
        composed: !0
      })
    );
  }
  render() {
    return x`
      <span
        class="trigger-wrap"
        @click=${this.handleTriggerClick}
        @keydown=${this.handleKeyDown}
      >
        <slot name="trigger"></slot>
      </span>

      <div
        class="panel"
        part="panel"
        popover="manual"
        role="menu"
        tabindex="-1"
        @pointermove=${this.handlePanelPointerMove}
        @pointerleave=${this.handlePanelPointerLeave}
        @click=${this.handlePanelClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="highlight" aria-hidden="true"></div>
        <slot></slot>
      </div>
    `;
  }
}
a([
  u({ type: Boolean, reflect: !0 })
], o.prototype, "open");
a([
  u({ type: String })
], o.prototype, "placement");
a([
  S()
], o.prototype, "activeIndex");
a([
  c(".trigger-wrap")
], o.prototype, "triggerWrapEl");
a([
  c(".panel")
], o.prototype, "panelEl");
a([
  c(".highlight")
], o.prototype, "highlightEl");
export {
  o as TMenu
};

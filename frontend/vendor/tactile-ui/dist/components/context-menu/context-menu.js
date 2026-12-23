import { LitElement as v, css as b, html as x } from "lit";
import { property as y, state as E, query as u } from "lit/decorators.js";
import { DismissableController as S } from "../../controllers/dismissable.js";
import { SpringController as P } from "../../controllers/spring-controller.js";
import { applyPanelSpringFrame as I, HIGHLIGHT_GLIDE_SPRING as g, PANEL_OPEN_SPRING as w, PANEL_CLOSE_SPRING as A } from "../../primitives/floating-panel.js";
import { popoverPanelStyles as k, matteScrollbarStyles as M } from "../../styles/primitives.js";
import { sharedStyles as H } from "../../styles/shared.js";
var C = Object.defineProperty, o = (c, t, e, i) => {
  for (var s = void 0, r = c.length - 1, a; r >= 0; r--)
    (a = c[r]) && (s = a(t, e, s) || s);
  return s && C(t, e, s), s;
};
class p extends v {
  constructor() {
    super(), this.open = !1, this.activeIndex = -1, this.springs = new P(this), this.currentSide = "bottom", this.anchorX = 0, this.anchorY = 0, this.hlVisible = !1, this.handleContextMenu = (t) => {
      t.preventDefault(), this.openAt(t.clientX, t.clientY);
    }, this.handlePanelPointerMove = (t) => {
      const e = t.composedPath().find((s) => s instanceof HTMLElement && s.tagName === "T-MENU-ITEM");
      if (!e || e.disabled) return;
      const i = this.getItems().indexOf(e);
      i !== -1 && i !== this.activeIndex && this.setActiveIndex(i, !0, !1);
    }, this.handlePanelPointerLeave = () => {
      this.setActiveIndex(-1, !1, !1);
    }, this.handlePanelClick = (t) => {
      const e = t.composedPath().find((i) => i instanceof HTMLElement && i.tagName === "T-MENU-ITEM");
      e && this.selectItem(e);
    }, this.handlePanelKeyDown = (t) => {
      const e = this.getEnabledIndices();
      if (e.length === 0) return;
      const i = e.indexOf(this.activeIndex);
      switch (t.key) {
        case "ArrowDown":
          t.preventDefault(), this.setActiveIndex(e[(i + 1) % e.length], !0, !0);
          break;
        case "ArrowUp":
          t.preventDefault(), this.setActiveIndex(
            e[(i - 1 + e.length) % e.length],
            !0,
            !0
          );
          break;
        case "Home":
          t.preventDefault(), this.setActiveIndex(e[0], !0, !0);
          break;
        case "End":
          t.preventDefault(), this.setActiveIndex(e[e.length - 1], !0, !0);
          break;
        case "Enter":
        case " ": {
          const s = this.getItems()[this.activeIndex];
          s && (t.preventDefault(), this.selectItem(s));
          break;
        }
        case "Escape":
          t.preventDefault(), this.close();
          break;
      }
    }, new S(this, {
      isOpen: () => this.open,
      onDismiss: () => {
        this.close();
      },
      getBoundary: () => this
    });
  }
  static {
    this.styles = [
      H,
      k,
      M,
      b`
      :host {
        display: block;
      }

      .trigger-wrap {
        display: block;
      }

      .panel[popover] {
        padding: 4px;
        min-width: var(--t-menu-min-width, 184px);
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
    const t = [];
    return this.getItems().forEach((e, i) => {
      !e.disabled && !e.hasAttribute("disabled") && t.push(i);
    }), t;
  }
  firstUpdated() {
    this.panelSpring = this.springs.create(
      0,
      "snappy",
      (e) => {
        this.panelEl && I(this.panelEl, e, this.currentSide);
      },
      () => {
        !this.open && this.panelEl?.matches(":popover-open") && (this.panelEl.removeAttribute("data-closing"), this.panelEl.hidePopover(), this.hlVisible = !1, this.highlightEl && (this.highlightEl.style.opacity = "0", this.highlightEl.removeAttribute("data-danger")));
      }
    );
    const t = () => {
      const e = this.highlightEl;
      !e || !this.hlYSpring || !this.hlHSpring || (e.style.transform = `translate3d(0, ${this.hlYSpring.value.toFixed(2)}px, 0)`, e.style.height = `${Math.max(0, this.hlHSpring.value).toFixed(2)}px`);
    };
    this.hlYSpring = this.springs.create(0, "glide", t), this.hlHSpring = this.springs.create(0, "glide", t), this.hlYSpring.setParams(g), this.hlHSpring.setParams(g);
  }
  updated(t) {
    t.has("open") && this.syncPopover();
  }
  openAt(t, e) {
    this.anchorX = t, this.anchorY = e, this.open ? this.positionAtPoint() : this.open = !0;
  }
  close() {
    this.open && (this.open = !1);
  }
  positionAtPoint() {
    const t = this.panelEl;
    if (!t) return;
    const e = 8, i = t.getBoundingClientRect(), s = window.innerWidth, r = window.innerHeight;
    let a = this.anchorX, n = this.anchorY, l = "left", h = "top";
    a + i.width + e > s && (a = Math.max(e, this.anchorX - i.width), l = "right"), n + i.height + e > r ? (n = Math.max(e, this.anchorY - i.height), h = "bottom", this.currentSide = "top") : this.currentSide = "bottom", t.style.left = `${Math.max(e, a)}px`, t.style.top = `${Math.max(e, n)}px`, t.style.transformOrigin = `${l} ${h}`;
  }
  syncPopover() {
    const t = this.panelEl;
    !t || !this.panelSpring || (this.open ? (t.removeAttribute("data-closing"), t.matches(":popover-open") || (t.showPopover(), this.panelSpring.jump(0)), this.positionAtPoint(), this.hlVisible = !1, this.setActiveIndex(-1, !1, !1), t.focus({ preventScroll: !0 }), this.panelSpring.setParams(w), this.panelSpring.set(1), this.panelSpring.step(1 / 120)) : t.matches(":popover-open") && (t.setAttribute("data-closing", ""), this.panelSpring.setParams(A), this.panelSpring.set(0), this.panelSpring.step(1 / 120)));
  }
  setActiveIndex(t, e, i = !1) {
    const s = this.getItems();
    this.activeIndex = t, s.forEach((m, f) => {
      m.active = f === t;
    });
    const r = s[t], a = this.panelEl, n = this.highlightEl;
    if (!r || !a || !n || !this.hlYSpring || !this.hlHSpring) {
      this.hlVisible = !1, n && (n.style.opacity = "0", n.removeAttribute("data-danger"));
      return;
    }
    i && r.scrollIntoView({ block: "nearest" });
    const l = a.getBoundingClientRect(), h = r.getBoundingClientRect(), d = h.top - l.top + a.scrollTop;
    r.tone === "danger" ? n.setAttribute("data-danger", "") : n.removeAttribute("data-danger"), e && this.hlVisible ? (this.hlYSpring.set(d), this.hlHSpring.set(h.height)) : (this.hlYSpring.jump(d), this.hlHSpring.jump(h.height), this.hlVisible = !0), n.style.opacity = "1";
  }
  selectItem(t) {
    t.disabled || t.hasAttribute("disabled") || (this.dispatchEvent(
      new CustomEvent("t-select", {
        detail: { value: t.value || t.textContent?.trim() || "", item: t },
        bubbles: !0,
        composed: !0
      })
    ), this.close());
  }
  render() {
    return x`
      <div class="trigger-wrap" @contextmenu=${this.handleContextMenu}>
        <slot name="trigger"></slot>
      </div>
      <div
        class="panel"
        part="panel"
        popover="manual"
        role="menu"
        tabindex="-1"
        @pointermove=${this.handlePanelPointerMove}
        @pointerleave=${this.handlePanelPointerLeave}
        @click=${this.handlePanelClick}
        @keydown=${this.handlePanelKeyDown}
      >
        <div class="highlight" aria-hidden="true"></div>
        <slot></slot>
      </div>
    `;
  }
}
o([
  y({ type: Boolean, reflect: !0 })
], p.prototype, "open");
o([
  E()
], p.prototype, "activeIndex");
o([
  u(".panel")
], p.prototype, "panelEl");
o([
  u(".highlight")
], p.prototype, "highlightEl");
export {
  p as TContextMenu
};

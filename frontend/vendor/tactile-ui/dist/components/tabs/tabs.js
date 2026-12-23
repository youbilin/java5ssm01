import { LitElement as b, css as v, html as g } from "lit";
import { property as h, state as f, query as p } from "lit/decorators.js";
import { RovingTabindexController as m } from "../../controllers/roving-tabindex.js";
import { SpringController as x } from "../../controllers/spring-controller.js";
import { sharedStyles as y } from "../../styles/shared.js";
var w = Object.defineProperty, n = (o, t, s, i) => {
  for (var e = void 0, a = o.length - 1, r; a >= 0; a--)
    (r = o[a]) && (e = r(t, s, e) || e);
  return e && w(t, s, e), e;
};
class l extends b {
  constructor() {
    super(...arguments), this.value = "", this.variant = "segmented", this.stretch = !1, this.hasPanels = !1, this.springs = new x(this), this.hasMeasured = !1, this.lastAppliedWidth = -1, this.roving = new m(this, {
      getItems: () => this.getTabs(),
      isDisabled: (t) => t.disabled || t.hasAttribute("disabled"),
      orientation: "horizontal",
      onNavigate: (t) => {
        this.selectValue(this.readTabValue(t));
      }
    }), this.paintIndicator = () => {
      const t = this.indicatorEl;
      if (!t || !this.xSpring || !this.wSpring) return;
      const s = this.xSpring.value, i = Math.max(0, this.wSpring.value);
      t.style.transform = `translate3d(${s.toFixed(2)}px, 0, 0)`, Math.abs(i - this.lastAppliedWidth) > 0.05 && (t.style.width = `${i.toFixed(2)}px`, this.lastAppliedWidth = i);
    }, this.handleTabClick = (t) => {
      const i = t.composedPath().find(
        (e) => e instanceof HTMLElement && e.tagName === "T-TAB"
      );
      !i || i.disabled || i.hasAttribute("disabled") || this.selectValue(this.readTabValue(i));
    }, this.handleSlotChange = () => {
      this.syncChildren(), requestAnimationFrame(() => this.moveIndicator(this.hasMeasured));
    };
  }
  static {
    this.styles = [
      y,
      v`
      :host {
        display: block;
        min-width: 0;
        max-width: 100%;
      }

      .tablist {
        position: relative;
        isolation: isolate;
        display: inline-flex;
        align-items: center;
        max-width: 100%;
        overflow-x: auto;
        scrollbar-width: none;
      }

      .tablist::-webkit-scrollbar {
        display: none;
      }

      :host([stretch]) .tablist {
        display: flex;
        width: 100%;
        --_tab-flex: 1 0 auto;
        --_tab-px: var(--t-space-2);
      }

      ::slotted(t-tab) {
        position: relative;
        z-index: 1;
      }

      /* Variant: Segmented — strict concentric geometry (6px outer = 4px inner + 2px pad) */
      :host([variant='segmented']) .tablist,
      :host(:not([variant])) .tablist {
        gap: 2px;
        padding: 2px;
        border-radius: var(--t-radius-md);
        background-color: var(--t-bg-sunken);
        --_tab-radius: var(--t-radius-xs);
      }

      .indicator {
        position: absolute;
        left: 0;
        z-index: 0;
        pointer-events: none;
        contain: layout style;
        will-change: transform;
        opacity: 0;
        transition: opacity var(--t-dur-fast) var(--t-ease-out);
      }

      :host([variant='segmented']) .indicator,
      :host(:not([variant])) .indicator {
        top: 2px;
        bottom: 2px;
        border-radius: var(--t-radius-xs);
        background: var(--t-pill-bg);
        box-shadow: var(--t-shadow-pill);
      }

      /* Variant: Underline Tabs */
      :host([variant='underline']) .tablist {
        display: flex;
        width: 100%;
        gap: var(--t-space-1);
        padding: 0 0 6px 0;
        border-bottom: 1px solid var(--t-divider);
        --_tab-h: calc(var(--t-control-h-md) - 4px);
      }

      :host([variant='underline']) .indicator {
        bottom: 0;
        height: 2px;
        border-radius: var(--t-radius-pill);
        background-color: var(--t-accent);
      }

      .panels {
        margin-top: var(--t-space-4);
      }

      .panels[hidden] {
        display: none;
      }
    `
    ];
  }
  connectedCallback() {
    super.connectedCallback(), this.resizeObserver = new ResizeObserver(() => {
      this.moveIndicator(!1);
    });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.resizeObserver?.disconnect();
  }
  firstUpdated() {
    this.xSpring = this.springs.create(0, "glide", this.paintIndicator), this.wSpring = this.springs.create(0, "glide", this.paintIndicator), this.tablistEl && this.resizeObserver?.observe(this.tablistEl), this.syncChildren(), requestAnimationFrame(() => this.moveIndicator(!1)), customElements.whenDefined("t-tab").then(() => {
      this.syncChildren(), requestAnimationFrame(() => this.moveIndicator(!1));
    });
  }
  updated(t) {
    (t.has("value") || t.has("variant") || t.has("stretch")) && (this.syncChildren(), this.moveIndicator(this.hasMeasured));
  }
  readTabValue(t) {
    return t.value || t.getAttribute("value") || "";
  }
  getTabs() {
    return Array.from(this.children).filter(
      (t) => t.tagName === "T-TAB"
    );
  }
  getPanels() {
    return Array.from(this.children).filter(
      (t) => t.tagName === "T-TAB-PANEL"
    );
  }
  syncChildren() {
    const t = this.getTabs(), s = this.getPanels();
    if (this.hasPanels = s.length > 0, !this.value && t.length > 0) {
      const e = t.find(
        (a) => !a.disabled && !a.hasAttribute("disabled")
      );
      e && (this.value = this.readTabValue(e));
    }
    let i = null;
    for (const e of t) {
      const a = this.readTabValue(e) === this.value;
      e.selected = a, a && (i = e);
    }
    for (const e of s) {
      const a = e.value || e.getAttribute("value") || "";
      e.active = a === this.value;
    }
    this.roving.syncTabindex(i);
  }
  moveIndicator(t) {
    const s = this.indicatorEl, i = this.tablistEl;
    if (!s || !i || !this.xSpring || !this.wSpring) return;
    const e = this.getTabs().find(
      (u) => this.readTabValue(u) === this.value
    );
    if (!e) {
      s.style.opacity = "0";
      return;
    }
    const a = i.getBoundingClientRect(), r = e.getBoundingClientRect();
    if (r.width <= 0) return;
    const d = r.left - a.left - i.clientLeft + i.scrollLeft, c = r.width;
    !t || !this.hasMeasured ? (this.xSpring.jump(d), this.wSpring.jump(c), this.hasMeasured = !0) : (this.springs.refresh(this.xSpring, "glide"), this.springs.refresh(this.wSpring, "glide"), this.xSpring.set(d), this.wSpring.set(c)), s.style.opacity = "1";
  }
  selectValue(t) {
    if (!t || t === this.value) return;
    const s = new CustomEvent("t-change", {
      detail: { value: t },
      bubbles: !0,
      composed: !0,
      cancelable: !0
    });
    this.dispatchEvent(s) && (this.value = t);
  }
  render() {
    return g`
      <div
        class="tablist"
        part="tablist"
        role="tablist"
        @click=${this.handleTabClick}
      >
        <div class="indicator" part="indicator" aria-hidden="true"></div>
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
      <div class="panels" part="panels" ?hidden=${!this.hasPanels}>
        <slot name="panel" @slotchange=${this.handleSlotChange}></slot>
      </div>
    `;
  }
}
n([
  h({ type: String, reflect: !0 })
], l.prototype, "value");
n([
  h({ type: String, reflect: !0 })
], l.prototype, "variant");
n([
  h({ type: Boolean, reflect: !0 })
], l.prototype, "stretch");
n([
  f()
], l.prototype, "hasPanels");
n([
  p(".tablist")
], l.prototype, "tablistEl");
n([
  p(".indicator")
], l.prototype, "indicatorEl");
export {
  l as TTabs
};

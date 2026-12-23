import { LitElement as v, css as u, html as g } from "lit";
import { property as d, query as p } from "lit/decorators.js";
import { SpringController as f } from "../../controllers/spring-controller.js";
import { sharedStyles as m } from "../../styles/shared.js";
var y = Object.defineProperty, a = (n, e, t, i) => {
  for (var r = void 0, s = n.length - 1, o; s >= 0; s--)
    (o = n[s]) && (r = o(e, t, r) || r);
  return r && y(e, t, r), r;
};
class h extends v {
  constructor() {
    super(...arguments), this.value = "", this.label = "Tree", this.springs = new f(this), this.plateVisible = !1, this.hoverVisible = !1, this.paintPlate = () => {
      !this.plateEl || !this.ySpring || !this.hSpring || (this.plateEl.style.transform = `translate3d(0, ${this.ySpring.value.toFixed(2)}px, 0)`, this.plateEl.style.height = `${Math.max(0, this.hSpring.value).toFixed(2)}px`);
    }, this.paintHoverPlate = () => {
      !this.hoverPlateEl || !this.hoverYSpring || !this.hoverHSpring || (this.hoverPlateEl.style.transform = `translate3d(0, ${this.hoverYSpring.value.toFixed(2)}px, 0)`, this.hoverPlateEl.style.height = `${Math.max(0, this.hoverHSpring.value).toFixed(2)}px`);
    }, this.handlePointerMove = (e) => {
      const i = e.composedPath().find(
        (s) => s instanceof HTMLElement && s.tagName === "T-TREE-ITEM"
      );
      if (!i || !this.contains(i)) {
        this.hideHoverPlate();
        return;
      }
      const r = i.getRowRect();
      if (!r || e.clientY < r.top || e.clientY > r.bottom) {
        this.hideHoverPlate();
        return;
      }
      (i !== this.hoveredItem || !this.hoverVisible) && this.positionHoverForItem(i);
    }, this.handlePointerLeave = () => {
      this.hideHoverPlate();
    }, this.handleSelect = (e) => {
      e.stopPropagation();
      const t = e.detail;
      this.value = t.value, this.syncSelection(), this.hoverPlateEl && (this.hoverPlateEl.style.opacity = "0"), requestAnimationFrame(() => this.positionPlate(!0)), this.dispatchEvent(
        new CustomEvent("t-select", {
          detail: t,
          bubbles: !0,
          composed: !0
        })
      );
    }, this.handleToggle = (e) => {
      e.stopPropagation(), requestAnimationFrame(() => this.positionPlate(!1)), this.dispatchEvent(
        new CustomEvent("t-toggle", {
          detail: e.detail,
          bubbles: !0,
          composed: !0
        })
      );
    }, this.handleLayout = (e) => {
      e.stopPropagation(), this.positionPlate(!1), this.hoveredItem && this.hoverVisible && !this.hoveredItem.selected && this.positionHoverForItem(this.hoveredItem);
    }, this.handleKeyDown = (e) => {
      const t = this.getVisibleItems();
      if (t.length === 0) return;
      const i = this.getSelectedItem(), r = i ? t.indexOf(i) : -1;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        const s = t[Math.min(t.length - 1, r + 1)];
        s && this.selectItem(s);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const s = r <= 0 ? t[0] : t[r - 1];
        s && this.selectItem(s);
      } else if (e.key === "Home")
        e.preventDefault(), this.selectItem(t[0]);
      else if (e.key === "End")
        e.preventDefault(), this.selectItem(t[t.length - 1]);
      else if (e.key === "ArrowRight" && i) {
        if (i.isBranch)
          if (e.preventDefault(), !i.expanded)
            i.expanded = !0;
          else {
            const s = Array.from(i.children).find(
              (o) => o.tagName === "T-TREE-ITEM" && !o.disabled
            );
            s && this.selectItem(s);
          }
      } else if (e.key === "ArrowLeft" && i)
        if (e.preventDefault(), i.isBranch && i.expanded)
          i.expanded = !1;
        else {
          const s = i.parentElement;
          s && s.tagName === "T-TREE-ITEM" && this.selectItem(s);
        }
    };
  }
  static {
    this.styles = [
      m,
      u`
      :host {
        display: block;
        padding: 6px;
        border-radius: var(--t-radius-lg);
        background-color: var(--t-bg-surface);
        box-shadow: var(--t-shadow-card);
      }

      .tree-root {
        position: relative;
        outline: none;
        border-radius: var(--t-radius-xs);
      }

      .tree-root:focus-visible {
        box-shadow: var(--t-focus-ring);
      }

      .hover-plate {
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        border-radius: var(--t-radius-xs);
        background-color: var(--t-bg-hover);
        pointer-events: none;
        opacity: 0;
        z-index: 0;
        will-change: transform, height, opacity;
        transition: opacity 120ms var(--t-ease-out);
      }

      .sel-plate {
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        border-radius: var(--t-radius-xs);
        background-color: var(--t-bg-sunken);
        box-shadow: inset 0 0 0 1px var(--t-hairline);
        pointer-events: none;
        opacity: 0;
        z-index: 0;
        will-change: transform, height, opacity;
        transition: opacity 120ms var(--t-ease-out);
      }

      .sel-plate::before {
        content: '';
        position: absolute;
        left: 2px;
        top: 7px;
        bottom: 7px;
        width: 2px;
        border-radius: 99px;
        background-color: var(--t-accent);
      }

      .slot-layer {
        position: relative;
        z-index: 1;
      }
    `
    ];
  }
  getAllItems() {
    return Array.from(this.querySelectorAll("t-tree-item"));
  }
  isItemVisible(e) {
    let t = e.parentElement;
    for (; t && t !== this; ) {
      if (t.tagName === "T-TREE-ITEM" && !t.expanded)
        return !1;
      t = t.parentElement;
    }
    return !0;
  }
  getVisibleItems() {
    return this.getAllItems().filter((e) => !e.disabled && this.isItemVisible(e));
  }
  getSelectedItem() {
    if (this.value)
      return this.getAllItems().find((e) => (e.value || e.label) === this.value);
  }
  syncSelection() {
    for (const e of this.getAllItems())
      e.selected = !!this.value && (e.value || e.label) === this.value;
  }
  syncLevels() {
    Array.from(this.children).filter(
      (t) => t.tagName === "T-TREE-ITEM"
    ).forEach((t) => {
      t.level = 0;
    });
  }
  hideHoverPlate() {
    this.hoveredItem = void 0, this.hoverVisible = !1, this.hoverPlateEl && (this.hoverPlateEl.style.opacity = "0");
  }
  positionPlate(e) {
    const t = this.rootEl, i = this.plateEl;
    if (!t || !i || !this.ySpring || !this.hSpring) return;
    const r = this.getSelectedItem();
    if (!r || !this.isItemVisible(r)) {
      this.plateVisible = !1, i.style.opacity = "0";
      return;
    }
    const s = r.getRowRect(), o = t.getBoundingClientRect();
    if (!s || s.height < 4) {
      this.plateVisible = !1, i.style.opacity = "0";
      return;
    }
    const l = s.top - o.top, c = s.height;
    !e || !this.plateVisible ? (this.ySpring.jump(l), this.hSpring.jump(c), this.paintPlate()) : (this.ySpring.set(l), this.hSpring.set(c)), this.plateVisible = !0, i.style.opacity = "1";
  }
  positionHoverForItem(e) {
    const t = this.rootEl, i = this.hoverPlateEl;
    if (!t || !i || !this.hoverYSpring || !this.hoverHSpring) return;
    if (e.disabled || e.selected || !this.isItemVisible(e)) {
      this.hoveredItem = e, i.style.opacity = "0";
      return;
    }
    const r = e.getRowRect(), s = t.getBoundingClientRect();
    if (!r || r.height < 4) {
      i.style.opacity = "0";
      return;
    }
    const o = r.top - s.top, l = r.height;
    this.hoverVisible ? (this.hoverYSpring.set(o), this.hoverHSpring.set(l)) : (this.hoverYSpring.jump(o), this.hoverHSpring.jump(l), this.paintHoverPlate(), this.hoverVisible = !0), this.hoveredItem = e, i.style.opacity = "1";
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.resizeObserver?.disconnect();
  }
  firstUpdated() {
    this.ySpring = this.springs.create(0, "glide", this.paintPlate), this.hSpring = this.springs.create(28, "glide", this.paintPlate), this.ySpring.setParams({ stiffness: 420, damping: 34, mass: 1, precision: 0.05 }), this.hSpring.setParams({ stiffness: 420, damping: 34, mass: 1, precision: 0.05 }), this.hoverYSpring = this.springs.create(0, "glide", this.paintHoverPlate), this.hoverHSpring = this.springs.create(28, "glide", this.paintHoverPlate), this.hoverYSpring.setParams({ stiffness: 580, damping: 38, mass: 1, precision: 0.08 }), this.hoverHSpring.setParams({ stiffness: 580, damping: 38, mass: 1, precision: 0.08 }), this.syncLevels(), this.syncSelection(), this.rootEl && (this.resizeObserver = new ResizeObserver(() => this.positionPlate(!1)), this.resizeObserver.observe(this.rootEl)), requestAnimationFrame(() => this.positionPlate(!1));
  }
  updated(e) {
    e.has("value") && (this.syncSelection(), this.hoveredItem?.selected && this.hoverPlateEl && (this.hoverPlateEl.style.opacity = "0"), requestAnimationFrame(() => this.positionPlate(!0)));
  }
  selectItem(e) {
    const t = e.value || e.label;
    this.value = t, this.syncSelection(), this.hoverPlateEl && (this.hoverPlateEl.style.opacity = "0"), requestAnimationFrame(() => this.positionPlate(!0)), this.dispatchEvent(
      new CustomEvent("t-select", {
        detail: { value: t, item: e },
        bubbles: !0,
        composed: !0
      })
    );
  }
  render() {
    return g`
      <div
        class="tree-root"
        role="tree"
        tabindex="0"
        aria-label=${this.label}
        @keydown=${this.handleKeyDown}
        @pointermove=${this.handlePointerMove}
        @pointerleave=${this.handlePointerLeave}
        @t-tree-select=${this.handleSelect}
        @t-tree-toggle=${this.handleToggle}
        @t-tree-layout=${this.handleLayout}
      >
        <div class="hover-plate" part="hover-plate" aria-hidden="true"></div>
        <div class="sel-plate" part="selection-plate" aria-hidden="true"></div>
        <div class="slot-layer">
          <slot @slotchange=${this.syncLevels}></slot>
        </div>
      </div>
    `;
  }
}
a([
  d({ type: String })
], h.prototype, "value");
a([
  d({ type: String })
], h.prototype, "label");
a([
  p(".tree-root")
], h.prototype, "rootEl");
a([
  p(".hover-plate")
], h.prototype, "hoverPlateEl");
a([
  p(".sel-plate")
], h.prototype, "plateEl");
export {
  h as TTree
};

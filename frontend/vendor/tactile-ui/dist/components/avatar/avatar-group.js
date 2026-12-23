import { LitElement as x, css as b, nothing as v, html as c } from "lit";
import { property as p, state as d, query as f } from "lit/decorators.js";
import { SpringController as g } from "../../controllers/spring-controller.js";
import { sharedStyles as y } from "../../styles/shared.js";
var w = Object.defineProperty, r = (h, t, a, i) => {
  for (var s = void 0, l = h.length - 1, e; l >= 0; l--)
    (e = h[l]) && (s = e(t, a, s) || s);
  return s && w(t, a, s), s;
};
class o extends x {
  constructor() {
    super(...arguments), this.max = 0, this.size = "md", this.shape = "circle", this.expandable = !1, this.overflowCount = 0, this.overflowNames = "", this.expanded = !1, this.hoveredName = "", this.hoveredStatus = "", this.nameplateVisible = !1, this.springs = new g(this), this.hasGlided = !1, this.restCenters = /* @__PURE__ */ new Map(), this.syncChildren = () => {
      const t = this.getAvatars(), a = this.max > 0 && !this.expanded ? this.max : 1 / 0, i = [];
      t.forEach((s, l) => {
        s.size = this.size, s.shape = this.shape;
        const e = l >= a;
        s.hidden = e, e && i.push(s.name || s.alt || "Member");
      }), this.overflowCount = this.max > 0 ? Math.max(0, t.length - this.max) : 0, this.overflowNames = i.join(", ");
    }, this.handlePointerMove = (t) => {
      const a = t.composedPath().find((e) => e instanceof HTMLElement && e.tagName === "T-AVATAR");
      if (!a || !this.stackEl || !this.nameplateX) return;
      const i = this.getAvatars().filter((e) => !e.hidden), s = i.indexOf(a);
      if (s === -1) return;
      if (this.restCenters.size !== i.length) {
        this.restCenters.clear();
        const e = this.stackEl.getBoundingClientRect();
        for (const n of i) {
          const u = n.style.transform;
          n.style.transform = "";
          const m = n.getBoundingClientRect();
          this.restCenters.set(n, m.left - e.left + m.width / 2), n.style.transform = u;
        }
      }
      const l = this.restCenters.get(a) ?? 0;
      this.expanded ? i.forEach((e, n) => {
        e.style.transform = n === s ? "translate3d(0, -3px, 0) scale3d(1.06, 1.06, 1)" : "", e.style.zIndex = n === s ? "6" : "";
      }) : (i.forEach((e, n) => {
        n === s ? (e.style.transform = "translate3d(0, -4px, 0) scale3d(1.08, 1.08, 1)", e.style.zIndex = "6") : n > s ? (e.style.transform = "translate3d(10px, 0, 0)", e.style.zIndex = "1") : (e.style.transform = "translate3d(-3px, 0, 0)", e.style.zIndex = "1");
      }), this.overflowEl && (this.overflowEl.style.transform = "translate3d(10px, 0, 0)")), this.hoveredName = a.name || a.alt || "Member", this.hoveredStatus = a.status || "", this.hasGlided ? this.nameplateX.set(l) : (this.nameplateX.jump(l), this.hasGlided = !0), this.nameplateVisible = !0;
    }, this.handlePointerLeave = () => {
      this.resetFanOut();
    }, this.handleOverflowClick = () => {
      const t = this.expandable ? !this.expanded : this.expanded;
      this.expandable && (this.resetFanOut(), this.expanded = t), this.dispatchEvent(
        new CustomEvent("t-overflow-click", {
          detail: { count: this.overflowCount, expanded: t },
          bubbles: !0,
          composed: !0
        })
      );
    };
  }
  static {
    this.styles = [
      y,
      b`
      :host {
        display: inline-flex;
        align-items: center;
        vertical-align: middle;
        --_size: 34px;
        --_font: 11px;
        --_radius: 9999px;
        --_overlap: -7px;
        --t-avatar-ring: 0 0 0 2px var(--t-bg-surface);
      }

      :host([size='xs']) {
        --_size: 22px;
        --_font: 9px;
        --_overlap: -4px;
      }
      :host([size='sm']) {
        --_size: 28px;
        --_font: 10px;
        --_overlap: -6px;
      }
      :host([size='md']) {
        --_size: 34px;
        --_font: 11px;
        --_overlap: -7px;
      }
      :host([size='lg']) {
        --_size: 42px;
        --_font: 12.5px;
        --_overlap: -9px;
      }
      :host([size='xl']) {
        --_size: 54px;
        --_font: 14px;
        --_overlap: -11px;
      }

      :host([shape='rounded']) {
        --_radius: var(--t-radius-md);
      }
      :host([shape='rounded'][size='xs']) {
        --_radius: var(--t-radius-xs);
      }
      :host([shape='rounded'][size='xl']) {
        --_radius: var(--t-radius-lg);
      }

      .stack {
        position: relative;
        display: inline-flex;
        align-items: center;
      }

      ::slotted(t-avatar) {
        position: relative;
        transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
        will-change: transform;
        cursor: pointer;
      }

      ::slotted(t-avatar:not(:first-child)) {
        margin-left: var(--_overlap);
      }

      :host([data-expanded]) ::slotted(t-avatar:not(:first-child)) {
        margin-left: 6px;
      }

      .overflow {
        appearance: none;
        position: relative;
        z-index: 1;
        margin-left: var(--_overlap);
        padding: 0;
        width: var(--_size);
        height: var(--_size);
        border-radius: var(--_radius);
        display: inline-grid;
        place-items: center;
        font-family: var(--t-font-mono);
        font-size: var(--_font);
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        background-color: var(--t-bg-sunken);
        color: var(--t-fg-secondary);
        border: 1px solid var(--t-hairline-control);
        box-shadow: 0 0 0 2px var(--t-bg-surface);
        cursor: pointer;
        outline: none;
        user-select: none;
        transition:
          transform 180ms cubic-bezier(0.22, 1, 0.36, 1),
          background-color 80ms var(--t-ease-out),
          color 80ms var(--t-ease-out);
      }

      :host([data-expanded]) .overflow {
        margin-left: 6px;
      }

      .overflow:hover {
        background-color: var(--t-bg-sunken-hover);
        color: var(--t-fg-primary);
      }

      .overflow:active {
        transform: translate3d(0, 0, 0) scale3d(0.94, 0.94, 1);
        transition: transform 26ms cubic-bezier(0.2, 0, 0, 1);
      }

      .overflow:focus-visible {
        box-shadow: var(--t-focus-ring);
      }

      /* 480Hz floating gliding nameplate above hovered avatar */
      .nameplate {
        position: absolute;
        bottom: calc(100% + 10px);
        left: 0;
        z-index: 12;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        height: 22px;
        padding: 0 8px;
        border-radius: var(--t-radius-sm);
        background-color: var(--t-tooltip-bg);
        color: var(--t-tooltip-fg);
        box-shadow: var(--t-tooltip-shadow);
        font-size: 11px;
        font-weight: 500;
        line-height: 1;
        white-space: nowrap;
        pointer-events: none;
        opacity: 0;
        transform: translate3d(0, 3px, 0);
        will-change: transform, opacity;
        transition: opacity 110ms var(--t-ease-out);
      }

      .nameplate[data-visible] {
        opacity: 1;
      }

      .np-dot {
        position: relative;
        width: 5.5px;
        height: 5.5px;
        border-radius: 99px;
        flex-shrink: 0;
        background-color: var(--t-fg-muted);
      }

      .np-dot[data-status='online'] {
        background-color: light-dark(#16A34A, #22C55E);
      }

      .np-dot[data-status='online']::before {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
        pointer-events: none;
        background-color: color-mix(in oklch, light-dark(#16A34A, #22C55E) 26%, transparent);
        animation: t-np-seat 3s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
      }

      .np-dot[data-status='online']::after {
        content: '';
        position: absolute;
        inset: -0.5px;
        border-radius: inherit;
        border: 1px solid color-mix(in oklch, light-dark(#16A34A, #22C55E) 56%, transparent);
        background: transparent;
        pointer-events: none;
        animation: t-np-sonar 3s cubic-bezier(0.22, 1, 0.36, 1) infinite;
      }

      @keyframes t-np-seat {
        0%,
        100% {
          transform: scale3d(1.2, 1.2, 1);
          opacity: 0.82;
        }
        46% {
          transform: scale3d(1.9, 1.9, 1);
          opacity: 0.24;
        }
      }

      @keyframes t-np-sonar {
        0% {
          transform: scale3d(1, 1, 1);
          opacity: 0;
        }
        16% {
          opacity: 0.62;
        }
        68%,
        100% {
          transform: scale3d(2.3, 2.3, 1);
          opacity: 0;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .np-dot[data-status='online']::before,
        .np-dot[data-status='online']::after {
          animation: none;
          display: none;
        }
      }
      .np-dot[data-status='busy'] {
        background-color: var(--t-danger);
      }
      .np-dot[data-status='away'] {
        background-color: var(--t-warning);
      }
    `
    ];
  }
  firstUpdated() {
    this.nameplateX = this.springs.create(0, "glide", (t) => {
      this.nameplateEl && (this.nameplateEl.style.transform = `translate3d(calc(${t.toFixed(2)}px - 50%), 0, 0)`);
    }), this.nameplateX.setParams({ stiffness: 560, damping: 38, mass: 1, precision: 0.1 });
  }
  updated(t) {
    (t.has("max") || t.has("size") || t.has("shape") || t.has("expanded")) && (this.toggleAttribute("data-expanded", this.expanded), this.syncChildren());
  }
  getAvatars() {
    return Array.from(this.children).filter(
      (t) => t.tagName === "T-AVATAR"
    );
  }
  resetFanOut() {
    for (const t of this.getAvatars())
      t.style.transform = "", t.style.zIndex = "";
    this.overflowEl && (this.overflowEl.style.transform = ""), this.restCenters.clear(), this.nameplateVisible = !1, this.hasGlided = !1;
  }
  render() {
    const t = this.overflowCount > 0, a = this.expanded ? "‹" : `+${this.overflowCount}`, i = this.expanded ? "Collapse members" : this.overflowNames ? `More: ${this.overflowNames}` : `${this.overflowCount} more members`;
    return c`
      <div
        class="stack"
        part="base"
        @pointermove=${this.handlePointerMove}
        @pointerleave=${this.handlePointerLeave}
      >
        <div
          class="nameplate"
          part="nameplate"
          ?data-visible=${this.nameplateVisible}
          aria-hidden="true"
        >
          ${this.hoveredStatus ? c`<span class="np-dot" data-status=${this.hoveredStatus}></span>` : v}
          <span>${this.hoveredName}</span>
        </div>
        <slot @slotchange=${this.syncChildren}></slot>
        ${t ? c`
              <button
                type="button"
                class="overflow"
                part="overflow"
                title=${i}
                aria-label=${i}
                @click=${this.handleOverflowClick}
              >${a}</button>
            ` : v}
      </div>
    `;
  }
}
r([
  p({ type: Number })
], o.prototype, "max");
r([
  p({ type: String, reflect: !0 })
], o.prototype, "size");
r([
  p({ type: String, reflect: !0 })
], o.prototype, "shape");
r([
  p({ type: Boolean, reflect: !0 })
], o.prototype, "expandable");
r([
  d()
], o.prototype, "overflowCount");
r([
  d()
], o.prototype, "overflowNames");
r([
  d()
], o.prototype, "expanded");
r([
  d()
], o.prototype, "hoveredName");
r([
  d()
], o.prototype, "hoveredStatus");
r([
  d()
], o.prototype, "nameplateVisible");
r([
  f(".stack")
], o.prototype, "stackEl");
r([
  f(".nameplate")
], o.prototype, "nameplateEl");
r([
  f(".overflow")
], o.prototype, "overflowEl");
export {
  o as TAvatarGroup
};

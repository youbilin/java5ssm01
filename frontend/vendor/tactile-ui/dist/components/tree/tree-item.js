import { LitElement as u, css as f, nothing as g, html as h } from "lit";
import { property as n, state as c, query as d } from "lit/decorators.js";
import { SpringController as v } from "../../controllers/spring-controller.js";
import { sharedStyles as m } from "../../styles/shared.js";
var b = Object.defineProperty, s = (o, e, t, l) => {
  for (var i = void 0, a = o.length - 1, p; a >= 0; a--)
    (p = o[a]) && (i = p(e, t, i) || i);
  return i && b(e, t, i), i;
};
class r extends u {
  constructor() {
    super(...arguments), this.value = "", this.label = "", this.expanded = !1, this.selected = !1, this.disabled = !1, this.level = 0, this.hasChildren = !1, this.hasOpenIcon = !1, this.springs = new v(this), this.mounted = !1, this.syncChildrenMeta = () => {
      const e = Array.from(this.children).filter(
        (t) => t.tagName === "T-TREE-ITEM"
      );
      this.hasChildren = e.length > 0;
      for (const t of e)
        t.level = this.level + 1;
      this.hasChildren ? this.setAttribute("aria-expanded", this.expanded ? "true" : "false") : this.removeAttribute("aria-expanded");
    }, this.handleOpenIconSlot = (e) => {
      const t = e.currentTarget;
      this.hasOpenIcon = t.assignedElements({ flatten: !0 }).length > 0;
    }, this.handleRowClick = (e) => {
      e.stopPropagation(), !this.disabled && (this.hasChildren && (this.expanded = !this.expanded), this.dispatchEvent(
        new CustomEvent("t-tree-select", {
          detail: { value: this.value || this.label, item: this },
          bubbles: !0,
          composed: !0
        })
      ));
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.setAttribute("role", "treeitem");
  }
  static {
    this.styles = [
      m,
      f`
      :host {
        display: block;
        user-select: none;
        --_indent: 18px;
      }

      .row {
        display: flex;
        align-items: center;
        gap: 6px;
        min-height: 28px;
        padding: 3px 8px 3px calc(8px + var(--_level, 0) * var(--_indent));
        border-radius: var(--t-radius-xs);
        color: var(--t-fg-secondary);
        font-size: var(--t-text-sm);
        cursor: pointer;
        outline: none;
        background-color: transparent;
        transition:
          background-color var(--t-dur-fast) var(--t-ease-out),
          color var(--t-dur-fast) var(--t-ease-out);
      }

      .row:hover:not([data-disabled]) {
        color: var(--t-fg-primary);
      }

      :host([selected]) > .row {
        background-color: transparent;
        color: var(--t-fg-primary);
        font-weight: 500;
      }

      :host([disabled]) > .row {
        opacity: 0.44;
        cursor: not-allowed;
      }

      .row:focus-visible {
        box-shadow: var(--t-focus-ring);
      }

      .caret {
        width: 14px;
        height: 14px;
        display: inline-grid;
        place-items: center;
        color: var(--t-fg-muted);
        flex-shrink: 0;
        transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
      }

      :host([expanded]) > .row .caret[data-branch] {
        transform: rotate(90deg);
        color: var(--t-fg-secondary);
      }

      .leaf-dot {
        width: 3.5px;
        height: 3.5px;
        border-radius: 99px;
        background-color: var(--t-hairline-strong);
        transition:
          background-color 140ms var(--t-ease-out),
          transform 160ms cubic-bezier(0.34, 1.4, 0.64, 1);
      }

      :host([selected]) > .row .leaf-dot {
        background-color: var(--t-accent);
        transform: scale3d(1.25, 1.25, 1);
      }

      .icon-slot {
        display: inline-grid;
        place-items: center;
        width: 15px;
        height: 15px;
        color: var(--t-fg-muted);
        flex-shrink: 0;
        transition: color 140ms var(--t-ease-out);
      }

      .row:hover:not([data-disabled]) .icon-slot,
      :host([selected]) > .row .icon-slot {
        color: var(--t-fg-primary);
      }

      ::slotted([slot='icon']),
      ::slotted([slot='icon-open']) {
        width: 14px;
        height: 14px;
        display: block;
      }

      .icon-hide {
        display: none;
      }

      .label {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .meta-slot {
        font-family: var(--t-font-mono);
        font-size: 10.5px;
        color: var(--t-fg-muted);
        font-variant-numeric: tabular-nums;
        flex-shrink: 0;
      }

      .children-wrap {
        overflow: hidden;
        will-change: height, opacity;
      }

      .children-inner {
        position: relative;
      }

      /* Vertical guide rail aligned dead-center under the 14px caret */
      .children-inner::before {
        content: '';
        position: absolute;
        left: calc(14.5px + var(--_level, 0) * var(--_indent));
        top: 2px;
        bottom: 6px;
        width: 1px;
        background-color: var(--t-divider);
        pointer-events: none;
        transition: background-color 140ms var(--t-ease-out);
      }

      :host([expanded]:hover) > .children-wrap > .children-inner::before {
        background-color: var(--t-hairline-strong);
      }
    `
    ];
  }
  emitLayout() {
    this.dispatchEvent(
      new CustomEvent("t-tree-layout", {
        bubbles: !0,
        composed: !0
      })
    );
  }
  firstUpdated() {
    this.syncChildrenMeta(), this.hSpring = this.springs.create(
      this.expanded ? 1 : 0,
      "snappy",
      (e) => {
        const t = this.wrapEl, l = this.innerEl;
        if (!t || !l) return;
        const i = Number(t.dataset.targetH ?? l.scrollHeight), a = Math.max(0, e);
        t.style.height = `${(i * a).toFixed(1)}px`, t.style.opacity = String(Math.min(1, a * 1.25)), this.emitLayout();
      },
      () => {
        const e = this.wrapEl;
        e && (this.expanded ? (e.style.height = "", e.style.opacity = "", delete e.dataset.targetH) : (e.style.height = "0px", e.style.opacity = "0"), this.emitLayout());
      }
    ), this.hSpring.setParams({ stiffness: 520, damping: 40, mass: 1, precision: 4e-3 }), !this.expanded && this.wrapEl && (this.wrapEl.style.height = "0px", this.wrapEl.style.opacity = "0"), this.mounted = !0;
  }
  updated(e) {
    if (e.has("level") && (this.style.setProperty("--_level", String(this.level)), this.syncChildrenMeta()), e.has("selected") && this.setAttribute("aria-selected", this.selected ? "true" : "false"), e.has("expanded") && (this.hasChildren && this.setAttribute("aria-expanded", this.expanded ? "true" : "false"), this.mounted && this.wrapEl && this.innerEl && this.hSpring)) {
      const t = this.innerEl.scrollHeight;
      this.wrapEl.dataset.targetH = String(t), this.expanded ? (this.hSpring.jump(0), this.hSpring.set(1)) : (this.hSpring.jump(1), this.hSpring.set(0)), this.dispatchEvent(
        new CustomEvent("t-tree-toggle", {
          detail: { value: this.value || this.label, expanded: this.expanded, item: this },
          bubbles: !0,
          composed: !0
        })
      );
    }
  }
  get isBranch() {
    return this.hasChildren;
  }
  getRowRect() {
    return this.rowEl ? this.rowEl.getBoundingClientRect() : null;
  }
  render() {
    const e = this.expanded && this.hasChildren && this.hasOpenIcon;
    return h`
      <div
        class="row"
        part="row"
        style=${`--_level: ${this.level}`}
        ?data-disabled=${this.disabled}
        @click=${this.handleRowClick}
      >
        <span class="caret" ?data-branch=${this.hasChildren} aria-hidden="true">
          ${this.hasChildren ? h`
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M4.2 2.4L7.8 6l-3.6 3.6" />
                </svg>
              ` : h`<span class="leaf-dot"></span>`}
        </span>
        <span class="icon-slot" part="icon">
          <span class=${e ? "icon-hide" : ""}>
            <slot name="icon"></slot>
          </span>
          <span class=${e ? "" : "icon-hide"}>
            <slot name="icon-open" @slotchange=${this.handleOpenIconSlot}></slot>
          </span>
        </span>
        <span class="label" part="label">${this.label || g}</span>
        <span class="meta-slot" part="meta">
          <slot name="meta"></slot>
        </span>
      </div>
      <div class="children-wrap" role="group">
        <div class="children-inner">
          <slot @slotchange=${this.syncChildrenMeta}></slot>
        </div>
      </div>
    `;
  }
}
s([
  n({ type: String, reflect: !0 })
], r.prototype, "value");
s([
  n({ type: String })
], r.prototype, "label");
s([
  n({ type: Boolean, reflect: !0 })
], r.prototype, "expanded");
s([
  n({ type: Boolean, reflect: !0 })
], r.prototype, "selected");
s([
  n({ type: Boolean, reflect: !0 })
], r.prototype, "disabled");
s([
  n({ type: Number, reflect: !0 })
], r.prototype, "level");
s([
  c()
], r.prototype, "hasChildren");
s([
  c()
], r.prototype, "hasOpenIcon");
s([
  d(".row")
], r.prototype, "rowEl");
s([
  d(".children-wrap")
], r.prototype, "wrapEl");
s([
  d(".children-inner")
], r.prototype, "innerEl");
export {
  r as TTreeItem
};

import { LitElement as h, css as u, nothing as c, html as n } from "lit";
import { property as s } from "lit/decorators.js";
import { sharedStyles as f } from "../../styles/shared.js";
var y = Object.defineProperty, r = (l, e, i, a) => {
  for (var t = void 0, p = l.length - 1, d; p >= 0; p--)
    (d = l[p]) && (t = d(e, i, t) || t);
  return t && y(e, i, t), t;
};
class o extends h {
  constructor() {
    super(...arguments), this.value = "", this.keywords = "", this.description = "", this.shortcut = "", this.disabled = !1, this.active = !1;
  }
  get displayLabel() {
    return this.textContent?.trim() || this.value;
  }
  matchesQuery(e) {
    const i = e.trim().toLowerCase();
    if (!i) return !0;
    const a = `${this.displayLabel} ${this.value} ${this.keywords} ${this.description}`.toLowerCase();
    return i.split(/\s+/).every((t) => a.includes(t));
  }
  connectedCallback() {
    super.connectedCallback(), this.setAttribute("role", "option");
  }
  updated() {
    this.setAttribute("aria-selected", this.active ? "true" : "false"), this.setAttribute("aria-disabled", this.disabled ? "true" : "false");
  }
  static {
    this.styles = [
      f,
      u`
      :host {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        min-height: 36px;
        padding: 5px 10px;
        border-radius: var(--t-radius-sm);
        color: var(--t-fg-primary);
        font-size: var(--t-text-sm);
        line-height: 1.25;
        cursor: pointer;
        user-select: none;
        outline: none;
        -webkit-tap-highlight-color: transparent;
        transition: color var(--t-dur-fast) var(--t-ease-out);
      }

      :host([hidden]) {
        display: none;
      }

      :host([disabled]) {
        opacity: 0.42;
        cursor: not-allowed;
      }

      .main {
        display: inline-flex;
        align-items: center;
        gap: 9px;
        min-width: 0;
        flex: 1;
      }

      .icon-slot {
        display: inline-grid;
        place-items: center;
        width: 18px;
        height: 18px;
        color: var(--t-fg-muted);
        flex-shrink: 0;
        transition: color var(--t-dur-fast) var(--t-ease-out);
      }

      :host([active]) .icon-slot {
        color: var(--t-fg-primary);
      }

      ::slotted([slot='icon']) {
        width: 14px;
        height: 14px;
        display: block;
      }

      .copy {
        display: flex;
        align-items: baseline;
        gap: 8px;
        min-width: 0;
        overflow: hidden;
      }

      .label {
        font-weight: 500;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .desc {
        font-size: var(--t-text-xs);
        color: var(--t-fg-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .keys {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        flex-shrink: 0;
      }

      kbd {
        display: inline-grid;
        place-items: center;
        min-width: 19px;
        height: 19px;
        padding: 0 5px;
        border-radius: 4px;
        background-color: var(--t-bg-surface);
        box-shadow:
          inset 0 0 0 1px var(--t-hairline-control),
          0 1px 0 var(--t-hairline-bottom);
        font-family: var(--t-font-mono);
        font-size: 10px;
        font-weight: 500;
        line-height: 1;
        color: var(--t-fg-secondary);
      }
    `
    ];
  }
  renderShortcuts() {
    const e = this.shortcut.trim();
    if (!e) return c;
    const i = e.split(/\s+/).filter(Boolean);
    return n`
      <span class="keys" aria-hidden="true">
        ${i.map((a) => n`<kbd>${a}</kbd>`)}
      </span>
    `;
  }
  render() {
    return n`
      <span class="main">
        <span class="icon-slot" part="icon">
          <slot name="icon"></slot>
        </span>
        <span class="copy">
          <span class="label"><slot></slot></span>
          ${this.description ? n`<span class="desc">${this.description}</span>` : c}
        </span>
      </span>
      ${this.renderShortcuts()}
    `;
  }
}
r([
  s({ type: String, reflect: !0 })
], o.prototype, "value");
r([
  s({ type: String })
], o.prototype, "keywords");
r([
  s({ type: String })
], o.prototype, "description");
r([
  s({ type: String })
], o.prototype, "shortcut");
r([
  s({ type: Boolean, reflect: !0 })
], o.prototype, "disabled");
r([
  s({ type: Boolean, reflect: !0 })
], o.prototype, "active");
export {
  o as TCommandItem
};

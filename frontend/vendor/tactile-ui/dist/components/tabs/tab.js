import { LitElement as c, css as d, html as p } from "lit";
import { property as a } from "lit/decorators.js";
import { sharedStyles as u } from "../../styles/shared.js";
var h = Object.defineProperty, s = (e, i, l, f) => {
  for (var t = void 0, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (t = n(i, l, t) || t);
  return t && h(i, l, t), t;
};
class o extends c {
  constructor() {
    super(...arguments), this.value = "", this.selected = !1, this.disabled = !1;
  }
  static {
    this.styles = [
      u,
      d`
      :host {
        position: relative;
        z-index: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: var(--_tab-h, calc(var(--t-control-h-md) - 6px));
        padding: 0 var(--_tab-px, var(--t-space-3));
        border-radius: var(--_tab-radius, var(--t-radius-sm));
        font-size: var(--t-text-sm);
        font-weight: 500;
        line-height: 1;
        letter-spacing: var(--t-tracking-normal);
        color: var(--t-fg-secondary);
        white-space: nowrap;
        user-select: none;
        cursor: pointer;
        outline: none;
        flex: var(--_tab-flex, 0 0 auto);
        -webkit-tap-highlight-color: transparent;
        transition: color var(--t-dur-fast) var(--t-ease-out);
      }

      :host(:hover:not([disabled]):not([selected])) {
        color: var(--t-fg-primary);
      }

      :host([selected]) {
        color: var(--t-fg-primary);
      }

      :host([disabled]) {
        opacity: 0.4;
        cursor: not-allowed;
      }

      :host(:focus-visible) {
        box-shadow: var(--t-focus-ring);
      }
    `
    ];
  }
  connectedCallback() {
    super.connectedCallback(), this.setAttribute("role", "tab");
  }
  updated() {
    this.setAttribute("aria-selected", this.selected ? "true" : "false"), this.setAttribute("aria-disabled", this.disabled ? "true" : "false");
  }
  render() {
    return p`<slot></slot>`;
  }
}
s([
  a({ type: String, reflect: !0 })
], o.prototype, "value");
s([
  a({ type: Boolean, reflect: !0 })
], o.prototype, "selected");
s([
  a({ type: Boolean, reflect: !0 })
], o.prototype, "disabled");
export {
  o as TTab
};

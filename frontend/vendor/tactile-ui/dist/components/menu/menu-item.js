import { LitElement as c, css as d, nothing as h, html as p } from "lit";
import { property as e } from "lit/decorators.js";
import { sharedStyles as u } from "../../styles/shared.js";
var f = Object.defineProperty, r = (s, n, a, m) => {
  for (var t = void 0, i = s.length - 1, l; i >= 0; i--)
    (l = s[i]) && (t = l(n, a, t) || t);
  return t && f(n, a, t), t;
};
class o extends c {
  constructor() {
    super(...arguments), this.value = "", this.shortcut = "", this.tone = "default", this.disabled = !1, this.active = !1;
  }
  connectedCallback() {
    super.connectedCallback(), this.setAttribute("role", "menuitem");
  }
  updated() {
    this.setAttribute("aria-disabled", this.disabled ? "true" : "false");
  }
  static {
    this.styles = [
      u,
      d`
      :host {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        height: 30px;
        padding: 0 9px;
        border-radius: var(--t-radius-xs);
        font-size: var(--t-text-sm);
        font-weight: 450;
        line-height: 1;
        color: var(--t-fg-primary);
        cursor: pointer;
        user-select: none;
        white-space: nowrap;
        outline: none;
        -webkit-tap-highlight-color: transparent;
        transition: color var(--t-dur-fast) var(--t-ease-out);
      }

      :host([tone='danger']) {
        color: var(--t-danger);
      }

      :host([disabled]) {
        opacity: 0.42;
        cursor: not-allowed;
      }

      .main {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        flex: 1;
      }

      ::slotted([slot='icon']) {
        width: 14px;
        height: 14px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        opacity: 0.78;
      }

      .label {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .shortcut {
        font-family: var(--t-font-mono);
        font-size: 11px;
        font-weight: 500;
        color: var(--t-fg-muted);
        letter-spacing: 0.02em;
        flex-shrink: 0;
      }

      :host([tone='danger']) .shortcut {
        color: color-mix(in oklch, var(--t-danger) 72%, transparent);
      }
    `
    ];
  }
  render() {
    return p`
      <span class="main">
        <slot name="icon"></slot>
        <span class="label"><slot></slot></span>
      </span>
      ${this.shortcut ? p`<kbd class="shortcut">${this.shortcut}</kbd>` : h}
    `;
  }
}
r([
  e({ type: String, reflect: !0 })
], o.prototype, "value");
r([
  e({ type: String })
], o.prototype, "shortcut");
r([
  e({ type: String, reflect: !0 })
], o.prototype, "tone");
r([
  e({ type: Boolean, reflect: !0 })
], o.prototype, "disabled");
r([
  e({ type: Boolean, reflect: !0 })
], o.prototype, "active");
export {
  o as TMenuItem
};

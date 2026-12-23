import { LitElement as a, css as d, nothing as p, html as l } from "lit";
import { property as h } from "lit/decorators.js";
import { sharedStyles as m } from "../../styles/shared.js";
var c = Object.defineProperty, f = (i, r, e, o) => {
  for (var t = void 0, s = i.length - 1, n; s >= 0; s--)
    (n = i[s]) && (t = n(r, e, t) || t);
  return t && c(r, e, t), t;
};
class u extends a {
  constructor() {
    super(...arguments), this.label = "";
  }
  connectedCallback() {
    super.connectedCallback(), this.setAttribute("role", "group");
  }
  updated() {
    this.label && this.setAttribute("aria-label", this.label);
  }
  syncVisibility() {
    const e = Array.from(this.querySelectorAll("t-command-item")).some((o) => !o.hidden);
    return this.hidden = !e, e;
  }
  static {
    this.styles = [
      m,
      d`
      :host {
        display: flex;
        flex-direction: column;
        gap: 1px;
        padding: 4px 0;
      }

      :host([hidden]) {
        display: none;
      }

      :host(:not(:first-of-type)) {
        margin-top: 4px;
        padding-top: 8px;
        border-top: 1px solid var(--t-divider);
      }

      .heading {
        padding: 2px 10px 5px;
        font-family: var(--t-font-mono);
        font-size: 10.5px;
        font-weight: 500;
        letter-spacing: 0.04em;
        color: var(--t-fg-muted);
        user-select: none;
      }
    `
    ];
  }
  render() {
    return l`
      ${this.label ? l`<div class="heading" part="heading">${this.label}</div>` : p}
      <slot></slot>
    `;
  }
}
f([
  h({ type: String })
], u.prototype, "label");
export {
  u as TCommandGroup
};

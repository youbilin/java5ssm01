import { LitElement as p, css as c, html as d } from "lit";
import { property as t } from "lit/decorators.js";
import { sharedStyles as h } from "../../styles/shared.js";
var f = Object.defineProperty, s = (r, o, l, u) => {
  for (var e = void 0, a = r.length - 1, n; a >= 0; a--)
    (n = r[a]) && (e = n(o, l, e) || e);
  return e && f(o, l, e), e;
};
class i extends p {
  constructor() {
    super(...arguments), this.value = "", this.label = "", this.disabled = !1, this.selected = !1, this.active = !1;
  }
  get displayLabel() {
    return this.label || this.textContent?.trim() || this.value;
  }
  connectedCallback() {
    super.connectedCallback(), this.setAttribute("role", "option");
  }
  updated() {
    this.setAttribute("aria-selected", this.selected ? "true" : "false"), this.setAttribute("aria-disabled", this.disabled ? "true" : "false");
  }
  static {
    this.styles = [
      h,
      c`
      :host {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        min-height: 30px;
        padding: 0 9px;
        border-radius: var(--t-radius-xs);
        font-size: var(--t-text-sm);
        line-height: 1.25;
        color: var(--t-fg-primary);
        cursor: pointer;
        user-select: none;
        white-space: nowrap;
        outline: none;
        -webkit-tap-highlight-color: transparent;
        transition: color var(--t-dur-fast) var(--t-ease-out);
      }

      :host([disabled]) {
        opacity: 0.42;
        cursor: not-allowed;
      }

      :host([selected]) {
        font-weight: 500;
      }

      .main {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        min-width: 0;
        flex: 1;
      }

      .copy {
        display: inline-flex;
        align-items: baseline;
        gap: 7px;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      ::slotted([slot='description']) {
        font-size: var(--t-text-xs);
        color: var(--t-fg-muted);
        font-weight: 400;
      }

      ::slotted([slot='prefix']) {
        display: inline-flex;
        align-items: center;
        flex-shrink: 0;
      }

      .check {
        width: 13px;
        height: 13px;
        flex-shrink: 0;
        fill: none;
        stroke: var(--t-accent);
        stroke-width: 2.2;
        stroke-linecap: round;
        stroke-linejoin: round;
        opacity: 0;
        transform: scale3d(0.75, 0.75, 1);
        transition:
          opacity 120ms var(--t-ease-out),
          transform 160ms var(--t-ease-out);
      }

      :host([selected]) .check {
        opacity: 1;
        transform: scale3d(1, 1, 1);
      }
    `
    ];
  }
  render() {
    return d`
      <span class="main">
        <slot name="prefix"></slot>
        <span class="copy">
          <slot></slot>
          <slot name="description"></slot>
        </span>
      </span>
      <svg class="check" viewBox="0 0 14 14" aria-hidden="true">
        <path d="M2.5 7.4L5.6 10.4L11.5 3.8" />
      </svg>
    `;
  }
}
s([
  t({ type: String, reflect: !0 })
], i.prototype, "value");
s([
  t({ type: String })
], i.prototype, "label");
s([
  t({ type: Boolean, reflect: !0 })
], i.prototype, "disabled");
s([
  t({ type: Boolean, reflect: !0 })
], i.prototype, "selected");
s([
  t({ type: Boolean, reflect: !0 })
], i.prototype, "active");
export {
  i as TOption
};

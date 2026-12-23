import { LitElement as p, css as n, html as o } from "lit";
import { property as d } from "lit/decorators.js";
import { sharedStyles as l } from "../../styles/shared.js";
var c = Object.defineProperty, h = (e, i, a, f) => {
  for (var t = void 0, r = e.length - 1, s; r >= 0; r--)
    (s = e[r]) && (t = s(i, a, t) || t);
  return t && c(i, a, t), t;
};
class g extends p {
  constructor() {
    super(...arguments), this.size = "md";
  }
  static {
    this.styles = [
      l,
      n`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      kbd {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 22px;
        height: 22px;
        padding: 0 6px;
        border-radius: var(--t-radius-xs);
        font-family: var(--t-font-mono);
        font-size: 11px;
        font-weight: 500;
        line-height: 1;
        letter-spacing: 0.01em;
        --_cap-top: light-dark(#FFFFFF, #2A2A34);
        --_cap-bot: light-dark(#F3F3F6, #21212A);
        --_cap-edge: light-dark(#D0D0D9, #363643);
        --_cap-hi: light-dark(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.09));
        --_cap-skirt: light-dark(#C2C2CE, #111116);
        color: var(--t-fg-secondary);
        background: linear-gradient(180deg, var(--_cap-top), var(--_cap-bot));
        box-shadow:
          inset 0 0 0 1px var(--_cap-edge),
          inset 0 1px 0 var(--_cap-hi),
          0 1.5px 0 var(--_cap-skirt);
        user-select: none;
        white-space: nowrap;
      }

      :host([size='sm']) kbd {
        min-width: 18px;
        height: 18px;
        padding: 0 4.5px;
        font-size: 10px;
      }
    `
    ];
  }
  render() {
    return o`<kbd part="base"><slot></slot></kbd>`;
  }
}
h([
  d({ type: String, reflect: !0 })
], g.prototype, "size");
export {
  g as TKbd
};

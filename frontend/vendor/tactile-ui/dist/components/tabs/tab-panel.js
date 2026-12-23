import { LitElement as i, css as c, html as d } from "lit";
import { property as o } from "lit/decorators.js";
import { sharedStyles as f } from "../../styles/shared.js";
var m = Object.defineProperty, l = (e, a, s, v) => {
  for (var t = void 0, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (t = n(a, s, t) || t);
  return t && m(a, s, t), t;
};
class p extends i {
  constructor() {
    super(...arguments), this.value = "", this.active = !1;
  }
  static {
    this.styles = [
      f,
      c`
      :host {
        display: block;
      }

      :host(:not([active])) {
        display: none;
      }

      .panel {
        animation: panel-enter var(--t-dur-crisp) var(--t-spring-crisp);
      }

      @keyframes panel-enter {
        from {
          opacity: 0;
          transform: translate3d(0, 4px, 0);
        }
        to {
          opacity: 1;
          transform: translate3d(0, 0, 0);
        }
      }
    `
    ];
  }
  connectedCallback() {
    super.connectedCallback(), this.setAttribute("role", "tabpanel");
  }
  render() {
    return d`<div class="panel" part="base"><slot></slot></div>`;
  }
}
l([
  o({ type: String, reflect: !0 })
], p.prototype, "value");
l([
  o({ type: Boolean, reflect: !0 })
], p.prototype, "active");
export {
  p as TTabPanel
};

import { LitElement as i, css as n, html as d } from "lit";
import { property as p } from "lit/decorators.js";
import { sharedStyles as m } from "../../styles/shared.js";
var a = Object.defineProperty, f = (t, r, l, u) => {
  for (var e = void 0, s = t.length - 1, o; s >= 0; s--)
    (o = t[s]) && (e = o(r, l, e) || e);
  return e && a(r, l, e), e;
};
class c extends i {
  constructor() {
    super(...arguments), this.dense = !1;
  }
  static {
    this.styles = [
      m,
      n`
      :host {
        display: block;
      }

      .list {
        display: flex;
        flex-direction: column;
      }

      :host([dense]) ::slotted(t-timeline-item) {
        padding-bottom: 11px;
      }
    `
    ];
  }
  render() {
    return d`
      <div class="list" role="list">
        <slot></slot>
      </div>
    `;
  }
}
f([
  p({ type: Boolean, reflect: !0 })
], c.prototype, "dense");
export {
  c as TTimeline
};

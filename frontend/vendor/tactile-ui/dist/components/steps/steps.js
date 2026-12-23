import { LitElement as h, css as u, html as p } from "lit";
import { property as o } from "lit/decorators.js";
import { sharedStyles as d } from "../../styles/shared.js";
var f = Object.defineProperty, l = (n, t, r, i) => {
  for (var e = void 0, s = n.length - 1, c; s >= 0; s--)
    (c = n[s]) && (e = c(t, r, e) || e);
  return e && f(t, r, e), e;
};
class a extends h {
  constructor() {
    super(), this.current = 0, this.orientation = "horizontal", this.clickable = !1, this.sync = () => {
      const t = this.getSteps(), r = t.length;
      t.forEach((i, e) => {
        const s = e < this.current ? "complete" : e === this.current ? "current" : "upcoming";
        i.index = e, i.status = s, i.orientation = this.orientation, i.interactive = this.clickable, i.setAttribute("role", "listitem"), i.toggleAttribute("data-last", e === r - 1);
      });
    }, this.addEventListener("t-step-select", (t) => {
      if (!this.clickable) return;
      const r = t.detail.index;
      r !== this.current && (this.current = r, this.dispatchEvent(
        new CustomEvent("t-change", {
          detail: { index: r },
          bubbles: !0,
          composed: !0
        })
      ));
    });
  }
  static {
    this.styles = [
      d,
      u`
      :host {
        display: block;
      }

      .list {
        display: flex;
        align-items: flex-start;
      }

      :host([orientation='horizontal']) ::slotted(t-step) {
        flex: 1;
        min-width: 0;
      }

      :host([orientation='vertical']) .list {
        flex-direction: column;
      }
    `
    ];
  }
  getSteps() {
    return Array.from(this.children).filter(
      (t) => t.tagName === "T-STEP"
    );
  }
  firstUpdated() {
    this.sync();
  }
  updated(t) {
    (t.has("current") || t.has("orientation") || t.has("clickable")) && this.sync();
  }
  render() {
    return p`
      <div class="list" role="list" part="base">
        <slot @slotchange=${this.sync}></slot>
      </div>
    `;
  }
}
l([
  o({ type: Number, reflect: !0 })
], a.prototype, "current");
l([
  o({ type: String, reflect: !0 })
], a.prototype, "orientation");
l([
  o({ type: Boolean, reflect: !0 })
], a.prototype, "clickable");
export {
  a as TSteps
};

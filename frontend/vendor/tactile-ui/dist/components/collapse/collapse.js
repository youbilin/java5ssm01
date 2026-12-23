import { LitElement as a, css as c, html as d } from "lit";
import { property as g, query as o } from "lit/decorators.js";
import { SpringController as f } from "../../controllers/spring-controller.js";
import { sharedStyles as m } from "../../styles/shared.js";
var u = Object.defineProperty, p = (r, e, i, n) => {
  for (var t = void 0, s = r.length - 1, h; s >= 0; s--)
    (h = r[s]) && (t = h(e, i, t) || t);
  return t && u(e, i, t), t;
};
class l extends a {
  constructor() {
    super(...arguments), this.open = !1, this.springs = new f(this), this.measuredHeight = 0, this.initialized = !1, this.paint = (e) => {
      const i = this.clipEl, n = this.innerEl;
      if (!i || !n) return;
      const t = Math.max(0, e), s = t * this.measuredHeight;
      i.style.height = e >= 0.999 && this.open ? "auto" : `${s.toFixed(2)}px`, i.style.opacity = String(Math.min(1, t * 1.25)), n.style.transform = `translate3d(0, ${((1 - Math.min(1, t)) * -6).toFixed(2)}px, 0)`, i.toggleAttribute("inert", !this.open && t < 0.05);
    };
  }
  static {
    this.styles = [
      m,
      c`
      :host {
        display: block;
      }

      .clip {
        overflow: hidden;
        contain: layout style;
        will-change: height, opacity;
      }

      .inner {
        will-change: transform;
      }
    `
    ];
  }
  firstUpdated() {
    this.measuredHeight = this.innerEl?.scrollHeight ?? 0, this.progressSpring = this.springs.create(
      this.open ? 1 : 0,
      "snappy",
      this.paint
    ), this.initialized = !0, this.paint(this.open ? 1 : 0);
  }
  updated(e) {
    if (!this.initialized || !this.progressSpring || !e.has("open")) return;
    const i = this.innerEl?.scrollHeight ?? 0;
    i > 0 && (this.measuredHeight = i), this.clipEl && this.clipEl.style.height === "auto" && (this.clipEl.style.height = `${this.measuredHeight}px`), this.springs.refresh(this.progressSpring, "snappy"), this.progressSpring.set(this.open ? 1 : 0);
  }
  render() {
    return d`
      <div class="clip" part="clip" aria-hidden=${this.open ? "false" : "true"}>
        <div class="inner" part="content">
          <slot></slot>
        </div>
      </div>
    `;
  }
}
p([
  g({ type: Boolean, reflect: !0 })
], l.prototype, "open");
p([
  o(".clip")
], l.prototype, "clipEl");
p([
  o(".inner")
], l.prototype, "innerEl");
export {
  l as TCollapse
};

import { LitElement as f, css as u, html as y } from "lit";
import { property as c, state as x, query as m } from "lit/decorators.js";
import { SpringController as v } from "../../controllers/spring-controller.js";
import { sharedStyles as S } from "../../styles/shared.js";
var b = Object.defineProperty, n = (o, t, l, r) => {
  for (var s = void 0, e = o.length - 1, i; e >= 0; e--)
    (i = o[e]) && (s = i(t, l, s) || s);
  return s && b(t, l, s), s;
};
const h = { stiffness: 420, damping: 30, mass: 1, precision: 0.08 };
class a extends f {
  constructor() {
    super(), this.label = "Breadcrumb", this.maxItems = 0, this.expanded = !1, this.springs = new v(this), this.pillVisible = !1, this.paintPill = () => {
      const t = this.pillEl;
      !t || !this.xSpring || !this.ySpring || !this.wSpring || !this.hSpring || (t.style.transform = `translate3d(${this.xSpring.value.toFixed(2)}px, ${this.ySpring.value.toFixed(2)}px, 0)`, t.style.width = `${Math.max(0, this.wSpring.value).toFixed(2)}px`, t.style.height = `${Math.max(0, this.hSpring.value).toFixed(2)}px`);
    }, this.handlePointerMove = (t) => {
      const l = this.listEl, r = this.pillEl;
      if (!l || !r || !this.xSpring || !this.ySpring || !this.wSpring || !this.hSpring) return;
      const s = t.composedPath().find(
        (p) => p instanceof HTMLElement && (p.tagName === "A" || p.tagName === "BUTTON") && p.classList.contains("link")
      );
      if (!s) {
        this.pillVisible = !1, r.style.opacity = "0";
        return;
      }
      const e = l.getBoundingClientRect(), i = s.getBoundingClientRect(), d = i.left - e.left, g = i.top - e.top;
      this.pillVisible ? (this.xSpring.set(d), this.ySpring.set(g), this.wSpring.set(i.width), this.hSpring.set(i.height)) : (this.xSpring.jump(d), this.ySpring.jump(g), this.wSpring.jump(i.width), this.hSpring.jump(i.height), this.pillVisible = !0), r.style.opacity = "1";
    }, this.handlePointerLeave = () => {
      this.pillVisible = !1, this.pillEl && (this.pillEl.style.opacity = "0");
    }, this.sync = () => {
      const t = this.getItems(), l = t.length, r = this.maxItems > 1 && !this.expanded && l > this.maxItems, s = l - (this.maxItems - 1);
      t.forEach((e, i) => {
        e.setAttribute("role", "listitem"), e.toggleAttribute("data-last", i === l - 1), e.ellipsis = !1, e.hidden = !1, r && i >= 1 && i <= s && (i === 1 ? e.ellipsis = !0 : e.hidden = !0);
      });
    }, this.addEventListener("t-breadcrumb-expand", () => {
      if (this.expanded) return;
      const l = this.getItems().filter((r) => r.hidden || r.ellipsis);
      this.pillVisible = !1, this.pillEl && (this.pillEl.style.opacity = "0"), this.expanded = !0, this.sync(), this.updateComplete.then(() => {
        l.forEach((r, s) => {
          r.unfold(s * 35);
        });
      });
    });
  }
  static {
    this.styles = [
      S,
      u`
      :host {
        display: block;
      }

      .list {
        position: relative;
        isolation: isolate;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 2px;
      }

      .hover-pill {
        position: absolute;
        top: 0;
        left: 0;
        z-index: 0;
        border-radius: var(--t-radius-xs);
        background-color: var(--t-hover-fill);
        box-shadow: inset 0 0 0 1px var(--t-hairline);
        pointer-events: none;
        opacity: 0;
        will-change: transform, width, height, opacity;
        transition: opacity 120ms var(--t-ease-out);
      }
    `
    ];
  }
  getItems() {
    return Array.from(this.children).filter(
      (t) => t.tagName === "T-BREADCRUMB-ITEM"
    );
  }
  firstUpdated() {
    this.xSpring = this.springs.create(0, "glide", this.paintPill), this.ySpring = this.springs.create(0, "glide", this.paintPill), this.wSpring = this.springs.create(0, "glide", this.paintPill), this.hSpring = this.springs.create(0, "glide", this.paintPill), this.xSpring.setParams(h), this.ySpring.setParams(h), this.wSpring.setParams(h), this.hSpring.setParams(h), this.sync();
  }
  updated(t) {
    (t.has("maxItems") || t.has("expanded")) && this.sync();
  }
  render() {
    return y`
      <nav aria-label=${this.label} part="base">
        <div
          class="list"
          role="list"
          @pointermove=${this.handlePointerMove}
          @pointerleave=${this.handlePointerLeave}
        >
          <div class="hover-pill" aria-hidden="true"></div>
          <slot @slotchange=${this.sync}></slot>
        </div>
      </nav>
    `;
  }
}
n([
  c({ type: String })
], a.prototype, "label");
n([
  c({ type: Number, attribute: "max-items" })
], a.prototype, "maxItems");
n([
  x()
], a.prototype, "expanded");
n([
  m(".list")
], a.prototype, "listEl");
n([
  m(".hover-pill")
], a.prototype, "pillEl");
export {
  a as TBreadcrumb
};

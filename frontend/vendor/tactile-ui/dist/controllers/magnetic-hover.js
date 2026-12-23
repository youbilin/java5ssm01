import { readSpringParams as c, SpringValue as r } from "../physics/spring-engine.js";
class u {
  constructor(t, e) {
    this.visible = !1, this.container = null, this.handlePointerMove = (i) => {
      if (this.options.isEnabled && !this.options.isEnabled()) {
        this.hide();
        return;
      }
      const s = this.container, a = this.options.getHighlight();
      if (!s || !a) return;
      const o = i.target?.closest(
        this.options.itemSelector
      );
      if (!o || !(s.contains(o) || i.composedPath().includes(s))) return;
      this.ensureSprings();
      const p = s.getBoundingClientRect(), n = o.getBoundingClientRect(), l = n.left - p.left + s.scrollLeft, g = n.top - p.top + s.scrollTop, h = { ...c(this.host, "glide"), precision: 0.08 };
      this.xSpring.setParams(h), this.ySpring.setParams(h), this.wSpring.setParams(h), this.hSpring.setParams(h), this.visible ? (this.xSpring.set(l), this.ySpring.set(g), this.wSpring.set(n.width), this.hSpring.set(n.height)) : (this.xSpring.jump(l), this.ySpring.jump(g), this.wSpring.jump(n.width), this.hSpring.jump(n.height), this.visible = !0), a.style.opacity = "1";
    }, this.handlePointerLeave = () => {
      this.hide();
    }, this.host = t, this.options = e, this.host.addController(this);
  }
  hostUpdated() {
    const t = this.options.getContainer();
    t !== this.container && (this.detach(), this.container = t, this.attach());
  }
  hostDisconnected() {
    this.detach(), this.xSpring?.stop(), this.ySpring?.stop(), this.wSpring?.stop(), this.hSpring?.stop();
  }
  hide() {
    this.visible = !1;
    const t = this.options.getHighlight();
    t && (t.style.opacity = "0");
  }
  ensureSprings() {
    if (this.xSpring) return;
    const t = { ...c(this.host, "glide"), precision: 0.08 }, e = () => {
      const i = this.options.getHighlight();
      !i || !this.xSpring || !this.ySpring || !this.wSpring || !this.hSpring || (i.style.transform = `translate3d(${this.xSpring.value.toFixed(2)}px, ${this.ySpring.value.toFixed(2)}px, 0)`, i.style.width = `${Math.max(0, this.wSpring.value).toFixed(2)}px`, i.style.height = `${Math.max(0, this.hSpring.value).toFixed(2)}px`);
    };
    this.xSpring = new r(0, t, e), this.ySpring = new r(0, t, e), this.wSpring = new r(0, t, e), this.hSpring = new r(0, t, e);
  }
  attach() {
    this.container && (this.container.addEventListener("pointermove", this.handlePointerMove), this.container.addEventListener("pointerleave", this.handlePointerLeave));
  }
  detach() {
    this.container && (this.container.removeEventListener("pointermove", this.handlePointerMove), this.container.removeEventListener("pointerleave", this.handlePointerLeave));
  }
}
export {
  u as MagneticHoverController
};

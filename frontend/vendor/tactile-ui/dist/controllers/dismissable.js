const e = [];
class a {
  constructor(t, s) {
    this.active = !1, this.handleKeyDown = (i) => {
      i.key !== "Escape" || !this.isTopmost() || (i.preventDefault(), this.options.onDismiss("escape"));
    }, this.handlePointerDown = (i) => {
      if (!this.isTopmost()) return;
      const o = this.options.getBoundary?.() ?? this.host;
      i.composedPath().includes(o) || this.options.onDismiss("outside");
    }, this.host = t, this.options = s, this.host.addController(this);
  }
  hostUpdated() {
    const t = this.options.isOpen();
    t && !this.active ? this.activate() : !t && this.active && this.deactivate();
  }
  hostDisconnected() {
    this.deactivate();
  }
  activate() {
    this.active = !0, e.push(this), document.addEventListener("keydown", this.handleKeyDown, !0), document.addEventListener("pointerdown", this.handlePointerDown, !0);
  }
  deactivate() {
    if (!this.active) return;
    this.active = !1;
    const t = e.indexOf(this);
    t !== -1 && e.splice(t, 1), document.removeEventListener("keydown", this.handleKeyDown, !0), document.removeEventListener("pointerdown", this.handlePointerDown, !0);
  }
  isTopmost() {
    return e[e.length - 1] === this;
  }
}
export {
  a as DismissableController
};

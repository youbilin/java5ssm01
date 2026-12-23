class w {
  constructor(i, h) {
    this.handleKeyDown = (t) => {
      const n = this.options.orientation ?? "horizontal", r = n !== "vertical" && t.key === "ArrowLeft" || n !== "horizontal" && t.key === "ArrowUp", s = n !== "vertical" && t.key === "ArrowRight" || n !== "horizontal" && t.key === "ArrowDown", d = t.key === "Home", f = t.key === "End";
      if (!r && !s && !d && !f) return;
      const g = this.options.getItems(), y = this.options.isDisabled ?? (() => !1), o = g.filter((c) => !y(c));
      if (o.length === 0) return;
      const p = this.host.getRootNode().activeElement, e = o.findIndex(
        (c) => c === p || c.contains(p)
      );
      if (e === -1) return;
      t.preventDefault();
      const x = this.options.loop ?? !0;
      let l = e;
      d ? l = 0 : f ? l = o.length - 1 : s ? l = x ? (e + 1) % o.length : Math.min(e + 1, o.length - 1) : r && (l = x ? (e - 1 + o.length) % o.length : Math.max(e - 1, 0));
      const a = o[l];
      this.syncTabindex(a), a.focus(), this.options.onNavigate?.(a, g.indexOf(a));
    }, this.host = i, this.options = h, this.host.addController(this);
  }
  hostConnected() {
    this.host.addEventListener("keydown", this.handleKeyDown);
  }
  hostDisconnected() {
    this.host.removeEventListener("keydown", this.handleKeyDown);
  }
  /** Ensures only the active (or first enabled) item has tabindex="0". */
  syncTabindex(i) {
    const h = this.options.getItems(), t = this.options.isDisabled ?? (() => !1), n = h.find((s) => !t(s)) ?? null, r = i && !t(i) ? i : n;
    for (const s of h)
      s.tabIndex = s === r ? 0 : -1;
  }
}
export {
  w as RovingTabindexController
};

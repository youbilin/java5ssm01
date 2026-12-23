function M(p, s, w = {}) {
  const {
    placement: c = "bottom-start",
    offset: e = 6,
    matchWidth: d = !1,
    viewportMargin: o = 8
  } = w, t = p.getBoundingClientRect();
  d && (s.style.minWidth = `${Math.round(t.width)}px`);
  const h = s.offsetWidth || s.getBoundingClientRect().width, f = s.offsetHeight || s.getBoundingClientRect().height, u = window.innerWidth, g = window.innerHeight, [b, m = "center"] = c.split("-");
  let i = b;
  if (i === "bottom") {
    const n = g - t.bottom - e - o, l = t.top - e - o;
    n < f && l > n && (i = "top");
  } else if (i === "top") {
    const n = t.top - e - o, l = g - t.bottom - e - o;
    n < f && l > n && (i = "bottom");
  } else if (i === "right") {
    const n = u - t.right - e - o, l = t.left - e - o;
    n < h && l > n && (i = "left");
  } else if (i === "left") {
    const n = t.left - e - o, l = u - t.right - e - o;
    n < h && l > n && (i = "right");
  }
  let r = 0, a = 0;
  i === "bottom" || i === "top" ? (a = i === "bottom" ? t.bottom + e : t.top - f - e, m === "start" ? r = t.left : m === "end" ? r = t.right - h : r = t.left + (t.width - h) / 2) : (r = i === "right" ? t.right + e : t.left - h - e, m === "start" ? a = t.top : m === "end" ? a = t.bottom - f : a = t.top + (t.height - f) / 2);
  const v = Math.max(o, u - h - o), x = Math.max(o, g - f - o);
  return r = Math.round(Math.min(v, Math.max(o, r))), a = Math.round(Math.min(x, Math.max(o, a))), s.style.left = `${r}px`, s.style.top = `${a}px`, { x: r, y: a, side: i };
}
function y(p, s, w) {
  let c = 0;
  const e = () => {
    c || (c = requestAnimationFrame(() => {
      c = 0, w();
    }));
  };
  window.addEventListener("resize", e, { passive: !0 }), window.addEventListener("scroll", e, { capture: !0, passive: !0 });
  const d = new ResizeObserver(e);
  return d.observe(p), d.observe(s), () => {
    c && cancelAnimationFrame(c), window.removeEventListener("resize", e), window.removeEventListener("scroll", e, { capture: !0 }), d.disconnect();
  };
}
export {
  y as autoUpdateFloating,
  M as positionFloating
};

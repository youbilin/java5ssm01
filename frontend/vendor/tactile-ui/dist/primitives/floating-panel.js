const p = {
  stiffness: 720,
  damping: 44,
  mass: 1,
  precision: 2e-3
}, l = {
  stiffness: 2400,
  damping: 92,
  mass: 1,
  precision: 8e-3
}, m = {
  stiffness: 520,
  damping: 38,
  mass: 1,
  precision: 0.08
}, f = {
  top: "center bottom",
  bottom: "center top",
  left: "right center",
  right: "left center"
};
function d(t) {
  return f[t];
}
function x(t, o, n) {
  const i = n === "left" || n === "right", c = n === "top" || n === "left" ? 1 : -1, s = (1 - o) * 4 * c, e = 0.975 + 0.025 * o, a = i ? s : 0, r = i ? 0 : s;
  t.style.opacity = String(Math.min(1, Math.max(0, o * 1.4))), t.style.transform = `translate3d(${a.toFixed(2)}px, ${r.toFixed(2)}px, 0) scale3d(${e.toFixed(4)}, ${e.toFixed(4)}, 1)`;
}
export {
  m as HIGHLIGHT_GLIDE_SPRING,
  l as PANEL_CLOSE_SPRING,
  p as PANEL_OPEN_SPRING,
  x as applyPanelSpringFrame,
  d as floatingOriginForSide
};

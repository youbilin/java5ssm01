const y = {
  /** Weighted, silky physical feel for buttons & presses (no bounce, pure oil damping). */
  tactile: { stiffness: 420, damping: 30, mass: 1, precision: 8e-4 },
  /** Smooth damped glide for segmented pills, tabs & switches (tiny subtle settle). */
  glide: { stiffness: 360, damping: 32, mass: 1, precision: 1e-3 },
  /** Oil-damped magnetic follow for sliders & drag gestures. */
  weighted: { stiffness: 480, damping: 38, mass: 1, precision: 5e-4 },
  /** Crisp, immediate response for micro-feedback & dialogs. */
  snappy: { stiffness: 300, damping: 28, mass: 1, precision: 1e-3 }
}, d = () => typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function w(e, s) {
  const t = y[s];
  if (typeof window > "u") return t;
  const n = getComputedStyle(e), i = (c) => {
    const r = n.getPropertyValue(c).trim();
    if (!r) return null;
    const a = Number.parseFloat(r);
    return Number.isFinite(a) ? a : null;
  };
  return {
    stiffness: Math.max(
      40,
      i(`--t-spring-${s}-stiffness`) ?? i("--t-spring-stiffness") ?? t.stiffness
    ),
    damping: Math.max(
      4,
      i(`--t-spring-${s}-damping`) ?? i("--t-spring-damping") ?? t.damping
    ),
    mass: Math.max(
      0.2,
      i(`--t-spring-${s}-mass`) ?? i("--t-spring-mass") ?? t.mass
    ),
    precision: t.precision
  };
}
const o = /* @__PURE__ */ new Set();
let p = 0, h = 0, m = 1;
function b(e) {
  m = Math.min(2.5, Math.max(0.25, e));
}
function R() {
  return m;
}
function u(e) {
  const s = h ? Math.min(0.05, Math.max(1e-3, (e - h) / 1e3)) : 0.016666666666666666;
  h = e;
  const t = s * m;
  for (const n of Array.from(o))
    n._step(t);
  o.size > 0 ? p = requestAnimationFrame(u) : (p = 0, h = 0);
}
function M(e) {
  o.add(e), !p && typeof requestAnimationFrame < "u" && (h = 0, p = requestAnimationFrame(u));
}
class F {
  constructor(s, t, n, i) {
    this.velocity = 0, this.value = s, this.target = s, this.params = {
      stiffness: t.stiffness,
      damping: t.damping,
      mass: t.mass ?? 1,
      precision: t.precision ?? 8e-4
    }, this.onUpdate = n, this.onRest = i;
  }
  setParams(s) {
    this.params = {
      stiffness: s.stiffness,
      damping: s.damping,
      mass: s.mass ?? 1,
      precision: s.precision ?? this.params.precision
    };
  }
  /** Jump immediately without animation (e.g. initial layout). */
  jump(s) {
    o.delete(this), this.value = s, this.target = s, this.velocity = 0, this.onUpdate(this.value, 0);
  }
  /** Set a new target while preserving existing physical velocity. */
  set(s, t) {
    if (this.target = s, t !== void 0 && (this.velocity += t), d()) {
      this.jump(s), this.onRest?.();
      return;
    }
    if (Math.abs(this.target - this.value) <= this.params.precision && Math.abs(this.velocity) <= this.params.precision * 10) {
      this.jump(s), this.onRest?.();
      return;
    }
    M(this);
  }
  stop() {
    o.delete(this), this.velocity = 0;
  }
  /** Synchronously advance the spring (e.g. 1/120s on pointerdown/up for zero-frame input latency). */
  step(s) {
    if (d()) {
      this.jump(this.target);
      return;
    }
    this._step(s * m);
  }
  /** @internal Fixed 480Hz sub-stepped semi-implicit Euler integrator */
  _step(s) {
    const { stiffness: t, damping: n, mass: i, precision: c } = this.params, r = 1 / 480;
    let a = s;
    for (; a > 0; ) {
      const f = a > r ? r : a, v = (-t * (this.value - this.target) - n * this.velocity) / i;
      this.velocity += v * f, this.value += this.velocity * f, a -= f;
    }
    const l = Math.abs(this.target - this.value) < c, g = Math.abs(this.velocity) < c * 12;
    if (l && g) {
      this.value = this.target, this.velocity = 0, o.delete(this), this.onUpdate(this.value, 0), this.onRest?.();
      return;
    }
    this.onUpdate(this.value, this.velocity);
  }
}
export {
  y as SPRING_ROLES,
  F as SpringValue,
  R as getMotionSpeed,
  w as readSpringParams,
  b as setMotionSpeed
};

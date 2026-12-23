const b = {
  /** Precision mechanical detent: snappy with a subtle ~4% tactile settle. */
  detent: { stiffness: 520, damping: 32, mass: 1, initialVelocity: 0 },
  /** Bearing-rail glide: effortless sliding for segmented tabs and sliders (~1% settle). */
  glide: { stiffness: 420, damping: 34, mass: 1, initialVelocity: 0 },
  /** Grounded surface motion: calm physical weight for dialogs and toasts. */
  surface: { stiffness: 340, damping: 32, mass: 1, initialVelocity: 0 },
  /** Critically damped: instant, decisive, zero overshoot for exits & focus shifts. */
  crisp: { stiffness: 600, damping: 49, mass: 1, initialVelocity: 0 }
};
function S(r) {
  const { stiffness: c, damping: l, mass: y, initialVelocity: h } = r, e = Math.sqrt(c / y), s = l / (2 * Math.sqrt(c * y)), m = -1;
  if (Math.abs(s - 1) < 1e-5) {
    const n = h - e;
    return {
      zeta: 1,
      evaluate(a) {
        const t = Math.exp(-e * a), o = t * (m + n * a), i = t * (n - e * (m + n * a));
        return [1 + o, i];
      }
    };
  }
  if (s < 1) {
    const n = e * Math.sqrt(1 - s * s), a = (h - s * e) / n;
    return {
      zeta: s,
      evaluate(t) {
        const o = Math.exp(-s * e * t), i = Math.cos(n * t), M = Math.sin(n * t), x = o * (m * i + a * M), v = o * ((-s * e * m + n * a) * i + (-s * e * a - n * m) * M);
        return [1 + x, v];
      }
    };
  }
  const p = e * Math.sqrt(s * s - 1), u = -s * e + p, f = -s * e - p, d = (h + f) / (2 * p), g = -1 - d;
  return {
    zeta: s,
    evaluate(n) {
      const a = Math.exp(u * n), t = Math.exp(f * n), o = d * a + g * t, i = d * u * a + g * f * t;
      return [1 + o, i];
    }
  };
}
function V(r, c = 32) {
  const l = {
    stiffness: Math.max(20, r.stiffness),
    damping: Math.max(2, r.damping),
    mass: Math.max(0.1, r.mass ?? 1),
    initialVelocity: r.initialVelocity ?? 0
  }, { zeta: y, evaluate: h } = S(l), e = 2e-3, s = 2.4, m = 15e-4, p = 0.015;
  let u = 0, f = s, d = 1;
  for (let t = e; t <= s; t += e) {
    const [o, i] = h(t);
    if (o > d && (d = o), Math.abs(o - 1) < m && Math.abs(i) < p) {
      if (u++, u >= 12) {
        f = Math.max(0.08, t - 11 * e);
        break;
      }
    } else
      u = 0;
  }
  const g = Math.round(f * 1e3), n = [], a = [];
  for (let t = 0; t <= c; t++) {
    const o = t / c, i = o * f, M = t === 0 ? 0 : t === c ? 1 : h(i)[0];
    n.push({
      t: o,
      ms: Math.round(i * 1e3),
      value: M
    });
    const x = t === 0 ? "0" : t === c ? "1" : Number(M.toFixed(4)).toString();
    a.push(x);
  }
  return {
    config: l,
    dampingRatio: Number(y.toFixed(3)),
    durationMs: g,
    overshootPercent: Number((Math.max(0, d - 1) * 100).toFixed(1)),
    easing: `linear(${a.join(", ")})`,
    samples: n
  };
}
function P(r, c, l) {
  r.style.setProperty(`--t-spring-${c}`, l.easing), r.style.setProperty(
    `--t-dur-${c}`,
    `${l.durationMs}ms`
  );
}
export {
  b as SPRING_PRESETS,
  P as applySpringToken,
  V as solveSpring
};

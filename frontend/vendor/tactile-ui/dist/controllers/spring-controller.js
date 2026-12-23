import { readSpringParams as o, SpringValue as e } from "../physics/spring-engine.js";
class c {
  constructor(s) {
    this.springs = [], this.host = s, this.host.addController(this);
  }
  create(s, t, n, i) {
    const h = o(this.host, t), r = new e(s, h, n, i);
    return this.springs.push({ spring: r, role: t }), r;
  }
  /** Refreshes spring parameters from live CSS variables right before motion. */
  refresh(s, t) {
    s.setParams(o(this.host, t));
  }
  hostDisconnected() {
    for (const s of this.springs)
      s.spring.stop();
  }
}
export {
  c as SpringController
};

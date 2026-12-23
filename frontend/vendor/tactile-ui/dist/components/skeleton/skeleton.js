import { LitElement as b, css as u, html as l } from "lit";
import { property as i } from "lit/decorators.js";
import { sharedStyles as g } from "../../styles/shared.js";
var m = Object.defineProperty, s = (h, o, e, d) => {
  for (var t = void 0, r = h.length - 1, a; r >= 0; r--)
    (a = h[r]) && (t = a(o, e, t) || t);
  return t && m(o, e, t), t;
};
class n extends b {
  constructor() {
    super(...arguments), this.variant = "rect", this.width = "", this.height = "", this.lines = 1, this.animated = !0;
  }
  static {
    this.styles = [
      g,
      u`
      :host {
        display: block;
      }

      :host([variant='circle']),
      :host([variant='pill']) {
        display: inline-block;
        vertical-align: middle;
      }

      .stack {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .bar {
        position: relative;
        overflow: hidden;
        background-color: var(--t-bg-sunken);
        box-shadow: inset 0 0 0 1px light-dark(rgba(17, 17, 19, 0.045), rgba(255, 255, 255, 0.05));
        border-radius: var(--t-radius-md);
      }

      :host([variant='text']) .bar {
        height: 11.5px;
        border-radius: var(--t-radius-xs);
      }

      :host([variant='rect']) .bar {
        height: 64px;
        border-radius: var(--t-radius-md);
      }

      :host([variant='circle']) .bar {
        width: 36px;
        height: 36px;
        border-radius: 9999px;
      }

      :host([variant='pill']) .bar {
        width: 72px;
        height: 22px;
        border-radius: 9999px;
      }

      :host([animated]) .bar::after {
        content: '';
        position: absolute;
        inset: -2px -20%;
        --_sheen: light-dark(rgba(255, 255, 255, 0.68), rgba(255, 255, 255, 0.08));
        background: linear-gradient(
          105deg,
          transparent 24%,
          var(--_sheen) 50%,
          transparent 76%
        );
        transform: translate3d(-100%, 0, 0);
        animation: t-skeleton-sweep 2s cubic-bezier(0.35, 0, 0.25, 1) infinite;
        animation-delay: var(--_delay, 0ms);
        will-change: transform;
      }

      @keyframes t-skeleton-sweep {
        0% {
          transform: translate3d(-100%, 0, 0);
        }
        100% {
          transform: translate3d(100%, 0, 0);
        }
      }

      @media (prefers-reduced-motion: reduce) {
        :host([animated]) .bar::after {
          animation: none;
          opacity: 0;
        }
      }
    `
    ];
  }
  render() {
    const o = `${this.width ? `width:${this.width};` : ""}${this.height ? `height:${this.height};` : ""}`;
    if (this.variant === "text" && this.lines > 1) {
      const e = Math.max(1, Math.floor(this.lines)), d = ["100%", "94%", "98%", "91%"], t = Array.from({ length: e }, (r, a) => a);
      return l`
        <div class="stack" role="status" aria-busy="true" aria-label="Loading">
          ${t.map((r) => {
        const p = r === e - 1 ? "66%" : this.width || d[r % d.length], c = this.height ? `height:${this.height};` : "";
        return l`<div class="bar" part="bar" style=${`width:${p};${c}--_delay:${r * 85}ms;`}></div>`;
      })}
        </div>
      `;
    }
    return l`
      <div
        class="bar"
        part="bar"
        role="status"
        aria-busy="true"
        aria-label="Loading"
        style=${o}
      ></div>
    `;
  }
}
s([
  i({ type: String, reflect: !0 })
], n.prototype, "variant");
s([
  i({ type: String })
], n.prototype, "width");
s([
  i({ type: String })
], n.prototype, "height");
s([
  i({ type: Number })
], n.prototype, "lines");
s([
  i({ type: Boolean, reflect: !0 })
], n.prototype, "animated");
export {
  n as TSkeleton
};

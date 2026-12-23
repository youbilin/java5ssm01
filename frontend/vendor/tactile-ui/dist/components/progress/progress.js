import { LitElement as m, css as u, nothing as l, html as s } from "lit";
import { property as a, query as c } from "lit/decorators.js";
import { SpringController as f } from "../../controllers/spring-controller.js";
import { sharedStyles as v } from "../../styles/shared.js";
var g = Object.defineProperty, e = (p, t, n, b) => {
  for (var r = void 0, o = p.length - 1, d; o >= 0; o--)
    (d = p[o]) && (r = d(t, n, r) || r);
  return r && g(t, n, r), r;
};
const i = class h extends m {
  constructor() {
    super(...arguments), this.value = 0, this.max = 100, this.indeterminate = !1, this.tone = "accent", this.size = "md", this.label = "", this.showValue = !1, this.springs = new f(this), this.initialized = !1, this.paint = (t) => {
      if (!this.fillEl) return;
      const n = Math.min(1, Math.max(0, t));
      this.fillEl.style.transform = `translate3d(${((n - 1) * 100).toFixed(3)}%, 0, 0)`;
    };
  }
  static {
    this.BAR_SPRING = { stiffness: 420, damping: 36, mass: 1, precision: 8e-4 };
  }
  get ratio() {
    return this.max <= 0 ? 0 : Math.min(1, Math.max(0, this.value / this.max));
  }
  static {
    this.styles = [
      v,
      u`
      :host {
        display: block;
        width: 100%;
        --_tone: var(--t-accent);
        --_h: 9px;
      }

      :host([tone='success']) { --_tone: var(--t-success); }
      :host([tone='warning']) { --_tone: var(--t-warning); }
      :host([tone='danger'])  { --_tone: var(--t-danger); }

      :host([size='sm']) { --_h: 6px; }
      :host([size='md']) { --_h: 9px; }
      :host([size='lg']) { --_h: 13px; }

      .header {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: var(--t-space-2);
        margin-bottom: 6px;
      }

      .label {
        font-size: var(--t-text-sm);
        font-weight: 500;
        color: var(--t-fg-primary);
      }

      .readout {
        font-family: var(--t-font-mono);
        font-size: var(--t-text-xs);
        font-variant-numeric: tabular-nums;
        color: var(--t-fg-secondary);
      }

      .channel {
        position: relative;
        width: 100%;
        height: var(--_h);
        padding: 1.5px;
        border-radius: var(--t-radius-sm);
        background-color: var(--t-bg-sunken);
        box-shadow: inset 0 0 0 1px var(--t-hairline);
      }

      :host([size='sm']) .channel {
        padding: 1px;
        border-radius: 3px;
      }

      .slot {
        position: relative;
        width: 100%;
        height: 100%;
        border-radius: 3px;
        overflow: hidden;
      }

      :host([size='sm']) .slot {
        border-radius: 2px;
      }

      .fill {
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background-color: var(--_tone);
        transform: translate3d(-100%, 0, 0);
        will-change: transform;
      }

      .beam {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        width: 38%;
        border-radius: inherit;
        background-color: var(--_tone);
        transform: translate3d(-110%, 0, 0);
        will-change: transform;
        animation: t-beam 1.35s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
      }

      @keyframes t-beam {
        0% {
          transform: translate3d(-110%, 0, 0);
        }
        100% {
          transform: translate3d(275%, 0, 0);
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .beam {
          animation: none;
          width: 45%;
          transform: translate3d(60%, 0, 0);
          opacity: 0.65;
        }
      }
    `
    ];
  }
  firstUpdated() {
    this.ratioSpring = this.springs.create(this.ratio, "glide", this.paint), this.ratioSpring.setParams(h.BAR_SPRING), this.initialized = !0, this.paint(this.ratio);
  }
  updated(t) {
    this.initialized && this.ratioSpring && !this.indeterminate && (t.has("value") || t.has("max")) && (this.ratioSpring.setParams(h.BAR_SPRING), this.ratioSpring.set(this.ratio)), t.has("indeterminate") && !this.indeterminate && this.initialized && requestAnimationFrame(() => this.paint(this.ratioSpring?.value ?? this.ratio));
  }
  render() {
    const t = Math.round(this.ratio * 100);
    return s`
      ${this.label || this.showValue ? s`
            <div class="header">
              <span class="label" part="label">${this.label}</span>
              ${this.showValue ? s`<span class="readout" part="value">
                    ${this.indeterminate ? "…" : `${t}%`}
                  </span>` : l}
            </div>
          ` : l}
      <div
        class="channel"
        part="track"
        role="progressbar"
        aria-label=${this.label || "Progress"}
        aria-valuemin="0"
        aria-valuemax=${this.max}
        aria-valuenow=${this.indeterminate ? l : Math.min(this.max, Math.max(0, this.value))}
      >
        <div class="slot">
          ${this.indeterminate ? s`<div class="beam" part="indicator"></div>` : s`<div class="fill" part="indicator"></div>`}
        </div>
      </div>
    `;
  }
};
e([
  a({ type: Number })
], i.prototype, "value");
e([
  a({ type: Number })
], i.prototype, "max");
e([
  a({ type: Boolean, reflect: !0 })
], i.prototype, "indeterminate");
e([
  a({ type: String, reflect: !0 })
], i.prototype, "tone");
e([
  a({ type: String, reflect: !0 })
], i.prototype, "size");
e([
  a({ type: String })
], i.prototype, "label");
e([
  a({ type: Boolean, attribute: "show-value" })
], i.prototype, "showValue");
e([
  c(".fill")
], i.prototype, "fillEl");
let z = i;
export {
  z as TProgress
};

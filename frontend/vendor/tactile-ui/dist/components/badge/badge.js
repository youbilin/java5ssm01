import { LitElement as p, css as c, nothing as h, html as l } from "lit";
import { property as e } from "lit/decorators.js";
import { sharedStyles as u } from "../../styles/shared.js";
var b = Object.defineProperty, o = (a, s, i, g) => {
  for (var t = void 0, n = a.length - 1, d; n >= 0; n--)
    (d = a[n]) && (t = d(s, i, t) || t);
  return t && b(s, i, t), t;
};
class r extends p {
  constructor() {
    super(...arguments), this.tone = "neutral", this.dot = !1, this.pill = !1, this.pulse = !1;
  }
  static {
    this.styles = [
      u,
      c`
      :host {
        display: inline-flex;
        vertical-align: middle;
        --_tone: var(--t-fg-muted);
      }

      :host([tone='accent']) {
        --_tone: var(--t-accent);
      }
      :host([tone='success']) {
        --_tone: light-dark(#16A34A, #22C55E);
      }
      :host([tone='warning']) {
        --_tone: light-dark(#D97706, #F59E0B);
      }
      :host([tone='danger']) {
        --_tone: light-dark(#DC2626, #EF4444);
      }

      .badge {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        height: 22px;
        padding: 0 7.5px;
        border-radius: var(--t-badge-radius, var(--t-radius-sm));
        font-size: var(--t-text-xs);
        font-weight: 500;
        line-height: 1;
        font-variant-numeric: tabular-nums;
        color: var(--t-fg-secondary);
        background-color: var(--t-bg-sunken);
        box-shadow: inset 0 0 0 1px var(--t-hairline);
        white-space: nowrap;
      }

      :host([pill]) .badge {
        border-radius: var(--t-radius-pill);
        padding: 0 9.5px;
      }

      /* Non-dot tag variants — solid opaque fills, zero translucency */
      :host([tone='accent']:not([dot])) .badge {
        color: var(--t-accent-fg);
        background-color: var(--t-btn-pri-bg);
        box-shadow: inset 0 0 0 1px var(--t-btn-pri-edge);
      }

      :host([tone='success']:not([dot])) .badge,
      :host([tone='warning']:not([dot])) .badge,
      :host([tone='danger']:not([dot])) .badge {
        color: var(--_tone);
        background-color: var(--t-bg-sunken);
        box-shadow: inset 0 0 0 1px var(--t-hairline-control);
      }

      /* Dot status mode — crisp opaque elevated surface + neutral ink + flat matte dot */
      :host([dot]) .badge {
        color: var(--t-fg-primary);
        background-color: var(--t-btn-sec-bg);
        box-shadow:
          inset 0 0 0 1px var(--t-hairline-control),
          0 1px 0 var(--t-btn-sec-lip);
      }

      .dot {
        position: relative;
        width: 6px;
        height: 6px;
        border-radius: 9999px;
        background-color: var(--_tone);
        box-shadow: 0 0 0 2.5px color-mix(in oklch, var(--_tone) 18%, transparent);
        flex-shrink: 0;
        z-index: 0;
      }

      /* Sharp-edged concentric breathing ring & geometric sonar (ONLY when pulse is enabled) */
      :host([pulse]) .dot {
        box-shadow: none;
        animation: t-badge-core 3s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
      }

      :host([pulse]) .dot::before {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background-color: color-mix(in oklch, var(--_tone) 26%, transparent);
        pointer-events: none;
        z-index: -1;
        animation: t-badge-seat 3s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
      }

      :host([pulse]) .dot::after {
        content: '';
        position: absolute;
        inset: -0.5px;
        border-radius: inherit;
        border: 1px solid color-mix(in oklch, var(--_tone) 56%, transparent);
        background: transparent;
        pointer-events: none;
        animation: t-badge-sonar 3s cubic-bezier(0.22, 1, 0.36, 1) infinite;
      }

      :host([pulse][tone='danger']) .dot,
      :host([pulse][tone='danger']) .dot::before,
      :host([pulse][tone='danger']) .dot::after {
        animation-duration: 2.2s;
      }

      @keyframes t-badge-core {
        0%,
        100% {
          transform: scale3d(1, 1, 1);
        }
        46% {
          transform: scale3d(1.08, 1.08, 1);
        }
      }

      @keyframes t-badge-seat {
        0%,
        100% {
          transform: scale3d(1.25, 1.25, 1);
          opacity: 0.85;
        }
        46% {
          transform: scale3d(2.05, 2.05, 1);
          opacity: 0.28;
        }
      }

      @keyframes t-badge-sonar {
        0% {
          transform: scale3d(1, 1, 1);
          opacity: 0;
        }
        16% {
          opacity: 0.65;
        }
        68%,
        100% {
          transform: scale3d(2.45, 2.45, 1);
          opacity: 0;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        :host([pulse]) .dot {
          animation: none;
          box-shadow: 0 0 0 2.5px color-mix(in oklch, var(--_tone) 18%, transparent);
        }
        :host([pulse]) .dot::before,
        :host([pulse]) .dot::after {
          animation: none;
          display: none;
        }
      }
    `
    ];
  }
  render() {
    return l`
      <span class="badge" part="base">
        ${this.dot ? l`<span class="dot" part="dot" aria-hidden="true"></span>` : h}
        <slot></slot>
      </span>
    `;
  }
}
o([
  e({ type: String, reflect: !0 })
], r.prototype, "tone");
o([
  e({ type: Boolean, reflect: !0 })
], r.prototype, "dot");
o([
  e({ type: Boolean, reflect: !0 })
], r.prototype, "pill");
o([
  e({ type: Boolean, reflect: !0 })
], r.prototype, "pulse");
export {
  r as TBadge
};

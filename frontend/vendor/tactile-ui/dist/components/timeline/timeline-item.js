import { LitElement as p, css as h, nothing as s, html as t } from "lit";
import { property as e } from "lit/decorators.js";
import { sharedStyles as m } from "../../styles/shared.js";
var g = Object.defineProperty, o = (n, l, c, v) => {
  for (var a = void 0, r = n.length - 1, d; r >= 0; r--)
    (d = n[r]) && (a = d(l, c, a) || a);
  return a && g(l, c, a), a;
};
class i extends p {
  constructor() {
    super(...arguments), this.heading = "", this.time = "", this.meta = "", this.tone = "neutral", this.active = !1, this.completed = !1, this.line = "";
  }
  connectedCallback() {
    super.connectedCallback(), this.setAttribute("role", "listitem");
  }
  static {
    this.styles = [
      m,
      h`
      :host {
        position: relative;
        display: grid;
        grid-template-columns: 22px minmax(0, 1fr);
        gap: 12px;
        padding-bottom: 20px;
        --_tone: var(--t-fg-muted);
        --_tone-hi: light-dark(#D4D4DC, #E4E4EE);
        --_tone-lo: light-dark(#52525B, #71717A);
      }

      :host(:last-of-type) {
        padding-bottom: 0;
      }

      :host([tone='accent']) {
        --_tone: var(--t-accent);
        --_tone-hi: color-mix(in oklch, var(--t-accent) 42%, #FFFFFF);
        --_tone-lo: color-mix(in oklch, var(--t-accent) 76%, #000000);
      }

      :host([tone='success']) {
        --_tone: var(--t-success);
        --_tone-hi: light-dark(#86EFAC, #BBF7D0);
        --_tone-lo: light-dark(#15803D, #059669);
      }

      :host([tone='warning']) {
        --_tone: var(--t-warning);
        --_tone-hi: light-dark(#FDE68A, #FEF3C7);
        --_tone-lo: light-dark(#B45309, #D97706);
      }

      :host([tone='danger']) {
        --_tone: var(--t-danger);
        --_tone-hi: light-dark(#FCA5A5, #FECACA);
        --_tone-lo: light-dark(#991B1B, #B91C1C);
      }

      .rail-col {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      /* Segmented architectural rail with clean 2px breathing gaps around bezels */
      .rail-col::after {
        content: '';
        position: absolute;
        top: 24px;
        bottom: -2px;
        left: 50%;
        width: 1px;
        margin-left: -0.5px;
        background-color: var(--t-divider);
      }

      :host([completed]) .rail-col::after,
      :host([line='accent']) .rail-col::after {
        background-color: color-mix(in oklch, var(--_tone) 48%, var(--t-hairline));
      }

      :host([active]) .rail-col::after {
        background: linear-gradient(
          to bottom,
          color-mix(in oklch, var(--_tone) 56%, var(--t-hairline)) 0%,
          var(--t-divider) 100%
        );
      }

      :host([line='dashed']) .rail-col::after,
      :host(:not([completed]):not([active]):not([line='solid']):not([line='accent'])[tone='neutral'])
        .rail-col::after {
        background: repeating-linear-gradient(
          to bottom,
          var(--t-hairline-strong) 0 3px,
          transparent 3px 6px
        );
      }

      :host(:last-of-type) .rail-col::after {
        display: none;
      }

      /* Machined 20×20 circular bezel */
      .node {
        position: relative;
        z-index: 1;
        width: 20px;
        height: 20px;
        margin-top: 1px;
        border-radius: 9999px;
        background-color: var(--t-bg-surface);
        box-shadow:
          inset 0 0 0 1px var(--t-hairline-control),
          0 1px 0 var(--t-card-lip);
        display: inline-grid;
        place-items: center;
      }

      /* Pending hollow concentric ring */
      .dot {
        width: 8px;
        height: 8px;
        border-radius: 9999px;
        background-color: var(--t-bg-surface);
        box-shadow: inset 0 0 0 1.6px var(--t-fg-muted);
      }

      /* Completed pure flat matte disk with checkmark */
      :host([completed]) .node {
        box-shadow: inset 0 0 0 1px color-mix(in oklch, var(--_tone) 38%, var(--t-hairline));
      }

      .check-core {
        width: 14px;
        height: 14px;
        border-radius: 9999px;
        display: inline-grid;
        place-items: center;
        color: #FFFFFF;
        background-color: var(--_tone);
      }

      :host([tone='accent'][completed]) .check-core {
        color: var(--t-accent-fg);
      }

      /* Active pure flat matte core + sharp concentric breathing ring + crisp 1px sonar */
      :host([active]) .node {
        box-shadow: inset 0 0 0 1px color-mix(in oklch, var(--_tone) 46%, var(--t-hairline));
      }

      :host([active]) .dot {
        width: 7.5px;
        height: 7.5px;
        box-shadow: none;
        background-color: var(--_tone);
        animation: t-tl-core 3s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
      }

      :host([active]) .node::before {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
        pointer-events: none;
        z-index: -1;
        background-color: color-mix(in oklch, var(--_tone) 24%, transparent);
        animation: t-tl-seat 3s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
      }

      :host([active]) .node::after {
        content: '';
        position: absolute;
        inset: -0.5px;
        border-radius: inherit;
        border: 1px solid color-mix(in oklch, var(--_tone) 56%, transparent);
        background: transparent;
        pointer-events: none;
        animation: t-tl-sonar 3s cubic-bezier(0.22, 1, 0.36, 1) infinite;
      }

      @keyframes t-tl-core {
        0%,
        100% {
          transform: scale3d(1, 1, 1);
        }
        46% {
          transform: scale3d(1.08, 1.08, 1);
        }
      }

      @keyframes t-tl-seat {
        0%,
        100% {
          transform: scale3d(0.85, 0.85, 1);
          opacity: 0.78;
        }
        46% {
          transform: scale3d(1.38, 1.38, 1);
          opacity: 0.24;
        }
      }

      @keyframes t-tl-sonar {
        0% {
          transform: scale3d(1, 1, 1);
          opacity: 0;
        }
        16% {
          opacity: 0.6;
        }
        68%,
        100% {
          transform: scale3d(1.75, 1.75, 1);
          opacity: 0;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        :host([active]) .dot,
        :host([active]) .node::before,
        :host([active]) .node::after {
          animation: none;
        }
        :host([active]) .node::before,
        :host([active]) .node::after {
          display: none;
        }
      }

      .content {
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 3px;
      }

      .head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 10px;
      }

      .head-main {
        display: inline-flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
        min-width: 0;
      }

      .title {
        font-size: var(--t-text-sm);
        font-weight: 600;
        color: var(--t-fg-primary);
        letter-spacing: var(--t-tracking-tight);
        line-height: 1.4;
      }

      .time {
        font-family: var(--t-font-mono);
        font-size: 11px;
        color: var(--t-fg-muted);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        flex-shrink: 0;
      }

      .body {
        font-size: var(--t-text-xs);
        line-height: 1.5;
        color: var(--t-fg-secondary);
      }

      .meta-line {
        margin-top: 2px;
        font-family: var(--t-font-mono);
        font-size: 10.5px;
        line-height: 1.4;
        color: var(--t-fg-muted);
        font-variant-numeric: tabular-nums;
      }
    `
    ];
  }
  render() {
    return t`
      <div class="rail-col" aria-hidden="true">
        <span class="node" part="node">
          <slot name="icon">
            ${this.completed ? t`
                  <span class="check-core">
                    <svg
                      width="8.5"
                      height="8.5"
                      viewBox="0 0 12 12"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M2.4 6.2L4.9 8.7L9.6 3.5" />
                    </svg>
                  </span>
                ` : t`<span class="dot"></span>`}
          </slot>
        </span>
      </div>
      <div class="content" part="content">
        ${this.heading || this.time ? t`
              <div class="head">
                <div class="head-main">
                  ${this.heading ? t`<span class="title">${this.heading}</span>` : s}
                  <slot name="extra"></slot>
                </div>
                ${this.time ? t`<span class="time">${this.time}</span>` : s}
              </div>
            ` : s}
        <div class="body"><slot></slot></div>
        ${this.meta ? t`<div class="meta-line"><slot name="meta">${this.meta}</slot></div>` : t`<slot name="meta"></slot>`}
      </div>
    `;
  }
}
o([
  e({ type: String })
], i.prototype, "heading");
o([
  e({ type: String })
], i.prototype, "time");
o([
  e({ type: String })
], i.prototype, "meta");
o([
  e({ type: String, reflect: !0 })
], i.prototype, "tone");
o([
  e({ type: Boolean, reflect: !0 })
], i.prototype, "active");
o([
  e({ type: Boolean, reflect: !0 })
], i.prototype, "completed");
o([
  e({ type: String, reflect: !0 })
], i.prototype, "line");
export {
  i as TTimelineItem
};

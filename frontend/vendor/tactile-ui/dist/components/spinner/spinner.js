import { LitElement as p, css as d, html as a } from "lit";
import { property as s } from "lit/decorators.js";
import { sharedStyles as m } from "../../styles/shared.js";
var b = Object.defineProperty, i = (t, o, l, f) => {
  for (var r = void 0, e = t.length - 1, c; e >= 0; e--)
    (c = t[e]) && (r = c(o, l, r) || r);
  return r && b(o, l, r), r;
};
class n extends p {
  constructor() {
    super(...arguments), this.size = "md", this.variant = "matrix", this.label = "Loading";
  }
  connectedCallback() {
    super.connectedCallback(), this.setAttribute("role", "status");
  }
  static {
    this.styles = [
      m,
      d`
      :host {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        vertical-align: middle;
        color: inherit;
        --_size: 19px;
        --_gap: 2px;
        --_bar-w: 2.25px;
        --_bar-gap: 2.25px;
        --_bead: 4.5px;
        --_ribbon-h: 4.5px;
        --_line-h: 2.4px;
        --_orb-r: 7.5px;
      }

      :host([size='sm']) {
        --_size: 15px;
        --_gap: 1.5px;
        --_bar-w: 1.85px;
        --_bar-gap: 1.85px;
        --_bead: 3.5px;
        --_ribbon-h: 3.5px;
        --_line-h: 2px;
        --_orb-r: 6px;
      }

      :host([size='lg']) {
        --_size: 26px;
        --_gap: 2.5px;
        --_bar-w: 2.75px;
        --_bar-gap: 2.75px;
        --_bead: 6px;
        --_ribbon-h: 5.5px;
        --_line-h: 3px;
        --_orb-r: 10.5px;
      }

      /* ================================================================
         AI-Streaming & Thinking Indicators
         ================================================================ */

      /* 1. Spark — Breathing 4-point astroid star + counter-phase satellite */
      .spark {
        width: var(--_size);
        height: var(--_size);
        display: block;
      }

      .spark-main {
        transform-origin: 12px 12px;
        animation: t-spark-turn 1.8s cubic-bezier(0.65, 0, 0.35, 1) infinite;
        will-change: transform, opacity;
      }

      .spark-sat {
        transform-origin: 18.6px 5.4px;
        animation: t-spark-sat 1.8s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
        will-change: transform, opacity;
      }

      @keyframes t-spark-turn {
        0% {
          transform: rotate(0deg) scale3d(0.76, 0.76, 1);
          opacity: 0.72;
        }
        46% {
          transform: rotate(45deg) scale3d(1.04, 1.04, 1);
          opacity: 1;
        }
        100% {
          transform: rotate(90deg) scale3d(0.76, 0.76, 1);
          opacity: 0.72;
        }
      }

      @keyframes t-spark-sat {
        0%,
        100% {
          transform: scale3d(1.1, 1.1, 1);
          opacity: 0.95;
        }
        50% {
          transform: scale3d(0.32, 0.32, 1);
          opacity: 0.2;
        }
      }

      /* 2. Token — Cascading variable-width token pills + breathing cursor */
      .token {
        display: inline-flex;
        align-items: center;
        gap: var(--_gap);
        width: calc(var(--_size) * 1.65);
        height: var(--_size);
      }

      .tok-pill {
        height: calc(var(--_ribbon-h) * 0.92);
        border-radius: 999px;
        background-color: currentColor;
        transform-origin: left center;
        animation: t-token-flow 1.5s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
        will-change: transform, opacity;
      }

      .tok-1 {
        width: 24%;
        animation-delay: 0ms;
      }
      .tok-2 {
        width: 36%;
        animation-delay: 160ms;
      }
      .tok-3 {
        width: 20%;
        animation-delay: 320ms;
      }

      .tok-cursor {
        width: 2px;
        height: 68%;
        border-radius: 999px;
        background-color: currentColor;
        flex-shrink: 0;
        animation: t-cursor-breath 0.95s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
      }

      @keyframes t-token-flow {
        0%,
        100% {
          transform: translate3d(-2px, 0, 0) scaleX(0.45);
          opacity: 0.2;
        }
        30%,
        60% {
          transform: translate3d(0, 0, 0) scaleX(1);
          opacity: 1;
        }
        85% {
          transform: translate3d(2px, 0, 0) scaleX(0.8);
          opacity: 0.35;
        }
      }

      @keyframes t-cursor-breath {
        0%,
        100% {
          opacity: 1;
          transform: scaleY(1);
        }
        50% {
          opacity: 0.22;
          transform: scaleY(0.84);
        }
      }

      /* 3. Wave — 3 slender vertical neural-pulse pills */
      .wave {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: calc(var(--_bar-gap) * 1.35);
        height: var(--_size);
      }

      .w-pill {
        width: calc(var(--_bar-w) * 1.15);
        height: calc(var(--_size) * 0.42);
        border-radius: 999px;
        background-color: currentColor;
        animation: t-wave-pulse 1.25s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
        animation-delay: calc(var(--i) * -180ms);
        will-change: transform, opacity;
      }

      @keyframes t-wave-pulse {
        0%,
        100% {
          transform: translate3d(0, 0, 0) scaleY(0.75);
          opacity: 0.26;
        }
        46% {
          transform: translate3d(0, -14%, 0) scaleY(2.15);
          opacity: 1;
        }
        78% {
          transform: translate3d(0, 4%, 0) scaleY(1.05);
          opacity: 0.42;
        }
      }

      /* 4. Orbit — Two unequal-mass dots orbiting a tilted ellipse */
      .orbit {
        position: relative;
        width: calc(var(--_size) * 1.25);
        height: var(--_size);
        display: grid;
        place-items: center;
        transform: rotate(-28deg);
      }

      .orb-a,
      .orb-b {
        position: absolute;
        border-radius: 9999px;
        background-color: currentColor;
        will-change: transform, opacity;
      }

      .orb-a {
        width: calc(var(--_bead) * 1.18);
        height: calc(var(--_bead) * 1.18);
        animation: t-orbit-a 1.5s linear infinite;
      }

      .orb-b {
        width: calc(var(--_bead) * 0.8);
        height: calc(var(--_bead) * 0.8);
        animation: t-orbit-b 1.5s linear infinite;
      }

      @keyframes t-orbit-a {
        0% {
          transform: translate3d(var(--_orb-r), 0, 0) scale3d(0.85, 0.85, 1);
          opacity: 0.65;
        }
        25% {
          transform: translate3d(0, calc(var(--_orb-r) * 0.45), 0) scale3d(1.08, 1.08, 1);
          opacity: 1;
        }
        50% {
          transform: translate3d(calc(var(--_orb-r) * -1), 0, 0) scale3d(0.82, 0.82, 1);
          opacity: 0.65;
        }
        75% {
          transform: translate3d(0, calc(var(--_orb-r) * -0.45), 0) scale3d(0.62, 0.62, 1);
          opacity: 0.3;
        }
        100% {
          transform: translate3d(var(--_orb-r), 0, 0) scale3d(0.85, 0.85, 1);
          opacity: 0.65;
        }
      }

      @keyframes t-orbit-b {
        0% {
          transform: translate3d(calc(var(--_orb-r) * -1), 0, 0) scale3d(0.82, 0.82, 1);
          opacity: 0.65;
        }
        25% {
          transform: translate3d(0, calc(var(--_orb-r) * -0.45), 0) scale3d(0.62, 0.62, 1);
          opacity: 0.3;
        }
        50% {
          transform: translate3d(var(--_orb-r), 0, 0) scale3d(0.85, 0.85, 1);
          opacity: 0.65;
        }
        75% {
          transform: translate3d(0, calc(var(--_orb-r) * 0.45), 0) scale3d(1.08, 1.08, 1);
          opacity: 1;
        }
        100% {
          transform: translate3d(calc(var(--_orb-r) * -1), 0, 0) scale3d(0.82, 0.82, 1);
          opacity: 0.65;
        }
      }

      /* 5. Prism — Concentric counter-rotating diamonds + static core */
      .prism {
        width: var(--_size);
        height: var(--_size);
        display: block;
      }

      .prism-outer {
        transform-origin: 12px 12px;
        animation: t-prism-out 2.2s cubic-bezier(0.65, 0, 0.35, 1) infinite;
        will-change: transform, opacity;
      }

      .prism-inner {
        transform-origin: 12px 12px;
        animation: t-prism-in 2.2s cubic-bezier(0.65, 0, 0.35, 1) infinite;
        will-change: transform, opacity;
      }

      @keyframes t-prism-out {
        0% {
          transform: rotate(0deg) scale3d(1, 1, 1);
          opacity: 0.9;
        }
        50% {
          transform: rotate(45deg) scale3d(0.88, 0.88, 1);
          opacity: 0.45;
        }
        100% {
          transform: rotate(90deg) scale3d(1, 1, 1);
          opacity: 0.9;
        }
      }

      @keyframes t-prism-in {
        0% {
          transform: rotate(45deg) scale3d(0.82, 0.82, 1);
          opacity: 0.45;
        }
        50% {
          transform: rotate(0deg) scale3d(1.08, 1.08, 1);
          opacity: 1;
        }
        100% {
          transform: rotate(-45deg) scale3d(0.82, 0.82, 1);
          opacity: 0.45;
        }
      }

      /* 6. Stream — 3 prose-length streaming lines with sweeping crest */
      .stream {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: calc(var(--_gap) * 1.4);
        width: calc(var(--_size) * 1.35);
        height: var(--_size);
      }

      .st-line {
        height: var(--_line-h);
        border-radius: 999px;
        background-color: currentColor;
        transform-origin: left center;
        animation: t-stream-sweep 1.45s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
        animation-delay: calc(var(--i) * 170ms);
        will-change: transform, opacity;
      }

      .st-1 {
        width: 100%;
      }
      .st-2 {
        width: 76%;
      }
      .st-3 {
        width: 52%;
      }

      @keyframes t-stream-sweep {
        0%,
        100% {
          transform: scaleX(0.32);
          opacity: 0.18;
        }
        42% {
          transform: scaleX(1);
          opacity: 1;
        }
        76% {
          transform: scaleX(0.86);
          opacity: 0.34;
        }
      }

      /* ================================================================
         Precision Mechanical Suite
         ================================================================ */

      /* Variant: Silky Fluid Harmonic Matrix */
      .matrix {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        grid-template-rows: repeat(3, 1fr);
        gap: var(--_gap);
        width: var(--_size);
        height: var(--_size);
      }

      .cell {
        border-radius: 30%;
        background-color: currentColor;
        opacity: 0.14;
        transform: scale3d(0.62, 0.62, 1);
        animation: t-matrix-fluid 1.35s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
        animation-delay: calc(var(--d) * -120ms);
        will-change: opacity, transform;
      }

      @keyframes t-matrix-fluid {
        0%,
        100% {
          opacity: 0.14;
          transform: scale3d(0.62, 0.62, 1);
        }
        42% {
          opacity: 1;
          transform: scale3d(1, 1, 1);
        }
        76% {
          opacity: 0.28;
          transform: scale3d(0.74, 0.74, 1);
        }
      }

      /* Variant: Silky Fluid 4-Bar Acoustic Wave */
      .equalizer {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: var(--_bar-gap);
        height: var(--_size);
      }

      .bar {
        width: var(--_bar-w);
        height: 100%;
        border-radius: 999px;
        background-color: currentColor;
        transform-origin: center center;
        transform: scaleY(0.24);
        opacity: 0.28;
        animation: t-eq-silk 1.15s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
        animation-delay: calc(var(--i) * -160ms);
        will-change: transform, opacity;
      }

      @keyframes t-eq-silk {
        0%,
        100% {
          transform: scaleY(0.24);
          opacity: 0.28;
        }
        45% {
          transform: scaleY(var(--peak, 1));
          opacity: 1;
        }
        78% {
          transform: scaleY(calc(var(--peak, 1) * 0.44));
          opacity: 0.46;
        }
      }

      /* Variant: Geometric Diamond Aperture Morph */
      .diamond {
        position: relative;
        display: block;
        width: var(--_size);
        height: var(--_size);
        transform-origin: center center;
        animation: t-diamond-spin 1.6s cubic-bezier(0.65, 0, 0.35, 1) infinite;
        will-change: transform;
      }

      .node {
        position: absolute;
        width: 38%;
        height: 38%;
        border-radius: 26%;
        background-color: currentColor;
        will-change: transform, opacity;
      }

      .node-tl {
        top: 8%;
        left: 8%;
        animation: t-node-tl 1.6s cubic-bezier(0.65, 0, 0.35, 1) infinite;
      }

      .node-tr {
        top: 8%;
        right: 8%;
        animation: t-node-tr 1.6s cubic-bezier(0.65, 0, 0.35, 1) infinite;
      }

      .node-bl {
        bottom: 8%;
        left: 8%;
        animation: t-node-bl 1.6s cubic-bezier(0.65, 0, 0.35, 1) infinite;
      }

      .node-br {
        bottom: 8%;
        right: 8%;
        animation: t-node-br 1.6s cubic-bezier(0.65, 0, 0.35, 1) infinite;
      }

      @keyframes t-diamond-spin {
        0% {
          transform: rotate(0deg);
        }
        100% {
          transform: rotate(90deg);
        }
      }

      @keyframes t-node-tl {
        0%,
        100% {
          transform: translate3d(0, 0, 0) scale3d(1, 1, 1);
          opacity: 1;
        }
        50% {
          transform: translate3d(-16%, -16%, 0) scale3d(0.84, 0.84, 1);
          opacity: 1;
        }
      }

      @keyframes t-node-tr {
        0%,
        100% {
          transform: translate3d(0, 0, 0) scale3d(1, 1, 1);
          opacity: 1;
        }
        50% {
          transform: translate3d(16%, -16%, 0) scale3d(0.84, 0.84, 1);
          opacity: 0.45;
        }
      }

      @keyframes t-node-bl {
        0%,
        100% {
          transform: translate3d(0, 0, 0) scale3d(1, 1, 1);
          opacity: 1;
        }
        50% {
          transform: translate3d(-16%, 16%, 0) scale3d(0.84, 0.84, 1);
          opacity: 0.45;
        }
      }

      @keyframes t-node-br {
        0%,
        100% {
          transform: translate3d(0, 0, 0) scale3d(1, 1, 1);
          opacity: 1;
        }
        50% {
          transform: translate3d(16%, 16%, 0) scale3d(0.84, 0.84, 1);
          opacity: 1;
        }
      }

      /* Variant: Dual Crescent Aperture Shutter (Eclipse) */
      .eclipse {
        width: var(--_size);
        height: var(--_size);
        display: block;
      }

      .shutter {
        transform-origin: 12px 12px;
        animation: t-eclipse-spin 1.15s cubic-bezier(0.55, 0.12, 0.45, 0.88) infinite;
        will-change: transform;
      }

      @keyframes t-eclipse-spin {
        0% {
          transform: rotate(0deg) scale3d(1, 1, 1);
        }
        50% {
          transform: rotate(180deg) scale3d(0.93, 0.93, 1);
        }
        100% {
          transform: rotate(360deg) scale3d(1, 1, 1);
        }
      }

      /* Variant: Physics Newton's Cradle (Pendulum) */
      .pendulum {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 1.25px;
        padding: calc(var(--_bead) * 0.52) calc(var(--_bead) * 1.45) calc(var(--_bead) * 0.2);
      }

      .bead {
        width: var(--_bead);
        height: var(--_bead);
        border-radius: 50%;
        background-color: currentColor;
        will-change: transform;
      }

      .bead-l {
        animation: t-pendulum-l 1.2s infinite;
      }

      .bead-m {
        opacity: 0.78;
        animation: t-pendulum-mid 1.2s ease-out infinite;
      }

      .bead-r {
        animation: t-pendulum-r 1.2s infinite;
      }

      @keyframes t-pendulum-l {
        0% {
          transform: translate3d(0, 0, 0);
          animation-timing-function: cubic-bezier(0.22, 0.88, 0.42, 1);
        }
        25% {
          transform: translate3d(calc(var(--_bead) * -1.35), calc(var(--_bead) * -0.42), 0);
          animation-timing-function: cubic-bezier(0.58, 0, 0.85, 0.35);
        }
        50%,
        100% {
          transform: translate3d(0, 0, 0);
        }
      }

      @keyframes t-pendulum-r {
        0%,
        50% {
          transform: translate3d(0, 0, 0);
          animation-timing-function: cubic-bezier(0.22, 0.88, 0.42, 1);
        }
        75% {
          transform: translate3d(calc(var(--_bead) * 1.35), calc(var(--_bead) * -0.42), 0);
          animation-timing-function: cubic-bezier(0.58, 0, 0.85, 0.35);
        }
        100% {
          transform: translate3d(0, 0, 0);
        }
      }

      @keyframes t-pendulum-mid {
        0%,
        46%,
        54%,
        96%,
        100% {
          transform: translate3d(0, 0, 0);
        }
        2% {
          transform: translate3d(0.5px, 0, 0);
        }
        50% {
          transform: translate3d(-0.5px, 0, 0);
        }
      }

      /* Variant: Liquid Elastic Track (Ribbon) */
      .ribbon {
        position: relative;
        display: block;
        width: calc(var(--_size) * 1.55);
        height: var(--_ribbon-h);
        border-radius: 999px;
        background-color: color-mix(in oklch, currentColor 14%, transparent);
        overflow: hidden;
      }

      .slug {
        position: absolute;
        inset: 0 auto 0 0;
        width: 40%;
        height: 100%;
        border-radius: 999px;
        background-color: currentColor;
        transform-origin: left center;
        transform: translate3d(0%, 0, 0) scaleX(0.65);
        animation: t-ribbon-glide 1.35s cubic-bezier(0.65, 0.05, 0.36, 1) infinite;
        will-change: transform;
      }

      @keyframes t-ribbon-glide {
        0%,
        100% {
          transform: translate3d(0%, 0, 0) scaleX(0.65);
        }
        25% {
          transform: translate3d(62.5%, 0, 0) scaleX(1.25);
        }
        50% {
          transform: translate3d(185%, 0, 0) scaleX(0.65);
        }
        75% {
          transform: translate3d(62.5%, 0, 0) scaleX(1.25);
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .spark-main,
        .spark-sat,
        .tok-pill,
        .tok-cursor,
        .w-pill,
        .orb-a,
        .orb-b,
        .prism-outer,
        .prism-inner,
        .st-line,
        .cell,
        .bar,
        .diamond,
        .node-tl,
        .node-tr,
        .node-bl,
        .node-br,
        .shutter,
        .bead-l,
        .bead-m,
        .bead-r,
        .slug {
          animation-duration: 3s;
        }
      }
    `
    ];
  }
  renderVisual() {
    switch (this.variant) {
      case "spark":
        return a`
          <svg class="spark" part="ring" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path
              class="spark-main"
              d="M12 2.2C12.8 8.4 15.6 11.2 21.8 12C15.6 12.8 12.8 15.6 12 21.8C11.2 15.6 8.4 12.8 2.2 12C8.4 11.2 11.2 8.4 12 2.2Z"
            />
            <circle class="spark-sat" cx="18.6" cy="5.4" r="1.45" />
          </svg>
        `;
      case "token":
        return a`
          <span class="token" part="ring" aria-hidden="true">
            <span class="tok-pill tok-1"></span>
            <span class="tok-pill tok-2"></span>
            <span class="tok-pill tok-3"></span>
            <span class="tok-cursor"></span>
          </span>
        `;
      case "wave":
        return a`
          <span class="wave" part="ring" aria-hidden="true">
            <span class="w-pill" style="--i: 0"></span>
            <span class="w-pill" style="--i: 1"></span>
            <span class="w-pill" style="--i: 2"></span>
          </span>
        `;
      case "orbit":
        return a`
          <span class="orbit" part="ring" aria-hidden="true">
            <span class="orb-a"></span>
            <span class="orb-b"></span>
          </span>
        `;
      case "prism":
        return a`
          <svg class="prism" part="ring" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect
              class="prism-outer"
              x="5.6"
              y="5.6"
              width="12.8"
              height="12.8"
              rx="1.6"
              stroke="currentColor"
              stroke-width="1.55"
            />
            <rect
              class="prism-inner"
              x="7.4"
              y="7.4"
              width="9.2"
              height="9.2"
              rx="1.2"
              stroke="currentColor"
              stroke-width="1.4"
            />
            <circle cx="12" cy="12" r="1.6" fill="currentColor" />
          </svg>
        `;
      case "stream":
        return a`
          <span class="stream" part="ring" aria-hidden="true">
            <span class="st-line st-1" style="--i: 0"></span>
            <span class="st-line st-2" style="--i: 1"></span>
            <span class="st-line st-3" style="--i: 2"></span>
          </span>
        `;
      case "equalizer":
        return a`
          <span class="equalizer" part="ring" aria-hidden="true">
            <span class="bar" style="--i: 0; --peak: 0.72"></span>
            <span class="bar" style="--i: 1; --peak: 1"></span>
            <span class="bar" style="--i: 2; --peak: 0.92"></span>
            <span class="bar" style="--i: 3; --peak: 0.68"></span>
          </span>
        `;
      case "diamond":
        return a`
          <span class="diamond" part="ring" aria-hidden="true">
            <span class="node node-tl"></span>
            <span class="node node-tr"></span>
            <span class="node node-bl"></span>
            <span class="node node-br"></span>
          </span>
        `;
      case "eclipse":
        return a`
          <svg class="eclipse" part="ring" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle
              cx="12"
              cy="12"
              r="8.8"
              stroke="currentColor"
              stroke-width="1.35"
              stroke-opacity="0.12"
            />
            <g class="shutter">
              <path
                d="M 5.26 6.34 A 8.8 8.8 0 0 1 18.74 6.34"
                stroke="currentColor"
                stroke-width="2.1"
                stroke-linecap="round"
              />
              <path
                d="M 18.74 17.66 A 8.8 8.8 0 0 1 5.26 17.66"
                stroke="currentColor"
                stroke-width="2.1"
                stroke-linecap="round"
              />
            </g>
          </svg>
        `;
      case "pendulum":
        return a`
          <span class="pendulum" part="ring" aria-hidden="true">
            <span class="bead bead-l"></span>
            <span class="bead bead-m"></span>
            <span class="bead bead-m"></span>
            <span class="bead bead-r"></span>
          </span>
        `;
      case "ribbon":
        return a`
          <span class="ribbon" part="ring" aria-hidden="true">
            <span class="slug"></span>
          </span>
        `;
      default:
        return a`
          <span class="matrix" part="ring" aria-hidden="true">
            <span class="cell" style="--d: 0"></span>
            <span class="cell" style="--d: 1"></span>
            <span class="cell" style="--d: 2"></span>
            <span class="cell" style="--d: 1"></span>
            <span class="cell" style="--d: 2"></span>
            <span class="cell" style="--d: 3"></span>
            <span class="cell" style="--d: 2"></span>
            <span class="cell" style="--d: 3"></span>
            <span class="cell" style="--d: 4"></span>
          </span>
        `;
    }
  }
  render() {
    return a`
      ${this.renderVisual()}
      <span class="sr-only">${this.label}</span>
    `;
  }
}
i([
  s({ type: String, reflect: !0 })
], n.prototype, "size");
i([
  s({ type: String, reflect: !0 })
], n.prototype, "variant");
i([
  s({ type: String })
], n.prototype, "label");
export {
  n as TSpinner
};

import { LitElement as u, css as g, nothing as d, html as i } from "lit";
import { property as o, state as h } from "lit/decorators.js";
import { sharedStyles as f } from "../../styles/shared.js";
var m = Object.defineProperty, a = (r, t, e, l) => {
  for (var n = void 0, c = r.length - 1, p; c >= 0; c--)
    (p = r[c]) && (n = p(t, e, n) || n);
  return n && m(t, e, n), n;
};
const x = 6;
function b(r) {
  let t = 0;
  for (let e = 0; e < r.length; e++)
    t = t * 31 + r.charCodeAt(e) | 0;
  return Math.abs(t) % x;
}
function v(r) {
  const t = r.trim();
  if (!t) return "";
  const e = t.split(/\s+/).filter(Boolean);
  return e.length >= 2 ? `${e[0][0] ?? ""}${e[e.length - 1][0] ?? ""}`.toUpperCase() : /[\u3040-\u30ff\u3400-\u9fff]/.test(t) ? t.length >= 3 ? t.slice(-2) : t : t.slice(0, 2).toUpperCase();
}
class s extends u {
  constructor() {
    super(...arguments), this.src = "", this.alt = "", this.name = "", this.size = "md", this.shape = "circle", this.status = "", this.ring = !1, this.imgFailed = !1, this.imgLoaded = !1;
  }
  updated(t) {
    t.has("src") && (this.imgFailed = !1, this.imgLoaded = !1);
  }
  static {
    this.styles = [
      f,
      g`
      :host {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        vertical-align: middle;
        flex-shrink: 0;
        user-select: none;
        --_size: 34px;
        --_font: 12px;
        --_radius: 9999px;
        --_dot: 8px;
        --_dot-pos: 0px;
      }

      :host([size='xs']) {
        --_size: 22px;
        --_font: 9px;
        --_dot: 6px;
      }
      :host([size='sm']) {
        --_size: 28px;
        --_font: 10.5px;
        --_dot: 7px;
      }
      :host([size='md']) {
        --_size: 34px;
        --_font: 12px;
        --_dot: 8px;
      }
      :host([size='lg']) {
        --_size: 42px;
        --_font: 14px;
        --_dot: 9px;
      }
      :host([size='xl']) {
        --_size: 54px;
        --_font: 17px;
        --_dot: 10px;
      }

      :host([shape='rounded']) {
        --_radius: var(--t-radius-md);
        --_dot-pos: -2px;
      }
      :host([shape='rounded'][size='xs']) {
        --_radius: var(--t-radius-xs);
      }
      :host([shape='rounded'][size='xl']) {
        --_radius: var(--t-radius-lg);
      }

      :host([ring]) {
        --t-avatar-ring: 0 0 0 1.5px var(--t-bg-surface), 0 0 0 3px var(--t-accent);
      }

      .frame {
        position: relative;
        width: var(--_size);
        height: var(--_size);
        border-radius: var(--_radius);
        overflow: hidden;
        display: inline-grid;
        place-items: center;
        font-size: var(--_font);
        font-weight: 600;
        letter-spacing: -0.02em;
        line-height: 1;
        background-color: var(--t-bg-sunken);
        color: var(--t-fg-muted);
        box-shadow:
          inset 0 0 0 1px var(--t-hairline-control),
          var(--t-avatar-ring, 0 0 0 0 transparent);
      }

      /* 6 solid opaque matte mineral tones (zero gloss, zero candy pastels) */
      .frame[data-tone='0'] {
        background-color: light-dark(#EFEFF3, #25252D);
        color: light-dark(#27272E, #E8E8F0);
      }
      .frame[data-tone='1'] {
        background-color: light-dark(#E7ECF2, #202630);
        color: light-dark(#1F2937, #DFE6F2);
      }
      .frame[data-tone='2'] {
        background-color: light-dark(#E8EFEA, #1F2823);
        color: light-dark(#1F3126, #DDECE3);
      }
      .frame[data-tone='3'] {
        background-color: light-dark(#F1ECE3, #2B2720);
        color: light-dark(#3A3122, #EDE6D9);
      }
      .frame[data-tone='4'] {
        background-color: light-dark(#F2E9E9, #2C2224);
        color: light-dark(#3F2426, #F0E0E2);
      }
      .frame[data-tone='5'] {
        background-color: light-dark(#ECEAF2, #262430);
        color: light-dark(#2E2840, #E5E2F2);
      }

      .silhouette {
        width: 56%;
        height: 56%;
      }

      img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 0;
        transition: opacity 180ms var(--t-ease-out);
      }

      img[data-loaded] {
        opacity: 1;
      }

      /* Clean 1px inner edge over loaded photo (zero top white gloss) */
      .frame[data-has-img]::after {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
        pointer-events: none;
        box-shadow: inset 0 0 0 1px light-dark(rgba(17, 17, 19, 0.1), rgba(255, 255, 255, 0.12));
      }

      /* Pure flat matte architectural status discs + sharp concentric breathing rings */
      .status {
        position: absolute;
        right: var(--_dot-pos);
        bottom: var(--_dot-pos);
        width: var(--_dot);
        height: var(--_dot);
        border-radius: 9999px;
        display: inline-grid;
        place-items: center;
        box-shadow: 0 0 0 2px var(--t-bg-surface);
        background-color: var(--t-fg-muted);
        z-index: 1;
      }

      .status svg {
        width: 100%;
        height: 100%;
        display: block;
      }

      .status[data-status='online'] {
        background-color: light-dark(#16A34A, #22C55E);
      }

      .status[data-status='online']::before {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
        pointer-events: none;
        z-index: -1;
        background-color: color-mix(in oklch, light-dark(#16A34A, #22C55E) 26%, transparent);
        animation: t-presence-seat 3s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
      }

      .status[data-status='online']::after {
        content: '';
        position: absolute;
        inset: -0.5px;
        border-radius: inherit;
        border: 1px solid color-mix(in oklch, light-dark(#16A34A, #22C55E) 56%, transparent);
        background: transparent;
        pointer-events: none;
        animation: t-presence-sonar 3s cubic-bezier(0.22, 1, 0.36, 1) infinite;
      }

      .status[data-status='busy'] {
        background-color: light-dark(#DC2626, #EF4444);
      }

      .status[data-status='away'] {
        background-color: light-dark(#D97706, #F59E0B);
      }

      .status[data-status='offline'] {
        background-color: var(--t-bg-surface);
        box-shadow:
          inset 0 0 0 1.75px var(--t-fg-muted),
          0 0 0 2px var(--t-bg-surface);
      }

      @keyframes t-presence-seat {
        0%,
        100% {
          transform: scale3d(1.2, 1.2, 1);
          opacity: 0.82;
        }
        46% {
          transform: scale3d(1.9, 1.9, 1);
          opacity: 0.24;
        }
      }

      @keyframes t-presence-sonar {
        0% {
          transform: scale3d(1, 1, 1);
          opacity: 0;
        }
        16% {
          opacity: 0.62;
        }
        68%,
        100% {
          transform: scale3d(2.3, 2.3, 1);
          opacity: 0;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .status[data-status='online']::before,
        .status[data-status='online']::after {
          animation: none;
          display: none;
        }
      }
    `
    ];
  }
  render() {
    const t = !!this.src && !this.imgFailed, e = v(this.name || this.alt), l = e ? b(this.name || this.alt || "t") : d;
    return i`
      <span
        class="frame"
        part="base"
        data-tone=${l}
        ?data-has-img=${t && this.imgLoaded}
        role="img"
        aria-label=${this.alt || this.name || "Avatar"}
      >
        ${e ? i`<span aria-hidden="true">${e}</span>` : i`
              <svg class="silhouette" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="8.4" r="3.6" />
                <path d="M5.4 19.6c0-3.3 2.95-5.3 6.6-5.3s6.6 2 6.6 5.3" />
              </svg>
            `}
        ${t ? i`
              <img
                src=${this.src}
                alt=${this.alt || this.name}
                ?data-loaded=${this.imgLoaded}
                @load=${() => {
      this.imgLoaded = !0;
    }}
                @error=${() => {
      this.imgFailed = !0;
    }}
              />
            ` : d}
      </span>
      ${this.status ? i`
            <span class="status" part="status" data-status=${this.status} aria-hidden="true">
              ${this.status === "busy" ? i`
                    <svg viewBox="0 0 12 12" fill="none">
                      <rect x="2.5" y="5" width="7" height="2" rx="1" fill="var(--t-bg-surface)" />
                    </svg>
                  ` : this.status === "away" ? i`
                      <svg viewBox="0 0 12 12" fill="none">
                        <circle cx="8.2" cy="3.8" r="3.4" fill="var(--t-bg-surface)" />
                      </svg>
                    ` : d}
            </span>
          ` : d}
    `;
  }
}
a([
  o({ type: String })
], s.prototype, "src");
a([
  o({ type: String })
], s.prototype, "alt");
a([
  o({ type: String })
], s.prototype, "name");
a([
  o({ type: String, reflect: !0 })
], s.prototype, "size");
a([
  o({ type: String, reflect: !0 })
], s.prototype, "shape");
a([
  o({ type: String, reflect: !0 })
], s.prototype, "status");
a([
  o({ type: Boolean, reflect: !0 })
], s.prototype, "ring");
a([
  h()
], s.prototype, "imgFailed");
a([
  h()
], s.prototype, "imgLoaded");
export {
  s as TAvatar
};

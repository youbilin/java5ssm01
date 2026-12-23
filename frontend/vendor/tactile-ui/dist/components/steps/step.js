import { LitElement as u, css as g, html as a, nothing as h } from "lit";
import { property as o, query as m } from "lit/decorators.js";
import { SpringController as f } from "../../controllers/spring-controller.js";
import { sharedStyles as v } from "../../styles/shared.js";
var x = Object.defineProperty, n = (c, t, e, l) => {
  for (var i = void 0, p = c.length - 1, d; p >= 0; p--)
    (d = c[p]) && (i = d(t, e, i) || i);
  return i && x(t, e, i), i;
};
const r = class s extends u {
  constructor() {
    super(...arguments), this.label = "", this.description = "", this.index = 0, this.status = "upcoming", this.orientation = "horizontal", this.interactive = !1, this.springs = new f(this), this.initialized = !1, this.pressed = !1, this.paintFill = (t) => {
      if (!this.fillEl) return;
      const e = Math.max(0, t);
      this.fillEl.style.transform = this.orientation === "vertical" ? `scaleY(${e.toFixed(4)})` : `scaleX(${e.toFixed(4)})`;
    }, this.paintCheck = (t) => {
      const e = this.renderRoot.querySelector(".check-path");
      if (!e) return;
      const l = Math.max(0, Math.min(1, t));
      e.style.strokeDashoffset = ((1 - l) * 20).toFixed(2), e.style.opacity = String(Math.min(1, l * 1.8));
    }, this.handlePointerDown = (t) => {
      !this.interactive || t.button !== 0 || (this.pressed = !0, this.markerSpring?.setParams(s.MARKER_PRESS), this.markerSpring?.set(0.88), this.markerSpring?.step(1 / 120));
    }, this.handlePointerRelease = () => {
      this.pressed && (this.pressed = !1, this.markerSpring?.setParams(s.MARKER_POP), this.markerSpring?.set(1));
    }, this.handleSelect = () => {
      this.dispatchEvent(
        new CustomEvent("t-step-select", {
          detail: { index: this.index },
          bubbles: !0,
          composed: !0
        })
      );
    };
  }
  static {
    this.MARKER_POP = { stiffness: 380, damping: 16, mass: 1, precision: 1e-3 };
  }
  static {
    this.MARKER_PRESS = { stiffness: 900, damping: 36, mass: 1, precision: 1e-3 };
  }
  static {
    this.FILL_SPRING = { stiffness: 250, damping: 19, mass: 1, precision: 2e-3 };
  }
  static {
    this.CHECK_SPRING = { stiffness: 380, damping: 22, mass: 1, precision: 2e-3 };
  }
  static {
    this.styles = [
      v,
      g`
      :host {
        position: relative;
        display: block;
        min-width: 0;
      }

      .row {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .head {
        appearance: none;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        padding: 2px;
        margin: -2px;
        border: 0;
        border-radius: var(--t-radius-sm);
        background: transparent;
        font: inherit;
        color: inherit;
        text-align: left;
        outline: none;
      }

      button.head {
        cursor: pointer;
      }

      button.head:focus-visible {
        box-shadow: var(--t-focus-ring);
        outline: none;
      }

      .marker {
        display: inline-grid;
        place-items: center;
        width: 24px;
        height: 24px;
        border-radius: 9999px;
        font: 600 var(--t-text-xs) / 1 var(--t-font-sans);
        font-variant-numeric: tabular-nums;
        flex-shrink: 0;
        background-color: var(--t-bg-sunken);
        box-shadow: inset 0 0 0 1px var(--t-hairline);
        color: var(--t-fg-muted);
        will-change: transform;
        transition:
          background-color 180ms var(--t-ease-out),
          box-shadow 180ms var(--t-ease-out),
          color 180ms var(--t-ease-out);
      }

      :host([status='upcoming']) button.head:hover .marker {
        background-color: var(--t-bg-elevated);
        box-shadow: inset 0 0 0 1px var(--t-hairline-strong);
        color: var(--t-fg-primary);
      }

      :host([status='complete']) button.head:hover .marker {
        box-shadow:
          inset 0 0 0 1px var(--t-accent),
          0 1px 0 var(--t-btn-sec-lip);
      }

      :host([status='current']) .marker {
        background-color: var(--t-btn-pri-bg);
        box-shadow: var(--t-btn-pri-shadow);
        color: var(--t-accent-fg);
        font-weight: 600;
      }

      :host([status='complete']) .marker {
        background-color: var(--t-bg-elevated);
        box-shadow:
          inset 0 0 0 1px var(--t-hairline-strong),
          0 1px 0 var(--t-btn-sec-lip);
        color: var(--t-accent);
      }

      .check-path {
        stroke-dasharray: 20;
        stroke-dashoffset: 0;
      }

      .copy {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
      }

      .label {
        font-size: var(--t-text-sm);
        font-weight: 500;
        line-height: 1.25;
        color: var(--t-fg-secondary);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      :host([status='current']) .label,
      :host([status='complete']) .label {
        color: var(--t-fg-primary);
      }

      :host([status='current']) .label {
        font-weight: 600;
      }

      .desc {
        font-size: var(--t-text-xs);
        color: var(--t-fg-muted);
        line-height: 1.4;
      }

      .desc-below {
        padding: 4px 0 0 32px;
      }

      .connector {
        position: relative;
        flex: 1;
        min-width: 24px;
        height: 1px;
        margin-right: 10px;
        background-color: var(--t-hairline-control);
        overflow: hidden;
      }

      .fill {
        position: absolute;
        inset: 0;
        background-color: var(--t-accent);
        transform-origin: left center;
        transform: scaleX(0);
        will-change: transform;
      }

      :host([data-last]) .connector {
        display: none;
      }

      :host([data-last]) {
        flex: 0 0 auto;
      }

      :host([orientation='vertical']) {
        padding-bottom: 18px;
      }

      :host([orientation='vertical'][data-last]) {
        padding-bottom: 0;
      }

      :host([orientation='vertical']) .row {
        align-items: flex-start;
      }

      :host([orientation='vertical']) .head {
        align-items: flex-start;
      }

      :host([orientation='vertical']) .label {
        padding-top: 3px;
        white-space: normal;
      }

      :host([orientation='vertical']) .connector {
        position: absolute;
        left: 11.5px;
        top: 30px;
        bottom: 2px;
        width: 1px;
        height: auto;
        min-width: 0;
        margin: 0;
      }

      :host([orientation='vertical']) .fill {
        transform-origin: center top;
        transform: scaleY(0);
      }
    `
    ];
  }
  firstUpdated() {
    this.markerSpring = this.springs.create(1, "tactile", (t) => {
      if (!this.markerEl) return;
      const e = Math.max(0.78, t);
      this.markerEl.style.transform = `scale3d(${e.toFixed(4)}, ${e.toFixed(4)}, 1)`;
    }), this.markerSpring.setParams(s.MARKER_POP), this.fillSpring = this.springs.create(
      this.status === "complete" ? 1 : 0,
      "glide",
      this.paintFill
    ), this.fillSpring.setParams(s.FILL_SPRING), this.checkSpring = this.springs.create(
      this.status === "complete" ? 1 : 0,
      "tactile",
      this.paintCheck
    ), this.checkSpring.setParams(s.CHECK_SPRING), this.initialized = !0, this.markerSpring.jump(1), this.fillSpring.jump(this.status === "complete" ? 1 : 0), this.checkSpring.jump(this.status === "complete" ? 1 : 0);
  }
  updated(t) {
    this.initialized && (t.has("orientation") && this.fillSpring && this.paintFill(this.fillSpring.value), t.has("status") && (this.fillSpring?.set(this.status === "complete" ? 1 : 0), this.status === "current" ? (this.markerSpring?.setParams(s.MARKER_POP), this.markerSpring?.set(1, 5.2), this.markerSpring?.step(1 / 120)) : this.status === "complete" ? (this.markerSpring?.setParams(s.MARKER_POP), this.markerSpring?.set(1, 3.8), this.markerSpring?.step(1 / 120), this.checkSpring?.jump(0), this.checkSpring?.set(1)) : (this.markerSpring?.setParams(s.MARKER_POP), this.markerSpring?.set(1, -2))));
  }
  render() {
    const t = this.status === "current", e = this.orientation === "vertical", l = this.status === "complete" ? a`
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path class="check-path" d="M2.5 7.4L5.6 10.4L11.5 3.8" />
            </svg>
          ` : this.index + 1, i = a`
      <span class="marker" part="marker">${l}</span>
      <span class="copy">
        <span class="label" part="label">${this.label || a`<slot></slot>`}</span>
        ${e && this.description ? a`<span class="desc">${this.description}</span>` : h}
      </span>
    `, p = this.interactive ? a`
          <button
            type="button"
            class="head"
            part="head"
            aria-current=${t ? "step" : h}
            @pointerdown=${this.handlePointerDown}
            @pointerup=${this.handlePointerRelease}
            @pointercancel=${this.handlePointerRelease}
            @pointerleave=${this.handlePointerRelease}
            @click=${this.handleSelect}
          >${i}</button>
        ` : a`
          <div class="head" part="head" aria-current=${t ? "step" : h}>
            ${i}
          </div>
        `;
    return a`
      <div class="row">
        ${p}
        <span class="connector" part="connector" aria-hidden="true">
          <span class="fill"></span>
        </span>
      </div>
      ${!e && this.description ? a`<div class="desc desc-below">${this.description}</div>` : h}
    `;
  }
};
n([
  o({ type: String })
], r.prototype, "label");
n([
  o({ type: String })
], r.prototype, "description");
n([
  o({ type: Number })
], r.prototype, "index");
n([
  o({ type: String, reflect: !0 })
], r.prototype, "status");
n([
  o({ type: String, reflect: !0 })
], r.prototype, "orientation");
n([
  o({ type: Boolean })
], r.prototype, "interactive");
n([
  m(".marker")
], r.prototype, "markerEl");
n([
  m(".fill")
], r.prototype, "fillEl");
let y = r;
export {
  y as TStep
};

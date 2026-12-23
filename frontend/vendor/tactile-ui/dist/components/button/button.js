import { LitElement as p, css as h, html as u } from "lit";
import { property as o, query as b } from "lit/decorators.js";
import { SpringController as g } from "../../controllers/spring-controller.js";
import { sharedStyles as v } from "../../styles/shared.js";
var x = Object.defineProperty, a = (l, t, r, i) => {
  for (var e = void 0, n = l.length - 1, d; n >= 0; n--)
    (d = l[n]) && (e = d(t, r, e) || e);
  return e && x(t, r, e), e;
};
class s extends p {
  constructor() {
    super(), this.springs = new g(this), this.prevWidth = 0, this.variant = "secondary", this.size = "md", this.type = "button", this.disabled = !1, this.loading = !1, this.status = "idle", this.loadingLabel = "Loading", this.successLabel = "Done", this.pill = !1, this.icon = !1, this.block = !1, this.prevStatus = "idle", this.handleClick = (t) => {
      if (this.disabled || this.effectiveStatus !== "idle") {
        t.preventDefault(), t.stopImmediatePropagation();
        return;
      }
      this.type === "submit" ? this.internals.form?.requestSubmit() : this.type === "reset" && this.internals.form?.reset();
    }, this.internals = this.attachInternals();
  }
  static {
    this.formAssociated = !0;
  }
  static {
    this.shadowRootOptions = {
      ...p.shadowRootOptions,
      delegatesFocus: !0
    };
  }
  get effectiveStatus() {
    return this.status !== "idle" ? this.status : this.loading ? "loading" : "idle";
  }
  static {
    this.styles = [
      v,
      h`
      :host {
        display: inline-block;
        vertical-align: middle;
        -webkit-tap-highlight-color: transparent;
      }

      :host([block]) {
        display: block;
        width: 100%;
      }

      button {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: var(--t-button-height, var(--t-control-h-md));
        padding: 0 var(--t-button-px, var(--t-control-px-md));
        margin: 0;
        border: 0;
        border-radius: var(--t-button-radius, var(--t-radius-md));
        font-family: inherit;
        font-size: var(--t-text-sm);
        font-weight: 500;
        line-height: 1;
        letter-spacing: var(--t-tracking-normal);
        white-space: nowrap;
        user-select: none;
        cursor: pointer;
        outline: none;
        will-change: transform;
        transform: translate3d(0, 0, 0) scale3d(1, 1, 1);
        transition:
          transform 95ms cubic-bezier(0.22, 1, 0.36, 1),
          background-color 80ms var(--t-ease-out),
          color 80ms var(--t-ease-out),
          box-shadow 45ms var(--t-ease-out),
          opacity var(--t-dur-fast) var(--t-ease-out);
      }

      /* Invisible expanded touch target on compact small buttons */
      :host([size='sm']) button::after {
        content: '';
        position: absolute;
        inset: -5px -4px;
      }

      :host([size='sm']) button {
        height: var(--t-control-h-sm);
        padding: 0 var(--t-control-px-sm);
        font-size: var(--t-text-xs);
        border-radius: var(--t-button-radius, var(--t-radius-sm));
      }

      :host([size='lg']) button {
        height: var(--t-control-h-lg);
        padding: 0 var(--t-control-px-lg);
        font-size: var(--t-text-md);
        border-radius: var(--t-button-radius, var(--t-radius-lg));
      }

      :host([icon]) button {
        width: var(--t-button-height, var(--t-control-h-md));
        padding: 0;
      }

      :host([icon][size='sm']) button {
        width: var(--t-control-h-sm);
        padding: 0;
      }

      :host([icon][size='lg']) button {
        width: var(--t-control-h-lg);
        padding: 0;
      }

      /* Sculpted 3D Tactile Capsule Buttons (zero blur, pure machined dome) */
      :host([pill]) button {
        border-radius: var(--t-radius-pill);
        transition:
          transform 210ms cubic-bezier(0.34, 1.56, 0.64, 1),
          background-color 90ms var(--t-ease-out),
          color 90ms var(--t-ease-out),
          box-shadow 140ms var(--t-ease-out),
          opacity var(--t-dur-fast) var(--t-ease-out);
      }

      :host([pill]:not([icon])) button {
        padding: 0 calc(var(--t-button-px, var(--t-control-px-md)) + 6px);
      }

      :host([pill][size='sm']:not([icon])) button {
        padding: 0 calc(var(--t-control-px-sm) + 4px);
      }

      :host([pill][size='lg']:not([icon])) button {
        padding: 0 calc(var(--t-control-px-lg) + 7px);
      }

      :host([pill][variant='primary']) button {
        background-image: linear-gradient(
          180deg,
          light-dark(rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0.45)) 0%,
          transparent 52%,
          light-dark(rgba(0, 0, 0, 0.16), rgba(0, 0, 0, 0.08)) 100%
        );
        box-shadow:
          inset 0 1px 0 light-dark(rgba(255, 255, 255, 0.28), rgba(255, 255, 255, 0.95)),
          inset 0 -1px 0 light-dark(rgba(0, 0, 0, 0.34), rgba(0, 0, 0, 0.18)),
          0 0 0 1px var(--t-btn-pri-edge),
          0 2px 5px -1px light-dark(rgba(17, 17, 19, 0.28), rgba(0, 0, 0, 0.52)),
          0 1px 0 light-dark(rgba(0, 0, 0, 0.26), rgba(0, 0, 0, 0.48));
      }

      :host([pill][variant='primary']) button:hover:not(:disabled):not([data-status='loading']):not([data-status='success']) {
        transform: translate3d(0, -0.5px, 0);
        box-shadow:
          inset 0 1px 0 light-dark(rgba(255, 255, 255, 0.34), rgba(255, 255, 255, 1)),
          inset 0 -1px 0 light-dark(rgba(0, 0, 0, 0.36), rgba(0, 0, 0, 0.2)),
          0 0 0 1px var(--t-btn-pri-edge),
          0 4px 10px -2px light-dark(rgba(17, 17, 19, 0.34), rgba(0, 0, 0, 0.62)),
          0 1.5px 0 light-dark(rgba(0, 0, 0, 0.28), rgba(0, 0, 0, 0.52));
      }

      :host([pill][variant='primary']) button:active:not(:disabled):not([data-status='loading']):not([data-status='success']) {
        transform: translate3d(0, 1px, 0) scale3d(0.975, 0.975, 1);
        box-shadow:
          inset 0 1.5px 2px light-dark(rgba(0, 0, 0, 0.34), rgba(0, 0, 0, 0.2)),
          0 0 0 1px var(--t-btn-pri-edge);
      }

      :host([pill][variant='secondary']) button,
      :host([pill]:not([variant])) button {
        background-image: linear-gradient(
          180deg,
          light-dark(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.06)) 0%,
          transparent 55%,
          light-dark(rgba(17, 17, 19, 0.045), rgba(0, 0, 0, 0.14)) 100%
        );
        box-shadow:
          inset 0 1px 0 light-dark(rgba(255, 255, 255, 1), rgba(255, 255, 255, 0.1)),
          inset 0 -1px 0 light-dark(rgba(17, 17, 19, 0.08), rgba(0, 0, 0, 0.3)),
          0 0 0 1px var(--t-hairline-control),
          0 2px 4px -1px light-dark(rgba(17, 17, 19, 0.08), rgba(0, 0, 0, 0.42)),
          0 1px 0 var(--t-btn-sec-lip);
      }

      :host([pill][variant='secondary']) button:hover:not(:disabled):not([data-status='loading']):not([data-status='success']),
      :host([pill]:not([variant])) button:hover:not(:disabled):not([data-status='loading']):not([data-status='success']) {
        transform: translate3d(0, -0.5px, 0);
        box-shadow:
          inset 0 1px 0 light-dark(rgba(255, 255, 255, 1), rgba(255, 255, 255, 0.12)),
          inset 0 -1px 0 light-dark(rgba(17, 17, 19, 0.1), rgba(0, 0, 0, 0.34)),
          0 0 0 1px var(--t-hairline-strong),
          0 4px 9px -2px light-dark(rgba(17, 17, 19, 0.12), rgba(0, 0, 0, 0.52)),
          0 1.5px 0 var(--t-btn-sec-lip);
      }

      :host([pill][variant='secondary']) button:active:not(:disabled):not([data-status='loading']):not([data-status='success']),
      :host([pill]:not([variant])) button:active:not(:disabled):not([data-status='loading']):not([data-status='success']) {
        transform: translate3d(0, 1px, 0) scale3d(0.975, 0.975, 1);
        box-shadow:
          inset 0 1.5px 2px light-dark(rgba(17, 17, 19, 0.1), rgba(0, 0, 0, 0.35)),
          0 0 0 1px var(--t-hairline-control);
      }

      :host([pill][variant='danger']) button {
        background-image: linear-gradient(
          180deg,
          rgba(255, 255, 255, 0.18) 0%,
          transparent 52%,
          rgba(0, 0, 0, 0.16) 100%
        );
        box-shadow:
          inset 0 1px 0 rgba(255, 255, 255, 0.28),
          inset 0 -1px 0 rgba(0, 0, 0, 0.26),
          0 0 0 1px var(--t-danger-edge),
          0 2px 5px -1px color-mix(in oklch, var(--t-danger) 38%, transparent),
          0 1px 0 rgba(0, 0, 0, 0.24);
      }

      :host([pill][variant='danger']) button:hover:not(:disabled):not([data-status='loading']):not([data-status='success']) {
        transform: translate3d(0, -0.5px, 0);
        box-shadow:
          inset 0 1px 0 rgba(255, 255, 255, 0.32),
          inset 0 -1px 0 rgba(0, 0, 0, 0.3),
          0 0 0 1px var(--t-danger-edge),
          0 4px 10px -2px color-mix(in oklch, var(--t-danger) 46%, transparent),
          0 1.5px 0 rgba(0, 0, 0, 0.28);
      }

      :host([pill][variant='danger']) button:active:not(:disabled):not([data-status='loading']):not([data-status='success']) {
        transform: translate3d(0, 1px, 0) scale3d(0.975, 0.975, 1);
        box-shadow:
          inset 0 1.5px 2px rgba(0, 0, 0, 0.28),
          0 0 0 1px var(--t-danger-edge);
      }

      ::slotted([slot='prefix']),
      ::slotted([slot='suffix']) {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      ::slotted(svg) {
        width: 14px;
        height: 14px;
        flex-shrink: 0;
      }

      :host([size='sm']) ::slotted(svg) {
        width: 13px;
        height: 13px;
      }

      :host([size='lg']) ::slotted(svg) {
        width: 15px;
        height: 15px;
      }

      /* Primary: clean architectural fill + delicate 1px bottom keyline */
      :host([variant='primary']) button {
        color: var(--t-button-fg, var(--t-accent-fg));
        background-color: var(--t-button-bg, var(--t-btn-pri-bg));
        box-shadow: var(--t-btn-pri-shadow);
      }

      :host([variant='primary']) button:hover:not(:disabled):not([data-status='loading']):not([data-status='success']) {
        background-color: var(--t-btn-pri-bg-hover);
      }

      :host([variant='primary']) button:active:not(:disabled):not([data-status='loading']):not([data-status='success']) {
        background-color: var(--t-btn-pri-bg-active);
        box-shadow: var(--t-btn-pri-shadow-down);
      }

      /* Secondary: clean surface + crisp 1px keyline */
      :host([variant='secondary']) button,
      :host(:not([variant])) button {
        color: var(--t-button-fg, var(--t-fg-primary));
        background-color: var(--t-button-bg, var(--t-btn-sec-bg));
        box-shadow: var(--t-shadow-control);
      }

      :host([variant='secondary']) button:hover:not(:disabled):not([data-status='loading']):not([data-status='success']),
      :host(:not([variant])) button:hover:not(:disabled):not([data-status='loading']):not([data-status='success']) {
        background-color: var(--t-btn-sec-bg-hover);
        box-shadow: var(--t-shadow-control-hover);
      }

      :host([variant='secondary']) button:active:not(:disabled):not([data-status='loading']):not([data-status='success']),
      :host(:not([variant])) button:active:not(:disabled):not([data-status='loading']):not([data-status='success']) {
        background-color: var(--t-btn-sec-bg-active);
        box-shadow: var(--t-shadow-control-down);
      }

      /* Ghost */
      :host([variant='ghost']) button {
        color: var(--t-button-fg, var(--t-fg-secondary));
        background-color: transparent;
        box-shadow: none;
      }

      :host([variant='ghost']) button:hover:not(:disabled):not([data-status='loading']):not([data-status='success']) {
        color: var(--t-fg-primary);
        background-color: var(--t-hover-fill);
      }

      :host([variant='ghost']) button:active:not(:disabled):not([data-status='loading']):not([data-status='success']) {
        color: var(--t-fg-primary);
        background-color: var(--t-active-fill);
      }

      /* Danger — unified tokenized 1px crisp keyline */
      :host([variant='danger']) button {
        color: var(--t-danger-fg);
        background-color: var(--t-danger-bg);
        box-shadow: var(--t-danger-shadow);
      }

      :host([variant='danger']) button:hover:not(:disabled):not([data-status='loading']):not([data-status='success']) {
        background-color: var(--t-danger-bg-hover);
      }

      :host([variant='danger']) button:active:not(:disabled):not([data-status='loading']):not([data-status='success']) {
        background-color: var(--t-danger-bg-active);
        box-shadow: var(--t-danger-shadow-down);
      }

      button:active:not(:disabled):not([data-status='loading']):not([data-status='success']) {
        transform: translate3d(0, 0.5px, 0) scale3d(0.988, 0.988, 1);
        transition:
          transform 26ms cubic-bezier(0.2, 0, 0, 1),
          background-color 30ms var(--t-ease-out),
          color 30ms var(--t-ease-out),
          box-shadow 0ms;
      }

      /* Success Morph State — unified tokenized 1px crisp keyline (wins over variant rules) */
      :host([status='success']) button,
      :host button[data-status='success'] {
        color: var(--t-success-fg);
        background-color: var(--t-success-bg);
        box-shadow: var(--t-success-shadow);
        cursor: default;
      }

      button[data-status='loading'] {
        cursor: wait;
      }

      button:focus-visible {
        box-shadow: var(--t-focus-ring);
      }

      :host([variant='danger']) button:focus-visible {
        box-shadow:
          0 0 0 2px var(--t-bg-surface),
          0 0 0 3.5px var(--t-danger);
      }

      :host([disabled]) button {
        opacity: 0.46;
        cursor: not-allowed;
        box-shadow: none;
      }

      :host([disabled][variant='secondary']) button,
      :host([disabled]:not([variant])) button {
        box-shadow: inset 0 0 0 1px var(--t-hairline);
      }

      .clip {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;
        overflow: hidden;
      }

      /* Masked vertical morph layers — crisp exit opacity prevents mid-frame text ghosting */
      .layer {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        transition:
          transform 190ms var(--t-ease-out),
          opacity 85ms var(--t-ease-out);
      }

      .layer[data-pos='active'] {
        position: relative;
        transform: translate3d(0, 0, 0);
        opacity: 1;
        transition:
          transform 190ms var(--t-ease-out),
          opacity 140ms var(--t-ease-out) 30ms;
      }

      .layer[data-pos='above'] {
        position: absolute;
        inset: 0;
        transform: translate3d(0, -12px, 0);
        opacity: 0;
        pointer-events: none;
      }

      .layer[data-pos='below'] {
        position: absolute;
        inset: 0;
        transform: translate3d(0, 12px, 0);
        opacity: 0;
        pointer-events: none;
      }

      .layer[data-skip] {
        transition: none;
      }

      .spinner {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        border: 1.65px solid color-mix(in oklch, currentColor 24%, transparent);
        border-top-color: currentColor;
        animation: spin 650ms linear infinite;
        flex-shrink: 0;
      }

      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }

      .check {
        width: 13px;
        height: 13px;
        fill: none;
        stroke: currentColor;
        stroke-width: 2.2;
        stroke-linecap: round;
        stroke-linejoin: round;
        flex-shrink: 0;
      }

      .check path {
        stroke-dasharray: 20;
        stroke-dashoffset: 20;
        transition: stroke-dashoffset 180ms var(--t-ease-out) 50ms;
      }

      button[data-status='success'] .check path {
        stroke-dashoffset: 0;
      }
    `
    ];
  }
  firstUpdated() {
    this.widthSpring = this.springs.create(
      0,
      "glide",
      (t) => {
        this.btnEl && t > 0 && (this.btnEl.style.width = `${t.toFixed(1)}px`);
      },
      () => {
        this.btnEl && (this.btnEl.style.width = "");
      }
    ), this.widthSpring.setParams({ stiffness: 460, damping: 37, mass: 1, precision: 0.15 });
  }
  willUpdate(t) {
    if (t.has("status") || t.has("loading")) {
      const r = t.get("status") ?? this.status;
      this.prevStatus = r, this.btnEl && (this.prevWidth = this.widthSpring && this.widthSpring.value > 0 && this.btnEl.style.width ? this.widthSpring.value : this.btnEl.offsetWidth);
    }
  }
  updated(t) {
    if (t.has("loading") && !t.has("status") && (this.status = this.loading ? "loading" : "idle"), (t.has("status") || t.has("loading")) && this.btnEl && this.widthSpring && this.prevWidth > 0) {
      const r = this.btnEl.style.width;
      this.btnEl.style.width = "";
      const i = this.btnEl.offsetWidth;
      this.btnEl.style.width = r, Math.abs(i - this.prevWidth) > 1 ? (r && this.widthSpring.value > 0 || this.widthSpring.jump(this.prevWidth), this.widthSpring.set(i), this.widthSpring.step(1 / 120)) : this.btnEl.style.width = "", this.prevWidth = 0;
    }
  }
  render() {
    const t = this.effectiveStatus, r = t === "loading", i = t === "idle" ? "active" : "above", e = t === "loading" ? "active" : t === "idle" ? "below" : "above", n = t === "success" ? "active" : "below", d = t === "idle" && this.prevStatus === "success", c = t === "loading" ? this.loadingLabel : t === "success" ? this.successLabel : "";
    return u`
      <button
        part="base"
        type=${this.type}
        data-status=${t}
        ?disabled=${this.disabled || r}
        aria-busy=${r ? "true" : "false"}
        @click=${this.handleClick}
      >
        <span class="sr-only" aria-live="polite">${c}</span>
        <span class="clip">
          <span class="layer" part="label" data-pos=${i}>
            <slot name="prefix"></slot>
            <slot></slot>
            <slot name="suffix"></slot>
          </span>
          <span
            class="layer"
            part="loading"
            data-pos=${e}
            ?data-skip=${d}
            aria-hidden=${t !== "loading"}
          >
            <span class="spinner"></span>
            <span>${this.loadingLabel}</span>
          </span>
          <span class="layer" part="success" data-pos=${n} aria-hidden=${t !== "success"}>
            <svg class="check" viewBox="0 0 14 14">
              <path d="M2.5 7.4L5.6 10.4L11.5 3.8" />
            </svg>
            <span>${this.successLabel}</span>
          </span>
        </span>
      </button>
    `;
  }
}
a([
  o({ type: String, reflect: !0 })
], s.prototype, "variant");
a([
  o({ type: String, reflect: !0 })
], s.prototype, "size");
a([
  o({ type: String })
], s.prototype, "type");
a([
  o({ type: Boolean, reflect: !0 })
], s.prototype, "disabled");
a([
  o({ type: Boolean, reflect: !0 })
], s.prototype, "loading");
a([
  o({ type: String, reflect: !0 })
], s.prototype, "status");
a([
  o({ type: String, attribute: "loading-label" })
], s.prototype, "loadingLabel");
a([
  o({ type: String, attribute: "success-label" })
], s.prototype, "successLabel");
a([
  o({ type: Boolean, reflect: !0 })
], s.prototype, "pill");
a([
  o({ type: Boolean, reflect: !0 })
], s.prototype, "icon");
a([
  o({ type: Boolean, reflect: !0 })
], s.prototype, "block");
a([
  b("button")
], s.prototype, "btnEl");
export {
  s as TButton
};

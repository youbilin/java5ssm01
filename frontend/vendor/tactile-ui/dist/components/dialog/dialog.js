import { LitElement as f, css as m, nothing as h, html as l } from "lit";
import { property as r, state as p, query as v } from "lit/decorators.js";
import { SpringController as u } from "../../controllers/spring-controller.js";
import { matteScrollbarStyles as x } from "../../styles/primitives.js";
import { sharedStyles as b } from "../../styles/shared.js";
var y = Object.defineProperty, i = (c, t, e, g) => {
  for (var s = void 0, a = c.length - 1, n; a >= 0; a--)
    (n = c[a]) && (s = n(t, e, s) || s);
  return s && y(t, e, s), s;
};
const o = class d extends f {
  constructor() {
    super(...arguments), this.open = !1, this.size = "md", this.tone = "default", this.heading = "", this.description = "", this.noBackdropClose = !1, this.hasFooter = !1, this.hasFooterStart = !1, this.hasIcon = !1, this.springs = new u(this), this.paintTransform = () => {
      const t = this.dialogEl;
      if (!t || !this.motionSpring) return;
      const e = this.motionSpring.value, g = this.nudgeSpring?.value ?? 0, s = Math.min(1, Math.max(0, e)), a = 0.955 + 0.045 * e + g * 0.018, n = (1 - e) * 10;
      t.style.opacity = String(Math.min(1, Math.max(0, e * 1.2))), t.style.transform = `translate3d(0, ${n.toFixed(2)}px, 0) scale3d(${a.toFixed(4)}, ${a.toFixed(4)}, 1)`, t.style.setProperty("--_scrim-opacity", s.toFixed(3));
    }, this.handleNativeCancel = (t) => {
      t.preventDefault(), this.hide("escape");
    }, this.handleBackdropClick = (t) => {
      if (!(!this.open || t.target !== this.dialogEl)) {
        if (this.noBackdropClose) {
          this.nudgeSpring?.set(0, 14);
          return;
        }
        this.hide("backdrop");
      }
    }, this.handleFooterSlot = (t) => {
      this.hasFooter = this.hasSlotContent(t.target);
    }, this.handleFooterStartSlot = (t) => {
      this.hasFooterStart = this.hasSlotContent(t.target);
    }, this.handleIconSlot = (t) => {
      this.hasIcon = this.hasSlotContent(t.target);
    };
  }
  static {
    this.styles = [
      b,
      x,
      m`
      dialog {
        width: min(var(--t-dialog-width, 456px), calc(100vw - 32px));
        max-width: calc(100vw - 32px);
        max-height: calc(100dvh - 32px);
        padding: 0;
        margin: auto;
        border: 0;
        border-radius: var(--t-dialog-radius, var(--t-radius-xl));
        background-color: var(--t-bg-elevated);
        color: var(--t-fg-primary);
        box-shadow: var(--t-shadow-dialog);
        overflow: hidden;
        will-change: transform, opacity;
      }

      :host([size='sm']) dialog {
        width: min(var(--t-dialog-width, 380px), calc(100vw - 32px));
      }

      :host([size='lg']) dialog {
        width: min(var(--t-dialog-width, 580px), calc(100vw - 32px));
      }

      dialog::backdrop {
        background: var(--t-scrim);
        opacity: var(--_scrim-opacity, 0);
      }

      dialog[data-closing] {
        pointer-events: none;
      }

      .surface {
        position: relative;
        display: flex;
        flex-direction: column;
        max-height: calc(100dvh - 32px);
      }

      .header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: var(--t-space-3);
        padding: 20px 64px 14px 20px;
      }

      .header-main {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        min-width: 0;
        flex: 1;
      }

      .icon-well {
        display: inline-grid;
        place-items: center;
        width: 36px;
        height: 36px;
        border-radius: 10px;
        background-color: var(--t-bg-sunken);
        color: var(--t-fg-primary);
        box-shadow:
          inset 0 0 0 1px var(--t-hairline-control),
          inset 0 1px 0 light-dark(rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.06));
        flex-shrink: 0;
      }

      .icon-well[hidden] {
        display: none;
      }

      :host([tone='danger']) .icon-well {
        background: linear-gradient(
          180deg,
          light-dark(#E53935, #DC2626) 0%,
          light-dark(#C62828, #B91C1C) 100%
        );
        box-shadow:
          inset 0 0 0 1px light-dark(#B71C1C, #991B1B),
          inset 0 1px 0 rgba(255, 255, 255, 0.24),
          0 2px 6px -1px light-dark(rgba(220, 38, 38, 0.28), rgba(0, 0, 0, 0.5));
        color: #FFFFFF;
      }

      ::slotted([slot='icon']) {
        width: 16px;
        height: 16px;
        flex-shrink: 0;
      }

      .titles {
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
        padding-top: 1px;
      }

      h2 {
        margin: 0;
        font-size: var(--t-text-lg);
        font-weight: 600;
        line-height: var(--t-leading-tight);
        letter-spacing: var(--t-tracking-tight);
        color: var(--t-fg-primary);
      }

      .desc {
        margin: 0;
        font-size: var(--t-text-xs);
        line-height: var(--t-leading-normal);
        color: var(--t-fg-muted);
      }

      /* Border-Fused Continuous S-Curve Close Dock */
      .close-btn {
        appearance: none;
        position: absolute;
        top: 0;
        right: 0;
        z-index: 5;
        width: 54px;
        height: 44px;
        padding: 0;
        border: 0;
        background: transparent;
        cursor: pointer;
        outline: none;
      }

      .close-dock-svg {
        display: block;
        width: 54px;
        height: 44px;
        pointer-events: none;
      }

      .dock-fill {
        fill: var(--t-bg-sunken);
        transition: fill 160ms var(--t-ease-out);
      }

      .dock-seam {
        fill: none;
        stroke: var(--t-hairline-control);
        stroke-width: 1;
        stroke-linecap: round;
        transition: stroke 160ms var(--t-ease-out);
      }

      .close-btn:hover .dock-fill {
        fill: var(--t-bg-sunken-hover);
      }

      .close-btn:hover .dock-seam {
        stroke: var(--t-hairline-strong);
      }

      :host([tone='danger']) .close-btn:hover .dock-fill {
        fill: light-dark(#FCEAEA, #2D1A1D);
      }

      :host([tone='danger']) .close-btn:hover .dock-seam {
        stroke: color-mix(in oklch, var(--t-danger) 46%, var(--t-hairline-control));
      }

      .close-glyph {
        position: absolute;
        top: 15px;
        left: 35px;
        transform: translate(-50%, -50%);
        width: 22px;
        height: 22px;
        display: inline-grid;
        place-items: center;
        border-radius: 9999px;
        color: var(--t-fg-secondary);
        pointer-events: none;
        transition:
          color 160ms var(--t-ease-out),
          box-shadow 120ms var(--t-ease-out);
      }

      .close-glyph svg {
        width: 12px;
        height: 12px;
        display: block;
        transition: transform 240ms cubic-bezier(0.34, 1.56, 0.64, 1);
      }

      .close-btn:hover .close-glyph {
        color: var(--t-fg-primary);
      }

      :host([tone='danger']) .close-btn:hover .close-glyph {
        color: var(--t-danger);
      }

      .close-btn:hover .close-glyph svg {
        transform: rotate(90deg);
      }

      .close-btn:active .close-glyph svg {
        transform: rotate(90deg) scale3d(0.84, 0.84, 1);
        transition: transform 70ms cubic-bezier(0.2, 0, 0, 1);
      }

      .close-btn:focus-visible .close-glyph {
        box-shadow: var(--t-focus-ring);
      }

      .body {
        padding: 4px 20px 20px;
        overflow-y: auto;
        font-size: var(--t-text-sm);
        line-height: var(--t-leading-normal);
        color: var(--t-fg-secondary);
      }

      .footer {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: var(--t-space-3);
        padding: 12px 20px;
        border-top: 1px solid var(--t-divider);
        background-color: var(--t-bg-sidebar);
      }

      .footer[data-split] {
        justify-content: space-between;
      }

      .footer[hidden] {
        display: none;
      }

      .footer-start {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
        font-size: var(--t-text-xs);
        color: var(--t-fg-muted);
      }

      .footer-start[hidden] {
        display: none;
      }

      .footer-actions {
        display: inline-flex;
        align-items: center;
        gap: var(--t-space-2);
        flex-shrink: 0;
      }
    `
    ];
  }
  static {
    this.ENTER_SPRING = { stiffness: 380, damping: 32, mass: 1, precision: 2e-3 };
  }
  static {
    this.EXIT_SPRING = { stiffness: 1600, damping: 74, mass: 1, precision: 8e-3 };
  }
  static {
    this.NUDGE_SPRING = { stiffness: 900, damping: 24, mass: 1, precision: 1e-3 };
  }
  firstUpdated() {
    this.motionSpring = this.springs.create(
      0,
      "snappy",
      this.paintTransform,
      () => {
        !this.open && this.dialogEl?.open && (this.dialogEl.removeAttribute("data-closing"), this.dialogEl.close());
      }
    ), this.nudgeSpring = this.springs.create(0, "snappy", this.paintTransform), this.nudgeSpring.setParams(d.NUDGE_SPRING);
  }
  updated(t) {
    t.has("open") && this.syncDialog();
  }
  syncDialog() {
    const t = this.dialogEl;
    !t || !this.motionSpring || (this.open ? (t.removeAttribute("data-closing"), t.open || (t.showModal(), this.motionSpring.jump(0), this.nudgeSpring?.jump(0)), this.motionSpring.setParams(d.ENTER_SPRING), this.motionSpring.set(1), this.motionSpring.step(1 / 120)) : t.open && (t.setAttribute("data-closing", ""), this.motionSpring.setParams(d.EXIT_SPRING), this.motionSpring.set(0)));
  }
  show() {
    this.open = !0;
  }
  hide(t = "programmatic") {
    if (!this.open) return;
    const e = new CustomEvent("t-close", {
      detail: { reason: t },
      bubbles: !0,
      composed: !0,
      cancelable: !0
    });
    this.dispatchEvent(e) && (this.open = !1);
  }
  hasSlotContent(t) {
    return t.assignedNodes({ flatten: !0 }).some((e) => e.nodeType === Node.ELEMENT_NODE || !!e.textContent?.trim());
  }
  render() {
    const t = this.hasFooter || this.hasFooterStart;
    return l`
      <dialog
        part="dialog"
        aria-label=${this.heading || "Dialog"}
        @cancel=${this.handleNativeCancel}
        @click=${this.handleBackdropClick}
      >
        <div class="surface" part="surface">
          <button
            type="button"
            class="close-btn"
            part="close"
            aria-label="Close dialog"
            @click=${() => this.hide("close-button")}
          >
            <svg class="close-dock-svg" viewBox="0 0 54 44" aria-hidden="true">
              <path
                class="dock-fill"
                d="M 0 0 C 9 0 12.6 6 15 12 C 18.6 21 26 27.6 38 30 C 46 31.6 54 35.5 54 44 L 54 0 Z"
              />
              <path
                class="dock-seam"
                d="M 0 0.5 C 9 0.5 12.6 6 15 12 C 18.6 21 26 27.6 38 30 C 46 31.6 53.5 35.5 53.5 44"
              />
            </svg>
            <span class="close-glyph" aria-hidden="true">
              <svg viewBox="0 0 12 12" fill="none">
                <path
                  d="M3 3l6 6M9 3l-6 6"
                  stroke="currentColor"
                  stroke-width="1.65"
                  stroke-linecap="round"
                />
              </svg>
            </span>
          </button>
          ${this.heading || this.description || this.hasIcon ? l`
                <header class="header" part="header">
                  <div class="header-main">
                    <div class="icon-well" part="icon" ?hidden=${!this.hasIcon}>
                      <slot name="icon" @slotchange=${this.handleIconSlot}></slot>
                    </div>
                    <div class="titles">
                      ${this.heading ? l`<h2>${this.heading}</h2>` : h}
                      ${this.description ? l`<p class="desc">${this.description}</p>` : h}
                    </div>
                  </div>
                </header>
              ` : h}

          <div class="body" part="body">
            <slot></slot>
          </div>

          <footer
            class="footer"
            part="footer"
            ?hidden=${!t}
            ?data-split=${this.hasFooterStart}
          >
            <div class="footer-start" part="footer-start" ?hidden=${!this.hasFooterStart}>
              <slot name="footer-start" @slotchange=${this.handleFooterStartSlot}></slot>
            </div>
            <div class="footer-actions">
              <slot name="footer" @slotchange=${this.handleFooterSlot}></slot>
            </div>
          </footer>
        </div>
      </dialog>
    `;
  }
};
i([
  r({ type: Boolean, reflect: !0 })
], o.prototype, "open");
i([
  r({ type: String, reflect: !0 })
], o.prototype, "size");
i([
  r({ type: String, reflect: !0 })
], o.prototype, "tone");
i([
  r({ type: String })
], o.prototype, "heading");
i([
  r({ type: String })
], o.prototype, "description");
i([
  r({ type: Boolean, attribute: "no-backdrop-close" })
], o.prototype, "noBackdropClose");
i([
  p()
], o.prototype, "hasFooter");
i([
  p()
], o.prototype, "hasFooterStart");
i([
  p()
], o.prototype, "hasIcon");
i([
  v("dialog")
], o.prototype, "dialogEl");
let E = o;
export {
  E as TDialog
};

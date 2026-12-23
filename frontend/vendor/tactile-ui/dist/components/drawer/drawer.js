import { LitElement as c, css as x, nothing as l, html as o } from "lit";
import { property as d, state as b, query as v } from "lit/decorators.js";
import { SpringController as f } from "../../controllers/spring-controller.js";
import { matteScrollbarStyles as m } from "../../styles/primitives.js";
import { sharedStyles as u } from "../../styles/shared.js";
var w = Object.defineProperty, s = (p, t, e, n) => {
  for (var r = void 0, a = p.length - 1, g; a >= 0; a--)
    (g = p[a]) && (r = g(t, e, r) || r);
  return r && w(t, e, r), r;
};
const i = class h extends c {
  constructor() {
    super(...arguments), this.open = !1, this.side = "right", this.heading = "", this.description = "", this.noBackdropClose = !1, this.hasFooter = !1, this.springs = new f(this), this.handleNativeCancel = (t) => {
      t.preventDefault(), this.hide("escape");
    }, this.handleBackdropClick = (t) => {
      this.noBackdropClose || !this.open || t.target === this.dialogEl && this.hide("backdrop");
    }, this.handleFooterSlot = (t) => {
      const e = t.target;
      this.hasFooter = e.assignedNodes({ flatten: !0 }).some((n) => n.nodeType === Node.ELEMENT_NODE || !!n.textContent?.trim());
    };
  }
  static {
    this.ENTER_SPRING = { stiffness: 360, damping: 34, mass: 1, precision: 2e-3 };
  }
  static {
    this.EXIT_SPRING = { stiffness: 1450, damping: 72, mass: 1, precision: 8e-3 };
  }
  static {
    this.styles = [
      u,
      m,
      x`
      dialog {
        position: fixed;
        padding: 0;
        margin: 0;
        border: 0;
        background-color: var(--t-bg-elevated);
        color: var(--t-fg-primary);
        box-shadow: var(--t-shadow-dialog);
        overflow: hidden;
        will-change: transform, opacity;
      }

      :host([side='right']) dialog,
      :host(:not([side])) dialog {
        inset: 0 0 0 auto;
        width: min(var(--t-drawer-size, 380px), calc(100vw - 32px));
        max-width: calc(100vw - 32px);
        height: 100dvh;
        max-height: 100dvh;
        border-radius: var(--t-radius-xl) 0 0 var(--t-radius-xl);
        border-left: 1px solid light-dark(rgba(17, 17, 19, 0.12), rgba(255, 255, 255, 0.14));
        box-shadow:
          inset 1px 0 0 light-dark(rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.08)),
          -12px 0 34px -6px light-dark(rgba(17, 17, 19, 0.16), rgba(0, 0, 0, 0.58)),
          -28px 0 68px -12px light-dark(rgba(17, 17, 19, 0.22), rgba(0, 0, 0, 0.78));
      }

      :host([side='left']) dialog {
        inset: 0 auto 0 0;
        width: min(var(--t-drawer-size, 380px), calc(100vw - 32px));
        max-width: calc(100vw - 32px);
        height: 100dvh;
        max-height: 100dvh;
        border-radius: 0 var(--t-radius-xl) var(--t-radius-xl) 0;
        border-right: 1px solid light-dark(rgba(17, 17, 19, 0.12), rgba(255, 255, 255, 0.14));
        box-shadow:
          inset -1px 0 0 light-dark(rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.08)),
          12px 0 34px -6px light-dark(rgba(17, 17, 19, 0.16), rgba(0, 0, 0, 0.58)),
          28px 0 68px -12px light-dark(rgba(17, 17, 19, 0.22), rgba(0, 0, 0, 0.78));
      }

      :host([side='bottom']) dialog {
        inset: auto 0 0 0;
        width: 100vw;
        max-width: 100vw;
        max-height: min(var(--t-drawer-size, 70dvh), calc(100dvh - 32px));
        border-radius: var(--t-radius-xl) var(--t-radius-xl) 0 0;
        border-top: 1px solid light-dark(rgba(17, 17, 19, 0.12), rgba(255, 255, 255, 0.14));
        box-shadow:
          inset 0 1px 0 light-dark(rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0.09)),
          0 -12px 34px -6px light-dark(rgba(17, 17, 19, 0.16), rgba(0, 0, 0, 0.58)),
          0 -28px 68px -12px light-dark(rgba(17, 17, 19, 0.22), rgba(0, 0, 0, 0.78));
      }

      dialog::backdrop {
        background: var(--t-scrim);
        opacity: var(--_scrim-opacity, 0);
      }

      dialog[data-closing] {
        pointer-events: none;
      }

      .surface {
        display: flex;
        flex-direction: column;
        width: 100%;
        height: 100%;
        max-height: inherit;
      }

      .grab {
        display: none;
        width: 40px;
        height: 4px;
        margin: 10px auto 0;
        border-radius: var(--t-radius-pill);
        background-color: var(--t-hairline-strong);
        box-shadow: inset 0 1px 0 light-dark(rgba(0, 0, 0, 0.14), rgba(0, 0, 0, 0.35));
        flex-shrink: 0;
      }

      :host([side='bottom']) .grab {
        display: block;
      }

      .header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: var(--t-space-3);
        padding: 20px 22px 12px;
        border-bottom: 1px solid var(--t-divider);
        flex-shrink: 0;
      }

      :host([side='bottom']) .header {
        padding-top: 12px;
      }

      .titles {
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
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
        font-size: var(--t-text-sm);
        line-height: var(--t-leading-normal);
        color: var(--t-fg-secondary);
      }

      /* Sculpted Directional Retreat Keycap */
      .close-btn {
        appearance: none;
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
        height: 24px;
        padding: 0 7px;
        border: 0;
        border-radius: 6px;
        background: var(--t-bg-sunken);
        box-shadow:
          inset 0 0 0 1px var(--t-hairline-control),
          0 1.5px 0 var(--t-hairline-bottom);
        color: var(--t-fg-secondary);
        font-family: var(--t-font-mono);
        font-size: 9.5px;
        font-weight: 600;
        letter-spacing: 0.06em;
        line-height: 1;
        cursor: pointer;
        flex-shrink: 0;
        outline: none;
        transition:
          background-color var(--t-dur-fast) var(--t-ease-out),
          box-shadow 100ms var(--t-ease-out),
          color var(--t-dur-fast) var(--t-ease-out),
          transform 80ms cubic-bezier(0.22, 1, 0.36, 1);
      }

      .close-btn::after {
        content: '';
        position: absolute;
        inset: -6px;
      }

      .retreat-arrow {
        width: 11px;
        height: 11px;
        flex-shrink: 0;
        transition: transform 180ms cubic-bezier(0.34, 1.56, 0.64, 1);
      }

      .close-btn:hover {
        background: var(--t-bg-elevated);
        color: var(--t-fg-primary);
        box-shadow:
          inset 0 0 0 1px var(--t-hairline-strong),
          0 1.5px 0 var(--t-hairline-bottom);
      }

      :host([side='right']) .close-btn:hover .retreat-arrow,
      :host(:not([side])) .close-btn:hover .retreat-arrow {
        transform: translateX(2px);
      }

      :host([side='left']) .close-btn:hover .retreat-arrow {
        transform: translateX(-2px);
      }

      :host([side='bottom']) .close-btn:hover .retreat-arrow {
        transform: translateY(2px);
      }

      .close-btn:active {
        transform: translate3d(0, 1px, 0) scale3d(0.96, 0.96, 1);
        box-shadow: inset 0 0 0 1px var(--t-hairline-strong);
      }

      .close-btn:focus-visible {
        box-shadow: var(--t-focus-ring);
      }

      .body {
        flex: 1;
        padding: 16px 22px 22px;
        overflow-y: auto;
        font-size: var(--t-text-sm);
        line-height: var(--t-leading-normal);
        color: var(--t-fg-secondary);
      }

      .footer {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: var(--t-space-2);
        padding: 12px 22px;
        border-top: 1px solid var(--t-divider);
        background-color: var(--t-bg-sidebar);
        flex-shrink: 0;
      }

      .footer[hidden] {
        display: none;
      }
    `
    ];
  }
  firstUpdated() {
    this.motionSpring = this.springs.create(
      0,
      "snappy",
      (t) => {
        const e = this.dialogEl;
        if (!e) return;
        const n = Math.min(1, Math.max(0, t)), r = 1 - t;
        let a = "";
        this.side === "left" ? a = `translate3d(${(-r * 100).toFixed(2)}%, 0, 0)` : this.side === "bottom" ? a = `translate3d(0, ${(r * 100).toFixed(2)}%, 0)` : a = `translate3d(${(r * 100).toFixed(2)}%, 0, 0)`, e.style.transform = a, e.style.opacity = String(Math.min(1, Math.max(0, t * 2.2))), e.style.setProperty("--_scrim-opacity", n.toFixed(3));
      },
      () => {
        !this.open && this.dialogEl?.open && (this.dialogEl.removeAttribute("data-closing"), this.dialogEl.close());
      }
    );
  }
  updated(t) {
    t.has("open") && this.syncDrawer();
  }
  syncDrawer() {
    const t = this.dialogEl;
    !t || !this.motionSpring || (this.open ? (t.removeAttribute("data-closing"), t.open || (t.showModal(), this.motionSpring.jump(0)), this.motionSpring.setParams(h.ENTER_SPRING), this.motionSpring.set(1)) : t.open && (t.setAttribute("data-closing", ""), this.motionSpring.setParams(h.EXIT_SPRING), this.motionSpring.set(0)));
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
  render() {
    return o`
      <dialog
        part="dialog"
        aria-label=${this.heading || "Drawer"}
        @cancel=${this.handleNativeCancel}
        @click=${this.handleBackdropClick}
      >
        <div class="surface" part="surface">
          <div class="grab" aria-hidden="true"></div>
          ${this.heading || this.description ? o`
                <header class="header" part="header">
                  <div class="titles">
                    ${this.heading ? o`<h2>${this.heading}</h2>` : l}
                    ${this.description ? o`<p class="desc">${this.description}</p>` : l}
                  </div>
                  <button
                    type="button"
                    class="close-btn"
                    part="close"
                    aria-label="Close drawer"
                    @click=${() => this.hide("close-button")}
                  >
                    ${this.side === "left" ? o`
                          <svg class="retreat-arrow" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path d="M9.5 6H2.5M5.5 3L2.5 6l3 3" />
                          </svg>
                          <span>ESC</span>
                        ` : this.side === "bottom" ? o`
                            <span>ESC</span>
                            <svg class="retreat-arrow" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                              <path d="M6 2.5v7M3 6.5l3 3 3-3" />
                            </svg>
                          ` : o`
                            <span>ESC</span>
                            <svg class="retreat-arrow" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                              <path d="M2.5 6h7M6.5 3l3 3-3 3" />
                            </svg>
                          `}
                  </button>
                </header>
              ` : l}
          <div class="body" part="body">
            <slot></slot>
          </div>
          <footer class="footer" part="footer" ?hidden=${!this.hasFooter}>
            <slot name="footer" @slotchange=${this.handleFooterSlot}></slot>
          </footer>
        </div>
      </dialog>
    `;
  }
};
s([
  d({ type: Boolean, reflect: !0 })
], i.prototype, "open");
s([
  d({ type: String, reflect: !0 })
], i.prototype, "side");
s([
  d({ type: String })
], i.prototype, "heading");
s([
  d({ type: String })
], i.prototype, "description");
s([
  d({ type: Boolean, attribute: "no-backdrop-close" })
], i.prototype, "noBackdropClose");
s([
  b()
], i.prototype, "hasFooter");
s([
  v("dialog")
], i.prototype, "dialogEl");
let $ = i;
export {
  $ as TDrawer
};

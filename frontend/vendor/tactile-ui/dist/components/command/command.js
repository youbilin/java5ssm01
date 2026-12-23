import { LitElement as E, css as I, nothing as x, html as p } from "lit";
import { property as h, state as m, query as c } from "lit/decorators.js";
import { SpringController as S } from "../../controllers/spring-controller.js";
import { HIGHLIGHT_GLIDE_SPRING as k } from "../../primitives/floating-panel.js";
import { matteScrollbarStyles as C } from "../../styles/primitives.js";
import { sharedStyles as A } from "../../styles/shared.js";
var T = Object.defineProperty, n = (u, t, e, i) => {
  for (var s = void 0, l = u.length - 1, a; l >= 0; l--)
    (a = u[l]) && (s = a(t, e, s) || s);
  return s && T(t, e, s), s;
};
const r = class g extends E {
  constructor() {
    super(...arguments), this.open = !1, this.hotkey = "", this.placeholder = "Type a command or search...", this.emptyLabel = "No matching commands", this.heading = "Command Palette", this.queryText = "", this.activeIndex = -1, this.hasMatches = !0, this.springs = new S(this), this.hlVisible = !1, this.handleGlobalKeyDown = (t) => {
      const e = this.hotkey.trim().toLowerCase();
      e && (t.metaKey || t.ctrlKey) && t.key.toLowerCase() === e && (t.preventDefault(), this.toggle());
    }, this.handleInput = (t) => {
      const e = t.target.value;
      this.queryText = e, this.applyFilter(e);
    }, this.handleClear = () => {
      this.queryText = "", this.applyFilter(""), this.inputEl?.focus({ preventScroll: !0 });
    }, this.handleKeyDown = (t) => {
      const e = this.getVisibleEnabledItems();
      switch (t.key) {
        case "ArrowDown":
          t.preventDefault(), e.length > 0 && this.setActiveIndex((this.activeIndex + 1) % e.length, !0, !0);
          break;
        case "ArrowUp":
          t.preventDefault(), e.length > 0 && this.setActiveIndex(
            (this.activeIndex - 1 + e.length) % e.length,
            !0,
            !0
          );
          break;
        case "Home":
          t.preventDefault(), e.length > 0 && this.setActiveIndex(0, !0, !0);
          break;
        case "End":
          t.preventDefault(), e.length > 0 && this.setActiveIndex(e.length - 1, !0, !0);
          break;
        case "Enter": {
          const i = e[this.activeIndex];
          i && (t.preventDefault(), this.selectItem(i));
          break;
        }
      }
    }, this.handleListPointerMove = (t) => {
      const e = t.composedPath().find((l) => l instanceof HTMLElement && l.tagName === "T-COMMAND-ITEM");
      if (!e || e.hidden || e.disabled) return;
      const s = this.getVisibleEnabledItems().indexOf(e);
      s !== -1 && s !== this.activeIndex && this.setActiveIndex(s, !0, !1);
    }, this.handleListClick = (t) => {
      const e = t.composedPath().find((i) => i instanceof HTMLElement && i.tagName === "T-COMMAND-ITEM");
      e && !e.hidden && this.selectItem(e);
    }, this.handleNativeCancel = (t) => {
      t.preventDefault(), this.hide("escape");
    }, this.handleBackdropClick = (t) => {
      this.open && t.target === this.dialogEl && this.hide("backdrop");
    };
  }
  static {
    this.ENTER_SPRING = { stiffness: 420, damping: 34, mass: 1, precision: 2e-3 };
  }
  static {
    this.EXIT_SPRING = { stiffness: 1700, damping: 78, mass: 1, precision: 8e-3 };
  }
  connectedCallback() {
    super.connectedCallback(), window.addEventListener("keydown", this.handleGlobalKeyDown);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), window.removeEventListener("keydown", this.handleGlobalKeyDown);
  }
  static {
    this.styles = [
      A,
      C,
      I`
      dialog {
        width: min(var(--t-command-width, 540px), calc(100vw - 32px));
        max-width: calc(100vw - 32px);
        max-height: calc(100dvh - 80px);
        margin: min(14vh, 112px) auto auto;
        padding: 0;
        border: 0;
        border-radius: var(--t-radius-xl);
        background-color: var(--t-bg-elevated);
        color: var(--t-fg-primary);
        box-shadow: var(--t-shadow-dialog);
        overflow: hidden;
        will-change: transform, opacity;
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
        max-height: inherit;
      }

      .search-bar {
        display: flex;
        align-items: center;
        gap: 10px;
        height: 48px;
        padding: 0 14px;
        border-bottom: 1px solid var(--t-divider);
        flex-shrink: 0;
      }

      .search-icon {
        width: 16px;
        height: 16px;
        color: var(--t-fg-muted);
        flex-shrink: 0;
      }

      .search-input {
        flex: 1;
        min-width: 0;
        height: 100%;
        padding: 0;
        border: 0;
        background: transparent;
        color: var(--t-fg-primary);
        font-family: var(--t-font-sans);
        font-size: var(--t-text-md);
        outline: none;
      }

      .search-input::placeholder {
        color: var(--t-fg-muted);
      }

      .clear-btn {
        appearance: none;
        width: 22px;
        height: 22px;
        padding: 0;
        border: 0;
        border-radius: var(--t-radius-sm);
        background: transparent;
        color: var(--t-fg-muted);
        display: inline-grid;
        place-items: center;
        cursor: pointer;
        flex-shrink: 0;
        transition:
          background-color var(--t-dur-fast) var(--t-ease-out),
          color var(--t-dur-fast) var(--t-ease-out);
      }

      .clear-btn:hover {
        background-color: var(--t-bg-sunken);
        color: var(--t-fg-primary);
      }

      .esc-chip {
        appearance: none;
        display: inline-flex;
        align-items: center;
        height: 22px;
        padding: 0 6px;
        border: 0;
        border-radius: 5px;
        background-color: var(--t-bg-sunken);
        box-shadow:
          inset 0 0 0 1px var(--t-hairline-control),
          0 1px 0 var(--t-hairline-bottom);
        font-family: var(--t-font-mono);
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.04em;
        color: var(--t-fg-secondary);
        cursor: pointer;
        flex-shrink: 0;
      }

      .esc-chip:hover {
        color: var(--t-fg-primary);
        box-shadow:
          inset 0 0 0 1px var(--t-hairline-strong),
          0 1px 0 var(--t-hairline-bottom);
      }

      .list {
        position: relative;
        flex: 1;
        max-height: min(340px, 52dvh);
        overflow-y: auto;
        padding: 6px;
      }

      .highlight {
        position: absolute;
        top: 0;
        left: 6px;
        right: 6px;
        z-index: 0;
        border-radius: var(--t-radius-sm);
        background-color: var(--t-bg-sunken);
        box-shadow: inset 0 0 0 1px var(--t-hairline);
        pointer-events: none;
        opacity: 0;
        will-change: transform, height, opacity;
        transition: opacity 110ms var(--t-ease-out);
      }

      .empty {
        padding: 36px 16px;
        text-align: center;
        font-size: var(--t-text-sm);
        color: var(--t-fg-muted);
      }

      .footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 8px 14px;
        border-top: 1px solid var(--t-divider);
        background-color: var(--t-bg-sidebar);
        font-size: 11px;
        color: var(--t-fg-muted);
        user-select: none;
        flex-shrink: 0;
      }

      .hints {
        display: inline-flex;
        align-items: center;
        gap: 12px;
      }

      .hint {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }

      .hint kbd {
        display: inline-grid;
        place-items: center;
        min-width: 17px;
        height: 17px;
        padding: 0 4px;
        border-radius: 3.5px;
        background-color: var(--t-bg-surface);
        box-shadow: inset 0 0 0 1px var(--t-hairline-control);
        font-family: var(--t-font-mono);
        font-size: 9.5px;
        color: var(--t-fg-secondary);
      }
    `
    ];
  }
  getAllItems() {
    return Array.from(this.querySelectorAll("t-command-item"));
  }
  getVisibleEnabledItems() {
    return this.getAllItems().filter(
      (t) => !t.hidden && !t.disabled && !t.hasAttribute("disabled")
    );
  }
  firstUpdated() {
    this.motionSpring = this.springs.create(
      0,
      "snappy",
      (e) => {
        const i = this.dialogEl;
        if (!i) return;
        const s = Math.min(1, Math.max(0, e)), l = 0.965 + 0.035 * e, a = (1 - e) * -10;
        i.style.opacity = String(Math.min(1, Math.max(0, e * 1.3))), i.style.transform = `translate3d(0, ${a.toFixed(2)}px, 0) scale3d(${l.toFixed(4)}, ${l.toFixed(4)}, 1)`, i.style.setProperty("--_scrim-opacity", s.toFixed(3));
      },
      () => {
        !this.open && this.dialogEl?.open && (this.dialogEl.removeAttribute("data-closing"), this.dialogEl.close());
      }
    );
    const t = () => {
      const e = this.highlightEl;
      !e || !this.hlYSpring || !this.hlHSpring || (e.style.transform = `translate3d(0, ${this.hlYSpring.value.toFixed(2)}px, 0)`, e.style.height = `${Math.max(0, this.hlHSpring.value).toFixed(2)}px`);
    };
    this.hlYSpring = this.springs.create(0, "glide", t), this.hlHSpring = this.springs.create(0, "glide", t), this.hlYSpring.setParams(k), this.hlHSpring.setParams(k);
  }
  updated(t) {
    t.has("open") && this.syncDialog();
  }
  syncDialog() {
    const t = this.dialogEl;
    !t || !this.motionSpring || (this.open ? (this.queryText = "", this.applyFilter(""), t.removeAttribute("data-closing"), t.open || (t.showModal(), this.motionSpring.jump(0)), this.motionSpring.setParams(g.ENTER_SPRING), this.motionSpring.set(1), this.motionSpring.step(1 / 120), requestAnimationFrame(() => {
      this.inputEl?.focus({ preventScroll: !0 }), this.hlVisible = !1, this.getVisibleEnabledItems().length > 0 && this.setActiveIndex(0, !1, !1);
    })) : t.open && (t.setAttribute("data-closing", ""), this.hlVisible = !1, this.highlightEl && (this.highlightEl.style.opacity = "0"), this.motionSpring.setParams(g.EXIT_SPRING), this.motionSpring.set(0)));
  }
  applyFilter(t) {
    const e = this.getAllItems();
    let i = 0;
    for (const a of e) {
      const o = a.matchesQuery(t);
      a.hidden = !o, o && (i += 1);
    }
    const s = Array.from(this.querySelectorAll("t-command-group"));
    for (const a of s)
      a.syncVisibility();
    this.hasMatches = i > 0, this.getVisibleEnabledItems().length > 0 ? this.setActiveIndex(0, this.hlVisible, !1) : this.setActiveIndex(-1, !1, !1);
  }
  setActiveIndex(t, e, i = !0) {
    const s = this.getAllItems(), a = this.getVisibleEnabledItems()[t];
    this.activeIndex = a ? t : -1;
    for (const y of s)
      y.active = y === a;
    const o = this.listEl, d = this.highlightEl;
    if (!a || !o || !d || !this.hlYSpring || !this.hlHSpring) {
      this.hlVisible = !1, d && (d.style.opacity = "0");
      return;
    }
    i && a.scrollIntoView({ block: "nearest" });
    const w = o.getBoundingClientRect(), f = a.getBoundingClientRect(), b = f.top - w.top + o.scrollTop, v = f.height;
    e && this.hlVisible ? (this.hlYSpring.set(b), this.hlHSpring.set(v)) : (this.hlYSpring.jump(b), this.hlHSpring.jump(v), this.hlVisible = !0), d.style.opacity = "1";
  }
  show() {
    this.open = !0;
  }
  toggle() {
    this.open ? this.hide("programmatic") : this.show();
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
  selectItem(t) {
    t.disabled || t.hasAttribute("disabled") || (this.dispatchEvent(
      new CustomEvent("t-select", {
        detail: { value: t.value || t.displayLabel, item: t },
        bubbles: !0,
        composed: !0
      })
    ), this.hide("select"));
  }
  render() {
    return p`
      <dialog
        part="dialog"
        aria-label=${this.heading}
        @cancel=${this.handleNativeCancel}
        @click=${this.handleBackdropClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="surface" part="surface">
          <div class="search-bar" part="header">
            <svg
              class="search-icon"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.55"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <circle cx="7.2" cy="7.2" r="4.3" />
              <path d="M10.5 10.5L13.5 13.5" />
            </svg>
            <input
              type="text"
              class="search-input"
              part="input"
              autocomplete="off"
              spellcheck="false"
              .value=${this.queryText}
              placeholder=${this.placeholder}
              aria-label=${this.placeholder}
              @input=${this.handleInput}
            />
            ${this.queryText ? p`
                  <button
                    type="button"
                    class="clear-btn"
                    aria-label="Clear search"
                    @click=${this.handleClear}
                  >
                    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round">
                      <path d="M3 3l6 6M9 3l-6 6" />
                    </svg>
                  </button>
                ` : x}
            <button
              type="button"
              class="esc-chip"
              aria-label="Close command palette"
              @click=${() => this.hide("escape")}
            >
              ESC
            </button>
          </div>

          <div
            class="list"
            part="list"
            role="listbox"
            @pointermove=${this.handleListPointerMove}
            @click=${this.handleListClick}
          >
            <div class="highlight" aria-hidden="true"></div>
            <slot @slotchange=${() => this.applyFilter(this.queryText)}></slot>
            ${this.hasMatches ? x : p`<div class="empty" part="empty">${this.emptyLabel}</div>`}
          </div>

          <div class="footer" part="footer">
            <span class="hints">
              <span class="hint"><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
              <span class="hint"><kbd>↵</kbd> Select</span>
            </span>
            <span>${this.heading}</span>
          </div>
        </div>
      </dialog>
    `;
  }
};
n([
  h({ type: Boolean, reflect: !0 })
], r.prototype, "open");
n([
  h({ type: String })
], r.prototype, "hotkey");
n([
  h({ type: String })
], r.prototype, "placeholder");
n([
  h({ type: String, attribute: "empty-label" })
], r.prototype, "emptyLabel");
n([
  h({ type: String })
], r.prototype, "heading");
n([
  m()
], r.prototype, "queryText");
n([
  m()
], r.prototype, "activeIndex");
n([
  m()
], r.prototype, "hasMatches");
n([
  c("dialog")
], r.prototype, "dialogEl");
n([
  c(".search-input")
], r.prototype, "inputEl");
n([
  c(".list")
], r.prototype, "listEl");
n([
  c(".highlight")
], r.prototype, "highlightEl");
let V = r;
export {
  V as TCommand
};

import { LitElement as m, css as c, nothing as p, html as h } from "lit";
import { property as n, query as v } from "lit/decorators.js";
import { SpringController as u } from "../../controllers/spring-controller.js";
import { sharedStyles as b } from "../../styles/shared.js";
var f = Object.defineProperty, r = (l, e, i, o) => {
  for (var t = void 0, s = l.length - 1, d; s >= 0; s--)
    (d = l[s]) && (t = d(e, i, t) || t);
  return t && f(e, i, t), t;
};
const g = {
  stiffness: 380,
  damping: 34,
  mass: 1,
  precision: 2e-3
};
class a extends m {
  constructor() {
    super(...arguments), this.tone = "neutral", this.size = "md", this.removable = !1, this.disabled = !1, this.removeLabel = "Remove", this.springs = new u(this), this.removing = !1, this.startWidth = 0, this.gapToAbsorb = 0, this.gapSide = "none", this.handleRemoveClick = (e) => {
      e.stopPropagation(), this.requestRemove();
    }, this.handleRemoveKeyDown = (e) => {
      (e.key === "Backspace" || e.key === "Delete") && (e.preventDefault(), this.requestRemove());
    };
  }
  static {
    this.styles = [
      b,
      c`
      :host {
        display: inline-flex;
        vertical-align: middle;
        --_tone: var(--t-fg-muted);
      }

      :host([tone='accent']) { --_tone: var(--t-accent); }
      :host([tone='success']) { --_tone: light-dark(#16A34A, #34D399); }
      :host([tone='warning']) { --_tone: light-dark(#D97706, #FBBF24); }
      :host([tone='danger']) { --_tone: light-dark(#DC2626, #F87171); }

      .tag {
        display: inline-flex;
        align-items: center;
        flex-shrink: 0;
        gap: 6px;
        height: 24px;
        padding: 0 8px;
        border-radius: var(--t-radius-sm);
        background-color: var(--t-btn-sec-bg);
        color: var(--t-fg-primary);
        font-size: var(--t-text-xs);
        font-weight: 500;
        line-height: 1;
        white-space: nowrap;
        box-shadow:
          inset 0 0 0 1px var(--t-hairline-control),
          0 1px 0 var(--t-btn-sec-lip);
        transform-origin: center center;
        will-change: transform;
      }

      :host([size='sm']) .tag {
        height: 20px;
        padding: 0 6px;
        gap: 5px;
      }

      :host([removable]) .tag {
        padding-right: 3px;
      }

      :host([removable][size='sm']) .tag {
        padding-right: 2px;
      }

      :host([disabled]) .tag {
        opacity: 0.48;
      }

      .dot {
        width: 6px;
        height: 6px;
        border-radius: 9999px;
        background-color: var(--_tone);
        flex-shrink: 0;
      }

      .label {
        display: inline-flex;
        align-items: center;
      }

      .remove {
        appearance: none;
        display: inline-grid;
        place-items: center;
        width: 16px;
        height: 16px;
        padding: 0;
        border: 0;
        border-radius: var(--t-radius-xs);
        background: transparent;
        color: var(--t-fg-muted);
        cursor: pointer;
        flex-shrink: 0;
        outline: none;
        transition:
          background-color var(--t-dur-fast) var(--t-ease-out),
          color var(--t-dur-fast) var(--t-ease-out),
          transform 70ms var(--t-ease-out);
      }

      .remove:hover:not(:disabled) {
        background-color: var(--t-hover-fill);
        color: var(--t-fg-primary);
      }

      .remove:active:not(:disabled) {
        transform: scale3d(0.9, 0.9, 1);
      }

      .remove:disabled {
        cursor: not-allowed;
      }

      .remove:focus-visible {
        box-shadow: var(--t-focus-ring);
        outline: none;
      }
    `
    ];
  }
  clearExitStyles() {
    this.style.maxWidth = "", this.style.marginInlineEnd = "", this.style.marginInlineStart = "", this.style.overflow = "", this.style.flexShrink = "", this.style.pointerEvents = "";
  }
  firstUpdated() {
    this.exitSpring = this.springs.create(
      1,
      "snappy",
      (e) => {
        const i = Math.max(0, Math.min(1, e));
        this.removing && (this.style.maxWidth = `${(this.startWidth * i).toFixed(2)}px`, this.gapSide === "end" ? this.style.marginInlineEnd = `${(-this.gapToAbsorb * (1 - i)).toFixed(2)}px` : this.gapSide === "start" && (this.style.marginInlineStart = `${(-this.gapToAbsorb * (1 - i)).toFixed(2)}px`));
        const o = Math.max(0, Math.min(1, (i - 0.16) / 0.84));
        if (this.style.opacity = o.toFixed(3), this.tagEl) {
          const t = 0.86 + 0.14 * o;
          this.tagEl.style.transform = `scale3d(${t.toFixed(4)}, ${t.toFixed(4)}, 1)`;
        }
      },
      () => {
        this.removing && (this.removing = !1, this.hidden = !0, this.clearExitStyles(), this.dispatchEvent(
          new CustomEvent("t-after-remove", {
            bubbles: !0,
            composed: !0
          })
        ));
      }
    ), this.exitSpring.setParams(g);
  }
  restore() {
    this.removing = !1, this.hidden = !1, this.clearExitStyles(), this.style.opacity = "", this.tagEl && (this.tagEl.style.transform = ""), this.exitSpring?.jump(1);
  }
  requestRemove() {
    if (this.disabled || this.removing) return;
    const e = new CustomEvent("t-remove", {
      bubbles: !0,
      composed: !0,
      cancelable: !0
    });
    if (!this.dispatchEvent(e)) return;
    this.startWidth = this.getBoundingClientRect().width;
    const i = this.parentElement, o = i && Number.parseFloat(getComputedStyle(i).columnGap) || 0;
    let t = this.nextElementSibling;
    for (; t && t.hidden; ) t = t.nextElementSibling;
    let s = this.previousElementSibling;
    for (; s && s.hidden; ) s = s.previousElementSibling;
    this.gapToAbsorb = o, this.gapSide = t ? "end" : s ? "start" : "none", this.style.overflow = "hidden", this.style.flexShrink = "0", this.style.pointerEvents = "none", this.style.maxWidth = `${this.startWidth.toFixed(2)}px`, this.removing = !0, this.exitSpring?.setParams(g), this.exitSpring?.set(0);
  }
  render() {
    return h`
      <span class="tag" part="base">
        ${this.tone !== "neutral" ? h`<span class="dot" part="dot" aria-hidden="true"></span>` : p}
        <span class="label"><slot></slot></span>
        ${this.removable ? h`
              <button
                type="button"
                class="remove"
                part="remove"
                aria-label=${this.removeLabel}
                ?disabled=${this.disabled}
                @click=${this.handleRemoveClick}
                @keydown=${this.handleRemoveKeyDown}
              >
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  aria-hidden="true"
                >
                  <path d="M2.6 2.6l6.8 6.8M9.4 2.6l-6.8 6.8" />
                </svg>
              </button>
            ` : p}
      </span>
    `;
  }
}
r([
  n({ type: String, reflect: !0 })
], a.prototype, "tone");
r([
  n({ type: String, reflect: !0 })
], a.prototype, "size");
r([
  n({ type: Boolean, reflect: !0 })
], a.prototype, "removable");
r([
  n({ type: Boolean, reflect: !0 })
], a.prototype, "disabled");
r([
  n({ type: String, attribute: "remove-label" })
], a.prototype, "removeLabel");
r([
  v(".tag")
], a.prototype, "tagEl");
export {
  a as TTag
};

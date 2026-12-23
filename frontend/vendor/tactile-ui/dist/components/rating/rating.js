import { css as v, nothing as c, html as h, svg as f } from "lit";
import { property as l, state as b, queryAll as y } from "lit/decorators.js";
import { SpringController as g } from "../../controllers/spring-controller.js";
import { FormControlElement as w } from "../../primitives/form-control.js";
import { fieldStyles as $ } from "../../styles/primitives.js";
import { sharedStyles as x } from "../../styles/shared.js";
var S = Object.defineProperty, i = (p, t, e, s) => {
  for (var a = void 0, o = p.length - 1, n; o >= 0; o--)
    (n = p[o]) && (a = n(t, e, a) || a);
  return a && S(t, e, a), a;
};
const d = "M8 1.5l1.98 4.01 4.42.64-3.2 3.12.76 4.4L8 11.6l-3.96 2.08.76-4.4-3.2-3.12 4.42-.64L8 1.5z";
class r extends w {
  constructor() {
    super(...arguments), this.value = 0, this.max = 5, this.allowHalf = !1, this.readonly = !1, this.showValue = !1, this.size = "md", this.label = "", this.hoverValue = -1, this.springs = new g(this), this.popSprings = [], this.uid = Math.random().toString(36).slice(2, 7), this.handleKeyDown = (t) => {
      if (this.readonly || this.disabled) return;
      const e = this.allowHalf ? 0.5 : 1;
      switch (t.key) {
        case "ArrowRight":
        case "ArrowUp":
          t.preventDefault(), this.commit(this.value + e, Math.ceil(this.value + e) - 1);
          break;
        case "ArrowLeft":
        case "ArrowDown":
          t.preventDefault(), this.commit(this.value - e);
          break;
        case "Home":
          t.preventDefault(), this.commit(0);
          break;
        case "End":
          t.preventDefault(), this.commit(this.max, this.max - 1);
          break;
        case "0":
          t.preventDefault(), this.commit(0);
          break;
      }
    };
  }
  static {
    this.styles = [
      x,
      $,
      v`
      :host {
        display: inline-block;
        --_star: 20px;
      }

      :host([size='sm']) {
        --_star: 16px;
      }

      :host([size='lg']) {
        --_star: 26px;
      }

      .bar {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        outline: none;
        border-radius: var(--t-radius-sm);
      }

      .bar:focus-visible {
        box-shadow: var(--t-focus-ring);
      }

      .star-btn {
        appearance: none;
        position: relative;
        width: var(--_star);
        height: var(--_star);
        padding: 0;
        border: 0;
        background: transparent;
        cursor: pointer;
        display: inline-grid;
        place-items: center;
        will-change: transform;
      }

      :host([readonly]) .star-btn,
      :host([disabled]) .star-btn {
        cursor: default;
      }

      :host([disabled]) .bar {
        opacity: 0.45;
      }

      .star-btn svg {
        width: 100%;
        height: 100%;
        display: block;
      }

      .star-empty {
        fill: var(--t-track-off);
      }

      .star-fill {
        fill: light-dark(#D97706, #FBBF24);
      }

      .readout {
        margin-left: 8px;
        font-family: var(--t-font-mono);
        font-size: var(--t-text-xs);
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        color: var(--t-fg-secondary);
      }
    `
    ];
  }
  firstUpdated() {
    this.ensurePopSprings(), this.syncValidity({
      formValue: String(this.value),
      isEmpty: this.value <= 0
    });
  }
  updated(t) {
    super.updated(t), t.has("max") && this.ensurePopSprings(), (t.has("value") || t.has("disabled") || t.has("required")) && this.syncValidity({
      formValue: String(this.value),
      isEmpty: this.value <= 0
    });
  }
  ensurePopSprings() {
    for (; this.popSprings.length < this.max; ) {
      const t = this.popSprings.length, e = this.springs.create(1, "snappy", (s) => {
        const a = this.starBtns?.[t];
        a && (a.style.transform = `scale3d(${s.toFixed(4)}, ${s.toFixed(4)}, 1)`);
      });
      e.setParams({ stiffness: 580, damping: 22, mass: 1, precision: 2e-3 }), this.popSprings.push(e);
    }
  }
  triggerPop(t) {
    const e = this.popSprings[t];
    e && (e.jump(0.8), e.set(1, 3.8));
  }
  valueFromPointer(t, e) {
    if (!this.allowHalf) return t + 1;
    const s = e.currentTarget.getBoundingClientRect();
    return e.clientX - s.left < s.width / 2 ? t + 0.5 : t + 1;
  }
  commit(t, e = -1) {
    if (this.readonly || this.disabled) return;
    const s = Math.max(0, Math.min(this.max, t));
    this.value = s, e >= 0 && this.triggerPop(e), this.dispatchEvent(
      new CustomEvent("t-change", {
        detail: { value: s },
        bubbles: !0,
        composed: !0
      })
    );
  }
  render() {
    const t = this.hoverValue >= 0 ? this.hoverValue : this.value;
    return h`
      <div class="field">
        ${this.label ? h`<span class="label">${this.label}</span>` : c}
        <div
          class="bar"
          part="base"
          role="slider"
          tabindex=${this.disabled ? -1 : 0}
          aria-label=${this.label || "Rating"}
          aria-valuemin="0"
          aria-valuemax=${String(this.max)}
          aria-valuenow=${String(this.value)}
          @pointerleave=${() => {
      this.hoverValue = -1;
    }}
          @keydown=${this.handleKeyDown}
        >
          ${Array.from({ length: this.max }, (e, s) => {
      const a = t - s, o = a >= 1 ? "full" : a >= 0.5 ? "half" : "empty", n = `t-rate-${this.uid}-${s}`;
      return h`
              <button
                type="button"
                class="star-btn"
                tabindex="-1"
                aria-label=${`${s + 1} star`}
                ?disabled=${this.disabled}
                @pointermove=${(u) => {
        this.readonly || this.disabled || (this.hoverValue = this.valueFromPointer(s, u));
      }}
                @click=${(u) => {
        if (this.readonly || this.disabled) return;
        const m = this.valueFromPointer(s, u);
        this.commit(m === this.value ? 0 : m, s);
      }}
              >
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  ${o === "half" ? f`
                        <defs>
                          <clipPath id=${n}>
                            <rect x="0" y="0" width="8" height="16" />
                          </clipPath>
                        </defs>
                        <path class="star-empty" d=${d} />
                        <path class="star-fill" d=${d} clip-path=${`url(#${n})`} />
                      ` : f`
                        <path
                          class=${o === "full" ? "star-fill" : "star-empty"}
                          d=${d}
                        />
                      `}
                </svg>
              </button>
            `;
    })}
          ${this.showValue ? h`<span class="readout">${t.toFixed(this.allowHalf ? 1 : 0)} / ${this.max}</span>` : c}
        </div>
      </div>
    `;
  }
}
i([
  l({ type: Number })
], r.prototype, "value");
i([
  l({ type: Number })
], r.prototype, "max");
i([
  l({ type: Boolean, attribute: "allow-half", reflect: !0 })
], r.prototype, "allowHalf");
i([
  l({ type: Boolean, reflect: !0 })
], r.prototype, "readonly");
i([
  l({ type: Boolean, attribute: "show-value" })
], r.prototype, "showValue");
i([
  l({ type: String, reflect: !0 })
], r.prototype, "size");
i([
  l({ type: String })
], r.prototype, "label");
i([
  b()
], r.prototype, "hoverValue");
i([
  y(".star-btn")
], r.prototype, "starBtns");
export {
  r as TRating
};

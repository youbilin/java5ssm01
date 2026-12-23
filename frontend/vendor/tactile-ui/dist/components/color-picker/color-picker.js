import { css as y, html as d, nothing as b } from "lit";
import { property as c, state as f, query as v } from "lit/decorators.js";
import { DismissableController as w } from "../../controllers/dismissable.js";
import { SpringController as E } from "../../controllers/spring-controller.js";
import { positionFloating as $, autoUpdateFloating as S } from "../../primitives/floating.js";
import { applyPanelSpringFrame as F, floatingOriginForSide as k, PANEL_OPEN_SPRING as C, PANEL_CLOSE_SPRING as H } from "../../primitives/floating-panel.js";
import { FormControlElement as B } from "../../primitives/form-control.js";
import { fieldStyles as P, popoverPanelStyles as V } from "../../styles/primitives.js";
import { sharedStyles as D } from "../../styles/shared.js";
var A = Object.defineProperty, o = (l, t, r, e) => {
  for (var i = void 0, s = l.length - 1, h; s >= 0; s--)
    (h = l[s]) && (i = h(t, r, i) || i);
  return i && A(t, r, i), i;
};
const M = [
  "#18181B",
  "#52525B",
  "#246BEB",
  "#0EA5E9",
  "#15803D",
  "#22C55E",
  "#D97706",
  "#DC2626",
  "#E11D48",
  "#7C3AED"
];
function u(l) {
  const t = l.trim().replace(/^#/, "");
  return /^[0-9a-fA-F]{3}$/.test(t) ? `#${t[0]}${t[0]}${t[1]}${t[1]}${t[2]}${t[2]}`.toUpperCase() : /^[0-9a-fA-F]{6}$/.test(t) ? `#${t}`.toUpperCase() : null;
}
function z(l) {
  const t = u(l) ?? "#246BEB", r = parseInt(t.slice(1, 3), 16) / 255, e = parseInt(t.slice(3, 5), 16) / 255, i = parseInt(t.slice(5, 7), 16) / 255, s = Math.max(r, e, i), h = Math.min(r, e, i), p = s - h;
  let n = 0;
  p !== 0 && (s === r ? n = (e - i) / p % 6 : s === e ? n = (i - r) / p + 2 : n = (r - e) / p + 4, n *= 60, n < 0 && (n += 360));
  const g = s === 0 ? 0 : p / s;
  return { h: n, s: g, v: s };
}
function m(l, t, r) {
  const e = r * t, i = e * (1 - Math.abs(l / 60 % 2 - 1)), s = r - e;
  let h = 0, p = 0, n = 0;
  l < 60 ? [h, p, n] = [e, i, 0] : l < 120 ? [h, p, n] = [i, e, 0] : l < 180 ? [h, p, n] = [0, e, i] : l < 240 ? [h, p, n] = [0, i, e] : l < 300 ? [h, p, n] = [i, 0, e] : [h, p, n] = [e, 0, i];
  const g = (x) => Math.round((x + s) * 255).toString(16).padStart(2, "0");
  return `#${g(h)}${g(p)}${g(n)}`.toUpperCase();
}
class a extends B {
  constructor() {
    super(), this.value = "#246BEB", this.swatches = M, this.label = "", this.hint = "", this.error = "", this.inline = !1, this.size = "md", this.open = !1, this.hue = 219, this.sat = 0.85, this.val = 0.92, this.hexDraft = "#246BEB", this.copied = !1, this.springs = new E(this), this.currentSide = "bottom", this.draggingSV = !1, this.draggingHue = !1, this.handleCopy = async () => {
      try {
        await navigator.clipboard.writeText(this.value), this.copied = !0, window.setTimeout(() => {
          this.copied = !1;
        }, 1200);
      } catch {
      }
    }, new w(this, {
      isOpen: () => this.open && !this.inline,
      onDismiss: () => {
        this.open = !1;
      },
      getBoundary: () => this
    });
  }
  connectedCallback() {
    super.connectedCallback(), this.syncFromHex(this.value);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.cleanupFloating?.(), this.cleanupFloating = void 0;
  }
  formResetCallback() {
    this.value = "#246BEB", this.syncFromHex(this.value), this.syncValidity({ formValue: this.value, isEmpty: !1, error: this.error });
  }
  static {
    this.styles = [
      D,
      P,
      V,
      y`
      :host {
        display: block;
      }

      .trigger {
        appearance: none;
        width: 100%;
        height: var(--t-control-h-md);
        padding: 0 10px 0 8px;
        border: 0;
        border-radius: var(--t-radius-md);
        background-color: var(--t-btn-sec-bg);
        box-shadow: var(--t-shadow-control);
        color: var(--t-fg-primary);
        display: flex;
        align-items: center;
        gap: 9px;
        cursor: pointer;
        outline: none;
        transition: box-shadow 130ms var(--t-ease-out);
      }

      :host([size='sm']) .trigger {
        height: var(--t-control-h-sm);
      }

      :host([size='lg']) .trigger {
        height: var(--t-control-h-lg);
      }

      .trigger:hover:not(:disabled):not(:focus-visible):not([data-open]) {
        box-shadow: var(--t-shadow-control-hover);
      }

      .trigger:focus-visible,
      .trigger[data-open] {
        box-shadow: var(--t-shadow-field-focus);
      }

      .trigger:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      .swatch-jewel {
        width: 20px;
        height: 20px;
        border-radius: 5px;
        flex-shrink: 0;
        box-shadow:
          inset 0 0 0 1px rgba(0, 0, 0, 0.16),
          inset 0 1px 0 rgba(255, 255, 255, 0.25);
      }

      .hex-label {
        font-family: var(--t-font-mono);
        font-size: var(--t-text-xs);
        font-weight: 500;
        letter-spacing: 0.03em;
        flex: 1;
        text-align: left;
      }

      .board-card {
        width: 236px;
        padding: 12px;
        border-radius: var(--t-radius-lg);
        background-color: var(--t-bg-elevated);
        box-shadow: var(--t-shadow-card);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .panel[popover] {
        padding: 0;
        background: transparent;
        box-shadow: none;
      }

      .panel[popover] .board-card {
        box-shadow: var(--t-shadow-popover);
      }

      .sv-board {
        position: relative;
        width: 100%;
        height: 132px;
        border-radius: var(--t-radius-sm);
        overflow: hidden;
        cursor: crosshair;
        touch-action: none;
        box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.14);
      }

      .sv-board::before {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(90deg, #fff 0%, transparent 100%);
      }

      .sv-board::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(0deg, #000 0%, transparent 100%);
      }

      .sv-thumb {
        position: absolute;
        z-index: 2;
        width: 14px;
        height: 14px;
        border-radius: 99px;
        transform: translate(-50%, -50%);
        border: 2px solid #fff;
        box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.45);
        pointer-events: none;
      }

      .hue-rail {
        position: relative;
        width: 100%;
        height: 12px;
        border-radius: 99px;
        background: linear-gradient(
          90deg,
          #ff0000 0%,
          #ffff00 17%,
          #00ff00 33%,
          #00ffff 50%,
          #0000ff 67%,
          #ff00ff 83%,
          #ff0000 100%
        );
        cursor: ew-resize;
        touch-action: none;
        box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.14);
      }

      .hue-thumb {
        position: absolute;
        top: 50%;
        width: 14px;
        height: 14px;
        border-radius: 99px;
        transform: translate(-50%, -50%);
        background-color: #fff;
        box-shadow:
          0 0 0 1.5px rgba(0, 0, 0, 0.25),
          0 1px 2px rgba(0, 0, 0, 0.25);
        pointer-events: none;
      }

      .hex-row {
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .hex-input {
        flex: 1;
        min-width: 0;
        height: 28px;
        padding: 0 8px;
        border: 0;
        border-radius: var(--t-radius-xs);
        background-color: var(--t-bg-sunken);
        box-shadow: inset 0 0 0 1px var(--t-hairline-control);
        color: var(--t-fg-primary);
        font-family: var(--t-font-mono);
        font-size: 11.5px;
        outline: none;
      }

      .hex-input:focus {
        box-shadow: var(--t-shadow-field-focus);
      }

      .copy-btn {
        appearance: none;
        height: 28px;
        padding: 0 8px;
        border: 0;
        border-radius: var(--t-radius-xs);
        background-color: var(--t-btn-sec-bg);
        box-shadow: var(--t-shadow-control);
        color: var(--t-fg-secondary);
        font-family: var(--t-font-sans);
        font-size: 11px;
        font-weight: 500;
        cursor: pointer;
        flex-shrink: 0;
      }

      .copy-btn:hover {
        color: var(--t-fg-primary);
      }

      .swatches {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 6px;
      }

      .sw {
        appearance: none;
        height: 22px;
        padding: 0;
        border: 0;
        border-radius: 5px;
        cursor: pointer;
        box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.14);
        transition: transform 90ms var(--t-ease-out);
      }

      .sw:hover {
        transform: scale3d(1.08, 1.08, 1);
      }

      .sw[data-active] {
        box-shadow:
          0 0 0 2px var(--t-bg-elevated),
          0 0 0 3.5px var(--t-accent);
      }
    `
    ];
  }
  firstUpdated() {
    this.panelSpring = this.springs.create(
      0,
      "snappy",
      (t) => {
        this.panelEl && F(this.panelEl, t, this.currentSide);
      },
      () => {
        !this.open && this.panelEl?.matches(":popover-open") && (this.panelEl.removeAttribute("data-closing"), this.panelEl.hidePopover(), this.cleanupFloating?.(), this.cleanupFloating = void 0);
      }
    ), this.syncValidity({ formValue: this.value, isEmpty: !this.value, error: this.error });
  }
  updated(t) {
    super.updated(t), t.has("value") && !this.draggingSV && !this.draggingHue && this.syncFromHex(this.value), t.has("open") && !this.inline && this.syncPopover();
  }
  syncFromHex(t) {
    const r = u(t);
    if (!r) return;
    const { h: e, s: i, v: s } = z(r);
    this.hue = e, this.sat = i, this.val = s, this.hexDraft = r;
  }
  positionPanel() {
    if (!this.triggerEl || !this.panelEl) return;
    const t = $(this.triggerEl, this.panelEl, {
      placement: "bottom-start",
      offset: 6
    });
    this.currentSide = t.side, this.panelEl.style.transformOrigin = k(t.side);
  }
  syncPopover() {
    const t = this.panelEl;
    !t || !this.panelSpring || (this.open && !this.disabled ? (t.removeAttribute("data-closing"), t.matches(":popover-open") || (t.showPopover(), this.panelSpring.jump(0)), this.positionPanel(), !this.cleanupFloating && this.triggerEl && (this.cleanupFloating = S(this.triggerEl, t, () => {
      this.positionPanel();
    })), this.panelSpring.setParams(C), this.panelSpring.set(1), this.panelSpring.step(1 / 120)) : t.matches(":popover-open") && (t.setAttribute("data-closing", ""), this.panelSpring.setParams(H), this.panelSpring.set(0), this.panelSpring.step(1 / 120)));
  }
  emitHex(t, r) {
    this.value = t, this.hexDraft = t, this.syncValidity({ formValue: t, isEmpty: !1, error: this.error }), this.dispatchEvent(
      new CustomEvent("t-input", {
        detail: { value: t },
        bubbles: !0,
        composed: !0
      })
    ), r && this.dispatchEvent(
      new CustomEvent("t-change", {
        detail: { value: t },
        bubbles: !0,
        composed: !0
      })
    );
  }
  updateSVFromEvent(t, r) {
    if (!this.svEl) return;
    const e = this.svEl.getBoundingClientRect(), i = Math.min(1, Math.max(0, (t.clientX - e.left) / e.width)), s = Math.min(1, Math.max(0, 1 - (t.clientY - e.top) / e.height));
    this.sat = i, this.val = s, this.emitHex(m(this.hue, i, s), r);
  }
  updateHueFromEvent(t, r) {
    if (!this.hueEl) return;
    const e = this.hueEl.getBoundingClientRect(), i = Math.min(359.9, Math.max(0, (t.clientX - e.left) / e.width * 360));
    this.hue = i, this.emitHex(m(i, this.sat, this.val), r);
  }
  renderBoard() {
    const t = `hsl(${this.hue.toFixed(1)}, 100%, 50%)`, r = u(this.value) ?? "#246BEB";
    return d`
      <div class="board-card" part="card">
        <div
          class="sv-board"
          style=${`background-color: ${t}`}
          @pointerdown=${(e) => {
      this.draggingSV = !0, e.currentTarget.setPointerCapture(e.pointerId), this.updateSVFromEvent(e, !1);
    }}
          @pointermove=${(e) => {
      this.draggingSV && this.updateSVFromEvent(e, !1);
    }}
          @pointerup=${(e) => {
      this.draggingSV && (this.draggingSV = !1, this.updateSVFromEvent(e, !0));
    }}
        >
          <span
            class="sv-thumb"
            style=${`left: ${(this.sat * 100).toFixed(2)}%; top: ${((1 - this.val) * 100).toFixed(2)}%; background: ${r}`}
          ></span>
        </div>

        <div
          class="hue-rail"
          @pointerdown=${(e) => {
      this.draggingHue = !0, e.currentTarget.setPointerCapture(e.pointerId), this.updateHueFromEvent(e, !1);
    }}
          @pointermove=${(e) => {
      this.draggingHue && this.updateHueFromEvent(e, !1);
    }}
          @pointerup=${(e) => {
      this.draggingHue && (this.draggingHue = !1, this.updateHueFromEvent(e, !0));
    }}
        >
          <span
            class="hue-thumb"
            style=${`left: ${(this.hue / 360 * 100).toFixed(2)}%`}
          ></span>
        </div>

        <div class="hex-row">
          <input
            type="text"
            class="hex-input"
            aria-label="Hex color"
            .value=${this.hexDraft}
            @input=${(e) => {
      const i = e.target.value;
      this.hexDraft = i;
      const s = u(i);
      s && (this.syncFromHex(s), this.emitHex(s, !0));
    }}
          />
          <button type="button" class="copy-btn" @click=${this.handleCopy}>
            ${this.copied ? "Copied" : "Copy"}
          </button>
        </div>

        <div class="swatches">
          ${this.swatches.map((e) => {
      const i = u(e) ?? e;
      return d`
              <button
                type="button"
                class="sw"
                style=${`background-color: ${i}`}
                aria-label=${i}
                ?data-active=${i === r}
                @click=${() => {
        this.syncFromHex(i), this.emitHex(i, !0);
      }}
              ></button>
            `;
    })}
        </div>
      </div>
    `;
  }
  render() {
    const t = u(this.value) ?? "#246BEB";
    return d`
      <div class="field">
        ${this.label ? d`
              <label class="label" @click=${() => this.triggerEl?.focus()}>
                ${this.label}
                ${this.required ? d`<span class="req">*</span>` : b}
              </label>
            ` : b}

        ${this.inline ? this.renderBoard() : d`
              <button
                type="button"
                class="trigger"
                part="trigger"
                ?disabled=${this.disabled}
                ?data-open=${this.open}
                aria-haspopup="dialog"
                aria-expanded=${this.open ? "true" : "false"}
                @click=${() => {
      this.disabled || (this.open = !this.open);
    }}
              >
                <span class="swatch-jewel" style=${`background-color: ${t}`}></span>
                <span class="hex-label">${t}</span>
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" style="color: var(--t-fg-muted)">
                  <path d="M4.2 6.2L8 10l3.8-3.8" />
                </svg>
              </button>
              <div class="panel" part="panel" popover="manual">${this.renderBoard()}</div>
            `}

        ${this.error ? d`<div class="meta error">${this.error}</div>` : this.hint ? d`<div class="meta">${this.hint}</div>` : b}
      </div>
    `;
  }
}
o([
  c({ type: String })
], a.prototype, "value");
o([
  c({ attribute: !1 })
], a.prototype, "swatches");
o([
  c({ type: String })
], a.prototype, "label");
o([
  c({ type: String })
], a.prototype, "hint");
o([
  c({ type: String })
], a.prototype, "error");
o([
  c({ type: Boolean, reflect: !0 })
], a.prototype, "inline");
o([
  c({ type: String, reflect: !0 })
], a.prototype, "size");
o([
  c({ type: Boolean, reflect: !0 })
], a.prototype, "open");
o([
  f()
], a.prototype, "hue");
o([
  f()
], a.prototype, "sat");
o([
  f()
], a.prototype, "val");
o([
  f()
], a.prototype, "hexDraft");
o([
  f()
], a.prototype, "copied");
o([
  v(".trigger")
], a.prototype, "triggerEl");
o([
  v(".panel")
], a.prototype, "panelEl");
o([
  v(".sv-board")
], a.prototype, "svEl");
o([
  v(".hue-rail")
], a.prototype, "hueEl");
export {
  a as TColorPicker
};

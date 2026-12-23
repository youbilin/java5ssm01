import { css as f, nothing as d, html as p } from "lit";
import { property as h, state as g, query as m, queryAll as v } from "lit/decorators.js";
import { SpringController as b } from "../../controllers/spring-controller.js";
import { FormControlElement as y } from "../../primitives/form-control.js";
import { fieldStyles as x } from "../../styles/primitives.js";
import { sharedStyles as w } from "../../styles/shared.js";
var k = Object.defineProperty, a = (u, t, e, s) => {
  for (var r = void 0, n = u.length - 1, i; n >= 0; n--)
    (i = u[n]) && (r = i(t, e, r) || r);
  return r && k(t, e, r), r;
};
class l extends y {
  constructor() {
    super(...arguments), this.length = 6, this.value = "", this.type = "numeric", this.mask = !1, this.separatorAt = 0, this.size = "md", this.label = "", this.hint = "", this.error = "", this.focusedIndex = -1, this.springs = new b(this), this.cellPopSprings = [], this.initialValue = "";
  }
  connectedCallback() {
    super.connectedCallback(), this.initialValue = this.value;
  }
  formResetCallback() {
    this.value = this.initialValue, this.syncFormState();
  }
  static {
    this.styles = [
      w,
      x,
      f`
      :host {
        display: block;
      }

      .row {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 4px 2px;
        margin: -4px -2px;
        will-change: transform;
      }

      .cell {
        appearance: none;
        width: 38px;
        height: 44px;
        padding: 0;
        border: 0;
        border-radius: var(--t-radius-md);
        background-color: var(--t-btn-sec-bg);
        box-shadow: var(--t-shadow-control);
        color: var(--t-fg-primary);
        font-family: var(--t-font-mono);
        font-size: 16px;
        font-weight: 600;
        text-align: center;
        caret-color: var(--t-accent);
        outline: none;
        will-change: transform;
        transition:
          box-shadow 150ms var(--t-ease-out),
          background-color var(--t-dur-fast) var(--t-ease-out);
      }

      :host([size='sm']) .cell {
        width: 32px;
        height: 36px;
        font-size: 14px;
        border-radius: var(--t-radius-sm);
      }

      :host([size='lg']) .cell {
        width: 44px;
        height: 52px;
        font-size: 19px;
      }

      .cell[data-filled] {
        background-color: var(--t-bg-elevated);
        box-shadow:
          inset 0 0 0 1px var(--t-hairline-strong),
          0 1px 0 var(--t-btn-sec-lip);
      }

      .cell:hover:not(:disabled):not(:focus):not([data-invalid]) {
        background-color: var(--t-bg-elevated);
        box-shadow:
          inset 0 0 0 1px var(--t-field-focus-border),
          0 0 0 2.5px var(--t-field-glow-ring),
          0 0 10px 0 var(--t-field-glow-ring);
      }

      .cell:focus,
      .cell:focus:hover {
        background-color: var(--t-bg-elevated);
        box-shadow: var(--t-shadow-field-focus);
      }

      .cell[data-invalid] {
        box-shadow: inset 0 0 0 1px var(--t-danger);
      }

      .cell[data-invalid]:hover:not(:disabled):not(:focus) {
        box-shadow:
          inset 0 0 0 1px var(--t-danger),
          0 0 0 2.5px var(--t-field-invalid-ring);
      }

      .cell[data-invalid]:focus,
      .cell[data-invalid]:focus:hover {
        box-shadow: var(--t-shadow-field-invalid-focus);
      }

      .cell:disabled {
        opacity: 0.48;
        cursor: not-allowed;
      }

      .sep {
        width: 8px;
        height: 1.5px;
        border-radius: 99px;
        background-color: var(--t-hairline-strong);
        margin: 0 2px;
        flex-shrink: 0;
      }
    `
    ];
  }
  firstUpdated() {
    this.shakeSpring = this.springs.create(0, "snappy", (t) => {
      this.rowEl && (this.rowEl.style.transform = `translate3d(${t.toFixed(2)}px, 0, 0)`);
    }), this.shakeSpring.setParams({ stiffness: 900, damping: 20, mass: 1, precision: 0.05 }), this.ensurePopSprings(), this.syncFormState();
  }
  updated(t) {
    super.updated(t), t.has("length") && this.ensurePopSprings(), t.has("error") && this.error && this.shakeSpring && this.triggerShake(), (t.has("value") || t.has("length") || t.has("error") || t.has("required") || t.has("disabled")) && this.syncFormState();
  }
  ensurePopSprings() {
    for (; this.cellPopSprings.length < this.length; ) {
      const t = this.cellPopSprings.length, e = this.springs.create(1, "snappy", (s) => {
        const r = this.cellEls?.[t];
        r && (r.style.transform = `scale3d(${s.toFixed(4)}, ${s.toFixed(4)}, 1)`);
      });
      e.setParams({ stiffness: 620, damping: 26, mass: 1, precision: 2e-3 }), this.cellPopSprings.push(e);
    }
  }
  triggerPop(t) {
    const e = this.cellPopSprings[t];
    e && (e.jump(0.88), e.set(1, 2.2));
  }
  triggerShake() {
    this.shakeSpring && (this.shakeSpring.jump(0), this.shakeSpring.set(0, 160));
  }
  isValidChar(t) {
    return t ? this.type === "numeric" ? /^[0-9]$/.test(t) : /^[a-zA-Z0-9]$/.test(t) : !1;
  }
  getChars() {
    const t = [];
    for (let e = 0; e < this.length; e++)
      t.push(this.value[e] ?? "");
    return t;
  }
  syncFormState() {
    const t = this.value.slice(0, this.length);
    this.syncValidity({
      formValue: t || null,
      isEmpty: t.length < this.length,
      error: this.error,
      anchor: this.cellEls?.[0],
      missingMessage: `Please enter all ${this.length} characters`
    });
  }
  commitValue(t, e = !0) {
    const s = t.join("").slice(0, this.length);
    this.value = s, this.syncFormState(), this.dispatchEvent(
      new CustomEvent("t-input", {
        detail: { value: s },
        bubbles: !0,
        composed: !0
      })
    ), this.dispatchEvent(
      new CustomEvent("t-change", {
        detail: { value: s },
        bubbles: !0,
        composed: !0
      })
    ), e && s.length === this.length && this.dispatchEvent(
      new CustomEvent("t-complete", {
        detail: { value: s },
        bubbles: !0,
        composed: !0
      })
    );
  }
  focusCell(t) {
    const e = Math.max(0, Math.min(this.length - 1, t)), s = this.cellEls?.[e];
    s && (s.focus(), s.select());
  }
  handleInput(t, e) {
    const s = e.target, r = s.value;
    if (!r) return;
    const n = r.split("").filter((c) => this.isValidChar(c));
    if (n.length === 0) {
      s.value = this.getChars()[t], this.triggerShake();
      return;
    }
    const i = this.getChars();
    let o = t;
    for (const c of n) {
      if (o >= this.length) break;
      i[o] = this.type === "alphanumeric" ? c.toUpperCase() : c, this.triggerPop(o), o += 1;
    }
    this.commitValue(i), s.value = this.mask ? i[t] ? "•" : "" : i[t], o < this.length ? this.focusCell(o) : this.focusCell(this.length - 1);
  }
  handleKeyDown(t, e) {
    const s = this.getChars();
    switch (e.key) {
      case "Backspace":
        e.preventDefault(), s[t] ? (s[t] = "", this.commitValue(s, !1)) : t > 0 && (s[t - 1] = "", this.commitValue(s, !1), this.focusCell(t - 1));
        break;
      case "ArrowLeft":
        e.preventDefault(), this.focusCell(t - 1);
        break;
      case "ArrowRight":
        e.preventDefault(), this.focusCell(t + 1);
        break;
      case "Home":
        e.preventDefault(), this.focusCell(0);
        break;
      case "End":
        e.preventDefault(), this.focusCell(this.length - 1);
        break;
      default:
        e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey && (this.isValidChar(e.key) || (e.preventDefault(), this.triggerShake()));
        break;
    }
  }
  handlePaste(t, e) {
    e.preventDefault();
    const r = (e.clipboardData?.getData("text") ?? "").split("").filter((o) => this.isValidChar(o));
    if (r.length === 0) {
      this.triggerShake();
      return;
    }
    const n = this.getChars();
    let i = t;
    for (const o of r) {
      if (i >= this.length) break;
      n[i] = this.type === "alphanumeric" ? o.toUpperCase() : o, this.triggerPop(i), i += 1;
    }
    this.commitValue(n), this.focusCell(Math.min(i, this.length - 1));
  }
  render() {
    const t = this.getChars();
    return p`
      <div class="field">
        ${this.label ? p`
              <label class="label" @click=${() => this.focusCell(Math.max(0, this.focusedIndex))}>
                ${this.label}
                ${this.required ? p`<span class="req">*</span>` : d}
              </label>
            ` : d}

        <div class="row" part="row" role="group" aria-label=${this.label || "Verification code"}>
          ${t.map((e, s) => p`
            ${this.separatorAt > 0 && s === this.separatorAt ? p`<span class="sep" aria-hidden="true"></span>` : d}
            <input
              class="cell"
              part="cell"
              type=${this.mask ? "password" : "text"}
              inputmode=${this.type === "numeric" ? "numeric" : "text"}
              autocomplete=${s === 0 ? "one-time-code" : "off"}
              maxlength="1"
              aria-label=${`Character ${s + 1} of ${this.length}`}
              ?disabled=${this.disabled}
              ?data-filled=${!!e}
              ?data-invalid=${!!this.error}
              .value=${e}
              @focus=${(r) => {
      this.focusedIndex = s, r.target.select();
    }}
              @blur=${() => {
      this.focusedIndex === s && (this.focusedIndex = -1);
    }}
              @input=${(r) => this.handleInput(s, r)}
              @keydown=${(r) => this.handleKeyDown(s, r)}
              @paste=${(r) => this.handlePaste(s, r)}
            />
          `)}
        </div>

        ${this.error ? p`<div class="meta error">${this.error}</div>` : this.hint ? p`<div class="meta">${this.hint}</div>` : d}
      </div>
    `;
  }
}
a([
  h({ type: Number })
], l.prototype, "length");
a([
  h({ type: String })
], l.prototype, "value");
a([
  h({ type: String })
], l.prototype, "type");
a([
  h({ type: Boolean, reflect: !0 })
], l.prototype, "mask");
a([
  h({ type: Number, attribute: "separator-at" })
], l.prototype, "separatorAt");
a([
  h({ type: String, reflect: !0 })
], l.prototype, "size");
a([
  h({ type: String })
], l.prototype, "label");
a([
  h({ type: String })
], l.prototype, "hint");
a([
  h({ type: String })
], l.prototype, "error");
a([
  g()
], l.prototype, "focusedIndex");
a([
  m(".row")
], l.prototype, "rowEl");
a([
  v(".cell")
], l.prototype, "cellEls");
export {
  l as TPinInput
};

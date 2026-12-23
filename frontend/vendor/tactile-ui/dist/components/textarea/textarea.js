import { css as c, nothing as d, html as i } from "lit";
import { property as s, state as m, query as f } from "lit/decorators.js";
import { FormControlElement as v } from "../../primitives/form-control.js";
import { fieldStyles as y, matteScrollbarStyles as b } from "../../styles/primitives.js";
import { sharedStyles as g } from "../../styles/shared.js";
var w = Object.defineProperty, e = (p, t, o, l) => {
  for (var r = void 0, n = p.length - 1, h; n >= 0; n--)
    (h = p[n]) && (r = h(t, o, r) || r);
  return r && w(t, o, r), r;
};
class a extends v {
  constructor() {
    super(...arguments), this.value = "", this.label = "", this.placeholder = "", this.hint = "", this.error = "", this.rows = 3, this.maxRows = 0, this.autoResize = !1, this.readonly = !1, this.showCount = !1, this.resize = "vertical", this.focused = !1, this.defaultValue = "", this.handleInput = (t) => {
      this.value = t.target.value, this.syncHeight(), this.dispatchEvent(
        new CustomEvent("t-input", {
          detail: { value: this.value },
          bubbles: !0,
          composed: !0
        })
      );
    }, this.handleChange = () => {
      this.dispatchEvent(
        new CustomEvent("t-change", {
          detail: { value: this.value },
          bubbles: !0,
          composed: !0
        })
      );
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.defaultValue = this.value;
  }
  static {
    this.styles = [
      g,
      y,
      b,
      c`
      :host {
        display: block;
        width: 100%;
      }

      .well {
        display: flex;
        border: 0;
        border-radius: var(--t-input-radius, var(--t-radius-md));
        background-color: var(--t-bg-surface);
        box-shadow: inset 0 0 0 1px var(--t-hairline-control);
        transition:
          background-color var(--t-dur-fast) var(--t-ease-out),
          box-shadow 170ms var(--t-ease-out);
      }

      .well:hover:not([data-disabled]):not([data-focused]) {
        box-shadow: inset 0 0 0 1px var(--t-hairline-strong);
      }

      .well[data-focused] {
        background-color: var(--t-bg-surface);
        box-shadow: var(--t-shadow-field-focus);
      }

      .well[data-invalid] {
        box-shadow: inset 0 0 0 1px var(--t-danger);
      }

      .well[data-invalid][data-focused] {
        box-shadow: var(--t-shadow-field-invalid-focus);
      }

      .well[data-disabled] {
        opacity: 0.45;
        cursor: not-allowed;
      }

      textarea {
        width: 100%;
        min-height: 68px;
        padding: 8px var(--t-space-2-5);
        margin: 0;
        border: 0;
        border-radius: inherit;
        background: transparent;
        color: var(--t-fg-primary);
        font-family: inherit;
        font-size: var(--t-text-md);
        line-height: var(--t-leading-normal);
        outline: none;
      }

      textarea::placeholder {
        color: var(--t-fg-muted);
      }

      textarea:disabled {
        cursor: not-allowed;
      }

      .meta-row {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 12px;
        min-height: 15px;
      }

      .meta {
        min-width: 0;
      }

      .count {
        margin-left: auto;
        font-family: var(--t-font-mono);
        font-size: 11px;
        font-variant-numeric: tabular-nums;
        color: var(--t-fg-muted);
        white-space: nowrap;
        flex-shrink: 0;
        transition: color var(--t-dur-fast) var(--t-ease-out);
      }

      .count[data-state='warn'] {
        color: var(--t-warning);
      }

      .count[data-state='limit'] {
        color: var(--t-danger);
      }
    `
    ];
  }
  firstUpdated() {
    this.syncFormState(), this.syncHeight();
  }
  updated(t) {
    super.updated(t), (t.has("value") || t.has("required") || t.has("error") || t.has("disabled")) && this.syncFormState(), (t.has("value") || t.has("autoResize") || t.has("maxRows")) && this.syncHeight();
  }
  syncHeight() {
    const t = this.textareaEl;
    if (!t) return;
    if (!this.autoResize) {
      t.style.height = "", t.style.overflowY = "";
      return;
    }
    t.style.height = "auto";
    let o = t.scrollHeight;
    if (this.maxRows > 0) {
      const l = getComputedStyle(t), r = Number.parseFloat(l.lineHeight) || 20, n = Number.parseFloat(l.paddingTop) || 0, h = Number.parseFloat(l.paddingBottom) || 0, u = r * this.maxRows + n + h;
      o > u ? (o = u, t.style.overflowY = "auto") : t.style.overflowY = "hidden";
    } else
      t.style.overflowY = "hidden";
    t.style.height = `${Math.ceil(o)}px`;
  }
  syncFormState() {
    this.syncValidity({
      formValue: this.value,
      isEmpty: !this.value.trim(),
      error: this.error,
      anchor: this.textareaEl
    });
  }
  formResetCallback() {
    this.value = this.defaultValue;
  }
  focus(t) {
    this.textareaEl?.focus(t);
  }
  render() {
    const t = !!this.error, o = this.value.length, l = this.maxlength !== void 0 && Number.isFinite(this.maxlength), r = l && this.maxlength > 0 ? o / this.maxlength : 0, n = r >= 1 ? "limit" : r >= 0.85 ? "warn" : "", u = !!(this.error || this.hint) || this.showCount;
    return i`
      <div class="field">
        ${this.label ? i`
              <label class="label" part="label" @click=${() => this.focus()}>
                <span>${this.label}</span>
                ${this.required ? i`<span class="req" aria-hidden="true">*</span>` : d}
              </label>
            ` : d}

        <div
          part="well"
          class="well"
          ?data-focused=${this.focused}
          ?data-invalid=${t}
          ?data-disabled=${this.disabled}
        >
          <textarea
            part="textarea"
            rows=${this.rows}
            style=${`resize: ${this.autoResize ? "none" : this.resize};`}
            .value=${this.value}
            placeholder=${this.placeholder}
            ?disabled=${this.disabled}
            ?readonly=${this.readonly}
            ?required=${this.required}
            maxlength=${this.maxlength ?? d}
            aria-invalid=${t ? "true" : "false"}
            @focus=${() => {
      this.focused = !0;
    }}
            @blur=${() => {
      this.focused = !1;
    }}
            @input=${this.handleInput}
            @change=${this.handleChange}
          ></textarea>
        </div>

        ${u ? i`
              <div class="meta-row">
                ${this.error ? i`<div class="meta error" part="error" role="alert">${this.error}</div>` : this.hint ? i`<div class="meta" part="hint">${this.hint}</div>` : i`<span></span>`}
                ${this.showCount ? i`
                      <span class="count" part="count" data-state=${n}>
                        ${l ? `${o} / ${this.maxlength}` : `${o}`}
                      </span>
                    ` : d}
              </div>
            ` : d}
      </div>
    `;
  }
}
e([
  s({ type: String })
], a.prototype, "value");
e([
  s({ type: String })
], a.prototype, "label");
e([
  s({ type: String })
], a.prototype, "placeholder");
e([
  s({ type: String })
], a.prototype, "hint");
e([
  s({ type: String })
], a.prototype, "error");
e([
  s({ type: Number })
], a.prototype, "rows");
e([
  s({ type: Number, attribute: "max-rows" })
], a.prototype, "maxRows");
e([
  s({ type: Boolean, reflect: !0, attribute: "auto-resize" })
], a.prototype, "autoResize");
e([
  s({ type: Boolean, reflect: !0 })
], a.prototype, "readonly");
e([
  s({ type: Number })
], a.prototype, "maxlength");
e([
  s({ type: Boolean, attribute: "show-count" })
], a.prototype, "showCount");
e([
  s({ type: String })
], a.prototype, "resize");
e([
  m()
], a.prototype, "focused");
e([
  f("textarea")
], a.prototype, "textareaEl");
export {
  a as TTextarea
};

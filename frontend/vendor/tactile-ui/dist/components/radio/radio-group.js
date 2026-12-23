import { css as u, nothing as d, html as h } from "lit";
import { property as s } from "lit/decorators.js";
import { RovingTabindexController as p } from "../../controllers/roving-tabindex.js";
import { FormControlElement as f } from "../../primitives/form-control.js";
import { sharedStyles as v } from "../../styles/shared.js";
var m = Object.defineProperty, r = (o, e, t, a) => {
  for (var i = void 0, n = o.length - 1, c; n >= 0; n--)
    (c = o[n]) && (i = c(e, t, i) || i);
  return i && m(e, t, i), i;
};
class l extends f {
  constructor() {
    super(), this.value = "", this.label = "", this.orientation = "vertical", this.variant = "default", this.defaultValue = "", this.handleRadioSelect = (t) => {
      t.stopPropagation(), this.selectValue(t.detail.value);
    }, this.handleSpaceSelect = (t) => {
      if (t.key !== " ") return;
      const a = t.target;
      if (!a || a.tagName !== "T-RADIO") return;
      const i = a;
      i.isDisabled || (t.preventDefault(), this.selectValue(this.readRadioValue(i)));
    };
    const e = this;
    this.roving = new p(this, {
      getItems: () => this.getRadios(),
      isDisabled: (t) => t.disabled || t.hasAttribute("disabled") || e.disabled,
      get orientation() {
        return e.orientation;
      },
      onNavigate: (t) => {
        this.selectValue(this.readRadioValue(t));
      }
    });
  }
  connectedCallback() {
    super.connectedCallback(), this.defaultValue = this.value, this.addEventListener("t-radio-select", this.handleRadioSelect), this.addEventListener("keydown", this.handleSpaceSelect), customElements.whenDefined("t-radio").then(() => {
      this.syncRadios();
    });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.removeEventListener("t-radio-select", this.handleRadioSelect), this.removeEventListener("keydown", this.handleSpaceSelect);
  }
  static {
    this.styles = [
      v,
      u`
      :host {
        display: block;
        width: 100%;
      }

      .group {
        display: flex;
        flex-direction: column;
        gap: 7px;
      }

      .label {
        font-size: var(--t-text-sm);
        font-weight: 500;
        color: var(--t-fg-primary);
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }

      .req {
        color: var(--t-danger);
      }

      .items {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      :host([orientation='horizontal']) .items {
        flex-direction: row;
        flex-wrap: wrap;
        gap: 14px;
      }

      :host([variant='card'][orientation='horizontal']) .items {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
        gap: 10px;
      }
    `
    ];
  }
  getRadios() {
    return Array.from(this.children).filter(
      (e) => e.tagName === "T-RADIO"
    );
  }
  readRadioValue(e) {
    return e.value || e.getAttribute("value") || "";
  }
  syncRadios() {
    const e = this.getRadios();
    let t = null;
    for (const a of e) {
      const i = !!this.value && this.readRadioValue(a) === this.value;
      a.checked = i, a.variant = this.variant, a.groupDisabled = this.disabled, i && (t = a);
    }
    this.roving.syncTabindex(t), this.syncFormState();
  }
  syncFormState() {
    this.syncValidity({
      formValue: this.value || null,
      isEmpty: !this.value,
      missingMessage: "Please select an option"
    });
  }
  updated(e) {
    super.updated(e), (e.has("value") || e.has("variant") || e.has("disabled") || e.has("required")) && this.syncRadios();
  }
  formResetCallback() {
    this.value = this.defaultValue, this.syncRadios();
  }
  selectValue(e) {
    this.disabled || e === this.value || (this.value = e, this.syncRadios(), this.dispatchEvent(
      new CustomEvent("t-change", {
        detail: { value: e },
        bubbles: !0,
        composed: !0
      })
    ));
  }
  render() {
    return h`
      <div class="group">
        ${this.label ? h`
              <span class="label" part="label">
                <span>${this.label}</span>
                ${this.required ? h`<span class="req" aria-hidden="true">*</span>` : d}
              </span>
            ` : d}
        <div
          class="items"
          part="group"
          role="radiogroup"
          aria-label=${this.label || d}
          aria-orientation=${this.orientation}
        >
          <slot @slotchange=${() => this.syncRadios()}></slot>
        </div>
      </div>
    `;
  }
}
r([
  s({ type: String, reflect: !0 })
], l.prototype, "value");
r([
  s({ type: String })
], l.prototype, "label");
r([
  s({ type: String, reflect: !0 })
], l.prototype, "orientation");
r([
  s({ type: String, reflect: !0 })
], l.prototype, "variant");
export {
  l as TRadioGroup
};

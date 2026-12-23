import { LitElement as h } from "lit";
import { property as l } from "lit/decorators.js";
var u = Object.defineProperty, n = (r, t, e, s) => {
  for (var i = void 0, a = r.length - 1, d; a >= 0; a--)
    (d = r[a]) && (i = d(t, e, i) || i);
  return i && u(t, e, i), i;
};
class o extends h {
  constructor() {
    super(), this.name = "", this.disabled = !1, this.required = !1, this.internals = this.attachInternals();
  }
  static {
    this.formAssociated = !0;
  }
  static {
    this.shadowRootOptions = {
      ...h.shadowRootOptions,
      delegatesFocus: !0
    };
  }
  get form() {
    return this.internals.form;
  }
  get validity() {
    return this.internals.validity;
  }
  get validationMessage() {
    return this.internals.validationMessage;
  }
  checkValidity() {
    return this.internals.checkValidity();
  }
  reportValidity() {
    return this.internals.reportValidity();
  }
  setCustomState(t, e) {
    const s = this.internals.states;
    s && (e ? s.add(t) : s.delete(t));
  }
  syncValidity(t) {
    this.internals.setFormValue(this.disabled ? null : t.formValue);
    const e = !!t.error;
    e ? this.internals.setValidity({ customError: !0 }, t.error, t.anchor) : this.required && t.isEmpty ? this.internals.setValidity(
      { valueMissing: !0 },
      t.missingMessage ?? "This field is required",
      t.anchor
    ) : this.internals.setValidity({}), this.setCustomState("invalid", e || !this.internals.validity.valid);
  }
  formDisabledCallback(t) {
    this.disabled = t;
  }
  updated(t) {
    super.updated(t), t.has("disabled") && this.setCustomState("disabled", this.disabled);
  }
}
n([
  l({ type: String, reflect: !0 })
], o.prototype, "name");
n([
  l({ type: Boolean, reflect: !0 })
], o.prototype, "disabled");
n([
  l({ type: Boolean, reflect: !0 })
], o.prototype, "required");
export {
  o as FormControlElement
};

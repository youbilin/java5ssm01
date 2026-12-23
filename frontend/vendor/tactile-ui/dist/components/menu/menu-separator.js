import { LitElement as e, css as t, html as r } from "lit";
import { sharedStyles as s } from "../../styles/shared.js";
class i extends e {
  connectedCallback() {
    super.connectedCallback(), this.setAttribute("role", "separator");
  }
  static {
    this.styles = [
      s,
      t`
      :host {
        display: block;
        height: 1px;
        margin: 4px 2px;
        background-color: var(--t-divider);
        pointer-events: none;
      }
    `
    ];
  }
  render() {
    return r``;
  }
}
export {
  i as TMenuSeparator
};

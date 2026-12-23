import { LitElement as h, css as c, html as p } from "lit";
import { property as v, state as n } from "lit/decorators.js";
import { sharedStyles as u } from "../../styles/shared.js";
var f = Object.defineProperty, d = (o, r, e, l) => {
  for (var a = void 0, t = o.length - 1, i; t >= 0; t--)
    (i = o[t]) && (a = i(r, e, a) || a);
  return a && f(r, e, a), a;
};
class s extends h {
  constructor() {
    super(...arguments), this.variant = "raised", this.hasHeader = !1, this.hasFooter = !1;
  }
  static {
    this.styles = [
      u,
      c`
      :host {
        display: block;
        min-width: 0;
        --_pad: var(--t-card-padding, var(--t-card-pad));
        --_outer-r: var(--t-card-radius, var(--t-radius-lg));
      }

      .card {
        display: flex;
        flex-direction: column;
        min-width: 0;
        border-radius: var(--_outer-r);
        border: 0;
        overflow: hidden;
        transition:
          background-color var(--t-dur-fast) var(--t-ease-out),
          box-shadow var(--t-dur-fast) var(--t-ease-out);
      }

      :host([variant='raised']) .card,
      :host(:not([variant])) .card {
        background-color: var(--t-bg-surface);
        box-shadow: var(--t-shadow-card);
      }

      :host([variant='flat']) .card {
        background-color: var(--t-bg-surface);
        box-shadow: 0 0 0 1px var(--t-hairline);
      }

      :host([variant='sunken']) .card {
        background-color: var(--t-bg-sunken);
        box-shadow: none;
      }

      .header {
        padding: var(--_pad) var(--_pad) 0;
      }

      .body {
        min-width: 0;
        padding: var(--_pad);
      }

      .header:not([hidden]) + .body {
        padding-top: calc(var(--_pad) * 0.8);
      }

      .footer {
        padding: calc(var(--_pad) * 0.75) var(--_pad);
        background-color: var(--t-bg-sidebar);
        border-top: 1px solid var(--t-divider);
      }

      [hidden] {
        display: none;
      }
    `
    ];
  }
  syncSlot(r, e) {
    const a = e.target.assignedNodes({ flatten: !0 }).filter((t) => t.nodeType === Node.ELEMENT_NODE || !!t.textContent?.trim());
    r === "header" ? this.hasHeader = a.length > 0 : this.hasFooter = a.length > 0;
  }
  render() {
    return p`
      <section class="card" part="base">
        <div class="header" part="header" ?hidden=${!this.hasHeader}>
          <slot
            name="header"
            @slotchange=${(r) => this.syncSlot("header", r)}
          ></slot>
        </div>
        <div class="body" part="body">
          <slot></slot>
        </div>
        <div class="footer" part="footer" ?hidden=${!this.hasFooter}>
          <slot
            name="footer"
            @slotchange=${(r) => this.syncSlot("footer", r)}
          ></slot>
        </div>
      </section>
    `;
  }
}
d([
  v({ type: String, reflect: !0 })
], s.prototype, "variant");
d([
  n()
], s.prototype, "hasHeader");
d([
  n()
], s.prototype, "hasFooter");
export {
  s as TCard
};

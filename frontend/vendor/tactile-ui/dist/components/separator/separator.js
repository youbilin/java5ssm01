import { LitElement as g, css as c, nothing as d, html as l } from "lit";
import { property as p, state as x } from "lit/decorators.js";
import { sharedStyles as v } from "../../styles/shared.js";
var f = Object.defineProperty, n = (r, t, a, s) => {
  for (var e = void 0, o = r.length - 1, h; o >= 0; o--)
    (h = r[o]) && (e = h(t, a, e) || e);
  return e && f(t, a, e), e;
};
class i extends g {
  constructor() {
    super(...arguments), this.orientation = "horizontal", this.variant = "solid", this.align = "center", this.hasLabel = !1, this.handleSlotChange = (t) => {
      const a = t.target;
      this.hasLabel = a.assignedNodes({ flatten: !0 }).some((s) => s.nodeType === Node.ELEMENT_NODE || !!s.textContent?.trim());
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.setAttribute("role", "separator"), this.setAttribute("aria-orientation", this.orientation);
  }
  updated(t) {
    t.has("orientation") && this.setAttribute("aria-orientation", this.orientation);
  }
  static {
    this.styles = [
      v,
      c`
      :host {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        margin: var(--t-separator-spacing, 12px) 0;
      }

      :host([orientation='vertical']) {
        display: inline-flex;
        align-self: center;
        width: 1px;
        height: 13px;
        min-height: 13px;
        margin: 0 var(--t-separator-spacing, 10px);
        background: var(--t-hairline-strong);
      }

      :host([orientation='vertical'][variant='dashed']) {
        background: repeating-linear-gradient(
          180deg,
          var(--t-hairline-strong) 0 3px,
          transparent 3px 6px
        );
      }

      :host([orientation='vertical']) > * {
        display: none;
      }

      .tick {
        width: 1px;
        height: 7px;
        border-radius: 1px;
        background: var(--t-hairline-strong);
        flex-shrink: 0;
      }

      .line {
        flex: 1;
        min-width: 12px;
        height: 1px;
        background: var(--t-divider);
      }

      :host([variant='dashed']) .line {
        background: repeating-linear-gradient(
          90deg,
          var(--t-hairline-control) 0 3px,
          transparent 3px 6px
        );
      }

      :host([variant='dashed']) .line-start {
        -webkit-mask-image: linear-gradient(90deg, transparent, #000 14px, #000);
        mask-image: linear-gradient(90deg, transparent, #000 14px, #000);
      }

      :host([variant='dashed']) .line-end {
        -webkit-mask-image: linear-gradient(90deg, #000, #000 calc(100% - 14px), transparent);
        mask-image: linear-gradient(90deg, #000, #000 calc(100% - 14px), transparent);
      }

      :host([variant='notched']) {
        gap: 0;
      }

      :host([variant='notched']) .line {
        background: var(--t-hairline-control);
      }

      :host([variant='notched']) .label {
        margin: 0;
        display: inline-flex;
        align-items: center;
        height: 20px;
        padding: 0 8px;
        border-radius: var(--t-radius-xs);
        background: var(--t-bg-surface);
        box-shadow:
          inset 0 0 0 1px var(--t-hairline-control),
          0 1px 0 var(--t-btn-sec-lip);
        font-family: var(--t-font-mono);
        font-size: 10.5px;
        font-weight: 500;
        letter-spacing: 0.04em;
        color: var(--t-fg-secondary);
      }

      :host([align='start']) .line-start {
        flex: 0 0 18px;
      }

      :host([align='end']) .line-end {
        flex: 0 0 18px;
      }

      .line[hidden],
      .label[hidden] {
        display: none;
      }

      .label {
        font-size: var(--t-text-xs);
        color: var(--t-fg-muted);
        line-height: 1;
        white-space: nowrap;
        flex-shrink: 0;
      }
    `
    ];
  }
  render() {
    const t = this.variant === "notched";
    return l`
      ${t ? l`<span class="tick" aria-hidden="true"></span>` : d}
      <span class="line line-start" part="line"></span>
      <span class="label" part="label" ?hidden=${!this.hasLabel}>
        <slot @slotchange=${this.handleSlotChange}></slot>
      </span>
      <span class="line line-end" part="line" ?hidden=${!this.hasLabel}></span>
      ${t ? l`<span class="tick" aria-hidden="true"></span>` : d}
    `;
  }
}
n([
  p({ type: String, reflect: !0 })
], i.prototype, "orientation");
n([
  p({ type: String, reflect: !0 })
], i.prototype, "variant");
n([
  p({ type: String, reflect: !0 })
], i.prototype, "align");
n([
  x()
], i.prototype, "hasLabel");
export {
  i as TSeparator
};

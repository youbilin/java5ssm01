import { LitElement as c, css as u, html as s, nothing as f } from "lit";
import { property as n } from "lit/decorators.js";
import { SpringController as m } from "../../controllers/spring-controller.js";
import { sharedStyles as g } from "../../styles/shared.js";
var v = Object.defineProperty, o = (l, e, i, p) => {
  for (var t = void 0, r = l.length - 1, h; r >= 0; r--)
    (h = l[r]) && (t = h(e, i, t) || t);
  return t && v(e, i, t), t;
};
const d = { stiffness: 360, damping: 24, mass: 1, precision: 2e-3 };
class a extends c {
  constructor() {
    super(...arguments), this.href = "", this.current = !1, this.ellipsis = !1, this.expandLabel = "Show all", this.springs = new m(this), this.unfoldTargetW = 0, this.handleExpand = () => {
      this.dispatchEvent(
        new CustomEvent("t-breadcrumb-expand", {
          bubbles: !0,
          composed: !0
        })
      );
    };
  }
  static {
    this.styles = [
      g,
      u`
      :host {
        position: relative;
        z-index: 1;
        display: inline-flex;
        align-items: center;
        gap: 2px;
        font-size: var(--t-text-sm);
        line-height: 1;
        will-change: transform, opacity;
      }

      .link {
        display: inline-flex;
        align-items: center;
        height: 24px;
        padding: 0 7px;
        border: 0;
        border-radius: var(--t-radius-xs);
        background: transparent;
        color: var(--t-fg-secondary);
        font: inherit;
        text-decoration: none;
        white-space: nowrap;
        cursor: pointer;
        outline: none;
        transition:
          color var(--t-dur-fast) var(--t-ease-out),
          transform 80ms var(--t-ease-out);
      }

      a.link:hover,
      button.link:hover {
        color: var(--t-fg-primary);
      }

      a.link:active,
      button.link:active {
        transform: scale3d(0.95, 0.95, 1);
      }

      .ellipsis-btn {
        letter-spacing: 0.08em;
        padding: 0 8px;
        font-weight: 600;
        color: var(--t-fg-muted);
      }

      .ellipsis-btn:hover {
        color: var(--t-fg-primary);
      }

      .link:focus-visible {
        box-shadow: var(--t-focus-ring);
        outline: none;
      }

      .current {
        color: var(--t-fg-primary);
        font-weight: 500;
        cursor: default;
      }

      .sep {
        width: 12px;
        height: 12px;
        color: var(--t-fg-muted);
        flex-shrink: 0;
        transition:
          transform 160ms cubic-bezier(0.22, 1, 0.36, 1),
          color var(--t-dur-fast) var(--t-ease-out);
      }

      a.link:hover + .sep,
      button.link:hover + .sep {
        transform: translateX(1.5px);
        color: var(--t-fg-secondary);
      }

      :host([data-last]) .sep {
        display: none;
      }
    `
    ];
  }
  disconnectedCallback() {
    super.disconnectedCallback(), window.clearTimeout(this.unfoldTimer);
  }
  clearUnfoldStyles() {
    this.style.overflow = "", this.style.maxWidth = "", this.style.opacity = "", this.style.transform = "";
  }
  unfold(e = 0) {
    window.clearTimeout(this.unfoldTimer), this.unfoldSpring || (this.unfoldSpring = this.springs.create(
      1,
      "glide",
      (p) => {
        const t = Math.max(0, p), r = Math.min(1, t);
        this.style.maxWidth = `${(this.unfoldTargetW * t).toFixed(2)}px`, this.style.opacity = r.toFixed(3), this.style.transform = `translate3d(${((1 - r) * -6).toFixed(2)}px, 0, 0)`;
      },
      () => {
        this.clearUnfoldStyles();
      }
    ), this.unfoldSpring.setParams(d)), this.clearUnfoldStyles(), this.unfoldTargetW = Math.ceil(this.getBoundingClientRect().width) + 2, this.style.overflow = "hidden", this.style.maxWidth = "0px", this.style.opacity = "0", this.style.transform = "translate3d(-6px, 0, 0)", this.unfoldSpring.jump(0);
    const i = () => {
      this.unfoldSpring?.setParams(d), this.unfoldSpring?.set(1);
    };
    e > 0 ? this.unfoldTimer = window.setTimeout(i, e) : requestAnimationFrame(i);
  }
  render() {
    const e = this.ellipsis ? s`
          <button
            type="button"
            class="link ellipsis-btn"
            part="link"
            aria-label=${this.expandLabel}
            @click=${this.handleExpand}
          >…</button>
        ` : this.href && !this.current ? s`<a class="link" part="link" href=${this.href}><slot></slot></a>` : s`
            <span
              class="link current"
              part="link"
              aria-current=${this.current ? "page" : f}
            ><slot></slot></span>
          `;
    return s`
      ${e}
      <svg class="sep" aria-hidden="true" viewBox="0 0 12 12">
        <path
          d="M4.5 2.5L8 6l-3.5 3.5"
          stroke="currentColor"
          stroke-width="1.4"
          fill="none"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    `;
  }
}
o([
  n({ type: String })
], a.prototype, "href");
o([
  n({ type: Boolean, reflect: !0 })
], a.prototype, "current");
o([
  n({ type: Boolean })
], a.prototype, "ellipsis");
o([
  n({ type: String, attribute: "expand-label" })
], a.prototype, "expandLabel");
export {
  a as TBreadcrumbItem
};

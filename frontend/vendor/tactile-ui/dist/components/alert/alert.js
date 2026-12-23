import { LitElement as g, css as m, html as a, nothing as c } from "lit";
import { property as o, state as f, query as d } from "lit/decorators.js";
import { SpringController as u } from "../../controllers/spring-controller.js";
import { sharedStyles as v } from "../../styles/shared.js";
var b = Object.defineProperty, i = (l, t, e, h) => {
  for (var s = void 0, n = l.length - 1, p; n >= 0; n--)
    (p = l[n]) && (s = p(t, e, s) || s);
  return s && b(t, e, s), s;
};
class r extends g {
  constructor() {
    super(...arguments), this.tone = "info", this.heading = "", this.meta = "", this.dismissible = !1, this.dismissLabel = "Dismiss", this.open = !0, this.hasAction = !1, this.springs = new u(this), this.mounted = !1, this.handleActionSlotChange = (t) => {
      const e = t.target;
      this.hasAction = e.assignedElements({ flatten: !0 }).length > 0;
    };
  }
  static {
    this.styles = [
      v,
      m`
      :host {
        display: block;
      }

      :host([data-collapsed]) {
        display: none;
      }

      .collapse {
        overflow: hidden;
        will-change: max-height, opacity, transform;
        padding-bottom: 1px;
        margin-bottom: -1px;
      }

      .inner {
        position: relative;
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 12px 14px;
        border-radius: var(--t-radius-lg);
        font-size: var(--t-text-sm);
        line-height: var(--t-leading-normal);
        color: var(--t-fg-primary);
        --_bg: var(--t-bg-surface);
        --_border: var(--t-hairline-control);
        --_tone: light-dark(#2563EB, #60A5FA);
        background-color: var(--_bg);
        box-shadow:
          inset 0 0 0 1px var(--_border),
          0 1px 2px light-dark(rgba(17, 17, 19, 0.035), rgba(0, 0, 0, 0.28));
      }

      .inner[data-compact] {
        align-items: center;
        padding: 10px 14px;
      }

      :host([tone='info']) .inner {
        --_bg: var(--t-bg-surface);
        --_border: var(--t-hairline-control);
        --_tone: light-dark(#2563EB, #60A5FA);
      }

      :host([tone='success']) .inner {
        --_bg: light-dark(#F6FBF8, #131C17);
        --_border: light-dark(#CFE6D7, #21382B);
        --_tone: light-dark(#15803D, #34D399);
      }

      :host([tone='warning']) .inner {
        --_bg: light-dark(#FEFBF2, #1E1A12);
        --_border: light-dark(#EEDEB8, #3B301B);
        --_tone: light-dark(#B45309, #FBBF24);
      }

      :host([tone='danger']) .inner {
        --_bg: light-dark(#FDF6F6, #1F1516);
        --_border: light-dark(#F0D2D2, #3E2225);
        --_tone: light-dark(#DC2626, #F87171);
      }

      .icon {
        width: 16px;
        height: 16px;
        margin-top: 1px;
        color: var(--_tone);
        flex-shrink: 0;
        display: block;
      }

      .inner[data-compact] .icon {
        margin-top: 0;
      }

      .content {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .head-row {
        display: flex;
        align-items: baseline;
        flex-wrap: wrap;
        gap: 2px 6px;
      }

      .heading {
        font-size: 13.5px;
        font-weight: 600;
        letter-spacing: var(--t-tracking-tight);
        color: var(--t-fg-primary);
        line-height: 1.35;
      }

      .meta {
        font-family: var(--t-font-mono);
        font-size: 11px;
        font-weight: 400;
        font-variant-numeric: tabular-nums;
        color: var(--t-fg-muted);
        line-height: 1.35;
      }

      .meta::before {
        content: '·';
        margin-right: 6px;
        opacity: 0.55;
      }

      .body {
        font-size: 12.5px;
        color: var(--t-fg-secondary);
        line-height: 1.55;
      }

      .inner[data-compact] .body {
        font-size: 13px;
        color: var(--t-fg-primary);
        line-height: 1.4;
      }

      .actions {
        display: none;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
        align-self: center;
      }

      .actions[data-visible] {
        display: inline-flex;
      }

      .close-btn {
        appearance: none;
        width: 24px;
        height: 24px;
        padding: 0;
        margin: -1px -3px -1px 0;
        border: 0;
        border-radius: 6px;
        background: transparent;
        color: var(--t-fg-muted);
        display: inline-grid;
        place-items: center;
        cursor: pointer;
        flex-shrink: 0;
        outline: none;
        transition:
          background-color 110ms var(--t-ease-out),
          color 110ms var(--t-ease-out),
          transform 90ms var(--t-ease-out);
      }

      .inner[data-compact] .close-btn,
      .inner[data-has-action] .close-btn {
        align-self: center;
        margin-top: 0;
        margin-bottom: 0;
      }

      .close-btn:hover {
        background-color: var(--t-bg-hover);
        color: var(--t-fg-primary);
      }

      .close-btn:active {
        transform: scale3d(0.92, 0.92, 1);
      }

      .close-btn:focus-visible {
        box-shadow: var(--t-focus-ring);
      }
    `
    ];
  }
  firstUpdated() {
    this.toggleAttribute("data-collapsed", !this.open), this.heightSpring = this.springs.create(
      this.open ? 1 : 0,
      "snappy",
      (t) => {
        const e = this.collapseEl, h = this.innerEl;
        if (!e || !h) return;
        const s = Number(e.dataset.targetHeight ?? h.offsetHeight + 1), n = Math.max(0, t);
        e.style.maxHeight = `${(s * n).toFixed(1)}px`, e.style.opacity = String(Math.min(1, n * 1.25)), e.style.transform = `translate3d(0, ${((1 - n) * -4).toFixed(2)}px, 0)`;
      },
      () => {
        const t = this.collapseEl;
        t && (this.open ? (t.style.maxHeight = "", t.style.opacity = "", t.style.transform = "", delete t.dataset.targetHeight) : this.setAttribute("data-collapsed", ""));
      }
    ), this.heightSpring.setParams({ stiffness: 520, damping: 40, mass: 1, precision: 4e-3 }), this.mounted = !0;
  }
  updated(t) {
    if (!(!this.mounted || !t.has("open") || !this.heightSpring || !this.collapseEl || !this.innerEl))
      if (this.open)
        this.removeAttribute("data-collapsed"), this.collapseEl.style.maxHeight = "0px", this.collapseEl.style.opacity = "0", requestAnimationFrame(() => {
          if (!this.open || !this.collapseEl || !this.innerEl || !this.heightSpring) return;
          const e = (this.innerEl.offsetHeight || 56) + 1;
          this.collapseEl.dataset.targetHeight = String(e), this.heightSpring.jump(0), this.heightSpring.set(1);
        });
      else {
        const e = (this.innerEl.offsetHeight || this.collapseEl.offsetHeight || 56) + 1;
        this.collapseEl.dataset.targetHeight = String(e), this.heightSpring.jump(1), this.heightSpring.set(0);
      }
  }
  dismiss() {
    this.open && (this.open = !1, this.dispatchEvent(new CustomEvent("t-dismiss", { bubbles: !0, composed: !0 })));
  }
  renderIcon() {
    switch (this.tone) {
      case "success":
        return a`
          <svg class="icon" part="icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="8" cy="8" r="7" fill="currentColor" />
            <path
              d="M5.1 8.2L7.05 10.15L11 6"
              stroke="var(--_bg)"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        `;
      case "warning":
        return a`
          <svg class="icon" part="icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M7.13 2.5a1 1 0 0 1 1.74 0l5.6 9.75A1 1 0 0 1 13.6 13.75H2.4a1 1 0 0 1-.87-1.5l5.6-9.75z"
              fill="currentColor"
            />
            <path
              d="M8 6.1v3.35"
              stroke="var(--_bg)"
              stroke-width="1.75"
              stroke-linecap="round"
            />
            <circle cx="8" cy="11.55" r="0.95" fill="var(--_bg)" />
          </svg>
        `;
      case "danger":
        return a`
          <svg class="icon" part="icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="8" cy="8" r="7" fill="currentColor" />
            <path
              d="M5.6 5.6l4.8 4.8M10.4 5.6l-4.8 4.8"
              stroke="var(--_bg)"
              stroke-width="1.75"
              stroke-linecap="round"
            />
          </svg>
        `;
      default:
        return a`
          <svg class="icon" part="icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="8" cy="8" r="7" fill="currentColor" />
            <circle cx="8" cy="5.05" r="0.95" fill="var(--_bg)" />
            <path
              d="M8 7.5v3.85"
              stroke="var(--_bg)"
              stroke-width="1.75"
              stroke-linecap="round"
            />
          </svg>
        `;
    }
  }
  render() {
    const t = !this.heading;
    return a`
      <div class="collapse">
        <div
          class="inner"
          part="base"
          ?data-compact=${t}
          ?data-has-action=${this.hasAction}
          role=${this.tone === "danger" || this.tone === "warning" ? "alert" : "status"}
        >
          ${this.renderIcon()}
          <div class="content">
            ${this.heading ? a`
                  <div class="head-row">
                    <span class="heading" part="heading">${this.heading}</span>
                    ${this.meta ? a`<span class="meta" part="meta">${this.meta}</span>` : c}
                  </div>
                ` : c}
            <div class="body" part="body"><slot></slot></div>
          </div>
          <div class="actions" part="actions" ?data-visible=${this.hasAction}>
            <slot name="action" @slotchange=${this.handleActionSlotChange}></slot>
          </div>
          ${this.dismissible ? a`
                <button
                  type="button"
                  class="close-btn"
                  part="close"
                  aria-label=${this.dismissLabel}
                  @click=${() => this.dismiss()}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.6"
                    stroke-linecap="round"
                  >
                    <path d="M2.8 2.8l6.4 6.4M9.2 2.8l-6.4 6.4" />
                  </svg>
                </button>
              ` : c}
        </div>
      </div>
    `;
  }
}
i([
  o({ type: String, reflect: !0 })
], r.prototype, "tone");
i([
  o({ type: String })
], r.prototype, "heading");
i([
  o({ type: String })
], r.prototype, "meta");
i([
  o({ type: Boolean, reflect: !0 })
], r.prototype, "dismissible");
i([
  o({ type: String, attribute: "dismiss-label" })
], r.prototype, "dismissLabel");
i([
  o({ type: Boolean, reflect: !0 })
], r.prototype, "open");
i([
  f()
], r.prototype, "hasAction");
i([
  d(".collapse")
], r.prototype, "collapseEl");
i([
  d(".inner")
], r.prototype, "innerEl");
export {
  r as TAlert
};

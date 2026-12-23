import { LitElement as c, css as h, nothing as s, html as e } from "lit";
import { property as t } from "lit/decorators.js";
import { sharedStyles as g } from "../../styles/shared.js";
var x = Object.defineProperty, i = (a, p, d, b) => {
  for (var r = void 0, n = a.length - 1, l; n >= 0; n--)
    (l = a[n]) && (r = l(p, d, r) || r);
  return r && x(p, d, r), r;
};
class o extends c {
  constructor() {
    super(...arguments), this.heading = "Nothing here yet", this.description = "", this.size = "md", this.variant = "default";
  }
  static {
    this.styles = [
      g,
      h`
      :host {
        display: block;
      }

      .frame {
        position: relative;
        height: 100%;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 10px;
        padding: 28px 22px;
        border-radius: var(--t-radius-lg);
        text-align: center;
        overflow: hidden;
      }

      :host([size='sm']) .frame {
        padding: 22px 18px;
        gap: 9px;
      }

      :host([size='lg']) .frame {
        padding: 44px 28px;
        gap: 14px;
      }

      :host([variant='bordered']) .frame {
        border: 1px solid var(--t-hairline);
        background-color: var(--t-bg-surface);
        background-image: radial-gradient(
          circle,
          light-dark(rgba(17, 17, 19, 0.075), rgba(255, 255, 255, 0.065)) 1px,
          transparent 1px
        );
        background-size: 16px 16px;
        background-position: center;
      }

      :host([variant='sunken']) .frame {
        background-color: var(--t-bg-sunken);
        box-shadow: inset 0 0 0 1px var(--t-hairline);
        background-image: radial-gradient(
          circle,
          light-dark(rgba(17, 17, 19, 0.06), rgba(255, 255, 255, 0.055)) 1px,
          transparent 1px
        );
        background-size: 16px 16px;
        background-position: center;
      }

      /* L-shaped precision corner registration marks */
      .corner {
        position: absolute;
        width: 9px;
        height: 9px;
        border-color: var(--t-hairline-strong);
        border-style: solid;
        border-width: 0;
        pointer-events: none;
        opacity: 0.72;
      }

      .corner.tl {
        top: 10px;
        left: 10px;
        border-top-width: 1px;
        border-left-width: 1px;
      }
      .corner.tr {
        top: 10px;
        right: 10px;
        border-top-width: 1px;
        border-right-width: 1px;
      }
      .corner.bl {
        bottom: 10px;
        left: 10px;
        border-bottom-width: 1px;
        border-left-width: 1px;
      }
      .corner.br {
        bottom: 10px;
        right: 10px;
        border-bottom-width: 1px;
        border-right-width: 1px;
      }

      /* Dual-weight concentric drafting reticle */
      .reticle {
        position: relative;
        width: 54px;
        height: 54px;
        display: inline-grid;
        place-items: center;
        border-radius: 9999px;
        border: 1px solid var(--t-hairline);
        background-color: color-mix(in oklch, var(--t-bg-surface) 88%, transparent);
      }

      .reticle::before,
      .reticle::after {
        content: '';
        position: absolute;
        background-color: var(--t-hairline-control);
        pointer-events: none;
      }

      /* Crosshair ticks protruding subtly around the outer reticle */
      .reticle::before {
        width: 1px;
        height: calc(100% + 12px);
        opacity: 0.55;
      }

      .reticle::after {
        height: 1px;
        width: calc(100% + 12px);
        opacity: 0.55;
      }

      :host([size='sm']) .reticle {
        width: 46px;
        height: 46px;
      }

      :host([size='lg']) .reticle {
        width: 62px;
        height: 62px;
      }

      .icon-well {
        position: relative;
        z-index: 1;
        width: 36px;
        height: 36px;
        border-radius: 10px;
        background-color: var(--t-bg-elevated);
        box-shadow: var(--t-shadow-control);
        color: var(--t-fg-secondary);
        display: inline-grid;
        place-items: center;
      }

      :host([size='sm']) .icon-well {
        width: 30px;
        height: 30px;
        border-radius: 8px;
      }

      :host([size='lg']) .icon-well {
        width: 42px;
        height: 42px;
        border-radius: 11px;
      }

      .copy {
        position: relative;
        z-index: 1;
        display: flex;
        flex-direction: column;
        gap: 4px;
        max-width: 280px;
      }

      .heading {
        margin: 0;
        font-size: 13.5px;
        font-weight: 600;
        color: var(--t-fg-primary);
        letter-spacing: var(--t-tracking-tight);
      }

      .desc {
        margin: 0;
        font-size: var(--t-text-xs);
        line-height: 1.5;
        color: var(--t-fg-secondary);
      }

      .actions {
        position: relative;
        z-index: 1;
        margin-top: 6px;
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }
    `
    ];
  }
  render() {
    return e`
      <div class="frame" part="base" role="status">
        ${this.variant === "bordered" ? e`
              <span class="corner tl" aria-hidden="true"></span>
              <span class="corner tr" aria-hidden="true"></span>
              <span class="corner bl" aria-hidden="true"></span>
              <span class="corner br" aria-hidden="true"></span>
            ` : s}
        <div class="reticle" aria-hidden="true">
          <div class="icon-well" part="icon">
            <slot name="icon">
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path stroke-width="1.5" d="M12 3.2L19.6 7.6v8.8L12 20.8l-7.6-4.4V7.6L12 3.2z" />
                <path
                  stroke-width="1.1"
                  opacity="0.45"
                  d="M12 12l7.6-4.4M12 12v8.8M12 12L4.4 7.6M8.2 5.4l7.6 4.4"
                />
                <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
              </svg>
            </slot>
          </div>
        </div>
        <div class="copy">
          ${this.heading ? e`<h3 class="heading">${this.heading}</h3>` : s}
          ${this.description ? e`<p class="desc">${this.description}</p>` : s}
          <slot></slot>
        </div>
        <div class="actions">
          <slot name="action"></slot>
        </div>
      </div>
    `;
  }
}
i([
  t({ type: String })
], o.prototype, "heading");
i([
  t({ type: String })
], o.prototype, "description");
i([
  t({ type: String, reflect: !0 })
], o.prototype, "size");
i([
  t({ type: String, reflect: !0 })
], o.prototype, "variant");
export {
  o as TEmpty
};

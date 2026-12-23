import { LitElement as b, css as m, html as g, nothing as f } from "lit";
import { property as o, query as v } from "lit/decorators.js";
import { repeat as y } from "lit/directives/repeat.js";
import { SpringController as x } from "../../controllers/spring-controller.js";
import { sharedStyles as w } from "../../styles/shared.js";
var k = Object.defineProperty, r = (l, t, i, a) => {
  for (var e = void 0, s = l.length - 1, h; s >= 0; s--)
    (h = l[s]) && (e = h(t, i, e) || e);
  return e && k(t, i, e), e;
};
function p(l, t) {
  return Array.from({ length: Math.max(0, t - l + 1) }, (i, a) => l + a);
}
class n extends b {
  constructor() {
    super(...arguments), this.total = 0, this.pageSize = 10, this.page = 1, this.siblings = 1, this.label = "Pagination", this.prevLabel = "Previous", this.nextLabel = "Next", this.springs = new x(this), this.initialized = !1, this.paintHighlight = () => {
      const t = this.highlightEl;
      !t || !this.hlX || !this.hlW || (t.style.transform = `translate3d(${this.hlX.value.toFixed(2)}px, 0, 0)`, t.style.width = `${Math.max(0, this.hlW.value).toFixed(2)}px`);
    };
  }
  static {
    this.styles = [
      w,
      m`
      :host {
        display: inline-block;
      }

      .list {
        display: inline-flex;
        align-items: center;
        gap: 2px;
      }

      .pages {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 2px;
      }

      .highlight {
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        border-radius: var(--t-radius-sm);
        background-color: var(--t-pill-bg);
        box-shadow: var(--t-shadow-pill);
        pointer-events: none;
        opacity: 0;
        will-change: transform, width;
      }

      button {
        appearance: none;
        position: relative;
        z-index: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: var(--t-control-h-sm);
        height: var(--t-control-h-sm);
        padding: 0 6px;
        border: 0;
        border-radius: var(--t-radius-sm);
        background: transparent;
        color: var(--t-fg-secondary);
        font: 500 var(--t-text-sm) / 1 var(--t-font-sans);
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        outline: none;
        transition:
          color var(--t-dur-fast) var(--t-ease-out),
          background-color var(--t-dur-fast) var(--t-ease-out),
          transform 70ms var(--t-ease-out);
      }

      button:hover:not(:disabled):not([aria-current='page']) {
        background-color: var(--t-hover-fill);
        color: var(--t-fg-primary);
      }

      button[aria-current='page'] {
        color: var(--t-fg-primary);
      }

      button:active:not(:disabled) {
        transform: scale3d(0.96, 0.96, 1);
      }

      button:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }

      button:focus-visible {
        box-shadow: var(--t-focus-ring);
        outline: none;
      }

      .ellipsis {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 24px;
        height: var(--t-control-h-sm);
        font-size: var(--t-text-sm);
        color: var(--t-fg-muted);
        user-select: none;
      }
    `
    ];
  }
  get pageCount() {
    return Math.max(1, Math.ceil(this.total / Math.max(1, this.pageSize)));
  }
  get clampedPage() {
    return Math.min(this.pageCount, Math.max(1, Math.trunc(this.page || 1)));
  }
  getItems() {
    const t = this.pageCount, i = this.clampedPage, a = Math.max(0, Math.trunc(this.siblings)), e = a * 2 + 5;
    if (t <= e)
      return p(1, t);
    const s = Math.max(i - a, 1), h = Math.min(i + a, t), u = s > 3, c = h < t - 2, d = 3 + 2 * a;
    return !u && c ? [...p(1, d), "end-ellipsis", t] : u && !c ? [1, "start-ellipsis", ...p(t - d + 1, t)] : [1, "start-ellipsis", ...p(s, h), "end-ellipsis", t];
  }
  placeHighlight(t) {
    const i = this.highlightEl, a = this.renderRoot.querySelector(
      '.page[aria-current="page"]'
    );
    if (!i || !a || !this.hlX || !this.hlW) {
      i && (i.style.opacity = "0");
      return;
    }
    const e = a.offsetLeft, s = a.offsetWidth;
    t && this.initialized ? (this.hlX.set(e), this.hlW.set(s)) : (this.hlX.jump(e), this.hlW.jump(s), this.initialized = !0), i.style.opacity = "1";
  }
  firstUpdated() {
    const t = { stiffness: 360, damping: 22, mass: 1, precision: 0.1 };
    this.hlX = this.springs.create(0, "glide", this.paintHighlight), this.hlW = this.springs.create(0, "glide", this.paintHighlight), this.hlX.setParams(t), this.hlW.setParams(t), this.placeHighlight(!1);
  }
  updated(t) {
    (t.has("page") || t.has("total") || t.has("pageSize") || t.has("siblings")) && this.placeHighlight(this.initialized);
  }
  goTo(t) {
    const i = Math.min(this.pageCount, Math.max(1, t));
    i !== this.clampedPage && (this.page = i, this.dispatchEvent(
      new CustomEvent("t-change", {
        detail: { page: i },
        bubbles: !0,
        composed: !0
      })
    ));
  }
  render() {
    const t = this.clampedPage, i = this.pageCount, a = this.getItems();
    return g`
      <nav aria-label=${this.label} part="base">
        <div class="list">
          <button
            type="button"
            class="nav-btn"
            part="prev"
            aria-label=${this.prevLabel}
            ?disabled=${t <= 1}
            @click=${() => this.goTo(t - 1)}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M10 3.5L5.5 8 10 12.5" />
            </svg>
          </button>

          <div class="pages">
            <div class="highlight" part="highlight" aria-hidden="true"></div>
            ${y(
      a,
      (e) => typeof e == "number" ? `p-${e}` : e,
      (e) => {
        if (typeof e != "number")
          return g`<span class="ellipsis" aria-hidden="true">…</span>`;
        const s = e === t;
        return g`
                  <button
                    type="button"
                    class="page"
                    part="page"
                    data-page=${e}
                    aria-label=${String(e)}
                    aria-current=${s ? "page" : f}
                    @click=${() => this.goTo(e)}
                  >${e}</button>
                `;
      }
    )}
          </div>

          <button
            type="button"
            class="nav-btn"
            part="next"
            aria-label=${this.nextLabel}
            ?disabled=${t >= i}
            @click=${() => this.goTo(t + 1)}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M6 3.5L10.5 8 6 12.5" />
            </svg>
          </button>
        </div>
      </nav>
    `;
  }
}
r([
  o({ type: Number })
], n.prototype, "total");
r([
  o({ type: Number, attribute: "page-size" })
], n.prototype, "pageSize");
r([
  o({ type: Number, reflect: !0 })
], n.prototype, "page");
r([
  o({ type: Number })
], n.prototype, "siblings");
r([
  o({ type: String })
], n.prototype, "label");
r([
  o({ type: String, attribute: "prev-label" })
], n.prototype, "prevLabel");
r([
  o({ type: String, attribute: "next-label" })
], n.prototype, "nextLabel");
r([
  v(".highlight")
], n.prototype, "highlightEl");
export {
  n as TPagination
};

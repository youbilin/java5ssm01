import { LitElement as u, css as v, html as n, nothing as d } from "lit";
import { property as l, state as g, query as p } from "lit/decorators.js";
import { SpringController as b } from "../../controllers/spring-controller.js";
import { sharedStyles as f } from "../../styles/shared.js";
var x = Object.defineProperty, i = (c, t, e, a) => {
  for (var o = void 0, r = c.length - 1, h; r >= 0; r--)
    (h = c[r]) && (o = h(t, e, o) || o);
  return o && x(t, e, o), o;
};
class s extends u {
  constructor() {
    super(...arguments), this.index = 0, this.loop = !1, this.autoplay = 0, this.controls = "dock", this.showArrows = !0, this.showDots = !0, this.label = "Carousel", this.count = 0, this.springs = new b(this), this.dragging = !1, this.dragStartX = 0, this.dragDeltaX = 0, this.hovered = !1, this.syncCount = () => {
      this.count = this.children.length, this.index >= this.count && this.count > 0 && (this.index = this.count - 1);
    }, this.handlePointerDown = (t) => {
      this.count <= 1 || (this.dragging = !0, this.dragStartX = t.clientX, this.dragDeltaX = 0, t.currentTarget.setPointerCapture(t.pointerId));
    }, this.handlePointerMove = (t) => {
      if (!this.dragging || !this.viewportEl) return;
      const e = this.viewportEl.offsetWidth || 1;
      this.dragDeltaX = t.clientX - this.dragStartX;
      let a = this.dragDeltaX / e * 100;
      const o = this.index === 0 && a > 0 && !this.loop, r = this.index === this.count - 1 && a < 0 && !this.loop;
      (o || r) && (a *= 0.28), this.offsetSpring?.jump(-this.index * 100 + a);
    }, this.handlePointerUp = () => {
      if (!this.dragging || !this.viewportEl) return;
      this.dragging = !1;
      const t = this.viewportEl.offsetWidth || 1, e = this.dragDeltaX / t;
      e < -0.18 ? this.next() : e > 0.18 ? this.prev() : this.offsetSpring?.set(-this.index * 100), this.dragDeltaX = 0;
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.startAutoplay();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.stopAutoplay();
  }
  static {
    this.styles = [
      f,
      v`
      :host {
        display: block;
      }

      .frame {
        position: relative;
        outline: none;
        border-radius: var(--t-radius-lg);
      }

      .frame:focus-visible .viewport {
        box-shadow: var(--t-focus-ring);
      }

      .viewport {
        overflow: hidden;
        border-radius: var(--t-radius-lg);
        background-color: var(--t-bg-surface);
        box-shadow: var(--t-shadow-card);
        touch-action: pan-y;
        cursor: grab;
      }

      .viewport:active {
        cursor: grabbing;
      }

      .track {
        display: flex;
        will-change: transform;
      }

      ::slotted(*) {
        flex: 0 0 100%;
        min-width: 0;
        box-sizing: border-box;
      }

      /* Integrated architectural bottom control dock */
      .dock {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin-top: 10px;
      }

      .counter {
        display: inline-flex;
        align-items: baseline;
        gap: 4px;
        min-width: 52px;
        font-family: var(--t-font-mono);
        font-size: 11px;
        font-variant-numeric: tabular-nums;
        color: var(--t-fg-muted);
      }

      .counter strong {
        font-weight: 600;
        color: var(--t-fg-primary);
      }

      /* Recessed tactile pill indicator track */
      .dots {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 7px;
        border-radius: 99px;
        background-color: var(--t-bg-sunken);
        box-shadow: inset 0 0 0 1px var(--t-hairline);
      }

      .dot {
        appearance: none;
        width: 6px;
        height: 6px;
        padding: 0;
        border: 0;
        border-radius: 99px;
        background-color: var(--t-hairline-strong);
        cursor: pointer;
        transition:
          width 240ms cubic-bezier(0.34, 1.35, 0.64, 1),
          background-color 150ms var(--t-ease-out);
      }

      .dot:hover:not([data-active]) {
        background-color: var(--t-fg-muted);
      }

      .dot[data-active] {
        width: 22px;
        background-color: var(--t-accent);
      }

      .dot:focus-visible {
        outline: none;
        box-shadow: var(--t-focus-ring);
      }

      /* Paired precision prev/next rocker switch */
      .rocker {
        display: inline-flex;
        align-items: stretch;
        border-radius: var(--t-radius-sm);
        background-color: var(--t-btn-sec-bg);
        box-shadow: var(--t-shadow-control);
        overflow: hidden;
      }

      .rocker-btn {
        appearance: none;
        width: 30px;
        height: 26px;
        padding: 0;
        border: 0;
        background: transparent;
        color: var(--t-fg-primary);
        display: inline-grid;
        place-items: center;
        cursor: pointer;
        transition:
          background-color 120ms var(--t-ease-out),
          transform 100ms var(--t-ease-out),
          opacity 120ms var(--t-ease-out);
      }

      .rocker-btn + .rocker-btn {
        border-left: 1px solid var(--t-hairline);
      }

      .rocker-btn:hover:not(:disabled) {
        background-color: var(--t-btn-sec-bg-hover);
      }

      .rocker-btn:active:not(:disabled) {
        background-color: var(--t-btn-sec-bg-active);
        transform: scale3d(0.92, 0.92, 1);
      }

      .rocker-btn:disabled {
        color: var(--t-fg-muted);
        opacity: 0.42;
        cursor: default;
      }

      .rocker-btn:focus-visible {
        outline: none;
        box-shadow: inset 0 0 0 2px var(--t-accent);
      }

      /* Optional edge overlay arrows (hover-reveal matte controls) */
      .nav-btn {
        appearance: none;
        position: absolute;
        top: 50%;
        z-index: 3;
        width: 30px;
        height: 30px;
        margin-top: -15px;
        padding: 0;
        border: 0;
        border-radius: 9999px;
        background-color: var(--t-bg-elevated);
        box-shadow:
          var(--t-shadow-control),
          0 2px 6px light-dark(rgba(17, 17, 19, 0.12), rgba(0, 0, 0, 0.48));
        color: var(--t-fg-primary);
        display: inline-grid;
        place-items: center;
        cursor: pointer;
        opacity: 0;
        transition:
          opacity 160ms var(--t-ease-out),
          transform 140ms var(--t-ease-out);
      }

      .frame:hover .nav-btn:not(:disabled),
      .frame:focus-within .nav-btn:not(:disabled) {
        opacity: 1;
      }

      .nav-btn:hover:not(:disabled) {
        transform: scale3d(1.06, 1.06, 1);
      }

      .nav-btn:active:not(:disabled) {
        transform: scale3d(0.94, 0.94, 1);
      }

      .nav-btn:disabled {
        opacity: 0;
        cursor: default;
      }

      .prev {
        left: 10px;
      }

      .next {
        right: 10px;
      }

      .overlay-dots {
        display: flex;
        justify-content: center;
        margin-top: 10px;
      }
    `
    ];
  }
  firstUpdated() {
    this.syncCount(), this.offsetSpring = this.springs.create(-this.index * 100, "glide", (t) => {
      this.trackEl && (this.trackEl.style.transform = `translate3d(${t.toFixed(3)}%, 0, 0)`);
    }), this.offsetSpring.setParams({ stiffness: 360, damping: 34, mass: 1, precision: 0.04 }), this.offsetSpring.jump(-this.index * 100);
  }
  updated(t) {
    if (t.has("index")) {
      const e = this.clampIndex(this.index);
      e !== this.index && (this.index = e), this.offsetSpring?.set(-e * 100);
    }
    t.has("autoplay") && this.startAutoplay();
  }
  clampIndex(t) {
    return this.count === 0 ? 0 : this.loop ? (t % this.count + this.count) % this.count : Math.max(0, Math.min(this.count - 1, t));
  }
  emit() {
    this.dispatchEvent(
      new CustomEvent("t-change", {
        detail: { index: this.index, count: this.count },
        bubbles: !0,
        composed: !0
      })
    );
  }
  goTo(t) {
    const e = this.clampIndex(t);
    if (e === this.index) {
      this.offsetSpring?.set(-this.index * 100);
      return;
    }
    this.index = e, this.offsetSpring?.set(-e * 100), this.emit();
  }
  next() {
    this.goTo(this.index + 1);
  }
  prev() {
    this.goTo(this.index - 1);
  }
  startAutoplay() {
    this.stopAutoplay(), this.autoplay > 0 && (this.autoplayTimer = window.setInterval(() => {
      !this.hovered && !this.dragging && this.count > 1 && this.next();
    }, this.autoplay));
  }
  stopAutoplay() {
    this.autoplayTimer && (window.clearInterval(this.autoplayTimer), this.autoplayTimer = void 0);
  }
  renderDots() {
    return n`
      <div class="dots" part="dots" role="tablist" aria-label="Slides">
        ${Array.from(
      { length: this.count },
      (t, e) => n`
            <button
              type="button"
              class="dot"
              role="tab"
              aria-label=${`Slide ${e + 1}`}
              aria-selected=${e === this.index ? "true" : "false"}
              ?data-active=${e === this.index}
              @click=${() => this.goTo(e)}
            ></button>
          `
    )}
      </div>
    `;
  }
  render() {
    const t = this.loop || this.index > 0, e = this.loop || this.index < this.count - 1, a = String(this.index + 1).padStart(2, "0"), o = String(this.count).padStart(2, "0");
    return n`
      <div
        class="frame"
        part="base"
        role="region"
        aria-roledescription="carousel"
        aria-label=${this.label}
        tabindex="0"
        @pointerenter=${() => {
      this.hovered = !0;
    }}
        @pointerleave=${() => {
      this.hovered = !1;
    }}
        @keydown=${(r) => {
      r.key === "ArrowLeft" ? (r.preventDefault(), this.prev()) : r.key === "ArrowRight" && (r.preventDefault(), this.next());
    }}
      >
        <div
          class="viewport"
          part="viewport"
          @pointerdown=${this.handlePointerDown}
          @pointermove=${this.handlePointerMove}
          @pointerup=${this.handlePointerUp}
          @pointercancel=${this.handlePointerUp}
        >
          <div class="track" part="track">
            <slot @slotchange=${this.syncCount}></slot>
          </div>
        </div>

        ${this.controls === "overlay" && this.showArrows && this.count > 1 ? n`
              <button
                type="button"
                class="nav-btn prev"
                aria-label="Previous slide"
                ?disabled=${!t}
                @click=${() => this.prev()}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M10 3.5L5.5 8l4.5 4.5" />
                </svg>
              </button>
              <button
                type="button"
                class="nav-btn next"
                aria-label="Next slide"
                ?disabled=${!e}
                @click=${() => this.next()}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M6 3.5L10.5 8 6 12.5" />
                </svg>
              </button>
            ` : d}

        ${this.controls === "dock" && this.count > 1 ? n`
              <div class="dock" part="dock">
                <span class="counter" aria-live="polite">
                  <strong>${a}</strong>
                  <span>/</span>
                  <span>${o}</span>
                </span>
                ${this.showDots ? this.renderDots() : d}
                ${this.showArrows ? n`
                      <div class="rocker" part="rocker">
                        <button
                          type="button"
                          class="rocker-btn"
                          aria-label="Previous slide"
                          ?disabled=${!t}
                          @click=${() => this.prev()}
                        >
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 16 16"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.8"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <path d="M10 3.5L5.5 8l4.5 4.5" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          class="rocker-btn"
                          aria-label="Next slide"
                          ?disabled=${!e}
                          @click=${() => this.next()}
                        >
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 16 16"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.8"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <path d="M6 3.5L10.5 8 6 12.5" />
                          </svg>
                        </button>
                      </div>
                    ` : d}
              </div>
            ` : this.controls === "overlay" && this.showDots && this.count > 1 ? n`<div class="overlay-dots">${this.renderDots()}</div>` : d}
      </div>
    `;
  }
}
i([
  l({ type: Number })
], s.prototype, "index");
i([
  l({ type: Boolean, reflect: !0 })
], s.prototype, "loop");
i([
  l({ type: Number })
], s.prototype, "autoplay");
i([
  l({ type: String, reflect: !0 })
], s.prototype, "controls");
i([
  l({ type: Boolean, attribute: "show-arrows" })
], s.prototype, "showArrows");
i([
  l({ type: Boolean, attribute: "show-dots" })
], s.prototype, "showDots");
i([
  l({ type: String })
], s.prototype, "label");
i([
  g()
], s.prototype, "count");
i([
  p(".viewport")
], s.prototype, "viewportEl");
i([
  p(".track")
], s.prototype, "trackEl");
export {
  s as TCarousel
};

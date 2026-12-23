import { css as w, nothing as g, html as h } from "lit";
import { property as l, state as b, query as u } from "lit/decorators.js";
import { DismissableController as S } from "../../controllers/dismissable.js";
import { SpringController as E } from "../../controllers/spring-controller.js";
import { positionFloating as O, autoUpdateFloating as P } from "../../primitives/floating.js";
import { applyPanelSpringFrame as k, HIGHLIGHT_GLIDE_SPRING as v, floatingOriginForSide as I, PANEL_OPEN_SPRING as L, PANEL_CLOSE_SPRING as T } from "../../primitives/floating-panel.js";
import { FormControlElement as A } from "../../primitives/form-control.js";
import { fieldStyles as $, popoverPanelStyles as C, matteScrollbarStyles as D } from "../../styles/primitives.js";
import { sharedStyles as V } from "../../styles/shared.js";
var F = Object.defineProperty, o = (c, t, e, i) => {
  for (var s = void 0, r = c.length - 1, n; r >= 0; r--)
    (n = c[r]) && (s = n(t, e, s) || s);
  return s && F(t, e, s), s;
};
class a extends A {
  constructor() {
    super(), this.value = "", this.label = "", this.placeholder = "Select…", this.hint = "", this.error = "", this.size = "md", this.open = !1, this.selectedLabel = "", this.activeIndex = -1, this.springs = new E(this), this.currentSide = "bottom", this.hlVisible = !1, this.toggledOnPointerDown = !1, this.defaultValue = "", this.typeahead = "", this.handleTriggerPointerDown = (t) => {
      if (this.disabled || t.button !== 0 || t.pointerType === "touch") return;
      this.toggledOnPointerDown = !0, this.triggerEl?.focus({ preventScroll: !0 }), this.open ? this.close(!1) : this.openSelect();
      const e = () => {
        window.setTimeout(() => {
          this.toggledOnPointerDown = !1;
        }, 0);
      };
      window.addEventListener("pointerup", e, { once: !0 }), window.addEventListener("pointercancel", e, { once: !0 });
    }, this.handleTriggerClick = () => {
      if (this.toggledOnPointerDown) {
        this.toggledOnPointerDown = !1;
        return;
      }
      this.disabled || (this.open ? this.close(!1) : this.openSelect());
    }, this.handleKeyDown = (t) => {
      if (this.disabled) return;
      const e = this.getEnabledIndices(), i = this.getOptions();
      if (!this.open) {
        (t.key === "ArrowDown" || t.key === "ArrowUp" || t.key === "Enter" || t.key === " ") && (t.preventDefault(), this.openSelect());
        return;
      }
      switch (t.key) {
        case "ArrowDown": {
          if (t.preventDefault(), e.length === 0) return;
          const s = e.indexOf(this.activeIndex), r = e[(s + 1) % e.length];
          this.setActiveIndex(r, !0, !0);
          return;
        }
        case "ArrowUp": {
          if (t.preventDefault(), e.length === 0) return;
          const s = e.indexOf(this.activeIndex), r = e[(s - 1 + e.length) % e.length];
          this.setActiveIndex(r, !0, !0);
          return;
        }
        case "Home": {
          t.preventDefault(), e.length > 0 && this.setActiveIndex(e[0], !0, !0);
          return;
        }
        case "End": {
          t.preventDefault(), e.length > 0 && this.setActiveIndex(e[e.length - 1], !0, !0);
          return;
        }
        case "Enter":
        case " ": {
          t.preventDefault();
          const s = i[this.activeIndex];
          s ? this.selectOption(s) : this.close(!0);
          return;
        }
        case "Tab": {
          this.close(!1);
          return;
        }
      }
      if (t.key.length === 1 && !t.ctrlKey && !t.metaKey && !t.altKey) {
        this.typeahead += t.key.toLowerCase(), window.clearTimeout(this.typeaheadTimer), this.typeaheadTimer = window.setTimeout(() => {
          this.typeahead = "";
        }, 500);
        const s = e.find(
          (r) => this.readOptLabel(i[r]).toLowerCase().startsWith(this.typeahead)
        );
        s !== void 0 && this.setActiveIndex(s, !0, !0);
      }
    }, this.handlePanelPointerMove = (t) => {
      const e = t.composedPath().find((s) => s instanceof HTMLElement && s.tagName === "T-OPTION");
      if (!e || e.disabled || e.hasAttribute("disabled")) return;
      const i = this.getOptions().indexOf(e);
      i !== -1 && i !== this.activeIndex && this.setActiveIndex(i, !0, !1);
    }, this.handlePanelPointerLeave = () => {
      this.highlightEl && (this.highlightEl.style.opacity = "0"), this.hlVisible = !1;
    }, this.handlePanelClick = (t) => {
      const e = t.composedPath().find((i) => i instanceof HTMLElement && i.tagName === "T-OPTION");
      e && this.selectOption(e);
    }, this.handleSlotChange = () => {
      this.syncOptions(), this.open && this.positionPanel();
    }, new S(this, {
      isOpen: () => this.open,
      onDismiss: (t) => {
        this.close(t === "escape");
      },
      getBoundary: () => this
    });
  }
  connectedCallback() {
    super.connectedCallback(), this.defaultValue = this.value, customElements.whenDefined("t-option").then(() => {
      this.syncOptions();
    });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.cleanupFloating?.(), this.cleanupFloating = void 0, window.clearTimeout(this.typeaheadTimer);
  }
  static {
    this.styles = [
      V,
      $,
      C,
      D,
      w`
      :host {
        display: block;
        width: 100%;
        -webkit-tap-highlight-color: transparent;
      }

      .trigger {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        width: 100%;
        height: var(--t-select-height, var(--t-control-h-md));
        padding: 0 10px 0 var(--t-control-px-md);
        margin: 0;
        border: 0;
        border-radius: var(--t-select-radius, var(--t-radius-md));
        background-color: var(--t-bg-surface);
        box-shadow: inset 0 0 0 1px var(--t-hairline-control);
        color: var(--t-fg-primary);
        font-family: inherit;
        font-size: var(--t-text-sm);
        font-weight: 450;
        line-height: 1;
        text-align: left;
        cursor: pointer;
        user-select: none;
        outline: none;
        transition:
          background-color var(--t-dur-fast) var(--t-ease-out),
          box-shadow 170ms var(--t-ease-out),
          opacity var(--t-dur-fast) var(--t-ease-out);
      }

      :host([size='sm']) .trigger {
        height: var(--t-control-h-sm);
        padding: 0 8px 0 var(--t-control-px-sm);
        font-size: var(--t-text-xs);
        border-radius: var(--t-select-radius, var(--t-radius-sm));
      }

      :host([size='sm']) .trigger::after {
        content: '';
        position: absolute;
        inset: -5px -4px;
      }

      :host([size='lg']) .trigger {
        height: var(--t-control-h-lg);
        padding: 0 12px 0 var(--t-control-px-lg);
        font-size: var(--t-text-md);
        border-radius: var(--t-select-radius, var(--t-radius-lg));
      }

      .trigger:hover:not(:disabled) {
        background-color: var(--t-btn-sec-bg-hover);
        box-shadow: inset 0 0 0 1px var(--t-hairline-strong);
      }

      :host([open]) .trigger {
        background-color: var(--t-bg-surface);
        box-shadow: var(--t-shadow-field-focus);
      }

      .trigger:focus-visible {
        box-shadow: var(--t-shadow-field-focus);
      }

      .trigger[data-invalid] {
        box-shadow: inset 0 0 0 1px var(--t-danger);
      }

      :host([open]) .trigger[data-invalid] {
        box-shadow: var(--t-shadow-field-invalid-focus);
      }

      .trigger[data-invalid]:focus-visible {
        box-shadow: var(--t-shadow-field-invalid-focus);
      }

      :host([disabled]) .trigger {
        opacity: 0.46;
        cursor: not-allowed;
        box-shadow: inset 0 0 0 1px var(--t-hairline);
      }

      .value {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .value[data-placeholder] {
        color: var(--t-fg-muted);
      }

      .chevron {
        width: 14px;
        height: 14px;
        flex-shrink: 0;
        color: var(--t-fg-muted);
        transition: transform 140ms cubic-bezier(0.22, 1, 0.36, 1), color 90ms var(--t-ease-out);
      }

      :host([open]) .chevron {
        transform: rotate(180deg);
        color: var(--t-fg-primary);
      }

      .panel[popover] {
        padding: 4px;
        max-height: 280px;
        max-width: min(380px, calc(100vw - 16px));
        overflow-y: auto;
      }

      .highlight {
        position: absolute;
        top: 0;
        left: 4px;
        right: 4px;
        z-index: 0;
        border-radius: var(--t-radius-xs);
        background-color: var(--t-bg-hover);
        pointer-events: none;
        opacity: 0;
        will-change: transform, height, opacity;
        transition: opacity 110ms var(--t-ease-out);
      }
    `
    ];
  }
  getOptions() {
    return Array.from(this.children).filter(
      (t) => t.tagName === "T-OPTION"
    );
  }
  getEnabledIndices() {
    const t = [], e = this.getOptions();
    for (let i = 0; i < e.length; i++)
      !e[i].disabled && !e[i].hasAttribute("disabled") && t.push(i);
    return t;
  }
  readOptValue(t) {
    return t.value || t.getAttribute("value") || "";
  }
  readOptLabel(t) {
    return t.displayLabel || t.label || t.textContent?.trim() || this.readOptValue(t);
  }
  syncOptions() {
    const t = this.getOptions();
    let e = "";
    for (const i of t) {
      const s = this.readOptValue(i), r = !!this.value && s === this.value;
      i.selected = r, r && (e = this.readOptLabel(i));
    }
    this.selectedLabel = e, this.syncFormState();
  }
  syncFormState() {
    this.syncValidity({
      formValue: this.value,
      isEmpty: !this.value,
      error: this.error,
      anchor: this.triggerEl,
      missingMessage: "Please select an option"
    });
  }
  firstUpdated() {
    this.panelSpring = this.springs.create(
      0,
      "snappy",
      (e) => {
        const i = this.panelEl;
        i && k(i, e, this.currentSide);
      },
      () => {
        !this.open && this.panelEl?.matches(":popover-open") && (this.panelEl.removeAttribute("data-closing"), this.panelEl.hidePopover(), this.cleanupFloating?.(), this.cleanupFloating = void 0, this.hlVisible = !1, this.highlightEl && (this.highlightEl.style.opacity = "0"));
      }
    );
    const t = () => {
      const e = this.highlightEl;
      !e || !this.hlYSpring || !this.hlHSpring || (e.style.transform = `translate3d(0, ${this.hlYSpring.value.toFixed(2)}px, 0)`, e.style.height = `${Math.max(0, this.hlHSpring.value).toFixed(2)}px`);
    };
    this.hlYSpring = this.springs.create(0, "glide", t), this.hlHSpring = this.springs.create(0, "glide", t), this.hlYSpring.setParams(v), this.hlHSpring.setParams(v), this.syncOptions();
  }
  updated(t) {
    super.updated(t), (t.has("value") || t.has("disabled") || t.has("required") || t.has("error")) && this.syncOptions(), t.has("open") && this.syncPopover();
  }
  formResetCallback() {
    this.value = this.defaultValue, this.syncOptions();
  }
  focus(t) {
    this.triggerEl?.focus(t);
  }
  positionPanel() {
    if (!this.triggerEl || !this.panelEl) return;
    const t = O(this.triggerEl, this.panelEl, {
      placement: "bottom-start",
      offset: 6,
      matchWidth: !0
    });
    this.currentSide = t.side, this.panelEl.style.transformOrigin = I(t.side);
  }
  syncPopover() {
    const t = this.panelEl;
    if (!(!t || !this.panelSpring))
      if (this.open) {
        t.removeAttribute("data-closing"), t.matches(":popover-open") || (t.showPopover(), this.panelSpring.jump(0)), this.positionPanel(), !this.cleanupFloating && this.triggerEl && (this.cleanupFloating = P(this.triggerEl, t, () => {
          this.positionPanel();
        }));
        const i = this.getOptions().findIndex((n) => n.selected && !n.disabled), s = this.getEnabledIndices()[0] ?? -1, r = i !== -1 ? i : s;
        this.hlVisible = !1, this.setActiveIndex(r, !1, !0), this.panelSpring.setParams(L), this.panelSpring.set(1), this.panelSpring.step(1 / 120);
      } else t.matches(":popover-open") && (t.setAttribute("data-closing", ""), this.panelSpring.setParams(T), this.panelSpring.set(0), this.panelSpring.step(1 / 120));
  }
  setActiveIndex(t, e, i = !1) {
    const s = this.getOptions();
    this.activeIndex = t, s.forEach((y, x) => {
      y.active = x === t;
    });
    const r = s[t], n = this.panelEl, p = this.highlightEl;
    if (!r || !n || !p || !this.hlYSpring || !this.hlHSpring) {
      this.hlVisible = !1, p && (p.style.opacity = "0");
      return;
    }
    i && r.scrollIntoView({ block: "nearest" });
    const m = n.getBoundingClientRect(), d = r.getBoundingClientRect();
    if (d.height <= 0) return;
    const f = d.top - m.top + n.scrollTop - n.clientTop;
    e && this.hlVisible ? (this.hlYSpring.set(f), this.hlHSpring.set(d.height)) : (this.hlYSpring.jump(f), this.hlHSpring.jump(d.height), this.hlVisible = !0), p.style.opacity = "1";
  }
  openSelect() {
    this.disabled || this.open || (this.open = !0);
  }
  close(t = !1) {
    this.open && (this.open = !1, t && this.triggerEl?.focus({ preventScroll: !0 }));
  }
  selectOption(t) {
    if (t.disabled || t.hasAttribute("disabled")) return;
    const e = this.readOptValue(t), i = this.readOptLabel(t), s = e !== this.value;
    this.value = e, this.selectedLabel = i, this.syncOptions(), this.close(!0), s && this.dispatchEvent(
      new CustomEvent("t-change", {
        detail: { value: e, label: i },
        bubbles: !0,
        composed: !0
      })
    );
  }
  render() {
    const t = !!this.error, e = !!this.selectedLabel;
    return h`
      <div class="field">
        ${this.label ? h`
              <label class="label" part="label" @click=${() => this.focus()}>
                <span>${this.label}</span>
                ${this.required ? h`<span class="req" aria-hidden="true">*</span>` : g}
              </label>
            ` : g}

        <button
          type="button"
          class="trigger"
          part="trigger"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded=${this.open ? "true" : "false"}
          aria-controls="listbox"
          aria-invalid=${t ? "true" : "false"}
          ?data-invalid=${t}
          ?disabled=${this.disabled}
          @pointerdown=${this.handleTriggerPointerDown}
          @click=${this.handleTriggerClick}
          @keydown=${this.handleKeyDown}
        >
          <span class="value" ?data-placeholder=${!e}>
            ${e ? this.selectedLabel : this.placeholder}
          </span>
          <svg
            class="chevron"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M4.2 6.2L8 10L11.8 6.2" />
          </svg>
        </button>

        <div
          id="listbox"
          class="panel"
          part="panel"
          popover="manual"
          role="listbox"
          aria-label=${this.label || "Options"}
          @pointermove=${this.handlePanelPointerMove}
          @pointerleave=${this.handlePanelPointerLeave}
          @click=${this.handlePanelClick}
          @keydown=${this.handleKeyDown}
        >
          <div class="highlight" aria-hidden="true"></div>
          <slot @slotchange=${this.handleSlotChange}></slot>
        </div>

        ${this.error ? h`<div class="meta error" part="error" role="alert">${this.error}</div>` : this.hint ? h`<div class="meta" part="hint">${this.hint}</div>` : g}
      </div>
    `;
  }
}
o([
  l({ type: String, reflect: !0 })
], a.prototype, "value");
o([
  l({ type: String })
], a.prototype, "label");
o([
  l({ type: String })
], a.prototype, "placeholder");
o([
  l({ type: String })
], a.prototype, "hint");
o([
  l({ type: String })
], a.prototype, "error");
o([
  l({ type: String, reflect: !0 })
], a.prototype, "size");
o([
  l({ type: Boolean, reflect: !0 })
], a.prototype, "open");
o([
  b()
], a.prototype, "selectedLabel");
o([
  b()
], a.prototype, "activeIndex");
o([
  u(".trigger")
], a.prototype, "triggerEl");
o([
  u(".panel")
], a.prototype, "panelEl");
o([
  u(".highlight")
], a.prototype, "highlightEl");
export {
  a as TSelect
};

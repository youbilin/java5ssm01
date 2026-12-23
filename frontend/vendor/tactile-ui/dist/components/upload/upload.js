import { css as g, nothing as h, html as d } from "lit";
import { property as l, state as u, query as f } from "lit/decorators.js";
import { SpringController as m } from "../../controllers/spring-controller.js";
import { FormControlElement as v } from "../../primitives/form-control.js";
import { fieldStyles as b } from "../../styles/primitives.js";
import { sharedStyles as x } from "../../styles/shared.js";
var y = Object.defineProperty, s = (o, t, e, r) => {
  for (var i = void 0, n = o.length - 1, p; n >= 0; n--)
    (p = o[n]) && (i = p(t, e, i) || i);
  return i && y(t, e, i), i;
};
function w(o) {
  return o < 1024 ? `${o} B` : o < 1024 * 1024 ? `${(o / 1024).toFixed(1)} KB` : `${(o / (1024 * 1024)).toFixed(2)} MB`;
}
function c(o) {
  const t = o.lastIndexOf(".");
  return t <= 0 || t === o.length - 1 ? "FILE" : o.slice(t + 1, t + 5).toUpperCase();
}
class a extends v {
  constructor() {
    super(...arguments), this.accept = "", this.multiple = !1, this.maxSize = 0, this.maxFiles = 0, this.label = "", this.heading = "Drop files here or click to browse", this.description = "Supports drag & drop with live queue progress", this.hint = "", this.error = "", this.simulateProgress = !1, this.files = [], this.dragging = !1, this.springs = new m(this), this.timers = /* @__PURE__ */ new Map(), this.seq = 0, this.handleDragEnter = (t) => {
      t.preventDefault(), !this.disabled && (this.dragging = !0, this.liftSpring?.set(1.018));
    }, this.handleDragOver = (t) => {
      t.preventDefault();
    }, this.handleDragLeave = (t) => {
      this.zoneEl?.contains(t.relatedTarget) || (this.dragging = !1, this.liftSpring?.set(1));
    }, this.handleDrop = (t) => {
      t.preventDefault(), this.dragging = !1, this.liftSpring?.set(1), !(this.disabled || !t.dataTransfer?.files) && this.addFiles(t.dataTransfer.files);
    }, this.openPicker = () => {
      this.disabled || this.inputEl?.click();
    };
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    for (const t of this.timers.values())
      window.clearInterval(t);
    this.timers.clear();
  }
  formResetCallback() {
    this.clear();
  }
  static {
    this.styles = [
      x,
      b,
      g`
      :host {
        display: block;
      }

      .dropzone {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 22px 18px;
        border-radius: var(--t-radius-lg);
        background-color: var(--t-bg-sunken);
        border: 1px dashed var(--t-hairline-strong);
        color: var(--t-fg-secondary);
        text-align: center;
        cursor: pointer;
        outline: none;
        will-change: transform;
        transition:
          background-color var(--t-dur-fast) var(--t-ease-out),
          border-color var(--t-dur-fast) var(--t-ease-out),
          box-shadow 130ms var(--t-ease-out);
      }

      .dropzone:hover:not([data-disabled]) {
        background-color: var(--t-bg-sunken-hover);
        border-color: var(--t-fg-muted);
      }

      .dropzone[data-dragging] {
        border-style: solid;
        border-color: var(--t-accent);
        background-color: var(--t-bg-elevated);
        box-shadow: var(--t-shadow-field-focus);
      }

      .dropzone:focus-visible {
        box-shadow: var(--t-focus-ring);
      }

      .dropzone[data-disabled] {
        opacity: 0.5;
        cursor: not-allowed;
      }

      .icon-well {
        width: 36px;
        height: 36px;
        border-radius: 10px;
        background-color: var(--t-bg-elevated);
        box-shadow: var(--t-shadow-control);
        color: var(--t-fg-primary);
        display: inline-grid;
        place-items: center;
      }

      .title {
        font-size: var(--t-text-sm);
        font-weight: 600;
        color: var(--t-fg-primary);
      }

      .desc {
        font-size: var(--t-text-xs);
        color: var(--t-fg-muted);
      }

      input[type='file'] {
        display: none;
      }

      .queue {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin-top: 8px;
      }

      .file-row {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) auto;
        align-items: center;
        gap: 10px;
        padding: 8px 10px;
        border-radius: var(--t-radius-md);
        background-color: var(--t-bg-elevated);
        box-shadow:
          inset 0 0 0 1px var(--t-hairline),
          0 1px 0 var(--t-card-lip);
      }

      .ext-badge {
        min-width: 38px;
        height: 26px;
        padding: 0 5px;
        border-radius: 5px;
        background-color: var(--t-bg-sunken);
        box-shadow: inset 0 0 0 1px var(--t-hairline-control);
        display: inline-grid;
        place-items: center;
        font-family: var(--t-font-mono);
        font-size: 9.5px;
        font-weight: 600;
        letter-spacing: 0.04em;
        color: var(--t-fg-secondary);
      }

      .file-info {
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }

      .file-top {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 8px;
      }

      .file-name {
        font-size: var(--t-text-xs);
        font-weight: 500;
        color: var(--t-fg-primary);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .file-meta {
        font-family: var(--t-font-mono);
        font-size: 10.5px;
        color: var(--t-fg-muted);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }

      .rail {
        height: 3px;
        border-radius: 99px;
        background-color: var(--t-bg-sunken);
        overflow: hidden;
      }

      .rail-fill {
        height: 100%;
        border-radius: inherit;
        background-color: var(--t-accent);
        transition: width 120ms linear;
      }

      .rail-fill[data-status='done'] {
        background-color: var(--t-success);
      }

      .rail-fill[data-status='error'] {
        background-color: var(--t-danger);
      }

      .rm-btn {
        appearance: none;
        width: 22px;
        height: 22px;
        padding: 0;
        border: 0;
        border-radius: var(--t-radius-xs);
        background: transparent;
        color: var(--t-fg-muted);
        display: inline-grid;
        place-items: center;
        cursor: pointer;
        transition:
          background-color var(--t-dur-fast) var(--t-ease-out),
          color var(--t-dur-fast) var(--t-ease-out);
      }

      .rm-btn:hover {
        background-color: var(--t-bg-sunken);
        color: var(--t-fg-primary);
      }
    `
    ];
  }
  firstUpdated() {
    this.liftSpring = this.springs.create(1, "snappy", (t) => {
      this.zoneEl && (this.zoneEl.style.transform = `scale3d(${t.toFixed(4)}, ${t.toFixed(4)}, 1)`);
    }), this.liftSpring.setParams({ stiffness: 460, damping: 28, mass: 1, precision: 1e-3 });
  }
  syncFormState() {
    const t = new DataTransfer();
    for (const e of this.files)
      e.file && t.items.add(e.file);
    this.syncValidity({
      formValue: this.files.length > 0 ? this.files.map((e) => e.name).join(",") : null,
      isEmpty: this.files.length === 0,
      error: this.error
    });
  }
  addFiles(t) {
    const e = Array.from(t);
    if (e.length === 0) return;
    const r = this.multiple ? [...this.files] : [];
    for (const i of e) {
      if (this.maxFiles > 0 && r.length >= this.maxFiles) {
        this.dispatchEvent(
          new CustomEvent("t-reject", {
            detail: { file: i, reason: "max-files" },
            bubbles: !0,
            composed: !0
          })
        );
        break;
      }
      if (this.maxSize > 0 && i.size > this.maxSize) {
        this.dispatchEvent(
          new CustomEvent("t-reject", {
            detail: { file: i, reason: "max-size" },
            bubbles: !0,
            composed: !0
          })
        );
        continue;
      }
      this.seq += 1;
      const n = {
        id: `up-${this.seq}`,
        file: i,
        name: i.name,
        size: i.size,
        ext: c(i.name),
        status: this.simulateProgress ? "uploading" : "ready",
        progress: this.simulateProgress ? 8 : 100
      };
      r.push(n), this.simulateProgress && this.startSimulation(n.id);
    }
    this.files = r, this.syncFormState(), this.dispatchEvent(
      new CustomEvent("t-change", {
        detail: { files: [...this.files] },
        bubbles: !0,
        composed: !0
      })
    );
  }
  /** Programmatically enqueue a simulated file item (useful for demos/tests). */
  addMockFile(t, e) {
    this.seq += 1;
    const r = {
      id: `up-${this.seq}`,
      name: t,
      size: e,
      ext: c(t),
      status: this.simulateProgress ? "uploading" : "done",
      progress: this.simulateProgress ? 12 : 100
    };
    this.files = this.multiple ? [...this.files, r] : [r], this.simulateProgress && this.startSimulation(r.id), this.syncFormState();
  }
  startSimulation(t) {
    const e = window.setInterval(() => {
      const r = this.files.findIndex((p) => p.id === t);
      if (r === -1) {
        window.clearInterval(e), this.timers.delete(t);
        return;
      }
      const i = this.files[r], n = Math.min(100, i.progress + 14 + Math.round(Math.random() * 14));
      this.updateFile(t, {
        progress: n,
        status: n >= 100 ? "done" : "uploading"
      }), n >= 100 && (window.clearInterval(e), this.timers.delete(t));
    }, 180);
    this.timers.set(t, e);
  }
  updateFile(t, e) {
    this.files = this.files.map((r) => r.id === t ? { ...r, ...e } : r);
  }
  removeFile(t) {
    const e = this.files.find((i) => i.id === t), r = this.timers.get(t);
    r && (window.clearInterval(r), this.timers.delete(t)), this.files = this.files.filter((i) => i.id !== t), this.syncFormState(), e && this.dispatchEvent(
      new CustomEvent("t-remove", {
        detail: { file: e },
        bubbles: !0,
        composed: !0
      })
    );
  }
  clear() {
    for (const t of this.timers.values())
      window.clearInterval(t);
    this.timers.clear(), this.files = [], this.inputEl && (this.inputEl.value = ""), this.syncFormState();
  }
  render() {
    return d`
      <div class="field">
        ${this.label ? d`
              <label class="label" @click=${this.openPicker}>
                ${this.label}
                ${this.required ? d`<span class="req">*</span>` : h}
              </label>
            ` : h}

        <div
          class="dropzone"
          part="dropzone"
          role="button"
          tabindex=${this.disabled ? -1 : 0}
          ?data-dragging=${this.dragging}
          ?data-disabled=${this.disabled}
          @click=${this.openPicker}
          @keydown=${(t) => {
      (t.key === "Enter" || t.key === " ") && (t.preventDefault(), this.openPicker());
    }}
          @dragenter=${this.handleDragEnter}
          @dragover=${this.handleDragOver}
          @dragleave=${this.handleDragLeave}
          @drop=${this.handleDrop}
        >
          <span class="icon-well" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">
              <path d="M8 10.5V2.8M5 5.6L8 2.6l3 3" />
              <path d="M2.5 10.8v1.7a1.1 1.1 0 0 0 1.1 1.1h8.8a1.1 1.1 0 0 0 1.1-1.1v-1.7" />
            </svg>
          </span>
          <span class="title">${this.heading}</span>
          <span class="desc">${this.description}</span>
          <input
            type="file"
            accept=${this.accept}
            ?multiple=${this.multiple}
            ?disabled=${this.disabled}
            @change=${(t) => {
      const e = t.target;
      e.files && this.addFiles(e.files), e.value = "";
    }}
          />
        </div>

        ${this.files.length > 0 ? d`
              <div class="queue" part="queue">
                ${this.files.map(
      (t) => d`
                    <div class="file-row" part="file">
                      <span class="ext-badge">${t.ext}</span>
                      <div class="file-info">
                        <div class="file-top">
                          <span class="file-name">${t.name}</span>
                          <span class="file-meta">
                            ${w(t.size)} · ${t.status === "done" ? "100%" : `${t.progress}%`}
                          </span>
                        </div>
                        <div class="rail">
                          <div
                            class="rail-fill"
                            data-status=${t.status}
                            style=${`width: ${t.progress}%`}
                          ></div>
                        </div>
                      </div>
                      <button
                        type="button"
                        class="rm-btn"
                        aria-label="Remove ${t.name}"
                        @click=${() => this.removeFile(t.id)}
                      >
                        <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round">
                          <path d="M3 3l6 6M9 3l-6 6" />
                        </svg>
                      </button>
                    </div>
                  `
    )}
              </div>
            ` : h}

        ${this.error ? d`<div class="meta error">${this.error}</div>` : this.hint ? d`<div class="meta">${this.hint}</div>` : h}
      </div>
    `;
  }
}
s([
  l({ type: String })
], a.prototype, "accept");
s([
  l({ type: Boolean, reflect: !0 })
], a.prototype, "multiple");
s([
  l({ type: Number, attribute: "max-size" })
], a.prototype, "maxSize");
s([
  l({ type: Number, attribute: "max-files" })
], a.prototype, "maxFiles");
s([
  l({ type: String })
], a.prototype, "label");
s([
  l({ type: String })
], a.prototype, "heading");
s([
  l({ type: String })
], a.prototype, "description");
s([
  l({ type: String })
], a.prototype, "hint");
s([
  l({ type: String })
], a.prototype, "error");
s([
  l({ type: Boolean, attribute: "simulate-progress" })
], a.prototype, "simulateProgress");
s([
  u()
], a.prototype, "files");
s([
  u()
], a.prototype, "dragging");
s([
  f('input[type="file"]')
], a.prototype, "inputEl");
s([
  f(".dropzone")
], a.prototype, "zoneEl");
export {
  a as TUpload
};

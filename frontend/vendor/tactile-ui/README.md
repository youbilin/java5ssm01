# Tactile UI

**`@tactile/ui`** — A crisp, architectural Web Component library built with **TypeScript**, **Lit 3**, **pure CSS variables**, and a shared **480Hz fixed sub-step spring physics engine**, with strictly zero `backdrop-filter: blur()`.

![License: MIT](https://img.shields.io/badge/license-MIT-18181b?style=flat-square)
![Lit 3](https://img.shields.io/badge/Lit-3-3b82f6?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?style=flat-square)
![Custom Elements](https://img.shields.io/badge/custom%20elements-59-18181b?style=flat-square)
![Zero Blur](https://img.shields.io/badge/backdrop--filter-none-15803d?style=flat-square)

[Highlights](#highlights) · [Quick Start](#quick-start) · [Components](#components) · [Theming](#theming) · [Spring Physics](#spring-physics) · [Browser Support](#browser-support) · [Development](#development) · [Architecture](#architecture)

---

## Highlights

- **100% Opaque Matte Surfaces** — Zero `backdrop-filter: blur()` and zero glossy plastic effects. Visual depth comes purely from tonal surface steps, razor-sharp `1px` hairlines, and `0px`-blur bottom keylines.
- **Hybrid Motion & 480Hz Spring Physics** — GPU compositor-thread CSS transitions handle instant discrete presses (`<t-button>`, `<t-checkbox>`, `<t-radio>`), while a single shared 480Hz fixed sub-step `rAF` `SpringValue` engine drives continuous-velocity sliders, switches, segmented tabs, gliding highlights, disclosures, and Top-Layer overlays. Springs preserve momentum across rapid interruptions, sleep at `0%` CPU when settled, and respect `prefers-reduced-motion`.
- **Form-Native & Accessible** — Form controls extend `FormControlElement` backed by `ElementInternals` (`FormData`, Constraint Validation, `form.reset()`, `<fieldset disabled>`, and `:state(disabled)` / `:state(invalid)`). Includes `delegatesFocus`, `RovingTabindexController`, LIFO Escape/outside dismissal, native Top-Layer `<dialog>` and Popover API support, and `@media (forced-colors: active)` fallback outlines.
- **Pure CSS Variables & Framework-Agnostic** — Three-tier token architecture powered by native `light-dark()` with zero runtime theme context, side-effect-free class exports, standard Custom Elements usable in any framework or plain HTML, and a `:not(:defined)` FOUC guard.

---

## Quick Start

### Package Entrypoints

`@tactile/ui` ships a **preserve-modules ESM build** (one tiny file per component, zero monolithic bundle), full `.d.ts` declarations, granular CSS token layers, and a standard `custom-elements.json` manifest for IDE autocomplete.

| Entrypoint | Purpose | Side Effects |
| --- | --- | --- |
| `@tactile/ui/tokens.css` | All-in-one 4-layer CSS tokens (`primitives`, `motion`, `semantic`, `density`) + `:not(:defined)` FOUC guard | Stylesheet |
| `@tactile/ui/tokens/<layer>.css` | Individual token layer (`primitives.css`, `motion.css`, `semantic.css`, `density.css`, `index.css`) | Stylesheet |
| `@tactile/ui/register` | Registers all 59 `<t-*>` custom elements once | `customElements.define` |
| `@tactile/ui/<component>` | On-demand shorthand (e.g. `@tactile/ui/button`, `@tactile/ui/table`, `@tactile/ui/date-picker`) — registers that family (plus required companion elements) and exports its class/types | `customElements.define` |
| `@tactile/ui/components/<component>` | Explicit alias for `@tactile/ui/<component>` | `customElements.define` |
| `@tactile/ui` | Pure class, controller, stylesheet, primitive, util, and physics exports | None |
| `@tactile/ui/physics`, `/controllers`, `/styles`, `/primitives`, `/utils` | Pure, side-effect-free core layer barrels | None |
| `@tactile/ui/custom-elements.json` | Standard Custom Elements Manifest (`schemaVersion: 1.0.0`) for VS Code, WebStorm, and Lit tooling | JSON |

### On-Demand Per-Component Imports (Recommended)

Import only what a page uses — composite components like `@tactile/ui/combobox` and `@tactile/ui/context-menu` automatically register their required companion elements (`<t-option>`, `<t-menu-item>`, `<t-menu-separator>`):

```ts
import '@tactile/ui/tokens.css';
import '@tactile/ui/button';
import '@tactile/ui/dialog';
import { TTable, type TableColumn } from '@tactile/ui/table';
```

### Full Registration & Native Form

```ts
import '@tactile/ui/tokens.css';
import '@tactile/ui/register';
```

```html
<form id="workspace-form">
  <t-input
    name="project"
    label="Project name"
    placeholder="tactile-console"
    clearable
    required
  ></t-input>

  <t-select name="region" label="Region" value="ap-east">
    <t-option value="ap-east">Asia Pacific (East)</t-option>
    <t-option value="us-west">US West</t-option>
    <t-option value="eu-central">EU Central</t-option>
  </t-select>

  <t-switch name="sync" checked>Enable realtime sync</t-switch>

  <t-button type="submit" variant="primary" loading-label="Saving" success-label="Saved">
    Save changes
  </t-button>
</form>
```

Because controls extend `FormControlElement`, `new FormData(form)` and native form validation work out of the box.

### Top-Layer Dialog & Elastic Toast Stack

```html
<t-dialog
  id="confirm-dialog"
  heading="Delete workspace"
  description="This action cannot be undone."
>
  <p>All project settings and local tokens will be removed.</p>
  <div slot="footer">
    <t-button variant="ghost" id="cancel-btn">Cancel</t-button>
    <t-button variant="danger" id="delete-btn">Delete</t-button>
  </div>
</t-dialog>

<t-toast id="toaster" duration="3200" max-visible="3"></t-toast>
```

```ts
import type { TDialog, TToast } from '@tactile/ui';

const dialog = document.querySelector<TDialog>('#confirm-dialog')!;
const toast = document.querySelector<TToast>('#toaster')!;

dialog.show();

dialog.addEventListener('t-close', (e) => {
  console.log('Closed via:', (e as CustomEvent<{ reason: string }>).detail.reason);
});

toast.show('Changes saved', {
  detail: 'Synced to Asia Pacific (East)',
  tone: 'success', // 'neutral' | 'success' | 'danger'
});
```

### Selective / Side-Effect-Free Imports

Import component classes, controllers, and constructable stylesheets without auto-registering all 59 elements:

```ts
import {
  TButton,
  TSelect,
  SpringController,
  fieldStyles,
  popoverPanelStyles,
} from '@tactile/ui';
```

---

## Components

**45 component families · 59 registered custom elements**

| Category | Custom Elements | Highlights |
| --- | --- | --- |
| Actions | `<t-button>`, `<t-kbd>` | 4 variants (`primary` / `secondary` / `ghost` / `danger`), 3 sizes, `icon`, `block`, `pill`, width morph (`idle → loading → success`), `aria-live`, sculpted keycaps |
| Inputs | `<t-input>`, `<t-textarea>`, `<t-number-input>`, `<t-pin-input>`, `<t-date-picker>`, `<t-calendar>`, `<t-upload>`, `<t-color-picker>`, `<t-rating>` | Optical focus glow, auto-resize textarea, drag-scrub number stepper, segmented OTP input with spring pop & shake, date/range picker, drag-drop upload queue, HSV color picker, half-star rating |
| Selection | `<t-switch>`, `<t-checkbox>`, `<t-radio-group>`, `<t-radio>`, `<t-select>`, `<t-option>`, `<t-combobox>`, `<t-slider>` | Drag-to-toggle switch, tri-state checkbox, default & card radios, Top-Layer select & searchable single/multi combobox, concentric fader with overdrag |
| Menus & Popovers | `<t-menu>`, `<t-menu-item>`, `<t-menu-separator>`, `<t-context-menu>`, `<t-command>`, `<t-command-group>`, `<t-command-item>`, `<t-popover>`, `<t-tooltip>` | Native Top-Layer Popover API, pointer-anchored context menu, `⌘K` command palette with live filtering & 480Hz gliding highlight, auto-flip & 400ms tooltip warmup |
| Navigation & Layout | `<t-tabs>`, `<t-tab>`, `<t-tab-panel>`, `<t-collapse>`, `<t-card>`, `<t-breadcrumb>`, `<t-breadcrumb-item>`, `<t-pagination>`, `<t-steps>`, `<t-step>`, `<t-separator>`, `<t-split-pane>`, `<t-carousel>` | Segmented & underline tabs, 480Hz disclosure, collapsible breadcrumb, spring-glide pagination, clickable steps, drafting separators, draggable split pane with double-click reset, rubber-band spring carousel |
| Data Display | `<t-table>`, `<t-tree>`, `<t-tree-item>`, `<t-timeline>`, `<t-timeline-item>`, `<t-empty>` | Sortable/selectable sticky-header data table, animated collapsible tree with guide rails, vertical timeline with breathing active node, drafting-cube empty state |
| Feedback & Display | `<t-alert>`, `<t-badge>`, `<t-tag>`, `<t-spinner>`, `<t-avatar>`, `<t-avatar-group>`, `<t-progress>`, `<t-skeleton>` | Native solid matte banners with cutout glyphs & spring collapse, flat matte status dots with sharp concentric `pulse` rings, removable tags with 480Hz width-collapse glide, **12 curated spinners** (6 AI-streaming: `spark` / `token` / `wave` / `orbit` / `prism` / `stream` + 6 precision mechanical: `matrix` / `equalizer` / `diamond` / `eclipse` / `pendulum` / `ribbon`), matte mineral avatars with DND/away/offline badges, GPU shimmer |
| Scrolling | `<t-scroll-area>` | Kinetic 480Hz matte scrollbar with velocity stretch, knurled grip notches, floating `%` telemetry pill (`show-progress`), horizontal vertical-wheel support, drag & track paging, plus opt-in `data-t-scrollbar` native styling |
| Overlays | `<t-dialog>`, `<t-drawer>`, `<t-toast>` | Native `<dialog>` Top Layer (`sm` / `md` / `lg`, `danger` tone crown, `icon` & `footer-start` slots, locked-backdrop recoil nudge), 3-side sheets, Sonner-style 3-card elastic toast stack |

---

## Theming

Switch color scheme, accent palette, and density purely through HTML attributes — no JavaScript theme provider required. Attributes can be set on `<html>` or scoped to any subtree container.

```html
<html data-t-theme="dark" data-t-accent="blue" data-t-density="compact">
```

| Attribute | Values | Default |
| --- | --- | --- |
| `data-t-theme` | `light`, `dark` | System preference via `light-dark()` |
| `data-t-accent` | `ink`, `blue`, `sage` | `ink` |
| `data-t-density` | `compact`, `default`, `comfortable` | `default` |

### Overriding Tokens

Customize surfaces, radii, typography, and accent colors using CSS custom properties:

```css
:root {
  --t-font-sans: 'Inter', system-ui, sans-serif;
  --t-bg-canvas: light-dark(#f6f6f7, #0c0c0f);
  --t-bg-surface: light-dark(#ffffff, #141418);
  --t-accent: light-dark(#246beb, #3b82f6);
  --t-radius-md: 6px;
}
```

### Scrollbars

Use `<t-scroll-area>` for overlay matte scrollbars with spring visibility, drag, and track-click paging, or add `data-t-scrollbar` to any native scrollable element:

```html
<t-scroll-area style="--t-scroll-area-max-height: 240px" label="Activity log">
  <!-- scrollable content -->
</t-scroll-area>

<div data-t-scrollbar style="max-height: 240px; overflow: auto;">
  <!-- native scroller styled with matte tokens -->
</div>
```

Customize scrollbar colors and thickness with `--t-scrollbar-thumb`, `--t-scrollbar-thumb-hover`, `--t-scrollbar-thumb-active`, and `--t-scrollbar-size`.

---

## Spring Physics

Spatial and scale animations run on the shared 480Hz fixed sub-step `SpringValue` ticker (`src/physics/spring-engine.ts`), calibrated around four semantic roles:

| Role | Stiffness (`k`) | Damping (`c`) | Mass (`m`) | Used For |
| --- | --- | --- | --- | --- |
| `tactile` | `420` | `30` | `1` | Weighted oil-damped presses and micro-squish |
| `glide` | `360` | `32` | `1` | Segmented pills, tabs, switches, and highlights |
| `weighted` | `480` | `38` | `1` | Sliders and continuous drag gestures |
| `snappy` | `300` | `28` | `1` | Micro-feedback, panels, and dialogs |

### Tuning Motion via CSS or JS

Override spring feel globally or per role in CSS:

```css
:root {
  --t-spring-stiffness: 400;
  --t-spring-damping: 33;
  --t-spring-mass: 1;

  /* Optional per-role override: --t-spring-<role>-{stiffness|damping|mass} */
  --t-spring-glide-stiffness: 380;
  --t-spring-glide-damping: 34;
}
```

Adjust global simulation speed at runtime (`0.25` to `2.5`):

```ts
import { setMotionSpeed } from '@tactile/ui';

setMotionSpeed(0.8); // Slightly heavier, slower motion
```

For compositor-only CSS transitions, `@tactile/ui` also exports the analytical `solveSpring()` helper and `SPRING_PRESETS` (`detent`, `glide`, `surface`, `crisp`) to generate CSS `linear(...)` easing strings.

---

## Browser Support

Tactile UI targets modern evergreen browsers that support native Web Platform primitives without polyfills:

- `light-dark()` and `color-mix()`
- Native Popover API and `<dialog>` Top Layer
- `ElementInternals` (Form-Associated Custom Elements) and `:state()`
- Constructable Stylesheets (`adoptedStyleSheets`)

**Baseline:** Chromium 123+, Safari 17.5+, Firefox 125+.

---

## Development

```bash
git clone https://github.com/youbilin/tactile-ui.git
cd tactile-ui
npm install
npm run dev
```

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite server for the 10-pane interactive studio workbench |
| `npm run typecheck` | Run strict TypeScript checking (`tsc --noEmit`) |
| `npm run build` | Typecheck and build the standalone playground bundle |
| `npm run build:lib` | Typecheck and emit preserve-modules ESM (`dist/**/*.js`), declarations (`dist/**/*.d.ts`), `dist/tokens.css` + `dist/tokens/*.css`, and `dist/custom-elements.json` |
| `npm run sync:exports` | Synchronize `package.json` `exports` & `sideEffects` with `src/components/*` |
| `npm run verify:lib` | Verify exports sync, dist targets, CEM manifest completeness, and zero playground leakage |
| `npm run preview` | Preview the built playground bundle locally |

---

## Architecture

```text
tactile-ui/
├── scripts/
│   ├── bundle-tokens.mjs  # Emits dist/tokens.css + granular dist/tokens/*.css layers
│   ├── generate-cem.mjs   # Emits dist/custom-elements.json (59 custom elements)
│   ├── sync-exports.mjs   # Keeps package.json subpath exports & sideEffects in sync
│   └── verify-pkg.mjs     # Validates dist exports, CEM coverage, and bundle hygiene
└── src/
    ├── tokens/            # Primitives, motion, semantic (light-dark()), density, FOUC guard
    ├── styles/            # Constructable stylesheets + pure index.ts barrel
    ├── physics/           # Shared 480Hz rAF SpringValue engine, CSS linear() solver + index.ts
    ├── controllers/       # Spring, MagneticHover, RovingTabindex, Dismissable + index.ts
    ├── primitives/        # FormControlElement, FloatingPositioner, panel helpers + index.ts
    ├── utils/             # defineElement helper + index.ts
    ├── components/        # 45 component families (59 custom elements, each with index.ts)
    ├── playground/        # 10-pane interactive studio workbench
    ├── index.ts           # Pure, side-effect-free library entrypoint
    └── register.ts        # Side-effect entrypoint registering all <t-*> elements
```

---

## License

[MIT](./LICENSE)

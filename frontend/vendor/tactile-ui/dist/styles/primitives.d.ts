/**
 * Shared form-field chrome (`field`, `label`, `req`, `meta`, `meta.error`)
 * adopted by `<t-input>`, `<t-textarea>`, `<t-number-input>`, and `<t-select>`.
 */
export declare const fieldStyles: import("lit").CSSResult;
/**
 * Shared Top-Layer popover panel chrome adopted by `<t-select>`, `<t-menu>`,
 * and `<t-popover>`. Resets UA `[popover]` positioning strictly with zero blur.
 */
export declare const popoverPanelStyles: import("lit").CSSResult;
/**
 * Arrowless opaque matte scrollbars for scrollable Shadow DOM regions
 * (`textarea`, `.panel`, `.body`). Uses `::-webkit-scrollbar` on Chromium/Safari
 * so stock Windows arrows never appear, with `scrollbar-width` fallback on Firefox.
 */
export declare const matteScrollbarStyles: import("lit").CSSResult;

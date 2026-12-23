import type { SpringParams } from '../physics/spring-engine.js';
import type { FloatingSide } from './floating.js';
/** Calibrated spring presets shared by floating Top-Layer panels (`select`, `menu`, `popover`). */
export declare const PANEL_OPEN_SPRING: Readonly<Required<SpringParams>>;
export declare const PANEL_CLOSE_SPRING: Readonly<Required<SpringParams>>;
export declare const HIGHLIGHT_GLIDE_SPRING: Readonly<Required<SpringParams>>;
/** Maps a resolved floating placement side to its origin-aware transform-origin. */
export declare function floatingOriginForSide(side: FloatingSide): string;
/** Applies one GPU-composited spring frame (axis offset + scale + opacity) to a floating panel. */
export declare function applyPanelSpringFrame(el: HTMLElement, progress: number, side: FloatingSide): void;

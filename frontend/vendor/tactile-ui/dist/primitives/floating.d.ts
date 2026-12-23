/**
 * Zero-dependency Floating Positioner primitive for Top-Layer popovers,
 * dropdown selects, menus, and tooltips.
 *
 * Reads unscaled layout dimensions (`offsetWidth`/`offsetHeight`) so spring
 * `scale3d` animations never distort anchor placement or flip calculations.
 */
export type FloatingPlacement = 'bottom-start' | 'bottom-end' | 'bottom' | 'top-start' | 'top-end' | 'top' | 'left' | 'right';
export type FloatingSide = 'top' | 'bottom' | 'left' | 'right';
export interface FloatingOptions {
    placement?: FloatingPlacement;
    offset?: number;
    matchWidth?: boolean;
    viewportMargin?: number;
}
export interface FloatingPosition {
    x: number;
    y: number;
    side: FloatingSide;
}
export declare function positionFloating(anchor: HTMLElement, floating: HTMLElement, options?: FloatingOptions): FloatingPosition;
/**
 * Keeps a floating panel anchored across scroll, resize, and size changes
 * using a single rAF-throttled callback. Returns a cleanup disposer.
 */
export declare function autoUpdateFloating(anchor: HTMLElement, floating: HTMLElement, update: () => void): () => void;

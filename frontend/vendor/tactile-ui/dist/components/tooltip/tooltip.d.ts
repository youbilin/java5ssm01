import { LitElement } from 'lit';
import { type FloatingPlacement } from '../../primitives/floating.js';
/**
 * `<t-tooltip>` — Instant-warmup Top-Layer tooltip with optional shortcut keycap.
 *
 * First hover waits `delay` (320ms default); subsequent hovers within a 400ms
 * warmup window open in 0ms while immediately dismissing any prior tooltip.
 */
export declare class TTooltip extends LitElement {
    content: string;
    shortcut: string;
    placement: FloatingPlacement;
    delay: number;
    disabled: boolean;
    private triggerEl?;
    private bubbleEl?;
    private readonly springs;
    private motionSpring?;
    private openTimer?;
    private isOpen;
    private currentSide;
    private static readonly ENTER_SPRING;
    private static readonly EXIT_SPRING;
    disconnectedCallback(): void;
    static styles: import("lit").CSSResult[];
    protected firstUpdated(): void;
    private getAnchorEl;
    private handleEsc;
    private scheduleShow;
    private showNow;
    hide(immediate?: boolean): void;
    private handleFocusIn;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-tooltip': TTooltip;
    }
}

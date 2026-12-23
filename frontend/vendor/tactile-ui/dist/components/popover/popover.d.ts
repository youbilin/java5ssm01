import { LitElement, type PropertyValues } from 'lit';
import { type FloatingPlacement } from '../../primitives/floating.js';
/**
 * `<t-popover>` — Native Top-Layer interactive floating card with 12 placements,
 * auto-flip, viewport clamping, LIFO Escape/outside dismissal, and crisp 480Hz
 * origin-aware spring motion (zero backdrop blur).
 */
export declare class TPopover extends LitElement {
    open: boolean;
    placement: FloatingPlacement;
    offset: number;
    trigger: 'click' | 'manual';
    heading: string;
    private hasFooter;
    private triggerWrapEl?;
    private panelEl?;
    private readonly springs;
    private panelSpring?;
    private cleanupFloating?;
    private currentSide;
    constructor();
    disconnectedCallback(): void;
    static styles: import("lit").CSSResult[];
    private getTriggerEl;
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    private positionPanel;
    private syncPopover;
    show(): void;
    hide(restoreFocus?: boolean): void;
    toggle(): void;
    private handleTriggerClick;
    private handleFooterSlotChange;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-popover': TPopover;
    }
}

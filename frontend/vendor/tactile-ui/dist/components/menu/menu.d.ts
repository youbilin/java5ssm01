import { LitElement, type PropertyValues } from 'lit';
import { type FloatingPlacement } from '../../primitives/floating.js';
import type { TMenuItem } from './menu-item.js';
export interface TMenuSelectDetail {
    value: string;
    item: TMenuItem;
}
/**
 * `<t-menu>` — Context/dropdown action menu with Top-Layer Popover API,
 * 480Hz origin-aware spring motion, and unified pointer + keyboard gliding
 * magnetic highlight pill (with subtle danger-row tint).
 */
export declare class TMenu extends LitElement {
    open: boolean;
    placement: FloatingPlacement;
    private activeIndex;
    private triggerWrapEl?;
    private panelEl?;
    private highlightEl?;
    private readonly springs;
    private panelSpring?;
    private hlYSpring?;
    private hlHSpring?;
    private cleanupFloating?;
    private currentSide;
    private hlVisible;
    private focusFirstOnOpen;
    constructor();
    disconnectedCallback(): void;
    static styles: import("lit").CSSResult[];
    private getItems;
    private getEnabledIndices;
    private getTriggerEl;
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    private positionPanel;
    private syncPopover;
    private setActiveIndex;
    show(focusFirst?: boolean): void;
    close(restoreFocus?: boolean): void;
    private selectItem;
    private handleTriggerClick;
    private handleKeyDown;
    private handlePanelPointerMove;
    private handlePanelPointerLeave;
    private handlePanelClick;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-menu': TMenu;
    }
}

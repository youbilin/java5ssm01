import { LitElement, type PropertyValues } from 'lit';
import type { TMenuItem } from '../menu/menu-item.js';
export interface TContextMenuSelectDetail {
    value: string;
    item: TMenuItem;
}
/**
 * `<t-context-menu>` — Right-click context menu reusing `<t-menu-item>` and
 * `<t-menu-separator>`, anchored precisely to the pointer with viewport edge
 * clamping, Top-Layer Popover API, and 480Hz gliding magnetic highlight.
 */
export declare class TContextMenu extends LitElement {
    open: boolean;
    private activeIndex;
    private panelEl?;
    private highlightEl?;
    private readonly springs;
    private panelSpring?;
    private hlYSpring?;
    private hlHSpring?;
    private currentSide;
    private anchorX;
    private anchorY;
    private hlVisible;
    constructor();
    static styles: import("lit").CSSResult[];
    private getItems;
    private getEnabledIndices;
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    openAt(clientX: number, clientY: number): void;
    close(): void;
    private positionAtPoint;
    private syncPopover;
    private setActiveIndex;
    private handleContextMenu;
    private handlePanelPointerMove;
    private handlePanelPointerLeave;
    private selectItem;
    private handlePanelClick;
    private handlePanelKeyDown;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-context-menu': TContextMenu;
    }
}

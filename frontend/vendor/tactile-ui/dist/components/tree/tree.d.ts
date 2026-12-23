import { LitElement, type PropertyValues } from 'lit';
import type { TTreeItem } from './tree-item.js';
export interface TTreeSelectDetail {
    value: string;
    item: TTreeItem;
}
/**
 * `<t-tree>` — Hierarchical directory/file tree container featuring dual 480Hz
 * gliding plates (liquid hover ghost + selected accent spine), smooth collapse
 * tracking, and full arrow/Home/End keyboard navigation.
 */
export declare class TTree extends LitElement {
    value: string;
    label: string;
    private rootEl?;
    private hoverPlateEl?;
    private plateEl?;
    private readonly springs;
    private ySpring?;
    private hSpring?;
    private hoverYSpring?;
    private hoverHSpring?;
    private resizeObserver?;
    private plateVisible;
    private hoverVisible;
    private hoveredItem?;
    static styles: import("lit").CSSResult[];
    private getAllItems;
    private isItemVisible;
    private getVisibleItems;
    private getSelectedItem;
    private syncSelection;
    private syncLevels;
    private paintPlate;
    private paintHoverPlate;
    private hideHoverPlate;
    private positionPlate;
    private positionHoverForItem;
    private handlePointerMove;
    private handlePointerLeave;
    disconnectedCallback(): void;
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    private selectItem;
    private handleSelect;
    private handleToggle;
    private handleLayout;
    private handleKeyDown;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-tree': TTree;
    }
}

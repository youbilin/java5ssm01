import { LitElement, type PropertyValues } from 'lit';
/**
 * `<t-tree-item>` — Expandable node inside `<t-tree>` with 480Hz height spring
 * disclosure, precision-aligned guide rails, leaf dot indicators, open-folder
 * icon slot fallback, and live layout tracking for the gliding selection plate.
 */
export declare class TTreeItem extends LitElement {
    value: string;
    label: string;
    expanded: boolean;
    selected: boolean;
    disabled: boolean;
    level: number;
    private hasChildren;
    private hasOpenIcon;
    private rowEl?;
    private wrapEl?;
    private innerEl?;
    private readonly springs;
    private hSpring?;
    private mounted;
    connectedCallback(): void;
    static styles: import("lit").CSSResult[];
    private emitLayout;
    private syncChildrenMeta;
    private handleOpenIconSlot;
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    get isBranch(): boolean;
    getRowRect(): DOMRect | null;
    private handleRowClick;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-tree-item': TTreeItem;
    }
}

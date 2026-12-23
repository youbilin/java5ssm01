import { LitElement, type PropertyValues, type TemplateResult } from 'lit';
export type TableSortDirection = 'asc' | 'desc' | '';
export interface TableColumn<T = Record<string, unknown>> {
    key: string;
    label: string;
    width?: string;
    align?: 'left' | 'center' | 'right';
    sortable?: boolean;
    mono?: boolean;
    render?: (value: unknown, row: T, index: number) => TemplateResult | string | number;
}
export interface TTableSortDetail {
    key: string;
    direction: TableSortDirection;
}
export interface TTableSelectDetail {
    selectedKeys: string[];
}
export interface TTableRowClickDetail {
    key: string;
    row: Record<string, unknown>;
    index: number;
}
/**
 * `<t-table>` — Crisp architectural data table with sticky matte header,
 * sortable pill columns, bespoke matte checkboxes, left accent selection spine,
 * tabular numerals, arrowless matte scrollbars, and 480Hz spring selection bar.
 */
export declare class TTable extends LitElement {
    columns: TableColumn[];
    data: Record<string, unknown>[];
    rowKey: string;
    selectable: boolean;
    selectedKeys: string[];
    stickyHeader: boolean;
    maxHeight: string;
    striped: boolean;
    compact: boolean;
    sortKey: string;
    sortDir: TableSortDirection;
    emptyLabel: string;
    selectionLabel: string;
    clearLabel: string;
    private selWrapEl?;
    private selBarEl?;
    private readonly springs;
    private selBarSpring?;
    private mounted;
    private lastHasSelection;
    private cachedSelectedCount;
    static styles: import("lit").CSSResult[];
    private getRowId;
    private getSortedRows;
    private toggleSort;
    private emitSelection;
    private applySelBar;
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    private renderCheckbox;
    render(): TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-table': TTable;
    }
}

import { LitElement, type PropertyValues } from 'lit';
export interface TPaginationChangeDetail {
    page: number;
}
/**
 * `<t-pagination>` — Accessible numeric pagination control with a 480Hz
 * spring-gliding active page indicator pill and smart ellipsis compression.
 */
export declare class TPagination extends LitElement {
    total: number;
    pageSize: number;
    page: number;
    siblings: number;
    label: string;
    prevLabel: string;
    nextLabel: string;
    private highlightEl?;
    private readonly springs;
    private hlX?;
    private hlW?;
    private initialized;
    static styles: import("lit").CSSResult[];
    private get pageCount();
    private get clampedPage();
    private getItems;
    private paintHighlight;
    private placeHighlight;
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    private goTo;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-pagination': TPagination;
    }
}

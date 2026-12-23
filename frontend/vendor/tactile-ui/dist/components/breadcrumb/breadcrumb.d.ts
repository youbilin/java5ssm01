import { LitElement, type PropertyValues } from 'lit';
/**
 * `<t-breadcrumb>` — Semantic navigation trail featuring a 480Hz magnetic
 * gliding hover pill and staggered telescopic unfold when expanding.
 */
export declare class TBreadcrumb extends LitElement {
    label: string;
    maxItems: number;
    private expanded;
    private listEl?;
    private pillEl?;
    private readonly springs;
    private xSpring?;
    private ySpring?;
    private wSpring?;
    private hSpring?;
    private pillVisible;
    constructor();
    static styles: import("lit").CSSResult[];
    private getItems;
    private paintPill;
    private handlePointerMove;
    private handlePointerLeave;
    private sync;
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-breadcrumb': TBreadcrumb;
    }
}

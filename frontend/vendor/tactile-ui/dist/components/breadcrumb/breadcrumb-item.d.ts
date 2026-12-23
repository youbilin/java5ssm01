import { LitElement } from 'lit';
/**
 * `<t-breadcrumb-item>` — Individual crumb link, active page label, or
 * expand ellipsis button inside `<t-breadcrumb>`, with 480Hz telescopic unfold
 * and subtle chevron nudge.
 */
export declare class TBreadcrumbItem extends LitElement {
    href: string;
    current: boolean;
    ellipsis: boolean;
    expandLabel: string;
    private readonly springs;
    private unfoldSpring?;
    private unfoldTimer?;
    private unfoldTargetW;
    static styles: import("lit").CSSResult[];
    disconnectedCallback(): void;
    private clearUnfoldStyles;
    unfold(delayMs?: number): void;
    private handleExpand;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-breadcrumb-item': TBreadcrumbItem;
    }
}

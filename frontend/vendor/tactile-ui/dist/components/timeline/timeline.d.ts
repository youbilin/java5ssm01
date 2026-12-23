import { LitElement } from 'lit';
/**
 * `<t-timeline>` — Vertical architectural event timeline container.
 */
export declare class TTimeline extends LitElement {
    dense: boolean;
    static styles: import("lit").CSSResult[];
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-timeline': TTimeline;
    }
}

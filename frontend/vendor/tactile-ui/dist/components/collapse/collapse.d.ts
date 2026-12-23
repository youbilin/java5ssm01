import { LitElement, type PropertyValues } from 'lit';
/**
 * `<t-collapse>` — Fluid 480Hz spring disclosure / collapsible container.
 *
 * Smoothly interpolates height, opacity, and subtle vertical offset with
 * continuous-velocity physics so expanding/collapsing nested settings never
 * snaps abruptly.
 */
export declare class TCollapse extends LitElement {
    open: boolean;
    private clipEl?;
    private innerEl?;
    private readonly springs;
    private progressSpring?;
    private measuredHeight;
    private initialized;
    static styles: import("lit").CSSResult[];
    private paint;
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-collapse': TCollapse;
    }
}

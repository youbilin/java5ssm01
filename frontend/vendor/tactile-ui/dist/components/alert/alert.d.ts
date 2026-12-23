import { LitElement, type PropertyValues } from 'lit';
export type AlertTone = 'info' | 'success' | 'warning' | 'danger';
/**
 * `<t-alert>` — Authentic native matte notification banner: 100% solid opaque
 * tonal surface (zero gradients, zero accent bars, zero icon boxes), crisp
 * SF-Symbol-grade solid status glyph with negative-space cutout, calm editorial
 * hierarchy, optional `action` slot, and zero-ghost-gap 480Hz spring collapse.
 */
export declare class TAlert extends LitElement {
    tone: AlertTone;
    heading: string;
    meta: string;
    dismissible: boolean;
    dismissLabel: string;
    open: boolean;
    private hasAction;
    private collapseEl?;
    private innerEl?;
    private readonly springs;
    private heightSpring?;
    private mounted;
    static styles: import("lit").CSSResult[];
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    dismiss(): void;
    private renderIcon;
    private handleActionSlotChange;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-alert': TAlert;
    }
}

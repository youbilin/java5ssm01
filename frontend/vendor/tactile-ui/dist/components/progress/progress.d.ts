import { LitElement, type PropertyValues } from 'lit';
export type ProgressTone = 'accent' | 'success' | 'warning' | 'danger';
export type ProgressSize = 'sm' | 'md' | 'lg';
/**
 * `<t-progress>` — Concentric machined progress bar matching `<t-slider>`.
 *
 * Determinate values slide smoothly at 480Hz via pure GPU `translate3d`
 * (zero `width` reflows); indeterminate mode sweeps a crisp GPU beam.
 */
export declare class TProgress extends LitElement {
    value: number;
    max: number;
    indeterminate: boolean;
    tone: ProgressTone;
    size: ProgressSize;
    label: string;
    showValue: boolean;
    private fillEl?;
    private readonly springs;
    private ratioSpring?;
    private initialized;
    private static readonly BAR_SPRING;
    private get ratio();
    static styles: import("lit").CSSResult[];
    private paint;
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-progress': TProgress;
    }
}

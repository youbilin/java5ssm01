import { LitElement } from 'lit';
export type CardVariant = 'raised' | 'flat' | 'sunken';
/**
 * `<t-card>` — Clean borderless-hairline matte surface container.
 * Uses whisper-quiet tonal separation and soft elevation instead of heavy frames.
 */
export declare class TCard extends LitElement {
    variant: CardVariant;
    private hasHeader;
    private hasFooter;
    static styles: import("lit").CSSResult[];
    private syncSlot;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-card': TCard;
    }
}

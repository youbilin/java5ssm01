import { LitElement, type PropertyValues } from 'lit';
export type SeparatorOrientation = 'horizontal' | 'vertical';
export type SeparatorVariant = 'solid' | 'dashed' | 'notched';
export type SeparatorAlign = 'start' | 'center' | 'end';
/**
 * `<t-separator>` — Architectural hairline divider supporting `solid`,
 * feathered Retina `dashed`, and seamless engineering `notched` (`├─[PLATE]─┤`)
 * rules, plus `start | center | end` label alignment and vertical inline ticks.
 */
export declare class TSeparator extends LitElement {
    orientation: SeparatorOrientation;
    variant: SeparatorVariant;
    align: SeparatorAlign;
    private hasLabel;
    connectedCallback(): void;
    protected updated(changed: PropertyValues): void;
    static styles: import("lit").CSSResult[];
    private handleSlotChange;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-separator': TSeparator;
    }
}

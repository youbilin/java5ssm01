import { LitElement, type PropertyValues } from 'lit';
/**
 * `<t-radio>` — Tactile radio option with 480Hz rubber-band elastic physics
 * on both the outer ring and inner dot (plus subtle card scale on `variant="card"`).
 */
export declare class TRadio extends LitElement {
    value: string;
    checked: boolean;
    disabled: boolean;
    groupDisabled: boolean;
    variant: 'default' | 'card';
    description: string;
    private dotEl?;
    private ringEl?;
    private itemEl?;
    private readonly springs;
    private dotSpring?;
    private ringSpring?;
    private cardSpring?;
    private initialized;
    private pressed;
    private static readonly DOT_IN;
    private static readonly DOT_OUT;
    private static readonly RING_POP;
    private static readonly PRESS_SPRING;
    private static readonly CARD_POP;
    get isDisabled(): boolean;
    connectedCallback(): void;
    static styles: import("lit").CSSResult[];
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    private handlePointerDown;
    private handlePointerRelease;
    private handleSelect;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-radio': TRadio;
    }
}

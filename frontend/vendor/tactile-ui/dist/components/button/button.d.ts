import { LitElement, type PropertyValues } from 'lit';
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonStatus = 'idle' | 'loading' | 'success';
/**
 * `<t-button>` — Lightweight tactile button with crisp 6px architectural radius,
 * zero-jank GPU-compositor `:active` micro-detent, and stateful width morphing
 * (`status="idle" | "loading" | "success"`).
 */
export declare class TButton extends LitElement {
    static formAssociated: boolean;
    static shadowRootOptions: ShadowRootInit;
    private readonly internals;
    private readonly springs;
    private widthSpring?;
    private prevWidth;
    variant: ButtonVariant;
    size: ButtonSize;
    type: 'button' | 'submit' | 'reset';
    disabled: boolean;
    loading: boolean;
    status: ButtonStatus;
    loadingLabel: string;
    successLabel: string;
    pill: boolean;
    icon: boolean;
    block: boolean;
    private btnEl?;
    constructor();
    private get effectiveStatus();
    static styles: import("lit").CSSResult[];
    private prevStatus;
    protected firstUpdated(): void;
    protected willUpdate(changed: PropertyValues): void;
    protected updated(changed: PropertyValues): void;
    private handleClick;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-button': TButton;
    }
}

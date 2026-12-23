import { LitElement, type PropertyValues } from 'lit';
export type StepStatus = 'complete' | 'current' | 'upcoming';
export type StepsOrientation = 'horizontal' | 'vertical';
/**
 * `<t-step>` — Individual step item rendered inside `<t-steps>`, featuring
 * 480Hz rubber-band marker pops, elastic fill connectors, and spring-drawn checks.
 */
export declare class TStep extends LitElement {
    label: string;
    description: string;
    index: number;
    status: StepStatus;
    orientation: StepsOrientation;
    interactive: boolean;
    private markerEl?;
    private fillEl?;
    private readonly springs;
    private markerSpring?;
    private fillSpring?;
    private checkSpring?;
    private initialized;
    private pressed;
    private static readonly MARKER_POP;
    private static readonly MARKER_PRESS;
    private static readonly FILL_SPRING;
    private static readonly CHECK_SPRING;
    static styles: import("lit").CSSResult[];
    private paintFill;
    private paintCheck;
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    private handlePointerDown;
    private handlePointerRelease;
    private handleSelect;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-step': TStep;
    }
}

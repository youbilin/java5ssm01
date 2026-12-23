import { LitElement, type PropertyValues } from 'lit';
import type { StepsOrientation } from './step.js';
export interface TStepsChangeDetail {
    index: number;
}
/**
 * `<t-steps>` — Horizontal or vertical multi-step progress indicator with
 * animated fill connectors and optional clickable step selection.
 */
export declare class TSteps extends LitElement {
    current: number;
    orientation: StepsOrientation;
    clickable: boolean;
    constructor();
    static styles: import("lit").CSSResult[];
    private getSteps;
    private sync;
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-steps': TSteps;
    }
}

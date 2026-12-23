import { LitElement } from 'lit';
export type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger';
/**
 * `<t-badge>` — 100% opaque, solid matte status indicator and tag badge.
 * Uses pure flat semantic pigment dots with razor-sharp concentric seat rings
 * at rest, and clean geometric sonar breathing ONLY when `pulse` is set.
 */
export declare class TBadge extends LitElement {
    tone: BadgeTone;
    dot: boolean;
    pill: boolean;
    pulse: boolean;
    static styles: import("lit").CSSResult[];
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-badge': TBadge;
    }
}

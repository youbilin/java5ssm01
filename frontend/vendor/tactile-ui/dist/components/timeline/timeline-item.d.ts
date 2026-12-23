import { LitElement } from 'lit';
export type TimelineTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger';
export type TimelineLineStyle = 'solid' | 'dashed' | 'accent' | '';
/**
 * `<t-timeline-item>` — Single engineering milestone inside `<t-timeline>`
 * featuring segmented status rails, sculpted optical jewel cabochon nodes
 * matching `<t-avatar>` respiration physics, and tabular monospace timestamps.
 */
export declare class TTimelineItem extends LitElement {
    heading: string;
    time: string;
    meta: string;
    tone: TimelineTone;
    active: boolean;
    completed: boolean;
    line: TimelineLineStyle;
    connectedCallback(): void;
    static styles: import("lit").CSSResult[];
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-timeline-item': TTimelineItem;
    }
}

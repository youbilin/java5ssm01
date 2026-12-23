import { LitElement, type PropertyValues } from 'lit';
export type CalendarMode = 'single' | 'range';
export interface TCalendarChangeDetail {
    value: string;
    rangeStart: string;
    rangeEnd: string;
}
/**
 * `<t-calendar>` — Architectural matte calendar grid with balanced month
 * header & paired rocker switch, hairline weekday divider, spacious 36px day
 * cells, 480Hz gliding hover pill, refined range band, and summary footer bar.
 */
export declare class TCalendar extends LitElement {
    mode: CalendarMode;
    value: string;
    rangeStart: string;
    rangeEnd: string;
    min: string;
    max: string;
    locale: string;
    todayLabel: string;
    weekStartsOn: 0 | 1;
    private viewYear;
    private viewMonth;
    private hoverISO;
    private daysEl?;
    private hoverCellEl?;
    private readonly springs;
    private hx?;
    private hy?;
    private hvVisible;
    connectedCallback(): void;
    protected updated(changed: PropertyValues): void;
    static styles: import("lit").CSSResult[];
    protected firstUpdated(): void;
    private getWeekdayLabels;
    private getMonthTitle;
    private isDisabled;
    private buildDays;
    private stepMonth;
    private jumpToday;
    private emitChange;
    private selectISO;
    private handleDaysPointerMove;
    private handleDaysPointerLeave;
    private getSummaryText;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-calendar': TCalendar;
    }
}

import { LitElement, type PropertyValues } from 'lit';
export type TabsVariant = 'segmented' | 'underline';
export interface TTabsChangeDetail {
    value: string;
}
/**
 * `<t-tabs>` — Borderless matte Segmented Control & Underline Tabs.
 *
 * Floating indicator is driven by a continuous-velocity 480Hz SpringController:
 * rapid back-and-forth clicks carry real physical momentum and curve smoothly
 * mid-flight with zero stutter or velocity discontinuity.
 */
export declare class TTabs extends LitElement {
    value: string;
    variant: TabsVariant;
    stretch: boolean;
    private hasPanels;
    private tablistEl?;
    private indicatorEl?;
    private readonly springs;
    private xSpring?;
    private wSpring?;
    private hasMeasured;
    private lastAppliedWidth;
    private resizeObserver?;
    private readonly roving;
    static styles: import("lit").CSSResult[];
    connectedCallback(): void;
    disconnectedCallback(): void;
    private paintIndicator;
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    private readTabValue;
    private getTabs;
    private getPanels;
    private syncChildren;
    private moveIndicator;
    private selectValue;
    private handleTabClick;
    private handleSlotChange;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-tabs': TTabs;
    }
}

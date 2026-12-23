import { LitElement } from 'lit';
export type SkeletonVariant = 'text' | 'rect' | 'circle' | 'pill';
/**
 * `<t-skeleton>` — Pure GPU diagonal specular light-sweep placeholder with
 * crisp hairline inset contour, organic multi-line stagger, and
 * `prefers-reduced-motion` compliance.
 */
export declare class TSkeleton extends LitElement {
    variant: SkeletonVariant;
    width: string;
    height: string;
    lines: number;
    animated: boolean;
    static styles: import("lit").CSSResult[];
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-skeleton': TSkeleton;
    }
}

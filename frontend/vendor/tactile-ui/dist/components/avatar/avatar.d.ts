import { LitElement, type PropertyValues } from 'lit';
export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type AvatarShape = 'circle' | 'rounded';
export type AvatarStatus = '' | 'online' | 'busy' | 'away' | 'offline';
/**
 * `<t-avatar>` — Solid matte mineral avatar with crisp 1px contour, natural
 * CJK & Latin initials fallback, neutral geometric silhouette when empty,
 * optional active `ring`, and taut solid opaque status dots.
 */
export declare class TAvatar extends LitElement {
    src: string;
    alt: string;
    name: string;
    size: AvatarSize;
    shape: AvatarShape;
    status: AvatarStatus;
    ring: boolean;
    private imgFailed;
    private imgLoaded;
    protected updated(changed: PropertyValues): void;
    static styles: import("lit").CSSResult[];
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-avatar': TAvatar;
    }
}

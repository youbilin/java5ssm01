import { LitElement, type PropertyValues } from 'lit';
import type { AvatarShape, AvatarSize } from './avatar.js';
/**
 * `<t-avatar-group>` — Overlapping avatar stack with cutout rings, sibling
 * parting fan-out, 480Hz gliding floating nameplate on hover, and interactive
 * expandable `+N` overflow button.
 */
export declare class TAvatarGroup extends LitElement {
    max: number;
    size: AvatarSize;
    shape: AvatarShape;
    expandable: boolean;
    private overflowCount;
    private overflowNames;
    private expanded;
    private hoveredName;
    private hoveredStatus;
    private nameplateVisible;
    private stackEl?;
    private nameplateEl?;
    private overflowEl?;
    private readonly springs;
    private nameplateX?;
    private hasGlided;
    private restCenters;
    static styles: import("lit").CSSResult[];
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    private getAvatars;
    private syncChildren;
    private resetFanOut;
    private handlePointerMove;
    private handlePointerLeave;
    private handleOverflowClick;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-avatar-group': TAvatarGroup;
    }
}

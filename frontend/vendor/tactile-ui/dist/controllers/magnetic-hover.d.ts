import type { ReactiveController, ReactiveControllerHost } from 'lit';
export interface MagneticHoverOptions {
    /** Returns the scroll/layout container holding the interactive items. */
    getContainer: () => HTMLElement | null;
    /** Returns the floating highlight element positioned inside the container. */
    getHighlight: () => HTMLElement | null;
    /** CSS selector identifying hoverable items inside the container. */
    itemSelector: string;
    /** Optional predicate to temporarily disable magnetic tracking. */
    isEnabled?: () => boolean;
}
/**
 * Lit ReactiveController providing a silky 480Hz magnetic gliding hover pill
 * for sidebars, menus, toolbars, and command lists.
 *
 * Jumps silently to the first hovered item on pointer enter (never flying in
 * from 0,0), glides seamlessly with continuous velocity between items, and
 * fades out cleanly on pointer leave.
 */
export declare class MagneticHoverController implements ReactiveController {
    private readonly host;
    private readonly options;
    private xSpring?;
    private ySpring?;
    private wSpring?;
    private hSpring?;
    private visible;
    private container;
    constructor(host: ReactiveControllerHost & HTMLElement, options: MagneticHoverOptions);
    hostUpdated(): void;
    hostDisconnected(): void;
    hide(): void;
    private ensureSprings;
    private attach;
    private detach;
    private handlePointerMove;
    private handlePointerLeave;
}

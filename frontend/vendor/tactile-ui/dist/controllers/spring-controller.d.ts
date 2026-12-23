import type { ReactiveController, ReactiveControllerHost } from 'lit';
import { SpringValue, type SpringRole } from '../physics/spring-engine.js';
/**
 * Lit ReactiveController managing one or more continuous-velocity springs
 * whose stiffness/damping/mass are driven by pure CSS custom properties.
 * Automatically stops all springs when the host element disconnects.
 */
export declare class SpringController implements ReactiveController {
    private readonly host;
    private readonly springs;
    constructor(host: ReactiveControllerHost & HTMLElement);
    create(initial: number, role: SpringRole, onUpdate: (value: number, velocity: number) => void, onRest?: () => void): SpringValue;
    /** Refreshes spring parameters from live CSS variables right before motion. */
    refresh(spring: SpringValue, role: SpringRole): void;
    hostDisconnected(): void;
}

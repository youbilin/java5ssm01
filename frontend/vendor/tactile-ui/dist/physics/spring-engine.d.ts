/**
 * Real-Time Continuous-Velocity Spring Physics Engine.
 *
 * Unlike CSS `linear()` transitions (which restart from v=0 on interruption and
 * interpolate coarsely between fixed stops), this engine integrates
 * m*x'' + c*x' + k*(x - target) = 0 in fixed 480Hz sub-steps on a single shared
 * rAF ticker, preserving real physical momentum across rapid interruptions and
 * sleeping at 0% CPU the instant a spring settles.
 */
export interface SpringParams {
    stiffness: number;
    damping: number;
    mass?: number;
    precision?: number;
}
export type SpringRole = 'tactile' | 'glide' | 'weighted' | 'snappy';
export declare const SPRING_ROLES: Record<SpringRole, Required<SpringParams>>;
/**
 * Reads optional pure CSS variable overrides for spring parameters from an element:
 *   --t-spring-<role>-stiffness / --t-spring-<role>-damping / --t-spring-<role>-mass
 * falling back to global --t-spring-stiffness / --t-spring-damping / --t-spring-mass
 * and finally the role's calibrated defaults.
 */
export declare function readSpringParams(el: Element, role: SpringRole): Required<SpringParams>;
export declare function setMotionSpeed(scale: number): void;
export declare function getMotionSpeed(): number;
/**
 * Single scalar spring value with continuous velocity preservation.
 */
export declare class SpringValue {
    value: number;
    target: number;
    velocity: number;
    private params;
    private readonly onUpdate;
    private readonly onRest?;
    constructor(initial: number, params: SpringParams, onUpdate: (value: number, velocity: number) => void, onRest?: () => void);
    setParams(params: SpringParams): void;
    /** Jump immediately without animation (e.g. initial layout). */
    jump(next: number): void;
    /** Set a new target while preserving existing physical velocity. */
    set(nextTarget: number, impulseVelocity?: number): void;
    stop(): void;
    /** Synchronously advance the spring (e.g. 1/120s on pointerdown/up for zero-frame input latency). */
    step(dt: number): void;
    /** @internal Fixed 480Hz sub-stepped semi-implicit Euler integrator */
    _step(dt: number): void;
}

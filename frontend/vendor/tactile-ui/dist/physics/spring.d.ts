/**
 * Analytical Damped Harmonic Oscillator -> CSS `linear()` Spring Solver.
 *
 * Solves m*x'' + c*x' + k*(x - 1) = 0 in closed form so transitions run on
 * the browser's compositor thread at 60/120fps with zero JS animation loops.
 */
export interface SpringConfig {
    /** Spring stiffness (k), typically 180–700. Higher = snappier. */
    stiffness: number;
    /** Friction/damping coefficient (c), typically 18–55. Higher = less bounce. */
    damping: number;
    /** Mass (m), default 1. Higher = heavier, slower inertia. */
    mass?: number;
    /** Initial velocity in normalized units/sec, default 0. */
    initialVelocity?: number;
}
export interface SpringSample {
    /** Normalized time [0..1] */
    t: number;
    /** Real time in ms */
    ms: number;
    /** Normalized displacement (starts at 0, settles at 1; may overshoot > 1) */
    value: number;
}
export interface SolvedSpring {
    config: Required<SpringConfig>;
    /** Damping ratio ζ: < 1 underdamped, = 1 critical, > 1 overdamped */
    dampingRatio: number;
    /** Natural settling duration in milliseconds */
    durationMs: number;
    /** Peak overshoot above 1.0 expressed as percentage (e.g. 4.2 = 4.2%) */
    overshootPercent: number;
    /** CSS `linear(...)` timing function ready for transition-timing-function */
    easing: string;
    /** Sampled curve points for telemetry / visualization */
    samples: SpringSample[];
}
export declare const SPRING_PRESETS: {
    /** Precision mechanical detent: snappy with a subtle ~4% tactile settle. */
    readonly detent: {
        readonly stiffness: 520;
        readonly damping: 32;
        readonly mass: 1;
        readonly initialVelocity: 0;
    };
    /** Bearing-rail glide: effortless sliding for segmented tabs and sliders (~1% settle). */
    readonly glide: {
        readonly stiffness: 420;
        readonly damping: 34;
        readonly mass: 1;
        readonly initialVelocity: 0;
    };
    /** Grounded surface motion: calm physical weight for dialogs and toasts. */
    readonly surface: {
        readonly stiffness: 340;
        readonly damping: 32;
        readonly mass: 1;
        readonly initialVelocity: 0;
    };
    /** Critically damped: instant, decisive, zero overshoot for exits & focus shifts. */
    readonly crisp: {
        readonly stiffness: 600;
        readonly damping: 49;
        readonly mass: 1;
        readonly initialVelocity: 0;
    };
};
export type SpringPresetName = keyof typeof SPRING_PRESETS;
/**
 * Solves a physical spring and compiles it into a CSS `linear()` easing string.
 */
export declare function solveSpring(input: SpringConfig, pointCount?: number): SolvedSpring;
/**
 * Applies a solved spring onto an element's CSS custom properties so all
 * descendant Shadow DOM components adopt the new physical curve immediately.
 */
export declare function applySpringToken(target: HTMLElement, tokenBaseName: string, spring: SolvedSpring): void;

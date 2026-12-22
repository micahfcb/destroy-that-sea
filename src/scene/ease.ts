export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
/** Moves toward a goal at a speed that does not depend on the frame rate. */
export const toward = (now: number, goal: number, rate: number, dt: number) => goal + (now - goal) * Math.exp(-rate * dt);

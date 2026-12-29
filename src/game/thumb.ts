/** A touch holds a direction. A mouse and the optional comparison drag move by distance. */
import { FLOOR, HALF_WIDTH, SURFACE } from "../contract.ts";

/** A full comparison drag at normal speed, in thumb millimetres: from side to side, and from the floor to the surface. */
export const ACROSS = 60, UPWARD = 40;
/** Share of the normal reach for a very slow and for a very fast thumb. */
const SLOW = 0.5, FAST = 1.15;
/** Thumb millimetres a second at which the reach is halfway between slow and fast. */
const MIDDLE = 75;
/** Seconds over which the speed of the thumb is evened out. Without it the timing noise of the glass would shake the reach. */
const EVEN = 0.025;
/** A mouse travels this much further than a thumb for the same way. Its speed curve comes from the system already. */
const MOUSE = 1.7;

/**
 * CSS pixels for one thumb millimetre. Browsers do not know millimetres, so this follows the short side of the screen.
 * Pixels per real millimetre: about 5.3 on a phone (360 short), 7.4 on an 8 inch tablet (800) and 5.2 on an 11 inch one (820).
 * The two tablets look the same from here, so 60 mm become about 50 on the small one and 72 on the large one.
 */
export const thumbMm = (shortSide: number): number => (274 + 0.122 * Math.min(1400, Math.max(300, shortSide))) / 60;

/** The share of the normal reach at a speed in thumb millimetres a second. Smooth, always growing, no steps. */
export const reach = (speed: number): number => SLOW + (FAST - SLOW) * (speed * speed) / (speed * speed + MIDDLE * MIDDLE);

/** Follows one finger or mouse on the glass. Times are milliseconds. */
export function createThumb(mouse: boolean, time: number) {
  let speed = 0, last = time;
  return {
    /** Metres for this piece of movement in stage pixels, y up. Nothing is kept back, so the swimmer stops with the thumb. */
    move(x: number, y: number, now: number, shortSide: number): { dx: number; dy: number } {
      const mm = thumbMm(shortSide) * (mouse ? MOUSE : 1), before = speed;
      const dt = (now - last) / 1000;
      if (dt > 0) {
        speed += (Math.hypot(x, y) / mm / dt - speed) * (1 - Math.exp(-dt / EVEN));
        last = now;
      }
      const share = mouse ? 1 : (reach(before) + reach(speed)) / 2;
      return { dx: ((x / mm) * share * 2 * HALF_WIDTH) / ACROSS, dy: ((-y / mm) * share * (SURFACE - FLOOR)) / UPWARD };
    },
  };
}
export type Thumb = ReturnType<typeof createThumb>;

/** One small push reaches full speed. Use a circular limit so diagonals never outrun the swimmer. */
const PUSH = 14;
const SPEED = 15.5;
const DEAD = 0.085;

export function createStick(shortSide: number) {
  const r = thumbMm(shortSide) * PUSH;
  return {
    x: 0, y: 0, r, vx: 0, vy: 0,
    move(x: number, y: number) {
      x += this.x;
      y += this.y;
      const length = Math.hypot(x, y);
      // Slide the centre along with a long push. Turning back stays a short movement anywhere.
      const scale = length > r ? r / length : 1;
      this.x = x * scale;
      this.y = y * scale;
      // Ignore a settling thumb. Outside the centre increase speed smoothly from zero.
      const speed = SPEED * Math.max(0, Math.min(1, (length / r - DEAD) / (1 - DEAD)));
      this.vx = length ? speed * x / length : 0;
      this.vy = length ? -speed * y / length : 0;
    },
  };
}

/** Fixed steps for the rules, any frame rate for the picture. */
import { STEP } from "../contract.ts";

/** After a hitch the game loses time instead of racing to catch up. */
export const LONGEST_FRAME = 0.1;

export function createStepper(longest = LONGEST_FRAME) {
  let left = 0;
  let hold = 0;
  return {
    /** Freezes the rules for a moment, for example on a pop. */
    hold(seconds: number) { hold = Math.max(hold, seconds); },
    reset() { left = hold = 0; },
    /** How many steps to run for this frame, and the share of the next step that has passed. */
    advance(dt: number): { steps: number; ahead: number; held: boolean } {
      const time = Math.max(0, Math.min(dt, longest));
      const wait = Math.min(hold, time);
      hold -= wait;
      left += time - wait;
      // The small extra keeps 1/60 + 1/60 from ending a hair below two steps.
      const steps = Math.floor(left / STEP + 1e-6);
      left = Math.max(0, left - steps * STEP);
      return { steps, ahead: Math.min(1, left / STEP), held: wait > 0 };
    },
  };
}

/** The last few hundred frames, for the checkers. */
export function createMeter(size = 300) {
  const frames = new Float32Array(size), work = new Float32Array(size);
  let count = 0;
  return {
    add(frameMs: number, workMs: number) {
      frames[count % size] = frameMs;
      work[count % size] = workMs;
      count++;
    },
    reset() { count = 0; },
    read() {
      const used = Math.min(count, size);
      const sorted = (list: Float32Array) => list.slice(0, used).sort();
      const at = (list: Float32Array, share: number) =>
        used ? Math.round(list[Math.min(used - 1, Math.floor(used * share))] * 10) / 10 : 0;
      const f = sorted(frames), w = sorted(work);
      return {
        frames: used,
        frameMs: { middle: at(f, 0.5), slow: at(f, 0.95), worst: at(f, 1) },
        workMs: { middle: at(w, 0.5), slow: at(w, 0.95), worst: at(w, 1) },
      };
    },
  };
}

/** One loop for the whole app. `now` is the time of the screen refresh, which is steadier than a clock. */
export function runLoop(frame: (dt: number) => void): () => void {
  let id = 0, last = 0;
  const tick = (now: number) => {
    id = requestAnimationFrame(tick);
    const dt = last ? (now - last) / 1000 : 0;
    last = now;
    frame(dt);
  };
  id = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(id);
}

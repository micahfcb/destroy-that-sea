/** Whales and boats: too big to trap, only avoided. */
import type { Mover } from "../state.ts";
import { pressure } from "../things.ts";

/** Slow and huge. It sways by `amp` metres, and the water it moves pushes the swimmer away. */
export const whale: Mover = {
  step(c, sea, dt) {
    c.vy = c.amp * c.freq * Math.cos(c.freq * c.age + c.phase);
    c.pitch = -c.vy * 0.08;
    c.yaw = Math.atan2(c.vx, -c.vz) * 0.8;
    pressure(sea, c, 2.2, 7, dt);
  },
};

/** Straight on at the surface. */
export const boat: Mover = {
  step(c) {
    c.pitch = Math.sin(c.age * 1.7 + c.phase) * 0.03;
  },
};

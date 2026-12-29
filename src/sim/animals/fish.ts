/** Small animals. `amp`, `freq` and `phase` shape the path. */
import { clamp, ease } from "../maths.ts";
import { ANGRY_TIME, routeGentle } from "../rules.ts";
import type { Critter, Mover, Sea } from "../state.ts";
import { setMood } from "../things.ts";

const ANGRY_SPEED = 7;
/** It keeps its distance and shakes for this long, so that nobody is surprised. */
const SHAKES = 0.8;

/** After breaking out it hunts the swimmer for a moment. True while it does. */
function angry(c: Critter, sea: Sea, dt: number): boolean {
  if (c.mood !== "angry") return false;
  const k = ease(4, dt);
  c.vx += (Math.sign(sea.me.x - c.x) * Math.min(3, Math.abs(sea.me.x - c.x) * 2) - c.vx) * k;
  c.vy += (Math.sign(sea.me.y - c.y) * Math.min(2.5, Math.abs(sea.me.y - c.y) * 2) - c.vy) * k;
  c.vz = c.moodT < SHAKES ? sea.me.speed : c.vz + (-ANGRY_SPEED - c.vz) * k;
  if (c.moodT > ANGRY_TIME) {
    setMood(c, "calm");
    // Its old path is lost, so it swims straight on.
    c.amp = 0;
    c.vx = c.vy = 0;
  }
  return true;
}

function look(c: Critter): void {
  c.yaw = Math.atan2(c.vx, -Math.min(c.vz, -1.5)) * 0.8;
  c.pitch = Math.atan2(-c.vy, 4 + Math.abs(c.vz)) * 0.8;
}

/** Straight on with its first speed. */
export const straight: Mover = {
  step(c, sea, dt) {
    angry(c, sea, dt);
    look(c);
  },
};

/** Left and right in a wave around its line. */
export const wave: Mover = {
  step(c, sea, dt) {
    if (c.age <= dt) c.x += c.amp * Math.sin(c.phase);
    if (!angry(c, sea, dt) && !c.spent && c.amp > 0) c.vx = c.amp * c.freq * Math.cos(c.freq * c.age + c.phase);
    look(c);
  },
};

/** Up and down around its height. */
export const hover: Mover = {
  step(c, sea, dt) {
    if (c.age <= dt) c.y += c.amp * Math.sin(c.phase);
    if (!angry(c, sea, dt) && !c.spent && c.amp > 0) c.vy = c.amp * c.freq * Math.cos(c.freq * c.age + c.phase);
    look(c);
  },
};

/** Around a middle, `amp` metres away from it. It starts at the angle `phase`. */
export const circle: Mover = {
  step(c, sea, dt) {
    if (c.age <= dt) {
      c.x += c.amp * Math.cos(c.phase);
      c.y += c.amp * Math.sin(c.phase);
    }
    if (!angry(c, sea, dt) && !c.spent && c.amp > 0) {
      const turn = c.freq * c.age + c.phase;
      c.vx = -c.amp * c.freq * Math.sin(turn);
      c.vy = c.amp * c.freq * Math.cos(turn);
    }
    look(c);
  },
};

const HUNT_ENDS = 24;
const FIRST_COAST = 35;
const BEACH_RETURN_COAST = 11;

/** Lines up with the swimmer on its way, at most `amp` m/s sideways, and goes straight for the last metres. */
export const hunt: Mover = {
  step(c, sea, dt) {
    if (!angry(c, sea, dt) && !c.spent) {
      const coast = sea.setup.first ? FIRST_COAST : sea.setup.city === "beach" ? BEACH_RETURN_COAST : HUNT_ENDS;
      const near = c.z - sea.me.z < coast + 7 * routeGentle(sea.setup);
      const k = ease(near ? 6 : 3, dt);
      c.vx += ((near ? 0 : clamp(sea.me.x - c.x, -c.amp, c.amp)) - c.vx) * k;
      c.vy += ((near ? 0 : clamp(sea.me.y - c.y, -c.amp, c.amp)) - c.vy) * k;
    }
    look(c);
  },
};

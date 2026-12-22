/**
 * How the swimmer follows the finger. This is the heart of the game.
 *
 * A critically damped spring pulls the swimmer to the wanted place. It also feels a share of the finger's own
 * speed, which takes away most of the lag without overshoot (the share must stay below one half).
 * A top speed gives long moves their weight.
 */
import { FLOOR, HALF_WIDTH, SURFACE, type SwimInput } from "../contract.ts";
import { clamp, ease } from "./maths.ts";
import type { Sea } from "./state.ts";

const LEAD = 0.3;
/** A finger reports in jumps. This evens out its speed over about two steps. */
const FINGER_EASE = 40;

export function steer(sea: Sea, input: SwimInput, dt: number): void {
  const dx = Number.isFinite(input.dx) ? input.dx : 0;
  const dy = Number.isFinite(input.dy) ? input.dy : 0;
  const beforeX = sea.wantX, beforeY = sea.wantY;
  sea.wantX = clamp(beforeX + dx, -HALF_WIDTH, HALF_WIDTH);
  sea.wantY = clamp(beforeY + dy, FLOOR, SURFACE);
  const k = ease(FINGER_EASE, dt);
  sea.wantVx += ((sea.wantX - beforeX) / dt - sea.wantVx) * k;
  sea.wantVy += ((sea.wantY - beforeY) / dt - sea.wantVy) * k;
}

export function follow(sea: Sea, dt: number): void {
  const { me, kit } = sea;
  const thick = sea.sticky > 0 ? 0.35 : 1;
  const w = kit.follow * thick;
  const fade = Math.exp(-w * dt);
  // The exact solution of the spring for one step, so it is stable at any rate.
  const restX = sea.wantX + (2 * LEAD * sea.wantVx) / w;
  const restY = sea.wantY + (2 * LEAD * sea.wantVy) / w;
  const goX = (me.vx + w * (me.x - restX)) * dt;
  const goY = (me.vy + w * (me.y - restY)) * dt;
  let nextX = restX + (me.x - restX + goX) * fade;
  let nextY = restY + (me.y - restY + goY) * fade;
  let vx = (me.vx - w * goX) * fade;
  let vy = (me.vy - w * goY) * fade;
  const moved = Math.hypot(nextX - me.x, nextY - me.y);
  const most = kit.top * thick * dt;
  if (moved > most) {
    const part = most / moved;
    nextX = me.x + (nextX - me.x) * part;
    nextY = me.y + (nextY - me.y) * part;
  }
  const quick = Math.hypot(vx, vy) / (kit.top * thick);
  if (quick > 1) {
    vx /= quick;
    vy /= quick;
  }
  me.x = clamp(nextX, -HALF_WIDTH, HALF_WIDTH);
  me.y = clamp(nextY, FLOOR, SURFACE);
  me.vx = me.x === nextX ? vx : 0;
  me.vy = me.y === nextY ? vy : 0;
}

/** Water that carries the swimmer, in m/s. It moves the held place too, so nothing pulls back afterwards. */
export function push(sea: Sea, vx: number, vy: number, dt: number): void {
  const { me } = sea;
  const x = clamp(me.x + vx * dt, -HALF_WIDTH, HALF_WIDTH);
  const y = clamp(me.y + vy * dt, FLOOR, SURFACE);
  sea.wantX = clamp(sea.wantX + x - me.x, -HALF_WIDTH, HALF_WIDTH);
  sea.wantY = clamp(sea.wantY + y - me.y, FLOOR, SURFACE);
  me.x = x;
  me.y = y;
}

/** A sudden shove to a new place that far away. The spring makes it soft. */
export function shove(sea: Sea, dx: number, dy: number): void {
  sea.wantX = clamp(sea.me.x + dx, -HALF_WIDTH, HALF_WIDTH);
  sea.wantY = clamp(sea.me.y + dy, FLOOR, SURFACE);
}

/** Forward speed, and the arm and leg cycle that belongs to it. */
export function swimOn(sea: Sea, dt: number): void {
  const { me } = sea;
  sea.dip *= Math.exp(-3.2 * dt);
  sea.boost *= Math.exp(-3 * dt);
  sea.sticky = Math.max(0, sea.sticky - dt);
  const goal = sea.phase === "lost" || sea.arrived ? 0 : sea.kit.speed * (1 - 0.45 * sea.dip + 0.12 * sea.boost);
  me.speed += (goal - me.speed) * ease(sea.phase === "lost" ? 2.5 : 6, dt);
  me.z += me.speed * dt;
  const effort = me.speed / 9 + Math.hypot(me.vx, me.vy) / 22;
  me.stroke = (me.stroke + effort * dt) % 1;
}

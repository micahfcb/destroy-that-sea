/**
 * Everything small that flies, rises and fades. A fixed number of crumbs is used again and again, so nothing is
 * created while someone swims. Places are places in the sea, so crumbs stay behind when the swimmer moves on.
 */
import { Vector3 } from "three";
import type { Rgb } from "../build/model.ts";
import type { Frame } from "../../parts.ts";
import { SHAPE, type Shape } from "./shapes.glsl.ts";
import type { Sprites } from "./sprites.ts";

export type Crumb = {
  shape: Shape;
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  /** Seconds to wait, seconds it has lived, seconds it lives. */
  wait: number; age: number; life: number;
  /** Half size at the start and at the end. `quick` above 1 reaches the end size early. */
  from: number; to: number; quick: number;
  /** Speed lost in a second, and speed upward gained in a second. */
  drag: number; lift: number;
  turn: number; spin: number;
  r: number; g: number; b: number; a: number;
  /** Share of its life in which it fades out. */
  fade: number;
  light: number; near: number; seed: number;
  /** Streaks are drawn along their way, this many seconds long. */
  tail: number;
  /** 1: flies to the money counter at the top right. */
  counter: number;
  flat: number;
  /** Metres in a second that it is carried along with the swimmer. */
  flow: number;
  /** Above the water, drawn over the surface. */
  over: boolean;
  /** Follows the swimmer. */
  mine: boolean;
};
const blank = (): Crumb => ({
  shape: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, wait: 0, age: 1, life: 0, from: 0.1, to: 0.1, quick: 1, drag: 0, lift: 0, turn: 0, spin: 0,
  r: 1, g: 1, b: 1, a: 1, fade: 0.5, light: 0, near: 0, seed: 0, tail: 0, counter: 0, flat: 0, flow: 0, over: false, mine: false,
});
const PLAIN = blank();

export class Crumbs {
  /** 0 to 1: how many of the unimportant crumbs are drawn. The tier sets it. */
  plenty = 1;
  /** The `flow` of all new crumbs. What happens at the swimmer stays there and does not rush into the eye. */
  flow = 0;
  private all: Crumb[];
  private next = 0;
  private goal = new Vector3();
  private seed = 1;

  constructor(room: number) { this.all = Array.from({ length: room }, blank); }

  /** An even random number. It has its own row, so pictures of a test can be repeated. */
  random(from = 0, to = 1): number {
    this.seed = (this.seed * 16807) % 2147483647;
    return from + ((to - from) * this.seed) / 2147483647;
  }
  /** `count` made smaller for weak devices. Something is always left. */
  some(count: number): number { return Math.max(1, Math.round(count * this.plenty)); }

  /** The oldest crumb with fresh values. The caller changes what it needs. */
  add(shape: Shape, x: number, y: number, z: number, life: number, from: number, to: number, color: Rgb, a = 1): Crumb {
    const c = this.all[this.next];
    this.next = (this.next + 1) % this.all.length;
    Object.assign(c, PLAIN);
    c.shape = shape; c.x = x; c.y = y; c.z = z; c.life = life; c.age = 0; c.from = from; c.to = to; c.a = a;
    c.r = color[0]; c.g = color[1]; c.b = color[2];
    c.seed = this.random();
    c.flow = this.flow;
    return c;
  }

  clear(): void { for (const c of this.all) c.age = c.life = 0; }

  update(frame: Frame, under: Sprites, over: Sprites): void {
    const { dt, camera } = frame, { speed } = frame.swim.me;
    // The place of the money counter, a few metres before the eye.
    const goal = this.goal.set(0.88, 0.86, 0.5).unproject(camera).sub(camera.position).normalize().multiplyScalar(5).add(camera.position);
    for (const c of this.all) {
      if (c.age >= c.life) continue;
      if (c.wait > 0) { c.wait -= dt; continue; }
      c.age += dt;
      const t = c.age / c.life;
      if (t >= 1) continue;
      const keep = Math.exp(-c.drag * dt);
      c.vx *= keep; c.vy = c.vy * keep + c.lift * dt; c.vz *= keep;
      c.x += c.vx * dt; c.y += c.vy * dt; c.z += (c.vz + (c.counter ? speed : c.flow)) * dt;
      if (!c.over && c.y > -0.06) { c.y = -0.06; if (c.shape === SHAPE.bubble) { c.age = c.life; continue; } }
      if (c.over && c.y < 0 && c.vy < 0 && !c.flat) { c.age = c.life; continue; }
      c.turn += c.spin * dt;
      const sprites = c.over ? over : under;
      let x = c.x, y = c.y, z = frame.z - c.z;
      if (c.mine) { x += frame.x; y += frame.y; z = -c.z; }
      let size = c.from + (c.to - c.from) * (1 - Math.pow(1 - t, c.quick));
      if (c.counter) {
        const k = Math.max(0, (t - 0.3) / 0.7), pull = k * k * (3 - 2 * k);
        x += (goal.x - x) * pull; y += (goal.y - y) * pull; z += (goal.z - z) * pull;
        size *= 1 - 0.62 * pull;
      }
      const b = sprites.start(c.shape, x, y, z, size);
      b.r = c.r; b.g = c.g; b.b = c.b;
      b.a = c.a * Math.min(1, (1 - t) / c.fade);
      b.turn = c.turn; b.light = c.light; b.near = c.near; b.seed = c.seed; b.t = t; b.flat = c.flat;
      if (c.tail) { b.wayX = c.vx * c.tail; b.wayY = c.vy * c.tail; b.wayZ = -c.vz * c.tail; }
      sprites.put();
    }
  }
}

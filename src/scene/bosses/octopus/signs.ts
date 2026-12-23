/** What the player reads in the water around the octopus: where a blow comes, which tip waits, which arm is held, where to shoot. */
import type { Boss } from "../../../contract.ts";
import { AIR, CYAN, DANGER, GOLD, HOT, WHITE } from "../../creatures/effects/recipes.ts";
import { rgb } from "../../creatures/build/model.ts";
import { SHAPE } from "../../creatures/effects/shapes.glsl.ts";
import { ink } from "../../creatures/effects/signs.ts";
import type { Sprites } from "../../creatures/effects/sprites.ts";
import { smooth } from "../../ease.ts";
import { glows, lamps } from "../../kit.ts";
import type { Frame } from "../../parts.ts";
import type { Arm } from "./arms.ts";

const { sin, cos } = Math;
const NIGHT = rgb(0x1a0a2c), VIOLET = rgb(0xb060ff);
/** Half width of the band, and seconds in which it follows the swimmer. The same numbers as in the rules, which cannot be loaded from here alone. */
const WIDE = 1.05, FOLLOWS = 1.3;

/** The band of the next blow, as light at the distance of the swimmer. It drifts along and then stands still and turns hot. */
export function band(s: Sprites, boss: Boss, frame: Frame, slot: number): void {
  const { data, act, actT } = boss, up = act === "armUp", hits = act === "armSwing";
  if (data[slot] < 0 || !(up || hits)) return;
  const side = data[slot + 1] === 1, at = data[slot + 2], stays = hits || actT > FOLLOWS, k = up ? smooth(0, 0.5, actT) : 1 - smooth(0.7, 0.95, data[3]);
  const snap = stays && up ? Math.exp(-(actT - FOLLOWS) * 6) : 0, color = stays ? HOT : DANGER, long = side ? 9.5 : 6, mid = side ? 0 : -5.2;
  const bar = (off: number, half: number, light: number) => {
    const b = s.start(SHAPE.streak, side ? mid : at + off, side ? at + off : mid, -0.4, half);
    if (side) b.wayX = long; else b.wayY = long;
    b.wayZ = 1e-3; b.light = 0.9;
    ink(s, color, light * k); s.put();
  };
  bar(0, WIDE * 1.25, (stays ? 0.3 : 0.17) + 0.3 * snap);
  for (const edge of [-WIDE, WIDE]) bar(edge, stays ? 0.07 : 0.045, (stays ? 0.95 : 0.5) + 0.3 * snap);
  // Flecks run the way that the arm will take.
  for (let i = 0; i < 12; i++) {
    const t = (frame.time * (stays ? 1.5 : 0.7) + i * 0.618) % 1, off = (((i * 0.37) % 1) - 0.5) * 1.7, run = (1 - 2 * t) * long;
    const b = s.start(SHAPE.streak, side ? run : at + off, side ? at + off : mid + run, -0.3, 0.035);
    if (side) b.wayX = -0.45; else b.wayY = -0.45;
    b.wayZ = 1e-3; b.light = 0.8;
    ink(s, color, 0.75 * k * smooth(0, 0.15, t) * smooth(1, 0.85, t)); s.put();
  }
}

/** The tip that waits: gold rings close in on it, and its light falls on everything around. */
export function waiting(s: Sprites, x: number, y: number, z: number, frame: Frame, k: number): void {
  if (k < 0.02) return;
  const { time } = frame;
  glows.add(x, y, z + 0.4, 2.3 + 0.2 * sin(time * 8), 0xffa030, 0.26 * k);
  lamps.add(x, y, z + 0.8, 5, 0xffa040, 1.1 * k);
  for (let i = 0; i < 2; i++) {
    const t = (time * 1.1 + i / 2) % 1, b = s.start(SHAPE.ring, x, y, z + 0.6, 2 - 0.95 * t);
    b.t = t; b.light = 0.4; b.near = 1;
    ink(s, GOLD, k * smooth(0, 0.3, t) * smooth(1, 0.8, t)); s.put();
  }
}

/** An arm in its bubble. The skin gives way where the arm pulls. */
export function holding(s: Sprites, arm: Arm, x: number, y: number, z: number, frame: Frame, seed: number): void {
  if (arm.held <= 0) return;
  const { time } = frame, grow = 1 - Math.exp(-arm.held * 9) * cos(arm.held * 17), pull = Math.max(0, sin(time * 5.2 + seed * 2.1)) ** 5, size = 1.42 * grow;
  const turn = Math.atan2(arm.tip.y, arm.tip.x);
  // Its body is thin air, its edge two bright lines, and two soft lights lie on it.
  for (let i = 0; i < 3; i++) {
    const b = s.start(i ? SHAPE.ring : SHAPE.dot, x, y, z + 0.3, 1);
    const wide = size * [1.35, 1.04, 0.93][i];
    b.w = wide * (1 + 0.14 * pull); b.h = wide * (1 - 0.1 * pull); b.turn = turn; b.near = 1.3; b.t = i === 1 ? 0 : 0.8; b.light = i ? 0.45 : 0.6;
    ink(s, i === 1 ? WHITE : CYAN, [0.3, 1, 0.45][i]); s.put();
  }
  for (const side of [-1, 1]) {
    const b = s.start(SHAPE.dot, x + 0.46 * side * size, y - 0.5 * side * size, z + 0.4, size * (side < 0 ? 0.3 : 0.17));
    b.turn = 0.75; b.w *= 1.7; b.near = 1.5; b.light = 0.9;
    ink(s, WHITE, side < 0 ? 0.95 : 0.6); s.put();
  }
  glows.add(x, y, z, 1.9, 0x40c8ff, 0.16);
}

/** The bare head: light pours out of it, and rings lead to it. `call` rises when chances were missed. */
export function bare(s: Sprites, x: number, y: number, z: number, frame: Frame, open: number, call: number): void {
  if (open < 0.05) return;
  const { time } = frame;
  glows.add(x, y, z + 0.5, 3.1 + 0.25 * sin(time * 7), 0xff9a30, (0.4 + 0.2 * call) * open);
  lamps.add(x, y, z + 1.4, 7, 0xffa040, 1.5 * open);
  for (let i = 0; i < 2; i++) {
    const t = (time * 1.1 + i / 2) % 1, b = s.start(SHAPE.ring, x, y, z + 0.4, 2.5 - 1.25 * t);
    b.t = t; b.light = 0.3; b.near = 1.2;
    ink(s, GOLD, 0.9 * open * smooth(0, 0.3, t) * smooth(1, 0.8, t)); s.put();
  }
  for (let i = 0; i < 9; i++) {
    const t = (time * 0.8 + i * 0.618) % 1, a = i * 2.4, far = 0.5 + 0.7 * ((i * 0.37) % 1) + t * 0.6, b = s.start(i % 3 ? SHAPE.bubble : SHAPE.spark, x + cos(a) * far, y + 0.4 + t * 2.6, z + 0.3, i % 3 ? 0.1 : 0.2);
    b.light = i % 3 ? 0 : 0.7; b.near = 0.8;
    ink(s, i % 3 ? AIR : GOLD, open * smooth(0, 0.2, t) * smooth(1, 0.6, t)); s.put();
  }
}

/** Dark ink that hangs around it. `k` from 0 to 1. */
export function cloud(s: Sprites, x: number, y: number, z: number, frame: Frame, k: number, back: number): void {
  if (k < 0.03) return;
  for (let i = 0; i < 26; i++) {
    const a = i * 2.4 + frame.time * (0.35 + 0.02 * i), far = (1.4 + 2.6 * ((i * 0.618) % 1)) * (0.45 + 0.55 * k), size = (1.5 + 1.3 * ((i * 0.29) % 1)) * (0.4 + 0.6 * k);
    // Most of it hangs behind and at the sides, so that the face stays in view.
    const b = s.start(SHAPE.dot, x + cos(a) * far * 1.3, y - 0.4 + sin(a) * far, z - back + 1.2 * sin(i * 1.3), size);
    b.light = i % 2 ? 0 : 0.75; ink(s, i % 2 ? NIGHT : VIOLET, (i % 2 ? 0.95 : 0.6) * k); s.put();
  }
  glows.add(x, y, z - back - 0.5, 7 * k, 0x8a30f0, 1.2 * k);
}

/** Where a thrown ball will pass the swimmer. */
export function landing(s: Sprites, x: number, y: number, until: number): void {
  if (until < 0.03) return;
  const near = smooth(1.4, 0.35, until), b = s.start(SHAPE.ring, x, y, 0, 1.05 - 0.4 * near);
  b.t = 0.75;
  ink(s, HOT, 0.2 + 0.75 * near); s.put();
}

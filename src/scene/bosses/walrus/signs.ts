/** What the water around the walrus king says: where he will charge, whether an iceberg stands in his way, where to shoot. */
import type { Boss, Thing } from "../../../contract.ts";
import type { Rgb } from "../../creatures/build/model.ts";
import type { Crumbs } from "../../creatures/effects/crumbs.ts";
import { CYAN, DANGER, FOAM, GOLD, HOT, WHITE, fizz, ripple } from "../../creatures/effects/recipes.ts";
import { SHAPE } from "../../creatures/effects/shapes.glsl.ts";
import { ink, lane } from "../../creatures/effects/signs.ts";
import type { Sprites } from "../../creatures/effects/sprites.ts";
import { smooth } from "../../ease.ts";
import { glows, lamps } from "../../kit.ts";
import type { Frame } from "../../parts.ts";

const { sin, cos } = Math;
/** How fast the gap closes in a charge. The same as CHARGE in the rules: an import from there would go in a circle. */
const CHARGE = 22;

/**
 * The iceberg that he will meet on his way to the swimmer, and how far along his way (0 to 1). While he aims, the ice is
 * still behind him and comes nearer, so this looks ahead to the start of the charge, as the rules do.
 */
export function inTheWay(boss: Boss, frame: Frame): { berg: Thing; part: number } | null {
  const { me, things } = frame.swim, gap = Math.max(boss.z - me.z, 1), wait = boss.act === "chargeUp" ? Math.max(0, boss.actLong - boss.actT) : 0;
  let best: { berg: Thing; part: number } | null = null, off = 1e3;
  for (const t of things) {
    if (t.skin !== "iceberg" || t.mood === "gone") continue;
    const then = t.z - me.z - me.speed * wait, part = (gap - then) / gap / (1 - me.speed / CHARGE);
    if (then < 4 || part < 0 || part > 1) continue;
    const d = Math.abs(boss.x + (me.x - boss.x) * part - t.x);
    if (d < off) { off = d; best = { berg: t, part }; }
  }
  return best;
}

/** A string of lights that runs from him to a place. Large and few, so that it reads from 23 m on a small screen. */
function string(s: Sprites, x: number, y: number, z: number, toX: number, toY: number, toZ: number, color: Rgb, strength: number, time: number): void {
  if (strength < 0.03) return;
  for (let i = 0; i < 13; i++) {
    const k = (i / 13 + time * 0.62) % 1, fade = strength * smooth(0, 0.1, k) * smooth(1, 0.88, k), px = x + (toX - x) * k, py = y + (toY - y) * k, pz = z + (toZ - z) * k;
    // Far lights are larger, so that all look alike.
    const big = 0.14 + 0.011 * -pz, halo = s.start(SHAPE.dot, px, py, pz, big * 2.6);
    halo.light = 1; halo.near = 0.5;
    ink(s, color, 0.55 * fade);
    s.put();
    const core = s.start(SHAPE.dot, px, py, pz, big);
    core.light = 0.5; core.near = 0.6;
    ink(s, color === GOLD ? WHITE : DANGER, fade);
    s.put();
  }
}

/**
 * The way of the charge. Free water: hot lights run down to the swimmer. An iceberg in between: the lights are gold and end
 * at the ice, a star stands there and the whole iceberg shines. "Stay here, this is right."
 */
export function chargeWay(s: Sprites, boss: Boss, frame: Frame, headZ: number, ready: number, safe: number): void {
  const found = safe > 0.05 ? inTheWay(boss, frame) : null, { time } = frame;
  if (safe < 0.95) {
    string(s, boss.x, boss.y, headZ, frame.x, frame.y, -0.6, HOT, ready * (1 - safe), time);
    lane(s, frame, boss.x, boss.y, headZ, frame.x, frame.y, ready * (1 - safe), false, 1.25);
  }
  if (!found) return;
  const { berg, part } = found, x = berg.x, z = frame.z - berg.z + berg.hz * 0.3, y = boss.y + (frame.y - boss.y) * part;
  string(s, boss.x, boss.y, headZ, x, y, z, GOLD, safe, time);
  const beat = 1 + 0.12 * sin(time * 7), star = s.start(SHAPE.star, x, y, z, 1.3 * beat * safe);
  star.near = 2.2; star.turn = 0.12 * sin(time * 3); star.light = 0.05;
  ink(s, GOLD, safe);
  s.put();
  for (let i = 0; i < 2; i++) {
    const k = (time * 0.9 + i / 2) % 1, ring = s.start(SHAPE.ring, x, y, z, 2.3 - 1.2 * k);
    ring.t = k; ring.light = 0.3; ring.near = 2;
    ink(s, GOLD, safe * smooth(0, 0.3, k) * smooth(1, 0.8, k));
    s.put();
  }
  for (const up of [-0.55, 0, 0.55]) glows.add(x, berg.y + berg.hy * up, z + 0.4, berg.hy * 0.42 + 0.8, 0xffa830, 0.34 * safe);
}
/** On his way: the lane glows hot, and a wall of pressed water stands in front of the helmet. */
export function bowWave(s: Sprites, boss: Boss, frame: Frame, headZ: number): void {
  const { me } = frame.swim;
  if (boss.z < me.z + 1) return;
  const left = (boss.z - me.z) / Math.max(me.speed - (boss.vz ?? 0), 1);
  lane(s, frame, boss.x, boss.y, Math.min(headZ, 0), boss.x + (boss.vx ?? 0) * left, boss.y + (boss.vy ?? 0) * left, 1, true, 1.3);
  string(s, boss.x, boss.y, headZ, boss.x + (boss.vx ?? 0) * left, boss.y + (boss.vy ?? 0) * left, 0, HOT, 0.8 * smooth(0.1, 0.5, left), frame.time * 2);
  for (let i = 0; i < 3; i++) {
    const k = (frame.time * 3 + i / 3) % 1, ring = s.start(SHAPE.ring, boss.x, boss.y, headZ + 0.6 - k * 3.4, 0.9 + 1.7 * k);
    ring.t = k; ring.light = 0.4;
    ink(s, FOAM, 0.75 * (1 - k));
    s.put();
  }
}

/** His belly is open: warm light, and gold rings that close in on it. Each chance that passed makes it call louder. */
export function openBelly(s: Sprites, x: number, y: number, z: number, r: number, open: number, call: number, time: number, shine: number): void {
  if (open < 0.05) return;
  for (let i = 0; i < 2; i++) {
    const k = (time * 1.05 + i / 2) % 1, ring = s.start(SHAPE.ring, x, y, z + 0.5, r * (1.55 - 0.85 * k));
    ring.t = k; ring.light = 0.35; ring.near = 1.4;
    ink(s, GOLD, open * smooth(0, 0.3, k) * smooth(1, 0.8, k));
    s.put();
  }
  glows.add(x, y, z + 0.5, r * 1.5, 0xff9a3a, shine * open * (0.07 + 0.16 * call));
  lamps.add(x, y, z + 1.5, 7, 0xffa040, shine * open * 0.5);
}

/** He calls: rings of sound leave his mouth. */
export function roar(s: Sprites, x: number, y: number, z: number, strength: number, time: number): void {
  for (let i = 0; i < 4; i++) {
    const k = (time * 1.7 + i / 4) % 1, ring = s.start(SHAPE.ring, x, y, z + k * 5, 0.4 + 3 * k);
    ring.t = k; ring.light = 0.4;
    ink(s, i % 2 ? CYAN : WHITE, strength * 0.75 * smooth(0, 0.15, k) * (1 - k));
    s.put();
  }
}

/** Splinters of ice: bright, hard and cold, they fall instead of rising. */
export function splinters(fx: Crumbs, x: number, y: number, z: number, count: number, speed: number, size: number): void {
  for (let i = fx.some(count); i > 0; i--) {
    const a = fx.random(0, 6.28), v = speed * fx.random(0.4, 1), c = fx.add(SHAPE.spark, x, y, z, fx.random(0.5, 1.1), size * fx.random(0.5, 1.2), size * 0.2, i % 3 ? CYAN : WHITE);
    c.vx = cos(a) * v; c.vy = sin(a) * v; c.vz = fx.random(-1, 0.2) * v; c.drag = 2.4; c.lift = -3; c.light = 0.7; c.spin = fx.random(-6, 6); c.turn = a; c.near = 0.8;
  }
}
/** A bubble on the armor: a cold, short ring and splinters. Nothing warm, so it never looks like a hit. */
export function clink(fx: Crumbs, x: number, y: number, z: number): void {
  ripple(fx, x, y, z - 0.4, 0.25, 1.5, 0.28, CYAN);
  splinters(fx, x, y, z - 0.6, 7, 9, 0.34);
}
/** He or his armor broke. */
export function shatter(fx: Crumbs, x: number, y: number, z: number, big: number): void {
  ripple(fx, x, y, z, 0.8 * big, 4.6 * big, 0.55, WHITE);
  ripple(fx, x, y, z, 0.6 * big, 3.2 * big, 0.45, CYAN, 0.9, 0.06);
  splinters(fx, x, y, z, 26 * big, 15, 0.6);
  fizz(fx, x, y, z, 26, 12, 0.3, 1);
}
/** One faint ring where each spear will pass the swimmer. It grows bright when it is near. */
export function spearMark(s: Sprites, x: number, y: number, until: number): void {
  const near = smooth(1.3, 0.35, until), mark = s.start(SHAPE.ring, x, y, 0, 0.95 - 0.4 * near);
  mark.t = 0.75;
  ink(s, HOT, 0.2 + 0.7 * near);
  s.put();
}

/**
 * Marks in the water that tell what comes next: the arcs around a danger, the path and the goal of a charge, links between
 * bubbles that would go off together, stars around a dizzy head, and the notes of a giant clam. They are drawn from
 * the state of the swim in each frame, so they can never be wrong or late.
 */
import type { Thing } from "../../../contract.ts";
import { CHAIN_REACH } from "../../../sim/rules.ts";
import { clamp, smooth } from "../../ease.ts";
import type { Frame } from "../../parts.ts";
import { isTired } from "../life/animals.ts";
import { heldSize } from "../life/sizes.ts";
import { CYAN, DANGER, FOAM, GOLD, HOT, WHITE, chainColor } from "./recipes.ts";
import type { Rgb } from "../build/model.ts";
import { SHAPE } from "./shapes.glsl.ts";
import type { Sprites } from "./sprites.ts";

const { sin, cos, hypot, PI } = Math;
/** Farther ahead a sign only makes the picture restless. */
const SIGN_FROM = 46;

export const ink = (s: Sprites, c: Rgb, alpha: number) => { s.brush.r = c[0]; s.brush.g = c[1]; s.brush.b = c[2]; s.brush.a = alpha; };
const zOf = (t: Thing, f: Frame) => f.z - t.z - t.vz * f.lead;
const xOf = (t: Thing, f: Frame) => t.x + t.vx * f.lead;
const yOf = (t: Thing, f: Frame) => t.y + t.vy * f.lead;

/** Farther than this a mark needs a larger form than the animal itself, or nobody sees it. */
const SMALLEST = 0.034;
/** Seconds in which a warning runs out, for the closing of its mark. */
const WARNS = 1.4;
/** One ember speaks for its whole group. */
let embers = 0;

/**
 * Something is about to be dangerous: the water around it glows in the color of embers, and two thin arcs close in on
 * its body. The rest is said by the animal itself.
 */
export function threat(s: Sprites, x: number, y: number, z: number, r: number, k: number, strength: number, turn: number): void {
  const size = Math.max(r * 1.45, -z * SMALLEST);
  const haze = s.start(SHAPE.dot, x, y, z - 0.5, size * 1.5);
  haze.light = 1;
  ink(s, HOT, 0.32 * strength * (0.5 + 0.5 * k));
  s.put();
  const mark = s.start(SHAPE.mark, x, y, z, size * 1.12);
  mark.t = k; mark.turn = turn; mark.near = r; mark.light = 0.15;
  ink(s, k > 0.75 ? HOT : DANGER, strength);
  s.put();
}
function warning(s: Sprites, t: Thing, f: Frame): void {
  const z = zOf(t, f), ahead = -z - t.hz, there = smooth(1.5, 5, ahead);
  if (-z > SIGN_FROM || !there || (t.skin === "ember" && embers++)) return;
  const under = t.kind === "boat" ? -t.hy * 0.4 : 0; // a boat is seen from below
  threat(s, xOf(t, f), Math.min(yOf(t, f) + under, -0.5), z + t.hz * 0.5, Math.max(t.hx, t.hy), smooth(0, WARNS, t.moodT), there * smooth(0, 0.15, t.moodT), f.reduced ? 0 : 0.12 * sin(f.time * 2.2));
}

/**
 * The way of a charge: the current already pulls along it, as thin lines of light. A lens of shaken water shows where it
 * will hit: leave that place. `ready` goes from 0 to 1 while it takes aim, `hot` means that it is on its way.
 */
export function lane(s: Sprites, f: Frame, x: number, y: number, z: number, toX: number, toY: number, ready: number, hot: boolean, big = 1): void {
  const color = hot ? HOT : DANGER, count = 16, dx = toX - x, dy = toY - y, speed = hot ? 2.2 : 0.7 + 0.6 * ready;
  for (let i = 0; i < count; i++) {
    const seed = (i * 0.618) % 1, k = (seed + f.time * speed * (0.8 + 0.4 * ((i * 0.37) % 1))) % 1, w = i * 2.4, r = big * (0.18 + 0.5 * ((i * 0.77) % 1)) * (1 - 0.5 * k);
    const line = s.start(SHAPE.streak, x + dx * k + cos(w) * r, y + dy * k + sin(w) * r, z * (1 - k), 0.022 + 0.02 * ready);
    const long = (hot ? 0.09 : 0.055) * (0.6 + 0.8 * ((i * 0.29) % 1));
    line.wayX = dx * long; line.wayY = dy * long; line.wayZ = -z * long + 1e-3; line.light = 0.75;
    ink(s, color, smooth(0, 0.14, k) * smooth(1, 0.8, k) * (0.25 + 0.65 * ready));
    s.put();
  }
  const goal = s.start(SHAPE.aim, toX, toY, 0.1, (1.5 - 0.2 * ready) * big);
  goal.t = ready; goal.near = 1.3; goal.seed = f.time * -9; goal.light = 0.1;
  ink(s, color, 0.35 + 0.6 * ready);
  s.put();
}
function charge(s: Sprites, t: Thing, f: Frame): void {
  const { me } = f.swim, x = xOf(t, f), y = yOf(t, f), z = zOf(t, f) + t.hz;
  if (t.mood === "warn") return lane(s, f, x, y, z, f.x, f.y, smooth(0, 1.5, t.moodT), false);
  const time = (t.z - me.z) / Math.max(me.speed - t.vz, 1);
  if (time > 0.02) lane(s, f, x, y, Math.min(z, 0), t.x + t.vx * time, t.y + t.vy * time, 1, true);
}

/** Bubbles that hang on an animal: as many as it has taken. The missing ones are what it still needs. */
function hanging(s: Sprites, t: Thing, f: Frame): void {
  const count = t.kind === "shark" ? Math.max(0, Math.round(t.b - t.need)) : 1;
  for (let i = 0; i < count; i++) {
    const w = (i / Math.max(count, 1)) * PI * 2 + f.time * 2.2 + t.id, r = t.hx + 0.45;
    s.start(SHAPE.bubble, xOf(t, f) + cos(w) * r, yOf(t, f) + sin(w) * r * 0.8, zOf(t, f) + t.hz * 0.4, t.kind === "shark" ? 0.36 : 0.22);
    ink(s, CYAN, 1);
    s.put();
  }
}
/** An angry animal presses jets of air out of both sides of its head. */
function steam(s: Sprites, t: Thing, f: Frame): void {
  for (let i = 0; i < 12; i++) {
    const side = i % 2 ? 1 : -1, k = (f.time * 2.3 + i / 12) % 1, size = (0.05 + 0.09 * ((i * 0.618) % 1)) * (t.kind === "shark" ? 1.8 : 1);
    s.start(SHAPE.bubble, xOf(t, f) + side * (t.hx * 0.6 + k * 1.2), yOf(t, f) + t.hy * (0.4 + k * (0.3 + 0.7 * ((i * 0.41) % 1))), zOf(t, f) + t.hz * 0.4, size * (0.6 + k));
    ink(s, FOAM, 0.9 * (1 - k * k));
    s.put();
  }
}
/** Small lights and bubbles go around a dizzy head. */
export function stars(s: Sprites, x: number, y: number, z: number, r: number, time: number): void {
  for (let i = 0; i < 9; i++) {
    const w = (i / 9) * PI * 2 + time * 3.6, light = i % 3 === 0;
    const brush = s.start(light ? SHAPE.star : SHAPE.bubble, x + cos(w) * r, y + r * 0.7 + sin(w * 2 + 1) * r * 0.1 + sin(w) * r * 0.22, z + sin(w) * r, light ? 0.24 : 0.07 + 0.05 * ((i * 0.618) % 1));
    brush.turn = time * 2 + i; brush.near = 0.5;
    if (light) { brush.light = 0.6; ink(s, GOLD, 1); } else ink(s, CYAN, 0.9);
    s.put();
  }
}
/** A tired shark shows its open side: thin rings of gold close in on it. "Here, now." */
function openSide(s: Sprites, t: Thing, f: Frame): void {
  for (let i = 0; i < 2; i++) {
    const k = (f.time * 0.9 + i / 2) % 1, brush = s.start(SHAPE.ring, xOf(t, f), yOf(t, f), zOf(t, f) + 0.7, 1.9 - 1.3 * k);
    brush.t = k; brush.light = 0.7; brush.near = 0.6;
    ink(s, GOLD, smooth(0, 0.3, k) * smooth(1, 0.8, k));
    s.put();
  }
}

/** Trapped animals of this frame. The same small list is used again and again. */
const held: Thing[] = [];
/** Light hangs between bubbles that are near enough for a chain. More of them together shine stronger. */
function links(s: Sprites, f: Frame): void {
  if (held.length < 2) return;
  for (let i = 0; i < held.length; i++) for (let j = i + 1; j < held.length; j++) {
    const p = held[i], q = held[j], far = hypot(p.x - q.x, p.y - q.y, p.z - q.z);
    if (far >= CHAIN_REACH) continue;
    const young = Math.min(p.moodT, q.moodT), force = clamp((held.length - 1) / 4), c = chainColor(Math.min(held.length, 4));
    const px = xOf(p, f), py = yOf(p, f), pz = zOf(p, f), dx = xOf(q, f) - px, dy = yOf(q, f) - py, dz = zOf(q, f) - pz;
    // The light begins at the skins of the bubbles, not inside.
    const skin = Math.min(0.42, (heldSize(p) * 0.75) / Math.max(far, 0.1)), half = 0.5 - skin * 0.8;
    const brush = s.start(SHAPE.link, px + dx * 0.5, py + dy * 0.5, pz + dz * 0.5, 0.34 + 0.2 * force);
    brush.wayX = dx * half; brush.wayY = dy * half; brush.wayZ = dz * half + 1e-3;
    brush.t = f.time + i; brush.seed = 0.35 + 0.65 * force; brush.light = 0.85; brush.near = 0.8;
    ink(s, c, smooth(0, 0.3, young));
    s.put();
  }
  // A thin ring around each: they belong together now.
  if (held.length > 2) for (const t of held) {
    const brush = s.start(SHAPE.ring, xOf(t, f), yOf(t, f), zOf(t, f), heldSize(t) * (1.2 + 0.05 * sin(f.time * 5 + t.id)));
    brush.t = 1; brush.light = 0.4; brush.near = 0.5;
    ink(s, chainColor(Math.min(held.length, 4)), 0.4);
    s.put();
  }
}

/** What flies out of a hot fish that burst: small fires, and a ring at the place where each will pass the swimmer. */
function fires(s: Sprites, f: Frame): void {
  // The other bosses draw all that flies at the swimmer, whoever threw it.
  if (f.swim.boss && f.swim.boss.id !== "gummywhale") return;
  const { me } = f.swim;
  for (const b of f.swim.bubbles) {
    if (!b.foe || b.skin !== "spark") continue;
    const x = b.x + b.vx * f.lead, y = b.y + b.vy * f.lead, z = f.z - b.z - b.vz * f.lead, size = Math.max(b.r, -z * SMALLEST * 0.6) * Math.min(1, 0.3 + b.age * 5);
    if (z > 2) continue;
    const haze = s.start(SHAPE.dot, x, y, z - 0.3, size * 4);
    haze.light = 1; ink(s, HOT, 0.35); s.put();
    const tail = s.start(SHAPE.streak, x - b.vx * 0.05, y - b.vy * 0.05, z - 1, size * 0.8);
    tail.wayX = -b.vx * 0.06; tail.wayY = -b.vy * 0.06; tail.wayZ = -1.3; tail.light = 0.85;
    ink(s, HOT, 0.8); s.put();
    const fire = s.start(SHAPE.burst, x, y, z, size * 2.1);
    fire.turn = f.time * 4 + b.id; fire.light = 0.5; ink(s, HOT, 1); s.put();
    const core = s.start(SHAPE.dot, x, y, z + 0.1, size * 1.3);
    core.light = 0.3; ink(s, DANGER, 0.7); s.put();
    const until = (b.z - me.z) / Math.max(me.speed - b.vz, 1);
    if (until < 0.03) continue;
    const near = smooth(1.3, 0.35, until), mark = s.start(SHAPE.ring, b.x + b.vx * until, b.y + b.vy * until, 0, 0.95 - 0.4 * near);
    mark.t = 0.75; ink(s, HOT, 0.2 + 0.7 * near); s.put();
  }
}

/** One lamp for each shell of the song. A right pop fills a lamp with a star. */
function score(s: Sprites, t: Thing, f: Frame): void {
  if (t.a >= t.b) return;
  const x = xOf(t, f), y = yOf(t, f) + 2.3, z = zOf(t, f) + 0.6;
  if (t.back && t.a >= 0) {
    const mark = s.start(SHAPE.rewind, x, y + Math.max(0.9, -z * .016), z, Math.max(0.86, -z * .017));
    mark.light = 0.65;
    ink(s, CYAN, smooth(76, 65, -z) * smooth(0, 5, -z));
    s.put();
  }
  for (let i = 0; i < t.b; i++) {
    const at = x + (i - (t.b - 1) / 2) * 0.95, on = (t.back ? t.b - 1 - i : i) < t.a;
    const brush = s.start(on ? SHAPE.star : SHAPE.ring, at, y + 0.12 * sin(i * 1.7 + f.time * 2), z, on ? 0.5 + 0.05 * sin(f.time * 6) : 0.34);
    brush.t = 1; brush.near = 0.5;
    if (t.a < 0) ink(s, WHITE, 0.25); else ink(s, on ? GOLD : WHITE, on ? 1 : 0.7);
    s.put();
  }
}

export function drawSigns(s: Sprites, f: Frame, isDizzy: (id: number) => boolean): void {
  held.length = embers = 0;
  for (const t of f.swim.things) {
    if (zOf(t, f) > 3) continue;
    if (t.kind === "clam") score(s, t, f);
    if (t.kind !== "fish" && t.kind !== "shark" && t.kind !== "whale" && t.kind !== "boat") continue;
    if (t.mood === "trapped") {
      held.push(t);
      if (isDizzy(t.id)) stars(s, xOf(t, f), yOf(t, f), zOf(t, f), heldSize(t) * 0.8, f.time);
      continue;
    }
    if (t.kind === "shark" && (t.mood === "warn" || t.mood === "attack")) charge(s, t, f);
    if (t.mood === "warn" || (t.mood === "angry" && t.kind === "shark")) warning(s, t, f);
    if (t.mood === "slowed" || (t.kind === "shark" && t.need < t.b && t.a === 0)) hanging(s, t, f);
    if (t.mood === "angry") steam(s, t, f);
    if (isTired(t)) openSide(s, t, f);
  }
  links(s, f);
  fires(s, f);
}

/**
 * Marks in the water that tell what comes next: warning signs, the path and the goal of a charge, links between
 * bubbles that would go off together, stars around a dizzy head, and the notes of a giant clam. They are drawn from
 * the state of the swim in each frame, so they can never be wrong or late.
 */
import { Vector3 } from "three";
import type { Thing } from "../../../contract.ts";
import { CHAIN_REACH } from "../../../sim/rules.ts";
import { clamp, smooth } from "../../ease.ts";
import type { Frame } from "../../parts.ts";
import { isTired } from "../life/animals.ts";
import { heldSize } from "../life/sizes.ts";
import { CYAN, DANGER, GOLD, HOT, PINK, WHITE, chainColor } from "./recipes.ts";
import type { Rgb } from "../build/model.ts";
import { SHAPE } from "./shapes.glsl.ts";
import type { Sprites } from "./sprites.ts";

const { sin, cos, hypot, PI } = Math;
const a = new Vector3(), b = new Vector3();
/** Farther ahead a sign only makes the picture restless. */
const SIGN_FROM = 46;

export const ink = (s: Sprites, c: Rgb, alpha: number) => { s.brush.r = c[0]; s.brush.g = c[1]; s.brush.b = c[2]; s.brush.a = alpha; };
const zOf = (t: Thing, f: Frame) => f.z - t.z - t.vz * f.lead;
const xOf = (t: Thing, f: Frame) => t.x + t.vx * f.lead;
const yOf = (t: Thing, f: Frame) => t.y + t.vy * f.lead;

/** The yellow triangle over something that is about to be dangerous. It jumps in once and then only nods. */
function warning(s: Sprites, t: Thing, f: Frame): void {
  const z = zOf(t, f), ahead = -z - t.hz, there = smooth(1.5, 5, ahead);
  if (-z > SIGN_FROM || !there) return; // so near it has done its work and would only hide the animal
  const jump = 1 - Math.exp(-t.moodT * 9) * cos(t.moodT * 16), size = (0.42 + 0.017 * -z) * jump * (t.kind === "fish" ? 0.85 : 1.15);
  const top = t.kind === "boat" ? -t.hy - 0.5 : t.kind === "whale" ? t.hy * 0.8 + 0.9 : t.hy + 0.75;
  // Over a boat nobody could see it from below, so it hangs under the hull and before its bow.
  const brush = s.start(SHAPE.sign, xOf(t, f), Math.min(yOf(t, f) + top, -0.95), z + t.hz * 0.8, size);
  brush.turn = f.reduced ? 0 : 0.1 * sin(f.time * 7);
  brush.near = 1.5;
  ink(s, DANGER, there);
  s.put();
}

/**
 * Arrows run along the way of a charge, and brackets close around the place where it will hit: leave that place.
 * `ready` goes from 0 to 1 while it takes aim, `hot` means that it is on its way.
 */
export function lane(s: Sprites, f: Frame, x: number, y: number, z: number, toX: number, toY: number, ready: number, hot: boolean, big = 1): void {
  const color = hot ? HOT : DANGER, count = 7;
  a.set(x, y, z).project(f.camera);
  b.set(toX, toY, 0).project(f.camera);
  const turn = Math.atan2(b.y - a.y, (b.x - a.x) * 1.6) - PI / 2;
  for (let i = 0; i < count; i++) {
    const k = (i + ((f.time * (hot ? 2.6 : 1.3)) % 1)) / count;
    if (k > 0.96) continue;
    const brush = s.start(SHAPE.arrow, x + (toX - x) * k, y + (toY - y) * k, z * (1 - k), (0.62 - 0.3 * k) * big);
    brush.turn = turn; brush.near = 0.3;
    ink(s, color, 0.95 * smooth(0, 0.16, k) * smooth(1, 0.8, k) * (0.35 + 0.65 * ready));
    s.put();
  }
  const goal = s.start(SHAPE.aim, toX, toY, 0.1, (1.5 - 0.3 * ready) * big);
  goal.t = ready; goal.near = 1.3;
  ink(s, color, 0.3 + 0.55 * ready);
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
/** Steam shoots out at both sides of an angry head. */
function steam(s: Sprites, t: Thing, f: Frame): void {
  for (let i = 0; i < 6; i++) {
    const side = i % 2 ? 1 : -1, k = (f.time * 2.1 + i / 6) % 1;
    const brush = s.start(SHAPE.foam, xOf(t, f) + side * (t.hx * 0.6 + k * 1.1), yOf(t, f) + t.hy * (0.5 + k * 0.7), zOf(t, f) + t.hz * 0.4, (0.12 + 0.26 * k) * (t.kind === "shark" ? 1.8 : 1));
    brush.seed = i / 6;
    ink(s, WHITE, 0.9 * (1 - k));
    s.put();
  }
}
/** Stars go around the head of an animal that ran into a rock. */
export function stars(s: Sprites, x: number, y: number, z: number, r: number, time: number): void {
  for (let i = 0; i < 5; i++) {
    const w = (i / 5) * PI * 2 + time * 4.4;
    const brush = s.start(SHAPE.star, x + cos(w) * r, y + r * 0.7 + sin(w) * r * 0.22, z + sin(w) * r, 0.3);
    brush.turn = time * 3 + i; brush.near = 0.5;
    ink(s, DANGER, 1);
    s.put();
  }
}
/** A tired shark shows its open side: soft rings close in on it. "Here, now." */
function openSide(s: Sprites, t: Thing, f: Frame): void {
  for (let i = 0; i < 2; i++) {
    const k = (f.time * 0.9 + i / 2) % 1, brush = s.start(SHAPE.ring, xOf(t, f), yOf(t, f), zOf(t, f) + 0.7, 1.9 - 1.3 * k);
    brush.t = k; brush.light = 0.7; brush.near = 0.6;
    ink(s, PINK, smooth(0, 0.3, k) * smooth(1, 0.8, k));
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

/** One lamp for each shell of the song. A right pop fills a lamp with a star. */
function score(s: Sprites, t: Thing, f: Frame): void {
  if (t.a >= t.b) return;
  const x = xOf(t, f), y = yOf(t, f) + 2.3, z = zOf(t, f) + 0.6;
  for (let i = 0; i < t.b; i++) {
    const at = x + (i - (t.b - 1) / 2) * 0.95, on = i < t.a, brush = s.start(on ? SHAPE.star : SHAPE.ring, at, y + 0.12 * sin(i * 1.7 + f.time * 2), z, on ? 0.5 + 0.05 * sin(f.time * 6) : 0.34);
    brush.t = 1; brush.near = 0.5;
    if (t.a < 0) ink(s, WHITE, 0.25); else ink(s, on ? GOLD : WHITE, on ? 1 : 0.7);
    s.put();
  }
}

export function drawSigns(s: Sprites, f: Frame, isDizzy: (id: number) => boolean): void {
  held.length = 0;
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
}

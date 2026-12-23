/**
 * What makes each animal different: one rule that its body shows, and one weakness.
 *
 * - clown: drifts in shoals. Trap several, pop one, and all go.
 * - tang: hunts. It lines up with the swimmer, then goes straight. Two that hunt end up side by side.
 *   It does not look where it goes: lured into an iceberg it is caught.
 * - puff: swells when the swimmer comes close, and bubbles bounce off. Shoot it from afar. a = swell 0 to 1.
 * - angler: only its light shows, and it looks like treasure. It pulses, treasure does not. One bubble at the light
 *   catches it. Near the swimmer it shows itself and needs two. a = 1 hidden, 0 shown.
 * - ember: a hot fish. It glows from inside. Leave it alone: a bubble makes it burst. The sparks fly to where the swimmer is,
 *   and every trapped animal near it is lost without pay.
 * Sharks have their rules in shark.ts.
 */
import { reachZ, touches } from "../bodies.ts";
import { throwAt } from "../bubbles.ts";
import { HAZARDS } from "../cities/index.ts";
import { ease } from "../maths.ts";
import { clever, trap } from "../pops.ts";
import { CHAIN_REACH, PAY } from "../rules.ts";
import { emit, type Critter, type Sea } from "../state.ts";
import { setMood, warn } from "../things.ts";
import { hunt } from "./fish.ts";
import { sharkTakes, sharkTrapped } from "./shark.ts";

const PUFF_NEAR = 21;
const PUFF_BIG = 1.5;
const ANGLER_NEAR = 23;
/** Hot fish are announced this far ahead, before anyone would shoot at them. */
const HOT_SHOWS = 42;
const HOT_GROUP = 16;
const FISH = [0.55, 0.6, 0.9] as const;

export function stepSpecies(c: Critter, sea: Sea, dt: number): void {
  if (c.kind !== "fish" || c.spent) return;
  const ahead = c.z - sea.me.z;
  if (c.mover === hunt) baited(c, sea, dt);
  if (isHot(c) && !c.told && ahead < HOT_SHOWS) announce(c, sea);
  if (c.skin === "puff") {
    if (ahead < PUFF_NEAR && c.mood === "calm") warn(sea, c);
    if (ahead < PUFF_NEAR) c.a += (1 - c.a) * ease(7, dt);
    const size = 1 + (PUFF_BIG - 1) * c.a;
    c.hx = FISH[0] * size;
    c.hy = FISH[1] * size;
    c.hz = FISH[2] * (1 + 0.3 * c.a);
  } else if (c.skin === "angler" && c.a > 0 && ahead < ANGLER_NEAR) {
    c.a = 0;
    c.need = 2;
    warn(sea, c);
    c.mover = hunt;
    c.amp = 2.2;
  }
}

/** Fish that a bubble must not touch. A bubble does not bend toward them. */
export const isHot = (c: Critter): boolean => c.skin === "ember";

/** One sign for each group of hot fish, also when they swim among others. */
function announce(c: Critter, sea: Sea): void {
  c.told = true;
  for (const other of sea.things) {
    if (other !== c && isHot(other) && other.told && other.mood !== "gone" && Math.hypot(other.x - c.x, other.y - c.y, other.z - c.z) < HOT_GROUP) return;
  }
  emit(sea, { type: "warn", id: c.id, kind: c.kind, skin: c.skin, x: c.x, y: c.y, z: c.z });
}

const SPARKS = [[0, 0], [2.4, 0.6], [-2.4, -0.6]];
export function burst(c: Critter, sea: Sea): void {
  setMood(c, "gone");
  emit(sea, { type: "burst", x: c.x, y: c.y, z: c.z });
  for (const other of sea.things) {
    if (other.mood === "trapped" && Math.hypot(other.x - c.x, other.y - c.y, other.z - c.z) < CHAIN_REACH) setMood(other, "gone");
  }
  sparksFrom(sea, c.x, c.y, c.z);
}

/** Three sparks fly at the swimmer and beside it. */
export function sparksFrom(sea: Sea, x: number, y: number, z: number): void {
  // Too near for fair sparks: it only fizzles.
  if (z - sea.me.z < 12) return;
  const seconds = Math.max(1.35, (z - sea.me.z) / 26);
  for (const [dx, dy] of SPARKS) throwAt(sea, "spark", x, y, z, 0.35, sea.me.x + dx, sea.me.y + dy, seconds);
}

/** Is this place behind a rock, seen from ahead? */
const isBehind = (rock: Critter, x: number, y: number, room: number): boolean =>
  Math.abs(x - rock.x) < rock.hx + room && Math.abs(y - rock.y) < rock.hy + room;

/** A hunter that swims into a hazard with `baits` sees stars. */
function baited(c: Critter, sea: Sea, dt: number): void {
  if (sea.ghost || c.z < sea.me.z + 1) return;
  const { me } = sea, k = ease(1.6, dt);
  c.hidX += (me.x - c.hidX) * k;
  c.hidY += (me.y - c.hidY) * k;
  for (const other of sea.things) {
    if (other.kind !== "hazard" || !HAZARDS[other.skin]?.baits || Math.abs(other.z - c.z) > reachZ(other) + 1) continue;
    if (!touches(other, c.x, c.y, c.z, 0.2, 0.2, 0.5)) continue;
    // Only a lure counts: the swimmer hid behind it for a moment and still does.
    if (!isBehind(other, me.x, me.y, 0.7) || !isBehind(other, c.hidX, c.hidY, 0.7)) return;
    clever(sea, c, "bait", PAY.trick);
    trap(sea, c);
    return;
  }
}

/** Does a bubble count on this animal now? */
export function takes(c: Critter): boolean {
  if (c.kind === "shark") return sharkTakes(c);
  return !(c.skin === "puff" && c.a > 0.5);
}

/** Called when a bubble has trapped an animal. */
export function trapped(c: Critter, sea: Sea): void {
  if (c.kind === "shark") sharkTrapped(c, sea);
  else if (c.skin === "puff") clever(sea, c, "puff", PAY.trick);
  else if (c.skin === "angler" && c.a > 0) clever(sea, c, "lure", PAY.trick);
}

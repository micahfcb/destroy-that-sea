/**
 * What a player does who thinks: sets up chains, hides behind rocks, remembers songs, chooses a side at a fork,
 * shoots puffs and lights from afar, waits for the open side of a tiger shark, and saves breath.
 * It works on the same late and blurred pictures as everybody else.
 */
import type { Swim } from "../../contract.ts";
import { aimTime, RESTING } from "../animals/shark.ts";
import { CHAIN_REACH } from "../rules.ts";
import { hideSpot, riddleSpot, streamSpot } from "./riddles.ts";
import type { Picture, Seen } from "./sight.ts";

export type Plan = {
  /** Where to be, and how strongly. strong = 0 is no wish. */
  x: number; y: number; strong: number;
  /** yes: hold the button. tap: one bubble. no: save the breath. free: as any player would. */
  shoot: "yes" | "tap" | "no" | "free";
  /** The side of a coming ridge: -1, 1, or 0 for none. */
  side: number;
  ridgeX: number;
  /** Shell tones in the order they were heard, the clam they belong to, and when the last note was heard. */
  heard: number[]; clam: number; heardAt: number;
  /** The notes that were answered already, so that no bubble goes twice. */
  answered: number; answerAt: number;
  /** The last animals it shot at, with the time. It goes on to the next one while the bubble still flies. */
  sent: Map<number, number>;
};
export const newPlan = (): Plan => ({ x: 0, y: 0, strong: 0, shoot: "free", side: 0, ridgeX: 0, heard: [], clam: 0, heardAt: -9, answered: -1, answerAt: -9, sent: new Map() });

const IN_LINE = 0.95;
/** Seconds in which it trusts that a bubble will hit. */
const FLIES = 1.3;
const isPrey = (s: Seen): boolean => (s.kind === "fish" && s.skin !== "ember") || s.kind === "shark";
const ahead = (s: Seen, p: Picture): number => s.z - p.meZ;

function each(p: Picture, use: (s: Seen) => void): void {
  for (let i = 0; i < p.count; i++) if (p.things[i].noticed) use(p.things[i]);
}

export function think(swim: Swim, p: Picture, plan: Plan): void {
  plan.strong = 0;
  plan.shoot = "free";
  chooseSide(swim, p, plan);
  if (swim.boss) return;
  // The most urgent plan wins.
  if (sharkPlan(swim, p, plan) || songPlan(swim, p, plan) || chestPlan(swim, p, plan, 11) || shoalPlan(swim, p, plan) || chestPlan(swim, p, plan, 26)) return;
  const riddle = riddleSpot(swim, p);
  if (riddle) {
    saveBreath(swim, p, plan);
    go(plan, riddle.x, riddle.y, 4, plan.shoot);
    return;
  }
  if (farPlan(swim, p, plan)) return;
  saveBreath(swim, p, plan);
  const spot = streamSpot(p) ?? hideSpot(swim, p);
  if (spot) go(plan, spot.x, spot.y, 2.2, plan.shoot);
}

function go(plan: Plan, x: number, y: number, strong: number, shoot: Plan["shoot"]): true {
  plan.x = x;
  plan.y = y;
  plan.strong = strong;
  plan.shoot = shoot;
  return true;
}
const off = (swim: Swim, s: Seen): number => Math.hypot(s.x - swim.me.x, s.y - swim.me.y);
const aimAt = (swim: Swim, plan: Plan, s: Seen, strong: number, line = IN_LINE): true => go(plan, s.x, s.y, strong, off(swim, s) < line ? "yes" : "no");

function sharkPlan(swim: Swim, p: Picture, plan: Plan): boolean {
  let shark: Seen | null = null;
  each(p, (s) => { if (s.kind === "shark" && ahead(s, p) > 4 && (!shark || s.mood === "warn")) shark = s; });
  const s = shark as Seen | null;
  if (!s || s.mood === "trapped") return false;
  if (s.state === RESTING) return aimAt(swim, plan, s, 3, 1.4);
  if (s.skin === "tiger") {
    // Bubbles bounce off its front.
    plan.shoot = "no";
    return false;
  }
  if (s.mood !== "warn") {
    // Breath is for later.
    plan.shoot = "no";
    return false;
  }
  // Be where a rock lies on the line of the coming charge.
  const left = Math.max(0, aimTime(swim) - s.moodT);
  let best = Infinity;
  each(p, (rock) => {
    if (rock.kind !== "boat" && !(rock.kind === "hazard" && (rock.skin === "ridge" || rock.skin === "iceberg") && rock.hz < 5)) return;
    const then = ahead(rock, p) - 11 * left;
    if (then < 12.5 || then > 21) return;
    const part = (2 * (23 - then)) / 23;
    const x = s.x + (rock.x - s.x) / part;
    const cost = Math.abs(x - swim.me.x);
    if (Math.abs(x) > 7.6 || cost > best) return;
    best = cost;
    go(plan, x, swim.me.y, 5, "no");
  });
  if (best < Infinity) return true;
  return aimAt(swim, plan, s, 1.5, 1.3);
}

/** Remembers the notes of the first round. */
export function listen(p: Picture, plan: Plan): void {
  each(p, (s) => {
    if (s.kind !== "shell") return;
    if (s.b !== plan.clam) {
      plan.clam = s.b;
      plan.heard.length = 0;
      plan.answered = -1;
    }
    // Each note is seen in several pictures. moodT tells when it began.
    const began = p.time - s.moodT;
    if (s.mood === "warn" && began > plan.heardAt + 0.3) {
      plan.heard.push(s.a);
      plan.heardAt = began;
    }
  });
}

function songPlan(swim: Swim, p: Picture, plan: Plan): boolean {
  let clam: Seen | null = null, count = 0;
  each(p, (s) => {
    if (s.kind === "clam") clam = s;
    if (s.kind === "shell") count++;
  });
  const c = clam as Seen | null;
  if (!c || c.a < 0) return false;
  if (c.a >= c.b) return ahead(c, p) > -1 && ahead(c, p) < 24 ? go(plan, c.x, c.y + 1, 4, "no") : false;
  if (!count) return false;
  if (plan.heard.length < c.b) {
    plan.shoot = "no";
    return true;
  }
  let next: Seen | null = null;
  each(p, (s) => { if (s.kind === "shell" && s.a === plan.heard[c.back ? c.b - 1 - c.a : c.a]) next = s; });
  if (!next) return false;
  aimAt(swim, plan, next, 5, 0.85);
  // One bubble for each note, and another one when it seems to have missed.
  if (plan.shoot === "yes") {
    const waits = plan.answered === c.a && swim.time - plan.answerAt < FLIES;
    plan.shoot = waits ? "no" : "tap";
    if (!waits) {
      plan.answered = c.a;
      plan.answerAt = swim.time;
    }
  }
  return true;
}

/** Traps every animal of a group first, and pops only then. */
function shoalPlan(swim: Swim, p: Picture, plan: Plan): boolean {
  let first: Seen | null = null;
  each(p, (s) => {
    const far = ahead(s, p);
    if (s.kind !== "fish" || s.skin === "ember" || far < 5 || far > 42 || groupOf(p, s) < 2) return;
    if (!first || s.z < first.z) first = s;
  });
  const f = first as Seen | null;
  if (!f) return false;
  let free: Seen | null = null, held: Seen | null = null, oldest = 0, near = Infinity;
  each(p, (s) => {
    if (s.kind !== "fish" || s.skin === "ember" || distance(s, f) > CHAIN_REACH * 1.3 || ahead(s, p) < 5) return;
    if (s.mood === "trapped") {
      s.saved = true;
      oldest = Math.max(oldest, s.moodT);
      if (!held || off(swim, s) < off(swim, held)) held = s;
    } else if (swim.time - (plan.sent.get(s.id) ?? -9) < FLIES) return;
    else if (!(s.skin === "puff" && s.a > 0.4) && (!free || off(swim, s) < off(swim, free))) free = s;
    near = Math.min(near, ahead(s, p));
  });
  const target = free as Seen | null, bait = held as Seen | null;
  if (target && near > 8 && oldest < 3.8) {
    aimAt(swim, plan, target, 3.5);
    if (plan.shoot === "yes") {
      plan.shoot = "tap";
      plan.sent.set(target.id, swim.time);
    }
    return true;
  }
  if (!bait) return false;
  // The last bubble may still be on its way.
  if (near > 8 && oldest < 3.8 && waiting(swim, p, plan, f)) return go(plan, bait.x, bait.y, 2, "no");
  // Swim into one of them, and all go.
  each(p, (s) => { s.saved = false; });
  return go(plan, bait.x, bait.y, 3.5, "no");
}

function waiting(swim: Swim, p: Picture, plan: Plan, f: Seen): boolean {
  let any = false;
  each(p, (s) => { if (s.kind === "fish" && s.skin !== "ember" && s.mood !== "trapped" && distance(s, f) < CHAIN_REACH * 1.3 && swim.time - (plan.sent.get(s.id) ?? -9) < FLIES) any = true; });
  return any;
}

/** Treasure is what the risky side is for. */
function chestPlan(swim: Swim, p: Picture, plan: Plan, near: number): boolean {
  let first: Seen | null = null;
  each(p, (s) => {
    const far = ahead(s, p);
    if (s.kind !== "chest" || far < 0 || far > near || (plan.side && (s.x - plan.ridgeX) * plan.side < 0)) return;
    if (!first || s.z < first.z) first = s;
  });
  const c = first as Seen | null;
  return !!c && go(plan, c.x, c.y, 1.6, plan.shoot);
}

const distance = (a: Seen, b: Seen): number => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);

function groupOf(p: Picture, s: Seen): number {
  let count = 0;
  each(p, (o) => { if (o.kind === "fish" && o.skin !== "ember" && !(o.skin === "puff" && o.a > 0.4) && distance(o, s) < CHAIN_REACH) count++; });
  return count;
}

/** Puffs before they swell, lights before they bite. */
function farPlan(swim: Swim, p: Picture, plan: Plan): boolean {
  let best: Seen | null = null;
  each(p, (s) => {
    const far = ahead(s, p);
    const good = (s.skin === "puff" && s.a < 0.3 && far > 22) || (s.skin === "angler" && s.a > 0 && far > 24);
    if (!good || s.mood === "trapped" || far > 44) return;
    if (!best || off(swim, s) < off(swim, best)) best = s;
  });
  const b = best as Seen | null;
  if (!b || swim.me.breath < 0.25 || off(swim, b) > 6) return false;
  return aimAt(swim, plan, b, 2);
}

/** The richer side of a fork, or the calm one with the last heart. */
function chooseSide(swim: Swim, p: Picture, plan: Plan): void {
  plan.side = 0;
  each(p, (ridge) => {
    if (ridge.kind !== "hazard" || ridge.skin !== "ridge" || ridge.hz < 5) return;
    const nose = ahead(ridge, p) - ridge.hz;
    if (nose > 42 || ahead(ridge, p) + ridge.hz < 0) return;
    if (nose < 1) {
      plan.side = swim.me.x < ridge.x ? -1 : 1;
      plan.ridgeX = ridge.x;
      return;
    }
    let value = 0;
    each(p, (s) => {
      if (Math.abs(s.z - ridge.z) > ridge.hz + 4) return;
      const side = s.x < ridge.x ? -1 : 1;
      value += side * (s.kind === "chest" ? 12 : s.kind === "coin" ? 1 : isPrey(s) ? (swim.me.hearts < 2 ? -9 : 1) : 0);
    });
    plan.side = value < 0 ? -1 : 1;
    plan.ridgeX = ridge.x;
  });
}

/** One fish alone is worth little. Shoot it only when it is in the way or the breath is full. */
function saveBreath(swim: Swim, p: Picture, plan: Plan): void {
  if (plan.shoot !== "free" || swim.me.breath > 0.75) return;
  let threat = false;
  each(p, (s) => { if (isPrey(s) && s.mood !== "trapped" && ahead(s, p) < 28 && ahead(s, p) > 3 && off(swim, s) < 2.5) threat = true; });
  if (!threat) plan.shoot = "no";
}

/** Extra cost of a place, for the player who has a plan. */
export function planCost(plan: Plan, x: number, y: number): number {
  let cost = plan.strong ? Math.min(12, plan.strong * Math.hypot(plan.x - x, plan.y - y)) : 0;
  if (plan.side && (x - plan.ridgeX) * plan.side < 1.6) cost += 14;
  return cost;
}

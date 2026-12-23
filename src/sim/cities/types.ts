import type { BossId, Goal, Kind, PlainCity } from "../../contract.ts";
import type { Rng } from "../maths.ts";
import type { Critter, Mover, Sea } from "../state.ts";

/** What a pattern is for. The rhythm of a city is a list of these. */
export type Group = "treasure" | "fish" | "chain" | "fork" | "song" | "hazard" | "boat" | "shark" | "whale" | "riddle";

/** The numbers of a hazard that keeps a beat. */
export type Beat = Pick<Critter, "age" | "a" | "b" | "amp" | "phase" | "aimX">;

/** How a hazard behaves. One entry per skin. */
export type HazardRules = {
  /** Half sizes, used when a pattern gives none. */
  size: readonly [number, number, number];
  /** hurt: costs a heart. bounce: throws the swimmer off, no heart. stick: thick steering for a moment. none: passes.
   *  wall: its front costs a heart, its long sides only hold the swimmer back. */
  touch: "hurt" | "bounce" | "stick" | "none" | "wall";
  /** True when `a` is a place on the x axis, so that a mirrored pattern mirrors it too. */
  aIsX?: boolean;
  /** How far it may still move up and down, in metres. Players learn this, so the scripted ones know it too. */
  roams?: number;
  /** Seconds before contact at which it warns. Default 1.6. */
  warnAt?: number;
  /** An animal that hunts and swims into it is caught, and the player who lured it is paid. */
  baits?: boolean;
  /** What `a` will be in so many seconds, for a beat. The scripted players know a rhythm that they have seen. */
  later?(h: Beat, seconds: number): number;
  /** Sets speeds, a and b. Opening and closing on a beat goes here. */
  step?(h: Critter, sea: Sea, dt: number): void;
  /** Is this offset from its centre solid now? Default: the whole box. Gates, rings and rotors use it. */
  solid?(h: Critter, dx: number, dy: number, dz: number): boolean;
  /** Called once after it cost a heart, for example to shove the swimmer toward the way out. */
  hit?(h: Critter, sea: Sea): void;
  /** Runs while the swimmer is inside the box: push, lift, pull. */
  inside?(h: Critter, sea: Sea, dt: number): void;
};

export type PlaceMore = Partial<{
  skin: string; vx: number; vy: number; vz: number; hx: number; hy: number; hz: number;
  a: number; b: number; amp: number; freq: number; phase: number; quiet: boolean; mover: Mover; yaw: number;
}>;

/**
 * What a pattern gets to put things down. z counts from the start of the pattern, at the place where the
 * swimmer meets the thing: a fish that swims toward the beach appears farther out by itself.
 * x is mirrored by chance, so write every pattern for one side only.
 */
export type Placer = {
  /** 0 easy to 1 hard. */
  d: number;
  rng: Rng;
  /** A seeded number. */
  r(from: number, to: number): number;
  fish(z: number, x: number, y: number, more?: PlaceMore): void;
  shark(z: number, more?: PlaceMore): void;
  whale(z: number, x: number, y: number, more?: PlaceMore): void;
  boat(z: number, x: number, more?: PlaceMore): void;
  hazard(skin: string, z: number, x: number, y: number, more?: PlaceMore): void;
  coin(z: number, x: number, y: number): void;
  /** A row of coins along a curve. t runs from 0 to 1. */
  coins(count: number, from: number, to: number, x: (t: number) => number, y: (t: number) => number): void;
  /** A big one pays more and is seen from farther away. Every fork ends with one. */
  chest(z: number, x: number, big?: boolean): void;
  heart(z: number, x: number, y: number): void;
  /** Singing shells and their clam. z is where the shells pass. The clam lies a little behind them. */
  song(z: number): void;
  /** Three keys at z and their locks `after` metres later. Put things to dodge between them. */
  keys(z: number, after: number): void;
  /** A row of lights and three doors. z is where the doors pass. Needs about 105 m of quiet way before it. */
  lights(z: number): void;
  /** A jar that wants a sum, and rows of gums every 26 m, up to four. z is where the jar begins to swim ahead. */
  sum(z: number): void;
};

export type Pattern = {
  id: string;
  group: Group;
  /** Metres of swim path. */
  length: number;
  /** The part of the swim where it may appear, 0 to 1. Default all. */
  from?: number; to?: number;
  /** How often it is chosen in its group. Default 1. */
  weight?: number;
  /** No lone hunters come here, because the place asks for exact moves. */
  alone?: boolean;
  /** What the player has to decide here, when it asks for more than steering. The tests count these. */
  choice?: string;
  place(p: Placer): void;
};

export type CityRules = {
  id: PlainCity;
  /** Metres to the boss. 11 metres are one second. */
  length: number;
  speed?: number;
  boss: BossId;
  /** Added to the difficulty from 0 to 1. */
  hard: number;
  /** Where on the way a heart to dive for comes, from 0 to 1. Without it there are two, see course.ts. */
  gifts?: readonly number[];
  /** The look of the shared animals in this city. */
  skins: Partial<Record<Kind, readonly string[]>>;
  hazards: Record<string, HazardRules>;
  /** This city's own patterns. The shared ones in patterns.ts are added. */
  patterns: readonly Pattern[];
  /** Shared patterns that do not fit here. */
  without?: readonly string[];
  /** The two goals beside reaching the city. They stay the same for every swim, and every sea must make them possible. */
  goals: readonly [{ id: Goal["id"]; need: number }, { id: Goal["id"]; need: number }];
  /** Fixed patterns at the start, one new thing at a time. */
  opening?: readonly Pattern[];
  /** The order of tension and rest in the three zones. It repeats until the zone is full. */
  rhythm: { shallow: readonly Group[]; open: readonly Group[]; deep: readonly Group[] };
};

/** A part of the way with one theme, for mixed seas. */
export type Stretch = { from: number; to: number; theme: PlainCity };

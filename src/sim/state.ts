/**
 * The full state of a swim. The rest of the game sees only the `Swim` part of it from the contract.
 * Things and bubbles are reused, so a running swim makes almost no garbage.
 */
import type { Boss, Bubble, PuzzleLevels, PuzzleName, Swim, SwimEvent, Swimmer, Thing } from "../contract.ts";
import type { Act, BossRules } from "./bosses/types.ts";
import type { Stretch } from "./cities/types.ts";
import type { Rng } from "./maths.ts";
import type { Kit } from "./rules.ts";

export type Mover = {
  /** Sets the speeds of the thing. The frame moves it. */
  step(c: Critter, sea: Sea, dt: number): void;
  /** Called once when it breaks out of a bubble. */
  escape?(c: Critter, sea: Sea): void;
};

export type Critter = Thing & {
  back: boolean;
  mover: Mover;
  age: number;
  /** Numbers for the way it moves. Each mover says what it does with them. */
  amp: number; freq: number; phase: number;
  /** Step of a movement with several parts, and the seconds in it. */
  state: number; stateT: number;
  /** A locked aim, or the centre of a turn. */
  aimX: number; aimY: number;
  /** Where the swimmer was a moment ago, for hunters. Who hides on purpose was behind the rock then and now. */
  hidX: number; hidY: number;
  /** The group of this hot fish was announced. */
  told: boolean;
  /** 1 after a bubble hit, falls to 0. */
  slow: number;
  /** It has hit the swimmer or was passed, so it is harmless now. */
  spent: boolean;
  passed: boolean;
  /** Changes its mood without its own warn event, for followers in a school. */
  quiet: boolean;
  /** Seconds until a chain reaction pops it. 0 is none. */
  fuse: number;
};

export type Shot = Bubble & {
  target: Critter | null;
  targetId: number;
  /** Shot by the swimmer and not by the pet, so it costs and gives breath. */
  mine: boolean;
  /** The look of something that a boss throws, for the hit event. */
  skin: string;
};

/** What the course builder writes down before the swim: one thing, and when it appears. */
export type Placement = {
  /** It appears when the swimmer has swum this far. */
  at: number;
  kind: Thing["kind"]; skin: string;
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  hx: number; hy: number; hz: number;
  yaw: number;
  a: number; b: number;
  mover: Mover;
  amp: number; freq: number; phase: number;
  quiet: boolean;
  /** For shells and clams: this song wants the reverse order. */
  back?: boolean;
};

export type Fight = {
  /** Which boss plays which stage, in order. */
  turns: readonly { rules: BossRules; stage: number }[];
  turn: number;
  mode: "demo" | "stage" | "dizzy" | "swap" | "leave";
  rules: BossRules;
  /** The running act, and whether the player hurt or tricked the boss in it. */
  now: Act | null; used: boolean;
  /** Place in the act list. */
  act: number;
  /** Good hits still needed in this stage, and at its start. */
  need: number; hits: number;
  /** Bosses whose trick was shown already. A boss that returns only arrives. */
  shown: string[];
  onlyArrive: boolean;
  /** Seconds in a swap between two bosses. */
  swapT: number;
  /** Acts that something in the fight set off. They run before the list goes on. */
  queue: Act[];
  /** The part that the last bubble met, set by the boss file. */
  part: string;
  /** Free numbers for the boss file. Cleared when a boss arrives. */
  mem: number[];
};

/** The running token and gate puzzle. id tells its tokens and gates from those of others. */
export type Riddle = { id: number; name: PuzzleName; value: number; need: number; over: boolean };

export type Sea = Omit<Swim, "things" | "bubbles" | "me" | "boss" | "puzzle" | "aim"> & {
  aim: NonNullable<Swim["aim"]>;
  me: Swimmer & { winded: boolean };
  things: Critter[];
  bubbles: Shot[];
  boss: Boss | null;
  rng: Rng;
  kit: Kit;
  /** Where the finger wants the swimmer, and how fast it moves. */
  wantX: number; wantY: number;
  wantVx: number; wantVy: number;
  /** Bubble button: seconds to the next bubble, seconds since the last, a tap that waits. */
  nextShot: number; sinceShot: number; tapped: number; held: boolean;
  /** Slower after a hit, faster after a pop. Both fade. */
  dip: number; boost: number;
  chain: number;
  /** Counted for the goals. */
  clams: number; chests: number; clevers: number;
  songScore: number;
  puzzle: Riddle | null; puzzleScore: PuzzleLevels;
  /** Seconds in which steering feels thick. */
  sticky: number;
  petUsed: boolean; petWait: number;
  course: Placement[];
  /** Where the authored steering, bubble and dive lessons give way to the rest of the course. */
  practiceEnd: number;
  next: number;
  stretches: readonly Stretch[];
  fight: Fight | null;
  /** Only the world moves: nothing hurts, nothing is reported. Used to jump ahead. */
  ghost: boolean;
  arrived: boolean;
  /** Seconds until the next coin of the money shower. */
  rain: number;
  /** What hit last, for the end of the swim. */
  lastBy: Thing["kind"] | "boss"; lastSkin: string;
  ids: number;
  spareThings: Critter[];
  spareShots: Shot[];
};

export function emit(sea: Sea, event: SwimEvent): void {
  if (!sea.ghost) sea.events.push(event);
}
/** Dangers can hurt only in these phases. */
export const isLive = (sea: Sea): boolean =>
  !sea.ghost && (sea.phase === "swim" || (sea.phase === "boss" && sea.fight?.mode === "stage"));

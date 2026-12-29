import type { Boss, BossId } from "../../contract.ts";
import type { Sea, Shot } from "../state.ts";

/** One act of a boss. The frame plays a list of them in a loop and reports each start. */
export type Act = {
  name: string;
  /** Seconds. */
  long: number;
  /** Extra seconds with full quiet help. */
  helpLong?: number;
  /** Only a warning for the next act. */
  tell?: boolean;
  /** It can hurt. The act before it must be a tell of at least 1.5 s. The tests check this. */
  attack?: boolean;
  /** The boss can be hurt or tricked now. When it passes without that, `missed` goes up. */
  chance?: boolean;
  /** Its weak part is open: a chance too, and it lasts longer with quiet help and after missed chances. */
  open?: boolean;
};

/** One boss. The frame in boss.ts does stages, other tries, money, swaps in mixed seas and leaving. */
export type BossRules = {
  id: BossId;
  /** Played once without danger: the arrival and the trick. */
  demo: readonly Act[];
  /** One list for each of the three stages. Each adds something. */
  stages: readonly (readonly Act[])[];
  /** The same stages with their attacks in another order. The seed picks one of the two. */
  other: readonly (readonly Act[])[];
  /** Played at once when an open part closes and only a few hits are missing, so that the end comes quickly. */
  again: readonly Act[];
  /** Good hits needed in each stage. */
  hits: readonly number[];
  /** How long the boss reels after the last hit of a stage. */
  stageRest?: number;
  /** Played once at the end. */
  leave: readonly Act[];
  create(sea: Sea): Boss;
  /** Called at the start of each act. */
  enter(boss: Boss, sea: Sea, act: string): void;
  /** Called every step: movement, attacks, parts. Must work in every act of every list, and in "dizzy". */
  step(boss: Boss, sea: Sea, dt: number): void;
  /** Asked for every bubble in every step. Put the name of the part into sea.fight.part for a hit. hit: counts as damage. bounce: shut part. eaten: used up without damage. miss: flies on. */
  bubble(boss: Boss, sea: Sea, shot: Shot): "hit" | "bounce" | "eaten" | "miss";
  /** A bubble met something that it threw. True when this file deals with it. Otherwise the bubble pops and the thrown thing flies on. */
  returned?(boss: Boss, sea: Sea, thrown: Shot, shot: Shot): boolean;
  /** Does its body hurt the swimmer now? */
  touches(boss: Boss, sea: Sea): boolean;
};

/** What the screens show. Changes a few times a minute, never in every frame. */
import type { BossId, CityId, Goal, Kind, Progress, SwimSetup } from "../contract.ts";
import type { CountedGoal } from "../sim/goals.ts";

export type Screen = "title" | "map" | "shop" | "settings" | "ready" | "play" | "lost" | "arrival" | "sorry";

/** How the last swim ended. */
export type End = {
  city: CityId;
  money: number;
  /** Coins from the treasure on the shore, on top of `money`. 0 when there is none: only a first win has it. */
  treasure: number;
  /** Share of the way, 0 to 1. */
  far: number;
  bestChain: number;
  goals: readonly Goal[];
  /** The swimmer had no breath left when the last hits came. */
  breathless: boolean;
  /** The boss and exact fight turn where the next try starts. */
  boss: { id: BossId; turn: number } | null;
  by: Kind | "boss";
  skin: string;
};

export type GameState = {
  screen: Screen;
  /** The screen under the settings, and where Back leads. */
  before: Screen;
  paused: boolean;
  progress: Progress;
  setup: SwimSetup | null;
  /** Completed route goals shown while the boss checkpoint loads. */
  retryGoals: readonly CountedGoal[] | null;
  /** 0 to 1 while a swim is made ready. */
  loading: number;
  end: End | null;
  /** The city that was opened a moment ago, for its big moment. */
  opened: CityId | null;
  /** Counts up with each change of screen, to play the wave between two screens. */
  wave: number;
};

/** The map's historical result has no bearing on a Crazy Sea goal or a checkpoint attempt. */
export function readyStars(progress: Progress, setup: SwimSetup): number | undefined {
  return setup.city === "crazy" || setup.atBoss !== undefined ? undefined : progress.stars[setup.city] ?? 0;
}

export function createState(first: GameState) {
  let state = first;
  const listeners = new Set<() => void>();
  return {
    get: () => state,
    set(part: Partial<GameState>) {
      state = { ...state, ...part };
      for (const listener of listeners) listener();
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
  };
}
export type StateBox = ReturnType<typeof createState>;

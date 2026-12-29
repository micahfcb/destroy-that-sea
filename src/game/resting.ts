/** A small checkpoint in the same save as the purse, so paying its coins takes one write. */
import type { CityId, Goal, PlainCity, Progress, Swim, SwimSetup } from "../contract.ts";
import { bossCheckpoint, bossTurnStages } from "../sim/boss.ts";
import { retryGoalsFor } from "../sim/goals.ts";
import type { Sea } from "../sim/state.ts";
import { createStore } from "../store.js";
import { canSwim } from "./finished.ts";
import { cleanProgress, freshProgress, setupFor } from "./progress.ts";

type Reached = Pick<Goal, "id" | "need">;
type RestingSwim = {
  city: CityId;
  seed: number;
  level: number;
  themes: PlainCity[];
  coins: number;
  boss: { turn: number; goals: Reached[] } | null;
};

type Saved = Progress & { resting?: unknown };

// Generous for one swim, including a long Crazy Sea, with room for all normal rewards.
const MAX_COINS = 10_000;
const record = (value: unknown): Record<string, unknown> | null =>
  value !== null && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : null;
const integer = (value: unknown, min: number, max: number): value is number =>
  typeof value === "number" && Number.isSafeInteger(value) && value >= min && value <= max;

function cleanResting(value: unknown, progress: Progress): RestingSwim | undefined {
  const raw = record(value);
  if (!raw || !progress.open.includes(raw.city as CityId) || !integer(raw.seed, 0, Number.MAX_SAFE_INTEGER) ||
      !integer(raw.coins, 0, MAX_COINS)) return;
  const setup = setupFor(progress, raw.city as CityId, raw.seed);
  const { city, seed, level, themes, bosses } = setup;
  const storedThemes = raw.themes;
  if (!canSwim(themes) || raw.level !== level || !Array.isArray(storedThemes) ||
      storedThemes.length !== themes.length || !themes.every((theme, i) => theme === storedThemes[i])) return;
  const resting: RestingSwim = { city, seed, level, themes, coins: raw.coins, boss: null };
  if (raw.boss === null) return resting;
  const boss = record(raw.boss);
  if (!boss || !integer(boss.turn, 0, bossTurnStages(bosses.length > 1, level).length - 1) ||
      !Array.isArray(boss.goals) || boss.goals.length > 2) return;
  const goals: Goal[] = [];
  for (const entry of boss.goals) {
    const goal = record(entry);
    if (!goal || typeof goal.id !== "string" || !integer(goal.need, 1, Number.MAX_SAFE_INTEGER)) return;
    goals.push({ id: goal.id as Goal["id"], need: goal.need, have: goal.need, done: true });
  }
  const retry = retryAtBoss(progress, setup, boss.turn, goals);
  const reached = reachedGoals(retry.goals);
  if (reached.length !== goals.length) return;
  return { ...resting, boss: { turn: boss.turn, goals: reached } };
}

/** Used by both a loss and a return from the map. */
export function retryAtBoss(progress: Progress, previous: SwimSetup, turn: number, earned: readonly Goal[]) {
  const setup = { ...setupFor(progress, previous.city, previous.seed), atBoss: turn };
  return { setup, goals: retryGoalsFor(setup, previous, earned) };
}

function reachedGoals(goals: readonly Goal[]): Reached[] {
  return goals.filter((goal) => goal.done).map(({ id, need }) => ({ id, need }));
}

function restingSwim(swim: Swim, banked: number): RestingSwim {
  const { city, seed, level, themes, bosses } = swim.setup;
  const checkpoint = bossCheckpoint(swim);
  let boss: RestingSwim["boss"] = null;
  if (checkpoint && (swim.phase === "bossIntro" || swim.phase === "boss" || swim.phase === "lost")) {
    // A won turn pays before its end animation. Continue with the next turn even if the page
    // closes during that animation. The last turn has no retry once its reward has been earned.
    const turn = checkpoint.turn + Number((swim as Sea).fight?.mode === "dizzy");
    if (turn < bossTurnStages(bosses.length > 1, level).length) {
      const goals = retryGoalsFor({ ...swim.setup, atBoss: turn }, swim.setup, swim.goals);
      boss = { turn, goals: reachedGoals(goals) };
    }
  }
  return { city, seed, level, themes, coins: swim.money - banked, boss };
}

export function resumeBoss(progress: Progress, resting: RestingSwim | undefined, city: CityId) {
  if (resting?.city !== city || !progress.open.includes(city) || !resting.boss) return;
  const setup = setupFor(progress, city, resting.seed);
  const earned = resting.boss.goals.map((goal) => ({ ...goal, have: goal.need, done: true }));
  return retryAtBoss(progress, setup, resting.boss.turn, earned);
}

export function createSwimSave({ testAddress = false, storage }: { testAddress?: boolean; storage?: Storage } = {}) {
  const store = createStore(freshProgress() as Saved, {
    storage,
    validate(saved: Saved): Saved {
      const progress = cleanProgress(saved);
      return testAddress || !("resting" in saved) ? progress : { ...progress, resting: saved.resting };
    },
  });
  const { resting: raw, ...loaded } = store.load() as Saved;
  let resting = cleanResting(raw, loaded);
  function write(progress: Progress) {
    if (!testAddress) store.save(resting ? { ...progress, resting } : progress);
  }

  const progress = resting?.coins ? { ...loaded, money: Math.min(1e9, loaded.money + resting.coins) } : loaded;
  const offer = resting?.boss ? { ...resting, coins: 0 } : undefined;
  if (raw !== undefined && (!offer || resting?.coins)) {
    resting = offer;
    write(progress);
  }

  return {
    progress,
    offer,
    write,
    clear(progress: Progress) {
      if (!resting) return;
      resting = undefined;
      write(progress);
    },
    settle(progress: Progress) {
      resting = undefined;
      write(progress);
    },
    bank(progress: Progress) {
      if (resting) resting = { ...resting, coins: 0 };
      write(progress);
    },
    checkpoint(progress: Progress, swim: Swim, banked: number) {
      if (testAddress) return;
      const next = restingSwim(swim, banked);
      if (JSON.stringify(next) === JSON.stringify(resting)) return;
      resting = next;
      write(progress);
    },
  };
}

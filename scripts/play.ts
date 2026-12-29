/** Plays whole swims with scripted players, on several threads. Shared by balance.ts and journey.ts. */
import { availableParallelism } from "node:os";
import { Worker } from "node:worker_threads";
import { STEP, type CityId, type Progress, type SwimSetup, type Upgrades } from "../src/contract.ts";
import { freshProgress, helpFor, ROUTE } from "../src/game/progress.ts";
import { bossCheckpoint } from "../src/sim/boss.ts";
import { createSwim, pilot, stepSwim, type Skill } from "../src/sim/index.ts";
import { isLazy } from "../src/sim/pilot/lazy.ts";
import type { Sea } from "../src/sim/state.ts";

export type Result = {
  won: boolean; way: number; boss: number; winningBoss: number; money: number; by: string; chain: number; chains: number; tries: number; reachedBoss: boolean;
  hits: Record<string, number>; time: number; puzzles: Record<string, number>;
};

/** A save in which everything before this city is won. */
export const savedAt = (city: CityId): Progress => ({ ...freshProgress(), upgrades: OWNED[city], won: ROUTE.slice(0, ROUTE.indexOf(city)) });

/** What a normal player owns when a city opens. scripts/journey.ts shows where these come from. */
export const OWNED: Record<CityId, Upgrades> = {
  beach: { flippers: 0, bubbles: 0 }, ice: { flippers: 0, bubbles: 1 }, pirate: { flippers: 1, bubbles: 1 },
  volcano: { flippers: 1, bubbles: 1 }, robot: { flippers: 1, bubbles: 1 }, candy: { flippers: 1, bubbles: 2 },
  fireice: { flippers: 1, bubbles: 2 }, candypirate: { flippers: 1, bubbles: 2 }, robovolcano: { flippers: 1, bubbles: 2 }, crazy: { flippers: 1, bubbles: 2 },
};

export type Ended = { result: Result; swim: Sea };

export function play(setup: SwimSetup, skill: Skill): Ended {
  const swim = createSwim(setup) as Sea;
  const r: Result = { won: false, way: 0, boss: 0, winningBoss: 0, money: 0, by: "", chain: 0, chains: 0, tries: 1, reachedBoss: false, hits: {}, time: 0, puzzles: {} };
  while (swim.time < 600) {
    stepSwim(swim, pilot(swim, skill), STEP);
    if (swim.phase === "boss" || swim.phase === "bossIntro") {
      r.boss += STEP;
      r.reachedBoss = true;
    } else if (!r.reachedBoss) r.way += STEP;
    for (const e of swim.events) {
      if (e.type === "hit") r.hits[`${e.by} ${e.skin}`] = (r.hits[`${e.by} ${e.skin}`] ?? 0) + 1;
      if (e.type === "lost") r.by = `${e.by} ${e.skin}`;
      if (e.type === "arrive") r.won = true;
      // A chain is counted when it gets to four.
      if (e.type === "pop" && e.chain === 4) r.chains += 1;
      const puzzle = e.type === "puzzle" && (e.what === "right" || e.what === "wrong") ? `${e.name} ${e.what}`
        : e.type === "song" && (e.what === "open" || e.what === "shut") ? `song ${e.what}` : e.type === "clever" ? e.trick : "";
      if (puzzle) r.puzzles[puzzle] = (r.puzzles[puzzle] ?? 0) + 1;
    }
    swim.events.length = 0;
    if (r.won || swim.phase === "lost") break;
  }
  r.money = swim.money;
  if (r.won) r.winningBoss = r.boss;
  r.chain = swim.bestChain;
  r.time = swim.time;
  if (!r.won && !r.by) r.by = "time";
  return { result: r, swim };
}

/** How often a person goes back to the boss in the numbers. For who does not think, only the first try counts. */
export const TRIES = 3;

/** One swim, and after a loss at the boss more tries from the turn that was reached. */
export function playOn(setup: SwimSetup, skill: Skill): Result {
  const most = skill === "none" || isLazy(skill) ? 1 : TRIES;
  let { result, swim } = play(setup, skill);
  const all = result;
  let checkpoint = bossCheckpoint(swim);
  while (!result.won && checkpoint && all.tries < most) {
    ({ result, swim } = play({ ...setup, seed: setup.seed + 1e6 * all.tries, atBoss: checkpoint.turn, help: Math.min(setup.help, helpFor(all.tries, 0)) }, skill));
    checkpoint = bossCheckpoint(swim);
    all.tries += 1;
    all.won = result.won;
    all.winningBoss = result.winningBoss;
    all.by = result.by;
    all.money += result.money;
    all.boss += result.boss;
    all.time += result.time;
    for (const [k, n] of Object.entries(result.hits)) all.hits[k] = (all.hits[k] ?? 0) + n;
  }
  return all;
}

/** Runs a script as a worker once per job, a few at a time. */
export async function spread<J, R>(script: string, jobs: readonly J[]): Promise<R[]> {
  const out: R[] = new Array(jobs.length);
  let next = 0;
  const line = async (): Promise<void> => {
    while (next < jobs.length) {
      const at = next++;
      out[at] = await new Promise<R>((done, fail) => {
        new Worker(new URL(script), { workerData: jobs[at] }).on("message", done).on("error", fail);
      });
    }
  };
  await Promise.all(Array.from({ length: Math.min(4, Math.max(1, availableParallelism() - 2)) }, line));
  return out;
}

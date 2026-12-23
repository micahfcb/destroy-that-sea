/** Plays whole swims with scripted players, on several threads. Shared by balance.ts and journey.ts. */
import { availableParallelism } from "node:os";
import { Worker } from "node:worker_threads";
import { STEP, type CityId, type SwimSetup, type Upgrades } from "../src/contract.ts";
import { createSwim, pilot, skipTo, stepSwim, type Skill } from "../src/sim/index.ts";
import type { Sea } from "../src/sim/state.ts";

export type Result = {
  won: boolean; way: number; boss: number; money: number; by: string; chain: number; reachedBoss: boolean;
  /** How often it fought the boss: 1 without a loss there. */
  tries: number;
  hits: Record<string, number>; time: number; puzzles: Record<string, number>;
};

/** What a normal player owns when a city opens. scripts/journey.ts shows where these come from. */
export const OWNED: Record<CityId, Upgrades> = {
  beach: { flippers: 0, bubbles: 0 }, ice: { flippers: 0, bubbles: 1 }, pirate: { flippers: 1, bubbles: 1 },
  volcano: { flippers: 1, bubbles: 1 }, robot: { flippers: 1, bubbles: 1 }, candy: { flippers: 1, bubbles: 2 },
  fireice: { flippers: 2, bubbles: 2 }, candypirate: { flippers: 2, bubbles: 2 }, robovolcano: { flippers: 2, bubbles: 2 }, crazy: { flippers: 2, bubbles: 2 },
};

/** Seconds after which a swim is given up. A lost boss fight starts again without end. */
const LONGEST = 900;

export type Ended = { result: Result; swim: Sea };

/** `atBoss`: only the fight, for players who seldom get there. */
export function play(setup: SwimSetup, skill: Skill, atBoss = false): Ended {
  const swim = createSwim(setup) as Sea;
  const r: Result = { won: false, way: 0, boss: 0, money: 0, by: "", chain: 0, reachedBoss: false, tries: 0, hits: {}, time: 0, puzzles: {} };
  if (atBoss) skipTo(swim, "boss");
  while (swim.time < LONGEST) {
    stepSwim(swim, pilot(swim, skill), STEP);
    if (swim.phase === "boss" || swim.phase === "bossIntro") {
      r.boss += STEP;
      r.reachedBoss = true;
    } else if (!r.reachedBoss) r.way += STEP;
    for (const e of swim.events) {
      if (e.type === "hit") r.hits[`${e.by} ${e.skin}`] = (r.hits[`${e.by} ${e.skin}`] ?? 0) + 1;
      if (e.type === "lost") r.by = `${e.by} ${e.skin}`;
      if (e.type === "arrive") r.won = true;
      if (e.type === "bossIntro") r.tries++;
      const puzzle = e.type === "puzzle" && (e.what === "right" || e.what === "wrong") ? `${e.name} ${e.what}`
        : e.type === "song" && (e.what === "open" || e.what === "shut") ? `song ${e.what}` : e.type === "clever" ? e.trick : "";
      if (puzzle) r.puzzles[puzzle] = (r.puzzles[puzzle] ?? 0) + 1;
    }
    swim.events.length = 0;
    if (r.won || swim.phase === "lost") break;
  }
  r.money = swim.money;
  r.chain = swim.bestChain;
  r.time = swim.time;
  if (!r.won && !r.by) r.by = "time";
  return { result: r, swim };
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
  await Promise.all(Array.from({ length: Math.max(1, availableParallelism() - 2) }, line));
  return out;
}

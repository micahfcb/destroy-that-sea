/**
 * Plays many swims with scripted players and prints how they went.
 *   node scripts/balance.ts beach 300 [upgrades 0-3, or "own" for what is owned by then] [help -1..1] [puzzle level 1-3] [crazy level]
 */
import { isMainThread, parentPort, workerData } from "node:worker_threads";
import type { CityId } from "../src/contract.ts";
import { freshProgress, setupFor } from "../src/game/progress.ts";
import { seaOf } from "../src/sim/cities/mixes.ts";
import { layCourse, stretchesFor } from "../src/sim/course.ts";
import type { Skill } from "../src/sim/index.ts";
import { SPEED } from "../src/sim/rules.ts";
import { playOn, savedAt, spread, type Result } from "./play.ts";

type Job = { city: CityId; skill: Skill; from: number; to: number; up: number; help: number; level: number; crazy: number };

const SKILLS: Skill[] = ["none", "masher", "tapper", "parker", "circler", "coins", "beginner", "weak", "average", "strong", "shooter", "planner", "careful"];
const PART = 25;

/** Counts the patterns that ask the player to choose, each once. Dodging and the boss are not counted. */
function decisions(city: CityId, count: number): number {
  let choices = 0, minutes = 0;
  for (let seed = 1; seed <= count; seed++) {
    const { themes } = setupFor(freshProgress(), city, seed);
    const rules = seaOf(themes);
    const { order } = layCourse({
      city: rules, stretches: stretchesFor(themes, rules.length), length: rules.length, speed: SPEED, seed, help: 0, level: 0, shells: 2,
    });
    choices += order.filter((o) => o.choice).length;
    minutes += rules.length / SPEED / 60;
  }
  return choices / minutes;
}

if (!isMainThread) {
  const job = workerData as Job;
  const up = job.up as 0 | 1 | 2 | 3;
  const level = job.level;
  const progress = {
    ...savedAt(job.city), ...(job.up < 0 ? {} : { upgrades: { flippers: up, bubbles: up } }),
    shells: level + 1, crazyLevel: job.crazy, puzzles: { keys: level, pattern: level, sum: level },
  };
  const out: Result[] = [];
  for (let seed = job.from; seed < job.to; seed++) out.push(playOn({ ...setupFor(progress, job.city, seed), help: job.help }, job.skill));
  parentPort!.postMessage(out);
} else {
  const city = (process.argv[2] ?? "beach") as CityId;
  const count = Number(process.argv[3] ?? 300);
  const asked = process.argv[4] ?? "own";
  const up = asked === "own" ? -1 : Number(asked), help = Number(process.argv[5] ?? 0), level = Number(process.argv[6] ?? 1), crazy = Number(process.argv[7] ?? 0);
  const started = performance.now();
  const jobs: Job[] = SKILLS.flatMap((skill) => Array.from({ length: Math.ceil(count / PART) }, (_, i) => (
    { city, skill, up, help, level, crazy, from: 1 + i * PART, to: 1 + Math.min(count, (i + 1) * PART) }
  )));
  const parts = await spread<Job, Result[]>(import.meta.url, jobs);
  const all = SKILLS.map((skill) => ({ skill, results: parts.filter((_, i) => jobs[i].skill === skill).flat() }));
  const mean = (list: number[]): number => (list.length ? list.reduce((a, b) => a + b, 0) / list.length : 0);
  const share = (part: number, whole: number): string => `${((100 * part) / Math.max(1, whole)).toFixed(0)}%`;
  const top = (counts: Record<string, number>, whole: number): string => Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 7)
    .map(([k, n]) => `${k} ${(n / whole).toFixed(2)}`).join(", ");
  console.log(`${city}, ${count} swims each, upgrades ${asked}, help ${help}`);
  for (const { skill, results } of all) {
    const won = results.filter((r) => r.won);
    const boss = results.filter((r) => r.reachedBoss);
    const lost: Record<string, number> = {}, hits: Record<string, number> = {}, puzzles: Record<string, number> = {};
    for (const r of results) {
      if (!r.won) lost[r.by] = (lost[r.by] ?? 0) + 1;
      for (const [k, n] of Object.entries(r.hits)) hits[k] = (hits[k] ?? 0) + n;
      for (const [k, n] of Object.entries(r.puzzles)) puzzles[k] = (puzzles[k] ?? 0) + n;
    }
    console.log(`\n${skill}: won ${share(won.length, results.length)}, reached the boss ${share(boss.length, results.length)}, at the first try ${share(won.filter((r) => r.tries === 1).length, results.length)}`);
    console.log(`  way ${mean(boss.map((r) => r.way)).toFixed(0)} s, boss ${mean(won.map((r) => r.boss)).toFixed(0)} s (at the first try ${mean(won.filter((r) => r.tries === 1).map((r) => r.boss)).toFixed(0)} s)`);
    console.log(`  money: win ${mean(won.map((r) => r.money)).toFixed(0)}, loss ${mean(results.filter((r) => !r.won).map((r) => r.money)).toFixed(0)}, best chain ${mean(results.map((r) => r.chain)).toFixed(1)}`);
    console.log(`  lost to (share): ${top(lost, results.length)}`);
    console.log(`  hits per swim: ${top(hits, results.length)}`);
    console.log(`  puzzles and tricks per swim: ${top(puzzles, results.length)}`);
  }
  console.log(`\nplanner earns ${(mean(all.find((a) => a.skill === "planner")!.results.map((r) => r.money)) / mean(all.find((a) => a.skill === "shooter")!.results.map((r) => r.money))).toFixed(2)} times the money of shooter`);
  console.log(`decisions on the way: ${decisions(city, count).toFixed(1)} a minute (patterns that ask for one, see \`choice\`)`);
  console.log(`\n${((performance.now() - started) / 1000).toFixed(0)} s`);
}

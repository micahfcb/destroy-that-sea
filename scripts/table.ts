/**
 * The whole balance on one page: for each city and each step of the quiet help, how every kind of player does.
 *   node scripts/table.ts [swims 100] [cities, for example beach,ice, default all] [help, default 0,-0.6,-1]
 */
import { isMainThread, parentPort, workerData } from "node:worker_threads";
import type { CityId } from "../src/contract.ts";
import { ROUTE, setupFor } from "../src/game/progress.ts";
import type { Skill } from "../src/sim/index.ts";
import { playOn, savedAt, spread, TRIES, type Result } from "./play.ts";

type Job = { city: CityId; skill: Skill; help: number; from: number; to: number };
const SKILLS: Skill[] = ["none", "masher", "tapper", "parker", "circler", "coins", "beginner", "weak", "average", "strong", "planner"];
const PART = 25;

if (!isMainThread) {
  const { city, skill, help, from, to } = workerData as Job;
  const out: Result[] = [];
  for (let seed = from; seed < to; seed++) out.push(playOn({ ...setupFor(savedAt(city), city, seed), help }, skill));
  parentPort!.postMessage(out);
} else {
  const count = Number(process.argv[2] ?? 100);
  const cities = process.argv[3] && process.argv[3] !== "all" ? (process.argv[3].split(",") as CityId[]) : ROUTE;
  const helps = (process.argv[4] ?? "0,-0.6,-1").split(",").map(Number);
  const jobs: Job[] = cities.flatMap((city) => helps.flatMap((help) => SKILLS.flatMap((skill) =>
    Array.from({ length: Math.ceil(count / PART) }, (_, i) => ({ city, skill, help, from: 1 + i * PART, to: 1 + Math.min(count, (i + 1) * PART) })))));
  const parts = await spread<Job, Result[]>(import.meta.url, jobs);
  const mean = (list: number[]): number => (list.length ? list.reduce((a, b) => a + b, 0) / list.length : 0);
  console.log(`Share of swims won, and in brackets how many reached the boss. ${count} swims each, with what is owned by then. Up to ${TRIES} tries at the boss, one for the first six.`);
  console.log(["city", "help", ...SKILLS, "coins shooter", "planner times", "chains of 4", "beginner beats the boss"].join(" | "));
  for (const city of cities) for (const help of helps) {
    const of = (skill: Skill): Result[] => parts.filter((_, i) => jobs[i].city === city && jobs[i].help === help && jobs[i].skill === skill).flat();
    const cells = SKILLS.map((skill) => {
      const r = of(skill);
      return `${(100 * mean(r.map((x) => Number(x.won)))).toFixed(0)} (${(100 * mean(r.map((x) => Number(x.reachedBoss)))).toFixed(0)})`;
    });
    const coins = (skill: Skill): number => mean(of(skill).map((r) => r.money));
    console.log([city, help, ...cells, coins("average").toFixed(0), (coins("planner") / coins("average")).toFixed(2), mean(of("planner").map((r) => r.chains)).toFixed(1), (100 * mean(of("beginner").filter((r) => r.reachedBoss).map((r) => Number(r.won)))).toFixed(0)].join(" | "));
  }
}

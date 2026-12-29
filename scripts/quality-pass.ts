/** Matched-seed measurements. Pass `swims`, `solo`, `trace`, `all`, or `swim:<city>` / `solo:<city>`. */
import { isMainThread, parentPort, Worker, workerData } from "node:worker_threads";
import { STEP, type CityId } from "../src/contract.ts";
import { afterLoss, freshProgress, ROUTE, setupFor } from "../src/game/progress.ts";
import { createSwim, pilot, skipTo, stepSwim, type Skill } from "../src/sim/index.ts";
import { startAtBoss } from "../src/sim/phases.ts";
import type { Sea } from "../src/sim/state.ts";
import { type DecisionTrace } from "../src/sim/pilot/index.ts";
import { playOn, savedAt } from "./play.ts";

const PLACES = ROUTE.slice(0, 6);
const LAZY = ["none", "masher", "tapper", "parker", "circler", "coins", "wiggle"] as const;
type Job = { city: CityId; solo: boolean; losses: number; skill: Skill; count: number };
const empty = () => ({ wins: 0, reached: 0, first: 0, money: 0, bossSeconds: 0, medianBoss: 0, time: 0, deaths: {} as Record<string, number> });
const progress = (city: CityId, solo: boolean, losses: number) => {
  let p = solo ? freshProgress() : savedAt(city);
  for (let i = 0; i < losses; i++) p = afterLoss(p, 0);
  return p;
};

function soloFight(job: Job, seed: number) {
  const swim = createSwim(setupFor(progress(job.city, true, job.losses), job.city, seed));
  // A direct start keeps course spawns out of the fight sample and still plays the demonstration.
  if (process.env.BALANCE_BOSS_ENTRY === "direct") startAtBoss(swim as Sea);
  else skipTo(swim, "boss");
  const start = swim.time;
  let boss = 0, by = "time";
  while (swim.phase !== "lost" && swim.phase !== "arrival" && swim.time - start < 180) {
    stepSwim(swim, pilot(swim, job.skill), STEP);
    for (const e of swim.events) {
      if (e.type === "lost") by = e.skin;
      if (e.type === "bossOut") boss = swim.time - start;
    }
    swim.events.length = 0;
  }
  const won = swim.phase === "arrival";
  return { won, reachedBoss: true, tries: 1, money: swim.money, boss, winningBoss: boss, by, time: swim.time - start };
}

function measure(job: Job) {
  const p = progress(job.city, job.solo, job.losses), total = empty();
  const bossTimes: number[] = [];
  for (let seed = 1; seed <= job.count; seed++) {
    const r = job.solo ? soloFight(job, seed) : playOn(setupFor(p, job.city, seed), job.skill);
    total.wins += Number(r.won);
    total.reached += Number(r.reachedBoss);
    total.first += Number(r.won && r.tries === 1);
    total.money += r.money;
    total.time += r.time;
    if (r.won) {
      total.bossSeconds += r.boss;
      bossTimes.push(r.winningBoss);
    }
    else total.deaths[r.by] = (total.deaths[r.by] ?? 0) + 1;
  }
  bossTimes.sort((a, b) => a - b);
  if (bossTimes.length) total.medianBoss = (bossTimes[Math.floor((bossTimes.length - 1) / 2)] + bossTimes[Math.floor(bossTimes.length / 2)]) / 2;
  return { ...job, ...total };
}

function traceDecisions(): void {
  type Counts = { right: number; skip: number; wrong: number; wrongInputs: number };
  const empty = (): Counts => ({ right: 0, skip: 0, wrong: 0, wrongInputs: 0 });
  const counts = new Map<string, { first: Counts; second: Counts; byKind: Record<string, Counts>; minDelay: number; wrongExample?: DecisionTrace }>();
  const trials = Number(process.argv[3] ?? 60);
  for (const city of PLACES) for (let seed = 1; seed <= trials; seed++) {
    const swim = createSwim(setupFor(freshProgress(), city, seed));
    if (city !== "beach" || seed % 2 === 0) skipTo(swim, "boss");
    const first = new Map<string, number>(), second = new Set<string>();
    while (swim.time < 160 && swim.phase !== "lost" && swim.phase !== "arrival") {
      stepSwim(swim, pilot(swim, "beginner", (d) => {
        const key = d.boss ?? "swim";
        if (d.look === 1) {
          if (first.has(d.cue)) throw new Error(`Duplicate first look: ${d.cue}`);
          first.set(d.cue, d.observed);
        } else {
          if (second.has(d.cue) || d.observed - (first.get(d.cue) ?? Infinity) < 2.2 - 1e-8) throw new Error(`Invalid second look: ${d.cue}`);
          second.add(d.cue);
        }
        const group = counts.get(key) ?? { first: empty(), second: empty(), byKind: {}, minDelay: Infinity };
        counts.set(key, group);
        const wrongInput = d.outcome === "wrong" && (d.move || d.press);
        const kind = group.byKind[d.kind] ??= empty();
        for (const count of [d.look === 1 ? group.first : group.second, kind]) {
          count[d.outcome]++;
          count.wrongInputs += Number(wrongInput);
        }
        group.minDelay = Math.min(group.minDelay, d.input - d.observed);
        if (wrongInput) group.wrongExample ??= d;
      }), STEP);
      swim.events.length = 0;
    }
  }
  for (const [key, group] of counts) {
    const { right, skip, wrong, wrongInputs } = group.first;
    const errorRate = (skip + wrong) / (right + skip + wrong);
    console.log(JSON.stringify({ key, ...group, errorRate }));
    if (errorRate < 0.31 || errorRate > 0.39 || wrongInputs === 0 || group.minDelay < 1.1 - 1e-8) process.exitCode = 1;
  }
  if (counts.size !== PLACES.length + 1) process.exitCode = 1;
}

if (!isMainThread) {
  for (const job of workerData as Job[]) parentPort!.postMessage(measure(job));
} else if (process.argv[2] === "trace") {
  traceDecisions();
} else {
  const [choice, onlyCity] = (process.argv[2] ?? "all").split(":");
  const count = Number(process.argv[3] ?? 0);
  const skills = process.argv[4]?.split(",") as Skill[] | undefined;
  const levels = process.env.BALANCE_LOSSES?.split(",").map(Number) ?? [0, 2];
  const jobs: Job[] = [];
  for (const solo of [false, true]) {
    if (choice === "solo" && !solo || (choice === "swims" || choice === "swim") && solo) continue;
    for (const city of solo ? PLACES : ROUTE) {
      if (onlyCity && !onlyCity.split(",").includes(city)) continue;
      for (const losses of levels) {
        const available = [...LAZY, "beginner", "average", "strong", ...(solo ? [] : ["shooter", "planner"])] as Skill[];
        for (const skill of available) {
          if (skills && !skills.includes(skill)) continue;
          jobs.push({ solo, city, losses, skill, count: count || (!solo && city === "beach" ? 300 : 100) });
        }
      }
    }
  }
  const lanes = Math.min(4, Math.max(1, Math.floor(Number(process.env.BALANCE_WORKERS)) || 2));
  await Promise.all(Array.from({ length: lanes }, (_, lane) => lane).map((lane) => new Promise<void>((resolve, reject) => {
    new Worker(new URL(import.meta.url), { workerData: jobs.filter((_, i) => i % lanes === lane) })
      .on("message", (r) => console.log(JSON.stringify(r))).on("error", reject).on("exit", (code) => code ? reject(new Error(`Worker exited ${code}`)) : resolve());
  })));
}

/** Traces the unupgraded beginner until the boss or loss, at the real save's help levels. */
import { isMainThread, parentPort, Worker, workerData } from "node:worker_threads";
import { STEP, type CityId } from "../src/contract.ts";
import { afterLoss, freshProgress, ROUTE, setupFor } from "../src/game/progress.ts";
import { seaOf } from "../src/sim/cities/mixes.ts";
import { layCourse } from "../src/sim/course.ts";
import { createSwim, pilot, stepSwim } from "../src/sim/index.ts";
import type { Sea } from "../src/sim/state.ts";
import { isDanger } from "../src/sim/things.ts";

type Job = { city: CityId; losses: number; count: number };

function trace({ city, losses, count }: Job) {
  let progress = { ...freshProgress(), won: ROUTE.slice(0, ROUTE.indexOf(city)) };
  for (let i = 0; i < losses; i++) progress = afterLoss(progress, 0);
  return Array.from({ length: count }, (_, index) => {
    const seed = index + 1, setup = setupFor(progress, city, seed);
    const sea = createSwim(setup) as Sea;
    const { order, placements } = layCourse({
      city: seaOf(setup.themes), stretches: sea.stretches, length: sea.length, speed: sea.kit.speed, seed, help: setup.help,
      level: setup.level, shells: setup.shells ?? 2, puzzles: setup.puzzles, first: setup.first,
    });
    const hits = [];
    let hearts = 0, previous = 0;
    while ((sea.phase === "start" || sea.phase === "swim") && sea.time < 300) {
      stepSwim(sea, pilot(sea, "beginner"), STEP);
      for (const e of sea.events) {
        if (e.type === "heart") hearts++;
        if (e.type !== "hit") continue;
        const z = Math.round(sea.me.z);
        const scene = order.find((o) => z >= o.from && z < o.from + o.length);
        const near = sea.things.filter((thing) => isDanger(thing) && Math.abs(thing.z - sea.me.z) < 14
          && Math.abs(thing.x - sea.me.x) < thing.hx + 2 && Math.abs(thing.y - sea.me.y) < thing.hy + 2);
        hits.push({ skin: e.skin, scene: scene?.id ?? "between", z, gap: previous ? Math.round((sea.time - previous) * 10) / 10 : null,
          near: near.map((thing) => thing.skin) });
        previous = sea.time;
      }
      sea.events.length = 0;
    }
    const kinds = placements.reduce<Record<string, number>>((out, p) => {
      out[p.kind] = (out[p.kind] ?? 0) + 1;
      return out;
    }, {});
    return { city, seed, losses, help: setup.help, reached: sea.boss !== null, distance: sea.me.z, length: sea.length, time: sea.time, hearts, hits, kinds, scenes: order.length };
  });
}

if (!isMainThread) {
  for (const job of workerData as Job[]) parentPort!.postMessage(trace(job));
}
else {
  const count = Number(process.argv[2] || "100");
  const cities = process.argv[3] ? process.argv[3].split(",") : ROUTE.slice(1);
  const levels = process.argv[4]?.split(",").map(Number) ?? [0, 2, 3];
  const jobs = ROUTE.filter((city) => cities.includes(city)).flatMap((city) => levels.map((losses) => ({ city, losses, count })));
  const lanes = Math.min(4, Math.max(1, Math.floor(Number(process.env.BALANCE_WORKERS)) || 3));
  await Promise.all(Array.from({ length: lanes }, (_, lane) => new Promise<void>((resolve, reject) => {
    new Worker(new URL(import.meta.url), { workerData: jobs.filter((_, i) => i % lanes === lane) })
      .on("message", (group: ReturnType<typeof trace>) => {
        for (const row of group) console.log(JSON.stringify(row));
      }).on("error", reject).on("exit", (code) => code ? reject(new Error(`Worker exited ${code}`)) : resolve());
  })));
}

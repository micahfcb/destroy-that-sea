/**
 * Plays whole journeys with a new save: swim, collect, open the next city, buy with what is left. Prints for each
 * city how many swims it took, what was owned, and whether the first win paid for the next city.
 *   node scripts/journey.ts [players 60] [last city, default candy]
 */
import { isMainThread, parentPort, workerData } from "node:worker_threads";
import type { CityId, Progress, Upgrades } from "../src/contract.ts";
import { afterLoss, afterWin, canOpen, freshProgress, nextCity, openCity, ROUTE, setupFor } from "../src/game/progress.ts";
import { buy, canBuy, ITEMS, priceOf } from "../src/game/shop.ts";
import { bossCheckpoint } from "../src/sim/boss.ts";
import type { Skill } from "../src/sim/index.ts";
import { play, spread } from "./play.ts";

type Job = { skill: Skill; player: number; last: CityId };
type Leg = { city: CityId; swims: number; extra: number; seconds: number; owned: Upgrades; paid: boolean; helped: boolean };

const SKILLS: Skill[] = ["beginner", "weak", "average", "planner", "strong"];
/** Nobody plays on for ever. */
const MOST = 40;

/** Buys the cheaper upgrade while there is money, bubbles first. This buyer thinks only of the swim, not of pets and looks. */
function spend(p: Progress): Progress {
  const [item] = ITEMS.filter((i) => i.levels && canBuy(p, i))
    .sort((a, b) => priceOf(p, a)! - priceOf(p, b)! || a.kind.localeCompare(b.kind));
  return item ? spend(buy(p, item)) : p;
}

function journey({ skill, player, last }: Job): Leg[] {
  let p = freshProgress(), seed = player * 1000;
  const legs: Leg[] = [];
  let atBoss: number | undefined, fights = 0;
  const swim = (city: CityId): { won: boolean; time: number } => {
    if (atBoss === undefined) [seed, fights] = [seed + 1, 0];
    // Keep the same sea and bosses, but vary a scripted player's choices on retries.
    const setup = setupFor(p, city, seed);
    const { result, swim: end } = play({ ...setup, seed: seed + 1e6 * fights++, atBoss }, skill);
    atBoss = result.won ? undefined : bossCheckpoint(end)?.turn;
    p = result.won ? afterWin(p, city, end.money, end.goals, end.songScore, end.puzzleScore)
      : afterLoss(p, end.money, city, end.goals, end.songScore, end.puzzleScore);
    return { won: result.won, time: result.time };
  };
  for (const city of ROUTE.slice(0, ROUTE.indexOf(last) + 1)) {
    const leg: Leg = { city, swims: 0, extra: 0, seconds: 0, owned: p.upgrades, paid: true, helped: false };
    legs.push(leg);
    for (let won = false; !won;) {
      if (leg.swims === MOST) return legs;
      leg.helped ||= p.help < 0;
      const end = swim(city);
      won = end.won;
      leg.swims += 1;
      leg.seconds += end.time;
    }
    const next = nextCity(p);
    if (city === last || !next) break;
    leg.paid = canOpen(p, next);
    while (!canOpen(p, next)) {
      leg.seconds += swim(city).time;
      leg.extra += 1;
    }
    p = spend(openCity(p, next));
  }
  return legs;
}

if (!isMainThread) parentPort!.postMessage(journey(workerData as Job));
else {
  const players = Number(process.argv[2] ?? 60), last = (process.argv[3] ?? "candy") as CityId;
  const jobs: Job[] = SKILLS.flatMap((skill) => Array.from({ length: players }, (_, i) => ({ skill, player: i + 1, last })));
  const done = await spread<Job, Leg[]>(import.meta.url, jobs);
  const mean = (list: number[]): number => list.reduce((a, b) => a + b, 0) / Math.max(1, list.length);
  for (const skill of SKILLS) {
    const mine = done.filter((_, i) => jobs[i].skill === skill);
    const total = (of: (leg: Leg) => number): number[] => mine.map((legs) => legs.reduce((sum, leg) => sum + of(leg), 0)).sort((a, b) => a - b);
    const swims = total((l) => l.swims + l.extra), minutes = total((l) => l.seconds / 60);
    console.log(`\n${skill}: ${mean(swims).toFixed(1)} swims (longest ${swims[swims.length - 1]}), ${mean(minutes).toFixed(0)} minutes in the water`);
    for (const city of ROUTE) {
      const legs = mine.flatMap((l) => l.filter((leg) => leg.city === city));
      if (!legs.length) continue;
      const most = (of: (leg: Leg) => number): number => Math.max(...legs.map(of));
      console.log(`  ${city.padEnd(12)} swims to win ${mean(legs.map((l) => l.swims)).toFixed(1)} (most ${most((l) => l.swims)}), first win pays ${(100 * mean(legs.map((l) => Number(l.paid)))).toFixed(0)}%, extra swims most ${most((l) => l.extra)}, `
        + `flippers ${mean(legs.map((l) => l.owned.flippers)).toFixed(1)}, bubbles ${mean(legs.map((l) => l.owned.bubbles)).toFixed(1)}, helped ${(100 * mean(legs.map((l) => Number(l.helped)))).toFixed(0)}%`);
    }
  }
}

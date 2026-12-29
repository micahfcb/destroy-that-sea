/**
 * Three picture goals for each swim. Mixed seas take a skill from each world.
 * In Crazy Sea the worlds and skills can change between levels.
 */
import type { Goal, SwimSetup } from "../contract.ts";
import { CITIES } from "./cities/index.ts";
import { emit, type Sea } from "./state.ts";

const FALLBACK = [{ id: "chain", need: 4 }, { id: "clam", need: 1 }] as const;

export type CountedGoal = Goal & { readonly count: number };

export function goalsFor(setup: SwimSetup): CountedGoal[] {
  const goal = ({ id, need }: Pick<Goal, "id" | "need">): CountedGoal => ({
    id, need, have: 0, done: false, get count() { return this.have; },
  });
  const of = (i: number): readonly { id: Goal["id"]; need: number }[] => CITIES[setup.themes[i]]?.goals ?? FALLBACK;
  if (setup.themes.length < 2) return [{ id: "arrive", need: 1 } as const, ...of(0)].map(goal);
  // Each world has only half of the way, so there are fewer chests.
  const share = (g: { id: Goal["id"]; need: number }) => (g.id === "chests" ? { ...g, need: Math.ceil(g.need * 0.6) } : g);
  const one = of(0)[setup.level % 2];
  const two = of(1).find((g) => g.id !== one.id) ?? FALLBACK.find((g) => g.id !== one.id)!;
  return [{ id: "arrive", need: 1 } as const, one, two].map(share).map(goal);
}

const ROUTE_GOALS: readonly Goal["id"][] = ["chain", "clam", "clever", "chests"];

export function retryGoalsFor(next: SwimSetup, previous: SwimSetup, earned: readonly Goal[]): CountedGoal[] {
  const goals = goalsFor(next);
  if (next.atBoss === undefined || next.city !== previous.city || next.level !== previous.level || next.seed !== previous.seed) return goals;
  for (const goal of goals) {
    if (ROUTE_GOALS.includes(goal.id) && earned.some((g) => g.done && g.id === goal.id && g.need === goal.need)) {
      goal.have = goal.need;
      goal.done = true;
    }
  }
  return goals;
}

export function watchGoals(sea: Sea): void {
  if (sea.ghost) return;
  for (let i = 0; i < sea.goals.length; i++) {
    const g = sea.goals[i];
    if (g.done) continue;
    g.have = Math.min(g.need, haveOf(sea, g));
    if (g.have < g.need) continue;
    g.done = true;
    emit(sea, { type: "goal", index: i });
  }
}

function haveOf(sea: Sea, g: Goal): number {
  switch (g.id) {
    case "arrive": return sea.arrived ? 1 : 0;
    case "chain": return sea.bestChain;
    case "clam": return sea.clams;
    case "clever": return sea.clevers;
    case "chests": return sea.chests;
    // The boss at the first try, and hearts left at the end of a whole swim.
    case "boss": return sea.phase === "bossOut" && sea.setup.atBoss === undefined ? 1 : 0;
    case "hearts": return sea.arrived && sea.setup.atBoss === undefined ? sea.me.hearts : 0;
  }
}

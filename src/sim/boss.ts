/**
 * The frame around every boss: arrival with a safe demonstration, stages, swaps in mixed seas, the end.
 * What a boss does lives in its own file in bosses/.
 */
import type { Boss } from "../contract.ts";
import { BOSSES } from "./bosses/index.ts";
import type { Act, BossRules } from "./bosses/types.ts";
import { HEARTS, HELP, PAY } from "./rules.ts";
import { emit, isLive, type Fight, type Sea, type Shot } from "./state.ts";
import { hurt } from "./things.ts";

const DIZZY = 1.8;
const SWAP = 1.4;

export function createFight(sea: Sea): Fight {
  const rules = sea.setup.bosses.map((id) => BOSSES[id]).filter((r): r is BossRules => !!r);
  if (!rules.length) throw new Error(`No rules for boss ${sea.setup.bosses.join(", ")}`);
  const [one, two] = rules;
  const turns = two
    ? [{ rules: one, stage: 0 }, { rules: two, stage: 0 }, { rules: one, stage: 2 }, { rules: two, stage: 2 }]
    : [0, 1, 2].map((stage) => ({ rules: one, stage }));
  return { turns, turn: 0, mode: "demo", rules: one, act: 0, need: 1, hits: 1, shown: [], onlyArrive: false, swapT: 0, queue: [], part: "", mem: [] };
}

/** Good hits for a stage. Fewer with quiet help. */
const hitsFor = (sea: Sea, rules: BossRules, stage: number): number =>
  Math.max(3, Math.round(rules.hits[stage] * (1 + HELP.bossHits * Math.min(0, sea.setup.help))));

function begin(sea: Sea, fight: Fight, boss: Boss, act: Act): void {
  boss.act = act.name;
  boss.actT = 0;
  boss.actLong = act.long;
  boss.tell = act.tell ?? false;
  emit(sea, { type: "bossAct", boss: boss.id, act: act.name, tell: boss.tell });
  fight.rules.enter(boss, sea, act.name);
}

/** Plays a list of acts. True when the last one is over and it does not repeat. */
function play(sea: Sea, fight: Fight, boss: Boss, acts: readonly Act[], repeat: boolean): boolean {
  if (boss.actT < boss.actLong) return false;
  const next = fight.queue.shift();
  if (next) {
    begin(sea, fight, boss, next);
    return false;
  }
  fight.act += 1;
  if (fight.act >= acts.length) {
    if (!repeat) return true;
    fight.act = 0;
  }
  begin(sea, fight, boss, acts[fight.act]);
  return false;
}

/** Ends the running act now. */
export function endAct(boss: Boss): void {
  boss.actLong = boss.actT;
}

/** Something happened that changes the plan: these acts come now, then the list goes on. */
export function interrupt(boss: Boss, sea: Sea, acts: readonly Act[]): void {
  sea.fight!.queue = [...acts];
  endAct(boss);
}

/** Counts a good hit. Bubbles get here by themselves, rocks and rockets are reported by the boss file. */
export function strike(boss: Boss, sea: Sea, part: string, x: number, y: number, z: number): void {
  const fight = sea.fight!;
  boss.hurtT = 0;
  if (fight.mode === "stage") fight.need -= 1;
  emit(sea, { type: "bossHurt", boss: boss.id, part, x, y, z });
}

export function arrive(sea: Sea, fight: Fight): void {
  const { rules, stage } = fight.turns[fight.turn];
  fight.rules = rules;
  fight.mode = "demo";
  fight.act = 0;
  fight.mem.length = 0;
  fight.queue.length = 0;
  fight.onlyArrive = fight.shown.includes(rules.id);
  const boss = rules.create(sea);
  boss.stage = stage;
  boss.left = leftOf(fight);
  sea.boss = boss;
  emit(sea, { type: "bossIntro", boss: boss.id });
  begin(sea, fight, boss, rules.demo[0]);
}

function startStage(sea: Sea, fight: Fight, boss: Boss): void {
  const { rules, stage } = fight.turns[fight.turn];
  fight.mode = "stage";
  fight.act = 0;
  fight.need = fight.hits = hitsFor(sea, rules, stage);
  boss.stage = stage;
  begin(sea, fight, boss, rules.stages[stage][0]);
}

function leftOf(fight: Fight): number {
  const part = fight.mode === "stage" ? Math.max(0, fight.need) / fight.hits : fight.mode === "demo" ? 1 : 0;
  return (fight.turns.length - fight.turn - 1 + part) / fight.turns.length;
}

function stageBeaten(sea: Sea, fight: Fight, boss: Boss): void {
  sea.money += PAY.stage;
  if (sea.setup.help <= HELP.heartFrom && sea.me.hearts < HEARTS) {
    sea.me.hearts += 1;
    emit(sea, { type: "heart", x: sea.me.x, y: sea.me.y, z: sea.me.z });
  }
  for (const shot of sea.bubbles) if (shot.foe) shot.age = Infinity;
  fight.mode = "dizzy";
  fight.queue.length = 0;
  boss.left = leftOf(fight);
  emit(sea, { type: "bossStage", boss: boss.id });
  begin(sea, fight, boss, { name: "dizzy", long: DIZZY });
}

/** One step of the fight. Says when the intro is over and when the boss has left. */
export function stepFight(sea: Sea, fight: Fight, boss: Boss, dt: number): "" | "ready" | "beaten" | "left" {
  boss.actT += dt;
  boss.hurtT += dt;
  let news: "" | "ready" | "beaten" | "left" = "";
  if (fight.mode === "demo") {
    const over = fight.onlyArrive ? boss.actT >= boss.actLong : play(sea, fight, boss, fight.rules.demo, false);
    if (over) {
      if (!fight.onlyArrive) fight.shown.push(boss.id);
      startStage(sea, fight, boss);
      news = "ready";
    }
  } else if (fight.mode === "stage") {
    if (fight.need <= 0) stageBeaten(sea, fight, boss);
    else play(sea, fight, boss, fight.rules.stages[boss.stage], true);
  } else if (fight.mode === "dizzy" && boss.actT >= boss.actLong) {
    fight.turn += 1;
    const next = fight.turns[fight.turn];
    if (!next) {
      fight.mode = "leave";
      fight.act = 0;
      begin(sea, fight, boss, fight.rules.leave[0]);
      news = "beaten";
    } else if (next.rules === fight.rules) startStage(sea, fight, boss);
    else {
      fight.mode = "swap";
      fight.swapT = 0;
      begin(sea, fight, boss, { name: "dive", long: SWAP });
    }
  } else if (fight.mode === "leave" && play(sea, fight, boss, fight.rules.leave, false)) news = "left";
  if (fight.mode === "swap") {
    // One boss sinks away while the other one gets ready.
    fight.swapT += dt;
    boss.vx = 0;
    boss.vy = -12 * fight.swapT;
    boss.vz = sea.me.speed + 6;
    if (fight.swapT > SWAP) {
      arrive(sea, fight);
      return news;
    }
  } else fight.rules.step(boss, sea, dt);
  boss.x += (boss.vx ?? 0) * dt;
  boss.y += (boss.vy ?? 0) * dt;
  boss.z += (boss.vz ?? 0) * dt;
  boss.left = leftOf(fight);
  if (isLive(sea) && fight.rules.touches(boss, sea)) hurt(sea, "boss", boss.id, boss.x, boss.y, boss.z);
  return news;
}

/** A bubble met something that the boss threw. True when the boss file has its own answer to that. */
export function bossAnswers(sea: Sea, thrown: Shot, shot: Shot): boolean {
  const { boss, fight } = sea;
  return !!boss && !!fight?.rules.returned?.(boss, sea, thrown, shot);
}

/** Asks the boss about a bubble. True when the bubble is used up. */
export function bossTakes(sea: Sea, shot: Shot): boolean {
  const { boss, fight } = sea;
  if (!boss || !fight || (fight.mode !== "stage" && fight.mode !== "demo")) return false;
  const what = fight.rules.bubble(boss, sea, shot);
  if (what === "miss") return false;
  const { x, y, z } = shot;
  if (what === "hit") strike(boss, sea, fight.part, x, y, z);
  else if (what === "bounce") emit(sea, { type: "bounce", x, y, z });
  return true;
}

/**
 * The frame around every boss: arrival with a safe demonstration, stages, swaps in mixed seas, the end.
 * What a boss does lives in its own file in bosses/.
 */
import type { Boss, Swim } from "../contract.ts";
import { BOSSES } from "./bosses/index.ts";
import type { Act, BossRules } from "./bosses/types.ts";
import { clamp } from "./maths.ts";
import { BUBBLE, gentle, HELP, PAY } from "./rules.ts";
import { emit, isLive, type Fight, type Sea, type Shot } from "./state.ts";
import { hurt } from "./things.ts";

const DIZZY = 1.8;
const SWAP = 1.4;
/** Seconds of the arrival of a boss that was met before. */
const COMES = 2;
/** From this many missed chances on the boss waits longer, by this much. The picture and the sound call then. */
const CALLS_FROM = 2;
const WAITS = 1.35;
/** Share of the hits of the last stage that counts as nearly done. */
const NEARLY = 0.4;
/** Two bosses need fewer hits each, so that the fight does not get long. */
const SHARED = 0.65;

/** Turn order also sets the divisions on the shared boss bar. */
export function bossTurnStages(mixed: boolean, level: number): readonly number[] {
  // In higher crazy seas the easy stages are known by now.
  const first = level >= 2 ? 1 : 0;
  return mixed ? [first, first, 2, 2] : [0, 1, 2];
}

/** The current turn is saved on a loss; the same stage can belong to either boss. */
export function bossCheckpoint(swim: Swim) {
  const { fight } = swim as Sea;
  const current = fight?.turns[fight.turn];
  return fight && current ? { id: current.rules.id, turn: fight.turn } : null;
}

export function createFight(sea: Sea): Fight {
  const { bosses, level, atBoss } = sea.setup;
  const rules = bosses.map((id) => BOSSES[id]).filter((r): r is BossRules => !!r);
  if (!rules.length) throw new Error(`No rules for boss ${bosses.join(", ")}`);
  const [one, two] = rules;
  const turns = bossTurnStages(!!two, level).map((stage, i) => ({ rules: two && i % 2 === 1 ? two : one, stage }));
  const turn = clamp(Math.floor(atBoss ?? 0) || 0, 0, turns.length - 1);
  // A retry skips the tricks of the current boss and every boss already met.
  const shown = atBoss === undefined ? [] : turns.slice(0, turn + 1).map((entry) => entry.rules.id);
  return { turns, turn, mode: "demo", rules: one, now: null, used: false, act: 0, need: 1, hits: 1, shown, onlyArrive: false, swapT: 0, queue: [], part: "", mem: [] };
}

function hitsFor(sea: Sea, rules: BossRules, stage: number): number {
  const mixed = sea.setup.bosses.length > 1;
  // After repeat losses, one fewer good hit in a long last turn makes the next try shorter.
  const shorter = gentle(sea.setup) >= 0.6 && stage === 2 && rules.id !== "walrus";
  return Math.max(3, Math.round(rules.hits[stage] * (mixed ? SHARED : 1)) - Number(shorter));
}

/** The attacks of this stage. Two orders exist, and each turn of each seed has one of them. */
const actsOf = (sea: Sea, fight: Fight): readonly Act[] =>
  ((sea.setup.seed + fight.turn) % 2 ? fight.rules.stages : fight.rules.other)[fight.turns[fight.turn].stage];

/** Signs and open parts last longer with quiet help. After missed chances the boss waits longer too. */
function longOf(sea: Sea, boss: Boss, act: Act): number {
  const help = gentle(sea.setup), extra = (act.helpLong ?? 0) * help;
  if (act.tell) return act.long * (1 + HELP.signs * help) + extra;
  if (act.open) return act.long * (1 + HELP.opens * help) * (boss.missed! >= CALLS_FROM ? WAITS : 1) + extra;
  return act.long + extra;
}

function begin(sea: Sea, fight: Fight, boss: Boss, act: Act): void {
  // Counted when the chance ends, before the next act is reported.
  if (fight.mode === "stage" && (fight.now?.chance || fight.now?.open) && !fight.used) boss.missed! += 1;
  fight.now = act;
  fight.used = false;
  boss.act = act.name;
  boss.actT = 0;
  boss.actLong = longOf(sea, boss, act);
  boss.tell = act.tell ?? false;
  emit(sea, { type: "bossAct", boss: boss.id, act: act.name, tell: boss.tell });
  fight.rules.enter(boss, sea, act.name);
}

/** Plays a list of acts. True when the last one is over and it does not repeat. */
function play(sea: Sea, fight: Fight, boss: Boss, acts: readonly Act[], repeat: boolean): boolean {
  if (boss.actT < boss.actLong) return false;
  // Nearly done: no more long rounds, but only for who hits.
  const last = fight.turn === fight.turns.length - 1 && fight.need <= Math.ceil(fight.hits * NEARLY);
  if (fight.mode === "stage" && last && fight.now?.open && fight.used) fight.queue.unshift(...fight.rules.again);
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
  sea.fight!.used = true;
  endAct(boss);
}

/** Counts a good hit. Bubbles get here by themselves, rocks and rockets are reported by the boss file. */
export function strike(boss: Boss, sea: Sea, part: string, x: number, y: number, z: number, damage = true): void {
  const fight = sea.fight!;
  boss.hurtT = 0;
  boss.missed = 0;
  fight.used = true;
  if (damage && fight.mode === "stage") fight.need -= 1;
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
  boss.missed = 0;
  boss.left = leftOf(fight);
  sea.boss = boss;
  emit(sea, { type: "bossIntro", boss: boss.id });
  const [come] = rules.demo;
  begin(sea, fight, boss, fight.onlyArrive ? { ...come, long: Math.min(come.long, COMES) } : come);
}

function startStage(sea: Sea, fight: Fight, boss: Boss): void {
  const { rules, stage } = fight.turns[fight.turn];
  fight.mode = "stage";
  fight.act = 0;
  fight.need = fight.hits = hitsFor(sea, rules, stage);
  boss.stage = stage;
  boss.missed = 0;
  fight.now = null;
  begin(sea, fight, boss, actsOf(sea, fight)[0]);
}

function leftOf(fight: Fight): number {
  // The turn has already advanced while the previous boss is still diving away.
  const part = fight.mode === "stage" ? Math.max(0, fight.need) / fight.hits : fight.mode === "demo" || fight.mode === "swap" ? 1 : 0;
  return Math.max(0, fight.turns.length - fight.turn - 1 + part) / fight.turns.length;
}

function stageBeaten(sea: Sea, fight: Fight, boss: Boss): void {
  sea.money += PAY.stage;
  for (const shot of sea.bubbles) if (shot.foe) shot.age = Infinity;
  fight.mode = "dizzy";
  fight.queue.length = 0;
  boss.left = leftOf(fight);
  emit(sea, { type: "bossStage", boss: boss.id });
  begin(sea, fight, boss, { name: "dizzy", long: fight.rules.stageRest ?? DIZZY });
}

/** One step of the fight. Says when the intro is over and when the boss has left. */
export function stepFight(sea: Sea, fight: Fight, boss: Boss, dt: number): "" | "ready" | "beaten" | "left" {
  // The loss screen is shown after the last hit. In-flight bubbles must not advance its checkpoint.
  if (sea.phase === "lost") return "";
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
    else play(sea, fight, boss, actsOf(sea, fight), true);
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

/** Asks the boss about a bubble. Empty when it flies on. */
export function bossTakes(sea: Sea, shot: Shot): "" | "good" | "wasted" {
  const { boss, fight } = sea;
  if (!boss || !fight || (fight.mode !== "stage" && fight.mode !== "demo")) return "";
  const what = fight.rules.bubble(boss, sea, shot);
  if (what === "miss") return "";
  const { x, y, z } = shot;
  if (what === "hit") strike(boss, sea, fight.part, x, y, z);
  else if (what === "bounce") {
    emit(sea, { type: "bounce", x, y, z });
    if (shot.mine) sea.me.breath = Math.max(0, sea.me.breath - BUBBLE.armor);
  }
  return what === "bounce" ? "wasted" : "good";
}

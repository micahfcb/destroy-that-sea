/**
 * What a player does against each boss after seeing its trick once. Only from the picture of a moment ago.
 * How often a player remembers to do it is up to the player (`learns` in index.ts).
 */
import type { BossId } from "../../contract.ts";
import { SPACE } from "../bosses/gummywhale.ts";
import { LANE, LOCKS } from "../bosses/eel.ts";
import { ARM_WINDOW, BAND } from "../bosses/octopus.ts";
import { GAP } from "../bosses/roboshark.ts";
import { CHARGE } from "../bosses/walrus.ts";
import { BUBBLE } from "../rules.ts";
import type { Picture, Seen } from "./sight.ts";

export type Wish = {
  x: number; y: number; strong: number;
  /** yes: shoot when in line. no: save the breath. free: as always. */
  shoot: "yes" | "no" | "free";
  /** It knows that this place is safe, whatever comes. */
  safe: boolean;
  target?: Seen;
  part?: string;
};
type Me = { x: number; y: number; z: number; speed: number };

const none = null;

/** The puffer lines up visibly before rolling. Line up with the mouth while it takes a breath. */
function puffer(me: Me, p: Picture): Wish | null {
  const { boss } = p;
  if (boss.act === "gulp") return { x: boss.x, y: boss.y, strong: 5, shoot: "no", safe: true };
  if (boss.act !== "curl" || boss.actT < 0.45) return none;
  const room = 3.7;
  if (Math.hypot(me.x - boss.x, me.y - boss.y) > room) return { ...me, strong: 3, shoot: "no", safe: true };
  const side = me.x === boss.x ? (boss.x > 0 ? -1 : 1) : Math.sign(me.x - boss.x);
  const x = boss.x + side * room;
  return { x: Math.abs(x) <= 7.8 ? x : boss.x - side * room, y: me.y, strong: 6, shoot: "no", safe: true };
}

/** Be where an iceberg stands on the line of the charge. */
function walrus(me: Me, p: Picture): Wish | null {
  const { boss } = p;
  if (boss.act === "bellow") return { x: me.x, y: me.y, strong: 0, shoot: "no", safe: false };
  if (boss.act !== "chargeUp" && boss.act !== "charge") return none;
  const left = boss.act === "chargeUp" ? Math.max(0, boss.actLong - boss.actT) : 0;
  const gap = boss.z - p.meZ;
  let wish: Wish | null = null, least = Infinity;
  for (let i = 0; i < p.count; i++) {
    const berg = p.things[i];
    if (berg.skin !== "iceberg" || !berg.noticed) continue;
    const then = berg.z - p.meZ - me.speed * left;
    if (then < 7) continue;
    const part = (gap - then) / gap / (1 - me.speed / CHARGE);
    if (part < 0.2 || part > 1) continue;
    const x = boss.x + (berg.x - boss.x) / part;
    const y = berg.hy > 4 ? me.y : boss.y + ((berg.a === 1 ? -7.7 : -2.6) - boss.y) / part;
    const cost = Math.hypot(x - me.x, y - me.y);
    if (Math.abs(x) > 7.8 || cost > least) continue;
    least = cost;
    wish = { x, y: Math.max(-9.8, Math.min(-0.6, y)), strong: 6, shoot: "no", safe: true };
  }
  return wish;
}

/** Get in line with a rising arm and hold it. When there is no time left, leave the band that it will hit. */
function octopus(me: Me, p: Picture): Wish | null {
  const { boss } = p, { data } = boss;
  if (boss.act !== "armUp" && boss.act !== "armSwing") return boss.act === "inkUp" ? { ...me, strong: 0, shoot: "no", safe: false } : none;
  const slots = [4, 7].filter((at) => data[at] >= 0);
  if (!slots.length) return none;
  if (boss.act === "armUp" && boss.actT < ARM_WINDOW) {
    const arms = slots.map((at) => boss.parts[data[at] + 1]);
    const distance = (arm: (typeof arms)[number]) => Math.hypot(boss.x + arm.x - me.x, boss.y + arm.y - me.y);
    const arm = arms.length === 2 && distance(arms[1]) < distance(arms[0]) ? arms[1] : arms[0];
    return { x: boss.x + arm.x, y: boss.y + arm.y, strong: 5, shoot: "yes", safe: true, part: arm.name };
  }
  const dodge = avoidArms(me, data, slots);
  dodge.shoot = "free";
  return dodge;
}

function avoidArms(me: Me, data: number[], slots: number[]): Wish {
  let { x, y } = me;
  for (const at of slots) {
    const sweep = data[at + 1] === 1, place = data[at + 2], room = BAND + 1.2;
    if (sweep && Math.abs(y - place) < room) y = place + (place < -5 ? room : -room);
    if (!sweep && Math.abs(x - place) < room) x = place + (place < me.x === Math.abs(place) < 5.4 ? room : -room);
  }
  if (Math.abs(x) > 7.8) x = -Math.sign(x) * 5;
  return { x, y, strong: 6, shoot: "no", safe: true };
}

/** Out of the glowing lane. Then up to the crack above the place where it stops. */
function eel(me: Me, p: Picture): Wish | null {
  const { boss } = p, { data } = boss;
  if (boss.act === "follow" || boss.act === "lunge") {
    if (boss.act === "follow" && boss.actT < LOCKS - 0.3) return none;
    const room = LANE + 1.3, x = data[0], y = data[1];
    if (Math.hypot(me.x - x, me.y - y) > room) return { x: me.x, y: me.y, strong: 1, shoot: "no", safe: true };
    const side = me.x === x ? (x > 0 ? -1 : 1) : Math.sign(me.x - x);
    return { x: Math.abs(x + side * room) > 7.9 ? x - side * room : x + side * room, y: me.y, strong: 6, shoot: "no", safe: true };
  }
  if (boss.act !== "weave" || data[8] < 0) return boss.act === "weave" ? { x: me.x, y: -1.4, strong: 3, shoot: "no", safe: true } : none;
  const crack = boss.parts[1 + data[8]];
  if (crack.state !== "open") return none;
  return { x: boss.x + crack.x, y: boss.y + crack.y - 0.3, strong: 5, shoot: "yes", safe: true };
}

/** Get a bubble around a blue rocket, leave the red ones alone. Into the gap between the beams. */
function roboshark(me: Me, p: Picture, now: number): Wish | null {
  const { boss } = p;
  if (boss.act === "scanUp" || boss.act === "beams") {
    return { x: boss.data[2], y: me.y, strong: Math.abs(boss.data[2] - me.x) < GAP * 0.5 ? 1 : 6, shoot: "no", safe: true };
  }
  if (boss.act !== "rocketFire" && boss.act !== "lockOn") return none;
  const elapsed = now - p.time;
  let first: Seen | null = null, nearest = Infinity;
  for (let i = 0; i < p.count; i++) {
    const s = p.things[i], ahead = s.z + s.vz * elapsed - me.z;
    if (s.noticed && s.skin === "rocket" && ahead > 7 && ahead < nearest) [first, nearest] = [s, ahead];
  }
  if (!first) return { x: me.x, y: me.y, strong: 0, shoot: "no", safe: true };
  const time = elapsed + nearest / (BUBBLE.speed + me.speed - first.vz);
  const x = first.x + first.vx * time, y = first.y + first.vy * time;
  for (let i = 0; i < p.count; i++) {
    const s = p.things[i];
    if (s.skin === "bomb" && s.z + s.vz * elapsed > me.z && s.z + s.vz * time < first.z + first.vz * time + 2
      && Math.hypot(s.x + s.vx * time - x, s.y + s.vy * time - y) < 1.5) return none;
  }
  return { x, y, strong: 5, shoot: "yes", safe: true, target: first };
}

/** Stay in line with the heart, and shoot only when it opens. Between the soft walls before they close. */
function gummywhale(me: Me, p: Picture): Wish | null {
  const { boss } = p;
  if (boss.act === "pressUp" || boss.act === "belly") {
    return { x: me.x, y: boss.data[3], strong: Math.abs(boss.data[3] - me.y) < SPACE * 0.5 ? 1 : 6, shoot: "no", safe: true };
  }
  if (boss.act !== "heart") return { x: me.x, y: me.y, strong: 0, shoot: "no", safe: false };
  return { x: boss.x + boss.vx * 0.5, y: boss.y + boss.vy * 0.5, strong: 3, shoot: boss.data[2] > 0.3 && boss.actT > 0.6 ? "yes" : "no", safe: true };
}

/** A visible warning still makes sense when the learned way to attack did not come to mind. */
export function readWarning(me: Me, p: Picture, now: number): Wish | null {
  const { boss } = p;
  if (boss.id === "eel" && (boss.act === "follow" || boss.act === "lunge")) return eel(me, p);
  if (boss.id === "roboshark" && (boss.act === "scanUp" || boss.act === "beams")) return roboshark(me, p, now);
  if (boss.id === "gummywhale" && (boss.act === "pressUp" || boss.act === "belly")) return gummywhale(me, p);
  if (boss.id === "octopus" && (boss.act === "armSwing" || (boss.act === "armUp" && boss.actT > 1.5))) {
    return avoidArms(me, boss.data, [4, 7].filter((slot) => boss.data[slot] >= 0));
  }
  return null;
}

/** Warnings that explain themselves: who does not think of them at once still notices most of the time. */
export const PLAIN: ReadonlySet<string> = new Set(["follow", "scanUp", "pressUp"]);

export const FOES: Partial<Record<BossId, (me: Me, p: Picture, now: number) => Wish | null>> = { puffer, walrus, octopus, eel, roboshark, gummywhale };

/**
 * Lightning eel. It chases the swimmer through a tunnel and shoots past from behind, along one lane. Its glow on the
 * walls ahead shows the lane. Then it swims ahead and stops under one crack in the roof after the other.
 * A bubble at the crack above it brings the rocks down, and its head is open for a moment.
 *
 * Acts: arrive, follow (tell: it is behind the swimmer, the lane glows), lunge (attack: it shoots through the lane from behind
 * to the front), weave (it stops under the cracks), rockFall (rocks fell on it), stunned (open), glowUp (tell), sparks (attack),
 * hide (into a side hole, harmless), dizzy, leave.
 * data: 0 and 1 the lane, x and y. 2 how bright the lane glows 0 to 1. 3 is 1 when the lane stays where it is. 4 tunnel around
 * the swimmer 0 to 1. 5, 6, 7 the three cracks: 0 whole, then seconds since it broke (the rocks land after FALL).
 * 8 the crack a bubble can reach in time, or -1 when there is no target.
 * Parts: "head" (open while stunned), "crack0" to "crack2" (one open when a shot can count, gone when broken).
 * Thrown things have the skin "spark". Behind the swimmer boss.z is smaller than the swimmer's z.
 */
import type { Boss } from "../../contract.ts";
import { endAct, interrupt, strike } from "../boss.ts";
import { throwAt } from "../bubbles.ts";
import { clamp, ease } from "../maths.ts";
import { BUBBLE, gentle } from "../rules.ts";
import type { Sea } from "../state.ts";
import { hold, turnTo } from "./moves.ts";
import type { Act, BossRules } from "./types.ts";

const AHEAD = 18;
const BEHIND = -9;
const HEAD = 1.35;
export const LANE = 1.25;
/** Seconds in which the lane follows the swimmer. */
export const LOCKS = 0.65;
const CRACK_X = [-5, 0, 5];
const CRACK_Y = -0.9;
/** Seconds from the bubble at the crack to the rocks on the eel. */
const FALL = 0.35;
/** Allow the full distance to the roof so the cue closes before a new shot would arrive too late. */
const SHOT_FLIGHT = AHEAD / BUBBLE.speed;
/** It stops this long under a crack, for each stage, and needs this long to the next one. */
const STOPS = [3.2, 3.1, 3];
const WAY = 0.55;
const MOST_HITS = 3;
const FLIGHT = 2.15;
const CRACK_ORDER = [0, 1, 2, 1];

const follow: Act = { name: "follow", long: 2.95, tell: true, helpLong: 0.65 };
const lunge: Act = { name: "lunge", long: 0.8, attack: true };
const weave: Act = { name: "weave", long: 10, chance: true };
const hide: Act = { name: "hide", long: 0.9 };
const fallen: Act[] = [{ name: "rockFall", long: 0.6 }, { name: "stunned", long: 3.15, open: true }, hide];
const sparks: Act[] = [{ name: "glowUp", long: 1.65, tell: true }, { name: "sparks", long: 2.3, attack: true, helpLong: 1.05 }];

const stages: Act[][] = [
  [follow, lunge, weave, hide],
  [follow, lunge, ...sparks, weave, hide],
  // It comes sooner, and it stops for a shorter time.
  [{ ...follow, long: 2.7 }, lunge, ...sparks, weave, hide],
];

const other: Act[][] = [
  stages[0],
  [...sparks, follow, lunge, weave, hide],
  [...sparks, { ...follow, long: 2.7 }, lunge, weave, hide],
];

/** A net of sparks through the whole water with the swimmer in one of its windows. Who stays calm is safe, who always moves runs into it. */
const NET = [-3, -2, -1, 0, 1, 2, 3].flatMap((i) => [-3, -2, -1, 0, 1, 2, 3].map((j) => [i * 2.4, j * 2.4])).filter(([x, y]) => x || y);

/** A ring with a ball in the middle, where the swimmer must move, and the net, where it is best to stay, take turns. */
function throwSparks(boss: Boss, sea: Sea): void {
  const { me } = sea, turn = (boss.data[9] += 1), count = 4 + boss.stage;
  const ring = Array.from({ length: count }, (_, i) => (i / count) * Math.PI * 2 + turn).map((a) => [2.8 * Math.cos(a), 2.8 * Math.sin(a)]);
  for (const [dx, dy] of turn % 2 ? NET : [[0, 0], ...ring]) {
    const x = me.x + dx, y = me.y + dy;
    if (Math.abs(x) < 9 && y > -11 && y < 0.5) throwAt(sea, "spark", boss.x, boss.y, boss.z - 1, 0.45, x, y, FLIGHT + 1.05 * gentle(sea.setup));
  }
}

/** The crack above the eel, if it can still drop rocks in this weave. */
function crackUnder(boss: Boss, time: number): number {
  const stop = STOPS[boss.stage], beat = stop + WAY, step = Math.floor(time / beat);
  const rest = time - step * beat;
  if (rest < 0.35 || rest >= stop || time + FALL >= boss.actLong) return -1;
  return CRACK_ORDER[(step + boss.data[10]) % CRACK_ORDER.length];
}

/** Its way from crack to crack: stop, go on, stop. Stay under a crack once the rocks start falling. */
function weaveOn(boss: Boss, sea: Sea, dt: number): void {
  const { actT, data, stage } = boss;
  const falling = CRACK_X.findIndex((_, i) => data[5 + i] > 0 && data[5 + i] < FALL);
  const step = Math.floor(actT / (STOPS[stage] + WAY));
  const next = CRACK_ORDER[(step + data[10]) % CRACK_ORDER.length];
  const target = crackUnder(boss, actT);
  data[8] = falling < 0 && target >= 0 && target === crackUnder(boss, actT + SHOT_FLIGHT) ? target : -1;
  hold(boss, sea, CRACK_X[falling < 0 ? next : falling], -4.6 + 0.5 * Math.sin(actT * 5), AHEAD, 4.5, dt);
}

/** Rocks from broken cracks land on whatever is below. */
function rocks(boss: Boss, sea: Sea, dt: number): void {
  const { data } = boss;
  for (let i = 0; i < 3; i++) {
    if (data[5 + i] <= 0) continue;
    const before = data[5 + i];
    data[5 + i] += dt;
    if (before >= FALL || data[5 + i] < FALL || boss.act !== "weave") continue;
    if (Math.abs(boss.x - CRACK_X[i]) > 2.1) continue;
    strike(boss, sea, `crack${i}`, boss.x, boss.y, boss.z);
    interrupt(boss, sea, fallen);
  }
}

export const eel: BossRules = {
  id: "eel",
  // It shoots past beside the swimmer, then a crack breaks above it by itself.
  demo: [{ name: "arrive", long: 2.4 }, follow, lunge, { ...weave, long: 2.4 }, hide],
  stages, other,
  again: [{ name: "stunned", long: 2.2, open: true }],
  hits: [3, 4, 6],
  leave: [{ name: "leave", long: 3.4 }],

  create: (sea) => ({
    id: "eel",
    x: 6, y: -9, z: sea.me.z + 44, vx: 0, vy: 0, vz: sea.me.speed,
    yaw: 0, pitch: 0, stage: 0, left: 1, act: "arrive", actT: 0, actLong: 0, tell: false, hurtT: 99,
    parts: [
      { name: "head", x: 0, y: 0, z: 0, r: HEAD, state: "shut", left: 1 },
      ...CRACK_X.map((x, i) => ({ name: `crack${i}`, x, y: 0, z: 0, r: 1.35, state: "shut" as const, left: 1 })),
    ],
    // 9 counts the throws, 10 the first crack of its way, 11 the hits while it is stunned.
    data: [0, -5, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0],
  }),

  enter(boss, sea, act) {
    const { me } = sea, { data } = boss;
    if (act === "follow") {
      boss.x = clamp(me.x, -7, 7);
      boss.y = me.y;
      boss.z = me.z + BEHIND;
      data[3] = 0;
    }
    if (act === "lunge") {
      boss.vx = boss.vy = 0;
      boss.vz = me.speed + 40;
    }
    if (act === "weave") {
      data[5] = data[6] = data[7] = 0;
      data[10] = (data[10] + 1) % 4;
    }
    if (act === "stunned") data[11] = 0;
    if (act === "sparks") throwSparks(boss, sea);
  },

  step(boss, sea, dt) {
    const { me } = sea, { act, data } = boss;
    const t = boss.actT, demo = sea.fight?.mode === "demo";
    let glow = 0, yaw = 0, pitch = 0;
    if (act === "arrive") hold(boss, sea, 5 * Math.cos(t * 2.2), -5 + 2 * Math.sin(t * 2.2), AHEAD + 4, 2.4, dt);
    else if (act === "follow") {
      glow = Math.min(1, t / 0.5);
      if (t < LOCKS) {
        data[0] = demo ? (me.x > 0 ? me.x - 4.5 : me.x + 4.5) : me.x;
        data[1] = clamp(me.y, -8.8, -1.4);
      } else data[3] = 1;
      hold(boss, sea, data[0], data[1], BEHIND, 8, dt);
      yaw = Math.PI;
    } else if (act === "lunge") {
      glow = 1;
      boss.x += (data[0] - boss.x) * ease(20, dt);
      boss.y += (data[1] - boss.y) * ease(20, dt);
      if (boss.z > me.z + AHEAD + 4) boss.vz = me.speed;
      yaw = Math.PI;
    } else if (act === "weave") {
      weaveOn(boss, sea, dt);
      yaw = Math.PI + boss.vx! * 0.12;
      if (demo && t > 1 && data[8] >= 0 && data[5 + data[8]] === 0) data[5 + data[8]] = dt;
    } else if (act === "rockFall" || act === "stunned" || act === "dizzy") {
      const wide = [1.2, 2.4, 3.2][boss.stage];
      hold(boss, sea, clamp(boss.x * 0.97, -4, 4) + wide * dt * 60 * 0.03 * Math.sin(t * 2.4), -4.8, AHEAD - 2, 1.6, dt);
      yaw = Math.sin(t * 7) * 0.35;
    } else if (act === "glowUp" || act === "sparks") {
      hold(boss, sea, 2.5 * Math.sin(t * 2), -4.8, AHEAD + 1, 2, dt);
    } else if (act === "hide") {
      hold(boss, sea, boss.x < 0 ? -11 : 11, -6, AHEAD - 4, 3, dt);
      yaw = boss.x < 0 ? -1.5 : 1.5;
    } else if (act === "leave") {
      // It loops the loop and is gone like a flash.
      hold(boss, sea, 4 * Math.sin(t * 4), -4.8 + 3 * Math.cos(t * 4), AHEAD + t * t * t * 5, 4, dt);
      yaw = Math.PI;
      pitch = t * 4;
    }
    rocks(boss, sea, dt);
    data[2] += (glow - data[2]) * ease(8, dt);
    data[4] += ((act === "leave" ? 0 : 1) - data[4]) * ease(1.6, dt);
    if (act !== "follow" && act !== "lunge") data[3] = 0;
    turnTo(boss, yaw, pitch, act === "leave" ? 20 : 7, dt);
    const head = boss.parts[0];
    head.state = act === "stunned" ? "open" : "shut";
    head.left = boss.left;
    for (let i = 0; i < 3; i++) {
      const crack = boss.parts[i + 1];
      crack.x = CRACK_X[i] - boss.x;
      crack.y = CRACK_Y - boss.y;
      crack.z = me.z + AHEAD - boss.z;
      crack.state = data[5 + i] > 0 ? "gone" : act === "weave" && data[8] === i ? "open" : "shut";
    }
  },

  bubble(boss, sea, shot) {
    if (boss.act === "weave" && sea.fight!.mode === "stage") {
      const i = crackUnder(boss, boss.actT);
      if (i >= 0 && !boss.data[5 + i] && Math.abs(boss.x - CRACK_X[i]) < 2.1) {
        const crack = boss.parts[i + 1];
        if (Math.abs(shot.z - boss.z - crack.z) <= 0.9 && Math.hypot(shot.x - CRACK_X[i], shot.y - CRACK_Y) <= crack.r + shot.r) {
          boss.data[5 + i] = 1e-3;
          return "eaten";
        }
      }
    }
    const { act } = boss;
    if (act === "follow" || act === "lunge" || act === "hide") return "miss";
    if (Math.abs(shot.z - boss.z) > HEAD + 0.3 || Math.hypot(shot.x - boss.x, shot.y - boss.y) > HEAD + shot.r * 0.8) return "miss";
    if (act !== "stunned") return "bounce";
    sea.fight!.part = "head";
    boss.data[11] += 1;
    if (boss.data[11] >= MOST_HITS && sea.fight!.mode === "stage") endAct(boss);
    return "hit";
  },

  touches(boss, sea) {
    if (boss.act !== "lunge") return false;
    const { me } = sea;
    return Math.abs(me.z - boss.z) < 2.2 && Math.hypot(me.x - boss.x, me.y - boss.y) < LANE + 0.35;
  },
};

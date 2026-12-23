/**
 * Robot shark. Bubbles slide off its steel. It fires blue rockets, and a bubble around a rocket turns it back at the shark.
 * Enough of them, and its power runs over: the core is open. Red bombs fly between the rockets. A bubble makes them burst.
 *
 * Acts: arrive, idle, lockOn (tell), rocketFire (attack: a row of rockets and bombs, always the same order in a stage),
 * scanUp (tell: two beams show the gap that stays free), beams (attack: light everywhere but in the gap), overload (open), back, dizzy, leave.
 * data: 0 power that is too much 0 to 1 (rockets that came back / needed), 1 core open 0 to 1, 2 x of the gap, 3 beams 0 to 1
 * (0 to 0.4 as a sign, 1 on), 4 jaw 0 to 1.
 * Parts: "hull" (shut), "core" (open only in overload).
 * Thrown things: "rocket" (catch it), "bomb" (leave it alone), "spark" (from a bomb), "rocketBack" (foe is false: it flies back).
 */
import type { Boss } from "../../contract.ts";
import { sparksFrom } from "../animals/species.ts";
import { endAct, interrupt } from "../boss.ts";
import { throwAt } from "../bubbles.ts";
import { clamp, ease } from "../maths.ts";
import { BODY, BUBBLE, gentle } from "../rules.ts";
import type { Sea } from "../state.ts";
import { hold, turnTo } from "./moves.ts";
import type { Act, BossRules } from "./types.ts";

const AHEAD = 24;
const SIZE = 1.6;
export const GAP = 1.65;
const BOMB_FLIGHT = 1.95;
const ROCKET_FLIGHT = 2.4;
const ROCKET_HELP = 0.55;
const CORE_LANE = [0, 3, 5];
const CORE_SWAY = [0.28, 0.56, 0.76];
const EVERY = 0.75;
const NEEDS = [2, 2, 2];
const MOST_HITS = 4;
/** What it fires in each stage. r is a rocket, b a bomb. */
const ROWS = ["rbr", "rrbr", "brrbr"];

const lockOn: Act = { name: "lockOn", long: 1.5, tell: true };
const fire = (stage: number): Act => ({ name: "rocketFire", long: ROWS[stage].length * EVERY + 1.95, attack: true, chance: true });
const beams: Act[] = [{ name: "scanUp", long: 2.1, tell: true }, { name: "beams", long: 0.8, attack: true }];
const idle: Act = { name: "idle", long: 0.4 };
const open: Act[] = [{ name: "overload", long: 3.4, open: true }, { name: "back", long: 0.8 }];

const stages: Act[][] = [
  [idle, lockOn, fire(0)],
  [idle, lockOn, fire(1), ...beams],
  [idle, lockOn, fire(2), ...beams],
];

const other: Act[][] = [
  stages[0],
  [idle, ...beams, lockOn, fire(1)],
  [idle, ...beams, lockOn, fire(2)],
];

function launch(boss: Boss, sea: Sea, i: number): void {
  const { me } = sea;
  const demo = sea.fight!.mode === "demo", kind = demo ? "r" : ROWS[boss.stage][i];
  const side = (i + boss.data[5]) % 2 ? 1 : -1;
  // A rocket flies past close by, a bomb comes right at the swimmer.
  const x = demo ? (me.x > 0 ? me.x - 4 : me.x + 4) : kind === "b" ? me.x : clamp(me.x + side * 2, -8, 8);
  const flight = kind === "b" ? BOMB_FLIGHT : ROCKET_FLIGHT + ROCKET_HELP * gentle(sea.setup);
  throwAt(sea, kind === "b" ? "bomb" : "rocket", boss.x + side * 1.8, boss.y + 0.4, boss.z - 1, 0.6, x, me.y, flight);
}

/** Rockets in a bubble look for the shark by themselves. */
function flyBack(boss: Boss, sea: Sea): void {
  for (const b of sea.bubbles) {
    if (b.skin !== "rocketBack") continue;
    const time = Math.max(0.12, (boss.z - b.z) / (b.vz - boss.vz!));
    b.vx = (boss.x - b.x) / time;
    b.vy = (boss.y - b.y) / time;
  }
}

export const roboshark: BossRules = {
  id: "roboshark",
  // One rocket flies wide, turns around by itself and hits it.
  demo: [{ name: "arrive", long: 2.4 }, lockOn, { name: "rocketFire", long: 3, attack: true }, { name: "overload", long: 1.6 }, { name: "back", long: 0.8 }],
  stages, other,
  again: [{ name: "overload", long: 2.4, open: true }],
  hits: [3, 4, 5],
  leave: [{ name: "leave", long: 3.4 }],

  create: (sea) => ({
    id: "roboshark",
    x: 0, y: -14, z: sea.me.z + 40, vx: 0, vy: 0, vz: sea.me.speed,
    yaw: 0, pitch: 0, stage: 0, left: 1, act: "arrive", actT: 0, actLong: 0, tell: false, hurtT: 99,
    parts: [
      { name: "hull", x: 0, y: 0, z: 0, r: SIZE, state: "shut", left: 1 },
      { name: "core", x: 0, y: 0, z: -0.6, r: 1.4, state: "shut", left: 1 },
    ],
    // 5 counts the rows, 6 the rockets of this row, 7 the rockets that came back, 8 the hits at the core, 9 the core's side.
    data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  }),

  enter(boss, sea, act) {
    const { data } = boss, { me } = sea;
    if (act === "rocketFire") {
      data[5] += 1;
      data[6] = 0;
    }
    // The gap is never where the swimmer is, and never farther away than one quick move.
    if (act === "scanUp") data[2] = clamp(me.x + (me.x > 0 ? -1 : 1) * (3 + (sea.fight!.need % 3)), -6, 6);
    if (act === "overload") {
      data[9] = me.x > 0 ? -1 : 1;
      data[8] = 0;
      // Nothing it threw may still hit while the core is open.
      for (const b of sea.bubbles) if (b.foe) b.age = Infinity;
    }
    if (act === "back" || act === "dizzy") data[7] = 0;
  },

  step(boss, sea, dt) {
    const { me } = sea, { act, data } = boss;
    const t = boss.actT;
    let core = 0, jaw = 0, light = 0, yaw = Math.atan2(me.x - boss.x, 20), pitch = 0;
    if (act === "arrive") hold(boss, sea, 0, -4.8, AHEAD, 1.8, dt);
    else if (act === "overload" || act === "dizzy") {
      core = act === "overload" ? 1 : 0.4;
      const x = CORE_LANE[boss.stage] * data[9] + CORE_SWAY[boss.stage] * Math.sin(t * 1.5);
      hold(boss, sea, x, -4.8 + 0.6 * Math.sin(t * 2.3), AHEAD - 6, 1.8, dt);
      yaw = 0.5 * Math.sign(Math.sin(t * 11)) * 0.5;
    } else if (act === "leave") {
      // One fin still works, so it leaves in a spiral.
      hold(boss, sea, 4 * Math.cos(t * 3.5), -4.8 + 3 * Math.sin(t * 3.5), AHEAD + t * t * 6, 3.5, dt);
      yaw = t * 6;
      pitch = Math.sin(t * 6) * 0.6;
    } else hold(boss, sea, act === "lockOn" ? me.x * 0.7 : 3 * Math.sin(sea.time * 0.9), clamp(me.y, -7, -3.2), AHEAD, 1.8, dt);
    if (act === "lockOn") jaw = Math.min(1, t);
    if (act === "rocketFire") {
      jaw = 1;
      const count = sea.fight?.mode === "demo" ? 1 : ROWS[boss.stage].length;
      if (data[6] < count && t >= data[6] * EVERY) launch(boss, sea, data[6]++);
      if (sea.fight?.mode === "demo") for (const b of sea.bubbles) if (b.skin === "rocket" && b.age > 1) turnBack(b, sea);
    }
    if (act === "scanUp") light = 0.4 * Math.min(1, t * 2);
    if (act === "beams") light = 1;
    flyBack(boss, sea);
    data[0] += (Math.min(1, data[7] / NEEDS[boss.stage]) - data[0]) * ease(6, dt);
    data[1] += (core - data[1]) * ease(8, dt);
    data[3] += (light - data[3]) * ease(18, dt);
    data[4] += (jaw - data[4]) * ease(6, dt);
    turnTo(boss, yaw, pitch, act === "leave" ? 25 : 7, dt);
    const [hull, heart] = boss.parts;
    heart.state = act === "overload" ? "open" : "shut";
    hull.left = 1 - data[0];
    heart.left = boss.left;
  },

  returned(_boss, sea, thrown, shot) {
    if (thrown.skin === "rocket") {
      turnBack(thrown, sea);
      return true;
    }
    if (thrown.skin !== "bomb") return false;
    thrown.age = Infinity;
    sparksFrom(sea, shot.x, shot.y, shot.z);
    return true;
  },

  bubble(boss, sea, shot) {
    const { data, act } = boss;
    const fight = sea.fight!, back = shot.skin === "rocketBack";
    if (Math.abs(shot.z - boss.z) > SIZE + 0.4 || Math.hypot(shot.x - boss.x, shot.y - boss.y) > SIZE + shot.r * (back ? 1.5 : 0.6)) return "miss";
    if (back) {
      fight.part = "rocket";
      data[7] += 1;
      if (act !== "overload" && data[7] >= (fight.mode === "demo" ? 1 : NEEDS[boss.stage])) fight.mode === "demo" ? endAct(boss) : interrupt(boss, sea, open);
      return "hit";
    }
    if (act !== "overload") return "bounce";
    fight.part = "core";
    data[8] += 1;
    if (data[8] >= MOST_HITS && fight.mode === "stage") endAct(boss);
    return "hit";
  },

  touches(boss, sea) {
    return boss.act === "beams" && boss.actT > 0.15 && Math.abs(sea.me.x - boss.data[2]) > GAP + 0.35 - BODY.x * 0.5;
  },
};

function turnBack(rocket: Sea["bubbles"][number], sea: Sea): void {
  rocket.foe = false;
  rocket.skin = "rocketBack";
  rocket.age = 0;
  rocket.vz = sea.me.speed + BUBBLE.speed * 0.9;
}

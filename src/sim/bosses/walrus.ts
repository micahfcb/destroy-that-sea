/**
 * Walrus king. Its armor of ice takes no bubbles. It charges in a straight line at the place where the swimmer is.
 * Icebergs plunge into the water before each charge: stand so that one is on the line, and it breaks its armor there.
 * Then it lies on its back for a moment, and bubbles count.
 *
 * Acts: arrive, idle, chargeUp (tell: it turns to the swimmer and scrapes its tusks, the icebergs come), charge (attack),
 * iceCrash (it hit an iceberg), armorBreak (its armor falls off), tired (open), bellow (tell), icicles (attack: thrown ice),
 * back (harmless, it comes back from far ahead), dizzy, leave.
 * From stage 2 on it throws ice before or after the charge, and in stage 3 the icebergs are half as high, so the height counts too.
 * data: 0 armor 0 to 1, 1 charge pose 0 to 1, 2 belly up 0 to 1, 3 how well an iceberg stands on the line of the charge now: 0 or 1.
 * Parts: "armor" (shut, gone while it is tired), "belly" (open only while it is tired).
 * It sends hazards with the skin "iceberg" (see cities/ice.ts), and thrown things with the skin "icicle".
 */
import type { Boss } from "../../contract.ts";
import { touches } from "../bodies.ts";
import { endAct, interrupt } from "../boss.ts";
import { throwAt } from "../bubbles.ts";
import { clamp, ease } from "../maths.ts";
import { gentle } from "../rules.ts";
import type { Critter, Mover, Sea } from "../state.ts";
import { send } from "../things.ts";
import { hold, turnTo } from "./moves.ts";
import type { Act, BossRules } from "./types.ts";

const AHEAD = 23;
const SIZE = 1.7;
/** How fast the gap closes in a charge, in m/s. */
export const CHARGE = 22;
const CHARGE_UP = 2.35;
/** Metres between the swimmer and the icebergs when the charge begins. */
const BERG_AT = 16.5;
/** After this many good hits it is on its feet again, so each stage needs its trick at least twice. */
const MOST_HITS = 4;
const FLIGHT = 1.95;
const BELLY_LANE = [0, 4.7, 6.8];
const BELLY_SWAY = [0.3, 0.6, 0.8];
/** Seconds in which a charge still turns with the swimmer, for each stage. */
const TURNS = [0.1, 0.3, 0.4];

const chargeUp: Act = { name: "chargeUp", long: CHARGE_UP, tell: true };
const charge: Act = { name: "charge", long: 1.35, attack: true, chance: true };
const back: Act = { name: "back", long: 0.95 };
const crash: Act[] = [{ name: "iceCrash", long: 0.7 }, { name: "armorBreak", long: 0.6 }, { name: "tired", long: 3.65, open: true, helpLong: 0.5 }];
const icicles: Act[] = [{ name: "bellow", long: 1.7, tell: true }, { name: "icicles", long: 1.7, attack: true }];

const stages: Act[][] = [
  [{ name: "idle", long: 0.5 }, chargeUp, charge, back],
  [{ name: "idle", long: 0.4 }, ...icicles, chargeUp, charge, back],
  [{ name: "idle", long: 0.3 }, chargeUp, charge, back, ...icicles],
];

const other: Act[][] = [
  stages[0],
  [{ name: "idle", long: 0.4 }, chargeUp, charge, back, ...icicles],
  [{ name: "idle", long: 0.3 }, ...icicles, chargeUp, charge, back],
];

/** They plunge in from above, or rise from the floor, and stop at the height `aimY`. */
const plunge: Mover = {
  step(c, _sea, dt) {
    if (c.age <= dt) {
      c.aimY = c.y;
      c.y += c.a === 1 ? -9 : 11;
    }
    c.vy = (c.aimY - c.y) * 5;
  },
};

/** The side from which it charges. */
const sideOf = (boss: Boss): number => boss.data[4];

function dropBergs(boss: Boss, sea: Sea): void {
  const side = sideOf(boss), z = sea.me.z + BERG_AT + sea.me.speed * boss.actLong;
  const half = boss.stage === 2 && sea.fight?.mode === "stage";
  [1.5, -2.2].forEach((x, i) => {
    const low = (i === 0) === (side > 0);
    const more = half ? { a: low ? 1 : 0, y: low ? -7.7 : -2.5, hy: 2.7 } : { a: 2, y: -5, hy: 5.4 };
    send(sea, "hazard", "iceberg", { x: x * side, z, hx: 1.15, hz: 1.2, mover: plunge, quiet: true, ...more });
  });
}

/** Does an iceberg stand on the line from the walrus to the swimmer? The picture can show it, and players learn to see it. */
function onLine(boss: Boss, sea: Sea): boolean {
  const { me } = sea;
  const gap = boss.z - me.z;
  return sea.things.some((c) => {
    if (c.skin !== "iceberg" || c.mood === "gone") return false;
    // Both come nearer while the charge runs.
    const left = boss.act === "chargeUp" ? boss.actLong - boss.actT : 0;
    const then = c.z - me.z - me.speed * left;
    const part = (gap - then) / gap / (1 - me.speed / CHARGE);
    if (then < 6 || part < 0 || part > 1) return false;
    return Math.abs(boss.x + (me.x - boss.x) * part - c.x) < c.hx + 0.4 && Math.abs(boss.y + (me.y - boss.y) * part - (c.aimY || c.y)) < c.hy + 0.4;
  });
}

function aim(boss: Boss, sea: Sea): void {
  const { me } = sea;
  const time = Math.max(0.5, (boss.z - me.z) / CHARGE);
  boss.vx = (me.x - boss.x) / time;
  boss.vy = (me.y - boss.y) / time;
  boss.vz = me.speed - CHARGE;
}

function throwIce(boss: Boss, sea: Sea): void {
  const { me } = sea;
  // A thick band through the place of the swimmer: across, then up and down, and slanted in the last stage.
  const throws = (boss.data[6] += 1);
  const turn = boss.stage === 2 ? (throws % 2 ? 0.7 : -0.7) : throws % 2 ? 0 : Math.PI / 2;
  const cos = Math.cos(turn), sin = Math.sin(turn);
  const long = boss.stage === 2 ? 2 : 1;
  const flight = FLIGHT + 0.9 * gentle(sea.setup);
  for (let i = -long; i <= long; i++) {
    for (const wide of [-0.55, 0.55]) {
      const x = me.x + cos * i * 2.2 - sin * wide, y = me.y + sin * i * 2.2 + cos * wide;
      if (Math.abs(x) < 9 && y > -11 && y < 0.6) throwAt(sea, "icicle", x * 0.6 + boss.x * 0.4, 1, boss.z - 2, 0.42, x, y, flight);
    }
  }
}

function hitIce(boss: Boss, sea: Sea): Critter | undefined {
  return sea.things.find((c) => c.skin === "iceberg" && c.mood !== "gone" && c.z > sea.me.z && touches(c, boss.x, boss.y, boss.z, 0.45, 0.45, SIZE));
}

export const walrus: BossRules = {
  id: "walrus",
  demo: [{ name: "arrive", long: 2.4 }, chargeUp, { ...charge, long: 1.2 }, back],
  stages, other,
  again: [{ name: "tired", long: 2.4, open: true }],
  hits: [4, 5, 5],
  leave: [{ name: "leave", long: 3.4 }],

  create: (sea) => ({
    id: "walrus",
    x: 0, y: -15, z: sea.me.z + 36, vx: 0, vy: 0, vz: sea.me.speed,
    yaw: 0, pitch: 0, stage: 0, left: 1, act: "arrive", actT: 0, actLong: 0, tell: false, hurtT: 99,
    parts: [
      { name: "armor", x: 0, y: 0, z: 0, r: SIZE, state: "shut", left: 1 },
      { name: "belly", x: 0, y: 0, z: 0, r: SIZE * 0.95, state: "shut", left: 1 },
    ],
    // 4 is the side it charges from, 5 counts the hits while it is tired, 6 the throws.
    data: [1, 0, 0, 0, 1, 0, 0],
  }),

  enter(boss, sea, act) {
    const { me } = sea;
    const { data } = boss;
    const demo = sea.fight?.mode === "demo";
    if (act === "chargeUp") {
      data[4] = me.x > 0 ? -1 : 1;
      dropBergs(boss, sea);
    }
    if (act === "charge") {
      aim(boss, sea);
      // In the demonstration it runs right into the first iceberg.
      const berg = demo ? sea.things.find((c) => c.skin === "iceberg" && c.x * sideOf(boss) > 0) : undefined;
      if (berg) {
        boss.vx = ((berg.x - boss.x) / (boss.z - berg.z)) * (CHARGE - me.speed);
        boss.vy = 0;
      }
    }
    if (act === "iceCrash" || act === "tired") data[5] = 0;
    if (act === "icicles") throwIce(boss, sea);
    if (act === "back" && boss.z < me.z + 8) {
      boss.x = clamp(-me.x, -4, 4);
      boss.y = -5;
      boss.z = me.z + 52;
      boss.vx = boss.vy = 0;
    }
  },

  step(boss, sea, dt) {
    const { me } = sea;
    const { act, data } = boss;
    const t = boss.actT;
    let armor = 1, pose = 0, belly = 0, yaw = Math.atan2(me.x - boss.x, Math.max(6, boss.z - me.z)), pitch = 0;
    if (act === "arrive") hold(boss, sea, 0, -4.8, AHEAD, 1.8, dt);
    else if (act === "idle" || act === "back" || act === "bellow" || act === "icicles") {
      hold(boss, sea, -4 * Math.sign(me.x || 1), clamp(me.y, -7, -3.5), AHEAD, act === "back" ? 2.6 : 1.8, dt);
      if (act === "bellow") pitch = -0.35 * Math.sin(Math.min(1, t) * Math.PI);
    } else if (act === "chargeUp") {
      pose = Math.min(1, t / 0.7);
      hold(boss, sea, sideOf(boss) * 5.4, clamp(me.y, -7.5, -2.5), AHEAD, 3, dt);
    } else if (act === "charge") {
      pose = 1;
      const keepsTurning = TURNS[boss.stage] * (1 - 0.65 * gentle(sea.setup));
      if (t < keepsTurning && sea.fight?.mode === "stage") aim(boss, sea);
      yaw = Math.atan2(boss.vx!, me.speed - boss.vz!);
      const berg = hitIce(boss, sea);
      if (berg) {
        // The crash breaks the other one too, or the right move would still cost a heart.
        for (const c of sea.things) {
          if (c.skin !== "iceberg" || c.mood === "gone") continue;
          c.mood = "gone";
          c.moodT = 0;
        }
        boss.vx = boss.vy = 0;
        interrupt(boss, sea, crash);
      }
    } else if (act === "iceCrash" || act === "armorBreak") {
      armor = act === "armorBreak" ? 0 : 0.6;
      belly = act === "armorBreak" ? 0.6 : 0;
      hold(boss, sea, boss.x, -4.8, AHEAD - 7, 1.5, dt);
      yaw = Math.sin(t * 14) * 0.4;
    } else if (act === "tired" || act === "dizzy") {
      armor = 0;
      belly = 1;
      // The swimmer must turn from the iceberg to line up with the exposed belly.
      const x = BELLY_LANE[boss.stage] * sideOf(boss) + BELLY_SWAY[boss.stage] * Math.sin(t * 1.3);
      hold(boss, sea, x, -4.8 + 0.7 * Math.sin(t * 2), AHEAD - 5, 1.6, dt);
      yaw = Math.sin(t * 2) * 0.3;
    } else if (act === "leave") {
      // It slides away on its belly, spinning like a coin.
      belly = 1;
      armor = 0;
      hold(boss, sea, 5 * Math.sin(t * 2), -3.5, AHEAD + t * t * 6, 3, dt);
      yaw = t * 7;
    }
    data[0] += (armor - data[0]) * ease(8, dt);
    data[1] += (pose - data[1]) * ease(8, dt);
    data[2] += (belly - data[2]) * ease(7, dt);
    data[3] = act === "chargeUp" && onLine(boss, sea) ? 1 : 0;
    turnTo(boss, yaw, pitch, act === "leave" ? 30 : 8, dt);
    const [shell, soft] = boss.parts;
    soft.state = act === "tired" ? "open" : "shut";
    shell.state = armor < 0.5 ? "gone" : "shut";
    shell.left = data[0];
    soft.left = boss.left;
  },

  bubble(boss, sea, shot) {
    if (boss.act === "charge" || boss.act === "back") return "miss";
    if (Math.abs(shot.z - boss.z) > SIZE + 0.4 || Math.hypot(shot.x - boss.x, shot.y - boss.y) > SIZE + shot.r * 0.7) return "miss";
    if (boss.act !== "tired") return "bounce";
    sea.fight!.part = "belly";
    boss.data[5] += 1;
    if (boss.data[5] >= MOST_HITS && sea.fight!.mode === "stage") endAct(boss);
    return "hit";
  },

  touches(boss, sea) {
    if (boss.act !== "charge") return false;
    const { me } = sea;
    return Math.hypot(me.x - boss.x, me.y - boss.y, me.z - boss.z) < SIZE * 0.9 + 0.35;
  },
};

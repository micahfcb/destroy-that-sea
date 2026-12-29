/**
 * Captain octopus. Its head is hard while its arms are free. An arm rises before it strikes, and then bubbles hold it.
 * When enough arms are held, it cannot guard its head: shoot. Then it tears itself free.
 *
 * Acts: arrive, idle, armUp (tell: one arm rises, in stage 3 two), armSwing (attack), armTrapped (a bubble holds the arm,
 * its blow does not come), held (open: enough arms are held), inkUp (tell), ink (attack: balls of ink), back (it shakes its arms free),
 * dizzy, leave.
 * A blow hits a whole band: from top to bottom at one x (slam), or from side to side at one y (sweep).
 * data: 0 arms held now, 1 arms needed to open the head, 2 ink around it 0 to 1, 3 the blow 0 to 1 (hits from 0.35 to 0.8).
 * Then for the first and the second arm that rises: 4 and 7 the arm (0 to 5, -1 none), 5 and 8 the kind (0 slam, 1 sweep),
 * 6 and 9 the place of the band (x for a slam, y for a sweep). It follows the swimmer for the first 1.3 s, then it stays.
 * Parts: "head", "arm0" to "arm5" (the tips. open while rising, trapped when held).
 * Thrown things have the skin "ink".
 */
import type { Boss, BossPart } from "../../contract.ts";
import { interrupt, strike } from "../boss.ts";
import { throwAt } from "../bubbles.ts";
import { clamp, ease } from "../maths.ts";
import { BODY, gentle } from "../rules.ts";
import type { Sea } from "../state.ts";
import { hold, turnTo } from "./moves.ts";
import type { Act, BossRules } from "./types.ts";

const AHEAD = 19;
const HEAD = 1.9;
const ARMS = 6;
const TIP = 1.1;
/** Half width of the band that a blow hits. */
export const BAND = 1.05;
/** Seconds in which the band follows the swimmer. */
const FOLLOWS = 0.75;
/** Give a shot time to arrive, then make the locked sweep the priority. */
export const ARM_WINDOW = 2.65;
const NEEDS = [1, 2, 2];
const FLIGHT = 2.70;
const HEAD_LANE = [2.8, 5.9, 6.7];
const HEAD_SWAY = [0.336, 0.672, 0.912];
/** Where the numbers of the two arms begin in data. */
const SLOTS = [4, 7];

const armUp: Act = { name: "armUp", long: 4.2, tell: true, chance: true, helpLong: 0.7 };
const quick: Act = { ...armUp, long: 3.95 };
const armSwing: Act = { name: "armSwing", long: 0.9, attack: true };
const trapped: Act = { name: "armTrapped", long: 0.45 };
const held: Act = { name: "held", long: 4.85, open: true };
const back: Act = { name: "back", long: 0.8 };
const ink: Act[] = [{ name: "inkUp", long: 1.7, tell: true }, { name: "ink", long: 2.55, attack: true, helpLong: 1.15 }];
const idle = (long: number): Act => ({ name: "idle", long });

const stages: Act[][] = [
  [idle(0.4), armUp, armSwing],
  [idle(0.3), quick, armSwing, ...ink, quick, armSwing],
  [idle(0.2), quick, armSwing, quick, armSwing, ...ink],
];

const other: Act[][] = [
  stages[0],
  [idle(0.3), ...ink, quick, armSwing, quick, armSwing],
  [idle(0.2), quick, armSwing, ...ink, quick, armSwing],
];

const armsOf = (boss: Boss): BossPart[] => boss.parts.slice(1);

function raise(boss: Boss, sea: Sea, slot: number, kind: number): void {
  const free = armsOf(boss).map((arm, i) => (arm.state === "shut" ? i : -1)).filter((i) => i >= 0);
  if (!free.length) return;
  const { data } = boss, at = SLOTS[slot];
  data[10] += 1;
  data[at] = free[data[10] % free.length];
  data[at + 1] = kind;
  const place = kind ? sea.me.y : sea.me.x;
  data[at + 2] = place;
  // The tip rises in a clear outer lane. Watching the raised arm tells the swimmer where to go.
  data[11 + slot] = kind ? (place > -5 ? -8.75 : -1.1) : (place > 0 ? -6.6 : 6.6);
  const arm = boss.parts[data[at] + 1];
  arm.state = "open";
}

/** Arms that did not strike or were not held go back. */
function rest(boss: Boss): void {
  for (const at of SLOTS) {
    const arm = boss.parts[boss.data[at] + 1];
    if (boss.data[at] >= 0 && arm.state === "open") arm.state = "shut";
    boss.data[at] = -1;
  }
}

/** Where a tip wants to be, relative to the boss. */
function tipGoal(boss: Boss, sea: Sea, i: number): [number, number, number] {
  const { me } = sea, { data } = boss;
  const arm = boss.parts[i + 1];
  const slot = SLOTS.find((at) => data[at] === i);
  const turn = (i / ARMS) * Math.PI * 2 + 0.5;
  if (arm.state === "trapped" || slot === undefined) {
    const far = arm.state === "trapped" ? 3.1 : 2.7 + 0.3 * Math.sin(sea.time * 2 + i);
    return [far * Math.cos(turn), far * Math.sin(turn) * 0.8, -0.6];
  }
  const sweep = data[slot + 1] === 1, place = data[slot + 2];
  if (boss.act === "armSwing") {
    // It reaches out and draws the band from one end to the other.
    const k = clamp(data[3] / 0.8, 0, 1), way = 1 - 2 * k;
    return [(sweep ? 8 * way : place) - boss.x, (sweep ? place : -5 + 5.5 * way) - boss.y, me.z - boss.z + (1 - Math.min(1, k * 4)) * 8];
  }
  const beside = data[11 + SLOTS.indexOf(slot)];
  const x = sweep ? clamp(me.x, -7, 7) : beside, y = sweep ? beside : clamp(me.y, -8.5, -1.5);
  return [x - boss.x, y - boss.y, -6];
}

function moveTips(boss: Boss, sea: Sea, dt: number): void {
  const rate = boss.act === "armSwing" ? 16 : 6;
  for (let i = 0; i < ARMS; i++) {
    const arm = boss.parts[i + 1], [x, y, z] = tipGoal(boss, sea, i), k = ease(rate, dt);
    arm.x += (x - arm.x) * k;
    arm.y += (y - arm.y) * k;
    arm.z += (z - arm.z) * k;
  }
}

/** Balls of ink: a flower around the swimmer, or a grid with holes. */
function spray(boss: Boss, sea: Sea): void {
  const { me } = sea;
  const count = boss.stage === 2 ? 8 : 5;
  const flight = FLIGHT + 1.15 * gentle(sea.setup);
  // Some blooms leave the center open. The holes can be read as the ink fans out.
  if (boss.data[10] % 3 !== 0) throwAt(sea, "ink", boss.x, boss.y, boss.z - 2, 0.55, me.x, me.y, flight);
  for (let i = 0; i < count; i++) {
    const turn = (i / count) * Math.PI * 2 + boss.data[10], far = boss.stage === 2 && i % 2 ? 4 : 2.6;
    const x = me.x + far * Math.cos(turn), y = me.y + far * Math.sin(turn);
    if (Math.abs(x) < 9 && y > -11 && y < 0.5) throwAt(sea, "ink", boss.x, boss.y, boss.z - 2, 0.55, x, y, flight);
  }
}

export const octopus: BossRules = {
  id: "octopus",
  // In the demonstration one arm tangles itself in a bubble, and the head opens for a moment.
  demo: [{ name: "arrive", long: 2.6 }, armUp, armSwing, { ...trapped, long: 0.9 }, { ...held, long: 1.8 }, back],
  stages, other,
  again: [{ ...held, long: 2.4 }],
  hits: [3, 3, 4],
  stageRest: 4.45,
  leave: [{ name: "leave", long: 3.4 }],

  create: (sea) => ({
    id: "octopus",
    x: 0, y: -16, z: sea.me.z + 32, vx: 0, vy: 0, vz: sea.me.speed,
    yaw: 0, pitch: 0, stage: 0, left: 1, act: "arrive", actT: 0, actLong: 0, tell: false, hurtT: 99,
    parts: [
      { name: "head", x: 0, y: 0, z: 0, r: HEAD, state: "shut", left: 1 },
      ...Array.from({ length: ARMS }, (_, i): BossPart => ({ name: `arm${i}`, x: 0, y: -2, z: 0, r: TIP, state: "shut", left: 1 })),
    ],
    // 10 counts the arms that rose. 11 and 12 say where their tips wait. 13 is the exposed head's side.
    data: [0, NEEDS[0], 0, 0, -1, 0, 0, -1, 0, 0, 0, 0, 0, 1],
  }),

  enter(boss, sea, act) {
    const { data } = boss;
    data[1] = gentle(sea.setup) >= 0.6 ? 1 : NEEDS[boss.stage];
    if (act !== "armSwing" && act !== "armTrapped") rest(boss);
    if (act === "armUp") {
      raise(boss, sea, 0, data[10] % 2);
      if (boss.stage === 2 && sea.fight?.mode === "stage") raise(boss, sea, 1, 1 - data[5]);
    }
    if (act === "armSwing") data[3] = 0;
    if (act === "held") data[13] = sea.me.x > 0 ? -1 : 1;
    if (act === "ink") spray(boss, sea);
    if (act === "armTrapped" && sea.fight?.mode === "demo") boss.parts[1].state = "trapped";
    if (act === "back" || act === "dizzy") for (const arm of armsOf(boss)) arm.state = "shut";
  },

  step(boss, sea, dt) {
    const { me } = sea;
    const { act, data } = boss;
    const t = boss.actT;
    let cloud = 0, yaw = Math.atan2(me.x - boss.x, 16) * 0.8;
    if (act === "arrive") hold(boss, sea, 0, -4.8, AHEAD, 1.8, dt);
    else if (act === "held" || act === "dizzy") {
      const x = HEAD_LANE[boss.stage] * data[13] + HEAD_SWAY[boss.stage] * Math.sin(t * 1.4);
      hold(boss, sea, x, -4.8 + 0.8 * Math.sin(t * 2.1), AHEAD - 1, 1.7, dt);
      yaw = Math.sin(t * 6) * 0.2;
    } else if (act === "leave") {
      // It squirts itself away backwards in a cloud of ink.
      cloud = 1;
      hold(boss, sea, 3 * Math.sin(t * 3), -4.8 + t, AHEAD + t * t * 7, 3, dt);
      yaw = Math.sin(t * 9) * 0.5;
    } else {
      cloud = act === "inkUp" ? t / boss.actLong : act === "ink" ? 1 : 0;
      hold(boss, sea, clamp(me.x * 0.4, -3, 3), -4.8, AHEAD, 1.4, dt);
    }
    for (const at of SLOTS) {
      if (act === "armUp" && data[at] >= 0 && t < FOLLOWS) data[at + 2] = data[at + 1] ? me.y : me.x;
    }
    if (act === "armSwing") {
      data[3] = t / boss.actLong;
      if (sea.fight?.mode === "demo") data[6] = me.x > 0 ? -5 : 5;
    }
    data[2] += (cloud - data[2]) * ease(5, dt);
    data[0] = armsOf(boss).filter((arm) => arm.state === "trapped").length;
    moveTips(boss, sea, dt);
    turnTo(boss, yaw, 0, 6, dt);
    const head = boss.parts[0];
    head.state = act === "held" ? "open" : "shut";
    head.left = boss.left;
  },

  bubble(boss, sea, shot) {
    const { act, data } = boss;
    const fight = sea.fight!;
    if (act === "armUp" && fight.mode === "stage") {
      for (const at of SLOTS) {
        const arm = boss.parts[data[at] + 1];
        if (data[at] < 0 || arm.state !== "open") continue;
        if (Math.hypot(shot.x - boss.x - arm.x, shot.y - boss.y - arm.y) > arm.r + shot.r || Math.abs(shot.z - boss.z - arm.z) > 1.2) continue;
        arm.state = "trapped";
        data[at] = -1;
        data[0] += 1;
        if (data[0] >= data[1]) interrupt(boss, sea, [trapped, held, back]);
        // The other arm still strikes.
        else if (SLOTS.every((s) => data[s] < 0)) interrupt(boss, sea, [trapped]);
        // Holding an arm opens the head. Only a bubble into the head chips away at the boss bar.
        strike(boss, sea, arm.name, shot.x, shot.y, shot.z, false);
        return "eaten";
      }
    }
    const head = boss.parts[0];
    if (Math.abs(shot.z - boss.z) > HEAD || Math.hypot(shot.x - boss.x, shot.y - boss.y) > head.r + shot.r * 0.6) return "miss";
    if (head.state !== "open") return "bounce";
    fight.part = "head";
    return "hit";
  },

  touches(boss, sea) {
    const { data } = boss, { me } = sea;
    if (boss.act !== "armSwing" || data[3] < 0.35 || data[3] > 0.8) return false;
    return SLOTS.some((at) => data[at] >= 0 && Math.abs((data[at + 1] ? me.y : me.x) - data[at + 2]) < BAND + (data[at + 1] ? BODY.y : BODY.x));
  },
};

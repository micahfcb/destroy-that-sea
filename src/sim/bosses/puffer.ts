/**
 * Giant puffer fish. It swells and throws spikes: dodge. It breathes in: shoot its open mouth.
 * A bubble at its shut body bounces off, the body wobbles, and the breath is gone. As the first boss it never gets a hit back.
 *
 * Acts: arrive, idle, puffUp (tell), spikes (attack), gulp (tell: the mouth starts to open), inhale (open),
 * curl (tell), roll (attack: a big ball along a line past the swimmer), back (harmless), dizzy, leave.
 * data: 0 puff 0..1, 1 mouth open 0..1, 2 spikes out 0..1, 3 roll angle in radians, 6 wobble 1 to 0 after a wrong bubble.
 * Parts: "body" (shut, r is the solid size now), "mouth" (open only while it breathes in).
 * Thrown things are foe bubbles with the skin "spike".
 */
import type { Boss } from "../../contract.ts";
import { endAct } from "../boss.ts";
import { throwAt } from "../bubbles.ts";
import { clamp, ease } from "../maths.ts";
import { push } from "../motion.ts";
import { gentle } from "../rules.ts";
import type { Sea } from "../state.ts";
import { hold } from "./moves.ts";
import type { Act, BossRules } from "./types.ts";

const AHEAD = 20;
const SMALL = 1.7;
const BIG = 3;
const MOUTH = 1.9;
const SPIKE_R = 0.32;
/** Seconds from the throw to the swimmer. Never below 1.2. */
const FLIGHT = [2.05, 1.95, 1.88];
const SPIKE_HELP = 1.3;
/** Bubbles this near to its line are drawn into the mouth. */
const REACH = 2.4;
/** After this many good hits in one breath it closes its mouth, so every stage has at least two rounds. */
const GULPS = 3;
const ROLL_SPEED = 11.5;
const ROLL_HELP = 4.3;
const MOUTH_LANE = [4.7, 6.6, 7.1];
const MOUTH_SWAY = [0.18, 0.48, 0.64];

const idle = (long: number): Act => ({ name: "idle", long });
const puffUp: Act = { name: "puffUp", long: 1.7, tell: true };
/** Long enough that the last spike is gone before the mouth opens. A second throw may follow sooner. */
const spikes: Act = { name: "spikes", long: 2.35, attack: true, helpLong: SPIKE_HELP };
const quick: Act = { ...spikes, long: 0.6 };
const inhale = (long: number): Act[] => [{ name: "gulp", long: 1.1, tell: true }, { name: "inhale", long, open: true }];
/** It rolls right at the swimmer. */
const roll: Act[] = [{ name: "curl", long: 2.25, tell: true, helpLong: 0.45 }, { name: "roll", long: 2.4, attack: true, helpLong: 0.7 }, { name: "back", long: 1.5 }];

const stages: Act[][] = [
  [idle(0.5), puffUp, spikes, ...inhale(4.7)],
  // Two throws in a row, and it swims from side to side while it breathes in.
  [idle(0.4), puffUp, quick, puffUp, spikes, ...inhale(4.4)],
  [idle(0.3), ...roll, puffUp, spikes, ...inhale(4.2)],
];
const other: Act[][] = [
  stages[0],
  [idle(0.4), puffUp, spikes, ...inhale(4.4)],
  [idle(0.3), puffUp, quick, ...roll, ...inhale(4.2)],
];

/** Where the spikes go, as offsets from the swimmer's place at the throw. Each leaves room within one short move. */
const RING = [[0, 0], ...round(6, 3.2, 0.5)];
const STAR = [[0, 0], ...round(3, 1.5, 0.5), ...round(3, 3.1, 0.5), ...round(3, 4.7, 0.5)];
/** A wall with a window around the swimmer. Who stays calm is safe, who always moves runs into it. At most 34 spikes. */
const WALL = [-6, -4, -2, 0, 2, 4, 6].flatMap((x) => [-4, -2, 0, 2, 4].map((y) => [x, y])).filter(([x, y]) => x || y);
const SHAPES = [[RING, WALL], [STAR, WALL], [WALL, WALL, STAR]];

function round(count: number, r: number, turn: number): number[][] {
  return Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2 + turn;
    return [r * Math.cos(a), r * Math.sin(a)];
  });
}

function throwSpikes(boss: Boss, sea: Sea): void {
  const { me } = sea;
  const demo = sea.fight?.mode !== "stage";
  const throws = (boss.data[4] = boss.data[4] + 1);
  const shapes = SHAPES[boss.stage];
  const shape = demo ? RING : shapes[(throws - 1) % shapes.length];
  // In the demonstration the spikes fly wide around the swimmer.
  const wide = demo ? 2.2 : 1;
  for (const [dx, dy] of shape) {
    if (demo && dx === 0 && dy === 0) continue;
    // Nothing flies outside the water that the swimmer can reach.
    if (Math.abs(me.x + dx * wide) > 9 || me.y + dy * wide > 0.6 || me.y + dy * wide < -11) continue;
    const far = Math.hypot(dx, dy) || 1;
    throwAt(sea, "spike", boss.x + (dx / far) * BIG * 0.8, boss.y + (dy / far) * BIG * 0.8, boss.z - 1.5, SPIKE_R,
      me.x + dx * wide, me.y + dy * wide, FLIGHT[boss.stage] + SPIKE_HELP * gentle(sea.setup));
  }
}

/** Its breath draws bubbles into the mouth and the swimmer slowly nearer to its line. */
function suck(boss: Boss, sea: Sea, dt: number): void {
  const mouthZ = boss.z - boss.parts[0].r;
  for (const b of sea.bubbles) {
    if (b.foe || b.z > mouthZ || mouthZ - b.z > 12) continue;
    const dx = boss.x - b.x, dy = boss.y - b.y;
    if (Math.hypot(dx, dy) > REACH) continue;
    const k = ease(7, dt);
    b.x += dx * k;
    b.y += dy * k;
  }
  if (sea.fight?.mode === "stage") {
    const dx = boss.x - sea.me.x, dy = boss.y - sea.me.y;
    push(sea, clamp(dx, -1, 1) * 0.8, clamp(dy, -1, 1) * 0.6, dt);
  }
}

export const puffer: BossRules = {
  id: "puffer",
  demo: [
    { name: "arrive", long: 2.6 }, puffUp, spikes, ...inhale(2.2),
  ],
  stages, other,
  again: [idle(0.3), ...inhale(3.4)],
  hits: [4, 5, 5],
  leave: [{ name: "leave", long: 3.4 }],

  create: (sea) => ({
    id: "puffer",
    x: 0, y: -16, z: sea.me.z + 34, vx: 0, vy: 0, vz: sea.me.speed,
    yaw: 0, pitch: 0, stage: 0, left: 1, act: "arrive", actT: 0, actLong: 0, tell: false, hurtT: 99,
    parts: [
      { name: "body", x: 0, y: 0, z: 0, r: SMALL, state: "shut", left: 1 },
      { name: "mouth", x: 0, y: 0, z: -SMALL, r: MOUTH, state: "shut", left: 1 },
    ],
    // 4 counts throws, 5 counts hits in this breath, 7 and 10 choose the mouth's lane, 8 and 9 are the roll's line.
    data: [0, 0, 0, 0, 0, 0, 0, 1, 0, -5, -4.8],
  }),

  enter(boss, sea, act) {
    const { me } = sea;
    if (act === "spikes") throwSpikes(boss, sea);
    if (act === "gulp") {
      boss.data[7] = me.x > 0 ? -1 : 1;
      boss.data[10] = boss.stage === 0 ? -4.8 : me.y > -5 ? -8.6 : -1.55;
    }
    if (act === "inhale") boss.data[5] = 0;
    if (act === "curl") [boss.data[8], boss.data[9]] = [me.x, me.y];
    if (act === "roll") {
      const speed = ROLL_SPEED - ROLL_HELP * gentle(sea.setup);
      const time = (boss.z - me.z) / speed;
      boss.vx = (boss.data[8] - boss.x) / time;
      boss.vy = (boss.data[9] - boss.y) / time;
      boss.vz = me.speed - speed;
    }
    // It is behind the camera now and comes back from far ahead.
    if (act === "back") {
      boss.x = clamp(-me.x, -4, 4);
      boss.y = -5;
      boss.z = me.z + 52;
      boss.vx = boss.vy = 0;
    }
  },

  step(boss, sea, dt) {
    const { me } = sea;
    const { act, data, stage } = boss;
    const t = boss.actT;
    let puff = 0.1, mouth = 0, spikes = 0;
    if (act === "arrive") hold(boss, sea, 0, -4.6, AHEAD, 1.8, dt);
    else if (act === "idle" || act === "back") hold(boss, sea, me.x * 0.5, clamp(me.y, -7, -3.2), AHEAD, act === "back" ? 2.4 : 1.6, dt);
    else if (act === "puffUp") {
      puff = spikes = 1;
      hold(boss, sea, me.x * 0.6, clamp(me.y, -6.5, -3.5), AHEAD, 1.4, dt);
    } else if (act === "spikes") {
      puff = 0.35;
      hold(boss, sea, boss.x, boss.y, AHEAD + 1, 1, dt);
    } else if (act === "gulp" || act === "inhale") {
      mouth = act === "gulp" ? 0.35 : 1;
      puff = act === "gulp" ? 0 : 0.25;
      const turn = act === "inhale" ? t * [0.8, 1, 1.15][stage] : 0;
      const x = MOUTH_LANE[stage] * data[7] + MOUTH_SWAY[stage] * Math.sin(turn);
      hold(boss, sea, x, data[10] + 0.6 * Math.sin(turn * 1.7), AHEAD, 1.8, dt);
      if (act === "inhale") suck(boss, sea, dt);
    } else if (act === "curl") {
      puff = spikes = 1;
      data[3] += dt * 9 * Math.min(1, t);
      hold(boss, sea, data[8], data[9], AHEAD + 1, 2, dt);
    } else if (act === "roll") {
      puff = spikes = 1;
      data[3] += dt * 11;
    } else if (act === "dizzy") {
      puff = 0.4 + 0.3 * Math.sin(t * 9);
      hold(boss, sea, Math.sin(t * 5) * 1.5, -4.5, AHEAD, 2, dt);
    } else if (act === "leave") {
      // All its air goes out, and it zooms off like a balloon.
      const k = Math.min(1, t / 2.6);
      puff = 1 - k;
      mouth = 0.5;
      hold(boss, sea, 6 * Math.sin(t * 5.5) * (1 - k * 0.4), -4 + 2.4 * Math.sin(t * 7.3), AHEAD - 3 + k * k * 60, 5, dt);
    }
    data[6] = Math.max(0, data[6] - dt * 1.6);
    data[0] += (puff - data[0]) * ease(act === "puffUp" ? 3 : 5, dt);
    data[1] += (mouth - data[1]) * ease(8, dt);
    data[2] += (spikes - data[2]) * ease(6, dt);
    if (act !== "curl" && act !== "roll") data[3] *= 1 - ease(6, dt);
    boss.yaw = Math.atan2(me.x - boss.x, Math.max(6, boss.z - me.z)) * 0.9;
    boss.pitch = act === "leave" ? Math.sin(t * 9) * 0.5 : 0;
    const [body, open] = boss.parts;
    body.r = SMALL + (BIG - SMALL) * data[0];
    open.z = -body.r;
    open.state = act === "inhale" ? "open" : "shut";
    body.left = open.left = boss.left;
  },

  bubble(boss, sea, shot) {
    const [body, mouth] = boss.parts;
    if (boss.act === "roll" || boss.act === "back") return "miss";
    if (shot.z < boss.z - body.r - 0.4 || shot.z > boss.z + body.r) return "miss";
    const far = Math.hypot(shot.x - boss.x, shot.y - boss.y);
    if (mouth.state === "open" && far < mouth.r + shot.r) {
      sea.fight!.part = "mouth";
      boss.data[5] += 1;
      if (boss.data[5] >= GULPS && sea.fight!.mode === "stage") endAct(boss);
      return "hit";
    }
    if (far >= body.r + shot.r * 0.5) return "miss";
    boss.data[6] = 1;
    if (shot.mine) sea.me.breath = Math.max(0, sea.me.breath - 0.09);
    return "bounce";
  },

  touches(boss, sea) {
    if (boss.act !== "roll") return false;
    const { me } = sea;
    return Math.hypot(me.x - boss.x, me.y - boss.y, me.z - boss.z) < boss.parts[0].r * 0.92 + 0.35;
  },
};

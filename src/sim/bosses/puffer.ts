/**
 * Giant puffer fish. It swells and throws spikes: dodge. It breathes in: shoot its open mouth.
 * A bubble at its swollen body bounces off, and now and then shakes a slow spike loose. So watching wins and constant shooting does not.
 *
 * Acts: arrive, idle, puffUp (tell), spikes (attack), gulp (tell: the mouth starts to open), inhale (open),
 * curl (tell), roll (attack: a big ball along a line past the swimmer), back (harmless), dizzy, leave.
 * data: 0 puff 0..1, 1 mouth open 0..1, 2 spikes out 0..1, 3 roll angle in radians.
 * Parts: "body" (shut, r is the solid size now), "mouth" (open only while it breathes in).
 * Thrown things are foe bubbles with the skin "spike".
 */
import type { Boss } from "../../contract.ts";
import { endAct } from "../boss.ts";
import { throwAt } from "../bubbles.ts";
import { clamp, ease } from "../maths.ts";
import { push } from "../motion.ts";
import { emit, type Sea } from "../state.ts";
import { hold } from "./moves.ts";
import type { Act, BossRules } from "./types.ts";

const AHEAD = 20;
const SMALL = 1.7;
const BIG = 3;
const SPIKE_R = 0.32;
/** Seconds from the throw to the swimmer. Never below 1.2. */
const FLIGHT = [1.5, 1.5, 1.45];
/** After this many good hits in one breath it closes its mouth, so every stage has at least two rounds. */
const GULPS = 4;
const MOUTH = 1.9;
/** While it breathes in it swims this many metres to each side, this fast. */
const SWAY = [{ wide: 1.2, rate: 0.9 }, { wide: 2.8, rate: 0.9 }, { wide: 3.4, rate: 1 }];
/** Metres a second at which it comes closer. The line is fixed when it starts, so this is the time to get out of the way. */
const ROLL_SPEED = 12.5;

const puffUp: Act = { name: "puffUp", long: 1.5, tell: true };
/** Long enough that every spike has passed before the mouth starts to open. A second throw may follow sooner. */
const spikes: Act = { name: "spikes", long: 1.7, attack: true };
const quick: Act = { ...spikes, long: 0.5 };
const idle = (long: number): Act => ({ name: "idle", long });
const inhaleOf = (long: number): Act[] => [{ name: "gulp", long: 0.8, tell: true }, { name: "inhale", long }];

/** It rolls right at the swimmer, and on until it is behind the camera. From there it moves far ahead unseen. */
const roll: Act[] = [{ name: "curl", long: 1.6, tell: true }, { name: "roll", long: 2.7, attack: true }, { name: "back", long: 1.2 }];

/**
 * The first stage can be won in one breath, the others need two. There three attacks come before the second breath,
 * so nobody wins without moving, however often the fight starts again.
 */
const stages: Act[][] = [
  [idle(0.7), puffUp, spikes, ...inhaleOf(4.5)],
  // Two throws in a row, then one, and it swims from side to side while it breathes in.
  [idle(0.5), puffUp, quick, puffUp, spikes, ...inhaleOf(4.3), idle(0.5), puffUp, spikes, ...inhaleOf(4.3)],
  // It rolls first.
  [idle(0.4), ...roll, puffUp, spikes, ...inhaleOf(4), idle(0.4), puffUp, spikes, ...inhaleOf(4)],
];

/** Where the spikes go, as offsets from the swimmer's place at the throw. Each leaves room within one short move. */
const RING = [[0, 0], ...round(6, 3.2, 0.5)];
const STAR = [[0, 0], ...round(3, 1.5, 0.5), ...round(3, 3.1, 0.5), ...round(3, 4.7, 0.5)];
const NET = [-6, -3, 0, 3, 6].flatMap((x) => [-3, 0, 3].map((y) => [x, y]));
const SHAPES = [[RING], [RING, STAR], [NET, STAR]];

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
    const far = Math.hypot(dx, dy) || 1;
    throwAt(sea, "spike", boss.x + (dx / far) * BIG * 0.8, boss.y + (dy / far) * BIG * 0.8, boss.z - 1.5, SPIKE_R,
      me.x + dx * wide, me.y + dy * wide, FLIGHT[boss.stage]);
  }
}

/** One spike comes loose for bubbles at the swollen body: at most one in `every` seconds, slow, and only between these
 * seconds of puffUp. Earlier the bubbles were meant for the mouth, later it would still fly when the mouth opens. */
const LOOSE = { every: 3, flight: 2, from: 0.4, to: 1 };

function loosen(boss: Boss, sea: Sea): void {
  const ripe = boss.act === "puffUp" && boss.actT > LOOSE.from && boss.actT < LOOSE.to;
  if (!ripe || sea.time < boss.data[6] || sea.fight?.mode !== "stage") return;
  boss.data[6] = sea.time + LOOSE.every;
  throwAt(sea, "spike", boss.x, boss.y, boss.z - BIG, SPIKE_R, sea.me.x, sea.me.y, LOOSE.flight);
}

/** Its breath draws bubbles into the mouth and the swimmer slowly nearer to its line. */
function suck(boss: Boss, sea: Sea, dt: number): void {
  const mouthZ = boss.z - boss.parts[0].r;
  for (const b of sea.bubbles) {
    if (b.foe || b.z > mouthZ || mouthZ - b.z > 12) continue;
    const dx = boss.x - b.x, dy = boss.y - b.y;
    if (Math.hypot(dx, dy) > 3) continue;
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
    { name: "arrive", long: 2.6 }, puffUp, spikes, ...inhaleOf(2.2),
  ],
  stages,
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
    // 4 counts the throws, 5 the hits in this breath, 6 is the time from which a spike can come loose again.
    data: [0, 0, 0, 0, 0, 0, 0],
  }),

  enter(boss, sea, act) {
    const { me } = sea;
    if (act === "spikes") throwSpikes(boss, sea);
    if (act === "inhale") boss.data[5] = 0;
    if (act === "roll") {
      const time = (boss.z - me.z) / ROLL_SPEED;
      boss.vx = (me.x - boss.x) / time;
      boss.vy = (me.y - boss.y) / time;
      boss.vz = me.speed - ROLL_SPEED;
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
      const { wide, rate } = SWAY[stage];
      const turn = act === "inhale" ? t * rate : 0;
      hold(boss, sea, wide * Math.sin(turn), -4.8 + 0.8 * Math.sin(turn * 1.7), AHEAD, 1.8, dt);
      if (act === "inhale") suck(boss, sea, dt);
    } else if (act === "curl") {
      puff = spikes = 1;
      data[3] += dt * 9 * Math.min(1, t);
      hold(boss, sea, me.x, me.y, AHEAD + 1, 2, dt);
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
    loosen(boss, sea);
    return "bounce";
  },

  /** Spikes are hard. Who stays in place and shoots at them is hit: only a move helps. */
  returned(_boss, sea, _thrown, shot) {
    emit(sea, { type: "bounce", x: shot.x, y: shot.y, z: shot.z });
    return true;
  },

  touches(boss, sea) {
    if (boss.act !== "roll") return false;
    const { me } = sea;
    return Math.hypot(me.x - boss.x, me.y - boss.y, me.z - boss.z) < boss.parts[0].r * 0.92 + 0.35;
  },
};

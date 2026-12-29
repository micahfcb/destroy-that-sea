/**
 * Gummy whale. It swallows the swimmer, and the fight goes on inside: a warm glowing hall of jelly with a beating heart.
 * The heart opens on a beat. A bubble at the open heart counts, a bubble at the shut heart squirts juice back.
 *
 * Acts outside: arrive, squirtUp (tell), squirt (attack: balls of juice), suckIn (tell: the water pulls to the mouth),
 * swallow (harmless: the mouth closes around the swimmer), burp (it spits the swimmer out).
 * Acts inside: heart (the heart beats, open and shut), juiceUp (tell), juice (attack: drops), pressUp (tell: soft walls show
 * the space that stays free), belly (attack: they come together), dizzy, leave.
 * data: 0 INSIDE: 0 the open sea, 1 inside the whale, and all between while it swallows and burps. 1 mouth 0 to 1.
 * 2 heart glow 0 to 1 (over 0.5 it is open). 3 y of the space between the soft walls. 4 walls 0 to 1 (0.4 sign, 1 closed).
 * Inside, boss.x, y, z is the place of the heart. Outside it is the middle of the whale.
 * Parts: "body" (outside, shut), "heart" (inside. open or shut with the beat).
 * Thrown things have the skin "juice".
 */
import type { Boss } from "../../contract.ts";
import { throwAt } from "../bubbles.ts";
import { clamp, ease, smooth } from "../maths.ts";
import { push } from "../motion.ts";
import { gentle } from "../rules.ts";
import type { Sea } from "../state.ts";
import { hold, turnTo } from "./moves.ts";
import type { Act, BossRules } from "./types.ts";

const AHEAD = 27;
const HEART_AHEAD = 17;
const BODY_SIZE = 3.4;
const HEART = 1.5;
/** One beat of the heart: shut, then open for OPEN seconds. Quicker in later stages. */
const BEAT = [2.9, 2.8, 2.7];
const OPEN = 2.24;
const HEART_HELP = 0.12;
const HEART_LANE = [0, 4.8, 6.4];
const HEART_DEPTH = [-4.8, -5.4, -6.3];
const HEART_SWAY = [0.224, 0.728, 1.008];
export const SPACE = 1.75;
const FLIGHT = 2.65;
const JUICE_HELP = 1.15;
const INSIDE = new Set(["heart", "juiceUp", "juice", "pressUp", "belly"]);

const squirt: Act[] = [{ name: "squirtUp", long: 1.7, tell: true }, { name: "squirt", long: 2.6, attack: true, helpLong: JUICE_HELP }];
const swallow: Act[] = [{ name: "suckIn", long: 1.7, tell: true }, { name: "swallow", long: 1.3 }];
const juice: Act[] = [{ name: "juiceUp", long: 1.7, tell: true }, { name: "juice", long: 2.6, attack: true, helpLong: JUICE_HELP }];
const press: Act[] = [{ name: "pressUp", long: 2.45, tell: true, helpLong: 0.5 }, { name: "belly", long: 0.9, attack: true }];
const burp: Act = { name: "burp", long: 1.2 };
/** Whole beats, so that it always ends with a shut heart. */
const heart = (stage: number, beats: number): Act => ({ name: "heart", long: BEAT[stage] * beats, chance: true });

const stages: Act[][] = [
  [...squirt, ...swallow, heart(0, 3), burp],
  [...squirt, ...swallow, heart(1, 2), ...juice, heart(1, 2), burp],
  [...swallow, heart(2, 1), ...press, heart(2, 2), ...juice, heart(2, 2), ...press, burp],
];

const other: Act[][] = [
  stages[0],
  [...swallow, heart(1, 2), ...juice, heart(1, 2), burp, ...squirt],
  [...swallow, heart(2, 1), ...juice, heart(2, 2), ...press, heart(2, 2), ...juice, burp],
];

/** A flower, a cross and a net take turns. Each leaves places within one short move. */
function spit(boss: Boss, sea: Sea): void {
  const { me } = sea;
  const turn = (boss.data[5] += 1);
  // Alternate a direct splash and an open center in repeat tries, so the spray still asks for a choice.
  const spots: number[][] = gentle(sea.setup) >= 0.6 && turn % 2 === 0 ? [] : [[0, 0]];
  const arms = turn % 2 ? (boss.stage === 2 ? 6 : 5) : 4;
  for (let i = 0; i < arms; i++) {
    const a = (i / arms) * Math.PI * 2 + turn;
    spots.push([2.6 * Math.cos(a), 2.6 * Math.sin(a)]);
    if (arms === 4) spots.push([5 * Math.cos(a), 5 * Math.sin(a)]);
  }
  for (const [dx, dy] of spots) {
    const x = me.x + dx, y = me.y + dy;
    if (Math.abs(x) < 9 && y > -11 && y < 0.5) throwAt(sea, "juice", boss.x, boss.y, boss.z - 2, 0.5, x, y, FLIGHT + JUICE_HELP * gentle(sea.setup));
  }
}

/** The glow of the heart in its beat. It swells a little before it opens. */
function glow(boss: Boss, help: number): number {
  const beat = BEAT[boss.stage], t = boss.actT % beat, from = beat - OPEN * (1 + HEART_HELP * help) - 0.25;
  return 0.4 * smooth(from - 0.35, from, t) + 0.6 * smooth(from, from + 0.1, t) - smooth(beat - 0.3, beat - 0.15, t);
}

export const gummywhale: BossRules = {
  id: "gummywhale",
  demo: [{ name: "arrive", long: 2.6 }, ...swallow, heart(0, 1), burp],
  stages, other,
  again: [heart(2, 1)],
  hits: [3, 3, 4],
  stageRest: 2.55,
  leave: [{ name: "leave", long: 3.4 }],

  create: (sea) => ({
    id: "gummywhale",
    x: 0, y: -18, z: sea.me.z + 44, vx: 0, vy: 0, vz: sea.me.speed,
    yaw: 0, pitch: 0, stage: 0, left: 1, act: "arrive", actT: 0, actLong: 0, tell: false, hurtT: 99,
    parts: [
      { name: "body", x: 0, y: 0, z: 0, r: BODY_SIZE, state: "shut", left: 1 },
      { name: "heart", x: 0, y: 0, z: 0, r: HEART, state: "shut", left: 1 },
    ],
    // 5 counts throws, 6 is when juice can come back, 7 when the heart shut, 8 where the heart opens.
    data: [0, 0, 0, -5, 0, 0, 0, 0, 1],
  }),

  enter(boss, sea, act) {
    const { data } = boss, { me } = sea;
    if (act === "squirt" || act === "juice") spit(boss, sea);
    if (act === "heart") data[8] = me.x > 0 ? -1 : 1;
    if (act === "pressUp") data[3] = clamp(me.y + (me.y > -5 ? -3.4 : 3.4), -8.2, -2.2);
  },

  step(boss, sea, dt) {
    const { me } = sea, { act, data, stage } = boss;
    const t = boss.actT, within = INSIDE.has(act);
    let mouth = 0, light = 0, walls = 0, yaw = 0, pitch = 0;
    const inside = within ? 1 : act === "swallow" ? smooth(0.5, 1.2, t) : act === "burp" ? 1 - smooth(0.2, 0.8, t) : 0;
    if (within) {
      const lane = act === "heart" ? HEART_LANE[stage] * data[8] : 0;
      hold(boss, sea, lane + HEART_SWAY[stage] * Math.sin(sea.time * 1.1), HEART_DEPTH[stage] + 0.9 * Math.sin(sea.time * 1.7), HEART_AHEAD, 1.8, dt);
    } else if (act === "swallow") {
      mouth = 1;
      hold(boss, sea, me.x * 0.4, -5, HEART_AHEAD, 2.6, dt);
    } else if (act === "leave") {
      // It blows itself up, floats, and squeaks away.
      mouth = 0.6;
      hold(boss, sea, 3 * Math.sin(t * 5), -4 + 2 * Math.sin(t * 4), AHEAD + t * t * 5, 3, dt);
      pitch = Math.sin(t * 8) * 0.4;
      yaw = Math.sin(t * 5) * 0.8;
    } else hold(boss, sea, clamp(me.x * 0.3, -2, 2), -5, AHEAD, act === "burp" ? 3 : 1.3, dt);
    if (act === "suckIn") {
      mouth = Math.min(1, t);
      if (sea.phase === "boss") push(sea, clamp(boss.x - me.x, -1, 1) * 1.6, clamp(-5 - me.y, -1, 1) * 1.2, dt);
    }
    if (act === "squirtUp" || act === "squirt") mouth = act === "squirt" ? 0.8 : 0.3;
    if (act === "burp") mouth = 1;
    if (act === "heart") light = glow(boss, gentle(sea.setup));
    if (act === "pressUp") walls = 0.4 * Math.min(1, t * 2);
    if (act === "belly") walls = 1;
    data[0] += clamp(inside - data[0], -dt * 3, dt * 3);
    data[1] += (mouth - data[1]) * ease(7, dt);
    data[2] = Math.max(0, light);
    data[4] += (walls - data[4]) * ease(12, dt);
    turnTo(boss, yaw, pitch, 7, dt);
    const [body, core] = boss.parts;
    body.state = data[0] > 0.5 ? "gone" : "shut";
    const open = act === "heart" && data[2] > 0.5;
    if (core.state === "open" && !open) data[7] = sea.time;
    core.state = open ? "open" : "shut";
    core.left = boss.left;
  },

  bubble(boss, sea, shot) {
    const { data, act } = boss, fight = sea.fight!;
    const within = data[0] > 0.5;
    if (act === "swallow" || act === "burp") return "miss";
    const size = within ? HEART : BODY_SIZE;
    if (Math.abs(shot.z - boss.z) > size + 0.3 || Math.hypot(shot.x - boss.x, shot.y - boss.y) > size + shot.r * 0.7) return "miss";
    if (!within) return "bounce";
    if (boss.parts[1].state === "open") {
      fight.part = "heart";
      return "hit";
    }
    // Bubbles that come a moment too late do no harm. Others make it squirt, at most once in a while.
    if (fight.mode === "stage" && act === "heart" && sea.time > data[6] && sea.time - data[7] > 0.55) {
      data[6] = sea.time + 3 + 5 * gentle(sea.setup);
      throwAt(sea, "juice", boss.x, boss.y, boss.z - 1, 0.5, sea.me.x, sea.me.y, FLIGHT + JUICE_HELP * gentle(sea.setup));
    }
    return "bounce";
  },

  touches(boss, sea) {
    return boss.act === "belly" && boss.actT > 0.2 && Math.abs(sea.me.y - boss.data[3]) > SPACE + 0.2;
  },
};

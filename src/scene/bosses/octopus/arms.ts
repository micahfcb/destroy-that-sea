/**
 * How the six arms move. Each arm has a wish: where its curled tip is and which way it looks. The line from the head to
 * there is a soft bow, and every part of the bow follows late, as a heavy thing does in water. Places are metres from the
 * middle of the boss, in the world of the picture (+z toward the player).
 */
import { Matrix4, Vector3 } from "three";
import type { Boss } from "../../../contract.ts";
import { clamp, mix, smooth, toward } from "../../ease.ts";
import type { Frame } from "../../parts.ts";
import { ARMS, NODES } from "./limbs.ts";
import { ROOTS, SIZE } from "./shape.ts";

const { sin, cos, PI } = Math;
/** Nodes of the bow. The rest is the tip, in steps of this many metres. */
const BOW = 12, TIP = NODES - BOW, STEP = 0.42;
/** How much the tip turns at each step when it is curled up. */
const TURNS = [0.45, 0.62, 0.8, 1, 1.2, 1.4, 1.6, 1.7];

/** Where each arm rests: side, which root, middle of its curl, way that its tip looks, and how the curl turns. */
type Home = { side: number; root: number; at: readonly [number, number, number]; way: readonly [number, number, number]; curl: number };
const HOMES: readonly Home[] = [
  { side: 1, root: 0, at: [4.7, 2.1, -0.4], way: [0.45, 0.9, 0.1], curl: -1 },
  { side: -1, root: 2, at: [-3, -3.9, 1.1], way: [-0.95, -0.1, 0.2], curl: -1 },
  { side: -1, root: 0, at: [-4.7, 1.8, -0.4], way: [-0.45, 0.9, 0.1], curl: 1 },
  { side: -1, root: 1, at: [-5.6, -1.3, 0.6], way: [-0.95, 0.15, 0.1], curl: -1 },
  { side: 1, root: 2, at: [2.9, -3.8, 1.1], way: [0.95, -0.1, 0.2], curl: 1 },
  { side: 1, root: 1, at: [5.6, -1.6, 0.6], way: [0.95, 0.15, 0.1], curl: 1 },
];

export type Arm = {
  /** Middle of the curled tip. */
  tip: Vector3;
  /** 0 at rest, 1 at the place that the rules say. */
  out: number;
  /** 1 rolled up, 0 straight. */
  curl: number;
  /** Light of the tip, how taut the arm is, how much it swells for a blow, how long it is in a bubble. */
  glow: number; taut: number; fat: number; held: number;
};

/** The slot in the data of the boss that tells of this arm, or -1. */
export const slotOf = (boss: Boss, arm: number): number => (boss.data[4] === arm ? 4 : boss.data[7] === arm ? 7 : -1);

export function createArms(data: Float32Array) {
  const arms: Arm[] = Array.from({ length: ARMS }, () => ({ tip: new Vector3(), out: 0, curl: 1, glow: 0, taut: 0, fat: 0, held: 0 }));
  const place = new Float32Array(ARMS * BOW * 3), speed = new Float32Array(ARMS * BOW * 3), line = Array.from({ length: NODES }, () => new Vector3());
  const root = new Vector3(), way = new Vector3(), heading = new Vector3(), axis = new Vector3(), under = new Vector3(), goal = new Vector3(), middle = new Vector3(), end = new Vector3(), a = new Vector3(), b = new Vector3(), step = new Vector3();
  const offs = Array.from({ length: TIP }, () => new Vector3());
  let fresh = true;

  /** What the act wants from this arm. */
  function wish(boss: Boss, frame: Frame, i: number, spread: number): void {
    const { time, dt } = frame, { act, data: d } = boss, arm = arms[i], home = HOMES[i], part = boss.parts[i + 1], slot = slotOf(boss, i);
    const held = part?.state === "trapped", rises = act === "armUp" && part?.state === "open", strikes = act === "armSwing" && slot >= 0, sweep = slot >= 0 && d[slot + 1] === 1;
    arm.out = toward(arm.out, rises || strikes ? 1 : 0, strikes ? 14 : rises ? 5 : 4, dt);
    arm.curl = toward(arm.curl, strikes ? 0 : 1, strikes ? 16 : 5, dt);
    arm.glow = toward(arm.glow, rises ? 0.62 + 0.22 * sin(time * 8) : strikes ? 0.3 : held ? 0.25 : 0, 9, dt);
    arm.taut = toward(arm.taut, held ? 1 : 0, 6, dt);
    arm.fat = toward(arm.fat, strikes ? 1 : rises ? 0.32 : 0, 12, dt);
    arm.held = held ? arm.held + dt : 0;

    // At rest it breathes. In a bubble it tugs: a slow pull, a jerk, a rest.
    const beat = time * 0.95 + i * 1.7, tug = held ? Math.max(0, sin(time * 5.2 + i * 2.1)) ** 5 * 0.55 + 0.05 * sin(time * 31 + i) : 0;
    goal.set(home.at[0] * mix(0.35, 1, spread) + 0.24 * sin(beat), home.at[1] * mix(0.5, 1, spread) - (1 - spread) * 4 + 0.3 * cos(beat * 0.83), home.at[2] + 0.35 * sin(beat * 0.6));
    if (act === "leave") goal.set(home.at[0] * 0.3 + 0.3 * sin(time * 9 + i), home.at[1] * 0.3 - 1 + 0.3 * cos(time * 9 + i), 6.5);
    if (act === "dizzy") goal.x += 0.6 * sin(time * 3.1 + i * 0.5);
    if (boss.act === "inkUp") goal.multiplyScalar(1 - 0.22 * smooth(0, 1, boss.actT));
    if (boss.act === "ink" || boss.act === "back") goal.multiplyScalar(1 + 0.3 * Math.exp(-boss.actT * 4));
    goal.multiplyScalar(1 + 0.1 * arm.taut - tug * 0.16);
    if (part) goal.lerp(a.set(part.x, part.y, -part.z), arm.out);
    if (rises) { goal.x += 0.12 * sin(time * 5.1); goal.y += 0.14 * sin(time * 4.3 + 1); }
    // The body moves on and the arms stay behind.
    const drag = (1 - arm.out) * 0.16;
    goal.x -= (boss.vx ?? 0) * drag; goal.y -= (boss.vy ?? 0) * drag;
    // A blow passes the swimmer with its last metres and does not reach the eye of the player.
    if (strikes) goal.z -= 1.7 * arm.fat;
    arm.tip.copy(goal);

    heading.set(...home.way);
    if (act === "leave") heading.set(0.1 * home.side, 0.1, 1);
    heading.x += 0.2 * sin(beat * 1.1); heading.y += 0.2 * cos(beat * 0.9);
    if (held) heading.copy(goal).setZ(goal.z * 0.3);
    if (arm.out > 0.01) {
      const from = goal.x < 0 ? -1 : 1;
      if (strikes) b.set(sweep ? -0.4 : 0, sweep ? 0 : -0.4, 1); else b.set(sweep ? -from * 0.9 : from * 0.35, sweep ? 0.35 : -0.9, 0.5);
      heading.lerp(b, arm.out);
    }
    heading.normalize();
    // A blow lands with the suckers first. A curl shows them to the player.
    under.set(sweep ? -1 : 0, sweep ? 0 : -1, 0).lerp(b.set(0, 0.1, 1).addScaledVector(heading, -0.6).add(step.set(heading.y, -heading.x, 0).multiplyScalar(-HOMES[i].curl * 0.75)), smooth(0.1, 0.6, arm.curl));
  }

  /** The tip, step by step from its own beginning, and its middle. */
  function curlUp(i: number): void {
    const arm = arms[i], side = arm.out > 0.5 ? (arm.tip.x < 0 ? -1 : 1) : HOMES[i].curl;
    axis.set(0, 0, side); step.copy(heading);
    // The plane of the curl looks at the player also when the arm comes forward.
    if (arm.curl > 0.05) step.setZ(step.z * (1 - 0.8 * arm.curl)).normalize();
    middle.set(0, 0, 0); end.set(0, 0, 0);
    for (let k = 0; k < TIP; k++) {
      step.applyAxisAngle(axis, TURNS[k] * arm.curl * 0.86);
      end.addScaledVector(step, STEP * (1 + 0.8 * arm.fat));
      offs[k].copy(end); middle.add(end);
    }
    middle.multiplyScalar(1 / TIP);
  }

  function bow(i: number, head: Matrix4, frame: Frame): void {
    const arm = arms[i], home = HOMES[i], from = ROOTS[home.root], dt = Math.min(frame.dt, 0.033);
    root.set(from.at[0] * home.side, from.at[1], from.at[2]).applyMatrix4(head);
    way.set(from.way[0] * home.side, from.way[1], from.way[2]).transformDirection(head);
    end.copy(arm.tip).sub(middle);
    const far = root.distanceTo(end), loose = 1 - 0.8 * arm.taut;
    a.copy(root).addScaledVector(way, far * 0.45 * loose + 0.4).lerp(root, 0.4 * arm.taut);
    if (arm.out > 0.01) a.y += arm.out * (1 - arm.fat) * 2.4;
    b.copy(end).addScaledVector(heading, -far * 0.4 * loose);
    for (let k = 0; k < BOW; k++) {
      const t = k / BOW, r = 1 - t, p = line[k], at = (i * BOW + k) * 3;
      p.set(0, 0, 0).addScaledVector(root, r * r * r).addScaledVector(a, 3 * r * r * t).addScaledVector(b, 3 * r * t * t).addScaledVector(end, t * t * t);
      // A slow wave runs outward through the loose arm.
      const wave = 0.3 * loose * sin(PI * t) * sin(frame.time * 1.7 - t * 5 + i * 1.3);
      p.x += wave * -heading.y; p.y += wave * heading.x; p.z += wave * 0.6;
      const lag = sin(PI * Math.min(1, t * 1.02)) ** 0.7, pull = mix(70, 160, arm.taut), rub = mix(9, 14, arm.taut);
      for (let c = 0; c < 3; c++) {
        const want = p.getComponent(c);
        if (fresh) { place[at + c] = want; speed[at + c] = 0; }
        speed[at + c] += ((want - place[at + c]) * pull - speed[at + c] * rub) * dt;
        place[at + c] += speed[at + c] * dt;
        p.setComponent(c, want + clamp(place[at + c] - want, -5, 5) * lag);
      }
    }
    for (let k = 0; k < TIP; k++) line[BOW + k].copy(end).add(offs[k]);
  }

  /** Writes the nodes. The way of the suckers is carried back from the tip, so that the arm never twists. */
  function write(i: number): void {
    const arm = arms[i], row = i * 2 * NODES * 4;
    for (let k = NODES - 1; k >= 0; k--) {
      const p = line[k], at = row + k * 4, below = at + NODES * 4, t = k / (NODES - 1);
      step.copy(line[Math.min(k + 1, NODES - 1)]).sub(line[Math.max(k - 1, 0)]).normalize();
      a.copy(under).addScaledVector(step, -under.dot(step));
      if (a.lengthSq() > 1e-4) under.copy(a.normalize());
      data[at] = p.x; data[at + 1] = p.y; data[at + 2] = p.z;
      // For a blow the arm swells like a fist near its end.
      data[at + 3] = SIZE * (1 + arm.fat * (0.6 + 1.9 * smooth(0.25, 0.8, t)));
      data[below] = under.x; data[below + 1] = under.y; data[below + 2] = under.z;
      data[below + 3] = arm.glow * smooth(0.62, 0.84, t);
    }
  }

  return {
    arms,
    reset() { fresh = true; for (const arm of arms) Object.assign(arm, { out: 0, curl: 1, glow: 0, taut: 0, fat: 0, held: 0 }); },
    /** `head` places the head around the middle of the boss. `spread` below 1 lets the arms hang down together. */
    update(boss: Boss, head: Matrix4, frame: Frame, spread: number): void {
      for (let i = 0; i < ARMS; i++) { wish(boss, frame, i, spread); curlUp(i); bow(i, head, frame); write(i); }
      fresh = false;
    },
  };
}

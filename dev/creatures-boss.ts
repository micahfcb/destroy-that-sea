/** A stand-in for the rules of the puffer: holds one act, so that each can be looked at. `real=boss` plays the true fight. */
import type { Boss, Swimmer } from "../src/contract.ts";

const LONG: Record<string, number> = { arrive: 2.6, idle: 0.7, puffUp: 1.5, spikes: 1.3, gulp: 0.8, inhale: 3.2, curl: 1.6, roll: 1.7, back: 1.5, dizzy: 1.6, leave: 3.4 };
/** Goals for puff, mouth and thorns, as in the rules. */
const DATA: Record<string, [number, number, number]> = {
  puffUp: [1, 0, 1], spikes: [0.35, 0, 0], gulp: [0, 0.35, 0], inhale: [0.25, 1, 0], curl: [1, 0, 1], roll: [1, 0, 1], dizzy: [0.4, 0, 0], leave: [0.3, 0.5, 0],
};
/** "inhale" loops that act. The time runs around. */
export const actOf = (act: string, time: number): [string, number] => [act, time % ((LONG[act] ?? 2) + 0.001)];

export function bossAt(old: Boss | null, me: Swimmer, act: string, actT: number, dt: number, stage: number): Boss {
  const boss: Boss = old ?? {
    id: "puffer", x: 0, y: -4.4, z: me.z + 20, vx: 0, vy: 0, vz: me.speed, yaw: 0, pitch: 0, stage, left: 1, act, actT: 0, actLong: LONG[act] ?? 2, tell: false, hurtT: 9,
    parts: [{ name: "body", x: 0, y: 0, z: 0, r: 1.7, state: "shut", left: 1 }], data: [0, 0, 0, 0, 0, 0, 0],
  };
  const goal = DATA[act] ?? [0.1, 0, 0], k = 1 - Math.exp(-5 * dt);
  for (let i = 0; i < 3; i++) boss.data[i] += (goal[i] - boss.data[i]) * k;
  boss.data[3] = act === "curl" || act === "roll" ? boss.data[3] + dt * 6 : 0;
  boss.parts[0].r = 1.7 + 1.3 * boss.data[0];
  boss.hurtT += dt;
  boss.data[6] = act === "bounce" ? 1 - (actT % 0.63) * 1.6 : 0;
  if (act === "hurt" && boss.hurtT > 1) boss.hurtT = 0;
  return Object.assign(boss, { actT, tell: act === "puffUp" || act === "gulp" || act === "curl", z: me.z + 20 });
}

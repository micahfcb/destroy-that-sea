/** How boats, hazards, treasure and the shell puzzle move and answer. Each writes the pose and says how it stands. */
import type { Thing } from "../../../contract.ts";
import { clamp, mix, smooth, toward } from "../../ease.ts";
import type { Frame } from "../../parts.ts";
import type { Memory } from "./memory.ts";

const { sin, abs, atan2 } = Math;

/** Turns and stretches of a thing in this frame, on top of its place. */
export const stand = { x: 0, y: 0, yaw: 0, pitch: 0, roll: 0, sx: 1, sy: 1, sz: 1, size: 1 };

/** Taken: it grows for a blink and is gone, while its coins are already in the air. */
const taken = (t: Thing): number => (t.mood === "gone" ? Math.max(0, 1 + 3 * t.moodT - 40 * t.moodT * t.moodT) : 1);

function boat(t: Thing, m: Memory, frame: Frame): void {
  const { time } = frame, s = t.id * 1.3;
  stand.y = 0.1 * sin(time * 1.5 + s);
  stand.pitch = 0.035 * sin(time * 1.2 + s) - 0.03;
  stand.roll = 0.05 * sin(time * 0.9 + s) - clamp(t.vx * 0.012, -0.06, 0.06) * Math.cos(t.yaw);
  m.pose.spin = (m.pose.spin + frame.dt * 22) % (Math.PI * 2);
  m.pose.glow = t.mood === "warn" ? 1.7 : 1;
}

function hazard(t: Thing, m: Memory, frame: Frame): void {
  const { time } = frame;
  if (t.skin === "surfboard") stand.roll = 0.07 * sin(time * 2.3 + t.id);
  else if (t.skin === "beachball") { stand.sy = 1 - 0.28 * t.a; stand.sx = stand.sz = 1 + 0.14 * t.a; stand.roll = 0.3 * sin(time + t.id); }
  else if (t.skin === "buoy") { stand.roll = -atan2(t.a, t.hy * 2); stand.x = t.a * 0.5; stand.yaw = 0.2 * sin(time * 0.7 + t.id); }
  m.pose.glow = t.mood === "warn" ? 1.35 + 0.35 * sin(time * 8) : 1;
}

function chest(t: Thing, m: Memory, frame: Frame, ahead: number): void {
  // It opens by itself when someone comes: the light in it says "take me".
  const near = t.mood === "gone" || (ahead < 13 && Math.hypot(t.x - frame.x, t.y - frame.y) < 7);
  m.pose.jaw = toward(m.pose.jaw, near ? -1.15 : -0.2 - 0.05 * sin(frame.time * 3 + t.id), near ? 9 : 4, frame.dt);
  m.pose.glow = 1 + 0.25 * sin(frame.time * 2.4 + t.id);
  stand.roll = near ? 0.03 * sin(frame.time * 21) : 0;
}

/** The jaw angle at which a shell stands wide open. */
const SHELL_OPEN = 1.05;
function shell(t: Thing, m: Memory, frame: Frame): void {
  const { time, dt } = frame, sings = t.mood === "warn";
  const open = sings ? SHELL_OPEN * smooth(0, 0.09, t.moodT) * (1 - 0.25 * smooth(0.3, 0.45, t.moodT)) : 0.1 + 0.05 * sin(time * 2 + t.id);
  m.pose.jaw = toward(m.pose.jaw, open, 22, dt);
  m.pose.glow = toward(m.pose.glow, sings ? 1.5 : 0.45, sings ? 26 : 7, dt);
  m.pose.lid = toward(m.pose.lid, sings ? 0.5 : -0.5, 20, dt);
  m.size = toward(m.size, sings ? 1.28 : 1, sings ? 24 : 9, dt);
  stand.roll = 0.12 * sin(time * 1.3 + t.a * 1.9) + (sings ? 0.1 * sin(t.moodT * 28) : 0);
  stand.yaw = 0.18 * sin(time * 0.9 + t.a);
}

export const CLAM_OPEN = -1.1;
function clam(t: Thing, m: Memory, frame: Frame): void {
  const { time, dt } = frame, p = m.pose, shut = t.a < 0, open = t.a >= t.b;
  // m.roll keeps the seconds since it closed for good.
  m.roll = shut ? m.roll + dt : 0;
  const right = shut ? 0 : t.a / t.b, breath = 0.03 * sin(time * 1.6);
  p.jaw = toward(p.jaw, shut ? 0.06 : open ? CLAM_OPEN : -0.2 - 0.3 * right + breath, shut ? 34 : open ? 7 : 5, dt);
  p.glow = toward(p.glow, shut ? 0.1 : open ? 1.1 : 0.5 + 0.5 * right, 6, dt);
  p.lid = toward(p.lid, shut ? 1 : -0.4, 14, dt);
  p.tilt = toward(p.tilt, shut ? 0.8 : -0.1, 10, dt);
  p.look = 0.3 * sin(time * 0.8);
  const dull = shut ? 0.62 : 1;
  p.r = toward(p.r, dull, 6, dt); p.g = toward(p.g, dull, 6, dt); p.b = toward(p.b, dull * 1.04, 6, dt);
  // It snaps shut, hops, and then sits there offended.
  const hop = shut ? Math.exp(-m.roll * 5) : 0;
  stand.y = 0.7 * hop * abs(sin(m.roll * 13));
  stand.sy = 1 - 0.22 * hop * Math.cos(m.roll * 13);
  stand.sx = 1 + 0.1 * hop;
  stand.roll = shut ? 0.1 * hop * sin(m.roll * 30) : open ? 0.02 * sin(time * 5) : 0;
}

export function pose(t: Thing, m: Memory, frame: Frame, ahead: number): void {
  const { time, dt } = frame;
  stand.x = stand.y = stand.yaw = stand.pitch = stand.roll = 0;
  stand.sx = stand.sy = stand.sz = stand.size = 1;
  if (m.fresh) { m.pose.jaw = t.kind === "clam" ? -0.2 : 0; m.pose.lid = -0.4; }
  m.fresh = false;
  m.pose.look = 0;
  if (t.kind === "boat") boat(t, m, frame);
  else if (t.kind === "hazard") hazard(t, m, frame);
  else if (t.kind === "coin") {
    // Coins in a row turn one after the other, so a line of them looks like a wave.
    stand.yaw = time * 2.7 - t.z * 0.22; stand.y = 0.05 * sin(time * 2.4 - t.z * 0.3);
  } else if (t.kind === "chest") chest(t, m, frame, ahead);
  else if (t.kind === "heart") {
    const beat = Math.pow(abs(sin(time * 2.6)), 6);
    stand.yaw = 0.55 * sin(time * 1.4 + t.id); stand.y = 0.12 * sin(time * 1.9 + t.id); m.size = mix(1, 1.13, beat);
  } else if (t.kind === "shell") shell(t, m, frame);
  else if (t.kind === "clam") clam(t, m, frame);
  stand.size = m.size * taken(t);
}

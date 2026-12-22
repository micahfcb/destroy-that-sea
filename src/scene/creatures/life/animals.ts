/**
 * How fish, sharks and whales act out their moods. Each mood sets goals for face, body and color, and the pose
 * moves there quickly. All of it must be readable when the animal is as small as a thumbnail.
 */
import type { Thing } from "../../../contract.ts";
import type { Frame } from "../../parts.ts";
import { clamp, mix, smooth, toward } from "../../ease.ts";
import type { Memory } from "./memory.ts";
import { FISH_HELD, SHARK_HELD } from "./sizes.ts";

const { sin, cos, abs, hypot } = Math;

/** Goals for one frame. One object is used for all animals. */
const goal = { wave: 0, beat: 0, jaw: 0, lid: 0, tilt: 0, look: 0, glow: 0, flap: 0, roll: 0, size: 1, r: 1, g: 1, b: 1 };
type Goal = typeof goal;

/** Extra place and turn that a mood adds, read by the caller after `act`. */
export const extra = { x: 0, y: 0, z: 0, yaw: 0, pitch: 0 };

const tint = (g: Goal, r: number, gr: number, b: number) => { g.r = r; g.g = gr; g.b = b; };

/** The sad part of being in a bubble, and the funny part. */
function held(g: Goal, m: Memory, t: Thing, time: number): void {
  const s = t.id * 1.7, push = sin(time * 5.2 + s);
  g.beat = 3.2; g.wave = 0.12; g.flap = 0.55 * sin(time * 15 + s);
  g.lid = -1; g.tilt = -0.25; g.jaw = 0.3 + 0.2 * sin(time * 6 + s); g.glow = 0.8;
  g.look = 0.4 * sin(time * 3.4 + s);
  // It bumps its nose against the bubble, turns over and tries again.
  g.roll = 0.5 * sin(time * 1.7 + s);
  extra.yaw = time * 1.1 + s + 0.5 * sin(time * 2.3 + s);
  extra.z = 0.1 * push * t.hz;
  if (m.dizzy) { g.lid = 0.35; g.tilt = -0.6; g.beat = 0.7; g.flap = 0.15; g.jaw = 0.55; g.look = sin(time * 7); g.roll = 0.5 * sin(time * 2.6); extra.yaw = time * 2.2; }
}

function fish(g: Goal, m: Memory, t: Thing, time: number): void {
  g.wave = 0.075; g.beat = 1.5 + hypot(t.vx, t.vy, t.vz) * 0.12; g.jaw = 0.05 + 0.04 * sin(time * 3 + t.id); g.lid = -0.6; g.flap = 0.3 * sin(time * 5 + t.id);
  if (t.mood === "warn") { g.lid = -0.35; g.tilt = 0.55; g.jaw = 0.55; g.glow = 1.7; g.beat += 1.2; tint(g, 1.22, 1.08, 0.92); }
  else if (t.mood === "attack") { g.lid = 0; g.tilt = 0.7; g.jaw = 0.7; g.glow = 2; g.beat += 2; }
  else if (t.mood === "slowed") { g.lid = 0.25; g.tilt = -0.3; g.beat = 0.7; g.glow = 0.6; tint(g, 0.72, 0.95, 1.25); }
  else if (t.mood === "angry") {
    g.lid = 0.05; g.tilt = 0.95; g.jaw = 0.5 + 0.2 * sin(time * 20); g.glow = 2; g.beat = 5; tint(g, 1.55, 0.62, 0.5);
    extra.x = 0.05 * sin(time * 47); extra.y = 0.04 * sin(time * 39);
  }
  if (t.skin === "puff") {
    g.size = 1.08 * (1 - 0.06 * t.a);
    if (t.a > 0.3) { g.lid = -0.9; g.tilt = 0.35; g.wave = 0.02; g.flap = 0.6 * sin(time * 22); g.jaw = 0.1; }
  }
  // Only the light of an angler shows until it is near. A faint outline stays for a sharp eye.
  if (t.skin === "angler" && t.a > 0.5 && t.mood !== "trapped") { tint(g, 0.03, 0.035, 0.07); g.glow = 0.05; g.lid = 0.6; g.tilt = 0; g.jaw = 0; g.beat = 0.8; }
}

/** After its charges it swims slowly with an open side: one bubble is enough. */
export const isTired = (t: Thing): boolean => t.kind === "shark" && t.a > 0 && t.need === 1 && (t.mood === "calm" || t.mood === "slowed") && abs(t.yaw) > 0.9;

function shark(g: Goal, t: Thing, time: number, reduced: boolean): void {
  g.wave = 0.062; g.beat = 0.75 + abs(t.vx) * 0.09; g.jaw = 0.12; g.tilt = 0.16; g.lid = 0; g.glow = 1; g.flap = 0.1 * sin(time * 1.4 + t.id);
  if (isTired(t)) {
    g.lid = 0.42; g.tilt = -0.5; g.jaw = 0.34 + 0.14 * sin(time * 7); g.beat = 0.45; g.glow = 1.7 + 0.7 * sin(time * 5); g.flap = -0.35; g.wave = 0.045;
    extra.pitch = 0.12 + 0.06 * sin(time * 2);
  } else if (t.mood === "warn") {
    // It draws back like a spring, opens its mouth and lifts its fins.
    const k = smooth(0, 1.4, t.moodT);
    g.jaw = 0.35 + 0.45 * k; g.tilt = 0.72; g.lid = 0.1; g.glow = 1.6 + 1.2 * k; g.flap = 0.5; g.beat = 1.1 + 2.6 * k; g.wave = 0.05 + 0.03 * k;
    extra.z = 1.1 * k; if (!reduced) extra.x = 0.05 * k * sin(time * 41);
  } else if (t.mood === "attack") {
    g.jaw = 0.95; g.tilt = 0.85; g.lid = 0.12; g.glow = 2.6; g.flap = -0.3; g.beat = 3.4; g.wave = 0.05;
  } else if (t.mood === "slowed") {
    g.jaw = 0.2; g.tilt = -0.2; g.lid = 0.3; g.glow = 0.8; g.beat = 0.4; g.wave = 0.04; tint(g, 0.72, 0.95, 1.2);
    extra.x = 0.08 * sin(time * 9);
  } else if (t.mood === "angry") {
    g.jaw = 0.6 + 0.3 * sin(time * 17); g.tilt = 1; g.lid = 0.05; g.glow = 2.6; g.beat = 3; g.flap = 0.5; tint(g, 1.5, 0.66, 0.6);
    if (!reduced) extra.x = 0.09 * sin(time * 39);
  }
}

function whale(g: Goal, m: Memory, t: Thing, time: number, side: number): void {
  g.wave = 0.036; g.beat = 0.17; g.flap = 0.34 * sin(time * 0.75 + t.id); g.lid = -0.25 + 0.7 * smooth(0.93, 1, sin(time * 0.8 + t.id)); g.glow = 1;
  g.look = clamp(side * 0.12, -0.35, 0.35);
  if (t.mood === "warn") { g.lid = -0.6; g.glow = 1.8; }
}

/** Popped: it whirls away, small and surprised, while its bubble bursts. */
function gone(m: Memory, t: Thing): void {
  const k = clamp((t.moodT - 0.055) / 0.28);
  m.size = (1 + 0.25 * sin(Math.min(k * 5, 1) * Math.PI)) * (1 - k * k);
  m.pose.lid = -1; m.pose.tilt = -0.5; m.pose.jaw = 0.8;
  extra.yaw = k * 13; extra.y = 2.4 * k; extra.z = -5 * k;
  m.roll += 0.3 * k;
}

/** Moves the pose of one animal by one frame and fills `extra`. */
export function act(t: Thing, m: Memory, frame: Frame): void {
  const { dt, time } = frame, p = m.pose, g = goal;
  extra.x = extra.y = extra.z = extra.yaw = extra.pitch = 0;
  if (t.mood === "gone") return gone(m, t);
  g.jaw = g.tilt = g.look = g.roll = g.flap = g.lid = 0; g.size = g.glow = 1; g.wave = 0.07; g.beat = 1; tint(g, 1, 1, 1);
  if (t.kind === "fish") fish(g, m, t, time);
  else if (t.kind === "shark") shark(g, t, time, frame.reduced);
  else whale(g, m, t, time, frame.x - t.x);
  if (t.mood === "trapped") {
    held(g, m, t, time);
    g.size = t.kind === "shark" ? SHARK_HELD : FISH_HELD;
  } else m.dizzy = false;

  const k = m.fresh ? 1 : 1 - Math.exp(-dt * (t.mood === "slowed" ? 6 : 13)), to = (now: number, end: number) => mix(now, end, k);
  p.wave = to(p.wave, g.wave); p.jaw = to(p.jaw, g.jaw); p.flap = to(p.flap, g.flap);
  p.lid = to(p.lid, g.lid); p.tilt = to(p.tilt, g.tilt); p.look = to(p.look, g.look); p.glow = to(p.glow, g.glow);
  p.r = to(p.r, g.r); p.g = to(p.g, g.g); p.b = to(p.b, g.b);
  m.roll = to(m.roll, g.roll);
  m.size = to(m.size, g.size);
  m.cycle += dt * g.beat;
  p.phase = m.cycle;
  // The body bends into its turns.
  const turning = m.fresh || dt <= 0 ? 0 : clamp((t.yaw - m.yaw) / Math.max(dt, 0.004), -5, 5);
  p.turn = toward(p.turn, t.mood === "trapped" ? 0.16 * sin(time * 4 + t.id) : -turning * 0.055, 7, dt);
  m.yaw = t.yaw;
  // A trapped puff lets its air out. A fresh one blinks at the size it had.
  p.puff = t.skin === "puff" ? toward(p.puff, t.mood === "trapped" ? 0.25 + 0.2 * abs(sin(time * 5)) : t.a * (1 + 0.05 * cos(time * 26)), m.fresh ? 99 : 14, dt) : 0;
  m.bump = Math.max(0, m.bump - dt * 4);
  p.glow += m.bump * 1.5;
  m.fresh = false;
}

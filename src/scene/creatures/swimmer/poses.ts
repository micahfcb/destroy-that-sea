/**
 * The poses of the swimmer. Directions are the figure's own: up +y, face +z. When it swims flat, up is forward and
 * its back is on top. A pose is plain numbers, so poses can be mixed by weight and nothing ever jumps.
 */
const TURN = Math.PI * 2;
const { sin, cos, max, min, abs, PI } = Math;
export const smooth = (a: number, b: number, x: number) => { const t = min(max((x - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };

/** What the picture knows about the swimmer in this frame. All shares run from 0 to 1. */
export type Drive = {
  dt: number;
  time: number;
  /** Arm and leg cycle from the rules. */
  stroke: number;
  /** Side speed and up speed in m/s, smoothed. */
  vx: number; vy: number;
  /** Share of dolphin kick instead of crawl. */
  dive: number;
  /** The right arm aims forward. `recoil` jumps to 1 with each bubble. */
  aim: number; recoil: number;
  /** 0 at the hit to 1 when it is over, or -1. */
  tumble: number;
  /** Upright, arms up. */
  cheer: number;
  /** Upright and calm, for the shop. */
  stand: number;
  /** In the air before the splash. */
  leap: number;
  /** Tired after a loss: hangs and sinks. */
  limp: number;
  reduced: boolean;
};

/** One arm: where the hand is seen from the shoulder, and where the elbow points. */
export type Arm = { out: number; ahead: number; back: number; elbowOut: number; elbowAhead: number; elbowBack: number };
export type Leg = { hip: number; knee: number; foot: number; tip: number; spread: number };
/** lean: the whole body forward. rise: up. The rest are turns of one part. */
type Trunk = { lean: number; roll: number; chest: number; chestTwist: number; chestSide: number; nod: number; look: number; tilt: number; rise: number };
export type Body = { trunk: Trunk; left: Arm; right: Arm; legL: Leg; legR: Leg };

const arm = (): Arm => ({ out: 0, ahead: 0, back: 0, elbowOut: 1, elbowAhead: 0, elbowBack: 0 });
const leg = (): Leg => ({ hip: 0, knee: 0, foot: 0, tip: 0, spread: 0 });
export const body = (): Body => ({
  trunk: { lean: 0, roll: 0, chest: 0, chestTwist: 0, chestSide: 0, nod: 0, look: 0, tilt: 0, rise: 0 },
  left: arm(), right: arm(), legL: leg(), legR: leg(),
});
const PARTS = ["trunk", "left", "right", "legL", "legR"] as const;
const KEYS = PARTS.map((p) => Object.keys(body()[p]));
/** Moves `a` toward `b` by the share k. */
export function blend(a: Body, b: Body, k: number): void {
  for (let i = 0; i < PARTS.length; i++) {
    const x = a[PARTS[i]] as Record<string, number>, y = b[PARTS[i]] as Record<string, number>, keys = KEYS[i];
    for (let j = 0; j < keys.length; j++) x[keys[j]] += (y[keys[j]] - x[keys[j]]) * k;
  }
}
function setArm(a: Arm, out: number, ahead: number, back: number, elbowOut = 1, elbowAhead = 0, elbowBack = 0): void {
  a.out = out; a.ahead = ahead; a.back = back; a.elbowOut = elbowOut; a.elbowAhead = elbowAhead; a.elbowBack = elbowBack;
}
function setLeg(l: Leg, hip: number, knee: number, foot: number, tip: number, spread: number): void {
  l.hip = hip; l.knee = knee; l.foot = foot; l.tip = tip; l.spread = spread;
}
function setTrunk(t: Trunk, lean: number, roll: number, chest: number, nod: number, rise = 0): void {
  t.lean = lean; t.roll = roll; t.chest = chest; t.nod = nod; t.rise = rise;
  t.chestTwist = t.chestSide = t.look = t.tilt = 0;
}

/** The way of a hand in the crawl: [moment, out, ahead, back]. It reaches, pulls below, leaves at the hip and swings over. */
const PATH: readonly (readonly [number, number, number, number])[] = [
  [0, 0.0, 0.46, 0.03], [0.14, 0.02, 0.42, -0.14], [0.32, 0.03, 0.06, -0.36], [0.5, 0.05, -0.3, -0.16],
  [0.6, 0.12, -0.32, 0.08], [0.72, 0.24, -0.08, 0.26], [0.86, 0.14, 0.26, 0.24],
];
function onPath(t: number, c: 1 | 2 | 3): number {
  const n = PATH.length;
  let i = n - 1;
  while (PATH[i][0] > t) i--;
  const p0 = PATH[(i + n - 1) % n], p1 = PATH[i], p2 = PATH[(i + 1) % n], p3 = PATH[(i + 2) % n];
  const f = (t - p1[0]) / ((i === n - 1 ? 1 : p2[0]) - p1[0]), f2 = f * f, f3 = f2 * f;
  return (2 * f3 - 3 * f2 + 1) * p1[c] + ((f3 - 2 * f2 + f) * (p2[c] - p0[c])) / 2 + (3 * f2 - 2 * f3) * p2[c] + ((f3 - f2) * (p3[c] - p1[c])) / 2;
}
function crawlArm(a: Arm, stroke: number): void {
  const t = stroke - Math.floor(stroke);
  setArm(a, onPath(t, 1), onPath(t, 2), onPath(t, 3), 0.8, 0.25, 0.35 + 1.1 * smooth(0.52, 0.72, t) * (1 - smooth(0.86, 1, t)));
}
const flutter = (l: Leg, t: number, big: number, spread = 0.045) =>
  setLeg(l, sin(t) * 0.23 * big - 0.05, max(0, 0.12 - 0.24 * cos(t)) * big + 0.02, -0.22 * cos(t - 0.5) * big, -0.55 * cos(t - 1.2) * big, spread);

export function crawl(b: Body, d: Drive): void {
  const t = d.stroke * TURN, k = b.trunk;
  crawlArm(b.right, d.stroke);
  crawlArm(b.left, d.stroke + 0.5);
  // The body rolls with the arms: the side of the arm in the air is up. The hips follow a moment later.
  setTrunk(k, 0, sin(t - 0.15) * 0.34, -0.08, -0.3);
  k.chestTwist = sin(t) * 0.16;
  k.chestSide = sin(t) * 0.07;
  k.look = sin(t) * 0.1;
  // Small and quick, so that the line from hand to fin stays one curve and no sole fills the picture.
  flutter(b.legL, t * 3, 0.55);
  flutter(b.legR, t * 3 + PI, 0.55);
}
/** One wave from the hands to the toes. */
export function dolphin(b: Body, d: Drive): void {
  const t = d.stroke * TURN * 2;
  setArm(b.left, -0.1, 0.45, 0.03 - sin(t + 0.6) * 0.05, 1, 0.3, 0.2);
  setArm(b.right, -0.1, 0.45, 0.03 - sin(t + 0.6) * 0.05, 1, 0.3, 0.2);
  setTrunk(b.trunk, -sin(t - 0.2) * 0.12, 0, sin(t) * 0.24, -0.2 - sin(t) * 0.14, sin(t + 0.5) * 0.045);
  for (const l of [b.legL, b.legR]) setLeg(l, sin(t - 1.2) * 0.28, 0.26 - 0.3 * cos(t - 1), sin(t - 2.5) * 0.28, sin(t - 3.1) * 0.7, -0.03);
}
/** Only the upper body aims, so this changes the pose that is there. */
export function aim(b: Body, d: Drive): void {
  setArm(b.right, 0.02, 0.46 - d.recoil * 0.13, 0.06 + d.recoil * 0.08, 0.9, -0.2, 0.3);
  setArm(b.left, 0.16, -0.3, 0.02, 0.8, 0, 0.6);
  b.trunk.roll = b.trunk.roll * 0.3 - 0.2;
  b.trunk.chestTwist = -0.18 + d.recoil * 0.14;
  b.trunk.nod = -0.42;
}
export function tumble(b: Body, d: Drive): void {
  const t = d.time * 11;
  setArm(b.left, 0.36, 0.2 + sin(t) * 0.12, cos(t) * 0.12, 1, 0, 0.4);
  setArm(b.right, 0.36, 0.2 + sin(t + 2) * 0.12, cos(t + 2) * 0.12, 1, 0, 0.4);
  setTrunk(b.trunk, 0, 0, 0.3, 0.2 + sin(t) * 0.1);
  flutter(b.legL, t, 1.5, 0.4);
  flutter(b.legR, t + 2, 1.5, 0.4);
}
export function cheer(b: Body, d: Drive): void {
  const t = d.time * 7.5;
  setArm(b.left, 0.2 + sin(t) * 0.06, 0.4, 0.02, 1, 0.1, 0.1);
  setArm(b.right, 0.2 - sin(t) * 0.06, 0.4, 0.02, 1, 0.1, 0.1);
  setTrunk(b.trunk, 0, sin(t / 2) * 0.2, 0, -0.12, abs(sin(t / 2)) * 0.12);
  b.trunk.tilt = -sin(t / 2) * 0.16;
  flutter(b.legL, t, 0.8);
  flutter(b.legR, t + PI, 0.8);
}
/** Floats upright and waits. */
export function stand(b: Body, d: Drive): void {
  const t = d.time * 1.7;
  setArm(b.left, 0.26 + sin(t) * 0.03, -0.26, -0.08, 1, -0.2, 0.9);
  setArm(b.right, 0.26 - sin(t) * 0.03, -0.25, -0.08, 1, -0.2, 0.9);
  setTrunk(b.trunk, 0, 0, sin(t) * 0.03, 0, sin(t) * 0.025);
  b.trunk.tilt = sin(t * 0.5) * 0.09;
  b.trunk.look = sin(t * 0.37) * 0.2;
  for (const [l, p] of [[b.legL, 0], [b.legR, PI]] as const) {
    setLeg(l, -0.14 + sin(t * 1.6 + p) * 0.12, 0.3 + sin(t * 1.6 + p + 1) * 0.12, -0.55, -0.2 + sin(t * 1.6 + p - 0.6) * 0.25, 0.12);
  }
}
export function limp(b: Body, d: Drive): void {
  const t = d.time * 1.1;
  setArm(b.left, 0.3, 0.1 + sin(t) * 0.05, -0.28, 1, 0, 0.8);
  setArm(b.right, 0.3, 0.1 - sin(t) * 0.05, -0.28, 1, 0, 0.8);
  setTrunk(b.trunk, -0.25, sin(t) * 0.2, 0.35, 0.35);
  for (const l of [b.legL, b.legR]) setLeg(l, -0.5, 0.5, 0.1, sin(t) * 0.2, 0.12);
}
export function leap(b: Body, d: Drive): void {
  setArm(b.left, -0.08, 0.46, 0.05, 1, 0.2, 0.2);
  setArm(b.right, -0.08, 0.46, 0.05, 1, 0.2, 0.2);
  setTrunk(b.trunk, 0.35 * d.leap, 0, 0.12, -0.3);
  for (const l of [b.legL, b.legR]) setLeg(l, 0.12, 0.25, 0, 0, 0.03);
}

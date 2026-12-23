/**
 * The city at the end of the robot sea: a machine that people live in. In the middle a tall tower with three turning
 * rings, around it round towers, domes full of light, and trains that run between them on high bridges.
 * Light climbs all of it in the beat of the sea. Three layers, each paler than the one in front.
 */
import { BufferAttribute, BufferGeometry, Color, Euler, Float32BufferAttribute, Group, InstancedMesh, Matrix4, Mesh, Quaternion, Vector3 } from "three";
import { clamp, mix, smooth } from "../ease.ts";
import { glows, toy } from "../kit.ts";
import { between, pick, random } from "../random.ts";
import type { Skyline } from "./look.ts";
import { type Band, bandAt, paintRobotCity } from "./robotPaint.ts";
import { BEAT } from "./robotSea.ts";

type Lamp = [x: number, y: number, z: number, radius: number, color: number, power?: number];
type P = readonly [number, number, number];
const CYAN = 0x4fe4ff, PINK = 0xff5fd0, WHITE = 0xd4f8ff, VIOLET = 0x9a7cff;
const SILVER = [0xd6e2ee, 0xb8c8e0, 0xa8b4dc, 0xc4d8e0, 0x98b8cc], FAR = new Color(0x5a58a8);
const { sin, cos, PI } = Math, tone = new Color(), a = new Vector3(), b = new Vector3();

/** One step of a round shape: radius and height, and the band between this ring and the next one. */
type Step = readonly [radius: number, y: number, band?: Band, hex?: number, glow?: number];

export class Builder {
  private pos: number[] = []; private normal: number[] = []; private uv: number[] = []; private color: number[] = []; private glow: number[] = []; private index: number[] = [];
  /** 0 near, 1 lost in the evening. */
  far = 0;
  private vertex(p: P, n: P, u: number, v: number, hex: number, glow: number) {
    this.pos.push(...p); this.normal.push(...n); this.uv.push(u, v);
    tone.setHex(hex).multiplyScalar(mix(0.72, 1, smooth(0, 14, p[1]))).lerp(FAR, this.far * 0.6);
    this.color.push(tone.r, tone.g, tone.b); this.glow.push(glow * (1 - this.far * 0.35));
  }
  /** Lower left, lower right, upper right, upper left, seen from outside. `long`: pictures side by side. */
  quad(p: readonly [P, P, P, P], band: Band = "plain", hex = 0xffffff, glow = 0, long = 1) {
    const [v0, v1] = bandAt(band), k = this.pos.length / 3;
    const n = a.set(p[1][0] - p[0][0], p[1][1] - p[0][1], p[1][2] - p[0][2]).cross(b.set(p[3][0] - p[0][0], p[3][1] - p[0][1], p[3][2] - p[0][2])).normalize().toArray();
    p.forEach((q, i) => this.vertex(q, n, i === 1 || i === 2 ? long : 0, i < 2 ? v0 : v1, hex, glow));
    this.index.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  box(x: number, y: number, z: number, w: number, h: number, d: number, hex: number, glow = 0, band: Band = "plain") {
    const l = x - w / 2, r = x + w / 2, t = y + h, f = z + d / 2, k = z - d / 2, long = Math.max(0.1, w / 24);
    this.quad([[l, y, f], [r, y, f], [r, t, f], [l, t, f]], band, hex, glow, long);
    this.quad([[r, y, f], [r, y, k], [r, t, k], [r, t, f]], band, hex, glow, d / 24);
    this.quad([[l, y, k], [l, y, f], [l, t, f], [l, t, k]], band, hex, glow, d / 24);
    this.quad([[l, t, f], [r, t, f], [r, t, k], [l, t, k]], "plain", hex, 0);
  }
  /** Rings around an upright line. Each step has its own edge, so floors and ledges stay sharp. `flat` presses it in z. */
  round(x: number, z: number, steps: readonly Step[], sides: number, around: number, flat = 1) {
    for (let i = 0; i + 1 < steps.length; i++) {
      const [r0, y0, band = "steel", hex = 0xffffff, glow = 1] = steps[i], [r1, y1] = steps[i + 1], [v0, v1] = bandAt(band), k = this.pos.length / 3;
      const long = Math.hypot(r1 - r0, y1 - y0) || 1, out = (y1 - y0) / long, up = (r0 - r1) / long;
      for (let j = 0; j <= sides; j++) {
        const w = (j / sides) * 2 * PI, s = sin(w), c = cos(w), u = (j / sides) * around;
        this.vertex([x + s * r0, y0, z + c * r0 * flat], [s * out, up, c * out], u, v0, hex, glow);
        this.vertex([x + s * r1, y1, z + c * r1 * flat], [s * out, up, c * out], u, v1, hex, glow);
      }
      for (let j = 0; j < sides; j++) { const q = k + j * 2; this.index.push(q, q + 2, q + 3, q, q + 3, q + 1); }
    }
  }
  /** A bar with four sides along a line of points. */
  rail(points: readonly P[], w: number, h: number, hex: number, band: Band, glow: number, top = 0x46547e) {
    for (let i = 0; i + 1 < points.length; i++) {
      const [x0, y0, z0] = points[i], [x1, y1, z1] = points[i + 1], long = Math.hypot(x1 - x0, z1 - z0) / 8;
      this.quad([[x0, y0 - h, z0 + w], [x1, y1 - h, z1 + w], [x1, y1, z1 + w], [x0, y0, z0 + w]], band, hex, glow, long);
      this.quad([[x0, y0, z0 + w], [x1, y1, z1 + w], [x1, y1, z1 - w], [x0, y0, z0 - w]], "steel", top, 0.4, long);
      this.quad([[x0, y0 - h, z0 - w], [x1, y1 - h, z1 - w], [x1, y1 - h, z1 + w], [x0, y0 - h, z0 + w]], "plain", 0x3a4470, 0);
    }
  }
  /** A flat ring, lying, with light on its outer and inner side. */
  hoop(radius: number, thick: number, high: number, sides: number, hex: number, light: number) {
    this.round(0, 0, [[radius, -high, "line", light, 1.5], [radius, high, "steel", hex, 0.4], [radius - thick, high, "line", light, 1.2], [radius - thick, -high, "steel", hex, 0.4], [radius, -high]], sides, Math.round(radius * 1.2));
  }
  build() {
    const g = new BufferGeometry();
    for (const [name, data, size] of [["position", this.pos, 3], ["normal", this.normal, 3], ["uv", this.uv, 2], ["color", this.color, 3], ["aGlow", this.glow, 1]] as const) g.setAttribute(name, new Float32BufferAttribute(data, size));
    g.setIndex(new BufferAttribute(new Uint32Array(this.index), 1));
    return g;
  }
}

/** A round tower. `kind`: 0 stacked drums, 1 a smooth pill, 2 fins under a plate, 3 a waist like a cooling tower. */
export function tower(w: Builder, x: number, z: number, r: number, h: number, kind: number, hex: number, light: number, lamps: Lamp[], sides = 18, flat = 1) {
  const around = Math.max(1, Math.round(r * 0.55)), base = -1;
  if (kind === 0) {
    const steps: Step[] = [], cuts = [1, 0.8, 0.58];
    let y = base;
    for (const [i, k] of cuts.entries()) {
      const next = y + h * [0.46, 0.32, 0.2][i];
      steps.push([r * k, y, i === 1 ? "ribbon" : "rooms", hex, 1], [r * k, next, "line", light, 1.3], [r * k * 1.05, next + 0.7, "steel", hex, 0.4]);
      y = next + 0.7;
    }
    steps.push([r * 0.3, y, "steel", hex, 0.4], [r * 0.24, y + h * 0.1, "plain", light, 1.4], [0.05, y + h * 0.13]);
    w.round(x, z, steps, sides, around, flat);
    lamps.push([x, y + h * 0.12, z, 2, light, 0.7]);
  } else if (kind === 1) {
    const top = base + h, dome: Step[] = [0.3, 0.6, 0.85].map((t) => [r * cos(t * PI * 0.5), top + r * 0.9 * sin(t * PI * 0.5), "dome", hex, 1]);
    w.round(x, z, [[r, base, "rooms", hex, 1], [r, base + h * 0.5, "rooms", hex, 1], [r, top - 0.8, "line", light, 1.4], [r, top, "dome", hex, 1], ...dome, [0.05, top + r * 0.9]], sides, around, flat);
    lamps.push([x, top + r * 0.6, z + r * 0.4, r * 1.3, light, 0.32]);
  } else if (kind === 2) {
    const top = base + h;
    w.round(x, z, [[r, base, "fins", hex, 1], [r, base + h * 0.5, "fins", hex, 1], [r, top - 1.2, "steel", hex, 0.5], [r * 1.5, top, "line", light, 1.5], [r * 1.5, top + 0.9, "steel", hex, 0.5], [r * 0.9, top + 1.5, "ribbon", hex, 1], [r * 0.8, top + 4, "steel", hex, 0.5], [0.12, top + 5.2, "plain", light, 1], [0.05, top + 9]], sides, around, flat);
    lamps.push([x, top + 9, z, 1.4, PINK, 0.8]);
  } else {
    const at = (t: number) => r * (1 - 0.42 * sin(clamp(t * 1.25) * PI * 0.62) + 0.3 * smooth(0.7, 1, t));
    const cuts = [0, 0.16, 0.32, 0.5, 0.68, 0.84, 0.97];
    const steps: Step[] = cuts.map((t, i) => [at(t), base + h * t, i % 3 === 2 ? "ribbon" : i === 6 ? "line" : "rooms", i === 6 ? light : hex, i === 6 ? 1.5 : 1]);
    w.round(x, z, [...steps, [at(1), base + h, "steel", hex, 0.4], [at(1) * 0.86, base + h, "plain", light, 0.9], [0.05, base + h - 1]], sides, around, flat);
    lamps.push([x, base + h + 0.8, z, r * 1.4, light, 0.34]);
  }
}

/** A dome full of light on a round foot, with a small garden of lamps in it. */
export function dome(w: Builder, x: number, z: number, r: number, light: number, lamps: Lamp[]) {
  const steps: Step[] = [[r * 1.16, -2, "steel", SILVER[0], 0.6], [r * 1.16, 1.4, "line", light, 1.4], [r * 1.16, 2.2, "steel", SILVER[1], 0.5], [r, 2.6, "fins", SILVER[0], 1], [r, 3.8, "dome", light, 1]];
  for (let i = 1; i < 6; i++) steps.push([r * cos((i / 6) * PI * 0.5), 3.8 + r * 0.92 * sin((i / 6) * PI * 0.5), "dome", i % 2 ? 0xd8ecff : light, 1]);
  steps.push([r * 0.1, 3.8 + r * 0.92, "plain", light, 1.4], [0.05, 3.8 + r * 1.2]);
  w.round(x, z, steps, 26, 2);
  lamps.push([x, 3.8 + r * 0.4, z + r * 0.8, r * 1.4, light, 0.2], [x, 3.8 + r * 1.15, z, 1.2, WHITE, 0.5]);
}

const HEART = { x: 0, z: -24 };
/** The three rings: height, radius, lean, turns per second. */
const RINGS = [[14.6, 11.5, 0.27, 0.05], [21.4, 8, -0.34, -0.075], [26.6, 5, 0.26, 0.11]] as const;
/** The camera at the arrival sees 35 m up, and the tip of the tower must be in the picture. */
const LOW = 0.6;
/** The bridges of the trains, from left to right. */
const LINES = [
  { y: 7.4, at: (x: number) => -5.5 - 5.5 * cos(x * 0.045), speed: 9, cars: 6, light: CYAN },
  { y: 14.5, at: (x: number) => -31 + 6 * cos(x * 0.04), speed: -12, cars: 7, light: PINK },
] as const;
const EDGE = 74;

function heart(w: Builder, lamps: Lamp[]) {
  const { x, z } = HEART, s = SILVER[0], cool = SILVER[1];
  w.round(x, z, ([
    [9.5, -1, "fins", s, 1], [7.6, 6, "line", CYAN, 1.6], [7.9, 7, "steel", s, 0.5], [6.2, 7.6, "rooms", cool, 1], [4.7, 15, "rooms", cool, 1], [4.1, 22, "line", PINK, 1.6], [4.3, 22.9, "steel", s, 0.5],
    [3.5, 23.3, "ribbon", s, 1.1], [2.9, 32, "line", CYAN, 1.6], [4.6, 33.4, "rooms", s, 1.2], [4.6, 35.6, "line", WHITE, 1.6], [4.6, 36.4, "steel", s, 0.5], [2, 37.4, "fins", cool, 1], [1.3, 43, "steel", s, 0.5], [0.5, 44, "plain", CYAN, 1.7], [0.16, 53, "plain", WHITE, 1.7], [0.02, 56],
  ] as Step[]).map(([q, y, band, hex, glow]): Step => [q * 0.94, y * LOW, band, hex, (glow ?? 1) * 0.8]), 30, 3);
  // Four legs lean on it, so it stands wide.
  for (let i = 0; i < 6; i++) {
    const t = (i + 0.5) * (PI / 3), out: P = [x + sin(t) * 15, -1, z + cos(t) * 13];
    for (let k = 0; k < 5; k++) {
      const p = (q: number): P => [mix(out[0], x + sin(t) * 4.6, 1 - (1 - q) ** 2), mix(-1, 11, q), mix(out[2], z + cos(t) * 4.6, 1 - (1 - q) ** 2)], c = p(k / 5), d = p((k + 1) / 5), n = 0.75 - k * 0.09, m = n - 0.09;
      w.quad([[c[0] - n, c[1], c[2] + n], [c[0] + n, c[1], c[2] + n], [d[0] + m, d[1], d[2] + m], [d[0] - m, d[1], d[2] + m]], "steel", s, 0.6, 0.06);
      const side = sin(t) > 0 ? -1 : 1;
      w.quad(side > 0 ? [[c[0] + n, c[1], c[2] + n], [c[0] + n, c[1], c[2] - n], [d[0] + m, d[1], d[2] - m], [d[0] + m, d[1], d[2] + m]] : [[c[0] - n, c[1], c[2] - n], [c[0] - n, c[1], c[2] + n], [d[0] - m, d[1], d[2] + m], [d[0] - m, d[1], d[2] - m]], "plain", cool, 0);
    }
  }
  lamps.push([x, 33, z, 3.6, WHITE, 0.7], [x, 20.8, z + 4, 8, CYAN, 0.32], [x, 13.4, z + 4, 8, PINK, 0.28], [x, 4, z + 9, 10, CYAN, 0.16], [x, 27.6, z + 1, 5, CYAN, 0.4]);
}

function city(w: Builder, small: Builder, lamps: Lamp[]) {
  const r = random(808);
  heart(w, lamps);
  // The front: a round terrace with steps to the water, and low houses with round roofs.
  w.round(0, -26, [[33, -5, "steel", 0x8a98b8, 0.5], [33, 0.7, "line", CYAN, 1.5], [33, 1.5, "steel", 0x9aa8c8, 0.4], [29, 1.6, "steel", 0xb0c0d4, 0.7], [29, 2.8, "line", WHITE, 1.2], [29, 3.5, "plain", 0x5a6894, 0], [0.1, 3.6]], 56, 16, 0.86);
  for (const side of [-1, 1]) w.round(side * 47, -24, [[24, -5, "steel", 0x7a88ac, 0.5], [24, 0.2, "line", side < 0 ? PINK : VIOLET, 1.4], [24, 0.9, "steel", 0x8a98bc, 0.5], [20, 1.1, "plain", 0x6a78a4, 0], [0.1, 1.2]], 36, 12, 0.72);
  dome(w, -19.5, -13.5, 6.4, CYAN, lamps);
  dome(w, 21, -14, 5.2, 0xff9ae0, lamps);
  dome(w, 41.5, -13.5, 6.8, 0x9fc4ff, lamps);
  dome(w, -44, -13, 4.6, VIOLET, lamps);
  // Tall ones close to the middle, lower to the sides: the outline is one large tent with a sharp top.
  for (const [x, z, radius, h, kind, color, light] of [
    [-11.5, -33, 3.6, 31, 2, 1, CYAN], [12.5, -34, 4, 27, 0, 3, PINK], [-31, -20, 3.4, 22, 1, 0, CYAN], [31, -21, 3.6, 24, 3, 1, CYAN],
    [-22.5, -31, 4.4, 25, 0, 2, PINK], [23, -33, 3.2, 33, 2, 0, WHITE], [-39, -28, 4.4, 18, 3, 3, PINK], [48, -28, 3.6, 19, 0, 2, CYAN], [39, -33, 3.4, 26, 1, 4, VIOLET], [-52, -22, 3.2, 15, 1, 1, CYAN], [56, -20, 3, 12, 3, 0, PINK], [-33, -38, 3.4, 30, 2, 4, VIOLET], [-60, -28, 3, 11, 0, 3, VIOLET],
  ] as const) tower(w, x, z, radius, h * 0.7, kind, SILVER[color], light, lamps);
  // The quay: one long curved edge of light, so the city stands in the sea and not on a beach.
  const edge = (x: number) => 7.5 - 0.0016 * x * x;
  for (let i = 0; i < 30; i++) {
    const x0 = -84 + i * 5.6, x1 = x0 + 5.6, z0 = edge(x0), z1 = edge(x1), wall = i % 5 === 2 ? "rooms" : "steel";
    w.quad([[x0, 0.75, z0], [x1, 0.75, z1], [x1, 1.35, z1], [x0, 1.35, z0]], "line", CYAN, 1.5, 0.7);
    w.quad([[x0, -5, z0], [x1, -5, z1], [x1, 0.75, z1], [x0, 0.75, z0]], wall, 0x7686ac, 0.6, 0.35);
    w.quad([[x0, 1.35, z0], [x1, 1.35, z1], [x1, 1.35, z1 - 3.4], [x0, 1.35, z0 - 3.4]], "steel", 0x46547e, 0.9, 0.35);
    w.quad([[x0, 1.35, z0 - 3.4], [x1, 1.35, z1 - 3.4], [x1, 1.35, -30], [x0, 1.35, -30]], "plain", 0x3c4a78, 0);
    if (i % 2) lamps.push([x0, 1.5, z0 + 0.4, 1.8, i % 4 === 1 ? CYAN : WHITE, 0.4]);
  }
  // Small round houses at the edge of the terraces.
  for (let i = 0; i < 26; i++) {
    const x = -64 + i * 5.1 + between(r, -1, 1), z = -2.5 - 0.0035 * x * x - r() * 2.4;
    if (Math.abs(x) < 5) continue;
    tower(small, x, z - 1, between(r, 1.1, 1.9), between(r, 3, 6.4), pick(r, [1, 1, 3]), pick(r, SILVER), pick(r, [CYAN, WHITE, PINK, VIOLET]), lamps, 12);
  }
  // Behind: many towers, paler and paler.
  for (const [row, z, far] of [[0, -52, 0.45], [1, -70, 0.8]] as const) {
    w.far = far;
    for (let i = 0; i < 17; i++) {
      const x = -84 + i * 10.5 + row * 5 + between(r, -2, 2), tent = 1 - Math.abs(x) / 118, h = 0.72 * (14 + 26 * tent * tent) * between(r, 0.7, 1.15) + row * 5;
      if (Math.abs(x) < 8) continue;
      tower(w, x, z + between(r, -4, 4), between(r, 2.6, 4.4), h, Math.floor(r() * 4), pick(r, SILVER), pick(r, [CYAN, PINK, VIOLET, WHITE]), row ? [] : lamps, 12);
    }
  }
  w.far = 0;
  // The bridges, on slim pylons that stand in the water.
  for (const line of LINES) {
    const points: P[] = [];
    for (let i = 0; i <= 38; i++) { const x = -EDGE + (i * 2 * EDGE) / 38; points.push([x, line.y - 4 * smooth(EDGE - 22, EDGE, Math.abs(x)), line.at(x)]); }
    w.rail(points, 0.75, 0.8, line.light, "line", 1.5);
    for (let i = 2; i < 37; i += 4) {
      const [x, y, z] = points[i];
      w.round(x, z, [[0.75, -6, "steel", SILVER[1], 0.6], [0.42, y - 2, "plain", SILVER[0], 0], [1.1, y - 0.8]], 8, 1);
      lamps.push([x, y - 0.4, z + 1, 1.7, line.light, 0.42]);
    }
  }
  // Landing stages reach toward the swimmer, their feet shine under water.
  for (const [x, long, light] of [[-13, 22, CYAN], [13, 18, PINK], [-34, 15, VIOLET], [34, 17, CYAN]] as const) {
    small.rail([[x - 1.9, 1.3, -1 + long], [x + 1.9, 1.3, -1 + long]], long / 2, 0.5, light, "line", 1.4);
    for (let k = 0; k < 4; k++) for (const s of [-1.6, 1.6]) {
      const z = long / 2 - 2 + 0.5 * long - k * (long / 3.4);
      small.round(x + s, z, [[0.3, -13, "steel", SILVER[1], 0.5], [0.3, 0.8, "steel", SILVER[1], 0.5], [0.16, 3.4, "plain", light, 1.5], [0.3, 3.6, "plain", WHITE, 1.6], [0.05, 4]], 7, 1);
      lamps.push([x + s, 3.8, z, 1.5, light, 0.6]);
      if (k % 2 === 0) lamps.push([x + s, -2.6, z, 2.6, light, 0.5]);
    }
  }
  // Low land and more machines on both sides, until the haze takes them.
  for (let i = 0; i < 44; i++) {
    const side = i % 2 ? 1 : -1, x = side * (82 + i * 9.6 + between(r, -3, 3)), h = (5 + r() * 12) * (1 - i / 50);
    w.far = 0.9;
    w.round(x, -74, [[between(r, 3, 7), -3, r() < 0.5 ? "rooms" : "ribbon", 0x6a78b0, 0.8], [between(r, 2, 4.5), h, "line", pick(r, [CYAN, PINK, VIOLET]), 1.2], [between(r, 2, 4.5), h + 0.8, "plain", 0x6a78b0, 0], [0.1, h + 1.6]], 9, 2);
  }
  w.far = 0;
}

const CARS = LINES.reduce((n, l) => n + l.cars * 2, 0), SHUTTLES = 9;

/** One car of a train, along x: a pill with a band of windows. */
export function car() {
  const w = new Builder(), long = 1.75;
  const side = (y0: number, y1: number, z0: number, z1: number, band: Band, hex: number, glow: number) => {
    w.quad([[-long, y0, z0], [long, y0, z0], [long, y1, z1], [-long, y1, z1]], band, hex, glow, 0.25);
    w.quad([[long, y0, -z0], [-long, y0, -z0], [-long, y1, -z1], [long, y1, -z1]], band, hex, glow, 0.25);
  };
  side(0.05, 0.42, 0.62, 0.72, "plain", 0x7c8cb0, 0); side(0.42, 1.28, 0.72, 0.64, "line", 0xe8f4ff, 1.5); side(1.28, 1.5, 0.64, 0.4, "plain", 0x9cacd0, 0);
  w.quad([[-long, 1.5, 0.4], [long, 1.5, 0.4], [long, 1.5, -0.4], [-long, 1.5, -0.4]], "plain", 0x9cacd0);
  w.quad([[long, 0.05, 0.62], [long, 0.05, -0.62], [long, 1.5, -0.4], [long, 1.5, 0.4]], "plain", 0xffffff, 1.2);
  w.quad([[-long, 0.05, -0.62], [-long, 0.05, 0.62], [-long, 1.5, 0.4], [-long, 1.5, -0.4]], "plain", 0xffffff, 1.2);
  return w.build();
}

export function robotCity(): Skyline {
  const lamps: Lamp[] = [], group = new Group(), map = paintRobotCity(4);
  /** Light climbs from the water to the tops, once in each beat. */
  const climb = /* glsl */ `vGlowBoost = 0.78 + 0.75 * exp(-5.0 * fract(uTime / ${BEAT.toFixed(1)} - position.y / 62.0 + 0.2));`;
  const base = { map, mask: "glow", vertexColors: true, gloss: 0.16, rim: 0x181f4c, far: true } as const;
  const look = toy({ ...base, glow: 1.25, vertex: { bend: climb } }), steady = toy({ ...base, glow: 1.5 });
  const main = new Builder(), small = new Builder();
  city(main, small, lamps);
  const houses = new Mesh(main.build(), look), near = new Mesh(small.build(), look);
  const unit = new Builder();
  unit.hoop(1, 0.085, 0.036, 64, 0xd8e4f2, 0xffffff);
  const rings = new InstancedMesh(unit.build(), steady, RINGS.length), cars = new InstancedMesh(car(), steady, CARS);
  RINGS.forEach((_, i) => rings.setColorAt(i, tone.setHex([CYAN, PINK, CYAN][i]).lerp(new Color(0xffffff), 0.25)));
  let n = 0;
  for (const line of LINES) for (let i = 0; i < line.cars * 2; i++) cars.setColorAt(n++, tone.setHex(line.light).lerp(new Color(0xffffff), 0.45));
  group.add(houses, near, rings, cars);
  for (const mesh of [houses, near, rings, cars]) mesh.frustumCulled = false;
  const m = new Matrix4(), q = new Quaternion(), e = new Euler(), at = new Vector3(), size = new Vector3(), spot = new Vector3();
  return {
    group,
    light: [0x58c8ff, 1],
    update(frame, distance, night) {
      const { z } = group.position, t = frame.time, shine = mix(0.2, 1, night), grow = 1 + smooth(60, 300, distance) * 2.5;
      RINGS.forEach(([y, radius, lean, speed], i) => {
        // The lean itself goes around, so the ring rolls through the air like a coin that comes to rest.
        const turn = t * speed * 2 * PI;
        q.setFromEuler(e.set(lean * cos(turn), 0, lean * sin(turn)));
        rings.setMatrixAt(i, m.compose(at.set(HEART.x, y, HEART.z), q, size.setScalar(radius)));
        // Three lights run along each ring.
        for (let k = 0; k < 3; k++) {
          const w = -turn * 3 + (k * 2 * PI) / 3 + i;
          spot.set(cos(w) * radius, 0, sin(w) * radius).applyQuaternion(q);
          glows.addFar(HEART.x + spot.x, y + spot.y, z + HEART.z + spot.z, 1.7 * grow, i === 1 ? PINK : CYAN, 0.8 * shine);
        }
      });
      rings.instanceMatrix.needsUpdate = true;
      n = 0;
      for (const line of LINES) for (let train = 0; train < 2; train++) {
        const long = 2 * EDGE + 40, way = line.speed * t + train * (long / 2 + 11);
        for (let i = 0; i < line.cars; i++) {
          const x = (((way - i * 3.75 * Math.sign(line.speed)) % long) + long) % long - long / 2, y = line.y - 4 * smooth(EDGE - 22, EDGE, Math.abs(x)), lz = line.at(x);
          const slope = Math.atan2(line.at(x + 1) - line.at(x - 1), 2);
          m.makeRotationY(-slope).setPosition(x, y, lz);
          if (Math.abs(x) > EDGE) m.makeScale(0, 0, 0);
          cars.setMatrixAt(n++, m);
          if (i === 0 && Math.abs(x) < EDGE) glows.addFar(x + Math.sign(line.speed) * 1.8, y + 0.8, z + lz + 1, 2.4 * grow, WHITE, 0.8 * shine);
        }
      }
      cars.instanceMatrix.needsUpdate = true;
      near.visible = distance < 260;
      // Small flyers on their rounds between the towers.
      for (let i = 0; i < SHUTTLES; i++) {
        const w = t * (0.09 + (i % 4) * 0.02) * (i % 2 ? 1 : -1) + i * 2.1, far = 17 + (i % 5) * 6;
        glows.addFar(sin(w) * far * 1.5, 12 + (i % 4) * 6 + 1.5 * sin(t * 0.5 + i), z - 22 + cos(w) * far * 0.6, 0.95 * grow, i % 3 ? WHITE : PINK, 0.85 * shine);
      }
      // Far away the lamps melt into one shine, so fewer and larger ones are enough.
      const skip = distance > 160 ? 3 : 1;
      for (let i = 0; i < lamps.length; i += skip) {
        const [x, y, lz, radius, color, power = 0.6] = lamps[i], beat = 0.75 + 0.6 * Math.exp(-5 * ((((t / BEAT - y / 62 + 0.2) % 1) + 1) % 1));
        glows.addFar(x, y, z + lz, radius * grow, color, power * shine * beat);
      }
    },
  };
}

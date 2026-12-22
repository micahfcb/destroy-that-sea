/**
 * The giant puffer, built at radius 1 with its mouth toward +z. A vain king of the reef: a round belly, thick lips, two
 * teeth, heavy lids and a crown that is too small. `body.ts` moves it. Each part carries its kind and the place where
 * it is fixed, so that it rides on the skin while the skin swells.
 */
import { Clay, tint, type Paint } from "../../creatures/build/clay.ts";
import { Model, add, cross, mirrored, mixRgb, norm, rgb, smooth, type Part, type Rgb, type Rig, type V3 } from "../../creatures/build/model.ts";
import { brick, curve, dot, eye, fin, lathe, lid, loft, spike, tube } from "../../creatures/build/shapes.ts";

/** Kinds of parts. The shader in body.ts knows the same numbers. */
export const KIND = { skin: 0, hold: 1, thorn: 2, eye: 3, lid: 4, brow: 5, side: 6, tail: 7, crown: 8, patch: 9 } as const;
/** Middle of the mouth, its radius when shut, and how far its pull reaches over the face. */
export const MOUTH = { y: -0.2, shut: 0.13, reach: 1.0, open: 0.62 };
export const EYE = { at: [0.42, 0.33, 0.8] as V3, look: [0.3, 0.02, 0.95] as V3, r: 0.24 };

const { sin, cos, abs, PI } = Math;
const ORANGE = rgb(0xff7a22), AMBER = rgb(0xffb52e), PLUM = rgb(0x8a1f5c), CREAM = rgb(0xfff0cf), PINK = rgb(0xff5f94), ROSE = rgb(0xff9a8a);

const on = (kind: number, at: V3): Rig => [kind, at[0], at[1], at[2]];
const both = (m: Model, part: Part, kind: number, at: V3) => m.add(part, on(kind, at)).add(mirrored(part), on(kind, [-at[0], at[1], at[2]]));

const belly = (x: number, y: number, z: number) => y + 0.16 - 0.1 * cos(x * 2.6) - 0.13 * smooth(0.1, 0.9, z) + 0.05 * sin(abs(x) * 9 + z * 4);
/** Spots of a leopard on the back, larger toward the top. */
const spots = (x: number, y: number, z: number) => {
  const u = Math.atan2(x, y + 0.2) * 3.1, v = z * 4.4, row = Math.floor(v), at = u + (row & 1) * 0.5;
  const r = 0.3 + 0.07 * sin(row * 3.7 + Math.floor(at) * 5.1);
  return Math.min(r - Math.hypot(at - Math.floor(at) - 0.5, v - row - 0.5), (y - 0.18 - 0.35 * smooth(0.45, 0.8, z)) * 3, (0.86 - z) * 4);
};

function skin(m: Model, fine: number): Clay {
  const paint: Paint = (x, y, z, _nx, ny, _nz, c) => {
    if (c[3] > 0.3) { // the throat gets dark toward its end, so that it looks deep
      const deep = smooth(0.96, 0.66, z);
      tint(c, rgb(0x2a0a58), deep, 0.95 - 0.75 * deep);
      return;
    }
    if (c[0] > c[1] * 2.6 && z > 0.7) return; // the lips keep their color
    tint(c, ORANGE, 1);
    tint(c, AMBER, smooth(0.35, 0.0, y + ny * 0.05));
    if (spots(x, y, z) > 0) tint(c, PLUM, 1);
    if (belly(x, y, z) < 0) tint(c, CREAM, 1);
    tint(c, ROSE, smooth(0.24, 0.1, Math.hypot(abs(x) - 0.62, y + 0.06, z - 0.72)) * 0.85);
  };
  const body = new Clay()
    .trunk([[1.02, -0.06, 0, 0], [0.86, -0.05, 0.56, 0.5], [0.4, -0.02, 0.9, 0.86], [-0.15, 0, 0.88, 0.86], [-0.72, 0.04, 0.42, 0.46], [-1.12, 0.06, 0.15, 0.2], [-1.3, 0.06, 0, 0]])
    .ball([0.52, -0.1, 0.62], [0.34, 0.3, 0.3], { both: true, k: 0.25 })
    .ring([0, MOUTH.y, 0.97], 0.185, 0.085, { k: 0.05, flat: [1.15, 0.9], color: 0xff4f8a, edge: 0.03 })
    .ball([0, MOUTH.y, 1.0], [0.14, 0.115, 0.42], { cut: true, k: 0.035, color: 0xff3fd0, glow: 1, edge: 0.03 });
  m.add(body.skin({ cell: 0.068 * fine, paint, lines: [belly, spots] }), on(KIND.skin, [0, 0, 0]));
  return body;
}

/** Two crossed strips of plaster that lie on the skin. They show how many stages are done. */
function plaster(m: Model, body: Clay, way: V3, kind: number): void {
  const w = norm(way), side = norm(cross([0, 1, 0], w)), up = cross(w, side), anchor = body.touch(add([0, 0, 0], w, 2), [0, 0, 0]).at;
  const pale = rgb(0x8fe4ff), pad = rgb(0xffffff);
  for (const s of [-1, 1]) m.add(loft({
    u: 8, v: 4, flip: true,
    at: (u, v) => {
      const a = (u - 0.5) * 0.46, b = (v - 0.5) * 0.15, x = (a + b * s) * 0.7, y = (a * s - b) * 0.7, hit = body.touch(add(add(add([0, 0, 0], w, 2), side, x * 2), up, y * 2), add(add([0, 0, 0], side, x), up, y));
      return add(hit.at, hit.out, 0.022 + (s > 0 ? 0.012 : 0));
    },
    color: (u) => (abs(u - 0.5) < 0.17 ? pad : pale),
  }), on(kind, anchor));
}

function crown(m: Model): void {
  const at: V3 = [0.1, 0.86, 0.3], gold = rgb(0xffc01e), light = rgb(0xffe88a), tilt: V3 = [0.16, 1, 0.12];
  const w = norm(tilt), a = norm(cross([0, 0, 1], w)), b = cross(w, a), how = on(KIND.crown, at);
  m.add(lathe(at, w, [[0.19, -0.03], [0.215, 0], [0.215, 0], [0.2, 0.05], [0.2, 0.05], [0.21, 0.13], [0.17, 0.13], [0.16, 0]], (i) => [...(i < 3 ? light : gold), 0.3], 18), how);
  for (let i = 0; i < 5; i++) {
    const t = (i / 5) * PI * 2 + 0.3, base = add(add(add(at, w, 0.11), a, cos(t) * 0.19), b, sin(t) * 0.19), out = norm(add(add(w, a, cos(t) * 0.28), b, sin(t) * 0.28));
    m.add(spike(base, out, 0.16, 0.062, gold, 6, light, 0.35), how);
    m.add(new Clay().ball(add(base, out, 0.17), 0.034, { color: i % 2 ? 0x4ff0ff : 0xff4f9a, glow: 0.9 }).skin({ cell: 0.03 }), how);
  }
}

function fins(m: Model): void {
  const rays = (u: number, v: number): Rgb => mixRgb(mixRgb(PLUM, PINK, smooth(0.05, 0.5, u)), AMBER, smooth(0.55, 1, u) * 0.9 + (sin(v * PI * 12) > 0.45 ? 0.12 : 0));
  const flat = (front: V3[], back: V3[], across: V3) => fin({ front: curve(front), back: curve(back), across, thick: 0.07, color: rays, u: 8, v: 14 });
  both(m, flat([[0.84, 0.12, 0.2], [1.2, 0.36, 0.14], [1.5, 0.3, -0.12]], [[0.84, -0.2, 0.02], [1.16, -0.32, -0.1], [1.44, -0.16, -0.24]], [0.3, 0.2, 1]), KIND.side, [0.84, -0.04, 0.1]);
  m.add(flat([[0, 0.8, -0.24], [0, 1.16, -0.52], [0, 1.2, -0.84]], [[0, 0.42, -0.72], [0, 0.68, -0.9], [0, 1.02, -0.98]], [1, 0, 0]), on(KIND.tail, [0, 0.6, -0.5]));
  m.add(flat([[0, 0.2, -1.12], [0, 0.55, -1.42], [0, 0.6, -1.84]], [[0, -0.1, -1.14], [0, -0.42, -1.42], [0, -0.44, -1.8]], [1, 0, 0]), on(KIND.tail, [0, 0.05, -1.15]));
}

export function pufferShape(fine: number): Model {
  const m = new Model(), body = skin(m, fine);
  // Thorns: always there as small points, long when it is angry. The face stays free of them.
  const gold = 2.39996, tip = rgb(0xffe66a);
  for (let i = 1; i < 84; i++) {
    const h = 1 - (i / 84) * 2, a = i * gold, r = Math.sqrt(1 - h * h), d: V3 = [r * cos(a), h, r * sin(a)];
    if (d[2] > 0.62 || d[2] < -0.9 || (d[1] > 0.7 && d[2] > -0.1)) continue;
    const s = body.touch([d[0] * 2, d[1] * 2, d[2] * 2], [d[0] * 0.2, d[1] * 0.2, d[2] * 0.2]);
    m.add(spike(s.at, d, 0.42, 0.085, h < -0.15 ? CREAM : AMBER, 6, tip, 0.5), on(KIND.thorn, s.at));
  }
  const { at, look, r } = EYE;
  both(m, eye({ at, r, look, iris: 0x18b8a8, pupilSize: 0.17, irisSize: 0.31, detail: 20, glow: 0.35 }), KIND.eye, at);
  both(m, lid(at, r, look, 0xd8541c, 0.44, 0x8a1f5c), KIND.lid, at);
  const brow: V3 = [0.42, 0.66, 0.84];
  both(m, tube(curve([[0.2, 0.58, 0.96], [0.42, 0.68, 0.92], [0.66, 0.62, 0.76]]), (t) => 0.062 * sin(PI * (0.12 + t * 0.78)) + 0.01, PLUM, 8, 7), KIND.brow, brow);
  // Two teeth hang from the upper lip.
  both(m, brick([0.068, MOUTH.y + 0.06, 1.0], [0.062, 0.085, 0.032], 0.025, rgb(0xffffff), 0.15), KIND.hold, [0.02, MOUTH.y + 0.17, 0.98]);
  for (const s of [-1, 1]) m.add(dot([s * 0.07, 0.12, 0.99], [s * 0.25, 0.4, 1], 0.03, PLUM, 0, 8), on(KIND.hold, [s * 0.07, 0.12, 0.99]));
  fins(m);
  crown(m);
  plaster(m, body, [-0.64, -0.12, 0.76], KIND.patch);
  plaster(m, body, [0.42, -0.74, 0.66], KIND.patch + 1);
  return m;
}

/** What it throws: a small ball of thorns with a burning core. */
export function thornBall(): Model {
  const m = new Model(), gold = 2.39996;
  m.add(new Clay().ball([0, 0, 0], 0.66, { color: 0xff5a1a, glow: 0.8 }).skin({ cell: 0.26 }));
  for (let i = 0; i < 16; i++) {
    const h = 1 - ((i + 0.5) / 16) * 2, a = i * gold, r = Math.sqrt(1 - h * h), d: V3 = [r * cos(a), h, r * sin(a)];
    m.add(spike(add([0, 0, 0], d, 0.55), d, 0.75, 0.2, AMBER, 5, rgb(0xfff6b0), 0.7));
  }
  return m;
}

/** Strong, a bit mean, never cruel: a heavy front, brows over yellow eyes, a wide grin that opens. */
import { Clay, tint } from "../build/clay.ts";
import { Model, add, mirrored, mixRgb, norm, rgb, smooth, type Rgb, type Rig, type V3 } from "../build/model.ts";
import { curve, dot, eye, fin, lid, loft, spike, tube } from "../build/shapes.ts";
import type { Species } from "./species.ts";

type Coat = { back: number; side: number; belly: number; fin: number; lid: number; stripes?: number; hammer?: boolean; armor?: boolean };

const TOOTH = rgb(0xfffdf2), GUM = 0xd8405a, THROAT = 0x5a1030;
const JAW: Rig = [1, 0, 0, 0];

/** The white belly ends in a wave along the side. */
const belowLine = (_x: number, y: number, z: number) => y + 0.05 - 0.05 * Math.sin(z * 2.6 + 0.6) - Math.max(z - 0.75, 0) * 0.1;
const stripes = (x: number, y: number, z: number) =>
  Math.min(Math.sin(z * 9.5 + Math.abs(x) * 2 + Math.sin(y * 7) * 0.5) - 0.35 - smooth(0.3, -0.05, y), (0.62 - z) * 6);

/** Steel plates over head and shoulders: bubbles bounce off. The soft bright side behind them is the place to aim at. */
function armor(m: Model, body: Clay, fine: number): void {
  const steel = rgb(0xb4c4d8), pale = rgb(0xe8f2ff), dark = rgb(0x4a5a78), soft = rgb(0xff7a8a), core = rgb(0xffd0a8);
  const on = (z: number, a: number, lift: number): V3 => {
    const s = body.touch([Math.sin(a) * 1.4, 0.05 + Math.cos(a) * 1.4, z], [0, 0.05, z]);
    return add(s.at, s.out, lift);
  };
  const plates = [[1.44, 1.06, 0.95], [1.1, 0.68, 0.78], [0.74, 0.3, 1.5]] as const;
  plates.forEach(([front, end, wide], i) => m.add(loft({
    u: Math.round(6 / fine) + 1, v: Math.round(16 / fine), flip: true,
    // The edge bends down to the skin, so that each plate looks thick.
    at: (u, v) => { const rim = Math.min(u * 5, (1 - u) * 5, v * 9, (1 - v) * 9, 1); return on(front + (end - front) * u - 0.1 * Math.sin(v * Math.PI) * u, (v - 0.5) * 2 * wide, 0.075 * Math.sqrt(rim) + 0.012 * i - 0.015); },
    color: (u, v) => { const rim = Math.min(u * 6, (1 - u) * 6, v * 12, (1 - v) * 12); return rim < 0.9 ? dark : u > 0.62 ? pale : steel; },
  })));
  for (const [z, a] of [[1.2, 0.6], [0.84, 0.5], [0.5, 0.5], [0.5, 1.15]] as const) m.both(dot(on(z, a, 0.07), norm([Math.sin(a), Math.cos(a), 0.1]), 0.045, dark, 0, 8));
  m.both(loft({
    u: 4, v: 16, round: true, flip: true,
    at: (u, v) => { const t = v * Math.PI * 2, z = -0.34 + Math.cos(t) * 0.5 * u; return on(z, 1.5 - Math.sin(t) * 0.36 * u, 0.014 + 0.05 * (1 - u * u)); },
    color: (u) => [...mixRgb(core, soft, smooth(0.2, 0.7, u)), 1 - 0.6 * u],
  }));
}

function shark(coat: Coat, fine: number): Model {
  const m = new Model();
  const back = rgb(coat.back), side = rgb(coat.side), belly = rgb(coat.belly), stripe = rgb(coat.stripes ?? coat.back);
  const paint = (x: number, y: number, z: number, _nx: number, ny: number, _nz: number, c: number[]) => {
    if (c[0] > c[2] * 1.6) return; // the mouth keeps its red
    tint(c, side, 1);
    tint(c, back, smooth(0.1, 0.42, y + ny * 0.12));
    if (coat.stripes) {
      if (stripes(x, y, z) > 0) tint(c, stripe, 1);
    }
    tint(c, belly, belowLine(x, y, z) < 0 ? 1 : 0);
  };
  const body = new Clay()
    .trunk([[1.4, 0.05, 0, 0], [1.05, 0.05, 0.36, 0.32], [0.5, 0.05, 0.53, 0.5], [-0.1, 0.05, 0.47, 0.5], [-0.8, 0.05, 0.24, 0.29], [-1.3, 0.07, 0.1, 0.13], [-1.6, 0.08, 0, 0]], { color: coat.side })
    .ball([0, 0.1, 1.16], [0.34, 0.22, 0.46], { k: 0.22 })
    .ball([0.27, -0.06, 0.74], 0.25, { k: 0.2, both: true })
    .limb([0.17, 0.32, 1.12], [0.4, 0.38, 0.74], 0.075, 0.07, { k: 0.12, both: true });
  if (coat.hammer) body.limb([0, 0.1, 1.28], [0.8, 0.13, 1.06], 0.16, 0.13, { k: 0.12, both: true });
  body
    .ball([0, -0.25, 0.94], [0.36, 0.13, 0.52], { k: 0.05, cut: true, color: GUM, edge: 0.05 })
    .ball([0, -0.2, 0.7], [0.2, 0.12, 0.3], { k: 0.08, cut: true, color: THROAT });
  m.add(body.skin({ cell: [0.1 * fine, 0.09 * fine, 0.115 * fine], paint, lines: coat.stripes ? [belowLine, stripes] : [belowLine] }));

  if (coat.armor) armor(m, body, fine);

  const jaw = new Clay()
    .ball([0, -0.33, 0.84], [0.35, 0.16, 0.52], { color: coat.belly })
    .ball([0, -0.21, 0.92], [0.28, 0.13, 0.43], { k: 0.05, cut: true, color: GUM, edge: 0.05 })
    .ball([0, -0.32, 0.9], [0.15, 0.06, 0.3], { k: 0.04, color: 0xff7f8e });
  m.add(jaw.skin({ cell: 0.08 * fine }), (_x, _y, z) => [smooth(0.36, 0.62, z), 0, 0, 0]);

  for (let i = 0; i < 6; i++) {
    const a = 0.16 + i * 0.3, big = i % 2 ? 0.75 : 1;
    const s = Math.sin(a), c = Math.cos(a);
    m.both(spike([0.32 * s, -0.17 + 0.02 * c, 0.9 + 0.44 * c], [-0.1 * s, -1, 0.12 * c], 0.14 * big, 0.052, TOOTH, 5));
    if (i < 5) m.both(spike([0.29 * Math.sin(a + 0.15), -0.27, 0.86 + 0.42 * Math.cos(a + 0.15)], [0.1 * s, 1, 0.1 * c], 0.11 * big, 0.046, TOOTH, 5), JAW);
  }

  const finColor = rgb(coat.fin), pale = belly;
  const dorsal = (at: number, y: number, k: number) => fin({
    front: curve([[0, y, at + 0.38 * k], [0, y + 0.42 * k, at + 0.1 * k], [0, y + 0.74 * k, at - 0.34 * k]]),
    back: curve([[0, y, at - 0.3 * k], [0, y + 0.3 * k, at - 0.26 * k], [0, y + 0.72 * k, at - 0.42 * k]]),
    across: [1, 0, 0], thick: 0.075 * k, color: finColor,
  });
  m.add(dorsal(0.1, 0.4, 1)).add(dorsal(-0.95, 0.2, 0.36));
  const arm = fin({
    front: curve([[0.3, -0.12, 0.55], [0.82, -0.24, 0.3], [1.28, -0.4, -0.22]]),
    back: curve([[0.3, -0.14, 0.02], [0.68, -0.27, -0.06], [1.24, -0.42, -0.34]]),
    across: [0.25, 1, 0], thick: 0.07, color: (_u, v) => (v < 0.5 ? finColor : pale), v: 14,
  });
  m.both(arm, (x) => [0, smooth(0.3, 1.2, Math.abs(x)), 0, 0]);
  m.both(fin({
    front: curve([[0.12, -0.16, -0.55], [0.3, -0.3, -0.74], [0.42, -0.4, -0.95]]),
    back: curve([[0.1, -0.12, -0.85], [0.22, -0.26, -0.9], [0.4, -0.41, -1.0]]),
    across: [0.7, 1, 0], thick: 0.04, color: finColor, u: 5, v: 8,
  }));
  const flick: Rig = [0, 0, 0, -0.35];
  m.add(fin({
    front: curve([[0, 0.0, -1.2], [0, 0.42, -1.6], [0, 0.92, -2.02]]),
    back: curve([[0, 0.04, -1.55], [0, 0.34, -1.74], [0, 0.88, -2.12]]),
    across: [1, 0, 0], thick: 0.07, color: finColor,
  }), flick);
  m.add(fin({
    front: curve([[0, 0.1, -1.2], [0, -0.24, -1.55], [0, -0.52, -1.86]]),
    back: curve([[0, 0.06, -1.55], [0, -0.16, -1.68], [0, -0.5, -1.94]]),
    across: [1, 0, 0], thick: 0.06, color: finColor,
  }), flick);

  const dark: Rgb = [back[0] * 0.35, back[1] * 0.35, back[2] * 0.4];
  for (let i = 0; i < 3; i++) {
    const z = 0.36 - i * 0.14, r = 0.52 - i * 0.008;
    const at = (a: number): V3 => [Math.cos(a) * r, 0.05 + Math.sin(a) * r, z - Math.cos(a * 2.2) * 0.05];
    m.both(tube((t) => at(-0.42 + t * 0.8), (t) => 0.021 * Math.sin(Math.PI * Math.min(Math.max(t, 0.04), 0.96)), dark, 7, 6));
  }

  const e = eyeAt(coat.hammer);
  m.both(eye({ at: e.at, r: e.r, look: e.look, white: 0xffe23a, iris: 0xffc400, slit: 0.42, pupilSize: 0.24, irisSize: 0.4, glow: 1, detail: 14 }), [0, 0, 1, 0]);
  const cover = lid(e.at, e.r, e.look, coat.lid, 0.4);
  m.add(cover, [0, 0, 2, 0]).add(mirrored(cover), [0, 0, 2, 0]);
  return m;
}

const eyeAt = (hammer?: boolean): { at: V3; look: V3; r: number } =>
  hammer ? { at: [0.84, 0.14, 1.12], look: [0.5, 0.05, 1], r: 0.13 } : { at: [0.3, 0.2, 1.0], look: [0.5, 0.06, 0.86], r: 0.15 };

const species = (coat: Coat): Species => ({
  build: {
    nose: 1.62, long: 3.4, waves: 0.85, stiff: 0.08, fin: [0.3, -0.12], jaw: [-0.2, 0.42],
    eye: eyeAt(coat.hammer).at, look: eyeAt(coat.hammer).look,
  },
  half: [0.52, 0.5, 1.62],
  model: (fine) => shark(coat, fine),
  look: { gloss: 0.8 },
  room: 8,
});

const SCULPTED = { nose: 1.62, long: 3.5, waves: 0.85, stiff: 0.08, fin: [0.3, -0.16], jaw: [-0.2, 0.42] } as const;
const blue: Species = {
  build: { ...SCULPTED, eye: [0.3, 0.165, 0.955], look: norm([0.8, 0.1, 0.6]) },
  half: [0.52, 0.5, 1.62], room: 8, look: { rim: 0x3f7088 }, file: ["shark-blue"],
};
/** Made by art/cast/sharks.py. Their map says what shines: warm light on the body is the place to shoot at. The shape of `species` stands in until the file is here. */
const later = (skin: string, coat: Coat, eye: V3, look: V3, more: Partial<Species> = {}): Species => ({
  ...species(coat), build: { ...SCULPTED, eye, look: norm(look) }, look: { rim: 0x3f7088, mask: "glow", gloss: 0.55 }, light: [1, 1], file: [`shark-${skin}`], late: true, ...more,
});

export const sharks: Record<string, Species> = {
  blue,
  tiger: later("tiger", { back: 0x3e6a6a, side: 0x7fb3a4, belly: 0xfdf6e0, fin: 0x3a6464, lid: 0x2c5052, stripes: 0x1f3f46, armor: true }, [0.31, 0.16, 1.0], [0.7, 0.06, 0.72]),
  hammer: later("hammer", { back: 0x5a4f8c, side: 0x8d86c4, belly: 0xf6f2ff, fin: 0x54498a, lid: 0x40376e, hammer: true }, [0.895, 0.125, 1.085], [0.72, 0.04, 0.7], { seas: ["ice", "pirate", "volcano", "robot", "candy"] }),
};

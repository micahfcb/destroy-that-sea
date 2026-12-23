/**
 * Things that came with the ice sea. Sizes and free numbers are described in src/sim/cities/ice.ts.
 * - iceberg, crack, split and icicle hurt: pale ice with a white edge, brighter than the water at every depth.
 * - The way through a wall is a bright gap: light falls through the broken edge.
 * - current helps or pushes: no body, only quick lines of light that run where the water goes.
 */
import { CustomBlending, DoubleSide, Matrix4, OneFactor, OneMinusSrcAlphaFactor, ShaderMaterial } from "three";
import type { Kind, Thing } from "../../../contract.ts";
import { ice } from "../../cities/iceShapes.ts";
import { smooth } from "../../ease.ts";
import { glows, hazeGlsl, lamps, sea, seaUniforms } from "../../kit.ts";
import { Model } from "../build/model.ts";
import type { Species, Spot } from "./species.ts";

const { abs, cos, min, sin, PI } = Math;
const still = { nose: 1, long: 2, waves: 0 };
const place = new Matrix4(), turn = new Matrix4();
const DAY = 0xbff4ff;

// ---------- icebergs ----------

/** Light of its own: strong in the bright sea, soft in the dark, where it would burn out to a flat white. */
const lit = () => 2 - 1.6 * sea.gloom.value;

function drawBerg(t: Thing, s: Spot): void {
  const tall = t.hy > 4, name = tall ? "hazard:icepillar" : "hazard:icebergBlock", h = tall ? [1.2, 5.4, 1.2] : [2.4, 2.6, 2];
  const spin = tall ? (t.id % 4) * (PI / 2) : (t.id % 2) * PI, quarter = tall && t.id % 2 ? 1 : 0;
  // A turn by a quarter changes what is wide and what is deep.
  const sx = t.hx / h[0], sy = t.hy / h[1], sz = t.hz / h[2];
  s.pose.glow = lit();
  if (t.mood === "gone") {
    // It bursts into pieces that fly apart and melt.
    const k = min(1, t.moodT / 0.35), left = 1 - k * k;
    for (let i = 0; i < 6; i++) {
      const w = i * 2.4, out = (0.4 + 2.6 * k) * t.hx, y = s.y + (i / 5 - 0.5) * t.hy * 1.5 * (1 + 0.4 * k);
      s.put(place.makeRotationZ(w + k * 3).multiply(turn.makeScale(0.42 * left, 0.42 * left, 0.42 * left)).setPosition(s.x + cos(w) * out, y, s.z + sin(w) * out), "hazard:icebergBlock");
    }
    if (k < 0.6) glows.add(s.x, s.y, s.z, 4 * (1 + k), DAY, 0.7 * (1 - k));
    return;
  }
  place.makeRotationY(spin);
  // What stands on the ground is broad below: the same block upside down.
  if (!tall && t.a === 1) place.multiply(turn.makeRotationZ(PI));
  place.multiply(turn.makeScale(quarter ? sz * h[2] / h[0] : sx, sy, quarter ? sx * h[0] / h[2] : sz));
  // Once passed it leaves, down into the ground or up into the ice, so that it never hides the swimmer.
  const past = smooth(0.7 + t.hz, 3.6 + t.hz, s.z);
  if (past < 1) s.put(place.setPosition(s.x, s.y + past * (t.a ? -13 : 7), s.z), name);
}

// ---------- walls ----------

/** The sculpted half of a wall has its broken edge at x = 0 and runs to this place. */
const LONG = 10.3;

function wallPart(s: Spot, spin: number, x: number, y: number, long: number, wide: number, deep: number): void {
  place.makeRotationZ(spin).multiply(turn.makeScale(long / LONG, wide, deep));
  s.put(place.setPosition(x, y, s.z), "hazard:iceHalf");
}
function shine(s: Spot, x: number, y: number, along: "x" | "y", long: number): void {
  if (s.z > 2) return;
  const dark = sea.gloom.value, beat = 0.9 + 0.1 * sin(s.frame.time * 1.7);
  for (let i = -2; i <= 2; i++) glows.add(along === "x" ? x + i * long * 0.4 : x, along === "y" ? y + i * long * 0.4 : y, s.z - 1, 2.1, DAY, (0.1 + 0.2 * dark) * beat);
  lamps.add(x, y, s.z, 11, DAY, 0.4 + 0.9 * dark);
}
function drawCrack(t: Thing, s: Spot): void {
  const right = t.a + t.b, left = t.a - t.b, deep = t.hz / 1.2;
  s.pose.glow = lit();
  wallPart(s, 0, right, s.y, 11.5 - right, t.hy / 5.4, deep);
  wallPart(s, PI, left, s.y, 11.5 + left, t.hy / 5.4, deep);
  shine(s, t.a, s.y, "y", 5);
}
function drawSplit(t: Thing, s: Spot): void {
  const top = t.a + t.b, foot = t.a - t.b, deep = t.hz / 1.2;
  s.pose.glow = lit();
  for (const x of [-5.4, 5.4]) {
    wallPart(s, PI / 2, x, top, 0.5 - top, 1, deep);
    wallPart(s, -PI / 2, x, foot, foot + 11.8, 1, deep);
  }
  shine(s, 0, t.a, "x", 8);
}

// ---------- icicles ----------

const icicle = (fine: number): Model => new Model().add(ice({
  half: [0.6, 1.5, 0.6], parts: fine > 1.5 ? [2, 4, 2] : [3, 7, 3], seed: 21, rough: 0.14, frost: 1,
  shape: ([x, y, z]) => { const k = 0.06 + 0.94 * Math.pow(smooth(-1.25, 1, y), 0.8), round = 1 - 0.2 * min(1, abs(x * z)); return [x * k * round, y, z * k * round]; },
  light: ([, y]) => 0.35 + 0.6 * smooth(-0.2, -1, y),
}));
function drawIcicle(t: Thing, s: Spot): void {
  const falls = t.vy < -0.2, shake = falls ? 0 : t.a, w = s.frame.time;
  s.pose.glow = 1 + 1.2 * t.a;
  place.makeRotationZ(shake * 0.07 * sin(w * 47 + t.id)).multiply(turn.makeScale(t.hx / 0.6, t.hy / 1.5, t.hz / 0.6));
  s.put(place.setPosition(s.x + shake * 0.07 * sin(w * 61 + t.id * 2), s.y, s.z));
  if (s.z > 2 || !t.a) return;
  // The root cracks first: a warm spark says that it comes down.
  glows.add(s.x, s.y + 1.3, s.z + 0.5, 0.9, 0xff9a5c, 0.55 * shake * (0.6 + 0.4 * sin(w * 24 + t.id)));
  if (falls) for (let i = 1; i < 5; i++) glows.add(s.x, s.y + 1 + i * 0.7, s.z, 0.75 - i * 0.12, DAY, 0.4 - i * 0.08);
}

// ---------- streams ----------

/** An open tube along z, radius 1, from -1 to 1. */
function tube(fine: number): Model {
  const n = fine > 1.5 ? 10 : 16, part = { pos: [] as number[], nor: [] as number[], col: [] as number[], glow: [] as number[], idx: [] as number[] };
  for (let j = 0; j < 2; j++) for (let i = 0; i <= n; i++) {
    const a = (i / n) * PI * 2;
    // The place around the tube travels in the color.
    part.pos.push(cos(a), sin(a), j * 2 - 1); part.nor.push(cos(a), sin(a), 0); part.col.push(i / n, 0, 0); part.glow.push(0);
    if (j && i < n) { const k = i, m = n + 1 + i; part.idx.push(k, k + 1, m, m, k + 1, m + 1); }
  }
  return new Model().add(part);
}
/** Pose: phase says inner (1) or outer (0) lines. */
const streamSkin = (): ShaderMaterial => new ShaderMaterial({
  uniforms: seaUniforms,
  transparent: true, depthWrite: false, side: DoubleSide, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
  vertexShader: /* glsl */ `${hazeGlsl}
    attribute vec4 aPose;
    varying vec3 vN, vView;
    varying vec2 vOn;
    varying float vInner, vLeft;
    void main() {
      vec4 p = modelMatrix * instanceMatrix * vec4(position, 1.0);
      vN = normalize(vec3(normal.xy, 0.0));
      vView = cameraPosition - p.xyz;
      vOn = vec2(color.r, uTravel - p.z);
      vInner = aPose.x;
      vLeft = sqrt(seaHaze(p.xyz).a) * (1.0 - smoothstep(-1.5, 2.0, p.z));
      gl_Position = projectionMatrix * viewMatrix * p;
    }`,
  vertexColors: true,
  fragmentShader: /* glsl */ `${hazeGlsl}
    varying vec3 vN, vView;
    varying vec2 vOn;
    varying float vInner, vLeft;
    float line(float around, float along, float many, float seed) {
      float cell = floor(around * many), at = fract(around * many) - 0.5;
      float own = fract(sin(cell * 12.9 + seed * 7.7) * 437.5), wave = 0.16 * sin(along * 0.5236 + own * 6.3);
      // Each line has a bright head and a long tail, and runs ahead.
      float t = fract(along / 15.0 - uTime * (0.9 + 0.5 * own) + own);
      return smoothstep(0.34, 0.02, abs(at + wave)) * t * t * t * smoothstep(1.0, 0.985, t);
    }
    void main() {
      float slant = 1.0 - abs(dot(normalize(vN), normalize(vView)));
      float quick = line(vOn.x, vOn.y, 9.0, 1.0 + vInner * 3.0) + 0.6 * line(vOn.x + 0.04, vOn.y + 5.0, 14.0, 5.0 + vInner);
      // Soft rings that run ahead too, so that the direction is clear from far away.
      float beat = fract(vOn.y / 7.5 - uTime * 1.35), ring = beat * beat * beat * beat * 0.3 * (1.0 - vInner);
      float rim = slant * slant * 0.2 * (1.0 - vInner);
      vec3 tint = mix(vec3(0.42, 0.9, 1.0), vec3(0.22, 0.85, 1.0), uGloom);
      float power = (quick * 0.8 + ring + rim) * vLeft * smoothstep(1.0, 0.7, slant);
      gl_FragColor = vec4(finish(tint * 1.15) * power, power * 0.55);
    }`,
});
const stream: Species = { build: still, half: [1, 1, 1], model: tube, room: 60, seas: ["ice"], skin: streamSkin, draw: drawStream };
/** The rules' boxes stand in a row. Each piece leans the way the water flows, so together they make one bent tube. */
function drawStream(t: Thing, s: Spot): void {
  const leanX = -(t.a / 11) * t.hz, leanY = -(t.b / 11) * t.hz;
  for (let i = 0; i < 2; i++) {
    const k = i ? 0.45 : 1;
    s.pose.phase = i;
    s.put(place.set(t.hx * k, 0, leanX, s.x, 0, t.hy * k, leanY, s.y, 0, 0, t.hz, s.z, 0, 0, 0, 1));
  }
}

// ---------- the list ----------

const FILE = "ice-things";
/** What hurts is white with frost, so it stands out before the deep blue ice beside the way. */
const sculpted = (part: string, h: readonly [number, number, number], room: number, more: Partial<Species> = {}): Species => ({ build: still, half: h, file: [FILE, part], light: [0.36, 1], look: { mask: "glow", frost: 0.72, gloss: 0.8, glow: 0.75, through: 0.6, rim: 0xc8f4ff, fade: true }, room, seas: ["ice"], ...more });
const frozen = { gloss: 1, glow: 0.9, through: 0.5, rim: 0xa8ecff, fade: true } as const;
const solid = (model: (fine: number) => Model, h: readonly [number, number, number], room: number, more: Partial<Species> = {}): Species => ({ build: still, half: h, model, look: frozen, room, seas: ["ice"], ...more });
/** Sinks behind the swimmer, so that a wall never stands between the eye and the swimmer. */
const wall = { build: { ...still, sink: 14 } };

export const iceThings: Partial<Record<Kind, Record<string, Species>>> = {
  hazard: {
    iceberg: sculpted("berg", [2.4, 2.6, 2], 2, { draw: drawBerg }), icebergBlock: sculpted("berg", [2.4, 2.6, 2], 40), icepillar: sculpted("icepillar", [1.2, 5.4, 1.2], 16),
    crack: sculpted("icegate", [5, 5.4, 1.2], 1, { ...wall, draw: drawCrack }), split: sculpted("icegate", [5, 5.4, 1.2], 1, { ...wall, draw: drawSplit }), iceHalf: sculpted("icegate", [5, 5.4, 1.2], 14, wall),
    icicle: solid(icicle, [0.6, 1.5, 0.6], 30, { draw: drawIcicle }),
    current: stream,
  },
};

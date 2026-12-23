/**
 * The inside of the whale: one closed tube around the camera, so nothing of the sea can be seen and nothing of it is drawn.
 * Thick ribs of jelly with thin skin between them, through which the daylight of the outside glows. The two soft walls that press
 * together, and the threads that hold the heart, are part of the same mesh and the same draw call.
 */
import { BufferAttribute, BufferGeometry, Mesh, Vector4 } from "three";
import type { Tier } from "../../../contract.ts";
import { clamp, mix, smooth } from "../../ease.ts";
import { gummy, type Gummy } from "./gummy.ts";

/** Metres from rib to rib. The cave repeats after each, so it can pass by for ever. */
export const RIB = 6;
const FRONT = 6, BACK = -57, MID = -5.2, WIDE = 12.6, TALL = 7.7;
const { sin, cos, PI, abs, exp, hypot } = Math;

const pars = /* glsl */ `
attribute vec4 aKind; // 0 the cave · 1 or -1 a wall above or below, and how far its skin lies from the edge · 2 a thread: how far along, and where it ends (y, z of it in position)
uniform vec4 uHeart; // where it is, and how it shines
uniform vec4 uPress; // height of the free space, how far the walls are, breath of the cave, squeeze
uniform float uSlide;`;
const bend = /* glsl */ `{
  vec3 p = position, n = normal;
  float kind = aKind.x;
  if (abs(kind) < 0.5) {
    p.z += uSlide;
    // It closes far ahead, breathes, and each beat of the heart runs along it as a soft wave.
    float shut = 1.0 - 0.62 * smoothstep(-24.0, -46.0, p.z) - 0.38 * smoothstep(-46.0, -50.9, p.z), wave = 1.0 + 0.022 * sin(p.z * 0.30 + uTime * 1.5) - uPress.z * 0.05 * exp(-abs(p.z - uHeart.z) * 0.05);
    p.xy = vec2(0.0, ${MID.toFixed(1)}) + (p.xy - vec2(0.0, ${MID.toFixed(1)})) * shut * wave;
    transformed = p; vIn = position * 0.22; vBare = 0.72;
    vLit = (0.30 + 0.85 * (1.0 - aTone.a) * (1.0 - aTone.a)) * (0.85 + 0.15 * sin(uTime * 0.7 + p.z * 0.2 + p.x * 0.3));
  } else if (kind < 1.5) {
    vNear = 1.0;
    float gone = uPress.y < 0.4 ? mix(9.5, 3.7, uPress.y / 0.4) : mix(3.7, 1.75, (uPress.y - 0.4) / 0.6);
    p.y = uPress.x + kind * (gone + aKind.y) + 0.12 * sin(p.x * 0.8 + uTime * 3.0) * (1.0 - uPress.y);
    transformed = p; vIn = vec3(p.x, kind * aKind.y, p.z) * 0.24;
    vLit = 0.62;
    // The edge toward the free space burns as a warning.
    vHot = (0.10 + 0.14 * sin(uTime * 9.0) * sin(uTime * 9.0)) * smoothstep(0.5, 0.0, aKind.y) * smoothstep(0.05, 0.4, uPress.y);
  } else {
    vNear = vBare = 1.0;
    float t = aKind.y;
    vec3 to = vec3(aKind.zw, uHeart.z - 16.0), way = normalize(to - uHeart.xyz);
    transformed = mix(uHeart.xyz + way * 0.9, to, t) + p + vec3(0.35, 0.5, 0.0) * sin(t * 3.1416) * sin(uTime * 1.7 + aKind.z + t * 5.0) * (0.5 + uHeart.w);
    vIn = p + vec3(0.0, 0.0, t * 3.0);
    // Light runs out along the threads with each beat.
    vLit = 0.7 + 2.2 * uHeart.w * exp(-t * 2.2);
  }
  vec3 to = uHeart.xyz - transformed;
  float far = dot(to, to);
  vLit += uHeart.w * (0.35 + 0.65 * max(dot(n, to * inversesqrt(far)), 0.0)) * 1.15 / (1.0 + far * 0.010);
  // Toward the eye it gets darker, so that the look is drawn along the cave to the heart.
  if (kind < 0.5 && kind > -0.5) vLit *= mix(1.0, 0.42, smoothstep(-13.0, 2.0, transformed.z)) * mix(1.0, 0.55, smoothstep(-3.5, 1.5, transformed.y));
  // Bright jelly keeps its color instead of turning white.
  vLit = 1.5 * (1.0 - exp(-vLit / 1.5));
}`;

/** How far a place of the cave stands inward, and how thick the jelly is there. a: 0 at the top, PI at the bottom. z from rib to rib. */
function form(a: number, z: number): [inward: number, thick: number] {
  const way = abs(a);
  const d = abs(((z / RIB) % 1 + 1) % 1 - 0.5) * RIB, wide = mix(1.75, 1.2, smooth(0, 2.4, way));
  const there = smooth(2.65, 2.05, way), rib = Math.max(0, 1 - (d / wide) ** 2) ** 1.3 * there, foot = exp(-((d / (wide * 1.4)) ** 2)) * there;
  const spine = exp(-((way / 0.34) ** 2)), floor = smooth(2.2, 2.75, way), folds = 0.5 + 0.5 * cos(a * 26 + 0.5 * sin(z * PI * 2 / RIB));
  return [rib * mix(1.5, 0.8, way / 2.6) + foot * 0.35 + spine * 0.45 + floor * (0.5 + 0.32 * folds) - (1 - foot) * 0.45 * (1 - floor), clamp(0.13 + 0.8 * Math.max(rib, foot * 0.55, spine * 0.8) + floor * (0.35 + 0.35 * folds))];
}
function place(a: number, z: number): [number, number, number, number] {
  const [inward, thick] = form(a, z), c = cos(a), s = sin(a), k = 1 / hypot(s / WIDE, c / TALL);
  // A little boxy, so that the corners of the way have room.
  const boxy = 1 + 0.10 * sin(2 * a) ** 2, r = k * boxy - inward;
  // The ribs sweep back as they go down, and the rows of corners with them, so that their edges stay clean.
  return [s * r, MID + c * r, z - 2.2 * (abs(a) / 2.2) ** 2, thick];
}

type Net = { p: number[]; n: number[]; tone: number[]; kind: number[]; index: number[] };
const HONEY = [1, 0.21, 0.035], CORAL = [0.98, 0.15, 0.17], ROSE = [0.62, 0.035, 0.12], PLUM = [0.34, 0.015, 0.12];
const lerp3 = (a: number[], b: number[], t: number) => a.map((v, i) => mix(v, b[i], t));

function walls(net: Net, sides: number, perRib: number): void {
  const rows = Math.round(((FRONT - BACK) / RIB) * perRib), first = net.p.length / 3;
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= sides; i++) {
    // More corners at the top and the sides, where the ribs are.
    const a = (i / sides) * PI * 2 - PI, z = FRONT - (j / perRib) * RIB, e = 0.05, at = place(a, z), one = place(a + e, z), two = place(a, z + e * 4);
    const u = [0, 1, 2].map((k) => one[k] - at[k]), v = [0, 1, 2].map((k) => two[k] - at[k]);
    const n = [v[1] * u[2] - v[2] * u[1], v[2] * u[0] - v[0] * u[2], v[0] * u[1] - v[1] * u[0]], size = hypot(...(n as [number, number, number]));
    net.p.push(at[0], at[1], at[2]);
    net.n.push(...n.map((k) => -k / size));
    const low = smooth(1.5, 2.7, abs(a)), thick = at[3];
    net.tone.push(...lerp3(lerp3(lerp3(CORAL, HONEY, smooth(0.5, 1.7, abs(a))), ROSE, smooth(0.1, 0.62, thick)), PLUM, low * 0.75), thick);
    net.kind.push(0, 0, 0, 0);
    if (j && i) { const q = first + j * (sides + 1) + i, o = q - sides - 1; // The cut through each square follows the ribs, which lean the other way on the other side.
      if (a > 1e-6) net.index.push(o - 1, q - 1, q, o - 1, q, o); else net.index.push(o - 1, q - 1, o, o, q - 1, q); }
  }
}
/** A cushion as wide as the cave. Its near end is round and lies just in front of the swimmer, so the eye looks past it. */
function cushion(net: Net, side: 1 | -1, across: number, along: number): void {
  const first = net.p.length / 3, high = (x: number, t: number) => {
    const end = Math.min(t, 1 - t) * 2, round = 1 - Math.sqrt(Math.max(0, 1 - Math.max(0, 1 - end * 3.2) ** 2));
    return round * 3.4 + 0.20 * (1 + cos(x * 0.9 + t * 2)) * (1 - round) + 0.10 * (1 + sin(t * 17)) * (1 - round);
  };
  const at = (i: number, j: number) => { const x = mix(-13, 13, i), t = j; return [x, high(x, t), mix(0.9, -15, t)]; };
  for (let j = 0; j <= along + 2; j++) for (let i = 0; i <= across; i++) {
    const back = j === 0 || j === along + 2, t = clamp((j - 1) / along), u = i / across, [x, h, z] = at(u, t), [x2, h2] = at(u + 0.01, t), [, h3, z3] = at(u, t + 0.01);
    net.p.push(x, 0, z);
    const nx = (h2 - h) / (x2 - x), nz = (h3 - h) / (z3 - z), size = hypot(nx, 1, nz);
    if (back) net.n.push(0, 0, j ? -1 : 1); else net.n.push(nx / size, -side / size, nz / size);
    net.tone.push(...lerp3(CORAL, HONEY, 0.6), 0.5);
    net.kind.push(side, back ? 13 : h, 0, 0);
    if (j && i) { const q = first + j * (across + 1) + i, o = q - across - 1; if (side < 0) net.index.push(o - 1, o, q - 1, o, q, q - 1); else net.index.push(o - 1, q - 1, o, o, q - 1, q); }
  }
}
/** Threads of jelly from the heart to the walls behind it. */
function threads(net: Net, sides: number, rings: number): void {
  for (const [x, y] of [[-9.5, 0.5], [8.8, 1], [-10.5, -8.5], [10, -9.5], [0.5, 1.8]]) {
    const first = net.p.length / 3;
    for (let j = 0; j <= rings; j++) for (let i = 0; i <= sides; i++) {
      const t = j / rings, w = (i / sides) * PI * 2, r = 0.16 + 0.55 * exp(-t * 9) + 0.8 * t ** 3;
      net.p.push(cos(w) * r, sin(w) * r, 0); net.n.push(cos(w), sin(w), 0);
      net.tone.push(...lerp3(ROSE, HONEY, 0.5), 0.45); net.kind.push(2, t, x, y);
      if (j && i) { const q = first + j * (sides + 1) + i, o = q - sides - 1; net.index.push(o - 1, o, q - 1, o, q, q - 1); }
    }
  }
}
function build(tier: Tier): BufferGeometry {
  const net: Net = { p: [], n: [], tone: [], kind: [], index: [] }, [sides, rows] = { low: [34, 5], mid: [56, 10], high: [68, 11] }[tier];
  walls(net, sides, rows);
  const [across, along] = tier === "low" ? [20, 9] : [36, 18];
  cushion(net, 1, across, along); cushion(net, -1, across, along);
  threads(net, tier === "low" ? 5 : 9, tier === "low" ? 8 : 18);
  const g = new BufferGeometry(), put = (name: string, list: number[], n: number) => g.setAttribute(name, new BufferAttribute(new Float32Array(list), n));
  put("position", net.p, 3); put("normal", net.n, 3); put("aTone", net.tone, 4); put("aKind", net.kind, 4);
  g.setIndex(net.index);
  return g;
}

export type Cave = { mesh: Mesh; look: Gummy; heart: Vector4; press: Vector4; slide: { value: number }; setTier(tier: Tier): void; dispose(): void };

export function createCave(): Cave {
  const heart = new Vector4(0, -5, -17, 0), press = new Vector4(-5, 0, 0, 0), slide = { value: 0 };
  const look = gummy({ doubleSide: true, near: true, pane: 0.06, bubbles: 0.62, sugar: 0.6, vertex: { pars, bend }, uniforms: { uHeart: { value: heart }, uPress: { value: press }, uSlide: slide } });
  const mesh = new Mesh(new BufferGeometry(), look);
  mesh.name = "cave";
  mesh.frustumCulled = false;
  // First of all: what lies behind it is then never shaded.
  mesh.renderOrder = -1;
  let now: Tier | null = null;
  return {
    mesh, look, heart, press, slide,
    setTier(tier) { if (tier === now) return; now = tier; mesh.geometry.dispose(); mesh.geometry = build(tier); },
    dispose() { mesh.geometry.dispose(); look.dispose(); },
  };
}

/** Things that came with the candy sea: jelly, syrup, fizz, lollipop, wafer; token gum, gate jar. Sizes and free numbers are described in src/sim/cities/candy.ts. */
import { Euler, Matrix4, Quaternion, Vector3, type ShaderMaterial } from "three";
import type { Kind, Thing } from "../../../contract.ts";
import { clamp, smooth, toward } from "../../ease.ts";
import { fizzSkin, gel, glassSkin, painted, syrupSkin } from "../../cities/candyGel.ts";
import { glows, sea, toy, type ToyOptions } from "../../kit.ts";
import { random } from "../../random.ts";
import { Model, rgb, type Part, type Rgb, type V3 } from "../build/model.ts";
import { lathe, loft, ring, spike, tube } from "../build/shapes.ts";
import type { Species, Spot } from "./species.ts";

const { sin, cos, PI, hypot, floor, abs, max, min } = Math;
const place = new Matrix4(), at = new Vector3(), size = new Vector3(), q = new Quaternion(), turn = new Euler();
/** One matrix for all: each `put` copies it. */
const put = (spot: Spot, x: number, y: number, z: number, sx: number, sy = sx, sz = sx, roll = 0, yaw = 0, name?: string) =>
  spot.put(place.compose(at.set(x, y, z), q.setFromEuler(turn.set(0, yaw, roll)), size.set(sx, sy, sz)), name);
/** Taken: it grows for a blink and is gone. */
const left = (t: Thing) => (t.mood === "gone" ? max(0, 1 + 3 * t.moodT - 40 * t.moodT * t.moodT) : 1);
const tinted = (spot: Spot, [r, g, b]: Rgb) => { spot.pose.r = r; spot.pose.g = g; spot.pose.b = b; };
const still = { nose: 1, long: 2, waves: 0 };

/** Deep and clear tastes, never pastel. A gum has the taste of its number, so the color helps to count. */
const RASPBERRY = rgb(0xe8124e), MINT = rgb(0x0fd08c), APRICOT = rgb(0xff8a14), GRAPE = rgb(0x8a3cf0), WHITE: Rgb = [1, 1, 1];
const TASTES = [RASPBERRY, APRICOT, MINT, GRAPE], NUMBERS = [MINT, RASPBERRY, APRICOT, GRAPE], NUMBER_LIGHT = [0x18e09a, 0xff2a64, 0xff9a2a, 0x9a58ff];

// ---------- jelly ----------

/** A jelly out of a fluted mould, with a dollop of cream. The solid ball of the rules has the radius 1.5. */
function jelly(fine: number): Model {
  const sides = fine > 1.5 ? 24 : 48, flutes = 8;
  const profile: readonly V3[] = [[0, -1.28, 0], [0.8, -1.3, 0], [1.30, -1.24, 0.4], [1.46, -1.02, 1], [1.43, -0.6, 1], [1.30, -0.12, 1], [1.20, 0.06, 0.8], [1.06, 0.14, 0.8], [1.03, 0.4, 1], [0.93, 0.78, 1], [0.76, 1.02, 0.7], [0.45, 1.17, 0.2], [0, 1.2, 0]];
  const rows = fine > 1.5 ? 12 : 24, last = profile.length - 1;
  const outline = (u: number) => {
    const x = min(u, 1) * last, i = min(floor(x), last - 1), f = x - i, a = profile[i], b = profile[i + 1], s = f * f * (3 - 2 * f) * 0.35 + f * 0.65;
    return [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, a[2] + (b[2] - a[2]) * s] as const;
  };
  const m = new Model().add(loft({
    u: rows, v: sides, round: true, color: WHITE,
    at: (u, v) => {
      const [r, y, deep] = outline(u), a = v * PI * 2, k = r * (1 - deep * 0.13 * (1 - Math.pow(abs(sin(a * flutes / 2)), 0.7)));
      return [cos(a) * k, y, sin(a) * k];
    },
  }));
  const cream = rgb(0xfff0dc), pink = rgb(0xffb0bc);
  m.add(loft({
    u: 7, v: fine > 1.5 ? 8 : 16, round: true, color: (_u, v) => [...(floor(v * 8 + _u * 2) % 4 ? cream : pink), 1],
    at: (u, v) => { const a = v * PI * 2, r = 0.62 * Math.pow(max(1 - u * u, 0), 0.6) * (1 + 0.12 * cos(a * 6 + u * 5)); return [cos(a) * r, 1.06 + 0.34 * u, sin(a) * r]; },
  }));
  // A cherry sits on top.
  m.add(lathe([0.04, 1.36, 0], [0, 1, 0], [[0, 0], [0.17, 0.05], [0.24, 0.18], [0.19, 0.33], [0, 0.4]], () => [...rgb(0xd00a20), 1], fine > 1.5 ? 6 : 12));
  return m;
}
function drawJelly(t: Thing, spot: Spot): void {
  const { pose, frame } = spot, k = t.hx / 1.5, taste = t.id % 4;
  // It answers a touch like a drum: flat, then tall, then calm.
  const hit = t.mood === "gone" || t.a > 0.32 ? t.a : 0;
  const squash = 0.10 * sin(frame.time * 3.1 + t.id) * 0.5 + hit * 0.42 * cos((1 - t.a) * 26);
  pose.phase = t.id * 1.7; pose.wave = 0.03 + 0.10 * hit; pose.glow = 1 + hit;
  tinted(spot, TASTES[taste]);
  put(spot, spot.x, spot.y, spot.z, k * (1 + squash * 0.6), k * (1 - squash), k * (1 + squash * 0.6), 0.07 * sin(frame.time * 1.3 + t.id), t.id + frame.time * 0.15);
  const dark = sea.gloom.value;
  if (dark > 0.1) glows.add(spot.x, spot.y, spot.z, 2.5 * k, [0xff2a64, 0xff9a2a, 0x18e09a, 0x9a58ff][taste], 0.26 * dark);
}

// ---------- syrup and fizz ----------

const BALL = (fine: number) => new Model().add(loft({ u: fine > 1.5 ? 8 : 12, v: 20, round: true, color: WHITE, at: (u, v) => { const a = v * PI * 2, b = u * PI; return [sin(b) * cos(a), -cos(b), sin(b) * sin(a)]; } }));
function drawSyrup(t: Thing, spot: Spot): void {
  spot.pose.phase = (t.id * 0.37) % 1;
  // A little larger than the rules, because its edge is thin.
  put(spot, spot.x, spot.y, spot.z, t.hx * 1.12, t.hy * 1.14, t.hz * 1.06);
  spot.pose.glow = 0.4 + 0.5 * sea.gloom.value;
  put(spot, spot.x, spot.y + 0.12 * sin(spot.frame.time * 0.8 + t.id), spot.z, t.hx / 3, t.hy / 3, t.hz / 4, 0.03 * sin(spot.frame.time * 0.6 + t.id), 0, "hazard:syrup.threads");
  if (sea.gloom.value > 0.1) glows.add(spot.x, spot.y, spot.z, t.hx * 1.5, 0xffa020, 0.22 * sea.gloom.value);
}

/** Long drops of it that hang in the cloud. They bend with the eye, so the cloud has an inside. */
function threads(fine: number): Model {
  const m = new Model(), r = random(3), dark = rgb(0x8a3602), light = rgb(0xe88a18);
  for (let i = 0; i < 11; i++) {
    const a = i * 2.4, d = 2.5 * Math.sqrt((i + 0.4) / 11), x = cos(a) * d, z = sin(a) * d * 1.25, half = Math.sqrt(max(9 - d * d, 1)), top = half * (0.35 + 0.5 * r()), end = -half * (0.35 + 0.6 * r()), k = 0.06 + 0.06 * r();
    // Thin all the way, with one heavy drop at the end.
    m.add(tube((t) => [x + 0.16 * sin(t * 5 + i), top + (end - top) * t, z], (t) => k * (0.4 + 0.6 * t * t) + 0.11 * Math.exp(-Math.pow((t - 0.94) / 0.05, 2)) * smooth(1.0, 0.985, t), (u) => (u > 0.8 ? light : dark).map((v, n) => v + (light[n] - v) * u) as unknown as Rgb, fine > 1.5 ? 12 : 22, 6, 0.3));
  }
  return m;
}

const FLOOR = -11.5;
function fizz(): Model {
  const m = new Model(), r = random(5);
  m.add(loft({ u: 6, v: 18, round: true, color: WHITE, at: (u, v) => { const a = v * PI * 2; return [cos(a), u, sin(a)]; } }), (x, _y, z) => [Math.atan2(z, x) / (PI * 2) + 0.5, 0, 0, 0]);
  for (let i = 0; i < 64; i++) {
    const quad: Part = { pos: [-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], nor: [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], col: Array(12).fill(1), glow: [1, 1, 1, 1], idx: [0, 1, 2, 0, 2, 3] };
    m.add(quad, [Math.sqrt(r()), r() * PI * 2, (i + r()) / 64, 0.10 + 0.20 * r() * r()]);
  }
  return m;
}
/** Where it comes out: a rock sugar bowl with a mint rim, so the place is known before it wakes. */
function vent(): Model {
  const m = new Model(), dark = rgb(0x4a2416), mint = rgb(0x2ce0a4), white = rgb(0xf4fff8);
  m.add(lathe([0, 0, 0], [0, 1, 0], [[1.55, -0.6], [1.35, 0.15], [1.02, 0.62], [0.80, 0.78]], (i) => (i < 2 ? dark : rgb(0x8a4a2a)), 18));
  m.add(ring([0, 0.80, 0], [0, 1, 0], 0.74, 0.17, (u) => [...(floor(u * 16) % 2 ? mint : white), 0.35], 32, 8));
  // Mint pearls around it, round because this one is a friend.
  for (let i = 0; i < 11; i++) { const a = i * 0.571 + 0.2, k = 0.2 + 0.11 * ((i * 7) % 3); m.add(lathe([cos(a) * 1.38, -0.12, sin(a) * 1.38], [0, 1, 0], [[k * 0.8, 0], [k, k * 0.6], [k * 0.7, k * 1.4], [0, k * 1.7]], () => [...(i % 3 ? mint : white), 0.25], 9)); }
  return m;
}
function drawFizz(t: Thing, spot: Spot): void {
  const { pose } = spot, tall = -FLOOR - 0.7;
  pose.phase = t.a; pose.wave = (t.id * 0.31) % 1;
  put(spot, spot.x, FLOOR + 0.75, spot.z, t.hx, tall, min(t.hz, 2.4));
  pose.glow = 0.5 + 1.3 * t.a;
  const k = t.hx / 1.8;
  put(spot, spot.x, FLOOR, spot.z, k, k, k, 0, 0, "hazard:fizz.vent");
  const dark = sea.gloom.value;
  glows.add(spot.x, FLOOR + 1.3, spot.z, 1.6 + 1.6 * t.a, 0x5affc8, (0.10 + 0.30 * dark) * (0.3 + t.a));
  if (t.a > 0.45) glows.add(spot.x, -5, spot.z, 4, 0x5affc8, 0.22 * dark * t.a);
}

// ---------- hard candy ----------

const SHARDS = 13;
/** A disc of hard candy with a blade of broken sugar around it, on a long stick. In its own metres the top has the radius 1.4. */
function lollipop(fine: number): Model {
  const m = new Model(), white = rgb(0xffffff), blood = rgb(0xc00820), pale = rgb(0xffd8d0), r = random(9), sides = fine > 1.5 ? 24 : 40;
  const profile: readonly V3[] = [[0, 0.30, 0], [0.6, 0.29, 0], [1.0, 0.24, 0], [1.16, 0.12, 0], [1.2, 0, 0], [1.16, -0.12, 0], [1.0, -0.24, 0], [0, -0.30, 0]];
  m.add(lathe([0, 0, 0], [0, 0, 1], profile.map((p) => [p[0], p[1]] as const).reverse(), () => [...white, 0.22], sides));
  for (let i = 0; i < SHARDS; i++) {
    const a = (i / SHARDS) * PI * 2 + (r() - 0.5) * 0.16, long = 0.40 + 0.22 * r();
    m.add(spike([cos(a) * 1.08, sin(a) * 1.08, (r() - 0.5) * 0.12], [cos(a + 0.3), sin(a + 0.3), (r() - 0.5) * 0.3], long, 0.21, blood, 4, pale, 0.9), [2, 0, 0, 0]);
  }
  m.add(tube((t) => [0, -1.1 - t * 8.6, 0], () => 0.17, white, 6, 8), (x, _y, z) => [1, (Math.atan2(z, x) / (PI * 2) + 1) % 1, 0, 0]);
  return m;
}
/** The lower four fifths are the disc, then a plain white strip for the shards, then the stripes of the stick. */
const discPicture = () => painted(256, 320, (px, py) => {
  if (py >= 288) { const s = sin((px / 256) * PI * 4 + ((py - 288) / 32) * PI * 2); return s > 0 ? [0.76, 0.04, 0.10, 0.6, 1] : [1, 0.95, 0.9, 0.6, 0]; }
  if (py >= 256) return [1, 1, 1, 0.7, 0];
  const x = (px - 127.5) / 128, y = (py - 127.5) / 128, r = hypot(x, y), a = Math.atan2(y, x);
  // Five arms that wind in. A dark crack runs between them, so it looks as hard as glass.
  const s = sin(a * 5 + 11 * Math.pow(r, 0.8)), line = smooth(0.0, 0.22, abs(s)), red = smooth(-0.05, 0.05, s), rim = smooth(0.80, 0.92, r), crumb = 0.94 + 0.06 * sin(px * 0.9) * sin(py * 1.1);
  const c = [0.98 + (0.72 - 0.98) * red, 0.90 + (0.01 - 0.90) * red, 0.84 + (0.12 - 0.84) * red].map((v) => v * (0.35 + 0.65 * line) * (1 - 0.35 * rim) * crumb);
  return [c[0], c[1], c[2], 1, 5 * Math.sqrt(abs(s)) + 2 * red];
});
const own = (pars: string, bend: string, options: ToyOptions): ShaderMaterial => toy({ vertexColors: true, glow: 1, ...options, vertex: { pars: `attribute vec4 aRig, aPose, aFace;\n${pars}`, bend: `${bend}\nvGlowBoost = aFace.w;` } });
const lollipopSkin = () => own(/* glsl */ `
  #define uv (aRig.x > 1.5 ? vec2(0.5, 0.85) : aRig.x > 0.5 ? vec2(aRig.y - position.y * 0.55, 0.95) : vec2(position.x / 2.5 + 0.5, (position.y / 2.5 + 0.5) * 0.8))
`, "", { ...discPicture(), gloss: 1.3, rim: 0xff3a3a, clear: false, fade: true });
function drawLollipop(t: Thing, spot: Spot): void {
  const { frame, pose } = spot, k = t.b / 1.4, near = t.mood === "warn" ? 1 : 0;
  pose.glow = 1 + 0.6 * near + 0.25 * sin(frame.time * 3 + t.id);
  // The disc stands still and shows its full face. Only the light on it turns with a small sway.
  put(spot, spot.x, t.a, spot.z, k, k, k, 0, 0.16 * sin(frame.time * 0.9 + t.id));
  glows.add(spot.x, t.a, spot.z - 0.3, 2.3 * k, 0xff2030, 0.10 + 0.32 * sea.gloom.value);
}

// ---------- wafer ----------

/** Half sizes of the wall, and the radius of its hole, from the rules. */
const WIDE = 10, TOP = 5.4, FOOT = -7.2, THICK = 1.4, HOLE = 2.1;
/** Its corners slide in the shader: aRig x and y point from the middle of the hole, z is 0 at the hole and 1 at the rim of the wall. */
function wafer(fine: number): Model {
  const m = new Model(), around: [number, number][] = [], step = fine > 1.5 ? 1.7 : 0.9;
  const side = (ax: number, ay: number, bx: number, by: number) => { const n = Math.ceil(hypot(bx - ax, by - ay) / step); for (let i = 0; i < n; i++) around.push([ax + ((bx - ax) * i) / n, ay + ((by - ay) * i) / n]); };
  side(-WIDE, TOP, -WIDE, FOOT); side(-WIDE, FOOT, WIDE, FOOT); side(WIDE, FOOT, WIDE, TOP); side(WIDE, TOP, -WIDE, TOP);
  const biscuit = rgb(0xffffff), burnt = rgb(0x8a4a22), cream = rgb(0xfff0dc), berry = rgb(0xe02a58), edge = rgb(0xffd68a);
  // Rings from the back of the hole to the front, over the rim, and out over the face: [way out, depth, color, light, normal out, normal front, 1 for a cut edge]
  const cut = (z: number, c: Rgb, g = 0) => [0, z, c, g, -1, 0, 1] as const;
  const rings = [
    cut(-THICK, burnt), cut(-0.86, burnt), cut(-0.86, berry, 0.25), cut(-0.42, berry, 0.25), cut(-0.42, burnt), cut(0.12, burnt), cut(0.12, cream, 0.3), cut(0.62, cream, 0.3), cut(0.62, burnt), cut(1.16, edge, 0.2),
    [0.03, THICK, edge, 0.5, -0.5, 0.8, 1], [0.055, THICK, burnt, 0, 0, 1, 0], [0.16, THICK, biscuit, 0, 0, 1, 0], [0.55, THICK, biscuit, 0, 0, 1, 0], [0.93, THICK, biscuit, 0, 0, 1, 0], [1, THICK - 0.1, burnt, 0, 0.6, 0.7, 0], [1, -THICK, burnt, 0, 1, 0, 1],
  ] as const;
  const n = around.length, part: Part = { pos: [], nor: [], col: [], glow: [], idx: [] }, rig: [number, number, number, number][] = [];
  for (const [out, z, color, glow, outward, front, plain] of rings) for (let i = 0; i <= n; i++) {
    const [x, y] = around[i % n], a = Math.atan2(y / 6.3, x / WIDE), c = cos(a), s = sin(a);
    // Outside, the wall looks to its nearest side.
    const wall = out === 1 ? (abs(x) >= WIDE - 0.01 ? [Math.sign(x), 0] : [0, Math.sign(y)]) : [c, s];
    part.pos.push(x, y, z); part.nor.push(wall[0] * outward, wall[1] * outward, front); part.col.push(...color); part.glow.push(glow);
    // Bites and crumbs along the cut only take away, so the hole is never smaller than it looks.
    const bite = 1 + 0.035 * abs(sin(i * 2.7 + z)) + 0.05 * (i % 5 === 0 ? 1 : 0);
    rig.push([c * bite, s * bite, out, plain]);
  }
  for (let r = 0; r < rings.length - 1; r++) {
    if (rings[r][0] === rings[r + 1][0] && rings[r][1] === rings[r + 1][1]) continue;
    for (let i = 0; i < n; i++) { const a = r * (n + 1) + i, b = a + n + 1; part.idx.push(a, b, a + 1, b, b + 1, a + 1); }
  }
  let i = 0;
  return m.add(part, () => rig[i++]);
}
/** 3 by 3 cells of a waffle on 2.4 m: deep pockets with a dark floor, worn pale edges, pores. */
const wafflePicture = () => {
  const r = random(21), pores = Array.from({ length: 170 }, () => [r() * 256, r() * 256, 1 + 3.2 * r() * r()] as const);
  return painted(256, 256, (px, py) => {
    const u = (px / 256) * 3 % 1, v = (py / 256) * 3 % 1, d = min(u, 1 - u, v, 1 - v), flat = smooth(0.11, 0.21, d), worn = smooth(0.09, 0.13, d) * (1 - smooth(0.13, 0.17, d));
    let pore = 0;
    for (const [x, y, s] of pores) { const a = abs(px - x), b = abs(py - y), far = hypot(min(a, 256 - a), min(b, 256 - b)); if (far < s) pore = max(pore, 1 - far / s); }
    const toast = 0.5 + 0.25 * sin(px * 0.0491 + 2 * sin(py * 0.0491)) + 0.15 * sin(py * 0.0982 + px * 0.0491), dark = flat * 0.30 + pore * 0.30 + toast * 0.18, k = 1 - dark + worn * 0.22;
    return [0.95 * k, 0.66 * Math.pow(k, 1.35), 0.33 * Math.pow(k, 1.7), 0.35 + 0.4 * worn, -9 * flat - 3 * pore];
  });
};
const waferSkin = () => own(/* glsl */ `
  uniform float uSink;
  #define uv (aRig.w > 0.5 ? vec2(0.02, 0.02) : transformed.xy / 2.4)
`, /* glsl */ `
  vec2 mid = aPose.xy;
  // Near the hole the rings are round, farther out they turn into the wall.
  transformed.xy = mix(mid + aRig.xy * ${HOLE.toFixed(1)}, transformed.xy, aRig.z);
  transformed.y -= uSink * smoothstep(0.7, 4.2, (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).z);
`, { ...wafflePicture(), gloss: 0.35, rim: 0x8a5a30, fade: true, uniforms: { uSink: { value: 13 } } });
function drawWafer(t: Thing, spot: Spot): void {
  const { pose } = spot, dark = sea.gloom.value;
  pose.phase = t.a - spot.x; pose.wave = t.b - spot.y; pose.glow = 1;
  put(spot, spot.x, spot.y, spot.z, 1, 1, 1);
  // Lamps around the hole: this is the way.
  for (let i = 0; i < 6; i++) { const a = (i / 6) * PI * 2 + 0.5; glows.add(t.a + cos(a) * 2.3, t.b + sin(a) * 2.3, spot.z + THICK + 0.1, 0.75, 0xffc060, 0.22 + 0.5 * dark); }
}

// ---------- the sum: gums with dots, and the jar ----------

/** A pillow of chewing gum, clear, with sugar on it. */
function gum(fine: number): Model {
  const e = 0.55, pow = (v: number, k: number) => Math.sign(v) * Math.pow(abs(v), k);
  return new Model().add(loft({
    u: fine > 1.5 ? 8 : 12, v: fine > 1.5 ? 12 : 20, round: true, color: WHITE,
    at: (u, v) => { const a = v * PI * 2, b = (u - 0.5) * PI; return [pow(cos(b), e) * pow(cos(a), e) * 0.78, pow(sin(b), e) * 0.70, pow(cos(b), e) * pow(sin(a), e) * 0.46]; },
  }));
}
const DOTS: readonly (readonly [number, number][])[] = [[[0, 0]], [[-0.27, 0.22], [0.27, -0.22]], [[-0.36, 0.30], [0, 0], [0.36, -0.30]], [[-0.29, 0.26], [0.29, 0.26], [-0.29, -0.26], [0.29, -0.26]]];
const pearl = (): Model => new Model().add(lathe([0, 0, 0], [0, 0, 1], [[1, 0], [0.86, 0.35], [0.5, 0.58], [0, 0.66]], () => [1, 1, 1, 1], 12));
function drawGum(t: Thing, spot: Spot): void {
  const n = clamp(t.a, 1, 4) - 1, k = (t.hx / 0.65) * left(t), { time } = spot.frame, roll = 0.08 * sin(time * 1.6 + t.id);
  if (k < 0.02) return;
  tinted(spot, NUMBERS[n]);
  spot.pose.phase = t.id; spot.pose.wave = 0.012; spot.pose.glow = 1.3;
  put(spot, spot.x, spot.y, spot.z, k, k, k, roll);
  tinted(spot, WHITE);
  spot.pose.glow = 0.9;
  for (const [x, y] of DOTS[n]) put(spot, spot.x + (x * cos(roll) - y * sin(roll)) * k, spot.y + (y * cos(roll) + x * sin(roll)) * k, spot.z + 0.42 * k, 0.155 * k, 0.155 * k, 0.155 * k, 0, 0, "token:gum.dot");
  glows.add(spot.x, spot.y, spot.z - 0.2, 1.5 * k, NUMBER_LIGHT[n], 0.12 + 0.35 * sea.gloom.value);
}

/** Preserving jar, 2.6 m wide. The dark berry back lets the dots shine. */
function jar(): Model {
  const berry = rgb(0x8a1440), glass = rgb(0xd8fff4);
  const outline: [number, number][] = [[0, -1.22], [0.95, -1.22], [1.22, -1.08], [1.30, -0.8], [1.30, 0.55], [1.18, 0.86], [0.94, 1.0], [0.94, 1.12]];
  // Its front is pressed flat, so the dots stand before it and inside the glass.
  const back = lathe([0, 0, 0], [0, 1, 0], outline.map(([r, y]) => [r * 0.88, y * 0.94 - 0.02]), () => [...berry, 1], 20);
  for (let i = 2; i < back.pos.length; i += 3) back.pos[i] = min(back.pos[i], 0.1);
  return new Model().add(back).add(lathe([0, 0, 0], [0, 1, 0], outline, () => glass, 24));
}
/** Its lid, and a band of icing below it. Turns around the back edge. */
function lid(): Model {
  const gold = rgb(0xffb52e), pale = rgb(0xffe6a0), r = 1.06;
  return new Model()
    .add(lathe([0, 0, 0], [0, 1, 0], [[r, -0.16], [r, 0.12], [r, 0.12], [0.92, 0.2], [0.92, 0.2], [0.3, 0.26], [0, 0.27]], (i, a) => (i < 2 && floor(a * 24) % 2 ? pale : gold), 48))
    .add(lathe([0, 0.24, 0], [0, 1, 0], [[0.12, 0], [0.17, 0.12], [0.12, 0.24], [0, 0.27]], () => pale, 10));
}
const socket = (): Model => new Model().add(ring([0, 0, 0], [0, 0, 1], 1, 0.22, [1, 1, 1], 14, 6, 1, 0.55));
function drawJar(t: Thing, spot: Spot): void {
  const { pose, frame } = spot, { puzzle } = frame.swim, k = 1.25;
  // pose.spin keeps the dots after the puzzle is over, pose.puff how far the lid is open, pose.flap how far it has broken.
  const mine = puzzle?.name === "sum" && puzzle.need === t.a;
  if (mine && puzzle.value > pose.spin) pose.jaw = 1;
  if (mine) pose.spin = max(puzzle.value, 0);
  const full = pose.spin >= t.a, broke = mine && puzzle.over && !full;
  pose.jaw = toward(pose.jaw, 0, 5, frame.dt);
  pose.puff = toward(pose.puff, full ? 1 : 0, 6, frame.dt);
  pose.flap = toward(pose.flap, broke ? 1 : 0, 3, frame.dt);
  const y = spot.y + 0.10 * sin(frame.time * 1.7) - 5 * pose.flap * pose.flap, roll = 0.05 * sin(frame.time * 1.3) + 0.9 * pose.flap + 0.06 * pose.jaw * sin(frame.time * 40), s = k * (1 + 0.10 * pose.jaw);
  const c = cos(roll), d = sin(roll), way = (x: number, h: number, z: number, big: number, name?: string, more = 0) => put(spot, spot.x + (x * c - h * d) * s, y + (h * c + x * d) * s, spot.z + z * s, big * s, big * s, big * s, roll + more, 0, name);
  tinted(spot, broke ? [0.55, 0.5, 0.6] : WHITE);
  pose.glow = 1;
  const need = clamp(t.a, 0, 10), rows = need > 5 ? 2 : 1, wide = Math.ceil(need / rows);
  for (let i = 0; i < need; i++) {
    const row = floor(i / wide), inRow = row === rows - 1 ? need - wide * row : wide, x = (i - wide * row - (inRow - 1) / 2) * 0.45, h = -0.08 + (rows > 1 ? 0.27 - row * 0.54 : 0), has = i < pose.spin;
    if (has) { tinted(spot, full ? rgb(0xffc648) : rgb(0x5affb8)); pose.glow = 1 + pose.jaw; way(x, h, 0.35, 0.18, "gate:jar.dot"); glows.add(spot.x + x * s, y + h * s, spot.z + 0.6 * s, 0.4, full ? 0xffc040 : 0x3affb0, 0.22); }
    else { tinted(spot, WHITE); pose.glow = 1; way(x, h, 0.35, 0.17, "gate:jar.socket"); }
  }
  tinted(spot, WHITE); pose.glow = 1;
  // The open lid hangs at the side: any higher and the surface would cut it.
  way(1.5 * pose.puff, 1.18 - 0.9 * pose.puff, 0, 1, "gate:jar.lid", -1.35 * pose.puff);
  way(0, 0, 0, 1);
  if (full) glows.add(spot.x, y + 1.2, spot.z - 0.6, 2.8, 0xffc040, 0.22 * pose.puff);
}

const CANDY = { seas: ["candy"] as const };
const box: Species["half"] = [1, 1, 1];
export const candyThings: Partial<Record<Kind, Record<string, Species>>> = {
  hazard: {
    jelly: { ...CANDY, build: still, half: box, model: jelly, skin: () => gel([1.45, 1.35, 1.45], true), draw: drawJelly, room: 10 },
    syrup: { ...CANDY, build: still, half: box, model: BALL, skin: syrupSkin, draw: drawSyrup, room: 6 },
    "syrup.threads": { ...CANDY, build: still, half: box, model: threads, room: 6, look: { gloss: 1.4, through: 0.8, rim: 0xffb040 } },
    fizz: { ...CANDY, build: still, half: box, model: fizz, skin: fizzSkin, draw: drawFizz, room: 12 },
    "fizz.vent": { ...CANDY, build: still, half: box, model: vent, room: 12, look: { gloss: 0.8, rim: 0x40c8a0 } },
    lollipop: { ...CANDY, build: still, half: box, model: lollipop, skin: lollipopSkin, draw: drawLollipop, room: 24 },
    wafer: { ...CANDY, build: still, half: box, model: wafer, skin: waferSkin, draw: drawWafer, room: 4 },
  },
  token: {
    gum: { build: still, half: box, model: gum, skin: () => gel([0.78, 0.7, 0.46], false), draw: drawGum, room: 16 },
    "gum.dot": { build: still, half: box, model: pearl, look: { gloss: 0.6 }, room: 48 },
  },
  gate: {
    jar: { build: still, half: box, model: jar, skin: glassSkin, draw: drawJar, room: 3 },
    "jar.dot": { build: still, half: box, model: pearl, look: { gloss: 1 }, room: 30 },
    "jar.socket": { build: still, half: box, model: socket, look: { gloss: 0.4 }, room: 30 },
    "jar.lid": { build: still, half: box, model: lid, look: { gloss: 1 }, room: 3 },
  },
};

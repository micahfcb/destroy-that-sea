/**
 * Things of the volcano sea. Their skins and free numbers are described in src/sim/cities/volcano.ts.
 *
 * Three families of light keep them apart, also at 40 m: white-hot orange hurts, pale turquoise helps, and the red veins of
 * the scenery mean nothing. Smoke has no light at all.
 */
import { AdditiveBlending, Matrix4, NormalBlending, ShaderMaterial, type IUniform } from "three";
import type { Kind, Thing } from "../../../contract.ts";
import { smooth } from "../../ease.ts";
import { glows, hazeGlsl, lamps, seaUniforms, toy } from "../../kit.ts";
import type { Maps } from "../../models.ts";
import { Model, norm, rgb, type Part, type Rgb } from "../build/model.ts";
import { curve, disc, fin, lathe, tube } from "../build/shapes.ts";
import type { Species, Spot } from "./species.ts";

const { sin, cos, PI } = Math;
const TURN = PI * 2, FLOOR = -11.4;
const HOT = 0xff8a2a, HELP = 0x9ffff0;
const still = { nose: 1, long: 2, waves: 0 };
const place = new Matrix4(), turn = new Matrix4();

/** A clear, flowing material. `aFace.w` comes in as `vPower` and `aMore` as `vMore`: each thing uses them in its own way. */
const flowing = (body: string, paint: string, light = false, uniforms: Record<string, IUniform> = {}) => new ShaderMaterial({
  uniforms: { ...seaUniforms, ...uniforms }, transparent: true, depthWrite: false, blending: light ? AdditiveBlending : NormalBlending,
  vertexShader: /* glsl */ `${hazeGlsl}
    attribute vec4 aFace; attribute vec3 aMore;
    varying vec3 vAt, vMore; varying vec4 vHaze; varying float vPower, vEdge, vNear;
    void main() {
      vAt = position; vMore = aMore; vPower = aFace.w; vEdge = 1.0;
      mat4 m = modelMatrix * instanceMatrix;
      vec3 p = position;
      vec4 wp;
      ${body}
      vHaze = seaHaze(wp.xyz);
      vHaze.a = sqrt(vHaze.a);
      vNear = length(cameraPosition - wp.xyz);
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,
  fragmentShader: /* glsl */ `${hazeGlsl}
    varying vec3 vAt, vMore; varying vec4 vHaze; varying float vPower, vEdge, vNear;
    void main() { ${paint} }`,
});

/** A simple mesh as a `Model`: these shapes get all their color from their shader. */
const bare = (part: Omit<Part, "col" | "glow">): Model => {
  const n = part.pos.length / 3;
  return new Model().add({ ...part, col: new Array<number>(n * 3).fill(1), glow: new Array<number>(n).fill(0) });
};
/** An open pipe from y 0 to 1 with radius 1. */
function pipe(sides: number, rows: number): Model {
  const pos: number[] = [], nor: number[] = [], idx: number[] = [];
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= sides; i++) { const a = (i / sides) * TURN; pos.push(sin(a), j / rows, cos(a)); nor.push(sin(a), 0, cos(a)); }
  for (let j = 0; j < rows; j++) for (let i = 0; i < sides; i++) { const a = j * (sides + 1) + i, b = a + sides + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  return bare({ pos, nor, idx });
}
const card = () => bare({ pos: [-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], nor: [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], idx: [0, 1, 2, 0, 2, 3] });

// ---------- geyser ----------

/** The vent, 1 m half width: a crown of short six-sided columns around a mouth that is never quite dark. */
function vent(): Model {
  const m = new Model(), dark = rgb(0x2c2230), top = rgb(0x8a7078), ember = rgb(0xff5a1c), core = rgb(0xffb04a);
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * TURN + 0.2, far = 0.86 + 0.2 * (i % 2), high = 0.62 + 0.34 * sin(i * 2.3) + 0.2 * (i % 3), r = 0.25;
    m.add(lathe([sin(a) * far, -0.5, cos(a) * far], norm([sin(a) * 0.12, 1, cos(a) * 0.12]), [[r, 0], [r, 0.5 + high * 0.9], [r, 0.5 + high * 0.9], [r * 0.86, 0.56 + high * 0.9], [0, 0.56 + high * 0.9]], (k) => (k > 2 ? top : k > 0 ? dark : ember), 6));
  }
  m.add(disc([0, 0.12, 0], [0, 1, 0], 0.72, 0.12, core, 1, 14));
  m.add(lathe([0, -0.4, 0], [0, 1, 0], [[1.55, 0], [1.2, 0.36], [0.72, 0.58], [0.66, 0.5]], (k) => (k < 2 ? dark : [...ember, 0.8]), 14));
  return m;
}

/**
 * The column. aFace.w: how hot (0 asleep, up to 0.4 bubbles as a sign, 1 erupts), aMore.y: how far it has risen, 0 to 1.
 * While it bubbles, single bubbles already show the whole place that it will fill.
 */
const jet = () => flowing(/* glsl */ `
    float up = position.y * max(aMore.y, step(aFace.w, 0.45)), storm = smoothstep(0.42, 0.75, aFace.w);
    float swell = mix(0.72, 1.0, smoothstep(0.0, 0.9, up)) * (1.0 + 0.10 * storm * sin(up * 17.0 - uTime * 21.0 + position.x * 2.0) + 0.06 * storm * sin(up * 41.0 - uTime * 33.0 + position.z * 5.0));
    // Under the surface it spreads like a mushroom.
    swell += 0.55 * storm * smoothstep(0.80, 0.93, up);
    p = vec3(position.x * swell, up, position.z * swell);
    wp = m * vec4(p, 1.0);
    vec3 n = normalize(vec3(position.x, 0.0, position.z));
    vEdge = abs(dot(n, normalize(cameraPosition - wp.xyz)));
    vAt = vec3(atan(position.x, position.z), up, storm);`, /* glsl */ `
    float storm = vAt.z, a = vAt.x, y = vAt.y * 11.8;
    // The storm: tongues that race upward, white in the middle, deep orange at the edge.
    vec2 q = vec2(a * 0.32, y * 0.055 - uTime * 0.95);
    float body = texture2D(uTile, q).g * 0.65 + texture2D(uTile, q * 2.3 + vec2(uTime * 0.08, uTime * -0.5)).g * 0.5;
    float hot = clamp((body - 0.56) * 2.6 + vEdge * 0.95 - 0.12, 0.0, 1.0);
    vec3 c = mix(vec3(0.62, 0.05, 0.005), vec3(1.0, 0.30, 0.03), smoothstep(0.0, 0.55, hot));
    c = mix(c, vec3(1.0, 0.80, 0.42), smoothstep(0.55, 1.0, hot));
    float full = smoothstep(0.02, 0.38, vEdge + body * 0.22 - 0.08) * storm;
    // The sign: rising bubbles with a warm rim, in lanes around the pipe.
    vec2 cell = vec2(a * 1.4324, y * 0.8 - uTime * (3.2 + 2.0 * storm));
    float lane = floor(cell.x); cell.y += fract(sin(lane * 12.9) * 43.7) * 7.0;
    float seed = fract(sin(dot(vec2(lane, floor(cell.y)), vec2(12.9, 78.2))) * 437.5), size = 0.2 + 0.26 * seed;
    float r = length((fract(cell) - 0.5) * vec2(1.0, 1.0) * vec2(1.0, 0.95)) / size;
    float ball = smoothstep(1.0, 0.86, r) * (0.28 + 0.72 * smoothstep(0.45, 0.95, r)) * step(0.3, seed);
    float sign = ball * smoothstep(0.02, 0.3, vPower) * (1.0 - storm) * smoothstep(0.1, 0.4, vEdge);
    vec3 rim = mix(vec3(1.0, 0.45, 0.12), vec3(1.0, 0.86, 0.6), smoothstep(0.6, 1.0, r));
    float alpha = max(full * 0.94, sign * 0.95) * smoothstep(1.2, 4.0, vNear) * vMore.z;
    if (alpha < 0.01) discard;
    vec3 light = mix(rim * 1.1, c * 1.05, step(sign, full));
    gl_FragColor = vec4(finish(mix(vHaze.rgb, light, vHaze.a)), alpha);`);

function drawGeyser(t: Thing, s: Spot): void {
  const { pose } = s, heat = t.a, storm = smooth(0.42, 0.75, heat), high = s.y + t.hy + 1.4 - FLOOR, near = 1 - smooth(1, 5, s.z);
  // Its light shines out of the mouth, brighter with each step.
  pose.glow = 0.45 + 1.4 * heat + (heat > 0.02 ? 0.25 * sin(s.frame.time * 22) : 0);
  pose.spin = 0;
  s.put(place.makeScale(t.hx, t.hx * 0.95, Math.max(t.hx, 1.2)).setPosition(s.x, FLOOR, s.z));
  glows.add(s.x, FLOOR + 0.9, s.z, t.hx * (1.1 + heat), HOT, (0.22 + 0.7 * heat) * near);
  if (heat < 0.02) return;
  // Once it is behind the swimmer it only covers the view.
  pose.glow = heat; pose.puff = smooth(0.4, 0.85, heat); pose.spin = 1 - smooth(0.5 + t.hx, 2.5 + t.hx, s.z);
  s.put(place.makeScale(t.hx * 1.04, high, t.hx * 1.04).setPosition(s.x, FLOOR + 0.2, s.z), "hazard:geyserJet");
  if (!storm) return;
  for (let i = 0; i < 3; i++) glows.add(s.x, FLOOR + 2 + i * 3.8, s.z, t.hx * 2.6, HOT, 0.3 * storm * near);
  lamps.add(s.x, -6, s.z, 13, HOT, 3.2 * storm);
}

// ---------- hot water that lifts ----------

/**
 * Three curtains, one behind the other. Soft arrows of bubbles rise in them. Pale turquoise, as the baths of the city: this one helps.
 */
const lift = () => flowing(/* glsl */ `
    p.x += 0.06 * sin(uTime * 1.3 + position.y * 3.0 + instanceMatrix[3].z);
    wp = m * vec4(p, 1.0);
    vAt = vec3(position.x, position.y * 0.5 + 0.5, instanceMatrix[3].x + aMore.z);`, /* glsl */ `
    float x = vAt.x, y = vAt.y * 10.0, side = 1.0 - smoothstep(0.55, 1.0, abs(x)), ends = smoothstep(0.0, 0.12, vAt.y) * smoothstep(1.0, 0.86, vAt.y);
    float flow = uTime * vPower * 0.62;
    // Warm water shimmers in long soft threads.
    float thread = texture2D(uTile, vec2(x * 0.30 + vAt.z * 0.13, y * 0.02 - flow * 0.045)).g, veil = smoothstep(0.35, 0.8, thread) * 0.22;
    // Arrows: rows that are bent upward in the middle.
    float row = y + abs(x) * 1.7 - flow + vMore.z * 1.3, wave = fract(row / 3.4), arrow = smoothstep(0.0, 0.10, wave) * smoothstep(0.34, 0.12, wave) * smoothstep(0.84, 0.6, abs(x));
    vec2 cell = vec2(x * 7.0 + 0.5 * floor(row * 1.6), row * 1.6), inside = fract(cell) - 0.5;
    float bead = smoothstep(0.46, 0.3, length(inside)) * (0.45 + 0.55 * smoothstep(0.1, 0.4, length(inside)));
    float light = (veil + arrow * (0.22 + 0.75 * bead)) * side * ends * smoothstep(1.5, 6.0, vNear);
    gl_FragColor = vec4(mix(vec3(0.16, 0.72, 0.66), vec3(0.72, 1.0, 0.92), arrow * bead) * light * 0.8 * vHaze.a, 1.0);`, true);

function drawLift(t: Thing, s: Spot): void {
  const { pose } = s;
  pose.glow = t.b;
  for (let i = 0; i < 3; i++) {
    pose.spin = i;
    s.put(place.makeScale(t.hx, t.hy + 0.3, 1).setPosition(s.x, s.y - 0.2, s.z + (i - 1) * t.hz * 0.66));
  }
  // A warm spring on the ground says where it comes from.
  for (const k of [-0.6, 0, 0.6]) glows.add(s.x, FLOOR + 0.4, s.z + k * t.hz, t.hx * 0.9, HELP, 0.24);
  lamps.add(s.x, FLOOR + 2, s.z, 9, HELP, 0.9);
}

// ---------- sinking rock ----------

function drawRock(t: Thing, s: Spot): void {
  const { time } = s.frame, beat = 0.5 + 0.5 * sin(time * 9 + t.id);
  // Orange, not the yellow of gold.
  Object.assign(s.pose, { glow: 0.85 + 0.35 * beat, g: 0.3, b: 0.22 });
  place.makeRotationY(t.a * 0.6 + t.id).premultiply(turn.makeRotationX(t.a * 1.3)).premultiply(turn.makeScale(t.hx * 1.04, t.hx * 1.04, t.hx * 1.04)).setPosition(s.x, s.y, s.z);
  s.put(place);
  const near = 1 - smooth(1, 4, s.z);
  glows.add(s.x, s.y, s.z - t.hx, t.hx * 2.5, 0xff6a1e, (0.36 + 0.1 * beat) * near);
  // It boils the water: a tail of steam above it says that it sinks.
  for (let i = 0; i < 6; i++) {
    const age = (time * 1.1 + i / 6 + t.id * 0.37) % 1, y = s.y + t.hx * 0.7 + 3.4 * age;
    if (y < -0.3) glows.add(s.x + 0.35 * sin(i * 2.6 + time * 2) * (0.4 + age), y, s.z, 0.26 + 0.42 * age, i % 2 ? 0xffd0b0 : 0xd8e8f0, 0.42 * (1 - age) * near);
  }
}

// ---------- crust ----------

/** One piece of the wall is this long, and its crown lies this high above its root. */
const PIECE = 6.2, CROWN = 11.5, WAYS = [-13.2, -6.6, 0, 6.6, 13.2];
/**
 * The columns of the scenery, but cold and dark, so that the crack shines alone. What rises over the surface is pressed flat. When the
 * swimmer has passed, the lower half sinks and the upper one is drawn up.
 */
const bend = (down: string) => /* glsl */ `
    float at = (instanceMatrix * vec4(transformed, 1.0)).y, down = ${down};
    at = min(at - down * 13.0 * smoothstep(0.7, 4.2, (modelMatrix * instanceMatrix[3]).z), 0.35);
    transformed.y = (at - instanceMatrix[3].y) / instanceMatrix[1][1];`;
const wallSkin = (maps: Maps) => toy({ ...maps, mask: "glow", glow: 0.8, gloss: 0.4, fade: true, clear: true, rim: 0x7a4aa8, color: 0xa898b0, vertex: { bend: bend("sign(instanceMatrix[1][1])") } });
const lipSkin = () => toy({
  vertexColors: true, glow: 1.3, gloss: 0.3, fade: true, clear: true, rim: 0xffa040,
  vertex: { pars: "attribute vec4 aFace;", bend: `${bend("-sign(instanceMatrix[1][1])")} vGlowBoost = aFace.w;` },
});

/** The molten edge of the crack, 16 m to each side. The opening ends at y = 0, and the stone with its threads of lava lies above. */
function lip(fine: number): Model {
  const m = new Model(), deep = rgb(0xff5a10), hot = rgb(0xffa03c), rows = fine > 1.5 ? 40 : 90;
  const wave = (x: number) => 0.10 * sin(x * 1.9) + 0.07 * sin(x * 4.7 + 1);
  m.add(tube((t) => [-16 + 32 * t, 0.14 + wave(-16 + 32 * t), 0.95], (t) => 0.27 + 0.08 * sin(t * 97), (_u, v) => (v > 0.2 && v < 0.6 ? hot : deep), rows, 6, 1));
  m.add(tube((t) => [-16 + 32 * t, 0.16 + wave(-14 + 32 * t), -0.6], () => 0.3, deep, rows >> 1, 5, 0.8));
  for (let i = 0; i < 17; i++) {
    const x = -15 + i * 1.86 + 0.5 * sin(i * 3.1), long = 0.55 + 0.5 * (0.5 + 0.5 * sin(i * 5.3));
    // Threads of lava that ran over the stone.
    m.add(tube((t) => [x + 0.1 * sin(t * 4 + i), 0.1 + long * t * 2.1, 1.12 - 0.05 * t], (t) => 0.17 * (1 - t) + 0.02, (u) => (u < 0.3 ? hot : deep), fine > 1.5 ? 3 : 6, 5, 0.9));
  }
  return m;
}

function drawCrust(t: Thing, s: Spot): void {
  const { pose } = s, { time } = s.frame, warn = t.mood === "warn" ? 0.25 + 0.25 * sin(time * 9) : 0, near = 1 - smooth(0.2, 2, s.z);
  for (const side of [-1, 1]) {
    const edge = t.a + side * t.b;
    for (const [i, x] of WAYS.entries()) {
      // Below, a crown points up. Above, the same crown hangs down. Each second piece is turned, so no pattern shows.
      pose.glow = 1;
      place.makeRotationY((i % 2 ? 1 : -1) * PI / 2).premultiply(turn.makeScale(6.75 / PIECE, 1, (t.hz * 2) / 1.6)).premultiply(turn.makeScale(1, -side, side > 0 ? -1 : 1)).setPosition(x, edge + side * CROWN, s.z);
      s.put(place);
    }
    pose.glow = 1.05 + 0.15 * sin(time * 3) + warn;
    s.put(place.makeRotationZ(side > 0 ? 0 : PI).setPosition(0, edge, s.z), "hazard:crustLip");
    // The light of the edges fills the crack, and shows from afar how high it is.
    for (let i = -3; i <= 3; i++) glows.add(i * 3.1, edge + side * 0.2, s.z + t.hz, 1.5, HOT, (0.3 + warn * 0.4) * near);
  }
  lamps.add(0, t.a, s.z + 1, 9, HOT, 1.6);
}

// ---------- smoke ----------

/** Where the puffs of a cloud stand, in shares of its half size, and how large they are. */
const PUFFS = Array.from({ length: 15 }, (_, i) => { const a = i * 2.39996, r = Math.sqrt((i + 0.5) / 15) * 0.86; return [cos(a) * r, sin(a) * r * 0.9, sin(i * 4.1) * 0.55, 0.74 + 0.2 * sin(i * 2.7)] as const; });
const fog = () => flowing(/* glsl */ `
    // A flat picture that always looks at the eye.
    float size = length(m[0].xyz);
    wp = m[3];
    vAt = vec3(position.xy, m[3].x * 0.31 + m[3].y * 0.17);
    vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    wp.xyz += (right * position.x + up * position.y) * size;
    vEdge = clamp(wp.y / 12.0 + 1.0, 0.0, 1.0);`, /* glsl */ `
    float r = length(vAt.xy), a = uTime * 0.05 + vMore.z;
    vec2 q = mat2(cos(a), sin(a), -sin(a), cos(a)) * vAt.xy;
    float puff = texture2D(uTile, q * 0.17 + vAt.z).g * 0.7 + texture2D(uTile, q * 0.41 - vAt.z + uTime * 0.01).g * 0.3;
    float cover = smoothstep(1.0, 0.55, r + (puff - 0.5) * 0.7) * smoothstep(2.0, 7.0, vNear);
    if (cover < 0.01) discard;
    // Dull and dark, with a soft pale rim where the light from above falls on it.
    vec3 c = mix(vec3(0.030, 0.018, 0.045), vec3(0.13, 0.10, 0.15), smoothstep(0.3, 0.85, puff + vAt.y * 0.30)) + uLightTop * 0.12 * smoothstep(-0.2, 0.9, vAt.y) * vEdge;
    gl_FragColor = vec4(finish(mix(vHaze.rgb, c, vHaze.a)), cover * 0.96);`);

function drawSmoke(t: Thing, s: Spot): void {
  const { time } = s.frame, { pose } = s;
  for (const [i, [x, y, z, r]] of PUFFS.entries()) {
    pose.spin = i * 1.7;
    const size = r * t.hy * (1 + 0.06 * sin(time * 0.7 + i));
    s.put(place.makeScale(size, size, size).setPosition(s.x + x * (t.hx - 0.8) + 0.2 * sin(time * 0.4 + i), s.y + y * (t.hy - 0.6) + 0.15 * sin(time * 0.5 + i * 2), s.z + z * t.hz));
  }
}

// ---------- the hot fish ----------

/** Stands in until the sculpted one is here: a black ball with flames. */
function emberStandIn(fine: number): Model {
  const m = new Model(), black = rgb(0x33242e), red = rgb(0xd8300c), gold = rgb(0xffc04a), sides = fine > 1.5 ? 8 : 12;
  m.add(lathe([0, 0, -0.52], [0, 0, 1], [[0.05, 0], [0.12, 0.14], [0.28, 0.4], [0.33, 0.62], [0.26, 0.84], [0.1, 1.02], [0, 1.05]], (i) => (i === 3 ? [...red, 0.7] : black), sides));
  const flame = (root: readonly [number, number, number], tip: readonly [number, number, number], wide: number) => m.add(fin({
    front: curve([[root[0], root[1], root[2] + wide], [tip[0], (root[1] + tip[1]) / 2, (root[2] + tip[2]) / 2 + wide], tip]), back: curve([[root[0], root[1], root[2] - wide], [tip[0], (root[1] + tip[1]) / 2, (root[2] + tip[2]) / 2 - wide * 0.4], tip]),
    across: [1, 0, 0], thick: 0.05, color: (u): Rgb => (u > 0.5 ? gold : red), u: 4, v: 6,
  }), [0, 0, 0, -0.3]);
  for (const [z, h] of [[0.2, 0.2], [0.02, 0.3], [-0.16, 0.2]]) flame([0, 0.26, z], [0, 0.28 + h, z - 0.16], 0.07);
  flame([0, 0, -0.5], [0, 0.3, -0.95], 0.06); flame([0, 0, -0.5], [0, -0.28, -0.92], 0.06);
  return m;
}
const ember: Species = {
  build: { nose: 0.55, long: 1.4, waves: 0.8, stiff: 0.1, fin: [0.22, -0.07], eye: [0.142, 0.06, 0.345], look: norm([0.74, 0.06, 0.66]) },
  half: [0.33, 0.42, 0.54], file: ["volcano-ember"], late: true, model: emberStandIn,
  look: { mask: "glow", glow: 1.5, gloss: 0.35, rim: 0xff5a24 }, light: [1, 0.8], room: 24,
  halo: { size: 1.5, color: 0xff6a1e },
  // The rules send it in these two seas. A mixed sea with one of them gets it too, and other swims do not load its file.
  seas: ["volcano", "candy"],
};

const rocks = (part: string) => ["volcano-rocks", part] as const;
const VOLCANO = { seas: ["volcano"] as const, build: still };
export const volcanoThings: Partial<Record<Kind, Record<string, Species>>> = {
  fish: { ember },
  hazard: {
    geyser: { ...VOLCANO, half: [1, 1, 1], model: vent, look: { gloss: 0.4, rim: 0xff6a2a }, room: 16, draw: drawGeyser },
    geyserJet: { ...VOLCANO, half: [1, 1, 1], model: (fine) => pipe(fine > 1.5 ? 12 : 20, fine > 1.5 ? 8 : 16), skin: jet, room: 16 },
    heatStream: { ...VOLCANO, half: [1, 1, 1], model: card, skin: lift, room: 24, draw: drawLift },
    rock: { ...VOLCANO, half: [1, 1, 1], file: rocks("bomb"), look: { mask: "glow", glow: 1.25, gloss: 0.4, rim: 0xff6a2a }, light: [1, 1], room: 12, draw: drawRock },
    crust: { ...VOLCANO, half: [10, 5.4, 1.2], file: rocks("palisade"), skin: wallSkin, light: [1, 1], room: 40, draw: drawCrust },
    crustLip: { ...VOLCANO, half: [1, 1, 1], model: lip, skin: lipSkin, room: 8 },
    smoke: { ...VOLCANO, half: [1, 1, 1], model: card, skin: fog, room: 60, draw: drawSmoke },
  },
};

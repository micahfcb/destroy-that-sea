/**
 * Things that came with the robot sea. Sizes and free numbers are described in src/sim/cities/robot.ts.
 * - The dangers, laser, rotor and slider, are metal from art/robot. Red light on them means "this hurts", cool white light "here is the way".
 * - The signs, light, question and door, are light on dark glass. They can come in every mixed sea, so they need no file.
 */
import { CustomBlending, DoubleSide, Matrix4, OneFactor, OneMinusSrcAlphaFactor, ShaderMaterial } from "three";
import type { Kind, Thing } from "../../../contract.ts";
import { mix, smooth } from "../../ease.ts";
import { glows, hazeGlsl, lamps, sea, seaUniforms } from "../../kit.ts";
import { Model, rgb } from "../build/model.ts";
import { brick, lathe, ring } from "../build/shapes.ts";
import type { Species, Spot } from "./species.ts";

const { sin, cos, PI } = Math;
const still = { nose: 1, long: 2, waves: 0 };
const place = new Matrix4(), turn = new Matrix4();
const RED = 0xff2a1c, COOL = 0xc4f6ff;

/** A square from -1 to 1 that looks to the eye. */
const sheet = (): Model => new Model().add({ pos: [-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], nor: [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], col: Array(12).fill(1), glow: [1, 1, 1, 1], idx: [0, 1, 2, 0, 2, 3] });

/**
 * Light in clear water. The color lies over what is behind it and takes a part of that away, so it stands out in the sun too.
 * `body` sets `vec3 light` and `float cover` from `vAt` (-1 to 1), `vSize` (half size in metres), `vA` and `vB` (the pose), `vTint`.
 */
const lightOf = (pars: string, body: string): ShaderMaterial => new ShaderMaterial({
  uniforms: seaUniforms,
  transparent: true, depthWrite: false, side: DoubleSide, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
  vertexShader: /* glsl */ `${hazeGlsl}
    attribute vec4 aPose, aFace;
    varying vec2 vAt, vSize;
    varying vec4 vA;
    varying vec3 vTint;
    varying float vB, vLeft;
    void main() {
      vAt = position.xy;
      vA = aPose; vB = aFace.w; vTint = instanceColor;
      vSize = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz));
      vec4 p = modelMatrix * instanceMatrix * vec4(position, 1.0);
      // It fades when the swimmer has passed, and reaches as far through the haze as all that must be seen early.
      vLeft = sqrt(seaHaze(p.xyz).a) * (1.0 - smoothstep(0.4, 2.4, p.z));
      gl_Position = projectionMatrix * viewMatrix * p;
    }`,
  fragmentShader: /* glsl */ `${hazeGlsl}
    varying vec2 vAt, vSize;
    varying vec4 vA;
    varying vec3 vTint;
    varying float vB, vLeft;
    ${pars}
    void main() {
      vec3 light = vec3(0.0);
      float cover = 0.0;
      ${body}
      cover = clamp(cover, 0.0, 1.0) * vLeft;
      gl_FragColor = vec4(finish(light) * vLeft, cover);
    }`,
});

/** Light and metal share one pose. What light reads as power and size would bend the metal, so it goes back to rest first. */
const solid = ({ pose }: Spot) => { pose.phase = pose.wave = pose.jaw = pose.flap = 0; };

// ---------- light bars ----------

/** Pose: phase is the power of the rules, wave a number of its own. */
const beam: Species = {
  build: still, half: [1, 1, 1], model: sheet, room: 40, seas: ["robot"],
  skin: () => lightOf("", /* glsl */ `
    float a = vA.x, y = abs(vAt.y), along = vAt.x * vSize.x, up = vAt.y * vSize.y, px = fwidth(up) + 0.004;
    float on = smoothstep(0.42, 0.95, a), sign = smoothstep(0.03, 0.3, a) * (1.0 - on);
    float end = smoothstep(vSize.x, vSize.x - 0.25, abs(along));
    // Off: two dotted lines mark the place, so nobody has to guess where the bar will be.
    float rim = smoothstep(0.035 + px, 0.0, abs(abs(up) - vSize.y + 0.05));
    float dots = smoothstep(0.1, 0.3, sin(along * 9.0));
    float guide = rim * dots * 0.42 * (1.0 - on);
    // The sign: one thin line in the middle that trembles, and a breath of red in the whole field.
    float thread = smoothstep(0.045 + px, 0.0, abs(up)) + 0.28 * exp(-up * up * 26.0);
    float warn = sign * thread * (0.85 + 0.15 * sin(uTime * 46.0));
    // On: a wall of light with bright edges exactly where it ends.
    float flow = 0.5 + 0.5 * sin(along * 1.7 - uTime * 21.0 + sin(up * 5.0 + vA.y) * 1.4), strand = pow(0.5 + 0.5 * cos(up * 9.666), 7.0);
    float edge = smoothstep(0.13 + px, 0.02, abs(abs(up) - vSize.y + 0.08));
    float full = on * (0.62 + 0.22 * flow + 0.75 * strand + 1.15 * edge) * smoothstep(1.0, 0.985, y);
    light = vec3(1.0, 0.045, 0.03) * (full * 0.86 + guide * 1.4 + warn * 1.5 + sign * 0.10) + vec3(1.0, 0.62, 0.42) * (on * (0.34 * strand * strand + 0.5 * edge) + warn * 0.7);
    light *= end;
    cover = end * (on * 0.80 * smoothstep(1.0, 0.985, y) + guide * 0.7 + warn * 0.8 + sign * 0.12);`),
};

function drawLaser(t: Thing, s: Spot): void {
  const lies = t.hx > t.hy, half = lies ? t.hx : t.hy, thick = lies ? t.hy : t.hx, k = thick / 1.3, on = smooth(0.45, 0.9, t.a), beat = s.frame.time;
  // The frame stands outside of the light. In the open water it is slim, because it does not hurt.
  const deep = half > 9 ? 1 : 0.55;
  solid(s);
  s.pose.glow = 0.5 + 0.5 * smooth(0.02, 0.3, t.a) + 1.1 * on;
  for (const side of [-1, 1]) {
    if (lies) place.makeTranslation(s.x + side * half, s.y, s.z);
    else place.makeRotationZ((-side * PI) / 2).setPosition(s.x, side < 0 ? s.y - half : Math.min(s.y + half, -0.5), s.z);
    // The right end is a part of its own, because a turn would show its back.
    if (lies && side > 0) { s.put(place.makeScale(deep, k, 1).setPosition(s.x + half, s.y, s.z), "hazard:emitterBack"); continue; }
    s.put(place.multiply(turn.makeScale(deep, k, 1)));
  }
  s.pose.phase = t.a; s.pose.wave = t.id * 1.7;
  for (const back of [-t.hz, t.hz]) {
    if (lies) place.makeScale(half, thick, 1); else place.makeRotationZ(PI / 2).multiply(turn.makeScale(half, thick, 1));
    s.put(place.setPosition(s.x, s.y, s.z + back), "hazard:beam");
  }
  if (s.z > 2) return;
  const steps = lies ? Math.round(half / 2.6) : 3, dark = sea.gloom.value;
  for (let i = -steps; i <= steps; i++) {
    const at = (i / (steps + 0.5)) * half, x = lies ? s.x + at : s.x, y = lies ? s.y : s.y + at;
    if (on > 0) glows.add(x, y, s.z + 0.5, thick * 2, RED, on * (0.16 + 0.12 * dark) * (0.9 + 0.1 * sin(beat * 30 + i)));
  }
  if (on > 0) lamps.add(s.x, s.y, s.z, 11, RED, 2.2 * on);
}

// ---------- blades ----------

/** The field that the blades sweep: a red trail behind each blade, and a broken ring where it ends. Pose: phase is the side it turns to. */
const sweep: Species = {
  build: still, half: [1, 1, 1], model: sheet, room: 8, seas: ["robot"],
  skin: () => lightOf("", /* glsl */ `
    float r = length(vAt), px = fwidth(r) + 0.004, w = fract(-atan(vAt.y, vAt.x) * vA.x / 1.5707963);
    float disc = smoothstep(1.0, 1.0 - px, r) * smoothstep(0.14, 0.3, r);
    float trail = exp(-w * 4.2) * (0.16 + 0.84 * r * r) * (0.86 + 0.14 * sin(r * 60.0));
    float rim = smoothstep(0.022 + px, 0.008, abs(r - 0.975)) * (0.35 + 0.65 * exp(-w * 2.5));
    light = vec3(1.0, 0.05, 0.035) * (disc * trail * 0.95 + rim * 1.2 + disc * 0.03) + vec3(1.0, 0.6, 0.4) * rim * trail * 0.6;
    cover = disc * (trail * 0.72 + 0.05) + rim * 0.7;`),
};

function drawRotor(t: Thing, s: Spot): void {
  const a = t.a + t.b * s.frame.lead, k = t.hx / 4.3, beat = 0.5 + 0.5 * sin(s.frame.time * 5.2);
  solid(s);
  s.pose.glow = 1.15 + 0.35 * beat;
  s.put(place.makeRotationZ(a).multiply(turn.makeScale(k, k, 1)).setPosition(s.x, s.y, s.z));
  s.pose.phase = Math.sign(t.b || 1);
  s.put(place.makeRotationZ(a).multiply(turn.makeScale(4.34 * k, 4.34 * k, 1)).setPosition(s.x, s.y, s.z - 0.12), "hazard:sweep");
  if (s.z > 2) return;
  const dark = sea.gloom.value;
  for (let i = 0; i < 4; i++) {
    const w = a + (i * PI) / 2;
    glows.add(s.x + cos(w) * 3.95 * k, s.y + sin(w) * 3.95 * k, s.z + 0.3, 0.75, RED, 0.35 + 0.3 * dark);
  }
  glows.add(s.x, s.y, s.z + 0.9, 1.3, RED, 0.3 + 0.25 * dark);
  lamps.add(s.x, s.y, s.z + 1, 9, RED, 0.8 * dark);
}

// ---------- sliding wall ----------

/** Half the width of a housing, and how far out it stands. */
const POST_X = 11.4;
function drawSlider(t: Thing, s: Spot): void {
  const x = t.a, k = t.hy / 5.4, deep = t.hz / 0.8;
  s.pose.glow = 1 + 0.25 * sin(s.frame.time * 5.2);
  s.put(place.makeScale(1, k, deep).setPosition(x + t.b, s.y, s.z));
  s.put(place.makeScale(1, k, deep).setPosition(x - t.b, s.y, s.z), "hazard:doorLeft");
  for (const side of [-1, 1]) s.put(place.makeScale(1, k, deep).setPosition(side * POST_X, s.y, s.z), "hazard:post");
  if (s.z > 2) return;
  const dark = sea.gloom.value;
  for (const side of [-1, 1]) for (let i = 0; i < 5; i++) glows.add(x + side * (t.b - 0.05), s.y + (i - 2) * 2.2 * k, s.z + t.hz, 1.05, COOL, 0.16 + 0.3 * dark);
  lamps.add(x, s.y, s.z + 1.5, 10, COOL, 0.9 * dark);
}

const metal = { mask: "glow", glow: 2.1, gloss: 1, rim: 0x6a3a58 } as const;
const machine = (part: string, room: number, more: Partial<Species> = {}): Species => ({ build: still, half: [1, 1, 1], file: ["robot-works", part], light: [1, 1], look: metal, room, seas: ["robot"], ...more });
/** Sinks behind the swimmer, so that a wall never stands between the eye and the swimmer. */
const wall = { build: { ...still, sink: 14 }, look: { ...metal, fade: true } };

// ---------- signs ----------

/** Circle, triangle, square, star. The same colors as on the screen. */
const SYMBOLS = [0x14c4e8, 0xffa81c, 0xff3226, 0x9a5cff].map(rgb);
const PLAIN_LIGHT = rgb(0xd8f6ff);
const QUESTION = 4;

/** Pose: phase is the symbol (4 for the question mark), wave how strong it shines, jaw 1 for a door, flap how far it has turned over. */
const glyph: Species = {
  build: still, half: [1, 1, 1], model: sheet, room: 28,
  skin: () => lightOf(/* glsl */ `
    float ring(vec2 p) { return length(p) - 0.80; }
    float tri(vec2 p) { p.y += 0.16; const float k = 1.7320508; p.x = abs(p.x) - 0.78; p.y += 0.78 / k; if (p.x + k * p.y > 0.0) p = vec2(p.x - k * p.y, -k * p.x - p.y) / 2.0; p.x -= clamp(p.x, -1.56, 0.0); return -length(p) * sign(p.y) - 0.10; }
    float sq(vec2 p) { vec2 d = abs(p) - 0.60; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - 0.10; }
    float star(vec2 p) {
      const vec2 k1 = vec2(0.809016994, -0.587785252), k2 = vec2(-0.809016994, -0.587785252);
      p.x = abs(p.x); p -= 2.0 * max(dot(k1, p), 0.0) * k1; p -= 2.0 * max(dot(k2, p), 0.0) * k2; p.x = abs(p.x); p.y -= 0.86;
      vec2 ba = 0.5 * vec2(-k1.y, k1.x) - vec2(0.0, 1.0); float h = clamp(dot(p, ba) / dot(ba, ba), 0.0, 0.86);
      return length(p - ba * h) * sign(p.y * ba.x - p.x * ba.y) - 0.09;
    }
    float ask(vec2 p) {
      vec2 q = p - vec2(0.0, 0.32);
      float bow = abs(length(q) - 0.40), a = atan(q.x, q.y);
      if (a < -1.45 || (a > 2.6)) bow = min(length(q - 0.40 * vec2(-0.993, 0.12)), length(q - 0.40 * vec2(0.515, -0.857)));
      vec2 s = p - vec2(0.03, -0.10); s.y -= clamp(s.y, -0.20, 0.06); s.x -= clamp(s.x, -0.03, 0.10) * step(0.0, s.y);
      return min(min(bow, length(s)) - 0.115, length(p - vec2(0.03, -0.66)) - 0.15);
    }
    float shape(vec2 p, float which) { return which < 0.5 ? ring(p) : which < 1.5 ? tri(p) : which < 2.5 ? sq(p) : which < 3.5 ? star(p) : ask(p); }
  `, /* glsl */ `
    vec2 at = vAt * vSize;
    float door = vA.z, lit = vA.y, px;
    if (door > 0.5) {
      // A curtain of light in the frame, with the symbol large in its middle.
      px = fwidth(at.x) + 0.002;
      float d = shape((at - vec2(0.0, 0.5)) / 1.55, vA.x) * 1.55, side = min(vSize.x - abs(at.x), vSize.y - abs(at.y));
      float inside = smoothstep(px, -px, d), line = smoothstep(0.10 + px, 0.04, abs(d)), halo = exp(-max(d, 0.0) * 2.6);
      float frame = smoothstep(0.16, 0.05, side), rain = 0.5 + 0.5 * sin(at.y * 7.0 + uTime * 3.0);
      light = vTint * lit * (0.62 * inside + 0.18 * halo + 0.9 * frame + 0.03 + 0.05 * rain) + vec3(0.9, 0.97, 1.0) * min(lit, 1.2) * (0.75 * line * smoothstep(-0.10, -0.02, d) + 0.18 * frame * frame);
      cover = 0.30 + 0.66 * inside + 0.30 * halo + 0.75 * frame + line;
    } else {
      px = fwidth(at.x) / vSize.x + 0.004;
      // A round glass. The symbol sleeps in it as a dim shape until its turn.
      float r = length(vAt), d = shape(vAt / 0.74, vA.x) * 0.74, glass = smoothstep(1.0, 0.97, r);
      float inside = smoothstep(px, -px, d), halo = exp(-max(d, 0.0) * 5.0);
      light = vec3(0.006, 0.012, 0.035) * glass + vTint * (inside * (0.16 + 0.85 * lit) + halo * lit * 0.35 * glass) + vec3(1.0) * lit * (0.05 * inside + 0.45 * smoothstep(0.035 + px, 0.01, abs(d)));
      light += vec3(0.35, 0.6, 0.7) * smoothstep(0.10, 0.0, abs(r - 0.88)) * smoothstep(0.2, 0.9, vAt.y) * 0.35 * glass;
      cover = glass;
    }`),
};

/** The case of one lamp: a round frame on two short arms of a rail, so a row of them is one machine. */
function lampCase(fine: number): Model {
  const m = new Model(), steel = rgb(0x8b9fa8), pale = rgb(0xcfdcdc), dark = rgb(0x2c3848), copper = rgb(0xb4714a);
  m.add(lathe([0, 0, -0.22], [0, 0, 1], [[0, 0], [0.62, 0.02], [0.86, 0.12], [0.86, 0.12], [0.88, 0.34], [0.88, 0.34], [0.80, 0.42], [0.80, 0.42], [0.74, 0.30]], (i) => (i < 3 ? dark : i < 5 ? steel : pale), fine > 1.5 ? 16 : 30));
  for (const s of [-1, 1]) m.add(brick([s * 0.93, 0, -0.05], [0.08, 0.17, 0.12], 0.04, copper));
  for (let i = 0; i < 6 && fine < 1.5; i++) { const a = (i * PI) / 3 + 0.52; m.add(brick([cos(a) * 0.84, sin(a) * 0.84, 0.18], [0.035, 0.035, 0.03], 0.02, dark)); }
  m.add(brick([0, 0.95, -0.05], [0.1, 0.12, 0.1], 0.04, steel));
  return m;
}
/** The frame of a door: two posts, a round-shouldered head and a foot, 4.8 m wide and 9.2 m high. */
function doorFrame(fine: number): Model {
  const m = new Model(), steel = rgb(0x8b9fa8), pale = rgb(0xc8d6d8), dark = rgb(0x33404f), copper = rgb(0xb4714a), light = rgb(0xe8fbff);
  for (const s of [-1, 1]) {
    m.add(brick([s * 2.22, 0, 0], [0.18, 4.3, 0.3], 0.07, steel));
    m.add(brick([s * 2.22, -4.25, 0], [0.32, 0.36, 0.44], 0.09, dark));
    m.add(brick([s * 1.98, 4.18, 0], [0.42, 0.4, 0.42], 0.12, pale));
    for (const y of [-2.2, 0.2, 2.6]) m.add(brick([s * 2.22, y, 0], [0.24, 0.14, 0.36], 0.05, pale));
    if (fine < 1.5) for (const y of [-3.2, -1, 1.4, 3.4]) m.add(brick([s * 2.22, y, 0.31], [0.06, 0.32, 0.025], 0.02, light, 0.8));
  }
  m.add(brick([0, 4.32, 0], [1.7, 0.22, 0.34], 0.08, steel));
  m.add(brick([0, -4.5, 0], [2.1, 0.1, 0.34], 0.05, dark));
  m.add(ring([0, 4.32, 0.36], [0, 0, 1], 0.26, 0.07, copper, fine > 1.5 ? 10 : 18, 6));
  return m;
}

const ink = (s: Spot, c: readonly number[]) => { s.pose.r = c[0]; s.pose.g = c[1]; s.pose.b = c[2]; };
const WHITE = [1, 1, 1] as const;
/** Kept from passing the eye as a large sheet. */
const leaves = (z: number) => 1 - smooth(1.5, 5, z);

/** One lamp of the row. It turns over once when it wakes. */
function drawLamp(t: Thing, s: Spot, symbol: number, lit: number, flip: number): void {
  const pop = 1 + 0.16 * Math.exp(-t.moodT * 5) * (lit > 0.5 ? 1 : 0), k = (t.hx / 0.65) * 0.96 * leaves(s.z) * pop, wide = Math.max(0.03, Math.abs(cos(flip * PI)));
  if (k <= 0.02) return;
  solid(s); ink(s, WHITE); s.pose.glow = 1;
  s.put(place.makeScale(k, k, k).setPosition(s.x, s.y, s.z), "token:light");
  const color = symbol === QUESTION ? PLAIN_LIGHT : SYMBOLS[symbol];
  ink(s, color);
  s.pose.phase = symbol; s.pose.wave = lit; s.pose.jaw = 0;
  s.put(place.makeScale(0.76 * k * wide, 0.76 * k, k).setPosition(s.x, s.y, s.z + 0.1 * k), "token:glyph");
  if (lit > 0.3 && s.z < 2) glows.add(s.x, s.y, s.z + 0.4, 1.9 * k, HEX[symbol], 0.28 * lit);
}
const HEX = [0x14c4e8, 0xffa81c, 0xff3226, 0x9a5cff, 0xd8f6ff];

function drawLight(t: Thing, s: Spot): void {
  const on = t.mood === "warn" ? 1 : 0;
  drawLamp(t, s, t.a & 3, on ? 1 + 0.7 * Math.exp(-t.moodT * 4) : 0.04, on ? 1 - smooth(0, 0.22, t.moodT) : 0);
}
/** Asks to the end. The row is told at the doors, when the question is already behind the swimmer. */
const drawQuestion = (t: Thing, s: Spot): void => drawLamp(t, s, QUESTION, 0.75 + 0.25 * sin(s.frame.time * 4), 0);

/**
 * The one the swimmer is in front of answers, and a solved puzzle leaves only the right one lit. A solved puzzle stays in
 * `swim` until the next one begins, so far doors do not listen to it.
 */
function drawDoor(t: Thing, s: Spot): void {
  const { puzzle } = s.frame.swim, k = leaves(s.z), mine = puzzle?.name === "pattern" && s.z > -2.5 ? puzzle : null;
  if (k <= 0.02) return;
  const here = Math.abs(s.frame.x - s.x) < 2.65 ? 1 : 0, right = mine?.over ? (mine.need === t.a ? 1 : 0) : -1;
  // `tilt` keeps the light of the door, so that each change is a movement.
  const goal = right === 1 ? 1.8 : right === 0 ? 0.22 : 0.85 + 0.3 * here * smooth(-34, -20, s.z);
  s.pose.tilt = mix(s.pose.tilt || 0.6, goal, 1 - Math.exp(-7 * s.frame.dt));
  solid(s); ink(s, WHITE); s.pose.glow = s.pose.tilt;
  s.put(place.makeScale((t.hx / 2.4) * k, (t.hy / 4.6) * k, k).setPosition(s.x, s.y, s.z));
  ink(s, SYMBOLS[t.a & 3]);
  s.pose.phase = t.a & 3; s.pose.wave = s.pose.tilt; s.pose.jaw = 1;
  s.put(place.makeScale(2.02 * (t.hx / 2.4) * k, 4.12 * (t.hy / 4.6) * k, 1).setPosition(s.x, s.y - 0.1, s.z), "token:glyph");
  if (s.z < 2) { glows.add(s.x, s.y + 0.4, s.z, 3.4 * k, HEX[t.a & 3], 0.07 * s.pose.tilt); lamps.add(s.x, s.y, s.z, 8, HEX[t.a & 3], 0.8 * s.pose.tilt * sea.gloom.value); }
}

const iron = { gloss: 0.95, rim: 0x4a68b8 };
export const robotThings: Partial<Record<Kind, Record<string, Species>>> = {
  hazard: {
    laser: machine("emitter", 40, { draw: drawLaser }), emitterBack: machine("emitterBack", 20), beam,
    rotor: machine("rotor", 8, { draw: drawRotor }), sweep,
    slider: machine("door", 5, { ...wall, draw: drawSlider }), doorLeft: machine("doorLeft", 5, wall), post: machine("post", 10, wall),
  },
  token: {
    light: { build: still, half: [0.65, 0.65, 0.3], model: lampCase, look: iron, room: 14, draw: drawLight },
    question: { build: still, half: [0.65, 0.65, 0.3], model: sheet, room: 1, draw: drawQuestion },
    glyph,
  },
  gate: { door: { build: still, half: [2.4, 4.6, 0.4], model: doorFrame, look: iron, room: 6, draw: drawDoor } },
};

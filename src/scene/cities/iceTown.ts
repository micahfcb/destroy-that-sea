/**
 * The city of ice under the northern light: a palace of clear spires with warm light inside, houses with snow on their
 * roofs around it, igloos along the shore, and ice mountains that hold it all in their arms.
 */
import { AdditiveBlending, BufferGeometry, CircleGeometry, CylinderGeometry, DoubleSide, Group, LatheGeometry, Float32BufferAttribute, Mesh, PlaneGeometry, Points, ShaderMaterial, Vector2 } from "three";
import { clamp, mix, smooth } from "../ease.ts";
import { glows, seaUniforms, toy } from "../kit.ts";
import { between, pick, random, type Rand } from "../random.ts";
import { blend, lumps, paint } from "../shapes.ts";
import { ice, iceGeometry, shifted } from "./iceShapes.ts";
import type { Skyline } from "./look.ts";
import { Builder, type Lamp } from "./townBuild.ts";
import { PAINT, paintTown } from "./townPaint.ts";

export const WALLS = [0xe4eef8, 0xc8dcf0, 0xf0e4e8, 0xb8d4ec, 0xf6eee2], SNOW = 0xf2f8ff, DOOR = 0xffc470;
const { abs, max, min, sin, PI } = Math;
/** Height of the land: a terrace for the palace in the middle, low shoulders at the sides. */
const landAt = (x: number, z: number) => 1.1 + smooth(-14, -34, z) * (4.5 * (1 - smooth(14, 30, abs(x))) + 2.5 + 7 * smooth(26, 54, abs(x))) * (1 - smooth(62, 92, abs(x)));

/** A tower of clear ice. Warm light climbs up inside it. */
export function spire(b: Builder, x: number, y: number, z: number, wide: number, high: number, seed: number, warm = 1) {
  b.add(iceGeometry(shifted(ice({
    half: [wide, high / 2, wide], parts: [3, max(4, Math.round(high / 4)), 3], seed, rough: 0.12, snow: 0.8, frost: 0.5,
    shape: ([u, v, w]) => {
      // Straight below, then steps, then a needle.
      const k = v < 0.1 ? 1 - 0.18 * smooth(-1, 0.1, v) : v < 0.45 ? 0.62 : 0.62 * (1 - smooth(0.45, 1, v)) + 0.02, c = 1 - 0.22 * min(1, abs(u * w));
      return [u * k * c, v, w * k * c];
    },
    light: ([u, v]) => 0.2 + 0.25 * warm * smooth(0.1, -0.7, v) + 0.45 * smooth(0.45, 1, v) + 0.12 * smooth(0.5, 1, abs(u)),
  }), x, y + high / 2, z)));
}

const BULBS = [0xff5a4a, 0xffd050, 0x5affa0, 0x5ac8ff, 0xff7ad8];
/** A steep roof under thick snow, with its gable to the water: bright slopes, a soft white edge, icicles below it. */
export function snowRoof(b: Builder, r: Rand, x: number, y: number, z: number, w: number, d: number, h: number, wall: number) {
  const l = x - w / 2 - 0.45, e = x + w / 2 + 0.45, f = z + d / 2 + 0.5, k = z - d / 2, t = y + h, own = { lit: false }, thick = 0.5;
  b.quad([[l + 0.5, y, f - 0.5], [e - 0.5, y, f - 0.5], [x, t, f - 0.5], [x, t, f - 0.5]], PAINT.plaster, wall, 0.55, own);
  b.quad([[e, y - 0.3, f], [e, y - 0.3, k], [x, t + thick, k], [x, t + thick, f]], PAINT.white, 0xdcebf8, 0.24, own);
  b.quad([[l, y - 0.3, k], [l, y - 0.3, f], [x, t + thick, f], [x, t + thick, k]], PAINT.white, SNOW, 0.28, own);
  for (const [s, hex] of [[l, SNOW], [e, 0xe4f0fa]] as const) b.quad(s < x
    ? [[s, y - 0.3 - thick, f], [s + 0.5, y - 0.3 - thick, f], [x, t - thick * 0.6, f], [x, t + thick, f]]
    : [[s - 0.5, y - 0.3 - thick, f], [s, y - 0.3 - thick, f], [x, t + thick, f], [x, t - thick * 0.6, f]], PAINT.white, hex, 0.34, own);
  b.quad([[l, y - 0.3 - thick, f], [l + 0.02, y - 0.3 - thick, f], [l, y - 0.3, f], [l, y - 0.3, f]], PAINT.white, SNOW, 0.3, own);
  // A string of colored lights follows the gable.
  if (r() < 0.75) for (let i = 1; i < 12; i++) {
    const u = i / 12, px = l + 0.3 + u * (e - l - 0.6), py = y - 0.75 + (1 - abs(u * 2 - 1)) * h * 0.94 - (i % 2) * 0.12;
    b.quad([[px - 0.11, py - 0.13, f + 0.06], [px + 0.11, py - 0.13, f + 0.06], [px + 0.11, py + 0.13, f + 0.06], [px - 0.11, py + 0.13, f + 0.06]], PAINT.white, BULBS[i % BULBS.length], 1, own);
  }
  // A round window under the ridge, and icicles along the front.
  b.box(x, y + h * 0.3, f - 0.46, 0.7, 0.8, 0.06, DOOR, 1);
  for (let i = 0; i < w * 1.1; i++) { const q = r(), px = q < 0.5 ? l + q * w : e - (q - 0.5) * w, py = y - 0.4 + (1 - abs(px - x) / (w / 2 + 0.45)) * (h + 0.1) - 0.3; b.quad([[px, py - between(r, 0.4, 1), f], [px + 0.02, py - 0.4, f], [px + 0.09, py, f], [px - 0.09, py, f]], PAINT.white, 0xc8ecff, 0.45, own); }
}

/** A round house of snow blocks with a warm door. */
export function igloo(b: Builder, r: Rand, x: number, y: number, z: number, s: number, lamps: Lamp[]) {
  const dome = new LatheGeometry(Array.from({ length: 9 }, (_, i) => new Vector2(Math.cos((i / 8) * PI * 0.5) * s, Math.sin((i / 8) * PI * 0.5) * s * 0.86)), 16);
  b.add(paint(dome.translate(x, y, z), (px, py, pz) => {
    // The seams between the blocks.
    const row = ((py - y) / s) * 6, turn = (Math.atan2(pz - z, px - x) / PI) * 7 + Math.floor(row) * 0.5, seam = min(abs(row - Math.round(row)), abs(turn - Math.round(turn)));
    return blend(0x9cc0e4, SNOW, 0.35 + 0.65 * smooth(0, 0.2, seam) * smooth(-0.2, 0.7, (py - y) / s));
  }, (_x, py) => 0.2));
  // The entrance: a round tunnel of snow, and light inside.
  const front = z + s * 1.32, wide = s * 0.46;
  b.add(paint(new CylinderGeometry(wide, wide, s * 0.7, 12, 1, true).rotateX(PI / 2).translate(x, y, front - s * 0.35), (_x, py) => blend(0xa8c8e8, SNOW, smooth(0, wide, py - y)), () => 0.16));
  b.add(paint(new CircleGeometry(wide, 14).translate(x, y, front - 0.02), () => blend(0xb8d4ee, SNOW, 0.4), () => 0.2));
  b.add(paint(new CircleGeometry(wide * 0.72, 12).translate(x, y, front + 0.03), (_x, py) => blend(0xfff0c0, 0xff9a40, smooth(0, wide * 0.7, py - y)), () => 1));
  if (r() < 0.6) { b.box(x + s * 0.4, y + s * 0.7, z - s * 0.2, 0.34, 1, 0.34, 0x6a7a94); lamps.push([x + s * 0.4, y + s * 0.7 + 1.3, z, 0.7, 0xffc890, 0.25]); }
}

function city(b: Builder, lamps: Lamp[]) {
  const r = random(83);
  // Igloos along the shore, large and small, never in a row.
  for (let x = -52; x < 54;) {
    const s = between(r, 1.5, 2.7);
    x += s * 2 + between(r, 0.4, 2.6);
    if (abs(x) < 6) continue;
    igloo(b, r, x, 1, -4.5 - r() * 4, s, lamps);
  }
  // Houses with steep white roofs between the shore and the palace.
  for (const [row, z] of [-13, -20, -27].entries()) for (let x = -56 + row * 3; x < 58;) {
    const bays = 1 + Math.floor(r() * 2.4), w = bays * 2.3;
    x += w + between(r, 0.4, 2.4);
    if (abs(x) < 11 + row * 2) continue;
    const y = (b.street = landAt(x, z)) - 0.5, color = pick(r, WALLS);
    b.far = row * 0.16;
    const top = b.block(r, x, y, z, bays, 1 + Math.floor(r() * (2.4 + row * 0.5)), 2, color, Math.floor(r() * 4), 0.86);
    snowRoof(b, r, x, top, z, w, 4.6, 1.6 + w * between(r, 0.5, 0.8), color);
    if (r() < 0.35) lamps.push([x, y + 1.4, z + 3.2, 1.7, 0xffb45a, 0.35]);
  }
  // The palace. The stair, the gate, and towers that rise to one needle.
  b.far = 0; b.street = 1.2;
  for (let i = 0; i < 6; i++) b.box(0, 1 + i * 0.75, -7 - i * 2.2, 9 - i * 0.5, 0.75, 2.6, i % 2 ? 0xa8ccf0 : 0xe4f0fa, 0.2);
  // The front: clear ice between two white pillars, a pointed gate, and a gable of snow.
  b.box(0, 5.4, -21, 11, 7, 4, 0x6fb0e4, 0.3);
  for (const x of [-5.6, -1.6, 1.6, 5.6]) { b.box(x, 5.4, -18.8, 0.7, 7.2, 0.7, 0xe8f4fc, 0.36); lamps.push([x, 6.2, -18, 1.2, 0xffc078, 0.35]); }
  b.quad([[-6.6, 12.2, -18.4], [6.6, 12.2, -18.4], [0, 17.2, -18.4], [0, 17.2, -18.4]], PAINT.white, 0x8cc4ee, 0.36, { lit: false });
  for (const s of [-1, 1]) b.quad(s < 0 ? [[-7.2, 12, -18.3], [-6.4, 12, -18.3], [0, 16.9, -18.3], [0, 17.8, -18.3]] : [[6.4, 12, -18.3], [7.2, 12, -18.3], [0, 17.8, -18.3], [0, 16.9, -18.3]], PAINT.white, SNOW, 0.4, { lit: false });
  b.add(paint(new CircleGeometry(1.1, 12).translate(0, 14.1, -18.3), () => blend(0xffe9b0, 0xffe9b0, 0), () => 1));
  for (const [dx, h] of [[0, 4.6], [-3, 3.4], [3, 3.4]] as const) { b.box(dx, 5.6, -18.96, 1.7, h, 0.1, DOOR, 1); b.quad([[dx - 0.85, 5.6 + h, -18.9], [dx + 0.85, 5.6 + h, -18.9], [dx, 6.9 + h, -18.9], [dx, 6.9 + h, -18.9]], PAINT.white, 0xffdc98, 1, { lit: false }); lamps.push([dx, 7.4, -18, 2.6, 0xffb050, 0.55]); }
  for (const [x, z, w, h, seed] of [
    [0, -30, 4.6, 46, 91], [-7.4, -26, 2.7, 27, 92], [7.4, -26, 2.7, 30, 93], [-5, -20.5, 1.3, 16, 94], [5, -20.5, 1.3, 16, 95],
    [-13, -31, 2.6, 22, 96], [13.5, -31, 2.8, 25, 97], [-3.6, -34, 2.4, 36, 98], [4, -35, 2.6, 38, 99], [-19, -29, 1.7, 15, 100], [19.5, -29, 1.8, 16, 101],
  ] as const) {
    spire(b, x, landAt(x, z) - 1, z, w, h, seed);
    lamps.push([x, landAt(x, z) + h * 0.22, z + w + 0.6, w * 1.5, 0xffb868, 0.3], [x, landAt(x, z) + h - 1.4, z, 1.6 + w * 0.3, 0x9ff4ff, 0.5]);
    // Rings of lit windows around the lower half.
    for (let k = 0; k < 4 && h > 20; k++) for (const s of [-1, 0, 1]) b.box(x + s * w * 0.42, landAt(x, z) + 3 + k * h * 0.1, z + w * 0.93, 0.5, 1.1, 0.24, DOOR, 1);
  }
  // Bridges between the towers.
  for (const [x0, x1, y] of [[-7.4, 0, 19], [0, 7.4, 21], [-13, -7.4, 14], [7.4, 13.5, 15]] as const) { b.box((x0 + x1) / 2, y, -27.5, x1 - x0, 0.4, 1.2, 0xc8e6fa, 0.4); b.box((x0 + x1) / 2, y + 0.5, -26.9, x1 - x0, 0.14, 0.1, DOOR, 0.9); }
}

/** Ice mountains on both sides, paler the farther they are, and low ice to both sides until the haze takes it. */
function mountains(b: Builder) {
  for (const [x, z, w, h, seed] of [[-46, -52, 15, 34, 111], [-66, -44, 13, 22, 112], [-29, -62, 12, 30, 113], [44, -54, 16, 38, 114], [65, -46, 14, 24, 115], [28, -64, 12, 28, 116], [-84, -50, 14, 13, 117], [84, -52, 15, 14, 118]] as const)
    b.add(iceGeometry(shifted(ice({
      half: [w, h / 2, w * 0.7], parts: [5, 6, 4], seed, rough: 0.2, snow: 1, frost: 0.35,
      shape: ([u, v, s]) => { const k = 1 - 0.86 * Math.pow((v + 1) / 2, 0.8); return [u * k + 0.1 * v, v, s * k]; },
      light: ([, v]) => 0.08 + 0.12 * smooth(-0.2, 1, v),
    }), x, h / 2 - 2, z)));
  for (const [k, z, hex, step] of [[0.7, -110, 0x6f8cc4, 14], [2.4, -84, 0x4a68a8, 11]] as const) {
    const high = (x: number) => max(-1, (5 * Math.pow(0.5 + 0.5 * sin(x * 0.027 + k), 2) + 2.4 * abs(sin(x * 0.083 + k * 2)) + 2) * (1 - smooth(330, 520, abs(x))));
    for (let x = -528; x < 528; x += step) b.quad([[x, -2.5, z], [x + step, -2.5, z], [x + step, high(x + step), z - 5], [x, high(x), z - 5]], PAINT.white, hex, 0.16, { lit: false });
  }
}

const WARM = blend(0xffb870, 0xffb870, 0).clone();
/** Snow down to the water, with the light of the doors on it. */
function shore() {
  const g = new PlaneGeometry(190, 60, 80, 24).rotateX(-PI / 2).translate(0, 0, -22), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), edge = z + 1.4 * sin(x * 0.17) + 0.6 * sin(x * 0.6);
    // A step of ice at the water, then snow.
    p.setY(i, mix(z < -12 ? landAt(x, z) - 0.1 : mix(-2, 1, smooth(3.2, 1.2, edge)) + 0.15 * lumps(x * 0.5, 0, z * 0.5, 3), -2.6, smooth(66, 93, abs(x) + 3 * sin(z * 0.2))));
  }
  g.computeVertexNormals();
  return paint(g, (x, y, z) => blend(0x5fa0d8, 0xe8f2fc, smooth(-0.4, 0.9, y)).lerp(WARM, clamp(Math.exp(-abs(z + 3) * 0.25)) * (0.5 + 0.5 * sin(x * 0.9)) * 0.22), () => 0.2);
}

/** The northern light: curtains that hang in the sky behind the city and wander. */
export function aurora() {
  const g = new PlaneGeometry(620, 150, 60, 1), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, Math.pow(abs(p.getX(i)) / 310, 2) * 60);
  const power = { value: 0 }, material = new ShaderMaterial({
    uniforms: { ...seaUniforms, uPower: power },
    transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending,
    vertexShader: /* glsl */ `
      varying vec2 vAt;
      void main() { vAt = vec2(position.x / 150.0, uv.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uTile;
      uniform float uTime, uPower;
      varying vec2 vAt;
      // One curtain: its foot is a bent line, above it the light fades in long rays.
      vec3 curtain(float x, float y, float seed, vec3 foot, vec3 top) {
        float bend = texture2D(uTile, vec2(x * 0.16 + uTime * 0.0035 + seed, seed * 3.1)).g - 0.5;
        float rays = texture2D(uTile, vec2(x * 1.1 + bend * 0.5 - uTime * 0.012, seed + uTime * 0.004)).g;
        float h = y - 0.3 - bend * 0.7 - seed * 0.2;
        float fine = smoothstep(0.25, 0.8, rays), light = smoothstep(0.0, 0.03, h) * exp(-max(h, 0.0) * (7.0 - 4.0 * fine));
        return mix(foot, top, smoothstep(0.02, 0.34, h)) * light * (0.12 + 0.95 * fine);
      }
      void main() {
        vec3 c = curtain(vAt.x, vAt.y, 0.13, vec3(0.1, 1.0, 0.42), vec3(0.45, 0.12, 0.95)) + 0.7 * curtain(vAt.x * 1.2 + 3.0, vAt.y, 0.62, vec3(0.08, 0.9, 0.6), vec3(0.85, 0.12, 0.7));
        c *= smoothstep(2.05, 1.2, abs(vAt.x)) * smoothstep(1.0, 0.75, vAt.y) * uPower;
        gl_FragColor = vec4(c, 1.0);
      }`,
  });
  const mesh = new Mesh(g, material);
  mesh.position.set(0, 72, -150);
  mesh.renderOrder = 4;
  mesh.name = "aurora";
  return { mesh, power };
}

/** Snow that falls around the camera, wherever the city stands. */
export function snowfall() {
  const r = random(19), g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(Array.from({ length: 700 * 3 }, () => r()), 3));
  const flakes = new Points(g, new ShaderMaterial({
    uniforms: seaUniforms, transparent: true, depthWrite: false,
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying float vLeft;
      void main() {
        const vec3 box = vec3(44.0, 24.0, 44.0);
        vec3 p = position * box + vec3(sin(uTime * 0.7 + position.y * 40.0) * 0.8 + uTime * 0.5, -uTime * (1.1 + position.x), cos(uTime * 0.6 + position.x * 40.0) * 0.6);
        vec3 from = cameraPosition - box * 0.5;
        p = from + mod(p - from, box);
        vec4 view = viewMatrix * vec4(p, 1.0);
        vLeft = smoothstep(22.0, 14.0, -view.z) * smoothstep(1.5, 4.0, -view.z) * step(0.0, p.y);
        gl_Position = projectionMatrix * view;
        gl_PointSize = min(projectionMatrix[1][1] * (22.0 + 22.0 * position.z) / max(-view.z, 1.0), 14.0);
      }`,
    fragmentShader: /* glsl */ `
      varying float vLeft;
      void main() { float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(0.92, 0.97, 1.0, smoothstep(0.5, 0.12, d) * 0.85 * vLeft); }`,
  }));
  flakes.frustumCulled = false;
  flakes.renderOrder = 7;
  flakes.name = "snow";
  return flakes;
}

export function iceTown(): Skyline {
  const lamps: Lamp[] = [], group = new Group(), look = toy({ map: paintTown(4), mask: "glow", vertexColors: true, glow: 1.15, gloss: 0.4, rim: 0x7dd8ff, far: true }), b = new Builder(), sky = aurora(), snow = snowfall();
  city(b, lamps);
  mountains(b);
  b.add(shore() as BufferGeometry);
  const houses = new Mesh(b.build(), look);
  houses.frustumCulled = sky.mesh.frustumCulled = false;
  group.add(houses, sky.mesh, snow);
  return {
    group,
    light: [0x7fe0c8, 0.6],
    update(frame, distance, night) {
      const { z } = group.position, shine = mix(0.25, 1, night);
      snow.visible = frame.camera.position.y > 0;
      sky.power.value = mix(0.08, 0.5, smooth(0.1, 0.5, night)) * (frame.camera.position.y > 0 ? 1 : 0.4);
      const skip = distance > 160 ? 3 : 1, grow = 1 + smooth(60, 300, distance) * 2.5;
      for (let i = 0; i < lamps.length; i += skip) { const [x, y, lz, radius, color, power = 0.6] = lamps[i]; glows.addFar(x, y, z + lz, radius * grow, color, power * shine); }
    },
  };
}

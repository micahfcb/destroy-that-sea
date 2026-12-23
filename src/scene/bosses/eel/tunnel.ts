/**
 * The lava tunnel of the eel fight: a roof and two walls of black stone with burning veins, over the floor of the sea.
 * One net travels with the swimmer. Its corners jump from row to row with the sea, and the bumps belong to places in the
 * sea, so the stone stands still while the swimmer passes. It comes as a dark mouth far ahead and opens again at the end.
 */
import { BufferGeometry, Float32BufferAttribute, Mesh, Vector2, Vector4 } from "three";
import type { Tier } from "../../../contract.ts";
import { smooth } from "../../ease.ts";
import { toy } from "../../kit.ts";
import { loadMap, materialMapsReady } from "../../models.ts";
import { blankMaps } from "../../creatures/build/sculpted.ts";

/** Half of the way from wall to wall, metres that are drawn ahead, and behind the swimmer. */
const WIDE = 11, AHEAD = 74, BEHIND = 7;
/** The roof hangs over the lowest waves, so the sea would cover it. In the depth it counts as if it lay just under them. */
const ROOF = 0.55, WAVES = -0.28;
/** Metres from row to row (they must fit into the 240 m after which the sea repeats) and corners from wall to wall. */
const ROWS: Record<Tier, [step: number, across: number]> = { low: [2.5, 16], mid: [1.6, 28], high: [1.2, 36] };
/** One picture covers this many metres. */
const TILE = 6;
const TURN = (Math.PI * 2) / 240;

const pars = /* glsl */ `
uniform vec4 uHeat[3]; // cracks: x, y, metres ahead, strength
uniform vec4 uBeam; // lane: x, y, strength
uniform vec4 uHole; // a hole in the wall: side, y, metres ahead, strength
uniform vec4 uEel; // place and glow of its head
uniform vec2 uEnds; // metres ahead where the tunnel begins and ends
vec2 wallUv;
/** How far the stone stands out into the tunnel. l runs from wall to wall in metres, 0 in the middle of the roof. */
float bump(float l, float z) {
  float t = z * ${TURN.toFixed(6)}, side = smoothstep(6.0, 11.0, abs(l)), s = l < 0.0 ? 1.7 : 0.0;
  // Old rings of lava every 15 m, and lumps between them.
  float ring = pow(0.5 + 0.5 * cos(t * 16.0 + 0.5 * sin(l * 0.4 + s)), 3.0);
  float lumps = sin(t * 23.0 + l * 0.55 + s) * sin(l * 0.8 - t * 9.0) + 0.6 * sin(t * 41.0 - l * 0.9 + s);
  return mix(ring * 0.4 + lumps * 0.26 - 0.2, ring * 1.1 + lumps * 0.7 - 1.0, side);
}`;

const bend = /* glsl */ `{
  // Nothing behind the eye: there the trick with the depth, below, does not hold.
  float ahead = max(clamp(-(position.z + modelMatrix[3].z), uEnds.x, uEnds.y), 0.3 - cameraPosition.z), z = -ahead, l = uv.x;
  float q = z - uTravel;
  float d = bump(l, q), dl = bump(l + 0.4, q) - d, dz = bump(l, q + 0.4) - d;
  // At both ends the stone opens like the bell of a trumpet.
  float lip = max(smoothstep(7.0, 0.0, ahead - uEnds.x) * smoothstep(-3.0, 1.0, uEnds.x), smoothstep(7.0, 0.0, uEnds.y - ahead));
  d -= lip * lip * 5.0;
  vec3 inward = normal, along = vec3(-inward.y, inward.x, 0.0);
  vec3 p = vec3(position.xy, z) + inward * d;
  // The eel digs itself a hole.
  vec2 off = vec2(p.y - uHole.y, ahead - uHole.z);
  float dig = uHole.w * step(0.0, p.x * uHole.x) * smoothstep(6.0, 9.0, abs(l)) * exp(-dot(off, off) / 5.0);
  p -= inward * dig * 6.0;
  transformed = vec3(p.xy, z - modelMatrix[3].z);
  objectNormal = normalize(inward - along * (dl / 0.4) - vec3(0.0, 0.0, dz / 0.4));
  wallUv = vec2(l, q) / ${TILE.toFixed(1)};
  float hot = 0.13 + dig * 1.5;
  for (int i = 0; i < 3; i++) { vec3 o = p - vec3(uHeat[i].xy, -uHeat[i].z); hot += uHeat[i].w * exp(-dot(o, o) * 0.16) * 3.0; }
  vec2 b = p.xy - uBeam.xy;
  hot += uBeam.z * exp(-dot(b, b) * 0.022) * smoothstep(34.0, 20.0, ahead) * 2.6;
  vec3 e = p - uEel.xyz;
  hot += uEel.w * exp(-dot(e, e) * 0.03) * 1.1;
  vGlowBoost = hot;
}
#define uv wallUv`;

function net(tier: Tier) {
  const [step, across] = ROWS[tier], rows = Math.ceil((AHEAD + BEHIND) / step), points: number[] = [], normals: number[] = [], uvs: number[] = [], index: number[] = [];
  /** The cut through the tunnel: a flat roof with round shoulders, and walls that lean out a little. */
  const cut: [number, number][] = [];
  for (let i = 0; i <= 200; i++) {
    const a = (i / 200) * 2 - 1, s = Math.abs(a), side = Math.sign(a);
    const round = smooth(0.42, 0.72, s), down = Math.max(0, s - 0.5);
    cut.push([side * (Math.min(s, 0.62) / 0.62) * WIDE * (1 - 0.06 * round) + side * down * 2.4, ROOF - 1.3 * smooth(0.25, 0.6, s) - 27 * down * down * (1 + down * 1.6)]);
  }
  const long = [0];
  for (let i = 1; i <= 200; i++) long.push(long[i - 1] + Math.hypot(cut[i][0] - cut[i - 1][0], cut[i][1] - cut[i - 1][1]));
  const all = long[200];
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= across; i++) {
    let k = 1;
    while (k < 200 && long[k] < (i / across) * all) k++;
    const f = ((i / across) * all - long[k - 1]) / (long[k] - long[k - 1]), [x0, y0] = cut[k - 1], [x1, y1] = cut[k], size = Math.hypot(x1 - x0, y1 - y0);
    points.push(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, BEHIND - (j + 1) * step);
    // Looks into the tunnel.
    normals.push((y1 - y0) / size, -(x1 - x0) / size, 0);
    uvs.push((i / across - 0.5) * all, 0);
  }
  for (let j = 0; j < rows; j++) for (let i = 0; i < across; i++) {
    const a = j * (across + 1) + i, b = a + across + 1;
    index.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(points, 3));
  g.setAttribute("normal", new Float32BufferAttribute(normals, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  g.setIndex(index);
  return g;
}

export type Tunnel = {
  mesh: Mesh;
  /** Cracks in the roof (x, y, metres ahead, strength), the lane (x, y, strength), the hole (side, y, ahead, strength), its head in the picture and its light. */
  heat: Vector4[]; beam: Vector4; hole: Vector4; eel: Vector4;
  /** Metres ahead where it begins and where it ends. Out of sight when nothing is left between them. */
  show(from: number, to: number, z: number): void;
  load(): Promise<void>;
  setTier(tier: Tier): void;
  dispose(): void;
};

export function createTunnel(): Tunnel {
  const heat = [0, 1, 2].map(() => new Vector4(0, 0, 18, 0)), beam = new Vector4(), hole = new Vector4(1, -6, 14, 0), eel = new Vector4(), ends = new Vector2(0, AHEAD);
  const material = toy({
    ...blankMaps(), mask: "glow", glow: 1, gloss: 0.55, rim: 0x7a5290, reliefPower: 1.1, vertex: { pars, bend },
    uniforms: { uHeat: { value: heat }, uBeam: { value: beam }, uHole: { value: hole }, uEel: { value: eel }, uEnds: { value: ends } },
  });
  // The picture of the wall is near black. Lifted toward plum it is an adventure and not a dark hole, and the hot cracks still lead the eye.
  material.uniforms.uColor.value.setRGB(2.6, 2.3, 3.4);
  material.vertexShader = material.vertexShader.replace(/\}\s*$/, `
    if (wp.y > ${WAVES} && cameraPosition.y < ${WAVES}) {
      vec4 low = projectionMatrix * viewMatrix * vec4(mix(cameraPosition, wp.xyz, (${WAVES} - cameraPosition.y) / (wp.y - cameraPosition.y)), 1.0);
      gl_Position.z = max(low.z / low.w, -0.98) * gl_Position.w;
    }
  }`);
  let tier: Tier = "mid", here = false, step = ROWS[tier][0];
  const mesh = new Mesh(net(tier), material);
  mesh.name = "tunnel";
  mesh.frustumCulled = false;
  mesh.visible = false;
  return {
    mesh, heat, beam, hole, eel,
    show(from, to, z) {
      ends.set(Math.min(from, to), to);
      mesh.visible = here && materialMapsReady(material) && to - from > 1;
      mesh.position.z = ((z % step) + step) % step;
    },
    async load() {
      const [map, relief] = await Promise.all([loadMap("boss-eel-wall"), loadMap("boss-eel-wall-relief", false)]);
      material.uniforms.uMap.value = map;
      material.uniforms.uRelief.value = relief;
      here = true;
    },
    setTier(next) {
      if (next === tier) return;
      tier = next;
      step = ROWS[tier][0];
      mesh.geometry.dispose();
      mesh.geometry = net(tier);
    },
    dispose() { mesh.geometry.dispose(); material.dispose(); },
  };
}

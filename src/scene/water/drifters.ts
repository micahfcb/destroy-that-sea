/**
 * Life far beside the way: small fish in swarms while the sun shines, glowing jellyfish in the deep.
 * Always farther out than |x| = 14 and dim, so nobody takes them for a danger. Two draw calls, all movement in the shader.
 */
import { BufferGeometry, Color, Float32BufferAttribute, Group, InstancedBufferAttribute, InstancedMesh, LatheGeometry, Matrix4, Vector2 } from "three";
import type { Tier } from "../../contract.ts";
import { smooth } from "../ease.ts";
import { glows, sea, toy } from "../kit.ts";
import type { Frame } from "../parts.ts";
import { between, pick, random } from "../random.ts";
import { gray, join, paint } from "../shapes.ts";

const JELLIES: Record<Tier, number> = { low: 9, mid: 13, high: 16 }, FISH: Record<Tier, number> = { low: 70, mid: 130, high: 210 };
/** Each jellyfish comes back after this many metres. */
const ROOM = 110;
const COLORS = [0x38e8ff, 0xff62d8, 0x9a7bff, 0x4dffc3];

function jelly() {
  const bell = new LatheGeometry([[0, 1], [0.35, 0.96], [0.68, 0.78], [0.92, 0.42], [1, 0.05], [0.9, -0.1], [0.72, 0.02], [0.4, 0.3], [0, 0.42]].map(([x, y]) => new Vector2(x, y)), 14);
  paint(bell, (_x, y) => gray(0.55 + 0.45 * Math.max(0, 1 - Math.abs(y - 0.1) * 1.6)), (_x, y) => (y < 0.12 ? 1 : 0.42));
  const arms: BufferGeometry[] = [bell];
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * 6.283, x = Math.cos(a) * 0.55, z = Math.sin(a) * 0.55, points: number[] = [], index: number[] = [];
    const long = 1.8 + (i % 3) * 0.7, rows = 6;
    for (let j = 0; j <= rows; j++) {
      const t = j / rows, w = 0.075 * (1 - t * 0.8);
      points.push(x - Math.sin(a) * w, -t * long, z + Math.cos(a) * w, x + Math.sin(a) * w, -t * long, z - Math.cos(a) * w);
      if (j) index.push(j * 2 - 2, j * 2, j * 2 - 1, j * 2 - 1, j * 2, j * 2 + 1);
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(points, 3));
    g.setIndex(index);
    g.computeVertexNormals();
    paint(g, () => gray(0.8), (_x, y) => 0.75 + y * 0.2);
    arms.push(g);
  }
  return join(arms);
}

/** A small swimmer of 14 faces. In a swarm only the outline and the flash of the side count. */
function smallFish() {
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute([0, 0, 0.5, 0, 0.2, 0.1, 0.09, 0, 0.12, 0, -0.18, 0.1, -0.09, 0, 0.12, 0, 0, -0.34, 0, 0.2, -0.58, 0, -0.18, -0.58], 3));
  g.setIndex([0, 2, 1, 0, 3, 2, 0, 4, 3, 0, 1, 4, 5, 1, 2, 5, 2, 3, 5, 3, 4, 5, 4, 1, 5, 6, 7, 5, 7, 6]);
  g.computeVertexNormals();
  return g;
}

export function createDrifters() {
  const r = random(19), group = new Group();
  const jellies = new InstancedMesh(jelly(), toy({
    vertexColors: true, glow: 0.85, gloss: 0.5, doubleSide: true, rim: 0xb8c8ff,
    vertex: {
      bend: /* glsl */ `
        float beat = sin(uTime * 1.6 + instanceMatrix[3].x * 3.0 + min(transformed.y, 0.0) * 0.9);
        float skirt = 1.0 - clamp(transformed.y, 0.0, 1.0);
        transformed.xz *= 1.0 + 0.16 * beat * skirt;
        transformed.y += 0.1 * beat * skirt;
        transformed.x += sin(uTime * 1.1 + transformed.y * 1.7 + instanceMatrix[3].z) * 0.22 * max(-transformed.y, 0.0);`,
    },
  }), JELLIES.high);
  const homes = Array.from({ length: JELLIES.high }, (_, i) => ({
    x: (i % 2 ? 1 : -1) * between(r, 14, 34), y: between(r, -13, -3), z: (i / JELLIES.high) * ROOM * 5 % ROOM, size: between(r, 0.8, 2.1), color: pick(r, COLORS), beat: r() * 6,
  }));
  homes.forEach((h, i) => jellies.setColorAt(i, new Color(h.color)));

  const start = new Float32Array(FISH.high * 4);
  const fish = new InstancedMesh(smallFish(), toy({
    color: 0xffffff, gloss: 1,
    vertex: {
      pars: "attribute vec4 aStart;",
      // Six swarms. Each turns around its own middle, and the middle slides past with the sea.
      bend: /* glsl */ `
        float swarm = floor(aStart.w * 6.0);
        float side = mod(swarm, 2.0) * 2.0 - 1.0;
        float round = uTime * (0.32 + 0.05 * swarm) + aStart.x * 6.283;
        vec3 middle = vec3(side * (19.0 + swarm * 1.6), -4.5 - mod(swarm * 1.7, 4.0), mod(swarm * 20.0 + uTravel, 120.0) - 100.0);
        vec3 ring = vec3(cos(round), 0.0, sin(round));
        float wide = 2.2 + 2.6 * aStart.y;
        transformed.x += sin(uTime * 11.0 + aStart.x * 50.0 + transformed.z * 4.0) * 0.12 * (0.5 - transformed.z);
        transformed *= 0.75 + 0.5 * aStart.z;
        mat3 face = mat3(ring.x, 0.0, ring.z, 0.0, 1.0, 0.0, -ring.z, 0.0, ring.x);
        transformed = face * transformed + middle + ring * wide * vec3(1.0, 1.0, 1.7);
        transformed.y += (aStart.z - 0.5) * 3.2 + sin(round * 2.0 + swarm) * 0.7;
        objectNormal = face * objectNormal;`,
    },
  }), FISH.high);
  for (let i = 0; i < start.length; i++) start[i] = r();
  fish.geometry.setAttribute("aStart", new InstancedBufferAttribute(start, 4));
  const still = new Matrix4(), tint = new Color();
  for (let i = 0; i < FISH.high; i++) {
    fish.setMatrixAt(i, still);
    fish.setColorAt(i, tint.setHex([0xffd34d, 0x9fd8ff, 0xffa06a][Math.floor(start[i * 4 + 3] * 6) % 3]));
  }
  jellies.frustumCulled = fish.frustumCulled = false;
  jellies.name = "far jellyfish";
  fish.name = "far fish";
  group.add(jellies, fish);

  const m = new Matrix4();
  return {
    group,
    update(frame: Frame) {
      const gloom = sea.gloom.value, awake = smooth(0.22, 0.6, gloom);
      fish.visible = gloom < 0.7;
      jellies.visible = awake > 0;
      if (!awake) return;
      for (let i = 0; i < jellies.count; i++) {
        const h = homes[i], z = (((h.z + frame.z) % ROOM) + ROOM) % ROOM - 100;
        const y = h.y + Math.sin(frame.time * 0.5 + h.beat) * 0.8, s = h.size * awake;
        jellies.setMatrixAt(i, m.makeScale(s, s, s).setPosition(h.x, y, z));
        glows.add(h.x, y + s * 0.2, z, s * 3, h.color, 0.4 * awake * (0.85 + 0.15 * Math.sin(frame.time * 1.6 + h.x * 3)));
      }
      jellies.instanceMatrix.needsUpdate = true;
    },
    setTier(tier: Tier) { jellies.count = JELLIES[tier]; fish.count = FISH[tier]; },
    dispose() {
      for (const mesh of [jellies, fish]) { mesh.geometry.dispose(); (mesh.material as ReturnType<typeof toy>).dispose(); mesh.dispose(); }
    },
  };
}

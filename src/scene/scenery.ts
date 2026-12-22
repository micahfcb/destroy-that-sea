/**
 * Scenery that streams past. The sea is cut into chunks of 16 m. A chunk that has passed gets new places far ahead,
 * where the haze still hides it. One draw call for each kind of thing, nothing is created during a swim.
 */
import { type BufferGeometry, Color, DynamicDrawUsage, Euler, Group, InstancedBufferAttribute, InstancedMesh, Matrix4, Quaternion, Vector3 } from "three";
import type { Tier } from "../contract.ts";
import { lookOf } from "./cities/index.ts";
import type { CityLook, Placed, Prop, Spot } from "./cities/look.ts";
import { glows, sea, toy } from "./kit.ts";
import type { Frame } from "./parts.ts";
import { random } from "./random.ts";
import { deepAt, floorAt } from "./water/land.ts";

/** The camera stands 6.2 m behind the swimmer. Seven chunks reach at least 87 m ahead, where the haze is complete. */
const LONG = 16, BEHIND = 9, CHUNKS = 7;
const DETAIL: Record<Tier, number> = { low: 0, mid: 1, high: 2 };

/** Numbers per halo: x, y, z, color, radius. */
const STRIDE = 5;

/** `matrices` and `halos` keep a fixed place for every copy of every slot. Only the copies that exist go to the mesh. */
type Row = { prop: Prop; look: CityLook; mesh: InstancedMesh; perChunk: number; matrices: Float32Array; colors: Float32Array; halos: Float32Array; exists: Uint8Array };

const matrix = new Matrix4(), turn = new Quaternion(), angles = new Euler(), at = new Vector3(), scale = new Vector3(), tint = new Color();
const placed: Placed = { x: 0, y: 0, z: 0, yaw: 0, tilt: 0, size: 1, tall: 1, color: 0xffffff };

export function createScenery() {
  const group = new Group();
  group.name = "scenery";
  let rows: Row[] = [], seed = 1, length = 1000, tier: Tier = "high", looks: CityLook[] = [];
  /** Which chunk lies in each slot now. */
  const filled = new Int32Array(CHUNKS).fill(-1e6);

  /** Shapes stay, so that a step to a lower tier during a swim builds nothing. */
  const shapes = new Map<Prop, BufferGeometry[]>();
  function shapeOf(prop: Prop, detail: number) {
    const list = shapes.get(prop) ?? [];
    shapes.set(prop, list);
    return (list[detail] ??= prop.shape(detail));
  }

  function clear() {
    for (const { mesh } of rows) {
      group.remove(mesh);
      (mesh.material as ReturnType<typeof toy>).dispose();
      mesh.dispose();
    }
    rows = [];
    filled.fill(-1e6);
  }

  function build() {
    clear();
    for (const look of looks) for (const prop of look.props) {
      const perChunk = prop.count[tier];
      if (!perChunk) continue;
      const mesh = new InstancedMesh(shapeOf(prop, DETAIL[tier]), toy(prop.look), perChunk * CHUNKS);
      mesh.name = `${look.id}: ${prop.name}`;
      mesh.instanceMatrix.setUsage(DynamicDrawUsage);
      mesh.instanceColor = new InstancedBufferAttribute(new Float32Array(perChunk * CHUNKS * 3), 3);
      mesh.instanceColor.setUsage(DynamicDrawUsage);
      mesh.frustumCulled = false;
      group.add(mesh);
      const n = perChunk * CHUNKS;
      rows.push({ prop, look, mesh, perChunk, matrices: new Float32Array(n * 16), colors: new Float32Array(n * 3), halos: new Float32Array(n * STRIDE), exists: new Uint8Array(n) });
    }
  }

  function fill(slot: number, chunk: number, theme: string, next: string, share: number) {
    filled[slot] = chunk;
    const z = chunk * LONG, spot: Spot = { z, long: LONG, share: z / length, deep: deepAt(z + LONG / 2), floorAt };
    for (const [n, row] of rows.entries()) {
      const { prop, look, perChunk } = row, r = random(seed * 7919 + chunk * 131 + n * 17), first = slot * perChunk;
      for (let i = 0; i < perChunk; i++) {
        const k = first + i, here = r() < share ? next : theme;
        Object.assign(placed, { yaw: r() * 6.283, tilt: 0, size: 1, tall: 1, color: 0xffffff });
        row.exists[k] = Number(here === look.id && prop.place(placed, r, spot, i));
        if (!row.exists[k]) continue;
        at.set(placed.x, placed.y, -placed.z);
        turn.setFromEuler(angles.set(placed.tilt, placed.yaw, placed.tilt * 0.6));
        matrix.compose(at, turn, scale.set(placed.size, placed.tall, placed.size)).toArray(row.matrices, k * 16);
        tint.setHex(placed.color).toArray(row.colors, k * 3);
        if (prop.halo) row.halos.set([placed.x, placed.y + prop.halo.up * placed.tall, placed.z, placed.color, prop.halo.radius * placed.size], k * STRIDE);
      }
    }
  }

  /** Packs the copies that exist to the front, so that the graphics chip never works on empty places. */
  function pack() {
    for (const { mesh, matrices, colors, exists } of rows) {
      const to = mesh.instanceMatrix.array, toColor = mesh.instanceColor!.array;
      let n = 0;
      for (let k = 0; k < exists.length; k++) {
        if (!exists[k]) continue;
        for (let i = 0; i < 16; i++) to[n * 16 + i] = matrices[k * 16 + i];
        for (let i = 0; i < 3; i++) toColor[n * 3 + i] = colors[k * 3 + i];
        n++;
      }
      mesh.count = n;
      mesh.visible = n > 0;
      mesh.instanceMatrix.needsUpdate = mesh.instanceColor!.needsUpdate = true;
    }
  }

  function shine(frame: Frame) {
    const gloom = sea.gloom.value;
    if (gloom < 0.2) return;
    for (const { prop: { halo }, halos, exists } of rows) {
      if (!halo) continue;
      for (let k = 0; k < halos.length; k += STRIDE) {
        const color = halos[k + 3], z = frame.z - halos[k + 2];
        if (!exists[k / STRIDE] || z > 2) continue;
        // Each one wakes at its own moment, close to the shader's own beat, and breathes slowly.
        const own = (halos[k] * 7.13 + halos[k + 2] * 3.7) % 1, on = Math.min(1, Math.max(0, (gloom - 0.22 - 0.3 * Math.abs(own)) * 12));
        if (on) glows.add(halos[k], halos[k + 1], z, halos[k + 4], color, halo.strength * on * (0.8 + 0.2 * Math.sin(frame.time * 1.3 + own * 40)));
      }
    }
  }

  return {
    group,
    /** Makes the shapes of one tier ahead of time. Slow, so call it only while loading. */
    warm(used: CityLook[], forTier: Tier) {
      for (const look of used) for (const prop of look.props) if (prop.count[forTier]) shapeOf(prop, DETAIL[forTier]);
    },
    /** The rules know the length only when the swim begins, so this also runs then. It costs about a millisecond. */
    restart(swimSeed: number, swimLength: number) {
      seed = swimSeed;
      length = swimLength;
      filled.fill(-1e6);
    },
    use(used: CityLook[]) {
      const same = used.length === looks.length && used.every((l, i) => l === looks[i]);
      looks = used;
      if (!same) build();
    },
    update(frame: Frame) {
      group.position.z = frame.z;
      const from = Math.floor((frame.z - BEHIND) / LONG), { themeMix } = frame.swim, theme = lookOf(frame.swim.theme).id, next = lookOf(frame.swim.nextTheme).id;
      let changed = false;
      for (let chunk = from; chunk < from + CHUNKS; chunk++) {
        const slot = ((chunk % CHUNKS) + CHUNKS) % CHUNKS;
        if (filled[slot] === chunk) continue;
        fill(slot, chunk, theme, next, themeMix);
        changed = true;
      }
      if (changed) pack();
      shine(frame);
    },
    setTier(value: Tier) {
      if (value === tier) return;
      tier = value;
      build();
    },
    dispose() {
      clear();
      for (const list of shapes.values()) for (const g of list) g?.dispose();
      shapes.clear();
    },
  };
}

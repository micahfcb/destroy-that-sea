/**
 * Scenery that streams past. The sea is cut into chunks of 16 m. A chunk that has passed is composed anew far ahead,
 * where the haze still hides it. Nothing is created during a swim: only numbers move between fixed lists.
 */
import { Color, Euler, Group, Matrix4, Quaternion, Vector3 } from "three";
import type { Tier } from "../contract.ts";
import { lookOf } from "./cities/index.ts";
import type { CityLook, Placing, Prop, Put, Spot } from "./cities/look.ts";
import { glows, lamps, sea, toy } from "./kit.ts";
import { createCopies, isLoaded, loadModel, mapsReady, type Copies, type ModelPart } from "./models.ts";
import type { Frame } from "./parts.ts";
import { random } from "./random.ts";
import { mixOf, placeAt } from "./seas.ts";
import { createShade } from "./water/shade.ts";
import { deepAt, floorAt } from "./water/land.ts";

/** Seven chunks reach at least 87 m ahead, where the haze is complete. */
const LONG = 16, BEHIND = 9, CHUNKS = 7;
/** The lists are sorted out again after this many metres. */
const STEP = 3;
/** A copy keeps its full shape up to this many times its own half width ahead. Beyond, the light shape is as good. */
const FULL: Record<Tier, number> = { low: 2.6, mid: 5.5, high: 8 };
/** A copy is drawn up to this many times its own half width ahead: a small coral 25 m on low, a reef up to the haze. */
const REACH: Record<Tier, number> = { low: 30, mid: 46, high: 64 };
/** Metres behind the swimmer where a thing has left the picture, and how fast the picture gets wider with the distance. */
const PAST = 3.5, WIDER = 1.02;
/** Triangles the scenery may use. Where more would stand, full shapes give way to light ones nearer, and small things go sooner. */
const TRIANGLES: Record<Tier, number> = { low: 38_000, mid: 66_000, high: 94_000 };
/** A row that needs both shapes takes two draws. If full shapes alone cost no more than this many triangles, it takes one. */
const JOIN: Record<Tier, number> = { low: 700, mid: 0, high: 0 };
/** Metres ahead where the haze still hides what comes new. */
const HIDDEN = 62;
/** The way of the swimmer with room for the body: nothing of the scenery may reach in. */
const WAY = 8.8, WAY_LOW = -10.4;
const RANK: Record<Tier, number> = { low: 0, mid: 1, high: 2 };

type Row = { look: CityLook; prop: Prop; copies: Copies; wide: number; /** Half its size along its own x and z. */ halfX: number; halfZ: number; tall: number; /** Triangles of the full and of the light shape. */ near: number; far: number; /** Copies with the full shape now, and the triangles that full shapes for all would add. */ full: number; extra: number };
/** One copy: which row, its rank, matrix, color, and where its halo floats. */
type Copy = { row: number; rank: number; matrix: Matrix4; color: Color; x: number; y: number; z: number; size: number; /** Half its width in metres. */ wide: number; tall: number; /** It stands on the ground. */ low: boolean };

type Slot = { chunk: number; count: number; copies: Copy[] };

const turn = new Quaternion(), angles = new Euler(), at = new Vector3(), scale = new Vector3();
const halo = new Color();

/** One loaded or built shape. A dressed one is a shape of its own. */
const keyOf = ({ file, part, dress }: Prop) => `${file} ${part}${dress ? " dressed" : ""}`;
const faces = (g: ModelPart["near"]) => (g.index ?? g.attributes.position).count / 3;

export function createScenery() {
  const group = new Group();
  group.name = "scenery";
  const shade = createShade();
  let rows: Row[] = [], looks: CityLook[] = [], seed = 1, length = 1000, tier: Tier = "high", stale = true;
  /** What stands in each slot, and which chunk that is. The copies are used again and again. */
  const slots = Array.from({ length: CHUNKS }, (): Slot => ({ chunk: -1e6, count: 0, copies: [] }));

  const parts = new Map<string, ModelPart>();
  const owned = new Set<string>();
  let needed = new Set<string>();
  let revision = 0;
  async function load(prop: Prop, version = revision) {
    const key = keyOf(prop);
    if (parts.has(key)) return;
    if (prop.make) {
      const near = prop.make(false), far = prop.make(true);
      near.computeBoundingBox();
      parts.set(key, { name: prop.part, near, far, maps: {}, skin: null, shapes: [], size: near.boundingBox! });
      owned.add(key);
      return;
    }
    const model = await loadModel(prop.file);
    if (version !== revision || !needed.has(key) || !model.names.includes(prop.part) || parts.has(key)) return;
    const part = model.part(prop.part);
    parts.set(key, prop.dress ? { ...part, near: prop.dress(part, false), far: prop.dress(part, true) } : part);
    if (prop.dress) owned.add(key);
  }

  function clear() {
    for (const { copies } of rows) { group.remove(copies.group); copies.dispose(); }
    rows = [];
    for (const m of materials.values()) m.dispose();
    materials.clear();
    for (const s of slots) s.chunk = -1e6;
    for (const s of ridges) { s.id = -1; s.count = 0; }
  }

  // Things with the same look and the same maps share one material, so the chip changes its program less often.
  const materials = new Map<string, ReturnType<typeof toy>>();
  /** Makes the draw calls of all props whose model is there and that have none yet. */
  function build(limit = Infinity) {
    for (const look of looks) for (const prop of Object.values(look.props)) {
      const part = parts.get(keyOf(prop));
      if (!part || rows.some((w) => w.look === look && w.prop === prop)) continue;
      const { map } = part.maps, key = `${prop.file} ${map?.uuid} ${JSON.stringify(prop.look)}`;
      if (!materials.has(key)) {
        materials.set(key, toy({ ...part.maps, ...prop.look }));
        // Far away the relief is finer than a pixel, and the look into it is saved.
        materials.set(`${key} far`, toy({ ...(map && { map }), ...prop.look, fade: false }));
      }
      const copies = createCopies(part, materials.get(key)!, prop.room, materials.get(`${key} far`)!);
      group.add(copies.group);
      rows.push({ look, prop, copies, wide: Math.max(part.size.max.x, -part.size.min.x, part.size.max.z), halfX: Math.max(part.size.max.x, -part.size.min.x), halfZ: Math.max(part.size.max.z, -part.size.min.z), tall: part.size.max.y, near: faces(part.near), far: faces(part.far), full: 0, extra: 0 });
      if (--limit === 0) return false;
    }
    return true;
  }

  let late: "" | "loading" | "there" = "";
  function fetchLate(wanted: Prop[], version: number) {
    if (!wanted.length) return;
    late = "loading";
    void Promise.allSettled(wanted.map((prop) => load(prop, version))).then((results) => {
      if (version !== revision) return;
      late = "there";
      for (const result of results) if (result.status === "rejected") console.warn("scenery:", result.reason);
    });
  }
  /** The second half of the pieces, while the swim already runs. */
  function loadLate(z: number) {
    if (late === "there" && mapsReady() && build(1)) {
      late = "";
      // Composed again only far ahead. The same numbers give the same places, plus what was missing.
      for (const s of slots) if (s.chunk * LONG > z + HIDDEN) s.chunk = -1e6;
      for (const s of ridges) if (s.z > z + HIDDEN) s.id = -1;
    }
    if (late || waiting) return;
    waiting = true;
    // Without them the swim goes on, and the next one tries again.
    fetchLate(looks.flatMap((l) => Object.values(l.props)).filter((p) => p.late && !parts.has(keyOf(p))), revision);
  }
  /** The late pieces of this swim have been asked for. */
  let waiting = false;

  /** Puts copies into a slot. `mine`: what stands at this x belongs to this city. `inWay`: it may stand in the way. `x0`, `z0`: where the numbers count from. */
  function putter(slot: Slot, look: CityLook, mine: (x: number) => boolean, inWay = false, x0 = 0, z0 = 0): Put {
    return (name, dx, dz, { size = 1, tall = size, yaw = 0, tilt = 0, thin = 1, up = 0, y: fixed, color = 0xffffff, rank = 0 }: Placing = {}) => {
      const yes = mine(x0 + dx), z = z0 + dz, row = rows.findIndex((w) => w.look === look && w.prop === look.props[name]);
      if (!yes || row < 0) return false;
      let x = x0 + dx;
      if (!inWay && (fixed ?? floorAt(x, z) + up) + rows[row].tall * tall > WAY_LOW) {
        const half = (Math.abs(Math.cos(yaw)) * rows[row].halfX * thin + Math.abs(Math.sin(yaw)) * rows[row].halfZ) * size + Math.abs(tilt) * rows[row].tall * tall;
        if (Math.abs(x) < WAY + half) x = (x < 0 ? -1 : 1) * (WAY + half);
      }
      const c = (slot.copies[slot.count] ??= { row: 0, rank: 0, matrix: new Matrix4(), color: new Color(), x: 0, y: 0, z: 0, size: 1, wide: 1, tall: 1, low: true });
      slot.count++;
      // Something wide sinks into the slope until its lower side stands on the ground too.
      const side = rows[row].wide * size * 0.75, y = fixed ?? (side > 1 ? Math.min(floorAt(x, z), floorAt(x - Math.sign(x) * side, z), floorAt(x, z - side)) : floorAt(x, z)) + up;
      turn.setFromEuler(angles.set(tilt, yaw, tilt * 0.6));
      c.matrix.compose(at.set(x, y, -z), turn, scale.set(size * thin, tall, size));
      c.color.setHex(color);
      Object.assign(c, { row, rank, x, y: y + (look.props[name].halo?.up ?? 0) * tall, z, size, wide: rows[row].wide * size, tall: rows[row].tall * tall, low: fixed === undefined ? up < 0.3 : fixed < -11.5 });
      return true;
    };
  }

  /** The rocks in the way, one slot each. They stand still, so each is built once, when it comes into sight. */
  const ridges = Array.from({ length: 12 }, (): Slot & { id: number; z: number; seen: boolean } => ({ chunk: 0, count: 0, copies: [], id: -1, z: 0, seen: false }));
  const all: Slot[] = [...slots, ...ridges];
  /** Returns true when a rock came or went. */
  function findRidges(frame: Frame) {
    let changed = false;
    for (const s of ridges) s.seen = false;
    for (const t of frame.swim.things) {
      if (t.kind !== "hazard" || t.skin !== "ridge") continue;
      let slot = ridges.find((s) => s.id === t.id);
      if (!slot) {
        slot = ridges.find((s) => s.id < 0);
        if (!slot) break;
        Object.assign(slot, { id: t.id, z: t.z - t.hz, count: 0 });
        // A sea without rocks of its own borrows those of the first sea, which is always ready.
        const own = lookOf(mixOf(frame.swim) ? placeAt(frame.swim, t.z).here : frame.swim.theme), look = own.ridge ? own : looks.find((l) => l.ridge);
        look?.ridge?.({ x: t.hx, y: t.hy, z: t.hz }, random(seed + t.id * 977), putter(slot, look, () => true, true, t.x, t.z), (name) => rows.some((w) => w.look === look && w.prop === look.props[name]));
        changed = true;
      }
      slot.seen = true;
    }
    for (const s of ridges) if (!s.seen && s.id >= 0) { s.id = -1; s.count = 0; changed = true; }
    return changed;
  }

  function fill(slot: Slot, chunk: number, { swim }: Frame) {
    slot.chunk = chunk;
    slot.count = 0;
    const z = chunk * LONG, spot: Spot = { z, long: LONG, share: z / length, deep: deepAt(z + LONG / 2), floorAt }, plan = mixOf(swim);
    if (plan) {
      const { here, other, side } = placeAt(swim, z + LONG / 2), seeded = (more: number) => random(seed * 7919 + chunk * 131 + more);
      lookOf(here).compose(spot, seeded(0), putter(slot, lookOf(here), (x) => !side || x * side < 0));
      if (side) lookOf(other).compose(spot, seeded(1), putter(slot, lookOf(other), (x) => x * side > 0));
      plan.guests(spot, seeded(2), (city) => putter(slot, city === "own" ? plan.own! : lookOf(city), () => true), here, side, other);
      return;
    }
    const theme = lookOf(swim.theme).id, next = lookOf(swim.nextTheme).id, share = swim.themeMix;
    // In a mixed sea both cities compose the chunk, and each copy belongs to one of them.
    for (const look of looks) {
      const part = look.id === theme && look.id === next ? 1 : look.id === theme ? 1 - share : look.id === next ? share : 0;
      if (part <= 0) continue;
      const r = random(seed * 7919 + chunk * 131), choose = random(seed * 31 + chunk * 17 + 5);
      const put = putter(slot, look, () => choose() < part);
      look.compose(spot, r, put);
    }
  }

  let packedAt = -1e6;
  /** What may be in the picture, found once for each packing. */
  const seen: { copy: Copy; ahead: number }[] = [];
  let count = 0;
  const reachOf = (c: Copy) => Math.max(c.wide, c.tall * 0.4) * REACH[tier];
  let share = 1;
  /** Triangles if everything keeps its shape and its reach only up to `share` of the usual distance. */
  function weigh(share: number) {
    let sum = 0;
    for (let i = 0; i < count; i++) {
      const { copy: c, ahead } = seen[i], row = rows[c.row];
      if (ahead > reachOf(c) * share) continue;
      sum += ahead > c.wide * FULL[tier] * share + STEP ? row.far : row.near;
    }
    return sum;
  }
  /** Hands the copies to the draw calls. What cannot be in the picture before the next time is left out. */
  function pack(first: number, z: number, x: number) {
    count = 0;
    for (const slot of all) {
      const away = slot.chunk - first;
      for (let i = 0; i < slot.count; i++) {
        const c = slot.copies[i], ahead = c.z - z, big = c.wide;
        if (c.rank > RANK[tier] || away >= (rows[c.row].prop.reach ?? CHUNKS) || ahead < -PAST - big) continue;
        if (Math.abs(c.x - x) > (ahead + 5 + STEP) * WIDER + big + 5) continue;
        const entry = (seen[count++] ??= { copy: c, ahead });
        entry.copy = c;
        entry.ahead = ahead;
      }
    }
    // It opens again slowly, so nothing comes and goes in turns.
    share = Math.abs(z - packedAt) > STEP * 3 ? 1 : Math.min(1, share + 0.06);
    while (share > 0.2 && weigh(share) > TRIANGLES[tier]) share -= 0.05;
    packedAt = z;
    for (const row of rows) { row.copies.begin(); row.full = row.extra = 0; }
    shade.begin();
    const isLight = (c: Copy, ahead: number) => ahead > c.wide * FULL[tier] * share + STEP;
    for (let i = 0; i < count; i++) {
      const { copy: c, ahead } = seen[i], row = rows[c.row];
      if (ahead > reachOf(c) * share) continue;
      if (isLight(c, ahead)) row.extra += row.near - row.far; else row.full++;
    }
    for (let i = 0; i < count; i++) {
      const { copy: c, ahead } = seen[i], row = rows[c.row];
      if (ahead > reachOf(c) * share) continue;
      row.copies.put(c.matrix, c.color, isLight(c, ahead) && !(row.full && row.extra <= JOIN[tier]));
      // Only what stands on the ground, is large enough to be missed, and near enough to be seen.
      if (c.low && c.wide > (tier === "low" ? 1 : 0.5) && ahead < (tier === "low" ? 26 : 40)) shade.add(c.x, c.z, Math.min(c.wide * 1.15, 4.4), Math.min(c.tall, 6));
    }
    for (const { copies } of rows) copies.flush();
    shade.flush();
  }

  function shine(frame: Frame) {
    const gloom = sea.gloom.value;
    if (gloom < 0.2) return;
    for (const slot of slots) for (let i = 0; i < slot.count; i++) {
      const c = slot.copies[i], light = rows[c.row].prop.halo, z = frame.z - c.z;
      if (!light || z > 2 || c.rank > RANK[tier]) continue;
      // Each one wakes at its own moment, close to the shader's own beat, and breathes slowly.
      const own = (c.x * 7.13 + c.z * 3.7) % 1, on = Math.min(1, Math.max(0, (gloom - 0.22 - 0.3 * Math.abs(own)) * 12));
      if (!on) continue;
      const power = light.strength * on * (0.8 + 0.2 * Math.sin(frame.time * 1.3 + own * 40));
      halo.setHex(light.color).multiply(c.color);
      glows.add(c.x, c.y, z, light.radius * c.size, halo, power);
      lamps.add(c.x, c.y, z, light.radius * c.size * 4.5, halo, power * 6);
    }
  }

  return {
    group,
    /** The shadows of the scenery and of the swimmer. They move on their own, not with `group`. */
    shade: shade.mesh,
    /** The rules know the length only when the swim begins, so this also runs then. It costs about a millisecond. */
    restart(swimSeed: number, swimLength: number) {
      seed = swimSeed;
      length = swimLength;
      for (const s of slots) s.chunk = -1e6;
      for (const s of ridges) { s.id = -1; s.count = 0; }
    },
    /** Loads and builds what these seas need. A model that does not load is left out, and the swim goes on. */
    async use(used: CityLook[], prefetch = false) {
      const version = ++revision;
      needed = new Set(used.flatMap((look) => Object.values(look.props).map(keyOf)));
      const same = used.length === looks.length && used.every((l, i) => l === looks[i]);
      if (!same) clear();
      for (const [key, part] of parts) {
        if (needed.has(key)) continue;
        if (owned.delete(key)) { part.near.dispose(); if (part.far !== part.near) part.far.dispose(); }
        parts.delete(key);
      }
      const before = parts.size;
      const props = used.flatMap((look) => Object.values(look.props));
      late = "";
      waiting = prefetch;
      if (prefetch) fetchLate(props.filter((p) => p.late && !isLoaded(p.file)), version);
      for (const answer of await Promise.allSettled(props.filter((p) => !p.late || isLoaded(p.file)).map((prop) => load(prop, version)))) if (answer.status === "rejected") console.error("scenery:", answer.reason);
      looks = used;
      if (same && parts.size === before) return;
      build();
    },
    update(frame: Frame) {
      group.position.z = frame.z;
      if (frame.warming) loadLate(frame.z);
      const from = Math.floor((frame.z - BEHIND) / LONG);
      let changed = findRidges(frame) || stale;
      for (let chunk = from; chunk < from + CHUNKS; chunk++) {
        const slot = slots[((chunk % CHUNKS) + CHUNKS) % CHUNKS];
        if (slot.chunk === chunk) continue;
        fill(slot, chunk, frame);
        changed = true;
      }
      if (changed || Math.abs(frame.z - packedAt) > STEP) pack(from, frame.z, frame.x);
      stale = false;
      shade.update(frame);
      shine(frame);
    },
    setTier(value: Tier) { tier = value; stale = true; },
    dispose() {
      revision++;
      clear();
      for (const key of owned) { const part = parts.get(key)!; part.near.dispose(); if (part.far !== part.near) part.far.dispose(); }
      owned.clear();
      parts.clear();
      shade.dispose();
    },
  };
}

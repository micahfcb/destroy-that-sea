/** The pet beside the swimmer. Its trick shows on its whole body: the turtle pulls, the dolphin shoots, the puffer protects. */
import { Euler, Group, Matrix4, Quaternion, Vector3 } from "three";
import type { PetId, Tier } from "../../contract.ts";
import { clamp, toward } from "../ease.ts";
import type { ScenePart } from "../parts.ts";
import { newPose } from "./build/bend.ts";
import { loadAnimal } from "./build/sculpted.ts";
import { pets } from "./cast/pets.ts";
import { AIR, CYAN, GOLD } from "./effects/recipes.ts";
import { SHAPE } from "./effects/shapes.glsl.ts";
import { Herd } from "./life/herd.ts";
import type { Shared } from "./shared.ts";

const LONG: Record<PetId, number> = { turtle: 0.62, dolphin: 0.85, puffer: 0.5 };
const place = new Matrix4(), at = new Vector3(), size = new Vector3(), q = new Quaternion(), turn = new Euler(0, 0, 0, "YXZ");

export function createPets(shared: Shared): ScenePart {
  const group = new Group();
  group.name = "pets";
  const built = new Map<PetId, Herd>(), loads = new Map<PetId, Promise<void>>(), pose = newPose();
  let tier: Tier = "mid", disposed = false;
  let wanted: PetId | null = null;
  let vx = 0, vy = 0, cycle = 0, saved = 0, spin = 0, ring = 0;

  function choose(id: PetId | null) {
    wanted = id;
    for (const [one, herd] of built) {
      if (one === id) continue;
      group.remove(herd.group);
      herd.dispose();
      built.delete(one);
    }
  }

  function load(id: PetId): Promise<void> {
    if (built.has(id)) return Promise.resolve();
    const pending = loads.get(id);
    if (pending) return pending;
    const species = pets[id];
    const work = loadAnimal(species.file, species.light).then((model) => {
      if (disposed || wanted !== id) { model.near.dispose(); model.mid?.dispose(); model.far?.dispose(); return; }
      const herd = new Herd(species, model);
      herd.setTier(tier);
      built.set(id, herd);
      group.add(herd.group);
    }).catch((error: unknown) => {
      console.error("scene: a pet could not load", id, error);
    }).finally(() => loads.delete(id));
    loads.set(id, work);
    return work;
  }

  return {
    group,
    prepare(setup) { saved = 0; choose(setup.pet); if (setup.pet) return load(setup.pet); },
    event(event) { if (event.type === "saved") saved = 1; },
    update(frame) {
      for (const h of built.values()) h.begin();
      const { pet } = frame.swim, { dt, time } = frame;
      if (frame.show && (pet?.id ?? null) !== wanted) choose(pet?.id ?? null);
      if (pet) {
        const shop = frame.show?.type === "shop", busy = pet.busy > 0;
        vx = toward(vx, pet.vx ?? 0, 8, dt);
        vy = toward(vy, pet.vy ?? 0, 8, dt);
        cycle += dt * (pet.id === "turtle" ? 0.7 : 1.5) * (busy ? 2.4 : 1) * (shop ? 0.6 : 1);
        spin = toward(spin, busy && pet.id === "dolphin" ? Math.PI * 2 : 0, busy ? 7 : 99, dt);
        saved = Math.max(0, saved - dt / 1.6);
        pose.phase = cycle; pose.wave = pet.id === "turtle" ? 0.03 : 0.075;
        pose.flap = pet.id === "turtle" ? 0.15 + 0.55 * Math.sin(cycle * 6.28) : 0.3 * Math.sin(time * 7);
        pose.lid = pet.busy < 0 && saved === 0 ? 0.3 : -0.6 + 1.2 * Math.max(0, Math.sin(time * 0.9) - 0.96) * 25;
        pose.jaw = busy ? 0.5 : 0.08;
        pose.puff = toward(pose.puff, pet.id === "puffer" ? (saved > 0.2 ? 1 : pet.busy < 0 ? 0 : 0.14 + 0.05 * Math.sin(time * 2)) : 0, saved > 0.2 ? 24 : 5, dt);
        pose.turn = clamp(-vx * 0.02, -0.14, 0.14);
        const x = pet.x + (pet.vx ?? 0) * frame.lead, y = pet.y + (pet.vy ?? 0) * frame.lead + 0.06 * Math.sin(time * 2.3), z = frame.z - pet.z - (pet.vz ?? 0) * frame.lead;
        // Its nose looks ahead, away from the eye. In the shop it turns with the swimmer.
        turn.set(clamp(vy * 0.07, -0.6, 0.6), Math.PI + (shop ? time * 0.7 : clamp(-vx * 0.06, -0.6, 0.6)), clamp(vx * 0.07, -0.6, 0.6) + spin);
        const k = LONG[pet.id] / pets[pet.id].half[2];
        place.compose(at.set(x, y, z), q.setFromEuler(turn), size.setScalar(k));
        const herd = built.get(pet.id);
        if (herd) herd.put(place, pose, 0);
        else if (shop || frame.warming) void load(pet.id);
        tricks(pet.id, busy, x, y, frame.z - z, dt);
      }
      for (const h of built.values()) h.end();
    },
    setTier(next) {
      tier = next;
      for (const h of built.values()) h.setTier(tier);
    },
    dispose() {
      disposed = true;
      for (const h of built.values()) h.dispose();
      built.clear();
      loads.clear();
      group.clear();
    },
  };

  /** Rings run toward the turtle while it pulls treasure. */
  function tricks(id: PetId, busy: boolean, x: number, y: number, z: number, dt: number): void {
    ring -= dt;
    if (!busy || ring > 0) return;
    ring = 0.16;
    if (id === "turtle") { const c = shared.crumbs.add(SHAPE.ring, x, y, z + 1, 0.4, 1.5, 0.3, GOLD, 0.8); c.light = 0.7; c.vz = 11; }
    else { const c = shared.crumbs.add(SHAPE.bubble, x, y, z, 0.7, 0.05, 0.12, id === "dolphin" ? AIR : CYAN); c.vz = 7; c.lift = 2; }
  }
}

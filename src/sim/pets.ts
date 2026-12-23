/** The pet beside the swimmer. busy: seconds left of its trick, 0 at rest, -1 when the puffer has used its one block. */
import type { Kind, PetId } from "../contract.ts";
import { fire } from "./bubbles.ts";
import { ease } from "./maths.ts";
import type { Critter, Sea } from "./state.ts";

const BESIDE: Record<PetId, readonly [number, number, number]> = {
  turtle: [1.7, -0.7, 0.4], dolphin: [-1.8, 0.4, 0.9], puffer: [1.5, 0.7, 0.8],
};
const TURTLE_REACH = { coin: 4.2, chest: 6, heart: 6 };
const DOLPHIN_EVERY = 2.4;
const DOLPHIN_SEES = 32;

export function stepPet(sea: Sea, dt: number): void {
  const { pet, me } = sea;
  if (!pet) return;
  const [bx, by, bz] = BESIDE[pet.id];
  const k = ease(5, dt);
  const side = me.x * bx > 9 ? -1 : 1;
  pet.vx = ((me.x + bx * side - pet.x) * k) / dt;
  pet.vy = ((Math.min(-0.5, me.y + by) - pet.y) * k) / dt;
  pet.vz = me.speed + (((me.z + bz - pet.z) * k) / dt);
  pet.x += pet.vx * dt;
  pet.y += pet.vy * dt;
  pet.z += pet.vz * dt;
  if (pet.busy > 0) pet.busy = Math.max(0, pet.busy - dt);
  if (pet.id === "turtle") turtle(sea, dt);
  else if (pet.id === "dolphin") dolphin(sea, dt);
  else if (sea.petUsed) pet.busy = -1;
}

const reachOf = (kind: Kind): number => (kind === "coin" || kind === "chest" || kind === "heart" ? TURTLE_REACH[kind] : 0);

/** Treasure floats toward the swimmer from farther away. */
function turtle(sea: Sea, dt: number): void {
  const { me, pet } = sea;
  for (const c of sea.things) {
    const reach = reachOf(c.kind);
    if (!reach || c.mood === "gone") continue;
    const ahead = c.z - me.z;
    const dx = me.x - c.x, dy = me.y - c.y;
    if (ahead < 0 || ahead > 10 || Math.hypot(dx, dy) > reach) continue;
    const k = ease(5, dt);
    c.x += dx * k;
    c.y += dy * k;
    if (c.kind !== "coin") pet!.busy = 0.5;
  }
}

/** Shoots now and then, when an animal is ahead. */
function dolphin(sea: Sea, dt: number): void {
  const { me, pet } = sea;
  sea.petWait -= dt;
  if (sea.petWait > 0 || sea.phase !== "swim") return;
  let best: Critter | null = null;
  for (const c of sea.things) {
    const ahead = c.z - me.z;
    if ((c.kind !== "fish" && c.kind !== "shark") || c.mood === "trapped" || c.mood === "gone" || c.spent) continue;
    if (ahead < 8 || ahead > DOLPHIN_SEES || Math.hypot(c.x - pet!.x, c.y - pet!.y) > 3) continue;
    if (!best || c.z < best.z) best = c;
  }
  if (!best) return;
  fire(sea, pet!.x, pet!.y, pet!.z + 1, 0.4, false);
  pet!.busy = 0.6;
  sea.petWait = DOLPHIN_EVERY;
}

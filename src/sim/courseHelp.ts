/** Small changes to the water between scenes, before anything enters view. */
import { SIGHT } from "../contract.ts";
import type { SceneOnCourse } from "./course.ts";
import { hunt } from "./animals/fish.ts";
import { clamp, lerp } from "./maths.ts";
import type { Placement } from "./state.ts";

/** Where a moving object crosses the course at its authored speed. */
function crossing(p: Placement, speed: number): number {
  return (p.z - p.vz * p.at / speed) / (1 - p.vz / speed);
}

export function courseRoom(placements: Placement[], order: readonly SceneOnCourse[], speed: number, end: number, help: number): void {
  for (const p of placements) {
    if (p.skin === "ridge") {
      // Bait rocks still stand in the charge scene, leaving a wider path through the middle.
      if (p.hz < 5 && Math.abs(p.x) < 6.5) p.x = Math.sign(p.x) * (Math.abs(p.x) + 1.55 * help);
      p.hx *= 1 - 0.18 * help;
    }
    if (p.skin === "geyser" || p.skin === "laser") p.amp = help;
    if (p.skin === "rotor") p.b *= 1 - 0.3 * help;
    if (p.skin === "slider") p.amp *= 1 - 0.25 * help;
    if (p.skin === "iceberg") p.hx *= 1 - 0.17 * help;
    if (p.skin === "mast") {
      p.hx *= 1 - 0.4 * help;
      if (p.a !== 1) p.x = clamp(p.x * (1 + 0.22 * help), -7.2, 7.2);
    }
    if (p.mover !== hunt && p.skin !== "cannonball") continue;

    const meet = crossing(p, speed);
    const scene = order.find((o) => meet >= o.from && meet < o.from + o.length);
    const room = scene ? Math.max(0, Math.min(scene.from + scene.length + 8, end) - meet) : Math.max(0, end - meet);
    // Let the hunter arrive after the opening move. Move the same animal instead of removing it.
    const later = Math.min(room, 12 * help);
    const oldTime = (meet - p.at) / speed;
    p.vz *= 1 - 0.42 * help;
    const next = meet + later;
    p.at = Math.max(0, next - SIGHT / (1 - p.vz / speed));
    const nextTime = (next - p.at) / speed;
    p.x += p.vx * (oldTime - nextTime);
    p.y += p.vy * (oldTime - nextTime);
    p.z = next - p.vz * nextTime;
    if (p.mover === hunt) p.amp *= 1 - 0.45 * help;
  }
}

/** Give a swimmer who just crossed a busy scene a pickup in clear water near the coin line. */
export function recoveryGaps(order: readonly SceneOnCourse[], placements: readonly Placement[], length: number, help: number) {
  const pickups: { x: number; y: number; z: number }[] = [];
  let next = length * lerp(0.40, 0.18, help);
  for (const [index, scene] of order.entries()) {
    const end = scene.from + scene.length;
    const following = order[index + 1];
    if (!following || end < next || end > length * 0.9 || following.from - end < 8) continue;
    if (scene.group !== "hazard" && scene.group !== "fork" && scene.group !== "shark" && scene.group !== "riddle") continue;
    const near = placements.filter((p) => p.kind === "coin" && p.z >= scene.from && p.z <= end + 1);
    const coin = near.reduce<Placement | undefined>((last, p) => !last || last.z < p.z ? p : last, undefined);
    pickups.push({
      x: clamp(coin?.x ?? 0, -3.5, 3.5),
      y: clamp(coin?.y ?? -4.7, -6.5, -2.5),
      z: end + (following.from - end) / 2,
    });
    const difficultWreck = scene.id === "keysAndMasts" || scene.id === "wreckRow" || scene.id === "forkHold";
    next = end + lerp(225, difficultWreck ? 55 : 85, help);
  }
  return pickups;
}

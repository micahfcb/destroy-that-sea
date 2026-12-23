/** Trapped animals: floating, breaking out, popping, chain reactions. */
import { FLOOR } from "../contract.ts";
import { clamp, ease } from "./maths.ts";
import { CHAIN_PAY, CHAIN_REACH, ESCAPE_ROOM, FLOATS_TO, PAY, SHARK_NEED, TRAP_DRIFT } from "./rules.ts";
import { emit, type Critter, type Sea } from "./state.ts";

export function trap(sea: Sea, c: Critter): void {
  c.mood = "trapped";
  c.moodT = 0;
  c.need = 0;
  c.fuse = 0;
  emit(sea, { type: "trap", id: c.id, kind: c.kind, x: c.x, y: c.y, z: c.z });
}

export function stepTrapped(sea: Sea, c: Critter, dt: number): void {
  const k = ease(6, dt);
  // It floats to where the swimmer can reach it. In the dark it stays below the surface, and so does whoever follows it.
  const top = sea.gloom > 0.4 ? FLOATS_TO.dark : FLOATS_TO.sunny;
  c.vx += ((clamp(c.x, -7, 7) - c.x) * 1.5 - c.vx) * k;
  c.vy += ((clamp(c.y + 0.4, FLOOR + 1, top) - c.y) * 1.2 - c.vy) * k;
  c.vz += (TRAP_DRIFT - c.vz) * k;
  c.pitch *= 1 - k;
  if (c.moodT > sea.kit.trapTime && c.z - sea.me.z > ESCAPE_ROOM && c.fuse <= 0) breakOut(sea, c);
}

function breakOut(sea: Sea, c: Critter): void {
  c.mood = "angry";
  c.moodT = 0;
  c.need = c.kind === "shark" ? Math.ceil(SHARK_NEED / sea.kit.power) : 1;
  emit(sea, { type: "escape", id: c.id, kind: c.kind, x: c.x, y: c.y, z: c.z });
  c.mover.escape?.(c, sea);
}

export function popSoon(sea: Sea, c: Critter, dt: number): void {
  c.fuse -= dt;
  if (c.fuse > 0) return;
  c.fuse = -1;
  pop(sea, c);
}

/** Bursts a trapped animal and lights the fuse of the trapped ones around it. */
export function pop(sea: Sea, c: Critter): void {
  // Only what was trapped together counts as a chain. Popping one after the other starts again each time.
  sea.chain = c.fuse !== 0 || sea.things.some((other) => other.fuse > 0) ? sea.chain + 1 : 1;
  sea.bestChain = Math.max(sea.bestChain, sea.chain);
  sea.boost = 1;
  const base = c.kind === "shark" ? PAY.shark : PAY.fish;
  const money = base * CHAIN_PAY[Math.min(sea.chain, CHAIN_PAY.length) - 1];
  sea.money += money;
  c.mood = "gone";
  c.moodT = 0;
  emit(sea, { type: "pop", id: c.id, kind: c.kind, x: c.x, y: c.y, z: c.z, chain: sea.chain, money });
  for (const other of sea.things) {
    if (other.mood !== "trapped" || other.fuse > 0) continue;
    const far = Math.hypot(other.x - c.x, other.y - c.y, other.z - c.z);
    if (far < CHAIN_REACH) other.fuse = 0.09 + far * 0.03;
  }
}

/** An animal was beaten with its own weakness. */
export function clever(sea: Sea, c: Critter, trick: string, money: number): void {
  sea.clevers += 1;
  sea.money += money;
  emit(sea, { type: "clever", trick, x: c.x, y: c.y, z: c.z, money });
}

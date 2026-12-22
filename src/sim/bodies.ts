/** Shapes: does a point with some size around it touch a thing? */
import type { Bubble, Swimmer } from "../contract.ts";
import { HAZARDS } from "./cities/index.ts";
import { BODY } from "./rules.ts";
import type { Critter } from "./state.ts";

/** How near two boxes are along z before a closer look is needed. */
export const reachZ = (c: Critter): number => Math.max(c.hx, c.hz);

/** Half sizes gx, gy, gz grow the thing. Animals are round, boats and hazards are boxes. */
export function touches(c: Critter, x: number, y: number, z: number, gx: number, gy: number, gz: number): boolean {
  const dx = x - c.x, dy = y - c.y, dz = z - c.z;
  const sin = Math.sin(c.yaw), cos = Math.cos(c.yaw);
  const across = dx * cos + dz * sin;
  const along = dx * sin - dz * cos;
  const turnX = Math.abs(cos), turnZ = Math.abs(sin);
  const ex = c.hx + gx * turnX + gz * turnZ;
  const ez = c.hz + gz * turnX + gx * turnZ;
  const ey = c.hy + gy;
  if (Math.abs(across) > ex || Math.abs(along) > ez || Math.abs(dy) > ey) return false;
  if (c.kind === "hazard") {
    const solid = HAZARDS[c.skin]?.solid;
    return !solid || solid(c, dx, dy, dz);
  }
  if (c.kind === "boat") return true;
  return (across / ex) ** 2 + (dy / ey) ** 2 + (along / ez) ** 2 < 1;
}

export const meets = (c: Critter, me: Swimmer, extra = 0): boolean =>
  touches(c, me.x, me.y, me.z, BODY.x + extra, BODY.y + extra, BODY.z + extra);

export const shotMeets = (c: Critter, b: Bubble, extra = 0): boolean =>
  touches(c, b.x, b.y, b.z, b.r + extra, b.r + extra, b.r + extra);

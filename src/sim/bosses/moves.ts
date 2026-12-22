/** Ways to move that more than one boss uses. */
import type { Boss } from "../../contract.ts";
import { clamp, ease } from "../maths.ts";
import type { Sea } from "../state.ts";

/** Swims to a place that keeps its distance to the swimmer. */
export function hold(boss: Boss, sea: Sea, x: number, y: number, ahead: number, rate: number, dt: number): void {
  const k = ease(6, dt);
  boss.vx! += (clamp((x - boss.x) * rate, -9, 9) - boss.vx!) * k;
  boss.vy! += (clamp((y - boss.y) * rate, -7, 7) - boss.vy!) * k;
  boss.vz! += (sea.me.speed + clamp((sea.me.z + ahead - boss.z) * 2.2, -26, 20) - boss.vz!) * k;
}

export function turnTo(boss: Boss, yaw: number, pitch: number, rate: number, dt: number): void {
  boss.yaw += (yaw - boss.yaw) * ease(rate, dt);
  boss.pitch += (pitch - boss.pitch) * ease(rate, dt);
}

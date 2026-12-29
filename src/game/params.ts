/**
 * Address parameters for tests and pictures, for example `?city=ice&at=0.6&auto=average&safe=1`.
 * city, at (0 to 1, or "boss"), seed, auto (weak, average, strong), safe (never loses), up (0 to 3).
 * `tier` is read by the scene.
 */
import type { CityId } from "../contract.ts";

const CITIES: CityId[] = ["beach", "ice", "pirate", "volcano", "robot", "candy", "fireice", "candypirate", "robovolcano", "crazy"];
type Skill = "weak" | "average" | "strong";

export type Params = {
  city: CityId | null;
  at: number | "boss" | null;
  seed: number | null;
  auto: Skill | null;
  safe: boolean;
  up: 0 | 1 | 2 | 3 | null;
};

export function readParams(search: string): Params {
  const params = new URLSearchParams(search);
  const number = (name: string) => {
    const value = params.get(name);
    return value === null || value === "" || Number.isNaN(Number(value)) ? null : Number(value);
  };
  const city = params.get("city") as CityId | null;
  const at = params.get("at") === "boss" ? "boss" : number("at");
  const auto = params.get("auto");
  const up = number("up");
  return {
    // A start point needs a city, so `?at=0.6` alone means the first one.
    city: city && CITIES.includes(city) ? city : at === null ? null : "beach",
    at,
    seed: number("seed"),
    auto: auto === "weak" || auto === "average" || auto === "strong" ? auto : null,
    safe: params.get("safe") === "1",
    up: up === null ? null : (Math.max(0, Math.min(3, Math.round(up))) as 0 | 1 | 2 | 3),
  };
}

/** Keep the original drag available for direct comparisons. */
export function readSteering(search: string) {
  return new URLSearchParams(search).get("steer") === "drag" ? "drag" : "stick";
}

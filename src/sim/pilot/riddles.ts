/** How a player who thinks solves the token and gate puzzles, streams of water, and hunters with ice near by. */
import type { Swim } from "../../contract.ts";
import type { Picture, Seen } from "./sight.ts";

export type Spot = { x: number; y: number };

const ahead = (s: Seen, p: Picture): number => s.z - p.meZ;
function all(p: Picture, fits: (s: Seen) => boolean): Seen[] {
  const out: Seen[] = [];
  for (let i = 0; i < p.count; i++) if (p.things[i].noticed && fits(p.things[i])) out.push(p.things[i]);
  return out;
}
const near = (swim: Swim, list: Seen[]): Seen | undefined =>
  list.reduce<Seen | undefined>((best, s) => (!best || Math.hypot(s.x - swim.me.x, s.y - swim.me.y) < Math.hypot(best.x - swim.me.x, best.y - swim.me.y) ? s : best), undefined);

/** Can the rest be filled exactly with the rows that come after this one? */
function fills(rows: readonly number[][], from: number, rest: number): boolean {
  if (rest === 0) return true;
  if (rest < 0 || from >= rows.length) return false;
  return fills(rows, from + 1, rest) || rows[from].some((v) => fills(rows, from + 1, rest - v));
}

function sumSpot(swim: Swim, p: Picture): Spot | null {
  const puzzle = swim.puzzle!;
  const gums = all(p, (s) => s.skin === "gum" && ahead(s, p) > 0.5).sort((a, b) => a.z - b.z);
  const rows: Seen[][] = [];
  for (const gum of gums) {
    const last = rows[rows.length - 1];
    if (last && gum.z - last[0].z < 4) last.push(gum);
    else rows.push([gum]);
  }
  if (!rows.length || ahead(rows[0][0], p) > 24) return null;
  const values = rows.map((row) => row.map((g) => g.a)), rest = puzzle.need - puzzle.value;
  const good = near(swim, rows[0].filter((g) => g.a === rest || fills(values, 1, rest - g.a)));
  if (good) return good;
  // Nothing fits: go between two gums.
  return { x: rows[0][0].x + 2.4, y: -1.5 };
}

/** Where a running puzzle wants the swimmer, or null. */
export function riddleSpot(swim: Swim, p: Picture): Spot | null {
  const { puzzle } = swim;
  const keys = all(p, (s) => s.skin === "key" && ahead(s, p) > 0.5 && ahead(s, p) < 30);
  if (keys.length) return near(swim, keys)!;
  if (!puzzle || puzzle.over) return null;
  if (puzzle.name === "sum") return sumSpot(swim, p);
  const gate = all(p, (s) => s.kind === "gate" && s.a === puzzle.need && ahead(s, p) > 0 && ahead(s, p) < 34)[0];
  return gate ? { x: gate.x, y: puzzle.name === "pattern" ? swim.me.y : gate.y } : null;
}

/** The place in the nearest box of the stream that ends at a chest. */
export function streamSpot(p: Picture): Spot | null {
  const water = all(p, (s) => s.skin === "current" && ahead(s, p) > -3);
  if (!water.length) return null;
  const chest = all(p, (s) => s.kind === "chest" && ahead(s, p) > 6).sort((a, b) => a.z - b.z)[0];
  if (!chest) return null;
  let at: Seen = chest, first: Seen | null = null;
  for (let i = 0; i < 12; i++) {
    let best: Seen | null = null, least = 4.5;
    for (const w of water) {
      const back = at.z - w.z;
      if (back < 1 || back > 14) continue;
      const off = Math.hypot(at.x - (w.a * back) / 11 - w.x, at.y - (w.b * back) / 11 - w.y);
      if (off < least) {
        least = off;
        best = w;
      }
    }
    if (!best) break;
    at = first = best;
  }
  return first && ahead(first, p) < 30 ? first : null;
}

/** Behind the ice that a hunter will swim into. */
export function hideSpot(swim: Swim, p: Picture): Spot | null {
  for (const hunter of all(p, (s) => s.skin === "tang" && s.mood !== "trapped" && ahead(s, p) > 14 && ahead(s, p) < 45)) {
    const ice = all(p, (s) => s.skin === "iceberg" && ahead(s, p) > 8 && s.z < hunter.z - 1 && Math.abs(s.x - swim.me.x) < 5.5)[0];
    if (ice) return { x: ice.x, y: Math.abs(swim.me.y - ice.y) < ice.hy ? swim.me.y : ice.y };
  }
  return null;
}

/** How the token and gate puzzles of riddles.ts are laid out: which symbols, which numbers, where. */
import type { PuzzleName } from "../contract.ts";
import type { PlaceMore } from "./cities/types.ts";
import { random, shuffle, type Rng } from "./maths.ts";
import { DOORS_BEHIND, LIGHT_FAR, lightWay } from "./riddles.ts";
import type { Placement } from "./state.ts";

export type Lay = {
  put(kind: "token" | "gate", z: number, x: number, y: number, more: PlaceMore): Placement;
  rng: Rng;
  speed: number;
  /** Metres from the beach to the start of the pattern, which also makes the id of the puzzle. */
  start: number;
  level(name: PuzzleName): number;
};

const pick = (rng: Rng, count: number): number => Math.floor(random(rng) * count);
const idOf = (lay: Lay, z: number): number => Math.round(lay.start + z);

/** Three keys side by side, and their locks `after` metres later. */
export function layKeys(lay: Lay, z: number, after: number): void {
  const b = idOf(lay, z), symbols = shuffle(lay.rng, [0, 1, 2, 3]);
  [-4.5, 0, 4.5].forEach((x, i) => lay.put("token", z, x, -4.5 + (i % 2) * 1.6, { skin: "key", a: symbols[i], b, phase: i }));
  const count = lay.level("keys") === 1 ? 2 : lay.level("keys") + 1, fits = pick(lay.rng, count);
  for (let i = 0; i < count; i++) {
    const x = -5.4 + (10.8 * i) / (count - 1);
    lay.put("gate", z + after, x, i % 2 ? -3.4 : -6.4, { skin: "lock", a: symbols[i], b, phase: i, amp: count, freq: fits });
  }
}

/** Rows that a child in the first grade can go on with. The number after the row is the answer. */
const ROWS: readonly (readonly string[])[] = [["ABABA", "ABAB"], ["AABAA", "ABBAB", "AABA"], ["ABCAB", "ABCABC", "ABCA"]];
const NEXT: Record<string, string> = {
  ABABA: "B", ABAB: "A", AABAA: "B", ABBAB: "B", AABA: "A", ABCAB: "C", ABCABC: "A", ABCA: "B",
};

/** The row of lights and its three doors. z is where the swimmer meets the doors. */
export function layLights(lay: Lay, z: number): void {
  const b = idOf(lay, z), rows = ROWS[lay.level("pattern") - 1];
  const row = rows[pick(lay.rng, rows.length)], symbols = shuffle(lay.rng, [0, 1, 2, 3]);
  const symbol = (letter: string): number => symbols["ABC".indexOf(letter)];
  const at = Math.max(0, lay.start + z - lightWay(row.length, lay.speed));
  const answer = symbol(NEXT[row]);
  const stand = (p: Placement, x: number, back: number): void => {
    p.at = at;
    p.z = at + LIGHT_FAR + back;
    // A row reads from left to right, so a mirrored sea must not turn it around.
    p.x = x;
  };
  const wide = 1.9;
  [...row].forEach((letter, i) => stand(lay.put("token", z, 0, -2.6, { skin: "light", a: symbol(letter), b, phase: i }), (i - row.length / 2) * wide, 0));
  stand(lay.put("token", z, 0, -2.6, { skin: "question", a: answer, b, amp: row.length }), (row.length / 2) * wide, 0);
  const doors = shuffle(lay.rng, [0, 1, 2]);
  [-5.3, 0, 5.3].forEach((x, i) => stand(lay.put("gate", z, x, -5, { skin: "door", a: symbols[doors[i]], b, phase: i }), x, DOORS_BEHIND));
}

/** Metres between two rows of gums: more than 2 s, enough to look at the jar, count the dots and swim over. */
export const ROW_WAY = 26;
const SUM_ROWS = [3, 4, 4] as const;
/** Gums on the right way, and the largest one. */
const SUMS = [{ picks: 2, most: 3, least: 4 }, { picks: 3, most: 3, least: 6 }, { picks: 3, most: 4, least: 8 }];

/** A jar, and rows of three gums. One gum from each of the first rows fills it, and one row is spare. z is where the jar starts. */
export function laySum(lay: Lay, z: number): void {
  const level = lay.level("sum"), { picks, most, least } = SUMS[level - 1];
  const b = idOf(lay, z);
  const good: number[] = [];
  do {
    good.length = 0;
    for (let i = 0; i < picks; i++) good.push(1 + pick(lay.rng, most));
  } while (sumOf(good) < least || sumOf(good) > 10);
  const rows = SUM_ROWS[level - 1];
  // The jar waits farther on, where the swimmer meets it first at its distance.
  lay.put("gate", z + 22, 0, -1.6, { skin: "jar", a: sumOf(good), b, amp: rows * ROW_WAY + 2 });
  for (let row = 0; row < rows; row++) {
    const one = good[row] ?? 1 + pick(lay.rng, 2);
    const others = [1, 2, 3, 4].filter((v) => v !== one && v <= most + 1);
    const values = shuffle(lay.rng, [one, ...shuffle(lay.rng, others).slice(0, 2)]);
    values.forEach((a, i) => lay.put("token", z + ROW_WAY * (row + 1), -4.8 + i * 4.8, -5 + ((i + row) % 2) * 1.8, { skin: "gum", a, b, phase: i }));
  }
}

const sumOf = (list: readonly number[]): number => list.reduce((a, v) => a + v, 0);

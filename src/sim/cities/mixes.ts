/**
 * Mixed seas: two or three worlds take turns, and where they meet their dangers stand side by side.
 * Every kind of puzzle can come in every mixed sea, one kind after the other, and later songs want the reverse order.
 */
import type { PlainCity } from "../../contract.ts";
import { fork } from "../puzzles.ts";
import { ROW_WAY } from "../riddleLay.ts";
import { pop } from "./candy.ts";
import { bergAt } from "./ice.ts";
import { CITIES } from "./index.ts";
import { bars, columns, LIGHTS_WAY } from "./robot.ts";
import type { CityRules, Pattern } from "./types.ts";
import { sink, vents } from "./volcano.ts";

/** Shorter than the last cities, because two bosses wait at the end. */
const LENGTH = 1380;
const HARD = -0.26;

const riddles: Pattern[] = [
  {
    id: "mixKeys", group: "riddle", length: 104, choice: "which key, and which lock was it",
    place(p) {
      p.keys(8, 84);
      p.coins(6, 20, 44, (t) => 3 * Math.sin(t * 6), () => -5);
      for (let i = 0; i < 3; i++) p.fish(40 + i * 8, -4 + i * 4, -3 - i * 1.5, { vz: -3, quiet: i > 0 });
    },
  },
  {
    id: "mixLights", group: "riddle", length: LIGHTS_WAY + 4, choice: "how does the row of lights go on",
    place(p) {
      p.lights(LIGHTS_WAY);
      p.coins(7, 4, 44, (t) => 4 * Math.sin(t * 6), () => -5);
      p.chest(26, p.r(-5, 5));
      p.fish(38, p.r(-4, 4), -7, { vz: -2 });
    },
  },
  {
    id: "mixSum", group: "riddle", length: 4 * ROW_WAY + 6, choice: "which gums fill the jar exactly",
    place(p) {
      p.sum(4);
      p.coins(3, 8, 16, () => 0, () => -8);
    },
  },
];

/** What only happens where two worlds meet. harder: added to the difficulty of a sea with these two. */
const meetings: readonly { of: readonly [PlainCity, PlainCity]; patterns: readonly Pattern[]; harder?: number }[] = [
  {
    of: ["volcano", "ice"],
    patterns: [
      {
        // The vent that sleeps now, and the ice that hangs behind it.
        id: "ventsUnderIce", group: "hazard", length: 76, weight: 2, alone: true, choice: "which vent sleeps, and is the ice behind it high or low",
        place(p) {
          const low = p.r(0, 1) < 0.5, turn = p.r(0, 1) < 0.5 ? 1 : -1;
          for (const [z, down] of [[16, low], [52, !low]] as const) {
            vents(p, z, turn, z > 16);
            bergAt(p, z + 18, -2.6, down, true);
            bergAt(p, z + 18, 2.4, down, true);
          }
          p.coins(5, 2, 12, () => 0, () => -5);
        },
      },
      {
        id: "forkMelt", group: "fork", length: 50, weight: 3, choice: "calm side, or chests between a vent and the ice",
        place: (all) => fork(all, (p) => {
          p.hazard("geyser", 20, 3.2, -5, { hx: 1.4 });
          bergAt(p, 28, 5.8, false, true);
          p.hazard("geyser", 36, 5.9, -5, { hx: 1.4, b: 1.5, quiet: true });
          p.chest(25, 4.6);
          p.chest(32, 5.4);
          p.chest(40, 4);
        }),
      },
    ],
  },
  {
    of: ["candy", "pirate"],
    // Both worlds leave wide ways, so together they need more.
    harder: 0.2,
    patterns: [
      {
        id: "barrelsAndSweets", group: "hazard", length: 64, weight: 3, alone: true,
        place(p) {
          const rows = p.d > 0.5 ? 4 : 3;
          for (let row = 0; row < rows; row++) {
            const z = 10 + row * 15;
            if (row % 2) for (const x of [-5, 0, 5]) pop(p, z, x + p.r(-0.8, 0.8), p.r(-7, -3), true);
            else for (const x of [-3.6, 3.6]) p.hazard("barrel", z, x, p.r(-6.5, -3.5), { b: p.r(0, 3), quiet: row > 0 || x > 0 });
          }
          p.coins(7, 6, 56, (t) => 3 * Math.sin(t * 7), () => -8.4);
        },
      },
      {
        id: "forkVault", group: "fork", length: 50, weight: 3, choice: "calm side, or a fountain and a net before the chests",
        place: (all) => fork(all, (p) => {
          p.hazard("fizz", 20, 4.8, -5, { hx: 2.8, hz: 3, b: 0.8 });
          p.hazard("net", 30, 4.8, -7.8, { hx: 3, quiet: true });
          p.chest(24, 4);
          p.chest(34, 5.8);
          p.chest(39, 4);
          p.fish(38, 5, -4, { vz: -5, skin: "tang", quiet: true });
        }),
      },
    ],
  },
  {
    of: ["robot", "volcano"],
    patterns: [
      {
        // Light on a beat, and rocks that never keep one.
        id: "barsAndRocks", group: "hazard", length: 74, weight: 2, alone: true, choice: "read the bars while rocks sink through",
        place(p) {
          const turn = p.r(0, 1) < 0.5 ? 1 : -1;
          bars(p, 14, turn);
          columns(p, 50, turn, true);
          for (const x of p.d > 0.5 ? [-5, 0, 5] : [-3, 3]) sink(p, 32 + x * 0.8, x + p.r(-1, 1), p.r(-6, -3), true);
          for (const x of [-3.4, 3.4]) sink(p, 66 - x, x + p.r(-1, 1), p.r(-6, -3), true);
          p.coins(4, 2, 10, () => 0, () => -5);
        },
      },
      {
        id: "forkForge", group: "fork", length: 50, weight: 3, choice: "calm side, or chests between a vent and a column of light",
        place: (all) => fork(all, (p) => {
          p.hazard("geyser", 20, 3.2, -5, { hx: 1.1 });
          p.hazard("laser", 29, 5.8, -5, { hx: 1.4, hy: 5.4, quiet: true });
          p.hazard("geyser", 38, 3.2, -5, { hx: 1.1, b: 1.5, quiet: true });
          p.chest(25, 5.2);
          p.chest(33, 4);
          p.chest(41, 5.6);
        }),
      },
    ],
  },
];

/** The rules of a sea: a plain city as it is, or a mix made for these worlds. */
export function seaOf(themes: readonly PlainCity[]): CityRules {
  const city = CITIES[themes[0]];
  if (!city) throw new Error(`No rules for city ${themes[0]}`);
  if (themes.length < 2) return city;
  const met = meetings.filter((m) => m.of.every((t) => themes.includes(t)));
  return {
    ...city,
    length: LENGTH, hard: HARD + Math.max(0, ...met.map((m) => m.harder ?? 0)), opening: [], without: [],
    patterns: [...riddles, ...met.flatMap((m) => m.patterns)],
    rhythm: {
      shallow: ["hazard", "chain"],
      open: ["riddle", "fork", "song", "fork", "hazard"],
      deep: ["shark", "fork", "riddle", "hazard", "fork", "song", "chain", "fork", "hazard", "riddle", "treasure"],
    },
  };
}

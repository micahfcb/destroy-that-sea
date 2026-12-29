/**
 * Saved progress: money, open cities, wins, the quiet help. Pure functions: each returns a new Progress,
 * or the same one when nothing changes. Prices of things to buy are in shop.ts.
 */
import type { BossId, CityId, Goal, PetId, PlainCity, Progress, PuzzleLevels, PuzzleName, SwimSetup, Upgrades } from "../contract.ts";
import { random } from "../sim/maths.ts";
import { BUBBLE_LOOK_IDS, FREE_LOOKS, LOOK_IDS, nextUpgradePrice, PET_IDS } from "./shop.ts";

export const ROUTE: readonly CityId[] = [
  "beach", "ice", "pirate", "volcano", "robot", "candy", "fireice", "candypirate", "robovolcano", "crazy",
];

const PLAIN: readonly PlainCity[] = ["beach", "ice", "pirate", "volcano", "robot", "candy"];
const BOSS_OF: Record<PlainCity, BossId> = {
  beach: "puffer", ice: "walrus", pirate: "octopus", volcano: "eel", robot: "roboshark", candy: "gummywhale",
};
const MIXES: Partial<Record<CityId, readonly PlainCity[]>> = {
  fireice: ["volcano", "ice"], candypirate: ["candy", "pirate"], robovolcano: ["robot", "volcano"],
};

/** An average first win in a city pays for the next one, see scripts/journey.ts. Later prices stay flat, because an average win does. */
const PRICES: Record<CityId, number> = {
  beach: 0, ice: 200, pirate: 230, volcano: 250, robot: 260, candy: 260, fireice: 260, candypirate: 260, robovolcano: 260, crazy: 260,
};

export function freshProgress(): Progress {
  return {
    money: 0, open: ["beach"], won: [], crazyLevel: 0, stars: {}, shells: 2, puzzles: {},
    upgrades: { flippers: 0, bubbles: 0 },
    pets: [], pet: null,
    looks: [...FREE_LOOKS], look: "wave", bubbleLook: "clear",
    help: 0, lossesInRow: 0, winsInRow: 0,
    music: true, effects: true, side: "right", seenHints: [],
  };
}

const whole = (v: unknown, most: number): number =>
  typeof v === "number" && Number.isFinite(v) ? Math.min(most, Math.max(0, Math.floor(v))) : 0;
const listOf = <T extends string>(v: unknown, known: readonly T[]): T[] => (Array.isArray(v) ? known.filter((k) => v.includes(k)) : []);
const flag = (v: unknown, normal: boolean): boolean => (typeof v === "boolean" ? v : normal);

/** Repairs missing, old or broken saved data. Whatever is still good is kept. */
export function cleanProgress(saved: unknown): Progress {
  const fresh = freshProgress();
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) return fresh;
  const s = saved as Partial<Record<keyof Progress, unknown>>;
  const won = listOf(s.won, ROUTE);
  // A won city was open, and so was every city before it.
  const known = listOf(s.open, ROUTE);
  const last = Math.max(0, ...[...won, ...known].map((c) => ROUTE.indexOf(c)));
  const up = (s.upgrades && typeof s.upgrades === "object" ? s.upgrades : {}) as Partial<Record<keyof Upgrades, unknown>>;
  const pets = listOf(s.pets, PET_IDS);
  const looks = [...new Set([...FREE_LOOKS, ...listOf(s.looks, [...LOOK_IDS, ...BUBBLE_LOOK_IDS])])];
  const worn = (v: unknown, ids: readonly string[], normal: string): string =>
    typeof v === "string" && ids.includes(v) && looks.includes(v) ? v : normal;
  const lossesInRow = whole(s.lossesInRow, 1000), winsInRow = whole(s.winsInRow, 1000);
  return {
    money: whole(s.money, 1e9),
    open: ROUTE.slice(0, last + 1),
    won,
    crazyLevel: whole(s.crazyLevel, 1e6),
    stars: cleanStars(s.stars),
    shells: Math.max(2, whole(s.shells, 4)),
    puzzles: cleanPuzzles(s.puzzles),
    upgrades: { flippers: whole(up.flippers, 3) as 0 | 1 | 2 | 3, bubbles: whole(up.bubbles, 3) as 0 | 1 | 2 | 3 },
    pets,
    pet: pets.includes(s.pet as PetId) ? (s.pet as PetId) : null,
    looks,
    look: worn(s.look, LOOK_IDS, fresh.look),
    bubbleLook: worn(s.bubbleLook, BUBBLE_LOOK_IDS, fresh.bubbleLook),
    help: helpFor(lossesInRow, winsInRow), lossesInRow, winsInRow,
    music: flag(s.music, true), effects: flag(s.effects, true),
    side: s.side === "left" ? "left" : "right",
    seenHints: Array.isArray(s.seenHints) ? [...new Set(s.seenHints.filter((h): h is string => typeof h === "string"))].slice(0, 200) : [],
  };
}

function cleanStars(saved: unknown): Progress["stars"] {
  const out: Progress["stars"] = {};
  if (!saved || typeof saved !== "object") return out;
  for (const city of ROUTE) {
    const bits = whole((saved as Record<string, unknown>)[city], 7);
    if (bits) out[city] = bits;
  }
  return out;
}

const PUZZLES: readonly PuzzleName[] = ["keys", "pattern", "sum"];

function cleanPuzzles(saved: unknown): PuzzleLevels {
  const from = (saved && typeof saved === "object" ? saved : {}) as Partial<Record<PuzzleName, unknown>>;
  return Object.fromEntries(PUZZLES.filter((name) => whole(from[name], 3) > 1).map((name) => [name, whole(from[name], 3)]));
}

/** Richer puzzles after right answers, simpler ones after misses. Each kind for itself. */
function nextPuzzles(p: Progress, score: PuzzleLevels): PuzzleLevels {
  const next = { ...p.puzzles };
  for (const name of PUZZLES) if (score[name]) next[name] = Math.min(3, Math.max(1, (next[name] ?? 1) + Math.sign(score[name])));
  return next;
}

/** Fixed goals can be collected across swims. Crazy Sea keeps the biggest single result for the map. */
function withStars(stars: Progress["stars"], city: CityId, goals: readonly Goal[]): Progress["stars"] {
  const before = stars[city] ?? 0;
  const earned = goals.reduce((sum, g, i) => sum | (g.done ? 1 << i : 0), 0);
  const bits = city === "crazy" ? (starCount(earned) > starCount(before) ? earned : before) : before | earned;
  return bits === before ? stars : { ...stars, [city]: bits };
}

const starCount = (bits: number): number => (bits & 1) + ((bits >> 1) & 1) + ((bits >> 2) & 1);

/** Longer songs after an opened clam, shorter ones after a closed one. */
const nextShells = (p: Progress, songScore: number): number => Math.min(4, Math.max(2, (p.shells ?? 2) + Math.sign(songScore)));

export const cityPrice = (city: CityId): number => PRICES[city];

/** The first city that is not open, or null when all are. */
export const nextCity = (p: Progress): CityId | null => ROUTE.find((c) => !p.open.includes(c)) ?? null;

/** Fare is due only after winning the last open city. */
export function nextFare(p: Progress): number {
  const city = nextCity(p);
  return city && p.won.includes(ROUTE[ROUTE.indexOf(city) - 1]) ? PRICES[city] : 0;
}

export function canOpen(p: Progress, city: CityId): boolean {
  const fare = nextFare(p);
  return fare > 0 && nextCity(p) === city && p.money >= fare;
}

export function openCity(p: Progress, city: CityId): Progress {
  return canOpen(p, city) ? { ...p, money: p.money - PRICES[city], open: [...p.open, city] } : p;
}

/** The first win leaves enough for the next city and one of the upgrades still for sale. */
const SMALLEST_TREASURE = 40;
export function shoreTreasure(p: Progress, city: CityId, money: number): number {
  const next = ROUTE[ROUTE.indexOf(city) + 1];
  if (!next || p.won.includes(city) || p.open.includes(next)) return 0;
  return Math.max(SMALLEST_TREASURE, PRICES[next] + nextUpgradePrice(p) - p.money - whole(money, 1e6));
}

export function swimReward(p: Progress, city: CityId, won: boolean, money: number, banked: number) {
  const before = p.money - banked;
  const treasure = won ? shoreTreasure({ ...p, money: before }, city, money) : 0;
  // Old saves could spend the fare. The first finished swim with a pickup fills only the remaining gap.
  const recovery = money > 0 ? Math.max(0, nextFare(p) - before - money) : 0;
  return { earned: money - banked + recovery, money: money + recovery, treasure };
}

/** Quiet help: easier after losses in a row, a little harder after many wins in a row. */
export function helpFor(losses: number, wins: number): number {
  if (losses >= 3) return -1;
  if (losses === 2) return -0.6;
  if (wins >= 5) return 1;
  return wins >= 3 ? 0.5 : 0;
}

export function afterWin(p: Progress, city: CityId, money: number, goals: readonly Goal[] = [], songScore = 0, puzzleScore: PuzzleLevels = {}): Progress {
  const winsInRow = p.winsInRow + 1;
  return {
    ...p,
    money: p.money + whole(money, 1e6),
    won: p.won.includes(city) ? p.won : ROUTE.filter((c) => c === city || p.won.includes(c)),
    crazyLevel: city === "crazy" ? p.crazyLevel + 1 : p.crazyLevel,
    stars: withStars(p.stars, city, goals),
    shells: nextShells(p, songScore),
    puzzles: nextPuzzles(p, puzzleScore),
    winsInRow, lossesInRow: 0, help: helpFor(0, winsInRow),
  };
}

/** The coins of a lost swim are kept, and so are the skill goals that were reached. */
export function afterLoss(p: Progress, money: number, city?: CityId, goals: readonly Goal[] = [], songScore = 0, puzzleScore: PuzzleLevels = {}): Progress {
  const lossesInRow = p.lossesInRow + 1;
  return {
    ...p, money: p.money + whole(money, 1e6), stars: city ? withStars(p.stars, city, goals) : p.stars,
    shells: nextShells(p, songScore), puzzles: nextPuzzles(p, puzzleScore),
    lossesInRow, winsInRow: 0, help: helpFor(lossesInRow, 0),
  };
}

/** Two worlds, from the third crazy sea on sometimes three, in a new order each time. */
function crazyThemes(seed: number, level: number): PlainCity[] {
  const rest = [...PLAIN];
  const rng = { s: (Math.floor(seed) + level * 7919) | 0 };
  const count = level >= 2 && random(rng) < 0.5 ? 3 : 2;
  return Array.from({ length: count }, () => rest.splice(Math.floor(random(rng) * rest.length), 1)[0]);
}

export function themesOf(city: CityId, seed = 0, level = 0): PlainCity[] {
  if (city === "crazy") return crazyThemes(seed, level);
  return [...(MIXES[city] ?? [city as PlainCity])];
}

export function setupFor(p: Progress, city: CityId, seed: number): SwimSetup {
  const level = city === "crazy" ? p.crazyLevel : 0;
  const themes = themesOf(city, seed, level);
  return {
    city, themes, bosses: themes.slice(0, 2).map((t) => BOSS_OF[t]), level, seed,
    upgrades: { ...p.upgrades }, pet: p.pet, help: p.help, shells: p.shells ?? 2, puzzles: { ...p.puzzles }, first: !p.won.length,
  };
}

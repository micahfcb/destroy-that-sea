/** Lays out a whole swim before it starts: patterns in a rhythm of tension, rest and treasure. */
import { SIGHT, type Kind, type PlainCity, type PuzzleLevels } from "../contract.ts";
import { boat, whale } from "./animals/big.ts";
import { hunt, straight } from "./animals/fish.ts";
import { shark } from "./animals/shark.ts";
import { CITIES, HAZARDS } from "./cities/index.ts";
import type { CityRules, Group, Pattern, PlaceMore, Placer, Stretch } from "./cities/types.ts";
import { between, clamp, lerp, random, type Rng } from "./maths.ts";
import { COMMON } from "./patterns.ts";
import { layKeys, layLights, laySum, type Lay } from "./riddleLay.ts";
import { RIDDLE_MOVER } from "./riddles.ts";
import { CLAM_BEHIND, clamMover, SHELL_FAR, notesOf, shellMover, songWay, tuneFor } from "./song.ts";
import { HELP } from "./rules.ts";
import { courseRoom, recoveryGaps } from "./courseHelp.ts";
import type { Mover, Placement } from "./state.ts";

/** Where the first zone ends and where the deep begins, as shares of the way. */
const ZONES = { open: 0.2, deep: 0.5 };
/** Sharks show up this many metres of swimming before their charge arrives: come near, circle, aim, charge. */
const SHARK_LEAD = 74;
const SHARK_FAR = 62;
/** Coins only show the way. Skill brings the money, so there are fewer than a pattern asks for. */
const COINS = 0.6;
/** In some long lines a puff takes the place of a coin: look before you follow, or shoot it from afar.
 * Not in the first `after` metres, where a new city shows its new things. */
const GUARD = { long: 24, from: 0.2, often: 0.9, after: 150 };
const ALONE: ReadonlySet<Group> = new Set(["shark", "song", "fork", "chain", "riddle"]);
/** Calm water before the boss. */
const BOSS_ROOM = 34;
const STRETCH = 170;
/** Lone hunters: from this share of the way on, this many metres apart when easy and when hard,
 * and fewer by `rest` around treasure. */
const COMPANY = { from: 0.24, far: 61, near: 34, rest: 2 };
const BEACH_RETURN = { from: 0.2, far: 44, near: 22, rest: 2 };
/** Hunters are seen long before they arrive, so the water behind these stays free too. */
const FREE_AFTER: Partial<Record<Group, number>> = { song: 25, shark: 25 };
/** Lone rocks at the edges between two patterns, so that nobody can park there. */
const RIM = { from: 0.12, x: 7.7, hx: 1, hz: 1.3, often: 0.34, first: 0.18 };

const still: Mover = { step() {} };
const SIZE: Record<Exclude<Kind, "hazard">, readonly [number, number, number]> = {
  fish: [0.55, 0.6, 0.9], shark: [0.95, 0.95, 2.6], whale: [3, 2.6, 8], boat: [1.7, 1.5, 4.5],
  coin: [0.4, 0.4, 0.15], chest: [0.8, 0.65, 0.6], heart: [0.5, 0.5, 0.3], shell: [0.75, 0.75, 0.5], clam: [2, 1.1, 1.6],
  token: [0.65, 0.65, 0.35], gate: [1.3, 1.3, 0.5],
};
const MOVER = { fish: straight, shark, whale, boat, coin: still, chest: still, heart: still, hazard: still, shell: shellMover, clam: clamMover, token: still, gate: still };
const BIG_CHEST = { b: 1, hx: 1.4, hy: 1.15, hz: 1.05 };
const DOOR = { hx: 2.4, hy: 4.6 };

type Pen = { out: Placement[]; rng: Rng; speed: number; city: CityRules; start: number } & Lying;
/** side: 1, or -1 for a mirrored pattern. back: its song wants the reverse order. */
type Lying = { side: number; shells: number; puzzles: PuzzleLevels; back: boolean };
const PLAIN: Lying = { side: 1, shells: 2, puzzles: {}, back: false };

function put(pen: Pen, kind: Kind, z: number, x: number, y: number, more: PlaceMore = {}): Placement {
  const { city, rng, speed, side } = pen;
  const skins = city.skins[kind];
  // Whatever hunts is a tang, in every sea, so that its rule can be learned.
  const skin = more.skin ?? (more.mover === hunt ? "tang" : skins ? skins[Math.floor(random(rng) * skins.length)] : kind);
  const size = kind === "hazard" ? HAZARDS[skin].size : SIZE[kind];
  const vz = more.vz ?? 0;
  const vx = (more.vx ?? 0) * side;
  const meet = pen.start + z;
  // It appears at the edge of sight and reaches the swimmer at `meet`.
  const at = Math.max(0, meet - SIGHT / (1 - vz / speed));
  const time = (meet - at) / speed;
  const p: Placement = {
    at, kind, skin,
    x: x * side - vx * time, y: y - (more.vy ?? 0) * time, z: meet - vz * time,
    vx, vy: more.vy ?? 0, vz,
    hx: more.hx ?? size[0], hy: more.hy ?? size[1], hz: more.hz ?? size[2],
    yaw: (more.yaw ?? 0) * side,
    a: (more.a ?? 0) * (kind === "hazard" && HAZARDS[skin].aIsX ? side : 1), b: more.b ?? 0,
    mover: more.mover ?? MOVER[kind],
    amp: more.amp ?? 0, freq: more.freq ?? 0, phase: more.phase ?? 0,
    quiet: more.quiet ?? false,
  };
  pen.out.push(p);
  return p;
}

function placer(pen: Pen, d: number): Placer {
  const lay: Lay = {
    put: (kind, z, x, y, more) => put(pen, kind, z, x, y, { mover: RIDDLE_MOVER[more.skin!], ...(more.skin === "door" ? DOOR : {}), ...more }),
    rng: pen.rng, speed: pen.speed, start: pen.start,
    level: (name) => clamp(Math.round(pen.puzzles[name] ?? 1), 1, 3),
  };
  return {
    d,
    rng: pen.rng,
    r: (from, to) => between(pen.rng, from, to),
    fish: (z, x, y, more) => { put(pen, "fish", z, x, y, more); },
    shark(z, more) {
      const p = put(pen, "shark", z, 0, more?.a ?? -4.5, { phase: 1, freq: lerp(2.6, 1.7, d), ...more });
      // A shark keeps its own time, so it is placed by its start and not by its meeting.
      p.at = Math.max(0, pen.start + z - SHARK_LEAD);
      p.z = p.at + SHARK_FAR;
      p.phase *= pen.side;
      p.x = p.phase * 7;
      p.a = 0;
    },
    whale: (z, x, y, more) => { put(pen, "whale", z, x, y, { vz: -2.5, amp: 0.8, freq: 0.7, ...more }); },
    boat: (z, x, more) => { put(pen, "boat", z, x, 0, more); },
    hazard: (skin, z, x, y, more) => {
      const p = put(pen, "hazard", z, x, y, { ...more, skin });
      const step = HAZARDS[skin].step;
      if (step && !more?.mover) p.mover = moverOf(skin, step);
    },
    coin: (z, x, y) => { put(pen, "coin", z, x, y, { skin: "coin" }); },
    coins(asked, from, to, x, y) {
      const count = Math.max(3, Math.round(asked * COINS));
      const guard = to - from >= GUARD.long && d > GUARD.from && pen.start > GUARD.after && random(pen.rng) < GUARD.often ? Math.floor(count / 2) : -1;
      for (let i = 0; i < count; i++) {
        const t = count > 1 ? i / (count - 1) : 0;
        const z = lerp(from, to, t), cx = clamp(x(t), -7.5, 7.5), cy = clamp(y(t), -9.6, -0.8);
        if (i === guard) put(pen, "fish", z, cx, cy, { skin: "puff", vz: -0.5 });
        else put(pen, "coin", z, cx, cy, { skin: "coin" });
      }
    },
    chest: (z, x, big) => { put(pen, "chest", z, x, big ? -8.95 : -9.5, { skin: "chest", ...(big ? BIG_CHEST : {}) }); },
    heart: (z, x, y) => { put(pen, "heart", z, x, y, { skin: "heart" }); },
    song(z) {
      const count = pen.shells, tune = tuneFor(pen.rng, count);
      const at = Math.max(0, pen.start + z - songWay(tune.length, pen.speed));
      // Two shells stand nearer together, so that both stay in the picture.
      const wide = count > 2 ? 5.2 : 3.4;
      const clam = put(pen, "clam", z, 0, -9.2, { skin: "clam", b: tune.length, amp: count });
      clam.at = at;
      clam.z = at + SHELL_FAR + CLAM_BEHIND;
      clam.back = pen.back;
      for (let i = 0; i < count; i++) {
        const shell = put(pen, "shell", z, -wide + (2 * wide * i) / (count - 1), i % 2 ? -4.6 : -3.4, { skin: "shell", a: i, phase: notesOf(tune, i) });
        // Tones rise from left to right, so a mirrored sea must not turn them around.
        shell.x = Math.abs(shell.x) * (i * 2 < count - 1 ? -1 : 1);
        shell.at = at;
        shell.z = at + SHELL_FAR;
        shell.back = pen.back;
      }
    },
    keys: (z, after) => layKeys(lay, z, after),
    lights: (z) => layLights(lay, z),
    sum: (z) => laySum(lay, z),
  };
}

const movers = new Map<string, Mover>();
function moverOf(skin: string, step: Mover["step"]): Mover {
  let mover = movers.get(skin);
  if (!mover) movers.set(skin, (mover = { step }));
  return mover;
}

/** The themes of a mixed sea take turns. A plain city is one long stretch. */
export function stretchesFor(themes: readonly PlainCity[], length: number): Stretch[] {
  if (themes.length < 2) return [{ from: 0, to: Infinity, theme: themes[0] ?? "beach" }];
  const count = Math.max(themes.length, Math.round(length / STRETCH));
  return Array.from({ length: count }, (_, i) => ({
    from: (i * length) / count, to: i === count - 1 ? Infinity : ((i + 1) * length) / count, theme: themes[i % themes.length],
  }));
}

/** From the city, the shared patterns, and in a mixed sea those of the mix. */
function choose(rng: Rng, plan: Plan, city: CityRules, group: Group, along: number, recent: string[]): Pattern | null {
  const fits = (p: Pattern) => p.group === group && along >= (p.from ?? 0) && along <= (p.to ?? 1) && !city.without?.includes(p.id);
  const all = [...city.patterns, ...COMMON, ...(city === plan.city ? [] : plan.city.patterns)].filter(fits);
  const fresh = all.filter((p) => !recent.includes(p.id)), pool = fresh.length ? fresh : all;
  if (!pool.length) return null;
  let pick = random(rng) * pool.reduce((sum, p) => sum + (p.weight ?? 1), 0);
  for (const p of pool) if ((pick -= p.weight ?? 1) <= 0) return p;
  return pool[pool.length - 1];
}

export type Plan = {
  city: CityRules; stretches: readonly Stretch[]; length: number; speed: number; seed: number; help: number; level: number; shells: number; puzzles?: PuzzleLevels; first?: boolean;
};

export type SceneOnCourse = { id: string; group: Group; alone: boolean; choice?: string; from: number; length: number };
export type Laid = { placements: Placement[]; order: SceneOnCourse[]; openingEnd: number };

/** The sea before the first win: easier, with fewer hunters and more metres between two patterns. */
const FIRST = { hard: -0.48, company: 3.2, room: 15 };

/** Difficulty from 0 to 1 at a place on the way. */
const hardAt = (plan: Plan, along: number): number =>
  clamp(0.13 + 0.8 * along + plan.help * (plan.help < 0 ? HELP.easier : HELP.harder) + plan.city.hard + 0.06 * plan.level + (plan.first ? FIRST.hard : 0), 0, 1);

export function placePattern(pattern: Pattern, city: CityRules, start: number, d: number, rng: Rng, speed: number, how: Partial<Lying> = {}): Placement[] {
  const pen: Pen = { out: [], rng, speed, city, start, ...PLAIN, ...how };
  pattern.place(placer(pen, d));
  return pen.out;
}

const quietTo = (o: Laid["order"][number]): number => o.from + o.length + (FREE_AFTER[o.group] ?? (ALONE.has(o.group) ? 0 : 10));

/** Lone hunters between and inside the patterns, more and more of them, so that no lane stays safe for long.
 * Sharks, songs, forks and shoals get their scene for themselves,
 * and treasure stays a time to breathe. */
function addCompany(plan: Plan, out: Placement[], order: Laid["order"], rng: Rng, end: number): void {
  const pen: Pen = { out, rng, speed: plan.speed, city: plan.city, start: 0, ...PLAIN };
  // A return to the beach offers more practice with the small hunters between its familiar scenes.
  const spacing = !plan.first && plan.stretches.every((s) => s.theme === "beach") ? BEACH_RETURN : COMPANY;
  for (let z = plan.length * spacing.from; z < end;) {
    // A place that asks for exact moves is quiet to its very end, and some a little longer.
    const scene = order.find((o) => o.alone && z >= o.from && z < quietTo(o));
    if (scene) {
      z = quietTo(scene);
      continue;
    }
    const here = order.find((o) => z >= o.from && z < o.from + o.length);
    const d = hardAt(plan, z / plan.length);
    const theme = plan.stretches.find((s) => z < s.to)?.theme;
    pen.city = (theme && CITIES[theme]) || plan.city;
    const fast = lerp(-3.5, -9, d);
    placer(pen, d).fish(z, between(rng, -6, 6), between(rng, -8, -1.5), { vz: fast, mover: hunt, amp: lerp(1.6, 3.4, d) });
    z += lerp(spacing.far, spacing.near, d) * between(rng, 0.7, 1.3) * (here?.group === "treasure" ? spacing.rest : 1) * (plan.first ? FIRST.company : 1);
  }
}

/** Rocks at the edges, on both sides in turn. */
function addRims(plan: Plan, out: Placement[], order: Laid["order"], rng: Rng, help: number): void {
  const place = placer({ out, rng, speed: plan.speed, city: plan.city, start: 0, ...PLAIN }, 0);
  let side = random(rng) < 0.5 ? -1 : 1;
  for (const [i, o] of order.entries()) {
    const free = (order[i + 1]?.from ?? plan.length) - o.from - o.length;
    if (o.from < plan.length * RIM.from || free < 10 || random(rng) > (plan.first ? RIM.first : RIM.often * (1 - help * 0.8))) continue;
    place.hazard("ridge", o.from + o.length + free / 2, side * RIM.x, -5, { hx: RIM.hx, hz: RIM.hz, quiet: true });
    side = -side;
  }
}

/** Another order for every seed. Neighbours change places, so nothing important falls off the end, and forks keep their beat. */
function shuffled(list: readonly Group[], rng: Rng): Group[] {
  const out = [...list];
  const free = out.flatMap((group, i) => (group === "fork" ? [] : [i]));
  for (let i = 0; i + 1 < free.length; i++) {
    if (random(rng) < 0.5) continue;
    [out[free[i]], out[free[i + 1]]] = [out[free[i + 1]], out[free[i]]];
    i++;
  }
  return out;
}

/** What every sea must have when its city plans it, the longest way between two forks, and the longest way with nothing to decide. */
const MUST: readonly Group[] = ["song", "shark", "whale", "boat", "riddle", "chain"];
const FORK_EVERY = 33 * 11;
const CHOICE_EVERY = 14.5 * 11;
/** From here on the swimmer waits for the first decision. */
const CHOICE_FROM = 84;
const TRIES = 30;
/** A heart to dive for comes after these parts of the way, so that a bad start is no lost swim. Who has all hearts finds a coin. */
const GIFTS = [0.33, 0.62];
const SMALL: ReadonlySet<Group> = new Set(["treasure", "fish", "hazard"]);
const GIFT = COMMON.find((p) => p.id === "heartGift")!;

function isComplete(plan: Plan, order: Laid["order"]): boolean {
  const planned = [...plan.city.rhythm.open, ...plan.city.rhythm.deep];
  if (plan.stretches.length > 1) {
    // Mixed seas are the riddle seas: at least two different ones, none twice, and a second song.
    const riddles = order.filter((o) => o.group === "riddle").map((o) => o.id);
    if (riddles.length < 2 || new Set(riddles).size < riddles.length || order.filter((o) => o.group === "song").length < 2) return false;
  }
  if (MUST.some((group) => planned.includes(group) && !order.some((o) => o.group === group && o.from > plan.length * ZONES.open))) return false;
  let fork = 0, choice = CHOICE_FROM;
  for (const o of order) {
    if (o.group === "fork") {
      if (fork && o.from - fork > FORK_EVERY) return false;
      fork = o.from;
    }
    if (!o.choice) continue;
    if (o.from - choice > CHOICE_EVERY) return false;
    choice = o.from + o.length;
  }
  return true;
}

/** Lays seas from the same seed until one has everything. */
export function layCourse(plan: Plan): Laid {
  const rng: Rng = { s: plan.seed | 0 };
  let laid = layOnce(plan, rng);
  for (let i = 1; i < TRIES && !isComplete(plan, laid.order); i++) laid = layOnce(plan, rng);
  return laid;
}

function layOnce(plan: Plan, rng: Rng): Laid {
  const placements: Placement[] = [];
  const order: Laid["order"] = [];
  const end = plan.length - BOSS_ROOM;
  const recent: string[] = [];
  let z = 30;
  const mixed = plan.stretches.length > 1;
  let songs = 0, gifts = 0;
  const giftAt = plan.first && plan.city.id === "beach" ? GIFTS : plan.city.gifts ?? GIFTS;
  /** The first song of a mixed sea is as known, later ones want the reverse order. Higher levels leave it open. */
  const turned = (): boolean => mixed && (plan.level >= 2 ? random(rng) < 0.6 : songs++ > 0);
  const add = (pattern: Pattern, city: CityRules, side: number): void => {
    placements.push(...placePattern(pattern, city, z, hardAt(plan, z / plan.length), rng, plan.speed, { side, shells: plan.shells, puzzles: plan.puzzles ?? {}, back: pattern.group === "song" && turned() }));
    order.push({ id: pattern.id, group: pattern.group, alone: pattern.alone ?? ALONE.has(pattern.group), choice: pattern.choice, from: z, length: pattern.length });
    z += pattern.length;
  };
  for (const pattern of plan.city.opening ?? []) {
    add(pattern, plan.city, 1);
    z += 6;
  }
  const openingEnd = z;
  const turn = { shallow: 0, open: 0, deep: 0 };
  const { rhythm } = plan.city;
  const groups = { shallow: shuffled(rhythm.shallow, rng), open: shuffled(rhythm.open, rng), deep: shuffled(rhythm.deep, rng) };
  while (z < end) {
    const along = z / plan.length;
    const zone = along < ZONES.open ? "shallow" : along < ZONES.deep ? "open" : "deep";
    const theme = plan.stretches.find((s) => z < s.to)?.theme ?? plan.city.id;
    const city = CITIES[theme] ?? plan.city;
    const list = groups[zone];
    const group = list[turn[zone]++ % list.length];
    // It takes the turn of a small piece, so that forks and scenes keep their beat.
    const due = SMALL.has(group) && along > giftAt[gifts];
    if (due) gifts++;
    const pattern = due ? GIFT : choose(rng, plan, city, group, along, recent);
    if (!pattern) continue;
    if (z + pattern.length > end) break;
    add(pattern, city, random(rng) < 0.5 ? -1 : 1);
    recent.push(pattern.id);
    if (recent.length > (mixed ? 10 : 4)) recent.shift();
    z += lerp(17, 11, hardAt(plan, along)) + (plan.first ? FIRST.room : 0);
  }
  const help = plan.stretches.length > 1 || plan.city.id !== "beach" ? clamp(-plan.help, 0, 1) : 0;
  addRims(plan, placements, order, rng, help);
  addCompany(plan, placements, order, rng, end);
  if (help > 0) {
    courseRoom(placements, order, plan.speed, end, help);
    const place = placer({ out: placements, rng, speed: plan.speed, city: plan.city, start: 0, ...PLAIN }, 0);
    for (const { x, y, z } of recoveryGaps(order, placements, plan.length, help)) place.heart(z, x, y);
  }
  // The last metres before the boss are never empty: a line of coins leads on.
  const long = plan.length - 12 - z;
  if (long > 8) {
    const pen: Pen = { out: placements, rng, speed: plan.speed, city: plan.city, start: z, ...PLAIN };
    placer(pen, 0).coins(Math.round(long / 4), 0, long, (t) => 3 * Math.sin(t * 5), () => -4);
  }
  placements.sort((a, b) => a.at - b.at);
  return { placements, order, openingEnd };
}

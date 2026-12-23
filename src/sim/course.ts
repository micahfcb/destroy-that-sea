/** Lays out a whole swim before it starts: patterns in a rhythm of tension, rest and treasure. */
import { SIGHT, type Kind, type PlainCity, type PuzzleLevels } from "../contract.ts";
import { boat, whale } from "./animals/big.ts";
import { hunt, straight } from "./animals/fish.ts";
import { shark } from "./animals/shark.ts";
import { CITIES, HAZARDS } from "./cities/index.ts";
import type { CityRules, Group, Pattern, PlaceMore, Placer, Stretch } from "./cities/types.ts";
import { between, clamp, lerp, random, shuffle, type Rng } from "./maths.ts";
import { COMMON } from "./patterns.ts";
import { layKeys, layLights, laySum, type Lay } from "./riddleLay.ts";
import { RIDDLE_MOVER } from "./riddles.ts";
import { CLAM_BEHIND, clamMover, SHELL_FAR, shellMover, songWay } from "./song.ts";
import { HELP } from "./rules.ts";
import type { Mover, Placement } from "./state.ts";

/** Where the first zone ends and where the deep begins, as shares of the way. */
export const ZONES = { open: 0.2, deep: 0.5 };
/** Sharks show up this many metres of swimming before their charge arrives: come near, circle, aim, charge. */
const SHARK_LEAD = 74;
const SHARK_FAR = 62;
/** Coins only show the way. Skill brings the money, so there are fewer than a pattern asks for. */
const COINS = 0.6;
const ALONE: ReadonlySet<Group> = new Set(["shark", "song", "fork", "chain", "riddle"]);
/** Calm water before the boss. */
const BOSS_ROOM = 34;
const STRETCH = 170;
/** Lone hunters: from this share of the way on, this many metres apart when easy and when hard,
 * and fewer by `rest` around treasure. */
const COMPANY = { from: 0.2, far: 36, near: 10, rest: 2 };
/** Before the first win: hunters this many times as far apart, and this many metres more between two patterns. */
const FIRST = { hunters: 2, gap: 8 };

const still: Mover = { step() {} };
const SIZE: Record<Exclude<Kind, "hazard">, readonly [number, number, number]> = {
  fish: [0.55, 0.6, 0.9], shark: [0.95, 0.95, 2.6], whale: [3, 2.6, 8], boat: [1.7, 1.5, 4.5],
  coin: [0.4, 0.4, 0.15], chest: [0.8, 0.65, 0.6], heart: [0.5, 0.5, 0.3], shell: [0.75, 0.75, 0.5], clam: [2, 1.1, 1.6],
  token: [0.65, 0.65, 0.35], gate: [1.3, 1.3, 0.5],
};
const MOVER = { fish: straight, shark, whale, boat, coin: still, chest: still, heart: still, hazard: still, shell: shellMover, clam: clamMover, token: still, gate: still };
const DOOR = { hx: 2.4, hy: 4.6 };

type Pen = { out: Placement[]; rng: Rng; speed: number; city: CityRules; start: number; side: number; shells: number; puzzles: PuzzleLevels };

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
      for (let i = 0; i < count; i++) {
        const t = count > 1 ? i / (count - 1) : 0;
        put(pen, "coin", lerp(from, to, t), clamp(x(t), -7.5, 7.5), clamp(y(t), -9.6, -0.8), { skin: "coin" });
      }
    },
    chest: (z, x) => { put(pen, "chest", z, x, -9.5, { skin: "chest" }); },
    heart: (z, x, y) => { put(pen, "heart", z, x, y, { skin: "heart" }); },
    song(z) {
      const count = pen.shells;
      const at = Math.max(0, pen.start + z - songWay(count, pen.speed));
      const order = shuffle(pen.rng, Array.from({ length: count }, (_, i) => i));
      const clam = put(pen, "clam", z, 0, -9.2, { skin: "clam", b: count });
      clam.at = at;
      clam.z = at + SHELL_FAR + CLAM_BEHIND;
      for (let i = 0; i < count; i++) {
        const shell = put(pen, "shell", z, -5.2 + (10.4 * i) / (count - 1), i % 2 ? -4.6 : -3.4, { skin: "shell", a: i, phase: order[i] });
        // Tones rise from left to right, so a mirrored sea must not turn them around.
        shell.x = Math.abs(shell.x) * (i * 2 < count - 1 ? -1 : 1);
        shell.at = at;
        shell.z = at + SHELL_FAR;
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

function choose(rng: Rng, city: CityRules, group: Group, along: number, recent: string[]): Pattern | null {
  const fits = (p: Pattern) => p.group === group && along >= (p.from ?? 0) && along <= (p.to ?? 1) && !city.without?.includes(p.id);
  let pool = [...city.patterns, ...COMMON].filter((p) => fits(p) && !recent.includes(p.id));
  if (!pool.length) pool = [...city.patterns, ...COMMON].filter(fits);
  if (!pool.length) return null;
  let pick = random(rng) * pool.reduce((sum, p) => sum + (p.weight ?? 1), 0);
  for (const p of pool) if ((pick -= p.weight ?? 1) <= 0) return p;
  return pool[pool.length - 1];
}

/** Quiet help: it floats in the calm water between two patterns. */
const SPARE_HEART: Pattern = { id: "spareHeart", group: "treasure", length: 0, place: (p) => p.heart(6, 0, -4.5) };

export type Plan = {
  city: CityRules; stretches: readonly Stretch[]; length: number; speed: number; seed: number; help: number; first?: boolean; level: number; shells: number; puzzles?: PuzzleLevels;
};

export type Laid = { placements: Placement[]; order: { id: string; group: Group; alone: boolean; choice?: string; from: number; length: number }[] };

/** Difficulty from 0 to 1 at a place on the way. */
const hardAt = (plan: Plan, along: number): number =>
  clamp(0.13 + 0.8 * along + plan.help * (plan.help < 0 ? HELP.easier : HELP.harder) + plan.city.hard + 0.06 * plan.level, 0, 1);

export function placePattern(pattern: Pattern, city: CityRules, start: number, d: number, rng: Rng, speed: number, side = 1, shells = 2, puzzles: PuzzleLevels = {}): Placement[] {
  const pen: Pen = { out: [], rng, speed, city, start, side, shells, puzzles };
  pattern.place(placer(pen, d));
  return pen.out;
}

/** Lone hunters between and inside the patterns, more and more of them, so that no lane stays safe for long.
 * Sharks, songs, forks and shoals get their scene for themselves,
 * and treasure stays a time to breathe. */
function addCompany(plan: Plan, out: Placement[], order: Laid["order"], rng: Rng, end: number): void {
  const pen: Pen = { out, rng, speed: plan.speed, city: plan.city, start: 0, side: 1, shells: 0, puzzles: {} };
  for (let z = plan.length * COMPANY.from; z < end;) {
    const here = order.find((o) => z >= o.from && z < o.from + o.length);
    if (here?.alone) {
      // A place that asks for exact moves is quiet to its very end.
      z = here.from + here.length + (ALONE.has(here.group) ? 0 : 10);
      continue;
    }
    const d = hardAt(plan, z / plan.length);
    const theme = plan.stretches.find((s) => z < s.to)?.theme;
    pen.city = (theme && CITIES[theme]) || plan.city;
    const fast = lerp(-3.5, -9, d);
    placer(pen, d).fish(z, between(rng, -6, 6), between(rng, -8, -1.5), { vz: fast, mover: hunt, amp: lerp(1.6, 3.4, d) });
    z += lerp(COMPANY.far, COMPANY.near, d) * between(rng, 0.7, 1.3) * (here?.group === "treasure" ? COMPANY.rest : 1) * (plan.first ? FIRST.hunters : 1);
  }
}

export function layCourse(plan: Plan): Laid {
  const rng: Rng = { s: plan.seed | 0 };
  const placements: Placement[] = [];
  const order: Laid["order"] = [];
  const end = plan.length - BOSS_ROOM;
  const recent: string[] = [];
  let z = 30;
  const add = (pattern: Pattern, city: CityRules, side: number): void => {
    placements.push(...placePattern(pattern, city, z, hardAt(plan, z / plan.length), rng, plan.speed, side, plan.shells, plan.puzzles));
    order.push({ id: pattern.id, group: pattern.group, alone: pattern.alone ?? ALONE.has(pattern.group), choice: pattern.choice, from: z, length: pattern.length });
    z += pattern.length;
  };
  for (const pattern of plan.city.opening ?? []) {
    add(pattern, plan.city, 1);
    z += 6;
  }
  const hearts = plan.help <= HELP.heartFrom ? [...HELP.heartsAt] : [];
  const turn = { shallow: 0, open: 0, deep: 0 };
  while (z < end) {
    const along = z / plan.length;
    const zone = along < ZONES.open ? "shallow" : along < ZONES.deep ? "open" : "deep";
    const theme = plan.stretches.find((s) => z < s.to)?.theme ?? plan.city.id;
    const city = CITIES[theme] ?? plan.city;
    const list = city.rhythm[zone];
    const pattern = choose(rng, city, list[turn[zone]++ % list.length], along, recent);
    if (!pattern) continue;
    if (z + pattern.length > end) break;
    add(pattern, city, random(rng) < 0.5 ? -1 : 1);
    recent.push(pattern.id);
    if (recent.length > 4) recent.shift();
    if (z >= hearts[0] * plan.length) {
      hearts.shift();
      placements.push(...placePattern(SPARE_HEART, city, z, 0, rng, plan.speed));
    }
    z += lerp(17, 11, hardAt(plan, along)) + (plan.first ? FIRST.gap : 0);
  }
  addCompany(plan, placements, order, rng, end);
  // The last metres before the boss are never empty: a line of coins leads on.
  const long = plan.length - 12 - z;
  if (long > 8) {
    const pen: Pen = { out: placements, rng, speed: plan.speed, city: plan.city, start: z, side: 1, shells: 0, puzzles: {} };
    placer(pen, 0).coins(Math.round(long / 4), 0, long, (t) => 3 * Math.sin(t * 5), () => -4);
  }
  placements.sort((a, b) => a.at - b.at);
  return { placements, order };
}

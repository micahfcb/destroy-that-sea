/**
 * The eyes of a scripted player. It gets pictures from a moment ago, only of what is near enough to see,
 * and it misses some things until they are close. Nothing else of the rules reaches the player.
 */
import { STEP, type Boss, type BossId, type BossPart, type Swim } from "../../contract.ts";
import { HAZARDS } from "../cities/index.ts";
import { random, type Rng } from "../maths.ts";
import type { Critter, Sea } from "../state.ts";
import { blank, isPuzzle, isTreasure } from "../things.ts";

/** saved: a trapped animal that waits for the others of its chain. */
export type Seen = Critter & { danger: boolean; noticed: boolean; saved: boolean };
export type Picture = {
  time: number;
  demo: boolean;
  meZ: number;
  things: Seen[];
  count: number;
  /** open, mx, my, mz: a part that takes bubbles now, and its place. r: the hard body. */
  boss: { on: boolean; id: BossId; stage: number; actAt: number; hurtT: number; actT: number; actLong: number; parts: BossPart[]; data: number[]; x: number; y: number; z: number; vx: number; vy: number; vz: number; r: number; tell: boolean; open: boolean; openings: { part: string; at: number }[]; mx: number; my: number; mz: number; act: string };
};

export const newPicture = (): Picture => ({
  time: -1, demo: false, meZ: 0, things: [], count: 0,
  boss: { on: false, id: "puffer", stage: 0, actAt: 0, hurtT: 99, actT: 0, actLong: 0, parts: [], data: [], x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, r: 0, tell: false, open: false, openings: [], mx: 0, my: 0, mz: 0, act: "" },
});

function next(p: Picture): Seen {
  let s = p.things[p.count];
  if (!s) p.things.push((s = { ...blank(), danger: false, noticed: true, saved: false }));
  p.count++;
  return s;
}

/** A thing in poor light or in a busy moment is overlooked at first. The same thing always, not at random each time. */
function overlooked(id: number, seed: number, chance: number): boolean {
  const rng: Rng = { s: Math.imul(id + 1, 0x9e3779b1) ^ seed };
  return random(rng) < chance;
}

/** How well a person judges where something is, always wrong by the same amount for the same thing. */
function misjudge(s: Seen, seed: number, blur: number): void {
  const rng: Rng = { s: Math.imul(s.id + 7, 0x85ebca6b) ^ seed };
  s.x += (random(rng) + random(rng) - 1) * blur * 2;
  s.y += (random(rng) + random(rng) - 1) * blur * 2;
}

export type Eyes = {
  /** Metres. */
  far: number;
  /** Chance to overlook a thing until it is close. */
  misses: number;
  /** Error in metres when judging a place. */
  blur: number;
  /** Knows that some lights bite. */
  knows: boolean;
  seed: number;
  openings?: Map<string, number>;
  boss?: BossId;
};

export function look(swim: Swim, p: Picture, eyes: Eyes): void {
  p.time = swim.time;
  p.demo = swim.phase === "bossIntro";
  p.meZ = swim.me.z;
  p.count = 0;
  const far = eyes.far - 8 * swim.gloom;
  for (const c of (swim as Sea).things) {
    const ahead = c.z - swim.me.z;
    // A puzzle sings and shines, so it is noticed from farther away.
    if (ahead > (isPuzzle(c.kind) ? 62 : far) || ahead < -9 || c.mood === "gone") continue;
    // A thing that already hit darts away or lies behind. Anyone can see that.
    if (c.spent) continue;
    const s = next(p);
    s.id = c.id; s.kind = c.kind; s.skin = c.skin;
    s.x = c.x; s.y = c.y; s.z = c.z; s.vx = c.vx; s.vy = c.vy; s.vz = c.vz;
    s.hx = c.hx; s.hy = c.hy; s.hz = c.hz; s.yaw = c.yaw; s.mood = c.mood; s.moodT = c.moodT; s.state = c.state; s.age = c.age; s.amp = c.amp; s.phase = c.phase; s.aimX = c.aimX; s.a = c.a; s.b = c.b; s.back = c.back;
    s.saved = false;
    s.danger = !isTreasure(c.kind) && !isPuzzle(c.kind) && c.mood !== "trapped"
      && !(c.kind === "hazard" && HAZARDS[c.skin].touch === "none");
    // A light in the dark looks like treasure until one knows better.
    if (c.skin === "angler" && c.a > 0) s.danger = eyes.knows;
    s.noticed = ahead < 9 || !overlooked(c.id, eyes.seed, eyes.misses);
    misjudge(s, eyes.seed, eyes.blur);
  }
  for (const b of swim.bubbles) {
    if (!b.foe || b.z < swim.me.z - 2) continue;
    const s = next(p);
    s.id = b.id; s.kind = "whale"; s.skin = b.skin ?? "";
    s.saved = false;
    s.x = b.x; s.y = b.y; s.z = b.z; s.vx = b.vx; s.vy = b.vy; s.vz = b.vz;
    s.hx = s.hy = s.hz = b.r; s.yaw = 0; s.mood = "attack"; s.age = b.age;
    s.danger = true;
    s.noticed = b.z - swim.me.z < 9 || !overlooked(b.id, eyes.seed, eyes.misses);
    misjudge(s, eyes.seed, eyes.blur);
  }
  lookAtBoss(swim.boss, p, eyes);
}

function lookAtBoss(boss: Boss | null, p: Picture, eyes: Eyes): void {
  const s = p.boss;
  s.on = !!boss;
  if (!boss) {
    eyes.openings?.clear();
    return;
  }
  s.x = boss.x; s.y = boss.y; s.z = boss.z;
  s.vx = boss.vx ?? 0; s.vy = boss.vy ?? 0; s.vz = boss.vz ?? 0;
  if (eyes.boss !== boss.id) eyes.openings?.clear();
  eyes.boss = boss.id;
  s.act = boss.act; s.id = boss.id; s.actAt = Math.round((p.time - boss.actT) / STEP); s.hurtT = boss.hurtT; s.stage = boss.stage; s.actT = boss.actT; s.actLong = boss.actLong;
  boss.data.forEach((v, i) => { s.data[i] = v; });
  s.parts.length = Math.min(s.parts.length, boss.parts.length);
  boss.parts.forEach((part, i) => { s.parts[i] = Object.assign(s.parts[i] ?? {}, part); });
  s.tell = boss.tell;
  s.open = false;
  s.openings.length = 0;
  s.r = 0;
  const starts = eyes.openings ??= new Map();
  for (const part of boss.parts) {
    const key = `${boss.id}/${part.name}`;
    if (part.state !== "open") {
      starts.delete(key);
      if (part.state === "shut") s.r = Math.max(s.r, part.r);
      continue;
    }
    const at = starts.get(key) ?? p.time;
    starts.set(key, at);
    s.openings.push({ part: part.name, at });
    if (s.open) continue;
    s.open = true;
    s.mx = boss.x + part.x; s.my = boss.y + part.y; s.mz = boss.z + part.z;
  }
}

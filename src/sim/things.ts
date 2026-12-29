/** Everything that floats in the sea: appearing, moving, touching, leaving. */
import { SIGHT, type Kind, type Swimmer } from "../contract.ts";
import { isHot, stepSpecies } from "./animals/species.ts";
import { meets, reachZ } from "./bodies.ts";
import { HAZARDS } from "./cities/index.ts";
import { ease, toward } from "./maths.ts";
import { push, shove } from "./motion.ts";
import { popSoon, stepTrapped, pop } from "./pops.ts";
import { BODY, gentle, GRAB, HEARTS, HELP, PAY, POP_REACH, routeGentle, SAFE, SHARK_NEED } from "./rules.ts";
import { touchGate, touchToken } from "./riddles.ts";
import { isOpen, pearl, popShell } from "./song.ts";
import { emit, isLive, type Critter, type Placement, type Sea } from "./state.ts";

const GONE_FOR = 0.35;
const BEHIND = 14;
const SHELL_REACH = 0.5;
/** Seconds before contact at which a thing warns. */
const WARN_AT: Partial<Record<Kind, number>> = { fish: 1.5, boat: 3, whale: 3.5, hazard: 1.6 };

const still = { step() {} };

export function blank(): Critter {
  return {
    id: 0, kind: "fish", skin: "", x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, hx: 1, hy: 1, hz: 1, yaw: 0, pitch: 0,
    mood: "calm", moodT: 0, need: Infinity, a: 0, b: 0, mover: still, age: 0, amp: 0, freq: 0, phase: 0,
    state: 0, stateT: 0, aimX: 0, aimY: 0, hidX: 0, hidY: 0, told: false, slow: 0, spent: false, passed: false, quiet: false, fuse: 0, back: false,
  };
}

/** The clam that a new shell belongs to. The course puts it down just before its shells. */
function newestClam(sea: Sea): number {
  let id = 0;
  for (const c of sea.things) if (c.kind === "clam") id = Math.max(id, c.id);
  return id;
}

export function spawn(sea: Sea, p: Placement): Critter {
  const c = sea.spareThings.pop() ?? blank();
  c.id = ++sea.ids;
  c.kind = p.kind; c.skin = p.skin;
  c.x = p.x; c.y = p.y; c.z = p.z;
  c.vx = p.vx; c.vy = p.vy; c.vz = p.vz;
  c.hx = p.hx; c.hy = p.hy; c.hz = p.hz;
  c.yaw = p.yaw; c.pitch = 0;
  c.mood = "calm"; c.moodT = 0;
  c.need = p.kind === "shark" ? Math.ceil(SHARK_NEED / sea.kit.power) : p.kind === "fish" ? 1 : Infinity;
  c.a = p.a; c.b = p.kind === "shark" ? c.need : p.kind === "shell" ? newestClam(sea) : p.b;
  c.mover = p.mover; c.age = 0;
  c.amp = p.amp; c.freq = p.freq; c.phase = p.phase;
  c.state = 0; c.stateT = 0; c.aimX = p.x; c.aimY = p.y; c.hidX = sea.me.x; c.hidY = sea.me.y; c.told = false; c.slow = 0;
  c.spent = false; c.passed = false; c.quiet = p.quiet; c.fuse = 0; c.back = p.back ?? false;
  if (p.kind === "heart" && sea.me.hearts >= HEARTS) {
    // Nobody needs a heart now, so the place gives a coin.
    c.kind = "coin"; c.skin = "coin"; c.hx = c.hy = c.hz = 0.4;
  }
  sea.things.push(c);
  return c;
}

/** Puts something into the sea now, for bosses. What is not given is zero. */
export function send(sea: Sea, kind: Kind, skin: string, more: Partial<Placement>): Critter {
  return spawn(sea, {
    at: 0, kind, skin, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, hx: 1, hy: 1, hz: 1, yaw: 0, a: 0, b: 0, mover: still, amp: 0, freq: 0, phase: 0, quiet: false, ...more,
  });
}

export function appear(sea: Sea): void {
  while (sea.next < sea.course.length && sea.course[sea.next].at <= sea.me.z) spawn(sea, sea.course[sea.next++]);
}

export function setMood(c: Critter, mood: Critter["mood"]): void {
  c.mood = mood;
  c.moodT = 0;
}

export function warn(sea: Sea, c: Critter): void {
  setMood(c, "warn");
  // Hot fish were announced from afar, see species.ts.
  if (!c.quiet && !isHot(c)) emit(sea, { type: "warn", id: c.id, kind: c.kind, skin: c.skin, x: c.x, y: c.y, z: c.z });
}

export const isTreasure = (kind: Kind): boolean => kind === "coin" || kind === "chest" || kind === "heart";
const isSong = (kind: Kind): boolean => kind === "shell" || kind === "clam";
/** Part of a puzzle: harmless, and bubbles fly through it unless it is a shell. */
export const isPuzzle = (kind: Kind): boolean => isSong(kind) || kind === "token" || kind === "gate";
/** Can it hurt or shove when touched? */
export const isDanger = (c: Critter): boolean =>
  !isTreasure(c.kind) && !isPuzzle(c.kind) && !c.spent && c.mood !== "trapped" && c.mood !== "gone"
  && !(c.kind === "hazard" && HAZARDS[c.skin]?.touch === "none");

/** Takes one heart, or uses what protects it. The one place where hearts are lost. False when the swimmer is safe. */
export function hurt(sea: Sea, by: Kind | "boss", skin: string, x: number, y: number, z: number): boolean {
  const { me } = sea;
  if (!isLive(sea) || me.safe > 0) return false;
  // A little more recovery time keeps two close obstacles from taking back-to-back hearts.
  const recovery = sea.setup.first && sea.setup.city === "beach" ? 0.85 : 0.95 * routeGentle(sea.setup);
  me.safe = SAFE + (sea.phase === "swim" ? recovery : 0);
  if (!sea.practice && sea.pet?.id === "puffer" && !sea.petUsed) {
    sea.petUsed = true;
    emit(sea, { type: "saved", by: sea.pet.id });
    return true;
  }
  if (!sea.practice) me.hearts -= 1;
  sea.dip = 1;
  emit(sea, { type: "hit", by, skin, x, y, z });
  sea.lastBy = by;
  sea.lastSkin = skin;
  return true;
}

function collect(sea: Sea, c: Critter): void {
  setMood(c, "gone");
  const { x, y, z } = c;
  if (c.kind === "heart") {
    sea.me.hearts = Math.min(HEARTS, sea.me.hearts + 1);
    emit(sea, { type: "heart", x, y, z });
    return;
  }
  const money = c.kind === "coin" ? PAY.coin : c.b > 0 ? PAY.bigChest : PAY.chest;
  sea.money += money;
  if (c.kind === "chest") sea.chests += 1;
  emit(sea, { type: c.kind as "coin" | "chest", x, y, z, money });
}

/** Treasure near the swimmer flies the last bit into the hand. */
function treasure(sea: Sea, c: Critter, dt: number): void {
  const { me } = sea;
  const reach = GRAB[c.kind as "coin" | "chest" | "heart"] + (sea.phase === "bossOut" ? 2.2 : 0)
    + (c.kind === "heart" && sea.phase === "swim" ? 0.85 * routeGentle(sea.setup) : 0);
  const dx = me.x - c.x, dy = me.y - c.y, dz = me.z - c.z;
  if (Math.abs(dz) > reach + 1.5) return;
  const away = Math.hypot(dx, dy);
  if (away < reach && Math.abs(dz) < 1) collect(sea, c);
  else if (away < reach + 0.6 && c.kind !== "chest") {
    const k = ease(9, dt);
    c.x += dx * k;
    c.y += dy * k;
  }
}

/** Shells pop at a touch. An open clam gives its pearl to whoever swims over it. */
function song(sea: Sea, c: Critter): void {
  const { me } = sea;
  if (c.spent || Math.abs(c.z - me.z) > 2.5) return;
  if (c.kind === "shell") {
    // Once for each time the swimmer comes by.
    const here = meets(c, me, SHELL_REACH);
    if (here && c.state === 0) popShell(sea, c);
    c.state = here ? 1 : 0;
  } else if (isOpen(c) && Math.hypot(c.x - me.x, c.y - me.y) < GRAB.clam) {
    c.spent = true;
    const money = pearl(c, sea.setup.city === "ice");
    sea.money += money;
    emit(sea, { type: "chest", x: c.x, y: c.y, z: c.z, money });
  }
}

/** A wall holds the swimmer back at its long sides. Only its front costs a heart, and it then shows a side. */
function wall(sea: Sea, c: Critter): void {
  const { me } = sea;
  const side = me.x < c.x ? -1 : 1;
  const edge = c.x + side * (c.hx + BODY.x);
  const front = me.z < c.z - c.hz + 1;
  if (front && c.state === 0 && Math.abs(me.x - c.x) < c.hx + BODY.x * 0.3 && hurt(sea, "hazard", c.skin, c.x, me.y, c.z - c.hz)) c.state = 1;
  me.x = toward(me.x, edge, 0.5);
  if ((sea.wantX - edge) * side < 0) sea.wantX = edge;
  if (me.vx * side < 0) me.vx = 0;
}

function bump(sea: Sea, c: Critter): void {
  const { me } = sea;
  const dx = me.x - c.x, dy = me.y - c.y;
  const far = Math.hypot(dx, dy) || 1;
  const strong = 3.2;
  shove(sea, (dx / far) * strong, (dy / far) * strong);
  c.vx -= (dx / far) * 3;
  c.spent = true;
  emit(sea, { type: "bounce", x: c.x, y: c.y, z: c.z, by: "swimmer" });
}

function danger(sea: Sea, c: Critter, dt: number): void {
  const { me } = sea;
  const ahead = c.z - me.z;
  const reach = reachZ(c) + BODY.z;
  if (c.kind === "hazard") {
    const rules = HAZARDS[c.skin];
    if (rules?.inside && isLive(sea) && Math.abs(ahead) < c.hz + BODY.z
      && Math.abs(c.x - me.x) < c.hx && Math.abs(c.y - me.y) < c.hy) rules.inside(c, sea, dt);
  }
  if (c.passed || c.spent || c.mood === "trapped") return;
  const until = (ahead - reach) / Math.max(1, me.speed - c.vz);
  const extra = sea.phase === "swim" ? 0.55 * routeGentle(sea.setup) : 0;
  const early = ((c.kind === "hazard" ? HAZARDS[c.skin]?.warnAt : undefined) ?? WARN_AT[c.kind] ?? 0) * (1 + HELP.signs * gentle(sea.setup) + extra);
  if (early && c.mood === "calm" && isDanger(c) && until < early && until > 0) warn(sea, c);
  if (Math.abs(ahead) < reach && isDanger(c) && isLive(sea) && meets(c, me)) touch(sea, c);
  if (ahead < -reach) {
    c.passed = true;
    if (isDanger(c) && isLive(sea) && me.safe <= 0 && isClose(c, me)) emit(sea, { type: "near", id: c.id, kind: c.kind });
  }
}

/** Was it a close miss, just after it passed? */
const isClose = (c: Critter, me: Swimmer): boolean =>
  c.kind !== "hazard" && Math.abs(c.x - me.x) < c.hx + 1.3 && Math.abs(c.y - me.y) < c.hy + 1.2;

function touch(sea: Sea, c: Critter): void {
  const kind = c.kind === "hazard" ? HAZARDS[c.skin]?.touch : "hurt";
  if (kind === "bounce") return bump(sea, c);
  if (kind === "wall") return wall(sea, c);
  if (kind === "stick") {
    sea.sticky = 0.5;
    return;
  }
  // One thing hurts at most once, however long the touch lasts.
  if (!hurt(sea, c.kind, c.skin, c.x, c.y, c.z)) return;
  c.spent = true;
  HAZARDS[c.skin]?.hit?.(c, sea);
  if (c.kind === "fish") c.vx += Math.sign(c.x - sea.me.x || 1) * 6;
}

/** A big body pushes water away, so the swimmer feels it before it can touch. */
export function pressure(sea: Sea, c: Critter, reach: number, strong: number, dt: number): void {
  const { me } = sea;
  if (!isLive(sea) || Math.abs(c.z - me.z) > c.hz + 2.5) return;
  const dx = (me.x - c.x) / (c.hx + reach), dy = (me.y - c.y) / (c.hy + reach);
  const near = Math.hypot(dx, dy);
  if (near >= 1 || near < 0.01) return;
  const force = (strong * (1 - near)) / near;
  push(sea, dx * force, dy * force, dt);
}

export function stepThings(sea: Sea, dt: number): void {
  const { things, me } = sea;
  let kept = 0;
  for (let i = 0; i < things.length; i++) {
    const c = things[i];
    c.age += dt;
    c.moodT += dt;
    c.stateT += dt;
    c.slow = Math.max(0, c.slow - dt / 1.2);
    if (c.mood === "gone") {
      if (c.moodT < GONE_FOR) things[kept++] = c;
      else sea.spareThings.push(c);
      continue;
    }
    if (c.mood === "trapped") stepTrapped(sea, c, dt);
    else {
      c.mover.step(c, sea, dt);
      stepSpecies(c, sea, dt);
    }
    c.x += c.vx * dt;
    c.y += c.vy * dt;
    c.z += c.vz * dt;
    if (c.z < me.z - BEHIND - c.hz || c.z > me.z + SIGHT + 40) {
      sea.spareThings.push(c);
      continue;
    }
    things[kept++] = c;
    if (sea.ghost) continue;
    if (isTreasure(c.kind)) treasure(sea, c, dt);
    else if (isSong(c.kind)) song(sea, c);
    else if (c.kind === "token") touchToken(sea, c);
    else if (c.kind === "gate") touchGate(sea, c);
    else if (c.mood === "trapped") {
      if (c.fuse > 0) popSoon(sea, c, dt);
      else if (Math.abs(c.z - me.z) < 5 && meets(c, me, POP_REACH)) pop(sea, c);
    } else danger(sea, c, dt);
  }
  things.length = kept;
}

/** Removes everything ahead at once, for the way to the boss and for a retry. */
export function clearDangers(sea: Sea): void {
  for (const c of sea.things) if (!isTreasure(c.kind)) c.spent = true;
}


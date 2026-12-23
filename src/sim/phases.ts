/** The parts of a swim: splash in, swim, boss, money shower, arrival, or lost. Also the light and the progress. */
import { SIGHT, SURFACE, type Phase } from "../contract.ts";
import { arrive, createFight, stepFight } from "./boss.ts";
import { between, clamp, lerp, smooth, toward } from "./maths.ts";
import { HEARTS, PAY, SAFE } from "./rules.ts";
import { emit, type Sea } from "./state.ts";
import { clearDangers, send } from "./things.ts";

const START_TIME = 2.2;
/** The jump from the beach: in the air for this long. */
const JUMP = 0.7;
const JUMP_FROM = 1.5;
const START_DEPTH = -2.5;
const ARRIVE_AFTER = 3.5;
const SHOWER = { from: 0.3, to: 3.6, every: 0.18, ahead: 34 };
/** Share of the progress bar for the way, then for the boss. The rest is the arrival. */
const WAY = 0.86;
const FIGHT = 0.08;

export function setPhase(sea: Sea, phase: Phase): void {
  sea.phase = phase;
  sea.phaseT = 0;
  emit(sea, { type: "phase", phase });
}

export function startPlace(sea: Sea): void {
  sea.me.y = JUMP_FROM;
  sea.wantY = START_DEPTH;
}

/** True while the swimmer is in the air and cannot steer yet. */
export function jump(sea: Sea, dt: number): boolean {
  if (sea.phase !== "start" || sea.phaseT >= JUMP) return false;
  const { me } = sea;
  const before = me.y;
  const t = sea.phaseT / JUMP;
  me.vy = 2.5 - 12 * t;
  me.y += me.vy * dt;
  me.x += (sea.wantX - me.x) * 0.1;
  if (before > 0 && me.y <= 0) emit(sea, { type: "splash" });
  return true;
}

export function startBoss(sea: Sea): void {
  clearDangers(sea);
  sea.fight = createFight(sea);
  setPhase(sea, "bossIntro");
  arrive(sea, sea.fight);
}

/** Money falls through the water ahead of the swimmer. */
function shower(sea: Sea, dt: number): void {
  if (sea.phaseT < SHOWER.from || sea.phaseT > SHOWER.to) return;
  sea.rain -= dt;
  if (sea.rain > 0) return;
  sea.rain = SHOWER.every;
  const seconds = SHOWER.ahead / sea.me.speed;
  const vy = -between(sea.rng, 0.6, 1.8);
  const x = clamp(sea.me.x + between(sea.rng, -4.5, 4.5), -7.5, 7.5);
  const y = clamp(sea.me.y + between(sea.rng, -2.5, 2.5), -9, -1) - vy * seconds;
  send(sea, "coin", "coin", { x, y, z: sea.me.z + SHOWER.ahead, vy, hx: 0.4, hy: 0.4, hz: 0.15 });
}

function loseHearts(sea: Sea): void {
  // Who has reached the boss never swims the sea again. The fight goes on in the stage that was reached.
  if (sea.phase === "boss" && sea.fight) {
    sea.retries = 0;
    sea.me.hearts = HEARTS;
    sea.me.safe = SAFE;
    sea.me.breath = 1;
    sea.me.winded = false;
    for (const shot of sea.bubbles) shot.age = Infinity;
    const old = sea.boss;
    setPhase(sea, "bossIntro");
    arrive(sea, sea.fight);
    // It swims back to its place instead of vanishing, unless it is behind the swimmer now.
    if (old && sea.boss && old.z > sea.me.z + 8) {
      sea.boss.x = old.x;
      sea.boss.y = old.y;
      sea.boss.z = old.z;
      sea.boss.data[0] = old.data[0];
    }
    return;
  }
  emit(sea, { type: "lost", by: sea.lastBy, skin: sea.lastSkin });
  setPhase(sea, "lost");
}

export function stepPhase(sea: Sea, dt: number): void {
  sea.phaseT += dt;
  const { me, fight, boss } = sea;
  if (me.hearts <= 0 && sea.phase !== "lost") return loseHearts(sea);
  const news = fight && boss ? stepFight(sea, fight, boss, dt) : "";
  switch (sea.phase) {
    case "start":
      if (sea.phaseT >= START_TIME) setPhase(sea, "swim");
      break;
    case "swim":
      if (me.z >= sea.length) startBoss(sea);
      break;
    case "bossIntro":
      if (news === "ready") setPhase(sea, "boss");
      break;
    case "boss":
      if (news === "beaten") {
        sea.money += PAY.boss;
        emit(sea, { type: "bossOut", boss: boss!.id });
        setPhase(sea, "bossOut");
      }
      break;
    case "bossOut":
      shower(sea, dt);
      if (news === "left") sea.boss = null;
      if (sea.phaseT > SHOWER.to + SHOWER.ahead / me.speed) {
        sea.fight = null;
        sea.boss = null;
        setPhase(sea, "arrival");
      }
      break;
    case "arrival":
      sea.wantX = toward(sea.wantX, 0, 4 * dt);
      sea.wantY = toward(sea.wantY, SURFACE, 4 * dt);
      if (!sea.arrived && sea.phaseT >= ARRIVE_AFTER) {
        sea.arrived = true;
        emit(sea, { type: "arrive", money: sea.money });
      }
      break;
  }
}

const gloomAt = (along: number): number => smooth(0.2, 0.68, along);

/** Light, progress and theme follow the way, so they never jump. */
export function lightAndPlace(sea: Sea, dt: number): void {
  const along = clamp(sea.me.z / sea.length, 0, 1);
  const lights = sea.phase === "arrival" ? 0.4 : gloomAt(along);
  sea.gloom = sea.phase === "arrival" ? toward(sea.gloom, lights, 0.16 * dt) : lights;
  const part = sea.phase === "swim" || sea.phase === "start" || sea.phase === "lost" ? along * WAY
    : sea.phase === "arrival" ? lerp(WAY + FIGHT, 1, clamp(sea.phaseT / ARRIVE_AFTER, 0, 1))
      : WAY + FIGHT * (sea.boss ? 1 - sea.boss.left : 1);
  sea.progress = Math.max(sea.progress, part);
  mixThemes(sea);
}

/** The next theme fades in over the last metres of a stretch. */
function mixThemes(sea: Sea): void {
  const { stretches } = sea;
  const z = sea.me.z + SIGHT * 0.25;
  let i = 0;
  while (i < stretches.length - 1 && z >= stretches[i].to) i++;
  const next = stretches[Math.min(i + 1, stretches.length - 1)];
  sea.theme = stretches[i].theme;
  sea.nextTheme = next.theme;
  sea.themeMix = next === stretches[i] ? 0 : smooth(stretches[i].to - 45, stretches[i].to, z);
}

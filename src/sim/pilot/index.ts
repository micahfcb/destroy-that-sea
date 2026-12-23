/**
 * Scripted players for tests, balance numbers and hands-free pictures. They use the same finger and button as a
 * person: a limited finger speed, a reaction time, an aim error, and only what can be seen (see sight.ts).
 */
import { FLOOR, HALF_WIDTH, STEP, SURFACE, type Swim, type SwimInput } from "../../contract.ts";
import { touches } from "../bodies.ts";
import { HAZARDS } from "../cities/index.ts";
import { clamp, random, type Rng } from "../maths.ts";
import { BODY } from "../rules.ts";
import { FOES, PLAIN, type Wish } from "./foes.ts";
import { listen, newPlan, planCost, think, type Plan } from "./plan.ts";
import { look, newPicture, type Eyes, type Picture, type Seen } from "./sight.ts";

/**
 * masher holds the button, drifts around and reacts to nothing. shooter and planner have the same hands as average:
 * the shooter shoots what is in front, the planner thinks first (plan.ts). strong has better hands and thinks too.
 * beginner acts late, cannot judge height, and taps almost all the time. tapper stays in the middle, taps and never dodges.
 */
export type Skill = "none" | "masher" | "tapper" | "beginner" | "weak" | "average" | "strong" | "shooter" | "planner";
type Player = Exclude<Skill, "none" | "masher" | "tapper">;

type Traits = {
  /** Seconds from seeing to acting. */
  delay: number;
  /** Seconds between two decisions. */
  think: number;
  /** Metres a second that the finger moves the swimmer. */
  finger: number;
  /** Spread of the aim in metres, and how many times as wide it is up and down. */
  miss: number; tall?: number;
  /** How far ahead in seconds it plans, how much room it leaves, how many things it overlooks. */
  plan: number; room: number; misses: number;
  /** Error when judging a place, and how many dangers it can keep in mind at once. */
  blur: number; minds: number;
  far: number;
  /** Wish for getting in line with an animal. */
  hunt: number;
  /** Shoots only when an animal is in line within this many metres. */
  line: number;
  /** Breath it keeps back for a shark. */
  keep: number;
  thinks: boolean;
  /** How often it does what the boss has taught, in a whole act. */
  learns: number;
  /** Taps all the time, except in this share of its thoughts. */
  taps?: number;
};

const AVERAGE: Traits = {
  delay: 0.33, think: 0.26, finger: 10, miss: 0.5, plan: 1.8, room: 0.3, misses: 0.09, blur: 0.45, minds: 3, far: 48, hunt: 3, line: 1.6, keep: 0.15, thinks: false, learns: 0.8,
};
const TRAITS: Record<Player, Traits> = {
  beginner: { delay: 0.8, think: 0.4, finger: 8, miss: 0.7, tall: 4.3, plan: 1.8, room: 0.3, misses: 0.4, blur: 0.5, minds: 2, far: 42, hunt: 1, line: 2.4, keep: 0, thinks: false, learns: 0.4, taps: 0.1 },
  weak: { delay: 0.38, think: 0.3, finger: 8.5, miss: 0.6, plan: 1.6, room: 0.25, misses: 0.12, blur: 0.5, minds: 3, far: 42, hunt: 1, line: 2.4, keep: 0, thinks: false, learns: 0.55 },
  average: AVERAGE,
  strong: { delay: 0.21, think: 0.12, finger: 17, miss: 0.2, plan: 2.6, room: 0.55, misses: 0.01, blur: 0.12, minds: 8, far: 55, hunt: 6, line: 1.2, keep: 0.35, thinks: true, learns: 0.98 },
  shooter: AVERAGE,
  planner: { ...AVERAGE, thinks: true },
};
const LOOK_EVERY = 3;
/** Enough for the longest delay. */
const PICTURES = 20;
const TAP_STEPS = 4;
/** Steps from one tap to the next of someone who taps steadily. */
const TAP_EVERY = 16;

type Mind = {
  skill: Skill; rng: Rng; eyes: Eyes;
  pictures: Picture[]; at: number; steps: number;
  wait: number;
  goalX: number; goalY: number;
  /** Where the finger thinks the swimmer is going. */
  handX: number; handY: number;
  plan: Plan;
  /** The boss act it decided about last, and whether it remembers the trick this time. */
  act: string; remembers: boolean; wish: Wish | null;
  shoot: boolean; tap: number;
  out: SwimInput;
};
const minds = new WeakMap<Swim, Mind>();

function mindOf(swim: Swim, skill: Skill, t: Traits): Mind {
  let m = minds.get(swim);
  if (!m || m.skill !== skill) {
    const seed = (swim.setup.seed * 7919 + skill.length * 104729) | 0;
    m = {
      skill, rng: { s: seed }, eyes: { far: t.far, misses: t.misses, blur: t.blur, knows: t.thinks, seed }, pictures: Array.from({ length: PICTURES }, newPicture),
      at: 0, steps: 0, wait: 0, goalX: swim.me.x, goalY: -2.5, handX: swim.me.x, handY: -2.5, shoot: false, tap: 0, plan: newPlan(), act: "", remembers: false, wish: null,
      out: { dx: 0, dy: 0, shoot: false },
    };
    minds.set(swim, m);
  }
  return m;
}

const nothing: SwimInput = { dx: 0, dy: 0, shoot: false };

export function pilot(swim: Swim, skill: Skill): SwimInput {
  if (skill === "none") return nothing;
  if (skill === "masher") return mash(swim);
  if (skill === "tapper") return tap(swim);
  const t = TRAITS[skill];
  const m = mindOf(swim, skill, t);
  if (m.steps++ % LOOK_EVERY === 0) {
    m.at = (m.at + 1) % PICTURES;
    look(swim, m.pictures[m.at], m.eyes);
    if (t.thinks) listen(m.pictures[m.at], m.plan);
  }
  m.wait -= STEP;
  if (m.wait <= 0) {
    m.wait = t.think * (0.7 + 0.6 * random(m.rng));
    const back = Math.round(t.delay / (STEP * LOOK_EVERY));
    const seen = m.pictures[(m.at - back + PICTURES) % PICTURES];
    if (seen.time >= 0) decide(swim, m, t, seen);
  }
  const { me } = swim;
  const dx = m.goalX - m.handX, dy = m.goalY - m.handY;
  const far = Math.hypot(dx, dy);
  const step = Math.min(far, t.finger * STEP);
  m.out.dx = far > 0.05 ? (dx / far) * step : 0;
  m.out.dy = far > 0.05 ? (dy / far) * step : 0;
  // The eye corrects the hand when the water moved the swimmer.
  m.handX += m.out.dx + (me.x - m.handX) * 0.04;
  m.handY += m.out.dy + (me.y - m.handY) * 0.04;
  m.tap -= 1;
  m.out.shoot = t.taps === undefined ? m.shoot || m.tap > 0 : m.shoot && tapping(swim);
  return m.out;
}

/** Slides around without looking, with the button down. */
function mash(swim: Swim): SwimInput {
  const t = swim.time + (swim.setup.seed % 97);
  return {
    dx: (Math.sin(t * 1.1) + Math.sin(t * 2.3 + 1)) * 3.2 * STEP,
    dy: (Math.sin(t * 0.9 + 2) + Math.sin(t * 1.9)) * 2 * STEP,
    shoot: true,
  };
}

const tapping = (swim: Swim): boolean => Math.round(swim.time / STEP) % TAP_EVERY < TAP_STEPS;

/** Goes back to the middle when the water moved it, and taps. */
function tap(swim: Swim): SwimInput {
  const { x, y } = swim.me, most = 4 * STEP;
  return { dx: clamp(-x * 0.1, -most, most), dy: clamp((-4.5 - y) * 0.1, -most, most), shoot: tapping(swim) };
}

const isPrey = (s: Seen): boolean => (s.kind === "fish" && s.skin !== "ember") || s.kind === "shark";
const noise = (rng: Rng): number => random(rng) + random(rng) + random(rng) - 1.5;

/** Cost of going to (x, y) now: what would be hit on the way, minus what would be gained. */
function costOf(swim: Swim, seen: Picture, t: Traits, wish: Wish | null, x: number, y: number): number {
  const { me } = swim;
  const old = swim.time - seen.time;
  const away = Math.hypot(x - me.x, y - me.y);
  let cost = away * 0.25 + Math.abs(x) * 0.05 + Math.abs(y + 4.5) * 0.04;
  for (let i = 0; i < seen.count; i++) {
    const s = seen.things[i];
    if (!s.noticed) continue;
    const closing = Math.max(3, me.speed - s.vz);
    const ahead = s.z + s.vz * old - me.z;
    const long = (Math.max(s.hx * Math.abs(Math.sin(s.yaw)), s.hz) + BODY.z) / closing;
    const middle = ahead / closing;
    if (middle + long < 0 || middle - long > t.plan) continue;
    // A rocket that will be caught is no danger until it is close.
    if (s.skin === "rocket" && wish?.strong && middle > 0.55) continue;
    if (s.danger) {
      cost += dangerCost(swim, s, t, x, y, away, old, middle, long);
      // Far enough away it is a target: get in line with it.
      if (middle > 0.8 && isPrey(s) && swim.me.breath > t.keep && Math.hypot(s.x - x, s.y - y) < 1.2) cost -= t.hunt;
    } else cost -= gain(swim, s, x, y, old, middle);
  }
  return cost;
}

function dangerCost(swim: Swim, s: Seen, t: Traits, x: number, y: number, away: number, old: number, middle: number, long: number): number {
  const { me } = swim;
  let worst = 0;
  // A beat that was seen for a while tells what will be when it gets there.
  const later = s.kind === "hazard" ? HAZARDS[s.skin]?.later : undefined;
  const now = s.a;
  // It knows by experience that a board plunges: everything below it counts.
  const roams = s.kind === "hazard" ? HAZARDS[s.skin]?.roams ?? 0 : 0;
  const deeper = roams / 2;
  for (let k = -1; k <= 1; k++) {
    const time = Math.max(0, middle + k * long * 0.9);
    const part = away > 0 ? Math.min(1, (t.finger * 0.9 * time) / away) : 1;
    const px = me.x + (x - me.x) * part - s.vx * (old + time);
    const py = me.y + (y - me.y) * part - (roams ? 0 : s.vy * (old + time));
    if (later) s.a = later(s, old + time);
    const soft = s.skin === "beachball" ? 0.15 : 1;
    if (touches(s, px, py + deeper, s.z, BODY.x, BODY.y + deeper, 0.3)) worst = Math.max(worst, (soft * 60) / (0.6 + time));
    else if (touches(s, px, py + deeper, s.z, BODY.x + t.room, BODY.y + deeper + t.room, 0.3)) worst = Math.max(worst, (soft * 9) / (0.6 + time));
  }
  s.a = now;
  return worst;
}

function gain(swim: Swim, s: Seen, x: number, y: number, old: number, middle: number): number {
  if (middle < 0) return 0;
  const worth = s.kind === "coin" ? 1.2 : s.kind === "chest" ? 6 : s.kind === "heart" ? (swim.me.hearts < 3 ? 12 : 0) : s.mood === "trapped" && !s.saved ? (s.kind === "shark" ? 12 : 4) : 0;
  const off = Math.hypot(s.x + s.vx * (old + middle) - x, s.y + s.vy * (old + middle) - y);
  return off < 1.4 ? worth / (0.7 + middle) : 0;
}

function decide(swim: Swim, m: Mind, t: Traits, seen: Picture): void {
  const { me } = swim;
  keepInMind(seen, t.minds);
  if (t.thinks) think(swim, seen, m.plan);
  remember(swim, m, t, seen);
  const priceOf = (x: number, y: number): number =>
    costOf(swim, seen, t, m.wish, x, y) + bossCost(swim, seen, t, m.wish, x, y) + (t.thinks ? planCost(m.plan, x, y) : 0);
  let best = priceOf(m.goalX, m.goalY) - 0.6;
  let gx = m.goalX, gy = m.goalY;
  const consider = (x: number, y: number): void => {
    const cx = clamp(x, -HALF_WIDTH, HALF_WIDTH), cy = clamp(y, FLOOR, SURFACE);
    const cost = priceOf(cx, cy);
    if (cost < best) {
      best = cost;
      gx = cx;
      gy = cy;
    }
  };
  for (let i = -3; i <= 3; i++) for (let j = 0; j < 5; j++) consider(i * 2.4, -1 - j * 2.1);
  for (const [dx, dy] of NEARBY) consider(me.x + dx, me.y + dy);
  let target: Seen | null = null;
  for (let i = 0; i < seen.count; i++) {
    const s = seen.things[i];
    if (!s.noticed) continue;
    const ahead = s.z - seen.meZ;
    if (ahead < 0) continue;
    if (!s.danger) {
      if (ahead < t.plan * 11) consider(s.x, s.y);
    } else if (isPrey(s) && ahead > 5 && ahead < 36 && (!target || s.z < target.z)) target = s;
  }
  if (t.thinks && m.plan.strong) consider(m.plan.x, m.plan.y);
  if (m.wish?.strong) consider(m.wish.x, m.wish.y);
  if (seen.boss.open) consider(seen.boss.mx + seen.boss.vx * 0.5, seen.boss.my + seen.boss.vy * 0.5);
  if (gx !== m.goalX || gy !== m.goalY) {
    m.goalX = clamp(gx + noise(m.rng) * t.miss, -HALF_WIDTH, HALF_WIDTH);
    m.goalY = clamp(gy + noise(m.rng) * t.miss * (t.tall ?? 1), FLOOR, SURFACE);
  }
  if (t.taps !== undefined) {
    m.shoot = random(m.rng) >= t.taps;
    return;
  }
  const planned = t.thinks && !seen.boss.on ? m.plan.shoot : "free";
  m.shoot = planned === "free" ? wantsToShoot(swim, m, seen, t, target) : planned === "yes";
  if (planned === "tap") m.tap = TAP_STEPS;
}

/** What the boss has taught, if it comes to mind in this act. */
function remember(swim: Swim, m: Mind, t: Traits, seen: Picture): void {
  const b = seen.boss;
  // In a long act there is time to think again.
  const act = b.on ? `${b.act}${Math.floor(b.actT / 3)}` : "";
  if (act !== m.act) {
    m.act = act;
    m.remembers = random(m.rng) < (PLAIN.has(b.act) ? Math.sqrt(t.learns) : t.learns);
  }
  m.wish = b.on && m.remembers ? FOES[b.id]?.(swim.me, seen) ?? null : null;
}

/** Nobody can follow ten things at once. Only the nearest dangers count. */
function keepInMind(seen: Picture, most: number): void {
  for (let i = 0; i < seen.count; i++) {
    const s = seen.things[i];
    if (!s.danger || !s.noticed) continue;
    const ahead = s.z - s.hz - seen.meZ;
    if (ahead < -2) continue;
    let nearer = 0;
    for (let j = 0; j < seen.count; j++) {
      const other = seen.things[j];
      if (other.danger && other !== s && other.z - other.hz - seen.meZ < ahead && other.z + other.hz > seen.meZ) nearer++;
    }
    if (nearer >= most) s.noticed = false;
  }
}

const NEARBY = [[0, 0], [2, 0], [-2, 0], [0, 2], [0, -2], [1.4, 1.4], [-1.4, 1.4], [1.4, -1.4], [-1.4, -1.4]];

/** The boss: get out of its way when it comes, get in line with an open part. */
function bossCost(swim: Swim, seen: Picture, t: Traits, wish: Wish | null, x: number, y: number): number {
  const b = seen.boss;
  if (!b.on) return 0;
  if (wish?.strong) {
    const cost = Math.min(14, wish.strong * Math.hypot(wish.x - x, wish.y - y));
    if (wish.safe) return cost;
    return cost + bodyCost(swim, seen, t, x, y);
  }
  if (b.open) return Math.min(6, 1.6 * Math.hypot(b.mx + b.vx * 0.4 - x, b.my + b.vy * 0.4 - y));
  return bodyCost(swim, seen, t, x, y);
}

function bodyCost(swim: Swim, seen: Picture, t: Traits, x: number, y: number): number {
  const b = seen.boss;
  const { me } = swim;
  const closing = me.speed - b.vz;
  if (closing < 6) return 0;
  const old = swim.time - seen.time;
  const time = (b.z + b.vz * old - me.z) / closing;
  if (time < -0.25 || time > t.plan) return 0;
  const off = Math.hypot(b.x + b.vx * (old + time) - x, b.y + b.vy * (old + time) - y);
  const room = b.r + 0.5 + t.room;
  return off < room ? 60 + (room - off) * 8 : 0;
}

function wantsToShoot(swim: Swim, m: Mind, seen: Picture, t: Traits, target: Seen | null): boolean {
  const { me } = swim;
  if (seen.boss.on && m.wish && m.wish.shoot !== "free") return m.wish.shoot === "yes" && Math.hypot(m.wish.x - me.x, m.wish.y - me.y) < 1.2 + t.line * 0.3;
  if (seen.boss.on) return seen.boss.open && Math.hypot(seen.boss.mx - me.x, seen.boss.my - me.y) < 1.8 + t.line * 0.5;
  if (!target) return false;
  const off = Math.hypot(target.x - me.x, target.y - me.y);
  const shark = target.kind === "shark";
  return off < t.line + (shark ? 1.5 : 0) && (shark || me.breath > t.keep);
}

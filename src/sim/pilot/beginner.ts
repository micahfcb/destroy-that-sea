/** The beginner can change its mind once, after taking a second look at the same cue. */
import { HALF_WIDTH, type BossId, type Swim } from "../../contract.ts";
import { touches } from "../bodies.ts";
import { clamp, random } from "../maths.ts";
import type { Picture, Seen } from "./sight.ts";

export const BEGINNER = { delay: 1.1, error: 0.35, finger: 7 } as const;
export const SECOND_LOOK = 2.2;
const DEMO_CUE: Record<BossId, string> = {
  puffer: "inhale", walrus: "iceCrash", octopus: "armTrapped", eel: "rockFall", roboshark: "overload", gummywhale: "heart",
};

type Outcome = "right" | "skip" | "wrong";
type CueKind = "danger" | "target" | "act" | "opening";
type Cue = { start: number; outcome: Outcome; look: 1 | 2 };
type Response = { cue: string; kind: CueKind; state: Cue; newRoll: boolean };

export type DecisionTrace = {
  cue: string; kind: CueKind; look: 1 | 2; outcome: Outcome; observed: number; input: number;
  boss?: BossId; act?: string; move: boolean; press: boolean;
};

export function newBeginner(seed: number, setup: Swim["setup"]) {
  return {
    rng: { s: seed ^ 0x3acd84e3 }, cues: new Map<string, Cue>(), act: "", remembers: false, idleAt: Number(BEGINNER.delay),
    shown: new Set<BossId>(setup.atBoss === undefined ? [] : setup.bosses.slice(0, setup.atBoss + 1)),
    worked: new Set<BossId>(), tried: undefined as { boss: BossId; at: number } | undefined,
  };
}
type Beginner = ReturnType<typeof newBeginner>;

function response(m: Beginner, cue: string, kind: CueKind, seen: Picture): Response {
  let state = m.cues.get(cue);
  if (state && (state.look === 2 || seen.time - state.start < SECOND_LOOK - 1e-8)) {
    return { cue, kind, state, newRoll: false };
  }
  const roll = random(m.rng);
  state = {
    start: state?.start ?? seen.time, look: state ? 2 : 1,
    outcome: roll < BEGINNER.error / 2 ? "skip" : roll < BEGINNER.error ? "wrong" : "right",
  };
  m.cues.set(cue, state);
  return { cue, kind, state, newRoll: true };
}

export function rememberTrick(m: Beginner, swim: Swim, seen: Picture): boolean {
  const b = seen.boss;
  if (!b.on) return false;
  if (b.act === DEMO_CUE[b.id]) m.shown.add(b.id);
  // The hit flash lets the player see that its move worked.
  const tried = m.tried;
  if (!seen.demo && tried?.boss === b.id && seen.time - b.hurtT >= tried.at - 1e-8 && seen.time - tried.at < 3) m.worked.add(b.id);
  const act = `${b.id}/${b.actAt}`;
  if (act !== m.act) {
    m.act = act;
    const chance = m.worked.has(b.id) || swim.setup.help <= -0.6 ? 0.8 : 0.5;
    m.remembers = m.shown.has(b.id) && random(m.rng) < chance;
  }
  return m.remembers;
}

/** Focus on a visible thing that is about to cross our line, or a reachable pickup. */
export function focus(swim: Swim, seen: Picture): Seen | undefined {
  const { me } = swim;
  const elapsed = swim.time - seen.time;
  let best = Infinity, focus: Seen | undefined;
  for (let i = 0; i < seen.count; i++) {
    const s = seen.things[i];
    if (!s.noticed) continue;
    const closing = Math.max(3, me.speed - s.vz);
    const time = (s.z + s.vz * elapsed - me.z) / closing;
    // The front of a long rock or wreck reaches the swimmer well before the center.
    const near = time - (!seen.boss.on && s.kind === "hazard" ? s.hz / closing : 0);
    if (time < -0.15 || near > 2.35) continue;
    const pickup = s.kind === "heart" || s.kind === "chest" || s.mood === "trapped";
    if (!s.danger && !pickup) continue;
    const off = Math.hypot(
      Math.max(0, Math.abs(s.x + s.vx * (elapsed + time) - me.x) - s.hx),
      Math.max(0, Math.abs(s.y + s.vy * (elapsed + time) - me.y) - s.hy),
    );
    if (off > (s.danger ? (seen.boss.on ? 1.15 : 2.4) : 3.2)) continue;
    if (s.kind === "hazard" && (s.skin === "wreck" || s.skin === "sandbank")
      && !touches(s, me.x - s.vx * (elapsed + time), me.y - s.vy * (elapsed + time), s.z, 0.65, 0.75, 0.3)) continue;
    const score = near + off * 0.4 + (pickup ? 0.7 : 0);
    if (score >= best) continue;
    best = score;
    focus = s;
  }
  return focus;
}

export function thingResponse(m: Beginner, seen: Picture, thing: Seen, kind: CueKind = thing.danger ? "danger" : "target"): Response {
  return response(m, `thing/${thing.id}`, kind, seen);
}

export function actResponse(m: Beginner, seen: Picture): Response {
  return response(m, `act/${seen.boss.id}/${seen.boss.actAt}`, "act", seen);
}

export function openingResponse(m: Beginner, seen: Picture, name: string, at: number): Response {
  return response(m, `open/${seen.boss.id}/${name}/${at}`, "opening", seen);
}

export function wrongSide(from: number, toward: number, steps: number): number {
  const side = Math.sign(toward - from) || (from > 0 ? -1 : 1);
  return clamp(from + directionWithRoom(from, side, steps) * steps, -HALF_WIDTH, HALF_WIDTH);
}

function directionWithRoom(from: number, side: number, steps: number): number {
  return Math.abs(from + side * steps) > HALF_WIDTH ? -side : side;
}

export function reportCue(trace: ((d: DecisionTrace) => void) | undefined, roll: Response | undefined,
  swim: Swim, seen: Picture, move: boolean, press: boolean): void {
  if (!trace || !roll?.newRoll) return;
  const { boss } = seen;
  trace({
    cue: roll.cue, kind: roll.kind, look: roll.state.look, outcome: roll.state.outcome, observed: seen.time, input: swim.time,
    boss: boss.on ? boss.id : undefined, act: boss.on ? boss.act : undefined, move, press,
  });
}

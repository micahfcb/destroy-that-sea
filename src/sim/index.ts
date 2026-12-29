/** The rules of the game. Pure and seeded: the same setup and the same input give the same swim. */
import type { Swim, SwimInput, SwimSetup } from "../contract.ts";
import { breathe, stepBubbles, takeAim } from "./bubbles.ts";
import { seaOf } from "./cities/mixes.ts";
import { layCourse, stretchesFor } from "./course.ts";
import { goalsFor, watchGoals } from "./goals.ts";
import { clamp } from "./maths.ts";
import { follow, steer, swimOn } from "./motion.ts";
import { stepPet } from "./pets.ts";
import { jump, lightAndPlace, setPhase, startAtBoss, startBoss, startPlace, stepPhase } from "./phases.ts";
import { HEARTS, kitFor } from "./rules.ts";
import { emit, type Sea } from "./state.ts";
import { appear, stepThings } from "./things.ts";

export { pilot, type Skill } from "./pilot/index.ts";
export { hasCity } from "./cities/index.ts";
export { goalsFor } from "./goals.ts";

/** A new try at a boss has at least this much quiet help: more time and clearer signs, never hearts. */
const TRY_HELP = -0.5;

/** With `atBoss` the swim starts right before the boss, in the stage that was reached. */
export function createSwim(given: SwimSetup): Swim {
  const atBoss = given.atBoss !== undefined;
  const setup = atBoss ? { ...given, help: Math.min(given.help, TRY_HELP) } : given;
  const theme = setup.themes[0];
  const city = seaOf(setup.themes);
  const kit = kitFor(setup, city.speed);
  const stretches = stretchesFor(setup.themes, city.length);
  const { placements, openingEnd } = layCourse({
    city, stretches, length: city.length, speed: kit.speed, seed: setup.seed, help: setup.help, level: setup.level, shells: setup.shells ?? 2, puzzles: setup.puzzles, first: setup.first,
  });
  const practice = !atBoss && setup.first === true && setup.city === "beach";
  const sea: Sea = {
    setup, phase: "start", phaseT: 0, time: 0, length: city.length, progress: 0, gloom: 0,
    theme, nextTheme: theme, themeMix: 0,
    me: { x: 0, y: 0, z: 0, vx: 0, vy: 0, speed: kit.speed * 0.7, hearts: HEARTS, safe: 0, breath: 1, stroke: 0, winded: false },
    things: [], bubbles: [], boss: null, aim: { x: 0, y: 0, z: 0, id: 0 },
    pet: setup.pet ? { id: setup.pet, x: 1.5, y: 0, z: 0, busy: 0 } : null,
    money: 0, bestChain: 0, goals: goalsFor(setup), retries: 0, events: [],
    rng: { s: setup.seed ^ 0x5ea }, kit,
    wantX: 0, wantY: 0, wantVx: 0, wantVy: 0,
    nextShot: 0, sinceShot: 1, tapped: 0, held: false,
    dip: 0, boost: 0, chain: 0, clams: 0, chests: 0, clevers: 0, songScore: 0, puzzle: null, puzzleScore: {}, sticky: 0, petUsed: false, petWait: 1,
    course: atBoss ? [] : placements, next: 0, stretches,
    practice, practiceEnd: openingEnd,
    fight: null, ghost: false, arrived: false, rain: 0, lastBy: "fish", lastSkin: "",
    ids: 0, spareThings: [], spareShots: [],
  };
  if (atBoss) startAtBoss(sea);
  else startPlace(sea);
  return sea;
}

export function stepSwim(swim: Swim, input: SwimInput, dt: number): void {
  if (!(dt > 0)) return;
  const sea = swim as Sea;
  sea.time += dt;
  sea.me.safe = Math.max(0, sea.me.safe - dt);
  if (sea.phase !== "lost" && sea.phase !== "arrival") {
    steer(sea, input, dt);
    if (!jump(sea, dt)) follow(sea, dt);
    breathe(sea, input.shoot && sea.phase !== "start", dt);
  } else follow(sea, dt);
  swimOn(sea, dt);
  if (sea.practice && sea.me.z >= sea.practiceEnd) {
    sea.practice = false;
    emit(sea, { type: "practiceEnd" });
  }
  appear(sea);
  stepThings(sea, dt);
  stepBubbles(sea, dt);
  takeAim(sea);
  stepPet(sea, dt);
  stepPhase(sea, dt);
  lightAndPlace(sea, dt);
  watchGoals(sea);
}

const hold: SwimInput = { dx: 0, dy: 0, shoot: false };

/** Jumps ahead for tests and pictures: a share of the way from 0 to 1, or "boss". */
export function skipTo(swim: Swim, to: number | "boss"): void {
  const sea = swim as Sea;
  const goal = to === "boss" ? sea.length : clamp(to, 0, 1) * sea.length;
  if (sea.phase === "start") {
    sea.phase = "swim";
    sea.phaseT = 0;
    sea.me.y = sea.wantY;
    sea.me.speed = sea.kit.speed;
  }
  // The last stretch really runs, so that everything in sight is where it would be.
  sea.ghost = true;
  const runUp = Math.max(sea.me.z, goal - 95);
  while (sea.next < sea.course.length && sea.course[sea.next].at < runUp - 20) sea.next++;
  sea.me.z = runUp;
  sea.things.length = 0;
  while (sea.me.z < goal - 0.2 && sea.phase === "swim") stepSwim(sea, hold, 1 / 60);
  sea.ghost = false;
  sea.events.length = 0;
  if (sea.pet) sea.pet.z = sea.me.z;
  if (to === "boss" && sea.phase === "swim") startBoss(sea);
  else setPhase(sea, sea.phase);
  lightAndPlace(sea, 1 / 60);
}

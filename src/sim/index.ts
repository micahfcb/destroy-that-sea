/** The rules of the game. Pure and seeded: the same setup and the same input give the same swim. */
import type { Swim, SwimInput, SwimSetup } from "../contract.ts";
import { breathe, stepBubbles } from "./bubbles.ts";
import { CITIES } from "./cities/index.ts";
import { layCourse, stretchesFor } from "./course.ts";
import { goalsFor, watchGoals } from "./goals.ts";
import { clamp } from "./maths.ts";
import { follow, steer, swimOn } from "./motion.ts";
import { stepPet } from "./pets.ts";
import { jump, lightAndPlace, setPhase, startBoss, startPlace, stepPhase } from "./phases.ts";
import { HEARTS, kitFor } from "./rules.ts";
import type { Sea } from "./state.ts";
import { appear, stepThings } from "./things.ts";

export { pilot, type Skill } from "./pilot/index.ts";
export { hasCity } from "./cities/index.ts";
export { goalsFor } from "./goals.ts";

export function createSwim(setup: SwimSetup): Swim {
  const theme = setup.themes[0];
  const city = CITIES[theme];
  if (!city) throw new Error(`No rules for city ${theme}`);
  const kit = kitFor(setup, city.speed);
  const stretches = stretchesFor(setup.themes, city.length);
  const { placements } = layCourse({
    city, stretches, length: city.length, speed: kit.speed, seed: setup.seed, help: setup.help, first: setup.first, level: setup.level, shells: setup.shells ?? 2, puzzles: setup.puzzles,
  });
  const sea: Sea = {
    setup, phase: "start", phaseT: 0, time: 0, length: city.length, progress: 0, gloom: 0,
    theme, nextTheme: theme, themeMix: 0,
    me: { x: 0, y: 0, z: 0, vx: 0, vy: 0, speed: kit.speed * 0.7, hearts: HEARTS, safe: 0, breath: 1, stroke: 0, winded: false },
    things: [], bubbles: [], boss: null,
    pet: setup.pet ? { id: setup.pet, x: 1.5, y: 0, z: 0, busy: 0 } : null,
    money: 0, bestChain: 0, goals: goalsFor(setup), retries: 1, events: [],
    rng: { s: setup.seed ^ 0x5ea }, kit, city,
    wantX: 0, wantY: 0, wantVx: 0, wantVy: 0,
    nextShot: 0, sinceShot: 1, tapped: 0, held: false,
    dip: 0, boost: 0, chain: 0, clams: 0, chests: 0, clevers: 0, songScore: 0, puzzle: null, puzzleScore: {}, sticky: 0, petUsed: false, petWait: 1,
    course: placements, next: 0, stretches,
    fight: null, ghost: false, arrived: false, rain: 0, lastBy: "fish", lastSkin: "",
    ids: 0, spareThings: [], spareShots: [],
  };
  startPlace(sea);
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
  appear(sea);
  stepThings(sea, dt);
  stepBubbles(sea, dt);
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

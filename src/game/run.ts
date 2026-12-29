/** One swim from the splash to its end: steps the rules, feeds the picture, the sound and the display. */
import { STEP, type GameAudio, type GameScene, type Swim, type SwimEvent, type SwimInput, type SwimSetup } from "../contract.ts";
import { createSwim, pilot, skipTo, stepSwim } from "../sim/index.ts";
import { bossHintMark, createHints, type HintId } from "./hints.ts";
import type { Input } from "./input.ts";
import { createStepper } from "./loop.ts";
import type { Params } from "./params.ts";

/** The held moment of a pop, longer for a chain. Not again before `HOLD_GAP`, or a big chain would stutter. */
const HOLD = 0.05, HOLD_CHAIN = 0.07, HOLD_GAP = 0.35;
/** The picture creeps on while the rules wait. */
const HELD_SPEED = 0.2;
/** After a pause the sea starts slowly, so that nothing hits before the finger is back. */
const WAKE = 1.1;
/** The last hit is seen before the screen changes. */
const LOST_AFTER = 1.4;
/** A hit so soon after an empty breath was a hit for want of a bubble. */
const BREATHLESS = 3;

export type Frame = { swim: Swim; events: readonly SwimEvent[]; hint: HintId | null; shooting: boolean };
type LastEvent = SwimEvent & { type: "lost" | "arrive" };
type Parts = {
  scene: GameScene;
  audio: GameAudio;
  input: Input;
  params: Params;
  seen: readonly string[];
  show(frame: Frame): void;
  learned(seen: string[]): void;
  checkpoint(swim: Swim): void;
  ended(how: "lost" | "arrival", swim: Swim, last: LastEvent, breathless: boolean): void;
};

export function createRun(setup: SwimSetup, parts: Parts) {
  const { scene, audio, input, params } = parts;
  const swim = createSwim(setup);
  const stepper = createStepper();
  const hints = createHints(parts.seen);
  let ahead = 0, wake = WAKE, sinceHold = HOLD_GAP, over = false;
  let end: LastEvent | null = null;
  let emptyAt = -BREATHLESS, emptyHits = 0;

  if (params.at !== null) skipTo(swim, params.at);

  const moved = { dx: 0, dy: 0 };
  function step() {
    const hand: SwimInput = input.take();
    if (params.safe) swim.me.hearts = 3;
    stepSwim(swim, params.auto ? pilot(swim, params.auto) : hand, STEP);
    moved.dx += hand.dx;
    moved.dy += hand.dy;
  }

  function frame(real: number) {
    wake = Math.min(WAKE, wake + real);
    sinceHold += real;
    const dt = real * (0.15 + 0.85 * (wake / WAKE) ** 2);
    const time = stepper.advance(dt);
    moved.dx = moved.dy = 0;
    for (let i = 0; i < time.steps; i++) step();
    ahead = time.ahead;

    const events = swim.events;
    let checkpoint = false;
    for (const event of events) {
      if (event.type === "pop" && sinceHold > HOLD_GAP) {
        stepper.hold(event.chain > 1 ? HOLD_CHAIN : HOLD);
        sinceHold = 0;
      }
      if (event.type === "bossStage" || event.type === "bossOut" ||
          (event.type === "bossIntro" && swim.phase === "bossIntro")) checkpoint = true;
      if (event.type === "empty") emptyAt = swim.time;
      if (event.type === "hit" && swim.time - emptyAt < BREATHLESS) emptyHits++;
      if (event.type === "lost" || event.type === "arrive") end = event;
    }
    if (checkpoint) parts.checkpoint(swim);
    const { hint, learned } = hints.update(swim, moved, events, dt);
    scene.draw(swim, events, time.held ? dt * HELD_SPEED : dt, ahead, bossHintMark(swim));
    audio.events(events, swim);
    audio.frame(swim, dt);
    parts.show({ swim, events, hint: over ? null : hint, shooting: input.shooting() });
    if (learned) parts.learned(hints.done());
    events.length = 0;

    if (end && !over && (end.type === "arrive" || swim.phaseT > LOST_AFTER)) {
      over = true;
      parts.ended(end.type === "arrive" ? "arrival" : "lost", swim, end, emptyHits > 1);
    }
  }

  return {
    swim,
    frame,
    /** The picture once more, for a changed size while the game is paused. */
    redraw: () => scene.draw(swim, [], 0, ahead, bossHintMark(swim)),
    wakeUp() { wake = 0; stepper.reset(); input.clear(); },
    jump(to: number | "boss") { skipTo(swim, to); },
  };
}
export type Run = ReturnType<typeof createRun>;

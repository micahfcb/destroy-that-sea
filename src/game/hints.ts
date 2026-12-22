/**
 * Learning by doing. Picks the one moving picture that helps right now, and sees when the player has done it.
 * A picture never stops the game, and a trick that was done once is never explained again.
 */
import type { Swim, SwimEvent, SwimInput, Thing } from "../contract.ts";
import { CHAIN_REACH } from "../sim/rules.ts";

export type HintId = "steer" | "shoot" | "pop" | "dive" | "chain" | "fork" | "listen" | "song";

/** Metres that the player must steer, or dive, before the picture goes. */
const STEER_ENOUGH = 2.5;
const DIVE_ENOUGH = 2;
/** A picture stays at least this long, so that it never flickers. */
const SHORTEST = 0.9;
const NEW_AFTER = 0.35;
/** A fork asks for a choice, not for a trick. It is known once it was shown this long. */
const READ_FORK = 2.5;
/** A shorter ridge is a lone rock, with nothing to choose. */
const LONG_RIDGE = 5;
/** The song goes on this long after the last shell that sang. */
const STILL_SINGING = 1.3;

const ahead = (swim: Swim, thing: Thing, from: number, to: number) => thing.mood !== "gone" && thing.z - swim.me.z > from && thing.z - swim.me.z < to;
const isPrey = (thing: Thing) => (thing.kind === "fish" || thing.kind === "shark") && thing.mood !== "trapped";

export function createHints(seen: readonly string[]) {
  const done = new Set<string>(seen);
  let now: HintId | null = null;
  let shown = 0, calm = 0, steered = 0, dived = 0;
  let sangAgo = Infinity, answering = false;

  function linked(swim: Swim): boolean {
    const held = swim.things.filter((thing) => thing.mood === "trapped" && ahead(swim, thing, 2, 40));
    return held.some((a, i) => held.some((b, j) => j > i && Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) < CHAIN_REACH));
  }
  const matters: Record<HintId, (swim: Swim) => boolean> = {
    steer: (swim) => swim.phase === "swim" || (swim.phase === "start" && swim.phaseT > 0.9),
    listen: () => !done.has("song") && sangAgo < STILL_SINGING,
    song: () => answering && sangAgo >= STILL_SINGING,
    chain: (swim) => done.has("pop") && linked(swim),
    pop: (swim) => swim.things.some((thing) => thing.mood === "trapped" && ahead(swim, thing, 0, 45)),
    fork: (swim) => swim.things.some((thing) => thing.skin === "ridge" && thing.hz > LONG_RIDGE && ahead(swim, thing, 15, 75)),
    // Something above to duck under, or treasure below.
    dive: (swim) => swim.phase === "swim" && swim.me.y > -5 && swim.things.some((thing) => (thing.kind === "boat" || thing.kind === "chest") && ahead(swim, thing, 12, 60)),
    shoot: (swim) => swim.phase === "swim" && swim.things.some((thing) => isPrey(thing) && ahead(swim, thing, 10, 48)),
  };
  const ORDER: readonly HintId[] = ["steer", "listen", "song", "chain", "pop", "fork", "dive", "shoot"];

  function watch(event: SwimEvent) {
    if (event.type === "shoot") done.add("shoot");
    else if (event.type === "pop") {
      done.add("pop");
      if (event.chain > 1) done.add("chain");
    } else if (event.type === "song") {
      if (event.what === "sing") sangAgo = 0;
      answering = event.what === "sing" || event.what === "right";
      if (event.what === "open") done.add("song").add("listen");
    }
  }

  return {
    done: () => [...done],
    /** Returns the picture to show. `learned` is true in the frame in which a trick was done for the first time. */
    update(swim: Swim, moved: Pick<SwimInput, "dx" | "dy">, events: readonly SwimEvent[], dt: number): { hint: HintId | null; learned: boolean } {
      const before = done.size;
      steered += Math.hypot(moved.dx, moved.dy);
      dived = now === "dive" ? dived - moved.dy : 0;
      if (steered > STEER_ENOUGH) done.add("steer");
      if (dived > DIVE_ENOUGH) done.add("dive");
      sangAgo += dt;
      events.forEach(watch);
      shown += dt;
      calm += dt;
      if (now === "fork" && shown > READ_FORK) done.add("fork");
      if (now && (done.has(now) || (shown > SHORTEST && !matters[now](swim)))) {
        now = null;
        calm = 0;
      }
      if (!now && calm > NEW_AFTER) {
        now = ORDER.find((id) => !done.has(id) && matters[id](swim)) ?? null;
        shown = 0;
      }
      return { hint: now, learned: done.size > before };
    },
  };
}

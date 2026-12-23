/**
 * Learning by doing. Picks the one moving picture that helps right now, and sees when the player has done it.
 * A picture never stops the game, and a trick that was done once is never explained again.
 */
import type { Swim, SwimEvent, SwimInput, Thing } from "../contract.ts";
import { CHAIN_REACH } from "../sim/rules.ts";

type SeaHint = "gap" | "hole" | "stream" | "lift" | "vent" | "hot" | "laser" | "rotor" | "key" | "lock" | "row" | "jar";
type TrickHint = "ice" | "arm" | "lane" | "crack" | "rocket";
export type HintId = "steer" | "shoot" | "pop" | "dive" | "chain" | "fork" | "listen" | "song"
  /** A thing that is new in this sea. Each is told once, when it comes near. */
  | "hide" | SeaHint
  /** The one trick of a boss, until it has worked. */
  | TrickHint
  /** In a boss fight: move now, shoot now. Both come back in every fight, so they are never saved as known. */
  | "dodge" | "now";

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
export const SONG_GAP = 1.3;
const COPY_TIME = 1.5;
/** Acts of the bosses in which only moving helps. Acts in which a bubble does something as well are left out. */
const MOVE: ReadonlySet<string> = new Set([
  "puffUp", "spikes", "curl", "roll", "bellow", "icicles", "inkUp", "ink", "glowUp", "sparks",
  "scanUp", "beams", "squirtUp", "squirt", "juiceUp", "juice", "pressUp",
]);
/** What each new thing of a sea teaches, from the skin of the thing. */
const NEW: Record<string, SeaHint> = {
  crack: "gap", split: "gap", crust: "gap", slider: "gap", wreck: "hole", wafer: "hole", current: "stream", heatStream: "lift", fizz: "lift",
  geyser: "vent", ember: "hot", laser: "laser", rotor: "rotor", key: "key", lock: "lock", question: "row", jar: "jar",
};
const TOLD_ONCE: ReadonlySet<HintId> = new Set<HintId>(["hide", ...Object.values(NEW)]);
/** Metres before the swimmer in which a new thing is told. */
const TOLD: readonly [near: number, far: number] = [14, 50];
/** A word about a new thing is known once it was shown this long. */
const READ_NEW = 2.4;
/** Behind these a shark can be fooled. */
const COVER: ReadonlySet<string> = new Set(["ridge", "iceberg", "mast"]);
/** The trick of a boss, by the act in which it can be done. */
const TRICKS: Record<string, TrickHint> = { chargeUp: "ice", armUp: "arm", follow: "lane", weave: "crack", lockOn: "rocket", rocketFire: "rocket" };
/** The boss parts that a bubble can hurt. An arm or a crack opens too, but there a bubble only holds or loosens something. */
const HURTS: ReadonlySet<string> = new Set(["mouth", "belly", "head", "core", "heart"]);
/** After this many chances without a hit it is said again when to shoot. */
const DRY = 2;

/** Can a bubble hurt the boss now? */
export const isOpen = ({ boss, phase }: Swim): boolean =>
  !!boss && (phase === "boss" || phase === "bossIntro") && boss.parts.some((part) => part.state === "open" && HURTS.has(part.name));
const ahead = (swim: Swim, thing: Thing, from: number, to: number) => thing.mood !== "gone" && thing.z - swim.me.z > from && thing.z - swim.me.z < to;
const isPrey = (thing: Thing) => (thing.kind === "fish" || thing.kind === "shark") && thing.mood !== "trapped";

export function createHints(seen: readonly string[]) {
  const done = new Set<string>(seen);
  let now: HintId | null = null;
  let shown = 0, calm = 0, steered = 0, dived = 0;
  let sangAgo = Infinity, answering = false;
  let hit = false, dodged = false;

  function linked(swim: Swim): boolean {
    const held = swim.things.filter((thing) => thing.mood === "trapped" && ahead(swim, thing, 2, 40));
    return held.some((a, i) => held.some((b, j) => j > i && Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) < CHAIN_REACH));
  }
  /** Not in the middle of a leap: in the air the new thing cannot be seen. */
  const told = (id: SeaHint) => (swim: Swim) => swim.phase === "swim" && swim.me.y < 0 && swim.things.some((thing) => NEW[thing.skin] === id && ahead(swim, thing, ...TOLD));
  /** Shown until the boss was hurt for the first time, and again after two chances that passed. */
  const trick = (id: TrickHint) => ({ phase, boss }: Swim) => phase === "boss" && !!boss && TRICKS[boss.act] === id && (!hit || (boss.missed ?? 0) >= DRY);
  const matters: Record<HintId, (swim: Swim) => boolean> = {
    steer: (swim) => swim.phase === "swim" || (swim.phase === "start" && swim.phaseT > 0.9),
    listen: (swim) => swim.phase === "swim" && answering && sangAgo < SONG_GAP,
    song: (swim) => swim.phase === "swim" && answering && sangAgo >= SONG_GAP && sangAgo < SONG_GAP + COPY_TIME,
    chain: (swim) => done.has("pop") && linked(swim),
    pop: (swim) => swim.things.some((thing) => thing.mood === "trapped" && ahead(swim, thing, 0, 45)),
    fork: (swim) => swim.things.some((thing) => thing.skin === "ridge" && thing.hz > LONG_RIDGE && ahead(swim, thing, 15, 75)),
    // Something above to duck under, or treasure below.
    dive: (swim) => swim.phase === "swim" && swim.me.y > -5 && swim.things.some((thing) => (thing.kind === "boat" || thing.kind === "chest") && ahead(swim, thing, 12, 60)),
    shoot: (swim) => swim.phase === "swim" && swim.things.some((thing) => isPrey(thing) && ahead(swim, thing, 10, 48)),
    now: (swim) => isOpen(swim) && (!hit || (swim.boss!.missed ?? 0) >= DRY),
    dodge: (swim) => !dodged && swim.phase === "boss" && !!swim.boss && MOVE.has(swim.boss.act),
    // A shark takes aim, and there is something hard to wait behind.
    hide: (swim) => swim.things.some((thing) => thing.kind === "shark" && thing.mood === "warn" && ahead(swim, thing, 4, 60)) && swim.things.some((thing) => COVER.has(thing.skin) && thing.hx < 5 && ahead(swim, thing, 3, 40)),
    gap: told("gap"), hole: told("hole"), stream: told("stream"), lift: told("lift"), vent: told("vent"), hot: told("hot"), laser: told("laser"), rotor: told("rotor"),
    key: told("key"), lock: told("lock"), row: told("row"), jar: told("jar"),
    ice: trick("ice"), arm: trick("arm"), lane: trick("lane"), crack: trick("crack"), rocket: trick("rocket"),
  };
  // Steering and shooting are learned apart from each other. A fish that is near cannot wait, so the shot comes first.
  const ORDER: readonly HintId[] = [
    "now", "ice", "arm", "lane", "crack", "rocket", "dodge", "shoot", "steer", "listen", "song", "hide",
    "key", "lock", "row", "jar", "gap", "hole", "hot", "laser", "rotor", "vent", "stream", "lift", "chain", "pop", "fork", "dive",
  ];

  function watch(event: SwimEvent) {
    if (event.type === "shoot") done.add("shoot");
    else if (event.type === "pop") {
      done.add("pop");
      if (event.chain > 1) done.add("chain");
    } else if (event.type === "song") {
      if (event.what === "sing") sangAgo = 0;
      answering = event.what === "sing" || event.what === "right";
      if (event.what === "open") done.add("song").add("listen");
    } else if (event.type === "bossHurt") hit = true;
    else if (event.type === "bossIntro") dodged = false;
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
      if (now && shown > READ_NEW && TOLD_ONCE.has(now)) done.add(now);
      // A song starts and hands over on its own clock.
      const song = !done.has("song") && (matters.listen(swim) ? "listen" : matters.song(swim) ? "song" : null);
      const sooner: HintId | null = now !== "now" && matters.now(swim) ? "now"
        : song && song !== now ? song
        : now === "steer" && !done.has("shoot") && matters.shoot(swim) ? "shoot" : null;
      if (sooner) {
        if (now === "dodge") dodged = true;
        now = sooner;
        shown = 0;
      }
      if (now && (done.has(now) || (shown > SHORTEST && !matters[now](swim)))) {
        if (now === "dodge") dodged = true;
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

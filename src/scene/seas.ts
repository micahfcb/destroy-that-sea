/**
 * Which seas are in the picture now, and how much of each: the one owner of this for water, ground and moving things.
 * A plain sea is simple. A designed mix (`CityLook.mix`) also follows its bosses, each of which brings its own sea along,
 * and ends under the sky of its own city.
 */
import type { PlainCity, Swim } from "../contract.ts";
import { stretchesFor } from "../sim/course.ts";
import { hasLook, lookOf } from "./cities/index.ts";
import type { CityLook, Mix } from "./cities/look.ts";
import { mix, toward } from "./ease.ts";

/** The designed mix that this swim goes through. Two seas take turns, or three. */
export const mixOf = ({ setup }: Swim): Mix | undefined => (hasLook(setup.city) && setup.themes.length > 1 ? lookOf(setup.city).mix : undefined);

/** Metres before and after a border in which both seas stand side by side. */
const MEET = { before: 36, after: 14 };
export type Place = { here: PlainCity; other: PlainCity; /** Where they meet: the side of the sea that begins, -1 or 1. Otherwise 0. */ side: -1 | 0 | 1 };
/** What stands at this place of a mixed way. Behind the last border, where the bosses are, both stand side by side. */
export function placeAt({ setup, length }: Swim, z: number): Place {
  const all = stretchesFor(setup.themes, length);
  if (z > length - MEET.before) return { here: setup.themes[0], other: setup.themes[1], side: 1 };
  const i = Math.max(0, all.findIndex((s) => z < s.to)), side = i % 2 ? -1 : 1, { from, to, theme } = all[i], last = all[i - 1]?.theme, next = all[i + 1]?.theme ?? last;
  if (z > to - MEET.before) return { here: theme, other: next, side };
  if (i && z < from + MEET.after) return { here: last, other: theme, side: side < 0 ? 1 : -1 };
  return { here: theme, other: next, side: 0 };
}

export const seas = {
  here: lookOf("beach") as CityLook, ahead: lookOf("beach") as CityLook,
  /** Share of `ahead`. */
  share: 0,
  /** How strongly this sea is there, 0 to 1. */
  of(id: PlainCity): number { return (seas.here.id === id ? 1 - seas.share : 0) + (seas.ahead.id === id ? seas.share : 0); },
};

/** Share of the second theme of a mix while its bosses take turns. */
let second = 0;
/** The same for three seas: from which one to which one, and how far. */
const turn = { from: "beach" as PlainCity, to: "beach" as PlainCity, share: 1 };
/** Finds the seas of this frame. `dusk`: how far the evening of the arrival has come. */
export function findSeas(swim: Swim, dt: number, dusk: number): void {
  const plan = mixOf(swim), { setup, boss } = swim;
  if (!plan) {
    seas.here = lookOf(swim.theme); seas.ahead = lookOf(swim.nextTheme); seas.share = swim.themeMix;
    return;
  }
  const seaOf = (id: PlainCity) => plan.seas?.[id] ?? lookOf(id);
  if (setup.themes.length > 2) {
    if (boss) {
      // The boss brings its own sea along, whichever was there before.
      const home = setup.themes[Math.max(0, setup.bosses.indexOf(boss.id))];
      if (turn.to !== home) { turn.from = turn.to; turn.to = home; turn.share = 0; }
      turn.share = toward(turn.share, 1, 1.1, dt);
    } else if (swim.phase !== "bossOut" && swim.phase !== "arrival") { turn.from = swim.theme; turn.to = swim.nextTheme; turn.share = swim.themeMix; }
    const last = swim.phase === "arrival";
    seas.here = seaOf(last ? turn.to : turn.from); seas.ahead = last ? lookOf(setup.city) : seaOf(turn.to); seas.share = last ? dusk : turn.share;
    return;
  }
  const [one, two] = setup.themes, home = boss ? setup.bosses.indexOf(boss.id) : -1;
  if (swim.phase === "arrival") {
    seas.here = seaOf(second < 0.5 ? one : two); seas.ahead = lookOf(setup.city); seas.share = dusk;
    return;
  }
  second = home >= 0 ? toward(second, home, 1.1, dt) : swim.phase === "bossOut" ? second : (swim.theme === two ? 1 - swim.themeMix : 0) + (swim.nextTheme === two ? swim.themeMix : 0);
  seas.here = seaOf(one); seas.ahead = seaOf(two); seas.share = mix(plan.keep, 1 - plan.keep, second);
}

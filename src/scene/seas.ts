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

/** The designed mix that this swim goes through. */
export const mixOf = ({ setup }: Swim): Mix | undefined => (hasLook(setup.city) && setup.themes.length === 2 ? lookOf(setup.city).mix : undefined);

/** Metres before and after a border in which both seas stand side by side. */
const MEET = { before: 36, after: 14 };
export type Place = { here: PlainCity; other: PlainCity; /** Where they meet: the side of the sea that begins, -1 or 1. Otherwise 0. */ side: -1 | 0 | 1 };
/** What stands at this place of a mixed way. Behind the last border, where the bosses are, both stand side by side. */
export function placeAt({ setup, length }: Swim, z: number): Place {
  const all = stretchesFor(setup.themes, length), two = setup.themes, otherOf = (one: PlainCity) => (one === two[0] ? two[1] : two[0]);
  if (z > length - MEET.before) return { here: two[0], other: two[1], side: 1 };
  const i = Math.max(0, all.findIndex((s) => z < s.to)), side = i % 2 ? -1 : 1, { from, to, theme } = all[i];
  if (z > to - MEET.before) return { here: theme, other: otherOf(theme), side };
  if (i && z < from + MEET.after) return { here: otherOf(theme), other: theme, side: side < 0 ? 1 : -1 };
  return { here: theme, other: otherOf(theme), side: 0 };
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
/** Finds the seas of this frame. `dusk`: how far the evening of the arrival has come. */
export function findSeas(swim: Swim, dt: number, dusk: number): void {
  const plan = mixOf(swim), { setup, boss } = swim;
  if (!plan) {
    seas.here = lookOf(swim.theme); seas.ahead = lookOf(swim.nextTheme); seas.share = swim.themeMix;
    return;
  }
  const [one, two] = setup.themes, home = boss ? setup.bosses.indexOf(boss.id) : -1;
  if (swim.phase === "arrival") {
    seas.here = lookOf(second < 0.5 ? one : two); seas.ahead = lookOf(setup.city); seas.share = dusk;
    return;
  }
  second = home >= 0 ? toward(second, home, 1.1, dt) : swim.phase === "bossOut" ? second : (swim.theme === two ? 1 - swim.themeMix : 0) + (swim.nextTheme === two ? swim.themeMix : 0);
  seas.here = lookOf(one); seas.ahead = lookOf(two); seas.share = mix(plan.keep, 1 - plan.keep, second);
}

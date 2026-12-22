import type { BossId, PlainCity } from "../contract.ts";
import { BOSS } from "./effects/boss.ts";
import { BUBBLES } from "./effects/bubbles.ts";
import { DANGER } from "./effects/danger.ts";
import { PUZZLE } from "./effects/puzzle.ts";
import { SEA } from "./effects/sea.ts";
import { UI } from "./effects/ui.ts";
import { BOSS_SOUNDS } from "./bosses/index.ts";
import { CITIES } from "./cities/index.ts";
import { CITY_PLAYERS } from "./music/band.ts";
import { SHARED } from "./synth/patches.ts";
import { type Patch, type Recipe, asRecipe, bake } from "./synth/recipe.ts";

/** The list of everything that can sound. It is drawn once and then only played. */
export const EFFECTS = { ...BUBBLES, ...SEA, ...PUZZLE, ...DANGER, ...BOSS, ...UI };
export type EffectId = keyof typeof EFFECTS;

/** What to draw together: everything shared, one city, or one boss. A swim draws only what it needs. */
export type SoundSet = "shared" | PlainCity | BossId;
export type Job = readonly [id: string, recipe: Recipe];

export const noteId = (player: string, root: number) => `${player}@${root}`;
export const cityPlayer = (city: PlainCity, player: string) => `${city}.${player}`;
type HazardPart = "warn" | "loop" | "touch" | "beat";
const HAZARD_PARTS: readonly HazardPart[] = ["warn", "loop", "touch", "beat"];
export const cityHazard = (city: PlainCity, name: string, part: HazardPart) => `${city}!${name}.${part}`;
const isBoss = (set: SoundSet): set is BossId => set in BOSS_SOUNDS;

function notes(name: string, patch: Patch): Job[] {
  return patch.roots.map((root) => [noteId(name, root), asRecipe(patch, root)]);
}

/** In the order of need: screens and swimming first, the boss last. */
export function jobsFor(set: SoundSet): Job[] {
  if (set === "shared")
    return [
      ...Object.entries(UI),
      ...Object.entries(SHARED).flatMap(([name, patch]) => notes(name, patch)),
      ...[BUBBLES, SEA, DANGER, PUZZLE, BOSS].flatMap((group) => Object.entries(group) as [string, Recipe][]),
    ];
  if (isBoss(set)) return Object.entries(BOSS_SOUNDS[set].sounds);
  const music = CITIES[set];
  return [
    ...CITY_PLAYERS.flatMap((player) => notes(cityPlayer(set, player), music[player])),
    ...(music.hazards ?? []).flatMap((hazard) =>
      HAZARD_PARTS.flatMap((part): Job[] => {
        const recipe = hazard[part];
        return recipe ? [[cityHazard(set, hazard.name, part), recipe]] : [];
      })),
  ];
}

export type Drawn = { id: string; data: Float32Array<ArrayBuffer> };
export const drawJob = ([id, recipe]: Job): Drawn => ({ id, data: bake(recipe) as Float32Array<ArrayBuffer> });

/** Everything that lives in the sea, in the order in which it is worked out: who moves first, what follows, the effects last. */
import type { ScenePart } from "../parts.ts";
import { createEffects } from "./effects/part.ts";
import { createBubbles } from "./effects/film.ts";
import { createLife } from "./life/part.ts";
import { createPets } from "./pets.ts";
import { createShared } from "./shared.ts";
import { createSwimmer } from "./swimmer/part.ts";

export function createCreatures(): ScenePart[] {
  const shared = createShared(), life = createLife();
  return [createSwimmer(shared), life, createPets(shared), createBubbles(), createEffects(shared, life.isDizzy)];
}

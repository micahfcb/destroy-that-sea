/** Everything of the sea itself, in the order it is updated. The engine sees it as one part. */
import { Group } from "three";
import type { SwimSetup, Tier } from "../contract.ts";
import { lookOf } from "./cities/index.ts";
import type { CityLook } from "./cities/look.ts";
import { smooth } from "./ease.ts";
import { createHorizon } from "./horizon.ts";
import { sea } from "./kit.ts";
import type { Frame, ScenePart } from "./parts.ts";
import { createScenery } from "./scenery.ts";
import { setAtmosphere } from "./water/atmosphere.ts";
import { createBackdrop } from "./water/backdrop.ts";
import { createDrifters } from "./water/drifters.ts";
import { createFloor } from "./water/floor.ts";
import { setLand } from "./water/land.ts";
import { createShafts, shineBeam } from "./water/light.ts";
import { createSpecks } from "./water/specks.ts";
import { createSurface } from "./water/surface.ts";
import { paintRipples, paintTile } from "./water/textures.ts";
import { createWaterline } from "./water/waterline.ts";

const SHARP: Record<Tier, number> = { low: 2, mid: 4, high: 8 };

export function createWorld() {
  const group = new Group();
  group.name = "sea";
  const backdrop = createBackdrop(), floor = createFloor(), surface = createSurface(), shafts = createShafts(), specks = createSpecks();
  const drifters = createDrifters(), scenery = createScenery(), horizon = createHorizon(), waterline = createWaterline();
  group.add(backdrop.mesh, floor.mesh, surface.group, shafts.mesh, specks.mesh, drifters.group, scenery.group, horizon.group, waterline.mesh);
  const moving = [floor, surface, shafts, specks, drifters, scenery, horizon, waterline], tiered = [floor, surface, shafts, specks, drifters, scenery];
  const extras = new Map<CityLook, ScenePart>();
  let ripples: ReturnType<typeof paintRipples> | null = null, tier: Tier = "high", dusk = 0;

  return {
    group,
    /** The slow work before a swim, one piece per call of `pause`, so the loading picture keeps moving. */
    async prepare(setup: SwimSetup, look: string, bubbleLook: string, tiers: Tier[], pause: () => Promise<void>) {
      if (!sea.tile.value) { sea.tile.value = paintTile(SHARP[tier]); await pause(); }
      if (!ripples) { surface.setRipples((ripples = paintRipples(SHARP[tier]))); await pause(); }
      // The title always shows the beach, so its scenery stays ready.
      const looks = [...new Set([...setup.themes, "beach" as const].map(lookOf))];
      for (const t of tiers) { scenery.warm(looks, t); await pause(); }
      scenery.use(looks);
      for (const [one, part] of extras) part.group.visible = looks.includes(one);
      for (const one of looks) {
        if (one.extra && !extras.has(one)) { const part = one.extra(); part.setTier(tier); extras.set(one, part); group.add(part.group); }
        await extras.get(one)?.prepare(setup, look, bubbleLook);
      }
      await pause();
      horizon.prepare(looks[0], setup.city);
    },
    /** A swim, or the title, begins now. */
    begin(seed: number, length: number) {
      setLand(length);
      scenery.restart(seed, length);
      dusk = 0;
    },
    /** Colors of this frame. The camera must have moved already. */
    light(frame: Frame, veil: number) {
      const { swim } = frame;
      // The city waits in the evening light, whatever the sea was like before.
      dusk = swim.phase === "arrival" ? smooth(0, 3, swim.phaseT) : 0;
      setAtmosphere(frame, lookOf(swim.theme), lookOf(swim.nextTheme), swim.themeMix, swim.gloom + (0.46 - swim.gloom) * dusk, veil);
    },
    update(frame: Frame) {
      for (const part of moving) part.update(frame);
      shineBeam();
      for (const part of extras.values()) if (part.group.visible) part.update(frame);
    },
    setTier(value: Tier) {
      tier = value;
      for (const part of tiered) part.setTier(value);
      for (const part of extras.values()) part.setTier(value);
    },
    dispose() {
      for (const part of [backdrop, floor, surface, shafts, specks, drifters, scenery, waterline, ...extras.values()]) part.dispose();
      sea.tile.value?.dispose();
      ripples?.dispose();
      sea.tile.value = null;
    },
  };
}

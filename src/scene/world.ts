/** Everything of the sea itself, in the order it is updated. The engine sees it as one part. */
import { Group, type Object3D } from "three";
import type { SwimSetup, Tier } from "../contract.ts";
import { loadLook, lookOf } from "./cities/index.ts";
import type { CityLook } from "./cities/look.ts";
import { mix, smooth } from "./ease.ts";
import { createHorizon } from "./horizon.ts";
import { cover, glows, lamps, sea } from "./kit.ts";
import { createMarks } from "./marks.ts";
import type { Frame, ScenePart } from "./parts.ts";
import { createScenery } from "./scenery.ts";
import { findSeas, seas } from "./seas.ts";
import { setAtmosphere } from "./water/atmosphere.ts";
import { createBackdrop } from "./water/backdrop.ts";
import { createDrifters } from "./water/drifters.ts";
import { createFloor } from "./water/floor.ts";
import { setLand } from "./water/land.ts";
import { paintIce } from "./water/iceMap.ts";
import { createShafts, shineBeam } from "./water/light.ts";
import { createSpecks } from "./water/specks.ts";
import { createSurface } from "./water/surface.ts";
import { paintRipples, paintTile } from "./water/textures.ts";
import { createWaterline } from "./water/waterline.ts";

const SHARP: Record<Tier, number> = { low: 2, mid: 4, high: 8 };

export function createWorld(warm: (what: Object3D, current: () => boolean) => Promise<void>) {
  const group = new Group(), open = new Group();
  group.name = "sea";
  const backdrop = createBackdrop(), floor = createFloor(), surface = createSurface(), shafts = createShafts(), specks = createSpecks();
  const drifters = createDrifters(), scenery = createScenery(), horizon = createHorizon(warm), waterline = createWaterline(), marks = createMarks();
  open.add(backdrop.mesh, floor.mesh, surface.group, shafts.mesh, specks.mesh, drifters.group, scenery.group, scenery.shade, horizon.group, waterline.mesh);
  group.add(open, marks.group);
  const moving = [surface, shafts, specks, drifters, scenery, horizon, waterline], tiered = [floor, surface, shafts, specks, drifters, scenery];
  const extras = new Map<CityLook, ScenePart>();
  const ground = new Set<string>();
  let ripples: ReturnType<typeof paintRipples> | null = null, tier: Tier = "high", dusk = 0, low = 0;

  function keepExtras(looks: readonly CityLook[]) {
    for (const [one, part] of extras) {
      if (looks.includes(one)) continue;
      open.remove(part.group);
      part.dispose();
      extras.delete(one);
    }
  }

  return {
    group,
    groundMaps: () => ground,
    retainedMaps: floor.retainedMaps,
    async leaveSwim() {
      ground.clear();
      keepExtras([]);
      await Promise.all([scenery.use([]), floor.dress(tier, [])]);
    },
    /** The slow work before a swim, one piece per call of `pause`, so the loading picture keeps moving. */
    async prepare(setup: SwimSetup, look: string, bubbleLook: string, pause: () => Promise<void>, menu = false) {
      const code = Promise.all([...setup.themes, setup.city].map(loadLook));
      if (!sea.tile.value) { sea.tile.value = paintTile(SHARP[tier]); await pause(); }
      await code;
      if (!ripples) { surface.setRipples((ripples = paintRipples(SHARP[tier]))); await pause(); }
      if (!sea.iceMap.value && setup.themes.some((t) => lookOf(t).ceiling)) { sea.iceMap.value = paintIce(SHARP[tier]); await pause(); }
      const looks = [...new Set(setup.themes.map(lookOf))];
      ground.clear();
      for (const { ground: { map } } of looks) if (map) ground.add(map);
      // Only a designed mix has kinds of its own.
      const own = setup.themes.length > 1 ? lookOf(setup.city).mix?.own : undefined;
      await Promise.all([scenery.use(own ? [...looks, own] : looks, setup.first === false), floor.dress(tier, looks)]);
      keepExtras(looks);
      for (const one of looks) {
        if (one.extra && !extras.has(one)) { const part = one.extra(); part.setTier(tier); extras.set(one, part); open.add(part.group); }
        await extras.get(one)?.prepare(setup, look, bubbleLook);
      }
      await pause();
      if (!menu) await horizon.prepare(setup.city);
    },
    /** A swim, or the title, begins now. */
    begin(seed: number, length: number) {
      setLand(length);
      scenery.restart(seed, length);
      dusk = 0;
    },
    /** Colors of this frame. The camera must have moved already. */
    light(frame: Frame, veil: number) {
      const { swim, show } = frame;
      // The city waits in the evening light, whatever the sea was like before.
      dusk = swim.phase === "arrival" ? smooth(0, 3, swim.phaseT) : 0;
      // On the map each city lies under its own sky.
      const map = show?.type === "map" ? show : null, { mist, sky } = horizon.aim(frame);
      findSeas(swim, frame.dt, dusk);
      setAtmosphere(frame, map ? lookOf("beach") : seas.here, map ? lookOf(map.city) : seas.ahead, map ? sky : seas.share, swim.gloom + (0.46 - swim.gloom) * dusk, veil);
      // Without spilling light the deep would look darker on the lowest tier, so it gets that much more of its own.
      sea.curve.value.x *= 1 + 0.07 * low * swim.gloom;
      // A city that is still a secret, or on its way, lies in mist: far things lose themselves in the color of the sky.
      sea.fog.value.y = map ? mix(0.02, 0.075, mist) : mix(0.003, 0.02, dusk);
      sea.curve.value.x *= mix(1, 0.8, mist);
      sea.curve.value.z *= mix(1, 0.72, mist);
    },
    update(frame: Frame) {
      // Before a city the picture belongs to the town: what lives under water leaves it when the camera has come up.
      const { show, swim } = frame, above = (show?.type === "map" || swim.phase === "arrival") && frame.camera.position.y > -0.1;
      scenery.group.visible = scenery.shade.visible = drifters.group.visible = specks.mesh.visible = !above;
      sea.calm.value = above ? 0.94 : 0;
      floor.update(frame, seas.here, seas.ahead, seas.share);
      for (const part of moving) part.update(frame);
      shineBeam();
      for (const part of extras.values()) if (part.group.visible) part.update(frame);
      // Inside a boss nothing of the sea is seen. It lives on, so that it is there at once when the way out opens.
      open.visible = !cover.on;
      if (cover.on) { glows.clear(); lamps.clear(); }
      cover.was = cover.on;
      cover.on = false;
      marks.update(frame);
    },
    setTier(value: Tier) {
      tier = value;
      low = value === "low" ? 1 : 0;
      sea.rich.value = value === "low" ? 0 : 1;
      for (const part of tiered) part.setTier(value);
      for (const part of extras.values()) part.setTier(value);
    },
    dispose() {
      for (const part of [backdrop, floor, surface, shafts, specks, drifters, scenery, horizon, waterline, marks, ...extras.values()]) part.dispose();
      sea.tile.value?.dispose();
      ripples?.dispose();
      sea.tile.value = null;
    },
  };
}

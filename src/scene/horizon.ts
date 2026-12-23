/** The city at the end: how far away it seems, from a shine on the horizon to right in front of the swimmer. Also the view of a city on the map. */
import { Group } from "three";
import type { CityId } from "../contract.ts";
import { hasLook, lookOf } from "./cities/index.ts";
import type { Skyline } from "./cities/look.ts";
import { shadowCity } from "./cities/shadows.ts";
import { clamp, mix, smooth } from "./ease.ts";
import { glows, sea } from "./kit.ts";
import type { Frame } from "./parts.ts";
import { land } from "./water/land.ts";

const FAR = 430, NEAR = 165, HERE = 36, SECONDS = 6;
/** Distance on the map. */
const VIEW = 58;

export function createHorizon() {
  const group = new Group(), built = new Map<string, Skyline>();
  group.name = "city";
  let city: Skyline | null = null, from = NEAR, arriving = false;

  /** Builds a city once and keeps it. A mixed sea leads to the shape of its own name, a known city to its real one. */
  function choose(id: CityId, locked: boolean) {
    const real = hasLook(id) && !locked, key = `${id} ${real}`;
    if (!built.has(key)) built.set(key, real ? lookOf(id).skyline() : shadowCity(id));
    const next = built.get(key)!;
    if (next === city) return;
    if (city) group.remove(city.group);
    city = next;
    group.add(city.group);
  }

  return {
    group,
    prepare(id: CityId) { choose(id, false); },
    update(frame: Frame) {
      sea.townLight.value.setRGB(0, 0, 0);
      const { swim, show } = frame, map = show?.type === "map" ? show : null, last = swim.phase === "arrival";
      if (map) choose(map.city, map.locked);
      else if (!show) choose(swim.setup.city, false);
      if (!city) return;
      let distance = mix(FAR, NEAR, clamp(swim.progress * 1.08));
      if (map) distance = VIEW;
      else if (last) {
        if (!arriving) from = distance;
        distance = mix(from, HERE, smooth(0, SECONDS, swim.phaseT));
      }
      arriving = last;
      // The ground rises to a beach in front of the city, once the city is near enough.
      land.shape.value.z = last || map ? frame.z + distance : 1e5;
      group.visible = map !== null || (show === null && (frame.camera.position.y > -0.2 || distance < 130));
      if (!group.visible) return;
      city.group.position.z = -distance;
      const night = last || map ? 1 : smooth(0, 0.5, swim.gloom);
      city.update(frame, distance, night);
      sea.town.value.x = distance;
      sea.townLight.value.setHex(city.light[0]).multiplyScalar(city.light[1] * night);
      // Banks of mist drift over the water in front of a city that is still a secret.
      if (map?.locked) for (let i = 0; i < 9; i++) {
        const x = (((i * 23 + frame.time * (0.8 + (i % 3) * 0.5)) % 130) + 130) % 130 - 65;
        glows.addFar(x, 1.5 + (i % 3) * 1.6, -distance + 12 - (i % 4) * 5, 15 + (i % 3) * 4, 0x6f86b8, 0.2);
      }
    },
  };
}

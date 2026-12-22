/** The city at the end: how far away it seems, from a shine on the horizon to right in front of the swimmer. */
import { Group } from "three";
import type { CityId } from "../contract.ts";
import type { CityLook, Skyline } from "./cities/look.ts";
import { clamp, mix, smooth } from "./ease.ts";
import { sea } from "./kit.ts";
import type { Frame } from "./parts.ts";
import { land } from "./water/land.ts";

const FAR = 430, NEAR = 165, HERE = 36, SECONDS = 5;

export function createHorizon() {
  const group = new Group(), built = new Map<CityLook, Skyline>();
  group.name = "city";
  let city: Skyline | null = null, shown: CityId | null = null, from = NEAR, arriving = false;
  return {
    group,
    /** Builds the city once and keeps it for the next swim. */
    prepare(look: CityLook, id: CityId) {
      if (shown === id) return;
      if (city) group.remove(city.group);
      if (!built.has(look)) built.set(look, look.skyline());
      city = built.get(look)!;
      group.add(city.group);
      shown = id;
    },
    update(frame: Frame) {
      sea.townLight.value.setRGB(0, 0, 0);
      if (!city) return;
      const { swim } = frame, last = swim.phase === "arrival";
      let distance = mix(FAR, NEAR, clamp(swim.progress * 1.08));
      if (last) {
        if (!arriving) from = distance;
        distance = mix(from, HERE, smooth(0, SECONDS, swim.phaseT));
      }
      arriving = last;
      // The ground rises to a beach in front of the city, once the city is near enough.
      land.shape.value.z = last ? frame.z + distance : 1e5;
      group.visible = frame.show === null && (frame.camera.position.y > -0.6 || distance < 130);
      if (!group.visible) return;
      group.position.set(0, 0, 0);
      city.group.position.z = -distance;
      const night = last ? 1 : smooth(0, 0.5, swim.gloom);
      city.update(frame, distance, night);
      sea.town.value.x = distance;
      sea.townLight.value.setHex(city.light[0]).multiplyScalar(city.light[1] * night);
    },
  };
}

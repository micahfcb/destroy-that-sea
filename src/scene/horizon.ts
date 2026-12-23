/** The city at the end: how far away it seems, from a shine on the horizon to right in front of the swimmer. Also the view of a city on the map. */
import { Group, type Object3D } from "three";
import type { CityId } from "../contract.ts";
import { hasLook, knowsLook, loadLook, lookOf } from "./cities/index.ts";
import type { Skyline } from "./cities/look.ts";
import { shadowCity } from "./cities/shadows.ts";
import { clamp, mix, smooth } from "./ease.ts";
import { glows, sea } from "./kit.ts";
import { modelRequests, releasePicture } from "./models.ts";
import type { Frame } from "./parts.ts";
import { land } from "./water/land.ts";

const FAR = 430, NEAR = 165, HERE = 36, SECONDS = 6;
/** Distance on the map. */
const VIEW = 58;
/** Seconds in which the mist lifts from a city that has just arrived. */
const LIFT = 0.8;

/** `warm` gets a new city ready on the graphics chip, so that its first frame is as quick as the next. */
export function createHorizon(warm: (what: Object3D, current: () => boolean) => Promise<void>) {
  const group = new Group();
  group.name = "city";
  let city: Skyline | null = null, from = NEAR, arriving = false;

  /** The city on the map, how much of the mist that hides a late one is left, and how much its own sky has come in. */
  let shown: CityId | null = null, mist = 0, sky = 1;
  let id: CityId | null = null, locked = false, ready = false, revision = 0, retry = false;

  function setCity(next: Skyline | null) {
    if (city) { group.remove(city.group); releasePicture(city.group); }
    city = next;
    if (city) group.add(city.group);
  }
  async function fetchCity(target: CityId, version: number, onMap: boolean) {
    let built: Skyline | null = null;
    try {
      const look = await loadLook(target);
      if (!look || version !== revision || locked) return;
      const request = modelRequests(look.skyline);
      built = request.picture;
      await request.ready;
      if (version !== revision) return;
      if (onMap) await warm(built.group, () => version === revision);
      if (version !== revision) return;
      setCity(built);
      built = null;
      ready = true;
    } catch (error) { console.warn("city:", error); }
    finally { if (built) releasePicture(built.group); }
  }

  function choose(next: CityId | null, secret = false) {
    if (next === id && secret === locked) return false;
    id = next;
    locked = secret;
    ready = false;
    revision++;
    setCity(next ? shadowCity(next) : null);
    return true;
  }
  const connected = () => { retry = true; };
  window.addEventListener("online", connected);

  return {
    group,
    /** Before a swim. The look must have been asked for already. */
    async prepare(target: CityId) {
      choose(target);
      if (!ready) await fetchCity(target, ++revision, false);
    },
    /** Before the light of a frame is set: mist and own sky of the city on the map, 0 to 1. */
    aim({ show, dt }: Frame) {
      if (show?.type !== "map") { shown = null; mist = 0; sky = 1; return { mist, sky }; }
      const { city: target, locked: secret } = show;
      const changed = choose(target, secret);
      const waits = !secret && knowsLook(target) && !ready, known = hasLook(target) || !knowsLook(target);
      const entering = target !== shown || changed;
      if (entering) {
        shown = target;
        mist = waits ? 1 : 0;
        sky = known ? 1 : 0;
      } else {
        if (!waits) mist = Math.max(0, mist - dt / LIFT);
        if (known) sky = Math.min(1, sky + dt / LIFT);
      }
      if ((entering || retry) && (secret || !ready)) void (secret ? loadLook(target) : fetchCity(target, ++revision, true));
      retry = false;
      if (secret) mist = 1;
      return { mist: smooth(0, 1, mist), sky: smooth(0, 1, sky) };
    },
    update(frame: Frame) {
      sea.townLight.value.setRGB(0, 0, 0);
      const { swim, show } = frame, map = show?.type === "map" ? show : null, last = swim.phase === "arrival";
      if (show && !map) choose(null);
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
    dispose() { window.removeEventListener("online", connected); revision++; setCity(null); },
  };
}

import type { PlainCity, Swim, Thing } from "../contract.ts";
import { CITIES } from "./cities/index.ts";
import type { Loops } from "./loops.ts";
import type { Mixer } from "./mixer.ts";
import type { HazardSound } from "./music/band.ts";
import { placeOf } from "./place.ts";
import { cityHazard } from "./sounds.ts";
import { BIG, NORMAL } from "./voices.ts";

type Known = { city: PlainCity; sound: HazardSound } | null;
/** Farther away than this, in metres, a beat only adds noise. */
const BEAT_NEAR = 45;

/** Listens to the hazards of the cities in this sea: what they hum, when they switch on, when you touch them. */
export class HazardEars {
  private mixer: Mixer;
  private known = new Map<string, Known>();
  private cities = "";
  private on = new Set<number>();
  private inside = new Set<number>();
  /** Many of a kind share one loop: the nearest gives volume and side. */
  private hums = new Map<string, { gain: number; side: number }>();

  constructor(mixer: Mixer) {
    this.mixer = mixer;
  }

  /** The own warning of a hazard, or null for the general one. */
  warning(skin: string, swim: Swim): string | null {
    const found = this.find(skin, swim);
    return found?.sound.warn ? cityHazard(found.city, found.sound.name, "warn") : null;
  }

  look(swim: Swim, loops: Loops): void {
    const { me } = swim;
    for (const t of swim.things) {
      if (t.kind !== "hazard" || t.z < me.z - 12 || t.mood === "gone") continue;
      const found = this.find(t.skin, swim);
      if (!found) continue;
      const { city, sound } = found, place = placeOf(t.x, t.y, Math.max(t.z - t.hz, Math.min(me.z, t.z + t.hz)), me);
      if (sound.loop) {
        const id = cityHazard(city, sound.name, "loop");
        if (place.gain > (this.hums.get(id)?.gain ?? 0)) this.hums.set(id, { ...place });
      }
      if (sound.beat && edge(this.on, t.id, t.a >= 0.5) && t.z - me.z < BEAT_NEAR)
        this.mixer.play(cityHazard(city, sound.name, "beat"), "sea", NORMAL, Math.max(0.4, place.gain), 1, place.side);
      if (sound.touch && edge(this.inside, t.id, holds(t, swim)))
        this.mixer.play(cityHazard(city, sound.name, "touch"), "sea", BIG, 1, 0.95 + Math.random() * 0.1);
    }
    for (const [id, { gain, side }] of this.hums) loops.play(id, "sea", gain, side);
    this.hums.clear();
  }

  /** True if the hazard at this place, off which the swimmer bounced, has a sound of its own. */
  bounced(x: number, y: number, z: number, swim: Swim): boolean {
    const t = swim.things.find((h) => h.kind === "hazard" && h.x === x && h.y === y && h.z === z);
    const found = t && this.find(t.skin, swim);
    if (!t || !found?.sound.touch) return false;
    // look() may see the same touch a moment later, so it counts as heard.
    if (edge(this.inside, t.id, true)) this.mixer.play(cityHazard(found.city, found.sound.name, "touch"), "sea", BIG);
    return true;
  }

  forget(): void {
    this.on.clear();
    this.inside.clear();
  }

  private find(skin: string, swim: Swim): Known {
    const themes = swim.setup.themes, all = themes.join();
    if (all !== this.cities) {
      this.cities = all;
      this.known.clear();
    }
    let known = this.known.get(skin);
    if (known === undefined) {
      known = null;
      for (const city of themes) {
        const sound = CITIES[city].hazards?.find((h) => h.skin.test(skin));
        if (sound) { known = { city, sound }; break; }
      }
      this.known.set(skin, known);
    }
    return known;
  }
}

/** True only at the moment when something begins. */
function edge(set: Set<number>, id: number, now: boolean): boolean {
  if (!now) { set.delete(id); return false; }
  if (set.has(id)) return false;
  set.add(id);
  return true;
}
const holds = (t: Thing, { me }: Swim): boolean =>
  Math.abs(t.x - me.x) < t.hx + 0.3 && Math.abs(t.y - me.y) < t.hy + 0.3 && Math.abs(t.z - me.z) < t.hz + 0.6;

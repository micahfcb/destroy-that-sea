/** Water light for the test page: the beach's own colors, so creatures can be judged alone but in true light. */
import { Color, type Scene } from "three";
import { beach } from "../src/scene/cities/beach.ts";
import type { Light, Water } from "../src/scene/cities/look.ts";
import { sea } from "../src/scene/kit.ts";
import { createBackdrop } from "../src/scene/water/backdrop.ts";
import { paintTile } from "../src/scene/water/textures.ts";

const TO: [Exclude<keyof Water, "grade">, Color][] = [
  ["top", sea.top.value], ["mid", sea.mid.value], ["low", sea.low.value], ["sun", sea.sunGlow.value], ["skyTop", sea.skyTop.value],
  ["skyLow", sea.skyLow.value], ["above", sea.lightTop.value], ["below", sea.lightLow.value], ["key", sea.lightKey.value],
];
const lit = (l: Light) => new Color(l[0]).multiplyScalar(l[1]);
const { sunny, deep } = beach.water;

export function setSea(gloom: number): void {
  sea.tile.value ??= paintTile(256);
  sea.gloom.value = gloom;
  for (const [part, to] of TO) to.copy(lit(sunny[part])).lerp(lit(deep[part]), gloom);
  sea.rim.value = gloom * 0.85;
  sea.caustics.value = 1 - gloom;
  sea.lamp.value.set(0, -2.6, 9, gloom * 1.5);
}
export function addBackdrop(scene: Scene): void { scene.add(createBackdrop().mesh); }

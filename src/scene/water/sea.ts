/** The state of the sea that every shader reads. `atmosphere.ts` sets it once per frame, nobody else writes it. */
import { Color, Vector3, Vector4, type Texture } from "three";

const color = () => ({ value: new Color(0, 0, 0) });

/** One object for all materials: each material holds the same references, so one write reaches all of them. */
export const sea = {
  time: { value: 0 },
  /** 0 sunny, 1 glowing deep. */
  gloom: { value: 0 },
  /** Metres swum, wrapped to TILE_WRAP, so patterns stay fixed to the sea while the world slides past. */
  travel: { value: 0 },
  /** The swimmer. Living things light up more when it is close. */
  me: { value: new Vector3() },

  // Water color by direction of view: up, level, down. Haze and backdrop share it, so nothing pops into view.
  top: color(), mid: color(), low: color(),
  sunGlow: color(),
  /** Where the sun or the moon is seen. */
  sunDir: { value: new Vector3(0.22, 0.42, -0.88).normalize() },
  skyTop: color(), skyLow: color(),

  /** Haze per metre in water, haze per metre in air, and the distance where everything has gone. */
  fog: { value: new Vector3(0.0155, 0.003, 84) },

  // Light on things: from above, from below, and the main light over the camera's shoulder.
  lightTop: color(), lightLow: color(), lightKey: color(),
  keyDir: { value: new Vector3(-0.36, 0.84, 0.42).normalize() },
  /** Strength of the edge light and of the moving light patterns. */
  rim: { value: 0 },
  caustics: { value: 1 },

  /** The swimmer's lamp: place and power, and where it points. */
  lamp: { value: new Vector4() },
  lampDir: { value: new Vector3(0, -0.05, -1).normalize() },

  /** The city whose lights lie on the water. x: distance, y: half width, z: height, all in metres. */
  town: { value: new Vector3(1000, 45, 14) },
  townLight: color(),

  /** r: light pattern, g: smooth noise, b: sand ripples, a: scattered glowing dots. Repeats without a seam. */
  tile: { value: null as Texture | null },
};

/** Every pattern scale divides this length, so wrapping `travel` never shows. */
export const TILE_WRAP = 240;

/** The same values under the names that the shaders use. */
export const seaUniforms = {
  uTime: sea.time, uGloom: sea.gloom, uTravel: sea.travel, uMe: sea.me,
  uTop: sea.top, uMid: sea.mid, uLow: sea.low, uSunGlow: sea.sunGlow, uSunDir: sea.sunDir,
  uSkyTop: sea.skyTop, uSkyLow: sea.skyLow, uFog: sea.fog,
  uLightTop: sea.lightTop, uLightLow: sea.lightLow, uLightKey: sea.lightKey, uKeyDir: sea.keyDir,
  uRim: sea.rim, uCaustics: sea.caustics, uLamp: sea.lamp, uLampDir: sea.lampDir, uTile: sea.tile,
};

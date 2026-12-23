/** The state of the sea that every shader reads. `atmosphere.ts` sets it once per frame, nobody else writes it. */
import { Color, Vector2, Vector3, Vector4, type Texture } from "three";

/** Colored lights that reach the shaders at one time. */
export const LAMPS = 6;

const color = () => ({ value: new Color(0, 0, 0) });

/** One object for all materials: each material holds the same references, so one write reaches all of them. */
export const sea = {
  /** Colored light of glowing things nearby, see lamps.ts. w: one divided by the reach, squared. */
  lampAt: { value: Array.from({ length: LAMPS }, () => new Vector4(0, 1e3, 0, 1)) },
  lampTint: { value: Array.from({ length: LAMPS }, () => new Color(0, 0, 0)) },

  time: { value: 0 },
  /** 0 sunny, 1 glowing deep. */
  gloom: { value: 0 },
  /** Metres swum, wrapped to TILE_WRAP, so patterns stay fixed to the sea while the world slides past. */
  travel: { value: 0 },
  /** 1 when a material may look at a picture more often, 0 on the lowest tier. */
  rich: { value: 1 },
  /** The swimmer. Living things light up more when it is close. */
  me: { value: new Vector3() },

  // Water color by direction of view: up, level, down. Haze and backdrop share it, so nothing pops into view.
  top: color(), mid: color(), low: color(),
  sunGlow: color(),
  /** Where the sun or the moon is seen: ahead and to the right, so the way is lit from the side and a little from behind. */
  sunDir: { value: new Vector3(0.4, 0.42, -0.82).normalize() },
  skyTop: color(), skyLow: color(),

  /** Haze per metre in water, haze per metre in air, and the distance where everything has gone. */
  fog: { value: new Vector3(0.0155, 0.003, 84) },

  // Light on things: from above, from below, and the main light from the side of the sun.
  lightTop: color(), lightLow: color(), lightKey: color(),
  keyDir: { value: new Vector3(0.66, 0.68, -0.2).normalize() },
  /** How much light spills over the edge of bright things, and how bright they must be. */
  spill: { value: new Vector2(0.5, 0.75) },
  /** Strength of the edge light and of the moving light patterns. */
  rim: { value: 0 },
  caustics: { value: 1 },

  /** How much the sunlight gathers in pools, 0 to 1. */
  pools: { value: 0.85 },

  // The finish of the picture, see `finish` in glsl.ts.
  /** Exposure, contrast, strength of color, darkness of the corners. */
  curve: { value: new Vector4(1, 0.2, 1.1, 0.4) },
  shadeTint: color(), shineTint: { value: new Color(1, 1, 1) },
  /** One divided by the size of the picture in real pixels. */
  screen: { value: new Vector2(1 / 1280, 1 / 800) },

  /** The swimmer's lamp: place and power, where it points, and its warm light. */
  lamp: { value: new Vector4() },
  /** Soft light from the eye on what is close to the swimmer, also by day, so that the hero never sinks into the shade. */
  fill: { value: 1.3 },
  lampColor: { value: new Color(1, 0.84, 0.58) },
  lampDir: { value: new Vector3(0, -0.05, -1).normalize() },

  /** An open target of a boss on the screen: x, y and radius in real pixels, and how much of the things before it is taken away. */
  peek: { value: new Vector4() },
  /** Share of the surface that lies under ice, 0 to 1, and the picture of its plates. */
  ice: { value: 0 }, iceMap: { value: null as Texture | null },
  /** How much the water hides what lies in it, seen from above, 0 to 1. For the view of a city. */
  calm: { value: 0 },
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
  uTime: sea.time, uGloom: sea.gloom, uTravel: sea.travel, uMe: sea.me, uRich: sea.rich,
  uTop: sea.top, uMid: sea.mid, uLow: sea.low, uSunGlow: sea.sunGlow, uSunDir: sea.sunDir,
  uSkyTop: sea.skyTop, uSkyLow: sea.skyLow, uFog: sea.fog,
  uLightTop: sea.lightTop, uLightLow: sea.lightLow, uLightKey: sea.lightKey, uKeyDir: sea.keyDir,
  uRim: sea.rim, uCaustics: sea.caustics, uLamp: sea.lamp, uLampDir: sea.lampDir, uTile: sea.tile,
  uPools: sea.pools, uCurve: sea.curve, uShadeTint: sea.shadeTint, uShineTint: sea.shineTint, uScreen: sea.screen, uLampColor: sea.lampColor, uFill: sea.fill,
  uPeek: sea.peek, uLampAt: sea.lampAt, uLampTint: sea.lampTint,
};

/** Set `on` in every frame in which something closed stands around the camera, as the inside of a boss. Then the sea is neither drawn nor lit in the next frame. */
export const cover = { on: false, /** So it was in the last frame. For parts that are worked out before the boss. */ was: false };

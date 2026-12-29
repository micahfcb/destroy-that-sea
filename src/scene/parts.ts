/** How the picture is split. Every visible group (water, swimmer, animals, a city, a boss) is one ScenePart. */
import type { Camera, Object3D } from "three";
import type { BossLesson, LookId, Show, Swim, SwimEvent, SwimSetup, Tier } from "../contract.ts";

/**
 * One frame for all parts. The world moves past the swimmer: a thing at sim (x, y, z) is drawn at
 * (x, y, frame.z - z), so the swimmer is always at world z = 0 and forward is -z.
 */
export type Frame = {
  swim: Swim;
  /** The swimmer's smoothed place. Use these, not swim.me, or things will tremble. */
  x: number; y: number; z: number;
  /** Seconds of a fixed step to add to moving things: place = p + v * lead. */
  lead: number;
  dt: number;
  time: number;
  camera: Camera;
  reduced: boolean;
  bossLesson?: BossLesson;
  /** Late art can be installed now, between hazards and before the boss. */
  warming?: boolean;
  /**
   * What is shown when nobody swims, or null during a swim. `swim` is then a stand-in without things:
   * "title": the swimmer swims slowly ahead at (x, y). "shop": it floats in place at (x, y), and the part
   * that draws it turns it slowly around y and shows `show.look`, `show.pet` and the upgrades.
   */
  show: Show | null;
};

export type ScenePart = {
  group: Object3D;
  /** Builds what one swim needs. Called before the swim, never during it. May be called again for another swim. */
  prepare(setup: SwimSetup, look: LookId, bubbleLook: LookId): void | Promise<void>;
  /** The map no longer needs this swim's private art. */
  leaveSwim?(): void;
  /** A boss can appear once its picture has been built and warmed. */
  bossLoading?(): boolean;
  finishBossArt?(): Promise<void>;
  update(frame: Frame): void;
  event?(event: SwimEvent, frame: Frame): void;
  setTier(tier: Tier): void;
  dispose(): void;
};

/**
 * Order of see-through things (`renderOrder`): bubbles and effects under water 0 to 4, the surface seen from
 * above 5, light shafts 8, splashes above the water 10, glow sprites 20. Solid things keep 0, then come the
 * floor (1), the surface from below (2) and the backdrop (3), so that hidden pixels are never shaded.
 */

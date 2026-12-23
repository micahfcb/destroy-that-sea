/** What every boss picture offers. The boss file in the rules says what its acts, data and parts mean. */
import type { Object3D } from "three";
import type { Boss, SwimEvent, Tier } from "../../contract.ts";
import type { Frame } from "../parts.ts";

export type BossView = {
  group: Object3D;
  /** Builds a stand-in from what is there already. */
  prepare(): Promise<void>;
  /** Fetches its own sculpts: after a swim has begun, or before it when it starts at the boss. */
  load(): Promise<void>;
  /** Draws one frame. An act it does not know must look calm, not broken. */
  update(boss: Boss, frame: Frame): void;
  event?(event: SwimEvent, frame: Frame): void;
  setTier(tier: Tier): void;
  dispose(): void;
};

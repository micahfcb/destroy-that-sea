/** All animals or things of one species: one draw call for the near ones and one, much lighter, for the far ones. */
import { Group, type Matrix4 } from "three";
import type { Tier } from "../../../contract.ts";
import { Shoal, swimming, type Pose } from "../build/bend.ts";
import type { Species } from "../cast/species.ts";

/** How coarse the triangles are, and from how many metres on the light shape is enough. */
const NEAR_FINE = 1.12, FAR_FINE = 2.1;
const SWITCH: Record<Tier, number> = { low: 8, mid: 21, high: 32 };

export class Herd {
  readonly group = new Group();
  readonly species: Species;
  private near: Shoal;
  /** Missing when the species has only one shape. */
  private far: Shoal | null = null;
  private from = SWITCH.mid;

  constructor(species: Species) {
    this.species = species;
    const material = swimming(species.build, { clear: true, ...species.look });
    const near = species.model(NEAR_FINE), far = species.model(FAR_FINE);
    this.near = new Shoal(near.geometry(), material, species.room);
    this.group.add(this.near.mesh);
    if (far.triangles > near.triangles * 0.9) return;
    this.far = new Shoal(far.geometry(), material, species.room);
    this.group.add(this.far.mesh);
  }

  setTier(tier: Tier): void { this.from = SWITCH[tier]; }
  begin(): void { this.near.begin(); this.far?.begin(); }
  /** `ahead`: metres between the swimmer and its nearest end. */
  put(place: Matrix4, pose: Pose, ahead: number): void { ((ahead > this.from && this.far) || this.near).put(place, pose); }
  end(): void { this.near.end(); this.far?.end(); }
  dispose(): void { this.near.dispose(); this.far?.dispose(); }
}

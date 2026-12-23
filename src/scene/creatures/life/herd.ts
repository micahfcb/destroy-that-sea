/** All animals or things of one species: one draw call for the near ones and one, much lighter, for the far ones. */
import { Group, type Matrix4 } from "three";
import type { Tier } from "../../../contract.ts";
import { Shoal, swimming, type Pose } from "../build/bend.ts";
import type { Sculpted } from "../build/sculpted.ts";
import type { Species } from "../cast/species.ts";

/** How coarse the triangles are, and from how many metres on the light shape is enough. */
const NEAR_FINE = 1.12, FAR_FINE = 2.1;
const SWITCH: Record<Tier, number> = { low: 12, mid: 21, high: 32 };

export class Herd {
  readonly group = new Group();
  readonly species: Species;
  readonly sculpted: boolean;
  private near: Shoal;
  /** Missing when the species has only one shape. */
  private far: Shoal | null = null;
  /** Takes the place of the near shape on the lowest tier. */
  private mid: Shoal | null = null;
  private low = false;
  private from = SWITCH.mid;

  constructor(species: Species, sculpted?: Sculpted) {
    this.species = species;
    this.sculpted = !!sculpted;
    if (sculpted) {
      const skin = species.skin?.(sculpted.maps) ?? swimming(species.build, { clear: true, vertexColors: false, gloss: 1, ...species.look, ...sculpted.maps });
      this.near = new Shoal(sculpted.near, skin, species.room);
      this.group.add(this.near.mesh);
      if (sculpted.mid) { this.mid = new Shoal(sculpted.mid, skin, species.room); this.group.add(this.mid.mesh); }
      if (!sculpted.far) return;
      this.far = new Shoal(sculpted.far, skin, species.room);
      this.group.add(this.far.mesh);
      return;
    }
    const material = species.skin?.({}) ?? swimming(species.build, { clear: true, ...species.look });
    const near = species.model!(NEAR_FINE), far = species.model!(FAR_FINE);
    this.near = new Shoal(near.geometry(), material, species.room);
    this.group.add(this.near.mesh);
    if (far.triangles > near.triangles * 0.9) return;
    this.far = new Shoal(far.geometry(), material, species.room);
    this.group.add(this.far.mesh);
  }

  setTier(tier: Tier): void {
    const low = tier === "low";
    this.from = SWITCH[tier];
    if (this.mid) {
      if (low !== this.low) (low ? this.near : this.mid).mesh.geometry.dispose();
      this.near.mesh.userData.skipWarm = low;
      this.mid.mesh.userData.skipWarm = !low;
    }
    this.low = low;
  }
  /** Nothing of it was in the last picture, so its shape may change now. */
  get idle(): boolean { return !this.near.mesh.visible && !this.mid?.mesh.visible && !this.far?.mesh.visible; }
  begin(): void { this.near.begin(); this.mid?.begin(); this.far?.begin(); }
  /** `ahead`: metres between the swimmer and its nearest end. */
  put(place: Matrix4, pose: Pose, ahead: number): void { ((ahead > this.from && this.far) || (this.low && this.mid) || this.near).put(place, pose); }
  end(): void { this.near.end(); this.mid?.end(); this.far?.end(); }
  dispose(): void { this.near.dispose(); this.mid?.dispose(); this.far?.dispose(); }
}

/** Stones of the roof: the glowing cracks hang in it as broken lumps, fall down on the eel, and it spits hot ones itself. */
import { Color, DynamicDrawUsage, Euler, InstancedBufferAttribute, InstancedMesh, Matrix4, Quaternion, Vector3, type BufferGeometry } from "three";
import { toy } from "../../kit.ts";
import type { Model } from "../../models.ts";
import { blankMaps } from "../../creatures/build/sculpted.ts";

const ROOM = 48;

export class Stones {
  readonly material = toy({
    ...blankMaps(), mask: "glow", glow: 1.2, gloss: 0.8, rim: 0xff7a34, clear: true,
    vertex: { pars: "attribute float aHeat;", bend: "vGlowBoost = aHeat;" },
  });
  mesh: InstancedMesh | null = null;
  private heat = new InstancedBufferAttribute(new Float32Array(ROOM), 1).setUsage(DynamicDrawUsage);
  private n = 0;
  private place = new Matrix4();
  private turn = new Quaternion();
  private angles = new Euler();
  private at = new Vector3();
  private size = new Vector3();
  private tint = new Color();

  use(model: Model): InstancedMesh {
    const { near, maps } = model.part("eel-stone"), shape: BufferGeometry = near.clone();
    shape.deleteAttribute("color");
    shape.setAttribute("aHeat", this.heat);
    this.material.uniforms.uMap.value = maps.map;
    this.material.uniforms.uRelief.value = maps.relief;
    const mesh = (this.mesh = new InstancedMesh(shape, this.material, ROOM));
    mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    mesh.instanceColor = new InstancedBufferAttribute(new Float32Array(ROOM * 3).fill(1), 3).setUsage(DynamicDrawUsage);
    mesh.frustumCulled = false;
    mesh.count = 0;
    mesh.name = "stones";
    return mesh;
  }

  begin(): void { this.n = 0; }
  /** heat: light in its cracks. pale: how much lighter the stone itself is. */
  put(x: number, y: number, z: number, w: number, h: number, d: number, rx: number, ry: number, rz: number, heat: number, pale = 1): void {
    const { mesh } = this;
    if (!mesh || this.n >= ROOM) return;
    const i = this.n++;
    this.place.compose(this.at.set(x, y, z), this.turn.setFromEuler(this.angles.set(rx, ry, rz)), this.size.set(w, h, d));
    mesh.setMatrixAt(i, this.place);
    mesh.setColorAt(i, this.tint.setRGB(pale, pale, pale));
    this.heat.setX(i, heat);
  }
  end(): void {
    const { mesh } = this;
    if (!mesh) return;
    mesh.count = this.n;
    mesh.visible = this.n > 0;
    if (!this.n) return;
    mesh.instanceMatrix.needsUpdate = mesh.instanceColor!.needsUpdate = this.heat.needsUpdate = true;
  }
  dispose(): void { this.mesh?.geometry.dispose(); this.mesh?.dispose(); this.material.dispose(); }
}

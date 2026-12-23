/** The body of the walrus king: one mesh on bones, springs that move him, and the soft belly in the shader. */
import { BufferAttribute, BufferGeometry, Euler, Mesh, Vector3, Vector4, type Color, type ShaderMaterial } from "three";
import { boned } from "../../creatures/build/bend.ts";
import { blankMaps } from "../../creatures/build/sculpted.ts";
import { Skeleton } from "../../creatures/build/skeleton.ts";
import { loadModel, type ModelPart } from "../../models.ts";
import { PARTS, type Stance } from "./acts.ts";
import { BONE, BONES, LOOK } from "./bones.ts";

/**
 * Before the bones move him: his belly breathes and shakes like a pudding, and light sleeps in it until it can be hit.
 * Bones up to the tail are his own hide, from the helmet on they are ice.
 */
const pars = /* glsl */ `
uniform vec4 uBelly; // wobble, breath, light, time
uniform float uIce; // light of the armor`;
const bend = /* glsl */ `{
  if (aBone.x < 1.5) {
    float soft = smoothstep(-0.05, -0.75, transformed.y) * smoothstep(0.85, 0.35, abs(transformed.z + 0.1));
    float far = length(vec2(transformed.x, transformed.z + 0.1)), wave = sin(far * 8.0 - uBelly.w * 26.0);
    transformed.y -= soft * (uBelly.y + uBelly.x * 0.11 * wave);
    transformed.x *= 1.0 + soft * uBelly.y * 0.6;
    objectNormal.xz += soft * uBelly.x * 0.7 * cos(far * 8.0 - uBelly.w * 26.0) * vec2(transformed.x, transformed.z + 0.1) / max(far, 0.05);
    vGlowBoost = uBelly.z;
  } else if (aBone.x > ${(BONE.helmet - 0.5).toFixed(1)}) vGlowBoost = uIce;
}`;

export type WalrusBody = {
  mesh: Mesh; skeleton: Skeleton; belly: Vector4; ice: { value: number }; color: Color;
  /** Where he is now in his stance. */
  now: Stance;
  /** Moves the springs toward a stance. `quick` is their strength, about 60 lazy to 400 snappy. */
  follow(goal: Stance, quick: number, dt: number): void;
  /** Puts him into the stance at once. */
  jump(goal: Stance): void;
  /** Bends the bones. eyes: where he looks (x, y). */
  pose(time: number, eyeX: number, eyeY: number): void;
  load(): Promise<ModelPart>;
  ready(): boolean;
  dispose(): void;
};

export function createBody(): WalrusBody {
  const skeleton = new Skeleton(BONES), belly = new Vector4(0, 0, 0, 0), ice = { value: 1 };
  const material = boned(skeleton.matrices, { ...blankMaps(), vertexColors: false, clear: true, gloss: 0.85, rim: 0x5fb4d8 }, { pars, bend, uniforms: { uBelly: { value: belly }, uIce: ice } }) as ShaderMaterial;
  const mesh = new Mesh(new BufferGeometry(), material), { joints } = skeleton;
  mesh.frustumCulled = false;
  mesh.visible = mesh.matrixAutoUpdate = false;
  const now = {} as Stance, speed = {} as Stance;
  for (const key of PARTS) now[key] = speed[key] = 0;
  let beat = 0;
  const turn = new Euler(), lids = [1, -1].map((side) => new Vector3(LOOK.z, 0, -LOOK.x * side).normalize());
  const set = (bone: number, x: number, y: number, z: number) => { joints[bone].turn.setFromEuler(turn.set(x, y, z)); };

  return {
    mesh, skeleton, belly, ice, now, color: material.uniforms.uColor.value as Color,
    follow(goal, quick, dt) {
      const steps = Math.max(1, Math.ceil(dt / 0.009)), h = dt / steps;
      for (const key of PARTS) {
        // A face is quick and does not swing on. The body does.
        const face = key === "lid" || key === "brow" || key === "pace", k = face ? 260 : quick, damp = 2 * Math.sqrt(k) * (face ? 1 : 0.5);
        for (let i = 0; i < steps; i++) { speed[key] += ((goal[key] - now[key]) * k - speed[key] * damp) * h; now[key] += speed[key] * h; }
      }
      beat += dt * now.pace;
    },
    jump(goal) { Object.assign(now, goal); for (const key of PARTS) speed[key] = 0; },
    pose(time, eyeX, eyeY) {
      const j = joints, s = now, stroke = Math.sin(beat) * s.stroke, late = Math.sin(beat - 1.1) * s.stroke;
      j[BONE.chest].turn.setFromEuler(turn.set(s.pitch, 0, s.roll, "ZXY"));
      turn.order = "XYZ";
      // Weight: the hind end follows what the front did a moment ago.
      const drag = -speed.pitch * 0.05;
      set(BONE.hips, s.tail * 0.5 + drag + late * 0.2, 0, 0);
      set(BONE.tail, s.tail * 0.6 + drag * 1.4 + Math.sin(beat - 1.8) * s.stroke * 0.5, 0, 0);
      set(BONE.head, s.nod + 0.02 * Math.sin(time * 1.4), s.shake, s.shake * 0.35);
      set(BONE.jaw, s.jaw * 0.62, 0, 0);
      set(BONE.tongue, s.tongue * 0.35, 0.12 * Math.sin(time * 3), 0);
      j[BONE.jaw].move.set(0, -0.05 * s.jaw, 0);
      j[BONE.tongue].move.set(0, 0.01, 0.26 * s.tongue);
      for (let i = 0; i < 2; i++) {
        const side = i ? -1 : 1;
        set(BONE.arm + i, 0, -s.sweep * side + 0.3 * late * side, (s.lift + stroke) * side);
        set(BONE.hand + i, 0, -0.4 * s.sweep * side, (s.hand + late * 0.9) * side - speed.lift * 0.03 * side);
        set(BONE.hind + i, late * 0.5, side * (0.1 + 0.25 * s.stroke * Math.sin(beat * 0.5)), 0);
        const puff = 1 + s.cheeks + 0.03 * Math.sin(time * 5 + i) + Math.max(0, speed.nod) * 0.02;
        j[BONE.pad + i].size.set(puff, puff, puff);
        set(BONE.pad + i, -s.nod * 0.06 - speed.nod * 0.03, side * 0.06 * s.cheeks, side * (0.5 * s.cheeks + 0.25 * s.jaw));
        set(BONE.eye + i, eyeY, eyeX, 0);
        j[BONE.lid + i].turn.setFromAxisAngle(lids[i], s.lid);
        set(BONE.brow + i, 0, 0, (s.brow > 0 ? 0.42 : 0.3) * s.brow * side);
        j[BONE.brow + i].move.set(0, 0.03 - 0.05 * Math.max(s.brow, 0) + 0.04 * Math.max(-s.lid, 0), 0.03 * Math.max(s.brow, 0));
      }
      skeleton.solve();
    },
    async load() {
      const model = await loadModel("boss-walrus"), { near, maps } = model.part("walrus"), packed = near.attributes.color;
      if (packed) {
        const glow = new Float32Array(packed.count);
        // A little light of his own, so that his face can be read in the darkest water.
        for (let i = 0; i < packed.count; i++) glow[i] = Math.max(packed.getX(i), 0.15);
        near.deleteAttribute("color");
        near.setAttribute("aGlow", new BufferAttribute(glow, 1));
      }
      mesh.geometry = near;
      material.uniforms.uMap.value = maps.map;
      material.uniforms.uRelief.value = maps.relief;
      mesh.visible = true;
      return model.part("icicle");
    },
    ready: () => mesh.visible,
    dispose() { material.dispose(); },
  };
}

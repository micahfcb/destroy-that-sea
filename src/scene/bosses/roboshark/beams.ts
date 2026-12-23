/**
 * The scan: two fans of red light leave its eyes and stand left and right of the way that stays free. As a sign they are thin.
 * When they are on, all water beside the free way is full of light. Red hurts, the calm blue way between them is safe.
 */
import { AdditiveBlending, BufferGeometry, Float32BufferAttribute, Mesh, ShaderMaterial, Vector3, Vector4 } from "three";
import { seaUniforms } from "../../kit.ts";
import { GAP } from "./shape.ts";

/** Metres before the swimmer where a wall of light stands across the way. */
const WALLS = [-1.2, -7, -14] as const;
const FAN = 10;

function build(): BufferGeometry {
  const at: number[] = [], index: number[] = [];
  /** kind, side, u from 0 to 1, v from 0 to 1. For a wall the kind also counts its place. */
  const sheet = (kind: number, side: number, steps: number) => {
    const from = at.length / 4;
    for (let i = 0; i <= steps; i++) for (const v of [0, 1]) at.push(kind, side, i / steps, v);
    for (let i = 0; i < steps; i++) { const a = from + i * 2; index.push(a, a + 1, a + 3, a, a + 3, a + 2); }
  };
  for (const side of [-1, 1]) { sheet(0, side, FAN); sheet(1, side, 1); WALLS.forEach((_, i) => sheet(3 + i, side, 1)); }
  sheet(2, 1, 1);
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(new Float32Array((at.length / 4) * 3), 3));
  g.setAttribute("aSheet", new Float32BufferAttribute(at, 4));
  g.setIndex(index);
  return g;
}

export function createBeams() {
  const from = { value: [new Vector3(), new Vector3()] }, state = { value: new Vector4() };
  const material = new ShaderMaterial({
    uniforms: { ...seaUniforms, uFrom: from, uState: state },
    transparent: true, depthWrite: false, blending: AdditiveBlending, side: 2,
    vertexShader: /* glsl */ `
      attribute vec4 aSheet;
      uniform vec3 uFrom[2];
      uniform vec4 uState; // x of the free way, sign 0 to 1, on 0 to 1, height of the swimmer
      varying vec4 vSheet;
      varying vec3 vPlace;
      void main() {
        float kind = aSheet.x, side = aSheet.y, u = aSheet.z, v = aSheet.w, edge = uState.x + side * ${GAP.toFixed(2)};
        vec3 eye = side < 0.0 ? uFrom[0] : uFrom[1], p;
        if (kind < 0.5) {
          // A fan: it opens fast behind the eye and then runs straight along the free way.
          float k = smoothstep(0.45, 1.0, u);
          p = vec3(mix(edge, eye.x, k), mix(mix(-10.4, -0.1, v), eye.y, k), mix(2.5, eye.z, u));
        } else if (kind < 1.5) {
          // The thin beam in the middle of the fan.
          vec3 a = vec3(edge, uState.w, 1.0), w = eye - a;
          p = a + w * u;
          p += normalize(cross(w, cameraPosition - p)) * (v - 0.5) * mix(0.16, 0.30, uState.z);
        } else if (kind < 2.5) p = vec3(uState.x + (u * 2.0 - 1.0) * ${GAP.toFixed(2)}, mix(-10.4, -0.1, v), ${WALLS[0].toFixed(1)});
        else p = vec3(edge + side * u * 14.0, mix(-10.4, -0.1, v), kind < 3.5 ? ${WALLS[0].toFixed(1)} : kind < 4.5 ? ${WALLS[1].toFixed(1)} : ${WALLS[2].toFixed(1)});
        vSheet = aSheet;
        vPlace = p;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec4 uState;
      uniform float uTime;
      varying vec4 vSheet;
      varying vec3 vPlace;
      const vec3 RED = vec3(1.0, 0.10, 0.09), HOT = vec3(1.0, 0.55, 0.45), CALM = vec3(0.16, 0.75, 1.0);
      void main() {
        float kind = vSheet.x, u = vSheet.z, v = vSheet.w, sign1 = uState.y, on = uState.z;
        float ends = smoothstep(0.0, 0.05, v) * smoothstep(1.0, 0.95, v);
        vec3 c;
        if (kind < 0.5) {
          float rows = 0.6 + 0.4 * sin(vPlace.y * 7.0 - uTime * 22.0);
          c = RED * (0.12 * sign1 + 0.22 * on * rows) * ends * mix(1.0, 0.18, smoothstep(0.40, 0.65, u)) * smoothstep(0.08, 0.24, u); // faint near the eyes, where it crosses the free way
        } else if (kind < 1.5) {
          float d = 1.0 - abs(v * 2.0 - 1.0);
          c = mix(RED, HOT, d * d) * d * (0.95 * sign1 + 0.4 * on) * smoothstep(0.0, 0.3, u);
        } else if (kind < 2.5) {
          // Safe: calm light at both borders, and soft steps that rise between them.
          float edge = abs(u * 2.0 - 1.0), steps = smoothstep(0.75, 1.0, sin(vPlace.y * 2.6 - uTime * 5.0 - edge * 1.8));
          c = CALM * (0.05 + 0.34 * pow(edge, 8.0) + 0.13 * steps * (1.0 - edge)) * ends * max(sign1, on * 0.6);
        } else {
          float x = u * 14.0, rows = 0.5 + 0.5 * sin(vPlace.y * 9.0 + (kind - 3.0) * 2.0 - uTime * 26.0);
          c = (RED * (0.10 + 0.14 * rows) * exp(-x * 0.10) * (kind < 3.5 ? 1.0 : smoothstep(0.0, 3.0, x)) + (kind < 3.5 ? 0.55 : 0.0) * mix(RED, HOT, 0.5) * exp(-x * 7.0)) * on * ends;
          if (kind < 3.5) c += RED * exp(-x * 5.0) * 0.30 * sign1 * ends;
        }
        gl_FragColor = vec4(c, 1.0);
      }`,
  });
  const mesh = new Mesh(build(), material);
  mesh.frustumCulled = false;
  mesh.renderOrder = 3;
  mesh.visible = false;
  return {
    mesh, from: from.value,
    /** `power`: 0 to 0.4 is the sign, 1 is on. */
    show(gap: number, power: number, y: number) {
      mesh.visible = power > 0.01;
      const on = Math.max(0, (power - 0.45) / 0.55);
      state.value.set(gap, Math.min(1, power / 0.36) * (1 - on * 0.5), on, y);
    },
    dispose() { mesh.geometry.dispose(); material.dispose(); },
  };
}

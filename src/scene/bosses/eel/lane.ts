/** The lane of light through which the eel will shoot: a tube of glowing water from behind the swimmer to far ahead. */
import { AdditiveBlending, CylinderGeometry, DoubleSide, Mesh, ShaderMaterial, Vector4 } from "three";
import { hazeGlsl, seaUniforms } from "../../kit.ts";

/** The size of the danger in the rules, and the metres that are lit. */
const RADIUS = 1.6, FROM = 3, TO = 27;

export type Lane = {
  mesh: Mesh;
  /** x, y, strength 0 to 1, and how firmly it stays: 0 it still follows the swimmer, 1 it stays where it is. */
  state: Vector4;
  /** The light is used up behind his head: this many metres ahead of the swimmer it begins. */
  used: { value: number };
  dispose(): void;
};

export function createLane(): Lane {
  const g = new CylinderGeometry(1, 1, 1, 28, 10, true), state = new Vector4(), used = { value: -FROM };
  const material = new ShaderMaterial({
    uniforms: { ...seaUniforms, uLane: { value: state }, uUsed: used },
    vertexShader: /* glsl */ `${hazeGlsl}
      uniform vec4 uLane; uniform float uUsed;
      varying vec2 vAt; varying float vEdge, vLeft;
      void main() {
        float ahead = mix(uUsed, ${TO.toFixed(1)}, position.y + 0.5), firm = uLane.w;
        // Loose it breathes and is wider. When it stays, it closes to its true size.
        float r = ${RADIUS.toFixed(2)} * (1.0 + (1.0 - firm) * (0.16 + 0.06 * sin(ahead * 0.9 - uTime * 6.0)));
        vec3 p = vec3(uLane.x + position.x * r, uLane.y + position.z * r, -ahead);
        vec3 v = normalize(cameraPosition - p);
        vEdge = 1.0 - abs(dot(v, vec3(position.x, position.z, 0.0)));
        vAt = vec2(uv.x, ahead);
        vLeft = smoothstep(${TO.toFixed(1)}, ${(TO - 9).toFixed(1)}, ahead) * smoothstep(1.2, 4.5, length(cameraPosition - p));
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: /* glsl */ `${hazeGlsl}
      uniform vec4 uLane;
      varying vec2 vAt; varying float vEdge, vLeft;
      void main() {
        float firm = uLane.w, k = vAt.x * 14.0, line = floor(k), at = fract(k) - 0.5;
        float seed = fract(sin(line * 12.99) * 437.58);
        // Threads of light run forward, faster when it is about to happen.
        float run = fract(vAt.y * 0.09 - uTime * mix(0.8, 1.9, firm) * (0.7 + 0.6 * seed) + seed * 7.0);
        float thread = smoothstep(0.42, 0.0, abs(at)) * smoothstep(0.0, 0.75, run) * smoothstep(1.0, 0.92, run);
        float wave = fract(vAt.y * 0.2 - uTime * mix(1.2, 2.6, firm)), ring = smoothstep(0.80, 0.97, wave) * smoothstep(1.0, 0.985, wave);
        float light = thread * mix(0.42, 0.75, firm) + ring * mix(0.30, 0.75, firm) + vEdge * vEdge * mix(0.10, 0.26, firm);
        vec3 c = mix(vec3(1.0, 0.50, 0.10), vec3(1.0, 0.22, 0.03), firm) + vec3(0.35, 0.28, 0.12) * thread * firm;
        gl_FragColor = vec4(c * light * uLane.z * vLeft, 1.0);
      }`,
    transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
  });
  const mesh = new Mesh(g, material);
  mesh.name = "lane";
  mesh.frustumCulled = false;
  mesh.renderOrder = 4;
  mesh.visible = false;
  return { mesh, state, used, dispose() { g.dispose(); material.dispose(); } };
}

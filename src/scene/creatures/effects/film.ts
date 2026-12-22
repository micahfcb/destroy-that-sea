/**
 * Bubbles with a thin film of color on their skin. Each is one flat picture that is shaded like a glass ball,
 * so that dozens cost one draw call and a few hundred corners. It draws the swimmer's shots and the bubbles that
 * hold trapped animals.
 */
import {
  CustomBlending, DynamicDrawUsage, Float32BufferAttribute, InstancedBufferGeometry, InstancedInterleavedBuffer,
  InterleavedBufferAttribute, Mesh, OneFactor, OneMinusSrcAlphaFactor, ShaderMaterial,
} from "three";
import { kitFor, TRAP_TIME, WOBBLE_TIME } from "../../../sim/rules.ts";
import { hazeGlsl, seaUniforms } from "../../kit.ts";
import type { Frame, ScenePart } from "../../parts.ts";
import { BUBBLE_LOOKS } from "../looks.ts";
import { heldSize } from "../life/sizes.ts";

const ROOM = 48, FIELDS = 12;

const vertexShader = /* glsl */ `${hazeGlsl}
attribute vec4 aBall, aFeel, aShow; // place and size · wobble, seed, alarm · look, strength
varying vec2 vP;
varying vec4 vHaze, vFeel;
varying vec2 vShow;
void main() {
  vP = position.xy * 1.22;
  vFeel = aFeel;
  vShow = aShow.xy;
  vHaze = seaHaze(aBall.xyz);
  vHaze.a = sqrt(vHaze.a);
  vec4 p = viewMatrix * vec4(aBall.xyz, 1.0);
  vShow.y *= smoothstep(0.9, 2.6, -p.z);
  p.xy += vP * aBall.w;
  gl_Position = projectionMatrix * p;
  // Its skin lies in front of what it holds.
  vec4 near = projectionMatrix * (p + vec4(0.0, 0.0, aBall.w * 0.9, 0.0));
  gl_Position.z = near.z / near.w * gl_Position.w;
}`;

const fragmentShader = /* glsl */ `${hazeGlsl}
varying vec2 vP;
varying vec4 vHaze, vFeel;
varying vec2 vShow;
float star(vec2 p) {
  float a = abs(fract(atan(p.x, p.y) / 6.2832 * 5.0) - 0.5) * 2.0;
  return length(p) / mix(0.45, 1.0, a * a);
}
float heart(vec2 p) {
  p.y -= 0.12;
  float y = p.y - sqrt(abs(p.x)) * 0.62;
  return length(vec2(p.x * 1.08, y * 1.05));
}
void main() {
  float a = atan(vP.y, vP.x), beat = uTime * 7.0 + vFeel.y * 40.0;
  float skin = 1.0 + vFeel.x * (0.6 * sin(a * 2.0 + beat) + 0.4 * sin(a * 3.0 - beat * 1.3));
  vec2 p = vP / skin;
  float r = length(p), soft = fwidth(r) * 1.2 + 0.001;
  float inside = 1.0 - smoothstep(1.0 - soft, 1.0 + soft, r);
  if (inside < 0.01) discard;
  vec3 n = vec3(p, sqrt(max(1.0 - r * r, 0.0)));
  float edge = 1.0 - n.z;
  float edge2 = edge * edge;
  // Soap runs down and turns slowly. Its thickness makes the color.
  float swirl = sin(p.x * 3.0 + sin(p.y * 4.0 + uTime * 0.9 + vFeel.y * 9.0) * 1.1 - uTime * 0.5);
  float thick = edge * 1.15 + p.y * 0.28 + swirl * 0.13 + vFeel.y;
  vec3 film = 0.5 + 0.5 * cos(6.2832 * (thick + vec3(0.0, 0.34, 0.63)));
  int look = int(vShow.x + 0.5);
  vec3 tone = mix(vec3(0.42, 0.86, 1.0), film, 0.62);
  float fill = 0.05, power = 1.0;
  if (look == 1) { tone = film * film * 1.25 + 0.06; fill = 0.13; power = 1.25; }
  else if (look == 2) { tone = mix(vec3(1.0, 0.42, 0.03), vec3(1.0, 0.86, 0.3), film.g); fill = 0.15; power = 1.15; }
  else if (look == 3) { tone = mix(vec3(0.24, 0.3, 1.0), vec3(0.55, 0.85, 1.0), film.r); fill = 0.12; }
  else if (look == 4) { tone = mix(vec3(1.0, 0.16, 0.42), vec3(1.0, 0.62, 0.82), film.g); fill = 0.13; }
  // The bubble shakes and warms up when it will not hold much longer.
  tone = mix(tone, vec3(1.0, 0.5, 0.12), vFeel.z * 0.65);
  float rim = edge2 * 0.75 + smoothstep(0.86, 0.98, r) * 0.35;
  float cover = clamp(fill + rim * power, 0.0, 0.92);
  // A window of sky at the upper left, and its small twin that went through the glass.
  float day = mix(1.0, 0.55, uGloom);
  vec2 w = p - vec2(-0.4, 0.46);
  float shine;
  if (look == 3) shine = 1.0 - smoothstep(0.24, 0.3, star(w));
  else if (look == 4) shine = 1.0 - smoothstep(0.22, 0.28, heart(w));
  else {
    vec2 q = vec2(w.x * 0.8 + w.y * 0.6, w.y * 0.8 - w.x * 0.6);
    shine = 1.0 - smoothstep(0.7, 1.0, length(q * vec2(3.1, 6.2)));
  }
  shine += 0.55 * (1.0 - smoothstep(0.05, 0.11, length(p - vec2(-0.66, 0.12))));
  float low = smoothstep(0.72, 0.84, r) * (1.0 - smoothstep(0.88, 0.95, r)) * smoothstep(0.55, 0.98, dot(normalize(p + 1e-4), vec2(0.62, -0.78)));
  if (look >= 2) {
    // Little stars or hearts float inside the bought ones.
    vec2 g = p * 2.1 + vec2(vFeel.y * 7.0, uTime * 0.35);
    vec2 cell = fract(g) - 0.5;
    float pick = fract(sin(dot(floor(g), vec2(12.9, 78.2))) * 43758.5);
    float d = look == 4 ? heart(cell * 2.0) : star(cell * (look == 2 ? 2.6 : 2.0));
    float bit = (1.0 - smoothstep(0.26, 0.4, d)) * step(0.45, pick) * (1.0 - r * r);
    tone = mix(tone, vec3(1.0, 0.95, 0.85), bit * 0.7); cover = max(cover, bit * 0.6);
  }
  vec3 solid = finish(mix(vHaze.rgb, tone * mix(1.0, 1.35, uGloom), vHaze.a)) * cover;
  vec3 light = (vec3(shine * 0.95 + low * 0.4) * day + tone * edge2 * uGloom * 0.55) * vHaze.a;
  gl_FragColor = vec4(solid + light, cover + shine * 0.5) * inside * vShow.y;
}`;

export function createBubbles(): ScenePart {
  const data = new Float32Array(ROOM * FIELDS), buffer = new InstancedInterleavedBuffer(data, FIELDS);
  buffer.setUsage(DynamicDrawUsage);
  const geometry = new InstancedBufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
  geometry.setIndex([0, 1, 2, 0, 2, 3]);
  ["aBall", "aFeel", "aShow"].forEach((name, i) => geometry.setAttribute(name, new InterleavedBufferAttribute(buffer, 4, i * 4)));
  const material = new ShaderMaterial({
    uniforms: seaUniforms, vertexShader, fragmentShader, transparent: true, depthWrite: false,
    blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
  });
  const mesh = new Mesh(geometry, material);
  mesh.name = "bubbles";
  mesh.frustumCulled = false;
  mesh.renderOrder = 3;
  let n = 0, look = 0, trapTime = TRAP_TIME;

  const lookOf = (id: string) => Math.max(0, BUBBLE_LOOKS.findIndex((l) => l.id === id));
  function put(x: number, y: number, z: number, size: number, wobble: number, seed: number, alarm: number, strength = 1) {
    if (n >= ROOM) return;
    let i = n++ * FIELDS;
    data[i++] = x; data[i++] = y; data[i++] = z; data[i++] = size;
    data[i++] = wobble; data[i++] = seed; data[i++] = alarm; data[i++] = 0;
    data[i++] = look; data[i] = strength;
  }
  function shop(frame: Frame, id: string) {
    look = lookOf(id);
    for (let i = 0; i < 5; i++) {
      const t = (frame.time * 0.16 + i / 5) % 1, side = i % 2 ? 1 : -1;
      put(frame.x + side * (1.15 + 0.25 * Math.sin(i * 2.1)) + Math.sin(frame.time + i) * 0.12, frame.y - 1.5 + t * 3.4, 0.5 - (i % 3) * 0.5, (0.2 + 0.1 * (i % 3)) * Math.min(1, t * 6, (1 - t) * 6), 0.03, i * 0.37, 0);
    }
  }

  return {
    group: mesh,
    prepare(setup, _look, bubbleLook) { look = lookOf(bubbleLook); trapTime = kitFor(setup).trapTime; },
    update(frame) {
      const { swim, lead, show } = frame;
      n = 0;
      if (show?.type === "shop") shop(frame, show.bubbleLook);
      for (const b of swim.bubbles) {
        if (b.foe) continue;
        // A fresh bubble leaves the hand small, wobbles and swells.
        const grow = Math.min(1, 0.35 + b.age * 6);
        put(b.x + b.vx * lead, b.y + b.vy * lead, frame.z - b.z - b.vz * lead, b.r * 1.12 * grow, 0.09 * Math.exp(-b.age * 5) + 0.025, (b.id * 0.618) % 1, 0);
      }
      for (const t of swim.things) {
        const gone = t.mood === "gone" && (t.kind === "fish" || t.kind === "shark") && t.moodT < 0.055;
        if (t.mood !== "trapped" && !gone) continue;
        const rest = trapTime - t.moodT, alarm = gone ? 0 : Math.min(1, Math.max(0, (WOBBLE_TIME - rest) / 0.4));
        const spring = 1 - Math.exp(-t.moodT * 9) * Math.cos(t.moodT * 17);
        const size = heldSize(t) * (gone ? 1.05 + t.moodT * 4 : spring);
        put(t.x + t.vx * lead, t.y + t.vy * lead, frame.z - t.z - t.vz * lead, size, 0.02 + 0.09 * Math.exp(-t.moodT * 3) + alarm * 0.07, (t.id * 0.618) % 1, alarm * (0.6 + 0.4 * Math.sin(frame.time * 9)));
      }
      geometry.instanceCount = n;
      mesh.visible = n > 0;
      if (!n) return;
      buffer.clearUpdateRanges();
      buffer.addUpdateRange(0, n * FIELDS);
      buffer.needsUpdate = true;
    },
    setTier() {},
    dispose() { geometry.dispose(); material.dispose(); },
  };
}

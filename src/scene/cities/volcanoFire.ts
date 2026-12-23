/**
 * What moves by itself in the volcano sea, three draw calls: fire in the cracks of the ground, pale ash that sinks, and
 * smoke over the chimneys. All of it moves on the graphics chip. In a mixed sea it is as strong as the share of this city,
 * but a designed mix may let some lava run on under the ground of the other sea.
 */
import { AdditiveBlending, BufferGeometry, DataTexture, Float32BufferAttribute, Group, InstancedBufferAttribute, InstancedBufferGeometry, LinearFilter, LinearMipmapLinearFilter, Mesh, RepeatWrapping, RGBAFormat, ShaderMaterial } from "three";
import type { Tier } from "../../contract.ts";
import { clamp } from "../ease.ts";
import { glows, hazeGlsl, lamps, sea, seaUniforms } from "../kit.ts";
import type { ScenePart } from "../parts.ts";
import { random } from "../random.ts";
import { mixOf, seas } from "../seas.ts";
import { land, landGlsl } from "../water/land.ts";
import { embers, mouths, PULSE } from "./volcanoBasalt.ts";

/** One picture of cracks covers this many metres. It fits into the wrapped travel of 240 m. */
const TILE = 24;
const ASH: Record<Tier, number> = { low: 90, mid: 170, high: 280 };
/** Puffs over each chimney, and the most puffs in one picture. */
const PUFFS = 7, SMOKE: Record<Tier, number> = { low: 35, mid: 70, high: 98 };

/** r: how near the next crack is (1 inside), g: how near a broad one is, b: soft clouds. Repeats without a seam. */
function crackMap() {
  const size = 256, r = random(5), data = new Uint8Array(size * size * 4);
  const seeds = (n: number) => Array.from({ length: n * n }, (_, i) => [((i % n) + 0.12 + 0.76 * r()) / n, (Math.floor(i / n) + 0.12 + 0.76 * r()) / n]);
  const nets = [{ n: 11, at: seeds(11) }, { n: 5, at: seeds(5) }];
  /** Distance to the border between the two nearest cells, in cells. */
  const border = ({ n, at }: (typeof nets)[number], x: number, y: number) => {
    const cx = Math.floor(x * n), cy = Math.floor(y * n);
    let one = 9, two = 9;
    for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) {
      const gx = cx + i, gy = cy + j, [px, py] = at[(((gy % n) + n) % n) * n + (((gx % n) + n) % n)];
      const d = Math.hypot(px + Math.floor(gx / n) - x, py + Math.floor(gy / n) - y) * n;
      if (d < one) { two = one; one = d; } else if (d < two) two = d;
    }
    return two - one;
  };
  const TURN = Math.PI * 2;
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    const u = i / size, v = j / size;
    // Bent space, so that no crack is a straight line.
    const x = (u + 0.022 * Math.sin(TURN * (3 * v + 0.2)) + 0.009 * Math.sin(TURN * (8 * v + 3 * u)) + 1) % 1, y = (v + 0.022 * Math.sin(TURN * (2 * u + 0.6)) + 0.009 * Math.sin(TURN * (9 * u - 2 * v)) + 1) % 1;
    const cloud = 0.5 + 0.2 * Math.sin(TURN * (u + 2 * v)) + 0.16 * Math.sin(TURN * (3 * u - v) + 1) + 0.12 * Math.sin(TURN * (4 * u + 3 * v) + 2.4);
    data.set([255 * clamp(1 - border(nets[0], x, y) * 2.2), 255 * clamp(1 - border(nets[1], x, y) * 2.2), 255 * clamp(cloud), 255], (j * size + i) * 4);
  }
  const map = new DataTexture(data, size, size, RGBAFormat);
  map.wrapS = map.wrapT = RepeatWrapping;
  map.magFilter = LinearFilter;
  map.minFilter = LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.anisotropy = 4;
  map.needsUpdate = true;
  return map;
}

const BEHIND = 10, ALONG = 44, ACROSS = 30, STEP = 2.2, WIDE = 48;
/** A net that follows the ground. */
function sheet() {
  const points: number[] = [], index: number[] = [];
  for (let j = 0; j <= ALONG; j++) for (let i = 0; i <= ACROSS; i++) { const t = (i / ACROSS) * 2 - 1; points.push(WIDE * (t * 0.5 + t * t * t * 0.5), 0, BEHIND - j * STEP); }
  for (let j = 0; j < ALONG; j++) for (let i = 0; i < ACROSS; i++) { const a = j * (ACROSS + 1) + i, b = a + ACROSS + 1; index.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(points, 3));
  g.setIndex(index);
  return g;
}

const quad = (g: InstancedBufferGeometry) => {
  g.setAttribute("position", new Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  return g;
};

export function volcanoFire(): ScenePart {
  const group = new Group(), share = { value: 1 }, lava = { value: 1 }, slide = { value: 0 }, cracks = crackMap();
  group.name = "volcano fire";
  const shared = { ...seaUniforms, uShare: share };

  const fire = new ShaderMaterial({
    uniforms: { ...seaUniforms, uShare: lava, uLand: land.shape, uSlide: slide, uCracks: { value: cracks } },
    transparent: true, depthWrite: false, blending: AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -12,
    vertexShader: /* glsl */ `${hazeGlsl}${landGlsl}${PULSE}
      uniform float uSlide;
      varying vec2 vAt;
      varying vec4 vPower; // cracks, broad cracks, lake, pulse
      varying float vNear;
      void main() {
        vec3 p = vec3(position.x, 0.0, position.z + uSlide);
        float z = uLand.w - p.z, deep = deepAt(z);
        p.y = floorAt(vec2(p.x, z)) + 0.07;
        vAt = vec2(p.x, p.z - uTravel) / ${TILE.toFixed(1)};
        float keep = seaHaze(p).a;
        // On the way itself the ground stays calmer, so that nothing down there looks like a warning.
        float side = smoothstep(5.0, 11.0, abs(p.x) + 1.5 * sin(z * 0.21));
        float shore = smoothstep(-2.0, -5.0, p.y);
        vPower = vec4(mix(0.22, 0.8, side), mix(0.12, 1.0, side) * mix(0.35, 1.0, deep), smoothstep(-13.5, -23.0, p.y) * deep, pulseAt(p)) * shore;
        vPower.xyz *= sqrt(keep) * mix(0.55, 1.0, uGloom);
        vNear = length(p - cameraPosition);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uCracks;
      uniform float uShare, uTime;
      varying vec2 vAt;
      varying vec4 vPower;
      varying float vNear;
      void main() {
        vec3 map = texture2D(uCracks, vAt).rgb;
        // Far away the lines are finer than a pixel and melt into a soft shine.
        float sharp = smoothstep(60.0, 12.0, vNear), field = smoothstep(0.38, 0.72, map.b);
        float line = smoothstep(mix(0.7, 0.86, sharp), 1.0, map.r) * field, soft = map.r * map.r * map.r * field * 0.22;
        float broad = smoothstep(mix(0.72, 0.84, sharp), 0.98, map.g), halo = map.g * map.g * map.g * 0.3;
        // Far below, the crust floats in thin plates on open lava.
        float lake = vPower.z * (0.35 + 0.65 * smoothstep(0.25, 0.8, map.g + 0.25 * sin(uTime * 0.3 + map.b * 9.0)));
        float heat = (line + soft) * vPower.x + (broad + halo) * vPower.y;
        vec3 c = mix(vec3(0.42, 0.03, 0.012), vec3(0.95, 0.24, 0.05), clamp(line * vPower.x + broad * vPower.y, 0.0, 1.0)) * heat + vec3(0.62, 0.09, 0.02) * lake;
        gl_FragColor = vec4(c * vPower.w * uShare, 1.0);
      }`,
  });
  const ground = new Mesh(sheet(), fire);
  ground.renderOrder = 4;

  const r = random(31), flakes = quad(new InstancedBufferGeometry()), seed = new Float32Array(ASH.high * 4).map(() => r());
  flakes.setAttribute("aSeed", new InstancedBufferAttribute(seed, 4));
  const ash = new ShaderMaterial({
    uniforms: shared, transparent: true, depthWrite: false,
    vertexShader: /* glsl */ `${hazeGlsl}
      attribute vec4 aSeed;
      varying vec2 vAt;
      varying vec4 vTint;
      void main() {
        // A box around the camera. What leaves it at one side comes back at the other.
        vec3 box = vec3(30.0, 15.0, 40.0), fall = vec3(0.6 * sin(uTime * 0.5 + aSeed.w * 40.0), -uTime * (0.32 + 0.4 * aSeed.w), uTravel);
        vec3 p = mod(aSeed.xyz * box + fall - cameraPosition, box) + cameraPosition - vec3(15.0, 7.5, 38.0);
        float turn = uTime * (0.6 + aSeed.w) + aSeed.x * 40.0, size = 0.03 + 0.05 * aSeed.x * aSeed.x;
        vec4 v = viewMatrix * vec4(p, 1.0);
        float away = -v.z;
        // A flake shows its side and then its edge while it sinks.
        vec2 q = vec2(position.x, position.y * (0.35 + 0.65 * abs(sin(turn * 1.3))));
        v.xy += mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * q * size;
        vAt = position.xy;
        vec4 h = seaHaze(p);
        // Lit from the side by day. In the deep the ones near the ground take the red of the lava.
        vec3 c = mix(uLightTop * 0.5 + uLightKey * 0.28, uLightLow * 1.5, clamp(-p.y / 14.0, 0.0, 1.0) * uGloom) * vec3(0.95, 0.86, 0.86);
        vTint = vec4(finish(mix(h.rgb, c, h.a)), 0.75 * smoothstep(1.6, 4.5, away) * smoothstep(38.0, 24.0, away) * step(p.y, -0.15));
        gl_Position = projectionMatrix * v;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uShare;
      varying vec2 vAt;
      varying vec4 vTint;
      void main() { gl_FragColor = vec4(vTint.rgb, vTint.a * uShare * smoothstep(1.0, 0.35, dot(vAt, vAt))); }`,
  });
  const falling = new Mesh(flakes, ash);
  falling.renderOrder = 9;

  const clouds = quad(new InstancedBufferGeometry()), place = new InstancedBufferAttribute(new Float32Array(SMOKE.high * 4), 4), which = new InstancedBufferAttribute(new Float32Array(SMOKE.high), 1);
  clouds.setAttribute("aPlace", place);
  clouds.setAttribute("aWhich", which);
  const smoke = new ShaderMaterial({
    uniforms: seaUniforms, transparent: true, depthWrite: false,
    vertexShader: /* glsl */ `${hazeGlsl}
      attribute vec4 aPlace; // mouth and size, below 0 for steam
      attribute float aWhich;
      varying vec2 vAt;
      varying vec4 vTint;
      varying float vAge, vSeed, vBelow;
      varying vec3 vFire;
      void main() {
        float age = fract(aWhich / ${PUFFS.toFixed(1)} + uTime * 0.11 + aPlace.z * 0.137), own = aPlace.x * 3.1 + aWhich * 1.7, steam = step(aPlace.w, 0.0);
        vec3 p = aPlace.xyz + vec3(0.5 * sin(own + age * 3.0) * age + 1.5 * age * age, 4.6 * age, 0.0);
        // It spreads out flat under the surface.
        float over = max(p.y + 0.7, 0.0), size = abs(aPlace.w) * (0.45 + 1.7 * age) + over * 0.5;
        p.y = min(p.y, -0.7);
        vec4 v = viewMatrix * vec4(p, 1.0);
        v.xy += position.xy * size;
        vAt = position.xy;
        vBelow = -p.y - position.y * size;
        vAge = age;
        vSeed = own;
        vec4 h = seaHaze(p);
        vec3 c = mix(vec3(0.05, 0.035, 0.07), vec3(0.2, 0.15, 0.2), age) + uLightTop * 0.10 + uLightKey * 0.05;
        c = mix(c, (vec3(0.34, 0.40, 0.46) + uLightTop * 0.35) * mix(1.0, 0.6, uGloom), steam);
        vTint = vec4(finish(mix(h.rgb, c, h.a)), sqrt(h.a) * smoothstep(0.0, 0.1, age) * (1.0 - age) * 0.85 * smoothstep(3.0, mix(8.0, 14.0, steam), -v.z));
        vFire = vec3(0.8, 0.13, 0.03) * exp(-age * 9.0) * h.a;
        gl_Position = projectionMatrix * v;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform sampler2D uTile;
      varying vec2 vAt;
      varying vec4 vTint;
      varying float vAge, vSeed, vBelow;
      varying vec3 vFire;
      void main() {
        float r = length(vAt), puff = texture2D(uTile, vAt * 0.16 + vSeed * 0.37 + vec2(0.0, -uTime * 0.012)).g;
        // The second step clears the rim, so that a thin place of the puff never shows the edge of its square.
        float cover = smoothstep(1.0, 0.25, r + (puff - 0.5) * 1.1) * smoothstep(1.0, 0.72, r) * smoothstep(0.1, 1.8, vBelow);
        gl_FragColor = vec4(vTint.rgb * (0.82 + 0.5 * puff) + vFire * max(1.0 - r, 0.0), vTint.a * cover);
      }`,
  });
  const plumes = new Mesh(clouds, smoke);
  plumes.renderOrder = 4;
  let most = SMOKE.high;

  group.add(ground, falling, plumes);
  for (const mesh of [ground, falling, plumes]) mesh.frustumCulled = false;

  return {
    group,
    prepare() { for (const m of [...mouths, ...embers]) m.z = -1e6; },
    update(frame) {
      share.value = clamp(seas.of("volcano"));
      lava.value = Math.max(share.value, mixOf(frame.swim)?.lava ?? 0);
      const under = frame.camera.position.y < 0.3;
      ground.visible = under && lava.value > 0.01;
      falling.visible = under && share.value > 0.01;
      plumes.visible = false;
      if (!under) return;
      slide.value = ((frame.z % STEP) + STEP) % STEP;
      let n = 0;
      for (const m of mouths) {
        const z = frame.z - m.z;
        if (z > 3 || z < -70 || n + PUFFS > most) continue;
        for (let i = 0; i < PUFFS; i++) { place.setXYZW(n, m.x, m.y, z, m.size * (m.steam ? -1.2 : 1.2)); which.setX(n++, i); }
      }
      clouds.instanceCount = n;
      plumes.visible = n > 0;
      place.needsUpdate = which.needsUpdate = true;
      for (const e of embers) {
        const z = frame.z - e.z, beat = 0.8 + 0.2 * Math.sin(frame.time * 1.05 + e.z);
        if (z > 4 || z < -70) continue;
        glows.add(e.x, e.y, z, 2.6 * e.size, 0xff5a1c, 0.8 * beat * (0.35 + 0.65 * sea.gloom.value));
        lamps.add(e.x, e.y + 0.6, z, 13 * e.size, 0xff6a24, 6 * beat * (0.25 + 0.75 * sea.gloom.value));
      }
      // The lava on both sides lights the bellies of what swims above it.
      const glow = sea.gloom.value * lava.value * (0.75 + 0.25 * Math.sin(frame.time * 1.05));
      for (const side of [-1, 1]) lamps.add(side * 11, -13.5, -12, 17, 0xff4a1c, 1.1 * glow);
    },
    setTier(tier) { flakes.instanceCount = ASH[tier]; most = SMOKE[tier]; },
    dispose() { cracks.dispose(); for (const mesh of [ground, falling, plumes]) { mesh.geometry.dispose(); mesh.material.dispose(); } },
  };
}

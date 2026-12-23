/**
 * The sea floor: one sheet that stays under the swimmer. Its shape comes from `land.ts`, so nothing is rebuilt.
 * Three painted grounds lie on it: rippled sand, broken shells, old reef rock. Each picture holds its height in alpha, so
 * sand fills the cracks of the rock instead of fading over it. A ground is only read where it lies.
 */
import { BufferGeometry, Color, DataTexture, Float32BufferAttribute, Mesh, ShaderMaterial, type Texture } from "three";
import type { Tier } from "../../contract.ts";
import type { CityLook } from "../cities/look.ts";
import { loadMap } from "../models.ts";
import type { Frame } from "../parts.ts";
import { hazeGlsl, lightGlsl } from "./glsl.ts";
import { land, landGlsl } from "./land.ts";
import { seaUniforms } from "./sea.ts";

const BEHIND = 14, AHEAD = 100, WIDE = 74;
const CELLS: Record<Tier, [across: number, along: number]> = { low: [36, 52], mid: [42, 60], high: [52, 76] };

/** Edge of each picture in metres. All fit into the wrap of the travel (240 m). */
const SIZE = { sand: 4.8, shells: 4, rock: 5, mask: 240 / 7 };
/** Until the pictures are there, and for good if they do not load. */
const plain = (r: number, g: number, b: number, a = 128) => { const t = new DataTexture(new Uint8Array([r, g, b, a]), 1, 1); t.needsUpdate = true; return t; };

/** The city's own tint: it multiplies the painted ground. */
export const groundColors = {
  /** `shore`: land close to the surface keeps its color of the day. */
  sand: { value: new Color() }, shore: { value: new Color() }, rock: { value: new Color() }, dustA: { value: new Color() }, dustB: { value: new Color() },
  ripples: { value: 0.7 },
  /** The dust on the rock, and how much of the ground is crumbs instead of sand (`Ground.crumbs`). */
  dust: { value: new Color() }, crumbs: { value: 0 },
};

const other = new Color();
/** Plain sand on the rock, or the crumbs of this city. */
const dustOf = (crumbs: number | undefined, out: Color) => (crumbs === undefined ? out.setRGB(0.62, 0.47, 0.32) : out.setHex(crumbs));

function sheet([across, along]: [number, number]) {
  const points: number[] = [], index: number[] = [], step = (AHEAD + BEHIND) / along;
  for (let j = 0; j <= along; j++) for (let i = 0; i <= across; i++) {
    const t = (i / across) * 2 - 1;
    // Closer together in the middle, where the swimmer looks.
    points.push(WIDE * (t * 0.45 + t * t * t * 0.55), 0, BEHIND - j * step);
  }
  for (let j = 0; j < along; j++) for (let i = 0; i < across; i++) {
    const a = j * (across + 1) + i, b = a + across + 1;
    index.push(a, a + 1, b, b, a + 1, b + 1);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(points, 3));
  g.setIndex(index);
  return { g, step };
}

export function createFloor() {
  const slide = { value: 0 }, blank = [plain(222, 190, 148), plain(128, 128, 255), plain(90, 40, 128)] as const;
  const maps: Record<"uSandMap" | "uSandRelief" | "uShellMap" | "uRockMap" | "uRockRelief" | "uWhere", { value: Texture }> = {
    uSandMap: { value: blank[0] }, uSandRelief: { value: blank[1] }, uShellMap: { value: blank[0] }, uRockMap: { value: blank[0] }, uRockRelief: { value: blank[1] }, uWhere: { value: blank[2] },
  };
  /** The sand of the sea ahead, and how far it has come in. */
  const next = { value: blank[0] as Texture }, turn = { value: 0 };
  const material = new ShaderMaterial({
    uniforms: {
      ...seaUniforms, ...maps, uNextMap: next, uTurn: turn, uLand: land.shape, uSlide: slide,
      uSand: groundColors.sand, uShore: groundColors.shore, uRock: groundColors.rock, uDustA: groundColors.dustA, uDustB: groundColors.dustB, uRipples: groundColors.ripples, uDust: groundColors.dust, uCrumbs: groundColors.crumbs,
    },
    vertexShader: /* glsl */ `${hazeGlsl}${lightGlsl}${landGlsl}
      uniform float uSlide;
      varying vec4 vHaze, vCaustic, vLamp, vMix;
      varying vec3 vN, vPlace, vDrink, vBounce, vView;
      void main() {
        // The sheet moves in whole cells against the sea, so its corners never swim over the ground.
        vec3 p = vec3(position.x, 0.0, position.z + uSlide);
        vec2 at = vec2(p.x, uLand.w - p.z);
        p.y = floorAt(at);
        float dx = floorAt(at + vec2(0.7, 0.0)) - p.y, dz = floorAt(at + vec2(0.0, 0.7)) - p.y;
        vN = normalize(vec3(-dx, 0.7, dz));
        vHaze = seaHaze(p);
        vCaustic = causticUv(p);
        vLamp = lampAt(p);
        vBounce = glowAt(p, vN);
        vPlace = vec3(p.x, p.y, p.z - uTravel);
        vView = cameraPosition - p;
        float z = vPlace.z * 0.02618;
        vMix = vec4(
          // Rock comes through where the ground is steep.
          smoothstep(0.95, 0.74, vN.y) + deepAt(at.y) * 0.22
            // In the sun a channel of sand runs between two reefs of old stone.
            + smoothstep(8.5, 13.0, abs(p.x) + 1.6 * sin(at.y * 0.21) + 1.1 * sin(at.y * 0.47 + p.x)) * 0.6,
          exp(min(p.y, 0.0) * 0.045),
          1.0 / (1.0 + dot(p - uMe, p - uMe) * 0.006),
          // Broad fields of finer and coarser, lighter and darker sand.
          sin(z * 4.0 + 1.3 * sin(p.x * 0.13)) * 0.5 + sin(p.x * 0.21 - z * 7.0 + 1.0) * 0.5);
        // Seen from above, water drinks the red light first: sand turns turquoise with depth.
        vDrink = cameraPosition.y > 0.0 ? exp(min(p.y, 0.0) * vec3(0.15, 0.012, 0.02)) : vec3(1.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: /* glsl */ `${hazeGlsl}${lightGlsl}
      uniform vec3 uSand, uShore, uRock, uDustA, uDustB;
      uniform float uTurn;
      uniform float uRipples, uCrumbs;
      uniform vec3 uDust;
      varying vec4 vHaze, vCaustic, vLamp, vMix;
      varying vec3 vN, vPlace, vDrink, vBounce, vView;
      uniform sampler2D uSandMap, uNextMap, uSandRelief, uShellMap, uRockMap, uRockRelief, uWhere;
      void main() {
        float far = length(vView), full = step(0.5, uRich);
        vec2 at = vPlace.xz, dx = dFdx(at), dy = dFdy(at);
        // Which ground lies here. The lowest tier takes the broad waves of the corners, the others a painted mask with finer edges.
        vec3 where = uRich > 0.5 ? texture2D(uWhere, at / ${SIZE.mask.toFixed(4)}, 2.6).rgb : vec3(0.0, 0.3 + 0.3 * vMix.w, 0.5 + 0.5 * vMix.w);
        float rocky = clamp(vMix.x * 1.5 + (where.g - 0.62) * 0.95, 0.0, 1.0) * smoothstep(-0.6, -3.0, vPlace.y);
        vec4 ground = vec4(0.0);
        float field = smoothstep(-0.1, 1.1, vMix.w + (where.b - 0.5) * 1.6);
        vec3 lean = vec3(0.0, 0.0, 1.0);
        float rock = 0.0;
        if (rocky > 0.04) {
          ground = textureGrad(uRockMap, at / ${SIZE.rock.toFixed(1)}, dx / ${SIZE.rock.toFixed(1)}, dy / ${SIZE.rock.toFixed(1)});
          // Sand lies in the low places first.
          rock = smoothstep(-0.22, 0.34, ground.a - 1.08 + rocky * 1.12);
          // A thin dust of sand lies on all of it, so rock and sand belong together.
          ground.rgb = mix(ground.rgb, uDust * (0.5 + 0.7 * ground.a), 0.42) * uRock;
        }
        if (rock < 0.99) {
          // Ripples lie in fields. In the calm sand between them the same picture is read softly.
          float bend = 0.75 * sin(at.x * 0.29 + sin(at.y * 0.10472)) + 0.3 * sin(at.x * 0.83 + at.y * 0.20944), calm = 0.42 * (1.0 - field) * (1.0 - field) * (1.0 - uCrumbs);
          vec4 soft = textureGrad(uSandMap, vec2(at.x, at.y + bend) / ${SIZE.sand.toFixed(1)}, (dx + vec2(calm, 0.0)) / ${SIZE.sand.toFixed(1)}, (dy + vec2(0.0, calm)) / ${SIZE.sand.toFixed(1)});
          if (uTurn > 0.0) soft = mix(soft, textureGrad(uNextMap, vec2(at.x, at.y + bend) / ${SIZE.sand.toFixed(1)}, dx / ${SIZE.sand.toFixed(1)}, dy / ${SIZE.sand.toFixed(1)}), uTurn);
          // Rubble and broken shells gather where the rock begins.
          float shell = max(where.r, smoothstep(0.12, 0.42, rocky)) * full * (1.0 - uCrumbs);
          if (shell > 0.03) {
            vec4 shells = textureGrad(uShellMap, at / ${SIZE.shells.toFixed(1)}, dx / ${SIZE.shells.toFixed(1)}, dy / ${SIZE.shells.toFixed(1)});
            soft = mix(soft, shells, smoothstep(-0.12, 0.12, shells.a - 1.0 + shell * 1.15));
          }
          soft.rgb *= mix(uShore, uSand, smoothstep(-0.5, -3.5, vPlace.y));
          ground = mix(soft, ground, rock);
        }
        // Fine relief is only worth its look where it is larger than a pixel.
        if (full * step(far, 30.0) > 0.5) {
          vec2 r = rock > 0.5 ? texture2D(uRockRelief, at / ${SIZE.rock.toFixed(1)}).xy : texture2D(uSandRelief, vec2(at.x, at.y + 0.75 * sin(at.x * 0.29 + sin(at.y * 0.10472)) + 0.3 * sin(at.x * 0.83 + at.y * 0.20944)) / ${SIZE.sand.toFixed(1)}).xy;
          lean.xy = (r * 2.0 - 1.0) * mix(uRipples * field, 1.2, rock) * smoothstep(30.0, 12.0, far);
        }
        vec3 n = normalize(vN + vec3(lean.x, 0.0, lean.y));
        vec3 base = ground.rgb * (0.74 + 0.5 * where.b);
        float shade = 0.72 + 0.4 * ground.a, wide = vMix.w + (where.b - 0.5) * 0.9;
        float key = max(dot(n, uKeyDir), 0.0);
        float pool = vPlace.y > 0.0 ? 1.0 : mix(1.0, 0.1 + 1.15 * poolAt(at - uKeyDir.xz / uKeyDir.y * vPlace.y), uPools);
        float net = causticAt(vCaustic.xy, vCaustic.zw) * uCaustics * pool / (1.0 + far * 0.02);
        vec3 light = mix(uLightLow, uLightTop, n.y * 0.5 + 0.5) * shade + uLightKey * vMix.y * pool * (key * 0.8 + net * 1.7);
        light += uLampColor * vLamp.w * (max(dot(n, vLamp.xyz), 0.0) * 1.7 + 0.2) * shade + vBounce * shade * 1.7;
        vec3 c = mix(vHaze.rgb, base * light * vDrink, vHaze.a);
        // Living dust: sleeps in the sun, wakes with the dark and shines where the swimmer passes.
        float on = smoothstep(0.45, 0.75, uGloom + (vMix.w) * 0.12);
        if (on > 0.0) {
          vec4 fine = texture2D(uTile, at / 6.0);
          float dots = fine.a * (0.4 + 0.35 * sin(uTime * 0.9 + fine.g * 20.0 + vMix.w * 6.0)) * smoothstep(-0.2, 0.7, wide);
          c += mix(uDustA, uDustB, smoothstep(-0.3, 0.3, vMix.w)) * dots * on * (0.12 + 1.5 * vMix.z) * vHaze.a;
        }
        gl_FragColor = vec4(finish(c), 1.0);
      }`,
  });
  let { g, step } = sheet(CELLS.high);
  const mesh = new Mesh(g, material);
  mesh.name = "floor";
  mesh.frustumCulled = false;
  mesh.renderOrder = 1;
  let dressed: Promise<void> | null = null;
  /** The grounds that cities bring along. */
  const own = new Map<string, Texture>();
  let sand: Texture = blank[0];
  return {
    mesh,
    retainedMaps: () => [sand, ...own.values(), ...Object.entries(maps).filter(([key]) => key !== "uSandMap").map(([, value]) => value.value)],
    /** Loads the painted grounds, once. Without them the floor is plain sand, and the swim goes on. */
    async dress(tier: Tier, looks: readonly CityLook[]) {
      const needed = new Set(looks.map(({ ground }) => ground.map));
      for (const map of own.keys()) if (!needed.has(map)) own.delete(map);
      maps.uSandMap.value = next.value = sand;
      await Promise.all([this.basics(tier), ...looks.map(async ({ ground: { map } }) => {
        if (map && !own.has(map)) await loadMap(map).then((t) => own.set(map, t), (e) => console.error("floor:", e));
      })]);
    },
    basics: (tier: Tier) => (dressed ??= (async () => {
      // The tier never goes up, and the lowest one reads only two of them.
      const wanted = ([["uSandMap", "seabed-sand", true], ["uSandRelief", "seabed-sand-relief", false], ["uShellMap", "seabed-shells", true], ["uRockMap", "seabed-rock", true], ["uRockRelief", "seabed-rock-relief", false], ["uWhere", "seabed-mask", false]] as const).filter(([name]) => tier !== "low" || name === "uSandMap" || name === "uRockMap");
      const come = await Promise.allSettled(wanted.map(([, file, color]) => loadMap(file, color)));
      come.forEach((map, i) => { if (map.status === "fulfilled") maps[wanted[i][0]].value = map.value; else console.error("floor:", map.reason); });
      sand = maps.uSandMap.value;
    })()),
    update(frame: Frame, here: CityLook, ahead: CityLook, share: number) {
      const a = own.get(here.ground.map ?? ""), b = own.get(ahead.ground.map ?? "");
      maps.uSandMap.value = a ?? sand;
      next.value = b ?? sand;
      turn.value = a === b ? 0 : share;
      const one = here.ground.crumbs, two = ahead.ground.crumbs;
      groundColors.crumbs.value = (one === undefined ? 0 : 1 - share) + (two === undefined ? 0 : share);
      dustOf(one, groundColors.dust.value).lerp(dustOf(two, other), share);
      land.shape.value.w = frame.z;
      slide.value = ((frame.z % step) + step) % step;
    },
    setTier(tier: Tier) {
      mesh.geometry.dispose();
      ({ g, step } = sheet(CELLS[tier]));
      mesh.geometry = g;
    },
    dispose() { mesh.geometry.dispose(); material.dispose(); for (const t of blank) t.dispose(); },
  };
}

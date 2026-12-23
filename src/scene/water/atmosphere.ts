/** Sets the colors of light and water for one frame: from the city's three moments, the gloom, the depth and the mix of two seas. */
import { Color } from "three";
import type { CityLook, Grade, Ground, Light, Water } from "../cities/look.ts";
import { clamp, mix, smooth } from "../ease.ts";
import type { Frame } from "../parts.ts";
import { groundColors } from "./floor.ts";
import { sea, TILE_WRAP } from "./sea.ts";

const PARTS = ["top", "mid", "low", "sun", "skyTop", "skyLow", "above", "below", "key"] as const;
type Part = (typeof PARTS)[number];
type Mixed = Record<Part, Color>;
type Ready = { moments: [Mixed, Mixed, Mixed]; grades: [Finish, Finish, Finish]; ground: Record<"sand" | "rock" | "nightSand" | "nightRock" | "dustA" | "dustB", Color> };

/** The grade as numbers in one row, so that moments and seas mix in one loop. */
type Finish = number[];
const row = ({ exposure, contrast, color, corners, shade, shine, pools, net, haze, spill, from }: Grade): Finish =>
  [exposure, contrast, color, corners, ...lit(shade).toArray(), ...lit(shine).toArray(), pools, net, haze, spill, from];
const now: Finish = [];

const TARGET: Record<Part, Color> = {
  top: sea.top.value, mid: sea.mid.value, low: sea.low.value, sun: sea.sunGlow.value, skyTop: sea.skyTop.value, skyLow: sea.skyLow.value,
  above: sea.lightTop.value, below: sea.lightLow.value, key: sea.lightKey.value,
};

const lit = ([hex, strength]: Light) => new Color(hex).multiplyScalar(strength);
const convert = (w: Water) => Object.fromEntries(PARTS.map((p) => [p, lit(w[p])])) as Mixed;
const convertGround = (g: Ground) => ({
  sand: new Color(g.sand), rock: new Color(g.rock), nightSand: new Color(g.nightSand), nightRock: new Color(g.nightRock),
  dustA: new Color(g.dust[0]), dustB: new Color(g.dust[1]),
});

/** How much of the sunny water stays at dusk and in the deep. The way down is an adventure, not a fright. */
const DUSK_SUN = 0.3, DEEP_SUN = 0.4;
/** The net of light keeps its own numbers: at 0 the shader skips it, and the deep saves that cost. */
const NET = 11;
const sunlit = (m: Mixed, sunny: Mixed, sun: number) => { for (const p of PARTS) m[p].lerp(sunny[p], sun); return m; };
const eased = (f: Finish, sunny: Finish, sun: number) => f.map((v, i) => (i === NET ? v : mix(v, sunny[i], sun)));

const cache = new Map<CityLook, Ready>();
function ready(look: CityLook) {
  let r = cache.get(look);
  if (!r) {
    const { sunny, dusk, deep } = look.water;
    const day = convert(sunny), grade = row(sunny.grade), ground = convertGround(look.ground);
    ground.nightSand.lerp(ground.sand, DEEP_SUN); ground.nightRock.lerp(ground.rock, DEEP_SUN);
    cache.set(look, (r = {
      moments: [day, sunlit(convert(dusk), day, DUSK_SUN), sunlit(convert(deep), day, DEEP_SUN)],
      grades: [grade, eased(row(dusk.grade), grade, DUSK_SUN), eased(row(deep.grade), grade, DEEP_SUN)],
      ground,
    }));
  }
  return r;
}

const a = new Color(), b = new Color();
function moment(out: Color, r: Ready, part: Part, gloom: number) {
  const [sunny, dusk, deep] = r.moments;
  return gloom < 0.5 ? out.lerpColors(sunny[part], dusk[part], gloom * 2) : out.lerpColors(dusk[part], deep[part], gloom * 2 - 1);
}

const graded = ({ grades: [sunny, dusk, deep] }: Ready, i: number, gloom: number) =>
  gloom < 0.5 ? mix(sunny[i], dusk[i], gloom * 2) : mix(dusk[i], deep[i], gloom * 2 - 1);

/** `darkness` is the gloom to show. `veil` from 0 to 1 closes the haze until only water color is left. */
export function setAtmosphere(frame: Frame, look: CityLook, next: CityLook, share: number, darkness: number, veil: number) {
  const { swim } = frame, gloom = clamp(darkness), one = ready(look), two = ready(next);
  sea.time.value = frame.time % 3600;
  sea.gloom.value = gloom;
  sea.travel.value = ((frame.z % TILE_WRAP) + TILE_WRAP) % TILE_WRAP;
  for (let i = 0; i < one.grades[0].length; i++) now[i] = mix(graded(one, i, gloom), graded(two, i, gloom), share);
  const [exposure, contrast, strength, corners, sr, sg, sb, lr, lg, lb, pools, net, haze, spill, from] = now;
  sea.curve.value.set(exposure, contrast, strength, corners);
  sea.shadeTint.value.setRGB(sr, sg, sb);
  sea.shineTint.value.setRGB(lr, lg, lb);
  const ice = ({ ceiling: c }: CityLook) => (!c ? 0 : swim.phase === "arrival" || frame.show?.type === "map" ? c[3] : gloom < 0.5 ? mix(c[0], c[1], gloom * 2) : mix(c[1], c[2], gloom * 2 - 1));
  sea.ice.value = sea.iceMap.value ? mix(ice(look), ice(next), share) : 0;
  sea.pools.value = pools;
  sea.caustics.value = net;
  sea.fog.value.x = haze * (1 + veil * veil * 30);
  sea.spill.value.set(spill, from);
  sea.me.value.set(frame.x, frame.y, 0);
  for (const part of PARTS) {
    moment(a, one, part, gloom);
    if (share > 0) a.lerp(moment(b, two, part, gloom), share);
    TARGET[part].copy(a);
  }
  // Water swallows light on the way down. In the deep it is dark already.
  const down = Math.exp(Math.min(frame.camera.position.y, 0) * mix(0.028, 0.012, gloom));
  for (const c of [sea.top.value, sea.mid.value, sea.low.value]) c.multiplyScalar(down);

  for (const [name, day, night] of [["sand", "sand", "nightSand"], ["rock", "rock", "nightRock"], ["dustA", "dustA", "dustA"], ["dustB", "dustB", "dustB"]] as const) {
    a.lerpColors(one.ground[day], one.ground[night], smooth(0.02, 0.38, gloom));
    if (share > 0) a.lerp(b.lerpColors(two.ground[day], two.ground[night], smooth(0.02, 0.38, gloom)), share);
    groundColors[name].value.copy(a);
  }
  groundColors.shore.value.lerpColors(one.ground.sand, two.ground.sand, share);
  const lift = sea.rich.value > 0.5 ? 0 : mix(look.ground.lift ?? 0, next.ground.lift ?? 0, share) * (1 - smooth(0.15, 0.6, gloom));
  if (lift > 0) for (const c of [groundColors.sand, groundColors.rock, groundColors.shore]) c.value.multiplyScalar(1 + lift);
  groundColors.ripples.value = mix(look.ground.ripples, next.ground.ripples, share);

  sea.rim.value = smooth(0.15, 0.75, gloom) * 0.85;
  const lamp = smooth(0.35, 0.7, gloom);
  sea.lamp.value.set(frame.x, frame.y + 0.25, -0.9, lamp * 1.7);
  // In the dark the eye needs less light on the swimmer, or skin and clothes burn out to one yellow.
  sea.fill.value = mix(1.3, 0.92, lamp);
  sea.lampColor.value.setRGB(1, mix(0.84, 0.95, lamp), mix(0.58, 0.87, lamp));
  // The lamp looks where the swimmer goes.
  const { me } = swim;
  sea.lampDir.value.set(clamp(me.vx * 0.02, -0.25, 0.25), clamp(me.vy * 0.02, -0.3, 0.2) - 0.2, -1).normalize();
}

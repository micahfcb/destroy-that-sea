/**
 * The camera behind and above the swimmer.
 * - It looks over the swimmer, who takes the same part of the picture on every screen and stays in its lower third.
 *   So the way ahead, a boss too, stands free above the head.
 * - It follows with weight and leads into the movement.
 * - Near the surface it rises out of the water in one move. It never rests on the water line, where nothing can be read.
 * - For the great moments a shot from `shots.ts` is laid over this view, and taken away as soon as the player steers.
 */
import { PerspectiveCamera, Vector3 } from "three";
import type { SwimEvent } from "../contract.ts";
import { clamp, mix, smooth, toward } from "./ease.ts";
import type { Frame } from "./parts.ts";
import { createShots } from "./shots.ts";

/** Metres of the world from the lower to the upper edge of the picture, at the distance of the swimmer. */
const VIEW = 5.2;
/**
 * How steeply the camera looks down to the swimmer, in radians, and the share of the half picture that they are below the
 * middle. Flat on purpose: an animal at the swimmer's own height 23 m ahead then stands just above the head, less than
 * 90 px of 800, so the player can judge up and down. A steep view is prettier and unfair.
 */
const OVER = 0.15, LOW = 0.32;
/** The swimmer is this near to the surface when the camera leaves the water, and this deep when it goes back. */
const OUT = -1.15, IN = -1.7;
/** From this gloom on the camera never leaves the water. */
const DARK = 0.3;
/** Top speed of the camera through the skin of the water, in m/s, so that this moment lasts about a quarter of a second. */
const CROSS = 3.4;

export function createCamera() {
  const camera = new PerspectiveCamera(56, 1.6, 0.15, 620), look = new Vector3(), shots = createShots();
  let x = 0, y = -2, lookX = 0, tilt = 0.2, away = 4.3, roll = 0, shake = 0, up = false, fresh = true, height = 800, rise = 0, half = 0.55, back = 4.3, reach = 4.4, fov = 56;
  let fightWide = 1;

  function resize(width: number, h: number) {
    height = h;
    camera.aspect = width / h;
    // A wide phone shows less above and below, a square tablet more, so the whole way fits on both.
    fov = camera.fov = clamp(mix(62, 48, (camera.aspect - 1.33) / 0.84), 48, 62);
    camera.updateProjectionMatrix();
    half = Math.tan((fov * Math.PI) / 360);
    const far = VIEW / 2 / half;
    back = far * Math.cos(OVER);
    reach = far;
  }
  function zoom(value: number) {
    if (Math.abs(camera.fov - value) < 0.01) return;
    camera.fov = value;
    camera.updateProjectionMatrix();
  }

  return {
    camera,
    resize,
    /** The next frame starts at its goal instead of flying there. */
    cut() { fresh = true; },
    event(event: SwimEvent, reduced: boolean) {
      shots.event(event);
      if (reduced) return;
      if (event.type === "hit") shake = 1;
      if (event.type === "bossStage" || event.type === "bossOut") shake = 0.8;
      if (event.type === "pop" && event.chain > 1) shake = Math.max(shake, 0.25);
    },
    metresPerPixel: () => VIEW / height,
    /** Half the width of the picture in metres, at this distance from the camera. */
    halfWidth: (distance: number) => half * distance * camera.aspect,
    /** 1 as it is. A shot may darken or brighten the picture. */
    get light() { return shots.light; },
    follow(frame: Frame) {
      const { swim, dt, reduced } = frame, { me } = swim, arriving = swim.phase === "arrival";
      if (up ? frame.y < IN : frame.y > OUT) up = !up;
      // In the dark the water is black from above and would hide every danger, so the camera stays in it.
      if (swim.gloom > DARK) up = false;
      // The last way up belongs to the picture: under the light first, then out into the evening.
      if (arriving) up = swim.phaseT > 1.3 && frame.y > -1.4;
      const out = arriving && up;
      // The octopus raises its tips at the edge of the glass. Fit them without turning the view.
      const octopusFight = swim.boss?.id === "octopus" && (swim.phase === "boss" || swim.phase === "bossIntro" && swim.boss.act !== "arrive");
      const goalWide = octopusFight ? 1.045 : 1;
      const over = reach * Math.sin(OVER);
      // Close to the surface there is no room above the swimmer, so the camera comes down behind them.
      const goalY = up ? (out ? 1.5 + smooth(1.5, 7, swim.phaseT) * 1.5 : Math.max(1.6, frame.y + over)) : Math.min(frame.y + (arriving ? 0.5 : over), -0.5);
      const goalX = frame.x * 0.88;
      // The point it looks at lies ahead. Movement pulls it, so the camera shows where the swimmer goes.
      const goalLookX = frame.x * 0.92 + clamp(me.vx * 0.09, -1.1, 1.1);
      const goalAway = arriving ? 6.2 : back;
      // The swimmer sinks to the lower third because the camera looks past them, up to where they go.
      const goalTilt = (from: number) => (out ? 0.02 : arriving ? -0.3 : Math.atan((from - frame.y) / away) - Math.atan(LOW * half) - clamp(me.vy * 0.006, -0.05, 0.05));
      if (fresh) { away = goalAway; x = goalX; y = goalY; lookX = goalLookX; tilt = goalTilt(y); rise = up ? 1 : 0; fightWide = goalWide; shots.cut(); fresh = false; }
      away = toward(away, goalAway, 1.6, dt);
      x = toward(x, goalX, 9, dt);
      const next = toward(y, goalY, out && y > 0.5 ? 2.2 : 7.5, dt), limit = Math.abs(y) < 0.42 ? CROSS * dt : 1e3;
      y += clamp(next - y, -limit, limit);
      lookX = toward(lookX, goalLookX, 6, dt);
      tilt = toward(tilt, goalTilt(y), arriving ? 2 : 11, dt);
      rise = toward(rise, up ? 1 : 0, 6, dt);
      roll = toward(roll, reduced ? 0 : clamp(-me.vx * 0.0065, -0.07, 0.07), 5, dt);
      shake = Math.max(0, shake - dt * 2.6);

      const s = shake * shake * 0.2, t = frame.time;
      camera.position.set(x, y, away);
      if (!reduced) camera.position.y += Math.sin(t * 0.9) * 0.05 * (1 - smooth(0.9, 1, rise));
      look.set(lookX, camera.position.y - Math.tan(tilt) * (away + 9), -9);
      const wide = shots.lay(frame, camera.position, look);
      fightWide = toward(fightWide, goalWide, 3, dt);
      zoom(fov * wide * fightWide);
      camera.position.x += Math.sin(t * 61) * s;
      camera.position.y += Math.sin(t * 73 + 1) * s;
      camera.up.set(Math.sin(roll), Math.cos(roll), 0);
      camera.lookAt(look);
      camera.updateMatrixWorld();
    },
    /** A fixed place for the title, the map and the shop. */
    stand(px: number, py: number, pz: number, lx: number, ly: number, lz: number) {
      camera.up.set(0, 1, 0);
      camera.position.set(px, py, pz);
      zoom(fov);
      camera.lookAt(lx, ly, lz);
      camera.updateMatrixWorld();
      fresh = true;
    },
  };
}

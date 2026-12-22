/**
 * The camera behind and a little above the swimmer.
 * - It follows with weight and leads into the movement, so the swimmer stays near the middle, above the fingers.
 * - Near the surface it rises out of the water in one move. It never rests on the water line, where nothing can be read.
 */
import { PerspectiveCamera, Vector3 } from "three";
import type { SwimEvent } from "../contract.ts";
import { clamp, mix, smooth, toward } from "./ease.ts";
import type { Frame } from "./parts.ts";

/** Metres between camera and swimmer. */
const BACK = 6.2;
/** The swimmer is this near to the surface when the camera leaves the water, and this deep when it goes back. */
const OUT = -1.15, IN = -1.7;
/** Top speed of the camera through the skin of the water, in m/s, so that this moment lasts about a quarter of a second. */
const CROSS = 3.4;

export function createCamera() {
  const camera = new PerspectiveCamera(56, 1.6, 0.15, 620), look = new Vector3();
  let x = 0, y = -2, lookX = 0, lookY = -2, roll = 0, shake = 0, up = false, fresh = true, height = 800, rise = 0;

  function resize(width: number, h: number) {
    height = h;
    camera.aspect = width / h;
    // A wide phone shows less above and below, a square tablet more, so the whole way fits on both.
    camera.fov = clamp(mix(62, 48, (camera.aspect - 1.33) / 0.84), 48, 62);
    camera.updateProjectionMatrix();
  }

  return {
    camera,
    resize,
    /** The next frame starts at its goal instead of flying there. */
    cut() { fresh = true; },
    event(event: SwimEvent, reduced: boolean) {
      if (reduced) return;
      if (event.type === "hit") shake = 1;
      if (event.type === "pop" && event.chain > 1) shake = Math.max(shake, 0.25);
    },
    metresPerPixel: () => (2 * Math.tan((camera.fov * Math.PI) / 360) * BACK) / height,
    /** Half the width of the picture in metres, at this distance from the camera. */
    halfWidth: (back: number) => Math.tan((camera.fov * Math.PI) / 360) * back * camera.aspect,
    follow(frame: Frame) {
      const { swim, dt, reduced } = frame, { me } = swim, arriving = swim.phase === "arrival";
      if (up ? frame.y < IN : frame.y > OUT) up = !up;
      if (arriving) up = true;
      // Below: a bit over the swimmer, less so when deep, so that the way ahead and the ground share the screen.
      const down = clamp(-frame.y / 10);
      const goalY = up ? (arriving ? 2.3 : Math.max(1.75, frame.y + 1.5)) : Math.min(frame.y + mix(1.2, 1.35, down), -0.55);
      const goalX = frame.x * 0.86;
      // The point it looks at lies ahead. Movement pulls it, so the camera shows where the swimmer goes.
      const goalLookX = frame.x * 0.9 + clamp(me.vx * 0.11, -1.4, 1.4);
      const goalLookY = arriving ? 1.3 : up ? Math.max(-0.95, frame.y - 1.4) : frame.y + mix(0.35, 0.95, down) + clamp(me.vy * 0.1, -1.1, 0.9);
      if (fresh) { x = goalX; y = goalY; lookX = goalLookX; lookY = goalLookY; rise = up ? 1 : 0; fresh = false; }
      x = toward(x, goalX, 9, dt);
      const next = toward(y, goalY, arriving ? 2.2 : 7.5, dt), limit = Math.abs(y) < 0.42 ? CROSS * dt : 1e3;
      y += clamp(next - y, -limit, limit);
      lookX = toward(lookX, goalLookX, 6, dt);
      lookY = toward(lookY, goalLookY, arriving ? 1.6 : 6, dt);
      rise = toward(rise, up ? 1 : 0, 6, dt);
      roll = toward(roll, reduced ? 0 : clamp(-me.vx * 0.0065, -0.07, 0.07), 5, dt);
      shake = Math.max(0, shake - dt * 2.6);

      const s = shake * shake * 0.2, t = frame.time;
      camera.position.set(x + Math.sin(t * 61) * s, y + Math.sin(t * 73 + 1) * s, BACK);
      if (!reduced) camera.position.y += Math.sin(t * 0.9) * 0.05 * (1 - smooth(0.9, 1, rise));
      look.set(lookX, lookY, -9);
      camera.up.set(Math.sin(roll), Math.cos(roll), 0);
      camera.lookAt(look);
      camera.updateMatrixWorld();
    },
    /** A fixed place for the title and the shop. */
    stand(px: number, py: number, pz: number, lx: number, ly: number, lz: number) {
      camera.up.set(0, 1, 0);
      camera.position.set(px, py, pz);
      camera.lookAt(lx, ly, lz);
      camera.updateMatrixWorld();
      fresh = true;
    },
  };
}

/**
 * The film moments of a swim: the jump into the sea, a boss that shows its size, the last blow. Each is a second view
 * that is mixed over the normal one. The rules decide when a moment happens and how long, never the camera.
 *
 * The player always wins: steering or shooting takes a shot away within a quarter of a second, and none is left
 * when something can hurt. With reduced motion there are no shots.
 */
import { Vector3 } from "three";
import type { SwimEvent } from "../contract.ts";
import { clamp, mix, smooth, toward } from "./ease.ts";
import type { Frame } from "./parts.ts";

/** How much of the shot is seen, from where, where to, how wide (1 as normal) and how bright. */
type Shot = { share: number; from: Vector3; to: Vector3; wide: number; light: number };

const shot: Shot = { share: 0, from: new Vector3(), to: new Vector3(), wide: 1, light: 1 };
/** Up, hold, down: seconds after the start of the moment. */
const hold = (t: number, a: number, b: number, c: number, d: number) => smooth(a, b, t) * (1 - smooth(c, d, t));

export function createShots() {
  /** 1 while the player wants the normal view back. */
  let skip = 0, light = 1, blow = 99;
  const blowAt = new Vector3();

  function plan({ swim, x, y, time }: Frame) {
    const { phase, phaseT: t, boss } = swim;
    shot.share = 0; shot.wide = shot.light = 1;
    if (phase === "start" || (phase === "swim" && t < 1.2 && swim.time < 4)) {
      // Beside the swimmer: the arc of the jump, the splash, then around to the back.
      const all = phase === "start" ? t : t + 2.2, turn = smooth(0.9, 3.2, all), a = mix(1.12, 0.1, turn), far = mix(4.6, 6, turn);
      shot.share = 1 - smooth(1.7, 3.2, all);
      shot.from.set(x + Math.sin(a) * far, all < 0.55 ? 0.75 : mix(0.75, y + 0.35, smooth(0.55, 1, all)), Math.cos(a) * far - 0.6);
      shot.to.set(x * 0.9 - 0.3, mix(0.9, y, smooth(0.3, 0.9, all)), -1.6);
      shot.wide = 1.06;
    } else if (phase === "bossIntro" && boss?.act === "arrive") {
      // From far behind with a long lens, which pulls the boss close: it looks as large as it is, and the swimmer small.
      const slow = smooth(0, boss.actLong, t);
      shot.share = hold(t, 0, 0.6, boss.actLong - 0.8, boss.actLong);
      shot.from.set(x + mix(3.4, 1.4, slow), y - 1.1, mix(12.5, 10, slow));
      shot.to.set(mix(x, boss.x, 0.7), mix(y, boss.y, 0.6) + 1.3, -12);
      shot.wide = mix(0.62, 0.46, slow);
      shot.light = mix(0.6, 1, smooth(0.5, 1.7, t));
    } else if (blow < 1.7 && (phase === "bossOut" || boss?.act === "dizzy")) {
      // The held moment after a blow that counted.
      const last = phase === "bossOut";
      shot.share = hold(blow, 0, 0.12, last ? 0.9 : 0.35, last ? 1.7 : 0.9) * (last ? 1 : 0.6);
      shot.from.set(mix(x, blowAt.x, 0.35), mix(y, blowAt.y, 0.35) + 1, 1.5);
      shot.to.copy(blowAt);
      shot.wide = mix(0.62, 0.72, smooth(0.1, 1.4, blow));
      shot.light = 1 + 0.35 * (1 - smooth(0, 0.5, blow));
    } else if (phase === "arrival") {
      shot.light = mix(0.8, 1, smooth(0.8, 2.2, t)) + 0.3 * hold(t, 1.4, 1.9, 2, 4);
    }
  }

  return {
    get light() { return light; },
    cut() { skip = 0; blow = 99; light = 1; },
    event(event: SwimEvent) {
      if (event.type === "bossStage" || event.type === "bossOut") blow = 0;
      if (event.type === "shoot") skip = Math.max(skip, 0.4);
    },
    /** Mixes the shot into the place and the goal of the camera. Returns how wide it looks, 1 as normal. */
    lay(frame: Frame, place: Vector3, goal: Vector3) {
      const { swim, dt, reduced } = frame, { me, boss } = swim;
      blow += dt;
      if (blow < 0.1 && boss) blowAt.set(boss.x, boss.y, frame.z - boss.z);
      plan(frame);
      // The rules move the swimmer by themselves in the first moment and at the end, so only free movement counts.
      const steers = swim.phase !== "start" && swim.phase !== "arrival" && Math.hypot(me.vx, me.vy) > 2.5;
      skip = clamp(steers ? skip + dt * 5 : skip - (shot.share === 0 ? 1 : 0));
      const share = reduced ? 0 : shot.share * (1 - smooth(0, 1, skip));
      light = toward(light, mix(1, shot.light, reduced ? 0 : shot.share || (swim.phase === "arrival" ? 1 : 0)), 12, dt);
      if (share <= 0) return 1;
      place.lerp(shot.from, share);
      goal.lerp(shot.to, share);
      return mix(1, shot.wide, share);
    },
  };
}

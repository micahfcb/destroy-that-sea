/**
 * Fingers and keys become one SwimInput for each fixed step.
 *
 * Steering is relative: only the movement of a finger counts, never its place, so a finger can land
 * anywhere without a jump. `thumb.ts` says how far a movement reaches. `createInput` has no DOM, so tests can play every order of fingers.
 */
import { STEP, type SwimInput } from "../contract.ts";
import { createStick, createThumb, type Thumb } from "./thumb.ts";
import { toStage, type Turn } from "./turn.ts";

/** A thumb still counts this far from the middle of the bubble button, in button radii. */
export const BUTTON_REACH = 1.45;
/** Metres a second while an arrow key is down, and the time to reach it. */
const KEY_SPEED = 13;
const KEY_RAMP = 0.12;
/** A short tap on an arrow moves at least this far, also when it starts and ends between two steps. */
const KEY_NUDGE = 0.3;

export type Circle = { x: number; y: number; r: number };
type Stick = ReturnType<typeof createStick>;
type Finger = { id: number; job: "steer" | "shoot"; x: number; y: number; drag?: Thumb; stick?: Stick };
type DrawStick = (position: { x: number; y: number; turn: Turn; offset: Stick } | null) => void;
type Way = "left" | "right" | "up" | "down";

export type InputOptions = {
  /** The bubble button in client pixels, or null when it is not on the screen. */
  button(): Circle | null;
  /** The short side of the screen in CSS pixels. */
  shortSide(): number;
  turn(): Turn;
  steer?: "drag" | "stick";
};

export function createInput(options: InputOptions) {
  let fingers: Finger[] = [];
  const keys = new Set<Way>();
  let keyShoot = false;
  /** A tap can start and end between two steps. It must still give one bubble. */
  let tapped = false;
  let dx = 0, dy = 0;
  let keyX = 0, keyY = 0;

  const onButton = (x: number, y: number) => {
    const button = options.button();
    return !!button && Math.hypot(x - button.x, y - button.y) <= button.r * BUTTON_REACH;
  };
  const steering = () => fingers.find((finger) => finger.job === "steer");
  let draw: DrawStick | undefined;
  const paint = () => {
    if (!draw) return;
    const finger = steering();
    draw(finger?.stick ? { x: finger.x, y: finger.y, turn: options.turn(), offset: finger.stick } : null);
  };
  const ramp = (now: number, goal: number) => {
    const most = (KEY_SPEED / KEY_RAMP) * STEP;
    // Letting go stops at once: a slide after the key would feel like ice.
    return goal === 0 ? 0 : now + Math.max(-most, Math.min(most, goal - now));
  };

  return {
    /** `time` is the time stamp of the event in milliseconds. */
    down(id: number, x: number, y: number, time: number, first = false, mouse = false) {
      // The browser calls a touch "primary" only when no other touch is down.
      // Then every finger that we still know has left without telling us.
      if (first) fingers = [];
      fingers = fingers.filter((finger) => finger.id !== id);
      const job = onButton(x, y) ? "shoot" : "steer";
      if (job === "shoot") tapped = true;
      const finger: Finger = { id, job, x, y };
      if (job === "steer") {
        if (mouse || options.steer === "drag") finger.drag = createThumb(mouse, time);
        else finger.stick = createStick(options.shortSide());
      }
      fingers.push(finger);
      paint();
    },
    move(id: number, x: number, y: number, time: number) {
      const finger = fingers.find((one) => one.id === id);
      if (!finger) return;
      // Only the oldest steering finger moves its stick. A second finger takes over where it rests.
      if (finger === steering()) {
        const way = toStage({ x: x - finger.x, y: y - finger.y }, options.turn());
        finger.stick?.move(way.x, way.y);
        if (finger.drag) {
          const move = finger.drag.move(way.x, way.y, time, options.shortSide());
          dx += move.dx;
          dy += move.dy;
        }
      }
      finger.x = x;
      finger.y = y;
      if (finger.stick) paint();
    },
    up(id: number) {
      fingers = fingers.filter((finger) => finger.id !== id);
      paint();
    },
    key(code: string, down: boolean): boolean {
      const way = KEYS[code];
      if (!way) return false;
      if (way === "shoot") {
        if (down && !keyShoot) tapped = true;
        keyShoot = down;
      } else if (down) {
        keys.add(way);
        dx += way === "right" ? KEY_NUDGE : way === "left" ? -KEY_NUDGE : 0;
        dy += way === "up" ? KEY_NUDGE : way === "down" ? -KEY_NUDGE : 0;
      } else keys.delete(way);
      return true;
    },
    /** Forgets every finger and key: app switch, pause, a new swim. */
    clear() {
      fingers = [];
      paint();
      keys.clear();
      keyShoot = tapped = false;
      dx = dy = keyX = keyY = 0;
    },
    watchStick(show: DrawStick) {
      draw = show;
      paint();
      return () => { draw = undefined; };
    },
    shooting: () => keyShoot || tapped || fingers.some((finger) => finger.job === "shoot"),
    /** Call once for each fixed step. A drag moves once. A held stick keeps swimming. */
    take(): SwimInput {
      keyX = ramp(keyX, KEY_SPEED * (Number(keys.has("right")) - Number(keys.has("left"))));
      keyY = ramp(keyY, KEY_SPEED * (Number(keys.has("up")) - Number(keys.has("down"))));
      const shoot = this.shooting();
      const stick = steering()?.stick;
      const input = { dx: dx + (keyX + (stick?.vx ?? 0)) * STEP, dy: dy + (keyY + (stick?.vy ?? 0)) * STEP, shoot };
      dx = dy = 0;
      tapped = false;
      return input;
    },
  };
}
export type Input = ReturnType<typeof createInput>;

const KEYS: Record<string, Way | "shoot" | undefined> = {
  ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right",
  ArrowUp: "up", KeyW: "up", ArrowDown: "down", KeyS: "down", Space: "shoot",
};

/** Connects one play area to the input. Returns the disconnect function. */
export function bindInput(area: HTMLElement, input: Input): () => void {
  const off = new AbortController();
  const listen = <K extends keyof HTMLElementEventMap>(type: K, run: (event: HTMLElementEventMap[K]) => void) =>
    area.addEventListener(type, run, { signal: off.signal, passive: false });

  listen("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    // The finger keeps talking to us when it leaves the area or the edge of the glass.
    try { area.setPointerCapture(event.pointerId); } catch { /* it has gone already */ }
    input.down(event.pointerId, event.clientX, event.clientY, event.timeStamp, event.isPrimary, event.pointerType === "mouse");
  });
  // The browser joins several moves into one event for each frame. Only the sum matters for a relative
  // drag, and the last place already holds it, so the single moves inside bring nothing.
  listen("pointermove", (event) => input.move(event.pointerId, event.clientX, event.clientY, event.timeStamp));
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"] as const) {
    listen(type, (event) => input.up(event.pointerId));
  }
  // Stops the swipe back, pull to refresh and the magnifier of iOS on the play area.
  listen("touchstart", (event) => event.preventDefault());
  listen("touchmove", (event) => event.preventDefault());
  listen("contextmenu", (event) => event.preventDefault());

  const key = (event: KeyboardEvent) => {
    if (event.repeat || event.metaKey || event.ctrlKey) return;
    if (input.key(event.code, event.type === "keydown")) event.preventDefault();
  };
  addEventListener("keydown", key, { signal: off.signal });
  addEventListener("keyup", key, { signal: off.signal });
  return () => { off.abort(); input.clear(); };
}

/**
 * Keeps the game in landscape. If a tablet is held upright, the whole page turns by a quarter
 * with CSS (see `html[data-turn]` in styles/base.css), and finger movement turns with it.
 */
export type Turn = 0 | 90 | -90;
type Place = { x: number; y: number };

/** A movement on the glass, seen from inside the turned page. */
export function toStage(move: Place, turn: Turn): Place {
  if (turn === 90) return { x: move.y, y: -move.x };
  if (turn === -90) return { x: -move.y, y: move.x };
  return move;
}

/**
 * Which way to turn the page. `angle` is the angle that the browser reports for the screen.
 * When the player tips a tablet from landscape to upright and the page turns along, the picture
 * must keep its place on the glass, so it turns against the change.
 */
export function turnFor(width: number, height: number, touch: boolean, angle: number, lastLandscape: number | null): Turn {
  if (!touch || height <= width) return 0;
  if (lastLandscape === null) return 90;
  const difference = (((lastLandscape - angle) % 360) + 360) % 360;
  return difference === 270 ? -90 : 90;
}

export function watchTurn(changed: () => void): () => Turn {
  const root = document.documentElement;
  const screenAngle = () => window.screen.orientation?.angle ?? 0;
  const isTouch = () => navigator.maxTouchPoints > 0 || matchMedia("(any-pointer: coarse)").matches;
  let landscape: number | null = null;
  let turn: Turn = 0;
  let timers: number[] = [];

  const update = () => {
    if (innerWidth > innerHeight) landscape = screenAngle();
    const next = turnFor(innerWidth, innerHeight, isTouch(), screenAngle(), landscape);
    if (next !== turn) {
      turn = next;
      if (turn) root.dataset.turn = String(turn);
      else delete root.dataset.turn;
    }
    changed();
  };
  // Safari reports the new size and the new angle in any order, and sometimes late.
  const settle = () => {
    update();
    timers.forEach(clearTimeout);
    timers = [120, 400, 800].map((wait) => window.setTimeout(update, wait));
  };
  addEventListener("resize", settle);
  addEventListener("orientationchange", settle);
  addEventListener("pageshow", settle);
  screen.orientation?.addEventListener?.("change", settle);
  settle();
  return () => turn;
}

/** Works in an installed app and in some Android browsers. Everywhere else the CSS turn helps. */
export function lockLandscape(): void {
  const orientation = screen.orientation as (ScreenOrientation & { lock?(to: string): Promise<void> }) | undefined;
  try {
    orientation?.lock?.("landscape")?.catch(() => {});
  } catch { /* not allowed here */ }
}

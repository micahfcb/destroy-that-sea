/** Keeps the screen on during a swim. The browser drops the lock when the page hides, so ask again after. */
let lock: WakeLockSentinel | null = null;
let wanted = false;

export async function keepAwake(on: boolean): Promise<void> {
  wanted = on;
  if (!on) {
    await lock?.release().catch(() => {});
    lock = null;
    return;
  }
  if (lock && !lock.released) return;
  try {
    const next = await navigator.wakeLock?.request("screen");
    if (!next) return;
    // The swim may have ended while the browser was thinking.
    if (wanted) lock = next;
    else void next.release();
  } catch { /* battery saver, or not supported */ }
}

/**
 * Runs at every touch, click and key, wherever it lands. Some browsers allow sound only at the end of a touch,
 * others only in the click, so one kind of event alone can leave the game silent.
 */
export function onEveryTouch(target: EventTarget, run: () => void): void {
  for (const type of ["pointerdown", "pointerup", "click", "keydown"]) target.addEventListener(type, () => run(), { capture: true, passive: true });
}

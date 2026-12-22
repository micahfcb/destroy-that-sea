/**
 * How rich the picture is. Starts from a guess, steps down quietly when frames come late, and remembers the result
 * for a week. It never steps up during a visit, so the picture cannot flip back and forth.
 */
import type { Tier } from "../contract.ts";

const ORDER: Tier[] = ["low", "mid", "high"];
const RATIO: Record<Tier, number> = { low: 1, mid: 1.4, high: 2 };
/** Most pixels one frame may fill, so that a large screen does not cost more than a small one. */
const PIXELS: Record<Tier, number> = { low: 1.05e6, mid: 1.9e6, high: 3.4e6 };
/** On the lowest tier the picture gets softer before the game gets slower. */
const SHARPNESS = [1, 0.82, 0.68];

const STORE = "destroy-that-sea:tier", DAYS = 7;
/** A frame longer than this missed the 60 Hz beat. */
const LATE = 1 / 48, WINDOW = 60, TOO_MANY = 22;

type Memory = { tier: Tier; cut: number; day: number };
const today = () => Math.floor(Date.now() / 864e5);

function recall(): Memory | null {
  try {
    const m = JSON.parse(localStorage.getItem(STORE) ?? "null") as Memory | null;
    return m && ORDER.includes(m.tier) && SHARPNESS[m.cut] && today() - m.day < DAYS ? m : null;
  } catch {
    return null;
  }
}

/** A first guess from the name of the graphics chip. Touch devices never start above `mid`: many hide their chip or its age. */
export function guessTier(gpu: string, touch: boolean): Tier {
  const g = gpu.toLowerCase(), adreno = /adreno[^0-9]*(\d)(\d\d)/.exec(g), mali = /mali-([a-z])(\d+)/.exec(g);
  if (/swiftshader|llvmpipe|software|basic render|powervr|videocore|tegra|intel.*hd graphics/.test(g)) return "low";
  if (adreno) return +adreno[1] >= 6 ? "mid" : "low";
  if (mali) return mali[1] === "g" && +mali[2] >= 68 ? "mid" : "low";
  if (/apple/.test(g)) return touch ? "mid" : "high";
  return touch ? "low" : "high";
}

export function createQuality(gpu: string, touch: boolean) {
  const wanted = new URLSearchParams(location.search).get("tier") as Tier, pinned = ORDER.includes(wanted), memory = pinned ? null : recall();
  let tier = pinned ? wanted : memory?.tier ?? guessTier(gpu, touch), cut = memory?.cut ?? 0, dpr = 1;
  let frames = 0, late = 0, rest = 1.5, locked = pinned;

  function settle(seconds = 0.8) { rest = Math.max(rest, seconds); frames = late = 0; }
  function remember() {
    try { localStorage.setItem(STORE, JSON.stringify({ tier, cut, day: today() } satisfies Memory)); } catch { /* Private mode: the next visit guesses again. */ }
  }

  return {
    get tier() { return tier; },
    get dpr() { return dpr; },
    /** Ignores the next moments: a load, another view or a new size. */
    settle,
    /** Every tier that this visit can still come to. */
    reachable: () => (locked ? [tier] : ORDER.slice(0, ORDER.indexOf(tier) + 1)),
    fit(width: number, height: number) {
      const cap = Math.sqrt(PIXELS[tier] / (width * height));
      dpr = Math.max(0.6, Math.min(window.devicePixelRatio || 1, RATIO[tier], cap) * (tier === "low" ? SHARPNESS[cut] : 1));
      return dpr;
    },
    /** Once per drawn frame with the real time since the last one. Returns true when the tier or the sharpness changed. */
    frame(elapsed: number) {
      // Paused, hidden, or one long hitch: this says nothing about the drawing speed.
      if (locked || elapsed < 0.004 || elapsed > 0.4 || !document.hasFocus()) return false;
      if (rest > 0) { rest -= elapsed; return false; }
      frames++;
      if (elapsed > LATE) late++;
      if (late < TOO_MANY) {
        if (frames >= WINDOW) frames = late = 0;
        return false;
      }
      const place = ORDER.indexOf(tier);
      if (place > 0) tier = ORDER[place - 1];
      else if (cut < SHARPNESS.length - 1) cut++;
      else { locked = true; return false; }
      settle(1);
      remember();
      return true;
    },
  };
}

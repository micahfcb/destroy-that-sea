/**
 * What a puzzle asks the player to keep in mind, small under the way line. Only what the sea does not show itself:
 * the key that was just taken, for two seconds, and the row of lights once it has gone by. A jar shows its own dots.
 * Written straight into the page like the rest of the display, and only when something changes.
 */
import type { Swim, SwimEvent } from "../contract.ts";
import { picture } from "./kit.tsx";

/** 0 to 3, as in the swim. The outline alone is enough, the color only helps. */
const SYMBOLS = ["circle", "triangle", "square", "star"];
/** The key shows this many seconds. Then it is a matter of memory. */
const KEY_SHOWS = 2;
/** The lamps shrink after passing the swimmer and disappear five metres behind. */
const ROW_LEAVES = -5;
/** The answer stays this long after the end. */
const STAYS_MS = 1500;

const symbol = (value: number) => `<span class="slot"><img class="thing" src="${picture(`symbol-${SYMBOLS[value] ?? SYMBOLS[0]}`)}" alt=""></span>`;

export const PuzzleView = () => <div className="riddle" data-hud="riddle" aria-hidden="true"><i className="glass-light" /><div className="riddle-row" data-hud="riddle-row" /></div>;

export function showPuzzle(root: HTMLElement) {
  const box = root.querySelector<HTMLElement>('[data-hud="riddle"]')!, row = root.querySelector<HTMLElement>('[data-hud="riddle-row"]')!;
  let puzzle: Swim["puzzle"] = null, since = 0, over = true, on = false, hide = 0, lights: number[] = [];

  function show(html: string) {
    clearTimeout(hide);
    on = true;
    row.innerHTML = html;
    box.className = "riddle on";
    root.classList.add("puzzling");
  }
  function close() {
    on = false;
    box.classList.remove("on");
    root.classList.remove("puzzling");
  }
  const gone = (swim: Swim) => !swim.things.some((thing) =>
    thing.skin === "question" && thing.mood !== "gone" && thing.z - swim.me.z > ROW_LEAVES);

  return (swim: Swim, events: readonly SwimEvent[]) => {
    const now = swim.puzzle ?? null;
    if (now !== puzzle) {
      puzzle = now;
      over = !now || now.over;
      since = swim.time;
      lights = [];
      if (on) close();
      if (now && !over && now.name === "keys") show(symbol(now.value));
    }
    if (!now || over) return;
    if (now.name === "keys" && on && swim.time - since > KEY_SHOWS) close();
    if (now.name === "pattern") {
      for (const event of events) if (event.type === "puzzle" && event.name === now.name && event.what === "show") lights.push(event.value);
      if (!on && lights.length && !now.over && gone(swim)) show(`${lights.map(symbol).join("")}<span class="slot"><b class="what">?</b></span>`);
    }
    if (!now.over) return;
    over = true;
    if (!on) return;
    if (now.name === "pattern") {
      close();
      return;
    }
    const right = events.some((event) => event.type === "puzzle" && event.name === now.name && event.what === "right");
    box.classList.add(right ? "yes" : "no");
    hide = window.setTimeout(close, STAYS_MS);
  };
}

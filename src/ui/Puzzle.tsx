/**
 * The puzzle that runs now, as a small picture under the way line: the key in the hand, the row of lights, or the dots in the jar.
 * Written straight into the page like the rest of the display, and only when something changes.
 */
import type { Swim, SwimEvent } from "../contract.ts";
import { picture } from "./kit.tsx";

/** 0 to 3, as in the swim. The outline alone is enough, the color only helps. */
const SYMBOLS = ["circle", "triangle", "square", "star"];
/** The key shows this many seconds. Then it is a matter of memory. */
const KEY_SHOWS = 2;
/** The answer stays this long after the end. */
const STAYS_MS = 1500;

const symbol = (value: number) => `<img class="thing" src="${picture(`symbol-${SYMBOLS[value] ?? SYMBOLS[0]}`)}" alt="">`;
const LOCK = `<svg class="sign" viewBox="0 0 24 24"><path d="M7 11h10v8H7zM9 11V8.500a3 3 0 0 1 6 0V11"/></svg>`;
const OPEN = `<b class="ask">?</b>`;

export const PuzzleView = () => <div className="riddle" data-hud="riddle" aria-hidden="true"><i className="glass-light" /><div className="riddle-row" data-hud="riddle-row" /></div>;

export function showPuzzle(root: HTMLElement) {
  const box = root.querySelector<HTMLElement>('[data-hud="riddle"]')!, row = root.querySelector<HTMLElement>('[data-hud="riddle-row"]')!;
  let puzzle: Swim["puzzle"] = null, since = 0, value = -1, over = true, hide = 0;

  function begin(swim: Swim) {
    clearTimeout(hide);
    puzzle = swim.puzzle!;
    since = swim.time;
    over = false;
    value = -1;
    box.className = `riddle on ${puzzle.name}`;
    root.classList.add("puzzling");
    row.innerHTML = puzzle.name === "keys" ? `<span class="slot">${symbol(puzzle.value)}${OPEN}</span>${LOCK}`
      : puzzle.name === "pattern" ? `<span class="slot">${OPEN}</span>`
      : "<i></i>".repeat(puzzle.need);
    row.style.setProperty("--across", String(puzzle.need > 5 ? Math.ceil(puzzle.need / 2) : puzzle.need));
  }
  function end(right: boolean) {
    over = true;
    box.classList.remove("hidden-key");
    box.classList.add(right ? "yes" : "no");
    if (puzzle!.name === "pattern") row.lastElementChild!.innerHTML = symbol(puzzle!.need);
    hide = window.setTimeout(() => { box.classList.remove("on"); root.classList.remove("puzzling"); }, STAYS_MS);
  }

  return (swim: Swim, events: readonly SwimEvent[]) => {
    const now = swim.puzzle;
    if (!now) {
      if (puzzle && !over) end(false);
      puzzle = null;
      return;
    }
    if (now !== puzzle && !now.over) begin(swim);
    if (now !== puzzle || over) return;
    if (now.name === "keys" && swim.time - since > KEY_SHOWS) box.classList.add("hidden-key");
    if (now.name === "pattern") {
      for (const event of events) {
        if (event.type === "puzzle" && event.what === "show") row.lastElementChild!.insertAdjacentHTML("beforebegin", `<span class="slot">${symbol(event.value)}</span>`);
      }
    }
    if (now.name === "sum" && now.value !== value) {
      value = now.value;
      [...row.children].forEach((dot, i) => dot.classList.toggle("in", i < value));
    }
    if (now.over) end(events.some((event) => event.type === "puzzle" && event.what === "right"));
  };
}

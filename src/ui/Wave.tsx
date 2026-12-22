/** A wave that rolls over the screen while the screen behind it changes. */
import { useSyncExternalStore } from "react";
import type { Game } from "../game/game.ts";

export function Wave({ game }: { game: Game }) {
  const wave = useSyncExternalStore(game.box.subscribe, () => game.box.get().wave);
  if (!wave) return null;
  return (
    <div key={wave} className="wave" aria-hidden="true">
      <svg viewBox="0 0 800 700" preserveAspectRatio="none">
        <path d="M0 70 q50 -70 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 V640 q-50 60 -100 0 t-100 0 t-100 0 t-100 0 t-100 0 t-100 0 t-100 0 t-100 0 Z" fill="#E9FCFF" />
        <path d="M0 104 q50 -64 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 V612 q-50 60 -100 0 t-100 0 t-100 0 t-100 0 t-100 0 t-100 0 t-100 0 t-100 0 Z" fill="#35D6E0" />
        <path d="M0 150 q50 -56 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 V570 q-50 56 -100 0 t-100 0 t-100 0 t-100 0 t-100 0 t-100 0 t-100 0 t-100 0 Z" fill="#1487CF" />
      </svg>
    </div>
  );
}

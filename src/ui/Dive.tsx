/** The cut between two screens: dark water rolls up over everything, with a crest of light, and runs off above. */
import { useSyncExternalStore } from "react";
import type { Game } from "../game/game.ts";

export function Dive({ game }: { game: Game }) {
  const wave = useSyncExternalStore(game.box.subscribe, () => game.box.get().wave);
  return wave ? <div key={wave} className="dive" aria-hidden="true"><i /></div> : null;
}

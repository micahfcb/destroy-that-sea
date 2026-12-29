/** The moment before a swim: the place, its name and three goals, while the sea is made ready. */
import type { SwimSetup } from "../contract.ts";
import type { Game } from "../game/game.ts";
import { readyStars } from "../game/state.ts";
import { Goals } from "./Goal.tsx";
import { Still } from "./Still.tsx";
import { TownName } from "./Town.tsx";

export function Ready({ game, setup, loading }: { game: Game; setup: SwimSetup; loading: number }) {
  const stars = readyStars(game.box.get().progress, setup);
  return (
    <section className="screen ready">
      <Still game={game} />
      <div className="ready-words">
        <TownName city={setup.city} level={setup.level} />
        <Goals goals={game.goals(setup)} stars={stars} />
      </div>
      <div className="ready-line" role="progressbar" aria-valuenow={Math.round(loading * 100)} aria-label="Loading"><i style={{ transform: `scaleX(${loading})` }} /></div>
    </section>
  );
}

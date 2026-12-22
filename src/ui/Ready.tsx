/** The card before a swim: where you go and who waits there, while the sea is made ready. */
import type { SwimSetup } from "../contract.ts";
import type { Game } from "../game/game.ts";
import { BossFace } from "./art/BossFace.tsx";
import { City } from "./art/City.tsx";
import { Medals } from "./art/Goal.tsx";
import { Swimmer } from "./art/Goods.tsx";
import { Rising } from "./kit.tsx";
import { BOSS, CITY } from "./words.ts";

export function Ready({ game, setup, loading }: { game: Game; setup: SwimSetup; loading: number }) {
  const { progress } = game.box.get();
  return (
    <section className={`screen ready theme-${setup.themes[0]}`}>
      <Rising />
      <div className="ready-city"><City city={setup.city} themes={setup.city === "crazy" ? setup.themes : undefined} /></div>
      <div className="ready-words">
        <p>Swim to</p>
        <h1>{CITY[setup.city]}{setup.city === "crazy" ? ` ${setup.level + 1}` : ""}</h1>
        <div className="ready-boss"><BossFace bosses={setup.bosses} /><p>Beat <b>{setup.bosses.map((boss) => BOSS[boss]).join(" and ")}</b></p></div>
        <Medals goals={game.goals(setup)} stars={progress.stars[setup.city] ?? 0} words />
      </div>
      <div className="lane" role="progressbar" aria-valuenow={Math.round(loading * 100)} aria-label="Loading">
        <i style={{ transform: `scaleX(${loading})` }} />
        <span style={{ left: `${loading * 100}%` }}><Swimmer look={progress.look} /></span>
      </div>
    </section>
  );
}

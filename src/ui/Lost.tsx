import type { Progress, SwimSetup } from "../contract.ts";
import type { Game } from "../game/game.ts";
import type { End } from "../game/state.ts";
import { BossFace } from "./art/BossFace.tsx";
import { City } from "./art/City.tsx";
import { Critter } from "./art/Critter.tsx";
import { Medals } from "./art/Goal.tsx";
import { Swimmer } from "./art/Goods.tsx";
import { tipFor } from "./art/Tip.tsx";
import { Big, Coins, CountUp, Round } from "./kit.tsx";
import { lostWords } from "./words.ts";

export function Lost({ game, end, setup, progress }: { game: Game; end: End; setup: SwimSetup | null; progress: Progress }) {
  const tip = tipFor(end);
  return (
    <section className="screen over lost">
      <div className="culprit"><h1>{lostWords(end)}</h1><div className="culprit-ball">{end.by === "boss" ? <BossFace bosses={setup?.bosses ?? ["puffer"]} /> : <Critter kind={end.by} skin={end.skin} />}</div></div>
      <div className="lost-side">
        <div className="tip">{tip.picture}<p>{tip.words}</p></div>
        <div className="reach" style={{ "--part": end.far } as React.CSSProperties}>
          <i /><span className="reach-you"><Swimmer look={progress.look} /></span><span className="reach-city"><City city={end.city} /></span>
        </div>
        <p className="kept"><Coins money={<>+<CountUp to={end.money} game={game} wait={350} /></>} /><Medals goals={end.goals} /></p>
        <div className="row">
          <Big icon="again" className="huge" onClick={() => { game.tap(); game.again(); }}>Try Again</Big>
          <Round icon="map" label="Map" onClick={() => { game.tap("back"); game.go("map"); }} />
        </div>
      </div>
    </section>
  );
}

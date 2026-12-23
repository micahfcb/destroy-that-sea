/** After a lost swim: who won this time, one tip that helps, what is kept, and the way back in. */
import type { Game } from "../game/game.ts";
import type { End } from "../game/state.ts";
import { Coins, CountUp, Go, Lit, Round, Thing } from "./kit.tsx";
import { cityLine, Sign } from "./Sign.tsx";
import { culprit, hitObstacle, lostWords, tipFor } from "./words.ts";

function Ridge() {
  return <>
    <Thing name="ridge" className="who" />
    <svg className="who ridge-tip" viewBox="0 0 160 160">
      <path d="M54 140C-5 119 7 51 44 36m-22-5 23 3-8 21" fill="none" stroke="#ffd369" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </>;
}

export function Lost({ game, end }: { game: Game; end: End }) {
  return (
    <section className={`screen veil lost ${end.boss ? "at-boss" : ""}`}>
      <div className="culprit" aria-hidden="true">{hitObstacle(end) ? <Ridge /> : <Thing name={culprit(end)} className="who" />}<Thing name="bubble" className="around" /></div>
      <div className="lost-side">
        <Lit>{lostWords(end)}</Lit>
        <p className="tip">{tipFor(end)}</p>
        <div className="reach" style={{ "--part": end.far } as React.CSSProperties} role="img" aria-label={`${Math.round(end.far * 100)} percent of the way`}><i /><b /><Sign name={cityLine(end.city)} /></div>
        {end.money > 0 && <p className="kept">You keep <Coins money={<CountUp to={end.money} game={game} wait={900} />} /></p>}
        <div className="row">
          <Go sign="again" className="large" onClick={() => { game.tap(); game.again(); }}>{end.boss ? "Back to the boss" : "Try again"}</Go>
          <Round sign="map" label="Map" onClick={() => { game.tap("back"); game.go("map"); }} />
        </div>
      </div>
    </section>
  );
}

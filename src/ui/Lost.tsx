/** After a lost swim: who won this time, one tip that helps, what is kept, and the way back in. */
import type { Game } from "../game/game.ts";
import type { End } from "../game/state.ts";
import { stretchesFor } from "../sim/course.ts";
import { seaOf } from "../sim/cities/mixes.ts";
import { Coins, CountUp, Go, Lit, Round, Thing } from "./kit.tsx";
import { ObstacleArt } from "./ObstacleArt.tsx";
import { cityLine, Sign } from "./Sign.tsx";
import { answerTo, culprit, hitObstacle, lostWords, tipFor } from "./words.ts";

export function Lost({ game, end }: { game: Game; end: End }) {
  const setup = game.box.get().setup;
  const length = end.skin === "ridge" && setup?.city === end.city ? seaOf(setup.themes).length : 0;
  const theme = length && setup ? stretchesFor(setup.themes, length).find(({ to }) => end.far * length < to)?.theme : undefined;
  const portrait = end.boss && !game.box.get().progress.open.includes(end.city) ? "heart-empty" : culprit(end);
  const answer = answerTo(end);
  return (
    <section className={`screen veil lost ${end.boss ? "at-boss" : ""}`}>
      <div className="culprit" aria-hidden="true">{hitObstacle(end) ? <ObstacleArt key={end.skin} className="who" skin={end.skin} theme={theme} /> : <Thing name={portrait} className={`who ${answer ?? ""}`} />}{answer && <span className={`answer ${answer}`}><Thing name="look-wave" /><Thing name={answer} /></span>}<Thing name="bubble" className="around" /></div>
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

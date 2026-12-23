/** You made it. First the city alone, then its name, the stars one after the other, the treasure, and at last the next step. */
import { useEffect, useState } from "react";
import type { Progress } from "../contract.ts";
import type { Game } from "../game/game.ts";
import { canOpen, cityPrice, nextCity, ROUTE } from "../game/progress.ts";
import type { End } from "../game/state.ts";
import { Goals } from "./Goal.tsx";
import { Coins, CountUp, Go, Round } from "./kit.tsx";
import { cityLine } from "./Sign.tsx";
import { TownName } from "./Town.tsx";
import { CITY } from "./words.ts";

/** Milliseconds from the first picture to the name, the goals, the treasure and the buttons. */
const STEPS = [500, 1500, 3100, 4300];
const SPARKS = 16;

/** The large button leads on. Only when there is nowhere to go yet does it lead back into the same sea. */
function Next({ game, end, progress }: { game: Game; end: End; progress: Progress }) {
  const after = ROUTE[ROUTE.indexOf(end.city) + 1], locked = nextCity(progress);
  const again = () => { game.tap(); game.again(); };
  if (after && progress.open.includes(after) && game.exists(after)) {
    return <><Round sign="again" label="Swim again" onClick={again} /><Go sign={cityLine(after)} onClick={() => { game.tap(); game.swim(after); }}>{CITY[after]}</Go></>;
  }
  if (locked && game.exists(locked) && canOpen(progress, locked)) {
    return <><Round sign="again" label="Swim again" onClick={again} /><Go sign={cityLine(locked)} onClick={() => { game.tap(); game.openAndSee(locked); }}>{CITY[locked]} <Coins money={cityPrice(locked)} /></Go></>;
  }
  return <>{locked && game.exists(locked) && <p className="to-go"><b>{CITY[locked]}</b><span><Coins money={cityPrice(locked) - progress.money} /> to go</span></p>}<Go sign="again" onClick={again}>Swim again</Go></>;
}

export function Arrival({ game, end, progress }: { game: Game; end: End; progress: Progress }) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    game.sound("win");
    const timers = STEPS.map((wait, i) => window.setTimeout(() => setStep((now) => Math.max(now, i + 1)), wait));
    return () => timers.forEach(clearTimeout);
  }, [game]);
  return (
    <section className={`screen arrival step-${step}`} onPointerDown={() => setStep(STEPS.length)}>
      <div className="sparks" aria-hidden="true">{Array.from({ length: SPARKS }, (_, i) => <i key={i} style={{ left: `${(i * 37 + 5) % 100}%`, scale: `${0.5 + ((i * 7) % 10) / 9}`, animationDelay: `${-((i * 1.7) % 9)}s`, animationDuration: `${7 + ((i * 5) % 6)}s` }} />)}</div>
      {step > 0 && <div className="made-it"><p>You made it to</p><TownName city={end.city} level={Math.max(0, progress.crazyLevel - 1)} /></div>}
      {step > 1 && <Goals goals={end.goals} />}
      <footer className="harvest">
        {step > 2 && <Coins className="haul" money={<CountUp to={end.money} game={game} wait={200} />} />}
        <span className="space" />
        {step > 3 && <>
          <Round sign="map" label="Map" onClick={() => { game.tap(); game.go("map"); }} />
          <Round sign="shop" label="Shop" onClick={() => { game.tap(); game.go("shop"); }} />
          <Next game={game} end={end} progress={progress} />
        </>}
      </footer>
    </section>
  );
}

/** You made it. First the city alone, then its name, the stars one after the other, the treasure, and at last the next step. */
import { useEffect, useState } from "react";
import type { Progress } from "../contract.ts";
import type { Game } from "../game/game.ts";
import { canOpen, cityPrice, nextCity, ROUTE } from "../game/progress.ts";
import type { End } from "../game/state.ts";
import { Goals } from "./Goal.tsx";
import { Coins, CountUp, Go, Round, Thing } from "./kit.tsx";
import { cityLine } from "./Sign.tsx";
import { TownName } from "./Town.tsx";
import { CITY } from "./words.ts";

/** Milliseconds from the first picture to the name, the goals, the treasure and the buttons. */
const STEPS = [500, 1500, 3100, 4300];
const SHORE_STEPS = [500, 1500, 1900, 2700, 5200];
const SPARKS = 16;

function ShoreChest({ open, flying, ready, skip }: { open: boolean; flying: boolean; ready: boolean; skip(): void }) {
  return <>
    <button type="button" aria-label={open ? "Shore treasure" : "Open chest"} className={`shore-chest ${open ? "open" : ""}`} disabled={ready} onClick={skip}>
      <Thing name="goal-chests" />
      {!open && <svg viewBox="0 0 160 160" aria-hidden="true">
        <path d="M9 91 14 63 87 42l59 16 5 30-53 24z" fill="#ae5529" stroke="#edb75c" strokeWidth="5" strokeLinejoin="round" />
        <path d="m14 63 58 19 74-24M16 72l55 18 76-24" fill="none" stroke="#713018" strokeWidth="4" />
        <path d="m33 57 60 20 2 24m26-6-3-26-57-20" fill="none" stroke="#ffd66b" strokeWidth="7" />
        <path d="m76 90 13 4v13l-13-4z" fill="#ffdc77" stroke="#a96524" strokeWidth="2" />
      </svg>}
    </button>
    {flying && <div className="shore-coins" aria-hidden="true">
      {Array.from({ length: 9 }, (_, i) => <span key={i} style={{ "--n": i, "--spread": (i % 5) - 2 } as React.CSSProperties}><Thing name="coin" /></span>)}
    </div>}
  </>;
}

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
  const shore = end.treasure > 0;
  const [reduced, setReduced] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduced(media.matches);
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  const steps = shore ? SHORE_STEPS : STEPS;
  const [revealed, setStep] = useState(0);
  const step = shore && reduced ? steps.length : revealed;
  const skip = () => setStep(steps.length);
  const ready = step >= steps.length;
  const purse = Math.max(progress.money, end.money + end.treasure);
  const beforeTreasure = purse - end.treasure;
  useEffect(() => {
    game.sound("win");
    const timers = steps.map((wait, i) => window.setTimeout(() => setStep((now) => Math.max(now, i + 1)), wait));
    return () => timers.forEach(clearTimeout);
  }, [game, steps]);
  return (
    <section className={`screen arrival step-${step} ${shore ? "shore" : ""} ${ready ? "ready-to-go" : ""}`} onPointerDown={skip}>
      <div className="sparks" aria-hidden="true">{Array.from({ length: SPARKS }, (_, i) => <i key={i} style={{ left: `${(i * 37 + 5) % 100}%`, scale: `${0.5 + ((i * 7) % 10) / 9}`, animationDelay: `${-((i * 1.7) % 9)}s`, animationDuration: `${7 + ((i * 5) % 6)}s` }} />)}</div>
      {step > 0 && <div className="made-it"><p>You made it to</p><TownName city={end.city} level={Math.max(0, progress.crazyLevel - 1)} /></div>}
      {step > 1 && (!shore || ready) && <Goals goals={end.goals} />}
      {shore && step >= 3 && <ShoreChest open={step >= 4} flying={step === 4} ready={ready} skip={skip} />}
      <footer className="harvest">
        {step > 2 && <Coins className="haul" money={shore
          ? ready ? purse : <CountUp from={beforeTreasure} to={step < 4 ? beforeTreasure : purse} game={game} wait={step === 4 ? 720 : 0} />
          : <CountUp to={end.money} game={game} wait={200} />} />}
        <span className="space" />
        {ready && <>
          <Round sign="map" label="Map" onClick={() => { game.tap(); game.go("map"); }} />
          <Round sign="shop" label="Shop" onClick={() => { game.tap(); game.go("shop"); }} />
          <Next game={game} end={end} progress={progress} />
        </>}
      </footer>
    </section>
  );
}

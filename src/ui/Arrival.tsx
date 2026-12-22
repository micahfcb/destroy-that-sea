/** You made it: the city, the money, and the next city as the big next step. */
import { useEffect, useState } from "react";
import type { CityId, Progress } from "../contract.ts";
import type { Game } from "../game/game.ts";
import { canOpen, cityPrice, nextCity } from "../game/progress.ts";
import type { End } from "../game/state.ts";
import { City } from "./art/City.tsx";
import { Medals } from "./art/Goal.tsx";
import { Icon } from "./art/Icon.tsx";
import { Big, Coins, CountUp, Round } from "./kit.tsx";
import { CITY } from "./words.ts";

function Next({ game, progress, opened }: { game: Game; progress: Progress; opened: CityId | null }) {
  const city = opened ?? nextCity(progress);
  const price = city ? cityPrice(city) : 0;
  if (!city || !game.exists(city)) {
    return <div className="next"><Big icon="map" onClick={() => { game.tap(); game.go("map"); }}>Sea Map</Big></div>;
  }
  if (opened) {
    return (
      <div className="next opened">
        <strong className="new-city">New city!</strong>
        <span className="next-art"><City city={city} /></span>
        <Big icon="play" className="huge" onClick={() => { game.tap(); game.swim(city); }}>{CITY[city]}</Big>
      </div>
    );
  }
  const can = canOpen(progress, city);
  return (
    <div className="next locked">
      <span className="next-art"><City city={city} /><Icon name="lock" className="island-lock" /></span>
      {can
        ? <Big className="huge gold" onClick={() => { game.tap(); game.open(city); }}>Open <Coins money={price} /></Big>
        : <><p className="need"><Coins money={price - progress.money} /> to go!</p><Big icon="again" onClick={() => { game.tap(); game.again(); }}>Swim Again</Big></>}
    </div>
  );
}

export function Arrival({ game, end, progress, opened }: { game: Game; end: End; progress: Progress; opened: CityId | null }) {
  // The city and its cheers come first, then the money, then the next step.
  const [step, setStep] = useState(0);
  useEffect(() => {
    game.sound("win");
    const timers = [700, 2300].map((wait, i) => window.setTimeout(() => setStep(i + 1), wait));
    return () => timers.forEach(clearTimeout);
  }, [game]);
  return (
    <section className={`screen arrival step-${step}`} onPointerDown={() => setStep(2)}>
      <div className="confetti" aria-hidden="true">{Array.from({ length: 26 }, (_, i) => <i key={i} style={{ left: `${(i * 41) % 100}%`, animationDelay: `${-((i * 0.37) % 4)}s`, animationDuration: `${3 + ((i * 7) % 5) / 2}s` }} />)}</div>
      <div className="made-it">
        <p>You made it!</p>
        <h1>{CITY[end.city]}</h1>
        {step > 0 && <Medals goals={end.goals} words />}
        {step > 0 && <div className="haul"><Coins money={<>+<CountUp to={end.money} game={game} wait={150} /></>} /></div>}
      </div>
      {step > 1 && <Next game={game} progress={progress} opened={opened} />}
      <header className="bar">
        <Coins className="purse" money={progress.money} />
        <span className="space" />
        <Round icon="shop" label="Shop" className="shop-door" onClick={() => { game.tap(); game.go("shop"); }} />
        <Round icon="map" label="Map" onClick={() => { game.tap(); game.go("map"); }} />
      </header>
    </section>
  );
}

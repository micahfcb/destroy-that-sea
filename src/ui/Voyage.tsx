/** The map: one city fills the screen as a real place, seen from the water. Its neighbours wait at the sides. */
import { useEffect, useRef, useState } from "react";
import type { CityId, Progress } from "../contract.ts";
import type { Game } from "../game/game.ts";
import { canOpen, cityPrice, nextCity, ROUTE } from "../game/progress.ts";
import { Coins, CountUp, Go, Round } from "./kit.tsx";
import { Stars } from "./Goal.tsx";
import { TownName } from "./Town.tsx";
import { CITY } from "./words.ts";

/** A finger must travel this share of the screen before the next city comes. */
const SWIPE = 0.09;

/** The next thing to do: the newest open city, or the one after it when that one is already won. */
function firstLook(progress: Progress): number {
  const last = Math.max(0, progress.open.length - 1);
  return progress.won.includes(progress.open[last]) ? Math.min(last + 1, ROUTE.length - 1) : last;
}

function Side({ way, city, hidden, onGo }: { way: "back" | "next"; city: CityId | undefined; hidden?: boolean; onGo(): void }) {
  if (!city) return null;
  return <Round sign={way} label={hidden ? "Next city" : CITY[city]} className={`side ${way}`} onClick={onGo} />;
}

/** What can be done with this city: swim, open it, or save for it. */
function Act({ game, city, progress, skip }: { game: Game; city: CityId; progress: Progress; skip?: () => void }) {
  if (skip) return <Go onClick={skip}>Skip</Go>;
  if (!game.exists(city)) return <p className="soon">Coming soon</p>;
  if (progress.open.includes(city)) {
    const swim = () => { game.tap(); game.swim(city); };
    if (game.resumeCity() === city) return <>
      <Go onClick={() => { game.tap(); game.resume(city); }}>Back to the boss</Go>
      <Round sign="again" label="Start swim over" onClick={swim} />
    </>;
    return <Go sign="play" onClick={swim}>Swim</Go>;
  }
  const price = cityPrice(city);
  const saved = Math.min(price, progress.money);
  const before = ROUTE[ROUTE.indexOf(city) - 1];
  return (
    <div className="save-up">
      <div className="saving" style={{ "--part": saved / price } as React.CSSProperties}>
        <p aria-label={`${saved} of ${price} coins saved`}><Coins money={saved} /> / {price}</p><i />
      </div>
      {canOpen(progress, city) ? <Go onClick={() => { game.tap(); game.open(city); }}>Open</Go>
        : <p className="soon">{progress.won.includes(before) ? "Save more coins" : "Win first"}</p>}
    </div>
  );
}

export function Voyage({ game, progress, opened }: { game: Game; progress: Progress; opened: CityId | null }) {
  const [at, setAt] = useState(() => {
    const city = opened ?? game.resumeCity();
    return city ? ROUTE.indexOf(city) : firstLook(progress);
  });
  const [revealed, setRevealed] = useState<CityId | null>(null);
  const [lifted, setLifted] = useState<CityId | null>(null);
  const finger = useRef<{ x: number; y: number } | null>(null);
  const next = nextCity(progress);
  const stops = next ? ROUTE.slice(0, ROUTE.indexOf(next) + 1) : ROUTE;
  const city = ROUTE[at], locked = !progress.open.includes(city);
  const opening = !locked && opened === city && revealed !== city;
  const covered = locked || (opening && lifted !== city);
  useEffect(() => game.look(city, covered), [game, city, covered]);
  useEffect(() => {
    if (!opening) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lift = window.setTimeout(() => setLifted(city), reduced ? 0 : 200);
    const done = window.setTimeout(() => setRevealed(city), reduced ? 0 : 1400);
    return () => { clearTimeout(lift); clearTimeout(done); };
  }, [city, opening]);
  const go = (step: number) => {
    const next = at + step;
    if (!stops[next]) return;
    if (opening) setRevealed(city);
    game.tap();
    setAt(next);
  };
  useEffect(() => {
    const key = (event: KeyboardEvent) => { if (event.key === "ArrowLeft") go(-1); else if (event.key === "ArrowRight") go(1); };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  });
  // A new city has no stars yet, so its row of stars gives its place to the good news. Nothing lies on the town.
  const goals = locked ? [] : game.goalsOf(city), stars = progress.stars[city] ?? 0;
  return (
    <section className={`screen map ${locked ? "locked" : ""} ${opening ? "opened" : ""}`}
      onPointerDown={(event) => {
        if (opening && !(event.target as HTMLElement).closest("button")) setRevealed(city);
        finger.current = { x: event.clientX, y: event.clientY };
      }}
      onPointerUp={(event) => {
        const from = finger.current;
        finger.current = null;
        if (!from) return;
        const move = game.toStage({ x: event.clientX - from.x, y: event.clientY - from.y });
        if (Math.abs(move.x) > SWIPE * event.currentTarget.offsetWidth && Math.abs(move.x) > Math.abs(move.y)) go(move.x < 0 ? 1 : -1);
      }}>
      <header className="bar">
        <Round sign="home" label="Home" onClick={() => { game.tap("back"); game.go("title"); }} />
        <span className="space" />
        <Coins money={<CountUp from={progress.money} to={progress.money} game={game} />} />
        <Round sign="shop" label="Shop" onClick={() => { game.tap(); game.go("shop"); }} />
      </header>
      <Side way="back" city={stops[at - 1]} onGo={() => go(-1)} />
      <Side way="next" city={stops[at + 1]} hidden={stops[at + 1] === next} onGo={() => go(1)} />
      <div className="place" key={city}>
        {locked ? <h1 className="covered-name">Next city</h1> : <TownName city={city} level={progress.crazyLevel} />}
        <div className="place-row">{opening ? <p className="new">New city!</p> : !locked && <Stars done={goals.map((_, i) => !!(stars & (1 << i)))} />}<Act game={game} city={city} progress={progress} skip={opening ? () => setRevealed(city) : undefined} /></div>
      </div>
      <ol className="route" aria-hidden="true">{stops.map((one, i) => <li key={one} className={`${i === at ? "here" : ""} ${progress.won.includes(one) ? "won" : ""} ${one === next ? "covered" : ""}`} />)}</ol>
    </section>
  );
}

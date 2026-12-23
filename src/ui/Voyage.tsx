/** The map: one city fills the screen as a real place, seen from the water. Its neighbours wait at the sides. */
import { useEffect, useRef, useState } from "react";
import type { CityId, Progress } from "../contract.ts";
import type { Game } from "../game/game.ts";
import { canOpen, cityPrice, nextCity, ROUTE } from "../game/progress.ts";
import { Coins, CountUp, Go, Round } from "./kit.tsx";
import { Sign } from "./Sign.tsx";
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

function Side({ way, city, onGo }: { way: "back" | "next"; city: CityId | undefined; onGo(): void }) {
  if (!city) return null;
  return <Round sign={way} label={CITY[city]} className={`side ${way}`} onClick={onGo} />;
}

/** What can be done with this city: swim, open it, or save for it. */
function Act({ game, city, progress }: { game: Game; city: CityId; progress: Progress }) {
  if (!game.exists(city)) return <p className="soon">Coming soon</p>;
  if (progress.open.includes(city)) return <Go sign="play" onClick={() => { game.tap(); game.swim(city); }}>Swim</Go>;
  const price = cityPrice(city);
  if (canOpen(progress, city)) return <Go onClick={() => { game.tap(); game.open(city); }}>Open <Coins money={price} /></Go>;
  // Only the next city shows how far the savings reach. The ones behind it stay a secret.
  if (nextCity(progress) !== city) return <p className="soon"><Sign name="lock" />Far away</p>;
  const before = ROUTE[ROUTE.indexOf(city) - 1];
  if (!progress.won.includes(before)) return <p className="soon"><Sign name="lock" />Swim to {CITY[before]} first</p>;
  return (
    <div className="saving" style={{ "--part": Math.min(1, progress.money / price) } as React.CSSProperties}>
      <p><Coins money={price - progress.money} /> to go</p><i />
    </div>
  );
}

export function Voyage({ game, progress, opened }: { game: Game; progress: Progress; opened: CityId | null }) {
  const [at, setAt] = useState(() => (opened ? ROUTE.indexOf(opened) : firstLook(progress)));
  const finger = useRef<{ x: number; y: number } | null>(null);
  const city = ROUTE[at], locked = !progress.open.includes(city);
  useEffect(() => game.look(city, locked), [game, city, locked]);
  const go = (step: number) => {
    const next = at + step;
    if (!ROUTE[next]) return;
    game.tap();
    setAt(next);
  };
  useEffect(() => {
    const key = (event: KeyboardEvent) => { if (event.key === "ArrowLeft") go(-1); else if (event.key === "ArrowRight") go(1); };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  });
  // A new city has no stars yet, so its row of stars gives its place to the good news. Nothing lies on the town.
  const goals = game.goalsOf(city), stars = progress.stars[city] ?? 0;
  return (
    <section className={`screen map ${locked ? "locked" : ""} ${opened === city ? "opened" : ""}`}
      onPointerDown={(event) => { finger.current = { x: event.clientX, y: event.clientY }; }}
      onPointerUp={(event) => {
        const from = finger.current;
        finger.current = null;
        if (!from) return;
        const move = game.toStage({ x: event.clientX - from.x, y: event.clientY - from.y });
        if (Math.abs(move.x) > SWIPE * event.currentTarget.offsetWidth && Math.abs(move.x) > Math.abs(move.y)) go(move.x < 0 ? 1 : -1);
      }}>
      <header className="bar">
        <Round sign="back" label="Back" onClick={() => { game.tap("back"); game.go("title"); }} />
        <span className="space" />
        <Coins money={<CountUp from={progress.money} to={progress.money} game={game} />} />
        <Round sign="shop" label="Shop" onClick={() => { game.tap(); game.go("shop"); }} />
      </header>
      <Side way="back" city={ROUTE[at - 1]} onGo={() => go(-1)} />
      <Side way="next" city={ROUTE[at + 1]} onGo={() => go(1)} />
      <div className="place" key={city} data-city={city}>
        <TownName city={city} level={progress.crazyLevel} />
        <div className="place-row">{opened === city ? <p className="new">New city!</p> : !locked && <Stars done={goals.map((_, i) => !!(stars & (1 << i)))} />}<Act game={game} city={city} progress={progress} /></div>
      </div>
      <ol className="route" aria-hidden="true">{ROUTE.map((one, i) => <li key={one} className={`${i === at ? "here" : ""} ${progress.won.includes(one) ? "won" : ""}`} />)}</ol>
    </section>
  );
}

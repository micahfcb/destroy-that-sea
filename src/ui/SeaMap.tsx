/** The route from the first beach into the deep: ten islands on one long chart. */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CityId, Progress } from "../contract.ts";
import type { Game } from "../game/game.ts";
import { canOpen, cityPrice, nextCity, ROUTE } from "../game/progress.ts";
import { Chart } from "./art/Chart.tsx";
import { City } from "./art/City.tsx";
import { Medals } from "./art/Goal.tsx";
import { Swimmer } from "./art/Goods.tsx";
import { Icon } from "./art/Icon.tsx";
import { Coins, CountUp, Rising, Round } from "./kit.tsx";
import { CITY } from "./words.ts";

/** Height of each island on the chart, in percent. The route swings like a swimmer's path. */
const HEIGHT = [54, 43, 58, 44, 57, 42, 58, 45, 57, 48];
const STEP = 100;
const x = (i: number) => (i + 0.5) * STEP;
/** A smooth line through a run of islands. */
function route(from: number, to: number): string {
  let d = `M${x(from)} ${HEIGHT[from]}`;
  for (let i = from + 1; i <= to; i++) d += ` C${x(i) - STEP / 2} ${HEIGHT[i - 1]} ${x(i) - STEP / 2} ${HEIGHT[i]} ${x(i)} ${HEIGHT[i]}`;
  return d;
}

type Look = "won" | "now" | "buy" | "far";
function lookOf(p: Progress, city: CityId): Look {
  if (p.open.includes(city)) return p.won.includes(city) && city !== "crazy" ? "won" : "now";
  return nextCity(p) === city ? "buy" : "far";
}

function Island({ game, city, progress, opened }: { game: Game; city: CityId; progress: Progress; opened: boolean }) {
  const [shake, setShake] = useState(0);
  const look = lookOf(progress, city);
  const top = `${HEIGHT[ROUTE.indexOf(city)]}%`;
  if (!game.exists(city)) {
    return <div className="island far" style={{ top }}><span className="island-art"><City city={city} /></span><span className="tag soon">Soon!</span></div>;
  }
  const locked = look === "buy" || look === "far";
  const price = cityPrice(city), ready = canOpen(progress, city) && game.exists(city);
  const press = () => {
    if (!locked) { game.tap(); game.swim(city); return; }
    if (ready) { game.tap(); game.open(city); return; }
    game.tap("no");
    setShake(shake + 1);
  };
  return (
    <button type="button" className={`island ${look} ${ready ? "can-open" : ""} ${opened ? "opened" : ""}`} style={{ top }}
      onClick={press} aria-label={locked ? `Locked city, ${price} coins` : CITY[city]} data-city={city}>
      <span key={shake} className={`island-art ${shake ? "shake" : ""}`}><City city={city} />{locked && <Icon name="lock" className="island-lock" />}
        {!locked && <span className="badge"><Icon name="play" /></span>}</span>
      {locked
        ? <span className={`tag price ${ready ? "can" : ""}`}><Coins money={price} />{look === "buy" && <i className="saved" style={{ "--part": Math.min(1, progress.money / price) } as React.CSSProperties} />}</span>
        : <span className="tag">{CITY[city]}{city === "crazy" ? ` ${progress.crazyLevel + 1}` : ""}</span>}
      {!locked && <Medals goals={game.goalsOf(city)} stars={progress.stars[city] ?? 0} />}
      {opened && <span className="new-city">New city!</span>}
    </button>
  );
}

export function SeaMap({ game, progress, opened }: { game: Game; progress: Progress; opened: CityId | null }) {
  const chart = useRef<HTMLDivElement>(null);
  const here = Math.max(0, progress.open.length - 1);
  // The next thing to do stands in the middle. The first look has no slide, later ones glide.
  const place = (glide: boolean) => {
    const box = chart.current;
    if (!box) return;
    const goal = progress.won.includes(progress.open[here]) ? here + 0.5 : here;
    box.scrollTo({ left: (box.scrollWidth / ROUTE.length) * (goal + 0.5) - box.clientWidth / 2, behavior: glide ? "smooth" : "instant" });
  };
  useLayoutEffect(() => place(false), []);
  useEffect(() => { if (opened) place(true); }, [opened]);

  const open = Math.min(here, ROUTE.length - 1);
  return (
    <section className="screen map">
      <div className="chart" ref={chart}>
        <div className="chart-sea">
          <Chart />
          <Rising count={18} />
          <svg className="route" viewBox={`0 0 ${ROUTE.length * STEP} 100`} preserveAspectRatio="none" aria-hidden="true">
            <path d={route(0, ROUTE.length - 1)} className="route-far" />
            {open > 0 && <path d={route(0, open)} className="route-done" />}
          </svg>
          <ol>{ROUTE.map((city) => <li key={city}><Island game={game} city={city} progress={progress} opened={opened === city} /></li>)}</ol>
          <span className="you" style={{ left: `${((here + 0.5) / ROUTE.length) * 100}%`, top: `${HEIGHT[here]}%` }}><Swimmer look={progress.look} /></span>
        </div>
      </div>
      <header className="bar">
        <Round icon="back" label="Back" onClick={() => { game.tap("back"); game.go("title"); }} />
        <Coins className="purse" money={<CountUp from={progress.money} to={progress.money} game={game} />} />
        <span className="space" />
        <Round icon="shop" label="Shop" className="shop-door" onClick={() => { game.tap(); game.go("shop"); }} />
        <Round icon="gear" label="Settings" onClick={() => { game.tap(); game.go("settings"); }} />
      </header>
    </section>
  );
}

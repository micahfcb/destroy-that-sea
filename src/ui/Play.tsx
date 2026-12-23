/**
 * The display during a swim. React builds it once. After that every frame writes only what has changed
 * straight into the page, so a swim never waits for React.
 */
import { useEffect, useRef } from "react";
import type { BossId, Goal, Progress, SwimSetup } from "../contract.ts";
import type { Game } from "../game/game.ts";
import { bindInput } from "../game/input.ts";
import type { Frame } from "../game/run.ts";
import { BossFace } from "./art/BossFace.tsx";
import { City } from "./art/City.tsx";
import { Swimmer } from "./art/Goods.tsx";
import { Medal } from "./art/Goal.tsx";
import { Icon } from "./art/Icon.tsx";
import { HINTS, HintPicture } from "./Hint.tsx";
import { Coins, Round } from "./kit.tsx";
import { BOSS } from "./words.ts";

/** Below this share of breath the button turns red. About two bubbles are left. */
const NEARLY_EMPTY = 0.25;
const CHEERS = ["", "Double pop!", "Triple pop!", "Super pop!", "Mega pop!"];

/** Plays a CSS animation again from the start. */
function replay(element: HTMLElement, name: string) {
  element.classList.remove(name);
  void element.offsetWidth;
  element.classList.add(name);
}

function connect(root: HTMLElement, name: string) {
  const find = (part: string) => root.querySelector<HTMLElement>(`[data-hud="${part}"]`)!;
  const hearts = [...find("hearts").children] as HTMLElement[];
  const way = find("way"), foe = find("foe"), money = find("money"), button = find("button"), air = find("air");
  const banner = find("banner"), chain = find("chain"), hit = find("hit");
  const medals = [...find("medals").children] as HTMLElement[];
  const hints = [...find("hints").children] as HTMLElement[];
  const last = { hearts: 3, money: -1, way: -1, air: -1, boss: -1, hint: "", shooting: false, fight: "", spent: false, goals: 0, tired: false };

  const cheer = (words: string) => {
    chain.innerHTML = `<span>${words}</span>`;
    chain.style.setProperty("--n", "4");
    replay(chain, "on");
  };

  return ({ swim, events, hint, shooting }: Frame) => {
    const { me, boss, phase } = swim;
    if (me.hearts !== last.hearts) {
      hearts.forEach((heart, i) => {
        heart.classList.toggle("gone", i >= me.hearts);
        if (i >= me.hearts && i < last.hearts) replay(heart, "lose");
        if (i < me.hearts && i >= last.hearts) replay(heart, "win");
      });
      last.hearts = me.hearts;
    }
    if (swim.money !== last.money) {
      money.textContent = String(swim.money);
      if (last.money >= 0) replay(money.parentElement!, "bump");
      last.money = swim.money;
    }
    const wayNow = Math.round(swim.progress * 400) / 400;
    if (wayNow !== last.way) way.style.setProperty("--part", String((last.way = wayNow)));
    const airNow = Math.round(me.breath * 50) / 50;
    if (airNow !== last.air) {
      air.style.setProperty("--air", String((last.air = airNow)));
      button.classList.toggle("half", airNow < 0.5 && airNow >= NEARLY_EMPTY);
      button.classList.toggle("low", airNow < NEARLY_EMPTY);
      if (airNow < 0.5) last.spent = true;
      // "Full again" is worth a flash only after breath was really spent.
      if (airNow === 1 && last.spent) { last.spent = false; replay(button, "full"); }
    }
    const fight = boss && phase !== "arrival" && phase !== "lost" ? boss.id : "";
    if (fight !== last.fight) {
      root.classList.toggle("fight", !!fight);
      last.fight = fight;
    }
    const goals = swim.goals.reduce((sum, goal) => sum + Number(goal.done), 0);
    if (goals !== last.goals) {
      last.goals = goals;
      swim.goals.forEach((goal, i) => {
        if (goal.done && !medals[i].classList.contains("done")) replay(medals[i], "earn");
        medals[i].classList.toggle("done", goal.done);
      });
    }
    if (boss) {
      const left = Math.max(0, Math.round(boss.left * 200) / 200);
      if (left !== last.boss) foe.style.setProperty("--part", String((last.boss = left)));
    }
    if (shooting !== last.shooting) button.classList.toggle("down", (last.shooting = shooting));
    // The key skill: holding on gives no breath back. The button says so by hanging down, and wakes when the finger lifts.
    if (me.winded) last.tired = true;
    else if (airNow > 0.9) last.tired = false;
    button.classList.toggle("droop", !!me.winded && shooting);
    button.classList.toggle("refill", last.tired && !shooting);
    if ((hint ?? "") !== last.hint) {
      last.hint = hint ?? "";
      button.classList.toggle("now", hint === "now");
      hints.forEach((picture, i) => picture.classList.toggle("on", HINTS[i] === hint));
    }
    for (const event of events) {
      if (event.type === "hit") replay(hit, "on");
      else if (event.type === "empty") replay(button, "empty");
      else if (event.type === "bossIntro") { banner.textContent = name; replay(banner, "on"); }
      else if (event.type === "bossHurt" || event.type === "bossStage") replay(foe, "hurt");
      else if (event.type === "pop" && event.chain > 1) {
        chain.innerHTML = `<b>${event.chain}</b><span>${CHEERS[Math.min(event.chain, CHEERS.length) - 1]}</span>`;
        chain.style.setProperty("--n", String(Math.min(6, event.chain)));
        replay(chain, "on");
      } else if (event.type === "song" && event.what === "open") cheer("You did it!");
      else if (event.type === "clever") cheer("Smart trick!");
      else if (event.type === "puzzle" && event.what === "right") cheer("Yes!");
    }
  };
}

const FIN_MARKS = [1 / 3, 2 / 3];

function BossBar({ bosses }: { bosses: readonly BossId[] }) {
  return (
    <div className="foe" data-hud="foe">
      <BossFace bosses={bosses} />
      <div className="foe-bar"><i />{FIN_MARKS.map((at) => <u key={at} style={{ left: `${at * 100}%` }} />)}</div>
    </div>
  );
}

export function Play({ game, setup, goals, progress, frozen }: { game: Game; setup: SwimSetup; goals: readonly Goal[]; progress: Progress; frozen: boolean }) {
  const root = useRef<HTMLElement>(null), area = useRef<HTMLDivElement>(null), button = useRef<HTMLDivElement>(null);
  const name = setup.bosses.map((boss) => BOSS[boss]).join(" and ");

  useEffect(() => {
    const show = connect(root.current!, `${name}!`);
    game.connect({
      show,
      button() {
        const box = button.current?.getBoundingClientRect();
        return box ? { x: box.left + box.width / 2, y: box.top + box.height / 2, r: box.width / 2 } : null;
      },
    });
    return () => game.connect(null);
  }, [game, name]);
  useEffect(() => (frozen ? undefined : bindInput(area.current!, game.input)), [game, frozen]);

  return (
    <section ref={root} className={`screen play ${progress.side === "left" ? "lefty" : ""} ${frozen ? "frozen" : ""}`}>
      <div ref={area} className="water" />
      <div className="hit" data-hud="hit" />
      <div className="hearts" data-hud="hearts" role="img" aria-label="Hearts">
        {[0, 1, 2].map((i) => <span key={i}><Icon name="heartGone" /><Icon name="heart" className="full" /></span>)}
      </div>
      <div className="middle">
        <div className="way" data-hud="way">
          <div className="way-bar"><i /></div>
          <span className="way-foe"><BossFace bosses={setup.bosses} /></span>
          <span className="way-city"><City city={setup.city} themes={setup.city === "crazy" ? setup.themes : undefined} /></span>
          <span className="way-you"><b><Swimmer look={progress.look} /></b></span>
        </div>
        <BossBar bosses={setup.bosses} />
        <strong className="banner" data-hud="banner" />
      </div>
      <div className="medals" data-hud="medals">{goals.map((goal) => <Medal key={goal.id} goal={goal} done={false} />)}</div>
      <div className="corner"><Coins money={<span data-hud="money">0</span>} /><Round icon="pause" label="Pause" onClick={() => { game.tap("back"); game.pause(true); }} /></div>
      <div ref={button} className="shoot" data-hud="button" aria-hidden="true"><div className="air" data-hud="air"><i /></div><em /><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="url(#p-bubble)" /><path d="M20 44 C22 28 33 18 48 16" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" /><circle cx="72" cy="70" r="5" fill="#fff" fillOpacity="0.85" /></svg><div className="fizz"><b /><b /><b /></div></div>
      <Icon name="hand" className="let-go" />
      <strong className="chain" data-hud="chain" />
      <div className="hints" data-hud="hints">{HINTS.map((id) => <HintPicture key={id} id={id} />)}</div>
    </section>
  );
}

/**
 * The display during a swim. React builds it once. After that every frame writes only what has changed
 * straight into the page, so a swim never waits for React.
 */
import { useEffect, useRef } from "react";
import type { Goal, Progress, SwimSetup } from "../contract.ts";
import type { Game } from "../game/game.ts";
import { isOpen, SONG_GAP } from "../game/hints.ts";
import { bindInput } from "../game/input.ts";
import type { Frame } from "../game/run.ts";
import { bossTurnStages } from "../sim/boss.ts";
import { BossHealth, wireBossHealth } from "./BossHealth.tsx";
import { Medal } from "./Goal.tsx";
import { HINTS, HintPicture, showHintObstacle } from "./Hint.tsx";
import { PuzzleView, showPuzzle } from "./Puzzle.tsx";
import { Coins, picture, Round, Thing } from "./kit.tsx";
import { cityLine, Sign } from "./Sign.tsx";
import { SteeringRing } from "./SteeringRing.tsx";
import { BOSS, goalWords } from "./words.ts";

/** Below this share of breath the button turns red. About two bubbles are left. */
const NEARLY_EMPTY = 0.25;
const CHEERS = ["", "Double pop", "Triple pop", "Super pop", "Mega pop"];
/** The goals stand on the glass this long, at the start and after each change. */
const GOALS_MS = 4200;

/** Plays a CSS animation again from the start. */
function replay(element: HTMLElement, name: string) {
  element.classList.remove(name);
  void element.offsetWidth;
  element.classList.add(name);
}

function connect(root: HTMLElement) {
  const find = (part: string) => root.querySelector<HTMLElement>(`[data-hud="${part}"]`)!;
  const heartsRow = find("hearts"), hearts = [...heartsRow.children] as HTMLElement[];
  const way = find("way"), foe = find("foe"), money = find("money"), button = find("button"), air = find("air");
  const banner = find("banner"), chain = find("chain"), hit = find("hit");
  const foeName = find("foe-name");
  const showBoss = wireBossHealth(foe);
  const goalRow = find("wanted"), medals = [...find("medals").children] as HTMLElement[];
  const trickIndex = medals.findIndex((medal) => medal.querySelector(".trick-count"));
  const trickMedal = medals[trickIndex], trickCount = trickMedal?.querySelector(".trick-count");
  const hints = [...find("hints").children] as HTMLElement[];
  const beats = [...root.querySelectorAll<HTMLElement>(".song-beats i")];
  const shells = [...root.querySelectorAll<HTMLElement>(".shells > span")];
  let beat = 0, lastNote = -Infinity;
  const last = { hearts: 3, practice: false, money: -1, way: -1, air: -1, hint: "", shooting: false, fight: "", health: false, spent: false, goals: 0, trick: -1, tired: false, now: false, call: false };

  const cheer = (words: string, thing = "") => {
    chain.innerHTML = `${thing && `<img class="thing" src="${picture(thing)}" alt="">`}<span>${words}</span>`;
    chain.style.setProperty("--n", "4");
    replay(chain, "on");
  };
  const puzzle = showPuzzle(root);
  let hideGoals = 0;
  const showGoals = () => {
    goalRow.classList.add("show");
    clearTimeout(hideGoals);
    hideGoals = window.setTimeout(() => goalRow.classList.remove("show"), GOALS_MS);
  };
  showGoals();

  return ({ swim, events, hint, shooting }: Frame) => {
    const { me, boss, phase } = swim;
    let sheltered = last.practice || !!swim.practice;
    if (last.practice !== !!swim.practice) heartsRow.classList.toggle("practice", (last.practice = !!swim.practice));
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
      // The coins of a lost swim are saved already. A new try at the boss starts without a zero that looks like a loss.
      money.parentElement!.parentElement!.classList.toggle("fresh", swim.money === 0 && swim.setup.atBoss !== undefined);
      if (last.money >= 0) replay(money.parentElement!, "bump");
      last.money = swim.money;
    }
    const wayNow = Math.round(swim.progress * 400) / 400;
    if (wayNow !== last.way) way.style.setProperty("--part", String((last.way = wayNow)));
    const airNow = Math.round(me.breath * 50) / 50;
    if (airNow !== last.air) {
      air.style.setProperty("--air", String((last.air = airNow)));
      button.classList.toggle("low", airNow < NEARLY_EMPTY);
      if (airNow < 0.5) last.spent = true;
      // "Full again" is worth a flash only after breath was really spent.
      if (airNow === 1 && last.spent) { last.spent = false; replay(button, "full"); }
    }
    const fight = boss && phase !== "arrival" && phase !== "lost" ? boss.id : "";
    if (fight !== last.fight) {
      if (fight) {
        foeName.textContent = banner.textContent = BOSS[fight];
        // A hint may still be fading out as the boss changes.
        if (!hint && !last.hint) {
          replay(foeName, "announce");
          replay(banner, "on");
        }
      } else banner.classList.remove("on");
      last.fight = fight;
    }
    const goals = swim.goals.reduce((sum, goal) => sum + Number(goal.done), 0);
    if (goals !== last.goals) {
      last.goals = goals;
      showGoals();
      swim.goals.forEach((goal, i) => {
        if (goal.done && !medals[i].classList.contains("done")) replay(medals[i], "earn");
        medals[i].classList.toggle("done", goal.done);
      });
    }
    const trick = swim.goals[trickIndex];
    if (trick && trickCount && (trick.have !== last.trick || events.some((event) => event.type === "clever"))) {
      if (trick.have > 0) {
        showGoals();
        replay(trickMedal, "trick");
      }
      trickCount.textContent = `${trick.have}/${trick.need}`;
      trickMedal.setAttribute("aria-label", `${goalWords(trick)}, ${trick.have} of ${trick.need}`);
      last.trick = trick.have;
    }
    const health = !!fight && phase !== "bossIntro";
    if (health !== last.health) root.classList.toggle("fight", (last.health = health));
    showBoss(health ? boss : null);
    // The moment in a fight when a bubble counts: the button glows. As long as it is not understood, "Shoot!" says so in words too.
    const now = isOpen(swim), call = hint === "now";
    if (now !== last.now) button.classList.toggle("now", (last.now = now));
    if (call !== last.call) button.classList.toggle("call", (last.call = call));
    if (shooting !== last.shooting) button.classList.toggle("down", (last.shooting = shooting));
    // The key skill: holding on gives no breath back. The button says so by hanging down, and wakes when the finger lifts.
    if (me.winded) last.tired = true;
    else if (airNow > 0.9) last.tired = false;
    button.classList.toggle("droop", !!me.winded && shooting);
    button.classList.toggle("refill", last.tired && !shooting);
    if ((hint ?? "") !== last.hint) {
      last.hint = hint ?? "";
      if (hint) {
        banner.classList.remove("on");
        foeName.classList.remove("announce");
      }
      hints.forEach((picture, i) => {
        if (hint && HINTS[i] === hint) showHintObstacle(picture, swim, hint);
        picture.classList.toggle("on", HINTS[i] === hint);
      });
    }
    puzzle(swim, events);
    for (const event of events) {
      if (event.type === "practiceEnd") {
        sheltered = false;
        replay(heartsRow, "practice-pop");
      } else if (sheltered && (event.type === "hit" || (event.type === "bounce" && event.by === "swimmer"))) {
        replay(heartsRow, "practice-bump");
      } else if (event.type === "hit") replay(hit, "on");
      else if (event.type === "empty") replay(button, "empty");
      else if (event.type === "bossHurt" || event.type === "bossStage") replay(foe, "hurt");
      else if (event.type === "pop" && event.chain > 1) {
        chain.innerHTML = `<b>${event.chain}</b><span>${CHEERS[Math.min(event.chain, CHEERS.length) - 1]}</span>`;
        chain.style.setProperty("--n", String(Math.min(6, event.chain)));
        replay(chain, "on");
      } else if (event.type === "song" && event.what === "sing") {
        if (swim.time - lastNote >= SONG_GAP) beat = 0;
        lastNote = swim.time;
        const slot = beats[beat++ % beats.length];
        slot.dataset.tone = String(event.tone);
        replay(slot, "beat-lit");
        const shell = shells[event.tone];
        if (shell) replay(shell, "beat-lit");
      } else if (event.type === "song" && event.what === "open") cheer("The clam opens");
      else if (event.type === "clever") cheer(event.trick === "bait" ? "Crash!" : "Smart trick", "goal-clever");
      else if (event.type === "puzzle" && event.what === "right") cheer("Yes");
    }
  };
}

export function Play({ game, setup, goals, progress, frozen }: { game: Game; setup: SwimSetup; goals: readonly Goal[]; progress: Progress; frozen: boolean }) {
  const root = useRef<HTMLElement>(null), area = useRef<HTMLDivElement>(null), button = useRef<HTMLDivElement>(null);
  const turns = bossTurnStages(setup.bosses.length > 1, setup.level);

  useEffect(() => {
    const show = connect(root.current!);
    game.connect({
      show,
      button() {
        const box = button.current?.getBoundingClientRect();
        return box ? { x: box.left + box.width / 2, y: box.top + box.height / 2, r: box.width / 2 } : null;
      },
    });
    return () => game.connect(null);
  }, [game]);
  useEffect(() => (frozen ? undefined : bindInput(area.current!, game.input)), [game, frozen]);

  return (
    <section ref={root} inert={frozen} className={`screen play ${progress.side === "left" ? "lefty" : ""} ${frozen ? "frozen" : ""}`}>
      <div ref={area} className="water" />
      <SteeringRing input={game.input} frozen={frozen} />
      <div className="hit" data-hud="hit" />
      <div className="hearts" data-hud="hearts" role="img" aria-label="Hearts">
        {[0, 1, 2].map((i) => <span key={i}><Thing name="heart-empty" /><Thing name="heart" className="full" /></span>)}
      </div>
      <div className="wanted" data-hud="wanted"><i className="glass-light" /><div className="medals" data-hud="medals">{goals.map((goal) => <Medal key={goal.id} goal={goal} done={false} count={goal.id === "clever"} />)}</div></div>
      <div className="middle">
        <div className="way" data-hud="way"><i className="way-done" /><span className="way-foe" /><span className="way-you"><b /></span><Sign name={cityLine(setup.city)} className="way-city" /></div>
        <BossHealth turns={turns.length} />
      </div>
      <strong className="banner" data-hud="banner" />
      <div className="corner"><Coins money={<span data-hud="money">0</span>} /><Round sign="pause" label="Pause" live={false} onClick={() => { game.tap("back"); game.pause(true); }} /></div>
      <div ref={button} className="shoot" data-hud="button" aria-hidden="true">
        <i className="now-light" />
        <div className="air" data-hud="air"><Thing name="breath" className="breath" /><Thing name="breath-low" className="breath low" /></div>
        <Thing name="bubble" className="skin" /><em />
      </div>
      <span className="let-go"><Sign name="hand" /></span>
      <strong className="chain" data-hud="chain" />
      <PuzzleView />
      <div className="hints" data-hud="hints">{HINTS.map((id) => <HintPicture key={id} id={id} shells={setup.shells ?? 2} />)}</div>
    </section>
  );
}

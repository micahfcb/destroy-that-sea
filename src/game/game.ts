/** The game behind the screens: which screen shows, one swim after the other, money and saving. */
import type { CityId, GameAudio, GameScene, LookId, Progress, SwimSetup } from "../contract.ts";
import { createAudio } from "../audio/index.ts";
import { bossCheckpoint } from "../sim/boss.ts";
import type { CountedGoal } from "../sim/goals.ts";
import { goalsFor } from "../sim/index.ts";
import { canSwim } from "./finished.ts";
import { prefersReducedMotion } from "../shell.js";
import { keepAwake, onEveryTouch } from "./awake.ts";
import { createInput, type Circle } from "./input.ts";
import { createMeter, runLoop } from "./loop.ts";
import { readParams, readSteering } from "./params.ts";
import { afterLoss, afterWin, freshProgress, openCity, setupFor, swimReward, themesOf } from "./progress.ts";
import { createSwimSave, resumeBoss, retryAtBoss } from "./resting.ts";
import { createRun, type Frame, type Run } from "./run.ts";
import { buy, wear, type Item } from "./shop.ts";
import { createState, type Screen } from "./state.ts";
import { lockLandscape, toStage, watchTurn } from "./turn.ts";
import { lookThrough } from "../ui/lens.ts";

/** The wave needs this long to cover the screen. The new screen appears under it. */
const COVER_MS = 260;
/** The city card stays long enough to read, also when everything is ready at once. */
const READ_MS = 1500, READ_AGAIN_MS = 500;

export function createGame() {
  const params = readParams(location.search);
  const saved = createSwimSave({ testAddress: !!params.city || new URLSearchParams(location.search).has("city") });
  let offer = saved.offer;
  const box = createState({
    screen: "title", before: "title", paused: false, progress: saved.progress, setup: null, retryGoals: null, loading: 0, end: null, opened: null, wave: 0,
  });
  const audio: GameAudio = createAudio();
  const meter = createMeter();
  let scene: GameScene | null = null;
  let loadScene: Promise<GameScene> | null = null;
  let run: Run | null = null;
  let bankedInRun = 0;
  let checkedBossArt = false, waitingForBossArt = false;
  let show: (frame: Frame) => void = () => {};
  let button: () => Circle | null = () => null;
  let changing = false, lastSetup = "";
  let graphics: Promise<boolean> | null = null, finishGraphics: ((restored: boolean) => void) | undefined;
  let graphicsTimeout: ReturnType<typeof setTimeout> | undefined;
  let graphicsVersion = 0;
  /** The city on the map now. */
  let looking: { city: CityId; locked: boolean } = { city: "beach", locked: false };
  /** The picture that stays on the screen while a sea is built. */
  const still = document.createElement("canvas");
  /** What the shop shows on the swimmer before it is bought. */
  let trying: { look?: LookId; bubbleLook?: LookId; pet?: Progress["pet"]; flippers?: number; bubbles?: number } = {};

  const turn = watchTurn(() => {
    scene?.resize();
    if (box.get().paused) run?.redraw();
  });
  const input = createInput({ button: () => button(), shortSide: () => Math.min(screen.width, screen.height), turn, steer: readSteering(location.search) });

  /** The Back button and the back swipe of a tablet pause or step back. They leave the page only from the title. */
  let guarded = false;
  const guardBack = () => {
    if (!guarded) history.pushState(null, "");
    guarded = true;
  };
  const wentBack = () => {
    guarded = false;
    const { screen, before } = box.get();
    if (screen === "title" || screen === "sorry") return;
    guardBack();
    if (screen === "play") game.pause(true);
    else if (screen !== "ready") game.go(screen === "settings" ? before : screen === "map" ? "title" : "map");
  };

  const save = (progress: Progress) => {
    box.set({ progress });
    saved.write(progress);
  };

  const rest = (swim = run?.swim) => {
    if (swim && box.get().screen === "play" && !changing) saved.checkpoint(box.get().progress, swim, bankedInRun);
  };

  /** Plays the wave, and changes the screen while it covers everything. */
  function change(part: Partial<ReturnType<typeof box.get>>, covered = () => {}): Promise<void> {
    if (changing) return Promise.resolve();
    changing = true;
    box.set({ wave: box.get().wave + 1 });
    return new Promise((ready) => window.setTimeout(() => {
      changing = false;
      if (box.get().screen !== "sorry") {
        covered();
        box.set(part);
      }
      ready();
    }, COVER_MS));
  }

  /** Keeps the moment before the swim: the city from the map, or whatever shows now. */
  function holdStill(city: CityId) {
    if (!scene || !canvas) return;
    if (!run) scene.show({ type: "map", city, locked: false }, 0);
    still.width = Math.min(1280, canvas.clientWidth);
    still.height = Math.round((still.width * canvas.clientHeight) / Math.max(1, canvas.clientWidth));
    still.getContext("2d")!.drawImage(canvas, 0, 0, still.width, still.height);
  }

  async function swimTo(setup: SwimSetup, retryGoals: readonly CountedGoal[] | null = null) {
    if (changing) return;
    const key = `${setup.city}-${setup.seed}`, again = key === lastSetup;
    lastSetup = key;
    const { look, bubbleLook, seenHints } = box.get().progress;
    await change({ screen: "ready", paused: false, setup, retryGoals, loading: 0, end: null, opened: null }, () => {
      if (setup.atBoss === undefined || setup.city !== offer?.city) saved.clear(box.get().progress);
      offer = undefined;
      holdStill(setup.city);
    });
    if (box.get().screen !== "ready" || (graphics && !(await graphics))) return;
    run = null;
    bankedInRun = 0;
    checkedBossArt = waitingForBossArt = false;
    const start = performance.now();
    try {
      const ready = await load();
      const picture = params.at === "boss" && setup.atBoss === undefined ? { ...setup, atBoss: 0 } : setup;
      await ready.prepare(picture, look, bubbleLook, (loading) => box.set({ loading }));
      if (box.get().screen !== "ready" || (graphics && !(await graphics))) return;
      const readyRun = createRun(setup, {
        scene: ready, audio, input, params, seen: seenHints,
        show: (frame) => show(frame),
        learned: (seen) => save({ ...box.get().progress, seenHints: seen }),
        checkpoint: rest,
        ended(how, swim, last, breathless) {
          input.clear();
          void keepAwake(false);
          const { progress } = box.get();
          const { earned, money, treasure } = swimReward(progress, setup.city, how === "arrival", swim.money, bankedInRun);
          const next = how === "arrival" ? afterWin(progress, setup.city, earned + treasure, swim.goals, swim.songScore, swim.puzzleScore)
            : afterLoss(progress, earned, setup.city, swim.goals, swim.songScore, swim.puzzleScore);
          saved.settle(next);
          box.set({
            screen: how, progress: next,
            end: {
              city: setup.city, money, treasure, far: swim.progress, bestChain: swim.bestChain, goals: swim.goals, breathless,
              boss: how === "lost" ? bossCheckpoint(swim) : null,
              by: last.type === "lost" ? last.by : "fish", skin: last.type === "lost" ? last.skin : "",
            },
          });
        },
      });
      retryGoals?.forEach((goal, i) => { if (goal.done) Object.assign(readyRun.swim.goals[i], { have: goal.have, done: true }); });
      run = readyRun;
    } catch (error) {
      return sorry(error);
    }
    box.set({ loading: 1 });
    // A boss retry shows the route stars before the wave returns.
    const left = (again && !retryGoals ? READ_AGAIN_MS : READ_MS) - (performance.now() - start);
    if (left > 0) await new Promise((done) => setTimeout(done, left));
    if (box.get().screen !== "ready" || (graphics && !(await graphics))) return;
    meter.reset();
    input.clear();
    await change({ screen: "play" });
    if (setup.atBoss !== undefined) rest();
    if (!graphics && box.get().screen === "play" && !box.get().paused) void keepAwake(true);
  }

  function sorry(error: unknown) {
    console.error(error);
    run = null;
    box.set({ screen: "sorry", paused: false });
  }

  function graphicsLost(event: Event) {
    event.preventDefault();
    graphicsVersion++;
    if (graphics || box.get().screen === "sorry") return;
    graphics = new Promise<boolean>((done) => { finishGraphics = done; });
    input.clear();
    audio.pause(true);
    void keepAwake(false);
    if (box.get().screen === "play") {
      box.set({ paused: true });
      run?.wakeUp();
      if (run && run.swim.money > bankedInRun) {
        const { progress } = box.get();
        const next = { ...progress, money: progress.money + run.swim.money - bankedInRun };
        saved.bank(next);
        box.set({ progress: next });
        bankedInRun = run.swim.money;
      }
    }
    graphicsTimeout = setTimeout(() => {
      finishGraphics?.(false);
      sorry(new Error("The graphics context did not return"));
    }, 5000);
  }

  function graphicsRestored() {
    if (!graphics || box.get().screen === "sorry") return;
    const version = graphicsVersion;
    // The renderer restores its own buffers in the same event. Redraw before anyone can resume.
    requestAnimationFrame(() => {
      if (version !== graphicsVersion || box.get().screen === "sorry") return;
      clearTimeout(graphicsTimeout);
      const { screen, paused } = box.get();
      if (screen === "play") {
        box.set({ paused: true });
        run?.redraw();
      }
      graphics = null;
      finishGraphics?.(true);
      finishGraphics = undefined;
      if (screen !== "play" && !paused) audio.pause(false);
    });
  }

  let canvas: HTMLCanvasElement | null = null;
  function load(): Promise<GameScene> {
    if (!canvas) return Promise.reject(new Error("The picture has no canvas"));
    const on = canvas;
    // Its own file, so that the title shows before the 3D part has arrived.
    loadScene ??= import("../scene/index.ts").then(({ createScene }) => createScene(on)).then((made) => {
      scene = made;
      made.setReduced(prefersReducedMotion());
      made.resize();
      return made;
    });
    return loadScene;
  }

  function frame(dt: number) {
    if (graphics) return;
    const start = performance.now();
    const { screen, paused, progress } = box.get();
    if (run && (screen === "play" || screen === "lost" || screen === "arrival")) {
      if (waitingForBossArt) return;
      if (screen === "play" && !paused && !checkedBossArt && run.swim.phase === "swim" && run.swim.progress > 0.76) {
        checkedBossArt = true;
        const active = run, warming = scene?.readyBoss();
        if (warming) {
          input.clear();
          audio.pause(true);
          waitingForBossArt = true;
          void warming.then(() => {
            if (active !== run) return;
            waitingForBossArt = false;
            input.clear();
            if (!graphics && box.get().screen === "play" && !box.get().paused) audio.pause(false);
          }, (error) => { if (active === run) sorry(error); });
          return;
        }
      }
      if (!paused) run.frame(dt);
      if (screen !== "play" && canvas) lookThrough(canvas);
      if (screen === "play" && !paused) meter.add(dt * 1000, performance.now() - start);
      return;
    }
    audio.frame(null, dt);
    if (!scene || (screen !== "title" && screen !== "map" && screen !== "shop" && screen !== "settings")) return;
    if (screen === "shop") {
      scene.show({
        type: "shop", look: trying.look ?? progress.look, bubbleLook: trying.bubbleLook ?? progress.bubbleLook,
        pet: trying.pet === undefined ? progress.pet : trying.pet,
        flippers: trying.flippers ?? progress.upgrades.flippers, bubbles: trying.bubbles ?? progress.upgrades.bubbles,
      }, dt);
    } else if (screen === "map") scene.show({ type: "map", ...looking }, dt);
    else scene.show({ type: "title", look: progress.look, flippers: progress.upgrades.flippers }, dt);
    if (canvas) lookThrough(canvas);
  }

  const game = {
    box,
    input,
    params,
    still,
    /** Called once with the canvas of the page. */
    start(on: HTMLCanvasElement) {
      canvas = on;
      on.addEventListener("webglcontextlost", graphicsLost);
      on.addEventListener("webglcontextrestored", graphicsRestored);
      const { progress } = box.get();
      audio.setMusic(progress.music);
      audio.setEffects(progress.effects);
      load().catch(sorry);
      runLoop(frame);
      onEveryTouch(window, audio.unlock);
      const away = () => { if (!params.auto) game.pause(true); };
      const leave = () => { rest(); away(); };
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) leave();
        else if (box.get().screen === "play" && !box.get().paused) void keepAwake(true);
      });
      addEventListener("blur", away);
      addEventListener("pagehide", leave);
      addEventListener("popstate", wentBack);
      matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", (event) => scene?.setReduced(event.matches));
      if (params.city) {
        const up = params.up ?? undefined;
        const setup = setupFor(progress, params.city, params.seed ?? 1);
        void swimTo(up === undefined ? setup : { ...setup, upgrades: { flippers: up, bubbles: up } });
      }
    },
    /** The display during play and the place of the bubble button. */
    connect(parts: { show(frame: Frame): void; button(): Circle | null } | null) {
      show = parts?.show ?? (() => {});
      button = parts?.button ?? (() => null);
    },
    /** Every tap on a button comes here first: it wakes the sound inside the tap. */
    tap(sound: "tap" | "back" | "no" = "tap") {
      if (!graphics) { audio.unlock(); audio.ui(sound); }
      lockLandscape();
      guardBack();
    },
    sound: (...args: Parameters<typeof audio.ui>) => { if (!graphics) audio.ui(...args); },

    /** The first Play goes straight into the water. */
    play() {
      const { won, money } = box.get().progress;
      if (!game.resumeCity() && !won.length && !money) game.swim("beach");
      else void change({ screen: "map", before: "title", opened: null });
    },
    resumeCity() {
      return offer && box.get().progress.open.includes(offer.city) ? offer.city : null;
    },
    resume(city: CityId) {
      const retry = resumeBoss(box.get().progress, offer, city);
      if (retry) void swimTo(retry.setup, retry.goals);
    },
    /** Rules for this city exist, so it can be swum. */
    exists: (city: CityId) => canSwim(themesOf(city)),
    /** The three goals of a swim, before it runs. */
    goals(setup: SwimSetup) {
      const state = box.get();
      return (state.setup === setup && state.retryGoals) || goalsFor(setup);
    },
    /** The goals of the swim that runs, with what was reached so far. */
    running: () => run?.swim.goals ?? null,
    /** A movement on the glass, seen from the upright picture. */
    toStage: (move: { x: number; y: number }) => toStage(move, turn()),
    /** Which city the map shows. */
    look(city: CityId, locked: boolean) { looking = { city, locked }; },
    goalsOf: (city: CityId) => goalsFor(setupFor(box.get().progress, city, 1)),
    swim(city: CityId) {
      const { progress } = box.get();
      // A lost sea stays the same, so that practice helps. After a win it is a new one.
      const seed = params.seed ?? 1 + progress.winsInRow * 7 + progress.won.length * 13 + progress.crazyLevel * 101;
      void swimTo(setupFor(progress, city, seed));
    },
    again() {
      const { setup, progress, end } = box.get();
      if (!setup) return;
      // Whoever has reached the boss can retry the same turn as often as it takes.
      if (!end?.boss) { void swimTo(setupFor(progress, setup.city, setup.seed)); return; }
      const retry = retryAtBoss(progress, setup, end.boss.turn, end.goals);
      void swimTo(retry.setup, retry.goals);
    },
    go(screen: Screen) {
      if (changing) return;
      trying = {};
      input.clear();
      const { screen: now } = box.get();
      const leave = () => { if (screen !== "settings") run = null; };
      // Settings lie on top of the screen they came from, so they need no wave.
      if (screen === "settings" || now === "settings") box.set({ screen, before: now });
      else void change({ screen, before: now, paused: false, opened: null }).then(leave);
    },
    pause(on: boolean) {
      const { screen, paused } = box.get();
      if (screen !== "play" || paused === on || (!on && (graphics || waitingForBossArt)) || (on && run?.swim.phase === "lost")) return;
      box.set({ paused: on });
      audio.pause(on);
      void keepAwake(!on);
      run?.wakeUp();
    },
    quit() {
      if (graphics) return;
      audio.pause(false);
      const { progress } = box.get();
      // Coins from a swim that was left are kept too.
      if (run && !changing) {
        const next = { ...progress, money: progress.money + run.swim.money - bankedInRun };
        saved.settle(next);
        box.set({ progress: next });
      }
      game.go("map");
    },
    open(city: CityId): boolean {
      const { progress } = box.get();
      const next = openCity(progress, city);
      if (next === progress || !game.exists(city)) return false;
      save(next);
      audio.ui("open");
      box.set({ opened: city });
      return true;
    },
    /** From the arrival straight to the new city on the map. */
    openAndSee(city: CityId) {
      if (!game.open(city)) return;
      looking = { city, locked: false };
      void change({ screen: "map", before: "title", opened: city }).then(() => { run = null; });
    },
    try(item: Item | null) {
      const { upgrades } = box.get().progress;
      trying = !item ? {}
        : item.kind === "look" ? { look: item.id } : item.kind === "bubbleLook" ? { bubbleLook: item.id }
        : item.kind === "pet" ? { pet: item.id as Progress["pet"] }
        : { [item.kind]: Math.min(3, upgrades[item.kind] + 1) };
    },
    buy(item: Item): boolean {
      const { progress } = box.get();
      const next = buy(progress, item);
      audio.ui(next === progress ? "no" : "buy");
      if (next === progress) return false;
      trying = {};
      save(next);
      return true;
    },
    wear(item: Item) {
      trying = {};
      save(wear(box.get().progress, item));
    },
    set(part: Partial<Pick<Progress, "music" | "effects" | "side">>) {
      save({ ...box.get().progress, ...part });
      if (part.music !== undefined) audio.setMusic(part.music);
      if (part.effects !== undefined) audio.setEffects(part.effects);
    },
    startOver() {
      const { music, effects, side } = box.get().progress;
      lastSetup = "";
      offer = undefined;
      const progress = { ...freshProgress(), music, effects, side };
      saved.settle(progress);
      box.set({ progress, before: "title" });
      game.go("title");
    },
    /** For the checkers, see window.__sea in main.tsx. */
    probe: () => ({
      screen: box.get().screen, paused: box.get().paused, phase: run?.swim.phase ?? null, swim: run?.swim ?? null,
      time: meter.read(), picture: scene?.stats() ?? null,
    }),
    /** For the checkers. With a city: its arrival, or the map as if it had just been opened. */
    jump(to: number | "boss" | Screen, city?: CityId) {
      if (typeof to === "number" || to === "boss") return run?.jump(to);
      if (to === "lost" || to === "arrival") {
        const setup = (!city && box.get().setup) || setupFor(box.get().progress, city ?? "beach", 1);
        const goals = goalsFor(setup).map((goal, i) => ({ ...goal, done: i < 2 }));
        box.set({ setup, end: { city: setup.city, money: 86, treasure: 234, far: 0.7, bestChain: 3, goals, breathless: false, boss: null, by: "shark", skin: "blue" } });
      }
      box.set({ screen: to, paused: false, ...(to === "map" && city && { opened: city }) });
    },
  };
  return game;
}
export type Game = ReturnType<typeof createGame>;

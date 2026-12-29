import type { GameAudio, PlainCity, Swim, SwimEvent, UiSound } from "../contract.ts";
import { Director } from "./director.ts";
import { Loader } from "./loader.ts";
import { Mixer } from "./mixer.ts";
import { Conductor } from "./music/conductor.ts";
import { dangerNear, dressFor } from "./music/feel.ts";
import { RATE } from "./synth/strip.ts";

/** Seconds between two looks at the whole sea, and between two looks at the music. */
const LOOK = 0.1, TICK_MS = 50;
/** A little more delay than the shortest possible. It gives a slow tablet room, and nobody hears 0.03 s. */
const LATENCY = 0.03;
const GESTURES = ["pointerdown", "touchend", "keydown"] as const;

/**
 * Sound for the game. Sounds are drawn from the moment this is made, and played after the first tap.
 * Every method is safe before that, and in a browser without sound.
 */
export function createAudio(): GameAudio {
  const sounds = new Map<string, AudioBuffer>();
  const conductor = new Conductor();
  let desk: { ctx: AudioContext; mixer: Mixer; director: Director } | null = null;
  let music = true, effects = true, paused = false;
  /** Where the clock of the sound stood still after waking up, or -1. */
  let frozenAt = -1;
  let wait = 0, swimming = false, timer = 0;

  const loader = new Loader((id, data) => {
    const buffer = new AudioBuffer({ length: data.length, sampleRate: RATE, numberOfChannels: 1 });
    buffer.copyToChannel(data, 0);
    sounds.set(id, buffer);
  });
  if (typeof AudioContext !== "undefined") {
    loader.load("shared");
    loader.load("beach");
  }

  const sync = () => desk?.mixer.switches(music, effects, !paused);
  const tick = () => {
    if (desk && music && !paused && desk.ctx.state === "running") conductor.tick(desk.mixer);
  };

  function build(): void {
    const ctx = new AudioContext({ latencyHint: LATENCY });
    const mixer = new Mixer(ctx, sounds);
    desk = { ctx, mixer, director: new Director(mixer) };
    // After a phone call or an alarm the system may stop the sound. Try at once, the next tap tries again.
    ctx.onstatechange = () => {
      if (ctx === desk?.ctx && ctx.state !== "running" && ctx.state !== "closed" && !document.hidden) void ctx.resume().catch(() => {});
    };
    sync();
    if (timer) return;
    timer = window.setInterval(tick, TICK_MS);
    for (const type of GESTURES) window.addEventListener(type, unlock, { capture: true, passive: true });
    document.addEventListener("visibilitychange", () => {
      if (!desk) return;
      if (document.hidden) void desk.ctx.suspend().catch(() => {});
      else wake();
    });
  }

  function wake(): void {
    const ctx = desk!.ctx, before = ctx.currentTime;
    if (ctx.state !== "running") void ctx.resume().catch(() => {});
    // iOS can come back with a clock that stands still. Then only a new context helps, at the next tap.
    window.setTimeout(() => {
      if (ctx === desk?.ctx) frozenAt = !document.hidden && ctx.currentTime === before ? before : -1;
    }, 600);
  }

  function unlock(): void {
    try {
      // Without this the silent switch of an iPhone also silences the game.
      const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
      if (session) session.type = "playback";
      if (desk && desk.ctx.currentTime === frozenAt) {
        void desk.ctx.close();
        desk = null;
      }
      frozenAt = -1;
      if (!desk) build();
      if (desk!.ctx.state !== "running") wake();
    } catch {
      // The game stays playable without sound.
    }
  }

  function look(swim: Swim): void {
    const themes = swim.setup.themes;
    for (const set of [...themes, ...swim.setup.bosses]) loader.load(set);
    const here: PlainCity = swim.themeMix > 0.5 ? swim.nextTheme : swim.theme;
    conductor.play(here, themes[(themes.indexOf(here) + 1) % themes.length]);
    const { wish } = conductor;
    wish.dress = dressFor(swim, wish.dress);
    wish.gloom = swim.gloom;
    wish.danger = dangerNear(swim);
    wish.stage = swim.boss?.stage ?? 0;
    wish.boss = swim.boss?.id;
    if (!desk) return;
    desk.director.tunes.key = conductor.key;
    desk.director.look(swim);
  }

  return {
    unlock,
    frame(swim, dt) {
      if (swim) {
        if (!swimming) wait = 0;
        swimming = true;
        if (!paused) desk?.director.frame(swim);
        if ((wait -= dt) > 0) return;
        wait = LOOK;
        look(swim);
      } else if (swimming) {
        swimming = false;
        Object.assign(conductor.wish, { dress: "menu", gloom: 0, danger: 0, stage: 0, boss: undefined });
        desk?.director.quiet();
      }
    },
    events(events: readonly SwimEvent[], swim: Swim) {
      if (effects && desk?.ctx.state === "running") desk.director.events(events, swim);
    },
    ui(sound: UiSound) {
      if (effects) desk?.director.screen(sound);
    },
    setMusic(on) { music = on; sync(); },
    setEffects(on) { effects = on; sync(); },
    pause(on) { paused = on; sync(); },
  };
}

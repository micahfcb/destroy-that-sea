import type { Swim, SwimEvent, Thing, UiSound } from "../contract.ts";
import { BOSS_SOUNDS, hurtSound, isQuiet, signalFor } from "./bosses/index.ts";
import { HazardEars } from "./hazards.ts";
import { Loops } from "./loops.ts";
import type { Mixer } from "./mixer.ts";
import { placeOf, placeOfWarning } from "./place.ts";
import { type EffectId } from "./sounds.ts";
import { Tunes } from "./tunes.ts";
import { BIG, DETAIL, NORMAL, type Rank, WARNING } from "./voices.ts";

const POPS = ["pop", "pop1", "pop2"] as const;
const TUNED_CUES = new Set([
  "sharkWarning", "hazardWarning", "sharkOpen", "signOpen", "puffer:call", "horn",
  "hurt", "walrus:crash", "walrus:crack", "octopus:held", "roboshark:aim", "roboshark:back", "gummywhale:heartpop",
]);
const SHOTS: readonly EffectId[] = ["shot0", "shot1", "shot2", "shot3"];
/** A trapped animal starts to wobble here. It breaks out at about 4 s. */
const WOBBLE_AT = 2.8;
/** Warnings push the other effects down, but never further than this. */
const LEAST_SEA = 0.4;
/** Small differences between acts that have no signal of their own. */
const SOFT_ACT = [0.9, 1, 1.12];
/** An open flank calls again after this many seconds. */
const OPEN_EVERY = 0.9;
/** So near to its line, in metres, a bubble of the swimmer meets the shark. */
const IN_LINE = 2;
/** Match the moment the arrival camera starts to rise. */
const REVEAL_AT = 1.3;
/** The shells begin to sing when their clam is this many metres ahead. A reversed song is announced so many seconds earlier. */
const SONG_AT = 63, TURN_BEFORE = 1.6;
type Spot = { x: number; y: number; z: number };

/** Turns what happens in a swim into sounds. It reads the swim and never changes it. */
export class Director {
  readonly tunes: Tunes;
  private mixer: Mixer;
  private lastShot = -1;
  private popTake = 0;
  private lastPlayed = new Map<string, number>();
  private stroke = 0;
  private side = 1;
  private under = true;
  private revealed = false;
  private nextSong = 0;
  private loops: Loops;
  private hazards: HazardEars;
  private charging = new Set<number>();
  private wobbling = new Set<number>();
  /** The clam whose reversed song was announced. */
  private turned = -1;

  constructor(mixer: Mixer) {
    this.mixer = mixer;
    this.tunes = new Tunes(mixer);
    this.loops = new Loops(mixer);
    this.hazards = new HazardEars(mixer);
  }

  screen(sound: UiSound): void {
    // Counting numbers climb a little, otherwise they sound like a machine.
    const rate = sound === "count" ? 1 + Math.random() * 0.12 : 1;
    if (this.again(sound, sound === "count" ? 0.045 : 0.03)) this.mixer.play(`ui.${sound}`, "screen", BIG, 1, rate);
    if (sound === "win" || sound === "buy") this.mixer.duck(0.4, 0.7);
  }

  // ---- things that happen ----

  events(events: readonly SwimEvent[], swim: Swim): void {
    for (const e of events) this.event(e, swim);
  }

  private event(e: SwimEvent, swim: Swim): void {
    const { mixer, tunes } = this;
    const pitch = tunes.pitch;
    switch (e.type) {
      case "splash": mixer.play("splash", "sea", BIG); break;
      case "shoot": this.shoot(e, swim); break;
      case "empty": if (this.again("empty", 0.35)) mixer.play("empty", "sea", NORMAL, 0.9, vary(0.05)); break;
      case "bounce":
        if (e.by === "swimmer" && this.hazards.bounced(e.x, e.y, e.z, swim)) break;
        if (this.again("bounce", 0.08)) this.at("bounce", e, swim, NORMAL, (e.by === "swimmer" ? 0.75 : 1) * vary(0.08), 0.8);
        break;
      case "slow": this.at("slow", e, swim, NORMAL, vary(0.06), 0.7); break;
      case "trap": this.at("trap", e, swim, BIG, sizeOf(e.kind), 0.8); break;
      case "escape": this.at("escape", e, swim, BIG, sizeOf(e.kind), 0.8); break;
      case "pop": this.pop(e, swim); break;
      case "coin": this.tunes.coin(); break;
      case "chest": mixer.play("chest", "sea", BIG, 1, pitch); mixer.duck(0.55, 0.9); break;
      case "heart": mixer.play("heart", "sea", BIG, 1, pitch); mixer.duck(0.6, 0.5); break;
      case "near": if (this.again("near", 0.4)) mixer.play("near", "sea", BIG, 1, vary(0.06)); break;
      case "song": this.tunes.song(e, placeOf(e.x, e.y, e.z, swim.me).side); break;
      case "puzzle": this.tunes.puzzle(e, placeOf(e.x, e.y, e.z, swim.me).side, swim.puzzle?.value, swim.puzzle?.need); break;
      case "clever": this.alarm("clever", 1, 0.45, pitch); break;
      case "goal": mixer.play("goal", "warning", BIG, 1, pitch); mixer.duck(0.5, 0.6); break;
      case "practiceEnd": mixer.play("goal", "sea", NORMAL, 0.65, pitch); break;
      case "warn": this.warn(e, swim); break;
      case "hit": mixer.play("hit", "warning", WARNING, 1, vary(0.055)); mixer.duck(0.32, 0.44, 0.52); break;
      case "saved": mixer.play("saved", "warning", WARNING, 1, pitch); mixer.duck(0.4, 0.6, 0.5); break;
      case "burst": this.at("emberBurst", e, swim, BIG, vary(0.05), 0.85); mixer.duck(0.45, 0.4); break;
      case "bossIntro": this.alarm("arrive", 1, 0.35, pitch); break;
      case "bossStage": this.alarm("stage", 1, 0.36, pitch); break;
      case "bossOut":
        this.alarm("leave", 1, 0.24, pitch);
        // In front, because the sea is still held down by the fanfare.
        mixer.play("shower", "warning", BIG, 1, pitch, 0, 1.5);
        break;
      case "bossAct": this.act(e.boss, e.act, e.tell, swim); break;
      case "bossHurt": {
        if (!this.again("hurt", 0.09)) break;
        const sound = hurtSound(e.boss, e.part);
        const { gain, side } = placeOf(e.x, e.y, e.z, swim.me);
        mixer.play(sound, "warning", BIG, Math.max(0.72, gain), TUNED_CUES.has(sound) ? pitch : 1, side);
        mixer.duck(0.52, 0.34, 0.75);
        break;
      }
      case "arrive": mixer.play("crowd", "sea", BIG); break;
      case "lost": this.alarm("lost", 1, 0.27, pitch); break;
      case "phase": break; // the music follows the phase by itself, see feel.ts
    }
  }

  private shoot(e: Spot, swim: Swim): void {
    // Never the same shape twice, and a slightly different pitch each time.
    const i = (this.lastShot + 1 + Math.floor(Math.random() * (SHOTS.length - 1))) % SHOTS.length;
    this.lastShot = i;
    this.mixer.play(SHOTS[i], "sea", NORMAL, 0.8 + Math.random() * 0.2, vary(0.07), placeOf(e.x, e.y, e.z, swim.me).side * 0.5);
  }

  private pop(e: Extract<SwimEvent, { type: "pop" }>, swim: Swim): void {
    if (e.kind === "shell" || e.kind === "clam") return; // these sing, see the song event
    this.at(POPS[this.popTake], e, swim, BIG, vary(0.035), 0.8);
    this.popTake = (this.popTake + 1) % POPS.length;
    const { gain, side } = placeOf(e.x, e.y, e.z, swim.me);
    this.mixer.play("popNote", "sea", BIG, Math.max(0.75, gain), this.tunes.pop(e.chain), side, 0.036);
    if (e.kind === "shark" || e.chain > 2) this.at("popBig", e, swim, NORMAL, vary(0.06), 0.8);
    this.mixer.duck(0.6, 0.12);
  }

  private warn(e: Extract<SwimEvent, { type: "warn" }>, swim: Swim): void {
    // Hot fish that come in one bunch are one warning.
    if (!(e.skin === "ember" ? this.again("warn.ember", 2.5) : this.again(`warn.${e.kind}`, 0.35))) return;
    const { side, gain } = placeOfWarning(e.x, e.y, e.z, swim.me);
    const sound = e.kind === "shark" ? "sharkWarning" : e.kind === "boat" ? "horn" : e.kind === "whale" ? "whale"
      : (e.kind === "hazard" && this.hazards.warning(e.skin, swim)) || "hazardWarning";
    // A school of fish crosses often. Its warning is smaller, so that a shark stays special.
    if (e.kind === "fish") return e.skin === "ember" ? this.alarm("emberWarning", gain * 0.8, 0.5, 1, side) : this.alarm(sound, gain * 0.6, 0.65, this.tunes.pitch, side);
    // Horn and song also play as scenery, so as a warning they come closer.
    const close = sound === "horn" || sound === "whale" ? 1.5 : 1;
    this.alarm(sound, gain * close, sound === "sharkWarning" ? 0.25 : 0.4, TUNED_CUES.has(sound) ? this.tunes.pitch : 1, side);
  }

  private act(boss: Extract<SwimEvent, { type: "bossAct" }>["boss"], act: string, tell: boolean, swim: Swim): void {
    if (!tell && isQuiet(act)) return;
    const { beats, now } = signalFor(boss, act), at = swim.boss;
    const side = at ? placeOfWarning(at.x, at.y, at.z, swim.me).side : 0;
    if (tell || now) for (const [sound, rate, after] of beats) this.alarm(sound, 1, 0.3, TUNED_CUES.has(sound) ? this.tunes.pitch : rate, side, after);
    else this.mixer.play("act", "warning", BIG, 1, SOFT_ACT[act.length % SOFT_ACT.length], side);
    const call = BOSS_SOUNDS[boss].call;
    if (call?.act.test(act) && (swim.boss?.missed ?? 0) >= call.missed) this.alarm(call.sound, 1, 0.3, this.tunes.pitch, side, call.after);
  }

  // ---- things that go on ----

  /** Every frame, and cheap: only the swimmer's own rhythm. */
  frame(swim: Swim): void {
    const { me } = swim, was = this.stroke, now = me.stroke;
    this.stroke = now;
    const crossed = (mark: number) => (was <= now ? was < mark && now >= mark : was < mark || now >= mark);
    if (was === now || swim.phase === "lost") return;
    if (crossed(0.02) || crossed(0.52)) this.mixer.play("stroke", "sea", DETAIL, 1, vary(0.12), 0.25 * (this.side = -this.side));
    if (crossed(0.27) || crossed(0.77)) this.mixer.play("kick", "sea", DETAIL, 1, vary(0.12));
  }

  /** A few times a second: everything that depends on where things are. */
  look(swim: Swim): void {
    const { mixer } = this, { me } = swim, t = mixer.now;
    if (swim.phase !== "arrival") this.revealed = false;
    else if (!this.revealed && swim.phaseT >= REVEAL_AT && me.y > -1.4) {
      this.revealed = true;
      this.alarm("cityReveal", 1, 0.46, this.tunes.pitch);
    }
    const depth = Math.min(1, Math.max(0, -0.4 - me.y) / 3);
    mixer.depth(depth, swim.gloom);
    if (depth > 0.35) this.under = true;
    else if (depth < 0.08 && this.under) {
      this.under = false;
      mixer.play("surface", "sea", DETAIL, 1, vary(0.1));
    }
    let boat: Thing | null = null, whale: Thing | null = null;
    for (const thing of swim.things) {
      if (thing.z < me.z - 15 || thing.mood === "gone") continue;
      if (thing.kind === "boat" && (!boat || thing.z < boat.z)) boat = thing;
      else if (thing.kind === "whale" && (!whale || thing.z < whale.z)) whale = thing;
      this.listen(thing, swim);
    }
    this.loops.play("murmur", "sea", 0.35 + 0.65 * depth);
    this.loops.play("waves", "sea", (1 - depth) * (1 - 0.7 * swim.gloom));
    const near = boat && placeOf(boat.x, boat.y, boat.z, me);
    if (near) this.loops.play("motor", "sea", near.gain, near.side);
    this.tunes.look();
    this.hazards.look(swim, this.loops);
    this.bossHum(swim);
    this.loops.sweep();
    if (whale && t > this.nextSong) {
      const { gain, side } = placeOf(whale.x, whale.y, whale.z, me);
      mixer.play("whale", "sea", NORMAL, 0.3 + 0.6 * gain, vary(0.12), side);
      this.nextSong = t + 6 + Math.random() * 4;
    }
  }

  private listen(thing: Thing, swim: Swim): void {
    if (thing.kind === "clam" && thing.back && thing.id !== this.turned && thing.z - swim.me.z < SONG_AT + swim.me.speed * TURN_BEFORE) {
      this.turned = thing.id;
      this.tunes.turn(placeOf(thing.x, thing.y, thing.z, swim.me).side);
    }
    if (thing.kind === "shark") {
      if (showsFlank(thing, swim) && this.again(`open.${thing.id}`, OPEN_EVERY)) {
        const { side } = placeOf(thing.x, thing.y, thing.z, swim.me);
        const inLine = Math.hypot(thing.x - swim.me.x, thing.y - swim.me.y) < IN_LINE;
        // From afar it only says where to go. In line it is full: shoot now.
        this.mixer.play("sharkOpen", "warning", BIG, inLine ? 1 : 0.6, this.tunes.pitch, side);
        this.mixer.duck(0.55, 0.5);
      }
      if (thing.mood !== "attack") this.charging.delete(thing.id);
      else if (!this.charging.has(thing.id)) {
        this.charging.add(thing.id);
        const { gain, side } = placeOfWarning(thing.x, thing.y, thing.z, swim.me);
        this.alarm("charge", gain, 0.4, vary(0.05), side);
      }
    }
    if (thing.mood !== "trapped") this.wobbling.delete(thing.id);
    else if (thing.moodT > WOBBLE_AT && !this.wobbling.has(thing.id)) {
      this.wobbling.add(thing.id);
      this.at("wobble", thing, swim, NORMAL, sizeOf(thing.kind));
    }
  }

  /** Some acts have a sound that lasts and moves with the fight, for example a chase that comes closer. */
  private bossHum({ boss, me }: Swim): void {
    const hum = boss && BOSS_SOUNDS[boss.id].hum?.find((h) => h.act.test(boss.act));
    if (!boss || !hum) return;
    const near = Math.max(0, 1 - Math.abs(boss.z - me.z) / 40), { gain, rate } = hum.play(near, boss);
    this.loops.play(hum.sound, "warning", gain, placeOf(boss.x, boss.y, boss.z, me).side, rate);
  }

  /** The sea falls silent on the screens between swims. */
  quiet(): void {
    this.tunes.forget();
    this.loops.end();
    this.hazards.forget();
    this.charging.clear();
    this.wobbling.clear();
    this.turned = -1;
    this.revealed = false;
    this.mixer.depth(0, 0);
  }

  // ---- helpers ----

  private at(sound: string, spot: Spot, swim: Swim, rank: Rank, rate: number, least = 0.35): void {
    const { gain, side } = placeOf(spot.x, spot.y, spot.z, swim.me);
    this.mixer.play(sound, "sea", rank, Math.max(least, gain), rate, side);
  }

  /** A sound that must be heard. Everything else steps back while it lasts. */
  private alarm(sound: string, gain: number, others: number, rate = 1, side = 0, after = 0): void {
    const length = this.mixer.play(sound, "warning", WARNING, gain, rate, side, after);
    if (length) this.mixer.duck(others, after + length * 0.85, Math.max(LEAST_SEA, others));
  }

  /** False if the same sound started a moment ago, which would only make it louder. */
  private again(name: string, gap: number): boolean {
    const now = this.mixer.now;
    if (now - (this.lastPlayed.get(name) ?? -9) < gap) return false;
    this.lastPlayed.set(name, now);
    return true;
  }
}

const vary = (amount: number) => 1 - amount + Math.random() * 2 * amount;
/** A tiger shark that rests after its charge: it lies across the way ahead, and one bubble at its side is enough. Turned further, it swims away. */
const showsFlank = (t: Thing, { me }: Swim): boolean =>
  t.skin === "tiger" && t.a >= 1 && t.need === 1 && Math.abs(t.yaw) > 0.7 && Math.abs(t.yaw) < 2 && t.z > me.z + 4
  && (t.mood === "calm" || t.mood === "slowed");
const sizeOf = (kind: Thing["kind"]) => (kind === "shark" ? 0.75 : 1);

import { softCeiling } from "./synth/loudness.ts";
import { BIG, FADE, type Rank, Voices } from "./voices.ts";

/**
 * The sound desk. All nodes are made once. A sound only needs a buffer player, the cheapest source
 * there is, so the audio thread has little to do even on a slow tablet.
 *
 *   melody --+--> echo --+
 *            v           v
 *   rhythm -----> music tone -> music duck -> music switch --+
 *   sea --------> sea tone ---> sea duck ----+               v
 *   warnings, screens -----------------------+-> effects -> limiter -> soft ceiling -> speaker
 */
export type Bus = "sea" | "warning" | "screen";
export type Loop = { gain: GainNode; pan: StereoPannerNode; source: AudioBufferSourceNode };
type Slot = { gain: GainNode; pan: StereoPannerNode; source: AudioBufferSourceNode | null };

const MUSIC = 0.26;
/** The compressor makes everything about 3 dB louder by its own rule. This leaves just enough room below the ceiling. */
const TRIM = 0.9;
const EFFECT_VOICES = 14, MELODY_VOICES = 7, RHYTHM_VOICES = 15;

export class Mixer {
  readonly ctx: BaseAudioContext;
  private sounds: Map<string, AudioBuffer>;
  private out: Record<Bus | "melody" | "rhythm", GainNode>;
  private musicTone: BiquadFilterNode;
  private seaTone: BiquadFilterNode;
  private musicDuck: Duck;
  private seaDuck: Duck;
  private musicSwitch: GainNode;
  private effectsSwitch: GainNode;
  private echo: GainNode;
  private effects: Pool;
  private melody: Pool;
  private rhythm: Pool;

  constructor(ctx: BaseAudioContext, sounds: Map<string, AudioBuffer>) {
    this.ctx = ctx;
    this.sounds = sounds;
    const ceiling = ctx.createWaveShaper();
    ceiling.curve = ceilingCurve();
    ceiling.connect(ctx.destination);
    const trim = this.bus(ceiling, TRIM), limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -8;
    limiter.knee.value = 8;
    limiter.ratio.value = 12;
    limiter.attack.value = 0.003;
    limiter.release.value = 0.2;
    limiter.connect(trim);

    this.effectsSwitch = this.bus(limiter);
    this.musicSwitch = this.bus(limiter, 0);
    this.seaDuck = new Duck(this.bus(this.effectsSwitch));
    this.musicDuck = new Duck(this.bus(this.musicSwitch));
    this.seaTone = this.tone(this.seaDuck.node);
    this.musicTone = this.tone(this.musicDuck.node);
    this.out = {
      sea: this.bus(this.seaTone),
      warning: this.bus(this.effectsSwitch),
      screen: this.bus(this.effectsSwitch),
      melody: this.bus(this.musicTone, MUSIC),
      rhythm: this.bus(this.musicTone, MUSIC),
    };
    this.echo = this.bus(this.musicTone, 0);
    this.makeEcho();
    this.effects = new Pool(ctx, EFFECT_VOICES);
    this.melody = new Pool(ctx, MELODY_VOICES);
    this.rhythm = new Pool(ctx, RHYTHM_VOICES);
    this.effects.pans.forEach((p) => p.connect(this.out.sea));
    this.melody.pans.forEach((p) => p.connect(this.out.melody));
    this.rhythm.pans.forEach((p) => p.connect(this.out.rhythm));
  }

  get now(): number {
    return this.ctx.currentTime;
  }
  get playing(): number {
    return this.effects.playing(this.now) + this.melody.playing(this.now) + this.rhythm.playing(this.now);
  }
  has(id: string): boolean {
    return this.sounds.has(id);
  }

  /** One effect. Returns its length in seconds, or 0 if it could not play. */
  play(id: string, bus: Bus, rank: Rank, gain = 1, rate = 1, side = 0, after = 0): number {
    const buffer = this.sounds.get(id);
    if (!buffer || gain < 0.02) return 0;
    const at = this.now + after, length = buffer.duration / rate;
    const slot = this.effects.start(buffer, at, at + length, rank, gain, rate, side);
    if (!slot) return 0;
    slot.pan.disconnect();
    slot.pan.connect(this.out[bus]);
    return length;
  }

  /** One note of the music. It fades by itself when its length is over. */
  note(id: string, sings: boolean, at: number, length: number, gain: number, rate: number, side: number): void {
    const buffer = this.sounds.get(id);
    if (!buffer || gain < 0.01) return;
    const whole = buffer.duration / rate, off = at + length, end = Math.min(at + whole, off + 0.25);
    const slot = (sings ? this.melody : this.rhythm).start(buffer, at, end, sings ? BIG : 1, gain, rate, side);
    if (slot && off < at + whole) {
      slot.gain.gain.setTargetAtTime(0, off, 0.045);
      slot.source!.stop(end);
    }
  }

  /** A sound that runs all the time. The caller moves its volume. */
  loop(id: string, bus: Bus): Loop | null {
    const buffer = this.sounds.get(id);
    if (!buffer) return null;
    const gain = this.ctx.createGain(), pan = this.ctx.createStereoPanner(), source = this.ctx.createBufferSource();
    gain.gain.value = 0;
    source.buffer = buffer;
    source.loop = true;
    source.connect(gain).connect(pan).connect(this.out[bus]);
    source.start();
    return { gain, pan, source };
  }

  /** Makes room for something the player must hear: how far the music goes down, for how long, and the sea. */
  duck(music: number, seconds: number, sea = 1): void {
    this.musicDuck.dip(music, seconds);
    if (sea < 1) this.seaDuck.dip(sea, seconds);
  }

  /** 0 at the surface, 1 deep down. Water swallows the high notes, the surface lets them in again. */
  depth(share: number, gloom: number): void {
    const t = this.now;
    this.seaTone.frequency.setTargetAtTime(15000 * (3200 / 15000) ** share, t, 0.12);
    this.musicTone.frequency.setTargetAtTime(15000 * (4800 / 15000) ** share, t, 0.16);
    this.echo.gain.setTargetAtTime(0.1 + 0.32 * gloom, t, 0.5);
  }

  switches(music: boolean, effects: boolean, game: boolean, fade = 0.05): void {
    const t = this.now;
    this.musicSwitch.gain.setTargetAtTime(music && game ? 1 : 0, t, fade);
    this.effectsSwitch.gain.setTargetAtTime(effects ? 1 : 0, t, 0.02);
    // Screens still tick while the game is paused, the sea does not.
    this.out.sea.gain.setTargetAtTime(game ? 1 : 0, t, fade);
    this.out.warning.gain.setTargetAtTime(game ? 1 : 0, t, fade);
  }

  private bus(to: AudioNode, gain = 1): GainNode {
    const node = this.ctx.createGain();
    node.gain.value = gain;
    node.connect(to);
    return node;
  }
  private tone(to: AudioNode): BiquadFilterNode {
    const node = this.ctx.createBiquadFilter();
    node.frequency.value = 15000;
    node.Q.value = 0;
    node.connect(to);
    return node;
  }
  private makeEcho(): void {
    const delay = this.ctx.createDelay(1);
    delay.delayTime.value = 0.38;
    const again = this.bus(delay, 0.36);
    this.out.melody.connect(delay);
    delay.connect(again);
    delay.connect(this.echo);
  }
}

/** A volume that steps back for a moment. A deeper wish wins, a longer one lasts. */
class Duck {
  readonly node: GainNode;
  private end = 0;
  private depth = 1;

  constructor(node: GainNode) {
    this.node = node;
  }
  dip(depth: number, seconds: number): void {
    const now = this.node.context.currentTime, gain = this.node.gain;
    this.depth = now > this.end ? depth : Math.min(this.depth, depth);
    this.end = Math.max(this.end, now + seconds);
    hold(gain, now);
    gain.setTargetAtTime(this.depth, now, 0.025);
    gain.setTargetAtTime(1, this.end, 0.22);
  }
}

/** Freezes a moving value where it is now, so that the next move starts there without a jump. */
function hold(param: AudioParam, now: number): void {
  if (param.cancelAndHoldAtTime) param.cancelAndHoldAtTime(now);
  else {
    const value = param.value;
    param.cancelScheduledValues(now);
    param.setValueAtTime(value, now);
  }
}

/** Catches what is too quick for the limiter. */
function ceilingCurve(): Float32Array<ArrayBuffer> {
  const n = 4097;
  return Float32Array.from({ length: n }, (_, i) => softCeiling((i / (n - 1)) * 2 - 1));
}

/** A fixed number of volume and side knobs. Only the buffer player is new for each sound. */
class Pool {
  readonly pans: StereoPannerNode[] = [];
  private slots: Slot[] = [];
  private voices: Voices;
  private ctx: BaseAudioContext;

  constructor(ctx: BaseAudioContext, limit: number) {
    this.ctx = ctx;
    this.voices = new Voices(limit);
    for (let i = 0; i < this.voices.size; i++) {
      const gain = ctx.createGain(), pan = ctx.createStereoPanner();
      gain.connect(pan);
      this.pans.push(pan);
      this.slots.push({ gain, pan, source: null });
    }
  }
  playing(now: number): number {
    return this.voices.playing(now);
  }
  start(buffer: AudioBuffer, at: number, end: number, rank: Rank, gain: number, rate: number, side: number): Slot | null {
    const now = this.ctx.currentTime;
    const i = this.voices.take(now, at, end, rank, (old) => this.fade(this.slots[old], now));
    if (i < 0) return null;
    const slot = this.slots[i], source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.value = rate;
    slot.gain.gain.cancelScheduledValues(0);
    slot.gain.gain.setValueAtTime(gain, now);
    slot.pan.pan.value = side;
    source.connect(slot.gain);
    source.onended = () => source.disconnect();
    source.start(at);
    slot.source = source;
    return slot;
  }
  private fade(slot: Slot, now: number): void {
    hold(slot.gain.gain, now);
    slot.gain.gain.linearRampToValueAtTime(0, now + FADE * 0.8);
    slot.source?.stop(now + FADE);
  }
}

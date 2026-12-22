import type { Bus, Loop, Mixer } from "./mixer.ts";

/** Seconds of silence after which a loop ends. */
const KEEP = 2;

/**
 * Sounds that go on: water, motors, a boss that comes closer. In every look, play() names each sound
 * that should be heard now, then sweep() fades all others. Silent ones end, so they cost nothing.
 */
export class Loops {
  private mixer: Mixer;
  private running = new Map<string, Loop & { heard: number }>();

  constructor(mixer: Mixer) {
    this.mixer = mixer;
  }

  play(id: string, bus: Bus, gain: number, side = 0, rate = 1): void {
    if (gain < 0.01) return;
    const t = this.mixer.now;
    let loop = this.running.get(id);
    if (!loop) {
      const made = this.mixer.loop(id, bus);
      if (!made) return;
      made.source.playbackRate.value = rate;
      this.running.set(id, (loop = { ...made, heard: t }));
    }
    loop.heard = t;
    loop.gain.gain.setTargetAtTime(gain, t, 0.15);
    loop.pan.pan.setTargetAtTime(side, t, 0.1);
    loop.source.playbackRate.setTargetAtTime(rate, t, 0.12);
  }

  sweep(): void {
    const t = this.mixer.now;
    for (const [id, loop] of this.running) {
      if (loop.heard === t) continue;
      loop.gain.gain.setTargetAtTime(0, t, 0.15);
      if (t - loop.heard < KEEP) continue;
      loop.source.stop();
      loop.pan.disconnect();
      this.running.delete(id);
    }
  }

  /** Between swims nothing calls sweep() again, so everything fades and ends by itself. */
  end(): void {
    const t = this.mixer.now;
    for (const loop of this.running.values()) {
      loop.gain.gain.setTargetAtTime(0, t, 0.15);
      loop.source.stop(t + 1);
      loop.source.onended = () => loop.pan.disconnect();
    }
    this.running.clear();
  }
}

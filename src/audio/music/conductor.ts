import { CITIES } from "../cities/index.ts";
import type { PlainCity } from "../../contract.ts";
import type { Mixer } from "../mixer.ts";
import { cityPlayer, noteId } from "../sounds.ts";
import { SHARED, type SharedPlayer } from "../synth/patches.ts";
import type { Patch } from "../synth/recipe.ts";
import { CITY_PLAYERS, type CityPlayer } from "./band.ts";
import { HOME_BOSS } from "./chase.ts";
import { BAR, type Band, type Player, compose } from "./composer.ts";
import { type Dress, type Feel, tempoFor } from "./feel.ts";

/** The part of the mixer that the music needs. */
export type Desk = Pick<Mixer, "now" | "has" | "note">;

/** Written this far ahead, so a slow picture frame does not make the music stumble. */
const AHEAD = 0.28;
const BEAT = 4, PHRASE = BAR * 4;
const SINGERS: ReadonlySet<Player> = new Set<Player>(["lead", "mallet", "horns", "sparkle"]);

/**
 * Keeps time. It asks the composer for each sixteenth and changes mood only where music may
 * change: a new mood on the next beat, sun and dark at the end of a phrase, a boss stage or a
 * new city on the next bar.
 */
export class Conductor {
  /** What the game wants. The music follows at the next fitting place. */
  readonly wish: Feel = { dress: "menu", gloom: 0, danger: 0, stage: 0 };
  readonly feel: Feel = { dress: "menu", gloom: 0, danger: 0, stage: 0 };
  private wishCities: readonly [PlainCity, PlainCity] = ["beach", "beach"];
  private cities: readonly [PlainCity, PlainCity] = ["beach", "beach"];
  private band: Band = { tune: CITIES.beach, groove: CITIES.beach };
  private at = 0;
  private next = 0;
  private tempo = 104;

  get key(): number {
    return this.band.tune.key;
  }

  /** Which city sings the tune and which one brings the drums. */
  play(tune: PlainCity, groove: PlainCity): void {
    if (tune !== this.wishCities[0] || groove !== this.wishCities[1]) this.wishCities = [tune, groove];
  }

  /** Call often. Writes everything up to a quarter of a second ahead. */
  tick(mixer: Desk): void {
    const now = mixer.now;
    if (!mixer.has(noteId("horns", 69))) return; // still being drawn
    if (this.next < now) this.next = now + 0.05; // after a pause: go on, never catch up in a burst
    while (this.next < now + AHEAD) {
      this.follow(mixer);
      const long = 60 / this.tempo / BEAT, start = this.next;
      compose(this.at, this.feel, this.band, (player, midi, length, volume, side, late) => {
        const [patch, name] = this.instrument(player);
        const root = nearest(patch.roots, midi);
        mixer.note(noteId(name, root), SINGERS.has(player), start + late * long, length * long, volume, 2 ** ((midi - root) / 12), side);
      });
      this.next += long;
      this.at++;
    }
  }

  private follow(mixer: Desk): void {
    const { feel, wish } = this;
    if (this.at % BEAT) return;
    if (wish.dress !== feel.dress && (atOnce(feel.dress, wish.dress) || this.at % PHRASE === 0)) {
      feel.dress = wish.dress;
      this.at = 0;
    }
    if (this.at % BAR === 0) {
      feel.stage = wish.stage;
      const [a, b] = this.wishCities;
      if (this.cities !== this.wishCities && mixer.has(ready(a)) && mixer.has(ready(b))) {
        this.cities = this.wishCities;
        this.band = { tune: CITIES[a], groove: CITIES[b] };
      }
    }
    if (this.at % BAR === 0) feel.boss = wish.boss ?? HOME_BOSS[this.cities[0]];
    // Danger comes fast and leaves slowly. Both are a fade over a few beats, never a jump.
    feel.gloom = glide(feel.gloom, wish.gloom, 0.12, 0.12);
    feel.danger = glide(feel.danger, wish.danger, 0.34, 0.12);
    this.tempo = this.at === 0 ? tempoFor(feel, this.band.tune.tempo) : glide(this.tempo, tempoFor(feel, this.band.tune.tempo), 2, 2);
  }

  private instrument(player: Player): readonly [Patch, string] {
    if (!isCityPlayer(player)) return [SHARED[player as SharedPlayer], player];
    const first = player === "lead" || player === "bass";
    return [(first ? this.band.tune : this.band.groove)[player], cityPlayer(this.cities[first ? 0 : 1], player)];
  }
}

/** The last instrument that is drawn for a city: when it is there, all are. */
const ready = (city: PlainCity) => noteId(cityPlayer(city, "low"), CITIES[city].low.roots.at(-1)!);
const isCityPlayer = (p: Player): p is CityPlayer => (CITY_PLAYERS as readonly string[]).includes(p);
const quiet = (d: Dress) => d === "sun" || d === "deep";
const atOnce = (from: Dress, to: Dress) => !(quiet(from) && quiet(to));
const glide = (from: number, to: number, up: number, down: number) => Math.max(from - down, Math.min(from + up, to));

function nearest(roots: readonly number[], midi: number): number {
  let best = roots[0];
  for (const r of roots) if (Math.abs(r - midi) < Math.abs(best - midi)) best = r;
  return best;
}

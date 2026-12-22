/** Draws every thing of the swim: finds its species, poses it, places it, and lights its eyes and lamps. */
import { Euler, Group, Matrix4, Quaternion, Vector3 } from "three";
import { SIGHT, type Kind, type PlainCity, type SwimEvent, type SwimSetup, type Thing } from "../../../contract.ts";
import { smooth } from "../../ease.ts";
import { glows, sea } from "../../kit.ts";
import type { Frame, ScenePart } from "../../parts.ts";
import { CAST, lives } from "../cast/index.ts";
import type { Species } from "../cast/species.ts";
import { act, extra } from "./animals.ts";
import { Herd } from "./herd.ts";
import { Memories, type Memory } from "./memory.ts";
import { pose, stand } from "./things.ts";

const place = new Matrix4(), at = new Vector3(), size = new Vector3(), q = new Quaternion(), turn = new Euler(0, 0, 0, "YXZ"), spot = new Vector3();
const flip = new Matrix4().makeRotationY(Math.PI), half = new Matrix4();

const GOLD = 0xffb52e, YELLOW = 0xffd21a, CYAN = 0x5fe8ff, RED = 0xff5a4a;
const LOW_ROCK = 4;
const SIDES = [1, -1] as const;

/** Small things behind the swimmer shrink away before they can fill the picture. */
const leaves = (z: number, kind: Kind): number => {
  if (kind === "whale" || kind === "boat" || kind === "hazard") return 1;
  return kind === "coin" ? 1 - smooth(0.4, 3, z) : 1 - smooth(2.2, 6, z);
};
/** The picture of a thing. Shells differ by tone, and a short ridge is a lone rock. */
function looksLike(t: Thing): string {
  if (t.kind === "shell") return `tone${t.a & 3}`;
  if (t.kind === "hazard" && t.skin === "ridge" && t.hz < LOW_ROCK) return "rock";
  return t.skin;
}

export type Life = ScenePart & { /** It ran into something hard and sees stars. */ isDizzy(id: number): boolean };

export function createLife(): Life {
  const group = new Group();
  group.name = "life";
  const herds = new Map<string, Herd>(), memories = new Memories();
  let tier: Parameters<ScenePart["setTier"]>[0] = "mid";
  let last: Frame["swim"] | null = null;

  /** Builds what is missing for these seas. It lets the loading screen move after every few hundredths of a second. */
  async function build(themes: readonly PlainCity[]) {
    let since = performance.now();
    for (const [kind, skins] of Object.entries(CAST)) {
      if (kind === "pet") continue;
      for (const [skin, species] of Object.entries(skins)) {
        const key = `${kind}:${skin}`;
        if (herds.has(key) || !lives(species, themes)) continue;
        const herd = new Herd(species);
        herd.setTier(tier);
        herds.set(key, herd);
        group.add(herd.group);
        if (performance.now() - since < 40) continue;
        await new Promise((done) => setTimeout(done));
        since = performance.now();
      }
    }
  }
  /** Unknown animals borrow the first look of their kind. An unknown hazard stays away, because its size says nothing. */
  function herdOf(t: Thing): Herd | undefined {
    const exact = herds.get(`${t.kind}:${looksLike(t)}`);
    if (exact || t.kind === "hazard") return exact;
    return herds.get(`${t.kind}:${Object.keys(CAST[t.kind] ?? {})[0]}`);
  }

  function animal(t: Thing, m: Memory, herd: Herd, frame: Frame, z: number, ahead: number): void {
    act(t, m, frame);
    // The rules make a puff wider. Its picture swells by itself, so it keeps the size of a small fish.
    const long = t.skin === "puff" ? 0.9 : t.hz, k = (long / herd.species.half[2]) * m.size * leaves(z, t.kind);
    at.set(t.x + t.vx * frame.lead + extra.x, t.y + t.vy * frame.lead + extra.y, z + extra.z);
    turn.set(t.pitch + extra.pitch, t.yaw + extra.yaw, m.roll);
    place.compose(at, q.setFromEuler(turn), size.setScalar(k));
    herd.put(place, m.pose, ahead - t.hz);
    lights(t, m, herd.species, frame, k);
  }

  /** Yellow eyes and the lamps of the deep. They reach farther through the dark than the bodies. */
  function lights(t: Thing, m: Memory, species: Species, frame: Frame, k: number): void {
    const dark = sea.gloom.value, { eye } = species.build;
    if (t.kind === "shark" && eye) {
      const threat = t.mood === "warn" || t.mood === "attack" || t.mood === "angry", power = (0.1 + 0.42 * dark) * (threat ? 1.25 : 1) * Math.min(1, m.pose.glow);
      for (const side of SIDES) {
        spot.set(eye[0] * side, eye[1], eye[2] + 0.1).applyMatrix4(place);
        glows.add(spot.x, spot.y, spot.z, (threat ? 0.46 : 0.4) * k, YELLOW, power);
      }
    }
    // Anger is a red light that beats, so it shows on red animals and for small pictures too.
    if (t.mood === "angry") glows.add(at.x, at.y, at.z, 1.5 * t.hz, 0xff3418, 0.5 + 0.2 * Math.sin(frame.time * 14));
    if (t.kind === "fish" && species.lamp) {
      spot.set(...species.lamp).applyMatrix4(place);
      const hidden = t.a > 0.5 && t.mood !== "trapped";
      // Hidden, its light has the gold of treasure. Only its pulse gives it away.
      const pulse = 0.5 + 0.5 * Math.sin(frame.time * 4.4 + t.id), power = hidden ? 0.42 + 0.58 * pulse * pulse : 0.55 + 0.1 * pulse;
      glows.add(spot.x, spot.y, spot.z, hidden ? 1.0 + 0.4 * pulse : 1.15, hidden ? GOLD : CYAN, power * (0.35 + 0.65 * dark));
      if (hidden) glows.add(spot.x, spot.y, spot.z, 0.26, 0xfff0c0, 0.8);
    }
  }

  function thing(t: Thing, m: Memory, herd: Herd, frame: Frame, z: number, ahead: number): void {
    pose(t, m, frame, ahead);
    const { half: h } = herd.species, k = stand.size * leaves(z, t.kind);
    const x = t.x + t.vx * frame.lead + stand.x, y = t.y + t.vy * frame.lead + stand.y;
    if (t.skin === "sandbank") return bank(t, m, herd, z, ahead);
    turn.set(t.pitch + stand.pitch, t.yaw + stand.yaw, stand.roll);
    size.set((t.hx / h[0]) * stand.sx * k, (t.hy / h[1]) * stand.sy * k, (t.hz / h[2]) * stand.sz * k);
    place.compose(at.set(x, y, z), q.setFromEuler(turn), size);
    // A ball turns, but it is always squashed from above.
    if (t.skin === "beachball") place.makeScale(size.x, size.y, size.z).multiply(half.makeRotationFromEuler(turn)).setPosition(at);
    herd.put(place, m.pose, ahead - t.hz);
    if (k <= 0.05) return;
    const dark = sea.gloom.value, calm = 0.8 + 0.2 * Math.sin(frame.time * 2 + t.id);
    if (t.kind === "coin") { if (dark > 0.2) glows.add(x, y, z, 0.62, GOLD, 0.3 * dark); }
    // A steady warm light: this one does not pulse, and the light of an angler does.
    else if (t.kind === "chest") glows.add(x, y + 0.35, z + 0.2, 1.5 + Math.max(0, -m.pose.jaw) * 0.7, GOLD, 0.24 + 0.42 * dark - 0.2 * (m.pose.jaw + 0.2));
    else if (t.kind === "heart") glows.add(x, y, z, 1.3, 0xff5a80, (0.25 + 0.35 * dark) * calm);
    else if (t.kind === "shell") glows.add(x, y, z + 0.3, 1 + m.pose.glow * 0.9, TONES[t.a & 3], 0.06 + 0.24 * m.pose.glow);
    else if (t.kind === "clam") glows.add(x, y + 0.5, z + 0.6, 2 + 1.4 * m.pose.glow, t.a >= t.b ? GOLD : 0x8a7aff, t.a < 0 ? 0 : 0.1 + 0.1 * m.pose.glow);
    else if (herd.species.lamp) {
      spot.set(...herd.species.lamp).applyMatrix4(place);
      glows.add(spot.x, spot.y, spot.z, 1.1, t.kind === "boat" ? 0xfff0c0 : RED, (0.2 + 0.5 * dark) * calm);
    }
    if (t.kind === "clam" && t.a >= t.b && !m.dizzy) pearl(t, m, frame, x, y, z, ahead);
  }

  /** The pearl rises out of the open clam and turns. */
  function pearl(t: Thing, m: Memory, frame: Frame, x: number, y: number, z: number, ahead: number): void {
    const up = smooth(0.2, 1, -m.pose.jaw);
    place.makeScale(up, up, up).setPosition(x, y + 0.2 + 0.75 * up + 0.08 * Math.sin(frame.time * 3), z + 0.35);
    herds.get("prop:pearl")?.put(place, m.pose, ahead);
    glows.add(x, y + 0.95, z, 1.5, 0xfff2d8, 0.22 * up);
  }

  /** Two halves of sand with a gap between them. */
  function bank(t: Thing, m: Memory, herd: Herd, z: number, ahead: number): void {
    const { half: h } = herd.species;
    for (const side of SIDES) {
      place.makeScale(1, t.hy / h[1], t.hz / h[2]);
      if (side < 0) place.premultiply(flip);
      half.makeTranslation(t.a + side * t.b, t.y, z);
      herd.put(place.premultiply(half), m.pose, ahead - t.hz);
      // A lamp on each side of the gap shows the way in the dark.
      glows.add(t.a + side * (t.b + 0.4), t.y + 3.2, z + t.hz, 1.1, GOLD, 0.25 + 0.45 * sea.gloom.value);
    }
  }

  function find(frame: Frame, kind: string, x: number, y: number): Memory | undefined {
    for (const t of frame.swim.things) if (t.kind === kind && Math.hypot(t.x - x, t.y - y) < 1.5) return memories.find(t.id);
    return undefined;
  }

  return {
    group,
    isDizzy: (id) => memories.find(id)?.dizzy ?? false,
    prepare: (setup: SwimSetup) => build(setup.themes),
    event(event: SwimEvent, frame) {
      if (event.type === "clever" && event.trick === "bait") { const m = find(frame, "shark", event.x, event.y); if (m) m.dizzy = true; }
      // For a clam the same mark means that its pearl was taken.
      if (event.type === "chest") { const m = find(frame, "clam", event.x, event.y); if (m) m.dizzy = true; }
      if (event.type === "bounce") for (const t of frame.swim.things) {
        if ((t.kind === "shark" || t.kind === "fish") && Math.hypot(t.x - event.x, t.y - event.y, t.z - event.z) < t.hz + 1) { const m = memories.find(t.id); if (m) m.bump = 1; }
      }
    },
    update(frame) {
      if (last !== frame.swim) { memories.clear(); last = frame.swim; }
      memories.nextFrame();
      for (const herd of herds.values()) herd.begin();
      for (const t of frame.swim.things) {
        const herd = herdOf(t);
        if (!herd) continue;
        const z = frame.z - t.z - t.vz * frame.lead, ahead = -z;
        if (ahead > SIGHT + t.hz) continue;
        const m = memories.of(t);
        if (t.kind === "fish" || t.kind === "shark" || t.kind === "whale") animal(t, m, herd, frame, z, ahead);
        else thing(t, m, herd, frame, z, ahead);
      }
      for (const herd of herds.values()) herd.end();
    },
    setTier(next) { tier = next; for (const herd of herds.values()) herd.setTier(next); },
    dispose() { for (const herd of herds.values()) herd.dispose(); herds.clear(); },
  };
}
const TONES = [0xff5a6e, 0xffc21a, 0x3fe89a, 0x5aa8ff];

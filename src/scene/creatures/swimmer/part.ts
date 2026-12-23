/** Lets the swimmer live: reads speed, stroke and events, and turns them into one smooth drive for the figure. */
import { Group } from "three";
import type { LookId, SwimEvent, Tier } from "../../../contract.ts";
import { clamp, smooth, toward } from "../../ease.ts";
import type { Frame, ScenePart } from "../../parts.ts";
import { FIRST_LOOK } from "../looks.ts";
import type { Shared } from "../shared.ts";
import { BONE } from "./bones.ts";
import { createFigure, loadFigure, type Figure } from "./figure.ts";
import type { Drive } from "./poses.ts";

/** Seconds of the tumble after a hit, and seconds in which the arm stays forward after a bubble. */
const TUMBLE = 0.75, AIMS = 0.5;
const FINE: Record<Tier, number> = { low: 1.35, mid: 1.05, high: 0.95 };
const KEPT = 3;
const LIMBS = [BONE.handL, BONE.handR, BONE.tipL, BONE.tipR] as const;

export function createSwimmer(shared: Shared): ScenePart {
  const group = new Group();
  group.name = "swimmer";
  const figures = new Map<string, Figure>(), loading = new Set<string>();
  const d: Drive = { dt: 0, time: 0, stroke: 0, vx: 0, vy: 0, dive: 0, aim: 0, recoil: 0, tumble: -1, cheer: 0, stand: 0, leap: 0, limp: 0, reduced: false };
  let tier: Tier = "mid", aims = 0, turn = 0, wanted = "", playing: LookId = FIRST_LOOK, size = 1;
  /** Fixed while someone swims, because a new figure takes longer than a frame. */
  let fine = FINE.mid;

  /** The figure for a look and its upgrades. The last few stay, so the shop can go back and forth. While one still loads, the last one stays in the picture. */
  function figure(look: LookId, flippers: number, bubbles: number): Figure | null {
    const key = `${look || FIRST_LOOK}:${flippers}:${bubbles}:${fine}`, f = figures.get(key);
    if (f) {
      if (key !== wanted) { wanted = key; figures.delete(key); figures.set(key, f); for (const other of figures.values()) other.mesh.visible = other === f; }
      return f;
    }
    if (!loading.has(key)) {
      loading.add(key);
      loadFigure(look || FIRST_LOOK, flippers, bubbles).then(() => build(key, look, flippers, bubbles), () => {}).finally(() => loading.delete(key));
    }
    return figures.get(wanted) ?? null;
  }
  function build(key: string, look: LookId, flippers: number, bubbles: number): void {
    const f = createFigure(look || FIRST_LOOK, flippers, bubbles, fine);
    f.mesh.visible = false;
    figures.set(key, f);
    group.add(f.mesh);
    for (const [name, old] of figures) {
      if (figures.size <= KEPT) break;
      if (name === key || name === wanted) continue;
      group.remove(old.mesh);
      old.dispose();
      figures.delete(name);
    }
  }

  function drive(frame: Frame): void {
    const { swim, dt, show } = frame, { me, phase } = swim, to = (now: number, goal: number, rate: number) => toward(now, goal, rate, dt);
    d.dt = dt; d.time = frame.time; d.reduced = frame.reduced; d.stroke = me.stroke;
    d.vx = to(d.vx, me.vx, 11);
    d.vy = to(d.vy, me.vy, 11);
    // Going up or down is a dolphin kick. On its level it swims crawl.
    const steep = Math.max(smooth(1.6, 5, -me.vy), smooth(2.4, 6, me.vy) * 0.8) * (phase === "swim" || phase === "boss" || phase === "bossIntro" ? 1 : 0);
    d.dive = to(d.dive, steep, steep > d.dive ? 9 : 3.4);
    aims = Math.max(0, aims - dt);
    d.aim = to(d.aim, aims > 0 ? 1 : 0, aims > 0 ? 26 : 6);
    d.recoil = to(d.recoil, 0, 13);
    if (d.tumble >= 0) { d.tumble += dt / TUMBLE; if (d.tumble >= 1) d.tumble = -1; }
    d.leap = to(d.leap, phase === "start" && frame.y > 0 ? 1 : 0, 14);
    d.cheer = to(d.cheer, phase === "arrival" ? 1 : 0, 3.6);
    d.limp = to(d.limp, phase === "lost" ? 1 : 0, 4);
    d.stand = show?.type === "shop" ? 1 : 0;
  }

  return {
    group,
    async prepare(setup, look) {
      playing = look || FIRST_LOOK;
      await loadFigure(playing, setup.upgrades.flippers, setup.upgrades.bubbles);
      fine = FINE[tier];
      const { flippers, bubbles } = setup.upgrades, key = `${playing}:${flippers}:${bubbles}:${fine}`;
      if (!figures.has(key)) build(key, playing, flippers, bubbles);
      figure(playing, flippers, bubbles);
      Object.assign(d, { tumble: -1, aim: 0, recoil: 0, cheer: 0, limp: 0, leap: 0, dive: 0 });
    },
    event(event: SwimEvent) {
      if (event.type === "shoot") { aims = AIMS; d.recoil = 1; }
      if (event.type === "hit") d.tumble = 0;
    },
    update(frame) {
      const { show, swim, dt } = frame, shop = show?.type === "shop";
      const up = swim.setup.upgrades;
      const f = shop ? figure(show.look, show.flippers, show.bubbles)
        : show?.type === "title" ? figure(show.look, show.flippers, 0) : figure(playing, up.flippers, up.bubbles);
      drive(frame);
      if (!f) return;
      f.moves.pose(f.skeleton, d);
      f.skeleton.solve();
      turn = shop ? turn + dt * 0.7 : 0;
      // Safe after a hit: it breathes in size, which is calmer than blinking and works for everyone.
      size = toward(size, swim.me.safe > 0 && d.tumble < 0 ? 1 + 0.05 * Math.sin(frame.time * 13) : 1, 18, dt);
      group.position.set(frame.x, frame.y, 0);
      group.rotation.y = turn;
      group.scale.setScalar(size * (shop ? 1.12 : 1));
      group.updateMatrixWorld();
      LIMBS.forEach((bone, i) => f.skeleton.place(bone, shared.limbs[i].copy(f.skeleton.joints[bone].at)).applyMatrix4(group.matrixWorld));
      // A hand pulls in the first half of its circle.
      const right = d.stroke - Math.floor(d.stroke), left = (right + 0.5) % 1, crawls = (1 - d.dive) * (1 - d.stand) * (1 - d.cheer);
      shared.pull[0] = crawls * smooth(0.05, 0.2, left) * (1 - smooth(0.5, 0.62, left));
      shared.pull[1] = crawls * smooth(0.05, 0.2, right) * (1 - smooth(0.5, 0.62, right)) * clamp(1 - d.aim);
    },
    setTier(next) { tier = next; },
    dispose() { for (const f of figures.values()) f.dispose(); figures.clear(); },
  };
}

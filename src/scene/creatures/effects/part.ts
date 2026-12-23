/** Turns events into effects, keeps the bubble trails going, and draws all crumbs and signs in two draw calls. */
import { Group } from "three";
import type { Kind, SwimEvent, Thing, Tier } from "../../../contract.ts";
import { cover } from "../../kit.ts";
import type { Frame, ScenePart } from "../../parts.ts";
import type { Shared } from "../shared.ts";
import { AIR, CYAN, FOAM } from "./recipes.ts";
import * as make from "./recipes.ts";
import { SHAPE } from "./shapes.glsl.ts";
import { drawSigns } from "./signs.ts";
import { Sprites, effectMaterial } from "./sprites.ts";

const PLENTY: Record<Tier, number> = { low: 0.45, mid: 0.75, high: 1 };
/** Metres ahead in which a happening counts as "at the swimmer". */
const NEAR = 7;
const HANDS = [0, 1] as const;
const sizeOf = (kind: Kind) => (kind === "shark" ? 1.9 : 1.15);

export function createEffects(shared: Shared, isDizzy: (id: number) => boolean): ScenePart {
  const { crumbs: fx, limbs, pull } = shared;
  const group = new Group(), material = effectMaterial();
  group.name = "effects";
  const under = new Sprites(material, 512, 4), over = new Sprites(material, 128, 10);
  group.add(under.mesh, over.mesh);
  let owed = 0, wake = 0, last: Frame["swim"] | null = null;
  /** Where the last animal of a chain popped, so that the next one gets its spark from there. */
  const from = { x: 0, y: 0, z: 0 };

  /** A pop runs to the next bubble as a line of light. */
  function jump(x: number, y: number, z: number, chain: number): void {
    const c = make.chainColor(chain), dx = x - from.x, dy = y - from.y, dz = z - from.z;
    for (let i = 0; i < 5; i++) {
      const k = (i + 0.5) / 5, s = fx.add(SHAPE.streak, from.x + dx * k, from.y + dy * k, from.z + dz * k, 0.28, 0.16 + 0.03 * chain, 0.02, c);
      s.vx = dx * 1.2; s.vy = dy * 1.2; s.vz = dz * 1.2; s.tail = 0.16; s.light = 0.85; s.wait = k * 0.05; s.near = 0.8; s.drag = 4;
    }
  }

  function event(e: SwimEvent, frame: Frame): void {
    const { me } = frame.swim, at = "z" in e ? e.z - me.z : 0;
    fx.flow = at < NEAR && e.type !== "splash" ? me.speed * (e.type === "hit" ? 1 : 0.75) : 0;
    show(e, frame);
    fx.flow = 0;
  }
  function show(e: SwimEvent, frame: Frame): void {
    const { me } = frame.swim;
    switch (e.type) {
      case "splash": return make.splash(fx, me.x, me.z, 1.15, me.speed);
      case "shoot": return make.shot(fx, e.x, e.y, e.z);
      case "empty": return make.empty(fx, me.x + 0.2, me.y, me.z + 1);
      case "bounce": return e.by === "swimmer" ? make.fizz(fx, e.x, e.y, e.z - 1, 14, 6, 0.18, 0.6) : make.clank(fx, e.x, e.y, e.z);
      case "slow": return make.slow(fx, e.x, e.y, e.z - 0.5, sizeOf(e.kind));
      case "trap": return make.trap(fx, e.x, e.y, e.z, sizeOf(e.kind));
      case "escape": return make.escape(fx, e.x, e.y, e.z, sizeOf(e.kind));
      case "pop":
        if (e.chain > 1) jump(e.x, e.y, e.z, e.chain);
        Object.assign(from, { x: e.x, y: e.y, z: e.z });
        // Right at the swimmer the same burst would cover the way ahead.
        return make.pop(fx, e.x, e.y, e.z, sizeOf(e.kind) * (e.z - me.z < NEAR ? 0.6 : 1), e.chain, e.money);
      case "burst": return make.blaze(fx, e.x, e.y, e.z);
      case "coin": make.sparks(fx, e.x, e.y, e.z, 4, 4, 0.26, make.GOLD, 0.4); return make.coins(fx, e.x, e.y, e.z, 1, 1.5);
      case "chest": make.coins(fx, e.x, e.y + 0.3, e.z, 9, 5); return make.sparks(fx, e.x, e.y + 0.3, e.z, 12, 7, 0.34, make.GOLD, 0.7);
      case "heart": return make.heart(fx, e.x, e.y, e.z);
      case "hit": return make.hit(fx, me.x + (e.x - me.x) * 0.12, me.y + Math.max(-0.5, Math.min(0.5, (e.y - me.y) * 0.2)), me.z + 0.7);
      case "saved": return make.shield(fx);
      case "near": {
        const t = frame.swim.things.find((x) => x.id === e.id);
        return make.near(fx, t && t.x < me.x ? -1 : 1);
      }
      case "clever": return make.clever(fx, e.x, e.y, e.z);
      case "goal": return make.goal(fx);
      case "bossHurt": make.slow(fx, e.x, e.y, e.z - 0.6, 1.6); return make.sparks(fx, e.x, e.y, e.z - 0.6, 8, 8, 0.4, CYAN);
      case "bossStage": return make.ripple(fx, me.x, me.y, me.z + 18, 2, 9, 0.9, make.GOLD);
      case "song": return song(e, me.speed, frame);
    }
  }
  function song(e: Extract<SwimEvent, { type: "song" }>, speed: number, frame: Frame): void {
    if (e.what === "sing") {
      const t = frame.swim.things.find((x) => x.kind === "shell" && Math.hypot(x.x - e.x, x.y - e.y) < 1);
      make.sing(fx, e.x, e.y, e.z, e.tone, t ? t.vz : speed);
    } else if (e.what === "right") make.songRight(fx, e.x, e.y, e.z, e.tone);
    else if (e.what === "wrong") make.songWrong(fx, e.x, e.y, e.z);
    else if (e.what === "open") make.treasure(fx, e.x, e.y, e.z, 0);
    else make.fizz(fx, e.x, e.y + 0.4, e.z, 16, 5, 0.22, 1.2);
  }

  /** Air that leaves a hand or a foot. */
  function trail(frame: Frame, i: number, size: number): void {
    const p = limbs[i];
    if (p.y > -0.1) return;
    const s = size * fx.random(0.45, 1.2), c = fx.add(SHAPE.bubble, p.x + fx.random(-0.08, 0.08), p.y + fx.random(-0.08, 0.08), frame.z - p.z, fx.random(0.5, 1), s, s * 1.35, AIR, 0.85);
    c.vz = frame.swim.me.speed * 0.35; c.vx = fx.random(-0.5, 0.5); c.vy = fx.random(-0.3, 0.6); c.lift = 2.6; c.drag = 1.8; c.fade = 0.3;
  }
  function trails(frame: Frame): void {
    const { me } = frame.swim;
    if (frame.y > 0 || frame.show?.type === "shop") return;
    // Many small bubbles at the hands while they pull, and a steady thread from the flippers.
    owed = Math.min(owed + frame.dt * fx.plenty * (22 + Math.hypot(me.vx, me.vy) * 3), 6);
    while (owed > 1) {
      owed -= 1;
      const pick = fx.random();
      if (pick < 0.3) trail(frame, 2, 0.05);
      else if (pick < 0.6) trail(frame, 3, 0.05);
      else for (const hand of HANDS) if (fx.random() < pull[hand]) trail(frame, hand, 0.075);
    }
    // At the surface each stroke throws up a little foam.
    if (frame.y > -0.75 && !cover.was) for (const hand of HANDS) if (pull[hand] > 0.5 && fx.random() < frame.dt * 16 * fx.plenty) {
      const c = fx.add(SHAPE.foam, limbs[hand].x, 0.04, me.z + 0.4, 0.55, 0.1, 0.32, FOAM, 0.9);
      c.over = true; c.vy = fx.random(1, 2.6); c.vx = fx.random(-0.8, 0.8); c.lift = -8; c.vz = me.speed * 0.6;
    }
  }

  /** Boats leave foam on the surface and a stream of air from the propeller below. */
  function boats(frame: Frame): void {
    wake += frame.dt * fx.plenty;
    if (wake < 0.05) return;
    wake = 0;
    for (const t of frame.swim.things) {
      if (t.kind === "whale" && fx.random() < 0.05) breath(t);
      if (t.kind !== "boat" || t.z - frame.z > 60 || t.z < frame.z - 8) continue;
      // Behind it is where its bow does not look.
      const bx = -Math.sin(t.yaw), bz = Math.cos(t.yaw), x = t.x + bx * t.hz, z = t.z + bz * t.hz, side = fx.random(-0.6, 0.6);
      const f = fx.add(SHAPE.foam, x + bz * side, 0.06, z + bx * side, 1.3, 0.3, 1.25, FOAM, 0.75);
      f.over = true; f.flat = 1; f.quick = 2; f.fade = 0.8;
      for (let i = 0; i < 2; i++) {
        const s = fx.random(0.07, 0.2), b = fx.add(SHAPE.bubble, x + fx.random(-0.3, 0.3), -0.85 + fx.random(-0.25, 0.2), z, fx.random(0.7, 1.3), s, s * 1.5, AIR, 0.9);
        b.vx = bx * 3; b.vz = bz * 3; b.vy = fx.random(-1.6, 0); b.lift = 1.6; b.drag = 1.4;
      }
    }
  }
  function breath(t: Thing): void {
    for (let i = 0; i < 4; i++) {
      const s = fx.random(0.12, 0.34), b = fx.add(SHAPE.bubble, t.x + fx.random(-0.4, 0.4), t.y + t.hy, t.z - t.hz * 0.45, 1.8, s, s * 1.4, AIR);
      b.vy = 1.5; b.vz = t.vz; b.lift = 1.2; b.wait = i * 0.09;
    }
  }

  return {
    group,
    prepare() { fx.clear(); },
    event,
    update(frame) {
      if (last !== frame.swim) { fx.clear(); last = frame.swim; }
      under.begin();
      over.begin();
      if (frame.dt > 0) { trails(frame); boats(frame); }
      drawSigns(under, frame, isDizzy);
      fx.update(frame, under, over);
      under.end();
      over.end();
    },
    setTier(tier) { fx.plenty = PLENTY[tier]; },
    dispose() { under.dispose(); over.dispose(); material.dispose(); },
  };
}

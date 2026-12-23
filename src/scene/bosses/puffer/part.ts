/**
 * Plays the giant puffer. The rules say what it does (act), how far it is (data) and how it moves. This file adds the
 * acting: before every attack the whole body says what comes, and the mouth shines when it can be hit.
 */
import { Euler, Group, Matrix4, Vector3 } from "three";
import type { Boss, SwimEvent } from "../../../contract.ts";
import { Shoal, newPose, swimming } from "../../creatures/build/bend.ts";
import { blankMaps, loadAnimal } from "../../creatures/build/sculpted.ts";
import { Crumbs } from "../../creatures/effects/crumbs.ts";
import { AIR, GOLD, HOT, PINK, WHITE, fizz, ripple, sparks } from "../../creatures/effects/recipes.ts";
import { SHAPE } from "../../creatures/effects/shapes.glsl.ts";
import { ink, lane, stars, threat } from "../../creatures/effects/signs.ts";
import { Sprites, effectMaterial } from "../../creatures/effects/sprites.ts";
import { CAST } from "../../creatures/cast/index.ts";
import { clamp, mix, smooth, toward } from "../../ease.ts";
import { glows } from "../../kit.ts";
import type { Frame } from "../../parts.ts";
import type { BossView } from "../view.ts";
import { createBody } from "./body.ts";
import { MOUTH } from "./shape.ts";

const { sin, cos } = Math;

/** The face of each act. lid: -1 wide open to 1 shut. brow: -1 sad to 1 angry. flap: how fast its fins beat. */
type Face = { lid: number; brow: number; flap: number };
const CALM: Face = { lid: 0.22, brow: 0.1, flap: 4 };
const FACES: Record<string, Face> = {
  arrive: { lid: 0.3, brow: 0.3, flap: 5 }, idle: { lid: 0.3, brow: -0.15, flap: 4 },
  puffUp: { lid: -0.45, brow: 0.22, flap: 15 }, spikes: { lid: 0.2, brow: 0.4, flap: 9 },
  gulp: { lid: -0.6, brow: -0.7, flap: 8 }, inhale: { lid: 0.02, brow: -0.35, flap: 12 },
  curl: { lid: 0.7, brow: 0.4, flap: 20 }, roll: { lid: 1, brow: 0.4, flap: 2 }, back: { lid: -0.1, brow: -0.8, flap: 9 },
  dizzy: { lid: 0.3, brow: -0.9, flap: 2 }, leave: { lid: -0.7, brow: -1, flap: 24 },
};
/** 0 to 1 and back in a third of a second: the mouth snaps shut around what it caught, and he jumps back. */
const swallow = (since: number): number => (since < 0.36 ? Math.sin(Math.min(since / 0.36, 1) * Math.PI) ** 0.6 : 0);
const HURT: Face = { lid: 1, brow: -0.9, flap: 18 };

export function createPuffer(): BossView {
  const group = new Group(), body = createBody();
  const material = effectMaterial(), sprites = new Sprites(material, 256, 4), crumbs = new Crumbs(140);
  const thornLook = swimming({ nose: 1, long: 2, waves: 0 }, { ...blankMaps(), vertexColors: false, clear: true, gloss: 0.7, rim: 0x8a4a2a });
  let thorns: Shoal | null = null;
  /** A large common puffer, in case the sculpt of the boss is not here in time. */
  let standIn: Shoal | null = null;
  group.name = "puffer";
  group.add(body.mesh, sprites.mesh);
  const place = new Matrix4(), half = new Matrix4(), turn = new Euler(0, 0, 0, "YXZ"), mouth = new Vector3(), size3 = new Vector3(), pose = newPose();
  let known: Boss | null = null, jelly = 0, jellyV = 0, swing = 0, broken = 0, call = 0, roll = 0, crownT = 0, air = 0;

  function face(boss: Boss, frame: Frame): void {
    const { dt, time } = frame, { act, data } = boss, hurt = boss.hurtT < 0.38;
    const f = hurt ? HURT : FACES[act] ?? CALM, rate = hurt ? 30 : 10;
    const blink = act === "idle" || act === "back" ? Math.max(0, sin(time * 1.9) - 0.985) * 60 : 0;
    body.face.x = toward(body.face.x, Math.min(1, f.lid + blink), rate, dt);
    body.face.y = toward(body.face.y, f.brow, rate, dt);
    // Its eyes follow the swimmer. Dizzy eyes go around.
    const dizzy = act === "dizzy" ? 1 : 0;
    const lookX = dizzy ? 0.5 * cos(time * 8) : clamp((frame.x - boss.x) * 0.07, -0.4, 0.4), lookY = dizzy ? 0.4 * sin(time * 8) : clamp((boss.y - frame.y) * 0.08, -0.3, 0.3);
    body.face.z = toward(body.face.z, lookX, 12, dt);
    body.face.w = toward(body.face.w, lookY, 12, dt);
    body.swell.set(data[0] ?? 0, (data[1] ?? 0) * (1 - swallow(boss.hurtT)), data[2] ?? 0, 0.45 * sin(time * f.flap) + (act === "curl" || act === "roll" ? 0.9 : 0));
    swing = act === "roll" ? 0 : 0.42 * sin(time * (3 + f.flap * 0.35));
    // The horns of the crown break off one after the other.
    broken = Math.min(boss.stage, broken + dt * 0.9);
    // Each breath that nobody used makes the light in the mouth stronger.
    call = toward(call, smooth(1, 3, boss.missed ?? 0), 4, dt);
    const shines = (act === "inhale" ? 1.05 + 0.2 * sin(time * 7) + 0.7 * call : act === "gulp" ? 0.75 : act === "leave" ? 0.6 : 0.1) + 2.2 * Math.exp(-boss.hurtT * 9);
    body.more.set(swing, broken, shines, time);
    body.wobble.value = data[6] ?? 0;
    // A hit shows as one short warm flash and a wobble.
    const flash = Math.exp(-boss.hurtT * 11);
    body.color.setRGB(1 + 0.7 * flash, 1 + 0.35 * flash, 1 + 0.5 * flash);
    crownT = act === "leave" ? crownT + dt : 0;
    const hop = act === "spikes" ? 0.16 * Math.exp(-boss.actT * 5) : 0.1 * flash;
    // At the end the crown flies off, turns over, and stays behind.
    body.crown.set(crownT * 0.5, crownT * 1.6 - crownT * crownT * 0.7 + hop, crownT * 0.4, crownT * 5 + 0.08 * sin(time * 3) - 0.3 * flash);
  }

  /** Air and jelly: every start and every hit sends one wave through it. */
  function wobble(dt: number): void {
    jellyV += (-jelly * 230 - jellyV * 9) * dt;
    jelly = clamp(jelly + jellyV * dt, -0.3, 0.3);
  }

  function stand(boss: Boss, frame: Frame): number {
    const { time, reduced } = frame, { act, actT, actLong } = boss, puff = boss.data[0] ?? 0, r = boss.parts[0]?.r ?? 1.7;
    // Full of air it trembles more and more. That is the moment to get ready.
    const tremble = act === "puffUp" && !reduced ? 0.07 * smooth(0.3, 1, actT / Math.max(actLong, 0.1)) : 0;
    const x = boss.x + (boss.vx ?? 0) * frame.lead + tremble * sin(time * 57), z = frame.z - boss.z - (boss.vz ?? 0) * frame.lead - 2.2 * swallow(boss.hurtT * 0.6);
    const float = boss.y + (boss.vy ?? 0) * frame.lead + 0.12 * sin(time * 1.6) + tremble * sin(time * 49);
    // Large near the surface it would lose its crown above the water. When it leaves it may jump out.
    const y = act === "leave" ? float : Math.min(float, -0.3 - r * 1.28);
    roll = act === "curl" || act === "roll" ? boss.data[3] ?? 0 : roll * Math.exp(-8 * frame.dt);
    const lean = act === "dizzy" ? 0.35 * sin(time * 3.1) : act === "leave" ? actT * 7 : 0.06 * sin(time * 1.1);
    const nod = act === "gulp" ? -0.16 : act === "inhale" ? 0.05 * sin(time * 9) : 0;
    turn.set(boss.pitch + nod + roll, boss.yaw + (act === "back" ? 0.35 * sin(time * 2) : 0), lean);
    const breath = 0.018 * sin(time * 2.1), up = 1 + jelly + breath, wide = 1 - jelly * 0.5 - breath * 0.5;
    // Small it is a little long, as a ball it is as wide as the rules say.
    // Breathing in, the whole front grows, so that the open mouth is as wide as the rules count it.
    const k = r * mix(1.06, 1, puff) * (1 + 0.1 * (boss.data[1] ?? 0));
    place.makeRotationFromEuler(turn);
    body.mesh.matrixAutoUpdate = false;
    body.mesh.matrix.makeScale(k * wide, k * up, k * wide).premultiply(place).setPosition(x, y, z);
    body.mesh.matrixWorldNeedsUpdate = true;
    mouth.set(...MOUTH.way).multiplyScalar(0.62).applyMatrix4(body.mesh.matrix);
    return k;
  }

  /** Water streams into the open mouth, and rings point at it: this is the place to shoot at. */
  function breatheIn(boss: Boss, frame: Frame, k: number): void {
    const open = boss.data[1] ?? 0, { time } = frame;
    if (open < 0.25 || boss.act === "leave") return;
    const strong = boss.act === "inhale" ? 1 : 0.35;
    for (let i = 0; i < 30; i++) {
      const t = (time * 1.15 + i * 0.618) % 1, a = i * 2.4 + t * 1.1, far = (1 - t) * (1 - t), wide = (1.2 + (i % 5) * 0.75) * far * 1.5 + 0.25;
      const x = mouth.x + cos(a) * wide, y = mouth.y + sin(a) * wide, z = mouth.z + 11 * far;
      const b = sprites.start(i % 4 ? SHAPE.streak : SHAPE.bubble, x, Math.min(y, -0.2), z, i % 4 ? 0.055 : 0.14);
      if (i % 4) { b.wayX = -cos(a) * wide * 0.3; b.wayY = -sin(a) * wide * 0.3; b.wayZ = -2.6 * far - 0.3; b.light = 0.6; }
      ink(sprites, i % 3 ? AIR : PINK, strong * smooth(0, 0.25, t) * smooth(1, 0.85, t));
      sprites.put();
    }
    glows.add(mouth.x, mouth.y, mouth.z + 0.5, 1.5 * k * open, 0xff9a3a, (0.16 + 0.22 * call) * open * strong);
    if (boss.act !== "inhale") return;
    for (let i = 0; i < 2; i++) {
      const t = (time * 1.1 + i / 2) % 1, b = sprites.start(SHAPE.ring, mouth.x, mouth.y, mouth.z + 0.3, (1.75 - 0.85 * t) * k * 0.62);
      b.t = t; b.light = 0.25; b.near = 0.8;
      ink(sprites, GOLD, 0.8 * smooth(0, 0.3, t) * smooth(1, 0.8, t));
      sprites.put();
    }
  }

  /** Thrown thorns, and a faint ring where each will pass the swimmer. */
  function thrown(frame: Frame): void {
    const { swim, lead, time } = frame, { me } = swim;
    thorns?.begin();
    for (const b of swim.bubbles) {
      if (!b.foe) continue;
      const x = b.x + b.vx * lead, y = b.y + b.vy * lead, z = frame.z - b.z - b.vz * lead, size = b.r * 1.25 * Math.min(1, 0.3 + b.age * 5);
      turn.set(time * 5 + b.id, time * 4, 0);
      place.makeRotationFromEuler(turn).scale(size3.setScalar(size)).setPosition(x, y, z);
      if (thorns) thorns.put(place, pose);
      else { const core = sprites.start(SHAPE.burst, x, y, z, size * 1.6); core.turn = time * 3 + b.id; ink(sprites, HOT, 1); sprites.put(); }
      glows.add(x, y, z, 0.8, 0xff8a30, 0.5);
      const until = (b.z - me.z) / Math.max(me.speed - b.vz, 1);
      if (until < 0.03) continue;
      const near = smooth(1.3, 0.35, until), mark = sprites.start(SHAPE.ring, b.x + b.vx * until, b.y + b.vy * until, 0, 0.95 - 0.4 * near);
      mark.t = 0.75;
      ink(sprites, HOT, 0.2 + 0.7 * near);
      sprites.put();
    }
    thorns?.end();
  }

  function trouble(boss: Boss, frame: Frame, k: number): void {
    const { act, actT, actLong } = boss, { me } = frame.swim, z = frame.z - boss.z;
    if (act === "curl") lane(sprites, frame, boss.x, boss.y, z + k, frame.x, frame.y, smooth(0, 0.9, actT / actLong), false, 1.2);
    if (act === "roll" && boss.z > me.z + 1) {
      const time = (boss.z - me.z) / Math.max(me.speed - (boss.vz ?? 0), 1);
      lane(sprites, frame, boss.x, boss.y, Math.min(z + k, 0), boss.x + (boss.vx ?? 0) * time, boss.y + (boss.vy ?? 0) * time, 1, true, 1.2);
    }
    if (boss.tell && act === "puffUp") {
      threat(sprites, boss.x, boss.y, z + k * 0.4, k * 1.25, smooth(0, 1, actT / actLong), smooth(0, 0.2, actT), 0.1 * sin(frame.time * 2));
    }
    if (act === "dizzy") stars(sprites, boss.x, boss.y + k * 0.5, z, k * 1.15, frame.time);
  }

  /** Air that leaves it: small sighs from the lips, a jet when it flies away. */
  function breathe(boss: Boss, frame: Frame): void {
    const { act } = boss;
    air += frame.dt * (act === "leave" ? 60 : act === "roll" ? 34 : act === "puffUp" ? 0 : 3);
    for (; air > 1; air -= 1) {
      const jet = act === "leave", s = crumbs.random(0.08, jet ? 0.34 : 0.2), c = crumbs.add(SHAPE.bubble, mouth.x + crumbs.random(-0.2, 0.2), mouth.y, frame.z - mouth.z, crumbs.random(0.6, 1.3), s, s * 1.4, AIR, 0.95);
      c.lift = 2.6; c.drag = 1.6; c.vz = (boss.vz ?? 0) - (jet ? 9 : 1.5); c.vx = crumbs.random(-1, 1) * (jet ? 3 : 0.5); c.vy = crumbs.random(-0.5, 1);
    }
  }

  return {
    group,
    async prepare() {
      const { near, maps } = await loadAnimal(["fish-puff"], [0.16, 0.4]), { build } = CAST.fish.puff;
      standIn = new Shoal(near, swimming(build, { ...maps, vertexColors: false, clear: true, gloss: 1, rim: 0x4f7f90 }), 1);
      group.add(standIn.mesh);
    },
    async load() {
      const [, ball] = await Promise.all([body.load(), loadAnimal(["boss-spike"], [0.1, 1])]);
      thornLook.uniforms.uMap.value = ball.maps.map;
      thornLook.uniforms.uRelief.value = ball.maps.relief;
      thorns = new Shoal(ball.near, thornLook, 40);
      group.add(thorns.mesh);
    },
    update(boss, frame) {
      if (known !== boss) { known = boss; broken = boss.stage; jelly = jellyV = roll = crownT = 0; crumbs.clear(); }
      sprites.begin();
      wobble(Math.min(frame.dt, 0.033));
      face(boss, frame);
      const k = stand(boss, frame);
      standIn?.begin();
      if (!body.ready()) {
        pose.puff = boss.data[0] ?? 0; pose.glow = 1; pose.lid = -0.5 * (boss.data[1] ?? 0); pose.flap = body.swell.w;
        standIn?.put(half.makeScale(3, 3, 3).premultiply(body.mesh.matrix), pose);
      }
      standIn?.end();
      pose.puff = pose.lid = pose.flap = 0;
      if (frame.dt > 0) breathe(boss, frame);
      breatheIn(boss, frame, k);
      trouble(boss, frame, k);
      thrown(frame);
      crumbs.update(frame, sprites, sprites);
      sprites.end();
    },
    event(event: SwimEvent, frame) {
      const boss = frame.swim.boss!;
      if (event.type === "bossHurt") {
        jellyV -= 4.6;
        ripple(crumbs, event.x, event.y, event.z - 0.6, 0.6, 3.2, 0.5, PINK);
        fizz(crumbs, event.x, event.y, event.z - 0.8, 10, 7, 0.24, 0.6);
      }
      if (event.type === "bossAct") {
        jellyV += event.act === "puffUp" ? 2.6 : event.act === "spikes" ? -6 : event.act === "gulp" ? 3 : 1.2;
        if (event.act === "spikes") {
          ripple(crumbs, boss.x, boss.y, boss.z - 2, 2, 5.5, 0.5, HOT);
          sparks(crumbs, boss.x, boss.y, boss.z - 2, 10, 12, 0.5, GOLD);
        }
      }
      if (event.type === "bossStage" || event.type === "bossOut") {
        jellyV -= 7;
        ripple(crumbs, boss.x, boss.y, boss.z - 2.5, 1.5, 7, 0.8, GOLD);
        ripple(crumbs, boss.x, boss.y, boss.z - 2.5, 1, 5, 0.7, WHITE, 0.8, 0.12);
        sparks(crumbs, boss.x, boss.y, boss.z - 2.5, 16, 13, 0.6, GOLD, 0.9);
        fizz(crumbs, boss.x, boss.y, boss.z - 2, 24, 10, 0.3, 1.5);
      }
    },
    setTier(tier) { crumbs.plenty = tier === "low" ? 0.5 : 1; },
    dispose() { body.dispose(); sprites.dispose(); material.dispose(); thorns?.dispose(); standIn?.dispose(); thornLook.dispose(); },
  };
}

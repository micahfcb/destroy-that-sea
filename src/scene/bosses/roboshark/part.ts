/**
 * Plays the iron shark. The rules say what it does (act), how far it is (data) and how it moves. This file adds the
 * acting of a proud machine: joints that snap and swing after, shutters that make a face, and before every attack a
 * sign of its own. Red light hurts, blue light is a friend, gold is the place to shoot at.
 */
import { Euler, Group, Matrix4, Vector3 } from "three";
import type { Boss, SwimEvent } from "../../../contract.ts";
import { Crumbs } from "../../creatures/effects/crumbs.ts";
import { AIR, GOLD, WHITE, fizz, ripple, sparks } from "../../creatures/effects/recipes.ts";
import { SHAPE } from "../../creatures/effects/shapes.glsl.ts";
import { ink, stars } from "../../creatures/effects/signs.ts";
import { Sprites, effectMaterial } from "../../creatures/effects/sprites.ts";
import { rgb } from "../../creatures/build/model.ts";
import { clamp, mix, smooth, toward } from "../../ease.ts";
import { glows, lamps } from "../../kit.ts";
import type { Frame } from "../../parts.ts";
import type { BossView } from "../view.ts";
import { HURT, stanceOf } from "./acts.ts";
import { createBeams } from "./beams.ts";
import { createBody } from "./body.ts";
import { BLUE, RED, createFired } from "./fired.ts";
import { EYE, HEART, JAW_OPEN, MOUTH, NECK, POD, STRETCH } from "./shape.ts";

const { sin, cos, exp, max, min, PI } = Math;
/** The picture is a little larger than the place that counts, so it looks mighty and no bubble seems to miss. */
const SIZE = 1.6 * 1.14;
const IRON = rgb(0x9fb4c4), SMOKE = rgb(0x4a5866);

/** A joint with weight: it runs past its goal a little and swings back. */
class Joint {
  at = 0;
  private v = 0;
  private hard: number;
  private calm: number;
  constructor(hard: number, calm: number) { this.hard = hard; this.calm = calm; }
  to(goal: number, dt: number): number { this.v += ((goal - this.at) * this.hard - this.v * this.calm) * dt; return (this.at += this.v * dt); }
  push(v: number) { this.v += v; }
  set(at: number) { this.at = at; this.v = 0; }
}

export function createRoboshark(): BossView {
  const group = new Group(), body = createBody(), beams = createBeams();
  const material = effectMaterial(), sprites = new Sprites(material, 256, 4), crumbs = new Crumbs(150), fired = createFired(sprites, crumbs);
  group.name = "roboshark";
  group.add(body.mesh, beams.mesh, fired.group, sprites.mesh);
  const place = new Matrix4(), turn = new Euler(0, 0, 0, "YXZ"), v = new Vector3(), core = new Vector3(), mouth = new Vector3(), eyes = [new Vector3(), new Vector3()], pods = [new Vector3(), new Vector3()];
  const jaw = new Joint(260, 17), nod = new Joint(150, 13), rear = new Joint(75, 11), roll = new Joint(60, 8), doors = new Joint(190, 13), brow = new Joint(240, 18), fins = new Joint(70, 9);
  const joints = [jaw, nod, rear, roll, doors, brow, fins], recoil = [new Joint(170, 15), new Joint(170, 15)];
  let known: Boss | null = null, lid = 1, low = 0.4, flip = 0, beat = 0, swing = 0.3, broken = 0, spin = 0, side = 0, eyeLight = 0, vents = 0, call = 0, clang = 0, air = 0, lockX = 0, lockY = 0, lock = 0, last = 0;

  /** A place on the head after all its turns, in the sea. */
  function onHead(out: Vector3, p: readonly number[], mirror = 1): Vector3 {
    const { y: down, z: aside, w: long } = body.joint;
    v.set(p[0] * mirror - NECK[0], p[1] - NECK[1], p[2] - NECK[2]);
    let y = v.y * cos(down) - v.z * sin(down), z = v.y * sin(down) + v.z * cos(down);
    const x = v.x * cos(aside) + z * sin(aside);
    z = z * cos(aside) - v.x * sin(aside);
    return out.set(x + NECK[0], y + NECK[1], z + NECK[2] + long).applyMatrix4(body.mesh.matrix);
  }

  function move(boss: Boss, frame: Frame): void {
    const { time } = frame, dt = min(frame.dt, 0.033), { act, actT: t, actLong, data } = boss, s = stanceOf(act), share = t / max(actLong, 0.1);
    const hurt = boss.hurtT < 0.32, f = hurt ? { ...s, ...HURT } : s, power = data[0] ?? 0, open = data[1] ?? 0;
    // It comes in the dark with its eyes shut, and shows its whole side first. Then it opens them.
    const asleep = act === "arrive" ? 1 - smooth(0.42, 0.55, share) : act === "back" ? 1 - smooth(0.45, 0.7, share) : 0;
    const blink = act === "idle" || act === "rocketFire" ? max(0, sin(time * 1.7) - 0.985) * 66 : 0;
    lid = toward(lid, min(1, mix(f.lid, 1, asleep) + blink), hurt ? 40 : 16, dt);
    low = toward(low, mix(f.low, 0.45, asleep) + blink * 0.4, hurt ? 40 : 16, dt);
    brow.to(f.brow, dt);
    flip = toward(flip, f.anger, 11, dt);
    eyeLight = toward(eyeLight, f.eyes * (1 - asleep), 12, dt);
    // Broken eyes go around. Otherwise they follow the swimmer.
    const dizzy = act === "dizzy" || act === "overload" ? 1 : 0, sx = frame.x - boss.x, sy = frame.y - boss.y;
    const lookX = dizzy ? 0.42 * cos(time * 9) : clamp(sx * 0.07, -0.35, 0.35), lookY = dizzy ? 0.34 * sin(time * 9) : clamp(-sy * 0.08, -0.25, 0.25);
    body.face.set(lid, brow.at, lookX + flip * PI, lookY * cos(flip * PI));

    const roar = act === "arrive" ? smooth(0.5, 0.6, share) * smooth(0.95, 0.8, share) : 0;
    const chatter = act === "overload" ? 0.12 * sin(time * 31) : act === "dizzy" ? 0.08 * sin(time * 6) : 0;
    rear.to(f.rear, dt);
    // While it rears up, its head stays level and keeps looking at the swimmer.
    const up = rear.at * 1.3;
    body.joint.set(
      max(0, jaw.to(max(f.jaw, data[4] ?? 0, roar), dt) + chatter) * JAW_OPEN,
      nod.to(f.nod - 0.16 * roar, dt) + up * 0.70 + (act === "back" ? 0.1 * sin(t * 22) * exp(-t * 3) : 0),
      act === "back" ? 0.4 * sin(t * 24) * smooth(1, 0.4, share) : act === "scanUp" ? 0.1 * sin(t * 5) : dizzy * 0.12 * sin(time * 5),
      STRETCH * clamp(rear.at, 0, 1.2),
    );
    // One fin after the first lost stage hangs down, after the second the fin on its back is bent and one eye flickers.
    broken = min(boss.stage, broken + dt * 1.4);
    beat += dt * s.beat * 2 * PI * (1 + 0.6 * power);
    swing = toward(swing, s.swing, 5, dt);
    body.flow.set(swing, beat, fins.to(s.fins + 0.07 * sin(time * 2.2) + (act === "leave" ? 0.5 * sin(time * 17) : 0), dt), broken);
    body.pod.set(recoil[0].to(0, dt), recoil[1].to(0, dt), -0.35 * rear.at + 0.07 * sin(time * 1.3), broken > 1.2 ? 0.35 + 0.65 * (sin(time * 13) * sin(time * 7.3) > -0.2 ? 1 : 0) : 1);
    call = toward(call, smooth(1, 3, boss.missed ?? 0), 4, dt);
    spin += dt * (1.5 + 9 * open + 5 * power);
    body.heart.set(doors.to(open, dt), spin, 1 + 0.10 * open * sin(time * 9) + 0.25 * exp(-boss.hurtT * 9) * open, low);
    vents = toward(vents, max(power, open), 6, dt);
    const flash = exp(-boss.hurtT * 10);
    body.shine.set(eyeLight, 0.35 + open * (1.5 + 0.35 * sin(time * 8) + 0.6 * call) + 1.6 * flash * open, 0.05 + 1.3 * vents * (0.8 + 0.2 * sin(time * 14)), flip * (0.4 + (data[4] ?? 0)) * 1.2);
    body.color.setRGB(1 + 0.8 * flash, 1 + 0.45 * flash, 1 + 0.25 * flash);
    clang = max(0, clang - dt * 2.6);
  }

  function stand(boss: Boss, frame: Frame): void {
    const { time, reduced, lead } = frame, { act, actT: t, actLong, data } = boss, s = stanceOf(act), share = t / max(actLong, 0.1);
    const shake = reduced ? 0 : s.shake + 0.05 * (data[0] ?? 0) + 0.05 * clang, hit = exp(-boss.hurtT * 6) * smooth(0, 0.05, boss.hurtT);
    const x = boss.x + (boss.vx ?? 0) * lead + shake * sin(time * 61), y = boss.y + (boss.vy ?? 0) * lead + 0.1 * sin(time * 1.5) + shake * sin(time * 53), z = frame.z - boss.z - (boss.vz ?? 0) * lead - 1.3 * hit;
    // In calm moments it turns a little, so that the long body and the fins are seen.
    const calm = act === "idle" || act === "rocketFire" ? 0.26 * sin(time * 0.9) : act === "back" ? 0.2 : 0;
    side = toward(side, act === "arrive" ? 1.25 * (1 - smooth(0.3, 0.62, share)) : calm, act === "arrive" ? 30 : 3, min(frame.dt, 0.033));
    const up = rear.at * 1.3, lean = roll.to(clamp(-(boss.vx ?? 0) * 0.05, -0.35, 0.35) + (act === "dizzy" ? 0.3 * sin(time * 2.7) : 0), min(frame.dt, 0.033)) + (act === "leave" ? t * 5 : 0) + clang * 0.05 * sin(clang * 40);
    turn.set(boss.pitch + s.pitch - up + 0.05 * sin(time * 1.1) - 0.16 * hit, boss.yaw * (1 - 0.6 * clamp(rear.at)) + side, lean);
    const m = body.mesh.matrix.makeRotationFromEuler(turn).scale(v.setScalar(SIZE));
    // Upright, the heart stands where the rules count the hits.
    const k = clamp(rear.at, 0, 1.1);
    v.set(HEART[0] * k, HEART[1] * k, HEART[2] * k).applyMatrix4(m);
    m.setPosition(x - v.x, y - v.y, z - v.z + 0.4 * k);
    body.mesh.matrixAutoUpdate = false;
    body.mesh.matrixWorldNeedsUpdate = true;
    core.set(...HEART).applyMatrix4(m);
    onHead(mouth, MOUTH);
    for (const i of [0, 1]) { onHead(eyes[i], [EYE.at[0] + EYE.look[0] * 0.24, EYE.at[1], EYE.at[2] + 0.24], i ? 1 : -1); pods[i].set(POD[0] * (i ? 1 : -1), POD[1], POD[2]).applyMatrix4(m); }
  }

  /** The light of its lenses. Seen first through the haze, and it tells the mood. */
  function lights(boss: Boss, frame: Frame): void {
    const seen = eyeLight * smooth(0.95, 0.5, lid), color = flip > 0.5 ? 0xff2a1c : 0x35c8ff, turned = Math.abs(flip * 2 - 1), strong = boss.act === "beams" ? 1.25 : 1;
    for (const i of [0, 1]) glows.add(eyes[i].x, eyes[i].y, eyes[i].z + 0.1, 0.62 * strong + 0.12 * eyeLight, color, 0.55 * seen * turned * (i ? 1 : body.pod.w));
    const power = boss.data[0] ?? 0, open = boss.data[1] ?? 0;
    if (power > 0.05 || open > 0.05) glows.add(core.x, core.y, core.z + 0.35, 1.2 + 1.5 * open, 0xff9a2a, 0.3 * power * (1 - open) + open * (0.26 + 0.08 * sin(frame.time * 9) + 0.25 * call));
    if (open > 0.3) lamps.add(core.x, core.y, core.z + 1.4, 7, 0xff9030, 0.45 * open);
    if ((boss.data[4] ?? 0) > 0.3 && flip > 0.5) glows.add(mouth.x, mouth.y, mouth.z, 0.8, 0xff2a1c, 0.35 * (boss.data[4] ?? 0));
  }

  /** The open heart: rings of gold run into it, and too much power leaves it. */
  function target(boss: Boss, frame: Frame): void {
    const open = boss.data[1] ?? 0, { time } = frame;
    if (boss.act !== "overload" || open < 0.2) return;
    for (let i = 0; i < 2; i++) {
      const k = (time * 1.15 + i / 2) % 1, b = sprites.start(SHAPE.ring, core.x, core.y, core.z + 0.5, 2.15 - 1.3 * k);
      b.t = k; b.light = 0.3; b.near = 1.2;
      ink(sprites, GOLD, open * (0.85 + 0.15 * call) * smooth(0, 0.3, k) * smooth(1, 0.8, k));
      sprites.put();
    }
    for (let i = 0; i < 7; i++) {
      // Short arcs of light jump out of the heart, each for a blink.
      const beat = time * 7 + i * 0.37, a = Math.floor(beat) * 2.4 + i * 0.9, k = beat % 1, b = sprites.start(SHAPE.link, core.x + cos(a) * 0.75, core.y + sin(a) * 0.75, core.z + 0.45, 0.2);
      b.wayX = cos(a) * 0.62; b.wayY = sin(a) * 0.62; b.wayZ = 0.05; b.t = time * 3 + i; b.seed = 1; b.light = 0.9; b.near = 1;
      ink(sprites, i % 2 ? GOLD : WHITE, open * (1 - k));
      sprites.put();
    }
  }

  /** It takes aim: thin red corners follow the swimmer, close in, and turn. */
  function lockOn(boss: Boss, frame: Frame): void {
    const on = boss.act === "lockOn", dt = min(frame.dt, 0.033), share = on ? smooth(0, boss.actLong, boss.actT) : 1;
    if (on && lock < 0.02) { lockX = boss.x; lockY = boss.y; }
    lock = toward(lock, on ? 1 : 0, on ? 12 : 9, dt);
    lockX = toward(lockX, frame.x, on ? 5 + 6 * share : 14, dt); lockY = toward(lockY, frame.y, on ? 5 + 6 * share : 14, dt);
    if (lock < 0.02) return;
    const r = mix(2.3, 1.25, share), spun = (1 - smooth(0, 0.6, share)) * 1.6, pulse = 0.75 + 0.25 * sin(frame.time * mix(10, 26, share));
    const b = sprites.start(SHAPE.ring, lockX, lockY, 0.1, r * 0.86); b.t = 1; b.near = 1.3; b.light = 0.35; ink(sprites, RED, 0.9 * lock); sprites.put();
    for (let i = 0; i < 4; i++) {
      // Four corners, each of two short lines, and a tick that points inward.
      const a = spun + PI / 4 + (i * PI) / 2, cx = cos(a), cy = sin(a);
      for (const s of [-1, 1]) {
        const wx = -cx * 0.71 + s * -cy * 0.71, wy = -cy * 0.71 + s * cx * 0.71, c = sprites.start(SHAPE.streak, lockX + (cx * r + wx * 0.24) * 1.1, lockY + (cy * r + wy * 0.24) * 1.1, 0.1, 0.075);
        c.wayX = wx * 0.36; c.wayY = wy * 0.36; c.near = 1.3; c.light = 0.3; ink(sprites, RED, lock * pulse); sprites.put();
      }
      const w = spun + (i * PI) / 2, d = sprites.start(SHAPE.streak, lockX + cos(w) * r * 0.86, lockY + sin(w) * r * 0.86, 0.1, 0.06);
      d.wayX = cos(w) * 0.26; d.wayY = sin(w) * 0.26; d.near = 1.3; d.light = 0.3; ink(sprites, RED, 0.9 * lock); sprites.put();
    }
    if (!on) return;
    // Points of red light run from its mouth to the target.
    for (let i = 0; i < 12; i++) {
      const k = (i / 12 + frame.time * 0.9) % 1, d = sprites.start(SHAPE.dot, mix(mouth.x, lockX, k), mix(mouth.y, lockY, k), mix(mouth.z, 0.2, k), 0.11 + 0.05 * share);
      d.light = 1; ink(sprites, RED, lock * smooth(0, 0.15, k) * smooth(1, 0.85, k)); sprites.put();
    }
  }

  /** Air, sparks and smoke that leave a machine under pressure. */
  function breathe(boss: Boss, frame: Frame): void {
    const { act } = boss, power = max(boss.data[0] ?? 0, act === "overload" ? 1 : 0), leave = act === "leave", vz = boss.vz ?? 0;
    air += frame.dt * (leave ? 54 : act === "dizzy" ? 16 : 5 + 26 * power);
    for (; air > 1; air -= 1) {
      const right = crumbs.random() > 0.5 ? 1 : 0, spark = crumbs.random() < 0.3 * power;
      if (spark) { const c = crumbs.add(SHAPE.spark, core.x + crumbs.random(-1.3, 1.3), core.y + crumbs.random(-0.4, 1.5), frame.z - core.z - 0.6, crumbs.random(0.25, 0.5), 0.3, 0, GOLD, 1); c.vz = vz; c.light = 0.8; c.vx = crumbs.random(-3, 3); c.vy = crumbs.random(-1, 4); c.lift = -7; c.near = 0.8; c.spin = 4; continue; }
      const smoke = leave && crumbs.random() > 0.55, p = leave ? core : pods[right], s = crumbs.random(0.07, 0.2) * (leave ? 1.5 : 1);
      const c = crumbs.add(smoke ? SHAPE.foam : SHAPE.bubble, p.x, p.y, frame.z - p.z + (leave ? 0 : 1.4), crumbs.random(0.6, 1.2), s, s * (smoke ? 4 : 1.4), smoke ? SMOKE : AIR, 0.9);
      c.lift = 2.4; c.drag = 1.5; c.vz = vz * 0.8; c.vx = crumbs.random(-0.8, 0.8); c.vy = crumbs.random(-0.4, 0.8);
    }
  }

  /** Everything that starts: the barrel jumps back when something leaves it. */
  function launches(boss: Boss, frame: Frame): void {
    for (const b of frame.swim.bubbles) {
      if (!b.foe || b.id <= last || (b.skin !== "rocket" && b.skin !== "bomb")) continue;
      last = b.id;
      const i = b.x > boss.x ? 1 : 0;
      recoil[i].push(5); roll.push(i ? -1.6 : 1.6);
      fired.muzzle(pods[i].x, pods[i].y, frame.z - pods[i].z - 0.3, b.skin === "rocket");
    }
  }

  return {
    group,
    async prepare() {},
    async load() { await Promise.all([body.load(), fired.load()]); },
    update(boss, frame) {
      if (known !== boss) {
        known = boss; broken = boss.stage; lid = 1; low = 0.4; flip = eyeLight = clang = lock = vents = side = last = 0;
        for (const j of [...joints, ...recoil]) j.set(0);
        crumbs.clear();
      }
      sprites.begin();
      move(boss, frame);
      stand(boss, frame);
      if (!body.ready()) {
        // Until the sculpt is here, two eyes in the dark.
        for (const i of [0, 1]) { const b = sprites.start(SHAPE.bubble, eyes[i].x, eyes[i].y, eyes[i].z, 0.4); b.near = 0.5; ink(sprites, flip > 0.5 ? RED : BLUE, 1); sprites.put(); }
      }
      lights(boss, frame);
      if (frame.dt > 0) { launches(boss, frame); breathe(boss, frame); }
      lockOn(boss, frame);
      target(boss, frame);
      if (boss.act === "dizzy") stars(sprites, (eyes[0].x + eyes[1].x) / 2, eyes[0].y - 0.5, eyes[0].z - 0.8, 1.7, frame.time);
      fired.update(frame, boss.x);
      for (const i of [0, 1]) beams.from[i].copy(eyes[i]);
      beams.show(boss.data[2] ?? 0, boss.data[3] ?? 0, frame.y);
      crumbs.update(frame, sprites, sprites);
      sprites.end();
    },
    event(event: SwimEvent, frame) {
      const boss = frame.swim.boss!;
      if (event.type === "bossHurt") {
        const rocket = event.part === "rocket", { x, y, z } = event;
        // Its own rocket is a big boom on the armor. A bubble in the heart is a warm flash.
        nod.push(rocket ? -9 : -4); jaw.push(10); roll.push(x > boss.x ? 2.4 : -2.4);
        const c = crumbs.add(SHAPE.burst, x, y, z - 1.2, 0.45, 0.8, rocket ? 4.2 : 2.6, GOLD, 1); c.quick = 5; c.light = 0.6; c.near = 1.6; c.fade = 0.7;
        ripple(crumbs, x, y, z - 1.2, 0.6, rocket ? 5 : 3.2, 0.55, GOLD);
        sparks(crumbs, x, y, z - 1.2, rocket ? 16 : 9, 12, 0.5, rocket ? WHITE : GOLD, 0.7);
        fizz(crumbs, x, y, z - 1, rocket ? 22 : 10, 9, 0.28, 0.8);
      }
      if (event.type === "bounce" && event.by !== "swimmer" && Math.hypot(event.x - boss.x, event.y - boss.y, event.z - boss.z) < 4) {
        // Steel rings, nothing breaks: dull rings and a bubble that slides off.
        clang = 1;
        for (let i = 0; i < 3; i++) ripple(crumbs, event.x, event.y, event.z - 0.5, 0.3, 1.4 + i * 0.5, 0.35, IRON, 0.7, i * 0.07);
      }
      if (event.type === "bossAct") {
        if (event.act === "lockOn" || event.act === "scanUp") { nod.push(2.4); brow.push(6); }
        if (event.act === "beams") nod.push(-3);
        if (event.act === "overload") {
          rear.push(5); jaw.push(8);
          ripple(crumbs, boss.x, boss.y, boss.z - 1.5, 1, 6, 0.6, GOLD); fizz(crumbs, boss.x, boss.y, boss.z - 1.5, 26, 11, 0.3, 1);
        }
      }
      if (event.type === "bossStage" || event.type === "bossOut") {
        rear.push(-4); roll.push(4);
        ripple(crumbs, boss.x, boss.y, boss.z - 2, 1.5, 7, 0.8, GOLD);
        ripple(crumbs, boss.x, boss.y, boss.z - 2, 1, 5, 0.7, WHITE, 0.8, 0.12);
        sparks(crumbs, boss.x, boss.y, boss.z - 2, 18, 13, 0.6, GOLD, 0.9);
        fizz(crumbs, boss.x, boss.y, boss.z - 2, 26, 10, 0.3, 1.5);
      }
    },
    setTier(tier) { crumbs.plenty = tier === "low" ? 0.5 : 1; },
    dispose() { body.dispose(); beams.dispose(); fired.dispose(); sprites.dispose(); material.dispose(); },
  };
}

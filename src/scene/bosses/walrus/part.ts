/**
 * Plays the walrus king. The rules say what he does (act), how far it is (data) and how he moves. This file adds the acting:
 * he rears up before he calls, lowers his helmet before he charges, and lies on his back with a glowing belly when it is
 * time to shoot.
 */
import { Color, Group, Matrix4, Quaternion, Vector3 } from "three";
import type { Boss } from "../../../contract.ts";
import { blankMaps } from "../../creatures/build/sculpted.ts";
import { Crumbs } from "../../creatures/effects/crumbs.ts";
import { AIR, GOLD, PINK, WHITE, fizz, ripple, sparks } from "../../creatures/effects/recipes.ts";
import { SHAPE } from "../../creatures/effects/shapes.glsl.ts";
import { stars } from "../../creatures/effects/signs.ts";
import { Sprites, effectMaterial } from "../../creatures/effects/sprites.ts";
import { clamp, smooth, toward } from "../../ease.ts";
import { glows, lamps, toy } from "../../kit.ts";
import { createCopies, type Copies } from "../../models.ts";
import type { Frame } from "../../parts.ts";
import type { BossView } from "../view.ts";
import { stanceOf, type Stance } from "./acts.ts";
import { createArmor } from "./armor.ts";
import { createBody } from "./body.ts";
import { BELLY, BONE, NOSE, TUSK } from "./bones.ts";
import { bowWave, chargeWay, clink, openBelly, roar, shatter, spearMark, splinters } from "./signs.ts";

const { sin, cos } = Math;
/** How snappy his body follows. A charge must start at once, a tired king sinks. */
const QUICK: Record<string, number> = { charge: 260, iceCrash: 300, armorBreak: 190, icicles: 240, tired: 75, dizzy: 60, chargeUp: 130 };
/** The picture of him is a little larger than the place that counts, so he looks huge and no bubble seems to miss. */
const LARGE = 1.25;
const AHEAD = new Vector3(0, 0, 1), UP = new Vector3(0, 1, 0);

export function createWalrus(): BossView {
  const group = new Group(), body = createBody(), armor = createArmor(body.skeleton);
  const material = effectMaterial(), sprites = new Sprites(material, 256, 4), crumbs = new Crumbs(150);
  const iceLook = toy({ ...blankMaps(), clear: true, gloss: 1, glow: 0.22, rim: 0x9ff0ff });
  let spears: Copies | null = null, known: Boss | null = null;
  group.name = "walrus";
  group.add(body.mesh, sprites.mesh);
  const place = new Matrix4(), turn = new Quaternion(), roll = new Quaternion(), at = new Vector3(), way = new Vector3(), size = new Vector3(), goal = {} as Stance;
  const nose = new Vector3(), belly = new Vector3(), tint = new Color();
  let wobble = 0, wobbleV = 0, clang = 0, safe = 0, call = 0, yaw = 0, eyeX = 0, eyeY = 0, air = 0, cap = 0, open = 0, shine = 1;

  /** The stance of the act, with what changes inside it. */
  function act(boss: Boss, frame: Frame): Stance {
    const { act, actT: t, actLong } = boss, { time } = frame, share = t / Math.max(actLong, 0.1);
    Object.assign(goal, stanceOf(act));
    if (act === "chargeUp") {
      // He scrapes his tusks from side to side, then holds still for a blink and draws back: now it comes.
      const last = smooth(0.78, 0.9, share);
      goal.shake = 0.42 * sin(t * 9) * smooth(0.12, 0.3, share) * (1 - last);
      goal.pitch -= 0.3 * last; goal.cheeks += 0.25 * last; goal.lid = 0.12 - 0.4 * last;
    } else if (act === "iceCrash") goal.shake = 0.5 * sin(t * 26) * Math.exp(-t * 2);
    else if (act === "bellow") {
      // First a deep breath, then the call.
      const breath = smooth(0.42, 0.28, share);
      goal.jaw *= 1 - breath; goal.nod += 0.5 * breath; goal.pitch += 0.35 * breath; goal.lift -= 0.7 * breath;
      goal.shake = 0.07 * sin(time * 50) * (1 - breath);
    } else if (act === "idle" || act === "back") {
      const blink = Math.max(0, sin(time * 1.7) - 0.985) * 60;
      goal.lid = Math.min(1, goal.lid + blink);
      if (act === "back") goal.shake = 0.3 * sin(t * 7) * Math.exp(-t * 1.5);
    } else if (act === "tired") goal.roll = 0.09 * sin(time * 1.7);
    else if (act === "dizzy") { goal.roll = 0.28 * sin(time * 2.3); goal.shake = 0.35 * sin(time * 2.9); }
    else if (act === "leave" && t < 0.55) { goal.pitch = -0.55; goal.lid = 0.45; goal.brow = 0.3; goal.jaw = goal.tongue = 0; goal.nod = 0.1; goal.pace = 2; }
    if (boss.hurtT < 0.45) {
      // "Oof": he folds around his belly, eyes shut, and all four paddles come up.
      const k = sin(Math.min(1, boss.hurtT / 0.45) * Math.PI);
      goal.nod += 0.3 * k; goal.lift += 0.5 * k; goal.hand += 0.5 * k; goal.tail += 0.7 * k; goal.jaw = 0.8; goal.lid = 1; goal.brow = -1; goal.cheeks = 0.25;
    }
    return goal;
  }

  function stand(boss: Boss, frame: Frame): number {
    const { dt, time, lead, reduced } = frame, { act: name, actT: t } = boss, size1 = (boss.parts[0]?.r ?? 1.7) * LARGE;
    body.follow(act(boss, frame), QUICK[name] ?? 95, dt);
    const dizzy = name === "dizzy" || name === "iceCrash" ? 1 : 0;
    eyeX = toward(eyeX, dizzy ? 0.42 * cos(time * 8) : clamp((frame.x - boss.x) * 0.06 - boss.yaw * 0.3, -0.4, 0.4), 12, dt);
    eyeY = toward(eyeY, dizzy ? 0.36 * sin(time * 8) : name === "tired" ? 0.25 : clamp((boss.y - frame.y) * 0.07, -0.3, 0.3), 12, dt);
    body.pose(time, eyeX, eyeY);
    // The knitted cap waits flat under the helmet and jumps up when it is gone.
    cap = armor.worn ? 0 : toward(cap, 1, 9, dt);
    const puff = 0.72 + 0.28 * cap + 0.2 * sin(cap * Math.PI);
    body.skeleton.matrices[BONE.cap].multiply(place.makeTranslation(0, 0.82, 0.92)).multiply(place.makeScale(0.96, puff, 0.96)).multiply(place.makeTranslation(0, -0.82, -0.92));
    armor.update(dt, time, name === "iceCrash" ? smooth(0, 0.6, t) : 0);

    // Leaving, he keeps his face to the swimmer for a moment before he slips and spins.
    yaw = name === "leave" ? boss.yaw * smooth(0.35, 1.1, t) : boss.yaw;
    const shake = name === "chargeUp" && !reduced ? 0.05 * smooth(0.5, 0.95, t / boss.actLong) : 0, crash = name === "iceCrash" ? Math.exp(-t * 9) : 0;
    const x = boss.x + (boss.vx ?? 0) * lead + shake * sin(time * 61), y = boss.y + (boss.vy ?? 0) * lead + (name === "charge" ? 0 : 0.12 * sin(time * 1.5)) + shake * sin(time * 53);
    // He draws back before the charge, and a hit pushes him away.
    const z = frame.z - boss.z - (boss.vz ?? 0) * lead - (name === "chargeUp" ? 1.6 * smooth(0.76, 0.95, t / boss.actLong) : 0) - 0.9 * sin(Math.min(1, boss.hurtT / 0.4) * Math.PI);
    const squash = 1 + wobble * 0.5;
    turn.setFromAxisAngle(UP, yaw);
    // The crash presses him flat against the ice for a blink.
    body.mesh.matrix.compose(at.set(x, y, z), turn, size.set(size1 * squash * (1 + 0.22 * crash), size1 * (1 - wobble * 0.5) * (1 + 0.18 * crash), size1 * (1 - 0.34 * crash)));
    body.mesh.matrixWorldNeedsUpdate = true;
    nose.copy(NOSE).applyMatrix4(body.skeleton.matrices[BONE.head]).applyMatrix4(body.mesh.matrix);
    belly.copy(BELLY).applyMatrix4(body.skeleton.matrices[BONE.chest]).applyMatrix4(body.mesh.matrix);
    return size1;
  }

  function light(boss: Boss, frame: Frame): void {
    const { dt, time } = frame, { act: name } = boss;
    const steps = Math.max(1, Math.ceil(dt / 0.009));
    for (let i = 0; i < steps; i++) { const h = dt / steps; wobbleV += (-wobble * 210 - wobbleV * 8) * h; wobble = clamp(wobble + wobbleV * h, -0.28, 0.28); }
    clang = toward(clang, 0, 7, dt);
    call = toward(call, smooth(1, 3, boss.missed ?? 0), 4, dt);
    open = toward(open, name === "tired" ? 1 : 0, 9, dt);
    const flash = Math.exp(-boss.hurtT * 9);
    body.belly.set(Math.exp(-boss.hurtT * 4.5), 0.035 * sin(time * (name === "tired" ? 4 : 2.1)) + 0.12 * (boss.data[2] ?? 0), shine * (open * (0.8 + 0.18 * sin(time * 6) + 0.5 * call) + 1.2 * flash), time);
    // The armor shines cold when a bubble bounces off, and while it breaks.
    body.ice.value = 1 + 4 * clang + (name === "iceCrash" ? 2.5 + sin(time * 40) : 0) + (name === "bellow" ? 1.2 : 0);
    body.color.copy(tint.setRGB(1 + 0.55 * flash, 1 + 0.25 * flash, 1 + 0.3 * flash));
  }

  /** Spears of ice: they grow around him while he calls, then they fly. */
  function ice(boss: Boss, frame: Frame): void {
    const { swim, lead, time } = frame, { me } = swim;
    if (!spears) return;
    spears.begin();
    const { act: name, actT: t } = boss;
    if (name === "bellow") {
      const many = boss.stage === 2 ? 10 : 6, grow = smooth(0.35, 0.95, t / boss.actLong);
      for (let i = 0; i < many && grow > 0; i++) {
        const a = (i / many) * Math.PI * 2 + time * 0.7, r = 3.1 + 0.15 * sin(time * 3 + i), k = smooth(i / many * 0.5, i / many * 0.5 + 0.5, grow);
        at.set(boss.x + cos(a) * r, boss.y + sin(a) * r * 0.9, frame.z - boss.z + 1);
        // They stand around him like rays. In the end their points turn to the swimmer.
        const aim = 0.75 * smooth(0.8, 1, t / boss.actLong);
        way.set(cos(a), sin(a), 0.25).normalize().lerp(size.set(frame.x - at.x, frame.y - at.y, -at.z).normalize(), aim).normalize();
        spears.put(place.compose(at, turn.setFromUnitVectors(AHEAD, way), size.setScalar(0.85 * k)));
        glows.add(at.x, at.y, at.z, 0.9 * k, 0x59d8ff, 0.3 * k);
      }
    }
    for (const b of swim.bubbles) {
      if (!b.foe) continue;
      at.set(b.x + b.vx * lead, b.y + b.vy * lead, frame.z - b.z - b.vz * lead);
      // The point leads, but it also hangs down a little. Seen from the front alone a spear would be a round dot.
      way.set(b.vx, b.vy - (me.speed - b.vz) * 0.75, me.speed - b.vz).normalize();
      turn.setFromUnitVectors(AHEAD, way).multiply(roll.setFromAxisAngle(AHEAD, time * 3 + b.id));
      spears.put(place.compose(at, turn, size.setScalar(b.r * 1.9)));
      glows.add(at.x, at.y, at.z, 0.8, 0x4fc8ff, 0.2);
      const until = (b.z - me.z) / Math.max(me.speed - b.vz, 1);
      if (until > 0.03) spearMark(sprites, b.x + b.vx * until, b.y + b.vy * until, until);
    }
    spears.flush();
  }

  function water(boss: Boss, frame: Frame, r: number): void {
    const { act: name, actT: t, actLong } = boss, { time } = frame, headZ = frame.z - boss.z + r;
    safe = toward(safe, name === "chargeUp" ? boss.data[3] ?? 0 : 0, 12, frame.dt);
    if (name === "chargeUp") chargeWay(sprites, boss, frame, headZ, smooth(0.05, 0.4, t / actLong), safe);
    if (name === "charge") bowWave(sprites, boss, frame, headZ);
    if (name === "bellow" && t / actLong > 0.36) roar(sprites, nose.x, nose.y - 0.5, nose.z + 0.3, 1, time);
    if (name === "tired" || open > 0.05) openBelly(sprites, belly.x, belly.y, belly.z, r, open, call, time, 0.4 + 0.6 * shine);
    if (name === "dizzy" || name === "iceCrash") stars(sprites, nose.x, nose.y + 0.3, nose.z - 0.6, r * 0.85, time);
    // The lamp of the swimmer does not reach him everywhere, and his face must be seen. Before he attacks, the light burns.
    const angry = boss.tell || name === "charge";
    lamps.add(nose.x, nose.y + (angry ? -1.2 : 1.6), nose.z + 2.6, 7, angry ? 0xff8a4a : 0xffe2c4, angry ? 0.75 : 0.45);
    if (frame.dt > 0) breathe(boss, frame);
  }

  /** Air and sparks that he leaves behind. */
  function breathe(boss: Boss, frame: Frame): void {
    const { act: name, actT: t } = boss, speed = boss.vz ?? 0;
    air += frame.dt * (name === "charge" ? 46 : name === "chargeUp" ? 26 : name === "bellow" ? (t > 0.5 ? 40 : 0) : name === "leave" ? 30 : name === "tired" ? 5 : 3);
    for (; air > 1; air -= 1) {
      if (name === "chargeUp" && crumbs.random() < 0.5 && t > 0.25) {
        // The tusks strike sparks from the cold water.
        const side = crumbs.random() < 0.5 ? 1 : -1;
        at.set(TUSK.x * side, side > 0 ? TUSK.y : TUSK.y * 0.62, TUSK.z).applyMatrix4(body.skeleton.matrices[BONE.head]).applyMatrix4(body.mesh.matrix);
        const c = crumbs.add(SHAPE.spark, at.x, at.y, frame.z - at.z, 0.4, 0.4, 0.05, crumbs.random() < 0.5 ? WHITE : GOLD);
        c.vx = crumbs.random(-5, 5); c.vy = crumbs.random(-1, 4); c.vz = speed - 3; c.light = 0.9; c.near = 0.8; c.drag = 3;
        continue;
      }
      const wild = name === "charge" || name === "leave", from = wild ? body.mesh.matrix.elements : null, s = crumbs.random(0.07, wild ? 0.3 : 0.17);
      const c = crumbs.add(SHAPE.bubble, (from ? from[12] : nose.x) + crumbs.random(-1, 1) * (wild ? 1.3 : 0.2), (from ? from[13] : nose.y - 0.15) + crumbs.random(-1, 1) * (wild ? 1.1 : 0.1), frame.z - (from ? from[14] : nose.z), crumbs.random(0.6, 1.3), s, s * 1.4, AIR, 0.95);
      c.lift = 2.6; c.drag = 1.8; c.vz = wild ? speed * 0.2 : speed - (name === "bellow" ? 7 : 1.5); c.vx = crumbs.random(-1, 1) * (name === "chargeUp" ? 2.5 : 0.8); c.vy = crumbs.random(-0.4, 1);
    }
  }

  return {
    group,
    // Nobody else in the sea looks like him. Until his file is here, the marks in the water say where he is.
    async prepare() {},
    async load() {
      const spear = await body.load();
      iceLook.uniforms.uMap.value = spear.maps.map;
      iceLook.uniforms.uRelief.value = spear.maps.relief;
      spears = createCopies(spear, iceLook, 24);
      group.add(spears.group);
    },
    update(boss, frame) {
      if (known !== boss) {
        known = boss; wobble = wobbleV = clang = safe = call = air = cap = open = 0;
        crumbs.clear();
        body.jump(stanceOf(boss.act));
        armor.reset(boss.parts[0]?.state !== "gone");
      }
      const gone = boss.parts[0]?.state === "gone";
      sprites.begin();
      light(boss, frame);
      if (gone) armor.burst(); else armor.grow();
      const r = stand(boss, frame);
      ice(boss, frame);
      water(boss, frame, r);
      crumbs.update(frame, sprites, sprites);
      sprites.end();
    },
    event(event, frame) {
      const boss = frame.swim.boss!;
      if (event.type === "bossHurt") {
        wobbleV += 5;
        ripple(crumbs, event.x, event.y, event.z - 0.8, 0.6, 3.4, 0.5, PINK);
        sparks(crumbs, event.x, event.y, event.z - 0.8, 9, 9, 0.5, GOLD);
        fizz(crumbs, event.x, event.y, event.z - 1, 12, 7, 0.24, 0.6);
      }
      if (event.type === "bounce" && event.by !== "swimmer" && Math.abs(event.z - boss.z) < 4 && Math.hypot(event.x - boss.x, event.y - boss.y) < 3.5) {
        clang = 1; wobbleV -= 1.2;
        clink(crumbs, event.x, event.y, event.z);
      }
      if (event.type === "bossAct") {
        const { x, y, z } = boss;
        if (event.act === "iceCrash") { wobbleV += 5; shatter(crumbs, x, y, z - 2, 1.2); }
        if (event.act === "armorBreak") { wobbleV -= 4; shatter(crumbs, x, y, z - 2, 1); ripple(crumbs, x, y, z - 2, 1, 6, 0.8, GOLD, 0.8, 0.1); }
        if (event.act === "charge") fizz(crumbs, x, y, z, 26, 11, 0.3, 1.2);
        if (event.act === "icicles") { ripple(crumbs, x, y, z - 2, 2, 5.5, 0.5, WHITE); splinters(crumbs, x, y, z - 2, 14, 12, 0.5); }
        if (event.act === "back") fizz(crumbs, x, y, z, 10, 6, 0.24, 1);
      }
      if (event.type === "bossStage" || event.type === "bossOut") {
        wobbleV += 6;
        for (const [to, color] of [[7, GOLD], [5, WHITE]] as const) ripple(crumbs, boss.x, boss.y, boss.z - 2.5, 1.2, to, 0.8, color, 0.9, to === 5 ? 0.12 : 0);
        sparks(crumbs, boss.x, boss.y, boss.z - 2.5, 16, 13, 0.6, GOLD, 0.9);
        fizz(crumbs, boss.x, boss.y, boss.z - 2, 24, 10, 0.3, 1.5);
      }
    },
    // The bloom on high adds light of its own. Without this his amber belly would burn out to white there.
    setTier(tier) { crumbs.plenty = tier === "low" ? 0.5 : 1; shine = tier === "low" ? 1 : 0.28; },
    dispose() { body.dispose(); sprites.dispose(); material.dispose(); spears?.dispose(); iceLook.dispose(); },
  };
}

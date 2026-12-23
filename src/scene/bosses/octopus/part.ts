/**
 * Plays the octopus captain. The rules say what he does (act), which arm rises and which is held. This file adds the
 * acting: his pride, his hat that he cannot hold any more, and the light of the bare head when it can be hit.
 */
import { type BufferGeometry, Color, Euler, Group, InstancedMesh, Matrix4, SphereGeometry, Vector3 } from "three";
import type { Boss, SwimEvent } from "../../../contract.ts";
import { rgb } from "../../creatures/build/model.ts";
import { blankMaps } from "../../creatures/build/sculpted.ts";
import { Crumbs } from "../../creatures/effects/crumbs.ts";
import { AIR, CYAN, GOLD, HOT, WHITE, fizz, ripple, sparks, trap } from "../../creatures/effects/recipes.ts";
import { SHAPE } from "../../creatures/effects/shapes.glsl.ts";
import { stars, threat } from "../../creatures/effects/signs.ts";
import { Sprites, effectMaterial } from "../../creatures/effects/sprites.ts";
import { clamp, smooth, toward } from "../../ease.ts";
import { glows, toy } from "../../kit.ts";
import { loadModel, materialMapsReady } from "../../models.ts";
import type { Frame } from "../../parts.ts";
import type { BossView } from "../view.ts";
import { createArms, slotOf } from "./arms.ts";
import { createHead } from "./body.ts";
import { createLimbs } from "./limbs.ts";
import { LOWER, SIZE, SOFT, unpack } from "./shape.ts";
import { band, bare, cloud, holding, landing, waiting } from "./signs.ts";

const { sin, cos } = Math;
const TRAIL = rgb(0x3a1460), SOOT = rgb(0x30124a);
/** Most balls of ink that fly at one time. */
const BALLS = 12;

/** The face of each act. lid: -1 wide open to 1 shut. brow: -1 sad to 1 angry. mouth: 0 a line to 1 open. curl: how high he wears his mustache. */
type Face = { lid: number; brow: number; mouth: number; curl: number };
const PROUD: Face = { lid: 0.34, brow: 0.15, mouth: 0.05, curl: 0.45 };
const FACES: Record<string, Face> = {
  arrive: { lid: 0.45, brow: 0.3, mouth: 0, curl: 0.7 }, idle: PROUD,
  armUp: { lid: 0.12, brow: 0.28, mouth: 0.15, curl: 0.5 }, armSwing: { lid: -0.15, brow: 0.4, mouth: 0.7, curl: 0.2 },
  armTrapped: { lid: -0.6, brow: -0.6, mouth: 0.6, curl: -0.5 }, held: { lid: -0.45, brow: -0.95, mouth: 0.9, curl: -0.9 },
  inkUp: { lid: 0.55, brow: 0.36, mouth: 0, curl: 0.9 }, ink: { lid: -0.1, brow: 0.4, mouth: 1, curl: 0.3 },
  back: { lid: 0.1, brow: 0.4, mouth: 0.3, curl: 0.1 }, dizzy: { lid: 0.35, brow: -0.9, mouth: 0.35, curl: -0.8 }, leave: { lid: -0.7, brow: -1, mouth: 1, curl: -1 },
};
const HURT: Face = { lid: 1, brow: -0.9, mouth: 0.8, curl: -1 };

export function createOctopus(): BossView {
  const group = new Group(), head = createHead(blankMaps()), limbs = createLimbs(blankMaps()), arms = createArms(limbs.data);
  const effects = effectMaterial(), sprites = new Sprites(effects, 256, 4), crumbs = new Crumbs(140);
  const ballLook = toy({ gloss: 1, rim: 0xb060ff, glow: 0.25, clear: true }), round = new SphereGeometry(1, 16, 10), rough = new SphereGeometry(1, 10, 6), balls = new InstancedMesh(round, ballLook, BALLS + 1);
  const INK = new Color(0x2a0f44), SKIN = new Color(0xb02a3c);
  group.name = "octopus";
  balls.frustumCulled = false;
  group.add(head.mesh, limbs.mesh, balls, sprites.mesh);
  const place = new Matrix4(), around = new Matrix4(), turn = new Euler(0, 0, 0, "YXZ"), one = new Matrix4(), size3 = new Vector3(), soft = new Vector3();
  let known: Boss | null = null, here = false, few = false, jelly = 0, jellyV = 0, rattle = 0, open = 0, broken = 0, call = 0, fly = 0, spit = 0, wasHeld = 0, ripe = 0;
  let armShapes: { near: BufferGeometry; far: BufferGeometry } | null = null;

  function play(boss: Boss, frame: Frame): void {
    const { dt, time } = frame, { act, actT } = boss, hurt = boss.hurtT < 0.38 && act === "held";
    // When its arm was caught, no blow comes, and he can only look on.
    const lost = act === "armSwing" && boss.data[4] < 0 && boss.data[7] < 0;
    const f = hurt ? HURT : lost ? FACES.armTrapped : FACES[act] ?? PROUD, rate = hurt ? 30 : 9, dizzy = act === "dizzy";
    const blink = act === "idle" || act === "armUp" ? Math.max(0, sin(time * 1.7) - 0.985) * 60 : 0;
    head.face.x = toward(head.face.x, Math.min(1, f.lid + blink), rate, dt);
    head.face.y = toward(head.face.y, f.brow, rate, dt);
    // He looks at the swimmer, and up at his hat when it leaves him.
    const up = act === "held" && !hurt ? 0.32 * Math.max(0, sin(time * 2.6)) : 0;
    head.face.z = toward(head.face.z, dizzy ? 0.5 * cos(time * 8) : clamp((frame.x - boss.x) * 0.07, -0.4, 0.4), 12, dt);
    head.face.w = toward(head.face.w, dizzy ? 0.4 * sin(time * 8) : clamp((boss.y - frame.y) * 0.07, -0.25, 0.25) - up, 12, dt);
    head.mood.set(toward(head.mood.x, f.mouth, rate, dt), toward(head.mood.y, f.curl, 7, dt), 0.05 * sin(time * 2) + 0.16 * (act === "inkUp" ? smooth(0, 1.3, actT) : 0), time);

    // The lid of the chest: it flies open with a swing and claps shut.
    const wants = act === "held" ? 1 : act === "dizzy" || act === "leave" ? 0.16 : act === "armTrapped" && boss.data[0] >= boss.data[1] ? 0.25 : 0;
    open = toward(open, wants, wants > open ? 9 : 13, dt);
    rattle *= Math.exp(-5 * dt);
    fly = act === "leave" ? fly + dt : 0;
    const shake = (0.05 * open + rattle * 0.1) * sin(time * 27);
    head.hat.set(1.12 * open + shake + (act === "held" ? 0.12 * Math.exp(-actT * 3) * cos(actT * 14) : 0), 0.32 * open + 0.05 * Math.abs(shake), fly, 0.04 * sin(time * 1.3) + rattle * 0.12 * sin(time * 19) + (dizzy ? 0.2 * sin(time * 3) : 0));
    broken = Math.min(boss.stage, broken + dt * 0.9);
    call = toward(call, smooth(1, 3, boss.missed ?? 0), 4, dt);
    const flash = act === "held" || boss.stage ? Math.exp(-boss.hurtT * 11) : 0;
    head.shine.set(0.15 + open * (1.05 + 0.2 * sin(time * 7) + 0.5 * call) + 1.6 * flash * open, 1 + open * (0.12 + 0.05 * sin(time * 7)) - 0.12 * flash * open, 0.05 + 0.5 * open, broken);
    // As the real animal he shows with his color what he is about to do: before the ink he turns violet.
    ripe = toward(ripe, act === "inkUp" ? smooth(0, 1.1, actT) : act === "ink" ? 0.5 * Math.exp(-actT * 2) : 0, 8, dt);
    const beat = 1 + 0.12 * ripe * sin(time * 14);
    head.color.setRGB((1 - 0.38 * ripe) * beat + 0.6 * flash, 1 - 0.35 * ripe + 0.3 * flash, (1 + 3.6 * ripe) * beat + 0.45 * flash);
    (limbs.material.uniforms.uColor.value as Color).copy(head.color);
  }

  function stand(boss: Boss, frame: Frame): void {
    const { time, lead, reduced } = frame, { act, actT, actLong } = boss, dt = Math.min(frame.dt, 0.033);
    jellyV += (-jelly * 210 - jellyV * 8.5) * dt;
    jelly = clamp(jelly + jellyV * dt, -0.3, 0.3);
    const swell = act === "inkUp" ? smooth(0, 1, actT / Math.max(actLong, 0.1)) : 0, tremble = swell && !reduced ? 0.06 * swell : 0;
    const x = boss.x + (boss.vx ?? 0) * lead + tremble * sin(time * 57), y = boss.y + (boss.vy ?? 0) * lead + 0.14 * sin(time * 1.4) + tremble * sin(time * 49), z = frame.z - boss.z - (boss.vz ?? 0) * lead - 0.9 * Math.exp(-boss.hurtT * 7) * open;
    // Proud: chin up. He leans into a blow, throws his head back in alarm, and flees with his back first.
    const nod = act === "armSwing" && (boss.data[4] >= 0 || boss.data[7] >= 0) ? 0.2 * smooth(0, 0.3, actT) : act === "inkUp" ? -0.22 * swell : act === "ink" ? 0.25 * Math.exp(-actT * 3) : act === "held" ? 0.05 * sin(time * 9) : act === "leave" ? 0.5 : -0.05;
    const lean = act === "dizzy" ? 0.3 * sin(time * 3.1) : act === "held" ? 0.1 * sin(time * 5.2) : 0.05 * sin(time * 1.1) - (boss.vx ?? 0) * 0.03;
    turn.set(boss.pitch + nod, boss.yaw, lean);
    const breath = 0.015 * sin(time * 2), up = SIZE * (1 + jelly + breath) * (1 + 0.1 * swell), wide = SIZE * (1 - jelly * 0.5 - breath * 0.5) * (1 + 0.16 * swell);
    around.makeRotationFromEuler(turn).multiply(one.makeTranslation(0, LOWER * SIZE, 0)).multiply(one.makeScale(wide, up, wide));
    place.makeTranslation(x, y, z);
    head.mesh.matrix.multiplyMatrices(place, around);
    head.mesh.matrixWorldNeedsUpdate = true;
    soft.set(SOFT.way[0], SOFT.way[1], SOFT.way[2]).multiplyScalar(SOFT.far).applyMatrix4(head.mesh.matrix);
  }

  /** Balls of ink, and until the sculpt is here one large ball in his place. */
  function thrown(boss: Boss, frame: Frame): void {
    const { swim, lead, time } = frame, { me } = swim;
    let n = 0;
    if (!head.mesh.visible) { balls.setMatrixAt(n, one.makeScale(SIZE, SIZE, SIZE).setPosition(boss.x, boss.y, frame.z - boss.z)); balls.setColorAt(n++, SKIN); }
    for (const b of swim.bubbles) {
      if (!b.foe || n > BALLS) continue;
      const x = b.x + b.vx * lead, y = b.y + b.vy * lead, z = frame.z - b.z - b.vz * lead, r = b.r * 1.1 * Math.min(1, 0.3 + b.age * 5), w = 0.12 * sin(time * 13 + b.id);
      turn.set(time * 2 + b.id, time * 3, 0);
      balls.setMatrixAt(n, one.makeRotationFromEuler(turn).scale(size3.set(r * (1 + w), r * (1 - w), r)).setPosition(x, y, z)); balls.setColorAt(n++, INK);
      glows.add(x, y, z - 0.4, 1.7, 0xa040ff, 0.65);
      if (frame.dt > 0 && crumbs.random() < frame.dt * 14 * crumbs.plenty) { const c = crumbs.add(SHAPE.dot, x, y, b.z + 0.4, 0.5, 0.55, 0.8, TRAIL, 0.7); c.fade = 0.9; c.vz = me.speed * 0.4; }
      const until = (b.z - me.z) / Math.max(me.speed - b.vz, 1);
      landing(sprites, b.x + b.vx * until, b.y + b.vy * until, until);
    }
    balls.count = n;
    balls.visible = n > 0;
    balls.instanceMatrix.needsUpdate = true;
    if (balls.instanceColor) balls.instanceColor.needsUpdate = true;
  }

  function tell(boss: Boss, frame: Frame): void {
    const { act, actT, actLong, data } = boss, e = place.elements, bx = e[12], by = e[13], bz = e[14];
    band(sprites, boss, frame, 4); band(sprites, boss, frame, 7);
    let held = 0;
    arms.arms.forEach((arm, i) => {
      const ax = bx + arm.tip.x, ay = by + arm.tip.y, az = bz + arm.tip.z;
      if (act === "armUp" && slotOf(boss, i) >= 0) waiting(sprites, ax, ay, az, frame, smooth(0.35, 0.9, arm.out));
      if (act === "armSwing" && slotOf(boss, i) >= 0 && frame.dt > 0) stream(ax, ay, frame.z - az, frame);
      holding(sprites, arm, ax, ay, az, frame, i);
      if (arm.held > 0) held++;
    });
    if (held < wasHeld) free(boss);
    wasHeld = held;
    cloud(sprites, bx, by, bz, frame, (data[2] ?? 0) * (act === "leave" ? 0.75 : 1), act === "leave" ? 3 : 1.6);
    if (act === "inkUp") threat(sprites, bx, by - 0.3, bz + 1.2, SIZE * 1.35, smooth(0, 1, actT / actLong), smooth(0, 0.2, actT), 0.1 * sin(frame.time * 2));
    bare(sprites, soft.x, soft.y, soft.z, frame, act === "held" ? open : 0, call);
    if (act === "dizzy") stars(sprites, bx, by + 0.9, bz, SIZE * 1.1, frame.time);
  }

  /** A blow drags air behind it. */
  function stream(x: number, y: number, z: number, frame: Frame): void {
    for (let i = crumbs.some(3); i > 0; i--) {
      const s = crumbs.random(0.08, 0.24), c = crumbs.add(SHAPE.bubble, x + crumbs.random(-0.6, 0.6), y + crumbs.random(-0.6, 0.6), z + crumbs.random(-0.5, 2), crumbs.random(0.4, 0.8), s, s * 1.3, AIR, 0.9);
      c.vz = frame.swim.me.speed; c.lift = 2.4; c.drag = 1.5; c.vx = crumbs.random(-1, 1); c.vy = crumbs.random(-1, 1);
    }
  }
  /** The bubbles burst when he tears himself free. */
  function free(boss: Boss): void {
    for (const arm of arms.arms) if (arm.taut > 0.5 && arm.held <= 0) fizz(crumbs, boss.x + arm.tip.x, boss.y + arm.tip.y, boss.z - arm.tip.z, 9, 6, 0.24, 1);
  }
  function breathe(boss: Boss, frame: Frame): void {
    const { act } = boss;
    spit += frame.dt * (act === "leave" ? 70 : act === "held" ? 9 : act === "inkUp" ? 0 : 2.5);
    for (; spit > 1; spit -= 1) {
      const jet = act === "leave", sooty = jet && crumbs.random() < 0.5, s = crumbs.random(0.08, jet ? 0.36 : 0.18), e = head.mesh.matrix.elements, c = crumbs.add(sooty ? SHAPE.dot : SHAPE.bubble, e[12] + crumbs.random(-0.4, 0.4), e[13] - 1.3, boss.z - 1.7, crumbs.random(0.6, 1.3), s, s * 1.5, sooty ? SOOT : AIR, 0.9);
      c.lift = 2.4; c.drag = 1.6; c.vz = (boss.vz ?? 0) - (jet ? 10 : 1); c.vx = crumbs.random(-1, 1) * (jet ? 3 : 0.4); c.vy = crumbs.random(-0.6, 0.8);
    }
  }
  /** On the lowest tier the arms take their light shape. The head is near the middle of the picture and keeps its own. */
  function fit(): void {
    if (armShapes) limbs.mesh.geometry = few ? armShapes.far : armShapes.near;
  }

  return {
    group,
    async prepare() {},
    async load() {
      const model = await loadModel("boss-octopus"), skin = model.part("boss-octopus"), arm = model.part("arm");
      for (const g of [skin.near, arm.near, arm.far]) unpack(g);
      for (const { material } of [head, limbs]) { material.uniforms.uMap.value = skin.maps.map; material.uniforms.uRelief.value = skin.maps.relief; }
      head.mesh.geometry = skin.near;
      armShapes = { near: arm.near, far: arm.far };
      fit();
      here = true;
    },
    update(boss, frame) {
      if (known !== boss) { known = boss; broken = boss.stage; jelly = jellyV = rattle = open = fly = wasHeld = ripe = 0; crumbs.clear(); arms.reset(); }
      head.mesh.visible = limbs.mesh.visible ||= here && materialMapsReady(head.material) && materialMapsReady(limbs.material);
      sprites.begin();
      play(boss, frame);
      stand(boss, frame);
      arms.update(boss, around, frame, boss.act === "arrive" ? smooth(1, 2.1, boss.actT) : 1);
      limbs.send(place);
      if (frame.dt > 0) breathe(boss, frame);
      tell(boss, frame);
      thrown(boss, frame);
      crumbs.update(frame, sprites, sprites);
      sprites.end();
    },
    event(event: SwimEvent, frame) {
      const boss = frame.swim.boss!;
      if (event.type === "bossHurt") {
        if (event.part === "head") {
          jellyV -= 5;
          rattle = 1;
          ripple(crumbs, event.x, event.y, event.z - 1.6, 0.6, 3.6, 0.5, GOLD);
          sparks(crumbs, event.x, event.y, event.z - 1.8, 12, 11, 0.42, GOLD, 0.8);
          fizz(crumbs, event.x, event.y, event.z - 1.6, 10, 7, 0.24, 0.6);
        } else { jellyV += 3; trap(crumbs, event.x, event.y, event.z, 1.4); }
      }
      // His hat turned the bubble away: it only jumps a little.
      if (event.type === "bounce" && event.by !== "swimmer" && Math.abs(event.z - boss.z) < 4) { rattle = Math.max(rattle, 0.55); jellyV += 0.8; }
      if (event.type === "bossAct") {
        jellyV += event.act === "inkUp" ? 2.4 : event.act === "ink" ? -6 : event.act === "held" ? 4 : event.act === "armSwing" ? -3 : 0.8;
        if (event.act === "held") { ripple(crumbs, boss.x, boss.y + 1, boss.z - 2, 1, 5, 0.6, GOLD); fizz(crumbs, boss.x, boss.y + 1.4, boss.z - 1.5, 18, 8, 0.28, 1.4); }
        if (event.act === "back") { rattle = 1; jellyV -= 4; ripple(crumbs, boss.x, boss.y, boss.z - 2, 1.5, 6, 0.5, CYAN); }
        if (event.act === "ink") ripple(crumbs, boss.x, boss.y - 1, boss.z - 2, 1, 4.5, 0.5, HOT);
      }
      if (event.type === "bossStage" || event.type === "bossOut") {
        jellyV -= 7;
        rattle = 1.4;
        ripple(crumbs, boss.x, boss.y, boss.z - 2.5, 1.5, 7, 0.8, GOLD);
        ripple(crumbs, boss.x, boss.y, boss.z - 2.5, 1, 5, 0.7, WHITE, 0.8, 0.12);
        sparks(crumbs, boss.x, boss.y, boss.z - 2.5, 16, 13, 0.6, GOLD, 0.9);
        fizz(crumbs, boss.x, boss.y, boss.z - 2, 24, 10, 0.3, 1.5);
      }
    },
    setTier(tier) { few = tier === "low"; balls.geometry = few ? rough : round; crumbs.plenty = few ? 0.5 : 1; fit(); },
    dispose() { limbs.dispose(); head.material.dispose(); sprites.dispose(); effects.dispose(); ballLook.dispose(); round.dispose(); rough.dispose(); balls.dispose(); },
  };
}

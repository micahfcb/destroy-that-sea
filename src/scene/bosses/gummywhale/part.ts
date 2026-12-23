/**
 * Plays the gummy whale. The rules say what it does (act), what its mouth, heart and walls do (data) and where it is. This
 * file adds the acting, the way into the mouth and out again, and the signs. data 0 changes the place: up to a half the
 * whale swims in the sea, over it the swimmer is in the cave, and `boss.x, y, z` is the heart.
 */
import { DynamicDrawUsage, Euler, Group, IcosahedronGeometry, InstancedMesh, Matrix4, BufferAttribute, Vector3 } from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { Boss, SwimEvent } from "../../../contract.ts";
import { Crumbs } from "../../creatures/effects/crumbs.ts";
import { AIR, GOLD, HOT, WHITE, fizz, ripple, sparks } from "../../creatures/effects/recipes.ts";
import { rgb } from "../../creatures/build/model.ts";
import { SHAPE } from "../../creatures/effects/shapes.glsl.ts";
import { ink, threat } from "../../creatures/effects/signs.ts";
import { Sprites, effectMaterial } from "../../creatures/effects/sprites.ts";
import { clamp, mix, smooth, toward } from "../../ease.ts";
import { cover, glows, lamps } from "../../kit.ts";
import type { Frame } from "../../parts.ts";
import type { BossView } from "../view.ts";
import { createCave, RIB } from "./cave.ts";
import { gummy } from "./gummy.ts";
import { createHeart } from "./heart.ts";
import { light } from "./place.ts";
import { MOUTH, createWhale } from "./whale.ts";

const { sin, cos, exp } = Math;
/** Metres for one unit of the sculpt. It is wider than the ball of the rules, because nobody can touch it there. */
const SIZE = 5, HEART = 2.0, BALLS = 24;
/** Half height of the free space between the soft walls, as in the rules. */
const SPACE = 1.75;
const ROSE = rgb(0xff5a6a), HONEY = rgb(0xffb050);

/** The face of each act. lid: -0.6 wide open to 1 shut. tilt: -1 sad to 1 sly. fins: how far they beat. */
type Face = { lid: number; tilt: number; fins: number; beat: number };
const CALM: Face = { lid: 0.42, tilt: 0.12, fins: 0.18, beat: 1.5 };
const FACES: Record<string, Face> = {
  arrive: { lid: 0.62, tilt: 0.05, fins: 0.30, beat: 2.2 }, squirtUp: { lid: 0.30, tilt: 0.75, fins: 0.10, beat: 1.2 }, squirt: { lid: 0.72, tilt: 0.5, fins: 0.35, beat: 3.4 },
  suckIn: { lid: -0.42, tilt: -0.2, fins: 0.42, beat: 4 }, swallow: { lid: -0.2, tilt: 0.4, fins: 0.4, beat: 4 }, burp: { lid: 0.9, tilt: -0.5, fins: 0.5, beat: 3 },
  dizzy: { lid: 0.35, tilt: -0.8, fins: 0.15, beat: 1.2 }, leave: { lid: -0.5, tilt: -0.9, fins: 0.75, beat: 11 }, dive: { lid: 0.6, tilt: -0.3, fins: 0.4, beat: 4 },
};

export function createGummywhale(): BossView {
  const group = new Group(), whale = createWhale(), heart = createHeart(), cave = createCave();
  const material = effectMaterial(), sprites = new Sprites(material, 256, 4), crumbs = new Crumbs(150);
  const ball = mergeVertices(new IcosahedronGeometry(1, 2).deleteAttribute("uv").deleteAttribute("normal")), corners = ball.attributes.position.count;
  ball.setAttribute("normal", ball.attributes.position.clone());
  ball.setAttribute("aTone", new BufferAttribute(Float32Array.from({ length: corners * 4 }, (_, i) => [1, 0.17, 0.03, 0.6][i % 4]), 4));
  const juiceLook = gummy({ bubbles: 0.3, vertex: { bend: "vLit = 1.05; vBare = 1.0; transformed *= 1.0 + 0.09 * sin(position.y * 3.0 + uTime * 17.0 + instanceMatrix[3].x * 3.0);" } });
  juiceLook.core.set(0, 0, 0, 0.4);
  const juice = new InstancedMesh(ball, juiceLook, BALLS);
  juice.instanceMatrix.setUsage(DynamicDrawUsage); juice.frustumCulled = false; juice.count = 0;
  group.name = "gummywhale";
  group.add(cave.mesh, whale.mesh, heart.mesh, juice, sprites.mesh);

  const place = new Matrix4(), turn = new Euler(0, 0, 0, "YXZ"), mouth = new Vector3(), size3 = new Vector3();
  let known: Boss | null = null, near = 0, jelly = 0, jellyV = 0, beat = 0, cheeks = 0, point = 0, puff = 0, curl = 0.5, air = 0, slide = 0, knock = 0, open = 0, k = SIZE;

  function wobble(dt: number): void {
    jellyV += (-jelly * 150 - jellyV * 5.5) * dt;
    jelly = clamp(jelly + jellyV * dt, -0.35, 0.35);
    knock = Math.max(0, knock - dt * 2.4);
  }

  /** How far the whale has come over the camera: 0 at its place, 1 when its lips have passed the eye. */
  function reach(boss: Boss, dt: number): number {
    const inside = boss.data[0] ?? 0;
    if (inside > 0.5) near = 1;
    else if (boss.act === "swallow") near = smooth(0.02, 0.92, boss.actT) ** 1.5;
    else near = Math.max(0, near - dt / 0.62);
    return boss.act === "swallow" ? near : near * near * (3 - 2 * near);
  }

  function swimIt(boss: Boss, frame: Frame, close: number): void {
    const { dt, time } = frame, { act, actT, actLong, data } = boss, f = FACES[act] ?? CALM, hurt = boss.hurtT < 0.35;
    const blink = f === CALM || act === "arrive" ? Math.max(0, sin(time * 1.3) - 0.985) * 60 : 0;
    whale.face.x = toward(whale.face.x, hurt ? 1 : Math.min(1, f.lid + blink), 9, dt);
    whale.face.y = toward(whale.face.y, f.tilt * 0.42, 8, dt);
    const dizzy = act === "dizzy";
    whale.face.z = toward(whale.face.z, dizzy ? 0.5 * cos(time * 7) : clamp((frame.x - boss.x) * 0.05, -0.35, 0.35), 8, dt);
    whale.face.w = toward(whale.face.w, dizzy ? 0.4 * sin(time * 7) : clamp((boss.y - frame.y) * 0.06, -0.25, 0.3), 8, dt);
    beat += dt * f.beat;
    const swells = act === "squirtUp" ? smooth(0, 0.9, actT / actLong) : act === "squirt" ? 0.8 * exp(-actT * 3.2) : act === "leave" ? 0.7 : act === "burp" ? 0.8 * exp(-Math.max(0, actT - 0.4) * 4) : 0;
    cheeks = toward(cheeks, swells, 14, dt);
    point = toward(point, act === "squirtUp" || act === "squirt" ? 1 : act === "leave" ? 0.7 : 0, 9, dt);
    puff = toward(puff, act === "leave" ? 1 : act === "dizzy" ? 0.12 : 0, act === "leave" ? 2.4 : 5, dt);
    curl = toward(curl, act === "leave" || act === "suckIn" || act === "swallow" ? 0 : 0.62 * sin(time * 0.42 + 0.9), 1.6, dt);
    const spit = act === "squirt" ? 0.7 * exp(-actT * 4) : 0;
    whale.mouth.set(Math.max(clamp((data[1] ?? 0) * (1 - point * 0.85)), close) + spit, point, cheeks * (1 + 0.05 * sin(time * 23)), puff);
    whale.swim.set(beat, mix(0.55, 1, f.fins), curl, 0.10 + f.fins * sin(beat * 0.8));
    whale.wobble.value = jelly;
    whale.look.warm.setRGB(1, 0.86, 0.72).multiplyScalar(1 - 0.6 * smooth(0.5, 0.84, close)); // the end of the throat is dark, so one does not see it go
    // In its body one can see the heart: that is where the way leads.
    const pulse = Math.max(0, sin(time * 2.6)) ** 6;
    whale.look.core.set(0, -0.1, -0.05, 0.30 + 0.30 * pulse + 0.25 * (data[1] ?? 0) * (1 - point) + 0.3 * cheeks);
    whale.flash.value = 0.5 * exp(-boss.hurtT * 9);

    const tremble = act === "squirtUp" && !frame.reduced ? 0.10 * smooth(0.4, 1, actT / actLong) : 0;
    let x = boss.x + (boss.vx ?? 0) * frame.lead + tremble * sin(time * 53), y = boss.y + (boss.vy ?? 0) * frame.lead + 0.16 * sin(time * 0.9) - 2.4 * puff, z = frame.z - boss.z - (boss.vz ?? 0) * frame.lead;
    // The mouth comes over the camera, and grows to be as wide as the cave behind it.
    const { position: eye } = frame.camera;
    k = SIZE * mix(1, 2.1, close);
    x = mix(x, eye.x, close); y = mix(y, eye.y - (MOUTH.y - 0.12) * k, close); z = mix(z, eye.z + 1.5 - MOUTH.z * k * 0.3, close * close);
    const recoil = act === "squirt" ? -1.1 * exp(-actT * 4) : act === "suckIn" ? 0.8 * smooth(0, 1, actT) : act === "burp" ? -1.5 * exp(-Math.max(0, actT - 0.5) * 3) : 0;
    const nod = act === "squirtUp" ? 0.14 * smooth(0, 1, actT) : act === "squirt" ? -0.10 * exp(-actT * 3) : act === "suckIn" ? -0.10 : act === "arrive" ? -0.35 * (1 - smooth(0.4, 1, actT / actLong)) : 0;
    const roll = act === "leave" ? actT * 5.5 : dizzy ? 0.22 * sin(time * 2.6) : 0.05 * sin(time * 0.7);
    turn.set(boss.pitch + nod * (1 - close), boss.yaw + (1 - close) * (0.20 * sin(time * 0.37) + (act === "leave" ? 0.6 * sin(actT * 9) : 0)), roll);
    const shrink = act === "leave" ? 1 - 0.55 * smooth(0.6, 3.4, actT) : 1, breath = 0.014 * sin(time * 1.4);
    place.makeRotationFromEuler(turn);
    whale.mesh.matrix.makeScale(k * shrink * (1 - jelly * 0.35), k * shrink * (1 + jelly * 0.6 + breath), k * shrink * (1 - jelly * 0.3)).premultiply(place).setPosition(x, y, z + recoil);
    whale.mesh.matrixWorldNeedsUpdate = true;
    mouth.set(0, MOUTH.y - 0.1 * whale.mouth.x, MOUTH.z).applyMatrix4(whale.mesh.matrix);
  }

  function beatIt(boss: Boss, frame: Frame): void {
    const { time, dt } = frame, glow = boss.data[2] ?? 0, x = boss.x + (boss.vx ?? 0) * frame.lead, y = boss.y + (boss.vy ?? 0) * frame.lead, z = frame.z - boss.z - (boss.vz ?? 0) * frame.lead;
    // Up to 0.4 it only swells and light shows in its seam. Then it springs open.
    const wants = smooth(0.42, 0.72, glow);
    open = toward(open, wants, wants > open ? 16 : 11, dt);
    const swell = smooth(0, 0.4, glow) * (1 - wants), throb = 0.5 + 0.5 * sin(time * 9), flash = exp(-boss.hurtT * 8), juiceUp = boss.act === "juiceUp" ? smooth(0, 1, boss.actT / boss.actLong) : boss.act === "juice" ? exp(-boss.actT * 3) : 0;
    heart.beat.set(open, swell + juiceUp * (0.8 + 0.5 * throb) + 1.5 * jelly, open * (0.92 + 0.12 * throb), Math.max(0.10, swell, juiceUp) * (1 - open));
    heart.flash.value = 0.85 * flash;
    const s = HEART * (1 + 0.10 * swell + 0.06 * open + jelly * 0.5 + 0.16 * flash), shake = knock * 0.22 * sin(time * 60);
    heart.mesh.position.set(x + shake, y, z - 1.4 * flash * (1 - flash) * 2);
    heart.mesh.rotation.set(0.05 * sin(time * 1.1), 0.10 * sin(time * 0.8), 0.07 * sin(time * 1.3) + 0.2 * jelly);
    heart.mesh.scale.set(s * (1 - jelly * 0.3), s, s);
    cave.heart.set(x, y, z, 0.07 + 0.93 * open + 0.4 * flash + 0.25 * juiceUp);
    cave.look.spot.set(x, y, z + 1, 0.22 + 0.55 * open);
    cave.look.warm.setRGB(1, 0.80, 0.66).multiplyScalar(0.62 + 0.38 * open);
    juiceLook.spot.set(x, y, z, open);
    const seam = Math.max(swell, juiceUp) * (1 - open);
    glows.add(x, y, z - 1.6, 4.6 + 0.8 * open, 0xffa040, 0.85 * open + 0.2 * seam); // behind it, or it would cut the round front of the heart
    glows.add(x, y, z - 2, 9, 0xff7030, 0.34 * open + 0.05);
    lamps.add(x, y, z, 26, 0xffa860, 0.25 + 1.5 * open);
    if (open < 0.3 || boss.act !== "heart") return;
    // "Here, now": thin rings of gold close in on it.
    for (let i = 0; i < 2; i++) {
      const t = (time * 1.1 + i / 2) % 1, b = sprites.start(SHAPE.ring, x, y, z + 1.4, 3.1 - 1.7 * t);
      b.t = t; b.light = 0.35; b.near = 1.2;
      ink(sprites, GOLD, open * 0.85 * smooth(0, 0.3, t) * smooth(1, 0.8, t));
      sprites.put();
    }
  }

  /** The two soft walls, and what stays free between them: a lane of light with bubbles that flow through it. */
  function press(boss: Boss, frame: Frame): void {
    const { data, act, actT, actLong } = boss, walls = data[4] ?? 0, y = data[3] ?? 0;
    cave.press.set(y, clamp(walls), open, 0);
    if (walls < 0.04) return;
    const tell = act === "pressUp", k = tell ? smooth(0, 1, actT / actLong) : 1, strong = smooth(0.04, 0.3, walls);
    for (const side of [-1, 1]) for (let i = 0; i < 2; i++) {
      const b = sprites.start(SHAPE.streak, frame.x * 0.6, y + side * (SPACE + 0.1 + i * 0.12), 0.2 - i * 2.5, i ? 0.10 : 0.06);
      b.wayX = 9; b.near = 0.6; b.light = 0.4;
      ink(sprites, HOT, strong * (0.45 + 0.5 * k) * (i ? 0.35 : 1));
      sprites.put();
    }
    for (let i = 0; i < 22; i++) {
      const t = (frame.time * 0.8 + i * 0.618) % 1, x = ((i * 0.381) % 1 - 0.5) * 15, up = (((i * 0.727) % 1) - 0.5) * 2.7, b = sprites.start(i % 3 ? SHAPE.streak : SHAPE.bubble, x, y + up, mix(-20, 2, t), i % 3 ? 0.035 : 0.12);
      if (i % 3) { b.wayZ = 0.9; b.wayX = 0.001; b.light = 0.7; }
      ink(sprites, i % 3 ? HONEY : WHITE, strong * 0.75 * smooth(0, 0.2, t) * smooth(1, 0.85, t));
      sprites.put();
    }
    // Who is outside of it sees where to go.
    if (tell && Math.abs(frame.y - y) > SPACE) {
      const way = Math.sign(y - frame.y);
      for (let i = 0; i < 4; i++) {
        const t = (frame.time * 1.3 + i / 4) % 1, b = sprites.start(SHAPE.streak, frame.x + (i % 2 ? 0.7 : -0.7), frame.y + way * mix(0.6, Math.abs(frame.y - y), t), 0, 0.07);
        b.wayY = way * 0.42; b.wayX = 0.001; b.light = 0.6; b.near = 0.8;
        ink(sprites, WHITE, 0.8 * smooth(0, 0.25, t) * smooth(1, 0.75, t));
        sprites.put();
      }
    }
  }

  /** Bubbles of the drink that the cave is full of. They drift past, so that one feels how it flows. */
  function drift(frame: Frame, k: number): void {
    for (let i = 0; i < 26; i++) {
      const t = (frame.time * 0.13 * (0.7 + ((i * 0.37) % 1) * 0.6) + i * 0.618) % 1, a = i * 2.4, r = 3 + ((i * 0.77) % 1) * 7, z = mix(-38, 3, t);
      sprites.start(SHAPE.bubble, cos(a) * r * 1.2, -5.2 + sin(a) * r * 0.62 + 0.4 * sin(frame.time + i), z, 0.07 + 0.22 * ((i * 0.53) % 1) ** 2);
      ink(sprites, i % 4 ? HONEY : WHITE, 0.8 * k * smooth(0, 0.2, t) * smooth(1, 0.9, t));
      sprites.put();
    }
  }

  /** The sea runs into the open mouth. */
  function suck(boss: Boss, frame: Frame): void {
    const wide = whale.mouth.x * (1 - point), { time } = frame;
    if (wide < 0.2 || (boss.act !== "suckIn" && boss.act !== "swallow")) return;
    for (let i = 0; i < 46; i++) {
      const t = (time * 0.85 + i * 0.618) % 1, far = (1 - t) ** 1.7, a = i * 2.4 + t * 1.6, w = (1.5 + (i % 5) * 1.5) * far * 1.5 + 0.8, bubble = i % 3 === 0;
      const x = mouth.x + cos(a) * w, y = mouth.y + sin(a) * w * 0.8, z = mouth.z + (frame.camera.position.z - 3 - mouth.z) * far - 1;
      const b = sprites.start(bubble ? SHAPE.bubble : SHAPE.streak, x, Math.min(y, -0.2), z, bubble ? 0.13 + 0.12 * ((i * 0.37) % 1) : 0.05);
      if (!bubble) { b.wayX = -cos(a) * w * 0.22; b.wayY = -sin(a) * w * 0.18; b.wayZ = -2.4 * far - 0.4; b.light = 0.6; }
      ink(sprites, i % 4 ? AIR : ROSE, wide * smooth(0, 0.25, t) * smooth(1, 0.85, t));
      sprites.put();
    }
    glows.add(mouth.x, mouth.y, mouth.z - 1, 0.75 * k * wide, 0xff6a34, 0.42 * wide);
  }

  /** Balls of juice, and a faint ring where each will pass the swimmer. */
  function thrown(frame: Frame): void {
    const { swim, lead, time } = frame, { me } = swim;
    let n = 0;
    for (const b of swim.bubbles) {
      if (!b.foe || b.skin !== "juice" || n >= BALLS) continue;
      const x = b.x + b.vx * lead, y = b.y + b.vy * lead, z = frame.z - b.z - b.vz * lead, size = b.r * 1.12 * Math.min(1, 0.3 + b.age * 4) * smooth(2.6, 0.6, z); // what has passed must not fill the picture
      if (size < 0.02) continue;
      turn.set(time * 2 + b.id, b.id, time * 1.5);
      juice.setMatrixAt(n++, place.makeRotationFromEuler(turn).scale(size3.setScalar(size)).setPosition(x, y, z));
      glows.add(x, y, z, 1.05, 0xff5a1e, 0.5);
      // Drops tear off behind it.
      for (let i = 1; i < 4; i++) {
        const s = sprites.start(SHAPE.dot, x - b.vx * 0.035 * i, y - b.vy * 0.035 * i + 0.05 * sin(time * 20 + i + b.id), z - 0.62 * i, size * (0.85 - 0.18 * i));
        s.light = 0.5; ink(sprites, HOT, 0.6 - 0.14 * i); sprites.put();
      }
      const until = (b.z - me.z) / Math.max(me.speed - b.vz, 1);
      if (until < 0.03) continue;
      const soon = smooth(1.5, 0.35, until), mark = sprites.start(SHAPE.ring, b.x + b.vx * until, b.y + b.vy * until, 0, 1 - 0.4 * soon);
      mark.t = 0.75;
      ink(sprites, HOT, 0.25 + 0.7 * soon);
      sprites.put();
    }
    juice.count = n;
    juice.visible = n > 0;
    if (n) juice.instanceMatrix.needsUpdate = true;
  }

  function trouble(boss: Boss, frame: Frame, inside: boolean): void {
    const { act, actT, actLong } = boss, z = frame.z - boss.z;
    if (boss.tell && act === "squirtUp") threat(sprites, mouth.x, mouth.y, mouth.z + 0.5, 3.4, smooth(0, 1, actT / actLong), smooth(0, 0.2, actT), 0.1 * sin(frame.time * 2));
    if (boss.tell && act === "juiceUp") threat(sprites, boss.x, boss.y, z + 1, 2.3, smooth(0, 1, actT / actLong), smooth(0, 0.2, actT), 0.1 * sin(frame.time * 2));
    // Larger stars than the usual ones: its head is as big as a house, and they fly under the surface of the water.
    if (act === "dizzy" && !inside) for (let i = 0; i < 6; i++) {
      const w = i * 1.047 + frame.time * 3.2, b = sprites.start(SHAPE.star, boss.x + 4.6 * cos(w), Math.min(boss.y + 3.6, -1.2) + 0.7 * sin(w), z + 3.5 + 3.2 * sin(w), 0.62);
      b.turn = frame.time * 2 + i; b.near = 0.8; b.light = 0.5;
      ink(sprites, GOLD, smooth(0, 0.2, actT) * smooth(actLong, actLong - 0.3, actT));
      sprites.put();
    }
  }

  /** Air: from the blowhole while it rests, and a long squeaking jet when it flies away. */
  function breathe(boss: Boss, frame: Frame, inside: boolean): void {
    if (inside) return;
    const jet = boss.act === "leave", rise = boss.act === "arrive";
    air += frame.dt * (jet ? 70 : rise ? 60 : 3);
    for (; air > 1; air -= 1) {
      const s = crumbs.random(0.1, jet ? 0.42 : rise ? 0.4 : 0.24), wide = rise ? SIZE : 0.4;
      const c = crumbs.add(SHAPE.bubble, (jet ? mouth.x : boss.x) + crumbs.random(-wide, wide), jet ? mouth.y : boss.y + (rise ? crumbs.random(-4, 2) : SIZE * 0.85), jet ? frame.z - mouth.z : boss.z + crumbs.random(-1, 1), crumbs.random(0.7, 1.5), s, s * 1.4, AIR, 0.95);
      c.lift = 2.4; c.drag = 1.4; c.vz = (boss.vz ?? 0) - (jet ? 10 : 0); c.vx = crumbs.random(-1, 1) * (jet ? 3 : 0.5); c.vy = rise ? (boss.vy ?? 0) * 0.5 : crumbs.random(0, 1.4);
    }
  }

  return {
    group,
    async prepare() {},
    async load() { await Promise.all([whale.load(), heart.load()]); },
    update(boss, frame) {
      if (known !== boss) { known = boss; near = jelly = jellyV = cheeks = point = puff = knock = open = 0; crumbs.clear(); }
      const { data } = boss, k = clamp(data[0] ?? 0), inside = k > 0.5;
      sprites.begin();
      wobble(Math.min(frame.dt, 0.033));
      const close = reach(boss, frame.dt), closed = inside || close > 0.6;
      swimIt(boss, frame, close);
      whale.mesh.visible = !inside && close < 0.84 && whale.ready();
      // The walls of the cave are there as soon as the lips are around the eye, so that no water is seen beside them.
      cave.mesh.visible = closed;
      cave.look.depthWrite = inside; // until then it is only a backdrop, and must not poke through the mouth
      heart.mesh.visible = inside && heart.ready();
      cover.on = closed;
      if (inside) {
        slide = (slide + frame.swim.me.speed * 0.4 * frame.dt) % RIB;
        cave.slide.value = slide;
        beatIt(boss, frame);
        press(boss, frame);
        drift(frame, smooth(0.6, 1, k));
      } else suck(boss, frame);
      // The water warms up while the mouth comes over the eye.
      const warm = inside ? k : Math.max(k, 0.5 * smooth(0.25, 0.62, close));
      light(warm, Math.max(inside ? open : 0, 4 * warm * (1 - warm)));
      whale.look.ahead.value = smooth(0.1, 0.4, close);
      if (frame.dt > 0) breathe(boss, frame, inside);
      trouble(boss, frame, inside);
      thrown(frame);
      crumbs.update(frame, sprites, sprites);
      sprites.end();
    },
    event(event: SwimEvent, frame) {
      const boss = frame.swim.boss!, inside = (boss.data[0] ?? 0) > 0.5;
      if (event.type === "bossHurt") {
        jellyV -= 4.2;
        ripple(crumbs, event.x, event.y, event.z - 1.2, 0.8, 4.2, 0.55, GOLD);
        sparks(crumbs, event.x, event.y, event.z - 1.2, 12, 9, 0.34, HONEY);
        fizz(crumbs, event.x, event.y, event.z - 1, 8, 6, 0.24, 0.6);
      }
      // On the shut heart or the body a bubble only makes it shake.
      if (event.type === "bounce" && event.by !== "swimmer") { jellyV += inside ? 0.7 : 1.3; if (inside) knock = 1; }
      if (event.type === "bossAct") {
        jellyV += { squirt: -4.5, juice: -4, suckIn: 2, belly: 3, burp: -5 }[event.act] ?? 0.8;
        if (event.act === "burp") { fizz(crumbs, frame.x, frame.y, boss.z - 8, 26, 11, 0.36, 3); ripple(crumbs, frame.x, frame.y, frame.z + 9, 1, 8, 0.7, WHITE, 0.7, 0.35); }
        if (event.act === "squirt" || event.act === "juice") ripple(crumbs, boss.x, inside ? boss.y : boss.y + MOUTH.y * SIZE, boss.z - (inside ? 1.5 : 5.5), 0.6, 3.6, 0.45, HOT);
      }
      if (event.type === "bossStage" || event.type === "bossOut") {
        jellyV -= 6;
        for (const [size, color, wait] of [[9, GOLD, 0], [6, WHITE, 0.12]] as const) ripple(crumbs, boss.x, boss.y, boss.z - 3, 1.5, size, 0.8, color, 1, wait);
        sparks(crumbs, boss.x, boss.y, boss.z - 3, 18, 14, 0.6, HONEY, 0.9);
        fizz(crumbs, boss.x, boss.y, boss.z - 2, 24, 10, 0.34, 2);
      }
    },
    setTier(tier) { crumbs.plenty = tier === "low" ? 0.5 : 1; cave.setTier(tier); },
    dispose() { whale.dispose(); heart.dispose(); cave.dispose(); sprites.dispose(); material.dispose(); juice.dispose(); ball.dispose(); juiceLook.dispose(); },
  };
}

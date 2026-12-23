/**
 * What the iron shark fires. A child must never mix them up:
 * - the rocket is blue, long and has a face. It dances, and a bubble around it asks: catch me;
 * - the bomb is red, round and full of thorns. It tumbles and beats, and a red ring shows where it will hit;
 * - a rocket in a bubble turns around and flies home with gold behind it;
 * - sparks fly off a bomb that was shot.
 */
import { Euler, Group, Matrix4, Vector3 } from "three";
import { Shoal, newPose, swimming } from "../../creatures/build/bend.ts";
import { blankMaps, loadAnimal } from "../../creatures/build/sculpted.ts";
import type { Crumbs } from "../../creatures/effects/crumbs.ts";
import { AIR, CYAN, GOLD, HOT, WHITE } from "../../creatures/effects/recipes.ts";
import { rgb } from "../../creatures/build/model.ts";
import { SHAPE } from "../../creatures/effects/shapes.glsl.ts";
import { ink } from "../../creatures/effects/signs.ts";
import type { Sprites } from "../../creatures/effects/sprites.ts";
import { smooth } from "../../ease.ts";
import { glows } from "../../kit.ts";
import type { Frame } from "../../parts.ts";

const { sin, cos, max, min, PI } = Math;
export const BLUE = rgb(0x3aa0ff), RED = rgb(0xff2a22);
/** Two beats and a rest, like a heart. */
const beat = (t: number) => { const k = (t * 1.5) % 1; return Math.exp(-k * 9) + 0.7 * Math.exp(-Math.abs(k - 0.24) * 14); };

export function createFired(sprites: Sprites, crumbs: Crumbs) {
  const group = new Group(), look = swimming({ nose: 1, long: 2, waves: 0 }, { ...blankMaps(), vertexColors: false, clear: true, gloss: 1, rim: 0x6ab8ff });
  const place = new Matrix4(), turn = new Euler(0, 0, 0, "YXZ"), size3 = new Vector3(), pose = newPose();
  let rockets: Shoal | null = null, bombs: Shoal | null = null, owed = 0;

  const put = (shoal: Shoal | null, x: number, y: number, z: number, size: number, glow: number) => {
    place.makeRotationFromEuler(turn).scale(size3.setScalar(size)).setPosition(x, y, z);
    pose.glow = glow;
    shoal?.put(place, pose);
  };
  /** Before the sculpts are here, a ball of light in the right color stands in. */
  const ball = (color: typeof RED, x: number, y: number, z: number, size: number) => { sprites.start(SHAPE.bubble, x, y, z, size); ink(sprites, color, 1); sprites.put(); };
  const ring = (x: number, y: number, z: number, size: number, color: typeof RED, a: number, t = 0.8, near = 0.4) => { const b = sprites.start(SHAPE.ring, x, y, z, size); b.t = t; b.near = near; b.light = 0.35; ink(sprites, color, a); sprites.put(); };

  return {
    group,
    async load() {
      const [r, m] = await Promise.all([loadAnimal(["boss-roboshark-things", "robo-rocket"], [0.2, 1]), loadAnimal(["boss-roboshark-things", "robo-bomb"], [0.2, 1])]);
      look.uniforms.uMap.value = r.maps.map;
      look.uniforms.uRelief.value = r.maps.relief;
      rockets = new Shoal(r.near, look, 8);
      bombs = new Shoal(m.near, look, 8);
      group.add(rockets.mesh, bombs.mesh);
    },
    update(frame: Frame, bossX: number) {
      const { swim, lead, time, dt } = frame, { me } = swim;
      rockets?.begin();
      bombs?.begin();
      owed = min(owed + dt * 34, 3);
      const breath = owed >= 1;
      if (breath) owed -= 1;
      for (const b of swim.bubbles) {
        const home = b.skin === "rocketBack";
        if (!b.foe && !home) continue;
        const x = b.x + b.vx * lead, y = b.y + b.vy * lead, z = frame.z - b.z - b.vz * lead, grow = min(1, 0.35 + b.age * 4), side = b.x > bossX ? 1 : -1;
        const until = (b.z - me.z) / max(me.speed - b.vz, 1);
        if (home) {
          turn.set(-0.2 + 0.1 * sin(time * 9), PI + 0.5 * side, time * 5 + b.id);
          put(rockets, x, y, z, b.r * 0.98, 0.9);
          if (!rockets) ball(BLUE, x, y, z, b.r * 0.6);
          glows.add(x, y, z, 1.5, 0xffc860, 0.28);
          ring(x, y, z, b.r * (1.5 + 0.12 * sin(time * 12)), GOLD, 0.9);
          if (breath) { const c = crumbs.add(SHAPE.star, x, y, b.z - 0.5, 0.7, 0.24, 0.05, crumbs.random() > 0.5 ? GOLD : WHITE, 1); c.light = 0.6; c.spin = 5; c.vx = crumbs.random(-1.4, 1.4); c.vy = crumbs.random(-1.4, 1.4); c.vz = me.speed; }
        } else if (b.skin === "rocket") {
          // It leans to the side, so that its long shape and its face are both seen, and dances a little.
          turn.set(0.12 * sin(time * 6 + b.id), side * 0.72 + 0.16 * sin(time * 4.4 + b.id), 0.4 * sin(time * 5 + b.id * 2));
          put(rockets, x, y, z, b.r * 1.2 * grow, 0.7);
          if (!rockets) ball(BLUE, x, y, z, b.r);
          glows.add(x, y, z, 1.5, 0x2f8dff, 0.38);
          if (z > 1) continue;
          const k = (time * 1.1 + b.id * 0.37) % 1, here = smooth(0.1, 0.4, b.age), far = max(1, -z * 0.055);
          ring(x, y, z, b.r * 1.95 * far * (1 + 0.05 * sin(time * 7)), CYAN, 0.95 * here, 1);
          // The jet behind it, pale and cool.
          const jet = sprites.start(SHAPE.streak, x - side * b.r * 1.25, y, z - b.r * 1.35, 0.2 + 0.04 * sin(time * 40));
          jet.wayX = -side * 0.55; jet.wayZ = -0.62; jet.light = 0.8; ink(sprites, AIR, 0.95 * here); sprites.put();
          ring(x, y, z, b.r * (3.6 - 1.5 * k) * far, CYAN, 0.9 * here * smooth(0, 0.3, k) * smooth(1, 0.8, k), k);
          if (breath) { const s = crumbs.random(0.07, 0.16), c = crumbs.add(SHAPE.bubble, x - side * 0.5, y, b.z + 0.6, 0.8, s, s * 1.4, AIR, 0.95); c.lift = 2; c.drag = 1; c.vz = b.vz * 0.4; }
        } else if (b.skin === "bomb") {
          const heart = beat(time + b.id * 0.31);
          turn.set(time * 2.3 + b.id, time * 1.7, 0);
          put(bombs, x, y, z, b.r * 0.98 * grow * (1 + 0.09 * heart), 0.8 + 1.6 * heart);
          if (!bombs) { const c = sprites.start(SHAPE.burst, x, y, z, b.r * 1.6); c.turn = time * 3; ink(sprites, RED, 1); sprites.put(); }
          glows.add(x, y, z, 1.25 + 0.4 * heart, 0xff2a18, 0.35 + 0.35 * heart);
          if (breath) { const c = crumbs.add(SHAPE.dot, x, y, b.z + 0.5, 0.6, 0.26, 0.05, RED, 0.9); c.light = 0.7; c.vx = crumbs.random(-1, 1); c.vy = crumbs.random(-1, 1); c.vz = b.vz * 0.5; }
          if (until < 0.03) continue;
          const near = smooth(1.7, 0.35, until), mx = b.x + b.vx * until, my = b.y + b.vy * until, mark = sprites.start(SHAPE.aim, mx, my, 0, 1.35 - 0.35 * near);
          mark.t = near; mark.seed = time * -9; mark.near = 1.1; mark.light = 0.1;
          ink(sprites, RED, 0.35 + 0.6 * near);
          sprites.put();
        } else {
          const c = sprites.start(SHAPE.burst, x, y, z, b.r * 2);
          c.turn = time * 4 + b.id; c.light = 0.5; ink(sprites, HOT, 1); sprites.put();
          glows.add(x, y, z, 0.8, 0xff6a20, 0.6);
          if (until > 0.03) ring(b.x + b.vx * until, b.y + b.vy * until, 0, 0.85 - 0.35 * smooth(1.2, 0.3, until), HOT, 0.7, 0.75);
        }
      }
      rockets?.end();
      bombs?.end();
    },
    /** A push of light and air at the barrel. */
    muzzle(x: number, y: number, z: number, friend: boolean) {
      const color = friend ? BLUE : RED, c = crumbs.add(SHAPE.burst, x, y, z, 0.3, 0.5, 1.7, color, 0.9);
      c.quick = 4; c.light = 0.7; c.near = 0.8;
      for (let i = crumbs.some(6); i > 0; i--) { const s = crumbs.random(0.1, 0.24), a = crumbs.random(0, PI * 2), d = crumbs.add(SHAPE.bubble, x, y, z, 0.8, s, s * 1.5, AIR, 0.9); d.vx = cos(a) * 3; d.vy = sin(a) * 3; d.drag = 2.5; d.lift = 2.5; }
    },
    dispose() { rockets?.dispose(); bombs?.dispose(); look.dispose(); },
  };
}

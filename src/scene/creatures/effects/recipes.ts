/** What each happening looks like, made of crumbs. Nothing here flashes: every light rises once and fades. */
import { rgb, type Rgb } from "../build/model.ts";
import type { Crumbs } from "./crumbs.ts";
import { SHAPE } from "./shapes.glsl.ts";

export const WHITE = rgb(0xffffff), FOAM = rgb(0xe8fbff), AIR = rgb(0xbdf0ff), CYAN = rgb(0x38e8ff), GOLD = rgb(0xffc414), PINK = rgb(0xff62d8);
export const DANGER = rgb(0xffb43a), HOT = rgb(0xff6a1a), HEART = rgb(0xff4460), GREEN = rgb(0x4dffa0), VIOLET = rgb(0xa070ff);
/** Longer chains burn from cyan over gold to pink. */
const CHAIN: Rgb[] = [CYAN, CYAN, GOLD, HOT, PINK, VIOLET];
export const chainColor = (chain: number): Rgb => CHAIN[Math.min(chain, CHAIN.length - 1)];

const TURN = Math.PI * 2;

/** Bubbles that burst out in all directions and then rise. */
export function fizz(fx: Crumbs, x: number, y: number, z: number, count: number, speed: number, size: number, spread = 0.2): void {
  for (let i = fx.some(count); i > 0; i--) {
    const a = fx.random(0, TURN), up = fx.random(-1, 1), flat = Math.sqrt(1 - up * up), v = speed * fx.random(0.35, 1), s = size * fx.random(0.4, 1.2);
    const c = fx.add(SHAPE.bubble, x + Math.cos(a) * spread, y + up * spread, z, fx.random(0.6, 1.3), s * 0.5, s, AIR, 0.9);
    c.vx = Math.cos(a) * flat * v; c.vy = up * v; c.vz = Math.sin(a) * flat * v;
    c.drag = 3.4; c.lift = 3.2; c.quick = 4; c.fade = 0.25;
  }
}
export function sparks(fx: Crumbs, x: number, y: number, z: number, count: number, speed: number, size: number, color: Rgb, life = 0.6): void {
  for (let i = fx.some(count); i > 0; i--) {
    const a = fx.random(0, TURN), v = speed * fx.random(0.5, 1);
    const lifeLeft = life * fx.random(0.6, 1), radius = Math.min(0.20, size * fx.random(0.6, 1.3));
    const c = fx.add(SHAPE.spark, x, y, z, lifeLeft, radius, 0, color, 0.7);
    c.vx = Math.cos(a) * v; c.vy = Math.sin(a) * v; c.vz = fx.random(-0.4, 0.4) * v;
    c.drag = 4; c.light = 0.9; c.turn = fx.random(0, 1.5); c.spin = fx.random(-3, 3);
  }
}
export function ripple(fx: Crumbs, x: number, y: number, z: number, from: number, to: number, life: number, color: Rgb, a = 1, wait = 0): void {
  // Wide rings carry the impact to the edges without washing out a face.
  const c = fx.add(SHAPE.ring, x, y, z, life, from, to, color, Math.min(a, 2 / Math.max(2, to)));
  c.quick = 2.6; c.light = 0.3; c.wait = wait; c.near = 0.5; c.fade = 0.8;
}
/** Coins burst out, hang for a moment and fly to the counter. */
export function coins(fx: Crumbs, x: number, y: number, z: number, count: number, speed: number, wait = 0): void {
  for (let i = 0; i < count; i++) {
    const a = (i / count) * TURN + fx.random(0, 0.8), v = speed * fx.random(0.6, 1);
    // These already grow in perspective. Let the swimmer occlude them at their true depth.
    const c = fx.add(SHAPE.coin, x, y, z, fx.random(0.58, 0.8) + i * 0.025, 0.06, 0.055, GOLD);
    c.vx = Math.cos(a) * v; c.vy = Math.sin(a) * v + 1.2; c.vz = fx.random(-1, 2);
    c.drag = 2.8; c.quick = 5; c.counter = 1; c.wait = wait; c.fade = 0.27;
  }
}

/**
 * Keep the flash and torn skin close to the bubble. In a chain, the sparks and coins carry the reward outward.
 */
export function pop(fx: Crumbs, x: number, y: number, z: number, big: number, chain: number, money: number): void {
  const color = chainColor(chain), force = 1 + 0.12 * Math.min(chain - 1, 6), r = Math.min(big * force, 0.75), HOLD = 0.055;
  const breath = fx.add(SHAPE.dot, x, y, z, HOLD + 0.03, r, r * 0.5, WHITE, 0.28);
  breath.light = 1; breath.fade = 0.3;
  const glow = fx.add(SHAPE.dot, x, y, z, 0.35, r * 0.7, r * 1.6, color, 0.25);
  glow.light = 1; glow.quick = 4; glow.fade = 1; glow.wait = HOLD;
  const rays = fx.add(SHAPE.burst, x, y, z, 0.25, r * 0.65, r * 1.7, color, 0.45);
  rays.wait = HOLD; rays.quick = 5; rays.fade = 0.8; rays.near = 0.4; rays.light = 0.85; rays.spin = 0.8;
  ripple(fx, x, y, z, r * 0.8, r * 2.1, 0.36, color, 0.5, HOLD);
  if (chain > 2) ripple(fx, x, y, z, r * 0.6, r * 2.8, 0.45, WHITE, 0.25, HOLD + 0.08);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * TURN + 0.3, c = fx.add(SHAPE.film, x, y, z, fx.random(0.25, 0.45), r * 0.55, r * 0.95, color, 0.45);
    c.seed = i / 7; c.wait = HOLD; c.vx = Math.cos(a) * 3.4; c.vy = Math.sin(a) * 3.4; c.spin = fx.random(-2.4, 2.4); c.near = 0.5; c.quick = 3; c.light = 0.25;
  }
  fizz(fx, x, y, z, 12 + chain * 2, 8 * force, 0.08 * force, r * 0.6);
  sparks(fx, x, y, z, 8 + chain * 2, 9 * force, 0.12 * force, color, 0.6);
  coins(fx, x, y, z, Math.min(2 + Math.round(money / 4), 4), 4.5 * force, HOLD);
}
export function trap(fx: Crumbs, x: number, y: number, z: number, big: number): void {
  ripple(fx, x, y, z, big * 1.9, big * 1.05, 0.28, CYAN, 0.9);
  ripple(fx, x, y, z, big, big * 1.8, 0.4, WHITE, 0.6, 0.2);
  fizz(fx, x, y, z, 7, 4, 0.12, big);
}
export function slow(fx: Crumbs, x: number, y: number, z: number, big: number): void {
  ripple(fx, x, y, z, 0.3, big * 0.95, 0.24, CYAN, 0.38);
  fizz(fx, x, y, z, 5, 4.5, 0.09);
}
/** Broke out: an angry push of red light and air, no treasure colors. */
export function escape(fx: Crumbs, x: number, y: number, z: number, big: number): void {
  const c = fx.add(SHAPE.burst, x, y, z, 0.4, big, big * 2.4, HOT, 0.8);
  c.quick = 4; c.fade = 0.8; c.light = 0.7;
  ripple(fx, x, y, z, big * 0.7, big * 2.2, 0.4, HOT, 0.8);
  fizz(fx, x, y, z, 18, 7, 0.15, big * 0.6);
}
/** A hot fish burst: fire, a hot ring and embers that sink. No treasure colors, so it says "that was wrong". */
export function blaze(fx: Crumbs, x: number, y: number, z: number): void {
  const glow = fx.add(SHAPE.dot, x, y, z, 0.6, 1.2, 3.6, HOT, 0.3), c = fx.add(SHAPE.burst, x, y, z, 0.42, 0.6, 2.7, HOT, 1);
  glow.light = 1; glow.quick = 4; glow.fade = 1;
  c.quick = 5; c.fade = 0.8; c.light = 0.25; c.near = 0.6; c.spin = 0.8;
  ripple(fx, x, y, z, 0.7, 3, 0.45, DANGER, 0.9);
  fizz(fx, x, y, z, 16, 7, 0.16, 0.5);
  for (let i = fx.some(16); i > 0; i--) {
    const a = fx.random(0, TURN), v = fx.random(2, 8), s = fx.add(SHAPE.dot, x, y, z, fx.random(0.7, 1.4), fx.random(0.12, 0.26), 0.03, HOT, 1);
    s.vx = Math.cos(a) * v; s.vy = Math.sin(a) * v; s.vz = fx.random(-2, 2); s.drag = 3; s.lift = -2.4; s.light = 0.8; s.near = 0.4;
  }
}
/** The swimmer was hit: a push of light and pressure, and all the air of the lungs. No blood. */
export function hit(fx: Crumbs, x: number, y: number, z: number): void {
  const glow = fx.add(SHAPE.dot, x, y, z, 0.45, 0.8, 2.4, HOT, 0.32), c = fx.add(SHAPE.burst, x, y, z, 0.4, 0.5, 2.1, HOT, 0.9);
  glow.light = 1; glow.quick = 4; glow.fade = 0.9; glow.near = 1.2;
  c.quick = 6; c.fade = 0.7; c.near = 1.4; c.light = 0.7;
  ripple(fx, x, y, z, 0.6, 2.4, 0.45, AIR, 0.6);
  fizz(fx, x, y, z, 34, 9, 0.18, 0.4);
}
/** The bubble bounced off something hard. A dull ring in the color of stone and no fizz: "this does not work". */
export function clank(fx: Crumbs, x: number, y: number, z: number): void {
  ripple(fx, x, y, z, 0.2, 1, 0.26, rgb(0xb8c4d8), 0.9);
  for (let i = 0; i < 4; i++) {
    const a = 0.8 + i * 1.57, c = fx.add(SHAPE.streak, x, y, z, 0.2, 0.07, 0.03, WHITE);
    c.vx = Math.cos(a) * 9; c.vy = Math.sin(a) * 9; c.tail = 0.05; c.drag = 5; c.near = 0.9;
  }
}
export function shot(fx: Crumbs, x: number, y: number, z: number): void {
  const c = fx.add(SHAPE.ring, x, y, z, 0.2, 0.12, 0.5, AIR, 0.55);
  c.vz = 6; c.quick = 3; c.light = 0.5;
  for (let i = fx.some(5); i > 0; i--) {
    const s = fx.random(0.05, 0.1), b = fx.add(SHAPE.bubble, x + fx.random(-0.15, 0.15), y + fx.random(-0.15, 0.15), z, fx.random(0.4, 0.8), s, s * 1.3, AIR);
    b.vz = fx.random(3, 12); b.vx = fx.random(-1, 1); b.vy = fx.random(-0.6, 1); b.drag = 1.5; b.lift = 3;
  }
}
/** Out of breath: a few tired bubbles. */
export function empty(fx: Crumbs, x: number, y: number, z: number): void {
  for (let i = 0; i < 4; i++) {
    const b = fx.add(SHAPE.bubble, x + fx.random(-0.1, 0.1), y, z, 0.6, 0.04, 0.09, AIR, 0.9);
    b.vz = 1; b.vy = fx.random(0.4, 1.2); b.lift = 2; b.wait = i * 0.05;
  }
}
/** A close miss: two silver lines beside the swimmer and a small star. */
export function near(fx: Crumbs, side: number): void {
  for (let i = 0; i < 5; i++) {
    const c = fx.add(SHAPE.streak, side * fx.random(0.7, 1.4), fx.random(-0.6, 0.8), fx.random(-1, 2), 0.4, 0.05, 0.02, WHITE, 0.8);
    c.mine = true; c.vz = -14; c.tail = 0.07; c.light = 0.7;
  }
  const s = fx.add(SHAPE.spark, side * 0.8, 0.55, 0.4, 0.5, 0.5, 0.1, CYAN);
  s.mine = true; s.light = 0.9; s.spin = 3; s.near = 1;
}
/** Protected: a round shield, never a warning. */
export function shield(fx: Crumbs): void {
  for (let i = 0; i < 2; i++) {
    const c = fx.add(SHAPE.ring, 0, 0, 0, 0.7, 0.7 + i * 0.3, 1.9 + i * 0.5, i ? GOLD : CYAN, 1);
    c.mine = true; c.quick = 2.5; c.light = 0.35; c.near = 1.2; c.wait = i * 0.1; c.fade = 0.8;
  }
}
/** "That was smart": light opens over the place, gold dust runs around it in a spiral and rises. */
export function clever(fx: Crumbs, x: number, y: number, z: number): void {
  const glow = fx.add(SHAPE.dot, x, y, z, 1.3, 1.2, 3.8, GOLD, 0.3);
  glow.light = 1; glow.quick = 3; glow.fade = 0.9;
  const rays = fx.add(SHAPE.burst, x, y, z, 0.9, 0.8, 3.2, GOLD, 0.4);
  rays.light = 0.9; rays.quick = 4; rays.fade = 0.9; rays.spin = 0.4;
  ripple(fx, x, y, z, 0.6, 3.4, 0.9, GOLD, 0.9);
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * TURN * 2, far = 0.5 + i * 0.05, big = i % 5 === 0;
    const c = fx.add(big ? SHAPE.star : SHAPE.spark, x + Math.cos(a) * far, y + Math.sin(a) * far, z, fx.random(0.8, 1.3), 0.04, big ? 0.3 : 0.16, i % 3 ? GOLD : WHITE);
    c.vx = -Math.sin(a) * 4 + Math.cos(a) * 2.4; c.vy = Math.cos(a) * 4 + Math.sin(a) * 2.4; c.drag = 2.6; c.lift = 2.2; c.wait = i * 0.012; c.light = 0.8; c.near = 1; c.quick = 3; c.fade = 0.5; c.spin = 2;
  }
}
export function heart(fx: Crumbs, x: number, y: number, z: number): void {
  for (let i = 0; i < 6; i++) {
    const c = fx.add(SHAPE.heart, (i - 2.5) * 0.36, fx.random(-0.2, 0.5), fx.random(-0.3, 0.6), fx.random(0.8, 1.3), 0.06, 0.2, HEART);
    c.mine = true; c.vy = fx.random(1, 2.2); c.quick = 3; c.fade = 0.3; c.near = 1; c.wait = i * 0.06; c.turn = fx.random(-0.3, 0.3);
  }
  ripple(fx, x, y, z, 0.3, 1.8, 0.5, HEART, 0.9);
}
/** The big splash after the jump: a crown of foam above, a cloud of air below. */
export function splash(fx: Crumbs, x: number, z: number, big: number, speed: number): void {
  // Drops fly high in a crown, soft foam stays low around it.
  for (let i = fx.some(46); i > 0; i--) {
    const a = fx.random(0, TURN), soft = i % 3 === 0, v = fx.random(1.4, 3.6) * big * (soft ? 0.7 : 1), s = (soft ? fx.random(0.22, 0.46) : fx.random(0.05, 0.13)) * big;
    const c = fx.add(soft ? SHAPE.foam : SHAPE.dot, x + Math.cos(a) * 0.45 * big, 0.05, z + Math.sin(a) * 0.4, fx.random(0.55, 1.1), s * 0.7, s, FOAM, soft ? 0.7 : 1);
    c.over = true; c.vx = Math.cos(a) * v; c.vz = Math.sin(a) * v + speed * 0.5; c.vy = (soft ? fx.random(1.5, 4) : fx.random(4, 8.4)) * Math.sqrt(big); c.lift = -13; c.quick = 3; c.fade = 0.4;
  }
  for (let i = 0; i < 2; i++) {
    const c = fx.add(SHAPE.ring, x, 0.05, z, 1.1, 0.5, (2.6 + i * 1.6) * big, FOAM, 0.45);
    c.over = true; c.flat = 1; c.wait = i * 0.14; c.quick = 2.2; c.fade = 0.9;
  }
  for (let i = fx.some(34); i > 0; i--) {
    const s = fx.random(0.05, 0.2) * big, c = fx.add(SHAPE.bubble, x + fx.random(-0.7, 0.7) * big, fx.random(-0.7, -0.1), z + fx.random(-0.5, 0.8), fx.random(0.7, 1.7), s, s * 1.2, AIR);
    c.vy = fx.random(-6, -1) * big; c.vx = fx.random(-2, 2); c.vz = speed * fx.random(0.3, 1); c.drag = 2.4; c.lift = 5.5;
  }
}
const TONES: Rgb[] = [rgb(0xff5a6e), rgb(0xffc21a), rgb(0x3fe89a), rgb(0x5aa8ff)];
export const toneColor = (tone: number): Rgb => TONES[((tone % 4) + 4) % 4];
/** Rings and a note leave a shell while it sings. */
export function sing(fx: Crumbs, x: number, y: number, z: number, tone: number, speed: number): void {
  for (let i = 0; i < 3; i++) {
    const c = fx.add(SHAPE.ring, x, y, z, 0.75, 0.7, 2.7, toneColor(tone), 1);
    c.wait = i * 0.13; c.quick = 1.6; c.light = 0.35; c.vz = speed; c.fade = 0.9;
  }
  const n = fx.add(SHAPE.note, x + 0.3, y + 0.9, z, 1, 0.24, 0.46, toneColor(tone));
  n.vz = speed; n.vy = 1.6; n.vx = 0.5; n.quick = 4; n.fade = 0.3; n.near = 0.8; n.turn = -0.15;
}
export function songRight(fx: Crumbs, x: number, y: number, z: number, tone: number): void {
  ripple(fx, x, y, z, 0.6, 3, 0.55, toneColor(tone));
  sparks(fx, x, y, z, 12, 8, 0.36, toneColor(tone), 0.8);
  fizz(fx, x, y, z, 10, 6, 0.16, 0.5);
  for (let i = 0; i < 3; i++) {
    const n = fx.add(SHAPE.note, x, y, z, 1, 0.2, 0.42, toneColor(tone));
    n.vx = (i - 1) * 3.4; n.vy = 3.6; n.vz = 6; n.drag = 2.4; n.fade = 0.3; n.near = 0.8; n.wait = i * 0.05;
  }
}
/** Wrong: gray bubbles sink. No fire and no red, because it costs nothing. */
export function songWrong(fx: Crumbs, x: number, y: number, z: number): void {
  const gray = rgb(0x8a90a8);
  for (let i = 0; i < 9; i++) {
    const c = fx.add(SHAPE.foam, x + fx.random(-0.4, 0.4), y, z, fx.random(0.6, 1), 0.2, 0.42, gray, 0.8);
    c.vx = fx.random(-2, 2); c.vy = fx.random(-1, 1.5); c.lift = -4; c.drag = 1.6; c.vz = 6;
  }
}
/** The clam opens: a fountain of light, pearls and coins. */
export function treasure(fx: Crumbs, x: number, y: number, z: number, money: number): void {
  const glow = fx.add(SHAPE.dot, x, y + 0.5, z, 1.1, 1.5, 4, GOLD, 0.6);
  glow.light = 1; glow.quick = 2; glow.fade = 1;
  ripple(fx, x, y + 0.4, z, 0.5, 4, 0.8, GOLD);
  for (let i = fx.some(16); i > 0; i--) {
    const c = fx.add(i % 3 ? SHAPE.spark : SHAPE.star, x + fx.random(-0.6, 0.6), y + 0.4, z, fx.random(0.8, 1.4), 0.16, 0.36, i % 2 ? GOLD : WHITE);
    c.vx = fx.random(-2.4, 2.4); c.vy = fx.random(4, 9); c.drag = 2.2; c.light = i % 3 ? 0.8 : 0; c.spin = 4; c.quick = 3; c.near = 1; c.wait = fx.random(0, 0.25); c.vz = 5;
  }
  if (money) coins(fx, x, y + 0.4, z, 12, 5.5);
}
/** One of the three goals is reached: a star rises beside the swimmer and flies to the top. */
export function goal(fx: Crumbs): void {
  const s = fx.add(SHAPE.star, 0, 1, 1, 1.5, 0.1, 0.55, GOLD);
  s.mine = true; s.vy = 1.3; s.spin = 2.2; s.quick = 5; s.near = 1.5; s.fade = 0.25;
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * TURN, c = fx.add(SHAPE.spark, 0, 1.6, 1, 0.9, 0.34, 0, WHITE);
    c.mine = true; c.vx = Math.cos(a) * 4.6; c.vy = Math.sin(a) * 4.6 + 0.6; c.drag = 3; c.light = 0.8; c.near = 1.5; c.wait = 0.12;
  }
}

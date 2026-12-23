import assert from "node:assert/strict";
import { test } from "node:test";
import { FLOOR, HALF_WIDTH, SURFACE } from "../src/contract.ts";
import { onEveryTouch } from "../src/game/awake.ts";
import { createInput, type Input } from "../src/game/input.ts";
import { reach } from "../src/game/thumb.ts";

/** Short side in CSS pixels, and in millimetres of glass. */
const SCREENS = { "phone 740x360": [360, 68], "8 inch 1280x800": [800, 108], "11 inch 1180x820": [820, 158] } as const;
const make = (shortSide = 800) => createInput({ button: () => null, shortSide: () => shortSide, turn: () => 0 });
/** The place of a hand that starts and stops softly, 0 to 1. */
const soft = (t: number) => t * t * t * (10 - 15 * t + 6 * t * t);

function stroke(input: Input, x: number, y: number, seconds: number, { hz = 60, from = 0, mouse = false } = {}) {
  input.down(1, 0, 0, from, true, mouse);
  const count = Math.round(seconds * hz);
  for (let i = 1; i <= count; i++) input.move(1, x * soft(i / count), y * soft(i / count), from + (i * 1000) / hz);
  input.up(1);
  return input.take();
}
const close = (a: number, b: number, share: number) => assert.ok(Math.abs(a / b - 1) < share, `${a} is not near ${b}`);

test("one comfortable stroke crosses the sea on every screen", () => {
  for (const [name, [shortSide, glass]] of Object.entries(SCREENS)) {
    const perMm = shortSide / glass;
    const needed = (goal: number, run: (px: number) => number) => {
      let mm = 1;
      while (run(mm * perMm) < goal) mm += 0.5;
      return mm;
    };
    const across = needed(2 * HALF_WIDTH, (px) => stroke(make(shortSide), px, 0, 0.4).dx);
    const up = needed(SURFACE - FLOOR, (px) => stroke(make(shortSide), 0, -px, 0.35).dy);
    assert.ok(across >= 45 && across <= 75, `${name}: ${across} mm from side to side`);
    assert.ok(up >= 30 && up <= 52, `${name}: ${up} mm from the floor to the surface`);
    assert.ok(up < glass * 0.7, `${name}: no second stroke for a dive`);
  }
});

test("the reach grows smoothly with the speed", () => {
  let last = reach(0), lastStep = 0;
  for (let speed = 1; speed <= 1000; speed++) {
    const step = reach(speed) - last;
    assert.ok(step > 0 && step < 0.01 && Math.abs(step - lastStep) < 0.001, `a step at ${speed} mm/s`);
    last += step;
    lastStep = step;
  }
  const slow = stroke(make(), 200, 0, 3).dx, fast = stroke(make(), 200, 0, 0.2).dx;
  assert.ok(fast > slow * 1.5 && fast < slow * 2.5, `${slow} slow, ${fast} fast`);
});

test("the same movement gives the same way, at any rate of the glass", () => {
  const first = stroke(make(), 300, 0, 0.4).dx;
  assert.equal(stroke(make(), 300, 0, 0.4).dx, first);
  for (const hz of [30, 90, 120, 240]) close(stroke(make(), 300, 0, 0.4, { hz }).dx, first, 0.03);
  close(stroke(make(), -300, 0, 0.4).dx, -first, 1e-9);
});

test("lifting and setting down again moves nothing, and strokes add up", () => {
  const input = make();
  const one = stroke(input, 150, 0, 0.3).dx;
  input.down(1, 900, 20, 400, true); // far away, 0.1 s later
  assert.equal(input.take().dx, 0);
  input.move(1, 900, 20, 420); // a finger that only settles
  assert.equal(input.take().dx, 0);
  input.move(1, 901, 20, 436);
  assert.ok(input.take().dx < 0.05, "the speed of the last stroke is forgotten");
  close(stroke(input, 150, 0, 0.3, { from: 900 }).dx, one, 1e-6);
});

test("events with the same time or an earlier time stay harmless", () => {
  const input = make();
  input.down(1, 0, 0, 100, true);
  input.move(1, 10, 0, 100);
  input.move(1, 20, 0, 90);
  input.move(1, 30, 0, 116);
  const { dx } = input.take();
  assert.ok(dx > 0 && dx < 2, `${dx} metres`);
});

test("a mouse has no curve of its own and travels further on the table", () => {
  const slow = stroke(make(), 200, 0, 2, { mouse: true }).dx, fast = stroke(make(), 200, 0, 0.1, { mouse: true }).dx;
  close(slow, fast, 1e-9);
  const pixels = (2 * HALF_WIDTH * 200) / slow;
  assert.ok(pixels > 550 && pixels < 750, `${pixels} pixels from side to side`);
});

test("the sound wakes at the start and the end of a touch, at a click and at a key", () => {
  const page = new EventTarget();
  let woken = 0;
  onEveryTouch(page, () => { woken++; });
  for (const type of ["pointerdown", "pointerup", "click", "keydown"]) page.dispatchEvent(new Event(type));
  assert.equal(woken, 4);
});

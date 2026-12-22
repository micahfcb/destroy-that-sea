import assert from "node:assert/strict";
import { test } from "node:test";
import { STEP } from "../src/contract.ts";
import { LONGEST_FRAME, createMeter, createStepper } from "../src/game/loop.ts";
import { readParams } from "../src/game/params.ts";

test("steps match the time at every frame rate", () => {
  for (const rate of [24, 30, 50, 60, 90, 120, 144]) {
    const stepper = createStepper();
    let steps = 0;
    for (let i = 0; i < rate * 10; i++) {
      const frame = stepper.advance(1 / rate);
      steps += frame.steps;
      assert.ok(frame.ahead >= 0 && frame.ahead <= 1);
    }
    assert.ok(Math.abs(steps - 600) <= 1, `${steps} steps at ${rate} frames a second`);
  }
});

test("a hitch costs time instead of a rush", () => {
  const stepper = createStepper();
  assert.equal(stepper.advance(4).steps, Math.round(LONGEST_FRAME / STEP));
  assert.equal(stepper.advance(STEP).steps, 1, "the next frame is normal again");
  assert.equal(stepper.advance(-1).steps, 0);
});

test("a held moment stops the steps and then goes on", () => {
  const stepper = createStepper();
  stepper.hold(0.05);
  assert.deepEqual([1, 2, 3].map(() => stepper.advance(STEP).steps), [0, 0, 0]);
  assert.equal(stepper.advance(STEP).steps, 1);
  stepper.hold(1);
  stepper.reset();
  assert.equal(stepper.advance(STEP).steps, 1);
});

test("the meter gives the middle, the slow and the worst frame", () => {
  const meter = createMeter(100);
  for (let i = 0; i < 99; i++) meter.add(16, 4);
  meter.add(80, 30);
  assert.deepEqual(meter.read().frameMs, { middle: 16, slow: 16, worst: 80 });
});

test("address parameters", () => {
  assert.deepEqual(readParams("?city=ice&at=0.6&seed=4&auto=weak&safe=1&up=9"),
    { city: "ice", at: 0.6, seed: 4, auto: "weak", safe: true, up: 3 });
  assert.equal(readParams("?at=boss").city, "beach");
  assert.deepEqual(readParams("?city=moon&auto=genius"),
    { city: null, at: null, seed: null, auto: null, safe: false, up: null });
});

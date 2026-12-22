import assert from "node:assert/strict";
import { test } from "node:test";
import { STEP } from "../src/contract.ts";
import { GAIN, createInput } from "../src/game/input.ts";
import { toStage, turnFor, type Turn } from "../src/game/turn.ts";

const button = { x: 760, y: 320, r: 50 };
const METRE = 0.02;
const make = (turn: Turn = 0) => createInput({ button: () => button, metresPerPixel: () => METRE, turn: () => turn });
const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-9, `${a} is not ${b}`);

test("a finger that lands moves nothing, and a drag moves by its length", () => {
  const input = make();
  input.down(1, 200, 200, true);
  const still = input.take();
  assert.ok(still.dx === 0 && still.dy === 0 && !still.shoot);
  input.move(1, 230, 240);
  input.move(1, 250, 240);
  const { dx, dy } = input.take();
  near(dx, 50 * METRE * GAIN);
  near(dy, -40 * METRE * GAIN); // down on the glass is a dive
  near(input.take().dx, 0); // a movement is handed out once
});

test("steer first, then shoot", () => {
  const input = make();
  input.down(1, 200, 200, true);
  input.down(2, 760, 320);
  input.move(1, 210, 200);
  input.move(2, 700, 100); // a thumb that slides off keeps shooting and never steers
  const { dx, shoot } = input.take();
  near(dx, 10 * METRE * GAIN);
  assert.equal(shoot, true);
  input.up(2);
  assert.equal(input.take().shoot, false);
});

test("shoot first, then steer, also across the button", () => {
  const input = make();
  input.down(7, 750, 330, true);
  assert.equal(input.take().shoot, true);
  input.down(9, 400, 200);
  input.move(9, 760, 320);
  const { dx, shoot } = input.take();
  near(dx, 360 * METRE * GAIN);
  assert.equal(shoot, true);
  input.up(7);
  assert.equal(input.take().shoot, false, "a steering finger over the button does not shoot");
});

test("a thumb near the button counts", () => {
  const input = make();
  input.down(1, button.x - button.r * 1.3, button.y, true);
  assert.equal(input.take().shoot, true);
});

test("a tap between two steps still gives one bubble", () => {
  const input = make();
  input.down(1, 760, 320, true);
  input.up(1);
  assert.equal(input.take().shoot, true);
  assert.equal(input.take().shoot, false);
});

test("a second steering finger takes over without a jump", () => {
  const input = make();
  input.down(1, 100, 100, true);
  input.down(2, 300, 300);
  input.move(2, 400, 300);
  near(input.take().dx, 0); // only the oldest finger steers
  input.up(1);
  near(input.take().dx, 0);
  input.move(2, 410, 300);
  near(input.take().dx, 10 * METRE * GAIN);
});

test("cancel, app switch and a lost finger leave nothing behind", () => {
  const input = make();
  input.down(1, 100, 100, true);
  input.up(1); // pointercancel takes the same way
  input.move(1, 500, 100);
  near(input.take().dx, 0);

  input.down(2, 760, 320, true);
  input.down(3, 100, 100);
  input.move(3, 200, 100);
  input.clear();
  const { dx, shoot } = input.take();
  near(dx, 0);
  assert.equal(shoot, false);

  input.down(4, 100, 100, true); // its "up" never arrives
  input.down(5, 100, 100, true);
  input.move(5, 110, 100);
  near(input.take().dx, 10 * METRE * GAIN);
});

test("an upright tablet turns the movement with the picture", () => {
  // The page is turned clockwise: its right side points down on the glass.
  const right = toStage({ x: 0, y: 10 }, 90);
  near(right.x, 10); near(right.y, 0);
  const up = toStage({ x: 10, y: 0 }, 90);
  near(up.x, 0); near(up.y, -10);
  const other = toStage({ x: 0, y: -10 }, -90);
  near(other.x, 10); near(other.y, 0);
  const input = make(90);
  input.down(1, 200, 200, true);
  input.move(1, 200, 230);
  near(input.take().dx, 30 * METRE * GAIN);
});

test("the page turns only for touch screens that are held upright", () => {
  assert.equal(turnFor(800, 1280, true, 0, null), 90);
  assert.equal(turnFor(1280, 800, true, 90, 90), 0);
  assert.equal(turnFor(800, 1280, false, 0, null), 0);
  assert.equal(turnFor(800, 1280, true, 0, 270), -90);
  assert.equal(turnFor(800, 1280, true, 0, 90), 90);
});

test("keys speed up fast, stop at once and shoot", () => {
  const input = make();
  input.key("ArrowRight", true);
  input.key("KeyS", true);
  let x = 0, y = 0;
  for (let i = 0; i < 30; i++) { const step = input.take(); x += step.dx; y += step.dy; }
  assert.ok(x > 4 && x < 13 * 30 * STEP, `${x} metres in half a second`);
  near(y, -x);
  input.key("ArrowRight", false);
  near(input.take().dx, 0);
  input.key("Space", true);
  assert.equal(input.take().shoot, true);
  assert.equal(input.key("KeyQ", true), false);
});

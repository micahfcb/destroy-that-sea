import assert from "node:assert/strict";
import { test } from "node:test";
import { STEP } from "../src/contract.ts";
import { createInput } from "../src/game/input.ts";
import { readSteering } from "../src/game/params.ts";
import { createThumb } from "../src/game/thumb.ts";
import { toStage, turnFor, type Turn } from "../src/game/turn.ts";

const button = { x: 760, y: 320, r: 50 };
const make = (turn: Turn = 0) => createInput({ steer: "drag", button: () => button, shortSide: () => 800, turn: () => turn });
/** Metres of one straight movement of a fresh finger. How far that should be is tested in ui-thumb.test.ts. */
const way = (x: number, y: number, ms: number) => createThumb(false, 0).move(x, y, ms, 800);
const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-9, `${a} is not ${b}`);

test("a finger that lands moves nothing, and a movement is handed out once", () => {
  const input = make();
  input.down(1, 200, 200, 0, true);
  const still = input.take();
  assert.ok(still.dx === 0 && still.dy === 0 && !still.shoot);
  input.move(1, 230, 240, 16);
  const { dx, dy } = input.take();
  near(dx, way(30, 40, 16).dx);
  near(dy, way(30, 40, 16).dy);
  assert.ok(dx > 0 && dy < 0, "down on the glass is a dive");
  near(input.take().dx, 0);
});

test("steer first, then shoot", () => {
  const input = make();
  input.down(1, 200, 200, 0, true);
  input.down(2, 760, 320, 0);
  input.move(1, 210, 200, 16);
  input.move(2, 700, 100, 16); // a thumb that slides off keeps shooting and never steers
  const { dx, shoot } = input.take();
  near(dx, way(10, 0, 16).dx);
  assert.equal(shoot, true);
  input.up(2);
  assert.equal(input.take().shoot, false);
});

test("shoot first, then steer, also across the button", () => {
  const input = make();
  input.down(7, 750, 330, 0, true);
  assert.equal(input.take().shoot, true);
  input.down(9, 400, 200, 0);
  input.move(9, 760, 320, 16);
  const { dx, shoot } = input.take();
  near(dx, way(360, 120, 16).dx);
  assert.equal(shoot, true);
  input.up(7);
  assert.equal(input.take().shoot, false, "a steering finger over the button does not shoot");
});

test("a thumb near the button counts", () => {
  const input = make();
  input.down(1, button.x - button.r * 1.3, button.y, 0, true);
  assert.equal(input.take().shoot, true);
});

test("a tap between two steps still gives one bubble", () => {
  const input = make();
  input.down(1, 760, 320, 0, true);
  input.up(1);
  assert.equal(input.take().shoot, true);
  assert.equal(input.take().shoot, false);
});

test("a second steering finger takes over without a jump", () => {
  const input = make();
  input.down(1, 100, 100, 0, true);
  input.down(2, 300, 300, 0);
  input.move(2, 400, 300, 16);
  near(input.take().dx, 0); // only the oldest finger steers
  input.up(1);
  near(input.take().dx, 0);
  input.move(2, 410, 300, 32);
  const { dx } = input.take();
  assert.ok(dx > 0 && dx < 1, `${dx} metres`);
});

test("cancel, app switch and a lost finger leave nothing behind", () => {
  const input = make();
  input.down(1, 100, 100, 0, true);
  input.up(1); // pointercancel takes the same way
  input.move(1, 500, 100, 16);
  near(input.take().dx, 0);

  input.down(2, 760, 320, 0, true);
  input.down(3, 100, 100, 0);
  input.move(3, 200, 100, 16);
  input.clear();
  const { dx, shoot } = input.take();
  near(dx, 0);
  assert.equal(shoot, false);

  input.down(4, 100, 100, 0, true); // its "up" never arrives
  input.down(5, 100, 100, 0, true);
  input.move(5, 110, 100, 16);
  near(input.take().dx, way(10, 0, 16).dx);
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
  input.down(1, 200, 200, 0, true);
  input.move(1, 200, 230, 16);
  near(input.take().dx, way(30, 0, 16).dx);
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

test("either thumb can fire while the other holds a turn, including when mirrored", () => {
  for (const lefty of [false, true]) {
    const x = lefty ? 1168 : 112, bubble = 1280 - x;
    const input = createInput({ button: () => ({ x: bubble, y: 689, r: 75 }), shortSide: () => 800, turn: () => 0, steer: "stick" });
    input.down(1, bubble, 689, 0, true);
    input.down(2, x, 689, 10);
    input.move(2, x, 762, 40);
    input.move(1, x, 400, 60);
    const first = input.take();
    assert.ok(first.shoot && first.dy < 0 && first.dx === 0);
    input.up(1);
    assert.deepEqual(input.take(), { ...first, shoot: false });
    input.down(3, bubble, 689, 80);
    assert.deepEqual(input.take(), first);
    input.up(2);
    assert.deepEqual(input.take(), { dx: 0, dy: 0, shoot: true });
    input.clear();
    assert.deepEqual(input.take(), { dx: 0, dy: 0, shoot: false });
  }
});

test("a second touch takes over where it rests, and steering rotates with the stage", () => {
  const input = createInput({ button: () => null, shortSide: () => 800, turn: () => -90, steer: "stick" });
  input.down(1, 200, 200, 0, true);
  input.down(2, 200, 720, 10);
  input.move(2, 200, 610, 20);
  input.move(1, 130, 200, 40);
  assert.ok(input.take().dy > 0);
  input.up(1);
  assert.deepEqual(input.take(), { dx: 0, dy: 0, shoot: false });
  input.move(2, 200, 560, 60);
  assert.ok(input.take().dx > 0);
  input.up(2);
  assert.equal(input.take().dx, 0);
});

test("only an explicit comparison selects the old drag", () => {
  assert.equal(readSteering(""), "stick");
  assert.equal(readSteering("?steer=unknown"), "stick");
  assert.equal(readSteering("?city=ice&steer=drag"), "drag");
});

test("the ring follows a single steering thumb and disappears on cancel or pause", () => {
  const input = createInput({ button: () => button, shortSide: () => 800, turn: () => 0 });
  const shown: (number | null)[] = [];
  const stop = input.watchStick(stick => shown.push(stick ? stick.x - stick.offset.x : null));
  input.down(1, 112, 689, 0, true);
  input.move(1, 190, 689, 30);
  input.down(2, 760, 320, 50);
  input.up(1);
  input.down(3, 150, 650, 70);
  input.clear();
  stop();
  input.down(4, 150, 650, 90);
  assert.deepEqual(shown, [null, 112, 112, 112, null, 150, null]);
});

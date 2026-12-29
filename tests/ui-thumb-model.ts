// A hand on a 172 x 108 mm tablet. All measurements include the game's own follow spring.
import { FLOOR, HALF_WIDTH, STEP, SURFACE } from "../src/contract.ts";
import { createInput } from "../src/game/input.ts";
import { FIXED } from "../src/sim/animals/shark.ts";
import { CITIES } from "../src/sim/cities/index.ts";
import type { Placer } from "../src/sim/cities/types.ts";
import { placePattern } from "../src/sim/course.ts";
import { stepSwim } from "../src/sim/index.ts";
import { SPEED } from "../src/sim/rules.ts";
import type { Sea } from "../src/sim/state.ts";
import { openSea, REST, run } from "./simTools.ts";

type Mode = "drag" | "stick";
const px = (mm: number) => mm * 1280 / 172;
const py = (mm: number) => 800 - mm * 800 / 108;
const speed = 110; // mm/s
const course = (place: (p: Placer) => void) =>
  placePattern({ id: "thumb", group: "fish", length: 90, place }, CITIES.beach!, 60, 0.5, { s: 3 }, SPEED);

function hand(sea: Sea, home: number, mode: Mode) {
  const options = { button: () => null, shortSide: () => 800, turn: () => 0 as const, steer: mode };
  const input = createInput(options);
  let x = home, y = home, then = 0, lifts = 0;
  const land = () => input.down(1, px(home), py(home), sea.time * 1000, true);
  land();
  return {
    lifts: () => lifts,
    // Same intended direction and effort for each control. A stick holds its offset, a drag keeps moving.
    push(vx: number, vy: number) {
      if (then && sea.time + 1e-6 >= then) {
        x = y = home;
        then = 0;
        land();
      }
      if (!then) {
        const dx = mode === "stick" ? home + vx * 12 - x : vx * speed * STEP;
        const dy = mode === "stick" ? home + vy * 12 - y : vy * speed * STEP;
        const k = Math.min(1, speed * STEP / Math.hypot(dx, dy));
        // Leave 3 mm clear of both edges. A new stroke always starts at the resting place.
        const nextX = Math.max(3, Math.min(38, x + dx * k));
        const nextY = Math.max(3, Math.min(33, y + dy * k));
        if (nextX !== x || nextY !== y) {
          x = nextX;
          y = nextY;
          input.move(1, px(x), py(y), (sea.time + STEP) * 1000);
        } else if (mode === "drag" && ((vx && sea.wantX * Math.sign(vx) < HALF_WIDTH) || (vy && sea.wantY !== (vy > 0 ? SURFACE : FLOOR)))) {
          input.up(1);
          lifts++;
          then = sea.time + 0.25;
        }
      }
      stepSwim(sea, input.take(), STEP);
    },
  };
}

export function measure(home: number, mode: Mode) {
  const across = openSea(), deep = openSea();
  across.me.x = across.wantX = -HALF_WIDTH;
  deep.me.y = deep.wantY = SURFACE;
  const right = hand(across, home, mode), dive = hand(deep, home, mode);
  const start = across.time;
  while (across.me.x < HALF_WIDTH - 0.1 && across.time - start < 5) right.push(1, 0);
  while (deep.me.y > FLOOR + 0.1 && deep.time - start < 5) dive.push(0, -1);
  const bottom = deep.time;
  while (deep.me.y < SURFACE - 0.1 && deep.time - bottom < 5) dive.push(0, 1);

  // Follow a bending row of 15 coins. Re-aim every 100 ms, allowing for the swimmer's momentum.
  const row = Array.from({ length: 15 }, (_, i) => ({
    z: 60 + 5 * i, x: 6 * Math.sin(i * Math.PI / 7), y: -5 + 3.5 * Math.cos(i * Math.PI / 7),
  }));
  const coins = openSea(course(p => row.forEach(c => p.coin(c.z - 60, c.x, c.y))));
  const follow = hand(coins, home, mode);
  const me = coins.me;
  while (me.z < row[0].z - 5 && coins.time < 20) stepSwim(coins, REST, STEP);
  const begin = coins.time;
  let error = 0;
  for (const coin of row) {
    let vx = 0, vy = 0;
    for (let i = 0; me.z < coin.z && coins.time < 20; i++) {
      if (i % 6 === 0) {
        const dx = coin.x - me.x - me.vx * 0.08, dy = coin.y - me.y - me.vy * 0.08;
        const scale = Math.max(2.5, Math.hypot(dx, dy));
        vx = dx / scale;
        vy = dy / scale;
      }
      follow.push(vx, vy);
    }
    error += Math.hypot(coin.x - me.x, coin.y - me.y);
  }

  const shark = openSea(course(p => p.shark(0, { skin: "blue" })));
  while (!shark.things.some(c => c.mood === "warn") && shark.time < 20) stepSwim(shark, REST, STEP);
  const warning = shark.time;
  // It tracks during the warning. Allow 200 ms to react once the direction locks.
  while (!shark.things.some(c => c.state === FIXED) && shark.time < 20) stepSwim(shark, REST, STEP);
  const lock = shark.time;
  run(shark, 0.2);
  const dodge = hand(shark, home, mode);
  while (shark.me.x > -3 && shark.time - lock < 2) dodge.push(-1, 0);
  const clear = shark.time;
  run(shark, 1.5);
  const round = (n: number) => Number(n.toFixed(2));
  return {
    mode, home, across: round(across.time - start), down: round(bottom - start), back: round(deep.time - bottom),
    lifts: [right.lifts(), dive.lifts(), follow.lifts()].join("/"), coins: coins.events.filter(event => event.type === "coin").length, line: round(coins.time - begin),
    error: round(error / row.length), warning: round(clear - warning), dodge: round(clear - lock), hearts: shark.me.hearts,
  };
}

// The rules must stay cheap: they share a slow tablet with the picture.
import { test } from "node:test";
import assert from "node:assert/strict";
import { setFlagsFromString } from "node:v8";
import { runInNewContext } from "node:vm";
import { STEP } from "../src/contract.ts";
import { skipTo, stepSwim } from "../src/sim/index.ts";
import { newSea } from "./simTools.ts";

setFlagsFromString("--expose-gc");
const gc = runInNewContext("gc") as () => void;

test("a step costs far below 0.5 ms and makes little garbage", (t) => {
  const input = { dx: 0, dy: 0, shoot: false };
  const measure = (from: number | "boss", seconds: number): { ms: number; bytes: number } => {
    const steps = seconds * 60;
    let ms = 0, bytes = 0;
    for (let round = 0; round < 6; round++) {
      const sea = newSea({ seed: 3 });
      skipTo(sea, from);
      gc();
      const heap = process.memoryUsage().heapUsed;
      const start = performance.now();
      for (let i = 0; i < steps; i++) {
        sea.me.safe = 9;
        input.dx = Math.sin(i * 0.03) * 0.1;
        input.shoot = i % 120 < 40;
        stepSwim(sea, input, STEP);
        sea.events.length = 0;
      }
      // The first rounds warm up the engine.
      if (round < 3) continue;
      ms += (performance.now() - start) / steps / 3;
      bytes += Math.max(0, process.memoryUsage().heapUsed - heap) / steps / 3;
    }
    return { ms, bytes };
  };
  for (const [name, from, seconds] of [["deep", 0.55, 30], ["boss", "boss", 30]] as const) {
    const { ms, bytes } = measure(from, seconds);
    t.diagnostic(`${name}: ${(ms * 1000).toFixed(1)} µs and ${bytes.toFixed(0)} bytes a step`);
    assert.ok(ms < 0.1, `${name}: ${ms.toFixed(3)} ms`);
    assert.ok(bytes < 2500, `${name}: ${bytes.toFixed(0)} bytes a step`);
  }
});

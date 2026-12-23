import assert from "node:assert/strict";
import { test } from "node:test";
import { BufferGeometry, Group, Mesh, ShaderMaterial, Texture } from "three";
import { onDemand } from "../src/scene/onDemand.ts";
import { releasePicture } from "../src/scene/models.ts";
import { createResidency } from "../src/scene/residency.ts";

test("a city skipped offline is fetched after reconnecting", async () => {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, "navigator");
  const network = { onLine: false };
  Object.defineProperty(globalThis, "navigator", { configurable: true, value: network });
  try {
    let calls = 0;
    const lookup = onDemand<"ice", number>("city", {}, { ice: async () => ++calls });
    assert.equal(await lookup.load("ice"), null);
    assert.equal(calls, 0);
    network.onLine = true;
    const requests = await Promise.all([lookup.load("ice"), lookup.load("ice")]);
    assert.deepEqual(requests, [1, 1]);
    assert.equal(lookup.get("ice"), 1);
  } finally {
    if (descriptor) Object.defineProperty(globalThis, "navigator", descriptor);
    else Reflect.deleteProperty(globalThis, "navigator");
  }
});

test("retiring a skyline disposes each shared local resource once", () => {
  const group = new Group(), geometry = new BufferGeometry(), map = new Texture();
  const material = new ShaderMaterial({ uniforms: { uMap: { value: map } } });
  group.add(new Mesh(geometry, material), new Mesh(geometry, material));
  const disposed = [0, 0, 0];
  [geometry, material, map].forEach((value, i) => value.addEventListener("dispose", () => { disposed[i]++; }));
  releasePicture(group);
  assert.deepEqual(disposed, [1, 1, 1]);
  assert.equal(group.children.length, 0);
});

test("trimming a renderer releases detached geometry and keeps the visible scene", () => {
  const group = new Group(), moving = new Mesh(new BufferGeometry()), fixed = new Mesh(new BufferGeometry());
  const freed: string[] = [];
  moving.geometry.addEventListener("dispose", () => freed.push("moving"));
  fixed.geometry.addEventListener("dispose", () => freed.push("fixed"));
  group.add(moving, fixed);
  const residency = createResidency();
  residency.remember(group);
  group.remove(moving);
  residency.trim(group, []);
  residency.trim(group, []);
  assert.deepEqual(freed, ["moving"]);
  residency.dispose();
  assert.deepEqual(freed, ["moving", "fixed"]);
});

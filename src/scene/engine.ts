/** Owns the renderer, the order of work in one frame, and the warm-up. The parts own everything that is drawn. */
import { LinearSRGBColorSpace, Scene, Vector2, Vector3, WebGLRenderer, type Material, type Mesh, type Object3D } from "three";
import type { BossLesson, GameScene, LookId, Show, Swim, SwimEvent, SwimSetup, Tier } from "../contract.ts";
import { STEP } from "../contract.ts";
import { createCamera } from "./camera.ts";
import { smooth, toward } from "./ease.ts";
import { createFinish } from "./finish.ts";
import { glows, lamps, sea } from "./kit.ts";
import { mapsReady, setModelTier, setSwimming, texturesOf, trimModelCache, uploadMaps, uploadSlice } from "./models.ts";
import type { Frame, ScenePart } from "./parts.ts";
import { createQuality } from "./quality.ts";
import { createResidency } from "./residency.ts";
import { createStage } from "./stage.ts";
import { createWorld } from "./world.ts";

/** In the title the swimmer is the hero, so the camera is closer than in a swim. */
const TITLE_BACK = 4.4;
const NONE: readonly SwimEvent[] = [];
/** The next display frame, or a moment later when the browser gives none, as in a hidden tab. */
const nextFrame = () => new Promise<void>((done) => {
  const late = setTimeout(done, 60);
  requestAnimationFrame(() => { clearTimeout(late); done(); });
});

/** Asks a small context that is thrown away, because the tier must be known before the real one starts. */
function chipName() {
  const gl = document.createElement("canvas").getContext("webgl2");
  if (!gl) return "";
  const info = gl.getExtension("WEBGL_debug_renderer_info"), name = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER) ?? "");
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return name;
}

export function createEngine(canvas: HTMLCanvasElement, parts: ScenePart[]): GameScene {
  const quality = createQuality(chipName(), navigator.maxTouchPoints > 0);
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: false, stencil: false, powerPreference: "high-performance" });
  const residency = createResidency();
  const initTexture = renderer.initTexture.bind(renderer);
  renderer.initTexture = (texture) => { residency.rememberTexture(texture); initTexture(texture); };
  // Asking the driver for messages makes the page wait for each program.
  renderer.debug.checkShaderErrors = import.meta.env.DEV;
  // Every material writes its own final color. With one setting for screen and picture, each program is built once.
  renderer.outputColorSpace = LinearSRGBColorSpace;
  renderer.info.autoReset = false;
  const finish = createFinish(renderer);
  const scene = new Scene(), rig = createCamera(), world = createWorld(warm), stage = createStage();
  scene.matrixWorldAutoUpdate = true;
  scene.add(world.group, glows.mesh, ...parts.map((p) => p.group));

  /** Programs and pictures of something new, while the picture goes on. */
  async function warm(what: Object3D, current: () => boolean) {
    const maps = texturesOf(what);
    for (const map of maps) { if (lost || disposed || !current()) return; renderer.initTexture(map); await nextFrame(); }
    await compile(what, current);
  }

  const real = new Vector2();
  const frame: Frame = { swim: stage.swim, x: 0, y: 0, z: 0, lead: 0, dt: 0, time: 0, camera: rig.camera, reduced: false, show: null };
  let width = 0, height = 0, dpr = 0, clock = 0, drawnAt = 0, lost = false, disposed = false;
  let restore: Promise<void> | null = null, restored: (() => void) | undefined;
  let contextVersion = 0;
  /** What was drawn last, to notice a new swim or a change between swim, title and shop. */
  let current: Swim | null = null, view = "", preparing = 0, ready = false, trimmedAt = 0;
  let worldForMenu = false;
  let knownGeometries = 0, knownTextures = 0;

  const reported = new Set<string>();
  /** A fault in one part costs only that part. The game goes on, and the console says it once. */
  function guard(name: string, work: () => void) {
    try { work(); } catch (error) {
      if (reported.has(name)) return;
      reported.add(name);
      console.error(`scene: ${name} failed`, error);
    }
  }

  /** A lost context or a discarded map entry invalidates the programs Three was polling. */
  async function compile(what: Object3D, current: () => boolean) {
    if (lost || disposed || !current()) return;
    const version = contextVersion;
    const materials = renderer.compile(what, rig.camera, what === scene ? null : scene);
    while (version === contextVersion && !disposed && current()) {
      for (const material of materials) {
        const program = (renderer.properties.get(material) as { currentProgram?: { isReady(): boolean } }).currentProgram;
        if (!program || program.isReady()) materials.delete(material);
      }
      if (!materials.size) break;
      await nextFrame();
    }
  }

  function setTier(tier: Tier) {
    setModelTier(tier);
    finish.on = tier !== "low";
    world.setTier(tier);
    for (const part of parts) guard(part.group.name || "part", () => part.setTier(tier));
  }
  setTier(quality.tier);

  function resize() {
    if (lost || disposed) return;
    const w = Math.max(1, canvas.clientWidth), h = Math.max(1, canvas.clientHeight), ratio = quality.fit(w, h);
    if (w === width && h === height && ratio === dpr) return;
    width = w; height = h; dpr = ratio;
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    rig.resize(w, h);
    // The browser rounds the size of the drawing down, and so must everything that counts its pixels.
    renderer.getDrawingBufferSize(real);
    sea.screen.value.set(1 / real.x, 1 / real.y);
    finish.resize(real.x, real.y);
    quality.settle();
  }

  /** Watches the real time between frames, because `dt` stands still in a pause and in a held moment. */
  function watch() {
    const now = performance.now();
    if (drawnAt && !preparing && quality.frame((now - drawnAt) / 1000)) { setTier(quality.tier); width = 0; resize(); }
    drawnAt = now;
  }

  function begin(swim: Swim, name: string, seed: number, length: number) {
    if (current === swim && view === name) return;
    if (current !== swim) world.begin(seed, length);
    current = swim;
    view = name;
    rig.cut();
    quality.settle();
  }

  function paint() {
    renderer.info.reset();
    finish.draw(scene, rig.camera, sea.spill.value.x, sea.spill.value.y);
    const { geometries, textures } = renderer.info.memory;
    if (knownGeometries !== geometries || knownTextures !== textures) {
      knownGeometries = geometries;
      knownTextures = textures;
      residency.remember(scene);
    }
  }

  function trim() {
    residency.remember(scene);
    residency.trim(scene, world.retainedMaps());
    trimModelCache(scene, world.groundMaps());
  }

  const target = new Vector3();
  /** Marks where the open mouth of a boss is on the screen. Things with `fade` thin out there. */
  function peek() {
    const { boss } = frame.swim, part = frame.show ? undefined : boss?.parts.find((one) => one.state === "open"), v = sea.peek.value;
    v.w = toward(v.w, part ? 0.65 : 0, 14, frame.dt);
    if (v.w < 0.01) v.w = 0;
    if (!boss || !part) return;
    target.set(boss.x + part.x, boss.y + part.y - part.r * 0.12, frame.z - boss.z - part.z);
    const far = target.distanceTo(rig.camera.position), size = renderer.getDrawingBufferSize(real);
    target.project(rig.camera);
    v.x = (target.x * 0.5 + 0.5) * size.x;
    v.y = (target.y * 0.5 + 0.5) * size.y;
    v.z = ((part.r * 1.15) / far / Math.tan((rig.camera.fov * Math.PI) / 360)) * size.y * 0.5;
  }

  function compose(events: readonly SwimEvent[], veil: number) {
    world.light(frame, veil);
    peek();
    if (!frame.show) sea.curve.value.x *= rig.light;
    glows.clear();
    lamps.clear();
    guard("sea", () => world.update(frame));
    for (const part of parts) guard(part.group.name || "part", () => {
      for (const event of events) part.event?.(event, frame);
      part.update(frame);
    });
    glows.flush();
    lamps.flush();
    paint();
  }

  function draw(swim: Swim, events: readonly SwimEvent[], dt: number, ahead: number, bossLesson?: BossLesson) {
    if (lost || disposed) return;
    watch();
    resize();
    begin(swim, "swim", swim.setup.seed, swim.length);
    const warming = !preparing && swim.phase === "swim" && swim.progress < 0.8 && !swim.things.some((thing) =>
      thing.z > swim.me.z - 1 && thing.z < swim.me.z + 17 && (thing.kind === "shark" || thing.kind === "whale" || thing.kind === "boat" ||
        (thing.kind === "hazard" && Math.abs(thing.x - swim.me.x) < thing.hx + 2)));
    if (!preparing) { setSwimming(true); if (warming) uploadSlice(renderer); }
    const { me } = swim, lead = ahead * STEP;
    frame.dt = Math.min(dt, 0.05);
    clock += frame.dt;
    Object.assign(frame, { swim, lead, time: clock, show: null, warming, bossLesson, x: me.x + me.vx * lead, y: me.y + me.vy * lead, z: me.z + me.speed * lead });
    // At the end the swimmer waits just under the skin and breaks through it in the moment when the camera does.
    if (swim.phase === "arrival" && !frame.reduced) frame.y = Math.min(frame.y, -2.1 + 1.75 * smooth(1.25, 1.75, swim.phaseT)) + 0.5 * smooth(1.4, 1.9, swim.phaseT);
    if (rig.camera.view?.enabled) rig.camera.clearViewOffset();
    for (const event of events) rig.event(event, frame.reduced);
    rig.follow(frame);
    compose(events, 0);
  }

  function show(what: Show, dt: number) {
    if (lost || disposed) return;
    setSwimming(false);
    // The first screen may ask for the title before any swim was prepared.
    if (!ready || (!worldForMenu && what.type !== "map")) {
      if (!preparing) void prepare(stage.setup, what.type === "map" ? "" : what.look, "").catch((error) => console.error("scene:", error));
      return;
    }
    if (view === "swim" && what.type === "map" && !preparing) {
      for (const part of parts) part.leaveSwim?.();
      line = line.then(() => world.leaveSwim()).catch((error) => console.warn("scene:", error));
    }
    watch();
    resize();
    begin(stage.swim, what.type, stage.setup.seed, stage.length);
    frame.dt = Math.min(dt, 0.05);
    clock += frame.dt;
    const swim = stage.step(what, frame.dt, rig.halfWidth(TITLE_BACK)), { me } = swim;
    Object.assign(frame, { swim, lead: 0, time: clock, show: what, warming: false, x: me.x, y: me.y, z: me.z });
    const { camera } = rig, calm = frame.reduced ? 0 : 1;
    if (what.type === "title") {
      if (camera.view?.enabled) camera.clearViewOffset();
      rig.stand(Math.sin(clock * 0.17) * 0.5 * calm, -4 + Math.sin(clock * 0.23) * 0.3 * calm, TITLE_BACK, 0, -4.25, -9);
    } else if (what.type === "map") {
      if (camera.view?.enabled) camera.clearViewOffset();
      // At eye height on the water, rocked by the waves. A square screen stands farther back, so the city fits.
      const back = Math.max(0, 1.6 - camera.aspect) * 34;
      rig.stand(Math.sin(clock * 0.11) * 3 * calm, 1.25 + Math.sin(clock * 0.8) * 0.12 * calm, back, Math.sin(clock * 0.11 + 0.4) * 1.5 * calm, 7.5, -60);
    } else {
      // The shop panel covers the right side. The stage moves to the middle of what is left.
      camera.setViewOffset(width, height, width * 0.29, 0, width, height);
      rig.stand(0, me.y + 0.6, 4.3, 0, me.y - 0.1, 0);
    }
    compose(NONE, stage.veil);
    if (!preparing && performance.now() - trimmedAt >= 1000) {
      trimmedAt = performance.now();
      trim();
    }
  }

  /** Draws everything once, seen or not, so that the driver has every program, buffer and picture ready. */
  function warmDraw() {
    const before: [Object3D, boolean, boolean][] = [];
    scene.traverse((o) => { before.push([o, o.visible, o.frustumCulled]); o.visible = !o.userData.skipWarm; o.frustumCulled = false; });
    paint();
    for (const [o, visible, culled] of before) { o.visible = visible; o.frustumCulled = culled; }
    // The same moment again as it should look, so nobody sees the warm-up.
    paint();
  }

  function readyBoss(): Promise<void> | null {
    if (!parts.some((part) => part.bossLoading?.()) && mapsReady()) return null;
    return (async () => {
      setSwimming(false);
      await Promise.all(parts.map((part) => part.finishBossArt?.()));
      if (restore) await restore;
      if (disposed) return;
      await uploadMaps(renderer, async () => {
        await nextFrame();
        if (restore) await restore;
      });
      if (restore) await restore;
      if (disposed) return;
      await compile(scene, () => true);
      if (!lost && !disposed) await caughtUp();
    })();
  }

  /** One after the other: the next one throws away materials that this one may still wait for. */
  let line: Promise<unknown> = Promise.resolve(), asked = 0;
  function prepare(setup: SwimSetup, look: LookId, bubbleLook: LookId, onProgress: (part: number) => void = () => {}): Promise<void> {
    const mine = ++asked;
    preparing++;
    setSwimming(false);
    const work = line.then(() => getReady(setup, look, bubbleLook, onProgress, () => disposed || (setup === stage.setup && mine !== asked)));
    line = work.catch(() => {});
    return work;
  }

  /** `over` says that nobody waits for it any more: the title gives way to a swim. */
  async function getReady(setup: SwimSetup, look: LookId, bubbleLook: LookId, onProgress: (part: number) => void, over: () => boolean) {
    try {
      if (restore) await restore;
      if (over()) return;
      onProgress(0.05);
      resize();
      let done = 0.05;
      const pause = () => { onProgress((done = Math.min(0.5, done + 0.08))); return nextFrame(); };
      const menu = setup === stage.setup;
      await world.prepare(setup, look, bubbleLook, pause, menu);
      for (const [i, part] of parts.entries()) {
        if (restore) await restore;
        if (over()) return;
        try { await part.prepare(setup, look, bubbleLook); } catch (error) { console.error("scene: a part could not prepare", error); }
        onProgress(0.5 + (0.25 * (i + 1)) / parts.length);
        await nextFrame();
      }
      if (restore) await restore;
      if (over()) return;
      await uploadMaps(renderer, async () => {
        onProgress(0.76);
        await nextFrame();
        if (restore) await restore;
      });
      if (over()) return;
      onProgress(0.78);
      for (;;) {
        if (restore) await restore;
        if (over()) return;
        const version = contextVersion;
        await compile(scene, () => !over());
        if (version === contextVersion) break;
      }
      if (over()) return;
      onProgress(0.9);
      warmDraw();
      await caughtUp();
      if (restore) await restore;
      trim();
      worldForMenu = menu;
      ready = true;
      onProgress(1);
    } finally {
      preparing--;
      quality.settle(1.5);
    }
  }

  /** Waits until the graphics chip has finished what it was given. */
  async function caughtUp() {
    const version = contextVersion;
    const gl = renderer.getContext() as WebGL2RenderingContext, fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    for (let i = 0; fence && i < 60 && !lost; i++) {
      await nextFrame();
      if (version !== contextVersion || disposed) return;
      if (gl.getSyncParameter(fence, gl.SYNC_STATUS) === gl.SIGNALED) break;
    }
    if (fence) gl.deleteSync(fence);
  }

  const onLost = (event: Event) => {
    event.preventDefault();
    lost = true;
    contextVersion++;
    restore ??= new Promise<void>((done) => { restored = done; });
  };
  // three.js uploads everything again by itself. The first frame after that is slow, so it does not count.
  const onBack = () => {
    lost = false;
    width = 0;
    quality.settle(2);
    restore = null;
    restored?.();
    restored = undefined;
  };
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", onBack);

  return {
    prepare, readyBoss, draw, show, resize,
    metresPerPixel: () => rig.metresPerPixel(),
    setReduced(reduced) { frame.reduced = reduced; },
    stats: () => ({ tier: quality.tier, calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, dpr, memory: { ...renderer.info.memory }, bossReady: !parts.some((part) => part.bossLoading?.()) && mapsReady() }),
    dispose() {
      disposed = true;
      restored?.();
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onBack);
      for (const part of parts) part.dispose();
      world.dispose();
      residency.dispose();
      finish.dispose();
      scene.traverse((o) => {
        const { geometry, material } = o as Mesh;
        geometry?.dispose();
        for (const m of [material].flat() as (Material | undefined)[]) m?.dispose();
      });
      renderer.dispose();
    },
  };
}

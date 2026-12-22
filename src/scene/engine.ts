/** Owns the renderer, the order of work in one frame, and the warm-up. The parts own everything that is drawn. */
import { Scene, WebGLRenderer, type Material, type Mesh, type Object3D } from "three";
import type { GameScene, LookId, Show, Swim, SwimEvent, SwimSetup, Tier } from "../contract.ts";
import { STEP } from "../contract.ts";
import { createCamera } from "./camera.ts";
import { glows } from "./kit.ts";
import type { Frame, ScenePart } from "./parts.ts";
import { createQuality } from "./quality.ts";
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
  // Asking the driver for messages makes the page wait for each program.
  renderer.debug.checkShaderErrors = import.meta.env.DEV;
  const scene = new Scene(), rig = createCamera(), world = createWorld(), stage = createStage();
  scene.matrixWorldAutoUpdate = true;
  scene.add(world.group, glows.mesh, ...parts.map((p) => p.group));

  const frame: Frame = { swim: stage.swim, x: 0, y: 0, z: 0, lead: 0, dt: 0, time: 0, camera: rig.camera, reduced: false, show: null };
  let width = 0, height = 0, dpr = 0, clock = 0, drawnAt = 0, lost = false, disposed = false;
  /** What was drawn last, to notice a new swim or a change between swim, title and shop. */
  let current: Swim | null = null, view = "", preparing = 0, ready = false;

  const reported = new Set<string>();
  /** A fault in one part costs only that part. The game goes on, and the console says it once. */
  function guard(name: string, work: () => void) {
    try { work(); } catch (error) {
      if (reported.has(name)) return;
      reported.add(name);
      console.error(`scene: ${name} failed`, error);
    }
  }

  function setTier(tier: Tier) {
    world.setTier(tier);
    for (const part of parts) guard(part.group.name || "part", () => part.setTier(tier));
  }
  setTier(quality.tier);

  function resize() {
    const w = Math.max(1, canvas.clientWidth), h = Math.max(1, canvas.clientHeight), ratio = quality.fit(w, h);
    if (w === width && h === height && ratio === dpr) return;
    width = w; height = h; dpr = ratio;
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    rig.resize(w, h);
    quality.settle();
  }

  /** Watches the real time between frames, because `dt` stands still in a pause and in a held moment. */
  function watch() {
    const now = performance.now();
    if (drawnAt && !preparing && quality.frame((now - drawnAt) / 1000)) { setTier(quality.tier); resize(); }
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

  function compose(events: readonly SwimEvent[], veil: number) {
    world.light(frame, veil);
    glows.clear();
    guard("sea", () => world.update(frame));
    for (const part of parts) guard(part.group.name || "part", () => {
      for (const event of events) part.event?.(event, frame);
      part.update(frame);
    });
    glows.flush();
    renderer.render(scene, rig.camera);
  }

  function draw(swim: Swim, events: readonly SwimEvent[], dt: number, ahead: number) {
    if (lost || disposed) return;
    watch();
    resize();
    begin(swim, "swim", swim.setup.seed, swim.length);
    const { me } = swim, lead = ahead * STEP;
    frame.dt = Math.min(dt, 0.05);
    clock += frame.dt;
    Object.assign(frame, { swim, lead, time: clock, show: null, x: me.x + me.vx * lead, y: me.y + me.vy * lead, z: me.z + me.speed * lead });
    if (rig.camera.view?.enabled) rig.camera.clearViewOffset();
    for (const event of events) rig.event(event, frame.reduced);
    rig.follow(frame);
    compose(events, 0);
  }

  function show(what: Show, dt: number) {
    if (lost || disposed) return;
    // The first screen may ask for the title before any swim was prepared.
    if (!ready) { if (!preparing) void prepare(stage.setup, "", ""); return; }
    watch();
    resize();
    begin(stage.swim, what.type, stage.setup.seed, stage.length);
    frame.dt = Math.min(dt, 0.05);
    clock += frame.dt;
    const swim = stage.step(what, frame.dt, rig.halfWidth(TITLE_BACK)), { me } = swim;
    Object.assign(frame, { swim, lead: 0, time: clock, show: what, x: me.x, y: me.y, z: me.z });
    const { camera } = rig, calm = frame.reduced ? 0 : 1;
    if (what.type === "title") {
      if (camera.view?.enabled) camera.clearViewOffset();
      rig.stand(Math.sin(clock * 0.17) * 0.5 * calm, -4 + Math.sin(clock * 0.23) * 0.3 * calm, TITLE_BACK, 0, -4.25, -9);
    } else {
      // The shop panel covers the right side. The stage moves to the middle of what is left.
      camera.setViewOffset(width, height, width * 0.29, 0, width, height);
      rig.stand(0, me.y + 0.6, 4.3, 0, me.y - 0.1, 0);
    }
    compose(NONE, stage.veil);
  }

  /** Draws everything once, seen or not, so that the driver has every program, buffer and picture ready. */
  function warmDraw() {
    const before: [Object3D, boolean, boolean][] = [];
    scene.traverse((o) => { before.push([o, o.visible, o.frustumCulled]); o.visible = true; o.frustumCulled = false; });
    renderer.render(scene, rig.camera);
    for (const [o, visible, culled] of before) { o.visible = visible; o.frustumCulled = culled; }
    // The same moment again as it should look, so nobody sees the warm-up.
    renderer.render(scene, rig.camera);
  }

  async function prepare(setup: SwimSetup, look: LookId, bubbleLook: LookId, onProgress: (part: number) => void = () => {}) {
    preparing++;
    try {
      onProgress(0.05);
      resize();
      let done = 0.05;
      const pause = () => { onProgress((done = Math.min(0.5, done + 0.08))); return nextFrame(); };
      await world.prepare(setup, look, bubbleLook, quality.reachable(), pause);
      for (const [i, part] of parts.entries()) {
        try { await part.prepare(setup, look, bubbleLook); } catch (error) { console.error("scene: a part could not prepare", error); }
        onProgress(0.5 + (0.25 * (i + 1)) / parts.length);
        await nextFrame();
      }
      if (lost || disposed) return;
      onProgress(0.78);
      await renderer.compileAsync(scene, rig.camera);
      onProgress(0.9);
      warmDraw();
      await caughtUp();
      ready = true;
      onProgress(1);
    } finally {
      preparing--;
      quality.settle(1.5);
    }
  }

  /** Waits until the graphics chip has finished what it was given. */
  async function caughtUp() {
    const gl = renderer.getContext() as WebGL2RenderingContext, fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    for (let i = 0; fence && i < 60 && !lost; i++) {
      await nextFrame();
      if (gl.getSyncParameter(fence, gl.SYNC_STATUS) === gl.SIGNALED) break;
    }
    if (fence) gl.deleteSync(fence);
  }

  const onLost = (event: Event) => { event.preventDefault(); lost = true; };
  // three.js uploads everything again by itself. The first frame after that is slow, so it does not count.
  const onBack = () => { lost = false; width = 0; quality.settle(2); };
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", onBack);

  return {
    prepare, draw, show, resize,
    metresPerPixel: () => rig.metresPerPixel(),
    setReduced(reduced) { frame.reduced = reduced; },
    stats: () => ({ tier: quality.tier, calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, dpr }),
    dispose() {
      disposed = true;
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onBack);
      for (const part of parts) part.dispose();
      world.dispose();
      scene.traverse((o) => {
        const { geometry, material } = o as Mesh;
        geometry?.dispose();
        for (const m of [material].flat() as (Material | undefined)[]) m?.dispose();
      });
      renderer.dispose();
    },
  };
}

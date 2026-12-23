/**
 * The last step of a frame on `mid` and `high`: real light spills over its edge (bloom). The scene goes into a picture
 * first, its brightest parts are taken out, made soft in three sizes, and added again. `low` draws straight to the
 * screen and paints the same glow with sprites. Curve, grade and dark corners are in every material, see `finish` in glsl.ts.
 */
import { BufferGeometry, Float32BufferAttribute, LinearFilter, Mesh, NoBlending, OrthographicCamera, Scene, ShaderMaterial, Vector2, WebGLRenderTarget, type Camera, type Texture, type WebGLRenderer } from "three";

const vertexShader = /* glsl */ `varying vec2 vAt; void main() { vAt = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
/** Thirteen looks at five places would be better, but the pictures are small and the light is soft. */
const soft = /* glsl */ `
vec3 softly(sampler2D t, vec2 at, vec2 px) {
  vec3 c = texture2D(t, at).rgb * 0.25;
  c += (texture2D(t, at + px * vec2(1.0, 1.0)).rgb + texture2D(t, at + px * vec2(-1.0, 1.0)).rgb + texture2D(t, at + px * vec2(1.0, -1.0)).rgb + texture2D(t, at - px).rgb) * 0.125;
  c += (texture2D(t, at + px * vec2(1.4, 0.0)).rgb + texture2D(t, at - px * vec2(1.4, 0.0)).rgb + texture2D(t, at + px * vec2(0.0, 1.4)).rgb + texture2D(t, at - px * vec2(0.0, 1.4)).rgb) * 0.0625;
  return c;
}`;

export function createFinish(renderer: WebGLRenderer) {
  const g = new BufferGeometry(), eye = new OrthographicCamera(), stage = new Scene();
  g.setAttribute("position", new Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  const make = (body: string) => new ShaderMaterial({
    uniforms: { uFrom: { value: null as Texture | null }, uMore: { value: null as Texture | null }, uPx: { value: new Vector2() }, uPower: { value: 0 } },
    vertexShader, depthTest: false, depthWrite: false, blending: NoBlending,
    fragmentShader: `uniform sampler2D uFrom, uMore; uniform vec2 uPx; uniform float uPower; varying vec2 vAt;${soft}\nvoid main() { ${body} }`,
  });
  // Only what is brighter than its surroundings may be: white sand in the sun must not glow like a lamp.
  const bright = make("vec3 c = softly(uFrom, vAt, uPx * 1.5); float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(uPower, 1.0, l), 1.0);");
  const down = make("gl_FragColor = vec4(softly(uFrom, vAt, uPx), 1.0);");
  const up = make("gl_FragColor = vec4(texture2D(uMore, vAt).rgb + softly(uFrom, vAt, uPx) * 0.95, 1.0);");
  const last = make("vec3 c = texture2D(uFrom, vAt).rgb, b = min(texture2D(uMore, vAt).rgb * uPower, 1.0); gl_FragColor = vec4(1.0 - (1.0 - c) * (1.0 - b), 1.0);");
  const quad = new Mesh(g, bright);
  quad.frustumCulled = false;
  stage.add(quad);

  const target = (samples = 0) => { const t = new WebGLRenderTarget(8, 8, { samples, depthBuffer: samples > 0, minFilter: LinearFilter, magFilter: LinearFilter, generateMipmaps: false }); return t; };
  const full = target(4), sizes = [target(), target(), target()], sums = [target(), target()];
  let on = false;

  function pass(material: ShaderMaterial, from: WebGLRenderTarget, to: WebGLRenderTarget | null, power = 0, more?: WebGLRenderTarget) {
    const { uFrom, uMore, uPx, uPower } = material.uniforms;
    uFrom.value = from.texture; uMore.value = more?.texture ?? null;
    uPx.value.set(1 / from.width, 1 / from.height); uPower.value = power;
    quad.material = material;
    renderer.setRenderTarget(to);
    renderer.render(stage, eye);
  }

  return {
    set on(value: boolean) { on = value; if (!on) for (const t of [full, ...sizes, ...sums]) t.setSize(8, 8); },
    resize(width: number, height: number) {
      if (!on) return;
      full.setSize(width, height);
      sizes.forEach((t, i) => t.setSize(Math.max(2, width >> (i + 2)), Math.max(2, height >> (i + 2))));
      sums.forEach((t, i) => t.setSize(sizes[i].width, sizes[i].height));
    },
    /** `power`: how much light spills, `from`: how bright a place must be, both 0 to 1. */
    draw(scene: Scene, camera: Camera, power: number, from: number) {
      if (!on) { renderer.setRenderTarget(null); renderer.render(scene, camera); return; }
      renderer.setRenderTarget(full);
      renderer.render(scene, camera);
      pass(bright, full, sizes[0], from);
      pass(down, sizes[0], sizes[1]);
      pass(down, sizes[1], sizes[2]);
      pass(up, sizes[2], sums[1], 0, sizes[1]);
      pass(up, sums[1], sums[0], 0, sizes[0]);
      pass(last, full, null, power, sums[0]);
    },
    dispose() { for (const t of [full, ...sizes, ...sums]) t.dispose(); for (const m of [bright, down, up, last]) m.dispose(); g.dispose(); },
  };
}

/** What lies behind everything: open water in exactly the color of the haze, or the sky. Drawn last, only where nothing else is. */
import { BufferGeometry, Float32BufferAttribute, Mesh, ShaderMaterial } from "three";
import { hazeGlsl } from "./glsl.ts";
import { seaUniforms } from "./sea.ts";

export function createBackdrop() {
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  const material = new ShaderMaterial({
    uniforms: seaUniforms,
    depthWrite: false,
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        // The third column is a shifted or zoomed lens. Without it the open water would not meet the sheet above it.
        vec3 ray = vec3((position.xy + projectionMatrix[2].xy) / vec2(projectionMatrix[0][0], projectionMatrix[1][1]), -1.0);
        vDir = ray * mat3(viewMatrix);
        gl_Position = vec4(position.xy, 0.99999, 1.0);
      }`,
    fragmentShader: /* glsl */ `${hazeGlsl}
      varying vec3 vDir;
      void main() {
        vec3 dir = normalize(vDir);
        vec3 c;
        if (cameraPosition.y < 0.0) {
          c = waterColor(dir);
        } else {
          c = skyColor(dir);
          // Behind the edge of the water sheet lies more sea, and lower down one looks through the water into its depth.
          vec3 open = mix(mix(uMid, uSkyLow, 0.35), mix(uMid, uTop, 0.4) * 0.8, smoothstep(-0.01, -0.05, dir.y));
          c = mix(c, open, smoothstep(0.0, -0.004, dir.y));
          vec2 sky = dir.xz / (max(dir.y, 0.0) + 0.16);
          vec2 drift = vec2(uTime * 0.0025, 0.0);
          float cloud = texture2D(uTile, sky * 0.11 + drift).g * 0.62 + texture2D(uTile, sky * 0.37 - drift).g * 0.38;
          // The side away from the sun is a little darker, which gives the clouds a body.
          float shade = texture2D(uTile, (sky + uSunDir.xz * 0.35) * 0.11 + drift).g - texture2D(uTile, sky * 0.11 + drift).g;
          cloud = smoothstep(0.53, 0.66, cloud) * smoothstep(0.02, 0.16, dir.y);
          float s = max(dot(dir, uSunDir), 0.0);
          vec3 puff = mix(uSkyLow * 1.12, uLightKey, 0.35 * (1.0 - uGloom)) + uSunGlow * pow(s, 10.0) * 0.5;
          puff *= clamp(1.0 - shade * 2.2, 0.72, 1.12);
          c = mix(c, puff, cloud * mix(0.85, 0.4, uGloom));
          float stars = smoothstep(0.35, 1.0, texture2D(uTile, sky * 1.3).a) * smoothstep(0.4, 0.9, uGloom) * (1.0 - cloud) * smoothstep(0.03, 0.3, dir.y);
          c += stars * vec3(0.8, 0.9, 1.0);
          float disc = smoothstep(0.9991, 0.9994, s);
          c += (uSunGlow + uSkyLow * 0.5) * (pow(s, 700.0) * 0.6 + pow(s, 90.0) * 0.18) * (1.0 - cloud * 0.6);
          c += disc * mix(vec3(1.4, 1.25, 0.9), vec3(0.75, 0.85, 1.0), uGloom) * (1.0 - cloud * 0.8);
        }
        gl_FragColor = vec4(finish(c), 1.0);
      }`,
  });
  const mesh = new Mesh(g, material);
  mesh.name = "backdrop";
  mesh.frustumCulled = false;
  mesh.renderOrder = 3;
  return { mesh, dispose() { g.dispose(); material.dispose(); } };
}

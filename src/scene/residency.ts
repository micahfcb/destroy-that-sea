import type { BufferGeometry, Mesh, Object3D, Texture } from "three";
import { texturesOf } from "./models.ts";

/** The driver keeps buffers until disposal even when their mesh has left the scene. */
export function createResidency() {
  const geometries = new Set<BufferGeometry>();
  const textures = new Map<Texture, number>();

  function rememberTexture(texture: Texture) {
    if (!textures.has(texture)) {
      const forget = () => { textures.delete(texture); texture.removeEventListener("dispose", forget); };
      texture.addEventListener("dispose", forget);
    }
    textures.set(texture, performance.now());
  }

  function remember(root: Object3D) {
    root.traverse((node) => {
      const geometry = (node as Mesh).geometry;
      if (!geometry || geometries.has(geometry)) return;
      const forget = () => { geometries.delete(geometry); geometry.removeEventListener("dispose", forget); };
      geometries.add(geometry);
      geometry.addEventListener("dispose", forget);
    });
    for (const texture of texturesOf(root)) rememberTexture(texture);
  }

  return {
    remember,
    rememberTexture,
    trim(root: Object3D, shared: Iterable<Texture>) {
      const kept = new Set<BufferGeometry>(), positions = new Set<BufferGeometry["attributes"]["position"]>(), pictures = texturesOf(root);
      root.traverse((node) => {
        const geometry = (node as Mesh).geometry;
        if (geometry) { kept.add(geometry); if (geometry.attributes.position) positions.add(geometry.attributes.position); }
      });
      for (const texture of shared) pictures.add(texture);
      for (const geometry of geometries) if (!kept.has(geometry) && !positions.has(geometry.attributes.position)) geometry.dispose();
      const now = performance.now();
      // A texture can reach the driver a frame or two before the mesh that uses it is attached.
      for (const [texture, time] of textures) if (!pictures.has(texture) && now - time >= 1800) texture.dispose();
    },
    dispose() {
      for (const geometry of geometries) geometry.dispose();
      for (const texture of textures.keys()) texture.dispose();
    },
  };
}

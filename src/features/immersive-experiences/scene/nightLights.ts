import * as THREE from "three";

/**
 * Night lighting for the GLB models, driven by the scene's shared glow level
 * (glowRef: ~0.05 day, ~0.8 golden hour, 1 at night — see lighting-presets).
 *
 * - "rooms": interior materials glow warm through the glass. A hash per GPU instance
 *   (one per apartment) or per world-space cell (neighbouring buildings) keeps
 *   ~40 % of windows dark, so the facade reads as lived-in rather than uniformly lit.
 * - "practicals": lamps, LED strips and bulbs keep their authored emissive and fade
 *   in with the glow level.
 */
export type NightLights = { update: (glow: number) => void };

const WARM = new THREE.Color("#FFD29A");
const LIT_FRACTION = 0.6;

function litRoom(material: THREE.MeshStandardMaterial, glow: { value: number }, cell: number) {
  material.emissive.copy(WARM);
  if (material.map) material.emissiveMap = material.map;
  material.emissiveIntensity = 1;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uGlow = glow;
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying float vLit;")
      .replace(
        "#include <worldpos_vertex>",
        `#include <worldpos_vertex>
        #ifdef USE_INSTANCING
          vLit = fract(sin(float(gl_InstanceID) * 12.9898) * 43758.5453);
        #else
          vec3 c = floor((modelMatrix * vec4(transformed, 1.0)).xyz / ${cell.toFixed(3)});
          vLit = fract(sin(dot(c, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
        #endif`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform float uGlow;\nvarying float vLit;")
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
        totalEmissiveRadiance *= uGlow * step(${(1 - LIT_FRACTION).toFixed(2)}, vLit);`,
      );
  };
  material.customProgramCacheKey = () => `night-room-${cell}`;
  material.needsUpdate = true;
}

/**
 * Prepares every material under `root` once. `isRoom` decides which meshes are interiors
 * seen through windows; `cell` is the world-space size of one window for non-instanced rooms.
 */
export function setupNightLights(
  root: THREE.Object3D,
  isRoom: (mesh: THREE.Mesh, material: THREE.MeshStandardMaterial) => boolean,
  cell: number,
): NightLights {
  const glow = { value: 0 };
  const practicals: Array<{ m: THREE.MeshStandardMaterial; base: number }> = [];
  const seen = new Set<THREE.Material>();

  root.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
      if (!(m instanceof THREE.MeshStandardMaterial) || seen.has(m)) continue;
      seen.add(m);
      const authoredLight = m.emissiveIntensity > 1 && m.emissive.getHex() !== 0;
      if (authoredLight) practicals.push({ m, base: m.emissiveIntensity });
      else if (isRoom(o, m) && !m.transparent) litRoom(m, glow, cell);
    }
  });

  return {
    update(level: number) {
      glow.value = level * 1.35;
      for (const p of practicals) p.m.emissiveIntensity = p.base * (0.08 + 0.92 * level);
    },
  };
}

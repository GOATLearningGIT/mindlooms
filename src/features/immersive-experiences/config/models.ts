/**
 * Optimized GLB assets in /public/models (meshopt geometry + WebP textures, built from the Blender exports).
 * Filenames carry a content hash, so they are served with a one-year immutable cache.
 * To update: re-run the optimisation and replace both the file and its name here.
 */
export const TOWER_MODEL = "/models/tower.1a3e2c75.glb";

/** Tower is modelled in metres (~113 m tall); the scene is authored at ~1:7.7 so the crown sits near y = 14.7. */
export const TOWER_SCALE = 0.13;

export type InteriorStyle = "warm" | "classic" | "dark" | "coast" | "japandi";

export const INTERIOR_STYLES: ReadonlyArray<{ id: InteriorStyle; label: string; url: string }> = [
  { id: "warm", label: "Warm", url: "/models/flat_warm.1a92060f.glb" },
  { id: "classic", label: "Classic", url: "/models/flat_classic.c48aaea9.glb" },
  { id: "dark", label: "Dark", url: "/models/flat_dark.7c0cf6d2.glb" },
  { id: "coast", label: "Coast", url: "/models/flat_coast.ac4fcdf1.glb" },
  { id: "japandi", label: "Japandi", url: "/models/flat_japandi.a4c9af3c.glb" },
];

/** Flat bounds in metres: x 0..16, z -12..0, floor at y 0. Dollhouse view cuts walls at this height. */
export const FLAT_CENTER: [number, number, number] = [8, 0.6, -6];
export const FLAT_CUT_HEIGHT = 2.45;
export const FLAT_VIEW: [number, number, number] = [21, 16, 11];

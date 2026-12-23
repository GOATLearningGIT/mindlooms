/**
 * Optimized GLB assets in /public/models (meshopt geometry + WebP textures, built from the Blender exports).
 * Filenames carry a content hash, so they are served with a one-year immutable cache.
 * To update: re-run the optimisation and replace both the file and its name here.
 */
export const TOWER_MODEL = "/models/tower.9f20f4d6.glb";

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

/**
 * Walk-through viewpoints inside the flat (metres, eye height 1.6 m). Same layout in every style:
 * living + sofa by the front glass, kitchen on the back wall, dining between, two bedrooms on the right,
 * balcony wrapping the front-left corner.
 */
export type FlatRoom = {
  id: string;
  label: string;
  eye: [number, number, number];
  look: [number, number, number];
  /** Photoreal 360° render (equirectangular) shown instead of the live model; only for `style`. */
  pano?: { url: string; style: InteriorStyle };
};

export const FLAT_ROOMS: ReadonlyArray<FlatRoom> = [
  { id: "living", label: "Living", eye: [7.6, 1.6, -1.1], look: [2.5, 1.0, -4.2] },
  { id: "kitchen", label: "Kitchen & dining", eye: [7.6, 1.6, -6.2], look: [3.8, 1.0, -11.2] },
  { id: "bedroom", label: "Bedroom", eye: [9.2, 1.6, -5.4], look: [11.6, 0.8, -1.2] },
  { id: "bedroom2", label: "Second bedroom", eye: [13.2, 1.6, -4.8], look: [15.4, 0.8, -1.2] },
  { id: "balcony", label: "Balcony", eye: [7.2, 1.6, 1.1], look: [-1.5, 1.3, -1.5] },
  {
    id: "pano-living",
    label: "360° render",
    eye: [7.6, 1.6, -1.1],
    look: [2.5, 1.6, -1.1], // image centre faces -x (the windows)
    pano: { url: "/models/pano_living_warm.6b571a0c.webp", style: "warm" },
  },
];

export const roomsFor = (style: InteriorStyle | null) =>
  FLAT_ROOMS.filter((r) => !r.pano || r.pano.style === style);

/** Warm interior fill lights (no shadows): brighten rooms when walking through and after dark. */
export const FLAT_FILL_LIGHTS: ReadonlyArray<[number, number, number]> = [
  [4.5, 2.3, -3],
  [5.5, 2.3, -9],
  [11.5, 2.3, -3.5],
  [14.5, 2.3, -3.5],
];

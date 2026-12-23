# 3D models (immersive section)

Source files are the Blender exports (`tower.glb`, `flat_<style>.glb`, ~32–92 MB each). They are **not** committed; only the optimized copies in `public/models/` are.

| File | Source | Optimized | Triangles (rendered) |
| --- | --- | --- | --- |
| `tower.<hash>.glb` | 91.6 MB | 4.75 MB (~2.6 MB gzipped on the wire) | ~1.2 M (interiors reduced to ~3 % via sloppy simplification) |
| `flat_<style>.<hash>.glb` ×5 | 31.7–35.0 MB | 3.4–4.1 MB | ~110 k each |

Geometry: meshopt compression + quantization; textures: WebP (tower 512 px, flats 1024 px).
Runtime needs CSP `script-src 'wasm-unsafe-eval'` (meshopt decoder) and `connect-src blob:` (embedded textures) — see `next.config.ts`.

## Night lighting (`scene/nightLights.ts`)
Driven by the scene glow level (day ≈ 0.05, golden ≈ 0.8, night = 1):
- Apartment interiors glow warm through the glass; a hash of the GPU instance id leaves ~40 % dark.
- Neighbouring buildings' `b_room` material glows per ~3 m window cell.
- Authored lights (`led`, `led_soft`, `lamp`, `bulb`, `led_spot`) fade in with the glow level.
The tower must be optimized **without** `palette()` so these material names survive.

## Interiors
- **Overview**: dollhouse (ceiling clipped at 2.45 m), orbit with drag.
- **Rooms** (`FLAT_ROOMS` in `config/models.ts`): stand at eye height (1.6 m, FOV 68°/80° portrait) and drag to look around. Same coordinates in every style, so switching style keeps the room. Four warm fill lights brighten rooms, more at night.

## 360° renders
A `FLAT_ROOMS` entry with `pano` shows an equirectangular image (2:1, WebP in `public/models/`, content-hashed name) on the inside of a sphere around the eye, unlit, in place of the live model. It is offered only for its `pano.style`. Current: `pano_living_warm.*.webp` (Warm living room). The image centre faces −x, the flat's windows.

## Loading
- Tower: fetched only when the section is near the viewport on a capable device (existing IntersectionObserver gate). Poster shows until it is in the scene.
- Flats: fetched only when a style is chosen in **Interiors**; the tower stays mounted (no re-download).
- Filenames carry a content hash → `Cache-Control: public, max-age=31536000, immutable` on `/models/*`.

## Regenerating
```bash
# flats (per style)
npx @gltf-transform/cli@4 optimize flat_warm.glb out/flat_warm.glb --compress meshopt --texture-compress webp --texture-size 1024 --simplify-error 0.001
# tower (custom: interiors simplified much harder than the shell)
npm i --no-save @gltf-transform/core@4 @gltf-transform/extensions@4 @gltf-transform/functions@4 meshoptimizer sharp
node scripts/optimize-tower.mjs tower.glb out/tower.glb 0.03
```
Then copy to `public/models/<name>.<first 8 chars of sha256>.glb` and update the paths in `src/features/immersive-experiences/config/models.ts`.

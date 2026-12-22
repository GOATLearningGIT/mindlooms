// Optimizes the Blender tower export for the web. Usage: see docs/3D_MODELS.md (deps installed with --no-save).
// Tower: interiors are only glimpsed through glass, so simplify them hard; everything else lightly.
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import {
  dedup, prune, weld, simplify, compactPrimitive, instance, flatten, join,
  textureCompress, meshopt, sparse,
} from "@gltf-transform/functions";
import { MeshoptEncoder, MeshoptSimplifier } from "meshoptimizer";
import sharp from "sharp";

const [, , input, output, ratioArg = "0.04"] = process.argv;
await MeshoptEncoder.ready;
await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ "meshopt.encoder": MeshoptEncoder });
const doc = await io.read(input);

await doc.transform(dedup(), weld());
for (const mesh of doc.getRoot().listMeshes()) {
  if (!mesh.getName().startsWith("Interior_")) continue;
  for (const prim of mesh.listPrimitives()) {
    // Seen only through glass from outside: topology-free "sloppy" simplification to a few % of triangles.
    const idx = prim.getIndices(), pos = prim.getAttribute("POSITION");
    const src = new Uint32Array(idx.getArray());
    const target = Math.min(src.length, Math.max(12, Math.floor((src.length * Number(ratioArg)) / 3) * 3));
    const [out] = MeshoptSimplifier.simplifySloppy(src, new Float32Array(pos.getArray()), 3, null, target, 0.05);
    if (out.length === 0) { prim.dispose(); continue; }
    idx.setArray(new Uint32Array(out));
    compactPrimitive(prim);
  }
}
await doc.transform(
  simplify({ simplifier: MeshoptSimplifier, error: 0.001 }),
  instance({ min: 5 }),
  // No palette(): it merges materials and loses the names the night lighting looks up (led, lamp, b_room...).
  flatten(),
  join(),
  prune(),
  sparse(),
  textureCompress({ encoder: sharp, targetFormat: "webp", resize: [512, 512] }),
  meshopt({ encoder: MeshoptEncoder, level: "high" }),
);
await io.write(output, doc);

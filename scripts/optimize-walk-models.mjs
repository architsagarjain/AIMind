/**
 * Prepares the Blender exports for the walk (/walk) for the web.
 *
 * Input: the folder of .glb files exported from Blender (see
 * docs/blender-brief). Output: public/walk/models/, which the walk loads.
 *
 * Each model is cleaned up (dedup, prune, weld) and quantized (as in
 * optimize-laptop.mjs: KHR_mesh_quantization needs no runtime decoder).
 * Textures are handled per model:
 *
 *  - "live": the baked lighting is dropped and the site lights the geometry
 *    itself, with the real-time sun and shadows. Used while a model's bake
 *    doesn't match the site's sun (the first exports were baked with the
 *    earlier sun). Re-baked with the current sun, a model can move to
 *    "baked" and keep its texture.
 *  - "ao": ambient-occlusion bakes (stands, frames, shelf). They carry no
 *    sunlight, so they're kept, small; the site uses them as the occlusion
 *    map under its own colour and live light.
 *  - "baked": the full bake is kept (the office: an interior whose warm
 *    baked light is the look).
 *
 * The plaza floor is not used: the site draws its own tiled floor. The
 * city backdrop is shown only from inside the office, through its window.
 *
 * The office's dense downloaded props are simplified (meshoptimizer).
 *
 * Usage: node scripts/optimize-walk-models.mjs <exports-folder> [out-folder]
 */
import { createRequire } from 'module';
import { mkdirSync, statSync, existsSync } from 'fs';
import { join } from 'path';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, quantize, simplify, textureCompress, weld } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';

const require = createRequire(import.meta.url);
const sharp = require('sharp');

const SRC = process.argv[2];
const OUT = process.argv[3] ?? 'public/walk/models';
if (!SRC) {
  console.error('usage: node scripts/optimize-walk-models.mjs <exports-folder> [out-folder]');
  process.exit(1);
}

/** mode, texture size, and nodes to drop. */
const MODELS = {
  'letters-archit': { mode: 'live' },
  'corridor-slice': { mode: 'live', drop: ['cs_floor'] },
  bollard: { mode: 'live' },
  'door-wall': { mode: 'live' },
  monolith: { mode: 'ao', size: 512 },
  'board-stand': { mode: 'ao', size: 512 },
  'gallery-frame': { mode: 'ao', size: 512 },
  shelf: { mode: 'ao', size: 1024 },
  // The downloaded props (plant, vases, sofa) are far denser than they look at
  // this distance; simplifying keeps their silhouettes and drops most triangles.
  office: { mode: 'baked', size: 1024, simplify: 0.35, unlit: true },
  mascot: { mode: 'live', skinned: true },
  // The city and trees outside the office window: shown, as baked, only from inside the office.
  'office-backdrop': { mode: 'baked', size: 1024, unlit: true },
};

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
mkdirSync(OUT, { recursive: true });
let total = 0;

for (const [name, cfg] of Object.entries(MODELS)) {
  const src = join(SRC, `${name}.glb`);
  if (!existsSync(src)) {
    console.log(`${name}: not in the exports, skipped`);
    continue;
  }
  const doc = await io.read(src);
  const root = doc.getRoot();

  for (const n of root.listNodes()) if (cfg.drop?.includes(n.getName())) n.dispose();
  if (cfg.mode === 'live') {
    // The site supplies the light; the texture (and with it the UVs) goes.
    for (const m of root.listMaterials()) m.setBaseColorTexture(null);
  }

  if (cfg.unlit) {
    // Shown as baked, unlit: the normals are never read.
    for (const mesh of root.listMeshes()) for (const p of mesh.listPrimitives()) p.setAttribute('NORMAL', null);
  }

  const steps = [dedup(), prune({ keepAttributes: false }), weld()];
  if (cfg.simplify) {
    await MeshoptSimplifier.ready;
    steps.push(simplify({ simplifier: MeshoptSimplifier, ratio: cfg.simplify, error: cfg.error ?? 0.002 }));
  }
  if (cfg.size) steps.push(textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [cfg.size, cfg.size], quality: 80 }));
  // Skinned meshes keep float positions: quantizing them moves the bind pose.
  if (!cfg.skinned) steps.push(quantize({ quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 12 }));
  await doc.transform(...steps);

  const out = join(OUT, `${name}.glb`);
  await io.write(out, doc);
  const before = statSync(src).size;
  const after = statSync(out).size;
  total += after;
  console.log(`${name.padEnd(15)} ${cfg.mode.padEnd(6)} ${(before / 1024).toFixed(0).padStart(6)} KB -> ${(after / 1024).toFixed(0).padStart(5)} KB`);
}
console.log(`total ${(total / 1024).toFixed(0)} KB`);

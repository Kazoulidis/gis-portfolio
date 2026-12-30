// Moves the built site's images, downloads and data out of dist/ into separate
// folders under /layers, one per image layer. Run by the Dockerfile after
// `npm run build`.
//
// The order matters as much as the split. Docker on the server checks an image
// from the bottom layer up, and once one layer is new it downloads that layer and
// every layer above it again, changed or not. So LAYERS runs from the files least
// likely to change (bottom) to the newest project (top), and the Dockerfile copies
// them in the same order:
//
//   LAYERS   the files of finished work, oldest first
//   new      everything LAYERS does not name, so a new project lands near the top by
//            itself. Once it is finished and `new` has grown, give it a line at the
//            END of LAYERS and a COPY just before `new` in the Dockerfile. Adding or
//            moving a line lower down makes the server fetch everything above it.
//   squares  the square card thumbnails of images/: small, and often redone
//
// What is left in dist/ (the pages) is the last layer and changes every release.
import fs from 'node:fs';
import path from 'node:path';

const DIST = process.env.SPLIT_DIST ?? 'dist';
const OUT = process.env.SPLIT_OUT ?? '/layers';
// SPLIT_DRY=1 only reports the layers: nothing is moved or created.
const DRY = process.env.SPLIT_DRY === '1';
// Each layer with the beginnings of the names it takes: the file's own name, or
// its top-level folder's if it sits in one.
const LAYERS = [
  ['challenge2025', ['30dmc-2025']],
  ['early', ['hellenic-fatalities', 'edessa', 'fatalities', 'stations', 'unesco', 'portrait']],
  ['week1', []], // the 2026 challenge, a week of days each: see week()
  ['week2', []],
  ['week3', []],
  ['week4', []],
  ['school', ['102TEST', 'enc-', 'eopf-', 'block102', 'census-boeotia', 'egnatia', 'evia', 'kassandrou', 'peraia', 'photogrammetry',
    'pylaia', 'satellite-lab', 'sentinel2-lab', 'serres', 'thermi', 'thessaloniki-green', 'thessaly']],
  ['gravel', ['wind', 'gravel', 'nasa-arset', 'thesis']],
  ['december', ['marmara', 'west-clare', 'thessaloniki-ground']],
  ['wildfire', ['portugal-wildfire']],
];
const layers = [...LAYERS.map(([name]) => name), 'new', 'squares'];

// The Dockerfile must copy exactly these layers, in this order: the files of a
// layer it forgets would be missing from the site without any error.
const copied = [...fs.readFileSync(new URL('../Dockerfile', import.meta.url), 'utf8').matchAll(/^COPY --from=build \/layers\/(\w+)\/ /gm)].map((m) => m[1]);
if (copied.join() !== layers.join()) throw new Error(`Dockerfile copies the layers\n  ${copied.join()}\nbut split-layers.mjs makes\n  ${layers.join()}`);

if (!DRY) for (const l of layers) fs.mkdirSync(path.join(OUT, l), { recursive: true });

function week(day) {
  if (day <= 7) return 'week1';
  if (day <= 14) return 'week2';
  if (day <= 21) return 'week3';
  return 'week4';
}

function layerFor(dir, rel) {
  const parts = rel.split('/');
  const top = parts[0];
  const day = top.match(/^30dmc-2026-day-(\d+)/);
  if (day) return week(Number(day[1]));
  if (dir === 'images' && parts.length === 1 && /-square\.[a-z]+$/.test(top)) return 'squares';
  return LAYERS.find(([, starts]) => starts.some((x) => top.startsWith(x)))?.[0] ?? 'new';
}

const counts = Object.fromEntries(layers.map((l) => [l, [0, 0]]));
for (const dir of ['downloads', 'images', 'data']) {
  const root = path.join(DIST, dir);
  if (!fs.existsSync(root)) continue;
  for (const entry of fs.readdirSync(root, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const abs = path.join(entry.parentPath, entry.name);
    const rel = path.relative(root, abs).split(path.sep).join('/');
    const layer = layerFor(dir, rel);
    const dest = path.join(OUT, layer, dir, rel);
    counts[layer][0] += 1;
    counts[layer][1] += fs.statSync(abs).size;
    if (DRY) continue;
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.renameSync(abs, dest);
  }
  if (!DRY) fs.rmSync(root, { recursive: true, force: true });
}
for (const [l, [n, size]] of Object.entries(counts)) console.log(`${l}\t${n} files\t${(size / 1e6).toFixed(1)} MB`);

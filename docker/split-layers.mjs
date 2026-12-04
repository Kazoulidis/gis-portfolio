// Moves the built site's images, downloads and data out of dist/ into separate
// folders under /layers, one per image layer, so that a release only ships the
// layers whose files changed. Run by the Dockerfile after `npm run build`.
//
//   week1..week4  the 2026 challenge, a week of days each (they arrived a week at a time)
//   squares       the square card thumbnails of images/: small, and the files most often redone
//   rest00..15    everything else, bucketed by project: a file's key is its top-level
//                 folder if it sits in one, else the first two words of its name
//                 (thessaly-plan-wide.webp -> thessaly-plan), hashed into 16 buckets.
//                 A project's files stay together, so editing one project ships only
//                 its bucket, about a sixteenth of the whole, not all of it.
//
// What is left in dist/ (the pages) is the last layer and changes every release.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const DIST = process.env.SPLIT_DIST ?? 'dist';
const OUT = process.env.SPLIT_OUT ?? '/layers';
// SPLIT_DRY=1 only reports the layers: nothing is moved or created.
const DRY = process.env.SPLIT_DRY === '1';
const BUCKETS = 16;
const pad = (n) => String(n).padStart(2, '0');
const layers = ['week1', 'week2', 'week3', 'week4', 'squares', ...Array.from({ length: BUCKETS }, (_, i) => `rest${pad(i)}`)];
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
  const key = parts.length > 1 ? `${dir}/${top}` : top.split('-').slice(0, 2).join('-');
  const n = parseInt(createHash('md5').update(key).digest('hex').slice(0, 7), 16) % BUCKETS;
  return `rest${pad(n)}`;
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

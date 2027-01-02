/**
 * Whether Mount Olympus can be seen from a spot, worked out in the browser from a coarse elevation grid: the line of sight with the
 * curve of the Earth and refraction, the view toward the mountain and the line from the side. Used by the live map
 * (SightlineMap.astro) and by the printed sheets one can click (SightSheet.astro). The files are described in SightlineMap.astro.
 */
// Light bends a little around the Earth, which stretches its radius for a
// sightline; k = 1/7 is the usual value, as on the printed map.
const R_EFF = 6371000 / (1 - 1 / 7);
const FOV = 60;                       // degrees across the panorama
export interface Place { name: string; kind: string; lat: number; lon: number; elev: number }
export interface Meta {
  summit: { lat: number; lon: number; elev: number };
  grid: { size: number; half: number; cell: number; radius: number };
  /** A finer grid around Thessaloniki, centred on (x, y) in the same projection. */
  fine?: { size: number; x: number; y: number; half: number; cell: number };
  overlay: [[number, number], [number, number]];
  places: Place[];
  /** The 90 m tiles: cell, cells per tile, the grid's half-width, and the tiles that exist (all-sea ones do not). */
  t90?: { cell: number; tile: number; half: number; tiles: string[] };
  /** Landmark summits from OpenStreetMap, for labels only (Day_05/prep/web_peaks.py). */
  peaks?: { name: string; lat: number; lon: number; elev: number }[];
}

const rad = Math.PI / 180;
export const fmt = (n: number) => Math.round(n).toLocaleString('en-GB');

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((ok, fail) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = () => fail(new Error(`Could not load ${url}`));
    img.src = url;
  });
}

export interface Sight {
  vx: number; vy: number; D: number; ground: number; h0: number;
  seen: boolean; hidden: number; needed: number;
  ox: number; oy: number; od: number; oh: number;     // the obstacle
  d: Float32Array; h: Float32Array;
}

export type SightEngine = Awaited<ReturnType<typeof load>>;
const engines = new Map<string, Promise<SightEngine>>();
/** One copy of the terrain for the whole page, however many views use it. */
export function loadSight(src: string): Promise<SightEngine> {
  let e = engines.get(src);
  if (!e) { e = load(src); engines.set(src, e); e.catch(() => engines.delete(src)); }
  return e;
}

async function load(src: string) {
  const res = await fetch(src);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  const meta: Meta = await res.json();
  const [terrain, fineImg] = await Promise.all([
    loadImage(src.replace('-meta.json', '-terrain.png')),
    meta.fine ? loadImage(src.replace('-meta.json', '-terrain-fine.png')).catch(() => null) : Promise.resolve(null),
  ]);

  // --- The grids: heights from the packed PNGs -----------------------------
  const { size: N, half: HALF, cell: CELL, radius: RS } = meta.grid;
  function unpack(img: HTMLImageElement): Float32Array {
    const w = img.naturalWidth, h = img.naturalHeight;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d', { willReadFrequently: true })!;
    ctx.drawImage(img, 0, 0);
    const px = ctx.getImageData(0, 0, w, h).data;
    const out = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) out[i] = px[i * 4] * 256 + px[i * 4 + 1];
    return out;
  }
  const H = unpack(terrain);

  // The 90 m tiles, fetched as the viewer reaches them; null while one is loading.
  const T = meta.t90;
  const tileSet = new Set(T?.tiles ?? []);
  const tiles = new Map<string, { h: Float32Array; w: number } | null>();
  const tileBase = src.replace('-meta.json', '-t90/');
  // The ground at grid coordinates on the 90 m tiles, or null until its tile has loaded.
  function ground90(x: number, y: number, later: () => void): number | null {
    if (!T) return null;
    const c = (x + T.half) / T.cell - 0.5, r = (T.half - y) / T.cell - 0.5;
    if (c < 0 || r < 0) return null;
    const c0 = c | 0, r0 = r | 0, key = `${Math.floor(r0 / T.tile)}_${Math.floor(c0 / T.tile)}`;
    if (!tileSet.has(key)) return 0;                     // all sea
    const t = tiles.get(key);
    if (t === undefined) {
      tiles.set(key, null);
      loadImage(tileBase + key + '.png')
        .then((img) => { tiles.set(key, { h: unpack(img), w: img.naturalWidth }); later(); })
        .catch(() => tiles.delete(key));
      return null;
    }
    if (t === null) return null;
    const lc = c0 % T.tile, lr = r0 % T.tile, fc = c - c0, fr = r - r0, i = lr * t.w + lc, w = t.w;
    return (t.h[i] * (1 - fc) + t.h[i + 1] * fc) * (1 - fr) + (t.h[i + w] * (1 - fc) + t.h[i + w + 1] * fc) * fr;
  }
  const F = meta.fine && fineImg ? { ...meta.fine, h: unpack(fineImg) } : null;

  // Bilinear height on one grid, given its centre, half-width and cell; null off the grid.
  function sample(g: Float32Array, n: number, cx: number, cy: number, half: number, cell: number, x: number, y: number) {
    const c = (x - cx + half) / cell - 0.5;
    const r = (cy + half - y) / cell - 0.5;
    if (c < 0 || r < 0 || c >= n - 1 || r >= n - 1) return null;
    const c0 = c | 0, r0 = r | 0, fc = c - c0, fr = r - r0, i = r0 * n + c0;
    return (g[i] * (1 - fc) + g[i + 1] * fc) * (1 - fr) + (g[i + n] * (1 - fc) + g[i + n + 1] * fc) * fr;
  }
  // Height at grid coordinates (metres from the summit, y north): the 60 m grid around
  // Thessaloniki where it reaches, the 300 m one elsewhere, sea level off both.
  function height(x: number, y: number): number {
    if (F) {
      const v = sample(F.h, F.size, F.x, F.y, F.half, F.cell, x, y);
      if (v !== null) return v;
    }
    return sample(H, N, 0, 0, HALF, CELL, x, y) ?? 0;
  }

  // Azimuthal equidistant on a sphere, centred on the summit, as the grid is.
  const p0 = meta.summit.lat * rad, l0 = meta.summit.lon * rad;
  function toGrid(lat: number, lon: number): [number, number] {
    const p = lat * rad, dl = lon * rad - l0;
    const cc = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(dl);
    const c = Math.acos(Math.min(1, Math.max(-1, cc)));
    const k = c < 1e-9 ? 1 : c / Math.sin(c);
    return [RS * k * Math.cos(p) * Math.sin(dl), RS * k * (Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(dl))];
  }
  function toLatLng(x: number, y: number): [number, number] {
    const rho = Math.hypot(x, y);
    if (rho < 1e-6) return [meta.summit.lat, meta.summit.lon];
    const c = rho / RS;
    const p = Math.asin(Math.cos(c) * Math.sin(p0) + (y * Math.sin(c) * Math.cos(p0)) / rho);
    const l = l0 + Math.atan2(x * Math.sin(c), rho * Math.cos(p0) * Math.cos(c) - y * Math.sin(p0) * Math.sin(c));
    return [p / rad, l / rad];
  }

  // Every summit the panorama may name: the printed map's peaks, then the landmarks.
  const landmarks: Place[] = (meta.peaks ?? []).map((p) => ({ ...p, kind: 'peak' }));
  /** Every place but the summit itself, by name. */
  const sorted = [...meta.places].filter((p) => p.kind !== 'summit').sort((a, b) => a.name.localeCompare(b.name));

  /** Pulls a point back onto the grid. */
  function onGrid(x: number, y: number): [number, number] {
    const lim = HALF - 5000;
    return [Math.max(-lim, Math.min(lim, x)), Math.max(-lim, Math.min(lim, y))];
  }

  // Places near a point, for naming what is in the way.
  function nearest(x: number, y: number, within: number): Place | null {
    let best: Place | null = null, bd = within;
    for (const p of meta.places) {
      const [px, py] = toGrid(p.lat, p.lon);
      const d = Math.hypot(px - x, py - y);
      if (d < bd) { bd = d; best = p; }
    }
    return best;
  }

  // --- The sightline ----------------------------------------------------------
  /** From a spot: `at` is the place it was picked as, if any, and `later` runs when finer ground has arrived. */
  function sightline(lat: number, lon: number, eye: number, at: Place | null, later: () => void): Sight {
    const [vx, vy] = toGrid(lat, lon);
    const D = Math.hypot(vx, vy);
    // A 300 m cell averages a summit down by a hundred metres or more, enough to sink
    // the viewer below the next ridge; standing on a named place, take its known height.
    // Dropped by hand within 500 m of a named summit counts as standing on it.
    const peak = at ?? meta.places.find((p) => p.kind === 'peak' && Math.hypot(...toGrid(p.lat, p.lon).map((c, k) => c - (k ? vy : vx))) < 500);
    // Off the fine grid around Thessaloniki, the ground comes from the 90 m tiles once loaded.
    const fineHere = F !== null && sample(F.h, F.size, F.x, F.y, F.half, F.cell, vx, vy) !== null;
    const g90 = fineHere ? null : ground90(vx, vy, later);
    const ground = Math.max(g90 ?? height(vx, vy), peak?.elev ?? -Infinity);
    const h0 = ground + eye;
    const S = meta.summit.elev - (D * D) / (2 * R_EFF);    // the summit, lowered by the curve
    const n = Math.max(50, Math.min(1200, Math.round(D / 100)));
    const d = new Float32Array(n), h = new Float32Array(n);
    // Two maxima: everything short of the summit's own top decides whether it is
    // seen and what blocks it; only the ground short of the massif (15 km out)
    // decides how much of the mountain is below the horizon, or its own slopes
    // would count as hiding it.
    // A grid cannot judge the ground right beside you: a cell half a metre above the eye 200 m
    // away would hide hundreds of metres of the mountain, and on a summit the averaged cell
    // next door outranks the one you stand on. So nothing within two cells of the viewer counts
    // as an obstacle: 120 m on the fine grid around Thessaloniki, 600 m elsewhere.
    const near = 2 * (fineHere ? F!.cell : CELL);
    let best = -Infinity, bi = -1, fore = -Infinity, need = -Infinity;
    for (let i = 0; i < n; i++) {
      const t = (i + 1) / (n + 1);
      d[i] = t * D;
      h[i] = height(vx * (1 - t), vy * (1 - t));
      // the last 1.5 km is the summit's own slope, not an obstacle
      if (d[i] > D - 1500 || d[i] < near) continue;
      const a = h[i] - (d[i] * d[i]) / (2 * R_EFF);
      const ang = (a - h0) / d[i];
      if (ang > best) { best = ang; bi = i; }
      if (d[i] < D - 15_000 && ang > fore) fore = ang;
      // the eye height at which this point stops blocking the summit
      const H = (a / d[i] - S / D) / (1 / d[i] - 1 / D);
      if (H > need) need = H;
    }
    const sumAng = (S - h0) / D;
    const seen = sumAng >= best;
    const hidden = fore === -Infinity ? 0 : Math.max(0, h0 + fore * D + (D * D) / (2 * R_EFF));
    const t = bi >= 0 ? d[bi] / D : 0;
    return {
      vx, vy, D, ground, h0, seen, hidden: Math.min(hidden, meta.summit.elev),
      needed: Math.max(0, need - ground),
      ox: vx * (1 - t), oy: vy * (1 - t), od: bi >= 0 ? d[bi] : 0, oh: bi >= 0 ? h[bi] : 0, d, h,
    };
  }

  /** What a line of sight comes to, in words: the verdict, its bold start, and the facts under it. */
  function describe(s: Sight): { bold: string; rest: string; facts: string } {
    const km = s.D / 1000;
    // The ground under the figure, the height the rest is reckoned from.
    const here = s.ground < 1 ? 'You are at sea level. ' : `You stand at ${fmt(s.ground)} m. `;
    if (s.D < 1500) return { bold: 'You are on the summit.', rest: '', facts: 'Drag the figure away from Olympus.' };
    if (s.seen) {
      return { bold: 'Olympus is in view', rest: `, ${fmt(km)} km away.`, facts: here + (s.hidden > 1
        ? `The lowest ${fmt(s.hidden)} m of the mountain are below your horizon.`
        : 'You can see it down to its foot.') };
    }
    const p = nearest(s.ox, s.oy, 6000);
    const what = s.oh < 1
      ? 'the curve of the sea'
      : `high ground ${fmt(s.od / 1000)} km away, ${fmt(s.oh)} m${p ? `, near ${p.name}` : ''}`;
    return { bold: 'Olympus is hidden', rest: `, ${fmt(km)} km away, by ${what}.`, facts: here + (s.needed < 3000
      ? `You would need to stand about ${fmt(s.needed)} m higher to see the summit.`
      : 'No realistic height would bring the summit into view.') };
  }

  // --- Panorama -------------------------------------------------------------
  /** Draws the view and returns the summits it names and how much taller it draws heights. */
  function drawPano(pano: HTMLCanvasElement, s: Sight, quick: boolean) {
    const dpr = window.devicePixelRatio || 1;
    const cssW = pano.clientWidth, cssH = pano.clientHeight;
    const scale = dpr;
    const W = Math.max(100, Math.round(cssW * dpr)), Hh = Math.max(60, Math.round(cssH * dpr));
    pano.width = W; pano.height = Hh;
    const ctx = pano.getContext('2d')!;
    const az0 = Math.atan2(-s.vx, -s.vy);                 // toward the summit, in the grid's plane
    // Sample the skyline: distance steps grow with distance, as detail shrinks. Per step,
    // the curve's drop and the colour (paler with distance) are worked out once.
    const stepList: number[] = [];
    const grow = quick ? 0.007 : 0.004;
    for (let dd = 120; dd < 300_000; dd += Math.max(quick ? CELL : CELL / 2, dd * grow)) stepList.push(dd);
    const NS = stepList.length;
    const steps = Float64Array.from(stepList);
    const lift = new Float64Array(NS), colour = new Uint32Array(NS);
    const SEA = (255 << 24) | (230 << 16) | (199 << 8) | 158;        // RGBA, little-endian
    for (let k = 0; k < NS; k++) {
      lift[k] = -(steps[k] * steps[k]) / (2 * R_EFF) - s.h0;
      const t = Math.min(1, steps[k] / 150_000) ** 0.7;
      const r = Math.round(77 + 127 * t), g = Math.round(84 + 130 * t), b = Math.round(92 + 138 * t);
      colour[k] = (255 << 24) | (b << 16) | (g << 8) | r;
    }
    const sumAng = Math.atan((meta.summit.elev - (s.D * s.D) / (2 * R_EFF) - s.h0) / s.D) / rad;
    // First pass: the slope (rise over distance) of every step in every column, and the
    // highest of them to fit the vertical scale. Slopes order as angles do, so the arctangent
    // waits for the few steps that end up drawn. The terrain is sampled once per screen pixel
    // across (a 300 m grid has no more to give), every other one while dragging, and always
    // drawn at the screen's full resolution, so the outline stays sharp.
    const WS = Math.max(100, Math.round(quick ? cssW / 2 : cssW));
    const slope = new Float32Array(WS * NS), sea = new Uint8Array(WS * NS);
    let topSlope = -Infinity;
    // The terrain lookup, inlined from height() for this hot loop.
    const fx0 = F ? F.x - F.half : 0, fy0 = F ? F.y + F.half : 0, fn = F ? F.size : 0;
    for (let j = 0; j < WS; j++) {
      const az = az0 + ((j / (WS - 1)) - 0.5) * FOV * rad;
      const sx = Math.sin(az), sy = Math.cos(az), o = j * NS;
      for (let k = 0; k < NS; k++) {
        const dd = steps[k], x = s.vx + sx * dd, y = s.vy + sy * dd;
        let hh = 0, g = H, n = N;
        let c = -1, r = -1;
        if (F) { c = (x - fx0) / F.cell - 0.5; r = (fy0 - y) / F.cell - 0.5; g = F.h; n = fn; }
        if (!(c >= 0 && r >= 0 && c < n - 1 && r < n - 1)) {
          c = (x + HALF) / CELL - 0.5; r = (HALF - y) / CELL - 0.5; g = H; n = N;
        }
        if (c >= 0 && r >= 0 && c < n - 1 && r < n - 1) {
          const c0 = c | 0, r0 = r | 0, fc = c - c0, fr = r - r0, i = r0 * n + c0;
          hh = (g[i] * (1 - fc) + g[i + 1] * fc) * (1 - fr) + (g[i + n] * (1 - fc) + g[i + n + 1] * fc) * fr;
        }
        const v = (hh + lift[k]) / dd;
        slope[o + k] = v;
        if (hh <= 0) sea[o + k] = 1;
        if (v > topSlope) topSlope = v;
      }
    }
    const top = Math.max(sumAng, 0.2, Math.atan(topSlope) / rad);
    // Vertical range: from just below the horizon to above the higher of Olympus and the skyline.
    const lo = -Math.max(0.25, Math.atan(Math.sqrt(2 * Math.max(s.h0, 1) / R_EFF)) / rad * 1.6);
    const hi = top + (top - lo) * 0.18;
    const img = ctx.createImageData(W, Hh);
    const px = new Uint32Array(img.data.buffer);
    const row = (a: number) => Math.max(0, Math.min(Hh, Math.round(((hi - a) / (hi - lo)) * Hh)));
    // Second pass, near to far: each step that rises above everything nearer paints the band
    // between the two.
    const skyline = new Float32Array(W);              // the highest angle in each column
    for (let j = 0; j < W; j++) {
      const o = Math.min(WS - 1, Math.floor((j * WS) / W)) * NS;
      let smax = -Infinity, amax = lo - 1, rmax = Hh;
      for (let k = 0; k < NS; k++) {
        const v = slope[o + k];
        if (v <= smax) continue;
        smax = v;
        const a = Math.atan(v) / rad;
        const r0 = row(a);
        if (r0 < rmax) {
          const c = sea[o + k] ? SEA : colour[k];
          for (let y = r0; y < rmax; y++) px[y * W + j] = c;
          rmax = r0;
        }
        amax = a;
      }
      skyline[j] = amax;
    }
    ctx.putImageData(img, 0, 0);
    // Other peaks, labelled only where the summit itself makes the skyline from here (its
    // angle within 0.05 degrees of the highest there), as on the printed panorama. Highest
    // first; a label that would overlap one already placed is left out.
    const placed: [number, number][] = [[(W - 1) / 2 - 45 * scale, (W - 1) / 2 + 45 * scale]];   // Olympus's label
    const labelled: Place[] = [];
    const peaks = [...meta.places.filter((p) => p.kind === 'peak'), ...landmarks]
      .map((p) => {
        const [px, py] = toGrid(p.lat, p.lon);
        const dx = px - s.vx, dy = py - s.vy, dd = Math.hypot(dx, dy);
        let off = (Math.atan2(dx, dy) - az0) / rad;
        off = ((off + 540) % 360) - 180;
        const ang = Math.atan((p.elev - (dd * dd) / (2 * R_EFF) - s.h0) / dd) / rad;
        return { p, off, ang, dd };
      })
      .filter((q) => q.dd > 1500 && Math.abs(q.off) < FOV / 2 - 1)
      .sort((x, y) => y.ang - x.ang);
    ctx.save();
    ctx.font = `${10 * scale}px Georgia, serif`; ctx.textAlign = 'center'; ctx.fillStyle = '#333'; ctx.strokeStyle = '#555';
    ctx.lineWidth = Math.max(1, scale * 0.8);
    for (const q of peaks) {
      const j = Math.round((q.off / FOV + 0.5) * (W - 1));
      let top = -Infinity;
      for (let k = Math.max(0, j - 3); k <= Math.min(W - 1, j + 3); k++) top = Math.max(top, skyline[k]);
      if (q.ang < top - 0.05) continue;                // behind a nearer ridge
      const half = ctx.measureText(q.p.name).width / 2 + 4 * scale;
      if (placed.some(([a, b]) => j + half > a && j - half < b)) continue;
      placed.push([j - half, j + half]); labelled.push(q.p);
      const y = row(q.ang);
      ctx.beginPath(); ctx.moveTo(j, y - 2 * scale); ctx.lineTo(j, y - 6 * scale); ctx.stroke();
      ctx.fillText(q.p.name, j, y - 9 * scale);
    }
    ctx.restore();
    // Olympus: a red mark where the summit is, solid if seen, open if hidden.
    const jc = (W - 1) / 2, ys = row(sumAng);
    ctx.save();
    ctx.lineWidth = Math.max(1, scale);
    ctx.strokeStyle = '#c81e2d'; ctx.fillStyle = '#c81e2d';
    ctx.beginPath(); ctx.moveTo(jc, ys); ctx.lineTo(jc - 5 * scale, ys - 8 * scale); ctx.lineTo(jc + 5 * scale, ys - 8 * scale); ctx.closePath();
    if (s.seen) ctx.fill(); else { ctx.setLineDash([2 * scale, 2 * scale]); ctx.stroke(); }
    ctx.setLineDash([]);
    ctx.font = `${11 * scale}px Georgia, serif`; ctx.textAlign = 'center'; ctx.fillStyle = '#222';
    ctx.fillText(s.seen ? 'Olympus' : 'Olympus (hidden)', jc, ys - 11 * scale);
    ctx.restore();
    // How much taller the angles are drawn than they are.
    const vex = (Hh / (hi - lo)) / (W / FOV);
    return { named: labelled, scale: `(${FOV}° across; heights drawn ${vex < 1.5 ? 'true to scale' : `${Math.round(vex)} times taller`})` };
  }

  // --- Profile ----------------------------------------------------------------
  function drawProfile(prof: HTMLCanvasElement, s: Sight) {
    const dpr = window.devicePixelRatio || 1;
    const cssW = prof.clientWidth, cssH = prof.clientHeight;
    const W = Math.round(cssW * dpr), Hh = Math.round(cssH * dpr);
    prof.width = W; prof.height = Hh;
    const ctx = prof.getContext('2d')!;
    ctx.scale(dpr, dpr);
    // Edge to edge, like the panorama above it, so the two read as one width.
    const m = { l: 0, r: 0, t: 10, b: 24 };
    const w = cssW - m.l - m.r, hgt = cssH - m.t - m.b;
    const drop = (x: number) => (x * x) / (2 * R_EFF);
    // Heights relative to the eye's level plane; the range shows the low part well.
    const yMax = Math.max(meta.summit.elev - drop(s.D) - s.h0, 200) * 1.05;
    const yMin = Math.min(-drop(s.D) - s.h0, -50) * 1.1;
    const X = (d: number) => m.l + (d / s.D) * w;
    const Y = (v: number) => m.t + ((yMax - v) / (yMax - yMin)) * hgt;
    ctx.clearRect(0, 0, cssW, cssH);
    // sea, bent by the curve
    ctx.fillStyle = '#c4def0';
    ctx.beginPath(); ctx.moveTo(X(0), Y(yMin));
    for (let i = 0; i <= 100; i++) { const d = (i / 100) * s.D; ctx.lineTo(X(d), Y(-drop(d) - s.h0)); }
    ctx.lineTo(X(s.D), Y(yMin)); ctx.closePath(); ctx.fill();
    // ground
    ctx.fillStyle = '#8c8c8c';
    ctx.beginPath(); ctx.moveTo(X(0), Y(-s.h0));
    ctx.lineTo(X(0), Y(s.ground - s.h0));
    for (let i = 0; i < s.d.length; i++) ctx.lineTo(X(s.d[i]), Y(s.h[i] - drop(s.d[i]) - s.h0));
    ctx.lineTo(X(s.D), Y(meta.summit.elev - drop(s.D) - s.h0));
    for (let i = s.d.length - 1; i >= 0; i--) ctx.lineTo(X(s.d[i]), Y(-drop(s.d[i]) - s.h0));
    ctx.closePath(); ctx.fill();
    // the sightline: to the summit if seen, else over the obstacle
    const target = s.seen ? meta.summit.elev - drop(s.D) - s.h0 : s.hidden - drop(s.D) - s.h0;
    ctx.strokeStyle = s.seen ? '#1d7a3a' : '#c81e2d'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(s.D), Y(target)); ctx.stroke();
    if (!s.seen && s.od > 0) {
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#222'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(X(s.od), Y(s.oh - drop(s.od) - s.h0), 3.5, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
    }
    // axes
    ctx.strokeStyle = '#555'; ctx.lineWidth = 0.6; ctx.fillStyle = '#555';
    ctx.font = '11px system-ui, sans-serif'; ctx.textAlign = 'center';
    ctx.beginPath(); ctx.moveTo(m.l, m.t + hgt); ctx.lineTo(m.l + w, m.t + hgt); ctx.stroke();
    const km = s.D / 1000, stepKm = km > 120 ? 50 : km > 50 ? 20 : km > 20 ? 10 : 5;
    // Ticks short of the end, which carries the distance itself; the first label sits inside
    // the left edge.
    for (let k = 0; k <= km - stepKm * 0.4; k += stepKm) {
      if (k > 0 && X(k * 1000) > m.l + w - 62) break;      // no room before the distance itself on a narrow drawing
      ctx.beginPath(); ctx.moveTo(X(k * 1000), m.t + hgt); ctx.lineTo(X(k * 1000), m.t + hgt + 3); ctx.stroke();
      ctx.textAlign = k === 0 ? 'left' : 'center';
      ctx.fillText(String(k), X(k * 1000) + (k === 0 ? 2 : 0), m.t + hgt + 14);
    }
    ctx.textAlign = 'right';
    ctx.fillText(`${fmt(km)} km`, m.l + w - 2, m.t + hgt + 14);
    ctx.textAlign = 'left';
    ctx.fillText('you', m.l + 3, Y(0) - 4);
    ctx.textAlign = 'right';
    ctx.fillText('Mytikas', m.l + w - 2, m.t + 10);
  }

  return { meta, sorted, toGrid, toLatLng, onGrid, sightline, describe, drawPano, drawProfile };
}

/**
 * The printed score of "A Map You Can Hear", gliding past a fixed line as the recording plays.
 *
 * enescu-score.json and enescu-score-NN.webp come from Day_25/prep/score_web.py: the 49 systems of the first edition (Enoch & Cie,
 * 1904), cut from its pages, with the place of every bar in them (x: its first note, b: the bar lines) and the moment it is played (t).
 */
type Score = { h: number; systems: { p: number; y: number; w: number; x: number[]; b: number[] }[]; t: number[] };

export async function scoreStrip(canvas: HTMLCanvasElement, line = 0.3) {
  const score: Score = await fetch('/data/enescu-score.json').then((r) => { if (!r.ok) throw new Error(`score: ${r.status}`); return r.json(); });
  const g = canvas.getContext('2d')!, T = score.t, starts: number[] = [], X: number[] = [];
  let end = 0;
  for (const s of score.systems) { starts.push(end); for (const x of s.x) X.push(end + x); end += s.w; }
  const last = score.systems[score.systems.length - 1]; X.push(end - last.w + last.b[last.b.length - 1]);

  // smooth and never backwards between the bars (Fritsch and Carlson): a new line's clefs pass quickly, without a jerk
  const n = T.length, d = Array.from({ length: n - 1 }, (_, i) => (X[i + 1] - X[i]) / (T[i + 1] - T[i]));
  const m = Array.from({ length: n }, (_, i) => i === 0 ? d[0] : i === n - 1 ? d[n - 2] : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]));
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  function place(t: number) {
    if (t <= T[0]) return X[0];
    if (t >= T[n - 1]) return X[n - 1];
    let i = 0, k = n - 1;
    while (k - i > 1) { const c = (i + k) >> 1; if (T[c] <= t) i = c; else k = c; }
    if (still.matches) return X[i];                                          // a bar at a time
    const h = T[i + 1] - T[i], u = (t - T[i]) / h, v = 1 - u;
    return X[i] * (1 + 2 * u) * v * v + m[i] * h * u * v * v + X[i + 1] * u * u * (3 - 2 * u) - m[i + 1] * h * u * u * v;
  }

  const pages = new Map<number, HTMLImageElement>();
  let now = 0;
  function page(p: number) {
    let i = pages.get(p);
    if (!i) { i = new Image(); i.onload = () => draw(now); i.src = `/data/enescu-score-${String(p).padStart(2, '0')}.webp`; pages.set(p, i); }
    return i.complete && i.naturalWidth ? i : null;
  }
  function draw(t: number) {
    now = t;
    const { width: w, height: h } = canvas; if (!w || !canvas.clientWidth) return;
    const k = h / score.h, at = Math.round(w * line), left = place(t) - at / k, right = left + w / k;
    g.fillStyle = '#08060f'; g.fillRect(0, 0, w, h); g.imageSmoothingQuality = 'high';
    for (let i = 0; i < score.systems.length; i++) {
      const s = score.systems[i], a = starts[i];
      if (a > right + 1500 || a + s.w < left) continue;                        // the next line is fetched before it is needed
      const pic = page(s.p);
      if (pic && a < right) g.drawImage(pic, 0, s.y, s.w, score.h, (a - left) * k, 0, s.w * k, h);
    }
    g.fillStyle = 'rgba(8,6,15,0.5)'; g.fillRect(0, 0, at, h);                  // what has been played steps back
    g.fillStyle = 'rgba(248,118,92,0.9)'; g.fillRect(at, 0, Math.max(1, Math.round(w / canvas.clientWidth * 1.5)), h);
  }
  function size() {
    const r = canvas.getBoundingClientRect(); if (!r.width) return;
    const dpr = Math.min(devicePixelRatio || 1, 2); canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr); draw(now);
  }
  new ResizeObserver(size).observe(canvas); size();

  /** The moment printed under a pointer. */
  function moment(clientX: number) {
    const r = canvas.getBoundingClientRect(), x = place(now) + ((clientX - r.left) / r.width - line) * r.width * score.h / r.height;
    let i = X.findIndex((v) => v > x); i = i < 0 ? n - 1 : Math.max(1, i);
    return T[i - 1] + Math.max(0, Math.min(1, (x - X[i - 1]) / (X[i] - X[i - 1]))) * (T[i] - T[i - 1]);
  }
  return { draw, moment, place, bars: X, times: T };
}

/**
 * For the players of "A Map You Can Hear" at faster speeds. There the browser cuts and joins the sound to keep its pitch, which would
 * blur the map, so the page reads the same moments from the recording itself.
 */
export const speeds = [1, 1.25, 1.5, 1.75, 2];

/** The decibels an AnalyserNode would give for the `n` samples of `x` that end at `end` (Blackman window, no smoothing). */
export function spectrum(n: number) {
  const win = Float64Array.from({ length: n }, (_, i) => 0.42 - 0.5 * Math.cos(2 * Math.PI * i / n) + 0.08 * Math.cos(4 * Math.PI * i / n));
  const cos = Float64Array.from({ length: n / 2 }, (_, i) => Math.cos(2 * Math.PI * i / n)), sin = Float64Array.from({ length: n / 2 }, (_, i) => -Math.sin(2 * Math.PI * i / n));
  const re = new Float64Array(n), im = new Float64Array(n), rev = new Uint32Array(n);
  for (let i = 1; i < n; i++) rev[i] = (rev[i >> 1] >> 1) | (i & 1 ? n >> 1 : 0);
  return (x: Float32Array, end: number, out: Float32Array) => {
    for (let i = 0; i < n; i++) { re[rev[i]] = (x[end - n + i] ?? 0) * win[i]; im[i] = 0; }
    for (let len = 2; len <= n; len <<= 1) {
      const h = len >> 1, step = n / len;
      for (let a = 0; a < n; a += len) for (let k = 0; k < h; k++) {
        const c = cos[k * step], s = sin[k * step], p = a + k, q = p + h, u = re[q] * c - im[q] * s, v = re[q] * s + im[q] * c;
        re[q] = re[p] - u; im[q] = im[p] - v; re[p] += u; im[p] += v;
      }
    }
    for (let b = 0; b < n / 2; b++) out[b] = 20 * Math.log10(Math.hypot(re[b], im[b]) / n);
  };
}

const openings = new Map<string, Promise<Float32Array>>();
/** The first `seconds` of the recording as samples, both channels as one. The start of the file is enough (256 kbit/s), and it is fetched once. */
export function opening(url: string, seconds: number) {
  let p = openings.get(url);
  if (!p) {
    p = (async () => {
      const bytes = seconds * 32000, res = await fetch(url, { headers: { Range: `bytes=0-${bytes - 1}` } });
      if (!res.ok) throw new Error(`recording: ${res.status}`);
      const b = await new OfflineAudioContext(1, 1, 44100).decodeAudioData((await res.arrayBuffer()).slice(0, bytes));
      const x = new Float32Array(b.length);
      for (let c = 0; c < b.numberOfChannels; c++) { const d = b.getChannelData(c); for (let i = 0; i < x.length; i++) x[i] += d[i] / b.numberOfChannels; }
      return x;
    })();
    p.catch(() => openings.delete(url)); openings.set(url, p);
  }
  return p;
}

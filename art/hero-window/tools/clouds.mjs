import { sharp, B, load, save, clamp, step } from './lib.mjs';
// a cloud is what differs from the blue behind it; the sky colour is read from the edges of the cut
const cut = async (id, box, W, name, { lo = 0.04, hi = 0.62, white = 250 } = {}) => {
  const [l, t, w, h] = box; const im = await load(sharp(B + id + '.jpg').extract({ left: l, top: t, width: w, height: h }).resize({ width: W }));
  const { d } = im; const S = (x, y, c) => { const p = (xx, yy) => { let s = 0, n = 0; for (let j = 0; j < 14; j++) for (let i = 0; i < 14; i++) { const X = clamp(Math.round(xx * (im.w - 15)) + i, 0, im.w - 1), Y = clamp(Math.round(yy * (im.h - 15)) + j, 0, im.h - 1); s += d0[(Y * im.w + X) * 4 + c]; n++; } return s / n; }; return p; };
  const d0 = Buffer.from(d); const pt = (fx, fy) => [0, 1, 2].map((c) => S(0, 0, c)(fx, fy)); const tl = pt(0, 0), tr = pt(1, 0), bl = pt(0, 1), br = pt(1, 1);
  for (let y = 0, o = 0; y < im.h; y++) for (let x = 0; x < im.w; x++, o += 4) {
    const u = x / im.w, v = y / im.h; const s = [0, 1, 2].map((c) => (tl[c] * (1 - u) + tr[c] * u) * (1 - v) + (bl[c] * (1 - u) + br[c] * u) * v);
    let a = clamp((d[o] - s[0]) / (white - s[0])); a = step(lo, hi, a);
    const f = step(0, 0.05, u) * step(0, 0.05, 1 - u) * step(0, 0.05, v) * step(0, 0.05, 1 - v); a *= f;
    // keep the cloud's own light and shade, without the blue
    const L = 0.35 * d[o] + 0.45 * d[o + 1] + 0.2 * d[o + 2]; const g = clamp(150 + (L - 120) * 0.86, 176, 255); const k = a > 0.02 ? clamp((L - (1 - a) * (0.35 * s[0] + 0.45 * s[1] + 0.2 * s[2])) / a, 0, 255) : 255; const m = Math.max(g, clamp(150 + (k - 120) * 0.86, 176, 255));
    d[o] = m; d[o + 1] = Math.min(255, m + 1); d[o + 2] = Math.min(255, m + 5); d[o + 3] = Math.round(a * 255);
  }
  await save(im, name + '.png'); console.log(name, im.w, im.h);
};
await Promise.all([cut('7833037', [90, 1290, 2500, 1340], 1500, 'cloud-a', { lo: 0.05, hi: 0.36 }), cut('1586981', [780, 580, 1040, 540], 1040, 'cloud-b', { lo: 0.08, hi: 0.75 }), cut('11916797', [60, 380, 2540, 1260], 1600, 'cloud-c', { lo: 0.07, hi: 0.85 })]);
const tile = async (n) => sharp(n + '.png').resize({ width: 600, height: 330, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).flatten({ background: '#6fb4e0' }).jpeg().toBuffer();
await sharp({ create: { width: 1800, height: 330, channels: 3, background: '#6fb4e0' } }).composite(await Promise.all(['cloud-a', 'cloud-b', 'cloud-c'].map(async (n, i) => ({ input: await tile(n), left: i * 600, top: 0 })))).jpeg({ quality: 86 }).toFile('clouds2.jpg');

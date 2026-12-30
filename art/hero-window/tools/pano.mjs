import { sharp, load, save, clamp, step, blank } from './lib.mjs';
// city-cut.png: Mumbai photo at half size with a transparent sky (3000 × 1890)
const T0 = Date.now();
const cut = await load('city-cut.png');
const noise = (() => { const g = new Float32Array(65536); let s = 7; for (let i = 0; i < 65536; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; g[i] = (s % 10000) / 10000; } return (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy); const p = (a, b) => g[((b & 255) << 8) | (a & 255)]; return (p(xi, yi) * (1 - u) + p(xi + 1, yi) * u) * (1 - v) + (p(xi, yi + 1) * (1 - u) + p(xi + 1, yi + 1) * u) * v; }; })();
const fbm = (x, y) => noise(x, y) * 0.5 + noise(x * 2.1 + 9, y * 2.1 + 4) * 0.27 + noise(x * 4.3 + 2, y * 4.3 + 17) * 0.15 + noise(x * 8.9, y * 8.9) * 0.08;
// brighter, warmer daylight
const grade = (img, { gain = 1.5, haze = 0, hazeTo = [205, 222, 232], warm = 1, sat = 1.12, low = 0 } = {}) => {
  const lut = new Uint8Array(256 * 4); const f = (v) => { const x = clamp((v / 255) * gain); const c = 1 - (1 - x) ** 1.22; return clamp(c * 0.96 + 0.035 * (1 - c)); };
  const out = { d: Buffer.from(img.d), w: img.w, h: img.h }, { d } = out;
  for (let o = 0; o < d.length; o += 4) { if (!d[o + 3]) continue; let r = f(d[o]) * (1 + 0.045 * warm), g = f(d[o + 1]) * (1 + 0.012 * warm), b = f(d[o + 2]) * (1 - 0.075 * warm); const L = 0.3 * r + 0.59 * g + 0.11 * b; const s = sat; r = L + (r - L) * s; g = L + (g - L) * s; b = L + (b - L) * s; const y = Math.floor(o / 4 / out.w) / out.h; const k = clamp(haze + low * step(0.55, 0.95, y)); d[o] = clamp(r * (1 - k) * 255 + hazeTo[0] * k, 0, 255); d[o + 1] = clamp(g * (1 - k) * 255 + hazeTo[1] * k, 0, 255); d[o + 2] = clamp(b * (1 - k) * 255 + hazeTo[2] * k, 0, 255); }
  return out;
};
const raw = (img) => sharp(img.d, { raw: { width: img.w, height: img.h, channels: 4 } });
// only the trees: everything under a leafy outline (points in half-size photo pixels)
const crown = [[0, 1755], [140, 1752], [330, 1722], [420, 1690], [500, 1672], [560, 1700], [620, 1728], [780, 1742], [900, 1760], [1080, 1750], [1250, 1775], [1400, 1782], [1660, 1766], [1760, 1742], [1880, 1740], [2060, 1755], [2200, 1772], [2300, 1760], [2350, 1736], [2440, 1738], [2520, 1760], [2620, 1742], [2690, 1700], [2760, 1668], [2860, 1652], [2940, 1650], [3000, 1648]];
const trees = (() => { const out = { d: Buffer.from(cut.d), w: cut.w, h: cut.h }; const top = new Float32Array(cut.w); for (let x = 0, k = 0; x < cut.w; x++) { while (crown[k + 1][0] < x) k++; const [x0, y0] = crown[k], [x1, y1] = crown[k + 1]; top[x] = y0 + ((y1 - y0) * (x - x0)) / (x1 - x0); }
  for (let y = 1500; y < cut.h; y++) for (let x = 0; x < cut.w; x++) { const e = y - top[x] - 16 + (fbm(x / 26, y / 26) - 0.5) * 62; const o = (y * cut.w + x) * 4; out.d[o + 3] = Math.round(255 * clamp(e / 2.4 + 0.5)); }
  out.d.fill(0, 0, 1500 * cut.w * 4); return out; })();
// single buildings, without the tall tower beside them
export const seg = { A: [[318, 855, 270, 905]], B: [[700, 720, 542, 1040]], C: [[1160, 1200, 150, 560]], D: [[1676, 812, 414, 948], [0, 0, 112, 96]], E: [[2086, 1270, 530, 490]] };
const box = (img, l, t, w, h, hide) => { const o = blank(w, h); for (let y = 0; y < h; y++) img.d.copy(o.d, y * w * 4, ((y + t) * img.w + l) * 4, ((y + t) * img.w + l + w) * 4); if (hide) for (let y = hide[1]; y < hide[3]; y++) o.d.fill(0, (y * w + hide[0]) * 4, (y * w + hide[2]) * 4); return o; };
const piece = async (img, [l, t, w, h], scale, { flip, grade: g, blur, hide } = {}) => { let p = raw(grade(box(img, l, t, w, h, hide), g)); const W = Math.round(w * scale), H = Math.round(h * scale); let b = await p.resize({ width: W, height: H, fit: 'fill', kernel: scale < 1 ? 'lanczos3' : 'cubic' }).png({ compressionLevel: 1 }).toBuffer(); if (flip) b = await sharp(b).flop().png({ compressionLevel: 1 }).toBuffer(); if (blur) b = await sharp(b).blur(blur).png({ compressionLevel: 1 }).toBuffer(); return { b, W, H }; };
for (let o = 0; o < trees.d.length; o += 4) if (trees.d[o + 3]) { const { d } = trees; const r = d[o], g = d[o + 1], b = d[o + 2]; d[o] = r * 0.82; d[o + 1] = Math.min(255, g * 1.03 + r * 0.04); d[o + 2] = b * 0.96; }
export const build = async (name, W, H, layers) => {
  const comp = [];
  await Promise.all(layers.map(async (L, i) => { if (L.fill) { comp[i] = { input: Buffer.from(`<svg width="${W}" height="${H}"><rect y="${L.y}" width="100%" height="100%" fill="${L.fill}"/></svg>`), left: 0, top: 0 }; return; } const p = await piece(L.trees ? trees : cut, L.from, L.scale, L); let left = Math.round(L.x), top = Math.round(L.y); const cl = Math.max(0, -left), ct = Math.max(0, -top), cw = Math.min(p.W, W - left) - cl, ch = Math.min(p.H, H - top) - ct; if (cw <= 0 || ch <= 0) return; const b = cl || ct || cw < p.W || ch < p.H ? await sharp(p.b).extract({ left: cl, top: ct, width: cw, height: ch }).png({ compressionLevel: 1 }).toBuffer() : p.b; comp[i] = { input: b, left: left + cl, top: top + ct }; }));
  await sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(comp.filter(Boolean)).png({ compressionLevel: 3 }).toFile(name + '.png');
  console.log(name, 'ms', Date.now() - T0);
};
const sky = (W, H, hz) => Buffer.from(`<svg width="${W}" height="${H}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="${hz}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#4b9fd6"/><stop offset=".45" stop-color="#86c3e6"/><stop offset=".8" stop-color="#bfdfee"/><stop offset="1" stop-color="#e3ebe6"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
export { sky };

export const place = (key, scale, x, flip, grade, line) => { const [from, hide] = seg[key]; return { from, hide, scale, x, y: line - (1750 - from[1]) * scale, flip, grade }; };
// a hazy row of the same city further away
export const row = (x0, x1, line, k, haze, order, gain = 1.4) => { const out = []; let x = x0, i = 0; while (x < x1) { const [key, sc, gap] = order[i % order.length]; const flip = i % 2 === 1; const scale = k * sc; out.push(place(key, scale, x, flip, { gain, haze, sat: 0.85 }, line)); x += seg[key][0][2] * scale * gap; i++; } return out; };
const ROW = [['E', 1, 0.92], ['C', 1.25, 0.8], ['D', 0.8, 0.86], ['B', 0.72, 0.9], ['E', 0.85, 1.02], ['A', 0.8, 0.95], ['C', 1, 1.1], ['D', 0.95, 0.9], ['E', 1.1, 0.95], ['B', 0.86, 1]];
if (process.argv[2] !== 'tall') {
  const s = 0.8344, base = 1944, near = { gain: 1.3, sat: 1, warm: 0.75 }, green = { gain: 1.45, sat: 1, warm: 0.2 };
  const mid = { gain: 1.42, haze: 0.3, sat: 0.98 };
  await Promise.all([build('pano', 3840, 2160, [
    ...row(-60, 3900, base + 4, 0.48, 0.66, ROW),
    ...row(-20, 3900, base + 8, 0.61, 0.5, [...ROW].reverse()),
    place('D', 0.62, 2350, true, mid, base + 14), place('C', 0.9, 2640, false, mid, base + 14), place('E', 0.72, 2760, true, mid, base + 14), place('B', 0.56, 3150, true, mid, base + 14), place('A', 0.6, 3440, false, mid, base + 14), place('E', 0.6, 3590, false, mid, base + 14),
    { from: [287, 0, 2713, 1890], scale: s, x: 0, y: base - 1750 * s, grade: near },
    { fill: '#25361b', y: base + 34 },
    { trees: true, from: [287, 1500, 2713, 390], scale: s, x: 0, y: base - 250 * s, grade: green },
    { trees: true, from: [1040, 1500, 1960, 390], scale: s, x: 2262, y: base - 250 * s, flip: true, grade: green },
    { trees: true, from: [0, 1500, 3000, 390], scale: 1.3, x: -30, y: base + 62 - 250 * 1.3, grade: { ...green, gain: 1.3 } },
  ]), build('front', 3840, 2160, [
    { fill: '#1d2b15', y: 2140 },
    { trees: true, from: [0, 1500, 3000, 390], scale: 1.75, x: -900, y: 2112 - 250 * 1.75, flip: true, grade: { ...green, gain: 1.12 } },
  ])]);
  await sharp(sky(1920, 1080, 990)).png().toFile('sky.png');
  const out = await sharp(sky(3840, 2160, 1944)).composite([{ input: 'pano.png' }, { input: 'front.png' }]).png({ compressionLevel: 1 }).toBuffer();
  await sharp(out).resize({ width: 1600 }).jpeg({ quality: 86 }).toFile('pano.jpg');
}

if (process.argv[2] === 'tall') {
  // phone: 1720 × 3440, tree line at 0.86
  const s = 1.075, base = 2960, near = { gain: 1.3, sat: 1, warm: 0.75 }, green = { gain: 1.45, sat: 1, warm: 0.2 }, mid = { gain: 1.42, haze: 0.3, sat: 0.98 };
  await build('pano-m', 1720, 3440, [
    ...row(-80, 1760, base + 4, 0.6, 0.64, ROW), ...row(-40, 1760, base + 8, 0.78, 0.48, [...ROW].reverse()),
    place('A', 0.95, -70, false, mid, base + 14),
    { from: [1150, 0, 1600, 1890], scale: s, x: 0, y: base - 1750 * s, grade: near },
    { fill: '#25361b', y: base + 44 },
    { trees: true, from: [1150, 1500, 1600, 390], scale: s, x: 0, y: base - 250 * s, grade: green },
    { trees: true, from: [0, 1500, 3000, 390], scale: 1.7, x: -1500, y: base + 90 - 250 * 1.7, grade: { ...green, gain: 1.3 } },
  ]);
  await build('front-m', 1720, 3440, [{ fill: '#1d2b15', y: 3330 }, { trees: true, from: [0, 1500, 3000, 390], scale: 2.5, x: -2900, y: 3190 - 250 * 2.5, flip: true, grade: { ...green, gain: 1.12 } }]);
  await sharp(sky(860, 1720, 1500)).png().toFile('sky-m.png');
}

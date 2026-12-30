import { sharp, B, load, save, clamp, step } from './lib.mjs';
const t0 = Date.now();
// Mumbai photo at half size, without the people at the bottom edge
const img = await load(sharp(B + '31684126-full.jpg').extract({ left: 0, top: 0, width: 6000, height: 3780 }).resize({ width: 3000 }));
const { d, w, h } = img;
// sky colour as a smooth function of position, fitted to clear patches
const patches = [[30, 20, 1250, 160], [1850, 20, 2970, 1100], [660, 300, 820, 1080], [60, 200, 560, 780], [1180, 500, 1290, 1150], [2150, 1100, 2330, 1240], [2640, 1000, 2960, 1480]];
const terms = (x, y) => { const u = x / w - 0.5, v = y / h - 0.5; return [1, u, v, u * u, u * v, v * v, v * v * v, u * u * u]; };
const N = 8, A = Array.from({ length: N }, () => new Float64Array(N)), R = [0, 1, 2].map(() => new Float64Array(N));
for (const [x0, y0, x1, y1] of patches) for (let y = y0; y < y1; y += 9) for (let x = x0; x < x1; x += 9) { const t = terms(x, y), o = (y * w + x) * 4; for (let i = 0; i < N; i++) { for (let j = 0; j < N; j++) A[i][j] += t[i] * t[j]; for (let c = 0; c < 3; c++) R[c][i] += t[i] * d[o + c]; } }
const solve = (M, b) => { const a = M.map((r, i) => [...r, b[i]]); for (let i = 0; i < N; i++) { let p = i; for (let r = i + 1; r < N; r++) if (Math.abs(a[r][i]) > Math.abs(a[p][i])) p = r; [a[i], a[p]] = [a[p], a[i]]; for (let r = 0; r < N; r++) if (r !== i) { const f = a[r][i] / a[i][i]; for (let c = i; c <= N; c++) a[r][c] -= f * a[i][c]; } } return a.map((r, i) => r[N] / r[i]); };
const K = R.map((b) => solve(A, b));
const diff = new Float32Array(w * h), sky = new Uint8Array(w * h * 3);
for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const t = terms(x, y); let e = 0; for (let c = 0; c < 3; c++) { let s = 0; for (let k = 0; k < N; k++) s += K[c][k] * t[k]; sky[i * 3 + c] = clamp(s, 0, 255); const q = d[i * 4 + c] - s; e += q * q; } diff[i] = Math.sqrt(e / 3); }
// everything that joins up with the open sky
const HI = 15, seen = new Uint8Array(w * h), stack = new Int32Array(w * h); let n = 0;
for (let x = 0; x < w; x++) if (diff[x] < HI) { seen[x] = 1; stack[n++] = x; }
while (n) { const i = stack[--n], x = i % w; for (const j of [x ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) if (j >= 0 && j < w * h && !seen[j] && diff[j] < HI) { seen[j] = 1; stack[n++] = j; } }
// soft edge: a pixel next to the sky keeps only the part that is not sky
const near = (i, x) => seen[i] || (x && seen[i - 1]) || (x < w - 1 && seen[i + 1]) || (i >= w && seen[i - w]) || (i < w * (h - 1) && seen[i + w]);
let holes = 0;
const poly = [[2364, 1284], [2432, 1279], [2464, 1284], [2464, 1319], [2563, 1329], [2563, 1410], [2353, 1410], [2353, 1365], [2364, 1363]];
const inside = (x, y) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
const open = (x, y) => (y < 100) || (x < 600 && y < 540) || (x > 2100 && y < 1000);
for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
  if (open(x, y)) { d[i * 4 + 3] = 0; continue; }
  if (y > 1760 || (x > 2340 && x < 2570 && y > 1270 && y < 1415 && inside(x, y))) { d[i * 4 + 3] = 255; continue; }
  if (!near(i, x)) { d[i * 4 + 3] = 255; continue; }
  const a = step(5, 30, diff[i]); d[i * 4 + 3] = Math.round(a * 255); holes++;
  if (a > 0.05 && a < 1) for (let c = 0; c < 3; c++) d[i * 4 + c] = clamp((d[i * 4 + c] - (1 - a) * sky[i * 3 + c]) / a, 0, 255);
}
await save(img, 'city-cut.png');
await sharp('city-cut.png').flatten({ background: '#ff30d0' }).resize({ width: 1500 }).jpeg({ quality: 84 }).toFile('city-cut.jpg');
console.log('sky share', (holes / (w * h)).toFixed(3), 'ms', Date.now() - t0);

import { sharp, B, load, save, blank, clamp, step } from './lib.mjs';
const t0 = Date.now();
const flat = await load('win-flat.png'); // 420 px of wall left and right of the rubber seal, 330 above, 620 below
const ML = 420, MT = 330, GW = 1500, GH = 1095, w = flat.w, h = flat.h, N = w * h;
// ── take the noise out, keep the edges (guided filter on brightness and colour) ──
const boxf = (a, r) => { const t = new Float32Array(N), o = new Float32Array(N); for (let y = 0; y < h; y++) { let s = 0; const i0 = y * w; for (let x = -r; x < w; x++) { if (x + r < w) s += a[i0 + x + r]; if (x - r - 1 >= 0) s -= a[i0 + x - r - 1]; if (x >= 0) t[i0 + x] = s / (Math.min(w - 1, x + r) - Math.max(0, x - r) + 1); } } for (let x = 0; x < w; x++) { let s = 0; for (let y = -r; y < h; y++) { if (y + r < h) s += t[(y + r) * w + x]; if (y - r - 1 >= 0) s -= t[(y - r - 1) * w + x]; if (y >= 0) o[y * w + x] = s / (Math.min(h - 1, y + r) - Math.max(0, y - r) + 1); } } return o; };
const chan = [0, 1, 2].map((c) => { const a = new Float32Array(N); for (let i = 0; i < N; i++) a[i] = flat.d[i * 4 + c] / 255; return a; });
const lum = new Float32Array(N); for (let i = 0; i < N; i++) lum[i] = 0.3 * chan[0][i] + 0.59 * chan[1][i] + 0.11 * chan[2][i];
const guided = (I, p, r, eps) => { const mul = (a, b) => { const o = new Float32Array(N); for (let i = 0; i < N; i++) o[i] = a[i] * b[i]; return o; }; const mI = boxf(I, r), mp = boxf(p, r), cIp = boxf(mul(I, p), r), cII = boxf(mul(I, I), r); const a = new Float32Array(N), b = new Float32Array(N); for (let i = 0; i < N; i++) { a[i] = (cIp[i] - mI[i] * mp[i]) / (cII[i] - mI[i] * mI[i] + eps); b[i] = mp[i] - a[i] * mI[i]; } const ma = boxf(a, r), mb = boxf(b, r); const o = new Float32Array(N); for (let i = 0; i < N; i++) o[i] = ma[i] * I[i] + mb[i]; return o; };
const clean = guided(lum, lum, 7, 0.0022); const col = chan.map((c) => guided(clean, c, 9, 0.002));
// ── even out the light on the wall ──
const wallMask = (X, Y) => (X < -62 || X > 1572 || Y < -72 || Y > 1168 ? 1 : 0) * (Y > 1180 && (X < -215 || X > 1555) ? 0 : 1);
const mw = new Float32Array(N), ml = new Float32Array(N); for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const m = wallMask(x - ML, y - MT); mw[i] = m; ml[i] = m * clean[i]; }
let bw = mw, bl = ml; for (const r of [150, 110, 70]) { bw = boxf(bw, r); bl = boxf(bl, r); }
const illum = new Float32Array(N); for (let i = 0; i < N; i++) illum[i] = bl[i] / (bw[i] + 1e-4);
const lit = new Float32Array(N); // brightness after relighting; an evenly lit wall is 1
for (let i = 0; i < N; i++) lit[i] = clean[i] / (illum[i] ** 0.8 * 0.42 ** 0.2 + 1e-3);
const pick = (a, x, y) => { x = clamp(x + ML, 0, w - 1.01); y = clamp(y + MT, 0, h - 1.01); const x0 = x | 0, y0 = y | 0, fx = x - x0, fy = y - y0, i = y0 * w + x0; return (a[i] * (1 - fx) + a[i + 1] * fx) * (1 - fy) + (a[i + w] * (1 - fx) + a[i + w + 1] * fx) * fy; };
const WALL = [240, 196, 116], CREAM = [250, 244, 230], SEAT = [226, 92, 38];
// signed distance to a rounded rectangle, positive inside
const rr = (x, y, x0, y0, x1, y1, r) => { const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, qx = Math.abs(x - cx) - (x1 - x0) / 2 + r, qy = Math.abs(y - cy) - (y1 - y0) / 2 + r; return -(Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r); };
export const OPEN = [20, 40, 1467, 1059, 82]; // the glass, in flat coordinates
const seats = [
  { pts: [[-460, 1185], [-350, 1185], [-323, 1195], [-310, 1217], [-303, 1264], [-285, 1396], [-268, 1527], [-250, 1637], [-236, 1695], [-215, 1800], [-460, 1800]], from: -388 },
  { pts: [[1790, 1190], [1700, 1189], [1664, 1187], [1635, 1191], [1620, 1209], [1610, 1250], [1592, 1381], [1572, 1527], [1551, 1637], [1532, 1696], [1507, 1800], [1790, 1800]], from: 1712 },
];
const round = (p) => { const o = [[p[0][0], p[0][1]]]; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)]; for (let k = 1; k <= 8; k++) { const t = k / 8; o.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3))); } } return o; };
const inPoly = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, yi] = p[i], [xj, yj] = p[j]; if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
for (const S of seats) { const last = S.pts.pop(); S.pts = [...round(S.pts), last]; }
const curve = (pts) => (v) => { let k = 0; while (k < pts.length - 2 && v > pts[k + 1][0]) k++; const [a, A] = pts[k], [b, C] = pts[k + 1]; return A + ((C - A) * (v - a)) / (b - a); };
const make = async (name, W, H, xs, ys, seat) => {
  const SS = 2, fx = curve(xs), fy = curve(ys), ix = curve(xs.map(([a, b]) => [b, a])), iy = curve(ys.map(([a, b]) => [b, a])); const out = blank(W, H);
  const uni = (H / W > 1 ? xs[1][0] - xs[0][0] : ys[1][0] - ys[0][0]) / (H / W > 1 ? xs[1][1] - xs[0][1] : ys[1][1] - ys[0][1]); // canvas px per flat px at the corners
  const o0 = [ix(OPEN[0]), iy(OPEN[1]), ix(OPEN[2]), iy(OPEN[3])]; const rad = OPEN[4] * uni;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let R = 0, G = 0, Bb = 0, A = 0;
    for (let j = 0; j < SS; j++) for (let i = 0; i < SS; i++) {
      const cx = x + (i + 0.5) / SS, cy = y + (j + 0.5) / SS; const hole = rr(cx, cy, ...o0, rad); if (hole > 0) continue;
      const st = seat && cy > seat.top - 4 ? (cx < W / 2 ? 0 : 1) : -1; if (st >= 0) { const S = seats[st], sx = st ? S.from - (W - cx) / seat.k : S.from + cx / seat.k, sy = 1187 + (cy - seat.top) / seat.k; if (inPoly(S.pts, sx, sy)) { const f = 1.32, sh = 0.86 + 0.14 * step(0, 90, cy - seat.top); R += clamp(pick(col[0], sx, sy) * 255 * f * 1.04 * sh, 0, 250); G += clamp(pick(col[1], sx, sy) * 255 * f * 1.12 * sh + 6, 0, 250); Bb += clamp(pick(col[2], sx, sy) * 255 * f * sh + 10, 0, 250); A++; continue; } }
      const X = clamp(fx(cx), -212, 1642), Y = fy(cy); const L = pick(lit, X, Y); const r = pick(col[0], X, Y), g = pick(col[1], X, Y), b = pick(col[2], X, Y); const mx = Math.max(r, g, b, 0.02);
      const inSeal = rr(X, Y, 0, 0, GW, GH, 118) > -3; const trim = !inSeal && rr(X, Y, -66, -74, 1576, 1172, 150) > 0;
      // colour: painted wall, pale trim round the window, black rubber
      const warm = clamp(((r - b) / mx) * 1.5 - 0.1); let c;
      if (inSeal) { const v = clamp(clean ? pick(clean, X, Y) * 1.25 : 0); const s = 20 + v * 150; c = [s * 1.02, s, s * 0.95]; }
      else { const shade = clamp(L, 0, 1.75); const lev = shade < 1 ? shade ** 1.12 : 1 + (shade - 1) * 0.34; const base = trim ? CREAM.map((v, k) => v * (1 - warm) + WALL[k] * warm) : WALL; const m = trim ? clamp((0.6 + 0.42 * lev) * (1 - warm) + (0.13 + 0.86 * lev) * warm, 0, 1) * (0.93 + 0.07 * warm) : clamp(0.13 + 0.86 * lev, 0, 1.1); c = base.map((v) => v * m); }
      // light falls in from the window
      const cxn = (cx / W - 0.5) * 2, cyn = (cy / H - 0.5) * 2; const vig = 1 - 0.1 * clamp(cxn * cxn * 0.55 + cyn * cyn * 0.55 - 0.35); const glow = 1 + 0.05 * step(-90, 0, hole);
      R += c[0] * vig * glow; G += c[1] * vig * glow; Bb += c[2] * vig * glow; A++;
    }
    if (!A) continue; const o = (y * W + x) * 4; out.d[o] = clamp(R / A, 0, 255); out.d[o + 1] = clamp(G / A, 0, 255); out.d[o + 2] = clamp(Bb / A, 0, 255); out.d[o + 3] = Math.round((A / (SS * SS)) * 255);
  }
  await save(out, name + '.png'); console.log(name, 'opening', o0.map((v, i) => (v / (i % 2 ? H : W)).toFixed(4)).join(' '), 'ms', Date.now() - t0);
  return out;
};
// canvas position → flat position: corners keep their shape, only the plain middle is stretched
const s = 0.79, wl = 1920 * 0.105, wr = 1920 * 0.895, top = 1080 * 0.106;
if (process.argv[2] !== 'tall') await make('window', 1920, 1080, [[0, 20 - wl / s], [wl + 170 * s, 190], [wr - 170 * s, 1297], [1920, 1467 + (1920 - wr) / s]], [[0, 40 - top / s], [top + 180 * s, 220], [1080 * 0.857 - 180 * s, 879], [1080, 1059 + (1080 * 0.143) / s]], { top: 974, k: 1.25 });
const p = 0.56, pl = 860 * 0.1, pr = 860 * 0.9, pt = 1720 * 0.107, pb = 1720 * 0.868;
if (process.argv[2] !== 'wide') await make('window-m', 860, 1720, [[0, 20 - pl / p], [pl + 170 * p, 190], [pr - 170 * p, 1297], [860, 1467 + (860 - pr) / p]], [[0, 40 - pt / p], [pt + 330 * p, 370], [pb - 260 * p, 799], [1720, 1059 + (1720 - pb) / p]], { top: 1560, k: 0.95 });
if (process.argv[2]) process.exit(0);
const a = await sharp('window.png').flatten({ background: '#9fd0ea' }).toBuffer(), b = await sharp('window-m.png').flatten({ background: '#9fd0ea' }).resize({ height: 1080 }).toBuffer();
await sharp({ create: { width: 1920 + 20 + 540, height: 1080, channels: 3, background: '#fff' } }).composite([{ input: a, left: 0, top: 0 }, { input: b, left: 1940, top: 0 }]).jpeg({ quality: 86 }).toFile('window.jpg');

import { sharp, B, load, save, clamp, step, blank } from './lib.mjs';
import { LOGO_BOX, STROKE, LETTERS, ARCS, O } from 'file:///C:/Users/Dell/OneDrive/Desktop/brandpixo-revamp/src/lib/logoPaths.js';
const t0 = Date.now();
const src = await load(sharp(B + '2371918-full.jpg').extract({ left: 300, top: 2000, width: 3700, height: 4000 }).median(3));
const at = (x, y, c) => { const X = clamp(x - 300, 0, src.w - 1.01), Y = clamp(y - 2000, 0, src.h - 1.01), x0 = X | 0, y0 = Y | 0, fx = X - x0, fy = Y - y0, i = (y0 * src.w + x0) * 4 + c, p = src.d; return (p[i] * (1 - fx) + p[i + 4] * fx) * (1 - fy) + (p[i + src.w * 4] * (1 - fx) + p[i + src.w * 4 + 4] * fx) * fy; };
const q = [[700, 2407], [3322, 2345], [3447, 3290], [522, 3318]];
const homo = (w, h, [a, b, c, d]) => { const sx = a[0] - b[0] + c[0] - d[0], sy = a[1] - b[1] + c[1] - d[1], dx1 = b[0] - c[0], dx2 = d[0] - c[0], dy1 = b[1] - c[1], dy2 = d[1] - c[1], den = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / den, hh = (dx1 * sy - sx * dy1) / den, m = [b[0] - a[0] + g * b[0], d[0] - a[0] + hh * d[0], a[0], b[1] - a[1] + g * b[1], d[1] - a[1] + hh * d[1], a[1], g, hh]; return (x, y) => { const u = x / w, v = y / h, z = m[6] * u + m[7] * v + 1; return [(m[0] * u + m[1] * v + m[2]) / z, (m[3] * u + m[4] * v + m[5]) / z]; }; };
const map = homo(2900, 1040, q);
// the frame without its middle bays: 2230 × 1040, mirrored so that both ends match; the pole keeps its own light
export const W = 2230, HP = 1040, M = 40, LOW = 3000, mid = W / 2;
const CUT = 620, GAP = 380, POLE = 1495, YP = 1330;
const [px0, py0] = map(POLE, YP), [px1] = map(POLE + 50, YP), kx = (px1 - px0) / 50; const [, py1] = map(POLE, YP + 50), ky = (py1 - py0) / 50;
const out = blank(W + M * 2, M + HP + LOW);
for (let y = 0; y < out.h; y++) for (let x = 0; x < out.w; x++) {
  const X = x - M + 0.5, Y = y - M + 0.5, o = (y * out.w + x) * 4; const dx = X - mid; let sx, sy;
  const pole = Math.abs(dx) < 92 && Y > 1040;
  const cover = Y < 1040 ? step(-1, 1, X - 1) * step(-1, 1, W - 1 - X) * step(-1, 1, Y - 1) : Y < 1108 ? step(-1, 1, X - (Y - 1040) * 0.62) * step(-1, 1, W - X - (Y - 1040) * 0.62) : 0;
  if (!cover && Y > 1700 && !pole) continue;
  if (pole && Y > YP) { let yy = Y - YP; const L = 1500; yy %= 2 * L; if (yy > L) yy = 2 * L - yy; sx = px0 + dx * kx; sy = py0 + yy * ky; }
  else { const h = X > mid && !pole ? W - X : X; [sx, sy] = map(pole ? POLE + dx : h < CUT ? h : h + GAP, Y); if (!pole && Y > 1320 && Math.min(X, W - X) > 810) continue; }
  let r = at(sx, sy, 0), g = at(sx, sy, 1), b = at(sx, sy, 2); if (Y > 1018 && Y < 1108 && (b - r > 78 || (Y < 1036 && r > 120))) { r = 26; g = 38; b = 44; } const a = Math.max(cover, Y > 1100 ? 1 - step(42, 92, b - r) : 0);
  if (a <= 0.01) continue; const neutral = clamp((b - r - 14) / 60); const t = Y > 1100 ? neutral : 0; const gl = 0.5 * r + 0.5 * g;
  out.d[o] = r + (gl - r) * t; out.d[o + 1] = g + (gl - g) * t * 0.7; out.d[o + 2] = b + (gl * 1.02 - b) * t; out.d[o + 3] = Math.round(255 * a);
}
// the printed sheet: BrandPixo's own logo on its dark colour
const LW = 0.644 * W, k = LW / LOGO_BOX.w, lx = mid - (LOGO_BOX.x + LOGO_BOX.w / 2) * k, ly = HP / 2 + 2 - (LOGO_BOX.y + LOGO_BOX.h / 2) * k;
const sheet = `<svg xmlns="http://www.w3.org/2000/svg" width="${out.w}" height="${HP + M * 2}"><defs><radialGradient id="g" cx=".42" cy=".3" r=".85"><stop offset="0" stop-color="#2c2723"/><stop offset=".55" stop-color="#1e1b19"/><stop offset="1" stop-color="#151312"/></radialGradient><linearGradient id="t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset=".05" stop-color="#000" stop-opacity="0"/><stop offset=".96" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient><linearGradient id="h" x1="0" y1="0" x2="1" y2=".35"><stop offset=".1" stop-color="#fff" stop-opacity="0"/><stop offset=".3" stop-color="#fff" stop-opacity=".05"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
<g transform="translate(${M} ${M})"><rect x="17" y="16" width="${W - 34}" height="1014" fill="url(#g)"/><rect x="17" y="16" width="${W - 34}" height="1014" fill="url(#h)"/><rect x="17" y="16" width="${W - 34}" height="1014" fill="url(#t)"/>
<g transform="translate(${lx} ${ly}) scale(${k})" fill="none" stroke="#f3efe7" stroke-width="${STROKE}">${LETTERS.map((l) => (l.s ? `<path d="${l.s}"/>` : '') + (l.f ? `<path d="${l.f}" fill="#f3efe7" stroke="none"/>` : '')).join('')}<circle cx="${O.x}" cy="${O.y}" r="${O.r}"/><g stroke="#f0aa50" stroke-linecap="round">${ARCS.map((a) => `<path d="${a}"/>`).join('')}</g></g></g></svg>`;
await save(out, 'board-bare.png');
await sharp('board-bare.png').composite([{ input: Buffer.from(sheet), left: 0, top: 0 }]).png({ compressionLevel: 3 }).toFile('board.png');
await sharp('board.png').extract({ left: 0, top: 0, width: out.w, height: 1900 }).flatten({ background: '#a9d3ea' }).resize({ width: 1500 }).jpeg({ quality: 88 }).toFile('board2.jpg');
console.log(out.w, out.h, 'ms', Date.now() - t0);

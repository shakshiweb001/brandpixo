import { sharp, B, load, save, blank, clamp, step } from './lib.mjs';
const t0 = Date.now();
// source: straightened photo at half size, noise reduced
const half = await sharp(B + '25806117-full.jpg').rotate(-0.9, { background: '#7a5a10' }).toBuffer();
const src = await load(sharp(half).resize({ width: 2106 }).median(3).blur(0.7));
const K = 2106 / 1400; // ruler picture → this source
const Y0 = 900 / (4211 / 2106);
const P = (x, y) => [x * K, y * K + Y0];
// corners of the black rubber seal (ruler picture)
const q = [P(225.5, 153), P(1235, 115.6), P(1234, 857.7), P(258, 864.4)];
const GW = 1500, GH = 1095; // seal rectangle in flat space
function homography(w, h, [a, b, c, d]) {
  const sx = a[0] - b[0] + c[0] - d[0], sy = a[1] - b[1] + c[1] - d[1];
  const dx1 = b[0] - c[0], dx2 = d[0] - c[0], dy1 = b[1] - c[1], dy2 = d[1] - c[1], den = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / den, hh = (dx1 * sy - sx * dy1) / den;
  const m = [b[0] - a[0] + g * b[0], d[0] - a[0] + hh * d[0], a[0], b[1] - a[1] + g * b[1], d[1] - a[1] + hh * d[1], a[1], g, hh];
  return (x, y) => { const u = x / w, v = y / h, z = m[6] * u + m[7] * v + 1; return [(m[0] * u + m[1] * v + m[2]) / z, (m[3] * u + m[4] * v + m[5]) / z]; };
}
export const toSrc = homography(GW, GH, q);
const M = { l: 420, r: 420, t: 330, b: 620 };
const out = blank(GW + M.l + M.r, GH + M.t + M.b);
for (let y = 0; y < out.h; y++) for (let x = 0; x < out.w; x++) {
  let [sx, sy] = toSrc(x - M.l + 0.5, y - M.t + 0.5);
  sx = clamp(sx, 0, src.w - 1.01); sy = clamp(sy, 0, src.h - 1.01);
  const x0 = sx | 0, y0 = sy | 0, fx = sx - x0, fy = sy - y0, i = (y0 * src.w + x0) * 4, o = (y * out.w + x) * 4;
  for (let c = 0; c < 3; c++) out.d[o + c] = (src.d[i + c] * (1 - fx) + src.d[i + 4 + c] * fx) * (1 - fy) + (src.d[i + src.w * 4 + c] * (1 - fx) + src.d[i + src.w * 4 + 4 + c] * fx) * fy;
  out.d[o + 3] = 255;
}
await save(out, 'win-flat.png');
const g = []; for (let i = 0; i < out.w; i += 100) g.push(`<line x1="${i}" x2="${i}" y1="0" y2="${out.h}" stroke="#0ff" stroke-width=".7"/><text x="${i + 2}" y="16" font-size="17" fill="#0ff">${i - M.l}</text>`);
for (let i = 30; i < out.h; i += 100) g.push(`<line y1="${i}" y2="${i}" x1="0" x2="${out.w}" stroke="#0ff" stroke-width=".7"/><text x="2" y="${i - 3}" font-size="17" fill="#0ff">${i - M.t}</text>`);
const ruled = await sharp('win-flat.png').composite([{ input: Buffer.from(`<svg width="${out.w}" height="${out.h}">${g.join('')}</svg>`) }]).toBuffer(); await sharp(ruled).resize({ width: 1600 }).jpeg({ quality: 86 }).toFile('win2.jpg');
const at = (x, y) => { const o = ((y + M.t) * out.w + x + M.l) * 4; return [...out.d.subarray(o, o + 3)].join(','); };
console.log('wall left', at(-200, 500), 'wall below', at(700, 1300), 'wall top', at(700, -200), 'trim bottom', at(700, 1150), 'trim right', at(1560, 700), 'seal', at(700, 1080), 'ms', Date.now() - t0);

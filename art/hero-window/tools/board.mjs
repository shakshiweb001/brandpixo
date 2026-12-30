import { sharp, B, load, save, clamp, step, blank } from './lib.mjs';
const t0 = Date.now();
const src = await load(sharp(B + '2371918-full.jpg').extract({ left: 300, top: 2000, width: 3700, height: 4000 }));
const at = (x, y, c) => { const X = clamp(x - 300, 0, src.w - 1.01), Y = clamp(y - 2000, 0, src.h - 1.01), x0 = X | 0, y0 = Y | 0, fx = X - x0, fy = Y - y0, i = (y0 * src.w + x0) * 4 + c, p = src.d; return (p[i] * (1 - fx) + p[i + 4] * fx) * (1 - fy) + (p[i + src.w * 4] * (1 - fx) + p[i + src.w * 4 + 4] * fx) * fy; };
// outer corners of the frame in the photo → a true rectangle
const q = [[700, 2407], [3322, 2345], [3447, 3290], [522, 3318]];
const homo = (w, h, [a, b, c, d]) => { const sx = a[0] - b[0] + c[0] - d[0], sy = a[1] - b[1] + c[1] - d[1], dx1 = b[0] - c[0], dx2 = d[0] - c[0], dy1 = b[1] - c[1], dy2 = d[1] - c[1], den = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / den, hh = (dx1 * sy - sx * dy1) / den, m = [b[0] - a[0] + g * b[0], d[0] - a[0] + hh * d[0], a[0], b[1] - a[1] + g * b[1], d[1] - a[1] + hh * d[1], a[1], g, hh]; return (x, y) => { const u = x / w, v = y / h, z = m[6] * u + m[7] * v + 1; return [(m[0] * u + m[1] * v + m[2]) / z, (m[3] * u + m[4] * v + m[5]) / z]; }; };
const FW = 2900, FH = 1040, M = 60, LOW = 640; const map = homo(FW, FH, q);
const out = blank(FW + M * 2, FH + M + LOW);
for (let y = 0; y < out.h; y++) for (let x = 0; x < out.w; x++) { const [sx, sy] = map(x - M + 0.5, y - M + 0.5); const o = (y * out.w + x) * 4; for (let c = 0; c < 3; c++) out.d[o + c] = at(sx, sy, c); out.d[o + 3] = 255; }
await save(out, 'board-flat.png');
const g = []; for (let i = M; i < out.w; i += 100) g.push(`<line x1="${i}" x2="${i}" y1="0" y2="${out.h}" stroke="#ff0" stroke-width="1"/><text x="${i + 2}" y="24" font-size="26" fill="#ff0">${i - M}</text>`);
for (let i = M; i < out.h; i += 100) g.push(`<line y1="${i}" y2="${i}" x1="0" x2="${out.w}" stroke="#ff0" stroke-width="1"/><text x="2" y="${i - 3}" font-size="26" fill="#ff0">${i - M}</text>`);
const r = await sharp('board-flat.png').composite([{ input: Buffer.from(`<svg width="${out.w}" height="${out.h}">${g.join('')}</svg>`) }]).toBuffer(); await sharp(r).resize({ width: 1700 }).jpeg({ quality: 86 }).toFile('board1.jpg');
console.log('ms', Date.now() - t0);

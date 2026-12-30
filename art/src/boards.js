// Flat drawings that appear on boards, posters and screens inside the scenes.
import { paper } from './props.js';

const memo = new Map(); const once = (key, f) => { if (!memo.has(key)) memo.set(key, f()); return memo.get(key); };
const R = (q, x, y, w, h, r, c) => { q.fillStyle = c; q.beginPath(); q.roundRect(x, y, w, h, r); q.fill(); };
const S = (q, x, y, w, h, r, c, lw = 4) => { q.strokeStyle = c; q.lineWidth = lw; q.beginPath(); q.roundRect(x, y, w, h, r); q.stroke(); };
const line = (q, pts, c, lw = 5, dash = []) => { q.strokeStyle = c; q.lineWidth = lw; q.setLineDash(dash); q.lineCap = 'round'; q.lineJoin = 'round'; q.beginPath(); pts.forEach(([x, y], i) => (i ? q.lineTo(x, y) : q.moveTo(x, y))); q.stroke(); q.setLineDash([]); };
const dot = (q, x, y, r, c) => { q.fillStyle = c; q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); };
export const mark = (q, x, y, r, ink = '#161513', arc = '#e2682f') => { q.lineWidth = r * 0.42; q.strokeStyle = ink; q.beginPath(); q.arc(x, y, r, 0, 7); q.stroke(); q.strokeStyle = arc; q.lineCap = 'round'; for (const k of [1.72, 2.42]) { q.beginPath(); q.arc(x + r * 0.1, y - r * 0.1, r * k, -1.4, -0.28); q.stroke(); } };

export const stopNumber = (n) => once(`n${n}`, () => paper(256, 256, (q) => { q.fillStyle = '#e2682f'; q.fillRect(0, 0, 256, 256); q.fillStyle = '#fff6e6'; q.font = '800 168px "Bricolage Grotesque", Arial'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(n, 128, 140); }));

export const map = () => once('map', () => paper(768, 900, (q, w, h) => {
  q.fillStyle = '#f6ecd6'; q.fillRect(0, 0, w, h); for (let i = 0; i < 7; i += 1) line(q, [[0, 90 + i * 130], [w, 40 + i * 140]], '#e6d6b6', 16); for (let i = 0; i < 6; i += 1) line(q, [[60 + i * 140, 0], [20 + i * 150, h]], '#e6d6b6', 16); q.fillStyle = '#bcd9df'; q.beginPath(); q.moveTo(0, 640); q.bezierCurveTo(240, 560, 380, 780, w, 660); q.lineTo(w, 780); q.bezierCurveTo(420, 880, 260, 690, 0, 770); q.fill(); R(q, 440, 130, 190, 140, 24, '#c5cf97'); R(q, 90, 380, 150, 120, 24, '#c5cf97');
  line(q, [[120, 800], [180, 560], [360, 500], [410, 330], [620, 220]], '#e2682f', 16, [2, 34]); for (const [x, y] of [[120, 800], [360, 500]]) { dot(q, x, y, 22, '#161513'); dot(q, x, y, 9, '#f6ecd6'); } q.fillStyle = '#e2682f'; q.beginPath(); q.arc(620, 170, 46, Math.PI * 0.86, Math.PI * 2.14); q.lineTo(620, 262); q.closePath(); q.fill(); dot(q, 620, 168, 17, '#fff6e6');
}));
const wire = (q, w, h, bg, ink) => { q.fillStyle = bg; q.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 36) line(q, [[x, 0], [x, h]], 'rgba(255,255,255,.13)', 2); for (let y = 0; y < h; y += 36) line(q, [[0, y], [w, y]], 'rgba(255,255,255,.13)', 2); const s = (...a) => S(q, ...a, 8, ink, 6); s(w * 0.07, h * 0.06, w * 0.86, h * 0.09); s(w * 0.07, h * 0.2, w * 0.86, h * 0.32); line(q, [[w * 0.07, h * 0.2], [w * 0.93, h * 0.52]], ink, 3); line(q, [[w * 0.93, h * 0.2], [w * 0.07, h * 0.52]], ink, 3); for (let i = 0; i < 3; i += 1) s(w * (0.07 + i * 0.3), h * 0.58, w * 0.26, h * 0.2); for (let i = 0; i < 3; i += 1) line(q, [[w * 0.07, h * (0.85 + i * 0.045)], [w * (0.9 - i * 0.18), h * (0.85 + i * 0.045)]], ink, 7); };
export const wireframe = () => once('wf', () => paper(768, 860, (q, w, h) => wire(q, w, h, '#3b74a3', '#f3f8fb')));
export const blueprint = (i) => once(`bp${i}`, () => paper(384, 500, (q, w, h) => { wire(q, w, h, ['#3b74a3', '#32678f', '#4a83b0'][i % 3], '#f3f8fb'); }));
const page = (q, w, h, o) => { // a sample home page
  q.fillStyle = o.bg; q.fillRect(0, 0, w, h); mark(q, w * 0.06, h * 0.075, h * 0.018, o.ink, o.acc); for (let i = 0; i < 4; i += 1) R(q, w * (0.52 + i * 0.075), h * 0.066, w * 0.05, h * 0.014, 6, o.soft); R(q, w * 0.84, h * 0.048, w * 0.11, h * 0.05, 40, o.acc);
  R(q, w * 0.05, h * 0.2, w * 0.4, h * 0.062, 10, o.ink); R(q, w * 0.05, h * 0.285, w * 0.32, h * 0.062, 10, o.ink); R(q, w * 0.05, h * 0.375, w * 0.35, h * 0.02, 8, o.soft); R(q, w * 0.05, h * 0.41, w * 0.29, h * 0.02, 8, o.soft); R(q, w * 0.05, h * 0.475, w * 0.15, h * 0.07, 60, o.acc); S(q, w * 0.215, h * 0.475, w * 0.13, h * 0.07, 60, o.ink, 4);
  q.save(); q.beginPath(); q.roundRect(w * 0.52, h * 0.15, w * 0.43, h * 0.45, 26); q.clip(); const g = q.createLinearGradient(0, h * 0.15, 0, h * 0.6); g.addColorStop(0, o.a); g.addColorStop(1, o.b); q.fillStyle = g; q.fillRect(w * 0.5, h * 0.1, w * 0.5, h * 0.55); dot(q, w * 0.84, h * 0.26, h * 0.05, '#ffd58a'); const hs = [0.16, 0.24, 0.13, 0.29, 0.2, 0.11, 0.22, 0.15]; hs.forEach((v, i) => R(q, w * (0.52 + i * 0.055), h * (0.6 - v), w * 0.048, h * 0.4, 4, [o.c, o.acc, o.ink, o.d][i % 4])); q.restore();
  for (let i = 0; i < 3; i += 1) { const x = w * (0.05 + i * 0.307); R(q, x, h * 0.68, w * 0.286, h * 0.25, 22, o.card); dot(q, x + w * 0.035, h * 0.735, h * 0.026, [o.acc, o.c, o.d][i]); R(q, x + w * 0.02, h * 0.79, w * 0.17, h * 0.026, 8, o.ink); R(q, x + w * 0.02, h * 0.84, w * 0.235, h * 0.014, 6, o.soft); R(q, x + w * 0.02, h * 0.868, w * 0.2, h * 0.014, 6, o.soft); }
};
const WARM = { bg: '#fbf4e6', ink: '#1e1b18', soft: '#cdbfa8', acc: '#e2682f', card: '#f0e2c8', a: '#f6b27a', b: '#e58a7b', c: '#3e8f8c', d: '#eeb13b' };
// The large boards beside the line show real photos of each step (the same free photos as on the site, see
// src/data/photos.js) and, at the last stop, our own live website. The number is where the crop is centred, 0 to 1.
const PICS = { idea: ['originals/aboutNotes', 0.5], plan: ['originals/ui-ux', 0.5], design: ['originals/graphic-design', 0.45], build: ['originals/custom-website', 0.55], live: ['boards/home', 0], work: ['boards/work', 0] }, shots = {};
export const loadPics = async () => { for (const [k, [file]] of Object.entries(PICS)) if (!shots[k]) { const i = new Image(); i.src = '/art/' + file + '.jpg'; await i.decode(); shots[k] = i; } };
const fit = (q, w, h, key, y = 0) => { const i = shots[key]; if (!i) { page(q, w, h, WARM); return; } const k = Math.max(w / i.width, h / i.height); q.imageSmoothingQuality = 'high'; q.drawImage(i, (w - i.width * k) / 2, y + (h - i.height * k) * PICS[key][1], i.width * k, i.height * k); };
const photo = (key) => once('photo-' + key, () => paper(1488, 936, (q, w, h) => { if (key !== 'build') q.filter = 'brightness(.8) contrast(1.1) saturate(1.12)'; fit(q, w, h, key); q.filter = 'none'; R(q, 44, h - 174, 130, 130, 34, '#fbf4e6'); mark(q, 101, h - 103, 25); }));
export const design = () => once('de', () => paper(1100, 1232, (q, w, h) => { const top = (w * 936) / 1488; fit(q, w, top, 'work', top); fit(q, w, top, 'live'); }));
export const siteDesign = () => photo('design');
export const siteLive = () => once('sl', () => paper(1488, 936, (q, w, h) => fit(q, w, h, 'live')));
export const siteBuild = () => photo('build');
export const siteWire = () => photo('plan');
export const siteIdea = () => photo('idea');
export const mural = () => once('mu', () => paper(2048, 256, (q, w, h) => { const c = ['#e4703a', '#eeb13b', '#3e8f8c', '#e58a7b', '#3f7fb5', '#f0dfc2']; for (let i = 0; i < 16; i += 1) { const x = i * 128; q.fillStyle = c[(i * 5) % 6]; q.fillRect(x, 0, 128, 128); q.fillStyle = c[(i * 7 + 2) % 6]; q.fillRect(x, 128, 128, 128); q.fillStyle = c[(i * 3 + 4) % 6]; q.beginPath(); if (i % 3 === 0) q.arc(x + 64, 64, 52, 0, 7); else if (i % 3 === 1) { q.arc(x, 128, 128, -Math.PI / 2, 0); q.lineTo(x, 128); } else { q.moveTo(x, 128); q.lineTo(x + 128, 0); q.lineTo(x + 128, 128); } q.fill(); q.fillStyle = c[(i * 5 + 3) % 6]; q.beginPath(); if (i % 2) q.arc(x + 128, 256, 118, Math.PI, Math.PI * 1.5); else q.arc(x + 64, 192, 46, 0, 7); q.lineTo(x + 128, 256); q.fill(); } }));
export { page, WARM, R, S, line, dot };

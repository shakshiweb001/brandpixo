// Reusable parts for the BrandPixo miniature world: everything is built from simple shapes.
import { THREE, paint, M } from './engine.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { LETTERS, ARCS, O, STROKE, LOGO_BOX } from '../../src/lib/logoPaths.js';

export const C = {
  cream: '#f4e3c8', sand: '#e4c69b', tan: '#d2a670', terra: '#cb7142', orange: '#dd8d4f', clay: '#b06a49', brick: '#bd6438',
  mauve: '#a99c98', stone: '#cabba9', grey: '#8f847f', char: '#3a3433', brown: '#5a3d2e', wood: '#a46d44', leaf: '#7f9148', leaf2: '#5f7a3c', leaf3: '#9aa150',
  ink: '#17161a', peach: '#f6a75a', white: '#fbf3e4', concrete: '#d9c9b2', blue: '#3f7fb5', teal: '#3e8f8c', yellow: '#eeb13b', pink: '#e58a7b',
};

export const rng = (seed) => { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
export const tint = (c, k) => { const x = new THREE.Color(c); return k >= 0 ? x.lerp(new THREE.Color('#fff6e2'), k) : x.multiplyScalar(1 + k); };

const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(0.5, 0.5, 1, 22, 1);
const BLOB = (() => {
  const ico = new THREE.IcosahedronGeometry(0.5, 4); ico.deleteAttribute('uv'); ico.deleteAttribute('normal'); const g = mergeVertices(ico, 1e-4); const p = g.attributes.position; const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i += 1) { v.fromBufferAttribute(p, i); const n = Math.sin(v.x * 11 + 1) * Math.cos(v.y * 9 + 2) * Math.sin(v.z * 10 + 4) + 0.45 * Math.sin(v.x * 23) * Math.sin(v.y * 21 + 1) * Math.cos(v.z * 22); v.multiplyScalar(1 + n * 0.11); p.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals(); return g;
})();

const depthTaper = () => { const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float iTaper;').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.xz *= mix(1.0, iTaper, position.y + 0.5);'); }; return m; };

export class Kit {
  constructor() { this.group = new THREE.Group(); this.b = []; this.c = []; this.l = []; this.n = 1; }
  // y is always the base of the part
  box(x, y, z, w, h, d, color, o = {}) { this.n += 1; this.b.push({ p: [x, y + h / 2, z], s: [w, h, d], color, r: [o.rx || 0, o.ry || 0, o.rz || 0], win: o.win, seed: o.seed ?? (this.n * 0.618) % 1, on: o.on ?? 1 }); return this; }
  cyl(x, y, z, r, h, color, o = {}) { this.c.push({ p: [x, y + (o.mid ? 0 : h / 2), z], s: [r * 2, h, r * 2], color, r: [o.rx || 0, o.ry || 0, o.rz || 0], t: o.top ?? 1 }); return this; }
  blob(x, y, z, r, color, sy = 0.9) { this.l.push({ p: [x, y, z], s: [r * 2, r * 2 * sy, r * 2], color, r: [0, x * 3.1 + z, 0] }); return this; }
  add(...m) { this.group.add(...m); return this; }
  mesh(geo, mat, x = 0, y = 0, z = 0, o = {}) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); if (o.r) m.rotation.set(...o.r); if (o.s) m.scale.set(...(Array.isArray(o.s) ? o.s : [o.s, o.s, o.s])); m.castShadow = o.cast ?? true; m.receiveShadow = true; this.group.add(m); return m; }

  build() {
    const mk = (geo, mat, list) => {
      const m = new THREE.InstancedMesh(geo, mat, list.length);
      const q = new THREE.Quaternion(), e = new THREE.Euler(), mx = new THREE.Matrix4(), c = new THREE.Color();
      list.forEach((i, k) => { q.setFromEuler(e.set(...i.r)); mx.compose(new THREE.Vector3(...i.p), q, new THREE.Vector3(...i.s)); m.setMatrixAt(k, mx); m.setColorAt(k, i.color.isColor ? i.color : c.set(i.color)); });
      m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; this.group.add(m); return m;
    };
    const at = (list, n, f) => new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(f)), n);
    if (this.b.length) {
      const g = BOX.clone();
      g.setAttribute('iSize', at(this.b, 3, (i) => i.s)); g.setAttribute('iWin', at(this.b, 4, (i) => i.win || [0, 0, 0, 0])); g.setAttribute('iSeed', at(this.b, 2, (i) => [i.seed, i.on]));
      mk(g, M('#fff', { boxes: true, amount: 0.13, scale: 0.3 }), this.b);
    }
    if (this.c.length) { const g = CYL.clone(); g.setAttribute('iTaper', at(this.c, 1, (i) => [i.t])); const m = mk(g, M('#fff', { taper: true, amount: 0.14, scale: 0.6 }), this.c); m.customDepthMaterial = depthTaper(); }
    if (this.l.length) mk(BLOB, M('#fff', { dabs: 2.7, amount: 0.16, scale: 0.4 }), this.l);
    return this.group;
  }
}

// The same kit for things that lie along the track: long boxes are laid in short lengths, so they can bend.
export class TrackKit extends Kit {
  box(x, y, z, w, h, d, color, o = {}) { if (d <= 4 || o.rx || o.ry || o.rz || o.win) return super.box(x, y, z, w, h, d, color, o); const n = Math.ceil(d / 2.4), s = d / n; for (let i = 0; i < n; i += 1) super.box(x, y, z - d / 2 + (i + 0.5) * s, w, h, s, color, o); return this; }
}

/* ---------- buildings ---------- */
export const WIN = { punched: [1.9, 2.5, 0.46, 0.56], ribbon: [1.7, 2.7, 0.44, 0.84], bands: [3.6, 2.5, 0.84, 0.48], small: [1.6, 2.2, 0.48, 0.54], pair: [2.6, 2.6, 0.6, 0.52], tall: [2.1, 3.3, 0.44, 0.68] };

export function building(k, x, z, w, d, h, { c = C.sand, win = WIN.punched, tiers = 1, ry = 0, rnd = Math.random, roof = true, y = 0 } = {}) {
  let cy = y, cw = w, cd = d, rest = h;
  const trim = tint(c, 0.28);
  const rot = (dx, dz) => [x + dx * Math.cos(ry) + dz * Math.sin(ry), z - dx * Math.sin(ry) + dz * Math.cos(ry)];
  for (let i = 0; i < tiers; i += 1) {
    const th = i === tiers - 1 ? rest : rest * (0.5 + 0.16 * rnd());
    k.box(x, cy, z, cw, th, cd, c, { win, ry });
    k.box(x, cy + th, z, cw + 0.7, 0.55, cd + 0.7, trim, { ry });
    cy += th + 0.55; rest -= th;
    if (i < tiers - 1) { cw *= 0.74; cd *= 0.74; }
  }
  if (roof) {
    const [ax, az] = rot((rnd() - 0.5) * cw * 0.45, (rnd() - 0.5) * cd * 0.4);
    k.box(ax, cy, az, cw * 0.32, 1.6 + rnd() * 1.6, cd * 0.32, tint(c, -0.12), { ry });
    if (rnd() > 0.45) { const [bx, bz] = rot((rnd() - 0.5) * cw * 0.6, cd * 0.22); const r = 0.7 + rnd() * 0.5; k.box(bx, cy, bz, r * 1.7, 1, r * 1.7, C.grey, { ry }); k.cyl(bx, cy + 1, bz, r, 1.9, C.char); k.cyl(bx, cy + 2.9, bz, r * 0.96, 0.35, C.char, { top: 0.35 }); }
  }
  return cy;
}

export function tree(k, x, y, z, s, rnd) {
  const cols = [C.leaf, C.leaf2, C.leaf3];
  k.cyl(x, y, z, 0.16 * s, 1.5 * s, C.brown, { top: 0.7 });
  const base = Math.floor(rnd() * 3); const put = (n, y0, y1, r0, r1, b0, b1) => { for (let i = 0; i < n; i += 1) { const a = (i / n) * 6.28 + rnd() * 0.9, r = (r0 + rnd() * (r1 - r0)) * s; k.blob(x + Math.cos(a) * r, y + (y0 + rnd() * (y1 - y0)) * s, z + Math.sin(a) * r, (b0 + rnd() * (b1 - b0)) * s, tint(cols[(base + (rnd() > 0.72 ? 1 : 0)) % 3], (rnd() - 0.5) * 0.26)); } };
  put(1, 1.95, 2.05, 0, 0.05, 0.66, 0.74); put(8, 1.45, 1.85, 0.52, 0.74, 0.27, 0.4); put(6, 2.05, 2.4, 0.3, 0.52, 0.26, 0.38); put(3, 2.5, 2.7, 0.04, 0.2, 0.24, 0.34);
}

const leafGeo = (() => {
  const n = 10, pos = [], idx = [];
  for (let i = 0; i <= n; i += 1) { const t = i / n, w = 0.17 * Math.sin(Math.PI * Math.min(1, t * 1.05 + 0.06)) * (i % 2 ? 1 : 0.66), y = 0.34 * Math.sin(t * 2.0) - t * t * 0.62, x = t; pos.push(x, y, -w, x, y + 0.035, 0, x, y, w); if (i < n) { const a = i * 3; idx.push(a, a + 3, a + 1, a + 1, a + 3, a + 4, a + 1, a + 4, a + 2, a + 2, a + 4, a + 5); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
})();
export function palm(k, x, y, z, h, s, rnd) {
  const lean = (rnd() - 0.5) * 0.16;
  for (let i = 0; i < 7; i += 1) k.cyl(x + lean * h * (i / 7) ** 2, y + (h / 7) * i, z, 0.17 * s * (1.25 - i * 0.07), h / 7 + 0.05, i % 2 ? C.wood : tint(C.wood, -0.14), { top: 0.86, rz: -lean * 1.6 * (i / 7) });
  const tx = x + lean * h, ty = y + h; const mat = M(tint(C.leaf2, 0.02), { side: THREE.DoubleSide, amount: 0.24, scale: 1.4 });
  for (let i = 0; i < 12; i += 1) k.mesh(leafGeo, mat, tx, ty, z, { r: [0, (i / 12) * 6.28 + rnd() * 0.3, (rnd() - 0.4) * 0.36], s: [2.7 * s, 2.5 * s, 2.7 * s] });
}

/* ---------- logo ---------- */
export function logoCanvas(w = 2048, h = 1056, { bg = C.ink, fg = '#f6f3ec', arc = '#FAAC5C', width = 0.66, dy = 0, glow = true } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  if (bg) { x.fillStyle = bg; x.fillRect(0, 0, w, h); }
  if (glow) { const g = x.createRadialGradient(w / 2, -h * 0.1, 0, w / 2, 0, w * 0.62); g.addColorStop(0, 'rgba(255,214,160,.16)'); g.addColorStop(1, 'rgba(255,214,160,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }
  const s = (w * width) / LOGO_BOX.w; x.translate(w / 2, h / 2 + dy * h); x.scale(s, s); x.translate(-(LOGO_BOX.x + LOGO_BOX.w / 2), -922);
  x.strokeStyle = fg; x.fillStyle = fg; x.lineWidth = STROKE;
  for (const l of LETTERS) { if (l.s) x.stroke(new Path2D(l.s)); if (l.f) x.fill(new Path2D(l.f)); }
  x.beginPath(); x.arc(O.x, O.y, O.r, 0, 7); x.stroke(); x.strokeStyle = arc; x.lineCap = 'round'; x.lineWidth = STROKE + 1; for (const a of ARCS) x.stroke(new Path2D(a));
  return c;
}
export const tex = (canvas) => { const t = new THREE.CanvasTexture(canvas); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; };

export function billboard({ w = 12, h = 6.2, legs = 3.4, canvas } = {}) {
  const k = new Kit();
  k.mesh(new RoundedBoxGeometry(w + 0.5, h + 0.5, 0.7, 4, 0.22), M(C.brown, { amount: 0.18 }), 0, legs + h / 2, -0.1);
  k.mesh(new RoundedBoxGeometry(w + 0.12, h + 0.12, 0.3, 4, 0.12), M(C.ink, { amount: 0.05 }), 0, legs + h / 2, 0.16);
  const f = k.mesh(new THREE.PlaneGeometry(w - 0.1, h - 0.1), new THREE.MeshBasicMaterial({ map: tex(canvas || logoCanvas(2048, Math.round(2048 * (h / w)))) }), 0, legs + h / 2, 0.325); f.castShadow = false;
  for (const s of [-1, 1]) {
    const x = s * w * 0.29;
    for (const dx of [-1.1, 1.1]) k.box(x + dx, 0, -0.1, 0.32, legs + 0.3, 0.42, C.brown);
    const L = Math.hypot(2.2, legs - 0.5); const a = Math.atan2(legs - 0.5, 2.2);
    for (const q of [-1, 1]) k.box(x, legs / 2 - 0.1, -0.1, L, 0.2, 0.22, tint(C.brown, 0.06), { rz: q * a });
    k.box(x, 0.35, -0.1, 2.4, 0.2, 0.3, C.brown); k.box(x, legs - 0.35, -0.1, 2.4, 0.2, 0.3, C.brown);
  }
  for (const u of [-0.34, 0, 0.34]) {
    const x = u * w, y = legs + h + 0.2;
    k.cyl(x, y, 0, 0.07, 0.95, C.brown); k.cyl(x, y + 0.92, 0.42, 0.07, 0.95, C.brown, { rx: Math.PI / 2, mid: true });
    k.cyl(x, y + 0.42, 0.98, 0.44, 0.58, C.brown, { top: 0.42, rx: 0.42 }); k.cyl(x, y + 0.98, 0.78, 0.2, 0.2, C.brown);
    k.mesh(new THREE.CircleGeometry(0.36, 24), new THREE.MeshBasicMaterial({ color: '#ffdf9e' }), x, y + 0.435, 1.09, { r: [Math.PI / 2 + 0.42, 0, 0], cast: false });
  }
  return k.build();
}

/* ---------- arched windows ---------- */
const archShape = (w, h, r = w / 2) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(-w / 2, h - r); s.absarc(0, h - r, r, Math.PI, 0, true); s.lineTo(w / 2, 0); s.closePath(); return s; };
export function arch(k, x, y, z, w, h, trim, ry = 0) {
  const o = archShape(w + 0.7, h + 0.35); o.holes.push(archShape(w, h)); const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry;
  const add = (geo, mat, dz, dy = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(0, dy, dz); m.castShadow = true; m.receiveShadow = true; g.add(m); };
  add(new THREE.ExtrudeGeometry(o, { depth: 0.28, bevelEnabled: false, curveSegments: 18 }), M(tint(C.sand, 0.1), { amount: 0.14, scale: 0.9 }), -0.02);
  add(new THREE.ShapeGeometry(archShape(w, h), 18), M('#2b2624', { amount: 0.3, scale: 1.2 }), 0.03);
  add(new THREE.BoxGeometry(0.09, h * 0.96, 0.08), M(C.char), 0.08, h / 2); add(new THREE.BoxGeometry(w, 0.09, 0.08), M(C.char), 0.08, h * 0.56);
  add(new THREE.BoxGeometry(w + 0.9, 0.34, 0.5), M(tint(C.sand, 0.22)), 0.14, -0.16);
  k.add(g);
}

/* ---------- metro train ---------- */
const section = (w, h, rt = 0.72, rb = 0.22, n = 9) => { const p = []; const arc = (cx, cy, r, a0, a1) => { for (let i = 0; i <= n; i += 1) { const a = a0 + (a1 - a0) * (i / n); p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } }; arc(w / 2 - rt, h - rt, rt, 0, Math.PI / 2); arc(-w / 2 + rt, h - rt, rt, Math.PI / 2, Math.PI); arc(-w / 2 + rb, rb, rb, Math.PI, Math.PI * 1.5); arc(w / 2 - rb, rb, rb, Math.PI * 1.5, Math.PI * 2); return p; };
// slices: [z, scaleX, scaleY, liftY]
export function loft(pts, slices, cy) {
  const pos = [], idx = [], n = pts.length;
  slices.forEach(([z, sx, sy, ly = 0]) => pts.forEach(([x, y]) => pos.push(x * sx, (y - cy) * sy + cy + ly, z)));
  for (let s = 0; s < slices.length - 1; s += 1) for (let i = 0; i < n; i += 1) { const a = s * n + i, b = s * n + ((i + 1) % n), c = a + n, d = b + n; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const cap = (s, flip) => { const [z, sx, sy, ly = 0] = slices[s]; const sh = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x * sx, (y - cy) * sy + cy + ly))); const q = new THREE.ShapeGeometry(sh); q.translate(0, 0, z); if (flip) q.scale(1, 1, 1); return q; };
  return { g, front: cap(slices.length - 1), back: cap(0, true) };
}
const rrect = (w, h, r) => { const s = new THREE.Shape(); const x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return new THREE.ShapeGeometry(s, 8); };

// Train runs along z; the nose is at z = 0 and points to +z.
export function train({ cars = 3, len = 17, w = 2.95, h = 3.35 } = {}) {
  const g = new THREE.Group(); const put = (geo, mat, x, y, z, ry = 0, cast = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = cast; m.receiveShadow = true; g.add(m); return m; };
  const body = M(C.cream, { amount: 0.09, scale: 0.5, local: true }), band = M('#dd6a26', { amount: 0.12, scale: 0.8, local: true }), dark = M('#33302f', { amount: 0.24, scale: 0.9, local: true }), glass = M('#343b43', { amount: 0.5, scale: 0.55, local: true }), rim = M('#8b7f74', { amount: 0.1, local: true }), under = M('#3d3532', { local: true });
  const S = section(w, h); const cy = h * 0.45;
  const strip = (y0, y1, off) => { const p = section(w + off, h, 0.72, 0.22).filter(([, y]) => y >= y0 - 1 && y <= y1 + 1); return p; };
  strip(0, 0, 0);
  for (let c = 0; c < cars; c += 1) {
    const z1 = -c * (len + 0.55), z0 = z1 - len, first = c === 0;
    const every = (a, b) => { const n = Math.ceil(b - a); return Array.from({ length: n - 1 }, (_, i) => [a + ((b - a) * (i + 1)) / n, 1, 1]); };
    const sl = first ? [[z0, 1, 1], ...every(z0, z1 - 1.5), [z1 - 1.5, 1, 1], [z1 - 0.95, 0.992, 0.995], [z1 - 0.5, 0.965, 0.975], [z1 - 0.2, 0.925, 0.945], [z1 - 0.05, 0.885, 0.915], [z1, 0.85, 0.89]] : [[z0, 0.97, 0.98], [z0 + 0.12, 1, 1], ...every(z0 + 0.12, z1 - 0.12), [z1 - 0.12, 1, 1], [z1, 0.97, 0.98]];
    const L = loft(S, sl, cy); put(L.g, body, 0, 0, 0); put(L.front, first ? body : dark, 0, 0, 0.001); const bk = put(L.back, dark, 0, 0, -0.001); bk.material.side = THREE.DoubleSide;
    if (!first) put(new THREE.BoxGeometry(w * 0.8, h * 0.82, 0.62), dark, 0, h * 0.46, z1 + 0.28);
    // orange waist band and thin roof line, slightly proud of the body
    const B = (y0, y1, mat, grow) => { const pts = [[(w + grow) / 2, y1], [-(w + grow) / 2, y1], [-(w + grow) / 2, y0], [(w + grow) / 2, y0]]; const q = loft(pts, sl.map(([z, sx, , l]) => [z, sx + 0.001, 1, l]), 0); put(q.g, mat, 0, 0, 0); if (first) put(q.front, mat, 0, 0, 0.012); };
    B(0.62, 1.16, band, 0.03); B(0.5, 0.56, dark, 0.02);
    for (const s of [-1, 1]) {
      const X = s * (w / 2 + 0.022), R = (s * Math.PI) / 2;
      const doors = [0.2, 0.5, 0.8].map((u) => z0 + len * u - (first ? 0.6 : 0));
      for (const z of doors) {
        put(rrect(1.5, 2.36, 0.12), rim, X, 1.62, z, R);
        for (const e of [-0.36, 0.36]) { put(rrect(0.66, 2.22, 0.09), body, X + s * 0.012, 1.62, z + e, R); put(rrect(0.42, 1.08, 0.14), glass, X + s * 0.024, 2.06, z + e, R); put(rrect(0.66, 0.54, 0.02), band, X + s * 0.02, 0.89, z + e, R); }
        put(new THREE.PlaneGeometry(0.035, 2.24), dark, X + s * 0.03, 1.62, z, R, false);
      }
      const gaps = [[z0 + 0.5, doors[0] - 1.05], [doors[0] + 1.05, doors[1] - 1.05], [doors[1] + 1.05, doors[2] - 1.05], [doors[2] + 1.05, z1 - (first ? 1.9 : 0.5)]];
      for (const [a, b] of gaps) { const L2 = b - a; if (L2 < 0.7) continue; const n = Math.max(1, Math.round(L2 / 1.75)); const ww = L2 / n; for (let i = 0; i < n; i += 1) { const z = a + ww * (i + 0.5); put(rrect(ww - 0.16, 1.16, 0.2), rim, X, 2.02, z, R); put(rrect(ww - 0.26, 1.06, 0.17), glass, X + s * 0.012, 2.02, z, R); } }
    }
    for (const z of [z0 + 3, z1 - 3.4]) { put(new RoundedBoxGeometry(2.3, 0.62, 3, 2, 0.12), under, 0, -0.2, z); for (const s of [-1, 1]) for (const e of [-0.95, 0.95]) { const m = put(new THREE.CylinderGeometry(0.42, 0.42, 0.16, 22), under, s * 1.02, -0.42, z + e); m.rotation.z = Math.PI / 2; } }
    put(new RoundedBoxGeometry(1.7, 0.4, 3.4, 3, 0.16), rim, 0, h + 0.1, (z0 + z1) / 2 - 3); put(new RoundedBoxGeometry(1.7, 0.4, 3.4, 3, 0.16), rim, 0, h + 0.1, (z0 + z1) / 2 + 3.4);
  }
  // face
  const F = 0.03; put(rrect(2.08, 1.24, 0.3), dark, 0, 2.0, F); put(rrect(1.96, 1.12, 0.26), glass, 0, 2.0, F + 0.012); put(new THREE.PlaneGeometry(0.05, 1.1), dark, 0.0, 2.0, F + 0.02, 0, false);
  const led = document.createElement('canvas'); led.width = 512; led.height = 96; const q = led.getContext('2d'); q.fillStyle = '#1c1512'; q.fillRect(0, 0, 512, 96); q.fillStyle = '#ffab4d'; q.font = '700 62px "Space Mono", monospace'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('BRANDPIXO', 256, 52);
  put(rrect(1.36, 0.3, 0.07), dark, 0, 2.86, F - 0.02); put(new THREE.PlaneGeometry(1.24, 0.23), new THREE.MeshBasicMaterial({ map: tex(led) }), 0, 2.86, F, 0, false);
  for (const s of [-1, 1]) { put(new THREE.CircleGeometry(0.17, 28), rim, s * 0.86, 0.9, F + 0.012); put(new THREE.CircleGeometry(0.135, 28), new THREE.MeshBasicMaterial({ color: '#fff3d0' }), s * 0.86, 0.9, F + 0.02, 0, false); put(new THREE.CircleGeometry(0.105, 24), M('#a32a1c', { amount: 0.1, local: true }), s * 0.5, 0.9, F + 0.02); }
  put(new RoundedBoxGeometry(2.3, 0.42, 0.5, 3, 0.12), under, 0, 0.12, -0.1); put(new RoundedBoxGeometry(0.5, 0.36, 0.7, 2, 0.08), dark, 0, 0.06, 0.24);
  // small brand arcs on the nose
  const e = document.createElement('canvas'); e.width = e.height = 256; const x = e.getContext('2d'); x.translate(128, 150); x.lineWidth = 26; x.strokeStyle = '#fff3e0'; x.beginPath(); x.arc(-16, 14, 46, 0, 7); x.stroke(); x.lineCap = 'round'; x.lineWidth = 20; for (const r of [84, 122]) { x.beginPath(); x.arc(-16, 14, r, -1.35, -0.32); x.stroke(); }
  const em = new THREE.MeshBasicMaterial({ map: tex(e), transparent: true }); put(new THREE.PlaneGeometry(0.5, 0.5), em, 0, 0.92, F + 0.02, 0, false);
  return g;
}

/* ---------- viaduct (runs along x) ---------- */
export function viaduct(len, { y = 11, w = 9.4, step = 20, mast = true } = {}) {
  const k = new Kit(); const c = C.concrete;
  k.box(0, y - 1.5, 0, len, 1.5, w * 0.62, tint(c, -0.16)); k.box(0, y - 0.35, 0, len, 0.5, w, c);
  for (const s of [-1, 1]) { const n = Math.round(len / 3.4); for (let i = 0; i < n; i += 1) k.box(-len / 2 + (i + 0.5) * (len / n), y, s * (w / 2 - 0.2), len / n - 0.1, 1.25, 0.32, tint(c, 0.08)); k.box(0, y + 1.25, s * (w / 2 - 0.2), len, 0.16, 0.5, tint(c, 0.3)); }
  for (const s of [-1, 1]) for (const e of [-0.72, 0.72]) k.box(0, y + 0.12, s * 2.15 + e, len, 0.16, 0.12, '#7b6458');
  for (let x = -len / 2 + step / 2; x < len / 2; x += step) {
    k.cyl(x, 0, 0, 1.25, y - 2.9, tint(c, -0.05)); k.cyl(x, y - 3.1, 0, 2.5, 1.7, tint(c, -0.02), { top: 1 }); k.box(x, y - 2.6, 0, 3, 1.2, w * 0.8, c);
    if (mast) { k.box(x, y + 0.1, 0, 0.26, 6.2, 0.26, C.grey); k.box(x, y + 5.7, 0, 0.16, 0.16, 5.4, C.grey); }
  }
  if (mast) for (const s of [-1, 1]) k.box(0, y + 5.1, s * 2.15, len, 0.06, 0.06, '#4a423e');
  return k.build();
}

/* ---------- landmarks ---------- */
export function decoTower(k, x, z, s = 1) { // stepped tower with vertical fins and a lantern top
  const c = '#4a3f3b', t = '#6b574c'; const fins = (w, y, h, n) => { for (let i = 0; i < n; i += 1) { const u = -w / 2 + (i + 0.5) * (w / n); k.box(x + u * s, y * s, z + (w / 2 + 0.18) * s, 0.55 * s, h * s, 0.5 * s, t); k.box(x - (w / 2 + 0.18) * s, y * s, z + u * s, 0.5 * s, h * s, 0.55 * s, t); k.box(x + (w / 2 + 0.18) * s, y * s, z + u * s, 0.5 * s, h * s, 0.55 * s, t); } };
  const T = [[19, 0, 40, 7], [14.5, 40, 22, 6], [10.4, 62, 13, 4], [6.6, 75, 7, 3]];
  for (const [w, y, h, n] of T) { k.box(x, y * s, z, w * s, h * s, w * s, c, { win: WIN.ribbon }); k.box(x, (y + h) * s, z, (w + 1) * s, 0.8 * s, (w + 1) * s, tint(t, 0.16)); fins(w, y, h, n); }
  k.cyl(x, 82.6 * s, z, 2.7 * s, 4.4 * s, C.peach, { top: 0.9 }); k.cyl(x, 87 * s, z, 3 * s, 2.6 * s, t, { top: 0.12 }); k.cyl(x, 89 * s, z, 0.24 * s, 12 * s, t, { top: 0.4 });
}
export function signalTower(k, x, z, s = 1) { // broadcast tower carrying the two arcs from the logo
  const c = '#dccbb4'; k.cyl(x, 0, z, 5.2 * s, 12 * s, tint(c, -0.1), { top: 0.55 }); k.cyl(x, 12 * s, z, 2.86 * s, 58 * s, c, { top: 0.62 });
  k.cyl(x, 58 * s, z, 3.4 * s, 3 * s, C.char, { top: 1.75 }); k.cyl(x, 61 * s, z, 6.1 * s, 3.2 * s, C.orange); k.cyl(x, 64.2 * s, z, 6.1 * s, 2.2 * s, tint(C.char, 0.05), { top: 0.94 }); k.cyl(x, 66.4 * s, z, 5.6 * s, 1.6 * s, c, { top: 0.4 });
  k.cyl(x, 68 * s, z, 1 * s, 10 * s, c, { top: 0.6 }); k.cyl(x, 78 * s, z, 0.42 * s, 13 * s, C.terra, { top: 0.3 });
  const m = M(C.peach, { amount: 0.1, scale: 0.4 }); for (const [r, w] of [[6.2, 0.75], [9.6, 0.8]]) { const g = new THREE.TorusGeometry(r * s, w * s, 14, 36, 1.18); k.mesh(g, m, x + 0.6 * s, 82 * s, z, { r: [0, 0, 0.2] }); for (const a of [0.2, 1.38]) k.mesh(new THREE.SphereGeometry(w * s, 16, 12), m, x + 0.6 * s + Math.cos(a) * r * s, 82 * s + Math.sin(a) * r * s, z); }
}
export function domeHall(k, x, z, s = 1, y = 0) {
  const c = '#eacb9b', r = C.clay; const B = (dx, yy, dz, w, h, d, col, o) => k.box(x + dx * s, y + yy * s, z + dz * s, w * s, h * s, d * s, col, o);
  B(0, 0, 0, 46, 15, 16, c, { win: [3.9 * s, 6.6 * s, 0.5, 0.64] }); B(0, 15, 0, 48, 1.1, 18, tint(c, 0.3)); B(0, 0, 5, 17, 21, 14, r, { win: [4.6 * s, 9 * s, 0.5, 0.7] }); B(0, 21, 5, 18.4, 1.2, 15.4, tint(c, 0.3));
  const dome = (dx, yy, dz, R, col) => { k.cyl(x + dx * s, y + yy * s, z + dz * s, R * 0.96 * s, R * 0.75 * s, tint(c, 0.1)); const g = new THREE.SphereGeometry(R * s, 40, 20, 0, 6.2832, 0, Math.PI * 0.56); k.mesh(g, M(col, { amount: 0.16, scale: 0.4 }), x + dx * s, y + (yy + R * 0.75 + R * 0.18) * s, z + dz * s, { s: [1, 1.06, 1] }); k.cyl(x + dx * s, y + (yy + R * 1.95) * s, z + dz * s, 0.09 * R * s, R * 0.6 * s, C.peach, { top: 0.2 }); };
  dome(0, 22, 5, 7.6, '#d98a4c'); for (const q of [-20, 20]) { B(q, 16, 1, 5, 3.4, 5, c, { win: [2.2 * s, 3.4 * s, 0.6, 0.8] }); dome(q, 19.4, 1, 2.5, '#d98a4c'); }
}

export function city(k, { cap = null, seed = 7, n = 200, x = [-160, 160], z = [-200, -70], h = [16, 46], avoid = () => false, near = 0, y = 0, size = 11, palette = null } = {}) {
  const r = rng(seed); const pal = palette || [C.cream, C.sand, C.tan, C.orange, C.terra, C.mauve, C.stone, '#d6a173', '#e5d2b4', C.grey, '#eed9b8', '#cd9261', '#dcbf94', C.stone]; const W = Object.values(WIN); const placed = [];
  for (let i = 0, t = 0; i < n && t < n * 14; t += 1) {
    const px = x[0] + r() * (x[1] - x[0]), pz = z[0] + r() * (z[1] - z[0]), w = size * (0.72 + r() * 0.75), d = size * (0.72 + r() * 0.5);
    if (avoid(px, pz, w) || placed.some((q) => Math.abs(q[0] - px) < (q[2] + w) * 0.5 + 0.6 && Math.abs(q[1] - pz) < (q[3] + d) * 0.5 + 1)) continue;
    const u = r(); let H = (h[0] + (h[1] - h[0]) * u * u) * (near && pz > near ? 0.55 : 1); if (cap) H = Math.min(H, cap(px, pz, w) * (0.82 + 0.18 * r())); placed.push([px, pz, w, d]);
    building(k, px, pz, w, d, H, { c: pal[Math.floor(r() * pal.length)], win: W[Math.floor(r() * W.length)], tiers: H > 26 ? 1 + Math.floor(r() * 3) : r() > 0.72 ? 2 : 1, rnd: r, y }); i += 1;
  }
}

export function clouds(list) { // soft stacked puffs with a flat base
  const g = new THREE.Group(); const m = M('#ffffff', { amount: 0.04, scale: 0.25 }); m.emissive = new THREE.Color('#b9cbdc'); m.emissiveIntensity = 0.55;
  for (const [x, y, z, s] of list) for (const [dx, dy, r] of [[-2.3, 0.1, 0.9], [-1.2, 0.55, 1.25], [0.1, 1.05, 1.6], [1.35, 0.5, 1.2], [2.4, 0.08, 0.86], [0, 0, 1.05]]) { const b = new THREE.Mesh(new THREE.SphereGeometry(r * s, 28, 20), m); b.scale.set(1.12, 0.92, 0.7); b.position.set(x + dx * s, y + dy * s, z); b.receiveShadow = true; g.add(b); }
  return g;
}
export { RoundedBoxGeometry, rrect, archShape };

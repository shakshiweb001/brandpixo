// Small product sets used as the "photos" inside the sample website layouts (see art/mocks.html).
import { THREE, M, makeSky, Kit, C, rng, tint, rr, cam, V, flat, RoundedBoxGeometry, building, clouds } from './scenes.js';
import { plant, books, pencil, cone, paper } from './props.js';
import { palm, tree } from './kit.js';

const STUDIO = { dir: [-0.7, 1.0, 0.75], soft: 0.13, sun: '#fff1df', power: 0.98, up: '#eef2ff', fill: 0.98, zenith: '#e6ecff', horizon: '#fff0dd', sky: 0.36, exposure: 1.03, sat: 1.05 };
const SUNNY = { dir: [-0.75, 0.72, 0.62], soft: 0.045, sun: '#ffdfb0', power: 1.2, up: '#cfe6ff', down: '#e0aa74', fill: 0.6, zenith: '#a6cff4', horizon: '#fff0da', sky: 0.42, exposure: 1.02, sat: 1.04 };

// A seamless paper backdrop: floor, soft bend, wall.
export function set(color, { from = [0, 2.2, 9], to = [0, 1.2, 0], fov = 26, r = 5, wall = -4.2, light = {}, c = [0, 1, 0] } = {}) {
  const scene = new THREE.Scene(); const k = new Kit(); const camera = cam(fov);
  const geo = new THREE.PlaneGeometry(60, 40, 1, 160); const p = geo.attributes.position; const bend = 2.6;
  for (let i = 0; i < p.count; i += 1) {
    const s = 20 - p.getY(i) - (12 - wall - bend); const arc = (Math.PI / 2) * bend; // distance along the paper, 0 where the bend starts
    if (s <= 0) p.setXYZ(i, p.getX(i), 0, wall + bend - s); else if (s < arc) p.setXYZ(i, p.getX(i), bend - Math.cos(s / bend) * bend, wall + bend - Math.sin(s / bend) * bend); else p.setXYZ(i, p.getX(i), bend + s - arc, wall);
  }
  geo.computeVertexNormals(); const paperMesh = new THREE.Mesh(geo, M(color, { amount: 0.06, scale: 0.3, side: THREE.DoubleSide })); paperMesh.receiveShadow = true; scene.add(paperMesh);
  return { scene, k, camera, end: (more = {}) => { scene.add(k.build()); return { scene, camera, light: { ...STUDIO, down: color, ...light }, update: () => { camera.position.set(...from); camera.lookAt(...to); }, shadow: { c, r }, ...more }; } };
}
const mesh = (g, geo, color, x, y, z, o = {}) => { const m = new THREE.Mesh(geo, o.mat || M(color, { local: true, amount: o.amount ?? 0.08, side: o.side })); m.position.set(x, y, z); if (o.r) m.rotation.set(...o.r); if (o.s) m.scale.set(...(Array.isArray(o.s) ? o.s : [o.s, o.s, o.s])); m.castShadow = o.cast ?? true; m.receiveShadow = true; g.add(m); return m; };
const rbox = (g, w, h, d, r, color, x, y, z, o) => mesh(g, new RoundedBoxGeometry(w, h, d, 6, r), color, x, y, z, o);
const lathe = (g, pts, color, x, y, z, o = {}) => mesh(g, new THREE.LatheGeometry(new THREE.SplineCurve(pts.map(([a, b]) => new THREE.Vector2(a, b))).getPoints(60), 72), color, x, y, z, { side: THREE.DoubleSide, ...o });
const tube = (g, pts, r, color, o = {}) => mesh(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => V(...q))), 60, r, 16), color, 0, 0, 0, o);

/* ---------- pottery shop ---------- */
const jars = {
  tall: (g, x, z, s, c) => lathe(g, [[0.02, 0], [0.42, 0.02], [0.62, 0.34], [0.66, 0.8], [0.46, 1.3], [0.2, 1.7], [0.17, 2.0], [0.25, 2.14]], c, x, 0, z, { s }),
  round: (g, x, z, s, c) => lathe(g, [[0.02, 0], [0.42, 0.02], [0.84, 0.42], [0.92, 0.9], [0.66, 1.34], [0.34, 1.5], [0.4, 1.62]], c, x, 0, z, { s }),
  bowl: (g, x, z, s, c) => lathe(g, [[0.02, 0], [0.3, 0.01], [0.34, 0.12], [0.8, 0.42], [1.0, 0.78], [0.96, 0.8], [0.7, 0.44], [0.02, 0.24]], c, x, 0, z, { s }),
  mug: (g, x, z, s, c) => { lathe(g, [[0.02, 0], [0.4, 0.01], [0.46, 0.1], [0.46, 0.86], [0.41, 0.87], [0.4, 0.2], [0.02, 0.16]], c, x, 0, z, { s }); mesh(g, new THREE.TorusGeometry(0.24, 0.065, 16, 40, Math.PI), c, x + 0.44 * s, 0.46 * s, z, { r: [0, 0, -Math.PI / 2], s }); },
};
const stems = (g, x, y, z, n, seed) => { const r = rng(seed); for (let i = 0; i < n; i += 1) { const a = r() * 6.28, l = 1.1 + r() * 0.9, q = 0.22 + r() * 0.5; const top = [x + Math.cos(a) * q, y + l, z + Math.sin(a) * q * 0.6]; tube(g, [[x, y - 0.5, z], [x + Math.cos(a) * q * 0.3, y + l * 0.45, z], top], 0.016, '#8a6a43'); for (let j = 0; j < 7; j += 1) mesh(g, new THREE.SphereGeometry(0.055, 12, 10), j % 2 ? '#e9cf9c' : '#d9a869', top[0] + (r() - 0.5) * 0.14, top[1] - j * 0.095, top[2] + (r() - 0.5) * 0.12, { s: [1, 1.5, 1] }); } };
export function vases() {
  const s = set('#b9c3ad', { from: [0.2, 2.5, 11.6], to: [0.25, 1.5, 0], r: 5 }); const g = new THREE.Group(); s.scene.add(g);
  s.k.cyl(-1.75, 0, -0.1, 1.05, 0.5, '#d6dccb'); s.k.cyl(1.9, 0, -0.35, 1.2, 0.9, '#d6dccb');
  const a = new THREE.Group(); a.position.set(-1.75, 0.5, -0.1); g.add(a); jars.round(a, 0, 0, 1.0, '#c9683c'); jars.tall(g, 0.1, 0.35, 1.12, '#f2e6d2'); stems(g, 0.1, 2.4, 0.35, 9, 4); const b = new THREE.Group(); b.position.set(1.9, 0.9, -0.35); g.add(b); jars.bowl(b, 0, 0, 0.98, '#3f4a42'); jars.mug(g, 3.3, 0.7, 0.8, '#e0a04e'); jars.mug(g, -3.25, 0.75, 0.72, '#f2e6d2');
  return s.end();
}
export function item({ kind = 'round', color = '#c9683c', bg = '#e9e0d0' } = {}) { const s = set(bg, { from: [0, 1.9, 7.6], to: [0, 0.92, 0], r: 2.6 }); const g = new THREE.Group(); s.scene.add(g); jars[kind](g, 0, 0, kind === 'bowl' ? 1.1 : kind === 'mug' ? 1.35 : 0.95, color); if (kind === 'tall') stems(g, 0, 2.0, 0, 5, 9); return s.end(); }

/* ---------- furniture shop ---------- */
export function chair() {
  const s = set('#e7b79c', { from: [-1.6, 2.5, 11.6], to: [0.1, 1.5, 0], r: 5.4 }); const g = new THREE.Group(); g.rotation.y = -0.34; s.scene.add(g); const c = '#2f6b62';
  rbox(g, 2.2, 0.5, 1.95, 0.2, c, 0, 0.92, 0); rbox(g, 1.72, 0.32, 1.7, 0.15, tint(c, 0.1), 0, 1.24, 0.12); rbox(g, 2.2, 1.75, 0.5, 0.22, c, 0, 1.72, -0.86, { r: [-0.14, 0, 0] }); for (const q of [-1, 1]) { rbox(g, 0.42, 1.0, 1.95, 0.19, tint(c, 0.03), q * 1.12, 1.16, 0.02); for (const z of [-0.72, 0.76]) mesh(g, new THREE.CylinderGeometry(0.075, 0.05, 0.7, 20), '#8a5a35', q * 0.98, 0.34, z, { r: [z > 0 ? -0.12 : 0.12, 0, q * 0.12] }); }
  rbox(g, 0.95, 0.72, 0.3, 0.14, '#eeb13b', 0.24, 1.72, -0.36, { r: [-0.24, 0.1, 0.1] });
  s.k.cyl(0, 0, 0.1, 3.05, 0.035, '#f1d9c4'); s.k.cyl(2.75, 0, -0.9, 0.44, 0.07, '#3a3433'); s.k.cyl(2.75, 0.07, -0.9, 0.035, 3.5, '#3a3433'); lathe(s.scene, [[0.76, 0], [0.79, 0.02], [0.55, 0.46], [0.32, 0.88], [0.29, 0.87]], '#ffe3b0', 2.75, 3.3, -0.9); mesh(s.scene, new THREE.SphereGeometry(0.2, 24, 18), '#ffe9bd', 2.75, 3.42, -0.9, { mat: flat('#ffedc8'), cast: false });
  s.k.cyl(-2.75, 0.98, 0.5, 0.72, 0.08, '#b0744a'); s.k.cyl(-2.75, 0, 0.5, 0.06, 1.0, '#3a3433'); s.k.cyl(-2.75, 0, 0.5, 0.42, 0.05, '#3a3433'); plant(s.k, -2.85, 1.06, 0.42, 0.72, rng(5), { pot: '#f2e6d2' });
  return s.end();
}
export function lampItem() { const s = set('#dfe3d6', { from: [0, 2.0, 7.8], to: [0, 1.06, 0], r: 2.6 }); s.k.cyl(0, 0, 0, 0.5, 0.1, '#b0744a'); s.k.cyl(0, 0.1, 0, 0.04, 1.2, '#b0744a'); lathe(s.scene, [[0.76, 0], [0.79, 0.02], [0.56, 0.44], [0.34, 0.86], [0.31, 0.85]], '#fff0d2', 0, 1.16, 0); return s.end(); }
export function stoolItem() { const s = set('#ead6c6', { from: [0.4, 2.3, 7.8], to: [0, 0.86, 0], r: 2.6 }); const g = new THREE.Group(); s.scene.add(g); mesh(g, new THREE.CylinderGeometry(0.86, 0.8, 0.24, 48), '#d9a066', 0, 1.34, 0); for (let i = 0; i < 4; i += 1) { const a = i * 1.57 + 0.6; mesh(g, new THREE.CylinderGeometry(0.075, 0.055, 1.28, 18), '#8a5a35', Math.cos(a) * 0.62, 0.62, Math.sin(a) * 0.62, { r: [Math.sin(a) * 0.16, 0, -Math.cos(a) * 0.16] }); } return s.end(); }

/* ---------- architecture studio ---------- */
export function villa() {
  const scene = new THREE.Scene(); const k = new Kit(); const r = rng(12); const camera = cam(30); const W = '#f4ead9', wood = '#b0743f', glass = '#33424a';
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(260, 200), M('#a9ad62', { amount: 0.16, scale: 0.5 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  k.box(0.5, 0, 3.2, 19, 0.3, 9, '#e4d5bd'); // terrace
  k.box(-4.6, 0.05, 5.7, 6.4, 0.32, 2.7, '#f6efe2'); k.box(-4.6, 0.2, 5.7, 6.0, 0.2, 2.3, '#56b9c8'); // pool
  k.box(1.6, 0.3, 0, 10.4, 3.1, 6.2, W); k.box(1.6, 3.4, 0.2, 11.6, 0.34, 7.4, '#fbf4e6'); k.box(-1.2, 3.74, -0.5, 8.2, 2.9, 5.2, W); k.box(-1.2, 6.6, -0.2, 9.4, 0.34, 6.5, '#fbf4e6');
  k.box(4.9, 3.72, -0.3, 3.4, 0.08, 5.6, '#d9c6a6'); for (let i = 0; i < 9; i += 1) k.box(3.4 + i * 0.41, 3.74, 2.55, 0.06, 0.95, 0.06, '#3a3433'); k.box(5.05, 4.66, 2.55, 3.5, 0.07, 0.09, '#3a3433');
  k.box(-0.3, 0.42, 3.12, 5.0, 2.72, 0.12, glass); for (const x of [-2.8, -1.13, 0.54, 2.2]) k.box(x, 0.36, 3.2, 0.09, 2.8, 0.09, '#2a2523'); k.box(-3.0, 4.06, 2.14, 3.9, 2.2, 0.12, glass); for (const x of [-4.95, -3.0, -1.05]) k.box(x, 4.0, 2.2, 0.09, 2.3, 0.09, '#2a2523');
  for (let i = 0; i < 15; i += 1) k.box(2.62 + i * 0.29, 0.32, 3.18, 0.17, 3.06, 0.13, i % 3 === 1 ? tint(wood, 0.1) : wood); k.box(4.6, 0.3, 3.32, 1.2, 2.5, 0.1, '#5a3d2e'); for (let i = 0; i < 9; i += 1) k.box(-0.78 + i * 0.37, 3.78, 2.16, 0.2, 2.8, 0.1, i % 3 === 1 ? tint(wood, 0.1) : wood);
  k.box(4.6, 0, 7.4, 1.9, 0.16, 1.5, '#efe3cf'); k.box(4.6, 0, 9.3, 1.9, 0.12, 1.5, '#efe3cf'); k.box(-6.9, 0.3, 3.5, 0.75, 0.34, 1.9, '#fbf4e6'); k.box(-5.7, 0.3, 3.5, 0.75, 0.34, 1.9, '#fbf4e6');
  palm(k, -9.2, 0, 1.2, 8.6, 1.05, r); palm(k, 9.3, 0, 0.4, 9.8, 1.1, r); palm(k, 11.6, 0, 3.6, 6.8, 0.9, r); for (const [x, z, s] of [[7.8, 4.6, 0.62], [9.4, 6.0, 0.5], [-10.4, 4.8, 0.66], [-11.8, 7.0, 0.52], [7.0, 7.6, 0.4]]) { k.blob(x, 0.8 * s, z, 1.9 * s, C.leaf2, 0.8); k.blob(x + 1.2 * s, 0.7 * s, z + 0.5, 1.5 * s, C.leaf, 0.8); }
  for (let i = 0; i < 26; i += 1) tree(k, -52 + i * 4.3 + r() * 2, 0, -24 - r() * 16, 2.0 + r() * 1.1, r); scene.add(k.build()); scene.add(clouds([[-34, 31, -150, 5], [30, 37, -170, 5.6]]));
  return { scene, camera, light: SUNNY, update: () => { camera.position.set(-7.4, 3.6, 24); camera.lookAt(0.5, 3.6, 0); }, shadow: { c: [0, 3, 0], r: 17 }, sky: makeSky(camera, ['#ffe9c9', '#c4e8f5', '#7cc8f0', '#4aa6e4']) };
}

/* ---------- solar installer ---------- */
export function solar() {
  const scene = new THREE.Scene(); const k = new Kit(); const r = rng(21); const camera = cam(27); const g = new THREE.Group(); scene.add(g);
  const land = new THREE.Mesh(new THREE.SphereGeometry(60, 80, 60), M('#9db56a', { amount: 0.14, scale: 0.4 })); land.position.set(0, -60, 0); land.receiveShadow = true; scene.add(land);
  k.box(0, 0, 0, 5.0, 2.5, 3.6, '#f6ead6'); k.box(0, -0.05, 0, 5.3, 0.22, 3.9, '#c9b190'); k.box(1.3, 0.16, 1.84, 0.95, 1.72, 0.1, '#c2562c'); k.box(1.3, 1.95, 2.1, 1.5, 0.12, 0.7, '#8a5a35'); for (const x of [-1.5, -0.1]) { k.box(x, 1.0, 1.82, 0.95, 0.98, 0.08, '#fffaf0'); k.box(x, 1.08, 1.86, 0.8, 0.82, 0.06, '#5b7d92'); k.box(x, 1.08, 1.9, 0.05, 0.82, 0.05, '#fffaf0'); }
  const gable = new THREE.Shape(); gable.moveTo(-2.05, 0); gable.lineTo(2.05, 0); gable.lineTo(0, 1.9); gable.closePath(); mesh(g, new THREE.ExtrudeGeometry(gable, { depth: 5.0, bevelEnabled: false }), '#f6ead6', -2.5, 2.5, 0, { r: [0, Math.PI / 2, 0] });
  const tilt = Math.atan2(1.9, 2.05), L = 3.08; for (const q of [-1, 1]) rbox(g, 5.7, 0.2, L, 0.06, '#b8542f', 0, 3.42, q * 1.14, { r: [q * tilt, 0, 0] });
  const roof = new THREE.Group(); roof.position.set(0, 3.42, 1.14); roof.rotation.x = tilt; g.add(roof); for (let i = 0; i < 4; i += 1) for (let j = 0; j < 2; j += 1) { rbox(roof, 1.14, 0.09, 1.16, 0.03, '#e8eef2', -1.83 + i * 1.22, 0.2, -0.64 + j * 1.24); rbox(roof, 1.06, 0.05, 1.08, 0.02, '#1f3f74', -1.83 + i * 1.22, 0.245, -0.64 + j * 1.24, { amount: 0.05 }); for (const u of [-0.27, 0, 0.27]) { rbox(roof, 0.016, 0.02, 1.06, 0.004, '#7fa6d6', -1.83 + i * 1.22 + u, 0.275, -0.64 + j * 1.24, { cast: false }); rbox(roof, 1.04, 0.02, 0.016, 0.004, '#7fa6d6', -1.83 + i * 1.22, 0.275, -0.64 + j * 1.24 + u, { cast: false }); } }
  k.box(-1.7, 3.5, -0.9, 0.6, 1.9, 0.6, '#c98a63'); k.box(-1.7, 5.36, -0.9, 0.76, 0.16, 0.76, '#f6ead6'); rbox(g, 0.62, 1.0, 0.3, 0.08, '#fffaf0', 2.68, 1.0, 0.9, { r: [0, Math.PI / 2, 0] });
  for (const [x, z, s] of [[-3.5, 1.4, 0.5], [-4.3, 0.6, 0.62], [3.7, 1.5, 0.46]]) { k.blob(x, 0.5 * s, z, 1.3 * s, C.leaf2, 0.85); k.blob(x + 0.7 * s, 0.4 * s, z + 0.4, 1.0 * s, C.leaf, 0.85); } tree(k, -6.2, -0.3, -2.4, 1.55, r); tree(k, 5.6, -0.3, -2.8, 1.35, r); tree(k, 7.6, -0.5, -4.4, 1.6, r); scene.add(k.build()); scene.add(clouds([[-22, 21, -80, 2.7], [20, 25, -90, 3]]));
  return { scene, camera, light: SUNNY, update: () => { camera.position.set(4.2, 3.4, 15.5); camera.lookAt(-0.2, 2.5, 0); }, shadow: { c: [0, 2, 0], r: 8 }, sky: makeSky(camera, ['#fff0cf', '#ffdf9d', '#8fd0ee', '#5fb4e6'], { sun: { dir: [-0.44, 0.3, -1], r: 0.085, color: '#fff3cf' } }) };
}

/* ---------- food blog ---------- */
export function thali() {
  const s = set('#d98a2b', { from: [0, 12.6, 2.2], to: [0, 0, 0.12], fov: 29, r: 5.2 }); const g = new THREE.Group(); s.scene.add(g); const r = rng(6); const brass = '#d9a44c';
  lathe(g, [[0.02, 0], [3.0, 0], [3.2, 0.3], [3.1, 0.31], [2.9, 0.06], [0.02, 0.06]], brass, 0, 0, 0);
  const cup = (a, d, fill, top) => { const x = Math.cos(a) * d, z = Math.sin(a) * d; lathe(g, [[0.02, 0.02], [0.68, 0.02], [0.86, 0.5], [0.8, 0.5], [0.62, 0.1], [0.02, 0.1]], tint(brass, 0.12), x, 0.05, z); mesh(g, new THREE.CylinderGeometry(0.74, 0.7, 0.08, 48), fill, x, 0.42, z, { amount: 0.2 }); top?.(x, 0.46, z); };
  const bits = (n, col, rad, size) => (x, y, z) => { for (let i = 0; i < n; i += 1) { const a = r() * 6.28, q = Math.sqrt(r()) * rad; mesh(g, new THREE.SphereGeometry(size, 16, 12), Array.isArray(col) ? col[i % col.length] : col, x + Math.cos(a) * q, y + 0.03, z + Math.sin(a) * q, { s: [1, 0.55, 1] }); } };
  cup(-2.5, 1.98, '#e9a21f', bits(12, ['#6d8f3a', '#c43d22'], 0.5, 0.06)); cup(-1.57, 2.02, '#4e7a35', (x, y, z) => { for (let i = 0; i < 6; i += 1) rbox(g, 0.24, 0.16, 0.24, 0.05, '#fff6e2', x + Math.cos(i * 1.05) * (i ? 0.38 : 0), y + 0.06, z + Math.sin(i * 1.05) * (i ? 0.38 : 0), { r: [0, i, 0] }); }); cup(-0.64, 1.98, '#b8391f', bits(10, ['#f3d9a4', '#6d8f3a'], 0.5, 0.07)); cup(0.42, 2.0, '#fff4df', bits(9, ['#7a9a3c', '#c98b3a'], 0.45, 0.06));
  const rice = r; for (let i = 0; i < 260; i += 1) { const a = rice() * 6.28, q = Math.sqrt(rice()) * 0.92; mesh(g, new THREE.CapsuleGeometry(0.028, 0.1, 4, 8), i % 9 ? '#fff8e8' : '#f3b93c', -0.35 + Math.cos(a) * q, 0.12 + 0.42 * (1 - (q / 0.95) ** 2) + rice() * 0.05, 0.25 + Math.sin(a) * q, { r: [rice() * 3, rice() * 3, rice() * 3] }); }
  mesh(g, new THREE.SphereGeometry(1, 48, 30), '#f0cf93', -1.55, 0.14, 1.5, { s: [0.98, 0.12, 0.72], r: [0, 0.5, 0], amount: 0.4 }); for (let i = 0; i < 9; i += 1) mesh(g, new THREE.SphereGeometry(0.11, 16, 12), '#b9742f', -1.55 + (r() - 0.5) * 1.2, 0.245, 1.5 + (r() - 0.5) * 0.7, { s: [1, 0.3, 1] });
  for (const [x, z, a] of [[0.95, 1.75, 0.3], [1.3, 1.42, 1.5]]) { mesh(g, new THREE.SphereGeometry(0.3, 30, 20, 0, Math.PI), '#7da33b', x, 0.3, z, { r: [-Math.PI / 2, 0, a], side: THREE.DoubleSide }); mesh(g, new THREE.CircleGeometry(0.29, 40), '#e7efa9', x, 0.305, z, { r: [-Math.PI / 2, 0, 0], cast: false }); }
  tube(g, [[0.2, 0.2, 2.35], [0.62, 0.24, 2.2], [1.0, 0.2, 2.34], [1.24, 0.22, 2.2]], 0.075, '#4f8a33'); for (const [x, z, a] of [[-4.7, -1.7, 0.4], [-5.2, 1.6, 2.2], [4.6, 1.9, 1.1], [5.2, -1.3, 2.7], [4.1, -2.7, 0.2]]) { const m = rng(x * 9 + 20); for (let i = 0; i < 5; i += 1) mesh(g, new THREE.SphereGeometry(0.34, 22, 14), i % 2 ? '#5f8a35' : '#77a042', x + Math.cos(a + i * 1.2) * 0.34, 0.06 + i * 0.02, z + Math.sin(a + i * 1.2) * 0.34, { s: [1, 0.12, 0.55], r: [0, m() * 3, 0] }); }
  s.k.box(4.4, 0, 0.3, 0.001, 0.001, 0.001, '#fff'); return s.end();
}

/* ---------- skincare advert ---------- */
export function skincare({ bg = '#f2b8a0' } = {}) {
  const s = set(bg, { from: [0, 2.1, 10], to: [0, 1.5, 0], r: 4.6 }); const g = new THREE.Group(); s.scene.add(g); const cap = '#c9683c', body = '#fff4e4';
  s.k.cyl(-1.35, 0, 0, 1.1, 0.72, tint(bg, 0.3)); s.k.cyl(0.35, 0, -0.5, 1.2, 1.2, tint(bg, 0.42)); s.k.cyl(1.95, 0, 0.35, 1.0, 0.4, tint(bg, 0.3));
  const label = (w, h, t) => paper(512, Math.round((512 * h) / w), (q, W, H) => { q.fillStyle = body; q.fillRect(0, 0, W, H); q.fillStyle = '#8a3f22'; q.textAlign = 'center'; q.font = 'italic 400 150px "Instrument Serif", Georgia'; q.fillText('mohr', W / 2, H * 0.46); q.font = '700 34px "Space Mono", monospace'; q.fillText(t, W / 2, H * 0.68); });
  const bottle = (x, y, z, R, h, t) => { mesh(g, new THREE.CylinderGeometry(R, R, h, 60), body, x, y + h / 2, z, { amount: 0.03 }); mesh(g, new THREE.CylinderGeometry(R * 1.004, R * 1.004, h * 0.6, 60, 1, true, -0.95, 1.9), body, x, y + h * 0.46, z, { mat: new THREE.MeshLambertMaterial({ map: label(1.9 * R, h * 0.6, t) }), cast: false }); };
  bottle(0.35, 1.2, -0.5, 0.52, 1.45, 'BODY WASH'); mesh(g, new THREE.CylinderGeometry(0.18, 0.2, 0.22, 30), cap, 0.35, 2.76, -0.5); mesh(g, new THREE.CylinderGeometry(0.05, 0.05, 0.3, 16), cap, 0.35, 3.0, -0.5); rbox(g, 0.66, 0.13, 0.22, 0.06, cap, 0.2, 3.16, -0.5);
  bottle(-1.35, 0.72, 0, 0.62, 0.62, 'DAY CREAM'); mesh(g, new THREE.CylinderGeometry(0.65, 0.65, 0.34, 60), cap, -1.35, 1.5, 0); bottle(1.95, 0.4, 0.35, 0.32, 0.92, 'SERUM'); mesh(g, new THREE.CylinderGeometry(0.17, 0.19, 0.3, 30), cap, 1.95, 1.46, 0.35); mesh(g, new THREE.SphereGeometry(0.16, 24, 18), '#3a3433', 1.95, 1.7, 0.35, { s: [1, 1.35, 1] });
  plant(s.k, 3.35, 0, -1.6, 1.35, rng(9), { pot: tint(bg, 0.3) }); plant(s.k, -3.4, 0, -1.9, 1.5, rng(15), { pot: tint(bg, 0.3) }); mesh(g, new THREE.SphereGeometry(0.2, 26, 20), cap, -0.42, 0.2, 1.15); mesh(g, new THREE.SphereGeometry(0.13, 26, 20), body, 0.02, 0.13, 1.4); return s.end();
}

/* ---------- clinic ---------- */
export function care() {
  const s = set('#a9d6cd', { from: [0.2, 2.2, 11.2], to: [0.1, 1.5, 0], r: 5 }); const g = new THREE.Group(); s.scene.add(g); s.k.cyl(0, 0, -0.2, 2.1, 0.42, '#d7eee8');
  const h = new THREE.Shape(); h.moveTo(0, -1.05); h.bezierCurveTo(-0.6, -0.55, -1.28, -0.1, -1.28, 0.5); h.bezierCurveTo(-1.28, 1.2, -0.42, 1.36, 0, 0.72); h.bezierCurveTo(0.42, 1.36, 1.28, 1.2, 1.28, 0.5); h.bezierCurveTo(1.28, -0.1, 0.6, -0.55, 0, -1.05);
  const heart = new THREE.Group(); heart.position.set(0, 1.9, -0.2); heart.rotation.set(0, -0.24, 0.04); g.add(heart); mesh(heart, new THREE.ExtrudeGeometry(h, { depth: 0.42, bevelEnabled: true, bevelSize: 0.24, bevelThickness: 0.24, bevelSegments: 14, curveSegments: 40 }), '#ee7a5c', 0, 0, -0.2, { amount: 0.04 }); rbox(heart, 0.92, 0.3, 0.2, 0.09, '#fffaf2', 0, 0.36, 0.5); rbox(heart, 0.3, 0.92, 0.2, 0.09, '#fffaf2', 0, 0.36, 0.5);
  const cap = (x, y, z, c, rz, k = 1) => { const q = new THREE.Group(); q.position.set(x, y, z); q.rotation.set(0.1, 0.3, rz); q.scale.setScalar(k); g.add(q); mesh(q, new THREE.SphereGeometry(0.27, 32, 22), c, -0.3, 0, 0); mesh(q, new THREE.CylinderGeometry(0.27, 0.27, 0.32, 32), c, -0.15, 0, 0, { r: [0, 0, Math.PI / 2] }); mesh(q, new THREE.SphereGeometry(0.265, 32, 22), '#fffaf2', 0.3, 0, 0); mesh(q, new THREE.CylinderGeometry(0.265, 0.265, 0.32, 32), '#fffaf2', 0.15, 0, 0, { r: [0, 0, Math.PI / 2] }); };
  cap(-2.75, 0.27, 0.9, '#2f8f86', 0); cap(-2.2, 0.27, 1.5, '#eeb13b', 0.02, 0.9); tube(g, [[2.0, 0.06, 1.5], [2.7, 0.06, 1.1], [3.3, 0.06, 0.4], [2.9, 0.06, -0.5], [3.6, 0.06, -1.2], [4.4, 0.06, -0.9]], 0.07, '#2c4a52'); mesh(g, new THREE.CylinderGeometry(0.36, 0.38, 0.14, 44), '#f3f6f5', 1.9, 0.1, 1.55); mesh(g, new THREE.CylinderGeometry(0.27, 0.27, 0.16, 44), '#2f8f86', 1.9, 0.12, 1.55); plant(s.k, -3.3, 0, -1.3, 1.4, rng(4), { pot: '#fffaf2' }); return s.end();
}

/* ---------- school ---------- */
export function school() {
  const s = set('#f6c04e', { from: [0, 2.5, 11.9], to: [0.02, 1.42, 0], r: 5.4 }); const g = new THREE.Group(); s.scene.add(g); const k = s.k; books(k, -1.55, 0, 0, 1.75, ['#2f6b8f', '#fff4e0', '#d9552c', '#3e8f6a']);
  const cap = new THREE.Group(); cap.position.set(-1.55, 1.02, 0); cap.rotation.set(0.06, 0.4, -0.05); g.add(cap); mesh(cap, new THREE.CylinderGeometry(0.62, 0.68, 0.42, 40), '#26324a', 0, 0.2, 0); rbox(cap, 1.85, 0.09, 1.85, 0.03, '#2d3b57', 0, 0.45, 0, { r: [0, 0.78, 0] }); tube(cap, [[0, 0.52, 0], [0.6, 0.53, 0.34], [0.98, 0.46, 0.5], [1.02, 0.05, 0.52]], 0.028, '#e8702f'); mesh(cap, new THREE.CylinderGeometry(0.05, 0.09, 0.28, 16), '#e8702f', 1.02, -0.06, 0.52);
  const e = new THREE.Group(); e.position.set(1.25, 1.62, -0.2); e.rotation.set(0.1, -0.5, -0.36); g.add(e); mesh(e, new THREE.SphereGeometry(1.0, 60, 44), '#58aee0', 0, 0, 0, { amount: 0.05 }); const r = rng(33); for (const [a, b, q] of [[0.3, 0.4, 0.5], [0.75, 0.15, 0.4], [0.5, -0.3, 0.44], [1.6, 0.3, 0.55], [2.1, -0.1, 0.4], [-0.5, 0.2, 0.42], [-0.2, -0.5, 0.36], [-1.2, 0.4, 0.5]]) for (let i = 0; i < 4; i += 1) { const t = a + (r() - 0.5) * 0.4, u = b + (r() - 0.5) * 0.4, n = V(Math.sin(t) * Math.cos(u), Math.sin(u), Math.cos(t) * Math.cos(u)); const m = mesh(e, new THREE.SphereGeometry(q * 0.62, 24, 18), '#7fae4a', n.x * 0.95, n.y * 0.95, n.z * 0.95, { cast: false }); m.scale.set(1, 1, 0.3); m.quaternion.setFromUnitVectors(V(0, 0, 1), n); }
  mesh(e, new THREE.TorusGeometry(1.16, 0.045, 14, 70, Math.PI * 1.12), '#c98a3c', 0, 0, 0, { r: [0, 0, -Math.PI * 0.56] }); mesh(g, new THREE.CylinderGeometry(0.06, 0.06, 0.52, 18), '#c98a3c', 1.25, 0.34, -0.2); mesh(g, new THREE.CylinderGeometry(0.52, 0.62, 0.14, 44), '#a86f2c', 1.25, 0.07, -0.2);
  const letter = (t, c, x, z, ry, size = 0.86, y = 0) => { const face = paper(256, 256, (q, W, H) => { q.fillStyle = c; q.fillRect(0, 0, W, H); q.strokeStyle = 'rgba(255,255,255,.55)'; q.lineWidth = 12; q.strokeRect(20, 20, W - 40, H - 40); q.fillStyle = '#fffaf0'; q.textAlign = 'center'; q.font = '800 170px "Bricolage Grotesque", Arial'; q.fillText(t, W / 2, H * 0.73); }); const m = rbox(g, size, size, size, 0.07, c, x, y + size / 2, z, { r: [0, ry, 0] }); const f = new THREE.Mesh(new THREE.PlaneGeometry(size * 0.86, size * 0.86), new THREE.MeshLambertMaterial({ map: face })); f.position.set(0, 0, size / 2 + 0.004); m.add(f); };
  letter('a', '#d9552c', 3.0, 0.8, -0.3); letter('b', '#2f6b8f', -3.45, 0.7, 0.35); letter('c', '#3e8f6a', 3.25, 0.62, -0.1, 0.7, 0.86); mesh(g, new THREE.SphereGeometry(0.36, 36, 28), '#d43d2a', -0.2, 0.34, 1.25, { s: [1, 0.92, 1] }); mesh(g, new THREE.CylinderGeometry(0.025, 0.03, 0.2, 12), '#5a3d2e', -0.2, 0.74, 1.25, { r: [0, 0, 0.2] }); pencil(k, 0.95, 0.1, 1.75, 1.5, 1.25, '#e8702f'); return s.end();
}

/* ---------- home repairs ---------- */
export function tools() {
  const s = set('#f4b43a', { from: [0.3, 2.9, 12.2], to: [0.25, 1.3, 0], r: 5.4 }); const g = new THREE.Group(); s.scene.add(g); const navy = '#233a5e', steel = '#cfd6dc';
  const b = new THREE.Group(); b.position.set(-0.35, 0, -0.3); b.rotation.y = 0.28; g.add(b); rbox(b, 3.0, 1.15, 1.4, 0.12, navy, 0, 0.6, 0); rbox(b, 3.1, 0.16, 1.5, 0.06, '#e8702f', 0, 1.2, 0); rbox(b, 0.36, 0.42, 0.1, 0.04, steel, -0.85, 1.05, 0.74); rbox(b, 0.36, 0.42, 0.1, 0.04, steel, 0.85, 1.05, 0.74); tube(b, [[-1.05, 1.2, 0], [-1.05, 2.0, 0], [-0.8, 2.22, 0], [0.8, 2.22, 0], [1.05, 2.0, 0], [1.05, 1.2, 0]], 0.09, '#e8702f'); mesh(b, new THREE.CylinderGeometry(0.15, 0.15, 1.1, 30), '#2b2623', 0, 2.22, 0, { r: [0, 0, Math.PI / 2] });
  const hm = new THREE.Group(); hm.position.set(0.55, 1.3, -0.35); hm.rotation.set(-0.1, 0.2, -0.3); g.add(hm); mesh(hm, new THREE.CylinderGeometry(0.09, 0.11, 2.1, 20), '#c98a4c', 0, 0.8, 0); rbox(hm, 0.92, 0.34, 0.34, 0.08, '#59636d', 0.06, 1.95, 0); mesh(hm, new THREE.CylinderGeometry(0.2, 0.2, 0.18, 26), steel, 0.6, 1.95, 0, { r: [0, 0, Math.PI / 2] });
  const w = new THREE.Shape(); w.moveTo(-0.13, -1.0); w.lineTo(0.13, -1.0); w.lineTo(0.13, 0.62); w.absarc(0, 0.98, 0.42, -1.0, 0.95); w.lineTo(0.14, 0.98); w.lineTo(-0.14, 0.98); w.lineTo(-0.25, 1.33); w.absarc(0, 0.98, 0.42, 2.19, 4.14); w.closePath(); mesh(g, new THREE.ExtrudeGeometry(w, { depth: 0.12, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 4, curveSegments: 22 }), steel, -1.7, 1.75, -0.5, { r: [-0.1, 0.2, 0.36] });
  const ro = new THREE.Group(); ro.position.set(2.75, 0.32, 0.9); ro.rotation.y = -0.5; g.add(ro); mesh(ro, new THREE.CylinderGeometry(0.31, 0.31, 1.35, 40), '#fff4e2', 0, 0, 0, { r: [0, 0, Math.PI / 2], amount: 0.3 }); tube(ro, [[0.7, 0, 0], [0.98, 0, 0], [1.0, 0, 0.4], [0.2, 0.02, 0.72], [0, 0.03, 1.0]], 0.045, steel); mesh(ro, new THREE.CylinderGeometry(0.1, 0.13, 0.85, 22), '#d9552c', 0, 0.04, 1.38, { r: [Math.PI / 2, 0, 0] });
  mesh(g, new THREE.TorusGeometry(0.4, 0.16, 26, 60), navy, -2.95, 0.17, 1.2, { r: [Math.PI / 2, 0, 0] }); cone(s.k, 3.6, 0, -1.1, 1.35); for (const [x, z] of [[-0.6, 1.7], [-0.2, 1.95], [0.25, 1.75]]) mesh(g, new THREE.CylinderGeometry(0.12, 0.12, 0.1, 6), steel, x, 0.05, z); return s.end();
}

/* ---------- brand identity set ---------- */
export function stationery() {
  const s = set('#e3d3bd', { from: [0.4, 6.6, 9.4], to: [0.1, 0.35, 0.1], fov: 27, r: 5.4, wall: -9 }); const g = new THREE.Group(); s.scene.add(g); const clay = '#c25a30', deep = '#2f4a3f', cream = '#fbf2e2';
  const face = (w, h, bg, draw) => paper(w, h, (q, W, H) => { q.fillStyle = bg; q.fillRect(0, 0, W, H); draw(q, W, H); }); const sign = (q, x, y, R, c) => { q.strokeStyle = c; q.lineWidth = R * 0.26; q.lineCap = 'round'; for (const k of [1, 0.52]) { q.beginPath(); q.arc(x, y, R * k, Math.PI, 0); q.stroke(); } q.beginPath(); q.moveTo(x - R, y + R * 0.42); q.lineTo(x + R, y + R * 0.42); q.stroke(); };
  const word = (q, x, y, size, c, align = 'center') => { q.fillStyle = c; q.textAlign = align; q.font = `600 ${size}px "Bricolage Grotesque", Arial`; q.fillText('mitti', x, y); };
  const card = (w, d, y, x, z, ry, tex, edge) => { const m = rbox(g, w, 0.06, d, 0.025, edge, x, y, z, { r: [0, ry, 0] }); const f = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.985, d * 0.985), new THREE.MeshLambertMaterial({ map: tex })); f.rotation.x = -Math.PI / 2; f.position.y = 0.032; f.receiveShadow = true; m.add(f); };
  card(2.35, 3.25, 0.04, -2.35, 0.1, 0.22, face(700, 968, cream, (q, W, H) => { sign(q, 110, 130, 42, clay); word(q, 180, 148, 62, clay, 'left'); q.fillStyle = '#d9c9b0'; for (let i = 0; i < 11; i += 1) q.fillRect(70, 290 + i * 44, i % 4 === 3 ? 300 : 540, 12); q.fillStyle = clay; q.fillRect(70, H - 90, 160, 14); }), cream);
  card(1.95, 1.12, 0.12, 0.35, 1.55, -0.3, face(780, 448, clay, (q, W, H) => { sign(q, W / 2, H * 0.44, 70, cream); word(q, W / 2, H * 0.84, 80, cream); }), clay); card(1.95, 1.12, 0.05, 1.0, 2.35, 0.12, face(780, 448, cream, (q, W, H) => { word(q, 60, 120, 84, deep, 'left'); q.fillStyle = '#b9a88c'; q.fillRect(60, 250, 300, 16); q.fillRect(60, 292, 220, 16); q.fillRect(60, 334, 260, 16); sign(q, W - 130, H - 130, 60, clay); }), cream);
  const boxTex = face(700, 700, deep, (q, W, H) => { sign(q, W / 2, H * 0.46, 120, cream); word(q, W / 2, H * 0.8, 120, cream); }); rbox(g, 2.0, 1.5, 2.0, 0.05, deep, 2.7, 0.75, -0.9, { r: [0, -0.42, 0] }); const top = new THREE.Mesh(new THREE.PlaneGeometry(1.94, 1.94), new THREE.MeshLambertMaterial({ map: boxTex })); top.rotation.set(-Math.PI / 2, 0, -0.42); top.position.set(2.7, 1.506, -0.9); top.receiveShadow = true; g.add(top);
  const label = face(1024, 420, clay, (q, W, H) => { for (const x of [0.25, 0.75]) { sign(q, W * x, H * 0.44, 64, cream); word(q, W * x, H * 0.84, 82, cream); } }); mesh(g, new THREE.CylinderGeometry(0.62, 0.48, 1.5, 60, 1, true), clay, 0.15, 0.76, -1.35, { mat: new THREE.MeshLambertMaterial({ map: label }), r: [0, 0.7, 0] }); mesh(g, new THREE.CylinderGeometry(0.67, 0.67, 0.14, 60), cream, 0.15, 1.56, -1.35);
  ['#c25a30', '#e0a04e', '#2f4a3f', '#8f9f7a', '#fbf2e2'].forEach((c, i) => rbox(g, 0.72, 0.07, 0.95, 0.03, c, -0.55 - i * 0.19, 0.05 + i * 0.05, 2.75 - i * 0.1, { r: [0, 0.5 - i * 0.2, 0] })); return s.end();
}
export { building };

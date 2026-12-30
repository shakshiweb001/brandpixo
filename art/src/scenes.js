// Every BrandPixo illustration. Each function returns { scene, camera, light, update(t), shadow, sky }.
import { THREE, M, makeSky, Studio, bend, bendAt } from './engine.js';
import { Kit, TrackKit, C, rng, tint, WIN, building, tree, palm, billboard, arch, train, viaduct, decoTower, signalTower, domeHall, city, clouds, tex, RoundedBoxGeometry } from './kit.js';
import { plant, kulhad, books, pencil, pendant, telescope, signpost, easel, crate, cone, garland, bunting, balloons, lattice, crane, rocket, flat } from './props.js';
import * as draw from './boards.js';

export const V = (...a) => new THREE.Vector3(...a);
export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const smooth = (t) => t * t * (3 - 2 * t);
export const smoother = (t) => t * t * t * (t * (t * 6 - 15) + 10);

export const DAY = { dir: [-0.62, 0.86, 0.72], soft: 0.045, sun: '#ffe2b8', power: 1.1, up: '#cfe6ff', down: '#e0aa74', fill: 0.62, zenith: '#a6cff4', horizon: '#fff0da', sky: 0.44, exposure: 1.0, sat: 1.0 };
export const DAYSKY = ['#d4f1fc', '#9cdaf9', '#58b9f3', '#2c9bea'];

export const cam = (fov) => new THREE.PerspectiveCamera(fov, 16 / 9, 0.3, 700);
export const ground = (color, w = 900, y = 0) => { const g = new THREE.Mesh(new THREE.PlaneGeometry(w, w), M(color, { amount: 0.22, scale: 0.09 })); g.rotation.x = -Math.PI / 2; g.position.y = y; g.receiveShadow = true; return g; };
export const puffs = (g, x, y, z, s) => { const c = clouds([[0, 0, 0, s]]); c.position.set(x, y, z); g.add(c); return c; };

/* ---------- hero: the city outside the studio window ---------- */
const BOARD = { x: 17.6, y: 13.5, z: -45, ry: -0.27, w: 13, h: 6.7, legs: 3 };

export function heroWorld({ withClouds = true } = {}) {
  const scene = new THREE.Scene(); const r = rng(11); const k = new Kit();
  scene.add(ground('#a89a5a'));
  decoTower(k, -31, -150, 0.68); signalTower(k, 12.4, -160, 0.68);
  domeHall(k, -36, -92, 0.74);
  const avoid = (x, z, w) => Math.hypot(x + 31, z + 150) < 13 + w / 2 || Math.hypot(x - 12.4, z + 160) < 8 + w / 2 || (Math.abs(x + 36) < 21 + w / 2 && z > -103) || (z > -84 && x > 0 && x < 60);
  // keep both towers clear of taller neighbours in front of them
  const cap = (x, z, w) => { const d = -z; for (const [tx, tz, half] of [[-31, 150, 9], [12.4, 160, 7]]) if (d < tz && Math.abs(x - (tx / tz) * d) < half * (d / tz) + w / 2 + 0.8) return 20 + d * 0.012; return 999; };
  city(k, { seed: 21, n: 70, x: [-150, 150], z: [-222, -172], h: [30, 58], size: 10.5, avoid });
  city(k, { seed: 5, n: 96, x: [-125, 130], z: [-170, -116], h: [20, 46], size: 9.6, avoid, cap });
  city(k, { seed: 9, n: 84, x: [-90, 100], z: [-115, -74], h: [9, 28], size: 7.6, avoid, cap });
  for (let i = 0; i < 190; i += 1) { const z = -27 - r() * 45, x = (r() * 2 - 1) * (16 + -z * 0.62); if (x > 1 && z > -57 && z < -33) continue; tree(k, x, 0, z, 1.9 + r() * 1.35, r); }
  for (const [x, z, h] of [[-25, -47, 15.5], [-21.5, -50, 13], [-7.5, -51, 12.4], [2.2, -70, 15]]) palm(k, x, 0, z, h, 1.35, r);
  const line = viaduct(260, { y: 10.4, step: 17 }); line.position.set(0, 0, -62); scene.add(line);
  // the brick block with the rooftop board
  const bx = 21, bw = 34, bz = -47, bd = 16, top = 12.6, fz = bz + bd / 2;
  k.box(bx - 7.5, 0, bz, bw - 15, top, bd, C.terra, {}); k.box(bx + 9.5, 0, bz + 0.4, 19, top + 0.9, bd + 0.8, C.sand, {});
  k.box(bx - 7.5, top, bz, bw - 14.2, 0.55, bd + 0.9, tint(C.sand, 0.2)); k.box(bx - 7.5, top + 0.55, bz, bw - 13.6, 0.4, bd + 1.4, tint(C.sand, 0.34)); k.box(bx + 9.5, top + 0.9, bz + 0.4, 20, 0.75, bd + 1.8, tint(C.sand, 0.3));
  k.box(bx - 7.5, 6.0, fz + 0.06, bw - 14.9, 0.42, 0.4, tint(C.sand, 0.15));
  for (let i = 0; i < 6; i += 1) { arch(k, bx - 15.2 + i * 3.1, 7.4, fz + 0.02, 1.5, 3.7); arch(k, bx - 15.2 + i * 3.1, 1.2, fz + 0.02, 1.5, 3.7); }
  for (let i = 0; i < 5; i += 1) { const x = bx + 2.4 + i * 3.5; k.box(x, 7.4, fz + 0.85, 1.7, 3.3, 0.2, C.char); k.box(x, 7.0, fz + 0.95, 2.2, 0.32, 0.5, tint(C.sand, 0.35)); k.box(x, 10.8, fz + 0.95, 2.2, 0.4, 0.4, tint(C.sand, 0.35)); }
  for (let i = 0; i < 14; i += 1) k.box(bx - 15.6 + i * 1.32, top + 0.95, fz + 0.35, 0.5, 0.85, 0.5, tint(C.sand, 0.12)); k.box(bx - 7.2, top + 1.8, fz + 0.35, 18.4, 0.3, 0.7, tint(C.sand, 0.34));
  k.box(bx - 13.5, top + 0.6, bz - 2, 3.4, 2.7, 3.4, C.clay); k.box(bx - 13.5, top + 3.3, bz - 2, 4, 0.4, 4, C.brown);
  k.cyl(bx - 8.6, top + 0.6, bz - 1, 1.15, 0.8, C.brown); k.cyl(bx - 8.6, top + 1.4, bz - 1, 1.45, 2.3, C.wood); k.cyl(bx - 8.6, top + 3.7, bz - 1, 1.55, 1.1, C.brown, { top: 0.08 });
  for (const [x, z, s] of [[bx - 15.4, bz + 5.8, 1.7], [bx - 10.8, bz + 6, 1.4], [bx + 1.4, bz + 6.4, 1.8]]) plant(k, x, top + 0.7, z, s, r, { pot: '#d9a06a' });
  scene.add(k.build());
  const bb = billboard({ w: BOARD.w, h: BOARD.h, legs: BOARD.legs }); bb.position.set(BOARD.x, BOARD.y, BOARD.z); bb.rotation.y = BOARD.ry; scene.add(bb);
  const tr = train({ cars: 4, len: 13.5 }); tr.rotation.y = Math.PI / 2; tr.scale.setScalar(1.02); scene.add(tr);
  if (withClouds) scene.add(clouds([[-52, 63, -190, 4.2], [30, 73, -190, 3.0], [82, 76, -190, 4.6], [-98, 46, -195, 3.4], [58, 54, -195, 2.4]]));
  return { scene, tr };
}

export function hero({ clouds: withClouds = true, portrait = false } = {}) {
  const { scene, tr } = heroWorld({ withClouds }); const camera = cam(portrait ? 47 : 34);
  const n = V(Math.sin(BOARD.ry), 0, Math.cos(BOARD.ry)); const face = V(BOARD.x, BOARD.y + BOARD.legs + BOARD.h / 2, BOARD.z).addScaledVector(n, 0.33);
  const A = portrait ? V(3, 20.5, 6) : V(0, 20.2, 0), At = portrait ? V(12.5, 25.5, -60) : V(0, 22.4, -60);
  const D = portrait ? 22 : ((BOARD.h * 0.86) / 2 / Math.tan((camera.fov * Math.PI) / 360)); const B = face.clone().addScaledVector(n, D);
  const curve = new THREE.CatmullRomCurve3([A, V(lerp(A.x, B.x, 0.24) - 3.4, 23.4, lerp(A.z, B.z, 0.34)), V(lerp(A.x, B.x, 0.66) - 2.2, 21.6, lerp(A.z, B.z, 0.72)), B]);
  const update = (t) => {
    const e = smoother(clamp(t)); camera.position.copy(curve.getPoint(e));
    const w = smooth(clamp(e * 1.25)); const tg = At.clone().lerp(face, w); camera.up.set(0.10 * Math.sin(e * Math.PI), 1, 0); camera.lookAt(tg);
    tr.position.set(-9 + 46 * t, 10.5, -59.85);
  };
  // where the board's logo sits on screen at time t (fractions of the picture), used to line up the page's own logo
  const info = (t) => { camera.aspect = portrait ? 0.5 : 16 / 9; camera.updateProjectionMatrix(); update(t); camera.updateMatrixWorld(); const x = V(Math.cos(BOARD.ry), 0, -Math.sin(BOARD.ry)); const hw = ((BOARD.w - 0.1) * 0.66) / 2; const p = (q) => { const v = q.project(camera); return [(v.x + 1) / 2, (1 - v.y) / 2]; }; return { left: p(face.clone().addScaledVector(x, -hw)), right: p(face.clone().addScaledVector(x, hw)), mid: p(face.clone()) }; };
  return { scene, camera, light: DAY, update, info, shadow: (t) => { const e = clamp(t); return { c: [lerp(0, 16, e), 14, lerp(-92, -64, e)], r: lerp(118, 74, e) }; }, sky: makeSky(camera, DAYSKY, { sun: { dir: [0.245, 0.262, -1], r: 0.031, color: '#f3a63f' } }) };
}

const rr = (w, h, r, cx = 0, cy = 0, P = THREE.Shape) => { const s = new P(), x = cx - w / 2, y = cy - h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s; };

/* ---------- single clouds that drift over the sky ---------- */
export function cloud({ i = 0 } = {}) { const scene = new THREE.Scene(), camera = cam(20); const shapes = [[[0, 0, 0, 1]], [[-0.5, 0, 0, 0.86], [1.5, -0.12, -0.3, 0.66]], [[0.3, 0, 0, 0.9], [-1.5, -0.08, -0.3, 0.6]]]; scene.add(clouds(shapes[i])); return { scene, camera, light: DAY, update: () => { camera.position.set(0, 0.62, 20); camera.lookAt(0, 0.62, 0); }, shadow: { c: [0, 0, 0], r: 6 } }; }

/* ---------- hero: the studio window (transparent opening) ---------- */
export function windowFrame({ portrait = false } = {}) {
  const scene = new THREE.Scene(), k = new Kit(), r = rng(4), camera = cam(34);
  const W = portrait ? 1.86 : 5.94, H = portrait ? 3.36 : 3.36, R = 0.36, cy = portrait ? 0.02 : 0.03, zf = -6, deep = 0.86;
  const ring = (w, h, rad, hw, hh, hr, depth, z, color, bevel = 0, o = {}) => { const s = rr(w, h, rad, 0, cy); s.holes.push(rr(hw, hh, hr, 0, cy, THREE.Path)); const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 5, curveSegments: 30 }); const m = new THREE.Mesh(g, M(color, { amount: 0.13, scale: 0.9, ...o })); m.position.z = z; m.castShadow = true; m.receiveShadow = true; scene.add(m); return m; };
  ring(14, 9, 0.1, W, H, R, deep, zf - deep, '#ecd3a9', 0, { scale: 0.7 });          // plaster wall
  ring(W + 0.36, H + 0.36, R + 0.18, W - 0.02, H - 0.02, R, 0.07, zf, '#e0b67f', 0.035);  // wooden trim
  ring(W + 0.04, H + 0.04, R + 0.02, W - 0.12, H - 0.12, R - 0.05, 0.08, zf - deep - 0.02, '#dcae76', 0.02); // inner sash
  const sill = -H / 2 + cy; const S = new THREE.Mesh(new RoundedBoxGeometry(W + 0.72, 0.13, 1.12, 4, 0.05), M('#e2b681', { amount: 0.16, scale: 1.1 })); S.position.set(0, sill - 0.045, zf - 0.2); S.castShadow = true; S.receiveShadow = true; scene.add(S);
  const y = sill + 0.02;
  if (portrait) { plant(k, 0.62, y, -6.14, 0.52, r, { h: 0.95 }); kulhad(k, 0.2, y, -6.02, 0.4); }
  else {
    plant(k, 2.06, y, -6.2, 0.94, r, { h: 1.02 }); kulhad(k, 1.36, y, -6.02, 0.72);
    const hb = books(k, -1.98, y, -6.12, 0.86); pencil(k, -1.96, y + hb, -6.02, 0.72, 1.86); k.cyl(-1.2, y, -6.16, 0.13, 0.32, '#39424e'); for (const [dx, a, c] of [[-0.05, 0.16, C.yellow], [0.03, -0.1, '#e2682f'], [0.06, -0.24, '#3e8f8c']]) k.cyl(-1.2 + dx, y + 0.14, -6.16, 0.021, 0.42, c, { rz: a });
  }
  scene.add(k.build());
  return { scene, camera, light: { ...DAY, dir: [-0.75, 0.95, 0.95], soft: 0.08, power: 0.84, sky: 0.42, fill: 1.75, up: '#fff1dc', down: '#ffdcae' }, update: () => { camera.position.set(0, 0, 0); camera.lookAt(0, 0, -1); }, shadow: { c: [0, 0, -6], r: 4.6 } };
}

/* ---------- process: one line, five stops ---------- */
export const L = 150, TX = 5.7; const YAW = 0.234, EYE = 2.45;
const GY = -7;

function backdrop() { // the far skyline is painted once and then travels with the camera
  const scene = new THREE.Scene(); scene.fog = new THREE.Fog('#d5ebf4', 70, 760); const k = new Kit(), r = rng(31); scene.add(ground('#a39a58', 1200, GY));
  const at = (yaw, d) => [Math.sin(yaw) * d, -Math.cos(yaw) * d]; const T = [[...at(0.24, 150), 12], [...at(0.41, 158), 8], [...at(-0.3, 150), 9], [...at(0.62, 112), 26], [...at(-0.55, 120), 24]];
  decoTower(k, T[0][0], T[0][1], 0.56); signalTower(k, T[1][0], T[1][1], 0.56); signalTower(k, T[2][0], T[2][1], 0.5);
  domeHall(k, T[3][0], T[3][1], 0.8, GY); domeHall(k, T[4][0], T[4][1], 0.72, GY);
  const avoid = (x, z, w) => T.some(([a, b, q]) => Math.hypot(x - a, z - b) < q * 0.72 + w / 2); const cap = (x, z, w) => { const a = Math.atan2(x, -z), d = Math.hypot(x, z); for (const [tx, tz] of T.slice(0, 3)) { const b = Math.atan2(tx, -tz), D = Math.hypot(tx, tz); if (d < D && Math.abs(a - b) < 0.055 + w / d / 2) return 17; } return 999; };
  city(k, { seed: 3, n: 100, x: [-260, 260], z: [-270, -190], h: [24, 52], size: 12, avoid, y: GY }); city(k, { seed: 14, n: 130, x: [-230, 230], z: [-188, -112], h: [16, 40], size: 10.5, avoid, cap, y: GY }); city(k, { seed: 8, n: 110, x: [-190, 190], z: [-110, -74], h: [7, 17], size: 8.6, avoid, y: GY });
  for (let i = 0; i < 330; i += 1) { const z = -62 - r() * 40, x = (r() * 2 - 1) * 170; tree(k, x, GY, z, 2.2 + r() * 1.6, r); }
  scene.add(k.build()); return scene;
}
function bake(scene, yaw, quick, hf = 76, aspect = 2.5) { const w = quick ? 1500 : 2800;
  const camera = new THREE.PerspectiveCamera((2 * Math.atan(Math.tan((hf * Math.PI) / 360) / aspect) * 180) / Math.PI, aspect, 1, 900); camera.position.set(0, EYE, 0); camera.lookAt(Math.sin(yaw), EYE, -Math.cos(yaw)); camera.updateMatrixWorld();
  const s = new Studio(); s.render({ scene, camera, light: { ...DAY, flat: true }, shadow: { c: [Math.sin(yaw) * 130, 4, -Math.cos(yaw) * 130], r: 150 } }, { w, h: Math.round(w / aspect), samples: quick ? 10 : 48, map: quick ? 2048 : 4096 });
  const c = document.createElement('canvas'); c.width = w; c.height = Math.round(w / aspect); c.getContext('2d').drawImage(s.r.domElement, 0, 0); s.r.dispose(); s.r.forceContextLoss(); s.r.domElement.remove();
  const D = 330, pw = 2 * D * Math.tan((hf * Math.PI) / 360); const m = new THREE.Mesh(new THREE.PlaneGeometry(pw, pw / aspect), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false })); m.position.set(Math.sin(yaw) * D, EYE, -Math.cos(yaw) * D); m.rotation.y = -yaw; m.renderOrder = -2; return m;
}

const LOOK = [
  { floor: '#cd9468', col: '#7a4a33', roof: '#e8cd9f', beam: '#8a5638' },
  { floor: '#c99a74', col: '#3f6f8f', roof: '#e6dcc6', beam: '#4b7d9c' },
  { floor: '#d2976c', col: null, roof: null, beam: '#e9b65a' },
  { floor: '#c39573', col: '#6a5a50', roof: '#e3c79c', beam: '#d99a3c' },
  { floor: '#d69c6f', col: '#8a4d33', roof: '#eed6aa', beam: '#a0603d' },
];

function station(i) {
  const kr = new TrackKit(), k = new TrackKit(), r = rng(70 + i), S = LOOK[i], z0 = -46, z1 = 11, zm = (z0 + z1) / 2, len = z1 - z0; const fun = ['#e4703a', '#eeb13b', '#3e8f8c', '#e58a7b', '#3f7fb5', '#f0dfc2'];
  // floor, tactile strip and edge
  for (let x = -8.1; x < 3.2; x += 1.3) for (let z = z0 + 0.6; z < z1; z += 1.3) k.box(x, -0.09, z, 1.275, 0.1, 1.275, tint(S.floor, (r() - 0.5) * 0.2), { on: 0 });
  k.box(-2.3, -0.6, zm, 12.9, 0.5, len, tint(C.concrete, -0.2)); k.box(3.64, -0.09, zm, 0.62, 0.105, len, '#eeb437'); for (let z = z0 + 0.3; z < z1; z += 0.62) for (const dx of [-0.17, 0, 0.17]) k.cyl(3.64 + dx, 0.01, z, 0.055, 0.02, '#f7c75a'); k.box(4.06, -0.34, zm, 0.24, 0.355, len, tint(C.concrete, 0.22)); k.box(4.02, -1.5, zm, 0.2, 1.2, len, tint(C.concrete, -0.28));
  // back wall and bench
  k.box(-8.6, 0, zm, 0.3, 1.25, len, tint(C.concrete, 0.04)); k.box(-8.6, 1.25, zm, 0.46, 0.14, len, tint(C.concrete, 0.3));
  for (const z of [-19, -31]) { k.box(-3.4, 0.44, z, 0.62, 0.1, 3.4, C.wood); k.box(-3.7, 0.78, z, 0.09, 0.42, 3.4, C.wood); for (const q of [-1.3, 1.3]) k.box(-3.4, 0, z + q, 0.5, 0.44, 0.1, C.char); }
  // canopy: a lean-to roof that starts a few steps ahead of the stop, low beside the track and rising away from it
  const cx = -1.0, cz = [-15.2, -22.8, -30.4, -38], rz0 = -43, rz1 = -11.7, rl = rz1 - rz0, PITCH = 0.35, SL = Math.atan(PITCH); const under = (x) => 3.42 + (1.72 - x) * PITCH; const top = under(cx) - 0.24;
  const sloped = (z, lift, h, d, color, x0 = -8.9, x1 = 1.72) => { const xm = (x0 + x1) / 2, q = lift + h / 2; kr.box(xm + Math.sin(SL) * q, under(xm) + Math.cos(SL) * q - h / 2, z, (x1 - x0) / Math.cos(SL), h, d, color, { rz: -SL }); };
  cz.forEach((z, j) => {
    if (i === 2) { const c = fun[j % 4]; k.cyl(cx, 0.62, z, 0.27, top - 0.62, c); for (const a of [0, 1, 2]) k.box(cx, 0.62, z, 0.5, top - 0.62, 0.1, tint(c, 0.14), { ry: a * 1.047 }); k.cyl(cx, 0.24, z, 0.115, 0.4, '#efd3a3', { top: 2.35 }); k.cyl(cx, 0, z, 0.012, 0.26, C.char, { top: 9.6 }); k.cyl(cx, top - 0.42, z, 0.29, 0.3, '#c9ccd2'); }
    else { k.box(cx, 0, z, 0.72, 0.34, 0.72, tint(S.col, -0.22)); k.box(cx, 0.34, z, 0.44, top - 0.34, 0.44, S.col); for (const s of [-1, 1]) { k.box(cx + s * 0.66, top - (s > 0 ? 0.9 : 0.28), z, 1.4, 0.2, 0.24, S.col, { rz: s > 0 ? 0.52 : -0.88 }); k.box(cx, top - 0.86, z + s * 0.72, 0.24, 0.2, 1.5, S.col, { rx: -s * 0.72 }); } }
    sloped(z, -0.26, 0.26, 0.3, S.beam, -8.7, 1.6);
  });
  for (let z = rz1 - 0.3; z > rz0; z -= 1.9) sloped(z, -0.16, 0.16, 0.14, tint(S.beam, 0.08), -8.8, 1.66); // rafters
  for (const x of [cx, -6.6]) kr.box(x, under(x) - 0.42, (rz0 + rz1) / 2, 0.26, 0.24, rl - 0.4, tint(S.beam, -0.08));
  const nP = 16; for (let j = 0; j < nP; j += 1) sloped(rz0 + ((j + 0.5) * rl) / nP, 0.0, 0.13, rl / nP - 0.02, i === 2 ? fun[j % fun.length] : tint(S.roof, (j % 2) * 0.1 - 0.05));
  kr.box(1.76, 3.27, (rz0 + rz1) / 2, 0.13, 0.32, rl + 0.2, i === 2 ? '#e4703a' : tint(S.roof, -0.2)); sloped(rz1 + 0.08, -0.17, 0.34, 0.15, i === 2 ? '#3e8f8c' : tint(S.roof, -0.12), -8.95, 1.82); sloped(rz1 + 0.05, 0.17, 0.07, 0.3, i === 2 ? '#f0dfc2' : tint(S.roof, 0.3), -9, 1.88);
  for (const z of [-13.9, -19, -26.6, -34.2]) pendant(k, 0.1, under(0.1) - 0.2, z, 0.5, 0.9);
  // round stop marker hanging from the canopy
  const mk = k.mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.1, 44), M('#f7ecd6', { local: true, amount: 0.06 }), 1.05, 2.72, -21.6, { r: [Math.PI / 2, 0, 0] }); mk.castShadow = true; k.box(1.05, 3.3, -21.6, 0.05, 0.34, 0.05, C.char); k.mesh(new THREE.CircleGeometry(0.55, 44), new THREE.MeshBasicMaterial({ map: draw.stopNumber(i + 1) }), 1.05, 2.72, -21.54, { cast: false });

  if (i === 0) { easel(k, -1.55, 0, -12.3, 1.7, 2.0, draw.map(), { ry: 0.34, legs: 0.55 }); telescope(k, 1.25, 0, -12.6, 1.12, 0.32); signpost(k, 1.5, 0, -18.4, 3.0, [['Goals', '#d0622f', 1, 0.2], ['Audience', '#3e8f8c', -1, -0.1], ['Search', '#c98a3f', 1, 0.3]]); crate(k, -0.35, 0, -17, 1, 0.8, 0.9, C.wood, 0.2); }
  if (i === 1) { easel(k, -1.55, 0, -12.3, 1.8, 2.0, draw.wireframe(), { ry: 0.34, legs: 0.55, frame: '#4b7d9c' }); const X = 1.2, Z = -12.7; k.box(X, 0, Z, 1.5, 0.3, 0.62, '#39424e', { ry: 0.16 }); k.box(X - 0.37, 0.3, Z - 0.05, 0.68, 0.5, 0.58, '#e0a04e', { ry: 0.2 }); k.box(X + 0.39, 0.3, Z + 0.06, 0.68, 0.22, 0.58, '#f3e6cd', { ry: 0.12 }); k.box(X + 0.39, 0.52, Z + 0.06, 0.68, 0.28, 0.58, '#d0622f', { ry: 0.12 }); k.box(X, 0.8, Z, 1.46, 0.36, 0.58, '#f3e6cd', { ry: 0.17 }); k.box(X - 0.05, 1.16, Z, 1.3, 0.2, 0.56, '#5a93b8', { ry: 0.12 }); for (let j = 0; j < 5; j += 1) { const g = k.mesh(new THREE.PlaneGeometry(1.15, 1.5), new THREE.MeshLambertMaterial({ map: draw.blueprint(j), side: THREE.DoubleSide }), 1.62, 2.52, -12.6 - j * 2.1, { r: [0, 0.9, 0.02 * (j % 2 ? 1 : -1)] }); g.castShadow = true; k.box(1.62, 3.2, -12.6 - j * 2.1, 0.03, 0.26, 0.03, C.char); } }
  if (i === 2) { easel(k, -1.55, 0, -12.3, 1.8, 2.0, draw.design(), { ry: 0.34, legs: 0.55 }); const wall = k.mesh(new THREE.PlaneGeometry(40, 4.2), new THREE.MeshLambertMaterial({ map: draw.mural() }), -8.42, 2.1, -24, { r: [0, Math.PI / 2, 0] }); wall.castShadow = false; for (const [x, z, c, h] of [[0.7, -12.4, '#e4703a', 0.5], [1.3, -12.9, '#3e8f8c', 0.62], [1.75, -12.2, '#eeb13b', 0.44], [1.0, -11.8, '#3f7fb5', 0.4]]) { k.cyl(x, 0, z, 0.24, h, '#d9d4cb'); k.cyl(x, h * 0.25, z, 0.245, h * 0.5, c); k.cyl(x, h, z, 0.21, 0.03, c); } for (const [a, dx] of [[0.2, 0], [-0.16, 0.07], [0.02, -0.06]]) k.cyl(1.3 + dx, 0.4, -12.9, 0.025, 0.8, C.wood, { rz: a }); for (let j = 0; j < 11; j += 1) { const z = -12.4 - j * 1.25, y = 2.6 - 0.3 * Math.sin((j / 10) * Math.PI); k.box(1.62, y, z, 0.03, 0.72, 0.52, fun[j % 6]); k.box(1.64, y, z, 0.03, 0.2, 0.53, C.white); } }
  if (i === 3) { cone(k, 1.45, 0, -11.8, 1.05); cone(k, 0.55, 0, -13.4, 1.05); cone(k, 1.6, 0, -17.6, 1.05); crate(k, -1.6, 0, -12.7, 1.6, 1.0, 1.1, C.wood, 0.14); crate(k, -1.75, 1.0, -12.7, 1.1, 0.72, 0.9, '#b88350', -0.1); k.cyl(-1.1, 1.12, -12.2, 0.09, 1.3, C.white, { mid: true, rz: 1.5, ry: 0.2 }); k.mesh(new THREE.SphereGeometry(0.3, 30, 16, 0, 6.3, 0, Math.PI / 2), M('#f0b93a', { local: true }), -1.75, 1.72, -12.6, { s: [1, 0.86, 1.14] }); k.cyl(-1.75, 1.72, -12.52, 0.37, 0.035, '#f0b93a'); for (let j = 0; j < 4; j += 1) k.box(0.4, 0.02 + j * 0.13, -15.6, 0.3, 0.12, 3.2, tint(C.wood, 0.1 - (j % 2) * 0.2), { ry: 0.04 * (j % 2) }); }
  if (i === 4) {
    balloons(k, 1.4, 0, -27, 12, r, 0.96); balloons(k, -1.9, 0, -11.4, 13, r, 0.9); const mg = ['#f0a02e', '#e8702f', '#f6c04a']; garland(k, [-8.4, under(-8.4) + 0.05, rz1 + 0.24], [-3.4, under(-3.4) + 0.05, rz1 + 0.24], 0.5, mg, 0.105, 0.15); garland(k, [-3.4, under(-3.4) + 0.05, rz1 + 0.24], [1.84, 3.42, rz1 + 0.24], 0.5, mg, 0.105, 0.15); for (let j = 0; j < 8; j += 1) garland(k, [1.9, 3.4, rz1 - j * 3.9], [1.9, 3.4, rz1 - 3.9 - j * 3.9], 0.42, mg, 0.105, 0.15); cz.forEach((z) => { for (let q = 0; q < 26; q += 1) k.blob(cx + Math.cos(q * 0.9) * 0.36, 0.5 + q * 0.14, z + Math.sin(q * 0.9) * 0.36, 0.1, mg[q % 3]); });
    for (let j = 0; j < 15; j += 1) { const z = -9 - j * 1.9; k.box(-7.4, 0, z, 1.4, 0.62, 1.7, '#b06a49'); for (let q = 0; q < 9; q += 1) k.blob(-7.4 + (r() - 0.5) * 1.3, 0.74 + r() * 0.62, z + (r() - 0.5) * 1.6, 0.2 + r() * 0.2, [C.leaf2, C.leaf, '#e58a7b', '#f0a02e', '#f4e3c8'][Math.floor(r() * 5)]); }
    for (const z of [-19.5, -25.5]) plant(k, 1.2, 0, z, 1.5, r, { pot: '#c4764a' }); for (let j = 0; j < 90; j += 1) { const x = -7 + r() * 30, z = -7 - r() * 34, y = 0.6 + r() * 11; if (x < 2.2 && Math.abs(y - under(x)) < 0.7) continue; k.box(x, y, z, 0.17, 0.02, 0.27, ['#e8702f', '#f6c04a', '#f7ecd6', '#e58a7b', '#3e8f8c'][j % 5], { rx: r() * 3, ry: r() * 3, rz: r() * 3 }); } for (let j = 0; j < 40; j += 1) k.box(-6 + r() * 9, 0.012, -5 - r() * 26, 0.15, 0.012, 0.24, ['#e8702f', '#f6c04a', '#f7ecd6', '#e58a7b'][j % 4], { ry: r() * 3 });
  }
  // the client's website, growing from sketch to launch, on the far side of the line
  const bx = 23.5, bz = -35.5, W = 12.4, H = 7.8, by = 0.9, F = new Kit(); const face = { 0: draw.siteIdea, 1: draw.siteWire, 2: draw.siteDesign, 3: draw.siteBuild, 4: draw.siteLive }[i]();
  F.mesh(new RoundedBoxGeometry(W + 0.5, H + 0.5, 0.6, 4, 0.24), M('#4a3429', { local: true }), 0, by + H / 2, -0.32); const p = F.mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshLambertMaterial({ map: face }), 0, by + H / 2, 0.02); p.material.emissive = new THREE.Color('#fff'); p.material.emissiveMap = face; p.material.emissiveIntensity = 0.26;
  for (const s of [-1, 1]) lattice(F, [s * W * 0.32, GY, -0.4], [s * W * 0.32, by, -0.4], 0.9, '#5a3d2e', 5);
  if (i === 3) { crane(F, -W * 0.72, GY, -4, 19.5, 17, 0.1); F.mesh(new RoundedBoxGeometry(5, 0.62, 0.62, 3, 0.14), M('#e2682f'), 0.5, by + H * 0.44, 0.6); for (let j = 0; j <= 4; j += 1) { F.box(W * 0.02 + j * 1.55, GY, 1.7, 0.12, 16.6, 0.12, '#c98a3f'); if (j < 4) for (const y of [0.7, 3.4, 6.1]) F.box(W * 0.02 + j * 1.55 + 0.78, y, 1.7, 1.55, 0.1, 0.1, '#c98a3f'); } for (const y of [0.55, 3.25, 5.95]) F.box(W * 0.02 + 3.1, y, 1.35, 6.4, 0.1, 0.9, C.wood); }
  if (i === 4) { garland(F, [-W / 2, by + H + 0.2, 0.3], [0, by + H + 0.2, 0.3], 1.0, ['#f0a02e', '#e8702f', '#f6c04a'], 0.2, 0.27); garland(F, [0, by + H + 0.2, 0.3], [W / 2, by + H + 0.2, 0.3], 1.0, ['#f0a02e', '#e8702f', '#f6c04a'], 0.2, 0.27); for (const s of [-1, 1]) balloons(F, s * (W / 2 + 0.6), by + 1.6, 0.4, 9, r, 1.7); }
  const f = F.build(); f.position.set(bx, 0, bz); f.rotation.y = -0.46;
  const g = new THREE.Group(); const roof = kr.build(); g.add(k.build(), f, roof); g.userData.roof = roof;
  if (i === 4) { g.scale.x = -1; g.position.x = 2 * TX; for (const m of [p, mk]) m.scale.x *= -1; g.traverse((m) => { if (m.isMesh && m.material.map === draw.stopNumber(5)) m.scale.x *= -1; }); const rk = new Kit(); rocket(rk, -34, 13.5, -74, 2.4, 0.2); for (let j = 0; j < 34; j += 1) { const q = j / 34; rk.blob(-34 + 0.2 * 4 * q * 3 + (r() - 0.5) * 3 * q, 13 - q * 24, -74 + (r() - 0.5) * 2, 0.9 + q * 2.7 + r() * 0.6, q < 0.16 ? '#f6b04a' : '#f7efe2'); } g.userData.rocket = rk.build(); }
  g.position.z = i * L; return g;
}

function railing(k, x, a, b) { const c = '#7f4d37'; const n = Math.max(1, Math.round((b - a) / 2.6)), w = (b - a) / n; k.box(x, 0.92, (a + b) / 2, 0.34, 0.22, b - a, tint(c, 0.12)); k.box(x, -1.12, (a + b) / 2, 0.3, 0.26, b - a, c); for (let i = 0; i <= n; i += 1) k.box(x, -1.4, a + i * w, 0.36, 2.44, 0.3, tint(c, -0.06)); const h = 1.84, ln = Math.hypot(w, h), an = Math.atan2(h, w); for (let i = 0; i < n; i += 1) for (const s of [-1, 1]) k.box(x, -0.18 - 0.08, a + (i + 0.5) * w, 0.12, 0.17, ln, s > 0 ? c : tint(c, -0.1), { rx: s * an }); }

export async function ride({ portrait = false, quick = false } = {}) {
  await draw.loadPics();
  const scene = new THREE.Scene(); const r = rng(5); const camera = cam(34); const far = new THREE.Group(); { const b = backdrop(); far.add(bake(b, 0.3, quick), bake(b, -0.42, quick)); } scene.add(far);
  const cl = clouds([[-42, 58, -240, 5.2], [19, 50, -234, 4.2], [140, 62, -204, 4.6], [128, 38, -208, 3], [-128, 64, -210, 5], [-30, 47, -240, 3.4], [-172, 44, -190, 4.4]]); far.add(cl);
  scene.add(ground('#9c9850', 1400, GY));
  const segs = [], roofs = []; const rail = train({ cars: 5, len: 17 }); rail.position.set(TX, -0.26, 0); scene.add(rail);
  for (let i = -1; i <= 5; i += 1) {
    const k = new TrackKit(), z0 = i * L - 60, z1 = z0 + L, zc = (z0 + z1) / 2; const last = i >= 4;
    k.box(TX, -1.62, zc, 7.4, 0.34, L, tint(C.concrete, -0.22)); k.box(TX, -3, zc, 4.4, 1.4, L, tint(C.concrete, -0.3)); for (const s of [-1, 1]) { k.box(TX + s * 0.72, -1.2, zc, 0.1, 0.17, L, '#8a7a70'); k.box(TX + s * 0.72, -1.04, zc, 0.12, 0.04, L, '#cfc6bd'); }
    for (let z = z0 + 0.4; z < z1; z += 0.86) k.box(TX, -1.3, z, 2.5, 0.13, 0.32, tint('#6f4a38', (r() - 0.5) * 0.3)); for (let z = z0 + 9; z < z1; z += 18) k.box(TX, GY, z, 3, 4.2, 2, tint(C.concrete, -0.12));
    const st = [i * L - 46, i * L + 11]; const R = TX + 2.75, Q = TX - 2.75; const has = i >= 0 && i <= 4;
    if (has && !last) { railing(k, R, z0, z1); railing(k, Q, z0, st[0]); railing(k, Q, st[1], z1); } else if (has) { railing(k, Q, z0, z1); railing(k, R, z0, st[0]); railing(k, R, st[1], z1); } else { railing(k, R, z0, z1); railing(k, Q, z0, z1); }
    const mx = (x) => (last ? 2 * TX - x : x); for (let j = 0; j < 84; j += 1) { const z = z0 + r() * L, x = TX + 5.8 + r() * 38, near = has && x < 34 && z > i * L - 44 && z < i * L - 4; tree(k, mx(x), GY, z, near ? 1.5 + r() * 0.5 : 2.0 + r() * 1.3, r); } for (let j = 0; j < 54; j += 1) { const z = z0 + r() * L, x = -12 - r() * 34; tree(k, mx(x), GY, z, 2.1 + r() * 1.4, r); }
    const pal = [C.sand, C.terra, C.cream, C.tan, C.orange, '#d6a173', C.stone]; for (const s of [-1, 1]) for (let j = 0; j < 11; j += 1) { const x = s > 0 ? 33 + r() * 30 : -26 - r() * 30, z = z0 + (j + 0.5) * (L / 11) + r() * 3; if (has && Math.abs(x - 24) < 15 && z > i * L - 62 && z < i * L - 14) continue; building(k, mx(x), z, 8 + r() * 5, 8 + r() * 4, 7 + r() * 7.5, { c: pal[Math.floor(r() * pal.length)], win: Object.values(WIN)[Math.floor(r() * 6)], rnd: r, y: GY }); }
    const g = new THREE.Group(); g.add(k.build()); if (has) { const s = station(i); g.add(s); roofs.push(s.userData.roof); if (s.userData.rocket) { s.userData.rocket.position.z = i * L; g.add(s.userData.rocket); } } scene.add(g); segs.push([z0, z1, g]);
  }
  // One leg of the trip: pull away, run at a steady pace, brake.
  const steps = [0]; for (let i = 1; i <= 400; i += 1) { const u = (i - 0.5) / 400; steps.push(steps[i - 1] + smooth(clamp(u / 0.3)) * smooth(clamp((1 - u) / 0.34))); }
  const run = (u) => { const x = clamp(u) * 400, i = Math.min(399, Math.floor(x)); return lerp(steps[i], steps[i + 1], x - i) / steps[400]; };
  const sky = makeSky(camera, DAYSKY, { sun: { dir: [0.485, 0.232, -0.86], r: 0.036, color: '#f3a63f' } }); const sun = sky.children[0].material.uniforms.sd.value, sun0 = sun.clone();
  const AHEAD = 16, D0 = Math.hypot(TX, AHEAD), TH0 = Math.atan2(TX, AHEAD), OFF = TH0 - YAW; // where the camera sits, seen from the nose of the train
  const light = { ...DAY, dir: [-0.5, 0.95, 0.82], power: 1.06, sky: 0.46, fill: 1.35, down: '#f0c79c' }, dir0 = [...light.dir]; const spin = ([a, b, c], r) => [a * Math.cos(r) + c * Math.sin(r), b, -a * Math.sin(r) + c * Math.cos(r)];
  let pass = 0; const st = { x: 0, z: 0, yaw: YAW };
  const update = (t) => {
    const q = Math.min(3, Math.max(0, Math.floor(t))), u = clamp(t - q); const ease = (a, b) => smooth(clamp((u - a) / (b - a)));
    let nose, x, y, z, yaw, fov = portrait ? 50 : 34, turn = 0, k = 0, aside = 0.045;
    if (q < 3) { // the camera travels with the train, so the train holds still while the city slides past
      nose = L * (q + run(u)) - AHEAD;
      const leg = [{ side: 1.6, on: [0.18, 0.36], off: [0.4, 0.6], rise: 0.9, out: 0.05, bend: -0.0034, hold: 0.9 }, { side: -0.86, on: [0.15, 0.45], off: [0.5, 1], rise: 0.35, out: 0.06, bend: 0.0056, hold: 0.86 }, { side: -0.7, on: [0.15, 0.45], off: [0.5, 1], rise: 1.3, out: 0.2, bend: -0.0052, hold: 0.42 }][q];
      const swing = ease(...leg.on) * (1 - ease(...leg.off)), mid = ease(0.16, 0.42) * (1 - ease(0.5, 0.76)); const th = TH0 * lerp(1, leg.side, swing), d = D0 * (1 + leg.out * mid);
      k = leg.bend * mid; if (leg.side < 0) aside += 0.13 * swing; x = TX - d * Math.sin(th); z = nose + d * Math.cos(th); y = EYE + leg.rise * mid; yaw = th - OFF; turn = -(yaw - YAW) * leg.hold; fov += 2.5 * mid;
    } else { // the train pulls past, its carriages fill the picture, then the camera catches up on the other side
      nose = 3 * L - AHEAD + L * run(u / 0.74); z = L * (3 + run((u - 0.1) / 0.9)); const first = u < 0.5, a = first ? u : 1 - u; const to = (p, r) => smooth(clamp((a - p) / (r - p)));
      const away = first ? to(0.06, 0.4) : to(0.2, 0.46), look = lerp(YAW, Math.PI / 2, first ? to(0.04, 0.42) : to(0.05, 0.44)); x = (first ? 0 : 2 * TX) + (first ? -1 : 1) * 3.8 * away; y = EYE + 0.75 * away; yaw = first ? look : -look; turn = lerp(YAW, -YAW, ease(0.08, 0.92)) - yaw; fov += (portrait ? 4 : 12) * away;
    }
    const pace = Math.sin(Math.PI * u) ** 2; y += 0.02 * Math.sin(z * 0.83) * pace; const pitch = 0.055 - (y - EYE) / 17 + (portrait ? 0.02 : 0);
    if (portrait) yaw += q < 3 || yaw >= 0 ? aside : -aside; // keeps the train inside the narrow phone picture
    bend.x = k; bend.y = nose; x += bendAt(z); st.x = x; st.z = z; st.yaw = yaw;
    camera.fov = fov; camera.position.set(x, y, z); camera.up.set(0.008 * Math.sin(z * 0.31) * pace, 1, 0); camera.lookAt(x + Math.sin(yaw) * Math.cos(pitch), y + Math.sin(pitch), z - Math.cos(yaw) * Math.cos(pitch)); camera.updateProjectionMatrix();
    pass += 1; for (const g of roofs) for (const m of g.children) m.castShadow = pass % 5 < 2;
    rail.position.z = nose; far.position.set(x, 0, z); far.rotation.y = turn; light.dir = spin(dir0, turn); sun.set(...spin([sun0.x, sun0.y, sun0.z], turn), sun0.w); // sky and sunlight turn with the skyline
    for (const [a, b, g] of segs) g.visible = b > z - 230 && a < z + (q === 3 ? 110 : 26);
  };
  return { scene, camera, light, update, shadow: () => ({ c: [lerp(6, st.x + Math.sin(st.yaw) * 30, clamp(Math.abs(st.yaw) - 0.4)), 0, st.z - 30 * Math.cos(st.yaw)], r: 52 }), sky };
}
export { M, Kit, C, rng, tint, tex, flat, bunting, makeSky, THREE, RoundedBoxGeometry, rr, WIN, building, city, decoTower, signalTower, domeHall, clouds };

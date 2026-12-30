// Prints where the phone screen sits in the last café picture. Copy the result to src/service/zoomFrames.js
// if the camera or the phone in src/places.js ever moves.
import * as THREE from 'three';

const PHONE = { w: 0.92, h: 1.92, y: 2.07, z: 0.66, tilt: -0.1 };
const views = { f: { fov: 34, ratio: 16 / 9, eye: [0, 2.32, 5.5], aim: [0, 1.96, 0.66] }, m: { fov: 46, ratio: 0.5, eye: [0, 2.28, 4.75], aim: [0, 1.94, 0.66] } };
for (const [name, { fov, ratio, eye, aim }] of Object.entries(views)) {
  const camera = new THREE.PerspectiveCamera(fov, ratio, 0.1, 900); camera.position.set(...eye); camera.lookAt(...aim); camera.updateMatrixWorld();
  const phone = new THREE.Object3D(); phone.position.set(0, PHONE.y, PHONE.z); phone.rotation.x = PHONE.tilt; phone.updateMatrixWorld(true);
  const at = [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([x, y]) => { const v = new THREE.Vector3((x * PHONE.w) / 2, (y * PHONE.h) / 2, 0.002).applyMatrix4(phone.matrixWorld).project(camera); return [(v.x + 1) / 2, (1 - v.y) / 2].map((n) => +n.toFixed(4)); });
  console.log(name, JSON.stringify({ tall: +(PHONE.h / PHONE.w).toFixed(3), at }));
}

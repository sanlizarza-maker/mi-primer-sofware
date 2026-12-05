import * as THREE from 'three';
import { mergeGeometries, toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { pick } from './util.js';

// ---------- Materiales con caché ----------
const matCache = new Map();
export function stdMat(color, opts = {}) {
  const k = color + '|' + JSON.stringify(opts);
  let m = matCache.get(k);
  if (!m) { m = new THREE.MeshStandardMaterial({ color, roughness: 0.75, ...opts }); matCache.set(k, m); }
  return m;
}
const paintCache = new Map();
const carEnv = { tex: null, k: 1 };
export function paintMat(color) {
  let m = paintCache.get(color);
  if (!m) {
    m = new THREE.MeshPhysicalMaterial({ color, metalness: 0.4, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.04, envMap: carEnv.tex, envMapIntensity: carEnv.k });
    paintCache.set(color, m);
  }
  return m;
}
// Reflejos del cielo en la pintura y los vidrios (más fuertes que en el resto del mundo)
export function setCarEnv(tex, k) {
  carEnv.tex = tex; carEnv.k = k;
  for (const m of paintCache.values()) { m.envMap = tex; m.envMapIntensity = k; }
  glassMat.envMap = tex; glassMat.envMapIntensity = k * 1.4;
}
// Sombra de contacto suave bajo carros y personas (oscurece el suelo donde tocan; da mucho realismo)
// disco con anillos: centro oscuro que se desvanece hacia el borde (alfa por vértice, sin textura)
const blobGeo = (() => {
  const R = [0, 0.3, 0.55, 0.78, 1], A = [0.62, 0.55, 0.36, 0.14, 0], N = 24, pos = [], col = [], idx = [];
  for (let r = 0; r < R.length; r++) for (let k = 0; k < N; k++) {
    const a = k / N * Math.PI * 2; pos.push(Math.cos(a) * R[r] * 0.5, 0, Math.sin(a) * R[r] * 0.5); col.push(0, 0, 0, A[r]);
  }
  for (let r = 0; r < R.length - 1; r++) for (let k = 0; k < N; k++) {
    const a = r * N + k, b = r * N + (k + 1) % N, c = a + N, d = b + N;
    idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 4));
  g.setIndex(idx);
  return g;
})();
const blobMat = new THREE.MeshBasicMaterial({ color: 0xffffff, vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide });
export function contactShadow(parent, w, l, y = 0.17, op) {
  const m = new THREE.Mesh(blobGeo, op ? blobMat.clone() : blobMat); m.scale.set(w, 1, l); m.position.y = y; m.renderOrder = 1;
  if (op) m.material.opacity = op;
  parent.add(m); return m;
}
export const burntMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 1 });
const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x0c141c, metalness: 0.6, roughness: 0.05, transparent: true, opacity: 0.62 });
// vidrio estrellado después de un choque fuerte
const glassGold = new THREE.MeshPhysicalMaterial({ color: 0x3a2a10, metalness: 0.9, roughness: 0.08, transparent: true, opacity: 0.7 });
export const crackedGlassMat = new THREE.MeshStandardMaterial({ color: 0xc9d3da, metalness: 0.1, roughness: 0.75, transparent: true, opacity: 0.82 });
const interiorMat = new THREE.MeshStandardMaterial({ color: 0x1b1c1f, roughness: 0.85 });
const seamMat = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.6 });
const chromeMat = new THREE.MeshStandardMaterial({ color: 0xd9dde2, metalness: 1, roughness: 0.18 });
export const drlMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xe8f4ff, emissiveIntensity: 2.2 });
// llanta: banda de rodadura con surcos y costado con letras en relieve (textura pintada en un canvas)
function tireTex() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 64; const x = c.getContext('2d');
  x.fillStyle = '#2a2a2a'; x.fillRect(0, 0, 512, 64);
  x.fillStyle = '#1c1c1c'; x.fillRect(0, 22, 512, 20); // banda de rodadura
  x.fillStyle = '#0a0a0a';
  for (let i = 0; i < 64; i++) { const u = i * 8; x.fillRect(u, 22, 3, 20); x.fillRect(u + 4, 30, 4, 3); } // surcos
  x.fillRect(0, 31, 512, 2);
  x.fillStyle = '#3a3a3a'; x.font = 'bold 9px sans-serif';
  for (let i = 0; i < 4; i++) { x.fillText('RADIAL 245/40 R19', i * 128 + 8, 12); x.fillText('RADIAL 245/40 R19', i * 128 + 8, 59); }
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
const _tt = typeof document !== 'undefined' ? tireTex() : null;
const tireMat = new THREE.MeshStandardMaterial({ color: 0xffffff, map: _tt, bumpMap: _tt, bumpScale: 1.5, roughness: 0.92 });
const rimMat = new THREE.MeshStandardMaterial({ color: 0xc8ccd0, metalness: 1, roughness: 0.25 });
const rimDark = new THREE.MeshStandardMaterial({ color: 0x2c2f33, metalness: 0.85, roughness: 0.3 });
const rimGold = new THREE.MeshStandardMaterial({ color: 0xb8945a, metalness: 1, roughness: 0.28 });
export const headMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff6dd, emissiveIntensity: 0.6 });
export const tailMat = new THREE.MeshStandardMaterial({ color: 0x550000, emissive: 0xff1010, emissiveIntensity: 0.8 });
// luces de navegación (roja, verde) y estrobo blanco que destella (world.js lo hace parpadear)
export const navRedMat = new THREE.MeshStandardMaterial({ color: 0xff2020, emissive: 0xff1010, emissiveIntensity: 4 });
export const navGreenMat = new THREE.MeshStandardMaterial({ color: 0x20ff40, emissive: 0x10ff30, emissiveIntensity: 4 });
export const strobeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0 });
const navGeo = new THREE.SphereGeometry(0.09, 8, 6);
function navLights(body, l, r, strobes = []) {
  const a = new THREE.Mesh(navGeo, navRedMat); a.position.set(...l); body.add(a);
  const b = new THREE.Mesh(navGeo, navGreenMat); b.position.set(...r); body.add(b);
  for (const p of strobes) { const c = new THREE.Mesh(navGeo, strobeMat); c.position.set(...p); c.scale.setScalar(1.3); body.add(c); }
}
export const brakeMat = new THREE.MeshStandardMaterial({ color: 0x880000, emissive: 0xff2020, emissiveIntensity: 3 });
const caliperMat = new THREE.MeshStandardMaterial({ color: 0xd01818, roughness: 0.4, metalness: 0.3 });
const discMat = new THREE.MeshStandardMaterial({ color: 0x55585c, roughness: 0.35, metalness: 0.9 });
const plateMat = (() => {
  const c = document.createElement('canvas'); c.width = 256; c.height = 64;
  const x = c.getContext('2d');
  x.fillStyle = '#f4f4f0'; x.fillRect(0, 0, 256, 64);
  x.fillStyle = '#1d4fa0'; x.fillRect(0, 0, 256, 14);
  x.fillStyle = '#fff'; x.font = 'bold 11px Arial'; x.textAlign = 'center'; x.fillText('PUNTA CANA · R.D.', 128, 11);
  x.fillStyle = '#111'; x.font = 'bold 40px Arial'; x.fillText('A' + (100000 + Math.floor(Math.random() * 899999)), 128, 56);
  x.strokeStyle = '#333'; x.lineWidth = 4; x.strokeRect(2, 2, 252, 60);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return new THREE.MeshStandardMaterial({ map: t, roughness: 0.45 });
})();
const trimMat = new THREE.MeshStandardMaterial({ color: 0x0d0d0f, roughness: 0.55, metalness: 0.2 });
export const sirenRed = new THREE.MeshStandardMaterial({ color: 0x330000, emissive: 0xff0000, emissiveIntensity: 0 });
export const sirenBlue = new THREE.MeshStandardMaterial({ color: 0x000033, emissive: 0x0044ff, emissiveIntensity: 0 });
const darkMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.9 });
const exhaustGeo = new THREE.CylinderGeometry(0.07, 0.07, 0.18, 10).rotateX(Math.PI / 2);
const mirrorGeo = new THREE.BoxGeometry(0.16, 0.1, 0.2);

// ---------- Vehículos ----------
export const PROFILES = {
  super: {
    pts: [[-2.3, 0.32], [-2.35, 0.72], [-2.12, 0.92], [-1.1, 1.0], [-0.45, 1.17], [0.3, 1.15], [1.25, 0.8], [2.15, 0.6], [2.35, 0.44], [2.28, 0.32]],
    win: [[-0.95, 0.88], [0.95, 0.87], [0.3, 1.12], [-0.45, 1.14]],
    wind: [[0.32, 1.14], [1.23, 0.81]], rear: [[-1.08, 1.0], [-0.47, 1.16]],
    wheelR: 0.36, wf: 1.45, wr: -1.45, head: [2.25, 0.55], tail: [-2.33, 0.75],
  },
  wedge: {
    pts: [[-2.3, 0.32], [-2.35, 0.8], [-2.0, 0.95], [-0.9, 1.02], [-0.3, 1.12], [0.2, 1.1], [1.4, 0.72], [2.35, 0.5], [2.4, 0.35], [2.3, 0.3]],
    win: [[-0.8, 0.84], [1.05, 0.8], [0.2, 1.07], [-0.3, 1.09]],
    wind: [[0.22, 1.11], [1.38, 0.73]], rear: [[-0.88, 1.02], [-0.32, 1.12]],
    wheelR: 0.37, wf: 1.5, wr: -1.42, head: [2.3, 0.45], tail: [-2.33, 0.82],
  },
  gt: {
    pts: [[-2.35, 0.34], [-2.4, 0.75], [-2.2, 0.95], [-1.3, 1.02], [-0.6, 1.22], [0.25, 1.22], [0.95, 0.92], [2.25, 0.72], [2.42, 0.5], [2.35, 0.34]],
    win: [[-1.15, 0.9], [0.8, 0.9], [0.22, 1.18], [-0.58, 1.19]],
    wind: [[0.27, 1.22], [0.93, 0.93]], rear: [[-1.28, 1.03], [-0.62, 1.22]],
    wheelR: 0.37, wf: 1.5, wr: -1.5, head: [2.33, 0.62], tail: [-2.38, 0.8],
  },
  sedan: {
    pts: [[-2.25, 0.38], [-2.3, 0.85], [-2.1, 1.0], [-1.35, 1.05], [-0.9, 1.48], [0.45, 1.5], [1.15, 1.05], [2.2, 0.95], [2.32, 0.6], [2.25, 0.38]],
    win: [[-1.25, 1.08], [1.05, 1.08], [0.42, 1.45], [-0.85, 1.45]],
    wind: [[0.47, 1.5], [1.13, 1.06]], rear: [[-1.33, 1.07], [-0.92, 1.48]],
    wheelR: 0.36, wf: 1.4, wr: -1.4, head: [2.27, 0.82], tail: [-2.27, 0.9],
  },
  hyper: {
    pts: [[-2.3, 0.3], [-2.38, 0.7], [-2.2, 0.88], [-1.2, 0.98], [-0.5, 1.15], [0.35, 1.13], [1.3, 0.78], [2.2, 0.55], [2.42, 0.42], [2.35, 0.3]],
    win: [[-0.9, 0.9], [1.0, 0.86], [0.35, 1.1], [-0.5, 1.12]],
    wind: [[0.37, 1.12], [1.28, 0.79]], rear: [[-1.18, 0.98], [-0.52, 1.14]],
    wheelR: 0.38, wf: 1.5, wr: -1.5, head: [2.32, 0.52], tail: [-2.36, 0.72],
  },
  coupe: {
    pts: [[-2.15, 0.36], [-2.22, 0.7], [-2.0, 0.9], [-1.2, 1.12], [-0.35, 1.3], [0.3, 1.28], [1.0, 0.95], [2.05, 0.78], [2.2, 0.52], [2.12, 0.36]],
    win: [[-1.05, 0.98], [0.95, 0.96], [0.28, 1.24], [-0.35, 1.26]],
    wind: [[0.32, 1.28], [0.98, 0.96]], rear: [[-1.2, 1.1], [-0.38, 1.28]],
    wheelR: 0.36, wf: 1.3, wr: -1.3, head: [2.12, 0.74], tail: [-2.18, 0.8],
  },
  muscle: {
    pts: [[-2.4, 0.38], [-2.45, 0.85], [-2.25, 1.0], [-1.3, 1.06], [-0.55, 1.36], [0.25, 1.36], [0.95, 1.02], [2.3, 0.95], [2.45, 0.62], [2.38, 0.38]],
    win: [[-1.15, 1.04], [0.85, 1.0], [0.22, 1.32], [-0.52, 1.32]],
    wind: [[0.27, 1.36], [0.93, 1.03]], rear: [[-1.28, 1.07], [-0.57, 1.36]],
    wheelR: 0.38, wf: 1.5, wr: -1.5, head: [2.4, 0.84], tail: [-2.42, 0.9],
  },
  suv: {
    pts: [[-2.35, 0.5], [-2.4, 1.15], [-2.3, 1.85], [-1.9, 1.92], [0.4, 1.94], [0.95, 1.4], [2.2, 1.28], [2.4, 0.95], [2.35, 0.5]],
    win: [[-2.0, 1.3], [0.9, 1.3], [0.38, 1.86], [-1.95, 1.86]],
    wind: [[0.42, 1.92], [0.95, 1.42]], rear: [[-2.36, 1.32], [-2.3, 1.82]],
    wheelR: 0.46, wf: 1.55, wr: -1.55, head: [2.37, 1.12], tail: [-2.38, 1.35],
  },
  fastback: {
    pts: [[-2.4, 0.36], [-2.45, 0.78], [-2.3, 0.98], [-1.6, 1.06], [-0.5, 1.42], [0.45, 1.44], [1.25, 0.98], [2.3, 0.82], [2.45, 0.55], [2.38, 0.36]],
    win: [[-1.45, 1.06], [1.15, 1.02], [0.42, 1.39], [-0.5, 1.37]],
    wind: [[0.47, 1.43], [1.23, 1.0]], rear: [[-1.58, 1.07], [-0.52, 1.41]],
    wheelR: 0.37, wf: 1.5, wr: -1.5, head: [2.38, 0.74], tail: [-2.42, 0.85],
  },
  mid: {
    pts: [[-2.25, 0.3], [-2.32, 0.78], [-2.1, 0.94], [-1.0, 1.0], [-0.35, 1.16], [0.45, 1.12], [1.45, 0.66], [2.3, 0.46], [2.38, 0.34], [2.3, 0.28]],
    win: [[-0.75, 0.9], [1.15, 0.78], [0.45, 1.08], [-0.35, 1.12]],
    wind: [[0.47, 1.1], [1.43, 0.67]], rear: [[-0.98, 1.0], [-0.37, 1.14]],
    wheelR: 0.37, wf: 1.5, wr: -1.45, head: [2.28, 0.47], tail: [-2.3, 0.8],
  },
  jeep: {
    pts: [[-2.15, 0.55], [-2.2, 1.25], [-2.1, 1.38], [-0.9, 1.38], [-0.75, 1.95], [0.35, 1.97], [0.55, 1.42], [2.05, 1.32], [2.2, 1.0], [2.15, 0.55]],
    win: [[-0.7, 1.45], [0.5, 1.45], [0.33, 1.9], [-0.7, 1.9]],
    wind: [[0.37, 1.96], [0.56, 1.44]], rear: null,
    wheelR: 0.48, wf: 1.4, wr: -1.4, head: [2.15, 1.15], tail: [-2.17, 1.1],
  },
  pickup: {
    pts: [[-2.7, 0.55], [-2.75, 1.2], [-0.75, 1.2], [-0.7, 1.9], [0.55, 1.92], [1.15, 1.35], [2.6, 1.25], [2.72, 0.9], [2.65, 0.55]],
    win: [[-0.6, 1.38], [1.0, 1.38], [0.52, 1.86], [-0.62, 1.86]],
    wind: [[0.57, 1.93], [1.13, 1.37]], rear: null,
    wheelR: 0.45, wf: 1.75, wr: -1.75, head: [2.67, 1.05], tail: [-2.73, 1.0],
  },
};

export const CAR_SPECS = {
  ferrino: { name: 'Ferrino Rosso F8', profile: 'super', color: 0xc8102e, maxSpeed: 82, accel: 21, brake: 32, grip: 9, steer: 0.5, hp: 900, W: 2.0 },
  lambora: { name: 'Lambora Toro V12', profile: 'wedge', color: 0xf5c400, maxSpeed: 88, accel: 22, brake: 34, grip: 9.5, steer: 0.48, hp: 900, W: 2.05 },
  aston: { name: 'Aston Marlin DBX-11', profile: 'gt', color: 0x0f5a44, maxSpeed: 78, accel: 19, brake: 30, grip: 8.5, steer: 0.5, hp: 1000, W: 1.95 },
  tacona: { name: 'Tacona 4x4', profile: 'pickup', color: 0xd9dde2, maxSpeed: 54, accel: 12, brake: 24, grip: 7, steer: 0.55, hp: 1500, W: 2.0 },
  sedan: { name: 'Sedán Caribe', profile: 'sedan', color: null, maxSpeed: 50, accel: 11, brake: 24, grip: 7.5, steer: 0.55, hp: 800, W: 1.85 },
  taxi: { name: 'Taxi Turístico', profile: 'sedan', color: 0xf2c200, maxSpeed: 50, accel: 11, brake: 24, grip: 7.5, steer: 0.55, hp: 800, W: 1.85, taxi: true },
  police: { name: 'Patrulla', profile: 'sedan', color: 0xf4f6f8, maxSpeed: 86, accel: 21, brake: 34, grip: 9.5, steer: 0.55, hp: 1200, W: 1.9, police: true },
  policeSuv: { name: 'Patrulla SWAT', profile: 'suv', color: 0x15181d, maxSpeed: 78, accel: 20, brake: 32, grip: 9, steer: 0.55, hp: 2200, W: 2.05, police: true },
  veloce: { name: 'Bugatta Veloce', profile: 'hyper', color: 0x14306b, maxSpeed: 105, accel: 26, brake: 40, grip: 10.5, steer: 0.46, hp: 950, W: 2.08 },
  porsa: { name: 'Porsa Carrera 9T', profile: 'coupe', color: 0xbfc3c7, maxSpeed: 87, accel: 24, brake: 38, grip: 10.5, steer: 0.53, hp: 900, W: 1.9 },
  mustango: { name: 'Mustango GT500', profile: 'muscle', color: 0x1f6fd1, maxSpeed: 81, accel: 21, brake: 30, grip: 7.6, steer: 0.5, hp: 1150, W: 1.98 },
  rango: { name: 'Rango Royal', profile: 'suv', color: 0x222428, maxSpeed: 62, accel: 15, brake: 26, grip: 7.5, steer: 0.52, hp: 1700, W: 2.05 },
  volta: { name: 'Volta Model E (eléctrico)', profile: 'fastback', color: 0xeef0f2, maxSpeed: 74, accel: 28, brake: 34, grip: 9, steer: 0.52, hp: 950, W: 1.98, ev: true },
  mclara: { name: 'McLara 720X', profile: 'mid', color: 0xff7a00, maxSpeed: 96, accel: 25, brake: 40, grip: 10.5, steer: 0.48, hp: 900, W: 2.02 },
  supremo: { name: 'Toyoto Supremo MK5', profile: 'coupe', color: 0xff6a00, maxSpeed: 84, accel: 24, brake: 36, grip: 10, steer: 0.54, hp: 950, W: 1.9 },
  demonio: { name: 'Dodger Demonio 170', profile: 'muscle', color: 0x101114, maxSpeed: 92, accel: 26, brake: 32, grip: 7.8, steer: 0.5, hp: 1250, W: 2.0 },
  claseg: { name: 'Mercedez Clase G 63', profile: 'suv', color: 0x0d0f12, maxSpeed: 68, accel: 17, brake: 28, grip: 8, steer: 0.52, hp: 2000, W: 2.05 },
  rimac: { name: 'Nevera Eléctrico 2000 CV', profile: 'hyper', color: 0x5f8fa8, maxSpeed: 112, accel: 32, brake: 42, grip: 11, steer: 0.47, hp: 950, W: 2.06, ev: true },
  moto: { name: 'Moto Yamaja R6', bike: true, color: 0x1a3fbf, maxSpeed: 80, accel: 26, brake: 30, grip: 8.5, steer: 0.62, hp: 450, W: 0.9, L: 2.1, wheelR: 0.32 },
  jeep: { name: 'Jeep Militar Coyote', profile: 'jeep', color: 0x4b5320, maxSpeed: 64, accel: 16, brake: 28, grip: 8.2, steer: 0.55, hp: 2600, W: 2.1, military: true },
  tanque: { name: 'Tanque Rinoceronte', tank: true, color: 0x4b5320, maxSpeed: 24, accel: 8, brake: 22, grip: 16, steer: 0.9, hp: 9000, W: 3.6, L: 7.4, wheelR: 0.42 },
  plane: { name: 'Avioneta Cessa 172', plane: true, hp: 700, thrust: 9.5, cd: 0.0035, stall: 20, maxSpeed: 60, roll: 1.9, pitchR: 1.0, turn: 1.0, cam: 15 },
  acro: { name: 'Avioneta Acrobática Xtra 300', plane: true, style: 'acro', color: 0xd62828, hp: 650, thrust: 16, cd: 0.0032, stall: 22, maxSpeed: 75, roll: 3.4, pitchR: 1.6, turn: 1.35, cam: 13 },
  caza: { name: 'Caza Halcón F-X', plane: true, style: 'fighter', military: true, color: 0x6b7480, hp: 2400, thrust: 46, cd: 0.0017, stall: 34, maxSpeed: 170, roll: 3.3, pitchR: 1.55, turn: 1.45, cam: 21 },
  airliner: { name: 'Avión de Pasajeros Aerocaribe 300', plane: true, style: 'airliner', color: 0xf6f7f9, hp: 3200, thrust: 22, cd: 0.0019, stall: 40, maxSpeed: 112, roll: 0.95, pitchR: 0.55, turn: 0.62, cam: 38 },
  twin: { name: 'Bimotor Isleño 40', plane: true, style: 'twin', color: 0xf2f2f2, hp: 1100, thrust: 14, cd: 0.003, stall: 24, maxSpeed: 78, roll: 1.7, pitchR: 0.95, turn: 0.95, cam: 18 },
  jet: { name: 'Jet Privado Learo 45', plane: true, style: 'jet', color: 0xf4f4f4, hp: 1400, thrust: 30, cd: 0.0021, stall: 38, maxSpeed: 120, roll: 1.5, pitchR: 0.8, turn: 0.85, cam: 22 },
  lancha: { name: 'Lancha Caribe 32', boat: true, color: 0xffffff, maxSpeed: 38, accel: 9, brake: 10, grip: 2.2, steer: 0.9, hp: 900, L: 7.2, W: 2.6, draft: 0.25 },
  cigarro: { name: 'Lancha Rápida Cigarrette 42', boat: true, color: 0xd62828, maxSpeed: 52, accel: 12, brake: 10, grip: 2.4, steer: 0.8, hp: 1200, L: 10, W: 2.6, draft: 0.2, sport: true },
  yate: { name: 'Yate de Lujo Bávaro 60', boat: true, yacht: true, color: 0xffffff, maxSpeed: 24, accel: 3.6, brake: 4, grip: 1.6, steer: 0.42, hp: 4000, L: 18, W: 5, draft: 0.5 },
  jetski: { name: 'Moto Acuática', boat: true, color: 0xff3b30, maxSpeed: 31, accel: 13, brake: 12, grip: 3.2, steer: 1.35, hp: 400, L: 3.2, W: 1.2, draft: 0.12 },
};
for (const k in CAR_SPECS) {
  const s = CAR_SPECS[k];
  if (s.plane || s.boat || s.tank || s.bike) continue;
  const p = PROFILES[s.profile];
  const xs = p.pts.map((q) => q[0]);
  s.L = Math.max(...xs) - Math.min(...xs);
  s.wheelR = p.wheelR;
}
const SEDAN_COLORS = [0x2b3a55, 0x8a1c1c, 0xdedede, 0x1d1d1d, 0x5b6b73, 0x2f5d3a, 0x9c7a3c, 0x3a6ea5];

const geoCache = new Map();
function carGeometries(profileKey, W) {
  const ck = profileKey + W;
  if (geoCache.has(ck)) return geoCache.get(ck);
  const p = PROFILES[profileKey];
  // carrocería: perfil lateral suavizado, extruido y redondeado
  const s = new THREE.Shape();
  s.moveTo(p.pts[0][0], p.pts[0][1]);
  s.splineThru(p.pts.slice(1).map((q) => new THREE.Vector2(q[0], q[1])));
  const by = p.pts[p.pts.length - 1][1];
  const ar = p.wheelR + 0.2;
  s.lineTo(p.wf + ar, by);
  s.absarc(p.wf, by, ar, 0, Math.PI, false);
  s.lineTo(p.wr + ar, by);
  s.absarc(p.wr, by, ar, 0, Math.PI, false);
  s.closePath();
  const bev = 0.13;
  const depth = W - bev * 2;
  let body = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: bev, bevelSize: 0.09, bevelSegments: 4, curveSegments: 8 });
  body.translate(0, 0, -depth / 2);
  body.rotateY(-Math.PI / 2);
  const xsP = p.pts.map((q) => q[0]);
  const front = Math.max(...xsP), rear = Math.min(...xsP);
  const belt = Math.min(...p.win.map((q) => q[1])) - 0.05;
  // forma: techo más estrecho, punta y cola redondeadas vistas desde arriba
  const shapeF = (y, z) => {
    let f = 1;
    if (y > belt) f -= Math.min(0.2, (y - belt) * 0.38);
    const e = z > 0 ? z - (front - 0.75) : (rear + 0.75) - z;
    if (e > 0) f -= Math.pow(Math.min(1, e / 0.75), 2) * 0.14;
    if (y < 0.55) f -= (0.55 - y) * 0.06;
    return f;
  };
  const deform = (geo) => {
    const a = geo.attributes.position;
    for (let i = 0; i < a.count; i++) a.setX(i, a.getX(i) * shapeF(a.getY(i), a.getZ(i)));
    return geo;
  };
  deform(body);
  body.deleteAttribute('normal');
  body = toCreasedNormals(body, 0.6);
  // guardabarros abultados: un labio redondeado del color de la carrocería alrededor de cada rueda
  {
    const flares = [];
    for (const wz of [p.wf, p.wr]) for (const sx of [-1, 1]) {
      const g = new THREE.TorusGeometry(ar + 0.015, 0.075, 6, 18, Math.PI);
      g.scale(1, 1, 0.75); g.rotateY(Math.PI / 2);
      g.translate(sx * (W / 2 - 0.03), by, wz);
      flares.push(deform(g.toNonIndexed()));
    }
    const fl = mergeGeometries(flares);
    for (const name of Object.keys(fl.attributes)) if (!body.attributes[name]) fl.deleteAttribute(name);
    for (const name of Object.keys(body.attributes)) if (!fl.attributes[name]) body.deleteAttribute(name);
    body = mergeGeometries([body, fl]);
  }

  // vidrios
  const ws = new THREE.Shape();
  ws.moveTo(p.win[0][0], p.win[0][1]);
  for (let i = 1; i < p.win.length; i++) ws.lineTo(p.win[i][0], p.win[i][1]);
  ws.closePath();
  const side = new THREE.ExtrudeGeometry(ws, { depth: W + 0.02, bevelEnabled: false });
  side.translate(0, 0, -(W + 0.02) / 2);
  side.rotateY(-Math.PI / 2);
  deform(side);
  const parts = [side];
  const slab = (a, b) => {
    const dz = b[0] - a[0], dy = b[1] - a[1];
    const len = Math.hypot(dz, dy);
    const g = new THREE.BoxGeometry(W - 0.28, 0.03, len).toNonIndexed();
    const m = new THREE.Matrix4().makeRotationX(-Math.atan2(dy, dz));
    const nY = dz / len, nZ = -dy / len;
    m.setPosition(0, (a[1] + b[1]) / 2 + nY * 0.1, (a[0] + b[0]) / 2 + nZ * 0.1);
    g.applyMatrix4(m);
    return deform(g);
  };
  parts.push(slab(p.wind[0], p.wind[1]));
  if (p.rear) parts.push(slab(p.rear[0], p.rear[1]));
  const glass = mergeGeometries(parts.map((g) => (g.index ? g.toNonIndexed() : g)));
  glass.computeVertexNormals();

  // luces
  const lg = (z, y, w = 0.42) => {
    const k = shapeF(y, z), ox = (W / 2 - 0.36) * k, sgz = z > 0 ? 1 : -1;
    const a = new THREE.BoxGeometry(w, 0.11, 0.14).toNonIndexed(); a.rotateY(-sgz * 0.35); a.translate(ox, y, z - sgz * 0.02);
    const b = new THREE.BoxGeometry(w, 0.11, 0.14).toNonIndexed(); b.rotateY(sgz * 0.35); b.translate(-ox, y, z - sgz * 0.02);
    return mergeGeometries([a, b]);
  };
  const heads = lg(p.head[0], p.head[1]);
  const tails = lg(p.tail[0], p.tail[1]);

  // rueda: neumático con perfil, rin de 5 rayos
  const R = p.wheelR;
  const tire = new THREE.LatheGeometry([[R * 0.66, -0.15], [R * 0.93, -0.16], [R * 0.99, -0.13], [R, -0.08], [R, 0.08], [R * 0.99, 0.13], [R * 0.93, 0.16], [R * 0.66, 0.15]].map(([a, b]) => new THREE.Vector2(a, b)), 26).rotateZ(Math.PI / 2);
  const barrel = new THREE.CylinderGeometry(R * 0.66, R * 0.66, 0.28, 20, 1, true).rotateZ(Math.PI / 2);
  const rimParts = [];
  for (const sx of [-1, 1]) {
    const lip = new THREE.TorusGeometry(R * 0.64, 0.025, 6, 22).rotateY(Math.PI / 2); lip.translate(sx * 0.135, 0, 0); rimParts.push(lip);
    const hub = new THREE.CylinderGeometry(R * 0.14, R * 0.16, 0.06, 10).rotateZ(Math.PI / 2); hub.translate(sx * 0.12, 0, 0); rimParts.push(hub);
    // estilo del rin según el carro: deportivo = 5 rayos dobles, todoterreno = 6 gruesos, resto = 7 rayos
    const offroad = ['suv', 'jeep', 'pickup'].includes(profileKey), sportyR = ['super', 'wedge', 'gt', 'hyper', 'mid', 'coupe'].includes(profileKey);
    const nSp = offroad ? 6 : sportyR ? 5 : 7;
    for (let k = 0; k < nSp; k++) {
      const offs = sportyR ? [-0.11, 0.11] : [0];
      for (const o of offs) {
        const sp = new THREE.BoxGeometry(0.045, R * 0.56, offroad ? 0.11 : sportyR ? 0.045 : 0.06); sp.translate(0, R * 0.36, 0); sp.rotateY(sx * 0.18); sp.rotateX(k * Math.PI * 2 / nSp + o); sp.translate(sx * 0.115, 0, 0); rimParts.push(sp);
      }
    }
    // tuercas
    for (let k = 0; k < 5; k++) { const n = new THREE.CylinderGeometry(0.014, 0.014, 0.03, 6).rotateZ(Math.PI / 2); n.translate(sx * 0.15, Math.cos(k * 1.2566) * R * 0.09, Math.sin(k * 1.2566) * R * 0.09); rimParts.push(n); }
  }
  const tireG = mergeGeometries([tire.toNonIndexed(), barrel.toNonIndexed()]);
  const rimG = mergeGeometries(rimParts.map((g) => g.toNonIndexed()));
  const wheel = mergeGeometries([tireG, rimG], true);
  const disc = new THREE.CylinderGeometry(R * 0.52, R * 0.52, 0.04, 18).rotateZ(Math.PI / 2);
  const caliper = new THREE.BoxGeometry(0.1, R * 0.42, R * 0.3); caliper.translate(0, R * 0.36, R * 0.2);
  // molduras negras (parrilla, faldones, parachoques, alerón) y placas: una sola malla cada una
  const sporty = ['super', 'wedge', 'gt', 'hyper', 'coupe', 'muscle'].includes(profileKey);
  const bx = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z).toNonIndexed();
  const by0 = p.pts[0][1];
  const trimParts = [bx(W * (sporty ? 0.62 : 0.5), sporty ? 0.16 : 0.24, 0.1, 0, by + (sporty ? 0.12 : 0.3), front - 0.02), bx(W * 0.82, 0.16, 0.18, 0, by0 + 0.08, rear + 0.04)];
  if (sporty) trimParts.push(bx(W * 0.8, 0.04, 0.3, 0, by - 0.02, front - 0.12), bx(W * 0.7, 0.08, 0.35, 0, by, rear + 0.2));
  if (profileKey === 'wedge' || profileKey === 'super' || profileKey === 'hyper') trimParts.push(bx(W - 0.2, 0.05, 0.35, 0, 1.02, -2.1));
  if (profileKey === 'muscle') trimParts.push(bx(W - 0.3, 0.04, 0.22, 0, 1.1, rear + 0.2));
  // tomas de aire laterales en los superdeportivos con motor central
  if (['super', 'wedge', 'hyper', 'mid'].includes(profileKey)) for (const sx of [-1, 1]) {
    const z = p.wr + ar + 0.42, y = by + 0.36;
    trimParts.push(bx(0.05, 0.26, 0.6, sx * ((W / 2) * shapeF(y, z) + 0.004), y, z));
    for (let k = 0; k < 3; k++) trimParts.push(bx(0.06, 0.02, 0.6, sx * ((W / 2) * shapeF(y, z) + 0.01), y - 0.08 + k * 0.08, z));
  }
  // capó con toma de aire en los muscle
  if (profileKey === 'muscle') trimParts.push(bx(0.5, 0.06, 0.6, 0, 1.0, 1.3));
  const skL = p.wf - p.wr - ar * 2 - 0.1;
  for (const sx of [-1, 1]) trimParts.push(bx(0.05, 0.12, skL, sx * ((W / 2) * shapeF(by + 0.06, 0) + 0.005), by + 0.06, (p.wf + p.wr) / 2));
  // parrilla en rejilla, faros antiniebla y difusor trasero
  const gy = by + (sporty ? 0.12 : 0.3), gw = W * (sporty ? 0.62 : 0.5);
  for (let i = -3; i <= 3; i++) trimParts.push(bx(0.025, sporty ? 0.14 : 0.22, 0.04, i * gw / 7, gy, front + 0.04));
  for (let j = -1; j <= 1; j++) trimParts.push(bx(gw, 0.02, 0.04, 0, gy + j * (sporty ? 0.05 : 0.07), front + 0.045));
  for (const s2 of [-1, 1]) trimParts.push(bx(0.24, 0.1, 0.06, s2 * W * 0.33 * shapeF(by0 + 0.2, front - 0.1), by0 + 0.2, front - 0.08));
  for (let i = -2; i <= 2; i++) trimParts.push(bx(0.025, 0.14, 0.32, i * W * 0.13, by0 + 0.05, rear + 0.2));
  const trim = mergeGeometries(trimParts);
  const plates = mergeGeometries([bx(0.46, 0.12, 0.02, 0, by + 0.3, front + 0.03), bx(0.46, 0.12, 0.02, 0, by + 0.38, rear - 0.03)]);
  // interior: asientos, tablero y volante (se ve por los vidrios)
  const winTop = Math.max(...p.win.map((q) => q[1]));
  const seatY = by + 0.08, sx = W * 0.22;
  const intParts = [];
  const zSeat = (p.win[0][0] + p.win[2][0]) / 2 - 0.1;
  for (const s2 of [-1, 1]) {
    intParts.push(bx(0.5, 0.18, 0.55, s2 * sx, seatY + 0.2, zSeat), bx(0.5, 0.62, 0.14, s2 * sx, seatY + 0.5, zSeat - 0.3));
  }
  if (!sporty && p.win[0][0] < -1.0) intParts.push(bx(W * 0.72, 0.5, 0.14, 0, seatY + 0.45, p.win[0][0] + 0.45), bx(W * 0.72, 0.16, 0.5, 0, seatY + 0.2, p.win[0][0] + 0.7));
  const dashZ = p.wind[1][0] - 0.25;
  intParts.push(bx(W * 0.8, 0.22, 0.45, 0, belt - 0.12, dashZ));
  const wheelG = new THREE.TorusGeometry(0.17, 0.025, 6, 16).rotateX(-0.45).translate(sx, belt - 0.05, dashZ - 0.32).toNonIndexed();
  const interior = mergeGeometries(intParts.concat([wheelG]));
  // líneas de puertas y manijas
  const seamParts = [], doorsF = p.wf - ar - 0.15, doorsR = p.wr + ar + 0.15;
  const cuts = sporty ? [doorsF, (doorsF + doorsR) / 2 - 0.35] : [doorsF, (doorsF + doorsR) / 2, doorsR + 0.1];
  for (const z of cuts) for (const s2 of [-1, 1]) for (let y = by + 0.12; y < belt - 0.02; y += 0.12) {
    seamParts.push(bx(0.012, 0.125, 0.018, s2 * ((W / 2) * shapeF(y + 0.06, z) + 0.004), y + 0.06, z));
  }
  const handles = [];
  for (let i = 0; i < cuts.length - 1; i++) for (const s2 of [-1, 1]) {
    const z = cuts[i] - 0.28, y = belt - 0.14;
    handles.push(bx(0.025, 0.035, 0.18, s2 * ((W / 2) * shapeF(y, z) + 0.012), y, z));
  }
  const seams = mergeGeometries(seamParts);
  const handleG = mergeGeometries(handles);
  // luces diurnas LED (franja fina sobre el faro)
  const drlParts = [];
  for (const s2 of [-1, 1]) {
    const z = p.head[0] - 0.03, y = p.head[1] + 0.085, k = shapeF(y, z);
    const g2 = new THREE.BoxGeometry(0.46, 0.022, 0.05).toNonIndexed(); g2.rotateY(-s2 * 0.35); g2.translate(s2 * (W / 2 - 0.38) * k, y, z); drlParts.push(g2);
  }
  const drl = mergeGeometries(drlParts);
  const r = { body, glass, heads, tails, wheel, disc, caliper, shapeF, front, rear, by, ar, trim, plates, sporty, interior, seams, handleG, drl, belt, winTop, sx, zSeat };
  geoCache.set(ck, r);
  return r;
}

// Tanque: casco, orugas con ruedas, torreta que gira y cañón largo
const tankCache = {};
const ni = (g) => (g.index ? g.toNonIndexed() : g);
const mergeNI = (arr) => mergeGeometries(arr.map(ni));
export function makeTankModel(spec, colorOverride) {
  const color = colorOverride ?? spec.color;
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  if (!tankCache.hull) {
    const hs = new THREE.Shape();
    hs.moveTo(-3.6, 0.55); hs.lineTo(-3.75, 1.15); hs.lineTo(-3.3, 1.6); hs.lineTo(2.6, 1.62); hs.lineTo(3.75, 1.05); hs.lineTo(3.3, 0.55); hs.closePath();
    const hull = new THREE.ExtrudeGeometry(hs, { depth: 2.5, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 1 });
    hull.translate(0, 0, -1.25); hull.rotateY(-Math.PI / 2);
    const fender = new THREE.BoxGeometry(3.6, 0.08, 7.3).translate(0, 1.32, 0);
    // torreta: forma angulosa
    const ts = new THREE.Shape();
    ts.moveTo(-1.9, -1.2); ts.lineTo(1.0, -1.35); ts.lineTo(2.0, -0.6); ts.lineTo(2.0, 0.6); ts.lineTo(1.0, 1.35); ts.lineTo(-1.9, 1.2); ts.closePath();
    const tur = new THREE.ExtrudeGeometry(ts, { depth: 0.85, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 1 });
    tur.rotateX(-Math.PI / 2); tur.rotateY(-Math.PI / 2);
    const hatch = new THREE.CylinderGeometry(0.42, 0.45, 0.22, 14).translate(-0.4, 1.0, -0.5);
    const mg = new THREE.CylinderGeometry(0.05, 0.05, 1.1, 6).rotateX(Math.PI / 2).translate(-0.4, 1.3, 0.1);
    const basket = new THREE.BoxGeometry(2.0, 0.4, 0.9).translate(0, 0.45, -2.2);
    const turret = mergeNI([tur, hatch, basket]);
    const barrel = mergeNI([
      new THREE.CylinderGeometry(0.11, 0.13, 4.8, 12).rotateX(Math.PI / 2).translate(0, 0, 2.4),
      new THREE.CylinderGeometry(0.2, 0.2, 0.7, 12).rotateX(Math.PI / 2).translate(0, 0, 2.9),
      new THREE.CylinderGeometry(0.16, 0.14, 0.4, 12).rotateX(Math.PI / 2).translate(0, 0, 4.85),
      new THREE.BoxGeometry(0.7, 0.55, 0.6).translate(0, 0, 0.1),
    ]);
    // oruga: banda con extremos redondeados
    const tsh = new THREE.Shape();
    tsh.moveTo(-3.2, 0.12); tsh.lineTo(3.2, 0.12); tsh.absarc(3.2, 0.62, 0.5, -Math.PI / 2, Math.PI / 2, false); tsh.lineTo(-3.2, 1.12); tsh.absarc(-3.2, 0.62, 0.5, Math.PI / 2, Math.PI * 1.5, false);
    const track = new THREE.ExtrudeGeometry(tsh, { depth: 0.62, bevelEnabled: false, curveSegments: 8 });
    track.translate(0, 0, -0.31); track.rotateY(-Math.PI / 2);
    const wheels = [];
    for (let i = 0; i < 7; i++) wheels.push(new THREE.CylinderGeometry(0.36, 0.36, 0.66, 12).rotateZ(Math.PI / 2).translate(0, 0.5, -2.7 + i * 0.9));
    tankCache.hull = mergeNI([hull, fender]);
    tankCache.turret = turret; tankCache.barrel = barrel; tankCache.track = ni(track); tankCache.mg = mg;
    tankCache.wheels = mergeNI(wheels);
  }
  const paint = new THREE.MeshStandardMaterial({ color, roughness: 0.82, metalness: 0.25, map: camoTex() });
  const hull = new THREE.Mesh(tankCache.hull, paint); hull.castShadow = hull.receiveShadow = true; body.add(hull);
  const trackMat = stdMat(0x1c1c1a, { roughness: 0.95 }), wheelMat = stdMat(0x2b2f25, { roughness: 0.8, metalness: 0.3 });
  for (const sx of [-1, 1]) {
    const tr = new THREE.Mesh(tankCache.track, trackMat); tr.position.x = sx * 1.48; tr.castShadow = true; body.add(tr);
    const wh = new THREE.Mesh(tankCache.wheels, wheelMat); wh.position.x = sx * 1.5; body.add(wh);
  }
  const turret = new THREE.Group(); turret.position.set(0, 1.62, -0.3); body.add(turret);
  const tm = new THREE.Mesh(tankCache.turret, paint); tm.castShadow = true; turret.add(tm);
  turret.add(new THREE.Mesh(tankCache.mg, trimMat));
  const barrel = new THREE.Group(); barrel.position.set(0, 0.45, 1.6); turret.add(barrel);
  const bm = new THREE.Mesh(tankCache.barrel, paint); bm.castShadow = true; barrel.add(bm);
  const heads = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.14, 0.08), headMat); heads.position.set(1.2, 1.25, 3.62); body.add(heads);
  const h2 = heads.clone(); h2.position.x = -1.2; body.add(h2);
  contactShadow(root, spec.W * 1.6, spec.L * 1.3);
  return { root, body, bodyMesh: hull, wheels: [], color, tails: null, turret, barrel };
}
let _camo = null;
function camoTex() {
  if (_camo) return _camo;
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#ffffff'; x.fillRect(0, 0, 256, 256);
  const cols = ['#c9c5a8', '#8f8a6a', '#6d6a52', '#e0dcc2'];
  for (let i = 0; i < 70; i++) {
    x.fillStyle = cols[i % 4]; x.beginPath();
    const cx = Math.random() * 256, cy = Math.random() * 256, r = 10 + Math.random() * 26;
    for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2, rr = r * (0.6 + Math.random() * 0.6); x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); }
    x.fill();
  }
  _camo = new THREE.CanvasTexture(c); _camo.wrapS = _camo.wrapT = THREE.RepeatWrapping; _camo.colorSpace = THREE.SRGBColorSpace; _camo.repeat.set(0.25, 0.25);
  return _camo;
}

export function makeCarModel(spec, colorOverride) {
  if (spec.tank) return makeTankModel(spec, colorOverride);
  if (spec.bike) return makeBikeModel(spec, colorOverride);
  const p = PROFILES[spec.profile];
  const W = spec.W;
  const g = carGeometries(spec.profile, W);
  const color = colorOverride ?? spec.color ?? pick(SEDAN_COLORS);
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const bodyMesh = new THREE.Mesh(g.body, spec.military ? stdMat(color, { roughness: 0.85, metalness: 0.1 }) : paintMat(color));
  bodyMesh.castShadow = true; bodyMesh.receiveShadow = true;
  body.add(bodyMesh);
  const glass = new THREE.Mesh(g.glass, glassMat);
  body.add(glass);
  body.add(new THREE.Mesh(g.heads, headMat));
  const tails = new THREE.Mesh(g.tails, tailMat); body.add(tails);
  const sporty = g.sporty;
  body.add(new THREE.Mesh(g.trim, trimMat), new THREE.Mesh(g.plates, plateMat));
  body.add(new THREE.Mesh(g.interior, interiorMat), new THREE.Mesh(g.handleG, chromeMat), new THREE.Mesh(g.drl, drlMat));
  // conductor (solo cabeza, torso y brazos: una malla)
  const driver = new THREE.Mesh(spec.police ? driverGeo(0x24447a, pick(SKINS), 0x0f1a2b) : driverGeo(pick(SHIRTS), pick(SKINS)), humanMat);
  driver.position.set(g.sx, g.by + 0.32, g.zSeat - 0.05); driver.visible = false; body.add(driver);
  const topY = Math.max(...p.pts.map((q) => q[1]));
  if (spec.police) {
    const suv = spec.profile === 'suv';
    // barra de luces: base negra, lentes rojo/azul y luces blancas al centro
    const bar = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.07, 0.34), trimMat); bar.add(base);
    for (let i = 0; i < 3; i++) {
      const r = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.12, 0.3), sirenRed); r.position.set(0.22 + i * 0.2, 0.08, 0); bar.add(r);
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.12, 0.3), sirenBlue); b.position.set(-0.22 - i * 0.2, 0.08, 0); bar.add(b);
    }
    const mid = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.1, 0.28), stdMat(0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.25 })); mid.position.y = 0.07; bar.add(mid);
    bar.position.set(0, topY + 0.06, -0.2); body.add(bar);
    // letrero lateral POLICÍA con escudo
    const dec = policeDecal(suv);
    const sy = suv ? 1.0 : 0.78, sw = W / 2 * (g.shapeF ? g.shapeF(sy, 0) : 1) + 0.025;
    for (const sx of [-1, 1]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 0.42), dec); m.position.set(sx * sw, sy, 0.05); m.rotation.y = sx * Math.PI / 2; body.add(m);
    }
    // defensa delantera (push bar) y antena
    const pb = new THREE.Group();
    for (const sx of [-0.35, 0.35]) { const v = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.55, 0.07), trimMat); v.position.set(sx, 0, 0); pb.add(v); }
    const hb = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.07, 0.07), trimMat); hb.position.y = 0.18; pb.add(hb);
    const hb2 = hb.clone(); hb2.position.y = -0.12; pb.add(hb2);
    pb.position.set(0, p.pts[0][1] + 0.45, g.front + 0.12); body.add(pb);
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.7), trimMat); ant.position.set(0.4, topY + 0.35, -1.0); body.add(ant);
  }
  if (spec.taxi) {
    const sign = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.22, 0.3), stdMat(0xffffff, { emissive: 0xffe9a0, emissiveIntensity: 0.4 }));
    sign.position.set(0, topY + 0.12, -0.2); body.add(sign);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, 0.12, 3.6), stdMat(0x111111));
    stripe.position.set(0, 0.8, 0); body.add(stripe);
  }
  if (spec.military) {
    // jeep militar: barras, rueda de repuesto y caja trasera de lona
    const olive = stdMat(0x3b4423, { roughness: 0.9 });
    const canv = new THREE.Mesh(new THREE.BoxGeometry(W - 0.2, 0.62, 1.25), olive); canv.position.set(0, 1.72, -1.45); canv.castShadow = true; body.add(canv);
    const spare = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.24, 18).rotateX(Math.PI / 2), tireMat); spare.position.set(0, 1.1, g.rear - 0.15); body.add(spare);
    const bumper = new THREE.Mesh(new THREE.BoxGeometry(W + 0.1, 0.2, 0.22), trimMat); bumper.position.set(0, 0.62, g.front + 0.05); body.add(bumper);
    const star = new THREE.Mesh(new THREE.CircleGeometry(0.28, 5), stdMat(0xf2f2f2)); star.position.set(W / 2 + 0.01, 1.0, 0.3); star.rotation.y = Math.PI / 2; body.add(star);
    const star2 = star.clone(); star2.position.x = -W / 2 - 0.01; star2.rotation.y = -Math.PI / 2; body.add(star2);
  }
  if (spec.profile === 'pickup') {
    const bed = new THREE.Mesh(new THREE.BoxGeometry(W - 0.25, 0.02, 1.8), darkMat);
    bed.position.set(0, 1.215, -1.75); body.add(bed);
    const bars = new THREE.Mesh(new THREE.BoxGeometry(W - 0.1, 0.08, 0.08), darkMat);
    bars.position.set(0, 1.55, -0.85); body.add(bars);
  }
  // detalles: parachoques trasero, escapes y retrovisores
  const rearZ = g.rear;
  const by = p.pts[0][1];
  for (const sx of [-1, 1]) {
    const ex = new THREE.Mesh(exhaustGeo, rimMat); ex.position.set(sx * (W / 2 - 0.55), by + 0.12, rearZ - 0.06); body.add(ex);
    const my = p.wind[1][1] + 0.08, mz = p.wind[1][0] - 0.15;
    const mir = new THREE.Mesh(mirrorGeo, bodyMesh.material); mir.position.set(sx * ((W / 2) * g.shapeF(my, mz) + 0.08), my, mz); body.add(mir);
  }
  const wheels = [];
  const wx = W / 2 - 0.12;
  const rmat = spec.police || spec.military ? rimDark : sporty ? (Math.random() < 0.6 ? rimDark : rimGold) : rimMat;
  for (const [x, z, front] of [[wx, p.wf, true], [-wx, p.wf, true], [wx, p.wr, false], [-wx, p.wr, false]]) {
    const pivot = new THREE.Group(); pivot.position.set(x, p.wheelR, z);
    const spin = new THREE.Mesh(g.wheel, [tireMat, rmat]); spin.castShadow = true;
    pivot.add(spin); root.add(pivot);
    if (sporty || spec.police) {
      const dsc = new THREE.Mesh(g.disc, discMat); dsc.position.x = -Math.sign(x) * 0.02; pivot.add(dsc); const cal = new THREE.Mesh(g.caliper, sporty ? caliperMat : trimMat); cal.position.x = Math.sign(x) * 0.03; if (!front) cal.rotation.x = Math.PI; pivot.add(cal); }
    wheels.push({ pivot, spin, front });
  }
  contactShadow(root, W * 1.75, (g.front - g.rear) * 1.3);
  return { root, body, bodyMesh, wheels, color, tails, driver, glass };
}
// letrero lateral de las patrullas (canvas)
const decals = {};
function policeDecal(suv) {
  if (decals[suv]) return decals[suv];
  const c = document.createElement('canvas'); c.width = 512; c.height = 72;
  const x = c.getContext('2d');
  x.fillStyle = suv ? '#f2f2f2' : '#0b3d91'; x.fillRect(0, 10, 512, 52);
  x.fillStyle = suv ? '#0b3d91' : '#e8eef8'; x.fillRect(0, 6, 512, 4); x.fillRect(0, 62, 512, 4);
  x.fillStyle = '#e0b02a'; x.beginPath(); x.moveTo(40, 14); x.lineTo(70, 14); x.lineTo(70, 40); x.lineTo(55, 58); x.lineTo(40, 40); x.fill();
  x.fillStyle = suv ? '#0b3d91' : '#ffffff'; x.font = 'bold 40px Arial Black, Arial'; x.textBaseline = 'middle'; x.fillText(suv ? 'POLICÍA · SWAT' : 'POLICÍA', 92, 37);
  x.font = 'bold 18px Arial'; x.fillText('911', 440, 37);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return (decals[suv] = new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.35, metalness: 0.1, polygonOffset: true, polygonOffsetFactor: -2, side: THREE.DoubleSide }));
}
// Torso del conductor sentado (geometría con colores por vértice, en caché)
const driverCache = new Map();
export function driverGeo(shirt, skin, cap = null) {
  const k = shirt + '_' + skin + '_' + cap;
  if (driverCache.has(k)) return driverCache.get(k);
  const parts = [
    piece(G_.cyl(0.19, 0.16, 0.5), shirt, 0, 0.25, 0, 1, 1, 0.7),
    piece(G_.sph(0.2), shirt, 0, 0.5, 0, 1.1, 0.4, 0.62),
    piece(G_.sph(0.12), skin, 0, 0.72, 0.01, 0.95, 1.12, 1),
    piece(G_.hair(0.128), 0x1a1a1a, 0, 0.74, -0.005, 1, 1.05, 1.03),
    piece(G_.cap(0.05, 0.32), shirt, 0.2, 0.4, 0.18, 1, 1, 1, -1.1),
    piece(G_.cap(0.05, 0.32), shirt, -0.2, 0.4, 0.18, 1, 1, 1, -1.1),
  ];
  if (cap) parts.push(piece(G_.cyl(0.135, 0.135, 0.07), cap, 0, 0.83, 0), piece(G_.box(), cap, 0, 0.81, 0.12, 0.2, 0.025, 0.13));
  const g = mergeGeometries(parts);
  driverCache.set(k, g);
  return g;
}

// Moto deportiva: carenado, dos ruedas, manubrio y piloto inclinado hacia adelante
export function makeBikeModel(spec, colorOverride) {
  const color = colorOverride ?? spec.color;
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const paint = paintMat(color);
  const R = spec.wheelR;
  // carenado: perfil lateral extruido
  const s = new THREE.Shape();
  s.moveTo(-0.95, 0.62); s.lineTo(-0.55, 0.78); s.lineTo(-0.05, 0.82); s.lineTo(0.35, 0.98); s.lineTo(0.72, 1.08); s.lineTo(0.92, 0.92); s.lineTo(0.88, 0.55); s.lineTo(0.45, 0.38); s.lineTo(-0.2, 0.36); s.lineTo(-0.7, 0.5); s.closePath();
  const fair = new THREE.ExtrudeGeometry(s, { depth: 0.36, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 3 });
  fair.translate(0, 0, -0.18); fair.rotateY(-Math.PI / 2);
  const fm = new THREE.Mesh(fair, paint); fm.castShadow = true; body.add(fm);
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 0.6), interiorMat); seat.position.set(0, 0.84, -0.45); body.add(seat);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.06, 0.08), tailMat); tail.position.set(0, 0.8, -1.0); body.add(tail);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.1, 0.06), headMat); head.position.set(0, 0.92, 0.95); body.add(head);
  const screen = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.2, 0.02), glassMat); screen.position.set(0, 1.12, 0.74); screen.rotation.x = -0.7; body.add(screen);
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.62, 6).rotateZ(Math.PI / 2), trimMat); bar.position.set(0, 1.0, 0.6); body.add(bar);
  const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.75, 6), chromeMat); fork.position.set(0, 0.62, 0.83); fork.rotation.x = 0.4; body.add(fork);
  const engine = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.45), stdMat(0x2a2a2a, { metalness: 0.7, roughness: 0.4 })); engine.position.set(0, 0.42, 0.05); body.add(engine);
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.5, 8).rotateX(Math.PI / 2 - 0.3), chromeMat); pipe.position.set(0.15, 0.55, -0.8); body.add(pipe);
  const tireG = new THREE.TorusGeometry(R * 0.78, R * 0.22, 8, 20).rotateY(Math.PI / 2);
  const rimG = new THREE.CylinderGeometry(R * 0.6, R * 0.6, 0.06, 14).rotateZ(Math.PI / 2);
  const wheels = [];
  for (const [z, front] of [[0.78, true], [-0.72, false]]) {
    const pivot = new THREE.Group(); pivot.position.set(0, R, z);
    const spin = new THREE.Group();
    const t = new THREE.Mesh(tireG, tireMat); t.castShadow = true; spin.add(t);
    spin.add(new THREE.Mesh(rimG, rimMat));
    pivot.add(spin); body.add(pivot); // dentro del cuerpo: se inclinan junto con la moto
    wheels.push({ pivot, spin, front });
  }
  // piloto
  const rider = makeHuman({ shirt: 0x1f9e89, pants: 0xe9dcc0, skin: 0x8d5524, hair: 0x111111, cap: 0xffffff, female: false, shorts: false, shades: true, chain: true, shoe: 0xffffff, noShadow: true });
  rider.torso.rotation.x = 0.6;
  rider.legL.rotation.x = rider.legR.rotation.x = -1.2; rider.kneeL.rotation.x = rider.kneeR.rotation.x = 1.7;
  rider.armL.rotation.x = rider.armR.rotation.x = -1.2; rider.foreL.rotation.x = rider.foreR.rotation.x = -0.2;
  rider.root.position.set(0, -0.12, -0.42); rider.root.visible = false; body.add(rider.root);
  contactShadow(root, 1.1, spec.L * 1.3);
  return { root, body, bodyMesh: fm, wheels, color, tails: tail, rider: rider.root, bike: true };
}

export function makePlaneModel(spec = {}) {
  if (spec.style === 'jet') return makeJetModel(spec);
  if (spec.style === 'fighter') return makeFighterModel(spec);
  if (spec.style === 'airliner') return makeAirlinerModel(spec);
  if (spec.style === 'twin') return makeTwinModel(spec);
  const acro = spec.style === 'acro';
  const root = new THREE.Group();
  const body = new THREE.Group(); body.position.y = 1.25; root.add(body);
  const white = stdMat(0xf4f4f4, { roughness: 0.35, metalness: 0.2 });
  const red = acro ? paintMat(spec.color) : stdMat(0xc8102e, { roughness: 0.4 });
  const dark = stdMat(0x2a2d31, { roughness: 0.5, metalness: 0.3 });
  const len = acro ? 6 : 7;
  // fuselaje con forma (perfil torneado en lugar de un cilindro)
  const prof = [];
  const N = 14;
  for (let i = 0; i <= N; i++) {
    const t = i / N, r = (acro ? 0.62 : 0.72) * Math.pow(Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.95)), 0.6) * (t > 0.55 ? 1 - (t - 0.55) * 1.25 : 1);
    prof.push(new THREE.Vector2(Math.max(0.12, r), -len / 2 + t * len));
  }
  const fusG = new THREE.LatheGeometry(prof.reverse(), 18).rotateX(-Math.PI / 2);
  const fus = new THREE.Mesh(fusG, acro ? red : white); fus.castShadow = true; body.add(fus);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.55, 14).rotateX(Math.PI / 2), acro ? white : dark);
  nose.position.z = len / 2 + 0.2; body.add(nose);
  if (!acro) {
    const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.735, 0.6, 3.2, 18, 1, true).rotateX(Math.PI / 2), red);
    stripe.position.set(0, -0.05, -0.2); stripe.scale.set(1, 0.55, 1); body.add(stripe);
  }
  const cab = new THREE.Mesh(new THREE.SphereGeometry(0.6, 16, 12), glassMat);
  cab.scale.set(acro ? 0.75 : 1, 0.72, acro ? 1.5 : 1.7); cab.position.set(0, acro ? 0.42 : 0.45, acro ? 0.2 : 1.3); body.add(cab);
  // ala con perfil (más gruesa en el centro, punta redondeada)
  const ws = new THREE.Shape(); const span = acro ? 4.2 : 5.5, ch = acro ? 1.5 : 1.6;
  ws.moveTo(-span, -ch / 2 + 0.15); ws.quadraticCurveTo(-span - 0.3, 0, -span, ch / 2); ws.lineTo(span, ch / 2); ws.quadraticCurveTo(span + 0.3, 0, span, -ch / 2 + 0.15); ws.closePath();
  const wingG = new THREE.ExtrudeGeometry(ws, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.05, bevelSegments: 2 }).rotateX(Math.PI / 2);
  const wing = new THREE.Mesh(wingG, acro ? white : white); wing.position.set(0, acro ? -0.35 : 0.85, acro ? 0.6 : 0.9); wing.castShadow = true; body.add(wing);
  for (const sx of [-1, 1]) {
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.16, ch * 0.9), red); tip.position.set(sx * (span - 0.3), wing.position.y - 0.03, wing.position.z); body.add(tip);
    if (!acro) {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.4, 0.12), white);
      strut.position.set(sx * 1.6, 0.2, 0.9); strut.rotation.z = sx * 0.9; body.add(strut);
    } else {
      // franjas de colores en el ala acrobática
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.17, ch * 0.92), red); band.position.set(sx * 2.0, wing.position.y - 0.03, wing.position.z); body.add(band);
    }
  }
  const ht = new THREE.Mesh(new THREE.BoxGeometry(acro ? 3.0 : 3.6, 0.1, 0.95), white); ht.position.set(0, 0.1, -len / 2 + 0.3); body.add(ht);
  const vtS = new THREE.Shape(); vtS.moveTo(0, 0); vtS.lineTo(-1.1, 0); vtS.lineTo(-0.9, 1.45); vtS.lineTo(-0.35, 1.45); vtS.closePath();
  const vt = new THREE.Mesh(new THREE.ExtrudeGeometry(vtS, { depth: 0.08, bevelEnabled: false }).rotateY(-Math.PI / 2).translate(0.04, 0, 0), red);
  vt.position.set(0, 0.1, -len / 2 + 0.9); body.add(vt);
  const prop = new THREE.Group(); prop.position.z = len / 2 + 0.5; body.add(prop);
  const bladeM = stdMat(0x1c1c1c, { roughness: 0.4 });
  for (let k = 0; k < (acro ? 3 : 2); k++) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.1, 0.04).translate(0, 0.55, 0), bladeM); blade.rotation.z = k * Math.PI * 2 / (acro ? 3 : 2); prop.add(blade);
  }
  const disc = new THREE.Mesh(new THREE.CircleGeometry(1.1, 24), new THREE.MeshBasicMaterial({ color: 0x888888, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false }));
  prop.add(disc);
  const wheelG = new THREE.CylinderGeometry(0.27, 0.27, 0.16, 14).rotateZ(Math.PI / 2);
  const gear = acro ? [[0, -len / 2 + 0.2, 0.15], [1.0, 1.2, 0.3], [-1.0, 1.2, 0.3]] : [[0, 2.4, 0.3], [1.1, -0.2, 0.3], [-1.1, -0.2, 0.3]];
  for (const [x, z] of gear) {
    const w = new THREE.Mesh(wheelG, tireMat); w.position.set(x, -1.0, z); body.add(w);
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.6, 0.07), stdMat(0x666666)); leg.position.set(x * 0.8, -0.7, z); body.add(leg);
    if (x !== 0) { const pant = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.5, 4, 8).rotateX(Math.PI / 2), red); pant.position.set(x, -0.95, z); body.add(pant); }
  }
  // luces de navegación (roja izquierda, verde derecha)
  navLights(body, [-span - 0.1, wing.position.y, wing.position.z], [span + 0.1, wing.position.y, wing.position.z], [[-span - 0.1, wing.position.y, wing.position.z - 0.25], [span + 0.1, wing.position.y, wing.position.z - 0.25], [0, 1.25, -len / 2 + 0.2]]);
  return { root, body, prop, bodyMesh: fus };
}

// Jet privado: ala en flecha, cola en T y dos motores atrás
function makeJetModel(spec) {
  const root = new THREE.Group();
  const body = new THREE.Group(); body.position.y = 1.7; root.add(body);
  const white = paintMat(spec.color ?? 0xf4f4f4);
  const navy = stdMat(0x0b2a5b, { roughness: 0.35, metalness: 0.3 });
  const gold = stdMat(0xc9a227, { roughness: 0.3, metalness: 0.8 });
  const dark = stdMat(0x2a2d31, { roughness: 0.5, metalness: 0.4 });
  const L = 14, prof = [], N = 20;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const r = t < 0.18 ? 0.95 * Math.sqrt(t / 0.18) : t > 0.72 ? 0.95 * (1 - (t - 0.72) / 0.28 * 0.78) : 0.95;
    prof.push(new THREE.Vector2(Math.max(0.08, r), L / 2 - t * L));
  }
  const fus = new THREE.Mesh(new THREE.LatheGeometry(prof, 22).rotateX(Math.PI / 2), white); fus.castShadow = true; body.add(fus);
  const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.965, 0.965, L * 0.55, 22, 1, true).rotateX(Math.PI / 2), navy); stripe.scale.set(1, 0.25, 1); stripe.position.set(0, -0.32, -0.6); body.add(stripe);
  const stripe2 = new THREE.Mesh(new THREE.CylinderGeometry(0.97, 0.97, L * 0.55, 22, 1, true).rotateX(Math.PI / 2), gold); stripe2.scale.set(1, 0.06, 1); stripe2.position.set(0, -0.1, -0.6); body.add(stripe2);
  const cock = new THREE.Mesh(new THREE.SphereGeometry(0.75, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), glassMat); cock.scale.set(0.95, 0.5, 1.4); cock.position.set(0, 0.35, L / 2 - 2.0); body.add(cock);
  // ventanillas
  const winG = new THREE.CircleGeometry(0.17, 12);
  for (const sx of [-1, 1]) for (let k = 0; k < 6; k++) {
    const w = new THREE.Mesh(winG, glassMat); w.position.set(sx * 0.955, 0.2, 2.5 - k * 0.9); w.rotation.y = sx * Math.PI / 2; body.add(w);
  }
  // alas en flecha con winglets
  const ws = new THREE.Shape();
  ws.moveTo(0, 1.6); ws.lineTo(6.6, -1.4); ws.lineTo(6.6, -2.3); ws.lineTo(0, -1.3); ws.closePath();
  const wingG = new THREE.ExtrudeGeometry(ws, { depth: 0.14, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 1 }).rotateX(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const w = new THREE.Mesh(wingG, white); w.scale.x = sx; w.position.set(0, -0.55, 0.2); w.castShadow = true; body.add(w);
    const wl = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.0, 0.8), navy); wl.position.set(sx * 6.65, -0.1, -1.7); wl.rotation.z = -sx * 0.25; body.add(wl);
    // motor trasero
    const eng = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.36, 2.4, 16).rotateX(Math.PI / 2), white); eng.position.set(sx * 1.45, 0.35, -3.6); eng.castShadow = true; body.add(eng);
    const intake = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.06, 6, 16), dark); intake.position.set(sx * 1.45, 0.35, -2.4); body.add(intake);
    const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.12, 1.0), white); pylon.position.set(sx * 1.0, 0.35, -3.6); body.add(pylon);
    const exh = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.1, 14).rotateX(Math.PI / 2), dark); exh.position.set(sx * 1.45, 0.35, -4.82); body.add(exh);
  }
  // cola en T
  const vtS = new THREE.Shape(); vtS.moveTo(0, 0); vtS.lineTo(-2.4, 0); vtS.lineTo(-3.2, 2.6); vtS.lineTo(-2.2, 2.6); vtS.closePath();
  const vt = new THREE.Mesh(new THREE.ExtrudeGeometry(vtS, { depth: 0.12, bevelEnabled: false }).rotateY(-Math.PI / 2).translate(0.06, 0, 0), white);
  vt.position.set(0, 0.5, -L / 2 + 3.1); vt.castShadow = true; body.add(vt);
  const vtB = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.5, 1.0), navy); vtB.position.set(0, 2.7, -L / 2 + 0.3); body.add(vtB);
  const ht = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.1, 1.0), white); ht.position.set(0, 3.1, -L / 2 + 0.25); body.add(ht);
  // tren de aterrizaje
  const wheelG = new THREE.CylinderGeometry(0.3, 0.3, 0.2, 14).rotateZ(Math.PI / 2);
  const gear = new THREE.Group(); gear.position.y = -0.5; body.add(gear);
  for (const [x, z] of [[0, 4.6], [1.3, -0.6], [-1.3, -0.6]]) {
    const w = new THREE.Mesh(wheelG, tireMat); w.position.set(x, -0.9, z); gear.add(w);
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.9, 0.1), stdMat(0x777777, { metalness: 0.8 })); leg.position.set(x, -0.45, z); gear.add(leg);
  }
  const navR = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff2020 })); navR.position.set(-6.7, -0.5, -1.8); body.add(navR);
  const navG = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), new THREE.MeshBasicMaterial({ color: 0x20ff40 })); navG.position.set(6.7, -0.5, -1.8); body.add(navG);
  const prop = new THREE.Group(); body.add(prop); // los jets no tienen hélice; grupo vacío para la animación
  const burner = afterburners(body, [[-1.45, 0.35, -4.9], [1.45, 0.35, -4.9]], 0.28);
  navLights(body, [-6.7, -0.1, -1.7], [6.7, -0.1, -1.7], [[-6.7, -0.1, -2.0], [6.7, -0.1, -2.0], [0, 0.9, 0]]);
  return { root, body, prop, bodyMesh: fus, gear, burner, seat: [0, 2.15, 4.4] };
}
// Avión de pasajeros: fuselaje largo, alas en flecha con dos turbinas debajo, cola alta y cientos de ventanillas
function makeAirlinerModel(spec) {
  const root = new THREE.Group();
  const body = new THREE.Group(); body.position.y = 2.9; root.add(body);
  const white = paintMat(spec.color ?? 0xf6f7f9);
  const blue = stdMat(0x0d4f8b, { roughness: 0.35, metalness: 0.3 });
  const teal = stdMat(0x13b5a6, { roughness: 0.35, metalness: 0.3 });
  const grey = stdMat(0xb7bcc2, { roughness: 0.35, metalness: 0.75 });
  const dark = stdMat(0x1c1f23, { roughness: 0.5, metalness: 0.4 });
  const L = 34, R0 = 1.95, prof = [], N = 30;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const r = t < 0.1 ? R0 * Math.pow(t / 0.1, 0.55) : t > 0.76 ? R0 * (1 - Math.pow((t - 0.76) / 0.24, 1.4) * 0.85) : R0;
    prof.push(new THREE.Vector2(Math.max(0.1, r), L / 2 - t * L));
  }
  const fus = new THREE.Mesh(new THREE.LatheGeometry(prof.reverse(), 26).rotateX(Math.PI / 2), white); fus.castShadow = true; body.add(fus);
  // cola levantada (la parte trasera sube un poco)
  // franja del costado y panza
  const band = new THREE.Mesh(new THREE.CylinderGeometry(R0 + 0.02, R0 + 0.02, L * 0.66, 26, 1, true, Math.PI * 0.5 - 0.2, Math.PI + 0.4).rotateX(Math.PI / 2), blue);
  band.scale.set(1, 0.2, 1); band.position.set(0, -0.62, -0.5); body.add(band);
  const band2 = new THREE.Mesh(new THREE.CylinderGeometry(R0 + 0.03, R0 + 0.03, L * 0.66, 26, 1, true).rotateX(Math.PI / 2), teal); band2.scale.set(1, 0.05, 1); band2.position.set(0, -0.2, -0.5); body.add(band2);
  // ventanillas (una sola malla) y puertas
  const wg = [];
  for (const sx of [-1, 1]) {
    for (let k = 0; k < 34; k++) wg.push(new THREE.BoxGeometry(0.05, 0.36, 0.24).translate(sx * (R0 - 0.005), 0.45, 10.5 - k * 0.66));
    for (const z of [11.6, -12.2]) wg.push(new THREE.BoxGeometry(0.04, 1.75, 0.9).translate(sx * (R0 - 0.02), 0.05, z));
  }
  body.add(new THREE.Mesh(mergeGeometries(wg), dark));
  // cabina: parabrisas oscuro
  const ck = new THREE.Mesh(new THREE.SphereGeometry(1.35, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), glassMat); ck.scale.set(1.05, 0.42, 1.2); ck.position.set(0, 0.62, L / 2 - 2.0); body.add(ck);
  // alas en flecha con flaps y winglets
  const ws = new THREE.Shape();
  ws.moveTo(0, 3.6); ws.lineTo(15.5, -3.4); ws.lineTo(15.5, -4.5); ws.lineTo(0, -3.0); ws.closePath();
  const wingG = new THREE.ExtrudeGeometry(ws, { depth: 0.32, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 1 }).rotateX(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const w = new THREE.Mesh(wingG, white); w.scale.x = sx; w.position.set(0, -1.05, 0.6); w.rotation.z = sx * 0.06; w.castShadow = true; body.add(w);
    const wl = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.2, 1.4), teal); wl.position.set(sx * 15.6, 0.0, -3.5); wl.rotation.z = -sx * 0.22; body.add(wl);
    // turbina bajo el ala
    const ex = sx * 5.8, ez = 2.6;
    const nac = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 0.85, 4.2, 22).rotateX(Math.PI / 2), grey); nac.position.set(ex, -1.85, ez); nac.castShadow = true; body.add(nac);
    const lip = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.12, 8, 22), white); lip.position.set(ex, -1.85, ez + 2.1); body.add(lip);
    const fan = new THREE.Mesh(new THREE.CircleGeometry(0.92, 20), dark); fan.position.set(ex, -1.85, ez + 2.0); body.add(fan);
    const spin = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.6, 12).rotateX(Math.PI / 2), grey); spin.position.set(ex, -1.85, ez + 2.1); body.add(spin);
    const pyl = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.9, 3.2), white); pyl.position.set(ex, -1.1, ez - 0.2); body.add(pyl);
    const noz = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.2, 16).rotateX(-Math.PI / 2), dark); noz.position.set(ex, -1.85, ez - 2.6); body.add(noz);
  }
  // cola: deriva alta con el logo y estabilizadores
  const vtS = new THREE.Shape(); vtS.moveTo(0, 0); vtS.lineTo(-6.2, 0); vtS.lineTo(-7.4, 7.2); vtS.lineTo(-5.2, 7.2); vtS.closePath();
  const vt = new THREE.Mesh(new THREE.ExtrudeGeometry(vtS, { depth: 0.3, bevelEnabled: false }).rotateY(-Math.PI / 2).translate(0.15, 0, 0), blue);
  vt.position.set(0, 1.3, -L / 2 + 6.8); vt.castShadow = true; body.add(vt);
  const sun = new THREE.Mesh(new THREE.CircleGeometry(1.0, 20), stdMat(0xffc23a, { emissive: 0x332200 }));
  for (const sx of [-1, 1]) { const m = sun.clone(); m.position.set(sx * 0.17, 5.2, -L / 2 + 2.4); m.rotation.y = sx * Math.PI / 2; body.add(m); }
  const hsS = new THREE.Shape(); hsS.moveTo(0, 1.4); hsS.lineTo(6, -1.2); hsS.lineTo(6, -2.0); hsS.lineTo(0, -1.4); hsS.closePath();
  const hsG = new THREE.ExtrudeGeometry(hsS, { depth: 0.18, bevelEnabled: false }).rotateX(Math.PI / 2);
  for (const sx of [-1, 1]) { const h = new THREE.Mesh(hsG, white); h.scale.x = sx; h.position.set(0, 0.7, -L / 2 + 3.6); body.add(h); }
  // tren de aterrizaje: rueda de nariz y dos boggies de 4 ruedas
  const wheelG = new THREE.CylinderGeometry(0.55, 0.55, 0.38, 16).rotateZ(Math.PI / 2);
  const legM = stdMat(0x8a8f96, { metalness: 0.85, roughness: 0.3 });
  const gear = new THREE.Group(); gear.position.y = -1.2; body.add(gear);
  for (const sx of [-0.25, 0.25]) { const w = new THREE.Mesh(wheelG, tireMat); w.position.set(sx, -1.15, 13); gear.add(w); }
  { const l = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.3, 0.18), legM); l.position.set(0, -0.55, 13); gear.add(l); }
  for (const sx of [-3.2, 3.2]) {
    for (const dz of [-0.65, 0.65]) for (const dx of [-0.35, 0.35]) { const w = new THREE.Mesh(wheelG, tireMat); w.position.set(sx + dx, -1.15, -0.4 + dz); gear.add(w); }
    const l = new THREE.Mesh(new THREE.BoxGeometry(0.25, 1.4, 0.25), legM); l.position.set(sx, -0.5, -0.4); gear.add(l);
  }
  const prop = new THREE.Group(); body.add(prop);
  const burner = afterburners(body, [[-5.8, -1.85, -0.6], [5.8, -1.85, -0.6]], 0.45);
  navLights(body, [-15.6, -0.7, -3.6], [15.6, -0.7, -3.6], [[-15.6, -0.7, -4.2], [15.6, -0.7, -4.2], [0, 2.0, 2], [0, -2.0, -2]]);
  return { root, body, prop, bodyMesh: fus, gear, burner, seat: [0, 3.8, L / 2 - 2.4] };
}
// Bimotor de ala alta: dos hélices en góndolas, morro chato, tren triciclo
function makeTwinModel(spec) {
  const root = new THREE.Group();
  const body = new THREE.Group(); body.position.y = 1.45; root.add(body);
  const white = paintMat(spec.color ?? 0xf2f2f2);
  const red = stdMat(0xc8102e, { roughness: 0.4 });
  const navy = stdMat(0x0b2a5b, { roughness: 0.4 });
  const dark = stdMat(0x23262a, { roughness: 0.5, metalness: 0.4 });
  const L = 10, prof = [], N = 18;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const r = t < 0.15 ? 0.85 * Math.pow(t / 0.15, 0.5) : t > 0.6 ? 0.85 * (1 - (t - 0.6) / 0.4 * 0.82) : 0.85;
    prof.push(new THREE.Vector2(Math.max(0.08, r), L / 2 - t * L));
  }
  const fus = new THREE.Mesh(new THREE.LatheGeometry(prof.reverse(), 20).rotateX(Math.PI / 2), white); fus.castShadow = true; body.add(fus);
  const st = new THREE.Mesh(new THREE.CylinderGeometry(0.87, 0.87, L * 0.6, 20, 1, true).rotateX(Math.PI / 2), red); st.scale.set(1, 0.12, 1); st.position.set(0, -0.15, -0.2); body.add(st);
  const ck = new THREE.Mesh(new THREE.SphereGeometry(0.7, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), glassMat); ck.scale.set(1.05, 0.55, 1.3); ck.position.set(0, 0.32, 2.9); body.add(ck);
  const wg = []; for (const sx of [-1, 1]) for (let k = 0; k < 4; k++) wg.push(new THREE.BoxGeometry(0.04, 0.32, 0.42).translate(sx * 0.84, 0.25, 1.6 - k * 0.75));
  body.add(new THREE.Mesh(mergeGeometries(wg), dark));
  const wing = new THREE.Mesh(new THREE.BoxGeometry(15, 0.2, 1.7), white); wing.position.set(0, 0.88, 0.9); wing.castShadow = true; body.add(wing);
  for (const sx of [-1, 1]) {
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.22, 1.7), red); tip.position.set(sx * 7.6, 0.88, 0.9); body.add(tip);
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.4, 0.2), white); strut.position.set(sx * 1.9, 0.2, 0.9); strut.rotation.z = sx * 0.85; body.add(strut);
  }
  const props = [];
  const bladeG = new THREE.BoxGeometry(0.12, 2.1, 0.05);
  for (const sx of [-1, 1]) {
    const nac = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.3, 2.6, 14).rotateX(Math.PI / 2), white); nac.position.set(sx * 2.7, 0.7, 1.4); nac.castShadow = true; body.add(nac);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.5, 12).rotateX(Math.PI / 2), red); cone.position.set(sx * 2.7, 0.7, 2.95); body.add(cone);
    const p = new THREE.Group(); p.position.set(sx * 2.7, 0.7, 2.8); body.add(p); props.push(p);
    for (let k = 0; k < 3; k++) { const b = new THREE.Mesh(bladeG, dark); b.rotation.z = k * Math.PI * 2 / 3; p.add(b); }
  }
  const vt = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.8, 1.4), navy); vt.position.set(0, 0.95, -L / 2 + 0.8); vt.rotation.x = -0.25; body.add(vt);
  const ht = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.1, 0.9), white); ht.position.set(0, 0.25, -L / 2 + 0.6); body.add(ht);
  const wheelG = new THREE.CylinderGeometry(0.26, 0.26, 0.16, 12).rotateZ(Math.PI / 2);
  const gear = new THREE.Group(); gear.position.y = -0.5; body.add(gear);
  for (const [x, z] of [[0, 3.6], [1.3, 0.3], [-1.3, 0.3]]) {
    const w = new THREE.Mesh(wheelG, tireMat); w.position.set(x, -0.69, z); gear.add(w);
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.7, 0.08), stdMat(0x777777, { metalness: 0.8 })); leg.position.set(x, -0.3, z); gear.add(leg);
  }
  navLights(body, [-7.8, 0.88, 0.9], [7.8, 0.88, 0.9], [[-7.8, 0.95, 0.5], [7.8, 0.95, 0.5], [0, 1.9, -4.6]]);
  return { root, body, prop: props[0], props, bodyMesh: fus, gear, seat: [0, 1.95, 2.5] };
}
// llama de la postcombustión (se agranda con el acelerador y con Shift)
const burnerMat = new THREE.MeshBasicMaterial({ color: 0xff8a2a, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false });
const burnerCore = new THREE.MeshBasicMaterial({ color: 0x9fd0ff, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false });
function afterburners(body, spots, r) {
  const g = new THREE.Group();
  const flame = new THREE.ConeGeometry(r, 3, 12, 1, true).rotateX(-Math.PI / 2).translate(0, 0, -1.5);
  const core = new THREE.ConeGeometry(r * 0.55, 1.6, 10, 1, true).rotateX(-Math.PI / 2).translate(0, 0, -0.8);
  for (const [x, y, z] of spots) { const a = new THREE.Mesh(flame, burnerMat); a.position.set(x, y, z); g.add(a); const b = new THREE.Mesh(core, burnerCore); b.position.set(x, y, z); g.add(b); }
  g.scale.set(1, 1, 0.01); g.visible = false; body.add(g);
  return g;
}

// Caza de combate «Halcón F-X»: ala en delta, dos derivas inclinadas, cabina de burbuja, misiles bajo las alas
function makeFighterModel(spec) {
  const root = new THREE.Group();
  const body = new THREE.Group(); body.position.y = 1.55; root.add(body);
  const grey = stdMat(spec.color ?? 0x6b7480, { roughness: 0.55, metalness: 0.35 });
  const greyD = stdMat(0x4a5059, { roughness: 0.6, metalness: 0.35 });
  const dark = stdMat(0x1d2024, { roughness: 0.45, metalness: 0.6 });
  const L = 15, prof = [], N = 24;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const r = t < 0.3 ? 0.78 * Math.pow(t / 0.3, 0.75) : t > 0.86 ? 0.78 - (t - 0.86) * 1.2 : 0.78;
    prof.push(new THREE.Vector2(Math.max(0.04, r), L / 2 - t * L));
  }
  const fusG = new THREE.LatheGeometry(prof, 20).rotateX(Math.PI / 2); fusG.scale(1, 0.78, 1);
  const fus = new THREE.Mesh(fusG, grey); fus.castShadow = true; body.add(fus);
  const radome = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.2, 12).rotateX(Math.PI / 2), greyD); radome.position.set(0, 0, L / 2 - 0.2); body.add(radome);
  // cabina
  const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.62, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), glassGold);
  canopy.scale.set(0.82, 0.85, 2.5); canopy.position.set(0, 0.38, 3.4); body.add(canopy);
  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.5, 6), grey); spine.position.set(0, 0.35, -0.6); body.add(spine);
  // tomas de aire a los lados
  for (const sx of [-1, 1]) {
    const it = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.85, 4.5), greyD); it.position.set(sx * 0.95, -0.12, 0.8); it.castShadow = true; body.add(it);
    const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.7, 0.05), dark); mouth.position.set(sx * 0.95, -0.12, 3.07); body.add(mouth);
  }
  // ala en delta
  const ws = new THREE.Shape(); ws.moveTo(0, 2.6); ws.lineTo(5.3, -2.6); ws.lineTo(5.3, -3.4); ws.lineTo(0, -3.6); ws.closePath();
  const wingG = new THREE.ExtrudeGeometry(ws, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.05, bevelSegments: 1 }).rotateX(Math.PI / 2);
  const missiles = [];
  const mslG = new THREE.CylinderGeometry(0.09, 0.09, 2.4, 8).rotateX(Math.PI / 2);
  const mslTip = new THREE.ConeGeometry(0.09, 0.35, 8).rotateX(Math.PI / 2);
  const white = stdMat(0xe8e8e8, { roughness: 0.4 });
  for (const sx of [-1, 1]) {
    const w = new THREE.Mesh(wingG, grey); w.scale.x = sx; w.position.set(sx * 0.7, -0.2, -0.6); w.castShadow = true; body.add(w);
    // derivas inclinadas
    const vs = new THREE.Shape(); vs.moveTo(0, 0); vs.lineTo(-2.4, 0); vs.lineTo(-3.1, 2.3); vs.lineTo(-2.2, 2.3); vs.closePath();
    const vt = new THREE.Mesh(new THREE.ExtrudeGeometry(vs, { depth: 0.1, bevelEnabled: false }).rotateY(-Math.PI / 2), grey);
    vt.position.set(sx * 1.25, 0.3, -L / 2 + 3.6); vt.rotation.z = -sx * 0.38; vt.castShadow = true; body.add(vt);
    // estabilizador horizontal
    const hs = new THREE.Shape(); hs.moveTo(0, 0.6); hs.lineTo(2.4, -0.9); hs.lineTo(2.4, -1.5); hs.lineTo(0, -1.4); hs.closePath();
    const h = new THREE.Mesh(new THREE.ExtrudeGeometry(hs, { depth: 0.08, bevelEnabled: false }).rotateX(Math.PI / 2), greyD); h.scale.x = sx; h.position.set(sx * 1.0, -0.1, -L / 2 + 1.6); body.add(h);
    // misiles bajo el ala
    for (const k of [0, 1]) {
      const m = new THREE.Group(); m.add(new THREE.Mesh(mslG, white)); const tp = new THREE.Mesh(mslTip, dark); tp.position.z = 1.37; m.add(tp);
      m.position.set(sx * (2.4 + k * 1.5), -0.48, -1.2 - k * 0.6); body.add(m); missiles.push(m);
    }
  }
  // toberas
  const noz = new THREE.CylinderGeometry(0.42, 0.36, 0.9, 16, 1, true).rotateX(Math.PI / 2);
  for (const sx of [-0.48, 0.48]) { const n = new THREE.Mesh(noz, dark); n.position.set(sx, -0.02, -L / 2 + 0.05); body.add(n); }
  const burner = afterburners(body, [[-0.48, -0.02, -L / 2 - 0.4], [0.48, -0.02, -L / 2 - 0.4]], 0.34);
  // tren de aterrizaje (se recoge con G)
  const gear = new THREE.Group(); body.add(gear);
  const wheelG = new THREE.CylinderGeometry(0.32, 0.32, 0.22, 14).rotateZ(Math.PI / 2);
  for (const [x, z] of [[0, 4.4], [1.35, -1.6], [-1.35, -1.6]]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.0, 0.12), stdMat(0x8a8a8a, { metalness: 0.8 })); leg.position.set(x, -0.75, z); gear.add(leg);
    const w = new THREE.Mesh(wheelG, tireMat); w.position.set(x, -1.23, z); gear.add(w);
  }
  // insignias
  for (const sx of [-1, 1]) {
    const st = new THREE.Mesh(new THREE.CircleGeometry(0.45, 5), stdMat(0xf2f2f2)); st.rotation.x = -Math.PI / 2; st.position.set(sx * 3.4, -0.05, -1.9); body.add(st);
  }
  const navR = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff2020 })); navR.position.set(-6.0, -0.2, -3.9); body.add(navR);
  const navG = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), new THREE.MeshBasicMaterial({ color: 0x20ff40 })); navG.position.set(6.0, -0.2, -3.9); body.add(navG);
  const prop = new THREE.Group(); body.add(prop);
  wingG.computeBoundingBox();
  const tx = 0.7 + wingG.boundingBox.max.x, tz = -0.6 + (wingG.boundingBox.min.z + wingG.boundingBox.max.z) / 2;
  navLights(body, [-tx, -0.2, tz], [tx, -0.2, tz], [[-tx, -0.2, tz - 0.3], [tx, -0.2, tz - 0.3]]);
  return { root, body, prop, bodyMesh: fus, gear, burner, missiles, seat: [0, 2.2, 3.3] };
}

export function makeBoat(color = 0xffffff) {
  const g = new THREE.Group();
  const s = new THREE.Shape();
  s.moveTo(-5, 0.6); s.lineTo(-5, 2); s.lineTo(4, 2); s.lineTo(6.5, 2.3); s.lineTo(5, 0.6); s.lineTo(-4.5, 0); s.closePath();
  const hull = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 3, bevelEnabled: false }).translate(0, 0, -1.5).rotateY(-Math.PI / 2), stdMat(color, { roughness: 0.3 }));
  hull.castShadow = true; g.add(hull);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.4, 4), stdMat(0xffffff, { roughness: 0.3 })); cabin.position.set(0, 2.7, -0.5); g.add(cabin);
  const win = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.5, 3.6), glassMat); win.position.set(0, 2.9, -0.4); g.add(win);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(3.05, 0.2, 9), stdMat(0x0b5fa5)); stripe.position.set(0, 1.6, 0.5); g.add(stripe);
  return g;
}



// ---------- Helicóptero de la policía ----------
export function makeHeliModel() {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const dark = stdMat(0x0d1b2a, { roughness: 0.4, metalness: 0.3 });
  const white = stdMat(0xf2f2f2, { roughness: 0.4 });
  const cab = new THREE.Mesh(new THREE.CapsuleGeometry(1.1, 2.2, 6, 14).rotateX(Math.PI / 2), dark); cab.scale.set(1, 0.95, 1); cab.castShadow = true; body.add(cab);
  const band = new THREE.Mesh(new THREE.CapsuleGeometry(1.12, 1.4, 4, 14).rotateX(Math.PI / 2), white); band.scale.set(1, 0.35, 1); band.position.set(0, -0.15, -0.2); body.add(band);
  const glass = new THREE.Mesh(new THREE.SphereGeometry(1.0, 14, 10), glassMat); glass.scale.set(0.95, 0.75, 1.0); glass.position.set(0, 0.2, 1.3); body.add(glass);
  const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.4, 4.6, 10).rotateX(Math.PI / 2), dark); boom.position.set(0, 0.35, -3.6); body.add(boom);
  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.2, 0.8), dark); fin.position.set(0, 0.9, -5.7); body.add(fin);
  const tailR = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.4, 0.12), stdMat(0x222222)); tailR.position.set(0.18, 0.9, -5.7); body.add(tailR);
  for (const sx of [-1, 1]) {
    const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.4).rotateX(Math.PI / 2), stdMat(0x333333)); skid.position.set(sx * 0.9, -1.35, 0); body.add(skid);
    for (const z of [-0.8, 0.8]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.5, 0.06), stdMat(0x333333)); leg.position.set(sx * 0.85, -1.1, z); body.add(leg); }
  }
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.5), stdMat(0x222222)); mast.position.y = 1.2; body.add(mast);
  const rotor = new THREE.Group(); rotor.position.y = 1.45; body.add(rotor);
  for (let k = 0; k < 4; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 5.2), stdMat(0x1a1a1a)); b.position.z = 2.6; const g = new THREE.Group(); g.rotation.y = k * Math.PI / 2; g.add(b); rotor.add(g); }
  const disc = new THREE.Mesh(new THREE.CircleGeometry(5.3, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x222222, transparent: true, opacity: 0.12, depthWrite: false }));
  rotor.add(disc);
  const lr = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.1, 0.25), sirenRed); lr.position.set(0.5, -1.0, 1.2); body.add(lr);
  const lb = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.1, 0.25), sirenBlue); lb.position.set(-0.5, -1.0, 1.2); body.add(lb);
  // haz del reflector (visible de noche)
  const beam = new THREE.Mesh(new THREE.ConeGeometry(6, 40, 20, 1, true).translate(0, -20, 0), new THREE.MeshBasicMaterial({ color: 0xfff6d0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
  beam.position.set(0, -1.2, 1.5); root.add(beam); beam.raycast = () => {}; disc.raycast = () => {};
  return { root, body, rotor, bodyMesh: cab, beam };
}

// ---------- Lanchas y motos acuáticas ----------
// Casco en V a partir de estaciones (z = largo, ancho y profundidad por estación)
function hullGeometry(L, W, H, D) {
  const N = 28, pos = [], idx = [];
  const ring = 5;
  for (let i = 0; i <= N; i++) {
    const t = i / N; // 0 popa, 1 proa
    const z = -L / 2 + t * L;
    const hw = hullHW(W, t);
    const deck = H + Math.max(0, t - 0.55) ** 1.5 * H * 0.9;
    const keel = -D * (0.75 + 0.25 * t) + Math.max(0, t - 0.8) * D * 2.6;
    pos.push(-hw, deck, z, -hw * 0.82, keel * 0.25, z, 0, keel, z, hw * 0.82, keel * 0.25, z, hw, deck, z);
  }
  for (let i = 0; i < N; i++) for (let k = 0; k < ring - 1; k++) {
    const a = i * ring + k, b = a + 1, c = a + ring, d = c + 1;
    idx.push(a, b, c, b, d, c);
  }
  // espejo de popa
  idx.push(0, 2, 1, 0, 4, 2, 2, 4, 3);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  const ng = g.toNonIndexed(); ng.computeVertexNormals();
  return ng;
}
// media manga del casco: recto atrás, proa afilada y elegante
function hullHW(W, t) { return (W / 2) * (t < 0.45 ? 1 : Math.pow(Math.max(0, 1 - Math.pow((t - 0.45) / 0.55, 1.8)), 0.62)); }
// franja pintada que sigue la forma del casco (entre las alturas y0 e y1, hasta la fracción tMax de la eslora)
function hullBand(L, W, H, D, y0, y1, tMax) {
  const N = 28, pos = [];
  const at = (t, y) => { const hw = hullHW(W, t), deck = H + Math.max(0, t - 0.55) ** 1.5 * H * 0.9, kk = -D * (0.75 + 0.25 * t) * 0.25; const k = Math.min(1, Math.max(0, (y - kk) / (deck - kk))); return hw * (0.82 + 0.18 * k) + 0.025; };
  for (const sx of [-1, 1]) for (let i = 0; i < N; i++) {
    const t0 = (i / N) * tMax, t1 = ((i + 1) / N) * tMax, z0 = -L / 2 + t0 * L, z1 = -L / 2 + t1 * L;
    const a = [sx * at(t0, y0), y0, z0], b = [sx * at(t1, y0), y0, z1], c = [sx * at(t0, y1), y1, z0], d = [sx * at(t1, y1), y1, z1];
    if (sx < 0) pos.push(...a, ...b, ...c, ...b, ...d, ...c); else pos.push(...a, ...c, ...b, ...b, ...c, ...d);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
  return g;
}
// pieza de perfil lateral (z,y) extruida a lo ancho, con bordes redondeados
function profile(pts, width, mat, bevel = 0.08) {
  const sh = new THREE.Shape(); sh.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) sh.lineTo(pts[i][0], pts[i][1]);
  const g = new THREE.ExtrudeGeometry(sh, { depth: width - bevel * 2, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 4 });
  g.rotateY(-Math.PI / 2); g.translate(width / 2 - bevel, 0, 0);
  const m = new THREE.Mesh(g, mat); m.castShadow = true; return m;
}
const boatGlass = new THREE.MeshPhysicalMaterial({ color: 0x05080c, metalness: 0.85, roughness: 0.06, clearcoat: 1 });
function deckGeometry(L, W, H) {
  const s = new THREE.Shape(), N = 24;
  const pts = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, z = -L / 2 + t * L;
    pts.push([hullHW(W, t), z]);
  }
  s.moveTo(-pts[0][0], pts[0][1]);
  for (const [hw, z] of pts) s.lineTo(-hw * 0.96, z);
  for (let i = pts.length - 1; i >= 0; i--) s.lineTo(pts[i][0] * 0.96, pts[i][1]);
  const g = new THREE.ShapeGeometry(s).rotateX(Math.PI / 2);
  g.translate(0, H - 0.02, 0);
  return g;
}
const hullCache = {};
export function makeBoatModel(spec, color) {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const key = spec.L + '_' + spec.W;
  const jet = spec.L < 4;
  const H = jet ? 0.45 : spec.yacht ? 1.7 : 0.9, D = jet ? 0.35 : spec.yacht ? 1.2 : 0.7;
  if (!hullCache[key]) hullCache[key] = { hull: hullGeometry(spec.L, spec.W, H, D), deck: deckGeometry(spec.L, spec.W, H) };
  const paint = paintMat(color ?? spec.color);
  const hull = new THREE.Mesh(hullCache[key].hull, paint); hull.castShadow = true; body.add(hull);
  const deckMat = jet ? stdMat(0x1b1f24, { roughness: 0.6 }) : stdMat(0xd8c3a0, { roughness: 0.8 });
  const deck = new THREE.Mesh(hullCache[key].deck, deckMat); body.add(deck);
  const stripe = stdMat(jet ? 0x111111 : 0x0b5fa5, { roughness: 0.4 });
  const dark = stdMat(0x15181c, { roughness: 0.5, metalness: 0.3 });
  const white = stdMat(0xf4f4f4, { roughness: 0.35 });
  if (jet) {
    const top = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 1.2, 4, 10).rotateX(Math.PI / 2), paint); top.scale.set(1, 0.55, 1); top.position.set(0, 0.55, 0.3); top.castShadow = true; body.add(top);
    const seat = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.9, 4, 8).rotateX(Math.PI / 2), dark); seat.position.set(0, 0.82, -0.45); body.add(seat);
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.5), dark); col.position.set(0, 0.95, 0.45); col.rotation.x = -0.5; body.add(col);
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.8).rotateZ(Math.PI / 2), dark); bar.position.set(0, 1.18, 0.58); body.add(bar);
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.3).rotateX(Math.PI / 2), dark); nozzle.position.set(0, 0.15, -spec.L / 2); body.add(nozzle);
    const band = new THREE.Mesh(new THREE.BoxGeometry(spec.W * 0.98, 0.08, spec.L * 0.6), stripe); band.position.set(0, 0.32, 0.1); body.add(band);
  } else if (spec.yacht) {
    // yate: salón con ventanales oscuros corridos, flybridge, techo rígido, franja azul y ojos de buey
    const L = spec.L, W = spec.W;
    const navy = stdMat(0x0b2a5b, { roughness: 0.25, metalness: 0.3 });
    const teak = stdMat(0xb88a55, { roughness: 0.75 });
    const chrome = stdMat(0xe6ebef, { metalness: 1, roughness: 0.15 });
    const cushion = stdMat(0xf2efe6, { roughness: 0.9 });
    body.add(new THREE.Mesh(hullBand(L, W, H, D, H - 0.75, H - 0.35, 0.93), navy));
    body.add(new THREE.Mesh(hullBand(L, W, H, D, -0.05, 0.12, 0.8), stdMat(0x1a1a1a, { roughness: 0.4 })));
    for (const sx of [-1, 1]) for (let k = 0; k < 5; k++) { const ph = new THREE.Mesh(new THREE.CircleGeometry(0.16, 12), boatGlass); ph.position.set(sx * (W / 2 + 0.03), H - 0.95, -L * 0.25 + k * 1.3); ph.rotation.y = sx * Math.PI / 2; body.add(ph); }
    const y = H;
    body.add(profile([[-L * 0.3, y], [L * 0.27, y], [L * 0.12, y + 2.0], [-L * 0.28, y + 2.0], [-L * 0.3, y + 1.8]], W * 0.84, white, 0.14));
    body.add(profile([[-L * 0.27, y + 0.75], [L * 0.2, y + 0.75], [L * 0.135, y + 1.65], [-L * 0.26, y + 1.65]], W * 0.86, boatGlass, 0.04));
    body.add(profile([[-L * 0.25, y + 2], [L * 0.08, y + 2], [L * 0.0, y + 3.15], [-L * 0.23, y + 3.15]], W * 0.72, white, 0.12));
    body.add(profile([[-L * 0.21, y + 2.35], [L * 0.05, y + 2.35], [L * 0.005, y + 2.9], [-L * 0.2, y + 2.9]], W * 0.74, boatGlass, 0.03));
    body.add(profile([[-L * 0.38, y + 3.85], [L * 0.02, y + 3.85], [-L * 0.02, y + 4.05], [-L * 0.38, y + 4.05]], W * 0.8, white, 0.06));
    for (const sx of [-1, 1]) { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.75), chrome); post.position.set(sx * W * 0.34, y + 3.5, -L * 0.36); body.add(post); }
    // arco de radar y antenas
    const arch = profile([[-L * 0.17, y + 4.05], [-L * 0.08, y + 4.05], [-L * 0.1, y + 4.8], [-L * 0.15, y + 4.8]], W * 0.5, white, 0.05); body.add(arch);
    const radar = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.18, 16), white); radar.position.set(0, y + 5.0, -L * 0.125); body.add(radar);
    for (const sx of [-1, 1]) { const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 1.6), chrome); ant.position.set(sx * 0.6, y + 5.5, -L * 0.13); body.add(ant); }
    // cubierta de popa con sofá y mesa, solárium en proa, plataforma de baño
    const aft = new THREE.Mesh(new THREE.BoxGeometry(W * 0.86, 0.06, L * 0.2), teak); aft.position.set(0, y + 0.03, -L * 0.4); body.add(aft);
    const sofa = profile([[-L * 0.47, y], [-L * 0.42, y], [-L * 0.42, y + 0.45], [-L * 0.47, y + 0.9]], W * 0.76, cushion, 0.08); body.add(sofa);
    const table = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.06, 18), teak); table.position.set(0, y + 0.72, -L * 0.36); body.add(table);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.7), chrome); leg.position.set(0, y + 0.37, -L * 0.36); body.add(leg);
    const sunpad = profile([[L * 0.28, y + 0.02], [L * 0.42, y + 0.25], [L * 0.42, y + 0.4], [L * 0.28, y + 0.32]], W * 0.6, cushion, 0.1); body.add(sunpad);
    const rail = chrome;
    for (const sx of [-1, 1]) {
      const r = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, L * 0.55).rotateX(Math.PI / 2), rail); r.position.set(sx * W * 0.44, H + 0.85, L * 0.15); body.add(r);
      for (let k = 0; k < 6; k++) { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.85), rail); st.position.set(sx * W * 0.44, H + 0.42, -L * 0.12 + k * L * 0.11); body.add(st); }
    }
    const plat = new THREE.Mesh(new THREE.BoxGeometry(W * 0.9, 0.14, 1.3), teak); plat.position.set(0, 0.35, -L / 2 - 0.55); body.add(plat);
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.45), stdMat(0x0b5fa5, { side: THREE.DoubleSide })); flag.position.set(0, H + 1.4, -L / 2 - 0.2); flag.rotation.y = Math.PI / 2; body.add(flag);
  } else if (spec.sport) {
    // lancha rápida tipo «cigarrete»: proa larga, parabrisas envolvente, cabina abierta y motores fuera de borda
    const L = spec.L, W = spec.W;
    const blk = stdMat(0x111316, { roughness: 0.35, metalness: 0.2 });
    const chrome = stdMat(0xe0e5ea, { metalness: 1, roughness: 0.15 });
    body.add(new THREE.Mesh(hullBand(L, W, H, D, H - 0.32, H - 0.14, 0.97), white));
    body.add(new THREE.Mesh(hullBand(L, W, H, D, H - 0.5, H - 0.4, 0.9), blk));
    body.add(new THREE.Mesh(hullBand(L, W, H, D, -0.1, 0.08, 0.85), blk));
    deck.material = paint; // proa larga y lisa del mismo color
    // parabrisas envolvente
    body.add(profile([[-L * 0.12, H + 0.3], [-L * 0.02, H + 0.3], [-L * 0.1, H + 0.85], [-L * 0.12, H + 0.85]], W * 0.84, boatGlass, 0.03));
    // asientos tipo baquet y tablero
    for (const x of [-0.5, 0.5]) { const st = profile([[-L * 0.24, H], [-L * 0.17, H], [-L * 0.17, H + 0.35], [-L * 0.215, H + 0.95], [-L * 0.24, H + 0.95]], 0.6, blk, 0.08); st.position.x = x; body.add(st); }
    const dash = profile([[-L * 0.14, H], [-L * 0.1, H], [-L * 0.1, H + 0.55], [-L * 0.14, H + 0.45]], W * 0.7, blk, 0.04); body.add(dash);
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.025, 6, 16), chrome); wheel.position.set(0.4, H + 0.65, -L * 0.15); wheel.rotation.x = -0.6; body.add(wheel);
    // tapa de motores con tomas de aire
    body.add(profile([[-L * 0.47, H], [-L * 0.27, H], [-L * 0.29, H + 0.35], [-L * 0.47, H + 0.3]], W * 0.8, paint, 0.1));
    for (const x of [-0.5, 0.5]) { const sc = profile([[-L * 0.38, H + 0.3], [-L * 0.3, H + 0.3], [-L * 0.32, H + 0.55], [-L * 0.38, H + 0.52]], 0.45, blk, 0.05); sc.position.x = x; body.add(sc); }
    for (const x of [-0.55, 0.55]) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.0, 0.6), blk); m.position.set(x, H - 0.05, -L / 2 - 0.3); m.castShadow = true; body.add(m);
      const cw = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.3, 4, 10).rotateX(Math.PI / 2), chrome); cw.scale.set(0.9, 1.1, 1); cw.position.set(x, H + 0.55, -L / 2 - 0.3); body.add(cw);
    }
  } else {
    // lancha de paseo: consola central, parabrisas, asientos y motor fuera de borda
    const L = spec.L, W = spec.W;
    const chrome = stdMat(0xcfd6dc, { metalness: 0.9, roughness: 0.25 });
    body.add(new THREE.Mesh(hullBand(L, W, H, D, H - 0.4, H - 0.22, 0.95), stripe));
    body.add(new THREE.Mesh(hullBand(L, W, H, D, -0.08, 0.06, 0.8), dark));
    body.add(profile([[-0.1, H], [1.0, H], [0.9, H + 0.95], [-0.1, H + 0.95]], 1.2, white, 0.1));
    body.add(profile([[0.75, H + 0.95], [1.0, H + 0.95], [0.75, H + 1.45], [0.65, H + 1.45]], 1.5, boatGlass, 0.03));
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.025, 6, 16), dark); wheel.position.set(0.3, H + 1.05, 0.0); wheel.rotation.x = -0.6; body.add(wheel);
    for (const x of [-0.45, 0.45]) { const st = profile([[-0.85, H], [-0.35, H], [-0.35, H + 0.5], [-0.6, H + 1.0], [-0.85, H + 1.0]], 0.5, stdMat(0xf2efe6, { roughness: 0.85 }), 0.07); st.position.x = x; body.add(st); }
    body.add(profile([[-L / 2 + 0.3, H], [-L / 2 + 1.1, H], [-L / 2 + 1.1, H + 0.4], [-L / 2 + 0.3, H + 0.75]], W * 0.82, stdMat(0x2a9d8f, { roughness: 0.8 }), 0.1));
    body.add(profile([[L * 0.2, H], [L * 0.38, H + 0.18], [L * 0.38, H + 0.3], [L * 0.2, H + 0.4]], W * 0.6, stdMat(0x2a9d8f, { roughness: 0.8 }), 0.1));
    const motor = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.0, 0.5), dark); motor.position.set(0, H, -L / 2 - 0.25); motor.castShadow = true; body.add(motor);
    const cowl = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.35, 4, 10).rotateX(Math.PI / 2), white); cowl.position.set(0, H + 0.62, -L / 2 - 0.28); body.add(cowl);
    for (const sx of [-1, 1]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, L * 0.32).rotateX(Math.PI / 2), chrome); r.position.set(sx * W * 0.38, H + 0.35, L * 0.24); body.add(r); }
  }
  // conductor (visible solo cuando lo maneja el jugador)
  const rider = makeHuman({ shirt: 0x1f9e89, pants: 0xe9dcc0, skin: 0x8d5524, hair: 0x111111, cap: 0xffffff, female: false, shorts: false, noShadow: true });
  rider.legL.rotation.x = rider.legR.rotation.x = jet ? -1.3 : -1.45;
  rider.kneeL.rotation.x = rider.kneeR.rotation.x = jet ? 1.5 : 1.45;
  rider.armL.rotation.x = rider.armR.rotation.x = -0.9;
  rider.foreL.rotation.x = rider.foreR.rotation.x = -0.5;
  if (jet) rider.root.position.set(0, 0.05, -0.35); else if (spec.yacht) rider.root.position.set(0.5, H + 2.0, -spec.L * 0.02); else rider.root.position.set(0.4, H - 0.45, -0.55);
  rider.root.visible = false; body.add(rider.root);
  if (!jet) navLights(body, [-spec.W * 0.46, H + 0.25, spec.L * 0.3], [spec.W * 0.46, H + 0.25, spec.L * 0.3], [[0, H + (spec.yacht ? 4.6 : 1.6), -spec.L * 0.1]]);
  return { root, body, bodyMesh: hull, wheels: [], rider: rider.root, color };
}

// ---------- Personas ----------
const unitBox = new THREE.BoxGeometry(1, 1, 1);
const SKINS = [0x8d5524, 0xc68642, 0xe0ac69, 0x5c3a21, 0xf1c27d, 0x3d2210, 0xa0673a];
const SHIRTS = [0xffffff, 0x2a9d8f, 0xe76f51, 0xf4a261, 0x264653, 0xe9c46a, 0x3a86ff, 0xff006e, 0x8338ec, 0x06d6a0, 0xffbe0b, 0xd62828];
const PANTS = [0x1d3557, 0x3d405b, 0xc2b280, 0x222222, 0x6b705c, 0xf1faee, 0x2b4c7e];
const HAIRS = [0x111111, 0x2b1b0f, 0x4a2c17, 0x8a6a3a, 0x222222];
const SWIM_COLORS = [0xff006e, 0x3a86ff, 0xffbe0b, 0x06d6a0, 0xe63946, 0x8338ec, 0xffffff, 0x111111, 0xff7f11, 0x00b4d8];
const SHOES = [0x111111, 0xffffff, 0x6b4a2b, 0xd62828, 0x1d3557];
export const humanMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7 });
const shade = (hex, k) => { const c = new THREE.Color(hex); c.multiplyScalar(k); return c.getHex(); };
const _c = new THREE.Color();
// Pieza con color por vértice, lista para unir
function piece(geo, color, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, rx = 0) {
  const g = (geo.index ? geo.toNonIndexed() : geo.clone());
  g.deleteAttribute('uv');
  const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, 0, 0)), new THREE.Vector3(sx, sy, sz));
  g.applyMatrix4(m);
  _c.setHex(color);
  const n = g.attributes.position.count, col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { col[i * 3] = _c.r; col[i * 3 + 1] = _c.g; col[i * 3 + 2] = _c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}
const G_ = {
  cap: (r, l) => new THREE.CapsuleGeometry(r, l, 4, 12),
  sph: (r) => new THREE.SphereGeometry(r, 16, 12),
  hair: (r) => new THREE.SphereGeometry(r, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5),
  cyl: (a, b, h) => new THREE.CylinderGeometry(a, b, h, 14),
  box: () => unitBox,
};
function seg(parts, parent, x, y, z) {
  const pivot = new THREE.Group(); pivot.position.set(x, y, z); parent.add(pivot);
  const mesh = new THREE.Mesh(mergeGeometries(parts), humanMat);
  mesh.castShadow = true; pivot.add(mesh); pivot.userData.mesh = mesh;
  return pivot;
}

// perfiles (radio, altura) para tornear torso y cadera
const TORSO_M = [[0.001, 0.1], [0.17, 0.1], [0.163, 0.2], [0.178, 0.32], [0.205, 0.44], [0.218, 0.53], [0.21, 0.59], [0.16, 0.645], [0.07, 0.675], [0.001, 0.68]];
const TORSO_F = [[0.001, 0.1], [0.165, 0.1], [0.138, 0.22], [0.15, 0.33], [0.178, 0.45], [0.185, 0.53], [0.175, 0.59], [0.13, 0.64], [0.06, 0.67], [0.001, 0.675]];
const HIP_M = [[0.001, -0.07], [0.12, -0.065], [0.16, -0.02], [0.168, 0.06], [0.166, 0.14], [0.001, 0.14]];
const HIP_F = [[0.001, -0.07], [0.125, -0.065], [0.172, -0.01], [0.174, 0.06], [0.158, 0.14], [0.001, 0.14]];
const latheCache = new Map();
function lathe(pts) {
  let g = latheCache.get(pts);
  if (!g) { g = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), 18); latheCache.set(pts, g); }
  return g;
}
export function makeHuman(o = {}) {
  const skin = o.skin ?? pick(SKINS), hair = o.hair ?? pick(HAIRS);
  const female = o.female ?? Math.random() < 0.45;
  // ropa de playa: 'f' bikini, 'm' traje de baño (pantaloneta)
  const swim = o.swim, swimCol = o.swimCol ?? pick(SWIM_COLORS);
  // ropa de ciudad (solo peatones al azar): camiseta, chaqueta, sudadera con capucha, traje, vestido o abrigo largo
  const civ = !o.shirt && !swim && !o.police && !o.helmet && !o.cap;
  const outfit = o.outfit ?? (civ ? (female ? pick(['tee', 'tee', 'jacket', 'hoodie', 'dress', 'dress', 'coat']) : pick(['tee', 'tee', 'jacket', 'jacket', 'hoodie', 'suit', 'coat'])) : 'tee');
  const outer = outfit === 'suit' ? pick([0x2b2f36, 0x1c2433, 0x111111, 0x4a4d52]) : outfit === 'coat' ? pick([0x3b2f2a, 0x1f1f1f, 0x6e5b44, 0x2c3a4a, 0x8a2f2f]) : outfit === 'dress' ? pick([0xc2185b, 0x1565c0, 0x2e7d32, 0x111111, 0xf9a825, 0x6a1b9a, 0xe53935, 0xf2e6d8]) : outfit === 'hoodie' ? pick([0x37474f, 0x8d1c1c, 0x1b5e20, 0x212121, 0x9e9e9e, 0x0d47a1, 0xf57c00]) : pick([0x1d2a44, 0x222222, 0x556b2f, 0x8b6b4a, 0x6d1f2a, 0x5a5f66, 0x16324f]);
  const shirt = swim ? skin : outfit === 'suit' ? 0xf4f4f4 : outfit === 'dress' || outfit === 'hoodie' ? outer : o.shirt ?? pick(SHIRTS);
  const pants = swim === 'm' ? swimCol : swim || outfit === 'dress' ? skin : outfit === 'suit' ? outer : o.pants ?? pick(PANTS);
  const shoe = swim ? skin : outfit === 'suit' ? 0x111111 : o.shoe ?? pick(SHOES);
  const shorts = swim ? true : outfit === 'dress' ? true : outfit !== 'tee' ? false : o.shorts ?? Math.random() < 0.3;
  const sleeveless = !!swim || outfit === 'dress' && Math.random() < 0.5 || (outfit === 'tee' && !o.sleeves && !female && Math.random() < 0.2);
  const longSleeve = ['jacket', 'hoodie', 'suit', 'coat'].includes(outfit);
  const sleeveCol = longSleeve && outfit !== 'hoodie' ? outer : shirt;
  const hips = swim === 'f' ? swimCol : outfit === 'dress' ? outer : pants, chest = swim === 'f' ? swimCol : shirt;
  const root = new THREE.Group();
  const sc = female ? 0.94 : 1;
  // torso + cabeza
  // torso con forma (cintura, pecho y hombros redondeados) y cadera redondeada, en vez de cilindro y caja
  const tp = [
    piece(lathe(female ? HIP_F : HIP_M), hips, 0, 0, 0, 1, 1, 0.68),
    piece(lathe(female ? TORSO_F : TORSO_M), longSleeve && outfit !== 'hoodie' ? outer : shirt, 0, 0, 0, 1, 1, 0.62),
    piece(G_.cyl(0.062, 0.07, 0.13), skin, 0, 0.7, 0),
    piece(G_.sph(0.125), skin, 0, 0.855, 0.0, 0.93, 1.08, 1),
    piece(G_.sph(0.1), skin, 0, 0.8, 0.028, 0.86, 0.72, 0.92), // mandíbula
    piece(G_.sph(0.03), skin, 0.118, 0.85, -0.005, 0.45, 0.85, 0.7), piece(G_.sph(0.03), skin, -0.118, 0.85, -0.005, 0.45, 0.85, 0.7), // orejas
    piece(G_.sph(0.02), 0xf4f1ea, 0.043, 0.872, 0.104, 1.1, 0.75, 0.6), piece(G_.sph(0.02), 0xf4f1ea, -0.043, 0.872, 0.104, 1.1, 0.75, 0.6), // ojos
    piece(G_.sph(0.011), 0x2b1a0e, 0.043, 0.872, 0.116), piece(G_.sph(0.011), 0x2b1a0e, -0.043, 0.872, 0.116),
    piece(G_.box(), hair, 0.045, 0.898, 0.113, 0.048, 0.011, 0.014), piece(G_.box(), hair, -0.045, 0.898, 0.113, 0.048, 0.011, 0.014), // cejas
    piece(G_.box(), skin, 0, 0.848, 0.12, 0.026, 0.048, 0.04, -0.25), // nariz
    piece(G_.box(), shade(skin, 0.72), 0, 0.81, 0.108, 0.048, 0.012, 0.012), // boca
  ];
  // peinado
  const style = o.hairStyle ?? (female ? pick(['long', 'long', 'pony', 'bun', 'curly']) : pick(['short', 'short', 'buzz', 'curly', 'bald', 'short']));
  // casquete arriba (deja la frente y los ojos libres) + nuca
  if (style !== 'bald' || o.cap || o.helmet) tp.push(piece(G_.hair(0.134), hair, 0, 0.893, -0.008, 1, style === 'buzz' ? 0.8 : 0.95, 1.03), piece(G_.sph(0.13), hair, 0, 0.86, -0.03, 1, style === 'buzz' ? 0.9 : 1.02, 0.88));
  if (style === 'curly') tp.push(piece(G_.hair(0.152), hair, 0, 0.885, -0.02, 1.02, 1.05, 1.02));
  if (female) {
    if (style === 'long' || style === 'curly') tp.push(piece(G_.box(), hair, 0, 0.74, -0.075, 0.24, 0.34, 0.09), piece(G_.box(), hair, 0.115, 0.79, -0.02, 0.04, 0.2, 0.12), piece(G_.box(), hair, -0.115, 0.79, -0.02, 0.04, 0.2, 0.12));
    if (style === 'pony') tp.push(piece(G_.sph(0.05), hair, 0, 0.88, -0.13), piece(G_.cap(0.035, 0.16), hair, 0, 0.77, -0.15));
    if (style === 'bun') tp.push(piece(G_.sph(0.065), hair, 0, 0.97, -0.07));
  }
  if (!swim && outfit === 'tee') tp.push(piece(G_.cyl(female ? 0.162 : 0.17, female ? 0.162 : 0.17, 0.035), shade(pants, 0.55), 0, 0.125, 0, 1, 1, 0.7)); // cinturón
  if (!swim && !female && Math.random() < 0.4 && !o.chain) tp.push(piece(new THREE.TorusGeometry(0.075, 0.018, 6, 16), shade(shirt, 0.85), 0, 0.665, 0.0, 1, 1, 1, Math.PI / 2)); // cuello de polo
  if (female) {
    tp.push(piece(G_.sph(0.1), chest, 0.058, 0.49, 0.06, 0.7, 0.58, 0.4), piece(G_.sph(0.1), chest, -0.058, 0.49, 0.06, 0.7, 0.58, 0.4));
    if (swim === 'f') tp.push(piece(G_.box(), swimCol, 0, 0.52, 0.02, 0.36, 0.035, 0.24));
  }
  if (outfit === 'jacket' || outfit === 'suit' || outfit === 'coat') {
    // abierto al frente: se ve la camisa, con solapas
    tp.push(piece(G_.box(), shirt, 0, 0.53, 0.118, 0.075, 0.24, 0.03), piece(G_.box(), shade(outer, 0.8), 0.045, 0.56, 0.124, 0.02, 0.18, 0.02, 0.15), piece(G_.box(), shade(outer, 0.8), -0.045, 0.56, 0.124, 0.02, 0.18, 0.02, 0.15));
    tp.push(piece(G_.cyl(female ? 0.172 : 0.18, female ? 0.18 : 0.186, 0.13), outer, 0, 0.13, 0, 1, 1, 0.72)); // faldón
    if (outfit === 'suit') tp.push(piece(G_.box(), pick([0xb71c1c, 0x0d47a1, 0x263238, 0x6a1b9a]), 0, 0.5, 0.135, 0.032, 0.2, 0.012), piece(G_.box(), shade(outer, 0.8), 0, 0.665, 0.0, 0.17, 0.03, 0.12));
  }
  if (outfit === 'coat') tp.push(piece(G_.cyl(0.19, 0.25, 0.55), outer, 0, -0.19, 0, 1, 1, 0.78)); // abrigo largo hasta la rodilla
  if (outfit === 'dress') tp.push(piece(G_.cyl(0.168, 0.27, 0.44), outer, 0, -0.16, 0, 1, 1, 0.82)); // falda
  if (outfit === 'hoodie') tp.push(piece(G_.sph(0.12), shade(outer, 0.9), 0, 0.69, -0.1, 1.25, 0.75, 0.85), piece(G_.box(), shade(outer, 0.85), 0, 0.27, 0.112, 0.2, 0.1, 0.02),
    piece(G_.box(), 0xf2f2f2, 0.03, 0.6, 0.128, 0.01, 0.1, 0.01), piece(G_.box(), 0xf2f2f2, -0.03, 0.6, 0.128, 0.01, 0.1, 0.01));
  if (civ && Math.random() < 0.18) tp.push(piece(G_.box(), pick([0x222222, 0x8b0000, 0x1d3557, 0x556b2f, 0xd4a017]), 0, 0.42, -0.155, 0.26, 0.32, 0.12), piece(G_.box(), 0x222222, 0.09, 0.52, 0.0, 0.03, 0.3, 0.27), piece(G_.box(), 0x222222, -0.09, 0.52, 0.0, 0.03, 0.3, 0.27)); // mochila
  else if (civ && female && Math.random() < 0.35) tp.push(piece(G_.box(), pick([0x5d4037, 0x111111, 0xc62828, 0xf5f5dc]), 0.2, 0.12, 0.02, 0.07, 0.18, 0.24), piece(G_.box(), 0x3e2723, 0.12, 0.4, 0.0, 0.015, 0.55, 0.015, 0.0)); // bolso
  if (civ && style !== 'long' && Math.random() < 0.12) tp.push(piece(G_.hair(0.142), pick([0x263238, 0xb71c1c, 0x1b5e20, 0xf9a825, 0x111111]), 0, 0.885, -0.005, 1.03, 1.15, 1.06)); // gorro de lana
  if (o.shades) tp.push(piece(G_.box(), 0x111111, 0, 0.878, 0.122, 0.21, 0.045, 0.025), piece(G_.box(), 0x111111, 0, 0.885, 0.06, 0.25, 0.015, 0.13));
  if (o.chain) tp.push(piece(new THREE.TorusGeometry(0.105, 0.013, 6, 18), 0xd4a017, 0, 0.635, 0.035, 1, 1, 1, Math.PI / 2 - 0.35));
  if (o.helmet) tp.push(piece(G_.hair(0.155), o.helmet, 0, 0.88, 0, 1.04, 0.95, 1.08), piece(G_.cyl(0.165, 0.17, 0.025), o.helmet, 0, 0.885, 0.0));
  if (o.cap) { tp.push(piece(G_.cyl(0.14, 0.14, 0.07), o.cap, 0, 0.95, 0), piece(G_.box(), o.cap, 0, 0.925, 0.13, 0.22, 0.025, 0.14)); }
  if (o.police) {
    tp.push(piece(G_.cyl(0.218, 0.186, 0.4), 0x1b2330, 0, 0.42, 0, 1.02, 1, 0.72)); // chaleco
    tp.push(piece(G_.box(), 0xf2f2f2, 0, 0.5, 0.15, 0.21, 0.045, 0.012), piece(G_.box(), 0xf2f2f2, 0, 0.5, -0.15, 0.26, 0.06, 0.012)); // franja POLICÍA
    tp.push(piece(G_.box(), 0xe0b02a, 0.075, 0.575, 0.15, 0.042, 0.052, 0.012)); // placa
    tp.push(piece(G_.box(), 0x111111, -0.12, 0.6, 0.11, 0.05, 0.085, 0.04), piece(G_.box(), 0x111111, -0.135, 0.665, 0.11, 0.008, 0.06, 0.008)); // radio
    tp.push(piece(G_.box(), 0x111111, 0.195, 0.06, 0.02, 0.06, 0.16, 0.09), piece(G_.box(), 0x2a2a2a, -0.18, 0.08, 0.08, 0.05, 0.08, 0.05)); // pistolera y esposas
    // gorra de policía con visera y escudo
    tp.push(piece(G_.cyl(0.152, 0.137, 0.085), 0x0f1a2b, 0, 0.965, 0), piece(G_.cyl(0.162, 0.162, 0.022), 0x0f1a2b, 0, 1.01, 0),
      piece(G_.cyl(0.14, 0.14, 0.022), 0x111111, 0, 0.935, 0), piece(G_.box(), 0x050505, 0, 0.93, 0.125, 0.2, 0.018, 0.11, -0.2), piece(G_.box(), 0xe0b02a, 0, 0.968, 0.148, 0.045, 0.045, 0.01));
  }
  // flequillo despeinado hacia un lado
  if (o.fringe) tp.push(piece(G_.sph(0.05), hair, 0.03, 0.935, 0.098, 1.6, 0.5, 0.6, 0.2), piece(G_.sph(0.035), hair, -0.05, 0.94, 0.092, 1.3, 0.5, 0.7));
  // estampado blanco en el pecho (genérico, sin marca)
  if (o.print) tp.push(piece(G_.box(), o.print, 0, 0.49, 0.133, 0.19, 0.035, 0.008), piece(G_.box(), o.print, 0.07, 0.535, 0.133, 0.07, 0.03, 0.008, 0.4));
  const torso = seg(tp, root, 0, 0.95, 0);
  torso.scale.setScalar(sc);
  // brazos
  const arm = (sx) => {
    const up = [piece(G_.cap(female ? 0.05 : 0.058, 0.2), longSleeve ? sleeveCol : skin, 0, -0.14, 0, longSleeve ? 1.12 : 1, 1, longSleeve ? 1.12 : 1), piece(G_.sph(female ? 0.068 : 0.078), sleeveless ? skin : sleeveCol, 0, -0.03, 0, 1, 1.1, 1)];
    if (!sleeveless) up.push(piece(G_.cyl(female ? 0.07 : 0.078, female ? 0.064 : 0.07, 0.16), sleeveCol, 0, -0.085, 0));
    const u = seg(up, torso, sx * (female ? 0.21 : 0.245), 0.58, 0);
    const fc = longSleeve ? sleeveCol : skin, fk = longSleeve ? 1.15 : 1;
    const f = seg([piece(G_.sph(female ? 0.05 : 0.055), fc, 0, -0.005, 0, fk, 1, fk), piece(G_.cap(female ? 0.045 : 0.05, 0.19), fc, 0, -0.12, 0, fk, 1, 0.92 * fk),
      ...(longSleeve ? [piece(G_.cyl(0.056, 0.056, 0.03), shade(sleeveCol, 0.8), 0, -0.235, 0)] : []), piece(G_.cap(0.036, 0.05), skin, 0, -0.275, 0.005, 1.15, 1, 0.62),
      piece(G_.cap(0.014, 0.035), skin, -sx * 0.025, -0.265, 0.03, 1, 1, 1, 0.5)], u, 0, -0.29, 0);
    return { u, f };
  };
  const aL = arm(1), aR = arm(-1);
  // piernas
  const leg = (sx) => {
    const t = seg([piece(G_.cap(female ? 0.088 : 0.09, 0.3), pants, 0, -0.22, 0, 1, 1, 0.95), piece(G_.sph(0.1), pants, 0, -0.04, 0, 1, 1, 0.9)], root, sx * 0.1, 0.95, 0);
    const legCol = shorts ? skin : pants;
    const sp = [piece(G_.sph(0.074), legCol, 0, -0.01, 0.005), piece(G_.cap(0.066, 0.32), legCol, 0, -0.2, 0), piece(G_.sph(0.072), legCol, 0, -0.12, -0.012, 1, 1.5, 1), piece(G_.cap(0.055, 0.15), shoe, 0, -0.435, 0.05, 1.05, 0.72, 1, Math.PI / 2)];
    if (shorts && outfit !== 'dress') sp.push(piece(G_.cyl(0.092, 0.088, o.longShorts ? 0.12 : 0.06), pants, 0, o.longShorts ? -0.04 : -0.01, 0));
    if (o.clogs) { // zuecos de goma con adornos de colores
      sp[3] = piece(G_.cap(0.068, 0.15), shoe, 0, -0.43, 0.055, 1.15, 0.85, 1, Math.PI / 2);
      sp.push(piece(G_.sph(0.016), 0xe53935, 0.03, -0.385, 0.1), piece(G_.sph(0.016), 0xfdd835, -0.025, -0.385, 0.075), piece(G_.sph(0.014), 0x43a047, 0.0, -0.39, 0.13), piece(G_.box(), 0xffffff, sx * 0.07, -0.415, 0.03, 0.01, 0.025, 0.06));
    }
    const k = seg(sp, t, 0, -0.45, 0);
    return { t, k };
  };
  const lL = leg(1), lR = leg(-1);
  const gun = new THREE.Mesh(unitBox, stdMat(0x111111, { metalness: 0.6, roughness: 0.4 }));
  gun.scale.set(0.07, 0.3, 0.12); gun.position.set(0, -0.3, 0.05); gun.castShadow = true; gun.visible = false;
  aR.f.add(gun);
  const meshes = [];
  root.traverse((c) => { if (c.isMesh && c !== gun) meshes.push(c); });
  if (!o.noShadow) contactShadow(root, 1.0, 1.0, 0.15);
  return {
    root, torso, gun, legL: lL.t, legR: lR.t, kneeL: lL.k, kneeR: lR.k, armL: aL.u, armR: aR.u, foreL: aL.f, foreR: aR.f,
    dispose() { for (const m of meshes) m.geometry.dispose(); },
  };
}

export function animateHuman(m, phase, amp, aiming) {
  const s = Math.sin(phase) * amp;
  m.legL.rotation.x = s;
  m.legR.rotation.x = -s;
  m.kneeL.rotation.x = Math.max(0, -Math.cos(phase)) * amp * 1.3;
  m.kneeR.rotation.x = Math.max(0, Math.cos(phase)) * amp * 1.3;
  // corriendo (amp alto): brazos doblados a 90°, más zancada y cuerpo inclinado hacia adelante
  const run = Math.max(0, (amp - 0.7) / 0.3);
  // brazos un poco separados del cuerpo (postura natural, no de maniquí)
  m.armL.rotation.z = 0.1 - amp * 0.04; m.armR.rotation.z = aiming ? 0 : -0.1 + amp * 0.04;
  m.armL.rotation.x = -s * (0.8 + run * 0.5);
  m.foreL.rotation.x = -0.25 - amp * 0.4 - run * 0.9;
  if (aiming) { m.armR.rotation.x = -Math.PI / 2; m.foreR.rotation.x = 0; }
  else { m.armR.rotation.x = s * (0.8 + run * 0.5); m.foreR.rotation.x = -0.25 - amp * 0.4 - run * 0.9; }
  if (run) { m.kneeL.rotation.x *= 1 + run * 0.6; m.kneeR.rotation.x *= 1 + run * 0.6; }
  m.torso.rotation.x = run * 0.2;
  m.torso.rotation.y = s * 0.12;
  m.torso.position.y = 0.95 + Math.abs(Math.cos(phase)) * amp * 0.04;
}

// Armas en la mano del jugador. Marco del antebrazo: el cañón apunta a -Y y la parte de arriba del arma a +Z.
// muzzle = distancia de la boca del cañón (para colocar el fogonazo).
const gunMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.55 });
export function makeGunModels() {
  const B = 0x1b1c1f, D = 0x2c2e33, W = 0x6e4022, A = 0x8a8f99;
  const bx = (c, w, l, h, y, z, rx = 0) => piece(G_.box(), c, 0, y, z, w, l, h, rx);
  const cy = (c, r, l, y, z) => piece(new THREE.CylinderGeometry(r, r, l, 8), c, 0, y, z);
  const defs = {
    pistol: { muzzle: 0.47, parts: [
      bx(D, 0.034, 0.21, 0.048, -0.35, 0.045), bx(B, 0.03, 0.17, 0.03, -0.34, 0.012),
      bx(B, 0.03, 0.05, 0.11, -0.275, -0.02, -0.25), bx(A, 0.012, 0.02, 0.012, -0.44, 0.075)] },
    smg: { muzzle: 0.62, parts: [
      bx(D, 0.045, 0.3, 0.07, -0.37, 0.045), cy(B, 0.012, 0.12, -0.57, 0.05),
      bx(B, 0.032, 0.05, 0.16, -0.38, -0.06, 0.12), bx(B, 0.03, 0.05, 0.1, -0.27, -0.02, -0.25),
      bx(B, 0.02, 0.14, 0.02, -0.17, 0.05), bx(B, 0.03, 0.03, 0.07, -0.11, 0.03), bx(A, 0.02, 0.06, 0.02, -0.36, 0.09)] },
    shotgun: { muzzle: 0.86, parts: [
      cy(B, 0.019, 0.62, -0.52, 0.06), cy(B, 0.015, 0.5, -0.5, 0.025), bx(W, 0.044, 0.15, 0.05, -0.55, 0.02),
      bx(D, 0.048, 0.16, 0.07, -0.25, 0.045), bx(W, 0.04, 0.05, 0.1, -0.22, -0.02, -0.3),
      bx(W, 0.046, 0.26, 0.075, -0.06, 0.02, 0.12)] },
    rifle: { muzzle: 0.82, parts: [
      bx(D, 0.05, 0.36, 0.08, -0.36, 0.045), bx(B, 0.046, 0.18, 0.062, -0.6, 0.045), cy(B, 0.012, 0.14, -0.75, 0.05),
      bx(B, 0.035, 0.06, 0.17, -0.42, -0.07, 0.3), bx(B, 0.032, 0.05, 0.1, -0.27, -0.02, -0.25),
      bx(D, 0.04, 0.24, 0.07, -0.06, 0.03), bx(B, 0.04, 0.05, 0.12, 0.05, -0.0),
      bx(A, 0.028, 0.1, 0.035, -0.36, 0.105), bx(B, 0.008, 0.008, 0.04, -0.66, 0.09)] },
    machete: { muzzle: 0.6, parts: [
      bx(0x3a2a1a, 0.035, 0.13, 0.04, -0.16, 0.0), bx(0xc9ced4, 0.006, 0.48, 0.06, -0.47, 0.015), bx(0xc9ced4, 0.006, 0.12, 0.045, -0.73, 0.02)] },
    sniper: { muzzle: 1.08, parts: [
      bx(W, 0.05, 0.4, 0.08, -0.3, 0.035), cy(B, 0.012, 0.55, -0.78, 0.055), bx(D, 0.05, 0.2, 0.07, -0.43, 0.045),
      cy(B, 0.028, 0.3, -0.4, 0.12), cy(A, 0.032, 0.03, -0.26, 0.12), cy(A, 0.032, 0.03, -0.55, 0.12),
      bx(B, 0.03, 0.05, 0.1, -0.24, -0.02, -0.25), bx(W, 0.046, 0.22, 0.09, -0.02, 0.02, 0.1)] },
    rpg: { muzzle: 0.75, parts: [
      cy(0x4b5320, 0.055, 1.05, -0.3, 0.1), cy(B, 0.065, 0.12, -0.8, 0.1), cy(B, 0.06, 0.1, 0.2, 0.1),
      bx(B, 0.03, 0.05, 0.12, -0.25, 0.0, -0.2), bx(B, 0.03, 0.05, 0.1, -0.05, 0.0, -0.2), bx(D, 0.03, 0.1, 0.05, -0.35, 0.17)] },
    grenade: { muzzle: 0.3, parts: [
      piece(new THREE.SphereGeometry(0.055, 10, 8), 0x3b4423, 0, -0.3, 0.02, 1, 1.2, 1), bx(A, 0.03, 0.04, 0.03, -0.24, 0.02), bx(A, 0.01, 0.06, 0.012, -0.25, 0.05)] },
  };
  const out = {};
  for (const k in defs) {
    const mesh = new THREE.Mesh(mergeGeometries(defs[k].parts), gunMat);
    mesh.castShadow = true; mesh.visible = false; mesh.raycast = () => {};
    out[k] = { mesh, muzzle: defs[k].muzzle };
  }
  return out;
}

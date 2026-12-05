// Entrar a (casi) cualquier edificio: cada torre, hotel, edificio y casa de la ciudad tiene una puerta.
// Al entrar (F / SUBIR) pasas a un interior "de bolsillo" según el tipo de edificio: vestíbulo de torre
// con ascensor al penthouse, casa, o el Casino Caribe. Los interiores están construidos muy por debajo del mar
// (y = POCKET.y) y al salir vuelves a la puerta por la que entraste.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { G } from './state.js';
import { BLDGS, ROADS, MX, MZ, NX, NZ, POCKET, MATS, sign } from './world.js';
import { Frame, shell, setYO, signAt, mat, IMATS, ctex, lit, grain, box } from './interiors.js';
import { pointInside, addBox } from './collision.js';
import { makeHuman, animateHuman } from './models.js';
import { Marker } from './missions.js';
import { HUD } from './hud.js';
import { sfx } from './audio.js';

export const DOORS = [];
export const ROOMS = {};
const NPCS = [];
const Y = POCKET.y;

// ---------- materiales propios ----------
function addMats() {
  const IM = IMATS();
  const sky = ctex(1024, 256, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#3d7fd1'); g.addColorStop(0.55, '#9cc8ef'); g.addColorStop(0.7, '#f5d9a8'); g.addColorStop(0.72, '#1d6fa3'); g.addColorStop(1, '#0d4f7a');
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    // edificios lejanos con ventanas
    for (let i = 0; i < 46; i++) {
      const bw = 14 + Math.random() * 30, bh = 20 + Math.random() * 120, bx = Math.random() * w;
      x.fillStyle = `rgba(${40 + Math.random() * 30},${55 + Math.random() * 30},${80 + Math.random() * 30},0.92)`;
      x.fillRect(bx, h * 0.71 - bh, bw, bh);
      x.fillStyle = 'rgba(255,240,190,.55)';
      for (let yy = h * 0.71 - bh + 4; yy < h * 0.71 - 4; yy += 6) for (let xx = bx + 2; xx < bx + bw - 3; xx += 5) if (Math.random() < 0.35) x.fillRect(xx, yy, 2, 3);
    }
    x.fillStyle = 'rgba(255,255,255,.25)'; for (let i = 0; i < 60; i++) x.fillRect(Math.random() * w, h * 0.74 + Math.random() * h * 0.25, 8 + Math.random() * 20, 1);
    for (let k = 0; k < 6; k++) { x.fillStyle = 'rgba(255,255,255,.7)'; const cx = Math.random() * w, cy = 20 + Math.random() * 60; for (let j = 0; j < 6; j++) { x.beginPath(); x.arc(cx + j * 14, cy + Math.sin(j) * 5, 12, 0, 7); x.fill(); } }
  }, false);
  const slot = ctex(128, 256, (x, w, h) => {
    x.fillStyle = '#1a1030'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#ffcf33'; x.fillRect(6, 6, w - 12, 30); x.fillStyle = '#8a1538'; x.font = 'bold 20px Impact'; x.textAlign = 'center'; x.fillText('JACKPOT', w / 2, 29);
    x.fillStyle = '#f6f3ea'; x.fillRect(12, 60, w - 24, 70);
    const sy = ['7', '♦', '★', '7', '♣', '$'];
    x.font = 'bold 30px Arial';
    for (let i = 0; i < 3; i++) { x.fillStyle = ['#e5383b', '#3a86ff', '#ffb703'][i]; x.fillText(sy[Math.floor(Math.random() * sy.length)], 27 + i * 37, 108); }
    x.strokeStyle = '#ffcf33'; x.lineWidth = 3; x.strokeRect(12, 60, w - 24, 70);
    for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#25e3ff' : '#ff2fb4'; x.beginPath(); x.arc(14 + i * 14.3, 46, 4, 0, 7); x.fill(); }
    x.fillStyle = '#333'; x.fillRect(16, 150, w - 32, 22); x.fillStyle = '#e5383b'; x.fillRect(22, 154, 22, 14); x.fillStyle = '#2ec4b6'; x.fillRect(52, 154, 22, 14); x.fillStyle = '#ffb703'; x.fillRect(82, 154, 22, 14);
    x.fillStyle = '#2a1f45'; x.fillRect(10, 190, w - 20, 60);
  }, false);
  const carpet = ctex(256, 256, (x, w, h) => {
    x.fillStyle = '#5a0f24'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      const cx = i * 64 + 32, cy = j * 64 + 32;
      x.fillStyle = (i + j) % 2 ? '#c9a227' : '#1d6f7a';
      x.beginPath(); x.moveTo(cx, cy - 20); x.lineTo(cx + 20, cy); x.lineTo(cx, cy + 20); x.lineTo(cx - 20, cy); x.fill();
      x.fillStyle = '#5a0f24'; x.beginPath(); x.arc(cx, cy, 7, 0, 7); x.fill();
      x.strokeStyle = 'rgba(201,162,39,.5)'; x.lineWidth = 2; x.strokeRect(i * 64 + 3, j * 64 + 3, 58, 58);
    }
    grain(x, w, h, 0.12, 4000);
  });
  const felt = ctex(128, 128, (x, w, h) => { x.fillStyle = '#0d6b3a'; x.fillRect(0, 0, w, h); grain(x, w, h, 0.1, 1200); x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 2; x.beginPath(); x.arc(w / 2, h * 1.05, h * 0.75, Math.PI * 1.15, Math.PI * 1.85); x.stroke(); });
  const casWall = ctex(256, 256, (x, w, h) => {
    x.fillStyle = '#2a0b1f'; x.fillRect(0, 0, w, h); grain(x, w, h, 0.06, 1500);
    x.fillStyle = '#c9a227'; x.fillRect(0, h * 0.3, w, 4); x.fillRect(0, h * 0.75, w, 6);
    x.fillStyle = 'rgba(201,162,39,.35)'; for (let i = 0; i < 8; i++) x.fillRect(i * 32 + 14, h * 0.32, 3, h * 0.42);
  });
  const casWallE = ctex(256, 256, (x, w, h) => { x.fillStyle = '#12050e'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffcf33'; x.fillRect(0, h * 0.3, w, 4); x.fillStyle = '#ff2fb4'; x.fillRect(0, h * 0.75, w, 6); });
  const plant = ctex(64, 64, (x, w, h) => { x.fillStyle = '#2f7d32'; x.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { x.fillStyle = Math.random() < 0.5 ? '#3f9a3f' : '#1f5f22'; x.fillRect(Math.random() * w, Math.random() * h, 3, 5); } });
  const bed = ctex(128, 128, (x, w, h) => { x.fillStyle = '#f4f1ea'; x.fillRect(0, 0, w, h); x.fillStyle = '#3a6ea5'; x.fillRect(0, h * 0.35, w, h * 0.65); x.fillStyle = 'rgba(255,255,255,.3)'; for (let i = 0; i < 8; i++) x.fillRect(0, h * 0.4 + i * 9, w, 2); grain(x, w, h, 0.05, 500); });
  const tv = ctex(256, 144, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#0b3d91'); g.addColorStop(1, '#25e3ff'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = '#c8102e'; x.fillRect(0, h - 30, w, 30); x.fillStyle = '#fff'; x.font = 'bold 18px Arial'; x.fillText('NOTICIAS PUNTA CANA · EN VIVO', 8, h - 9);
    x.fillStyle = 'rgba(255,255,255,.85)'; x.font = 'bold 28px Impact'; x.fillText('¡OLA DE CALOR!', 20, 50);
  }, false);
  const doorIn = ctex(128, 256, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#fffbe8'); g.addColorStop(1, '#d9ecff'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = '#3a3f47'; x.fillRect(0, 0, w, 8); x.fillRect(0, 0, 8, h); x.fillRect(w - 8, 0, 8, h); x.fillRect(w / 2 - 3, 0, 6, h); x.fillRect(0, h - 10, w, 10);
    x.fillStyle = '#c0c4ca'; x.fillRect(w / 2 - 14, h * 0.45, 6, 40); x.fillRect(w / 2 + 8, h * 0.45, 6, 40);
  }, false);
  const doorWood = ctex(64, 128, (x, w, h) => {
    x.fillStyle = '#7a4a26'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) { x.strokeStyle = `rgba(0,0,0,${Math.random() * 0.2})`; x.beginPath(); const xx = Math.random() * w; x.moveTo(xx, 0); x.lineTo(xx + 2, h); x.stroke(); }
    x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 3; x.strokeRect(8, 10, w - 16, 48); x.strokeRect(8, 68, w - 16, 50);
    x.fillStyle = '#d4a017'; x.beginPath(); x.arc(w - 12, h * 0.52, 3.5, 0, 7); x.fill();
  }, false);
  const doorGlass = ctex(128, 128, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#ffe3a6'); g.addColorStop(1, '#c79a52'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = 'rgba(255,255,255,.25)'; x.beginPath(); x.moveTo(10, 0); x.lineTo(40, 0); x.lineTo(10, h); x.lineTo(-20, h); x.fill();
    x.fillStyle = '#2b2f36'; x.fillRect(w / 2 - 3, 0, 6, h); x.fillStyle = '#c0c4ca'; x.fillRect(w / 2 - 12, h * 0.4, 5, 30); x.fillRect(w / 2 + 7, h * 0.4, 5, 30);
  }, false);
  Object.assign(IM, {
    pSky: new THREE.MeshBasicMaterial({ map: sky }),
    pSlot: new THREE.MeshStandardMaterial({ map: slot, emissive: 0xffffff, emissiveMap: slot, emissiveIntensity: 1.1, roughness: 0.4 }),
    pCarpet: lit(carpet, 0.32, { roughness: 0.95 }),
    pFelt: lit(felt, 0.3, { roughness: 0.95 }),
    pCasWall: new THREE.MeshStandardMaterial({ map: casWall, emissive: 0xffffff, emissiveMap: casWallE, emissiveIntensity: 1.1, roughness: 0.7 }),
    pPlant: lit(plant, 0.3),
    pBed: lit(bed, 0.32),
    pTV: new THREE.MeshBasicMaterial({ map: tv }),
    pDoorIn: new THREE.MeshStandardMaterial({ map: doorIn, emissive: 0xffffff, emissiveMap: doorIn, emissiveIntensity: 0.9 }),
    pDoorWood: new THREE.MeshStandardMaterial({ map: doorWood, roughness: 0.6 }),
    pDoorGlass: new THREE.MeshStandardMaterial({ map: doorGlass, emissive: 0xffffff, emissiveMap: doorGlass, emissiveIntensity: 0.55, roughness: 0.1, metalness: 0.3 }),
    pFrame: new THREE.MeshStandardMaterial({ color: 0x2b2f36, metalness: 0.7, roughness: 0.35 }),
    pGold: new THREE.MeshStandardMaterial({ color: 0xd4a017, metalness: 0.9, roughness: 0.25, emissive: 0x3a2a00 }),
  });
}

// ---------- gente quieta dentro ----------
function npc(F, f, r, look, face = 0, act = 'idle') {
  const m = makeHuman({ noShadow: true, ...look });
  const [x, z] = F.p(f, r);
  m.root.position.set(x, Y + 0.03, z);
  m.root.rotation.y = F.yaw() + face;
  G.scene.add(m.root);
  const n = { m, act, ph: Math.random() * 6, x, z };
  NPCS.push(n);
  return n;
}
const plantAt = (F, f, r, h = 1.6) => { F.box('iBlack', f - 0.35, f + 0.35, r - 0.35, r + 0.35, 0, 0.6, { collide: true }); F.box('pPlant', f - 0.5, f + 0.5, r - 0.5, r + 0.5, 0.6, h, { s: 1 }); };
const closeDoor = (F, k = 'pDoorIn', dw = 2.4, dh = 3) => F.box(k, -0.28, -0.02, -dw / 2, dw / 2, 0, dh, { collide: true, s: dw, vs: dh, fit: k !== 'iSteel' });

// ---------- interiores ----------
function buildLobby() {
  const F = new Frame(600, -60, 0, 1), W = 26, D = 20, H = 6;
  const I = shell(F, W, D, H, { id: 'p_lobby', ext: 'iWallBank', int: 'iWallBank', floor: 'iMarble', fs: 3, ceil: 'iCeil', door: 3.2, doorH: 3.4, vs: 6 });
  closeDoor(F, 'pDoorIn', 3.2, 3.4);
  F.box('iRug', -9, -2.5, -4, 4, 0.105, 0.12, { top: 'iRug', ts: 100, bottom: false });
  // recepción
  F.box('iWoodDark', -12.2, -11.2, -4.5, 4.5, 0, 1.15, { collide: true, top: 'iMarble' });
  F.box('iWoodDark', -11.2, -10.6, -4.5, -3.9, 0, 1.15, { collide: true, top: 'iMarble' });
  F.box('iBlack', -12.0, -11.7, -1.0, -0.2, 1.15, 1.55, {});
  signAt(F, -D + 0.36, 0, 4.0, 7, 1.1, 'RECEPCIÓN · BIENVENIDOS', '#1c1c1c', '#ffd700', 1.0);
  // columnas doradas
  for (const r of [-7.5, 7.5]) for (const f of [-5, -14]) { F.box('gold', f - 0.45, f + 0.45, r - 0.45, r + 0.45, 0, H, { collide: true, s: 1 }); }
  // sofás y mesitas
  for (const r of [-10, 10]) {
    F.box('iSofa', -8, -3.5, r - 0.7, r + 0.7, 0, 0.5, { collide: true, s: 1 });
    F.box('iSofa', -8, -3.5, r + Math.sign(r) * 0.5, r + Math.sign(r) * 0.9, 0.5, 1.1, { s: 1 });
    F.box('iMarble', -6.6, -4.9, r - Math.sign(r) * 2.2 - 0.5, r - Math.sign(r) * 2.2 + 0.5, 0, 0.45, { collide: true });
  }
  for (const [f, r] of [[-1.5, -11.6], [-1.5, 11.6], [-18.5, -11.6], [-18.5, 11.6]]) plantAt(F, f, r, 2.2);
  // ascensores
  for (const r of [-8.5, 8.5]) {
    F.box('pGold', -D + 0.3, -D + 0.5, r - 1.3, r + 1.3, 0, 3.0, {});
    F.box('iSteel', -D + 0.5, -D + 0.6, r - 1.05, r + 1.05, 0, 2.7, {});
    F.box('iBlack', -D + 0.5, -D + 0.62, r - 0.02, r + 0.02, 0, 2.7, {});
  }
  signAt(F, -D + 0.62, 8.5, 3.35, 2.2, 0.45, '▲ PENTHOUSE', '#111', '#ffd34d', 1.1);
  signAt(F, -D + 0.62, -8.5, 3.35, 2.2, 0.45, '▲ OFICINAS', '#111', '#8fd3ff', 1.1);
  npc(F, -12.9, -2, { shirt: 0x1d3557, pants: 0x111111, hair: 0x2b1a0e, female: true, hairStyle: 'bun' });
  npc(F, -17.5, 6, { shirt: 0x111111, pants: 0x111111, female: false, cap: 0x111111 }, 0);
  npc(F, -5.8, -9.4, { female: Math.random() < 0.5 }, -Math.PI / 2);
  const exit = F.v(-0.9, 0), spawn = F.v(-2.6, 0), elev = F.v(-D + 1.5, 8.5), elevOut = F.v(-D + 2.8, 8.5), elev2 = F.v(-D + 1.5, -8.5);
  ROOMS.lobby = { I, F, spawn, h: F.yaw() + Math.PI, exit, marks: [
    { at: exit, r: 0.9, go: 'out', label: 'Salir' },
    { at: elev, r: 0.9, go: 'pent', label: 'Ascensor · Penthouse' },
    { at: elev2, r: 0.9, go: 'pent', label: 'Ascensor' },
  ], elevOut, title: (d) => d.label };
}

function buildPenthouse() {
  const F = new Frame(642, -58, 0, 1), W = 24, D = 18, H = 4.6;
  const I = shell(F, W, D, H, { id: 'p_pent', ext: 'iWall', int: 'iWall', floor: 'iCounter', fs: 2, ceil: 'iCeil', door: 2.4, doorH: 2.8, vs: 4.6 });
  // ascensor en la puerta
  closeDoor(F, 'iSteel', 2.4, 2.8);
  F.box('pGold', -0.32, -0.25, -1.5, 1.5, 2.8, 3.1, {});
  // ventanal con vista a la ciudad y al mar (pared del fondo y lados)
  F.box('pSky', -D + 0.3, -D + 0.34, -W / 2 + 0.3, W / 2 - 0.3, 0.35, H - 0.15, { fit: true });
  for (let r = -W / 2 + 0.3; r <= W / 2 - 0.2; r += 3.4) F.box('iBlack', -D + 0.34, -D + 0.45, r - 0.06, r + 0.06, 0.35, H - 0.15, {});
  F.box('iBlack', -D + 0.34, -D + 0.6, -W / 2 + 0.3, W / 2 - 0.3, 0.1, 0.35, {});
  // sala
  F.box('iRug', -14, -7, -6, 3, 0.105, 0.12, { top: 'iRug', ts: 100, bottom: false });
  F.box('iSofa', -13.2, -12.2, -6, 2, 0, 0.5, { collide: true, s: 1 }); F.box('iSofa', -13.8, -13.2, -6, 2, 0.5, 1.1, { s: 1 });
  F.box('iSofa', -12.2, -8, -6.5, -5.5, 0, 0.5, { collide: true, s: 1 });
  F.box('iMarble', -11.2, -9.6, -3.5, -0.5, 0, 0.42, { collide: true });
  // tele en la pared lateral
  F.box('iBlack', -12, -8, W / 2 - 0.42, W / 2 - 0.3, 1.1, 3.2, {}); F.box('pTV', -11.85, -8.15, W / 2 - 0.44, W / 2 - 0.42, 1.22, 3.08, { fit: true });
  F.box('iWoodDark', -12.5, -7.5, W / 2 - 1, W / 2 - 0.3, 0, 0.6, { collide: true });
  // cocina con isla
  F.box('iWoodDark', -4.5, -1.2, -W / 2 + 0.3, -W / 2 + 1, 0, 0.95, { collide: true, top: 'iMarble' });
  F.box('iMarble', -6, -3.5, -7.5, -5.5, 0, 0.95, { collide: true, top: 'iMarble' });
  F.box('iSteel', -1.2, -0.4, -W / 2 + 0.3, -W / 2 + 1.1, 0, 2.1, { collide: true });
  // cama y mesas de noche
  F.box('iWoodDark', -16.8, -13.8, W / 2 - 5.2, W / 2 - 3, 0, 0.55, { collide: true, top: 'pBed' });
  F.box('iWoodDark', -17.4, -16.8, W / 2 - 5.4, W / 2 - 2.8, 0, 1.4, {});
  // bar
  F.box('iCounter', -4, -2.6, 5, 9, 0, 1.1, { collide: true, top: 'iWoodDark' });
  F.box('iBottles', -1.0, -0.4, 5, 9, 0.9, 2.4, { s: 2, vs: 1.5 });
  for (const [f, r] of [[-2, -10.6], [-16.5, -10.6], [-2, 10.6]]) plantAt(F, f, r, 2.0);
  const exit = F.v(-1.0, 0), spawn = F.v(-2.6, 0), bed = F.v(-15.3, W / 2 - 4.1);
  ROOMS.pent = { I, F, spawn, h: F.yaw() + Math.PI, marks: [
    { at: exit, r: 0.9, go: 'lobbyElev', label: 'Ascensor · Vestíbulo' },
    { at: F.v(-12.5, W / 2 - 4.1), r: 0.8, go: 'sleep', label: 'Descansar' },
  ], title: () => 'Penthouse · Vista al mar', bed };
}

function buildHouse() {
  const F = new Frame(600, 4, 0, 1), W = 14, D = 12, H = 3.6;
  const I = shell(F, W, D, H, { id: 'p_house', ext: 'iWall', int: 'iWall', floor: 'iCounter', fs: 2, ceil: 'iCeil', door: 1.4, doorH: 2.4, vs: 3.6 });
  closeDoor(F, 'pDoorWood', 1.4, 2.4);
  F.box('iRug', -6.5, -2.5, -5.5, -1.5, 0.105, 0.12, { top: 'iRug', ts: 100, bottom: false });
  F.box('iSofa', -6.8, -6.0, -6.5, -1.5, 0, 0.5, { collide: true, s: 1 }); F.box('iSofa', -7.2, -6.8, -6.5, -1.5, 0.5, 1.0, { s: 1 });
  F.box('iWoodDark', -3.1, -2.6, -6.4, -1.6, 0, 0.6, { collide: true });
  F.box('iBlack', -3.0, -2.75, -5.2, -2.8, 0.6, 1.9, {}); F.box('pTV', -2.76, -2.74, -5.1, -2.9, 0.7, 1.8, { fit: true });
  // cocina
  F.box('iWoodDark', -D + 0.3, -D + 1.0, 1.5, 6.6, 0, 0.95, { collide: true, top: 'iMarble' });
  F.box('iSteel', -D + 0.3, -D + 1.1, 0.5, 1.4, 0, 1.9, { collide: true });
  F.box('iCounter', -7.6, -5.8, 2.4, 4.4, 0, 0.78, { collide: true });
  // cuarto
  F.box('iWall', -D, -7, -1.0, -0.8, 0, H, { collide: true, s: 3, vs: 3.6 });
  F.box('iWoodDark', -11.6, -9.4, -6.5, -4.2, 0, 0.55, { collide: true, top: 'pBed' });
  plantAt(F, -1.2, 6.2, 1.5);
  npc(F, -5, 3, { female: Math.random() < 0.5 }, Math.PI);
  const exit = F.v(-0.9, 0), spawn = F.v(-2.4, 0);
  ROOMS.house = { I, F, spawn, h: F.yaw() + Math.PI, marks: [
    { at: exit, r: 0.8, go: 'out', label: 'Salir' },
    { at: F.v(-10.5, -3.6), r: 0.8, go: 'sleep', label: 'Descansar' },
  ], title: () => 'Casa', greet: ['<b>Señora:</b> ¿Y tú quién eres? ¡Mira, sal de mi casa!', '<b>Vecino:</b> Klk… ¿tú eres el del cable? La tele está ahí.', '<b>Don Julio:</b> Si vienes por el dominó, llegaste temprano.'] };
}

// Casino Caribe por dentro: tragamonedas, mesas, bar, caja y bóveda (para el golpe con amigos)
function buildCasino() {
  const F = new Frame(640, 44, 0, 1), W = 40, D = 34, H = 7.5;
  const I = shell(F, W, D, H, { id: 'p_casino', ext: 'pCasWall', int: 'pCasWall', floor: 'pCarpet', fs: 4, ceil: 'iCeil', door: 4.4, doorH: 3.6, vs: 7.5 });
  closeDoor(F, 'pDoorGlass', 4.4, 3.6);
  signAt(F, -D + 6.9, 0, 5.3, 12, 1.8, '♠ CASINO CARIBE ♦ CAJA', '#2a0b1f', '#ffd700', 1.3);
  // tragamonedas: dos bancos espalda con espalda a cada lado del pasillo
  for (const side of [-1, 1]) for (const f0 of [-6, -11]) {
    for (let k = 0; k < 7; k++) {
      const r = side * (4.5 + k * 1.05);
      for (const face of [1, -1]) {
        const f = f0 + face * 0.42;
        F.box('iBlack', f - 0.36, f + 0.36, r - 0.45, r + 0.45, 0, 1.75, { collide: true });
        F.box('pSlot', face > 0 ? f + 0.36 : f - 0.4, face > 0 ? f + 0.4 : f - 0.36, r - 0.4, r + 0.4, 0.45, 1.72, { fit: true });
        F.box('pGold', f - 0.38, f + 0.38, r - 0.47, r + 0.47, 1.75, 1.85, {});
      }
    }
  }
  // mesas de cartas y ruleta
  for (const r of [-10, 10]) for (const f of [-17, -22.5]) {
    F.box('iWoodDark', f - 0.75, f + 0.75, r - 1.6, r + 1.6, 0, 0.82, { collide: true, top: 'pFelt' });
    F.box('pGold', f - 0.8, f + 0.8, r - 1.65, r + 1.65, 0.82, 0.88, { top: 'pFelt' });
    npc(F, f - 1.25, r, { shirt: 0xffffff, pants: 0x111111, female: Math.random() < 0.4, chain: false }, 0); // crupier
    for (const dr of [-1, 0.2, 1.3]) if (Math.random() < 0.8) npc(F, f + 1.3, r + dr, {}, Math.PI, 'play');
  }
  // gente en las tragamonedas
  for (let i = 0; i < 9; i++) {
    const side = i % 2 ? 1 : -1, k = Math.floor(Math.random() * 7), f0 = Math.random() < 0.5 ? -6 : -11, face = Math.random() < 0.5 ? 1 : -1;
    npc(F, f0 + face * 1.25, side * (4.5 + k * 1.05), {}, face > 0 ? Math.PI : 0, 'play');
  }
  // bar a la izquierda
  F.box('iCounter', -24, -14, -W / 2 + 2.4, -W / 2 + 3.2, 0, 1.1, { collide: true, top: 'iWoodDark' });
  F.box('iBottles', -24, -14, -W / 2 + 0.3, -W / 2 + 0.8, 0, 2.8, { s: 3, vs: 2.8 });
  npc(F, -19, -W / 2 + 1.6, { shirt: 0x111111, pants: 0x111111 }, -Math.PI / 2);
  for (const [f, r] of [[-1.5, -18.3], [-1.5, 18.3], [-14, 18.3]]) plantAt(F, f, r, 2.4);
  // caja con vidrio (de r = -W/2 a 8) y puerta del personal (r 8..10.5)
  const cf = -27.8;
  F.box('iCounter', cf - 0.5, cf + 0.5, -W / 2 + 0.3, 8, 0, 1.15, { collide: true, ch: 3, top: 'iMarble' });
  F.box('iGlass', cf - 0.05, cf + 0.05, -W / 2 + 0.3, 8, 1.15, 3.0, {});
  F.box('pCasWall', cf - 0.5, cf + 0.5, 10.5, W / 2 - 0.3, 0, H, { collide: true, s: 3, vs: 7.5 });
  F.box('pCasWall', cf - 0.5, cf + 0.5, -W / 2 + 0.3, 10.5, 3.0, H, { s: 3, vs: 7.5 });
  for (const r of [-12, -5, 2]) npc(F, cf - 1.3, r, { shirt: 0x8a1538, pants: 0x111111, female: Math.random() < 0.5 }, 0);
  // puerta del personal (se abre durante el golpe)
  const sd = new THREE.Mesh(new THREE.BoxGeometry(2.5, 3, 0.15), mat('iSteel'));
  { const [x, z] = F.p(cf, 9.25); sd.position.set(x, Y + 1.5, z); sd.rotation.y = F.yaw(); G.scene.add(sd); G.buildingMeshes.push(sd); }
  const [sx0, sz0, sx1, sz1] = F.rect(cf - 0.3, cf + 0.3, 8, 10.5);
  const staffCol = addBox(sx0, sz0, sx1, sz1, Y + 3);
  // bóveda al fondo, centrada
  const vf = -31.4;
  F.box('iSteel', vf - 0.6, vf, -6, -1.6, 0, H, { collide: true, s: 2 });
  F.box('iSteel', vf - 0.6, vf, 1.6, 6, 0, H, { collide: true, s: 2 });
  F.box('iSteel', vf - 0.6, vf, -1.6, 1.6, 3.2, H, { s: 2 });
  F.box('iSteel', -D + 0.3, vf, -6.4, -6, 0, H, { collide: true, s: 2 });
  F.box('iSteel', -D + 0.3, vf, 6, 6.4, 0, H, { collide: true, s: 2 });
  F.box('iSteel', -D + 0.3, vf - 0.6, -6, 6, 0.105, 0.13, { top: 'iSteel', ts: 2, bottom: false });
  for (const r of [-4.6, 4.6]) for (let lv = 0; lv < 3; lv++) F.box('gold', -33.4, -32.2, r - 0.9, r + 0.9, 0.3 + lv * 0.6, 0.55 + lv * 0.6, {});
  const vd = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3.2, 0.5), mat('iSteel'));
  { const [x, z] = F.p(vf - 0.3, 0); vd.position.set(x, Y + 1.6, z); vd.rotation.y = F.yaw(); vd.castShadow = true; G.scene.add(vd); G.buildingMeshes.push(vd); }
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.07, 8, 24), mat('pGold'));
  vd.add(wheel); wheel.position.z = 0.3;
  const [vx0, vz0, vx1, vz1] = F.rect(vf - 0.6, vf, -1.6, 1.6);
  const vaultCol = addBox(vx0, vz0, vx1, vz1, Y + 3.2);
  // carritos con dinero en la bóveda
  const carts = [];
  for (const [f, r] of [[-32.4, -2.4], [-32.4, 2.4], [-33.2, 0], [-32.2, 0]]) {
    const g = new THREE.Group();
    const cart = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.5, 0.7), mat('iSteel')); cart.position.y = 0.4; g.add(cart);
    for (let i = 0; i < 6; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.13, 0.2), mat('iCash')); c.position.set(-0.32 + (i % 3) * 0.32, 0.72 + Math.floor(i / 3) * 0.14, (i % 2 ? 0.12 : -0.12)); g.add(c); }
    const [x, z] = F.p(f, r); g.position.set(x, Y, z); g.rotation.y = F.yaw();
    G.scene.add(g); carts.push({ g, x, z });
  }
  const guards = [npc(F, -26.2, 13, { shirt: 0x111111, pants: 0x111111, cap: 0x111111, shades: true }, 0), npc(F, -2.5, 3.2, { shirt: 0x111111, pants: 0x111111, cap: 0x111111, shades: true }, Math.PI)];
  const exit = F.v(-1.0, 0), spawn = F.v(-2.8, 0);
  ROOMS.casino = { I, F, spawn, h: F.yaw() + Math.PI, marks: [{ at: exit, r: 1.2, go: 'out', label: 'Salir' }], title: () => 'Casino Caribe',
    heist: { staffDoor: sd, staffCol, vaultDoor: vd, vaultCol, carts, guards, panel: F.v(vf + 1.1, 0), guardSpots: [F.v(-29.5, 4), F.v(-30, -4.5), F.v(-25.5, 14)], vaultBase: vd.position.clone(), staffBase: sd.position.clone(), F } };
}

// ---------- puertas en los edificios de la ciudad ----------
const roadDist = (x, z) => { let m = 1e9; if (z < -700 && x < -60) { for (const r of NX) m = Math.min(m, Math.abs(x - r)); for (const r of NZ) m = Math.min(m, Math.abs(z - r)); return m; } if (z < -700) { for (const r of MX) m = Math.min(m, Math.abs(x - r)); for (const r of MZ) m = Math.min(m, Math.abs(z - r)); return m; } for (const r of ROADS) { m = Math.min(m, Math.abs(x - r), Math.abs(z - r)); } return m; };
// ---------- locales comerciales a pie de calle ----------
// a los lados de la puerta de cada edificio: vidriera iluminada, toldo de color y letrero con nombre
const SHOP_NAMES = ['Colmado La Esquina', 'Farmacia Caribe', 'Barbería El Tíguere', 'Pica Pollo Don Luis', 'Banca La Suerte', 'Cafetería Mamá Tingó', 'Repuestos Bávaro', 'Heladería Coco Loco', 'Super Mercado Plaza', 'Boutique Arena', 'Celulares Express', 'Pizzería Bella Vista', 'Óptica Sol', 'Ferretería El Clavo', 'Panadería Los Primos', 'Tienda de Surf Macao'];
const AWN = [0xc8102e, 0x1d6f6a, 0x1f4fa8, 0xe8a20c, 0x2e7d32, 0x6a1b9a];
let _shopM = null;
function shopMats() {
  if (_shopM) return _shopM;
  _shopM = {};
  AWN.forEach((c, i) => {
    const t = ctex(64, 64, (x, w, h) => { for (let k = 0; k < 8; k++) { x.fillStyle = k % 2 ? '#f4f1ea' : '#' + c.toString(16).padStart(6, '0'); x.fillRect(k * 8, 0, 8, h); } });
    _shopM['awn' + i] = new THREE.MeshStandardMaterial({ map: t, roughness: 0.85, side: THREE.DoubleSide });
  });
  // vidriera: estantes y productos iluminados detrás del vidrio
  const win = ctex(256, 128, (x, w, h) => {
    x.fillStyle = '#2a2622'; x.fillRect(0, 0, w, h);
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,240,200,.55)'); g.addColorStop(1, 'rgba(255,220,160,.15)');
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (let r = 0; r < 3; r++) {
      x.fillStyle = '#5a4a3a'; x.fillRect(0, 30 + r * 34, w, 4);
      for (let i = 0; i < 26; i++) { x.fillStyle = `hsl(${Math.random() * 360},60%,${45 + Math.random() * 25}%)`; const bw = 4 + Math.random() * 6; x.fillRect(i * 10 + Math.random() * 3, 30 + r * 34 - 8 - Math.random() * 12, bw, 20); }
    }
    x.fillStyle = 'rgba(255,255,255,.18)'; x.beginPath(); x.moveTo(30, 0); x.lineTo(80, 0); x.lineTo(30, h); x.lineTo(0, h); x.fill();
    x.strokeStyle = '#111'; x.lineWidth = 6; x.strokeRect(0, 0, w, h); x.fillStyle = '#111'; x.fillRect(w / 2 - 3, 0, 6, h);
  });
  _shopM.shopWin = new THREE.MeshStandardMaterial({ map: win, emissive: 0xffffff, emissiveMap: win, emissiveIntensity: 0.5, roughness: 0.12, metalness: 0.2 });
  // letreros: un solo atlas con todos los nombres (una sola malla para toda la ciudad)
  const N = SHOP_NAMES.length;
  const atlas = ctex(512, 64 * N, (x, w, h) => {
    SHOP_NAMES.forEach((nm, i) => {
      const y = i * 64, c = AWN[i % AWN.length];
      x.fillStyle = '#' + c.toString(16).padStart(6, '0'); x.fillRect(0, y, w, 64);
      x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(0, y + 54, w, 10);
      x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
      let sz = 40; x.font = `bold ${sz}px Arial Black, Arial`;
      while (x.measureText(nm).width > w - 24 && sz > 16) { sz -= 2; x.font = `bold ${sz}px Arial Black, Arial`; }
      x.fillText(nm, w / 2, y + 30);
    });
  });
  atlas.wrapS = atlas.wrapT = THREE.ClampToEdgeWrapping;
  _shopM.shopSign = new THREE.MeshStandardMaterial({ map: atlas, emissive: 0xffffff, emissiveMap: atlas, emissiveIntensity: 0.45, roughness: 0.5 });
  return _shopM;
}
let shopN = 0;
function shopfronts(d, len, add) {
  const room = (len - 5.5) / 2; // espacio a cada lado de la puerta
  if (room < 4) return;
  const sw = Math.min(8, room - 0.8), tx = -d.nz, tz = d.nx, rot = Math.atan2(d.nx, d.nz);
  const place = (geo, along, y, out) => {
    const m = new THREE.Matrix4().makeRotationY(rot);
    m.setPosition(d.fx + d.nx * out + tx * along, y, d.fz + d.nz * out + tz * along);
    geo.applyMatrix4(m); return geo;
  };
  for (const sg of [-1, 1]) {
    const along = sg * (2.9 + sw / 2), i = shopN++, ni = i % SHOP_NAMES.length, N = SHOP_NAMES.length;
    add('shopWin', place(new THREE.BoxGeometry(sw, 2.9, 0.12), along, 1.75, 0.07));
    add('pFrame', place(new THREE.BoxGeometry(sw + 0.3, 0.3, 0.2), along, 0.15, 0.1));
    // toldo inclinado
    const aw = new THREE.PlaneGeometry(sw + 0.2, 1.7); aw.rotateX(-Math.PI / 2 + 0.42);
    add('awn' + (i % AWN.length), place(aw, along, 3.65, 0.85));
    // letrero (UV a la fila del atlas)
    const sgn = new THREE.BoxGeometry(sw * 0.9, 0.75, 0.1).toNonIndexed();
    const uv = sgn.attributes.uv;
    for (let k = 0; k < uv.count; k++) uv.setY(k, (N - 1 - ni + uv.getY(k)) / N);
    add('shopSign', place(sgn, along, 4.55, 0.1));
  }
}

function placeDoors() {
  const parts = {};
  const add = (k, geo) => (parts[k] || (parts[k] = [])).push(geo);
  const bx = (k, d, w, h, depth, y, off = 0) => {
    const g = new THREE.BoxGeometry(w, h, depth);
    const m = new THREE.Matrix4().makeRotationY(Math.atan2(d.nx, d.nz));
    m.setPosition(d.fx + d.nx * (depth / 2 + off), y + h / 2, d.fz + d.nz * (depth / 2 + off));
    g.applyMatrix4(m); add(k, g);
  };
  for (const b of BLDGS) {
    const house = b.key.startsWith('house') && b.h <= 8;
    const faces = [[1, 0, b.w, b.d], [-1, 0, b.w, b.d], [0, 1, b.d, b.w], [0, -1, b.d, b.w]].map(([nx, nz]) => {
      const fx = b.x + nx * b.w / 2, fz = b.z + nz * b.d / 2;
      return { nx, nz, fx, fz, len: nx ? b.d : b.w, rd: roadDist(fx + nx * 4, fz + nz * 4) };
    }).sort((a, c) => a.rd - c.rd);
    for (const f of faces) {
      if (f.len < (house ? 3 : 6)) continue;
      const ox = f.fx + f.nx * 1.6, oz = f.fz + f.nz * 1.6;
      if (pointInside(ox, oz, 0.5) || pointInside(f.fx + f.nx * 3.5, f.fz + f.nz * 3.5, 0.5)) continue;
      const kind = house ? 'house' : 'lobby';
      const label = b.label || (house ? 'Casa' : b.x >= 358 ? 'Hotel' : b.h > 40 ? (b.key.includes('glass') ? 'Torre de oficinas' : 'Torre de apartamentos') : 'Edificio de apartamentos');
      const d = { x: ox, z: oz, nx: f.nx, nz: f.nz, fx: f.fx, fz: f.fz, room: kind, label };
      DOORS.push(d);
      if (house) {
        bx('pFrame', d, 1.7, 2.6, 0.12, 0);
        bx('pDoorWood', d, 1.3, 2.3, 0.14, 0.02);
        bx('roof', d, 2.2, 0.18, 1.2, 0);
      } else {
        bx('pFrame', d, 3.9, 3.7, 0.16, 0);
        bx('pDoorGlass', d, 3.4, 3.3, 0.18, 0.02);
        bx('pFrame', d, 5.2, 0.25, 2.2, 3.9);
        if (!label.startsWith('Hotel')) shopfronts(d, f.len, add);
      }
      break;
    }
  }
  // Casino Caribe: puerta grande en el frente
  const cd = { x: 380.3, z: -196, nx: -1, nz: 0, fx: 381.85, fz: -196, room: 'casino', label: 'Casino Caribe' };
  DOORS.push(cd);
  bx('pGold', cd, 6, 4.4, 0.12, 0); bx('pDoorGlass', cd, 5, 3.8, 0.14, 0.02);
  for (const k in parts) {
    const g = mergeGeometries(parts[k]);
    const m = new THREE.Mesh(g, mat(k) || MATS[k] || shopMats()[k]);
    m.castShadow = false; m.receiveShadow = true; m.matrixAutoUpdate = false; m.updateMatrix();
    G.scene.add(m);
    for (const p of parts[k]) p.dispose();
  }
}

export function buildPockets() {
  addMats();
  setYO(Y);
  buildLobby(); buildPenthouse(); buildHouse(); buildCasino();
  setYO(0);
  for (const I of [ROOMS.lobby.I, ROOMS.pent.I, ROOMS.house.I, ROOMS.casino.I]) { I.doorRect = [-1e5, -1e5, -1e5, -1e5]; I.pocket = true; }
  for (const k in ROOMS) for (const m of ROOMS[k].marks) { m.mk = new Marker(m.at.x, m.at.z, m.r, m.go === 'out' || m.go === 'lobbyElev' ? 0x3fa9ff : m.go === 'sleep' ? 0x7ee081 : 0xffd34d, 0.35, Y); m.armed = false; }
  placeDoors();
  G.enterDoor = enterDoor;
  G.pocketRoom = () => pocketRoom();
}
G.buildPockets = buildPockets;

// ---------- entrar y salir ----------
function fade() { document.body.classList.add('fade'); setTimeout(() => document.body.classList.remove('fade'), 600); }
function tp(p, h) {
  const P = G.player;
  P.pos.set(p.x, p.y, p.z); P.vy = 0; P.onGround = true; P.heading = P.camYaw = h; P.camPitch = -0.12;
}
export function pocketRoom() {
  const P = G.player; if (!P || P.pos.y > -100) return null;
  for (const k in ROOMS) { const I = ROOMS[k].I; if (P.pos.x > I.x0 - 1 && P.pos.x < I.x1 + 1 && P.pos.z > I.z0 - 1 && P.pos.z < I.z1 + 1) return ROOMS[k]; }
  return null;
}
export function enterDoor(d) {
  const P = G.player;
  if (G.wanted > 0) { G.flashHint && G.flashHint('No puedes entrar con la policía detrás', 2); return; }
  const R = ROOMS[d.room];
  G.lastDoor = d;
  fade(); sfx('door', 0.7);
  tp({ x: R.spawn.x, y: Y, z: R.spawn.z }, R.h);
  for (const m of R.marks) m.armed = false;
  if (R.greet && Math.random() < 0.6) HUD.say(R.greet[Math.floor(Math.random() * R.greet.length)], 3.5);
  else HUD.say(`<b>${R.title(d)}</b>`, 2);
  G.onEnterRoom && G.onEnterRoom(d.room);
}
export function exitBuilding() {
  const P = G.player, R = pocketRoom();
  let d = G.lastDoor;
  if (R === ROOMS.casino && (!d || d.room !== 'casino')) d = DOORS.find((q) => q.room === 'casino');
  fade(); sfx('door', 0.7);
  if (d) tp({ x: d.x + d.nx * 0.6, y: 0, z: d.z + d.nz * 0.6 }, Math.atan2(d.nx, d.nz));
  else tp({ x: 175, y: 0, z: 115 }, 0);
  P.pos.y = 0;
  G.onExitRoom && G.onExitRoom(d ? d.room : null);
}

// ---------- cada cuadro ----------
export function updatePockets(dt) {
  const P = G.player;
  G.doorNear = null;
  for (const n of NPCS) {
    n.ph += dt;
    if (n.act === 'play') { n.m.armR.rotation.x = -1.1 + Math.sin(n.ph * 3) * 0.12; n.m.foreR.rotation.x = -0.6; n.m.armL.rotation.x = -0.9; n.m.foreL.rotation.x = -0.5; }
    else n.m.torso.rotation.y = Math.sin(n.ph * 0.5) * 0.15;
  }
  if (!P || P.dead || P.vehicle) return;
  const p = P.pos;
  if (p.y > -100) {
    let best = null, bd = 2.4;
    for (const d of DOORS) {
      if (Math.abs(d.x - p.x) > 3 || Math.abs(d.z - p.z) > 3) continue;
      const e = Math.hypot(d.x - p.x, d.z - p.z);
      if (e < bd) { bd = e; best = d; }
    }
    G.doorNear = best;
    return;
  }
  const R = pocketRoom();
  if (!R) return;
  for (const m of R.marks) {
    m.mk.update(G.time);
    const d = Math.hypot(p.x - m.at.x, p.z - m.at.z);
    if (d > m.r + 0.9) m.armed = true;
    if (!m.armed || d > m.r) continue;
    m.armed = false;
    if (m.go === 'out') exitBuilding();
    else if (m.go === 'pent') { fade(); sfx('click'); tp({ x: ROOMS.pent.spawn.x, y: Y, z: ROOMS.pent.spawn.z }, ROOMS.pent.h); for (const q of ROOMS.pent.marks) q.armed = false; HUD.say('<b>Penthouse</b> · piso 48', 2); }
    else if (m.go === 'lobbyElev') { fade(); sfx('click'); const L = ROOMS.lobby; tp({ x: L.elevOut.x, y: Y, z: L.elevOut.z }, L.F.yaw()); for (const q of L.marks) q.armed = false; }
    else if (m.go === 'sleep') { P.hp = P.maxHp; HUD.big('DESCANSASTE', '#7ee081', 1.8, 'Salud llena'); fade(); }
  }
}
G.__DOORS = DOORS; G.__ROOMS = ROOMS;

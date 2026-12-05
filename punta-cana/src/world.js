import * as THREE from 'three';
import { buildStore, buildBank, buildJewelry, buildGasStation, buildPharmacy, buildExchange, buildClub, flushInteriors, initInteriorMats } from './interiors.js';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { addBox, addCircle, pointInside } from './collision.js';
import { G } from './state.js';
import { mulberry32, smoothstep, clamp } from './util.js';
import { makeBoat, stdMat, setCarEnv, headMat, tailMat, strobeMat, navRedMat, navGreenMat } from './models.js';
import { foliageAssets, makeGrass, windU } from './foliage.js';
import { buildMiami } from './miami.js';
import { buildNY, nyKit } from './ny.js';

// ---------- Mapa ----------
export const ROADS = [-450, -250, -50, 150, 350];
export const RH = 8;
export const GMIN = -450, GMAX = 350;
export const BEACH_X = 440, WATER_Y = -1.0;
export const SIDEWALKS = ROADS.flatMap((r) => [r - 10.5, r + 10.5]).sort((a, b) => a - b);
export const PIER = { x0: 452, x1: 600, z: 520, hw: 3.5 };
export const BOUNDS = { minX: -690, maxX: 505, minZ: -1265, maxZ: 690 };
// ---------- Miami (ciudad pequeña al norte, unida por un puente atirantado) ----------
export const MIAMI = { x0: -30, x1: 440, z0: -1130, z1: -850 };
export const MX = [50, 150, 250, 350], MZ = [-1085, -985, -885];
export const BRIDGE = { x: 150, z0: -856, z1: -692, hw: 10 };
// ---------- Gran Manzana (isla estilo Nueva York, al oeste de Miami; puente colgante sobre el río) ----------
export const NY = { x0: -640, x1: -140, z0: -1190, z1: -790 };
export const NX = [-470, -390, -310, -230, -160], NZ = [-1165, -1105, -1045, -985, -925, -865, -815];
export const NYBR = { z: -985, x0: -142, x1: -28, hw: 10 }; // puente colgante Gran Manzana – Miami
export const NY_RUNWAY = { x0: -632, x1: -597, z0: -1175, z1: -805 };
// aeropuerto de Miami: al norte de la ciudad, en terreno ganado al mar
export const MIA_AIR = { x0: -25, x1: 445, z0: -1270, z1: -1130 };
export const MIA_RUNWAY = { x0: 10, x1: 420, z0: -1252, z1: -1218 };
export function nyBridgeH(x) {
  const t = (NYBR.x1 - x) / (NYBR.x1 - NYBR.x0);
  if (t <= 0 || t >= 1) return 0;
  return 7 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2)) ** 0.85;
}
// cuadrículas de calles (tráfico, peatones, GPS, mecánico)
export const GRIDS = [
  { xs: ROADS, zs: ROADS, x0: GMIN, x1: GMAX, z0: GMIN, z1: GMAX },
  { xs: MX, zs: MZ, x0: MX[0], x1: MX[MX.length - 1], z0: MZ[0], z1: MZ[MZ.length - 1], miami: true },
  { xs: NX, zs: NZ, x0: NX[0], x1: NX[NX.length - 1], z0: NZ[0], z1: NZ[NZ.length - 1], ny: true },
];
export function gridAt(x, z) {
  let best = GRIDS[0], bd = Infinity;
  for (const g of GRIDS) { const d = Math.hypot(Math.max(g.x0 - x, 0, x - g.x1), Math.max(g.z0 - z, 0, z - g.z1)); if (d < bd) { bd = d; best = g; } }
  return best;
}
export const inMiami = (x, z) => z < -700;
// altura del tablero del puente: sube suave hasta 8 m en el centro (pasan barcos por debajo)
export function bridgeH(z) {
  const t = (BRIDGE.z1 - z) / (BRIDGE.z1 - BRIDGE.z0);
  if (t <= 0 || t >= 1) return 0;
  return 8 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2)) ** 0.85;
}
// zonas por las que se puede caminar o manejar (Punta Cana, muelle, puente, Miami y la playa que las une)
const LAND = [
  { x0: -690, x1: 505, z0: -690, z1: 690 },
  { x0: 440, x1: 598, z0: 517, z1: 523 },
  { x0: 141.5, x1: 158.5, z0: -860, z1: -686 },
  { x0: -25, x1: 505, z0: -1125, z1: -855 },
  { x0: 446, x1: 505, z0: -1125, z1: -686 },
  { x0: NY.x0 + 2, x1: NY.x1, z0: NY.z0 + 2, z1: NY.z1 - 2 }, // Gran Manzana
  { x0: NYBR.x0 - 2, x1: NYBR.x1 + 4, z0: NYBR.z - 8.5, z1: NYBR.z + 8.5 }, // puente colgante
  { x0: MIA_AIR.x0, x1: MIA_AIR.x1, z0: MIA_AIR.z0 + 2, z1: MIA_AIR.z1 + 6 }, // aeropuerto de Miami
];
// mete un punto dentro de la tierra; devuelve la normal del borde si lo tuvo que mover
export function clampLand(p) {
  let bd = Infinity, bx = p.x, bz = p.z;
  for (const r of LAND) {
    const cx = Math.min(Math.max(p.x, r.x0), r.x1), cz = Math.min(Math.max(p.z, r.z0), r.z1);
    const d = (cx - p.x) ** 2 + (cz - p.z) ** 2;
    if (d === 0) return null;
    if (d < bd) { bd = d; bx = cx; bz = cz; }
  }
  const dx = bx - p.x, dz = bz - p.z, l = Math.hypot(dx, dz) || 1;
  p.x = bx; p.z = bz;
  return { nx: dx / l, nz: dz / l };
}
export const RUNWAY = { x0: -640, x1: -100, z0: -620, z1: -580 };
export const LOC = {
  spawn: { x: 188, z: 96, h: -Math.PI / 2 },
  save: { x: 194, z: 96 },
  hospital: { x: -68, z: -110 },
  police: { x: -272, z: -300 },
  shop: { x: -64, z: 96 },
  dealer: { x: 125, z: -100 },
  marina: { x: 415, z: 520 },
  casino: { x: 376, z: -196 },
  gang: { x: -575, z: 205 },
  airport: { x: -380, z: -475 },
  plane: { x: -600, z: -600, h: Math.PI / 2 },
};
export const parkingSpots = [];
// Lugares que se pueden robar (D = puerta, f = hacia la calle)
export const ROB_SITES = [
  { id: 'colmado1', name: 'Colmado La Esquina', type: 'store', x: -200, z: 164.5, fx: 0, fz: -1, time: 9, cash: [900, 1800], stars: 2 },
  { id: 'super1', name: 'Súper Bávaro', type: 'store', x: 200, z: -262.5, fx: 0, fz: 1, time: 11, cash: [1500, 2800], stars: 2 },
  { id: 'colmado2', name: 'Colmado Don Pepe', type: 'store', x: -264.5, z: 0, fx: 1, fz: 0, time: 9, cash: [900, 1800], stars: 2 },
  { id: 'banco', name: 'Banco del Este', type: 'bank', x: -7, z: 4, fx: -1, fz: 0, time: 20, cash: [18000, 30000], stars: 4 },
  { id: 'joyeria', name: 'Joyería Coral', type: 'jewel', x: 140.5, z: 4, fx: 1, fz: 0, cash: [700, 1500], stars: 3 },
  { id: 'bomba', name: 'Bomba Isla', type: 'store', x: -222, z: 4, fx: -1, fz: 0, time: 8, cash: [700, 1500], stars: 2 },
  { id: 'farmacia', name: 'Farmacia Los Corales', type: 'store', x: 296, z: 159.5, fx: 0, fz: -1, time: 10, cash: [1200, 2200], stars: 2 },
  { id: 'cambio', name: 'Casa de Cambio Caribe', type: 'store', x: 296, z: -59.5, fx: 0, fz: 1, time: 14, cash: [4000, 7000], stars: 3, guard: true },
  { id: 'club', name: 'Club Medusa', type: 'safe', x: 340.5, z: 96, fx: 1, fz: 0, time: 16, cash: [8000, 14000], stars: 3 },
];
// Semáforos: ciclo de 34 s (eje z verde, amarillo, eje x verde, amarillo)
export function lightState(axis) {
  const t = G.time % 34;
  if (axis === 'z') return t < 14 ? 'g' : t < 17 ? 'y' : 'r';
  return t >= 17 && t < 31 ? 'g' : t >= 31 ? 'y' : 'r';
}
const tlMats = {};
export const nightMats = [];
export const lampMats = [];
const lampPoolMats = [];

const R = mulberry32(20261202);
const rr = (a, b) => a + R() * (b - a);
const rpick = (a) => a[Math.floor(R() * a.length)];

// ---------- Islas privadas (se compran desde el teléfono o en la marca de la isla) ----------
// rx/rz: radios de la elipse · door: marca de la casa · dock: donde aparecen tus barcos · strip: pista privada
export const ISLANDS = [
  { id: 'cayo', name: 'Cayo Coral', price: 450000, x: 760, z: -250, rx: 50, rz: 42, desc: 'Islita con cabaña de playa, palmeras y muelle.' },
  { id: 'paraiso', name: 'Isla Paraíso', price: 1200000, x: 940, z: 260, rx: 85, rz: 68, desc: 'Villa con piscina, helipuerto y muelle propio.' },
  { id: 'magnate', name: 'Isla del Magnate', price: 3000000, x: 1090, z: -440, rx: 280, rz: 82, desc: 'Mansión, pista de aterrizaje privada, piscina y muelle.' },
];
for (const isl of ISLANDS) {
  const ex = isl.x - isl.rx * 0.93;
  isl.dock = { x: ex - 26, z: isl.z + 7, h: -Math.PI / 2 }; // barcos: al final del muelle (lado de la ciudad)
  isl.dockX0 = ex - 22; isl.dockX1 = ex + 6;
}
ISLANDS[0].door = { x: 760, z: -237 }; ISLANDS[1].door = { x: 940, z: 278 }; ISLANDS[2].door = { x: 1110, z: -452 };
ISLANDS[2].strip = { x0: 905, x1: 1265, z0: -432, z1: -412, spawn: { x: 922, z: -422, h: Math.PI / 2 } };
export function islandNorm(isl, x, z) { return Math.hypot((x - isl.x) / isl.rx, (z - isl.z) / isl.rz); }
function islandH(isl, x, z) { const d = islandNorm(isl, x, z); return d < 0.8 ? 0.2 : 0.2 - (d - 0.8) * 8.4; }
// isla en la que está un punto (lim < 0.94 = tierra firme)
export function islandAt(x, z, lim = 0.9) {
  if (x < 650) return null;
  for (const isl of ISLANDS) if (islandNorm(isl, x, z) < lim) return isl;
  return null;
}
export function onIslandDock(x, z) {
  for (const isl of ISLANDS) if (x > isl.dockX0 && x < isl.dockX1 && Math.abs(z - isl.z) < 2.2) return isl;
  return null;
}
export function groundHeight(x, z) {
  if (x > PIER.x0 && x < PIER.x1 && Math.abs(z - PIER.z) < PIER.hw) return 0.8;
  if (x <= BEACH_X) {
    if (z >= -697) return 0;
    if (Math.abs(x - BRIDGE.x) < BRIDGE.hw + 0.6 && z > BRIDGE.z0 - 6 && z < BRIDGE.z1 + 6) return bridgeH(z);
    if (x >= MIAMI.x0 && z >= MIAMI.z0 && z <= MIAMI.z1) return 0;
    if (x >= MIA_AIR.x0 && z >= MIA_AIR.z0 && z <= MIA_AIR.z1 + 1) return 0;
    if (x >= NY.x0 && x <= NY.x1 && z >= NY.z0 && z <= NY.z1) return 0;
    if (Math.abs(z - NYBR.z) < NYBR.hw + 0.6 && x > NYBR.x0 - 6 && x < NYBR.x1 + 6) return nyBridgeH(x);
    return -4;
  }
  let h = -(x - BEACH_X) * (3 / 160);
  if (x > 650) {
    for (const isl of ISLANDS) {
      if (x > isl.dockX0 && x < isl.dockX1 && Math.abs(z - isl.z) < 2.2) return Math.max(0.8, islandH(isl, x, z));
      if (Math.abs(x - isl.x) < isl.rx * 1.3 && Math.abs(z - isl.z) < isl.rz * 1.3) h = Math.max(h, islandH(isl, x, z));
    }
  }
  return h;
}
// Cuartos "de bolsillo" (interiores genéricos de los edificios): se construyen muy por debajo del mar
export const POCKET = { y: -200 };
export function floorY(x, z, y) { return y !== undefined && y < -100 ? POCKET.y : groundHeight(x, z); }
// edificios de la ciudad a los que se puede entrar (las puertas las pone pockets.js)
export const BLDGS = [];
let regB = false;
export function onPier(x, z) { return x > PIER.x0 && x < PIER.x1 - 2 && Math.abs(z - PIER.z) <= PIER.hw - 0.5; }
export function isOnRoad(x, z, m = 0) {
  const h = RH + m;
  for (const r of ROADS) {
    if (Math.abs(x - r) < h && z > GMIN - h && z < GMAX + h) return true;
    if (Math.abs(z - r) < h && x > GMIN - h && x < GMAX + h) return true;
  }
  if (Math.abs(x + 250) < h && z > -625 && z < GMIN) return true;
  if (z < -600) {
    if (Math.abs(x - 150) < h && z > -890 && z < GMIN) return true; // calle + puente a Miami
    for (const r of MX) if (Math.abs(x - r) < h && z > MZ[0] - h && z < MZ[2] + h) return true;
    for (const r of MZ) if (Math.abs(z - r) < h && x > MX[0] - h && x < MX[3] + h) return true;
  }
  if (z < -780 && x < -20) {
    for (const r of NX) if (Math.abs(x - r) < h && z > NZ[0] - h && z < NZ[NZ.length - 1] + h) return true;
    for (const r of NZ) if (Math.abs(z - r) < h && x > NX[0] - h && x < NX[NX.length - 1] + h) return true;
    if (Math.abs(z - NYBR.z) < h && x > NX[NX.length - 1] && x < MX[0]) return true; // puente + calle hasta Miami
    if (x > NY_RUNWAY.x0 - m && x < NY_RUNWAY.x1 + m && z > NY_RUNWAY.z0 - m && z < NY_RUNWAY.z1 + m) return true;
  }
  if (z < -1200 && x > MIA_RUNWAY.x0 - m && x < MIA_RUNWAY.x1 + m && z > MIA_RUNWAY.z0 - m && z < MIA_RUNWAY.z1 + m) return true;
  if (x > RUNWAY.x0 - m && x < RUNWAY.x1 + m && z > RUNWAY.z0 - m && z < RUNWAY.z1 + m) return true;
  return false;
}

// ---------- Texturas procedurales ----------
export function canvasTex(w, h, draw, repeat = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d'); draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}
export function speckle(ctx, w, h, base, amp, count) {
  ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < count; i++) {
    const v = (R() - 0.5) * amp;
    ctx.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`;
    ctx.fillRect(R() * w, R() * h, 1 + R() * 2, 1 + R() * 2);
  }
}
// Mapa de normales a partir de un lienzo de alturas (gris): da relieve real con la luz (marcos, juntas, grietas)
function normalFromHeight(hc, strength = 2, repeat = true) {
  const w = hc.width, h = hc.height, src = hc.getContext('2d').getImageData(0, 0, w, h).data;
  const out = document.createElement('canvas'); out.width = w; out.height = h;
  const oc = out.getContext('2d'), img = oc.createImageData(w, h), d = img.data;
  const H = (x, y) => src[(((y + h) % h) * w + ((x + w) % w)) * 4] / 255;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = (H(x - 1, y) - H(x + 1, y)) * strength, dy = (H(x, y - 1) - H(x, y + 1)) * strength;
    const l = Math.hypot(dx, dy, 1), i = (y * w + x) * 4;
    d[i] = (dx / l * 0.5 + 0.5) * 255; d[i + 1] = (-dy / l * 0.5 + 0.5) * 255; d[i + 2] = (1 / l * 0.5 + 0.5) * 255; d[i + 3] = 255;
  }
  oc.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(out);
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}
function plainTex(c, repeat = true) {
  const t = new THREE.CanvasTexture(c); if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
}
// Fachadas con 4 mapas: color, luces de noche, relieve y rugosidad/metal (los vidrios reflejan el cielo)
function facadeSet(kind) {
  const S = 1024, C = 128;
  const mk = () => { const c = document.createElement('canvas'); c.width = c.height = S; return [c, c.getContext('2d')]; };
  const [cc, col] = mk(), [ec, em] = mk(), [hc, hgt] = mk(), [rc, rgh] = mk();
  // rugosidad en G, metal en B
  const RM = (r, m) => `rgb(0,${Math.round(r * 255)},${Math.round(m * 255)})`;
  em.fillStyle = '#000'; em.fillRect(0, 0, S, S);
  hgt.fillStyle = '#8a8a8a'; hgt.fillRect(0, 0, S, S);
  const lit = (warm) => (R() < 0.38 ? (warm ? `rgb(255,${200 + R() * 40 | 0},${120 + R() * 60 | 0})` : `rgb(${200 + R() * 40 | 0},225,255)`) : '#000');
  const grain = (base, amp, n) => { speckle(col, S, S, base, amp, n); for (let i = 0; i < n / 3; i++) { const v = R(); hgt.fillStyle = `rgba(${v > 0.5 ? 255 : 0},${v > 0.5 ? 255 : 0},${v > 0.5 ? 255 : 0},0.08)`; hgt.fillRect(R() * S, R() * S, 2, 2); } };
  if (kind === 'mglass') {
    // vidrio de Miami: verde-azulado espejado con losas blancas de balcón cada piso
    const g = col.createLinearGradient(0, 0, S, S); g.addColorStop(0, '#1f6f7a'); g.addColorStop(0.45, '#58a9b4'); g.addColorStop(1, '#16525e');
    col.fillStyle = g; col.fillRect(0, 0, S, S);
    rgh.fillStyle = RM(0.04, 0.9); rgh.fillRect(0, 0, S, S);
  } else if (kind === 'deco') {
    grain('#fbf8f2', 0.04, 7000);
    rgh.fillStyle = RM(0.82, 0); rgh.fillRect(0, 0, S, S);
  } else if (kind === 'brick') {
    // ladrillo rojo oscuro (Gran Manzana): hiladas con juntas claras y ladrillos de tonos distintos
    col.fillStyle = '#8a4636'; col.fillRect(0, 0, S, S);
    for (let yy = 0; yy < S; yy += 8) for (let xx = ((yy / 8) % 2) * 9; xx < S; xx += 18) {
      const v = R(); col.fillStyle = `rgb(${120 + v * 50 | 0},${52 + v * 26 | 0},${40 + v * 18 | 0})`; col.fillRect(xx, yy, 16, 6);
    }
    hgt.fillStyle = '#9a9a9a'; hgt.fillRect(0, 0, S, S);
    hgt.fillStyle = '#6a6a6a'; for (let yy = 6; yy < S; yy += 8) hgt.fillRect(0, yy, S, 2);
    rgh.fillStyle = RM(0.9, 0); rgh.fillRect(0, 0, S, S);
    for (let i = 0; i < 30; i++) { col.fillStyle = `rgba(30,20,15,${0.04 + R() * 0.05})`; col.fillRect(R() * S, R() * S, 30 + R() * 90, 60 + R() * 200); }
  } else if (kind === 'lime') {
    grain('#d9cfbd', 0.06, 9000);
    rgh.fillStyle = RM(0.85, 0); rgh.fillRect(0, 0, S, S);
  } else if (kind === 'glass') {
    const g = col.createLinearGradient(0, 0, S, S); g.addColorStop(0, '#1d3d5e'); g.addColorStop(0.5, '#3e6f96'); g.addColorStop(1, '#173250');
    col.fillStyle = g; col.fillRect(0, 0, S, S);
    rgh.fillStyle = RM(0.05, 0.85); rgh.fillRect(0, 0, S, S);
  } else {
    grain(kind === 'hotel' ? '#efe7d6' : '#f6f3ec', 0.07, 9000);
    rgh.fillStyle = RM(0.88, 0); rgh.fillRect(0, 0, S, S);
    // manchas de humedad y desgaste suaves
    for (let i = 0; i < 40; i++) { col.fillStyle = `rgba(90,80,60,${0.02 + R() * 0.03})`; col.beginPath(); col.ellipse(R() * S, R() * S, 20 + R() * 80, 40 + R() * 120, 0, 0, 7); col.fill(); }
  }
  for (let f = 0; f < 8; f++) for (let b = 0; b < 8; b++) {
    const x = b * C, y = f * C;
    if (kind === 'hotel') {
      // ventanal empotrado con marco, balcón con baranda
      const wx = x + 20, wy = y + 22, ww = 88, wh = 70;
      hgt.fillStyle = '#c8c8c8'; hgt.fillRect(wx - 6, wy - 6, ww + 12, wh + 12); // marco saliente
      hgt.fillStyle = '#303030'; hgt.fillRect(wx, wy, ww, wh); // vidrio hundido
      col.fillStyle = '#d9d2c2'; col.fillRect(wx - 6, wy - 6, ww + 12, wh + 12);
      const g = col.createLinearGradient(wx, wy, wx, wy + wh); g.addColorStop(0, '#22384b'); g.addColorStop(0.6, '#4f7898'); g.addColorStop(1, '#86aac4');
      col.fillStyle = g; col.fillRect(wx, wy, ww, wh);
      col.fillStyle = 'rgba(255,255,255,0.85)'; col.fillRect(wx + ww / 2 - 1.5, wy, 3, wh); // parteluz
      hgt.fillStyle = '#b0b0b0'; hgt.fillRect(wx + ww / 2 - 1.5, wy, 3, wh);
      rgh.fillStyle = RM(0.06, 0.4); rgh.fillRect(wx, wy, ww, wh);
      rgh.fillStyle = RM(0.4, 0.8); rgh.fillRect(wx + ww / 2 - 1.5, wy, 3, wh);
      em.fillStyle = lit(true); em.fillRect(wx, wy, ww, wh);
      // losa del balcón y baranda de barrotes
      col.fillStyle = '#ffffff'; col.fillRect(x + 6, y + 100, C - 12, 12); hgt.fillStyle = '#ffffff'; hgt.fillRect(x + 6, y + 100, C - 12, 12);
      col.fillStyle = 'rgba(255,255,255,0.95)'; hgt.fillStyle = '#e0e0e0';
      col.fillRect(x + 6, y + 74, C - 12, 3); hgt.fillRect(x + 6, y + 74, C - 12, 3);
      for (let k = 0; k < 14; k++) { col.fillRect(x + 9 + k * 8, y + 74, 2, 26); hgt.fillRect(x + 9 + k * 8, y + 74, 2, 26); }
      col.fillStyle = 'rgba(0,0,0,0.18)'; col.fillRect(x + 6, y + 112, C - 12, 6); // sombra bajo la losa
    } else if (kind === 'mglass') {
      // franja blanca del forjado (sobresale) + paneles de vidrio de piso a techo con montantes finos
      hgt.fillStyle = '#f4f4f4'; hgt.fillRect(x, y + C - 16, C, 16);
      col.fillStyle = '#eef3f4'; col.fillRect(x, y + C - 16, C, 16);
      col.fillStyle = 'rgba(0,0,0,0.22)'; col.fillRect(x, y + C - 22, C, 6);
      rgh.fillStyle = RM(0.6, 0); rgh.fillRect(x, y + C - 16, C, 16);
      for (const mx of [0, C / 3, (2 * C) / 3]) { hgt.fillStyle = '#c8c8c8'; hgt.fillRect(x + mx, y, 3, C - 16); col.fillStyle = '#7fa9b0'; col.fillRect(x + mx, y, 3, C - 16); rgh.fillStyle = RM(0.3, 0.9); rgh.fillRect(x + mx, y, 3, C - 16); }
      col.fillStyle = `rgba(255,255,255,${0.03 + R() * 0.08})`; col.fillRect(x + 4, y, C / 3 - 6, C - 22);
      // baranda de vidrio del balcón
      col.fillStyle = 'rgba(200,235,240,0.35)'; col.fillRect(x, y + C - 40, C, 24);
      em.fillStyle = lit(R() < 0.5); em.fillRect(x + 3, y + 2, C - 6, C - 44);
    } else if (kind === 'deco') {
      // Art Deco: franjas horizontales en relieve, ventanas con "cejas" (viseras) y ojos de buey
      hgt.fillStyle = '#a8a8a8'; for (let k = 0; k < 3; k++) hgt.fillRect(x, y + 8 + k * 6, C, 2);
      col.fillStyle = 'rgba(0,0,0,0.06)'; for (let k = 0; k < 3; k++) col.fillRect(x, y + 8 + k * 6, C, 2);
      const round = b % 4 === 3;
      if (round) {
        hgt.fillStyle = '#d8d8d8'; hgt.beginPath(); hgt.arc(x + C / 2, y + 66, 30, 0, 7); hgt.fill();
        hgt.fillStyle = '#2a2a2a'; hgt.beginPath(); hgt.arc(x + C / 2, y + 66, 24, 0, 7); hgt.fill();
        col.fillStyle = '#ffffff'; col.beginPath(); col.arc(x + C / 2, y + 66, 30, 0, 7); col.fill();
        col.fillStyle = '#2e5f74'; col.beginPath(); col.arc(x + C / 2, y + 66, 24, 0, 7); col.fill();
        rgh.fillStyle = RM(0.06, 0.4); rgh.beginPath(); rgh.arc(x + C / 2, y + 66, 24, 0, 7); rgh.fill();
        em.fillStyle = lit(true); em.beginPath(); em.arc(x + C / 2, y + 66, 24, 0, 7); em.fill();
      } else {
        const wx = x + 18, wy = y + 40, ww = 92, wh = 62;
        hgt.fillStyle = '#2a2a2a'; hgt.fillRect(wx, wy, ww, wh);
        const g = col.createLinearGradient(wx, wy, wx, wy + wh); g.addColorStop(0, '#20414f'); g.addColorStop(1, '#6fa0b3');
        col.fillStyle = g; col.fillRect(wx, wy, ww, wh);
        col.fillStyle = '#ffffff'; for (const k of [1, 2]) col.fillRect(wx + (ww / 3) * k - 1.5, wy, 3, wh);
        rgh.fillStyle = RM(0.06, 0.4); rgh.fillRect(wx, wy, ww, wh);
        em.fillStyle = lit(true); em.fillRect(wx, wy, ww, wh);
        // visera (ceja) encima de la ventana
        hgt.fillStyle = '#ffffff'; hgt.fillRect(wx - 10, wy - 12, ww + 20, 9);
        col.fillStyle = '#ffffff'; col.fillRect(wx - 10, wy - 12, ww + 20, 9);
        col.fillStyle = 'rgba(0,0,0,0.28)'; col.fillRect(wx - 6, wy - 3, ww + 12, 9);
      }
    } else if (kind === 'brick') {
      // dos ventanas de guillotina con dintel y alféizar de piedra; escalera de incendios negra en algunas columnas
      for (const ox of [18, 70]) {
        const wx = x + ox, wy = y + 26, ww = 40, wh = 72;
        hgt.fillStyle = '#d8d8d8'; hgt.fillRect(wx - 5, wy - 9, ww + 10, 8); hgt.fillRect(wx - 4, wy + wh, ww + 8, 6);
        col.fillStyle = '#e6dfd2'; col.fillRect(wx - 5, wy - 9, ww + 10, 8); col.fillRect(wx - 4, wy + wh, ww + 8, 6);
        hgt.fillStyle = '#2c2c2c'; hgt.fillRect(wx, wy, ww, wh);
        const g = col.createLinearGradient(wx, wy, wx, wy + wh); g.addColorStop(0, '#1d2a35'); g.addColorStop(1, '#5d7a90');
        col.fillStyle = g; col.fillRect(wx, wy, ww, wh);
        col.fillStyle = '#f1ece2'; col.fillRect(wx, wy + wh / 2 - 2, ww, 4); col.fillRect(wx, wy, ww, 3); col.fillRect(wx, wy, 3, wh); col.fillRect(wx + ww - 3, wy, 3, wh);
        if (R() < 0.35) { col.fillStyle = `rgba(${200 + R() * 55 | 0},${150 + R() * 80 | 0},${90 + R() * 80 | 0},0.85)`; col.fillRect(wx + 3, wy + 3, ww - 6, wh / 2 - 5); } // cortina
        rgh.fillStyle = RM(0.06, 0.4); rgh.fillRect(wx, wy, ww, wh);
        em.fillStyle = lit(true); em.fillRect(wx + 3, wy + 3, ww - 6, wh - 6);
      }
      if (b % 4 === 1) {
        // escalera de incendios: plataforma, baranda y escalerilla diagonal
        col.fillStyle = '#16181a'; hgt.fillStyle = '#ffffff';
        col.fillRect(x + 8, y + 104, C - 16, 5); hgt.fillRect(x + 8, y + 104, C - 16, 5);
        col.fillRect(x + 8, y + 84, C - 16, 2); hgt.fillRect(x + 8, y + 84, C - 16, 2);
        for (let k = 0; k <= 12; k++) { col.fillRect(x + 8 + k * 9.3, y + 84, 2, 22); hgt.fillRect(x + 8 + k * 9.3, y + 84, 2, 22); }
        col.save(); col.translate(x + 30, y + 104); col.rotate(-0.72); col.fillRect(0, -2, 100, 4); col.restore();
        rgh.fillStyle = RM(0.5, 0.7); rgh.fillRect(x + 8, y + 84, C - 16, 26);
      }
    } else if (kind === 'lime') {
      // Art Deco de piedra: pilastras verticales salientes, ventanas hundidas y antepechos oscuros con relieve
      hgt.fillStyle = '#e0e0e0'; hgt.fillRect(x, y, 16, C); hgt.fillRect(x + C - 8, y, 8, C);
      col.fillStyle = '#e8dfcc'; col.fillRect(x, y, 16, C);
      col.fillStyle = 'rgba(0,0,0,0.18)'; col.fillRect(x + 16, y, 5, C);
      const wx = x + 24, wy = y + 10, ww = C - 36, wh = 80;
      hgt.fillStyle = '#383838'; hgt.fillRect(wx, wy, ww, wh);
      const g = col.createLinearGradient(wx, wy, wx, wy + wh); g.addColorStop(0, '#1b2733'); g.addColorStop(1, '#4f6b80');
      col.fillStyle = g; col.fillRect(wx, wy, ww, wh);
      col.fillStyle = '#cfc6b2'; col.fillRect(wx + ww / 2 - 2, wy, 4, wh);
      rgh.fillStyle = RM(0.06, 0.4); rgh.fillRect(wx, wy, ww, wh);
      em.fillStyle = lit(true); em.fillRect(wx, wy, ww, wh);
      // antepecho de metal oscuro con chevrones
      col.fillStyle = '#3d3a35'; col.fillRect(wx, y + 94, ww, 30); hgt.fillStyle = '#5a5a5a'; hgt.fillRect(wx, y + 94, ww, 30);
      col.strokeStyle = '#b89b5e'; col.lineWidth = 2;
      for (let k = 0; k < 4; k++) { col.beginPath(); col.moveTo(wx + 6 + k * 21, y + 118); col.lineTo(wx + 16 + k * 21, y + 100); col.lineTo(wx + 26 + k * 21, y + 118); col.stroke(); }
    } else if (kind === 'glass') {
      // muro cortina: paneles de vidrio con montantes de aluminio salientes
      hgt.fillStyle = '#e8e8e8'; hgt.fillRect(x, y, C, 6); hgt.fillRect(x, y, 6, C);
      hgt.fillStyle = '#d0d0d0'; hgt.fillRect(x + C / 2 - 2, y, 4, C);
      col.fillStyle = '#9fb6c8'; col.fillRect(x, y, C, 6); col.fillRect(x, y, 6, C);
      col.fillStyle = '#8aa1b3'; col.fillRect(x + C / 2 - 2, y, 4, C);
      col.fillStyle = 'rgba(0,0,0,0.25)'; col.fillRect(x, y + 6, C, 22); // franja opaca del forjado
      rgh.fillStyle = RM(0.35, 0.95); rgh.fillRect(x, y, C, 6); rgh.fillRect(x, y, 6, C); rgh.fillRect(x + C / 2 - 2, y, 4, C);
      col.fillStyle = `rgba(255,255,255,${0.02 + R() * 0.06})`; col.fillRect(x + 6, y + 28, C / 2 - 8, C - 28);
      em.fillStyle = lit(false); em.fillRect(x + 6, y + 28, C - 6, C - 28);
    } else {
      // casa: ventana con marco, persianas de madera, alféizar y dintel
      const wx = x + 40, wy = y + 30, ww = 48, wh = 60;
      hgt.fillStyle = '#bdbdbd'; hgt.fillRect(wx - 5, wy - 8, ww + 10, wh + 16);
      hgt.fillStyle = '#2a2a2a'; hgt.fillRect(wx, wy, ww, wh);
      col.fillStyle = '#ffffff'; col.fillRect(wx - 5, wy - 8, ww + 10, wh + 16);
      const g = col.createLinearGradient(wx, wy, wx, wy + wh); g.addColorStop(0, '#24394a'); g.addColorStop(1, '#6b93b0');
      col.fillStyle = g; col.fillRect(wx, wy, ww, wh);
      col.fillStyle = '#ffffff'; col.fillRect(wx + ww / 2 - 1.5, wy, 3, wh); col.fillRect(wx, wy + wh / 2 - 1.5, ww, 3);
      rgh.fillStyle = RM(0.07, 0.35); rgh.fillRect(wx, wy, ww, wh);
      em.fillStyle = lit(true); em.fillRect(wx, wy, ww, wh);
      // persianas
      for (const sx of [wx - 22, wx + ww + 5]) {
        col.fillStyle = '#7a5230'; col.fillRect(sx, wy - 2, 17, wh + 4);
        rgh.fillStyle = RM(0.7, 0); rgh.fillRect(sx, wy - 2, 17, wh + 4);
        for (let k = 0; k < 10; k++) { col.fillStyle = 'rgba(0,0,0,0.25)'; col.fillRect(sx, wy + k * 6.4, 17, 1.5); hgt.fillStyle = k % 2 ? '#d0d0d0' : '#a0a0a0'; hgt.fillRect(sx, wy - 2 + k * 6.4, 17, 6.4); }
      }
      hgt.fillStyle = '#ffffff'; hgt.fillRect(wx - 8, wy + wh + 4, ww + 16, 6); // alféizar
      col.fillStyle = '#f2f2f2'; col.fillRect(wx - 8, wy + wh + 4, ww + 16, 6);
      col.fillStyle = 'rgba(0,0,0,0.16)'; col.fillRect(wx - 6, wy + wh + 10, ww + 12, 5);
    }
  }
  const map = plainTex(cc); map.colorSpace = THREE.SRGBColorSpace;
  const emap = plainTex(ec); emap.colorSpace = THREE.SRGBColorSpace;
  return { map, emap, nmap: normalFromHeight(hc, kind === 'glass' ? 3 : 4), rmap: plainTex(rc) };
}
// relieve para el suelo: asfalto con grietas y parches, baldosas con juntas, césped irregular
function groundNormal(kind) {
  const S = kind === 'sidewalk' ? 256 : 512;
  const c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d');
  x.fillStyle = '#808080'; x.fillRect(0, 0, S, S);
  const dots = kind === 'grass' ? 9000 : 16000;
  for (let i = 0; i < dots; i++) { const v = R(); x.fillStyle = `rgba(${v > 0.5 ? 255 : 0},${v > 0.5 ? 255 : 0},${v > 0.5 ? 255 : 0},${kind === 'grass' ? 0.25 : 0.18})`; x.fillRect(R() * S, R() * S, 1 + R() * 2, 1 + R() * 2); }
  if (kind === 'asphalt') {
    x.strokeStyle = 'rgba(0,0,0,0.6)'; x.lineWidth = 1.5;
    for (let k = 0; k < 7; k++) { x.beginPath(); let px = R() * S, py = R() * S; x.moveTo(px, py); for (let j = 0; j < 9; j++) { px += (R() - 0.5) * 50; py += (R() - 0.5) * 50; x.lineTo(px, py); } x.stroke(); }
    for (let k = 0; k < 4; k++) { x.fillStyle = 'rgba(255,255,255,0.12)'; x.fillRect(R() * S, R() * S, 40 + R() * 80, 30 + R() * 60); }
  } else if (kind === 'sidewalk') {
    x.fillStyle = '#202020'; x.fillRect(0, 0, S, 3); x.fillRect(0, 0, 3, S); x.fillRect(S / 2 - 1.5, 0, 3, S); x.fillRect(0, S / 2 - 1.5, S, 3);
  } else if (kind === 'grass') {
    for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(${R() > 0.5 ? 255 : 0},0,0,0.06)`; x.beginPath(); x.ellipse(R() * S, R() * S, 10 + R() * 40, 10 + R() * 30, 0, 0, 7); x.fill(); }
  }
  return normalFromHeight(c, kind === 'sidewalk' ? 3 : 1.6);
}

let T = null;
function makeTextures() {
  T = {};
  T.asphalt = canvasTex(256, 256, (c, w, h) => speckle(c, w, h, '#56575a', 0.18, 9000));
  T.road = canvasTex(256, 512, (c, w, h) => {
    speckle(c, w, h, '#56575a', 0.18, 14000);
    // huellas oscuras de las llantas en cada carril y una línea de aceite al centro del carril
    for (const u of [0.17, 0.33, 0.67, 0.83]) { const g = c.createLinearGradient(w * u - 14, 0, w * u + 14, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.5, 'rgba(10,10,14,0.22)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(w * u - 14, 0, 28, h); }
    for (const u of [0.25, 0.75]) { const g = c.createLinearGradient(w * u - 8, 0, w * u + 8, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.5, 'rgba(20,18,12,0.16)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(w * u - 8, 0, 16, h); }
    c.fillStyle = '#e8e8e8'; c.fillRect(8, 0, 4, h); c.fillRect(w - 12, 0, 4, h);
    c.fillStyle = '#e6b800'; c.fillRect(w / 2 - 6, 0, 4, h); c.fillRect(w / 2 + 2, 0, 4, h);
  });
  T.inter = canvasTex(256, 256, (c, w, h) => {
    speckle(c, w, h, '#56575a', 0.18, 9000);
    c.fillStyle = 'rgba(235,235,235,0.9)';
    for (let i = 0; i < 8; i++) { c.fillRect(20 + i * 28, 4, 14, 26); c.fillRect(20 + i * 28, h - 30, 14, 26); c.fillRect(4, 20 + i * 28, 26, 14); c.fillRect(w - 30, 20 + i * 28, 26, 14); }
  }, false);
  T.sidewalk = canvasTex(128, 128, (c, w, h) => {
    speckle(c, w, h, '#b9b5ad', 0.12, 2500);
    c.strokeStyle = 'rgba(0,0,0,0.18)'; c.lineWidth = 2; c.strokeRect(0, 0, w, h); c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, h); c.moveTo(0, h / 2); c.lineTo(w, h / 2); c.stroke();
  });
  T.grass = canvasTex(256, 256, (c, w, h) => {
    speckle(c, w, h, '#4a7a34', 0.25, 16000);
    for (let i = 0; i < 26; i++) { c.fillStyle = R() < 0.5 ? 'rgba(120,110,50,0.09)' : 'rgba(20,50,15,0.1)'; c.beginPath(); c.ellipse(R() * w, R() * h, 12 + R() * 30, 8 + R() * 20, R() * 3, 0, 7); c.fill(); }
    for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(${90 + R() * 40 | 0},${140 + R() * 50 | 0},60,0.5)`; c.fillRect(R() * w, R() * h, 1, 4); }
  });
  T.lawn = canvasTex(256, 256, (c, w, h) => {
    speckle(c, w, h, '#568a3a', 0.22, 14000);
    for (let i = 0; i < 20; i++) { c.fillStyle = R() < 0.5 ? 'rgba(130,120,60,0.07)' : 'rgba(20,55,15,0.08)'; c.beginPath(); c.ellipse(R() * w, R() * h, 10 + R() * 26, 8 + R() * 18, R() * 3, 0, 7); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,0.05)'; c.fillRect(0, 0, w / 2, h);
  });
  T.sand = canvasTex(256, 256, (c, w, h) => speckle(c, w, h, '#f0d4a2', 0.16, 18000));
  T.runway = canvasTex(512, 256, (c, w, h) => {
    speckle(c, w, h, '#2f3134', 0.15, 12000);
    c.fillStyle = '#f0f0f0'; c.fillRect(0, 10, w, 5); c.fillRect(0, h - 15, w, 5);
    c.fillRect(40, h / 2 - 3, 180, 6); c.fillRect(296, h / 2 - 3, 180, 6);
  });
  T.parking = canvasTex(128, 128, (c, w, h) => {
    speckle(c, w, h, '#45484d', 0.15, 3000);
    c.fillStyle = '#eee'; c.fillRect(0, 0, 3, h * 0.45); c.fillRect(0, h * 0.55, 3, h * 0.45);
  });
  T.concrete = canvasTex(128, 128, (c, w, h) => speckle(c, w, h, '#a7a39c', 0.15, 2500));
  T.wood = canvasTex(128, 128, (c, w, h) => {
    speckle(c, w, h, '#8a6440', 0.15, 2000);
    c.fillStyle = 'rgba(0,0,0,0.25)'; for (let i = 0; i < 8; i++) c.fillRect(0, i * 16, w, 2);
  });
  T.thatch = canvasTex(128, 128, (c, w, h) => {
    speckle(c, w, h, '#9b7a45', 0.25, 3000);
    c.strokeStyle = 'rgba(60,40,15,0.5)'; for (let i = 0; i < 60; i++) { c.beginPath(); const x = R() * w; c.moveTo(x, R() * h); c.lineTo(x + R() * 4 - 2, R() * h); c.stroke(); }
  });
  T.pool = canvasTex(128, 128, (c, w, h) => {
    c.fillStyle = '#29b6d6'; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 2;
    for (let i = 0; i < 12; i++) { c.beginPath(); c.arc(R() * w, R() * h, 6 + R() * 12, 0, Math.PI * 1.2); c.stroke(); }
  });
  T.F = { hotel: facadeSet('hotel'), glass: facadeSet('glass'), house: facadeSet('house'), mglass: facadeSet('mglass'), deco: facadeSet('deco'), brick: facadeSet('brick'), lime: facadeSet('lime') };
  // adoquines de colores para las plazas y paseos de Miami
  T.pavers = canvasTex(256, 256, (c, w, h) => {
    const cols = ['#e9dcc6', '#d8c3a5', '#f1e7d6', '#cdb293'];
    for (let i = 0; i < 8; i++) for (let j = 0; j < 16; j++) { c.fillStyle = cols[(i * 7 + j * 3 + ((R() * 4) | 0)) % 4]; c.fillRect(((j % 2) * 16 + i * 32) % w, j * 16, 31, 15); }
    c.strokeStyle = 'rgba(80,60,40,.25)'; c.lineWidth = 1; for (let j = 0; j <= 16; j++) { c.beginPath(); c.moveTo(0, j * 16); c.lineTo(w, j * 16); c.stroke(); }
    speckle(c, w, h, 'rgba(0,0,0,0)', 0.1, 1500);
  });
  T.nAsphalt = groundNormal('asphalt'); T.nSidewalk = groundNormal('sidewalk'); T.nGrass = groundNormal('grass');
}

export let MATS = null;
// sombra de contacto: las paredes se oscurecen suavemente cerca del suelo (como la oclusión ambiental real)
// y la parte alta queda un poco más clara; hace que los edificios se vean asentados y con volumen
const HN = 'float hn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); float a = fract(sin(dot(i, vec2(12.9898,78.233)))*43758.5), b = fract(sin(dot(i+vec2(1,0), vec2(12.9898,78.233)))*43758.5), c = fract(sin(dot(i+vec2(0,1), vec2(12.9898,78.233)))*43758.5), d = fract(sin(dot(i+vec2(1,1), vec2(12.9898,78.233)))*43758.5); return mix(mix(a,b,f.x), mix(c,d,f.x), f.y); }\n';
export function groundAO(m) {
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAoW;')
      .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvAoW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vAoW;\n' + HN)
      .replace('#include <color_fragment>', `#include <color_fragment>
      float vAoY = vAoW.y;
      if (vAoY > -60.0) {
        diffuseColor.rgb *= mix(0.5, 1.0, smoothstep(0.0, 3.2, vAoY)) * mix(1.0, 1.06, smoothstep(10.0, 80.0, vAoY));
        // envejecimiento: chorreados verticales de lluvia y suciedad, y cada edificio con un tono un poco distinto
        float hz = (vAoW.x + vAoW.z);
        float streak = hn(vec2(hz * 1.7, vAoY * 0.035)) * hn(vec2(hz * 0.37, vAoY * 0.012 + 3.0));
        diffuseColor.rgb *= 1.0 - smoothstep(0.25, 0.8, streak) * 0.16;
        float tn = hn(vAoW.xz * 0.013);
        diffuseColor.rgb *= mix(vec3(1.04, 1.0, 0.94), vec3(0.95, 0.98, 1.04), tn);
        diffuseColor.rgb *= 1.0 - (1.0 - smoothstep(0.0, 1.2, vAoY)) * 0.12;
      }`);
  };
  m.customProgramCacheKey = () => 'groundAO2';
}
// suelo duro sin repetición visible: parches de asfalto nuevo, manchas de aceite y desgaste; aceras con suciedad
export function groundMacro(m, kind) {
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = 'varying vec3 vGW;\n' + sh.vertexShader.replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\n vGW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = 'varying vec3 vGW;\n' + HN + sh.fragmentShader.replace('#include <map_fragment>', kind === 'sand' ? `#include <map_fragment>
        float sn = hn(vGW.xz * 0.035) * 0.6 + hn(vGW.xz * 0.15) * 0.4;
        diffuseColor.rgb *= mix(vec3(0.93, 0.92, 0.9), vec3(1.05, 1.0, 0.92), sn);
        float rip = sin(vGW.x * 2.2 + hn(vGW.xz * 0.3) * 5.0) * 0.5 + 0.5;
        diffuseColor.rgb *= 1.0 - rip * 0.05 * (1.0 - smoothstep(470.0, 490.0, vGW.x));
        float tracks = smoothstep(0.78, 0.9, hn(vGW.xz * vec2(0.9, 0.25)));
        diffuseColor.rgb *= 1.0 - tracks * 0.07;` : kind === 'walk' ? `#include <map_fragment>
        float d1 = hn(vGW.xz * 0.11) * 0.6 + hn(vGW.xz * 0.45) * 0.4;
        diffuseColor.rgb *= 1.0 - smoothstep(0.55, 0.9, d1) * 0.16;
        diffuseColor.rgb *= mix(0.93, 1.05, hn(vGW.xz * 0.02));` : `#include <map_fragment>
        float lumA = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
        float kk = lumA < 0.35 ? 1.0 : 0.35;
        float patchN = hn(vGW.xz * 0.06 + 7.0);
        float repair = smoothstep(0.62, 0.66, patchN);
        float wear = hn(vGW.xz * 0.012) * 0.6 + hn(vGW.xz * 0.05) * 0.4;
        float oil = smoothstep(0.7, 0.95, hn(vGW.xz * 0.6) * hn(vGW.xz * 0.13 + 2.0) * 1.6);
        vec3 f = vec3(mix(0.86, 1.16, wear));
        f *= mix(1.0, 0.7, repair);
        f *= 1.0 - oil * 0.35;
        f *= mix(vec3(1.0), vec3(1.03, 1.0, 0.95), wear);
        diffuseColor.rgb *= mix(vec3(1.0), f, kk);`);
  };
  m.customProgramCacheKey = () => 'groundMacro' + kind;
}
function makeMaterials() {
  const wall = (F, opts = {}) => {
    const m = new THREE.MeshStandardMaterial({ map: F.map, emissiveMap: F.emap, normalMap: F.nmap, roughnessMap: F.rmap, metalnessMap: F.rmap, roughness: 1, metalness: 1,
      emissive: 0xffd9a8, emissiveIntensity: 0, envMapIntensity: 1.2, ...opts });
    m.normalScale.set(1.2, 1.2);
    groundAO(m);
    nightMats.push(m); return m;
  };
  const ground = (map, nmap, opts = {}) => { const m = new THREE.MeshStandardMaterial({ map, normalMap: nmap, roughness: 0.92, ...opts }); m.normalScale.set(0.8, 0.8); return m; };
  MATS = {
    hotel: wall(T.F.hotel),
    glass: wall(T.F.glass, { envMapIntensity: 1.6 }),
    roof: new THREE.MeshStandardMaterial({ map: T.concrete, roughness: 0.95 }),
    tile: new THREE.MeshStandardMaterial({ color: 0xb4532a, roughness: 0.85 }),
    thatch: new THREE.MeshStandardMaterial({ map: T.thatch, roughness: 1 }),
    wood: new THREE.MeshStandardMaterial({ map: T.wood, roughness: 0.9 }),
    road: ground(T.road, T.nAsphalt, { roughness: 0.82 }),
    inter: ground(T.inter, T.nAsphalt, { roughness: 0.82 }),
    asphalt: ground(T.asphalt, T.nAsphalt, { roughness: 0.85 }),
    sidewalk: ground(T.sidewalk, T.nSidewalk, { roughness: 0.88 }),
    lawn: ground(T.lawn, T.nGrass, { roughness: 1 }),
    parking: ground(T.parking, T.nAsphalt, { roughness: 0.85 }),
    runway: ground(T.runway, T.nAsphalt, { roughness: 0.85 }),
    pool: new THREE.MeshStandardMaterial({ map: T.pool, roughness: 0.45, metalness: 0.1, emissive: 0x0a4d66, emissiveIntensity: 0.25 }),
    cRed: new THREE.MeshStandardMaterial({ color: 0xa83224, roughness: 0.7, metalness: 0.3 }),
    cBlue: new THREE.MeshStandardMaterial({ color: 0x1f4e8c, roughness: 0.7, metalness: 0.3 }),
    cGreen: new THREE.MeshStandardMaterial({ color: 0x2d6a3e, roughness: 0.7, metalness: 0.3 }),
    gold: new THREE.MeshStandardMaterial({ color: 0xd4a017, roughness: 0.3, metalness: 1 }),
    trim: new THREE.MeshStandardMaterial({ color: 0xe9e4da, roughness: 0.7 }),
  };
  for (const k of ['road', 'inter', 'asphalt', 'parking', 'runway']) groundMacro(MATS[k], 'asph');
  groundMacro(MATS.sidewalk, 'walk');
  const pastel = ['#ffd1dc', '#bde0fe', '#caffbf', '#fff3b0', '#ffc8a2', '#e0c3fc', '#ffffff'];
  pastel.forEach((c, i) => { MATS['house' + i] = wall(T.F.house, { color: new THREE.Color(c) }); });
  // detalles de edificios: metal de los aires acondicionados y tinacos, baranda de vidrio, paneles solares
  MATS.metal = new THREE.MeshStandardMaterial({ color: 0xb8bcc2, roughness: 0.45, metalness: 0.8 });
  MATS.darkMetal = new THREE.MeshStandardMaterial({ color: 0x3a3f45, roughness: 0.5, metalness: 0.7 });
  MATS.tank = new THREE.MeshStandardMaterial({ color: 0x1f2a36, roughness: 0.6 });
  MATS.solar = new THREE.MeshStandardMaterial({ color: 0x14243d, roughness: 0.15, metalness: 0.6 });
  MATS.railGlass = new THREE.MeshStandardMaterial({ color: 0x9cc6dc, roughness: 0.05, metalness: 0.3, transparent: true, opacity: 0.45, depthWrite: false });
  MATS.awning = new THREE.MeshStandardMaterial({ color: 0x1d6f6a, roughness: 0.8, side: THREE.DoubleSide });
  // vestíbulo: vidrio de piso a techo con montantes y el interior iluminado detrás (recepción, lámparas, plantas, gente)
  const lobbyTex = canvasTex(256, 256, (c, w, h) => {
    c.fillStyle = '#22272c'; c.fillRect(0, 0, w, h); // franja de remate (arriba del vidrio, por la repetición)
    const gh = 198;
    const g = c.createLinearGradient(0, 0, 0, gh); g.addColorStop(0, '#d9c7a4'); g.addColorStop(0.55, '#b39a74'); g.addColorStop(1, '#6d5a44');
    c.fillStyle = g; c.fillRect(0, 0, w, gh);
    c.fillStyle = '#e9e2d4'; c.fillRect(0, 0, w, 22); // cielo raso
    for (let i = 0; i < 6; i++) { const gr = c.createRadialGradient(22 + i * 43, 24, 0, 22 + i * 43, 24, 26); gr.addColorStop(0, 'rgba(255,250,225,1)'); gr.addColorStop(1, 'rgba(255,240,200,0)'); c.fillStyle = gr; c.fillRect(i * 43 - 6, 0, 56, 60); }
    c.fillStyle = '#8f7a5e'; c.fillRect(0, 150, w, 48); // piso
    c.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 6; i++) c.fillRect(22 + i * 43 - 8, 152, 16, 40); // reflejo de lámparas en el piso
    c.fillStyle = '#3b2f25'; c.fillRect(150, 118, 70, 34); c.fillStyle = '#c9b48a'; c.fillRect(146, 114, 78, 6); // recepción
    for (const px of [30, 236]) { c.fillStyle = '#4a3a2c'; c.fillRect(px - 8, 134, 16, 18); c.fillStyle = '#2f6b3a'; c.beginPath(); c.ellipse(px, 118, 15, 22, 0, 0, 7); c.fill(); } // plantas
    const person = (x, sc, col) => { c.fillStyle = col; c.fillRect(x - 5 * sc, 112, 10 * sc, 26 * sc); c.fillStyle = '#2a2a33'; c.fillRect(x - 4 * sc, 112 + 26 * sc, 8 * sc, 14 * sc); c.fillStyle = '#7a5a40'; c.beginPath(); c.arc(x, 105, 5 * sc, 0, 7); c.fill(); };
    person(80, 1, '#2d4d7a'); person(110, 0.9, '#9a3030'); person(186, 0.85, '#222');
    const r = c.createLinearGradient(0, 0, w, gh); r.addColorStop(0, 'rgba(70,110,140,.35)'); r.addColorStop(0.5, 'rgba(120,160,190,.12)'); r.addColorStop(1, 'rgba(50,80,110,.4)');
    c.fillStyle = r; c.fillRect(0, 0, w, gh); // tinte del vidrio
    c.fillStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.moveTo(40, 0); c.lineTo(90, 0); c.lineTo(30, gh); c.lineTo(-20, gh); c.fill();
    c.fillStyle = '#1c2024'; c.fillRect(0, 0, 6, gh); c.fillRect(125, 0, 6, gh); c.fillRect(0, 40, w, 4); c.fillRect(0, gh - 4, w, 4); // montantes
  });
  MATS.lobby = new THREE.MeshStandardMaterial({ map: lobbyTex, emissiveMap: lobbyTex, roughness: 0.1, metalness: 0.25, emissive: 0xffffff, emissiveIntensity: 0, envMapIntensity: 1.1 });
  nightMats.push(MATS.lobby);
  // Miami
  MATS.mglass = wall(T.F.mglass, { envMapIntensity: 1.9 });
  MATS.mglass2 = wall(T.F.mglass, { envMapIntensity: 1.9, color: new THREE.Color(0xa9c4e6) });
  MATS.mglass3 = wall(T.F.mglass, { envMapIntensity: 1.9, color: new THREE.Color(0xd9ecd8) });
  ['#ffc2d4', '#a8eadb', '#d7c4f5', '#ffd6a8', '#9fd8f0', '#fff0a0'].forEach((c, i) => { MATS['deco' + i] = wall(T.F.deco, { color: new THREE.Color(c) }); });
  MATS.white = new THREE.MeshStandardMaterial({ color: 0xf6f6f2, roughness: 0.55 });
  // Gran Manzana: ladrillo en tres tonos, piedra caliza Art Deco, cobre verde, tanques de agua de madera
  MATS.brick0 = wall(T.F.brick); MATS.brick1 = wall(T.F.brick, { color: new THREE.Color(0xc9a58a) }); MATS.brick2 = wall(T.F.brick, { color: new THREE.Color(0x9aa0a8) });
  MATS.lime = wall(T.F.lime); MATS.lime2 = wall(T.F.lime, { color: new THREE.Color(0xc4c9cf) });
  MATS.nyglass = wall(T.F.mglass, { envMapIntensity: 1.9, color: new THREE.Color(0xa9bdd6) });
  MATS.copper = new THREE.MeshStandardMaterial({ color: 0x5fa28a, roughness: 0.55, metalness: 0.45 });
  MATS.steel = new THREE.MeshStandardMaterial({ color: 0xc9ced4, roughness: 0.22, metalness: 0.95, envMapIntensity: 1.4 });
  MATS.stone = new THREE.MeshStandardMaterial({ map: T.concrete, color: 0xcab89a, roughness: 0.9 });
  MATS.waterTank = new THREE.MeshStandardMaterial({ map: T.wood, color: 0x9a7b5a, roughness: 0.95 });
  MATS.taxiY = new THREE.MeshStandardMaterial({ color: 0xf2c200, roughness: 0.4 });
  MATS.pavers = ground(T.pavers, T.nSidewalk, { roughness: 0.8 }); groundMacro(MATS.pavers, 'walk');
  MATS.cable = new THREE.MeshStandardMaterial({ color: 0xf2f4f6, roughness: 0.35, metalness: 0.6 });
  // neón: brilla poco de día y mucho de noche (el bloom lo hace resplandecer)
  for (const [k, c] of [['neonP', 0xff2fa8], ['neonC', 0x22e6ff], ['neonY', 0xffd23a], ['neonV', 0x9b5cff], ['led', 0xdff6ff], ['neonG', 0x3dff7a], ['neonR', 0xff3b2f]]) {
    MATS[k] = new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.6, roughness: 0.4 });
    neonMats.push(MATS[k]);
  }
}
export const neonMats = [];

// ---------- Acumuladores de geometría ----------
function accGet(acc, key) { return acc[key] || (acc[key] = { pos: [], nor: [], uv: [] }); }
function quadUV(a, p0, p1, p2, p3, n, uv) {
  const P = a.pos, N = a.nor, U = a.uv;
  const vs = [[p0, uv[0]], [p1, uv[1]], [p2, uv[2]], [p0, uv[0]], [p2, uv[2]], [p3, uv[3]]];
  for (const [p, u] of vs) { P.push(p[0], p[1], p[2]); N.push(n[0], n[1], n[2]); U.push(u[0], u[1]); }
}
function quad(a, p0, p1, p2, p3, n, u0, v0, u1, v1) {
  quadUV(a, p0, p1, p2, p3, n, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]);
}
const noTree = []; // rectángulos donde no se ponen árboles (parqueos, piscinas, plazas)
const paved = []; // todo lo que no es césped (para la hierba 3D)
let grass = null;
const lawns = [];
function flat(acc, key, x0, z0, x1, z1, y, s = 4) {
  if (key === 'lawn') lawns.push([Math.min(x0, x1) + 0.3, Math.min(z0, z1) + 0.3, Math.max(x0, x1) - 0.3, Math.max(z0, z1) - 0.3]);
  else paved.push([Math.min(x0, x1) - 0.5, Math.min(z0, z1) - 0.5, Math.max(x0, x1) + 0.5, Math.max(z0, z1) + 0.5]);
  if (key === 'parking' || key === 'asphalt' || key === 'runway' || key === 'pool') noTree.push([Math.min(x0, x1) - 2, Math.min(z0, z1) - 2, Math.max(x0, x1) + 2, Math.max(z0, z1) + 2]);
  quad(accGet(acc, key), [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], [0, 1, 0], x0 / s, -z1 / s, x1 / s, -z0 / s);
}
function boxGeo(acc, wallKey, roofKey, x, z, w, d, h, y0 = 0, tw = 32, th = 28) {
  const a = accGet(acc, wallKey), r = accGet(acc, roofKey);
  const x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2, y1 = y0 + h;
  const v0 = y0 / th, v1 = y1 / th;
  quad(a, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1], 0, v0, w / tw, v1);
  quad(a, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1], 0, v0, w / tw, v1);
  quad(a, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0], 0, v0, d / tw, v1);
  quad(a, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0], 0, v0, d / tw, v1);
  quad(r, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [0, 1, 0], x0 / 8, z1 / 8, x1 / 8, z0 / 8);
}
const _v = new THREE.Vector3(), _n = new THREE.Vector3(), _m3 = new THREE.Matrix3();
function appendGeo(acc, key, geo, matrix) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const a = accGet(acc, key);
  const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
  _m3.getNormalMatrix(matrix);
  for (let i = 0; i < p.count; i++) {
    _v.fromBufferAttribute(p, i).applyMatrix4(matrix); a.pos.push(_v.x, _v.y, _v.z);
    _n.fromBufferAttribute(n, i).applyMatrix3(_m3).normalize(); a.nor.push(_n.x, _n.y, _n.z);
    a.uv.push(uv ? uv.getX(i) : 0, uv ? uv.getY(i) : 0);
  }
}
function flush(acc, opts = { shadow: true, hit: true }, parent = null) {
  for (const key in acc) {
    const a = acc[key];
    if (!a.pos.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(a.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(a.nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(a.uv, 2));
    g.computeBoundingSphere(); g.computeBoundingBox();
    const m = new THREE.Mesh(g, MATS[key]);
    m.castShadow = !!opts.shadow; m.receiveShadow = true;
    m.matrixAutoUpdate = false; m.updateMatrix();
    (parent || G.scene).add(m);
    if (opts.hit) G.buildingMeshes.push(m);
  }
}

// ---------- Colocación de objetos ----------
const palms = [], umbrellas = [], lamps = [];
export const BEACH_UMBRELLAS = umbrellas;
let cityTrees = false; // en la ciudad estilo Nueva York van árboles de hoja ancha en vez de palmas
function addPalm(x, z, s = 1) {
  if (cityTrees) { extraTrees.push({ x, z, s: s * rr(0.85, 1.3), r: R() * 6.28 }); addCircle(x, z, 0.4, 6); return; }
  palms.push({ x, z, s: s * rr(0.8, 1.25), r: R() * 6.28 });
  addCircle(x, z, 0.45, 8);
}
const extraTls = { z: [], x: [] }, extraBenches = [], extraBins = [], extraTrees = [];
function bldReg(acc, key, x, z, w, d, h, label, roofKey = 'roof') {
  regB = true; building(acc, key, x, z, w, d, h, roofKey); regB = false;
  if (label) BLDGS[BLDGS.length - 1].label = label;
}
function building(acc, key, x, z, w, d, h, roofKey = 'roof') {
  if (regB) BLDGS.push({ x, z, w, d, h, key });
  boxGeo(acc, key, roofKey, x, z, w, d, h);
  addBox(x - w / 2, z - d / 2, x + w / 2, z + d / 2, h);
  // cornisa arriba, zócalo abajo y franjas cada pocos pisos: los edificios dejan de parecer cajas lisas
  if (h > 5) {
    boxGeo(acc, 'trim', 'roof', x, z, w + 0.7, d + 0.7, 0.6, h - 0.15, 4, 4);
    boxGeo(acc, 'roof', 'roof', x, z, w - 0.6, d - 0.6, 0.9, h, 8, 8); // pretil
    boxGeo(acc, 'trim', 'trim', x, z, w + 0.25, d + 0.25, 0.9, 0, 4, 4);
    if (h > 14 && !key.includes('glass')) for (let y = 11.2; y < h - 4; y += 11.2) boxGeo(acc, 'trim', 'trim', x, z, w + 0.35, d + 0.35, 0.3, y, 4, 4);
  }
  if (h > 12 && R() < 0.75) boxGeo(acc, 'roof', 'roof', x + rr(-w / 5, w / 5), z + rr(-d / 5, d / 5), rr(3, 7), rr(3, 7), rr(2, 3.5), h);
  buildingDetails(acc, key, x, z, w, d, h);
}
const cylG = new THREE.CylinderGeometry(1, 1, 1, 14);
function cylinder(acc, key, x, y, z, r, h) { appendGeo(acc, key, cylG, new THREE.Matrix4().compose(new THREE.Vector3(x, y + h / 2, z), new THREE.Quaternion(), new THREE.Vector3(r, h, r))); }
function tilted(acc, key, x, y, z, w, hh, d, rx) { appendGeo(acc, key, new THREE.BoxGeometry(1, 1, 1), new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, 0, 0)), new THREE.Vector3(w, hh, d))); }
// Balcones, vestíbulo de vidrio, aires acondicionados, tinacos, antenas y paneles solares
function buildingDetails(acc, key, x, z, w, d, h) {
  if (h < 4) return;
  const top = h > 5 ? h + 0.9 : h;
  const house = key.startsWith('house');
  // balcones salientes en los hoteles (uno por piso, en las dos fachadas largas)
  if (key === 'hotel' && h >= 10) {
    const alongX = w >= d, L = (alongX ? w : d) - 1.2;
    for (let y = 3.5 + 0.7; y < h - 2; y += 3.5) for (const sg of [-1, 1]) {
      const off = (alongX ? d : w) / 2 + 0.6;
      const bx = alongX ? x : x + sg * off, bz = alongX ? z + sg * off : z;
      const bw = alongX ? L : 1.2, bd = alongX ? 1.2 : L;
      boxGeo(acc, 'trim', 'trim', bx, bz, bw, bd, 0.18, y, 4, 4);
      const rx = alongX ? x : x + sg * (off + 0.55), rz = alongX ? z + sg * (off + 0.55) : z;
      boxGeo(acc, 'railGlass', 'railGlass', rx, rz, alongX ? L : 0.05, alongX ? 0.05 : L, 1.0, y + 0.18, 4, 4);
      boxGeo(acc, 'metal', 'metal', rx, rz, alongX ? L : 0.07, alongX ? 0.07 : L, 0.06, y + 1.18, 4, 4);
    }
  }
  // vestíbulo de vidrio oscuro y marquesina en torres y hoteles grandes
  if ((key.includes('glass') || key === 'hotel') && h > 18) {
    boxGeo(acc, 'lobby', 'lobby', x, z, w + 0.12, d + 0.12, 3.6, 0.9, 4, 4);
    const front = w >= d;
    boxGeo(acc, 'trim', 'trim', front ? x : x - w / 2 - 1.4, front ? z - d / 2 - 1.4 : z, front ? Math.min(w * 0.5, 14) : 2.8, front ? 2.8 : Math.min(d * 0.5, 14), 0.3, 4.6, 4, 4);
  }
  // azotea
  const n = house ? (R() < 0.6 ? 1 : 0) : 1 + Math.floor(R() * Math.min(5, w * d / 120));
  for (let i = 0; i < n; i++) {
    const ax = x + rr(-w / 2 + 2, w / 2 - 2), az = z + rr(-d / 2 + 2, d / 2 - 2);
    boxGeo(acc, 'metal', 'darkMetal', ax, az, 1.6, 1.1, 0.95, top, 4, 4);
    boxGeo(acc, 'darkMetal', 'darkMetal', ax, az + 0.56, 1.0, 0.04, 0.6, top + 0.18, 4, 4); // rejilla del ventilador
  }
  if (!house && h < 40 && R() < 0.7) { const tx = x + rr(-w / 3, w / 3), tz = z + rr(-d / 3, d / 3); cylinder(acc, 'tank', tx, top, tz, 0.9, 1.6); cylinder(acc, 'tank', tx + 2.2, top, tz, 0.9, 1.6); }
  if (house && R() < 0.75) cylinder(acc, 'tank', x + rr(-w / 4, w / 4), top, z + rr(-d / 4, d / 4), 0.6, 1.2);
  if (house && R() < 0.5) for (let k = 0; k < 2; k++) tilted(acc, 'solar', x - w / 4 + k * 2.2, top + 0.6, z - d / 4, 2, 0.08, 1.4, -0.45);
  if (h > 40) { const ax = x + rr(-w / 5, w / 5), az = z + rr(-d / 5, d / 5); boxGeo(acc, 'darkMetal', 'darkMetal', ax, az, 0.3, 0.3, rr(8, 16), top, 4, 4); }
  if (h > 25 && !house) for (let i = 0; i < 2; i++) boxGeo(acc, 'darkMetal', 'darkMetal', x + rr(-w / 3, w / 3), z + rr(-d / 3, d / 3), 0.12, 0.12, rr(2, 4), top, 4, 4);
}
const coneG = new THREE.ConeGeometry(1, 1, 4, 1).rotateY(Math.PI / 4);
function pyramid(acc, key, x, z, w, d, y, h) {
  const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y + h / 2, z), new THREE.Quaternion(), new THREE.Vector3(w / Math.SQRT2 * 1.08, h, d / Math.SQRT2 * 1.08));
  appendGeo(acc, key, coneG, m);
}
function pool(acc, x0, z0, x1, z1) {
  flat(acc, 'sidewalk', x0 - 2, z0 - 2, x1 + 2, z1 + 2, 0.1, 4);
  flat(acc, 'pool', x0, z0, x1, z1, 0.12, 8);
}
function parkingLot(acc, x0, z0, x1, z1, specs) {
  flat(acc, 'parking', x0, z0, x1, z1, 0.1, 5);
  const rows = Math.floor((z1 - z0) / 14);
  for (let r = 0; r < rows; r++) {
    const z = z0 + 7 + r * 14;
    for (let x = x0 + 4; x < x1 - 3; x += 5) {
      if (R() < 0.2) parkingSpots.push({ x, z, h: R() < 0.5 ? 0 : Math.PI, spec: rpick(specs) });
    }
  }
}

export function sign(text, x, y, z, w, h, rotY, bg = '#111', fg = '#fff', emissive = 0.6) {
  const tex = canvasTex(512, 128, (c, cw, ch) => {
    c.fillStyle = bg; c.fillRect(0, 0, cw, ch);
    c.fillStyle = fg; c.font = 'bold 64px Impact, Arial Black, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    let size = 64; while (c.measureText(text).width > cw - 30 && size > 20) { size -= 4; c.font = `bold ${size}px Impact, Arial Black, sans-serif`; }
    c.fillText(text, cw / 2, ch / 2 + 4);
  }, false);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: emissive, roughness: 0.6 }));
  m.position.set(x, y, z); m.rotation.y = rotY; G.scene.add(m);
  return m;
}

// ---------- Casas en venta ----------
// door: marca para entrar/comprar · garage: donde aparecen tus carros · sign: cartel de SE VENDE
export const HOUSES = [
  { id: 'barrio', name: 'Casa en Villa Verón', price: 15000, desc: 'Casa sencilla de barrio con marquesina para 1 carro.',
    x: -304, z: 96, door: { x: -289, z: 96 }, garage: { x: -272, z: 112, h: Math.PI }, sign: [-266, 82, Math.PI / 2] },
  { id: 'centro', name: 'Penthouse Torre Centro', price: 45000, desc: 'Apartamento en el último piso de una torre del centro.',
    x: -196, z: -196, door: { x: -215, z: -196 }, garage: { x: -234, z: -180, h: Math.PI }, sign: [-232, -212, -Math.PI / 2] },
  { id: 'villa', name: 'Villa Frente al Mar', price: 120000, desc: 'Villa con piscina pegada a la playa.',
    x: 399, z: -396, door: { x: 379, z: -396 }, garage: { x: 366, z: -378, h: Math.PI }, sign: [364, -414, -Math.PI / 2] },
  { id: 'mansion', name: 'Mansión Cap Cana', price: 300000, desc: 'La casa más grande de la isla: piscina, fuente y garaje doble.',
    x: 296, z: -396, door: { x: 322, z: -400 }, garage: { x: 333, z: -376, h: Math.PI }, sign: [338, -428, Math.PI / 2] },
];
export const houseSigns = {};
function forSale(h) {
  const [x, z, r] = h.sign;
  const g = new THREE.Group();
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.15, 2.4, 0.15), MATS.wood); post.position.set(0, 1.2, 0); g.add(post);
  const tex = canvasTex(256, 128, (c, w, hh) => {
    c.fillStyle = '#c8102e'; c.fillRect(0, 0, w, hh); c.fillStyle = '#fff'; c.fillRect(8, 8, w - 16, hh - 16);
    c.fillStyle = '#c8102e'; c.font = 'bold 54px Impact, Arial Black'; c.textAlign = 'center'; c.fillText('SE VENDE', w / 2, 62);
    c.fillStyle = '#111'; c.font = 'bold 30px Arial'; c.fillText('$' + h.price.toLocaleString('en-US'), w / 2, 104);
  }, false);
  const board = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.2), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7, side: THREE.DoubleSide }));
  board.position.set(0, 2.2, 0.1); g.add(board);
  g.position.set(x, 0, z); g.rotation.y = r; G.scene.add(g);
  houseSigns[h.id] = g;
}
const HOUSE_BUILD = {
  barrio(acc, h) {
    boxGeo(acc, 'house2', 'roof', -300, 96, 16, 14, 4.5);
    addBox(-308, 89, -292, 103, 4.5);
    pyramid(acc, 'tile', -300, 96, 17, 15, 4.5, 2.6);
    flat(acc, 'parking', -280, 104, -264, 120, 0.1, 5);
    boxGeo(acc, 'wood', 'wood', -272, 112, 9, 8, 0.25, 3.2); // techo de la marquesina
    for (const [x, z] of [[-276.5, 108.3], [-267.5, 108.3], [-276.5, 115.7], [-267.5, 115.7]]) boxGeo(acc, 'wood', 'wood', x, z, 0.25, 0.25, 3.2);
    addPalm(-320, 70); addPalm(-320, 125); addPalm(-285, 75);
  },
  centro(acc) {
    building(acc, 'glass', -196, -196, 30, 30, 64);
    boxGeo(acc, 'glass', 'roof', -196, -196, 18, 18, 8, 64);
    boxGeo(acc, 'wood', 'wood', -214, -196, 6, 10, 0.4, 4); // marquesina de la entrada
    flat(acc, 'parking', -240, -188, -226, -172, 0.1, 5);
    addPalm(-230, -225); addPalm(-165, -230); addPalm(-230, -160);
  },
  villa(acc) {
    building(acc, 'house6', 395, -396, 22, 18, 7);
    boxGeo(acc, 'wood', 'wood', 395, -396, 24, 20, 0.5, 7);
    pool(acc, 410, -406, 424, -386);
    flat(acc, 'parking', 360, -386, 372, -370, 0.1, 5);
    for (const [x, z] of [[372, -425], [372, -365], [425, -425], [425, -365], [430, -396]]) addPalm(x, z);
  },
  mansion(acc) {
    building(acc, 'house1', 298, -400, 34, 24, 9);
    boxGeo(acc, 'house1', 'roof', 298, -400, 22, 16, 5, 9);
    boxGeo(acc, 'wood', 'wood', 298, -400, 36, 26, 0.6, 9);
    for (const z of [-410, -390]) boxGeo(acc, 'hotel', 'hotel', 316.5, z, 0.8, 0.8, 8); // columnas de la entrada
    boxGeo(acc, 'roof', 'roof', 318, -400, 5, 24, 0.5, 8);
    pool(acc, 262, -430, 286, -414);
    boxGeo(acc, 'roof', 'pool', 298, -362, 6, 6, 0.8); addBox(295, -365, 301, -359, 0.8); // fuente
    flat(acc, 'parking', 326, -388, 340, -364, 0.1, 5);
    for (const [x, z] of [[262, -360], [262, -440], [335, -440], [335, -355], [280, -360], [316, -360]]) addPalm(x, z);
  },
};

// caja girada con UV de fachada (cada 32 m a lo ancho y 28 m a lo alto, como boxGeo)
function rotBox(acc, wallKey, roofKey, x, y0, z, w, d, h, rot) {
  const g = new THREE.BoxGeometry(w, h, d).toNonIndexed();
  const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const lx = p.getX(i), ly = p.getY(i), lz = p.getZ(i);
    if (Math.abs(n.getY(i)) > 0.5) uv.setXY(i, lx / 8, lz / 8);
    else uv.setXY(i, (Math.abs(n.getX(i)) > 0.5 ? lz + d / 2 : lx + w / 2) / 32, (ly + h / 2 + y0) / 28);
  }
  const top = new THREE.BufferGeometry(), side = new THREE.BufferGeometry();
  const split = (keep) => { const out = { pos: [], nor: [], uv: [] };
    for (let t = 0; t < p.count; t += 3) { const isTop = Math.abs(n.getY(t)) > 0.5; if (isTop !== keep) continue;
      for (let k = 0; k < 3; k++) { out.pos.push(p.getX(t + k), p.getY(t + k), p.getZ(t + k)); out.nor.push(n.getX(t + k), n.getY(t + k), n.getZ(t + k)); out.uv.push(uv.getX(t + k), uv.getY(t + k)); } }
    return out; };
  for (const [geo, o] of [[side, split(false)], [top, split(true)]]) {
    geo.setAttribute('position', new THREE.Float32BufferAttribute(o.pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(o.nor, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(o.uv, 2));
  }
  const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y0 + h / 2, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rot, 0)), new THREE.Vector3(1, 1, 1));
  appendGeo(acc, wallKey, side, m); appendGeo(acc, roofKey, top, m);
}
// Torre Caribe 360: el edificio más alto de la ciudad, se va girando por tramos y termina en una aguja
function landmarkTower(acc, x, z) {
  const segs = [[42, 72, 0], [38, 58, 0.14], [33, 48, 0.28], [27, 38, 0.42], [20, 22, 0.56]];
  let y = 0;
  flat(acc, 'sidewalk', x - 40, z - 40, x + 40, z + 40, 0.11, 4);
  for (const [w, h, rot] of segs) {
    rotBox(acc, 'glass', 'roof', x, y, z, w, w, h, rot);
    rotBox(acc, 'trim', 'trim', x, y + h - 0.6, z, w + 1.2, w + 1.2, 1.2, rot); // anillo entre tramos
    y += h;
  }
  rotBox(acc, 'metal', 'metal', x, y, z, 8, 8, 6, 0.56);
  cylinder(acc, 'metal', x, y + 6, z, 0.9, 34); // aguja
  cylinder(acc, 'metal', x, y + 40, z, 0.35, 10);
  boxGeo(acc, 'lobby', 'lobby', x, z, 46, 46, 5, 0, 4, 4);
  boxGeo(acc, 'trim', 'trim', x, z - 26, 22, 6, 0.4, 5.4, 4, 4);
  addBox(x - 23, z - 23, x + 23, z + 23, y + 50);
  G.landmarkTop = y + 50;
  sign('TORRE CARIBE 360', x, 7.5, z - 23.4, 18, 2, Math.PI, '#0b2a44', '#ffd36b', 0.9);
  for (const [a, b] of [[-34, -34], [34, -34], [-34, 34], [34, 34]]) addPalm(x + a, z + b);
}

// Islas: terreno, casa, muelle, palmeras y (en la grande) pista privada
function buildIslands() {
  const acc = {};
  const sandTex = T.sand.clone(); sandTex.repeat.set(1, 1); sandTex.needsUpdate = true;
  const mat = new THREE.MeshStandardMaterial({ map: sandTex, vertexColors: true, roughness: 1 });
  for (const isl of ISLANDS) {
    const RINGS = 22, SEG = 72, pos = [], col = [], uv = [], idx = [];
    for (let r = 0; r <= RINGS; r++) for (let sI = 0; sI < SEG; sI++) {
      const t = (r / RINGS) * 1.3, a = (sI / SEG) * Math.PI * 2;
      const x = isl.x + Math.cos(a) * isl.rx * t, z = isl.z + Math.sin(a) * isl.rz * t;
      const y = Math.max(-12, islandH(isl, x, z));
      pos.push(x, y, z); uv.push(x / 8, z / 8);
      const g = 1 - smoothstep(0.72, 0.86, t); // pasto en el centro, arena en la orilla
      col.push(1 - g * 0.6, 1 - g * 0.28, 1 - g * 0.72);
    }
    for (let r = 0; r < RINGS; r++) for (let sI = 0; sI < SEG; sI++) {
      const a = r * SEG + sI, b = r * SEG + (sI + 1) % SEG, c = a + SEG, d = b + SEG;
      idx.push(a, b, c, b, d, c);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat); m.receiveShadow = true; G.scene.add(m); G.buildingMeshes.push(m);
    // muelle de madera hacia la ciudad
    const dock = new THREE.Mesh(new THREE.BoxGeometry(isl.dockX1 - isl.dockX0, 0.4, 4.4), MATS.wood);
    dock.position.set((isl.dockX0 + isl.dockX1) / 2, 0.6, isl.z); dock.castShadow = dock.receiveShadow = true; G.scene.add(dock); G.buildingMeshes.push(dock);
    for (let x = isl.dockX0 + 2; x < isl.dockX1 - 6; x += 6) for (const sg of [-1, 1]) cylinder(acc, 'wood', x, -4, isl.z + sg * 2, 0.18, 4.6);
    // moto acuática gratis en cada muelle (para volver a tierra)
    parkingSpots.push({ x: isl.dockX0 + 6, z: isl.z - 6, h: -Math.PI / 2, spec: 'jetski', island: true });
    const free = (px, pz, pad) => !(isl.strip && pz > isl.strip.z0 - pad && pz < isl.strip.z1 + pad) && Math.hypot(px - isl.door.x, pz - isl.door.z) > 26 + pad;
    // palmeras en la orilla y adentro
    for (let k = 0; k < 26 + isl.rx / 6; k++) {
      const a = R() * Math.PI * 2, t = k % 3 === 0 ? rr(0.2, 0.7) : rr(0.72, 0.86);
      const px = isl.x + Math.cos(a) * isl.rx * t, pz = isl.z + Math.sin(a) * isl.rz * t;
      if (free(px, pz, 4) && Math.abs(pz - isl.z) > 4) addPalm(px, pz, 1.1);
    }
  }
  const [cayo, par, mag] = ISLANDS;
  // Cayo Coral: cabaña con techo de cana
  boxGeo(acc, 'house3', 'roof', 760, -246, 12, 10, 4); addBox(754, -251, 766, -241, 4);
  pyramid(acc, 'thatch', 760, -246, 14, 12, 4, 4);
  boxGeo(acc, 'wood', 'wood', 760, -238, 12, 5, 0.3, 0.1);
  // Isla Paraíso: villa, piscina y helipuerto
  building(acc, 'house6', 940, 262, 26, 18, 7.5);
  boxGeo(acc, 'wood', 'wood', 940, 262, 28, 20, 0.5, 7.5);
  pool(acc, 925, 282, 955, 294);
  flat(acc, 'parking', 978, 240, 996, 258, 0.12, 6);
  // Isla del Magnate: mansión, piscina, pista
  building(acc, 'house1', 1110, -470, 40, 28, 10);
  boxGeo(acc, 'house1', 'roof', 1110, -470, 26, 18, 5, 10);
  boxGeo(acc, 'wood', 'wood', 1110, -470, 42, 30, 0.6, 10);
  for (const xx of [1100, 1120]) boxGeo(acc, 'hotel', 'hotel', xx, -455.5, 0.9, 0.9, 9);
  pool(acc, 1150, -490, 1176, -470);
  const st = mag.strip;
  flat(acc, 'runway', st.x0, st.z0, st.x1, st.z1, 0.26, 20);
  flush(acc, { shadow: true, hit: true });
  sign('ISLA PARAÍSO', 940, 3, 252.6, 8, 1.2, Math.PI, '#0a6d8a', '#fff');
  void cayo; void par;
}

// ---------- Lotes especiales ----------
const SPECIALS = [
  ...HOUSES.map((h) => ({ x: h.x, z: h.z, build(acc) { noTree.push([h.x - 46, h.z - 46, h.x + 46, h.z + 46]); HOUSE_BUILD[h.id](acc, h); forSale(h); } })),
  { x: -200, z: 200, build() { buildStore(ROB_SITES.find((q) => q.id === 'colmado1'), { ext: 'house2', awn: 'cRed', bg: '#c8102e' }); addPalm(-230, 190); addPalm(-170, 230); } },
  { x: 200, z: -300, build() { buildStore(ROB_SITES.find((q) => q.id === 'super1'), { ext: 'house4', awn: 'cBlue', bg: '#0b5fa5', W: 16, D: 14 }); addPalm(230, -300); addPalm(170, -330); } },
  { x: -300, z: 0, build() { buildStore(ROB_SITES.find((q) => q.id === 'colmado2'), { ext: 'house3', awn: 'cGreen', bg: '#1b7a3a', fg: '#fff3b0' }); addPalm(-300, 30); } },
  { x: 0, z: 0, build() { buildBank(ROB_SITES.find((q) => q.id === 'banco')); for (const [x, z] of [[-20, -30], [-20, 38], [40, -30], [40, 38]]) addPalm(x, z); } },
  { x: 100, z: 0, build() { buildJewelry(ROB_SITES.find((q) => q.id === 'joyeria')); addPalm(120, -30); addPalm(120, 40); } },
  { x: -200, z: 0, build(acc) { buildGasStation(ROB_SITES.find((q) => q.id === 'bomba')); flat(acc, 'asphalt', -241, -14, -222, 22, 0.1, 8); addPalm(-190, 30); } },
  { x: 296, z: 200, build() { buildPharmacy(ROB_SITES.find((q) => q.id === 'farmacia')); addPalm(280, 200); addPalm(320, 210); } },
  { x: 296, z: -100, build() { buildExchange(ROB_SITES.find((q) => q.id === 'cambio')); addPalm(270, -90); addPalm(320, -100); } },
  { x: 296, z: 100, build() { buildClub(ROB_SITES.find((q) => q.id === 'club')); addPalm(337, 117); addPalm(337, 75); } },
  { x: 210, z: 100, build(acc) { // casa de seguridad
    building(acc, 'house6', 215, 96, 26, 22, 8, 'roof');
    boxGeo(acc, 'wood', 'wood', 215, 96, 28, 24, 0.6, 8);
    pool(acc, 232, 68, 246, 86);
    for (const [x, z] of [[200, 70], [240, 120], [230, 60], [245, 100], [205, 125]]) addPalm(x, z);
    sign('CASA', 201.9, 6, 96, 6, 1.5, -Math.PI / 2, '#0b3d91');
    flat(acc, 'parking', 176, 64, 196, 84, 0.1, 5);
    parkingSpots.push({ x: 184, z: 74, h: 0, spec: 'aston' }, { x: 190, z: 72, h: 0, spec: 'moto' });
  } },
  { x: 100, z: -110, build(acc) { // concesionario
    building(acc, 'glass', 85, -104, 40, 30, 8);
    flat(acc, 'parking', 110, -150, 141, -60, 0.1, 5);
    sign('SUPERCARROS PUNTA CANA', 105.1, 6, -104, 26, 4, Math.PI / 2, '#c8102e');
    for (const [x, z] of [[60, -140], [60, -65], [100, -140]]) addPalm(x, z);
    [['veloce', -92], ['porsa', -106], ['mustango', -120], ['ferrino', -134], ['lambora', -148]].forEach(([spec, z]) => parkingSpots.push({ x: 125, z, h: Math.PI / 2, spec }));
    [['aston', -92], ['volta', -106], ['mclara', -120], ['rango', -134], ['moto', -146]].forEach(([spec, z]) => parkingSpots.push({ x: 136, z, h: Math.PI / 2, spec }));
  } },
  { x: 0, z: -196, build(acc) { landmarkTower(acc, 4, -196); } }, // rascacielos emblemático
  { x: -100, z: 96, build(acc) { // armería
    building(acc, 'roof', -80, 96, 18, 14, 5);
    sign('ARMERÍA', -70.9, 4, 96, 8, 2, Math.PI / 2, '#8b0000');
    addPalm(-120, 70); addPalm(-120, 125);
  } },
  { x: -110, z: -110, build(acc) { // hospital
    building(acc, 'hotel', -100, -110, 40, 30, 18);
    sign('HOSPITAL ✚', -79.9, 14, -110, 16, 4, Math.PI / 2, '#ffffff', '#d00000');
    flat(acc, 'parking', -140, -150, -122, -70, 0.1, 5);
  } },
  { x: -310, z: -300, build(acc) { // policía
    building(acc, 'hotel', -310, -300, 36, 24, 10);
    sign('POLICÍA NACIONAL', -291.9, 8, -300, 18, 3, Math.PI / 2, '#0b3d91');
    flat(acc, 'parking', -290, -345, -262, -255, 0.1, 5);
    parkingSpots.push({ x: -280, z: -335, h: Math.PI / 2, spec: 'police' }, { x: -280, z: -265, h: Math.PI / 2, spec: 'police' });
  } },
  { x: 400, z: -200, build(acc) { // casino
    building(acc, 'glass', 405, -196, 44, 60, 16);
    boxGeo(acc, 'gold', 'gold', 405, -196, 46, 62, 1.2, 16);
    boxGeo(acc, 'gold', 'gold', 382.4, -196, 1, 12, 7, 0);
    sign('CASINO CARIBE', 382.8, 12, -196, 30, 6, -Math.PI / 2, '#3b0a57', '#ffd700', 1.2);
    for (const z of [-235, -157]) for (const x of [370, 390, 410, 430]) addPalm(x, z);
  } },
  { x: 400, z: 500, build(acc) { // marina
    building(acc, 'house4', 395, 470, 16, 12, 5);
    sign('MARINA CAP CANA', 395, 4, 476.1, 10, 2, 0, '#0b5fa5');
    for (const [x, z] of [[375, 500], [375, 540], [430, 480], [430, 560]]) addPalm(x, z);
  } },
  { x: -560, z: 230, build(acc) { // almacenes de la banda
    building(acc, 'roof', -595, 190, 24, 30, 9);
    building(acc, 'roof', -560, 235, 30, 16, 9);
    const cont = (k, x, z, w, d) => { boxGeo(acc, k, k, x, z, w, d, 2.6); addBox(x - w / 2, z - d / 2, x + w / 2, z + d / 2, 2.6); };
    cont('cRed', -550, 175, 12, 2.5); cont('cBlue', -600, 225, 2.5, 12); cont('cGreen', -540, 215, 12, 2.5); cont('cBlue', -550, 178, 12, 2.5);
    flat(acc, 'asphalt', -612, 159, -536, 249, 0.1, 8);
  } },
];

// torres más variadas: material distinto, escalonamientos y remate (pirámide de cobre, aguja o corona iluminada)
const towerKey = () => { const r = R(); return r < 0.36 ? 'glass' : r < 0.56 ? 'hotel' : r < 0.72 ? 'mglass2' : r < 0.86 ? 'lime2' : 'mglass3'; };
function towerTop(acc, key, x, z, w, d, h) {
  let tw = w, td = d, top = h;
  const tiers = h > 55 ? (R() < 0.45 ? 2 : R() < 0.6 ? 1 : 0) : 0;
  for (let i = 0; i < tiers; i++) {
    tw *= rr(0.68, 0.82); td *= rr(0.68, 0.82);
    const th = rr(8, 18);
    boxGeo(acc, 'trim', 'trim', x, z, tw + 1.6, td + 1.6, 0.5, top, 4, 4);
    boxGeo(acc, key, 'roof', x, z, tw, td, th, top + 0.5);
    top += th + 0.5;
  }
  const r = R();
  if (h > 60 && r < 0.3) {
    pyramid(acc, R() < 0.5 ? 'copper' : 'darkMetal', x, z, tw * 0.9, td * 0.9, top, rr(6, 12));
  } else if (h > 60 && r < 0.55) {
    boxGeo(acc, 'darkMetal', 'darkMetal', x, z, tw * 0.35, td * 0.35, 4, top, 4, 4);
    cylinder(acc, 'steel', x, top + 4, z, 0.35, rr(14, 26));
  } else if (h > 45 && r < 0.75) {
    // corona: marco de luces led en el borde del techo (brilla de noche)
    for (const sg of [-1, 1]) {
      boxGeo(acc, 'led', 'led', x, z + sg * (td / 2 + 0.05), tw, 0.15, 0.35, top + 1.2, 4, 4);
      boxGeo(acc, 'led', 'led', x + sg * (tw / 2 + 0.05), z, 0.15, td, 0.35, top + 1.2, 4, 4);
    }
    // helipuerto
    if (tw > 16 && td > 16 && R() < 0.5) { cylinder(acc, 'darkMetal', x, top + 0.9, z, 6, 0.3); cylinder(acc, 'neonY', x, top + 1.15, z, 0.6, 0.06); }
  }
}
// Manzanas estilo Nueva York: rascacielos Art Deco y de vidrio en el centro, filas de ladrillo con tanques de agua
// en los barrios, hoteles de piedra junto al malecón de la playa, algún parque y estacionamientos
let KIT = null;
function genLot(acc, lx0, lx1, lz0, lz1, theme) {
  if (!KIT) KIT = nyKit({ acc, boxGeo, building: bldReg, cylinder, appendGeo, R, rr, rpick });
  const m = 7;
  const x0 = lx0 + m, x1 = lx1 - m, z0 = lz0 + m, z1 = lz1 - m;
  const W = x1 - x0, D = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  if (W < 12 || D < 12) return;
  const r = R();
  const along = W >= D;
  let type;
  if (theme === 'downtown') type = r < 0.38 ? 'glass' : r < 0.7 ? 'deco' : r < 0.9 ? 'mixed' : r < 0.96 ? 'plaza' : 'parking';
  else if (theme === 'resort') type = r < 0.75 ? 'boardwalk' : 'park';
  else type = r < 0.55 ? 'rows' : r < 0.72 ? 'midrise' : r < 0.84 ? 'park' : r < 0.92 ? 'parking' : 'deco';
  const lawnUnder = () => { flat(acc, 'lawn', x0 - 1, z0 - 1, x1 + 1, z1 + 1, 0.1, 8); };
  // rellena con filas de ladrillo los lados que quedan libres alrededor de una torre (sin plazas vacías enormes)
  const fillSides = (tw, td) => {
    const gx = (W - tw) / 2 - 3, gz = (D - td) / 2 - 3;
    if (gx >= 12) { KIT.brickRow(x0, x0 + Math.min(gx, 20), z0, z1, false); KIT.brickRow(x1 - Math.min(gx, 20), x1, z0, z1, false); }
    else if (gz >= 12) { KIT.brickRow(x0, x1, z0, z0 + Math.min(gz, 20), true); KIT.brickRow(x0, x1, z1 - Math.min(gz, 20), z1, true); }
  };
  if (type === 'glass') {
    if (W >= 60 && R() < 0.6) for (const sg of [-1, 1]) KIT.glassTower(cx + sg * W / 4, cz + rr(-4, 4), Math.min(W * 0.4, 28), Math.min(D - 6, rr(24, 34)), rr(70, 140), 'Torre de oficinas');
    else { const tw = Math.min(W - 6, rr(26, 40)), td = Math.min(D - 6, rr(26, 40)); KIT.glassTower(cx, cz, tw, td, rr(90, 165), 'Torre de oficinas'); fillSides(tw, td); }
  } else if (type === 'deco') {
    const crown = rpick(['spire', 'pyramid', 'pyramid', 'antenna']);
    const tw = Math.min(W - 4, rr(32, 44)), td = Math.min(D - 4, rr(30, 40));
    KIT.decoTower(cx, cz, tw, td, theme === 'downtown' ? rr(95, 150) : rr(60, 90), 'Torre de oficinas', crown);
    fillSides(tw, td);
  } else if (type === 'mixed') {
    KIT.decoTower(along ? x0 + W * 0.28 : cx, along ? cz : z0 + D * 0.28, along ? W * 0.5 : Math.min(W, 36), along ? Math.min(D, 36) : D * 0.5, rr(80, 120), 'Torre de oficinas', R() < 0.5 ? 'pyramid' : 'spire');
    if (along) KIT.brickRow(x0 + W * 0.58, x1, z0, z1, false); else KIT.brickRow(x0, x1, z0 + D * 0.58, z1, true);
  } else if (type === 'rows') {
    // dos filas de edificios de ladrillo pegados con patio interior arbolado
    const dep = Math.min(22, (along ? D : W) * 0.36);
    if (along) { KIT.brickRow(x0, x1, z0, z0 + dep, true); KIT.brickRow(x0, x1, z1 - dep, z1, true); }
    else { KIT.brickRow(x0, x0 + dep, z0, z1, false); KIT.brickRow(x1 - dep, x1, z0, z1, false); }
    if (along) flat(acc, 'lawn', x0 + 2, z0 + dep + 2, x1 - 2, z1 - dep - 2, 0.1, 8); else flat(acc, 'lawn', x0 + dep + 2, z0 + 2, x1 - dep - 2, z1 - 2, 0.1, 8);
    for (let i = 0; i < 3; i++) addPalm(along ? rr(x0 + 4, x1 - 4) : cx, along ? cz : rr(z0 + 4, z1 - 4));
  } else if (type === 'midrise') {
    const key = rpick(['lime', 'lime2', 'brick1', 'brick2']);
    const w = Math.min(W - 4, rr(30, 50)), d = Math.min(D - 4, rr(26, 40)), h = rr(28, 55);
    bldReg(acc, key, cx, cz, w, d, h, 'Edificio de apartamentos');
    boxGeo(acc, 'stone', 'stone', cx, cz, w + 1.0, d + 1.0, 0.9, h - 0.3, 4, 4);
    KIT.waterTank(cx + rr(-w / 4, w / 4), h + 0.9, cz + rr(-d / 4, d / 4), rr(1.5, 2));
    if (R() < 0.5) towerTop(acc, key, cx, cz, w * 0.8, d * 0.8, h);
  } else if (type === 'boardwalk') {
    // hoteles de piedra y ladrillo frente al malecón
    const w = Math.min(W - 4, rr(24, 34)), d = Math.min(D - 6, rr(40, 70)), h = rr(24, 48);
    const x = x0 + w / 2 + 1, key = rpick(['lime', 'lime2', 'brick0', 'brick1']);
    bldReg(acc, key, x, cz, w, d, h, 'Hotel');
    boxGeo(acc, 'stone', 'stone', x, cz, w + 1, d + 1, 0.9, h - 0.3, 4, 4);
    if (R() < 0.6) KIT.waterTank(x, h + 0.9, cz + rr(-d / 4, d / 4), 1.8);
    else boxGeo(acc, 'neonC', 'neonC', x, cz, w + 0.3, d + 0.3, 0.25, h + 0.6, 2, 2);
    lawnUnder();
  } else if (type === 'park' || type === 'plaza') {
    if (type === 'plaza') { flat(acc, 'pavers', x0, z0, x1, z1, 0.1, 6); noTree.push([x0, z0, x1, z1]); boxGeo(acc, 'stone', 'pool', cx, cz, 10, 10, 0.8); addBox(cx - 5, cz - 5, cx + 5, cz + 5, 0.8); }
    else lawnUnder();
    const n = 6 + Math.floor(R() * 8);
    for (let i = 0; i < n; i++) addPalm(rr(x0, x1), rr(z0, z1));
  } else if (type === 'parking') {
    parkingLot(acc, x0, z0, x1, z1, ['sedan', 'taxi', 'taxi', 'tacona', 'sedan', 'rango', 'mustango', 'ferrino', 'aston', 'porsa', 'lambora', 'claseg', 'veloce', 'volta', 'mclara', 'moto', 'taxi']);
  }
  regB = true;
}

// ---------- Construcción del mundo ----------
// rompe la repetición de la textura del césped: manchas grandes más secas/amarillas y más oscuras
function macroVariation(mat) {
  mat.onBeforeCompile = (sh) => {
    sh.vertexShader = 'varying vec3 vMW;\n' + sh.vertexShader.replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\n vMW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = 'varying vec3 vMW;\n float hn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); float a = fract(sin(dot(i, vec2(12.9898,78.233)))*43758.5), b = fract(sin(dot(i+vec2(1,0), vec2(12.9898,78.233)))*43758.5), c = fract(sin(dot(i+vec2(0,1), vec2(12.9898,78.233)))*43758.5), d = fract(sin(dot(i+vec2(1,1), vec2(12.9898,78.233)))*43758.5); return mix(mix(a,b,f.x), mix(c,d,f.x), f.y); }\n' +
      sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
        float n1 = hn(vMW.xz * 0.018) * 0.6 + hn(vMW.xz * 0.07) * 0.3 + hn(vMW.xz * 0.31) * 0.1;
        vec3 dry = vec3(1.15, 1.02, 0.6), lush = vec3(0.68, 0.86, 0.66);
        diffuseColor.rgb *= mix(lush, dry, smoothstep(0.35, 0.75, n1));
        diffuseColor.rgb *= vec3(0.86, 0.9, 0.78);
        float lum = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
        diffuseColor.rgb = mix(vec3(lum), diffuseColor.rgb, 0.72);`);
  };
  mat.customProgramCacheKey = () => 'macroGrass';
}
export function buildWorld() {
  makeTextures(); makeMaterials();
  macroVariation(MATS.lawn);
  const scene = G.scene;
  // terreno base
  const landMatTop = new THREE.MeshStandardMaterial({ map: T.grass, roughness: 1 });
  macroVariation(landMatTop);
  T.grass.repeat.set(1140 / 8, 1390 / 8);
  const rock = new THREE.MeshStandardMaterial({ color: 0x6d6250, roughness: 1 });
  const land = new THREE.Mesh(new THREE.BoxGeometry(1140, 6, 1390), [rock, rock, landMatTop, rock, rock, rock]);
  land.position.set(-130, -3, 0); land.receiveShadow = true; scene.add(land);
  G.buildingMeshes.push(land);
  // arena
  const sandG = new THREE.PlaneGeometry(200, 1600, 40, 1).rotateX(-Math.PI / 2);
  sandG.translate(540, 0, 0);
  const sp = sandG.attributes.position;
  const cols = [];
  for (let i = 0; i < sp.count; i++) {
    const x = sp.getX(i); sp.setY(i, groundHeight(x, 0));
    const wet = smoothstep(470, 500, x); cols.push(1 - wet * 0.35, 1 - wet * 0.35, 1 - wet * 0.3);
  }
  sandG.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  sandG.computeVertexNormals();
  T.sand.repeat.set(200 / 8, 1600 / 8);
  const sandMat = new THREE.MeshStandardMaterial({ map: T.sand, vertexColors: true, roughness: 1 });
  groundMacro(sandMat, 'sand');
  const sand = new THREE.Mesh(sandG, sandMat);
  sand.receiveShadow = true; scene.add(sand); G.buildingMeshes.push(sand);

  const flatAcc = {};
  // calles
  const roadZ = (x, za, zb) => {
    const a = accGet(flatAcc, 'road');
    quadUV(a, [x - RH, 0.05, zb], [x + RH, 0.05, zb], [x + RH, 0.05, za], [x - RH, 0.05, za], [0, 1, 0],
      [[0, zb / 32], [1, zb / 32], [1, za / 32], [0, za / 32]]);
  };
  const roadX = (z, xa, xb) => {
    const a = accGet(flatAcc, 'road');
    quadUV(a, [xa, 0.05, z + RH], [xb, 0.05, z + RH], [xb, 0.05, z - RH], [xa, 0.05, z - RH], [0, 1, 0],
      [[0, xa / 32], [0, xb / 32], [1, xb / 32], [1, xa / 32]]);
  };
  for (const r of ROADS) { roadZ(r, GMIN - RH, GMAX + RH); roadX(r, GMIN - RH, GMAX + RH); }
  roadZ(-250, -620, GMIN - RH);
  roadZ(-450, GMAX + RH, 640); // calle hacia la base militar
  roadZ(150, -692, GMIN - RH); // calle hacia el puente de Miami
  for (const x of ROADS) for (const z of ROADS) {
    quad(accGet(flatAcc, 'inter'), [x - RH, 0.08, z + RH], [x + RH, 0.08, z + RH], [x + RH, 0.08, z - RH], [x - RH, 0.08, z - RH], [0, 1, 0], 0, 0, 1, 1);
  }
  // aeropuerto
  quad(accGet(flatAcc, 'runway'), [RUNWAY.x0, 0.06, RUNWAY.z1], [RUNWAY.x1, 0.06, RUNWAY.z1], [RUNWAY.x1, 0.06, RUNWAY.z0], [RUNWAY.x0, 0.06, RUNWAY.z0], [0, 1, 0], RUNWAY.x0 / 64, 0, RUNWAY.x1 / 64, 1);
  flat(flatAcc, 'sidewalk', -640, -580, -258, -540, 0.07, 6);
  flat(flatAcc, 'sidewalk', -242, -580, -100, -560, 0.07, 6);

  // zonas
  initInteriorMats();
  const XB = [-690, -450, -250, -50, 150, 350, 440];
  const ZB = [-690, -450, -250, -50, 150, 350, 690];
  const isR = (v) => ROADS.includes(v);
  const acc = {};
  cityTrees = true;
  for (let i = 0; i < XB.length - 1; i++) for (let j = 0; j < ZB.length - 1; j++) {
    const xa = XB[i], xb = XB[i + 1], za = ZB[j], zb = ZB[j + 1];
    const x0 = xa + (isR(xa) ? RH : 0), x1 = xb - (isR(xb) ? RH : 0);
    const z0 = za + (isR(za) ? RH : 0), z1 = zb - (isR(zb) ? RH : 0);
    if (j === 0 && xb <= -50) continue; // aeropuerto
    if (i === 0 && j === ZB.length - 2) { G.buildBase && G.buildBase(); continue; } // base militar (base.js)
    flat(flatAcc, 'sidewalk', x0, z0, x1, z1, 0.06, 4);
    const theme = x0 >= 358 ? 'resort' : (xa >= -250 && xb <= 150 && za >= -250 && zb <= 150) ? 'downtown' : 'res';
    const nx = Math.max(1, Math.round((x1 - x0) / 90)), nz = Math.max(1, Math.round((z1 - z0) / 90));
    const lw = (x1 - x0) / nx, lz = (z1 - z0) / nz;
    for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) {
      const lx0 = x0 + a * lw, lx1 = lx0 + lw, lz0 = z0 + b * lz, lz1 = lz0 + lz;
      const sp2 = SPECIALS.find((s) => s.x > lx0 && s.x < lx1 && s.z > lz0 && s.z < lz1);
      if (sp2) { if (!sp2.built) { sp2.built = true; sp2.build(acc); } continue; }
      regB = true; genLot(acc, lx0, lx1, lz0, lz1, theme); regB = false;
    }
  }

  cityTrees = false;
  // aeropuerto: terminal de vidrio con techo de acero ondulado, hangar, torre
  for (let k = 0; k < 4; k++) {
    const x = -440 + k * 40;
    boxGeo(acc, 'nyglass', 'roof', x, -515, 40, 40, 11);
    appendGeo(acc, 'steel', new THREE.CylinderGeometry(21, 21, 42, 20, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateY(Math.PI / 2).scale(1, 0.25, 1), new THREE.Matrix4().makeTranslation(x, 11, -515));
  }
  addBox(-460, -535, -300, -495, 22);
  sign('AEROPUERTO INTERNACIONAL DEL SUR', -380, 8, -494.6, 40, 3.5, 0, '#0b2a5b', '#ffffff');
  // aviones estacionados en la plataforma
  parkingSpots.push({ x: -395, z: -560, h: Math.PI / 2, spec: 'airliner', island: true }, { x: -300, z: -560, h: -Math.PI / 2, spec: 'airliner', island: true }, { x: -520, z: -560, h: Math.PI / 2, spec: 'twin', island: true });
  building(acc, 'roof', -570, -515, 44, 36, 14);
  boxGeo(acc, 'hotel', 'roof', -480, -520, 12, 12, 26);
  boxGeo(acc, 'glass', 'roof', -480, -520, 16, 16, 6, 26);
  addBox(-488, -528, -472, -512, 32);
  // muelle y yates
  const pier = new THREE.Mesh(new THREE.BoxGeometry(PIER.x1 - PIER.x0, 0.4, PIER.hw * 2), MATS.wood);
  pier.position.set((PIER.x0 + PIER.x1) / 2, 0.6, PIER.z); pier.receiveShadow = true; pier.castShadow = true; scene.add(pier);
  G.buildingMeshes.push(pier);
  for (let x = PIER.x0 + 15; x < PIER.x1; x += 12) for (const s of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 4), MATS.wood); post.position.set(x, -1, PIER.z + s * (PIER.hw - 0.2)); scene.add(post);
  }
  G.boats = [];
  for (const [x, z, rot, col] of [[592, 507, 0.0, 0xffffff], [588, 533, Math.PI, 0x111827]]) {
    const b = makeBoat(col); b.position.set(x, WATER_Y - 0.4, z); b.rotation.y = rot + Math.PI / 2; scene.add(b); G.boats.push(b);
    addBox(x - 6, z - 2, x + 6, z + 2, 3);
  }
  // lanchas y motos acuáticas manejables
  parkingSpots.push(
    { x: 530, z: 513.8, h: Math.PI / 2, spec: 'lancha' }, { x: 548, z: 514.8, h: Math.PI / 2, spec: 'jetski' },
    { x: 534, z: 526.2, h: Math.PI / 2, spec: 'lancha' }, { x: 556, z: 525.2, h: Math.PI / 2, spec: 'jetski' },
    { x: 512, z: -205, h: Math.PI / 2, spec: 'jetski' }, { x: 514, z: 262, h: Math.PI / 2, spec: 'jetski' }, { x: 516, z: -430, h: Math.PI / 2, spec: 'lancha' },
  );

  // Miami: sus propias mallas (se descartan cuando no se ven)
  const macc = {}, mflat = {};
  const mg = new THREE.Group(); G.scene.add(mg); G.miamiGroup = mg;
  buildMiami({ acc: macc, flatAcc: mflat, flat, boxGeo, building: bldReg, addPalm, cylinder, appendGeo, accGet, quad, quadUV, pool, parkingLot, R, rr, rpick,
    lamps, umbrellas, noTree, parkingSpots, group: mg, landTop: landMatTop, rock, sandMat, T, MATS, tls: extraTls, benches: extraBenches, bins: extraBins });
  flush(mflat, { shadow: false, hit: true }, mg);
  flush(macc, { shadow: true, hit: true }, mg);
  // Gran Manzana + aeropuertos nuevos: también en su propio grupo
  const nacc = {}, nflat = {};
  const ng = new THREE.Group(); G.scene.add(ng); G.nyGroup = ng;
  buildNY({ acc: nacc, flatAcc: nflat, flat, boxGeo, building: bldReg, addPalm, cylinder, appendGeo, accGet, quad, quadUV, pool, parkingLot, R, rr, rpick,
    lamps, umbrellas, noTree, parkingSpots, group: ng, landTop: landMatTop, rock, sandMat, T, MATS, tls: extraTls, benches: extraBenches, bins: extraBins, trees: extraTrees });
  flush(nflat, { shadow: false, hit: true }, ng);
  flush(nacc, { shadow: true, hit: true }, ng);
  flush(flatAcc, { shadow: false, hit: true });
  flush(acc, { shadow: true, hit: true });
  G.buildPockets && G.buildPockets();
  // hierba 3D (no en calidad Baja)
  if (G.quality !== 'baja') {
    const isGrass = (x, z) => ((x > -690 && x < 432 && Math.abs(z) < 688) || (x > MIAMI.x0 + 2 && x < 432 && z > MIAMI.z0 + 2 && z < MIAMI.z1 - 2) || (x > NY.x0 + 3 && x < NY.x1 - 3 && z > NY.z0 + 3 && z < NY.z1 - 3) || (x > MIA_AIR.x0 + 2 && x < MIA_AIR.x1 - 2 && z > MIA_AIR.z0 + 2 && z < MIA_AIR.z1)) && !isOnRoad(x, z, 5.8)
      && (lawns.some((r) => x > r[0] && x < r[2] && z > r[1] && z < r[3]) || !paved.some((r) => x > r[0] && x < r[2] && z > r[1] && z < r[3])) && !pointInside(x, z, 0.5);
    grass = makeGrass(isGrass, G.quality);
    G.scene.add(grass.group);
  }
  flushInteriors();

  // sombrillas en la playa
  for (let z = -680; z < 680; z += rr(9, 16)) {
    if (Math.abs(z - PIER.z) < 14) continue;
    umbrellas.push({ x: rr(452, 482), z, r: R() * 6 });
  }
  // postes de luz
  const lampAt = (x, z) => { lamps.push({ x, z }); addCircle(x, z, 0.25, 6); };
  for (const r of ROADS) for (let t = GMIN; t <= GMAX; t += 40) {
    let nearCross = false;
    for (const c of ROADS) if (Math.abs(t - c) < 16) nearCross = true;
    if (nearCross) continue;
    lampAt(r - 9.3, t); lampAt(r + 9.3, t); lampAt(t, r - 9.3); lampAt(t, r + 9.3);
  }
  // malecón de madera a lo largo de la playa (estilo paseo marítimo de Nueva York) con faroles y bancos
  {
    const bw = accGet(flatAcc, 'wood');
    quad(bw, [436, 0.09, 688], [446, 0.09, 688], [446, 0.09, -688], [436, 0.09, -688], [0, 1, 0], 0, 0, 2, 280);
    for (let z = -680; z < 680; z += 30) { if (Math.abs(z - PIER.z) < 12) continue; lamps.push({ x: 445.4, z }); addCircle(445.4, z, 0.25, 6); }
  }
  // semáforos en cada cruce y bancos/zafacones en las aceras
  const tls = { z: [], x: [] };
  for (const x of ROADS) for (const z of ROADS) {
    tls.z.push([x + 9.6, z + 9.6], [x - 9.6, z - 9.6]); tls.x.push([x - 9.6, z + 9.6], [x + 9.6, z - 9.6]);
    for (const [a, b] of [[x + 9.6, z + 9.6], [x - 9.6, z - 9.6], [x - 9.6, z + 9.6], [x + 9.6, z - 9.6]]) addCircle(a, b, 0.2, 5);
  }
  const benches = [], bins = [];
  const nearSite = (a, b) => ROB_SITES.some((st) => Math.hypot(st.x - a, st.z - b) < 10) || Math.hypot(a - LOC.shop.x, b - LOC.shop.z) < 8;
  for (const r of ROADS) for (let t = GMIN + 20; t <= GMAX; t += 40) {
    let nearCross = false;
    for (const c of ROADS) if (Math.abs(t - c) < 18) nearCross = true;
    if (nearCross) continue;
    for (const sg of [-1, 1]) {
      const o = r + sg * 12.4;
      if (!nearSite(o, t)) { benches.push([o, t, sg > 0 ? -Math.PI / 2 : Math.PI / 2]); addCircle(o, t, 0.5, 1); }
      if (!nearSite(t, o)) { benches.push([t, o, sg > 0 ? Math.PI : 0]); addCircle(t, o, 0.5, 1); }
      if (R() < 0.5) { bins.push([r + sg * 8.7, t + 6]); addCircle(r + sg * 8.7, t + 6, 0.3, 1); }
    }
  }
  buildIslands();
  tls.z.push(...extraTls.z); tls.x.push(...extraTls.x); benches.push(...extraBenches); bins.push(...extraBins);
  buildStreetProps(tls, benches, bins);
  buildPalms(); buildUmbrellas(); buildLamps(); buildGreenery();
  buildWater();
}

function buildPalms() {
  const A = foliageAssets();
  // dos grupos: Punta Cana y Miami (así Miami se puede ocultar cuando está lejos)
  const sets = [palms.filter((p) => p.z > -690), palms.filter((p) => p.z <= -690)];
  sets.forEach((list, k) => {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(A.palmGeo, [A.palmBark, A.frondMat], list.length);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), e = new THREE.Euler(), c = new THREE.Color();
    list.forEach((pl, i) => {
      e.set(0, pl.r, 0); q.setFromEuler(e); s.setScalar(pl.s); p.set(pl.x, groundHeight(pl.x, pl.z), pl.z);
      m.compose(p, q, s); im.setMatrixAt(i, m);
      c.setRGB(0.92 + R() * 0.16, 0.95 + R() * 0.1, 0.85 + R() * 0.15); im.setColorAt(i, c);
    });
    im.castShadow = true; im.receiveShadow = true;
    im.computeBoundingSphere();
    (k && G.miamiGroup ? G.miamiGroup : G.scene).add(im);
  });
}
function buildUmbrellas() {
  const pole = new THREE.CylinderGeometry(0.06, 0.06, 2.6).translate(0, 1.3, 0).toNonIndexed();
  const top = new THREE.ConeGeometry(1.8, 0.9, 10, 1, true).translate(0, 2.7, 0).toNonIndexed();
  // tumbona: asiento con colchoneta, respaldo reclinado y patas
  const chair = (x) => {
    const parts = [new THREE.BoxGeometry(0.66, 0.07, 1.25).translate(0, 0.34, 0.25), new THREE.BoxGeometry(0.62, 0.07, 1.2).translate(0, 0.4, 0.25),
      new THREE.BoxGeometry(0.66, 0.07, 0.8).rotateX(-1.0).translate(0, 0.62, -0.62), new THREE.BoxGeometry(0.62, 0.07, 0.76).rotateX(-1.0).translate(0, 0.66, -0.6)];
    for (const [lx, lz] of [[-0.28, 0.8], [0.28, 0.8], [-0.28, -0.3], [0.28, -0.3]]) parts.push(new THREE.BoxGeometry(0.05, 0.32, 0.05).translate(lx, 0.16, lz));
    return mergeGeometries(parts.map((g) => g.toNonIndexed())).translate(x, 0, 0);
  };
  const towel = (x) => new THREE.BoxGeometry(0.5, 0.02, 0.9).translate(x, 0.45, 0.35).toNonIndexed();
  const geo = mergeGeometries([pole, top, mergeGeometries([chair(1.4), chair(-1.4)]), mergeGeometries([towel(1.4), towel(-1.4)])], true);
  const im = new THREE.InstancedMesh(geo, [stdMat(0xdddddd), new THREE.MeshStandardMaterial({ map: T.thatch, side: THREE.DoubleSide, roughness: 1 }), stdMat(0xf4f1ea, { roughness: 0.6 }), stdMat(0x1f8fb3, { roughness: 0.95 })], umbrellas.length);
  const m = new THREE.Matrix4(), e = new THREE.Euler(), q = new THREE.Quaternion();
  umbrellas.forEach((u, i) => { q.setFromEuler(e.set(0, u.r, 0)); m.compose(new THREE.Vector3(u.x, groundHeight(u.x, u.z), u.z), q, new THREE.Vector3(1, 1, 1)); im.setMatrixAt(i, m); });
  im.castShadow = true; im.computeBoundingSphere(); G.scene.add(im);
}
// Árboles frondosos, arbustos y buganvilias en los jardines (instanciados: muy baratos de dibujar)
function buildGreenery() {
  const trees = [], bushes = [];
  const free = (x, z, r) => !pointInside(x, z, 0.5) && !pointInside(x + r, z, 0.5) && !pointInside(x - r, z, 0.5) && !pointInside(x, z + r, 0.5) && !pointInside(x, z - r, 0.5) && !isOnRoad(x, z, 3);
  const blocked = (x, z) => noTree.some((r) => x > r[0] && x < r[2] && z > r[1] && z < r[3]) || parkingSpots.some((sp) => Math.abs(sp.x - x) < 5 && Math.abs(sp.z - z) < 5);
  const skip = (x, z) => blocked(x, z) || (x < -450 && z > 350) || (z < -450 && x < -50) || x > 436 || x < -688 || Math.abs(z) > 688;
  const XB = [-690, -450, -250, -50, 150, 350, 440], ZB = [-690, -450, -250, -50, 150, 350, 690];
  for (let i = 0; i < XB.length - 1; i++) for (let j = 0; j < ZB.length - 1; j++) {
    const x0 = XB[i] + 14, x1 = XB[i + 1] - 14, z0 = ZB[j] + 14, z1 = ZB[j + 1] - 14;
    // árboles: más en las zonas residenciales
    const n = Math.round((x1 - x0) * (z1 - z0) / 1100);
    for (let k = 0; k < n; k++) {
      const x = rr(x0, x1), z = rr(z0, z1);
      if (skip(x, z) || !free(x, z, 3.2)) continue;
      trees.push({ x, z, s: rr(0.8, 1.35), r: R() * 6.28 });
      addCircle(x, z, 0.4, 6);
    }
    // arbustos en el borde de los jardines (junto a la acera)
    for (let t = x0; t < x1; t += rr(3, 7)) for (const z of [z0 - 4.5, z1 + 4.5]) if (!skip(t, z) && free(t, z, 1.2) && R() < 0.22) bushes.push({ x: t, z, s: rr(0.6, 1.2), f: R() < 0.35 });
    for (let t = z0; t < z1; t += rr(3, 7)) for (const x of [x0 - 4.5, x1 + 4.5]) if (!skip(x, t) && free(x, t, 1.2) && R() < 0.22) bushes.push({ x, z: t, s: rr(0.6, 1.2), f: R() < 0.35 });
  }
  for (const t of extraTrees) trees.push(t);
  // árboles con hojas de verdad (tarjetas con textura) y flamboyanes con flores rojas
  const A = foliageAssets();
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), e = new THREE.Euler(), c = new THREE.Color();
  const kinds = [[], []];
  for (const t of trees) kinds[R() < 0.28 ? 1 : 0].push(t);
  kinds.forEach((list, kind) => {
    const im = new THREE.InstancedMesh(kind ? A.flamGeo : A.treeGeo, [A.bark, kind ? A.leafF : A.leaf], list.length);
    list.forEach((t, i) => {
      q.setFromEuler(e.set(0, t.r, 0)); s.set(t.s, t.s * (0.9 + R() * 0.25), t.s); p.set(t.x, 0, t.z); m.compose(p, q, s); im.setMatrixAt(i, m);
      c.setHSL(0.2 + R() * 0.1, 0.25 + R() * 0.25, 0.62 + R() * 0.2); im.setColorAt(i, c.multiplyScalar(1.25));
    });
    im.castShadow = true; im.receiveShadow = true; im.computeBoundingSphere(); G.scene.add(im);
  });
  // arbustos (algunos con flores fucsia: buganvilias)
  const bm = new THREE.InstancedMesh(A.bushGeo, A.bush, bushes.length);
  bushes.forEach((b, i) => {
    q.setFromEuler(e.set(0, R() * 6, 0)); s.set(b.s * 1.3, b.s, b.s * 1.3); p.set(b.x, 0, b.z); m.compose(p, q, s); bm.setMatrixAt(i, m);
    if (b.f) c.setHSL(0.9 + R() * 0.05, 0.8, 0.62 + R() * 0.1); else c.setHSL(0.25 + R() * 0.07, 0.35, 0.7 + R() * 0.12);
    bm.setColorAt(i, c);
  });
  bm.castShadow = true; bm.receiveShadow = true; bm.computeBoundingSphere(); G.scene.add(bm);
}

function buildLamps() {
  const pole = new THREE.CylinderGeometry(0.09, 0.12, 6).translate(0, 3, 0).toNonIndexed();
  const head = new THREE.BoxGeometry(0.5, 0.18, 0.9).translate(0, 6, 0).toNonIndexed();
  const geo = mergeGeometries([pole, head], true);
  const lampMat = new THREE.MeshStandardMaterial({ color: 0xfff3c4, emissive: 0xffd27a, emissiveIntensity: 0 });
  lampMats.push(lampMat);
  const im = new THREE.InstancedMesh(geo, [stdMat(0x555b61, { metalness: 0.6, roughness: 0.4 }), lampMat], lamps.length);
  const m = new THREE.Matrix4();
  lamps.forEach((l, i) => { m.makeTranslation(l.x, l.y || 0, l.z); im.setMatrixAt(i, m); });
  im.computeBoundingSphere(); G.scene.add(im);
  // charcos de luz en el piso debajo de cada poste (se ven de noche)
  const glow = canvasTex(128, 128, (c2, w, h) => {
    const gr = c2.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,214,140,1)'); gr.addColorStop(0.45, 'rgba(255,190,110,.45)'); gr.addColorStop(1, 'rgba(255,170,90,0)');
    c2.fillStyle = gr; c2.fillRect(0, 0, w, h);
  }, false);
  const poolMat = new THREE.MeshBasicMaterial({ map: glow, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: true });
  lampPoolMats.push(poolMat);
  const pg = new THREE.PlaneGeometry(16, 16).rotateX(-Math.PI / 2);
  const pools = new THREE.InstancedMesh(pg, poolMat, lamps.length);
  lamps.forEach((l, i) => { m.makeTranslation(l.x, (l.y || 0) + 0.14, l.z); pools.setMatrixAt(i, m); });
  pools.renderOrder = 2; pools.computeBoundingSphere(); G.scene.add(pools);
  // halo alrededor de cada foco (se ve brillante aunque no haya posprocesado, p. ej. en tablets)
  const hp = []; lamps.forEach(l => hp.push(l.x, (l.y || 0) + 5.8, l.z));
  const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.Float32BufferAttribute(hp, 3));
  const haloMat = new THREE.PointsMaterial({ map: glow, size: 5.5, sizeAttenuation: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: true });
  lampPoolMats.push(haloMat);
  const halos = new THREE.Points(hg, haloMat); halos.renderOrder = 3; G.scene.add(halos);
}

function buildStreetProps(tls, benches, bins) {
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), one = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3();
  // semáforos: poste + caja, y luces con materiales por eje (se encienden en main)
  const metal = stdMat(0x2b2f33, { metalness: 0.6, roughness: 0.45 });
  const poleG = mergeGeometries([new THREE.CylinderGeometry(0.1, 0.13, 5.2).translate(0, 2.6, 0).toNonIndexed(), new THREE.BoxGeometry(0.42, 1.25, 0.42).translate(0, 5.6, 0).toNonIndexed()]);
  const all = tls.z.concat(tls.x);
  const poles = new THREE.InstancedMesh(poleG, metal, all.length);
  all.forEach(([a, b], i) => { m.makeTranslation(a, 0, b); poles.setMatrixAt(i, m); });
  poles.castShadow = true; poles.computeBoundingSphere(); G.scene.add(poles);
  const bulb = new THREE.SphereGeometry(0.15, 8, 6);
  const cols = { r: [0xff2020, 6.0], y: [0xffb000, 5.6], g: [0x20ff60, 5.2] };
  for (const axis of ['z', 'x']) for (const k of ['r', 'y', 'g']) {
    const mat = new THREE.MeshStandardMaterial({ color: 0x111111, emissive: cols[k][0], emissiveIntensity: 0.1 });
    tlMats[axis + k] = mat;
    const im = new THREE.InstancedMesh(bulb, mat, tls[axis].length * 4);
    let n = 0;
    tls[axis].forEach(([a, b]) => { for (const [dx, dz] of [[0.22, 0], [-0.22, 0], [0, 0.22], [0, -0.22]]) { m.makeTranslation(a + dx, cols[k][1], b + dz); im.setMatrixAt(n++, m); } });
    im.computeBoundingSphere(); G.scene.add(im);
  }
  // bancos del parque
  const wood = [new THREE.BoxGeometry(1.8, 0.08, 0.5).translate(0, 0.48, 0), new THREE.BoxGeometry(1.8, 0.4, 0.07).translate(0, 0.78, -0.24)];
  const legs = [-0.75, 0.75].map((x) => new THREE.BoxGeometry(0.07, 0.48, 0.45).translate(x, 0.24, 0));
  const bg = mergeGeometries([mergeGeometries(wood.map((g) => g.toNonIndexed())), mergeGeometries(legs.map((g) => g.toNonIndexed()))], true);
  const bim = new THREE.InstancedMesh(bg, [stdMat(0x9a6a3a, { roughness: 0.8 }), metal], benches.length);
  benches.forEach(([a, b, r], i) => { q.setFromEuler(e.set(0, r, 0)); m.compose(v.set(a, 0.06, b), q, one); bim.setMatrixAt(i, m); });
  bim.castShadow = true; bim.computeBoundingSphere(); G.scene.add(bim);
  const binG = new THREE.CylinderGeometry(0.28, 0.24, 0.9, 10).translate(0, 0.5, 0);
  const binm = new THREE.InstancedMesh(binG, stdMat(0x2d6a4f, { roughness: 0.6 }), Math.max(1, bins.length));
  bins.forEach(([a, b], i) => { m.makeTranslation(a, 0.05, b); binm.setMatrixAt(i, m); });
  binm.castShadow = true; binm.computeBoundingSphere(); G.scene.add(binm);
}
export function updateTrafficLights() {
  for (const axis of ['z', 'x']) {
    const st = lightState(axis);
    for (const k of ['r', 'y', 'g']) if (tlMats[axis + k]) tlMats[axis + k].emissiveIntensity = st === k ? 2.2 : 0.06;
  }
}

// ---------- Agua ----------
export const waterUniforms = { uTime: { value: 0 } };
let water, farOcean;
function buildWater() {
  const geo = new THREE.PlaneGeometry(3200, 3200, 260, 260).rotateX(-Math.PI / 2);
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.07, metalness: 0.0, transparent: true, opacity: 0.9, envMapIntensity: 1.0 });
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = waterUniforms.uTime;
    const fn = `uniform float uTime; varying vec3 vWPos;
      float wH(vec2 p){ return sin(p.x*0.045+uTime*1.1)*0.22 + sin(p.y*0.06-uTime*0.9)*0.16 + sin((p.x+p.y)*0.11+uTime*1.7)*0.07 + sin((p.x-p.y)*0.21+uTime*2.3)*0.03; }
    `;
    sh.vertexShader = fn + sh.vertexShader
      .replace('#include <beginnormal_vertex>', `
        vec3 wpos0 = (modelMatrix * vec4(position,1.0)).xyz;
        float h0 = wH(wpos0.xz); float hx = wH(wpos0.xz+vec2(0.5,0.0)); float hz = wH(wpos0.xz+vec2(0.0,0.5));
        vec3 objectNormal = normalize(vec3(-(hx-h0)/0.5, 1.0, -(hz-h0)/0.5));`)
      .replace('#include <begin_vertex>', 'vec3 transformed = vec3(position); transformed.y += h0;')
      .replace('#include <fog_vertex>', '#include <fog_vertex>\n vWPos = wpos0;');
    sh.fragmentShader = 'uniform float uTime; varying vec3 vWPos;\n' + sh.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec2 q = vWPos.xz - vec2(-130.0, 0.0);
        vec2 dd = max(abs(q) - vec2(570.0, 695.0), 0.0);
        vec2 qm = vWPos.xz - vec2(205.0, -990.0);
        float dist = min(length(dd), length(max(abs(qm) - vec2(235.0, 140.0), 0.0)));
        vec3 shallow = vec3(0.02, 0.72, 0.70); vec3 mid = vec3(0.0, 0.42, 0.66); vec3 deep = vec3(0.01, 0.17, 0.38);
        vec3 wc = mix(shallow, mid, smoothstep(55.0, 160.0, dist));
        wc = mix(wc, deep, smoothstep(160.0, 600.0, dist));
        float foam = smoothstep(0.82, 1.0, sin(vWPos.x*0.5 + vWPos.z*0.05 + uTime*1.8)*0.5+0.5) * (1.0 - smoothstep(52.0, 64.0, dist)) * step(40.0, dist) * step(430.0, vWPos.x);
        diffuseColor.rgb = wc + foam * 0.45;
        diffuseColor.a = mix(0.82, 0.98, smoothstep(50.0, 200.0, dist));`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        // ondas pequeñas por píxel: derivadas analíticas de varias ondas que se cruzan (brillos del sol y reflejos del cielo)
        vec2 P = vWPos.xz; float t = uTime;
        vec2 g = vec2(0.0);
        g += vec2(0.045, 0.0) * cos(P.x*0.045+t*1.1)*0.22 + vec2(0.0, -0.06) * cos(P.y*0.06-t*0.9)*0.16 * -1.0;
        g += vec2(0.11, 0.11) * cos((P.x+P.y)*0.11+t*1.7)*0.07;
        g += vec2(0.83, 0.31) * cos(dot(P, vec2(0.83, 0.31))+t*2.9)*0.035;
        g += vec2(-0.47, 0.97) * cos(dot(P, vec2(-0.47, 0.97))+t*3.4)*0.03;
        g += vec2(1.9, -1.3) * cos(dot(P, vec2(1.9, -1.3))+t*5.1)*0.012;
        g += vec2(-2.6, -1.7) * cos(dot(P, vec2(-2.6, -1.7))+t*6.3)*0.008;
        g += vec2(3.7, 2.9) * cos(dot(P, vec2(3.7, 2.9))+t*7.7)*0.005;
        float camD = length(vWPos - cameraPosition);
        g *= mix(1.0, 0.35, smoothstep(60.0, 600.0, camD));
        vec3 nW = normalize(vec3(-g.x, 1.0, -g.y));
        normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz);`);
  };
  water = new THREE.Mesh(geo, mat);
  water.position.y = WATER_Y;
  water.receiveShadow = true;
  G.scene.add(water);
  // océano lejano (plano grande sin olas) para que el horizonte no se corte al volar
  const farGeo = new THREE.RingGeometry(1500, 40000, 64, 1).rotateX(-Math.PI / 2);
  farOcean = new THREE.Mesh(farGeo, new THREE.MeshStandardMaterial({ color: 0x0a3f66, roughness: 0.3, envMapIntensity: 0.5 }));
  farOcean.position.y = WATER_Y - 0.25;
  G.scene.add(farOcean);
}

// ---------- Cielo, sol, niebla, ciclo día/noche ----------
export function createEnvironment(renderer) {
  const scene = G.scene;
  const sky = new Sky(); sky.scale.setScalar(3000); scene.add(sky);
  sky.material.uniforms.skyGain = { value: 0.5 };
  sky.material.uniforms.nightK = { value: 0 };
  sky.material.uniforms.moonDir = { value: new THREE.Vector3(0, 1, 0) };
  // de noche: cielo azul marino (no negro), resplandor naranja de la ciudad en el horizonte y luna con halo
  sky.material.fragmentShader = 'uniform float skyGain, nightK; uniform vec3 moonDir;\n' + sky.material.fragmentShader.replace('gl_FragColor = vec4( texColor, 1.0 );', `vec3 sc = min( texColor * skyGain, vec3( 1.9 ) ); float sl = dot( sc, vec3( 0.299, 0.587, 0.114 ) ); sc = max( mix( vec3( sl ), sc, 1.45 ), 0.0 );
      if ( nightK > 0.01 ) {
        float hy = max( direction.y, 0.0 );
        vec3 ns = mix( vec3( 0.05, 0.075, 0.16 ), vec3( 0.008, 0.016, 0.05 ), pow( hy, 0.45 ) );
        ns += vec3( 0.16, 0.085, 0.045 ) * exp( -hy * 14.0 );
        float md = max( dot( direction, moonDir ), 0.0 );
        ns += vec3( 0.55, 0.62, 0.8 ) * ( pow( md, 900.0 ) * 0.12 + pow( md, 60.0 ) * 0.05 );
        ns += vec3( 1.3, 1.32, 1.25 ) * smoothstep( 0.99955, 0.99975, md );
        sc = max( sc, ns * nightK );
      }
      gl_FragColor = vec4( sc, 1.0 );`);
  const u = sky.material.uniforms;
  u.turbidity.value = 1.6; u.rayleigh.value = 3.2; u.mieCoefficient.value = 0.003; u.mieDirectionalG.value = 0.86;
  if (u.cloudCoverage) { u.cloudCoverage.value = 0.5; u.cloudDensity.value = 0.85; u.cloudScale.value = 0.00028; u.cloudElevation.value = 0.42; }
  const sun = new THREE.DirectionalLight(0xffffff, 3);
  sun.castShadow = true;
  const sm = G.quality === 'ultra' ? 4096 : 2048; // Media también 2048: sombras nítidas en tablets
  sun.shadow.mapSize.set(sm, sm);
  const ext = G.quality === 'ultra' ? 120 : 90;
  const sc = sun.shadow.camera; sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 1; sc.far = 700;
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.06;
  if (G.quality !== 'baja') sun.shadow.radius = G.quality === 'media' ? 1.6 : 2.2; // bordes de sombra suaves
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight(0xcfe8ff, 0x6b5a3a, 1.0);
  scene.add(hemi);

  // estrellas
  const sg = new THREE.BufferGeometry(); const sp = [];
  for (let i = 0; i < 1500; i++) {
    const th = Math.random() * Math.PI * 2, ph = Math.random() * Math.PI * 0.48;
    sp.push(Math.cos(th) * Math.sin(ph) * 1400, Math.cos(ph) * 1400, Math.sin(th) * Math.sin(ph) * 1400);
  }
  sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 2, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false });
  const stars = new THREE.Points(sg, starMat); stars.frustumCulled = false; scene.add(stars);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const skyScene = new THREE.Scene();
  const sky2 = new Sky(); sky2.material = sky.material; sky2.scale.setScalar(1000); skyScene.add(sky2);
  // en los reflejos (pintura de carros, vidrio) también se ve un suelo oscuro y siluetas de ciudad:
  // así la pintura tiene contraste (horizonte marcado) y no se ve lavada
  const envGround = new THREE.MeshBasicMaterial({ color: 0x1a1a1c, fog: false, side: THREE.DoubleSide });
  const eg = new THREE.Mesh(new THREE.CircleGeometry(1800, 32).rotateX(-Math.PI / 2), envGround); eg.position.y = -6; skyScene.add(eg);
  const envCity = new THREE.MeshBasicMaterial({ color: 0x3a4250, fog: false });
  const envWin = new THREE.MeshBasicMaterial({ color: 0xffd8a0, fog: false, side: THREE.DoubleSide });
  { const bg = [], wg = [], rnd = (a, b) => a + Math.random() * (b - a);
    for (let i = 0; i < 46; i++) {
      const a = (i / 46) * Math.PI * 2 + rnd(-0.04, 0.04), r = rnd(160, 320), w = rnd(18, 50), h = rnd(25, 150);
      const b = new THREE.BoxGeometry(w, h, w).translate(0, h / 2 - 6, 0).rotateY(-a).translate(Math.sin(a) * r, 0, Math.cos(a) * r); bg.push(b);
      for (let k = 0; k < 5; k++) { const y = rnd(4, h - 6), win = new THREE.PlaneGeometry(w * 0.7, 1.4).translate(0, y - 6, -w / 2 - 0.3).rotateY(-a + Math.PI).translate(Math.sin(a) * r, 0, Math.cos(a) * r); wg.push(win); }
    }
    skyScene.add(new THREE.Mesh(mergeGeometries(bg), envCity), new THREE.Mesh(mergeGeometries(wg), envWin)); }
  let envRT = null, lastEnv = -99;
  scene.fog = new THREE.Fog(0xcfe1ee, 380, 2600);
  const sunDir = new THREE.Vector3(), moonDir = new THREE.Vector3();
  const dayFog = new THREE.Color(0xa8cbec), nightFog = new THREE.Color(0x101c30), duskFog = new THREE.Color(0xe7a77a);
  const warm = new THREE.Color(0xffc48a), white = new THREE.Color(0xfff6ea), moon = new THREE.Color(0x8fa8ff);
  const tmpC = new THREE.Color();

  function update(hour, focus, time) {
    const elev = Math.sin(((hour - 6) / 12) * Math.PI) * 72;
    const az = (hour / 24) * Math.PI * 2;
    sunDir.setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - elev), az);
    u.sunPosition.value.copy(sunDir);
    if (u.time) u.time.value = time;
    const day = smoothstep(-8, 12, elev);
    const dusk = 1 - Math.min(1, Math.abs(elev) / 18);
    G.night = 1 - day;
    sky.position.copy(focus);
    G.sunDir = sunDir; G.sunElev = elev;
    stars.position.copy(focus);
    // luz principal: sol de día, luna de noche
    const ld = elev > -2 ? sunDir : moonDir.set(-sunDir.x, Math.abs(sunDir.y) + 0.3, -sunDir.z).normalize();
    sun.position.set(focus.x + ld.x * 300, focus.y + ld.y * 300, focus.z + ld.z * 300);
    sun.target.position.copy(focus);
    sun.intensity = day * 2.35 + (1 - day) * 0.55; // sol caribeño fuerte: más contraste entre luz y sombra
    tmpC.copy(white).lerp(warm, dusk * day); if (day < 0.5) tmpC.lerp(moon, 1 - day * 2);
    sun.color.copy(tmpC);
    // noche azulada y legible (no negra), atardecer cálido
    hemi.intensity = 0.72 + (1 - day) * 0.58 + dusk * 0.3 + day * (1 - smoothstep(12, 45, elev)) * 0.3; // sombras legibles (no negras); con sol bajo el cielo ilumina más el suelo
    hemi.color.setHex(day > 0.5 ? 0xb4d4ff : 0x7d96cc); // las sombras toman el azul del cielo
    hemi.groundColor.setHex(day > 0.5 ? 0x6b5a3a : 0x2a2a3a);
    renderer.toneMappingExposure = 0.8 + (1 - day) * 0.3;
    u.skyGain.value = 0.3 + (1 - day) * 0.6;
    u.nightK.value = 1 - day; u.moonDir.value.set(-sunDir.x, Math.abs(sunDir.y) * 0.6 + 0.35, -sunDir.z).normalize();
    starMat.opacity = clamp((1 - day) * 1.6 - 0.6, 0, 1);
    tmpC.copy(nightFog).lerp(dayFog, day).lerp(duskFog, dusk * 0.45 * day + dusk * 0.2);
    scene.fog.color.copy(tmpC);
    scene.environmentIntensity = 0.15 + day * 0.2;
    for (const m of nightMats) m.emissiveIntensity = G.night * 1.1;
    MATS.lobby.emissiveIntensity = 0.22 + G.night * 0.75;
    for (const m of lampMats) m.emissiveIntensity = G.night * 3;
    for (const m of neonMats) m.emissiveIntensity = 0.55 + G.night * 2.6;
    for (const m of lampPoolMats) m.opacity = clamp((G.night - 0.3) * 1.6, 0, 0.75);
    headMat.emissiveIntensity = 0.6 + G.night * 2.4;
    tailMat.emissiveIntensity = 0.8 + G.night * 1.2;
    strobeMat.emissiveIntensity = (time % 1.3) < 0.07 || ((time % 1.3) > 0.16 && (time % 1.3) < 0.22) ? 10 : 0;
    navRedMat.emissiveIntensity = navGreenMat.emissiveIntensity = 1.5 + G.night * 4;
    waterUniforms.uTime.value = time;
    windU.value = time;
    if (grass && focus.y < 60) grass.update(focus.x, focus.z);
    if (grass) grass.group.visible = focus.y < 60;
    // Miami: en calidad Media/Baja no se dibuja si estás lejos (ahorra mucho en celulares)
    if (G.nyGroup) {
      const dx = Math.max(NY.x0 - focus.x, 0, focus.x - MIA_AIR.x1), dz = Math.max(MIA_AIR.z0 - focus.z, 0, focus.z - NY.z1);
      G.nyGroup.visible = G.quality === 'alta' || G.quality === 'ultra' || Math.hypot(dx, dz) < 500 || focus.y > 120;
    }
    if (G.miamiGroup) {
      const dx = Math.max(MIAMI.x0 - focus.x, 0, focus.x - 520), dz = Math.max(MIAMI.z0 - focus.z, 0, focus.z - MIAMI.z1);
      G.miamiGroup.visible = G.quality === 'alta' || G.quality === 'ultra' || Math.hypot(dx, dz) < 650 || focus.y > 120;
    }
    if (water) { water.position.x = Math.round(focus.x / 50) * 50; water.position.z = Math.round(focus.z / 50) * 50; farOcean.position.x = water.position.x; farOcean.position.z = water.position.z; }
    if (Math.abs(hour - lastEnv) > 0.25) {
      if (envRT) envRT.dispose();
      envGround.color.setRGB(0.014 + day * 0.17, 0.016 + day * 0.18, 0.02 + day * 0.15);
      envCity.color.setRGB(0.012 + day * 0.26, 0.014 + day * 0.28, 0.02 + day * 0.32);
      envWin.color.setRGB(G.night * 1.6, G.night * 1.2, G.night * 0.7);
      envRT = pmrem.fromScene(skyScene, 0, 1, 2000);
      scene.environment = envRT.texture;
      lastEnv = hour;
      setCarEnv(envRT.texture, 0.25 + day * 0.5);
      MATS.glass.envMap = envRT.texture; MATS.glass.envMapIntensity = 0.35 + day * 0.65;
    }
  }
  return { update, sun };
}

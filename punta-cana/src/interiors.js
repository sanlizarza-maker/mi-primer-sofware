// Interiores en los que se puede entrar: tiendas, banco con bóveda, joyería, bomba, farmacia, casa de cambio y discoteca.
// Toda la geometría estática se une en pocas mallas (una por material) para no subir las llamadas de dibujo.
import * as THREE from 'three';
import { G } from './state.js';
import { MATS, sign } from './world.js';
import { addBox, addCircle } from './collision.js';
import { sfx } from './audio.js';
import { camVolume } from './combat.js';

export const INTERIORS = [];
const A = {}; // acumulador por material
let IM = null; // materiales de interiores
const anim = { beams: [], ball: null, dance: null, danceCtx: null, danceT: 0, beatT: 0, beat: 0, club: null };

// ---------- texturas ----------
function ctex(w, h, draw, rep = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'); draw(x, w, h);
  const t = new THREE.CanvasTexture(c);
  if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.userData.canvas = c; t.userData.ctx = x;
  return t;
}
function grain(x, w, h, amp, n) {
  for (let i = 0; i < n; i++) {
    const v = (Math.random() - 0.5) * amp;
    x.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`;
    x.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2);
  }
}
function lit(map, k = 0.3, opts = {}) {
  // "luz" interior falsa: el material brilla un poco con su propio color (el techo tapa el sol)
  return new THREE.MeshStandardMaterial({ map, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: k, roughness: 0.75, ...opts });
}
function makeMats() {
  const tile = ctex(256, 256, (x, w, h) => {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#d9dcdf' : '#f2f2ef'; x.fillRect(i * 64, j * 64, 64, 64); }
    grain(x, w, h, 0.08, 2500);
    x.strokeStyle = 'rgba(0,0,0,.25)'; x.lineWidth = 2;
    for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, h); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); }
  });
  const marble = ctex(512, 512, (x, w, h) => {
    x.fillStyle = '#ece8e1'; x.fillRect(0, 0, w, h);
    for (let k = 0; k < 26; k++) {
      x.strokeStyle = `rgba(110,105,100,${0.08 + Math.random() * 0.18})`; x.lineWidth = 0.6 + Math.random() * 1.8;
      x.beginPath(); let px = Math.random() * w, py = Math.random() * h; x.moveTo(px, py);
      for (let s = 0; s < 8; s++) { px += (Math.random() - 0.3) * 70; py += (Math.random() - 0.5) * 70; x.lineTo(px, py); }
      x.stroke();
    }
    grain(x, w, h, 0.05, 3000);
    x.strokeStyle = 'rgba(80,70,60,.35)'; x.lineWidth = 2; x.strokeRect(1, 1, w - 2, h - 2);
    x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, h); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke();
  });
  const wall = (base, band) => ctex(256, 256, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h); grain(x, w, h, 0.05, 1800);
    x.fillStyle = band; x.fillRect(0, h * 0.76, w, h * 0.24);
    x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(0, h * 0.755, w, 3);
    x.fillStyle = 'rgba(0,0,0,.18)';
    for (let i = 0; i < 8; i++) x.fillRect(i * 32, h * 0.77, 2, h * 0.23);
  });
  const ceil = ctex(256, 256, (x, w, h) => { x.fillStyle = '#e6e6e2'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(0,0,0,.15)'; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, h); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); } });
  const ceilE = ctex(256, 256, (x, w, h) => { x.fillStyle = '#333'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.fillRect(70, 100, 116, 56); });
  const shelf = ctex(256, 256, (x, w, h) => {
    x.fillStyle = '#d8d8d8'; x.fillRect(0, 0, w, h);
    const cols = ['#e63946', '#f1c40f', '#2a9d8f', '#3a86ff', '#ff7f11', '#8338ec', '#06d6a0', '#ffffff', '#c1121f', '#1d3557'];
    for (let r = 0; r < 4; r++) {
      const y0 = r * 64;
      x.fillStyle = '#9aa0a6'; x.fillRect(0, y0 + 56, w, 8);
      let px = 2;
      while (px < w - 4) {
        const bw = 8 + Math.random() * 18, bh = 22 + Math.random() * 28;
        x.fillStyle = cols[Math.floor(Math.random() * cols.length)]; x.fillRect(px, y0 + 56 - bh, bw, bh);
        x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(px + 2, y0 + 56 - bh + 4, bw - 4, 4);
        px += bw + 2;
      }
    }
  });
  const wood = (base) => ctex(256, 256, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) { x.strokeStyle = `rgba(0,0,0,${Math.random() * 0.18})`; x.beginPath(); const y = Math.random() * h; x.moveTo(0, y); x.bezierCurveTo(w / 3, y + 6, w * 0.6, y - 6, w, y); x.stroke(); }
    x.fillStyle = 'rgba(0,0,0,.3)'; for (let i = 0; i < 4; i++) x.fillRect(0, i * 64, w, 2);
  });
  const cash = ctex(128, 128, (x, w, h) => {
    x.fillStyle = '#5f8f4e'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#7fae63' : '#4d7a3e'; x.fillRect(0, i * 8, w, 3); }
    x.fillStyle = '#e8f0d0'; x.fillRect(w * 0.42, 0, w * 0.16, h);
  });
  const clubWall = ctex(256, 256, (x, w, h) => {
    x.fillStyle = '#2c1a3e'; x.fillRect(0, 0, w, h); grain(x, w, h, 0.06, 1500);
    x.fillStyle = 'rgba(255,47,180,.18)'; for (let i = 0; i < 4; i++) x.fillRect(i * 64 + 20, 0, 3, h);
    x.fillStyle = '#ff2fb4'; x.fillRect(0, h * 0.42, w, 4); x.fillStyle = '#25e3ff'; x.fillRect(0, h * 0.52, w, 3);
  });
  const clubWallE = ctex(256, 256, (x, w, h) => { x.fillStyle = '#2a1e36'; x.fillRect(0, 0, w, h); x.fillStyle = '#ff2fb4'; x.fillRect(0, h * 0.42, w, 4); x.fillStyle = '#25e3ff'; x.fillRect(0, h * 0.52, w, 3); });
  const bottles = ctex(256, 256, (x, w, h) => {
    x.fillStyle = '#1b1210'; x.fillRect(0, 0, w, h);
    for (let r = 0; r < 3; r++) {
      x.fillStyle = '#5a3a22'; x.fillRect(0, r * 85 + 78, w, 7);
      for (let px = 4; px < w - 8; px += 12) {
        const bh = 34 + Math.random() * 26;
        x.fillStyle = ['#2ecc71', '#f39c12', '#e74c3c', '#ecf0f1', '#9b59b6', '#3498db'][Math.floor(Math.random() * 6)];
        x.globalAlpha = 0.85; x.fillRect(px, r * 85 + 78 - bh, 8, bh); x.fillRect(px + 2.5, r * 85 + 78 - bh - 10, 3, 10); x.globalAlpha = 1;
      }
    }
  });
  const dj = ctex(256, 64, (x, w, h) => { x.fillStyle = '#111'; x.fillRect(0, 0, w, h); for (let i = 0; i < 24; i++) { x.fillStyle = i % 3 ? '#25e3ff' : '#ff2fb4'; x.fillRect(8 + i * 10, h - 10 - Math.random() * 40, 6, 4); } x.fillStyle = '#ff2fb4'; x.font = 'bold 26px Impact'; x.fillText('DJ', 112, 30); }, false);
  const rug = ctex(256, 256, (x, w, h) => { x.fillStyle = '#7a1526'; x.fillRect(0, 0, w, h); x.strokeStyle = '#d4a017'; x.lineWidth = 8; x.strokeRect(14, 14, w - 28, h - 28); x.lineWidth = 2; x.strokeRect(30, 30, w - 60, h - 60); grain(x, w, h, 0.1, 2000); }, false);
  const steelT = ctex(128, 128, (x, w, h) => { x.fillStyle = '#8d939b'; x.fillRect(0, 0, w, h); grain(x, w, h, 0.12, 1500); x.strokeStyle = 'rgba(0,0,0,.25)'; x.strokeRect(0, 0, w, h); });
  const ext = ctex(256, 256, (x, w, h) => {
    x.fillStyle = '#3b2457'; x.fillRect(0, 0, w, h); grain(x, w, h, 0.08, 2000);
    x.fillStyle = 'rgba(0,0,0,.25)'; for (let i = 0; i < 8; i++) x.fillRect(i * 32, 0, 2, h);
    x.fillStyle = '#ff2fb4'; x.fillRect(0, h * 0.12, w, 6); x.fillStyle = '#25e3ff'; x.fillRect(0, h * 0.2, w, 4);
  });
  const extE = ctex(256, 256, (x, w, h) => { x.fillStyle = '#1a0f26'; x.fillRect(0, 0, w, h); x.fillStyle = '#ff2fb4'; x.fillRect(0, h * 0.12, w, 6); x.fillStyle = '#25e3ff'; x.fillRect(0, h * 0.2, w, 4); });
  const dance = ctex(128, 128, () => {}, true);
  anim.dance = dance; anim.danceCtx = dance.userData.ctx;
  drawDance(0);
  IM = {
    iTile: lit(tile, 0.32, { roughness: 0.35 }),
    iMarble: lit(marble, 0.3, { roughness: 0.18, metalness: 0.05 }),
    iWall: lit(wall('#efe6d2', '#8c6a4a'), 0.3),
    iWallBank: lit(wall('#e9e1cf', '#5a3a22'), 0.32),
    iWallJewel: lit(wall('#1f3b4d', '#d4a017'), 0.38),
    iWallGreen: lit(wall('#e8f3ea', '#2d6a3e'), 0.3),
    iCeil: new THREE.MeshStandardMaterial({ map: ceil, emissive: 0xfff6e0, emissiveMap: ceilE, emissiveIntensity: 1.6, roughness: 0.9 }),
    iShelf: lit(shelf, 0.4),
    iCounter: lit(wood('#6b4428'), 0.25, { roughness: 0.5 }),
    iWoodDark: lit(wood('#2a1a12'), 0.3, { roughness: 0.4 }),
    iSteel: new THREE.MeshStandardMaterial({ map: steelT, color: 0xcfd4da, metalness: 0.85, roughness: 0.32, emissive: 0x222428 }),
    iCash: lit(cash, 0.35),
    iGlass: new THREE.MeshStandardMaterial({ color: 0xcfefff, transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0.3, depthWrite: false }),
    iClubWall: new THREE.MeshStandardMaterial({ map: clubWall, emissive: 0xffffff, emissiveMap: clubWallE, emissiveIntensity: 1.4, roughness: 0.8 }),
    iClubCeil: new THREE.MeshStandardMaterial({ color: 0x0b0710, roughness: 1 }),
    iBottles: lit(bottles, 0.7),
    iDJ: new THREE.MeshStandardMaterial({ map: dj, emissive: 0xffffff, emissiveMap: dj, emissiveIntensity: 1.3 }),
    iDance: new THREE.MeshStandardMaterial({ map: dance, emissive: 0xffffff, emissiveMap: dance, emissiveIntensity: 1.5, roughness: 0.3 }),
    iRug: lit(rug, 0.3),
    iBlack: new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.6 }),
    iSofa: lit(ctex(64, 64, (x) => { x.fillStyle = '#8a1538'; x.fillRect(0, 0, 64, 64); grain(x, 64, 64, 0.15, 300); }), 0.35),
    iClubExt: new THREE.MeshStandardMaterial({ map: ext, roughness: 0.8, emissive: 0xffffff, emissiveMap: extE, emissiveIntensity: 1.2 }),
    iCanopy: new THREE.MeshStandardMaterial({ color: 0xf2f2f2, emissive: 0xffffff, emissiveIntensity: 0.9, roughness: 0.6 }),
    iRedPaint: new THREE.MeshStandardMaterial({ color: 0xc8102e, roughness: 0.5, metalness: 0.2 }),
  };
}
function drawDance(t) {
  const x = anim.danceCtx, n = 8, s = 128 / n;
  const cols = ['#ff2fb4', '#25e3ff', '#ffe600', '#7c3aed', '#00ff88', '#ff6a00'];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const k = (i * 7 + j * 3 + Math.floor(t * 2)) % 9;
    x.fillStyle = k < 6 ? cols[(k + Math.floor(t)) % cols.length] : '#140c1e';
    x.fillRect(i * s + 1, j * s + 1, s - 2, s - 2);
  }
  x.fillStyle = '#000'; for (let i = 0; i <= n; i++) { x.fillRect(i * s - 1, 0, 2, 128); x.fillRect(0, i * s - 1, 128, 2); }
  if (anim.dance) anim.dance.needsUpdate = true;
}
export const mat = (k) => (IM && IM[k]) || MATS[k];
export const IMATS = () => IM;
export { ctex, lit, grain };

// ---------- geometría ----------
function acc(k) { return A[k] || (A[k] = { pos: [], nor: [], uv: [] }); }
function face(k, p0, p1, p2, p3, n, uv) {
  const a = acc(k);
  for (const i of [0, 1, 2, 0, 2, 3]) {
    const p = [p0, p1, p2, p3][i]; a.pos.push(p[0], p[1], p[2]); a.nor.push(n[0], n[1], n[2]); a.uv.push(uv[i][0], uv[i][1]);
  }
}
// Caja alineada a los ejes. o: { inKey, ic:[x,z], top, bottom, s, vs, collide, ch (alto del colisionador) }
// YO: desplazamiento vertical (los cuartos "de bolsillo" se construyen muy por debajo del mapa)
let YO = 0;
export function setYO(v) { YO = v; }
export function box(k, x0, z0, x1, z1, y0, y1, o = {}) {
  y0 += YO; y1 += YO;
  const s = o.s || 2, vs = o.vs || s;
  // las caras que miran hacia adentro usan la textura interior; las de afuera pueden tener otra escala (os/ovs)
  const sides = [
    [[0, 0, 1], (x0 + x1) / 2, z1, (s, v0, v1) => [[x0 / s, v0], [x1 / s, v0], [x1 / s, v1], [x0 / s, v1]], [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]],
    [[0, 0, -1], (x0 + x1) / 2, z0, (s, v0, v1) => [[-x1 / s, v0], [-x0 / s, v0], [-x0 / s, v1], [-x1 / s, v1]], [[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]]],
    [[1, 0, 0], x1, (z0 + z1) / 2, (s, v0, v1) => [[-z1 / s, v0], [-z0 / s, v0], [-z0 / s, v1], [-z1 / s, v1]], [[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]]],
    [[-1, 0, 0], x0, (z0 + z1) / 2, (s, v0, v1) => [[z0 / s, v0], [z1 / s, v0], [z1 / s, v1], [z0 / s, v1]], [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]]],
  ];
  for (const [n, cx, cz, uvf, ps] of sides) {
    const inner = o.inKey && o.ic && (n[0] * (o.ic[0] - cx) + n[2] * (o.ic[1] - cz)) > 0;
    const key = inner ? o.inKey : k;
    const ss = inner ? s : (o.os || s), vv = inner ? vs : (o.ovs || vs);
    face(key, ps[0], ps[1], ps[2], ps[3], n, o.fit ? [[0, 0], [1, 0], [1, 1], [0, 1]] : uvf(ss, y0 / vv, y1 / vv));
  }
  const ts = o.ts || s;
  face(o.top || k, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [0, 1, 0], [[x0 / ts, -z1 / ts], [x1 / ts, -z1 / ts], [x1 / ts, -z0 / ts], [x0 / ts, -z0 / ts]]);
  if (o.bottom !== false) face(o.bottom || k, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0], [[x0 / ts, z0 / ts], [x1 / ts, z0 / ts], [x1 / ts, z1 / ts], [x0 / ts, z1 / ts]]);
  if (o.collide) return addBox(x0, z0, x1, z1, o.ch != null ? o.ch + YO : y1);
  return null;
}

// Marco local de un edificio: f hacia la calle (la puerta está en f = 0), r hacia la derecha
export class Frame {
  constructor(x, z, fx, fz) { this.x = x; this.z = z; this.fx = fx; this.fz = fz; this.rx = -fz; this.rz = fx; }
  p(f, r) { return [this.x + this.fx * f + this.rx * r, this.z + this.fz * f + this.rz * r]; }
  v(f, r) { const [x, z] = this.p(f, r); return { x, z }; }
  rect(f0, f1, r0, r1) {
    const [ax, az] = this.p(f0, r0), [bx, bz] = this.p(f1, r1);
    return [Math.min(ax, bx), Math.min(az, bz), Math.max(ax, bx), Math.max(az, bz)];
  }
  box(k, f0, f1, r0, r1, y0, y1, o) { const [x0, z0, x1, z1] = this.rect(f0, f1, r0, r1); return box(k, x0, z0, x1, z1, y0, y1, o); }
  yaw() { return Math.atan2(this.fx, this.fz); }
  yawR() { return Math.atan2(this.rx, this.rz); }
}

// Cascarón: piso, paredes (puerta en el frente), techo. Devuelve el interior registrado.
export function shell(F, W, D, H, o) {
  const t = 0.3, ic = F.p(-D / 2, 0), dw = o.door || 2.4, dh = o.doorH || 3;
  const wk = o.ext, ik = o.int, top = H + 0.35;
  const worldTex = !wk.startsWith('i'); // fachadas de la ciudad: misma escala que los demás edificios
  const wall = (f0, f1, r0, r1, y0 = 0, y1 = top, col = true) => F.box(wk, f0, f1, r0, r1, y0, y1, { inKey: ik, ic, s: 3, vs: o.vs || H, os: worldTex ? 32 : 3, ovs: worldTex ? 28 : H, collide: col, top: 'roof', bottom: false });
  F.box(o.floor, -D, 0, -W / 2, W / 2, 0, 0.105, { top: o.floor, ts: o.fs || 2, bottom: false });
  F.box(wk, -D, 0, -W / 2, W / 2, H, top, { top: 'roof', bottom: o.ceil, ts: 4, s: worldTex ? 32 : 3, vs: worldTex ? 28 : H });
  wall(-D, -D + t, -W / 2, W / 2);
  wall(-D, 0, -W / 2, -W / 2 + t); wall(-D, 0, W / 2 - t, W / 2);
  wall(-t, 0, -W / 2, -dw / 2); wall(-t, 0, dw / 2, W / 2);
  wall(-t, 0, -dw / 2, dw / 2, dh, top, false);
  // umbral / alfombra de entrada
  F.box('iBlack', -1.4, 0.6, -dw / 2, dw / 2, 0.02, 0.115, { bottom: false });
  const [x0, z0, x1, z1] = F.rect(-D + t, -t, -W / 2 + t, W / 2 - t);
  const I = { id: o.id, x0, z0, x1, z1, ceil: H + YO, y: YO, F, door: { o: F.v(1.6, 0), i: F.v(-1.6, 0), d: F.v(0, 0) }, doorRect: F.rect(-0.6, 0.2, -dw / 2 - 0.1, dw / 2 + 0.1) };
  INTERIORS.push(I);
  return I;
}
export const signAt = (F, f, r, y, w, h, text, bg, fg, e = 0.9) => { const [x, z] = F.p(f, r); return sign(text, x, y + YO, z, w, h, F.yaw(), bg, fg, e); };

// ---------- edificios ----------
// Tienda / colmado / farmacia / bomba / casa de cambio: mostrador al fondo con cajero
export function buildStore(site, o = {}) {
  const F = new Frame(site.x, site.z, site.fx, site.fz);
  const W = o.W || 14, D = o.D || 12, H = 4.2;
  const I = shell(F, W, D, H, { id: site.id, ext: o.ext || 'house2', int: o.int || 'iWall', floor: o.floor || 'iTile', ceil: 'iCeil' });
  const cf = -D + 3.4; // mostrador
  F.box('iCounter', cf - 0.45, cf + 0.45, -W / 2 + 0.3, 2.6, 0, 1.05, { collide: true, s: 1.5 });
  F.box('iSteel', cf - 0.3, cf + 0.1, -1.9, -1.2, 1.05, 1.32, {});
  if (o.glass) F.box('iGlass', cf - 0.05, cf + 0.05, -W / 2 + 0.3, 2.6, 1.05, 2.5, { collide: true, ch: 2.5 });
  // estante detrás del cajero y en las paredes
  if (o.noShelves) F.box('iWoodDark', -D + 0.3, -D + 0.85, -W / 2 + 0.4, W / 2 - 0.4, 0, 2.0, { s: 2 });
  else F.box('iShelf', -D + 0.3, -D + 0.85, -W / 2 + 0.4, W / 2 - 0.4, 0, 2.4, { s: 2.2, vs: 2.4, top: 'iCounter' });
  if (!o.noShelves) {
    F.box('iShelf', cf + 1.2, -1.3, -W / 2 + 0.3, -W / 2 + 0.85, 0, 2.2, { collide: true, s: 2.2, vs: 2.2, top: 'iCounter' });
    F.box('iShelf', cf + 1.2, -1.3, W / 2 - 0.85, W / 2 - 0.3, 0, 2.2, { collide: true, s: 2.2, vs: 2.2, top: 'iCounter' });
    for (const r of [-2.8, 2.8]) F.box('iShelf', cf + 1.6, -2.2, r - 0.4, r + 0.4, 0, 1.6, { collide: true, s: 2.2, vs: 1.6, top: 'iCounter' });
  }
  site.clerkPos = F.p(cf - 1.1, -0.6); site.clerkH = F.yaw();
  site.robPos = F.p(cf + 1.0, -0.6);
  site.interior = I; I.site = site;
  // techito y letrero
  if (o.awn) F.box(o.awn, 0, 2.2, -W / 2, W / 2, 3.15, 3.3, { s: 3 });
  signAt(F, 0.06, 0, 3.75, Math.min(W - 2, 10), 0.95, o.sign || site.name.toUpperCase(), o.bg || '#c8102e', o.fg || '#fff', 0.9);
  return { F, I, W, D, H };
}

export function buildGasStation(site) {
  const { F } = buildStore(site, { W: 12, D: 10, ext: 'house6', awn: 'cRed', sign: 'BOMBA ISLA · TIENDA', bg: '#c8102e' });
  // marquesina con bombas
  F.box('iRedPaint', 3, 13, -8, 8, 4.6, 5.1, { bottom: 'iCanopy', s: 4 });
  for (const f of [4, 12]) for (const r of [-7, 7]) { F.box('iSteel', f - 0.2, f + 0.2, r - 0.2, r + 0.2, 0, 4.6); const [x, z] = F.p(f, r); addCircle(x, z, 0.3, 4.6); }
  for (const r of [-3.2, 3.2]) {
    F.box('roof', 7, 9, r - 0.6, r + 0.6, 0, 0.25, { collide: true });
    F.box('iRedPaint', 7.6, 8.4, r - 0.35, r + 0.35, 0.25, 1.75, { collide: true });
    F.box('iBlack', 7.55, 8.45, r - 0.2, r + 0.2, 1.1, 1.5, {});
  }
  const [sx, sz] = F.p(13.5, 8.5);
  sign('BOMBA ISLA', sx, 6.2, sz, 5, 1.4, F.yaw(), '#c8102e', '#fff', 1);
}

export function buildPharmacy(site) {
  buildStore(site, { ext: 'house0', int: 'iWallGreen', awn: 'cGreen', sign: '✚ FARMACIA LOS CORALES', bg: '#1b7a3a' });
}

export function buildExchange(site) {
  const { F, D } = buildStore(site, { W: 11, D: 9, ext: 'hotel', int: 'iWallBank', floor: 'iMarble', glass: true, noShelves: true, sign: 'CASA DE CAMBIO CARIBE · US$ €', bg: '#0f3d2e', fg: '#ffd700' });
  site.guardPos = F.p(-2.2, 4); site.guardH = F.yaw();
  F.box('iSteel', -D + 0.9, -D + 1.8, 3.4, 4.6, 0, 1.4, { collide: true }); // caja fuerte de adorno
}

// Banco: vestíbulo con ventanillas, oficinas y bóveda con puerta redonda que se taladra
export function buildBank(site) {
  const F = new Frame(site.x, site.z, site.fx, site.fz);
  const W = 26, D = 28, H = 7.5;
  const I = shell(F, W, D, H, { id: site.id, ext: 'hotel', int: 'iWallBank', floor: 'iMarble', fs: 3, ceil: 'iCeil', door: 3.2, doorH: 3.6, vs: 7.5 });
  site.interior = I; I.site = site;
  // fachada: escalinata, columnas doradas, letrero
  F.box('sidewalk', 0, 3.2, -9.5, 9.5, 0, 0.3, { s: 4 });
  for (const r of [-8, -4.5, 4.5, 8]) { F.box('gold', 1.0, 1.7, r - 0.35, r + 0.35, 0.3, 9, {}); const [x, z] = F.p(1.35, r); addCircle(x, z, 0.45, 9); }
  F.box('gold', 0, 2.2, -9.5, 9.5, 9, 9.8, { s: 4 });
  F.box('gold', -D, 0, -W / 2 - 0.2, W / 2 + 0.2, H + 0.35, H + 0.95, { s: 4 });
  signAt(F, 0.1, 0, 5.6, 14, 2.4, 'BANCO DEL ESTE', '#0f3d2e', '#ffd700', 1.0);
  // vestíbulo
  F.box('iRug', -11, -0.6, -2.2, 2.2, 0.105, 0.12, { top: 'iRug', ts: 100, bottom: false });
  for (const f of [-4, -8.5]) for (const r of [-7.5, 7.5]) { F.box('gold', f - 0.4, f + 0.4, r - 0.4, r + 0.4, 0, H, { s: 1 }); const [x, z] = F.p(f, r); addCircle(x, z, 0.5, H); }
  for (const r of [-10.5, 10.5]) F.box('iWoodDark', -6.6, -4.4, r - 0.5, r + 0.5, 0, 0.5, { collide: true });
  // mostrador de ventanillas con vidrio blindado; hueco a la derecha para pasar al fondo
  const cf = -12;
  F.box('iCounter', cf - 0.5, cf + 0.5, -W / 2 + 0.3, 8.6, 0, 1.15, { collide: true, ch: 2.6, s: 1.5 });
  F.box('iGlass', cf - 0.06, cf + 0.06, -W / 2 + 0.3, 8.6, 1.15, 2.6, {});
  for (const r of [-8, -3, 2]) F.box('iSteel', cf - 0.4, cf - 0.05, r - 0.35, r + 0.35, 1.15, 1.4, {});
  site.tellers = [-8, -3, 2].map((r) => ({ p: F.p(cf - 1.3, r), h: F.yaw() }));
  site.guards = [[-2.5, -5.5], [-2.5, 5.5]].map(([f, r]) => ({ p: F.p(f, r), h: F.yaw() }));
  site.robPos = F.p(cf + 1.3, -3);
  // oficinas
  for (const f of [-15.5, -18.5]) { F.box('iWoodDark', f - 0.6, f + 0.6, -11.5, -9.3, 0, 0.8, { collide: true }); F.box('iBlack', f - 0.15, f + 0.25, -10.8, -10.0, 0.8, 1.25, {}); }
  // bóveda (paredes de acero gruesas)
  const vf = -20.4, vr = 6.5;
  F.box('iSteel', vf - 0.6, vf, -vr, -1.9, 0, H, { collide: true, s: 2 });
  F.box('iSteel', vf - 0.6, vf, 1.9, vr, 0, H, { collide: true, s: 2 });
  F.box('iSteel', vf - 0.6, vf, -1.9, 1.9, 3.5, H, { s: 2 });
  F.box('iSteel', -D + 0.3, vf, -vr, -vr + 0.5, 0, H, { collide: true, s: 2 });
  F.box('iSteel', -D + 0.3, vf, vr - 0.5, vr, 0, H, { collide: true, s: 2 });
  F.box('iSteel', -D + 0.3, vf - 0.6, -vr + 0.5, vr - 0.5, 0.105, 0.13, { top: 'iSteel', ts: 2, bottom: false });
  // estantes con lingotes
  for (const r of [-5.6, 5.6]) {
    F.box('iSteel', -27.4, -21.6, r - 0.4, r + 0.4, 0, 2.6, { collide: true });
    for (let lv = 0; lv < 3; lv++) for (let f = -27; f < -22; f += 0.62) F.box('gold', f, f + 0.5, r - 0.3, r + 0.3, 0.55 + lv * 0.75, 0.75 + lv * 0.75, {});
  }
  // puerta redonda de la bóveda (bisagra a la derecha)
  const pivot = new THREE.Group();
  const [hx, hz] = F.p(vf + 0.32, 1.95); pivot.position.set(hx, 0, hz); pivot.rotation.y = F.yawR() + Math.PI / 2;
  const door = new THREE.Group();
  const disk = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.75, 0.6, 40), mat('iSteel')); disk.rotation.x = Math.PI / 2;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.09, 8, 40), mat('gold'));
  rim.position.z = 0.32;
  door.add(disk, rim);
  for (let k = 0; k < 3; k++) { const s = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.1, 0.1), mat('gold')); s.position.z = 0.4; s.rotation.z = k * Math.PI / 3; door.add(s); }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.25, 16), mat('gold')); hub.rotation.x = Math.PI / 2; hub.position.z = 0.42; door.add(hub);
  for (let k = 0; k < 10; k++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.3, 8), mat('iSteel')); const a = k / 10 * Math.PI * 2; b.position.set(Math.cos(a) * 1.75, Math.sin(a) * 1.75, 0); b.rotation.z = a + Math.PI / 2; door.add(b); }
  door.position.set(-1.95, 1.8, 0);
  door.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } });
  pivot.add(door); G.scene.add(pivot); G.buildingMeshes.push(disk);
  // la orientación local de la puerta: z apunta hacia el vestíbulo
  const [x0, z0, x1, z1] = F.rect(vf - 0.6, vf, -1.9, 1.9);
  site.vault = { pivot, base: pivot.rotation.y, open: 0, target: 0, col: addBox(x0, z0, x1, z1, 3.5), drillPos: F.p(vf + 1.1, 0), sparkPos: F.p(vf + 0.45, 0.2) };
  // dinero dentro de la bóveda (se recoge al pasar)
  site.loot = [];
  for (const f of [-23.2, -25.8]) for (const r of [-2.6, 0, 2.6]) {
    const g = new THREE.Group();
    const cart = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.5, 0.7), mat('iSteel')); cart.position.y = 0.4; g.add(cart);
    for (let i = 0; i < 6; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.2), mat('iCash')); c.position.set(-0.35 + (i % 3) * 0.35, 0.72 + Math.floor(i / 3) * 0.15, (i % 2 ? 0.12 : -0.12)); g.add(c); }
    const [x, z] = F.p(f, r); g.position.set(x, 0, z); g.rotation.y = F.yaw();
    g.traverse((c) => { if (c.isMesh) c.castShadow = true; });
    G.scene.add(g); site.loot.push({ g, x, z, taken: false });
  }
}

// Joyería: vitrinas que se rompen
export function buildJewelry(site) {
  const r = buildStore(site, { W: 12, D: 10, ext: 'house1', int: 'iWallJewel', floor: 'iMarble', noShelves: true, sign: 'JOYERÍA CORAL · ORO Y DIAMANTES', bg: '#0b1f33', fg: '#ffd700' });
  const F = r.F;
  site.cases = [];
  const gem = [0xffd700, 0xe0f7ff, 0xff3b6b, 0x4cc9f0, 0x7cff6b];
  for (const f of [-2.9, -5.1]) for (const rr of [-3.4, 0, 3.4]) {
    F.box('iCounter', f - 0.4, f + 0.4, rr - 0.75, rr + 0.75, 0, 0.92, { collide: true, ch: 1.4 });
    const [x, z] = F.p(f, rr);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.48, 0.8), mat('iGlass')); glass.position.set(x, 1.16, z); glass.rotation.y = F.yawR(); G.scene.add(glass);
    const loot = new THREE.Group();
    for (let i = 0; i < 7; i++) {
      const m = new THREE.Mesh(i % 3 ? new THREE.OctahedronGeometry(0.06) : new THREE.TorusGeometry(0.07, 0.022, 6, 14), new THREE.MeshStandardMaterial({ color: gem[i % gem.length], metalness: 0.9, roughness: 0.15, emissive: gem[i % gem.length], emissiveIntensity: 0.25 }));
      m.position.set(-0.55 + i * 0.18, 0.99, (i % 2 ? 0.12 : -0.12)); if (!(i % 3)) m.rotation.x = Math.PI / 2; loot.add(m);
    }
    loot.position.set(x, 0, z); loot.rotation.y = F.yawR(); G.scene.add(loot);
    site.cases.push({ x, z, glass, loot, broken: false });
  }
  site.robPos = null;
}

// Discoteca con pista de colores, DJ, barra y oficina con caja fuerte
export function buildClub(site) {
  const F = new Frame(site.x, site.z, site.fx, site.fz);
  const W = 26, D = 22, H = 6;
  const I = shell(F, W, D, H, { id: site.id, ext: 'iClubExt', int: 'iClubWall', floor: 'iWoodDark', ceil: 'iClubCeil', door: 2.6, vs: 6 });
  site.interior = I; I.site = site;
  // fachada: letrero de neón y cordón
  signAt(F, 0.08, 0, 4.4, 12, 2.2, 'CLUB MEDUSA', '#120018', '#ff2fb4', 1.6);
  F.box('gold', 0.8, 1.0, -4.5, -1.6, 0, 1.0, {}); F.box('iRedPaint', 0.85, 0.95, -4.4, -1.7, 0.75, 0.85, {});
  // pista de baile
  F.box('iDance', -14, -6, -5, 5, 0.105, 0.14, { top: 'iDance', ts: 10, bottom: false });
  // DJ
  F.box('iDJ', -20.6, -19.2, -3, 3, 0, 1.25, { collide: true, s: 6, vs: 1.25, top: 'iBlack' });
  for (const r of [-5, 5]) F.box('iBlack', -21.3, -20.1, r - 0.7, r + 0.7, 0, 2.8, { collide: true });
  // barra a la izquierda
  F.box('iCounter', -17, -5, -10.8, -10, 0, 1.1, { collide: true, s: 1.5 });
  F.box('iBottles', -17, -5, -12.7, -12.2, 0, 2.6, { s: 3, vs: 2.6, top: 'iCounter' });
  // sofás a la derecha (dejando paso a la oficina)
  for (const f of [-5, -9, -13]) F.box('iSofa', f - 1.3, f + 1.3, 11.2, 12.6, 0, 0.75, { collide: true, s: 1 });
  // oficina al fondo derecha con caja fuerte
  F.box('iClubWall', -17.3, -17, 7, 8.4, 0, H, { collide: true, s: 3, vs: 6 });
  F.box('iClubWall', -17.3, -17, 10.4, W / 2 - 0.3, 0, H, { collide: true, s: 3, vs: 6 });
  F.box('iClubWall', -17.3, -17, 8.4, 10.4, 3, H, { s: 3, vs: 6 });
  F.box('iClubWall', -D + 0.3, -17, 7, 7.3, 0, H, { collide: true, s: 3, vs: 6 });
  F.box('iWoodDark', -20.4, -19.4, 8.2, 10.2, 0, 0.8, { collide: true });
  F.box('iSteel', -21.6, -20.7, 11, 12.4, 0, 1.4, { collide: true });
  F.box('gold', -20.72, -20.66, 11.5, 11.9, 0.6, 0.9, {});
  site.robPos = F.p(-19.8, 11.6);
  site.bartender = { p: F.p(-11, -11.4), h: F.yawR() };
  site.bouncers = [{ p: F.p(1.6, 2.4), h: F.yaw() }, { p: F.p(-15.5, 9.4), h: F.yaw() }];
  site.dancers = [];
  for (let i = 0; i < 9; i++) site.dancers.push({ p: F.p(-7 - Math.random() * 6, -4 + Math.random() * 8), h: Math.random() * 6.28 });
  // haces de luz que giran y bola de espejos
  const beamMat = (c) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const cone = new THREE.ConeGeometry(1.6, 5.6, 20, 1, true).translate(0, -2.8, 0);
  [[-7, -3, 0xff2fb4], [-7, 3, 0x25e3ff], [-13, -3, 0x25e3ff], [-13, 3, 0xffe600]].forEach(([f, r, c], i) => {
    const m = new THREE.Mesh(cone, beamMat(c)); const [x, z] = F.p(f, r); m.position.set(x, H - 0.05, z); m.raycast = () => {};
    G.scene.add(m); anim.beams.push({ m, ph: i * 1.7 });
  });
  const ball = new THREE.Mesh(new THREE.IcosahedronGeometry(0.45, 1), new THREE.MeshStandardMaterial({ color: 0xdddddd, metalness: 1, roughness: 0.1, flatShading: true, emissive: 0x333333 }));
  const [bx2, bz2] = F.p(-10, 0); ball.position.set(bx2, H - 0.8, bz2); G.scene.add(ball); anim.ball = ball;
  anim.club = { x: F.p(-10, 0)[0], z: F.p(-10, 0)[1], I };
}

// Crea las mallas unidas (llamar después de construir todos los interiores)
export function flushInteriors() {
  for (const k in A) {
    const a = A[k];
    if (!a.pos.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(a.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(a.nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(a.uv, 2));
    g.computeBoundingSphere();
    const m = new THREE.Mesh(g, mat(k));
    const transparent = m.material.transparent;
    m.castShadow = !transparent && k !== 'iDance' && k !== 'iRug'; m.receiveShadow = !transparent;
    m.matrixAutoUpdate = false; m.updateMatrix();
    if (transparent) m.renderOrder = 2;
    G.scene.add(m);
    if (!transparent) G.buildingMeshes.push(m);
  }
}
export function initInteriorMats() { if (!IM) makeMats(); }

// ---------- consultas ----------
export function interiorAt(x, z, y) {
  for (const I of INTERIORS) if (x > I.x0 && x < I.x1 && z > I.z0 && z < I.z1 && (y === undefined || Math.abs(y - I.y) < 30)) return I;
  return null;
}
// Si hay que pasar por una puerta para llegar, devuelve el punto al que caminar primero
export function routeVia(from, to) {
  const a = interiorAt(from.x, from.z), b = interiorAt(to.x, to.z);
  if (a === b) return null;
  if (a) return Math.hypot(from.x - a.door.i.x, from.z - a.door.i.z) > 1.3 ? a.door.i : a.door.o;
  return Math.hypot(from.x - b.door.o.x, from.z - b.door.o.z) > 1.3 ? b.door.o : b.door.i;
}

// Los carros no caben por las puertas: barra invisible solo para vehículos. Devuelve la normal si empujó.
export function pushOutDoors(p, r) {
  for (const I of INTERIORS) {
    const [x0, z0, x1, z1] = I.doorRect;
    const cx = Math.max(x0, Math.min(p.x, x1)), cz = Math.max(z0, Math.min(p.z, z1));
    let dx = p.x - cx, dz = p.z - cz; const d2 = dx * dx + dz * dz;
    if (d2 >= r * r) continue;
    if (d2 < 1e-8) { const fx = I.F.fx, fz = I.F.fz; p.x = cx + fx * r; p.z = cz + fz * r; return { nx: fx, nz: fz }; }
    const d = Math.sqrt(d2); dx /= d; dz /= d; p.x = cx + dx * r; p.z = cz + dz * r;
    return { nx: dx, nz: dz };
  }
  return null;
}

// ---------- animación ----------
export function updateInteriors(dt) {
  const P = G.player, pp = P.getPos();
  // puerta de la bóveda
  for (const I of INTERIORS) {
    const v = I.site && I.site.vault;
    if (!v) continue;
    if (v.open !== v.target) {
      v.open += Math.sign(v.target - v.open) * Math.min(Math.abs(v.target - v.open), dt * 0.55);
      v.pivot.rotation.y = v.base - v.open * 1.75;
      v.col.h = v.open > 0.35 ? -1 : 3.5;
    }
  }
  // discoteca
  const c = anim.club;
  if (!c) return;
  const d = Math.hypot(pp.x - c.x, pp.z - c.z);
  if (d > 140) return;
  anim.danceT += dt;
  if (anim.danceT > 0.25) { anim.danceT = 0; drawDance(G.time); }
  for (const b of anim.beams) { b.m.rotation.x = Math.sin(G.time * 0.9 + b.ph) * 0.55; b.m.rotation.z = Math.cos(G.time * 0.7 + b.ph) * 0.55; }
  if (anim.ball) anim.ball.rotation.y += dt * 1.2;
  // música: bombo a 124 bpm, se oye más fuerte adentro
  if (!c.quiet) {
    anim.beatT -= dt;
    if (anim.beatT <= 0) {
      anim.beatT += 60 / 124 / 2;
      const inside = interiorAt(pp.x, pp.z) === c.I;
      const vol = inside ? 0.9 : Math.max(0, 1 - d / 60) * 0.35;
      if (vol > 0.02) {
        if (anim.beat % 2 === 0) sfx('kick', vol); else sfx('hat', vol);
        if (anim.beat % 4 === 2) sfx('bass', vol * 0.6);
      }
      anim.beat++;
    }
  }
}
export function clubQuiet(q) { if (anim.club) anim.club.quiet = q; }
export const nearAudio = (x, z) => camVolume(x, 1, z);

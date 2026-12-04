// Base militar «Costa Este» (esquina noroeste del mapa): muros, portón, torres de vigilancia, hangares,
// cuarteles, helipuerto, radar, tanques y jeeps. Si entras, los soldados te disparan y te buscan 3 estrellas.
// También tiene el cañón del tanque (proyectiles que explotan).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { G } from './state.js';
import { addBox, addCircle, pointInside } from './collision.js';
import { canvasTex, speckle, sign, parkingSpots, groundHeight } from './world.js';
import { makeHeliModel, stdMat } from './models.js';
import { Ped } from './ai.js';
import { setWanted, explodeAt, camVolume } from './combat.js';
import { flash, smoke, dust } from './effects.js';
import { sfx } from './audio.js';
import { HUD } from './hud.js';

export const BASE = { x0: -682, x1: -462, z0: 372, z1: 682, gateZ: 468, cx: -572, cz: 527 };
const GATE_W = 16;

// ---------- geometría acumulada por material ----------
let acc = {}, mats = null;
function add(key, geo) { (acc[key] || (acc[key] = [])).push(geo.index ? geo.toNonIndexed() : geo); }
function box(key, x, y, z, w, h, d, ry = 0, solid = true) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (ry) g.rotateY(ry);
  g.translate(x, y + h / 2, z);
  // UV en metros para que las texturas no se estiren
  const uv = g.attributes.uv, p = g.attributes.position, n = g.attributes.normal;
  for (let i = 0; i < uv.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i));
    if (ay > 0.5) uv.setXY(i, p.getX(i) / 4, p.getZ(i) / 4);
    else if (ax > 0.5) uv.setXY(i, p.getZ(i) / 4, p.getY(i) / 4);
    else uv.setXY(i, p.getX(i) / 4, p.getY(i) / 4);
  }
  add(key, g);
  if (solid) addBox(x - w / 2, z - d / 2, x + w / 2, z + d / 2, y + h);
}
function cyl(key, x, y, z, rt, rb, h, seg = 14, solid = true) {
  const g = new THREE.CylinderGeometry(rt, rb, h, seg); g.translate(x, y + h / 2, z); add(key, g);
  if (solid) addCircle(x, z, Math.max(rt, rb), y + h);
}

function makeMats() {
  const concrete = canvasTex(256, 256, (c, w, h) => {
    speckle(c, w, h, '#a9a69c', 0.12, 4000);
    c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 2;
    for (let y = 0; y < h; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    for (let x = 0; x < w; x += 128) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
  });
  const olive = canvasTex(256, 256, (c, w, h) => {
    speckle(c, w, h, '#5d6440', 0.1, 3000);
    c.fillStyle = 'rgba(0,0,0,.12)'; for (let x = 0; x < w; x += 32) c.fillRect(x, 0, 3, h); // láminas
  });
  const tarmac = canvasTex(256, 256, (c, w, h) => speckle(c, w, h, '#4a4c4f', 0.16, 9000));
  const dirt = canvasTex(256, 256, (c, w, h) => speckle(c, w, h, '#9b8a67', 0.22, 12000));
  const camo = canvasTex(256, 256, (c, w, h) => {
    c.fillStyle = '#56603b'; c.fillRect(0, 0, w, h);
    const cols = ['#3d4429', '#7a7350', '#2d3220'];
    for (let i = 0; i < 60; i++) { c.fillStyle = cols[i % 3]; c.beginPath(); c.ellipse(Math.random() * w, Math.random() * h, 10 + Math.random() * 24, 6 + Math.random() * 14, Math.random() * 3, 0, 7); c.fill(); }
  });
  const stripes = canvasTex(128, 32, (c, w, h) => { for (let x = 0; x < w; x += 32) { c.fillStyle = '#d31f1f'; c.fillRect(x, 0, 16, h); c.fillStyle = '#f2f2f2'; c.fillRect(x + 16, 0, 16, h); } });
  const heli = canvasTex(256, 256, (c, w, h) => {
    c.fillStyle = '#4a4c4f'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#f2f2f2'; c.lineWidth = 10; c.beginPath(); c.arc(128, 128, 110, 0, 7); c.stroke();
    c.fillStyle = '#f2f2f2'; c.fillRect(78, 60, 22, 136); c.fillRect(156, 60, 22, 136); c.fillRect(78, 117, 100, 22);
  }, false);
  const sand = canvasTex(64, 64, (c, w, h) => { speckle(c, w, h, '#b9a77c', 0.25, 600); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, 30, w, 3); });
  const m = (o) => new THREE.MeshStandardMaterial({ roughness: 0.9, ...o });
  mats = {
    concrete: m({ map: concrete }), olive: m({ map: olive, roughness: 0.75, metalness: 0.2, side: THREE.DoubleSide }), tarmac: m({ map: tarmac }), dirt: m({ map: dirt, roughness: 1 }),
    camo: m({ map: camo }), metal: m({ color: 0x8d9296, roughness: 0.45, metalness: 0.8 }), dark: m({ color: 0x2a2d2f, roughness: 0.7, metalness: 0.4 }),
    stripes: m({ map: stripes, roughness: 0.6 }), heli: m({ map: heli }), sand: m({ map: sand, roughness: 1 }), wire: m({ color: 0x555a5e, roughness: 0.5, metalness: 0.9 }),
    glass: new THREE.MeshStandardMaterial({ color: 0x1c2a33, roughness: 0.1, metalness: 0.8, emissive: 0x334433, emissiveIntensity: 0 }),
    red: m({ color: 0xaa2222, emissive: 0xff2020, emissiveIntensity: 0.9 }),
    fuel: m({ color: 0xd8d8d0, roughness: 0.5, metalness: 0.6 }),
    paint: m({ color: 0xf2f2f2, roughness: 0.8 }), yellow: m({ color: 0xf2c200, roughness: 0.8 }),
  };
}
function flushBase() {
  for (const k in acc) {
    const g = mergeGeometries(acc[k]);
    const mesh = new THREE.Mesh(g, mats[k]);
    mesh.castShadow = k !== 'tarmac' && k !== 'dirt' && k !== 'heli'; mesh.receiveShadow = true;
    mesh.matrixAutoUpdate = false; mesh.updateMatrix();
    G.scene.add(mesh); G.buildingMeshes.push(mesh);
  }
  acc = {};
}

// piezas
function wallRun(x0, z0, x1, z1) {
  // muro de concreto de 3,2 m con alambre de púas arriba
  const len = Math.hypot(x1 - x0, z1 - z0), alongX = Math.abs(x1 - x0) > Math.abs(z1 - z0);
  const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  if (alongX) box('concrete', cx, 0, cz, len, 3.2, 0.6); else box('concrete', cx, 0, cz, 0.6, 3.2, len);
  for (let t = 0; t <= len; t += 4) {
    const x = alongX ? Math.min(x0, x1) + t : x0, z = alongX ? z0 : Math.min(z0, z1) + t;
    box('wire', x, 3.2, z, 0.08, 0.7, 0.08, 0, false);
  }
  for (const yy of [3.5, 3.8]) {
    if (alongX) box('wire', cx, yy, cz, len, 0.03, 0.03, 0, false); else box('wire', cx, yy, cz, 0.03, 0.03, len, 0, false);
  }
}
function tower(x, z) {
  for (const [dx, dz] of [[-1.6, -1.6], [1.6, -1.6], [-1.6, 1.6], [1.6, 1.6]]) box('dark', x + dx, 0, z + dz, 0.3, 8, 0.3, 0, false);
  addBox(x - 1.8, z - 1.8, x + 1.8, z + 1.8, 8);
  box('olive', x, 8, z, 4.4, 0.3, 4.4, 0, false);
  for (const [dx, dz, w, d] of [[0, -2.1, 4.4, 0.15], [0, 2.1, 4.4, 0.15], [-2.1, 0, 0.15, 4.4], [2.1, 0, 0.15, 4.4]]) box('olive', x + dx, 8.3, z + dz, w, 1.1, d, 0, false);
  for (const [dx, dz] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) box('dark', x + dx, 8.3, z + dz, 0.14, 2.4, 0.14, 0, false);
  box('olive', x, 10.7, z, 5.2, 0.25, 5.2, 0, false);
  cyl('dark', x + 1.9, 10.9, z + 1.9, 0.18, 0.22, 0.35, 8, false); // reflector
}
function hangar(x, z, w, d) {
  // nave con techo curvo; abierta hacia +x (este)
  const r = w / 2, roof = new THREE.CylinderGeometry(r, r, d, 24, 1, true, 0, Math.PI);
  roof.rotateZ(Math.PI / 2); roof.scale(1, 0.6, 1); roof.translate(x, 5, z); // eje a lo largo de x
  const uv = roof.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / 3, uv.getY(i) * d / 4);
  add('olive', roof);
  const back = new THREE.ShapeGeometry((() => { const s = new THREE.Shape(); s.moveTo(-r, 0); s.lineTo(-r, 5); s.absellipse(0, 5, r, r * 0.6, Math.PI, 0, true); s.lineTo(r, 0); s.closePath(); return s; })(), 16);
  back.rotateY(-Math.PI / 2); back.translate(x - d / 2, 0, z); add('olive', back);
  box('olive', x, 0, z - r + 0.2, d, 5, 0.4); box('olive', x, 0, z + r - 0.2, d, 5, 0.4);
  addBox(x - d / 2 - 0.3, z - r, x - d / 2 + 0.3, z + r, 12);
  box('tarmac', x + 4, 0.02, z, d + 8, 0.06, w - 2, 0, false);
  // franja de luces sobre la entrada
  box('red', x + d / 2 - 0.2, 5 + r * 0.6 - 0.6, z, 0.2, 0.25, 3, 0, false);
}
function barracks(x, z, w, d) {
  box('olive', x, 0, z, w, 4.2, d);
  const roof = new THREE.BoxGeometry(w + 1, 0.5, d + 1.4); roof.translate(x, 4.4, z); add('dark', roof);
  for (let t = -w / 2 + 3; t < w / 2 - 2; t += 4.5) { box('glass', x + t, 1.6, z + d / 2 + 0.02, 1.6, 1.1, 0.06, 0, false); box('glass', x + t, 1.6, z - d / 2 - 0.02, 1.6, 1.1, 0.06, 0, false); }
  box('dark', x - w / 2 + 2, 0, z + d / 2 + 0.03, 1.4, 2.4, 0.06, 0, false);
}
function sandbags(x, z, r, a0, a1) {
  for (let a = a0; a < a1; a += 0.32 / r) {
    for (let k = 0; k < 3; k++) {
      const g = new THREE.CapsuleGeometry(0.22, 0.45, 3, 6); g.rotateZ(Math.PI / 2); g.scale(1, 0.75, 1);
      g.rotateY(-a + (k % 2) * 0.12); g.translate(x + Math.cos(a) * r, 0.2 + k * 0.3, z + Math.sin(a) * r); add('sand', g);
    }
  }
}
function crates(x, z) {
  const sz = 1.3;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) box('camo', x + i * (sz + 0.1), 0, z + j * (sz + 0.1), sz, sz, sz);
  box('camo', x + sz * 0.6, sz, z + 0.6, sz, sz, sz);
}
function truck(x, z, ry) {
  const s = Math.sin(ry), c = Math.cos(ry);
  const P = (f, y, w, h, d, k = 'olive') => box(k, x + s * f, y, z + c * f, w, h, d, ry, false);
  P(2.6, 0.9, 2.4, 1.9, 2.0); P(-1.2, 1.1, 2.5, 0.25, 5.2, 'dark'); P(-1.2, 1.35, 2.5, 2.3, 5.2, 'camo');
  for (const f of [2.3, -0.6, -2.6]) for (const sd of [-1, 1]) {
    const g = new THREE.CylinderGeometry(0.55, 0.55, 0.4, 14); g.rotateZ(Math.PI / 2); g.translate(sd * 1.1, 0.55, f); g.rotateY(ry); g.translate(x, 0, z); add('dark', g);
  }
  const hw = Math.abs(s) > 0.5 ? 4.2 : 1.3, hd = Math.abs(s) > 0.5 ? 1.3 : 4.2;
  addBox(x - hw, z - hd, x + hw, z + hd, 3.6);
}

// ---------- construcción ----------
const POSTS = []; // puestos de los soldados
let barrier = null, radar = null, lights = [];
export function buildBase() {
  makeMats();
  const { x0, x1, z0, z1, gateZ } = BASE;
  // suelo: tierra apisonada, pistas de asfalto
  box('dirt', (x0 + x1) / 2, 0.035, (z0 + z1) / 2, x1 - x0, 0.06, z1 - z0, 0, false);
  box('tarmac', (x0 + x1) / 2 + 30, 0.06, gateZ, x1 - x0 - 60, 0.06, 18, 0, false); // avenida desde el portón
  box('tarmac', -540, 0.06, 527, 18, 0.06, z1 - z0 - 30, 0, false); // calle central norte-sur
  box('tarmac', -456, 0.06, gateZ, 14, 0.06, 18, 0, false); // entrada desde la calle
  // muros (con hueco para el portón en el lado este)
  wallRun(x0, z0, x1, z0); wallRun(x0, z1, x1, z1); wallRun(x0, z0, x0, z1);
  wallRun(x1, z0, x1, gateZ - GATE_W / 2); wallRun(x1, gateZ + GATE_W / 2, x1, z1);
  // portón: garita, barrera y letreros
  for (const sd of [-1, 1]) box('concrete', x1, 0, gateZ + sd * (GATE_W / 2 + 0.6), 1.6, 4.2, 1.2);
  box('concrete', x1 - 5, 0, gateZ - GATE_W / 2 - 4, 3.4, 2.8, 3.4); box('glass', x1 - 3.28, 1.2, gateZ - GATE_W / 2 - 4, 0.06, 1.1, 2.6, 0, false);
  box('dark', x1 - 5, 2.8, gateZ - GATE_W / 2 - 4, 4.2, 0.25, 4.2, 0, false);
  barrier = new THREE.Group(); barrier.position.set(x1 + 0.4, 1.0, gateZ - GATE_W / 2 + 0.4);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, GATE_W - 1), mats.stripes); arm.position.z = (GATE_W - 1) / 2; arm.castShadow = true;
  barrier.add(arm); G.scene.add(barrier);
  sign('BASE MILITAR COSTA ESTE', x1 + 0.4, 5.6, gateZ, 15, 2.2, Math.PI / 2, '#2f3a1e', '#f2e8c8', 0.35);
  sign('ZONA RESTRINGIDA · NO PASAR', x1 + 0.35, 2.1, gateZ + GATE_W / 2 + 6, 7, 1.1, Math.PI / 2, '#c8102e', '#ffffff', 0.5);
  sign('ZONA RESTRINGIDA · NO PASAR', x1 + 0.35, 2.1, gateZ - GATE_W / 2 - 9, 7, 1.1, Math.PI / 2, '#c8102e', '#ffffff', 0.5);
  sandbags(x1 - 9, gateZ + GATE_W / 2 + 4, 2.4, -1.2, 1.6);
  // torres en las esquinas y junto al portón
  for (const [x, z] of [[x0 + 6, z0 + 6], [x1 - 6, z0 + 6], [x0 + 6, z1 - 6], [x1 - 6, z1 - 6], [x1 - 6, gateZ + 18]]) { tower(x, z); POSTS.push({ x: x + 3.2, z: z + (z < 500 ? 3.2 : -3.2), look: Math.atan2(BASE.cx - x, BASE.cz - z) + Math.PI }); }
  // cuartel general
  box('concrete', -496, 0, 420, 34, 9, 20);
  box('dark', -496, 9, 420, 35, 0.6, 21, 0, false);
  for (let t = -14; t <= 14; t += 4) for (const y of [1.5, 5.2]) box('glass', -496 + t, y, 430.04, 2.4, 1.8, 0.06, 0, false);
  box('glass', -496, 0, 430.05, 3.2, 2.6, 0.06, 0, false);
  sign('CUARTEL GENERAL', -496, 7.5, 430.15, 12, 1.4, 0, '#2f3a1e', '#f2e8c8', 0.3);
  cyl('metal', -480, 0, 440, 0.12, 0.14, 14, 8); // asta
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.2, 8, 1), new THREE.MeshStandardMaterial({ map: canvasTex(128, 80, (c) => { c.fillStyle = '#2f5d3a'; c.fillRect(0, 0, 128, 80); c.fillStyle = '#f2e8c8'; c.fillRect(0, 34, 128, 12); c.fillStyle = '#d4a017'; c.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 - Math.PI / 2, r = k % 2 ? 9 : 20; c.lineTo(64 + Math.cos(a) * r, 40 + Math.sin(a) * r); } c.fill(); }, false), side: THREE.DoubleSide, roughness: 0.9 }));
  flag.position.set(-478.2, 12.6, 440); flag.rotation.y = Math.PI / 2; G.scene.add(flag); BASE.flag = flag;
  POSTS.push({ x: -490, z: 434, look: 0 }, { x: -502, z: 434, look: 0 });
  // cuarteles
  for (const z of [395, 412, 452]) barracks(-570, z, 46, 11);
  POSTS.push({ x: -545, z: 432, look: Math.PI / 2 });
  // hangares con tanques y jeeps
  hangar(-622, 500, 30, 44); hangar(-622, 580, 30, 44);
  sign('HANGAR 1', -599.8, 12, 500, 8, 1.4, Math.PI / 2, '#2f3a1e', '#f2e8c8', 0.3);
  sign('HANGAR 2', -599.8, 12, 580, 8, 1.4, Math.PI / 2, '#2f3a1e', '#f2e8c8', 0.3);
  parkingSpots.push(
    { x: -612, z: 494, h: Math.PI / 2, spec: 'tanque' }, { x: -612, z: 507, h: Math.PI / 2, spec: 'tanque' },
    { x: -612, z: 574, h: Math.PI / 2, spec: 'tanque' }, { x: -618, z: 588, h: Math.PI / 2, spec: 'jeep' },
    { x: -478, z: 404, h: Math.PI, spec: 'jeep' }, { x: -484, z: 404, h: Math.PI, spec: 'jeep' }, { x: -520, z: 470, h: Math.PI / 2, spec: 'jeep' },
  );
  POSTS.push({ x: -596, z: 488, look: Math.PI / 2 }, { x: -596, z: 568, look: Math.PI / 2 }, { x: -594, z: 520, look: Math.PI / 2 });
  truck(-520, 640, 0); truck(-505, 640, 0); truck(-490, 640, 0.2);
  // helipuerto con helicóptero
  box('heli', -500, 0.08, 560, 22, 0.06, 22, 0, false);
  for (let a = 0; a < 6.28; a += 0.5) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.15, 6, 4), mats.red); l.position.set(-500 + Math.cos(a) * 11.5, 0.2, 560 + Math.sin(a) * 11.5); G.scene.add(l); }
  const heli = makeHeliModel();
  heli.root.traverse((o) => { if (o.isMesh && o.material && o.material.color && o.material.color.getHex() !== 0x111111) { o.material = o.material.clone(); o.material.color.setHex(0x4b5320); } });
  heli.root.position.set(-500, 0, 560); heli.root.rotation.y = 0.6; G.scene.add(heli.root); BASE.heli = heli;
  addCircle(-500, 560, 3.2, 4);
  POSTS.push({ x: -488, z: 548, look: 0 }, { x: -512, z: 572, look: Math.PI });
  // radar
  cyl('concrete', -618, 0, 652, 3, 3.4, 3); cyl('metal', -618, 3, 652, 0.35, 0.4, 5, 8);
  radar = new THREE.Group(); radar.position.set(-618, 8.2, 652);
  const dish = new THREE.Mesh(new THREE.SphereGeometry(3.4, 20, 10, 0, Math.PI * 2, 0, 0.9), new THREE.MeshStandardMaterial({ color: 0xdedede, roughness: 0.4, metalness: 0.5, side: THREE.DoubleSide }));
  dish.rotation.x = -Math.PI / 2 + 0.5; dish.position.z = 0.6; dish.castShadow = true; radar.add(dish);
  G.scene.add(radar);
  // tanques de combustible, cajas, sacos
  for (const [x, z] of [[-630, 392], [-617, 392], [-604, 392]]) { cyl('fuel', x, 0, z, 5, 5, 7, 20); cyl('dark', x, 7, z, 5.1, 5.1, 0.3, 20, false); }
  crates(-640, 440); crates(-470, 600); crates(-560, 620);
  sandbags(-500, 560, 14, 2.4, 3.6); sandbags(-560, 500, 3, 0, 4.5);
  POSTS.push({ x: -560, z: 500, look: Math.PI / 2 }, { x: -540, z: 620, look: Math.PI / 2 }, { x: -640, z: 620, look: 0 }, { x: -540, z: 380 + 20, look: 0 });
  // pista militar norte-sur con cazas de combate (el caza sale listo en la cabecera sur)
  const RX = -661;
  box('tarmac', RX, 0.07, 528, 18, 0.06, 296, 0, false);
  for (let z = 392; z < 668; z += 18) box('paint', RX, 0.135, z, 0.5, 0.02, 8, 0, false);
  for (const sx of [-1, 1]) box('paint', RX + sx * 8.4, 0.135, 528, 0.4, 0.02, 296, 0, false);
  for (let k = -3; k <= 3; k++) { box('paint', RX + k * 2.2, 0.135, 386, 1.2, 0.02, 6, 0, false); box('paint', RX + k * 2.2, 0.135, 670, 1.2, 0.02, 6, 0, false); }
  for (let z = 382; z <= 674; z += 24) for (const sx of [-1, 1]) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 4), z < 390 || z > 666 ? mats.red : mats.yellow); l.position.set(RX + sx * 9.4, 0.25, z); G.scene.add(l); }
  // calle de rodaje y techo para los cazas entre los hangares
  box('tarmac', -637, 0.065, 540, 30, 0.06, 40, 0, false);
  box('yellow', -637, 0.13, 540, 30, 0.02, 0.35, 0, false);
  box('dark', -624, 7, 540, 32, 0.4, 46, 0, false); // techo (sin colisión: los aviones pasan debajo)
  for (const [x, z] of [[-639, 518], [-639, 562], [-609, 518], [-609, 562]]) box('metal', x, 0, z, 0.5, 7, 0.5);
  sign('ESCUADRÓN HALCÓN', -624, 6.2, 517, 9, 1.2, Math.PI, '#2f3a1e', '#f2e8c8', 0.4);
  // torre de control
  box('concrete', -636, 0, 455, 5, 12, 5);
  box('glass', -636, 12, 455, 7.4, 3, 7.4);
  box('dark', -636, 15, 455, 8.2, 0.5, 8.2, 0, false);
  cyl('metal', -636, 15.5, 455, 0.08, 0.08, 3, 6, false);
  parkingSpots.push({ x: RX, z: 395, h: 0, spec: 'caza' }, { x: -623, z: 529, h: -Math.PI / 2, spec: 'caza' }, { x: -623, z: 551, h: -Math.PI / 2, spec: 'caza' });
  BASE.runway = { x: RX, z0: 380, z1: 676 };
  // arsenal: búnker con armas
  box('concrete', -540, 0, 600 - 70, 14, 3.6, 10); box('dark', -533.02, 0, 530, 0.06, 2.6, 3, 0, false);
  sign('ARSENAL', -532.9, 3.0, 530, 4, 0.9, Math.PI / 2, '#2f3a1e', '#f2e8c8', 0.3);
  BASE.armory = { x: -530.5, z: 530, cool: 0 };
  // focos en los muros (de noche)
  for (let t = 0; t < 6; t++) lights.push(new THREE.Vector3(x0 + 20 + t * 38, 4.5, z0 + 1), new THREE.Vector3(x0 + 20 + t * 38, 4.5, z1 - 1));
  flushBase();
  // marca del arsenal
  const mk = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 1.4, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0x6cff6c, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false }));
  mk.position.set(BASE.armory.x, 0.7, BASE.armory.z); G.scene.add(mk); BASE.armory.mk = mk;
}

// ---------- soldados y zona restringida ----------
export const inBase = (x, z, m = 0) => x > BASE.x0 - m && x < BASE.x1 + m && z > BASE.z0 - m && z < BASE.z1 + m;
let warnT = 0, alertT = 0, spawnT = 0, barrierUp = 0;
function updateSoldiers(dt, pp) {
  const near = Math.hypot(pp.x - BASE.cx, pp.z - BASE.cz) < 240;
  spawnT -= dt;
  for (const post of POSTS) {
    const p = post.ped;
    if (p && !p.removed && Math.hypot(pp.x - p.pos.x, pp.z - p.pos.z) > 320) { p.remove(); post.ped = null; }
  }
  if (near && spawnT <= 0) {
    spawnT = 0.4;
    for (const post of POSTS) {
      if (post.ped && !post.ped.removed && !(post.ped.dead && post.ped.deadTime > 90)) continue;
      if (post.ped && post.ped.dead && !post.ped.removed) post.ped.remove();
      const dp = Math.hypot(pp.x - post.x, pp.z - post.z);
      if (dp < 35 || dp > 300) continue; // que no aparezcan frente a ti
      const p = new Ped(post.x, post.z, { type: 'soldier', hp: 140 });
      p.post = post; p.heading = post.look; post.ped = p;
      break; // uno por tick
    }
  }
}

export function updateBase(dt) {
  const P = G.player, pp = P.getPos();
  const inside = inBase(pp.x, pp.z, -1);
  updateSoldiers(dt, pp);
  // entrar a la base: alerta y 3 estrellas
  if (inside && !P.dead) {
    if (!G.baseAlert) {
      G.baseAlert = true; alertT = 0;
      HUD.big('ZONA RESTRINGIDA', '#ff4d4d', 2.5, 'Los soldados te van a disparar');
      sfx('alarm', 0.8);
      if (G.wanted < 3) setWanted(3);
    }
    alertT = 0;
  } else if (G.baseAlert) {
    alertT += dt;
    if (alertT > 25 || P.dead) G.baseAlert = false;
  }
  // aviso al acercarse al portón
  warnT -= dt;
  if (!inside && warnT <= 0 && Math.abs(pp.x - (BASE.x1 + 8)) < 10 && Math.abs(pp.z - BASE.gateZ) < 14) { warnT = 8; HUD.say('<b style="color:#ff4d4d">Base militar.</b> Si entras, el ejército te ataca. Adentro hay tanques, jeeps y un arsenal.', 5); }
  // barrera: sube cuando hay un vehículo cerca
  const vNear = G.vehicles.some((v) => Math.abs(v.pos.x - BASE.x1) < 12 && Math.abs(v.pos.z - BASE.gateZ) < 12) || (P.vehicle && Math.abs(pp.x - BASE.x1) < 14 && Math.abs(pp.z - BASE.gateZ) < 12);
  barrierUp += ((vNear || G.baseAlert ? 1 : 0) - barrierUp) * Math.min(1, dt * 3);
  if (barrier) barrier.rotation.x = -barrierUp * 1.45;
  if (radar) radar.rotation.y += dt * 0.8;
  if (BASE.flag) { const p = BASE.flag.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setZ(i, Math.sin(G.time * 4 + x * 1.7) * 0.18 * (x + 1.8)); } p.needsUpdate = true; }
  // arsenal: rifle, munición y chaleco
  const a = BASE.armory;
  if (a) {
    const ready = G.time >= a.cool;
    a.mk.visible = ready;
    if (ready && !P.vehicle && Math.hypot(pp.x - a.x, pp.z - a.z) < 1.6) {
      a.cool = G.time + 180;
      P.give(4, 240); P.give(2, 300); P.give(3, 40); P.give(6, 15); P.give(7, 3); P.give(8, 4); P.armor = 100;
      sfx('pickup', 1); HUD.big('ARSENAL', '#7ee081', 2.5, 'Rifle, francotirador, lanzacohetes, granadas, munición y chaleco');
    }
  }
  updateShells(dt);
}

// ---------- cañón del tanque ----------
const shells = [];
const shellGeo = new THREE.SphereGeometry(0.22, 8, 6);
const shellMat = new THREE.MeshBasicMaterial({ color: 0xffd28a });
export function tankFire(v) {
  if ((v.cannonCD || 0) > G.time) return;
  v.cannonCD = G.time + 1.6;
  const yaw = v.heading + (v.turretYaw || 0), el = v.barrelPitch || 0;
  const dir = new THREE.Vector3(Math.sin(yaw) * Math.cos(el), Math.sin(el), Math.cos(yaw) * Math.cos(el));
  const start = new THREE.Vector3(v.pos.x, v.pos.y + 2.05, v.pos.z).addScaledVector(dir, 6.2);
  const m = new THREE.Mesh(shellGeo, shellMat); m.position.copy(start); G.scene.add(m);
  shells.push({ m, vel: dir.multiplyScalar(150), owner: v, life: 3 });
  flash(start, 6, 0.12); for (let i = 0; i < 4; i++) smoke(start.clone().addScaledVector(dir, -0.01 * i), 0.5, 1.6);
  dust({ x: v.pos.x, y: v.pos.y + 0.3, z: v.pos.z }, 10);
  sfx('shotgun', 1); sfx('explosion', 0.35);
  G.shake = Math.max(G.shake || 0, 0.6);
  v.vel.x -= Math.sin(yaw) * 1.5; v.vel.z -= Math.cos(yaw) * 1.5;
  G.noises.push({ x: v.pos.x, z: v.pos.z, r: 90, t: G.time });
}
function updateShells(dt) {
  for (let i = shells.length - 1; i >= 0; i--) {
    const s = shells[i], p = s.m.position;
    s.vel.y -= 6 * dt; s.life -= dt;
    const steps = 4, d = s.vel.clone().multiplyScalar(dt / steps);
    let hit = s.life <= 0;
    for (let k = 0; k < steps && !hit; k++) {
      p.add(d);
      if (p.y <= groundHeight(p.x, p.z) + 0.05 || pointInside(p.x, p.z, p.y)) hit = true;
      for (const v of G.vehicles) if (v !== s.owner && !v.dead && Math.hypot(v.pos.x - p.x, v.pos.z - p.z) < 2.6 && p.y < v.pos.y + 3) hit = true;
      for (const h of G.helis || []) if (!h.dead && h.pos.distanceTo(p) < 4) { hit = true; h.damage && h.damage(800, 'player'); }
      for (const q of G.peds) if (!q.dead && Math.hypot(q.pos.x - p.x, q.pos.z - p.z) < 1.2 && p.y < q.pos.y + 2) hit = true;
    }
    if (hit) {
      explodeAt(p.clone(), 'player', 1.25);
      G.scene.remove(s.m); shells.splice(i, 1);
    }
  }
}
export { camVolume };

// Gran Manzana: isla pequeña estilo Nueva York al oeste de Miami (puente colgante de piedra sobre el río).
// Avenidas en cuadrícula con manzanas largas, rascacielos Art Deco escalonados con agujas, torres de vidrio,
// edificios de ladrillo con escaleras de incendios y tanques de agua, un parque central con lago,
// una plaza de pantallas gigantes y su propio aeropuerto al oeste. También el aeropuerto de Miami.
import * as THREE from 'three';
import { G } from './state.js';
import { NY, NX, NZ, NYBR, NY_RUNWAY, MIA_AIR, MIA_RUNWAY, MIAMI, MX, MZ, RH, nyBridgeH, neonMats, BLDGS } from './world.js';
import { addBox, addCircle } from './collision.js';

function adTex(text, sub, bg, fg, w = 512, h = 256) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, bg[0]); g.addColorStop(1, bg[1]);
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  x.fillStyle = 'rgba(255,255,255,0.08)'; for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(Math.random() * w, Math.random() * h, 30 + Math.random() * 90, 0, 7); x.fill(); }
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = fg; x.shadowColor = fg; x.shadowBlur = 16;
  let sz = 96; x.font = `bold ${sz}px Impact, Arial Black, sans-serif`;
  while (x.measureText(text).width > w - 40 && sz > 24) { sz -= 6; x.font = `bold ${sz}px Impact, Arial Black, sans-serif`; }
  x.fillText(text, w / 2, h * 0.42);
  if (sub) { x.shadowBlur = 0; x.font = 'bold 34px Arial, sans-serif'; x.fillStyle = '#ffffff'; x.fillText(sub, w / 2, h * 0.78); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}
const ADS = [
  ['COCO COLA', 'la bebida del Caribe', ['#c8102e', '#7a0010'], '#ffffff'],
  ['MANGO PHONE 9', 'piensa en tropical', ['#111111', '#333a44'], '#ffffff'],
  ['TEATRO AURORA', 'EL MUSICAL · ESTA NOCHE', ['#3a0d5c', '#b0247a'], '#ffd23a'],
  ['PIZZA TONY', 'desde 1962', ['#1d7a2e', '#0b3f17'], '#ffe7a8'],
  ['BANCO MANZANA', 'tu dinero, seguro', ['#0b2a5b', '#1f6fd1'], '#ffffff'],
  ['AEROCARIBE', 'vuela a Punta Cana', ['#0d4f8b', '#13b5a6'], '#ffffff'],
  ['CINE ESTRELLA', 'ESTRENO: ATRACO EN MIAMI', ['#000000', '#5a1010'], '#ff4fc0'],
  ['NOTICIAS 24', 'en vivo', ['#b8001f', '#300008'], '#ffffff'],
  ['ZAPAS VUELO', 'corre más', ['#ff6a00', '#c2185b'], '#ffffff'],
  ['RON BÁVARO', 'añejo 12 años', ['#3b1f0e', '#8a5a22'], '#ffd9a0'],
];
let PARENT = null;
function screen(ad, x, y, z, w, h, rotY) {
  const tex = adTex(...ad);
  const m = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.9, roughness: 0.4 });
  neonMats.push(m);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
  mesh.position.set(x, y, z); mesh.rotation.y = rotY; PARENT.add(mesh);
  return mesh;
}
function textSign(text, x, y, z, w, h, rotY, bg, fg) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128;
  const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, 512, 128);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  let sz = 70; g.font = `bold ${sz}px Arial Black, Arial`;
  while (g.measureText(text).width > 480 && sz > 18) { sz -= 4; g.font = `bold ${sz}px Arial Black, Arial`; }
  g.fillText(text, 256, 68);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: 0.5, roughness: 0.5 });
  neonMats.push(m);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); mesh.position.set(x, y, z); mesh.rotation.y = rotY; PARENT.add(mesh);
}

// ---------- aeropuerto genérico: pista, rodaje, plataforma, terminal curva con mangas, torre y hangares ----------
// alongZ: la pista va de norte a sur (si no, de este a oeste). side = hacia dónde queda la terminal (+1/-1 en el eje transversal)
function airport(K, o) {
  const { acc, flatAcc, flat, boxGeo, cylinder, appendGeo, accGet, quadUV, parkingSpots, lamps } = K;
  const M4 = () => new THREE.Matrix4();
  const R = o.runway, aZ = o.alongZ, sd = o.side;
  // ejes: a = a lo largo de la pista, c = transversal
  const a0 = aZ ? R.z0 : R.x0, a1 = aZ ? R.z1 : R.x1, c0 = aZ ? R.x0 : R.z0, c1 = aZ ? R.x1 : R.z1;
  const P = (a, c) => (aZ ? [c, a] : [a, c]);
  const rect = (key, aa0, aa1, cc0, cc1, y, s) => { const [x0, z0] = P(aa0, cc0), [x1, z1] = P(aa1, cc1); flat(flatAcc, key, Math.min(x0, x1), Math.min(z0, z1), Math.max(x0, x1), Math.max(z0, z1), y, s); };
  // pista (la textura tiene la línea central a lo largo de u)
  const ra = accGet(flatAcc, 'runway');
  if (aZ) quadUV(ra, [c0, 0.06, a1], [c1, 0.06, a1], [c1, 0.06, a0], [c0, 0.06, a0], [0, 1, 0], [[a1 / 64, 0], [a1 / 64, 1], [a0 / 64, 1], [a0 / 64, 0]]);
  else quadUV(ra, [a0, 0.06, c1], [a1, 0.06, c1], [a1, 0.06, c0], [a0, 0.06, c0], [0, 1, 0], [[a0 / 64, 0], [a1 / 64, 0], [a1 / 64, 1], [a0 / 64, 1]]);
  const cIn = sd > 0 ? c1 : c0; // borde de la pista del lado de la terminal
  const apron0 = cIn + sd * 2, apron1 = cIn + sd * o.apron;
  rect('asphalt', a0 + 30, a1 - 30, Math.min(apron0, apron1), Math.max(apron0, apron1), 0.055, 6);
  // luces del borde de la pista y de aproximación
  for (let a = a0 + 6; a < a1; a += 24) for (const c of [c0 - 1, c1 + 1]) { const [x, z] = P(a, c); boxGeo(acc, 'led', 'led', x, z, 0.35, 0.35, 0.3, 0, 2, 2); }
  for (let k = 1; k <= 5; k++) for (const end of [-1, 1]) { const a = end < 0 ? a0 - k * 9 : a1 + k * 9, cm = (c0 + c1) / 2; for (const dc of [-6, -3, 0, 3, 6]) { const [x, z] = P(a, cm + dc); boxGeo(acc, 'neonY', 'neonY', x, z, 0.4, 0.4, 0.4, 0, 2, 2); } }
  // terminal: cuerpo de vidrio largo con techo curvo de acero
  const tA0 = o.term[0], tA1 = o.term[1], tc0 = apron1 + sd * 2, tc1 = tc0 + sd * o.termDepth;
  const tcx = (tA0 + tA1) / 2, tcc = (tc0 + tc1) / 2, tlen = tA1 - tA0, tdep = Math.abs(tc1 - tc0);
  { const [x, z] = P(tcx, tcc); const w = aZ ? tdep : tlen, d = aZ ? tlen : tdep;
    boxGeo(acc, 'nyglass', 'roof', x, z, w, d, 11, 0, 32, 28);
    boxGeo(acc, 'stone', 'stone', x, z, w + 0.6, d + 0.6, 1.2, 0, 8, 8);
    // techo curvo: medio cilindro acostado a lo largo de la terminal
    const g = new THREE.CylinderGeometry(tdep * 0.55, tdep * 0.55, tlen + 4, 32, 1, false, 0, Math.PI);
    g.rotateZ(Math.PI / 2); if (aZ) g.rotateY(Math.PI / 2);
    g.scale(1, 0.28, 1);
    appendGeo(acc, 'steel', g, M4().makeTranslation(x, 11, z));
    addBox(x - w / 2, z - d / 2, x + w / 2, z + d / 2, 16);
    BLDGS.push({ x, z, w, d, h: 11, key: 'glass', label: o.name });
  }
  // letrero en la fachada (lado de la ciudad)
  { const cs = tc1 + sd * 0.4, [x, z] = P(tcx, cs); const rot = aZ ? (sd > 0 ? Math.PI / 2 : -Math.PI / 2) : (sd > 0 ? 0 : Math.PI); textSign(o.name.toUpperCase(), x, 13.5, z, Math.min(60, tlen * 0.7), 4.2, rot, '#0d2a4a', '#ffffff'); }
  // mangas (pasarelas) hacia la plataforma con un avión de pasajeros en cada una
  const n = o.gates;
  for (let k = 0; k < n; k++) {
    const a = tA0 + (k + 0.5) * (tlen / n);
    const cA = tc0, cB = tc0 - sd * 15;
    const [x0, z0] = P(a, cA), [x1, z1] = P(a, cB);
    boxGeo(acc, 'metal', 'darkMetal', (x0 + x1) / 2, (z0 + z1) / 2, aZ ? Math.abs(x1 - x0) : 3, aZ ? 3 : Math.abs(z1 - z0), 3, 4.2, 4, 4);
    cylinder(acc, 'darkMetal', x1, 0, z1, 0.4, 4.2);
    // avión estacionado con la nariz hacia la manga
    const [px, pz] = P(a, cB - sd * 17.5);
    const h = aZ ? (sd > 0 ? Math.PI / 2 : -Math.PI / 2) : (sd > 0 ? 0 : Math.PI);
    parkingSpots.push({ x: px, z: pz, h, spec: k === n - 1 ? 'jet' : 'airliner', island: true });
  }
  // torre de control
  { const [x, z] = P(o.tower[0], o.tower[1]);
    cylinder(acc, 'stone', x, 0, z, 3, 34); cylinder(acc, 'nyglass', x, 34, z, 5, 5); cylinder(acc, 'darkMetal', x, 39, z, 5.6, 0.8);
    cylinder(acc, 'metal', x, 39.8, z, 0.15, 6); boxGeo(acc, 'neonR', 'neonR', x, z, 0.5, 0.5, 0.5, 45.8, 2, 2);
    addCircle(x, z, 3.2, 40); }
  // hangares con techo abovedado
  for (const [ha, hc] of o.hangars) {
    const [x, z] = P(ha, hc), w = 36, d = 30;
    boxGeo(acc, 'metal', 'metal', x, z, aZ ? d : w, aZ ? w : d, 9, 0, 8, 8);
    const g = new THREE.CylinderGeometry(15.5, 15.5, w, 24, 1, false, 0, Math.PI); g.rotateZ(Math.PI / 2); if (aZ) g.rotateY(Math.PI / 2); g.scale(1, 0.4, 1);
    appendGeo(acc, 'metal', g, M4().makeTranslation(x, 9, z));
    addBox(x - (aZ ? d : w) / 2, z - (aZ ? w : d) / 2, x + (aZ ? d : w) / 2, z + (aZ ? w : d) / 2, 15);
    const [sx, sz] = P(ha, hc - sd * (d / 2 + 14));
    parkingSpots.push({ x: sx, z: sz, h: aZ ? (sd > 0 ? -Math.PI / 2 : Math.PI / 2) : (sd > 0 ? Math.PI : 0), spec: o.hangarPlanes.shift() || 'twin', island: true });
  }
  // postes de luz de la plataforma
  for (let a = a0 + 60; a < a1 - 40; a += 60) { const [x, z] = P(a, apron1 - sd * 3); lamps.push({ x, z }); addCircle(x, z, 0.3, 6); }
}

// piezas de edificios estilo Nueva York (las usa la Gran Manzana y también la ciudad principal)
export function nyKit(K) {
  const { acc, boxGeo, building, cylinder, appendGeo, R, rr, rpick } = K;
  const M4 = () => new THREE.Matrix4();
  const bricks = ['brick0', 'brick1', 'brick2'];
  // tanque de agua de madera sobre patas (típico en las azoteas)
  const waterTank = (x, y, z, r = 1.6) => {
    for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) cylinder(acc, 'darkMetal', x + dx * r * 0.6, y, z + dz * r * 0.6, 0.1, 2.2);
    cylinder(acc, 'waterTank', x, y + 2.2, z, r, 3.2);
    appendGeo(acc, 'darkMetal', new THREE.ConeGeometry(r * 1.06, 1.3, 14), M4().makeTranslation(x, y + 6.05, z));
    for (const hy of [2.9, 3.9, 4.9]) cylinder(acc, 'darkMetal', x, y + hy, z, r + 0.03, 0.07);
  };
  // fila de edificios de ladrillo de 5-7 pisos (con cornisa, escaleras de incendios en la textura y tanques de agua)
  const brickRow = (x0, x1, z0, z1, alongX) => {
    const L = alongX ? x1 - x0 : z1 - z0, D = alongX ? z1 - z0 : x1 - x0;
    let t = 0;
    while (t < L - 6) {
      const w = Math.min(L - t, rr(10, 16)), h = rr(16, 26), key = rpick(bricks);
      const cx = alongX ? x0 + t + w / 2 : (x0 + x1) / 2, cz = alongX ? (z0 + z1) / 2 : z0 + t + w / 2;
      const bw = alongX ? w - 0.3 : D, bd = alongX ? D : w - 0.3;
      building(acc, key, cx, cz, bw, bd, h, 'Edificio de apartamentos');
      boxGeo(acc, 'stone', 'stone', cx, cz, bw + 1.0, bd + 1.0, 0.9, h - 0.3, 4, 4); // cornisa
      if (R() < 0.6) waterTank(cx + rr(-bw / 4, bw / 4), h + 0.9, cz + rr(-bd / 4, bd / 4), rr(1.3, 1.8));
      t += w;
    }
  };
  // rascacielos Art Deco escalonado con corona y aguja
  const decoTower = (x, z, w, d, h, label, crown = 'spire') => {
    const key = R() < 0.6 ? 'lime' : 'lime2';
    building(acc, key, x, z, w, d, h * 0.42, label);
    const steps = [[0.82, 0.42, 0.66], [0.64, 0.66, 0.84], [0.46, 0.84, 1]];
    for (const [f, ya, yb] of steps) {
      boxGeo(acc, key, 'roof', x, z, w * f, d * f, h * (yb - ya), h * ya + 0.9);
      boxGeo(acc, 'stone', 'stone', x, z, w * f + 0.8, d * f + 0.8, 0.7, h * yb + 0.6, 4, 4);
      addBox(x - w * f / 2, z - d * f / 2, x + w * f / 2, z + d * f / 2, h * yb);
    }
    const top = h + 1.5, cw = w * 0.46;
    if (crown === 'spire') {
      // corona de acero con escalones de arcos iluminados y aguja
      for (let k = 0; k < 5; k++) {
        const f = 1 - k * 0.17;
        boxGeo(acc, 'steel', 'steel', x, z, cw * f, d * 0.46 * f, 3.2, top + k * 3.2, 4, 4);
        boxGeo(acc, 'neonY', 'neonY', x, z, cw * f + 0.15, d * 0.46 * f + 0.15, 0.22, top + k * 3.2 + 2.9, 2, 2);
      }
      appendGeo(acc, 'steel', new THREE.ConeGeometry(0.9, 26, 8), M4().makeTranslation(x, top + 16 + 13, z));
      boxGeo(acc, 'neonR', 'neonR', x, z, 0.5, 0.5, 0.5, top + 16 + 26, 2, 2);
    } else if (crown === 'antenna') {
      boxGeo(acc, key, 'roof', x, z, cw * 0.6, d * 0.28, 10, top, 32, 28);
      boxGeo(acc, 'led', 'led', x, z, cw * 0.6 + 0.2, d * 0.28 + 0.2, 0.3, top + 9.6, 2, 2);
      cylinder(acc, 'steel', x, top + 10, z, 1.4, 12); cylinder(acc, 'steel', x, top + 22, z, 0.35, 30);
      boxGeo(acc, 'neonR', 'neonR', x, z, 0.6, 0.6, 0.6, top + 52, 2, 2);
      // reflectores de colores en la corona (de noche)
      boxGeo(acc, 'neonC', 'neonC', x, z, cw * 0.6 + 0.3, d * 0.28 + 0.3, 0.25, top + 4, 2, 2);
    } else {
      // pirámide de cobre verde
      appendGeo(acc, 'copper', new THREE.ConeGeometry(cw * 0.75, 14, 4).rotateY(Math.PI / 4), M4().makeTranslation(x, top + 7, z));
      boxGeo(acc, 'neonY', 'neonY', x, z, cw + 0.2, d * 0.46 + 0.2, 0.25, top - 0.2, 2, 2);
    }
  };
  // torre de vidrio moderna (a veces con la parte de arriba biselada)
  const glassTower = (x, z, w, d, h, label) => {
    building(acc, 'nyglass', x, z, w, d, h, label);
    boxGeo(acc, 'led', 'led', x, z, w + 0.4, d + 0.4, 0.3, h - 1.2, 2, 2);
    if (R() < 0.5) { boxGeo(acc, 'nyglass', 'roof', x, z, w * 0.7, d * 0.7, 10, h + 0.9, 32, 28); boxGeo(acc, 'led', 'led', x, z, w * 0.7 + 0.3, d * 0.7 + 0.3, 0.3, h + 10.5, 2, 2); }
    else cylinder(acc, 'steel', x, h + 0.9, z, 0.3, 14);
  };
  return { waterTank, brickRow, decoTower, glassTower };
}

export function buildNY(K) {
  const { acc, flatAcc, flat, boxGeo, building, cylinder, appendGeo, accGet, quad, quadUV, R, rr, rpick, lamps, noTree, parkingSpots, T, MATS } = K;
  const scene = K.group || G.scene;
  PARENT = scene;
  const M4 = () => new THREE.Matrix4();
  const unitBox = new THREE.BoxGeometry(1, 1, 1), rodG = new THREE.CylinderGeometry(1, 1, 1, 6, 1, true);
  const _a = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1), Y = new THREE.Vector3(0, 1, 0);
  const beam = (key, ax, ay, az, bx, by, bz, w, h) => {
    const d = new THREE.Vector3(bx - ax, by - ay, bz - az), L = d.length(); d.normalize();
    _q.setFromUnitVectors(Z, d); _a.set((ax + bx) / 2, (ay + by) / 2, (az + bz) / 2);
    appendGeo(acc, key, unitBox, M4().compose(_a, _q, _s.set(w, h, L)));
  };
  const rod = (key, ax, ay, az, bx, by, bz, r) => {
    const d = new THREE.Vector3(bx - ax, by - ay, bz - az), L = d.length(); d.normalize();
    _q.setFromUnitVectors(Y, d); _a.set((ax + bx) / 2, (ay + by) / 2, (az + bz) / 2);
    appendGeo(acc, key, rodG, M4().compose(_a, _q, _s.set(r, L, r)));
  };
  const disk = (key, x, y, z, r, seg = 24) => appendGeo(acc, key, new THREE.CircleGeometry(r, seg).rotateX(-Math.PI / 2), M4().makeTranslation(x, y, z));
  const landBox = (x0, x1, z0, z1) => {
    const W = x1 - x0, D = z1 - z0;
    const top = K.landTop.clone(); top.map = K.landTop.map.clone(); top.map.repeat.set(W / 8, D / 8); top.map.needsUpdate = true;
    top.onBeforeCompile = K.landTop.onBeforeCompile; top.customProgramCacheKey = K.landTop.customProgramCacheKey;
    const land = new THREE.Mesh(new THREE.BoxGeometry(W, 6, D), [K.rock, K.rock, top, K.rock, K.rock, K.rock]);
    land.position.set((x0 + x1) / 2, -3, (z0 + z1) / 2); land.receiveShadow = true; scene.add(land); G.buildingMeshes.push(land);
  };

  // ---------- terreno y malecón de piedra con baranda de hierro ----------
  landBox(NY.x0, NY.x1, NY.z0, NY.z1);
  const rail = (x0, z0, x1, z1) => {
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = Math.max(0.5, Math.abs(x1 - x0)), d = Math.max(0.5, Math.abs(z1 - z0));
    boxGeo(acc, 'stone', 'stone', cx, cz, w, d, 0.6, 0, 8, 8);
    boxGeo(acc, 'darkMetal', 'darkMetal', cx, cz, Math.max(0.08, w === 0.5 ? 0.08 : w), Math.max(0.08, d === 0.5 ? 0.08 : d), 0.08, 1.15, 4, 4);
  };
  rail(NY.x0 + 0.5, NY.z0 + 0.5, NY.x1 - 0.5, NY.z0 + 0.5);
  rail(NY.x0 + 0.5, NY.z1 - 0.5, NY.x1 - 0.5, NY.z1 - 0.5);
  rail(NY.x0 + 0.5, NY.z0 + 0.5, NY.x0 + 0.5, NY.z1 - 0.5);
  rail(NY.x1 - 0.5, NY.z0 + 0.5, NY.x1 - 0.5, NYBR.z - 11);
  rail(NY.x1 - 0.5, NYBR.z + 11, NY.x1 - 0.5, NY.z1 - 0.5);

  // ---------- calles ----------
  const road = (x0, z0, x1, z1, alongZ) => {
    const a = accGet(flatAcc, 'road');
    if (alongZ) quadUV(a, [x0, 0.05, z1], [x1, 0.05, z1], [x1, 0.05, z0], [x0, 0.05, z0], [0, 1, 0], [[0, z1 / 32], [1, z1 / 32], [1, z0 / 32], [0, z0 / 32]]);
    else quadUV(a, [x0, 0.05, z1], [x1, 0.05, z1], [x1, 0.05, z0], [x0, 0.05, z0], [0, 1, 0], [[0, x0 / 32], [0, x1 / 32], [1, x1 / 32], [1, x0 / 32]]);
  };
  const XL = NX[NX.length - 1], ZL = NZ[NZ.length - 1];
  for (const x of NX) road(x - RH, NZ[0] - RH, x + RH, ZL + RH, true);
  for (const z of NZ) road(NX[0] - RH, z - RH, XL + RH, z + RH, false);
  road(XL + RH, NYBR.z - RH, NYBR.x0, NYBR.z + RH, false);
  road(NYBR.x1, NYBR.z - RH, MX[0] - RH, NYBR.z + RH, false); // en Miami, hasta su primera avenida
  for (const x of NX) for (const z of NZ) quad(accGet(flatAcc, 'inter'), [x - RH, 0.08, z + RH], [x + RH, 0.08, z + RH], [x + RH, 0.08, z - RH], [x - RH, 0.08, z - RH], [0, 1, 0], 0, 0, 1, 1);
  quad(accGet(flatAcc, 'inter'), [MX[0] - RH, 0.08, NYBR.z + RH], [MX[0] + RH, 0.08, NYBR.z + RH], [MX[0] + RH, 0.08, NYBR.z - RH], [MX[0] - RH, 0.08, NYBR.z - RH], [0, 1, 0], 0, 0, 1, 1);

  // ---------- puente colgante: dos torres de piedra con arcos góticos, cables parabólicos y tirantes ----------
  {
    const N = 30, xA = NYBR.x0, xB = NYBR.x1, zc = NYBR.z, ra = accGet(acc, 'road');
    for (let i = 0; i < N; i++) {
      const xa = xA + (xB - xA) * (i / N), xb = xA + (xB - xA) * ((i + 1) / N), ha = nyBridgeH(xa), hb = nyBridgeH(xb);
      beam('stone', xa, ha - 0.7, zc, xb, hb - 0.7, zc, 21, 1.4);
      quadUV(ra, [xa, ha + 0.07, zc + RH], [xb, hb + 0.07, zc + RH], [xb, hb + 0.07, zc - RH], [xa, ha + 0.07, zc - RH], [0, 1, 0], [[0, xa / 32], [0, xb / 32], [1, xb / 32], [1, xa / 32]]);
      for (const s of [-1, 1]) {
        beam('sidewalk', xa, ha + 0.18, zc + s * 9.2, xb, hb + 0.18, zc + s * 9.2, 2.4, 0.3);
        beam('darkMetal', xa, ha + 1.1, zc + s * 10.3, xb, hb + 1.1, zc + s * 10.3, 0.1, 0.1);
      }
    }
    const towers = [xA + (xB - xA) * 0.22, xA + (xB - xA) * 0.78];
    for (const tx of towers) {
      const hb = nyBridgeH(tx);
      for (const s of [-1, 1]) boxGeo(acc, 'stone', 'stone', tx, zc + s * 12.4, 6, 4.6, 58, -6, 8, 8);
      boxGeo(acc, 'stone', 'stone', tx, zc, 6, 20.2, 6, 36, 8, 8); // dintel entre las patas (los arcos quedan debajo)
      boxGeo(acc, 'stone', 'stone', tx, zc, 6.6, 30, 1.4, 44, 8, 8);
      boxGeo(acc, 'stone', 'stone', tx, zc, 7, 30.6, 1.2, 50.8, 8, 8);
      for (const s of [-1, 1]) appendGeo(acc, 'stone', new THREE.ConeGeometry(2.4, 3.5, 4).rotateY(Math.PI / 4), M4().makeTranslation(tx, 53.75, zc + s * 12.4));
      // arcos góticos (marco oscuro dentro de cada pata hacia la calle)
      for (const s of [-1, 1]) boxGeo(acc, 'darkMetal', 'darkMetal', tx, zc + s * 10.05, 3.2, 0.1, 20, 14, 2, 2);
      addBox(tx - 3, zc - 14.7, tx + 3, zc - 10.1, 60); addBox(tx - 3, zc + 10.1, tx + 3, zc + 14.7, 60);
      for (const s of [-1, 1]) lamps.push({ x: tx + 4, z: zc + s * 10.1, y: hb });
    }
    // cables principales: catenaria entre torres y anclajes en tierra
    const top = 50.5, sag = 14;
    const cableY = (x) => {
      const [t0, t1] = towers;
      if (x < t0) return top - (t0 - x) / (t0 - (xA - 6)) * (top - 2);
      if (x > t1) return top - (x - t1) / ((xB + 6) - t1) * (top - 2);
      const u = (x - t0) / (t1 - t0); return top - sag * 4 * u * (1 - u) - sag * 0.6;
    };
    for (const s of [-1, 1]) {
      const zz = zc + s * 10.6; let px = xA - 6, py = 2;
      for (let x = xA - 6 + 3; x <= xB + 6; x += 3) { const y = cableY(x); rod('cable', px, py, zz, x, y, zz, 0.28); px = x; py = y; }
      for (let x = xA + 3; x < xB - 2; x += 4.5) { const y = cableY(x), d = nyBridgeH(x) + 1.2; if (y > d + 0.5) rod('cable', x, d, zz, x, y, zz, 0.05); }
      // tirantes diagonales desde las torres (como en los puentes antiguos)
      for (const tx of towers) for (let k = 1; k <= 7; k++) for (const dir of [-1, 1]) {
        const xx = tx + dir * k * 4.2; if (xx < xA || xx > xB) continue;
        rod('cable', tx, 40 - k * 1.2, zz, xx, nyBridgeH(xx) + 1.2, zz, 0.035);
      }
    }
    textSign('GRAN MANZANA', XL + 14, 6.5, NYBR.z + 12.4, 13, 2.6, 0, '#0b2a5b', '#ffffff');
    boxGeo(acc, 'stone', 'stone', XL + 14, NYBR.z + 12.2, 14, 0.4, 0.5, 3.7, 8, 8);
    for (const s of [-1, 1]) boxGeo(acc, 'stone', 'stone', XL + 14 + s * 6.5, NYBR.z + 12.2, 0.5, 0.5, 8, 0, 4, 4);
  }

  // ---------- manzanas ----------
  const XB = [NX[0], ...NX.slice(1), NY.x1], ZB = [NY.z0, ...NZ, NY.z1];
  const isRx = (v) => NX.includes(v), isRz = (v) => NZ.includes(v);
  const bricks = ['brick0', 'brick1', 'brick2'];
  const { waterTank, brickRow, decoTower, glassTower } = nyKit(K);
  let screenK = 0;
  for (let i = 0; i < XB.length - 1; i++) for (let j = 0; j < ZB.length - 1; j++) {
    const xa = XB[i], xb = XB[i + 1], za = ZB[j], zb = ZB[j + 1];
    const x0 = xa + (isRx(xa) ? RH : 2), x1 = xb - (isRx(xb) ? RH : 2);
    const z0 = za + (isRz(za) ? RH : 2), z1 = zb - (isRz(zb) ? RH : 2);
    if (x1 - x0 < 4 || z1 - z0 < 4) continue;
    // franjas junto al agua: paseo con árboles y bancos
    if (j === 0 || j === ZB.length - 2 || i === XB.length - 2) {
      flat(flatAcc, 'pavers', x0, z0, x1, z1, 0.08, 6); noTree.push([x0, z0, x1, z1]);
      const alongX = x1 - x0 > z1 - z0;
      for (let t = (alongX ? x0 : z0) + 6; t < (alongX ? x1 : z1) - 4; t += 11) {
        const px = alongX ? t : (x0 + x1) / 2, pz = alongX ? (z0 + z1) / 2 : t;
        if (Math.abs(pz - NYBR.z) < 14 && !alongX) continue;
        K.trees.push({ x: px, z: pz, s: rr(0.9, 1.15), r: R() * 6.28 }); addCircle(px, pz, 0.4, 6);
        if (R() < 0.5) { const bx = alongX ? px + 5 : px, bz = alongX ? pz : pz + 5; K.benches.push([bx, bz, alongX ? (j === 0 ? Math.PI : 0) : -Math.PI / 2]); addCircle(bx, bz, 0.5, 1); }
      }
      continue;
    }
    flat(flatAcc, 'sidewalk', x0, z0, x1, z1, 0.06, 4);
    const ix0 = x0 + 4, ix1 = x1 - 4, iz0 = z0 + 4, iz1 = z1 - 4, bcx = (ix0 + ix1) / 2, bcz = (iz0 + iz1) / 2, BW = ix1 - ix0, BD = iz1 - iz0;
    const bi = i, bj = j - 1; // índices de manzana dentro de la cuadrícula
    // parque central: 2 x 2 manzanas con césped, árboles, senderos y un lago
    if (bi >= 1 && bi <= 2 && bj >= 1 && bj <= 2) {
      flat(flatAcc, 'lawn', ix0 - 2, iz0 - 2, ix1 + 2, iz1 + 2, 0.09, 8);
      boxGeo(acc, 'stone', 'stone', bcx, iz0 - 2.4, BW + 4.8, 0.6, 0.8, 0, 8, 8); boxGeo(acc, 'stone', 'stone', bcx, iz1 + 2.4, BW + 4.8, 0.6, 0.8, 0, 8, 8);
      boxGeo(acc, 'stone', 'stone', ix0 - 2.4, bcz, 0.6, BD + 4.8, 0.8, 0, 8, 8); boxGeo(acc, 'stone', 'stone', ix1 + 2.4, bcz, 0.6, BD + 4.8, 0.8, 0, 8, 8);
      if (bi === 1 && bj === 1) {
        // lago con orilla de piedra y una fuente
        const lr = Math.min(BW, BD) * 0.36;
        appendGeo(acc, 'pool', new THREE.CircleGeometry(lr, 32).rotateX(-Math.PI / 2).scale(1.35, 1, 1), M4().makeTranslation(bcx, 0.12, bcz));
        appendGeo(acc, 'stone', new THREE.RingGeometry(lr, lr + 1.2, 32).rotateX(-Math.PI / 2).scale(1.35, 1, 1), M4().makeTranslation(bcx, 0.14, bcz));
        cylinder(acc, 'stone', bcx, 0, bcz, 1.6, 1.2); cylinder(acc, 'stone', bcx, 1.2, bcz, 0.4, 2.4);
        for (let a = 0; a < 6.28; a += 0.5) noTree.push([bcx + Math.cos(a) * lr * 1.35 - lr * 0.4, bcz + Math.sin(a) * lr - lr * 0.4, bcx + Math.cos(a) * lr * 1.35 + lr * 0.4, bcz + Math.sin(a) * lr + lr * 0.4]);
        noTree.push([bcx - lr * 1.4, bcz - lr, bcx + lr * 1.4, bcz + lr]);
      } else if (bi === 2 && bj === 2) {
        // glorieta y kiosco
        cylinder(acc, 'white', bcx, 0, bcz, 6, 0.5);
        for (let a = 0; a < 8; a++) cylinder(acc, 'white', bcx + Math.cos(a * 0.785) * 5.3, 0.5, bcz + Math.sin(a * 0.785) * 5.3, 0.22, 3.6);
        appendGeo(acc, 'copper', new THREE.ConeGeometry(6.8, 3, 8), M4().makeTranslation(bcx, 5.6, bcz));
        addCircle(bcx, bcz, 6, 4); noTree.push([bcx - 9, bcz - 9, bcx + 9, bcz + 9]);
      }
      // senderos en cruz
      flat(flatAcc, 'pavers', bcx - 1.6, iz0 - 2, bcx + 1.6, iz1 + 2, 0.1, 6); flat(flatAcc, 'pavers', ix0 - 2, bcz - 1.6, ix1 + 2, bcz + 1.6, 0.1, 6);
      noTree.push([bcx - 3, iz0 - 3, bcx + 3, iz1 + 3], [ix0 - 3, bcz - 3, ix1 + 3, bcz + 3]);
      for (let k = 0; k < 26; k++) {
        const tx = rr(ix0 + 2, ix1 - 2), tz = rr(iz0 + 2, iz1 - 2);
        if (noTree.some((r) => tx > r[0] && tx < r[2] && tz > r[1] && tz < r[3])) continue;
        K.trees.push({ x: tx, z: tz, s: rr(0.95, 1.45), r: R() * 6.28 }); addCircle(tx, tz, 0.4, 6);
      }
      for (let t = ix0 + 6; t < ix1 - 4; t += 14) { K.benches.push([t, bcz + 3, Math.PI]); addCircle(t, bcz + 3, 0.5, 1); }
      lamps.push({ x: bcx + 3, z: bcz + 8 }, { x: bcx - 3, z: bcz - 8 });
      continue;
    }
    flat(flatAcc, 'pavers', ix0, iz0, ix1, iz1, 0.08, 6); noTree.push([ix0, iz0, ix1, iz1]);
    if (bi === 0 && bj === 3) {
      // plaza de las pantallas: edificios medianos cubiertos de pantallas gigantes de colores
      for (const [ox, oz, w, d, h] of [[-1, -1, BW * 0.45, BD * 0.45, 34], [1, -1, BW * 0.45, BD * 0.45, 42], [-1, 1, BW * 0.45, BD * 0.45, 46], [1, 1, BW * 0.45, BD * 0.45, 30]]) {
        const x = bcx + ox * (BW / 2 - w / 2), z = bcz + oz * (BD / 2 - d / 2);
        building(acc, rpick(['brick2', 'lime2', 'nyglass']), x, z, w, d, h, 'Teatro y oficinas');
        const fx = x + ox * (w / 2 + 0.15), fz = z + oz * (d / 2 + 0.15);
        for (let k = 0; k < 2; k++) {
          screen(ADS[screenK++ % ADS.length], fx + ox * 0.05, 10 + k * 11, z, d * 0.8, 9, ox > 0 ? Math.PI / 2 : -Math.PI / 2);
          screen(ADS[screenK++ % ADS.length], x, 9 + k * 12, fz + oz * 0.05, w * 0.85, 9.5, oz > 0 ? 0 : Math.PI);
        }
        boxGeo(acc, 'neonC', 'neonC', x, z, w + 0.4, d + 0.4, 0.3, 6.5, 2, 2);
        boxGeo(acc, 'neonP', 'neonP', x, z, w + 0.4, d + 0.4, 0.3, 31, 2, 2);
      }
      continue;
    }
    if (bj === 0) {
      // norte: filas de ladrillo a ambos lados de la manzana (patio en el medio)
      brickRow(ix0, ix1, iz0, iz0 + BD * 0.42, true);
      brickRow(ix0, ix1, iz1 - BD * 0.42, iz1, true);
      continue;
    }
    if (bj === 5 || (bj === 4 && bi === 3)) {
      // sur (distrito financiero): torres de vidrio altas
      const w1 = Math.min(BW * 0.48, 26), d1 = Math.min(BD - 2, 30);
      glassTower(bcx - BW / 4, bcz, w1, d1, rr(90, 130), 'Torre de oficinas');
      glassTower(bcx + BW / 4, bcz, w1 * 0.9, d1 * 0.9, rr(60, 100), 'Torre de oficinas');
      continue;
    }
    if (bj === 3 && bi === 2) { decoTower(bcx, bcz, Math.min(BW, 40), Math.min(BD, 34), 175, 'Torre Aurora', 'antenna'); continue; }
    if (bj === 3 && bi === 1) { decoTower(bcx, bcz, Math.min(BW, 36), Math.min(BD, 32), 150, 'Edificio Cromo', 'spire'); continue; }
    if (bj === 4 || bj === 3) {
      // midtown: un rascacielos Art Deco y edificios de ladrillo
      decoTower(bcx - BW / 4, bcz, BW * 0.44, Math.min(BD - 2, 30), rr(85, 120), 'Torre de oficinas', R() < 0.5 ? 'pyramid' : 'spire');
      brickRow(bcx + 2, ix1, iz0, iz1, true);
      continue;
    }
    // resto: ladrillo con algún edificio de piedra
    if (R() < 0.5) { brickRow(ix0, ix1, iz0, iz0 + BD * 0.45, true); building(acc, 'lime2', bcx, iz1 - BD * 0.27, BW, BD * 0.5, rr(30, 50), 'Edificio de apartamentos'); }
    else { brickRow(ix0, ix1, iz0, iz1, true); }
  }

  // ---------- calles: faroles, semáforos, entradas del metro, carritos ----------
  const nearCross = (t, list, m) => list.some((c) => Math.abs(t - c) < m);
  for (const x of NX) for (let t = NZ[0]; t <= ZL; t += 30) { if (nearCross(t, NZ, 14)) continue; lamps.push({ x: x - 9.3, z: t }, { x: x + 9.3, z: t }); addCircle(x - 9.3, t, 0.25, 6); addCircle(x + 9.3, t, 0.25, 6); }
  for (const z of NZ) for (let t = NX[0]; t <= XL; t += 30) { if (nearCross(t, NX, 14)) continue; lamps.push({ x: t, z: z - 9.3 }, { x: t, z: z + 9.3 }); addCircle(t, z - 9.3, 0.25, 6); addCircle(t, z + 9.3, 0.25, 6); }
  for (const x of NX) for (const z of NZ) {
    K.tls.z.push([x + 9.6, z + 9.6], [x - 9.6, z - 9.6]); K.tls.x.push([x - 9.6, z + 9.6], [x + 9.6, z - 9.6]);
    for (const [a, b] of [[x + 9.6, z + 9.6], [x - 9.6, z - 9.6], [x - 9.6, z + 9.6], [x + 9.6, z - 9.6]]) addCircle(a, b, 0.2, 5);
  }
  // entradas del metro: baranda de hierro y dos faroles verdes
  for (const [x, z] of [[NX[1] + 12, NZ[1] - 11], [NX[3] - 12, NZ[4] + 11], [NX[0] + 12, NZ[5] - 11], [NX[2] + 12, NZ[3] + 11]]) {
    boxGeo(acc, 'darkMetal', 'darkMetal', x, z, 4.2, 0.1, 1.0, 0, 4, 4); boxGeo(acc, 'darkMetal', 'darkMetal', x - 2.1, z + 1.6, 0.1, 3.2, 1.0, 0, 4, 4); boxGeo(acc, 'darkMetal', 'darkMetal', x + 2.1, z + 1.6, 0.1, 3.2, 1.0, 0, 4, 4);
    flat(acc, 'asphalt', x - 2, z + 0.1, x + 2, z + 3.2, 0.11, 4);
    for (const s of [-1, 1]) { cylinder(acc, 'darkMetal', x + s * 2.1, 0, z, 0.08, 2.6); appendGeo(acc, 'neonG', new THREE.SphereGeometry(0.28, 10, 8), M4().makeTranslation(x + s * 2.1, 2.85, z)); }
    addBox(x - 2.2, z, x + 2.2, z + 3.3, 1);
  }
  // letreros de calle verdes
  ['AV. PRIMERA', 'AV. SEGUNDA', 'AV. TERCERA', 'AV. CUARTA', 'AV. DEL RÍO'].forEach((n, k) => textSign(n, NX[k] + 9.8, 4.2, NZ[3] + 12, 4, 0.9, -Math.PI / 2, '#0b6b3a', '#ffffff'));
  textSign('CALLE 42', NX[1] - 12, 4.2, NZ[3] + 9.8, 4, 0.9, 0, '#0b6b3a', '#ffffff');
  // carritos de comida (perros calientes) con sombrilla
  for (const [x, z] of [[NX[1] + 11, NZ[2] + 16], [NX[2] - 11, NZ[4] - 16], [NX[3] + 11, NZ[1] + 18]]) {
    boxGeo(acc, 'metal', 'metal', x, z, 1.2, 2.2, 1.1, 0.25, 4, 4); cylinder(acc, 'darkMetal', x, 1.35, z, 0.05, 1.6);
    appendGeo(acc, 'neonY', new THREE.ConeGeometry(1.5, 0.6, 10), M4().makeTranslation(x, 3.1, z));
    addBox(x - 0.7, z - 1.2, x + 0.7, z + 1.2, 1.5);
  }
  // carros estacionados (muchos taxis)
  for (const z of [NZ[1] + 15, NZ[2] + 20, NZ[4] + 18]) for (const x of [NX[0] + 6.2, NX[3] - 6.2]) if (R() < 0.8) parkingSpots.push({ x, z, h: x < NX[1] ? 0 : Math.PI, spec: R() < 0.6 ? 'taxi' : rpick(['sedan', 'rango', 'claseg', 'porsa']) });

  // ---------- aeropuerto de la Gran Manzana (al oeste, pista norte-sur) ----------
  flat(flatAcc, 'lawn', NY.x0 + 2, NY.z0 + 2, NX[0] - RH - 1, NY.z1 - 2, 0.02, 8);
  airport(K, { name: 'Aeropuerto Gran Manzana', runway: NY_RUNWAY, alongZ: true, side: 1, apron: 52, term: [-1075, -905], termDepth: 22, gates: 4,
    tower: [-1130, -520], hangars: [[-860, -527]], hangarPlanes: ['twin'] });

  // ---------- aeropuerto de Miami (al norte de la ciudad, pista este-oeste) ----------
  landBox(MIA_AIR.x0, MIA_AIR.x1, MIA_AIR.z0, MIA_AIR.z1);
  flat(flatAcc, 'lawn', MIA_AIR.x0 + 1, MIA_AIR.z0 + 1, MIA_AIR.x1 - 1, MIA_AIR.z1, 0.02, 8);
  for (const [x0, x1] of [[MIA_AIR.x0, MIA_AIR.x1]]) boxGeo(acc, 'white', 'white', (x0 + x1) / 2, MIA_AIR.z0 + 0.6, x1 - x0, 0.5, 0.95, 0, 8, 8);
  boxGeo(acc, 'white', 'white', MIA_AIR.x0 + 0.6, (MIA_AIR.z0 + MIA_AIR.z1) / 2, 0.5, MIA_AIR.z1 - MIA_AIR.z0, 0.95, 0, 8, 8);
  // calle desde la avenida de Miami (x = 150) hasta la terminal
  road(MX[1] - RH, MIA_AIR.z1 - 6, MX[1] + RH, MZ[0] - RH, true);
  airport(K, { name: 'Aeropuerto Internacional de Miami', runway: MIA_RUNWAY, alongZ: false, side: 1, apron: 46, term: [60, 260], termDepth: 20, gates: 3,
    tower: [330, -1160], hangars: [[380, -1166]], hangarPlanes: ['acro'] });
}

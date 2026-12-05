// Miami (pequeña): al norte de Punta Cana, cruzando la bahía por un puente atirantado blanco.
// Torres de vidrio verde-azulado con balcones blancos y coronas de luz (Brickell), hoteles Art Deco
// color pastel con neón (Ocean Drive), paseo con palmas y playa con casetas de salvavidas de colores.
// Casi todos los edificios tienen puerta (pockets.js pone las puertas a los que van en BLDGS).
import * as THREE from 'three';
import { G } from './state.js';
import { MIAMI, MX, MZ, BRIDGE, RH, bridgeH, groundHeight, neonMats, BLDGS } from './world.js';
import { addBox, addCircle } from './collision.js';



function neonTex(lines, opts = {}) {
  const w = opts.w || 512, h = opts.h || 128, vertical = !!opts.vertical;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d');
  x.fillStyle = opts.bg || 'rgba(10,8,20,0.92)'; x.fillRect(0, 0, w, h);
  if (opts.frame) { x.strokeStyle = opts.frame; x.lineWidth = 6; x.shadowColor = opts.frame; x.shadowBlur = 14; x.strokeRect(8, 8, w - 16, h - 16); }
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = opts.color || '#ff4fc0';
  x.shadowColor = opts.color || '#ff4fc0'; x.shadowBlur = 18;
  const font = opts.font || 'bold 80px "Brush Script MT", "Segoe Script", cursive';
  if (vertical) {
    const chars = lines.split('');
    const step = (h - 20) / chars.length;
    x.font = `bold ${Math.min(w * 0.8, step * 0.95) | 0}px Impact, Arial Black, sans-serif`;
    chars.forEach((ch, i) => { x.fillText(ch, w / 2, 10 + step * (i + 0.5)); x.fillText(ch, w / 2, 10 + step * (i + 0.5)); });
  } else {
    x.font = font;
    let sz = parseInt(font.match(/(\d+)px/)[1], 10);
    while (x.measureText(lines).width > w - 30 && sz > 18) { sz -= 4; x.font = font.replace(/\d+px/, sz + 'px'); }
    x.fillText(lines, w / 2, h / 2 + 4); x.fillText(lines, w / 2, h / 2 + 4);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}
let SIGN_PARENT = null;
function neonSign(text, px, py, pz, w, h, rotY, opts = {}) {
  const tex = neonTex(text, opts);
  const m = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.8, roughness: 0.5, side: opts.double ? THREE.DoubleSide : THREE.FrontSide });
  neonMats.push(m);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
  mesh.position.set(px, py, pz); mesh.rotation.y = rotY; (SIGN_PARENT || G.scene).add(mesh);
  return mesh;
}

export function buildMiami(K) {
  const { acc, flatAcc, flat, boxGeo, building, addPalm, cylinder, appendGeo, accGet, quad, quadUV, pool, parkingLot, R, rr, rpick, lamps, umbrellas, noTree, parkingSpots, T, MATS } = K;
  const scene = K.group || G.scene, BR = BRIDGE.x;
  SIGN_PARENT = scene;
  const M4 = () => new THREE.Matrix4();
  const unitBox = new THREE.BoxGeometry(1, 1, 1), rodG = new THREE.CylinderGeometry(1, 1, 1, 6, 1, true);
  const _a = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1), Y = new THREE.Vector3(0, 1, 0);
  // viga entre dos puntos (caja) y cable (cilindro fino)
  const beam = (key, ax, ay, az, bx, by, bz, w, h, a = acc) => {
    const d = new THREE.Vector3(bx - ax, by - ay, bz - az), L = d.length(); d.normalize();
    _q.setFromUnitVectors(Z, d); _a.set((ax + bx) / 2, (ay + by) / 2, (az + bz) / 2);
    appendGeo(a, key, unitBox, M4().compose(_a, _q, _s.set(w, h, L)));
  };
  const rod = (key, ax, ay, az, bx, by, bz, r) => {
    const d = new THREE.Vector3(bx - ax, by - ay, bz - az), L = d.length(); d.normalize();
    _q.setFromUnitVectors(Y, d); _a.set((ax + bx) / 2, (ay + by) / 2, (az + bz) / 2);
    appendGeo(acc, key, rodG, M4().compose(_a, _q, _s.set(r, L, r)));
  };
  // cilindro con UV a escala (las ventanas no se estiran)
  const tube = (key, x, y0, z, r, h, seg = 28, open = true) => {
    const g = new THREE.CylinderGeometry(r, r, h, seg, 1, open);
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (2 * Math.PI * r) / 32, (uv.getY(i) * h + y0) / 28);
    appendGeo(acc, key, g, M4().makeTranslation(x, y0 + h / 2, z));
  };
  const disk = (key, x, y, z, r, seg = 28) => appendGeo(acc, key, new THREE.CircleGeometry(r, seg).rotateX(-Math.PI / 2), M4().makeTranslation(x, y, z));

  // ---------- terreno ----------
  const W = MIAMI.x1 - MIAMI.x0, D = MIAMI.z1 - MIAMI.z0, cx = (MIAMI.x0 + MIAMI.x1) / 2, cz = (MIAMI.z0 + MIAMI.z1) / 2;
  const top = K.landTop.clone(); top.map = K.landTop.map.clone(); top.map.repeat.set(W / 8, D / 8); top.map.needsUpdate = true;
  top.onBeforeCompile = K.landTop.onBeforeCompile; top.customProgramCacheKey = K.landTop.customProgramCacheKey;
  const land = new THREE.Mesh(new THREE.BoxGeometry(W, 6, D), [K.rock, K.rock, top, K.rock, K.rock, K.rock]);
  land.position.set(cx, -3, cz); land.receiveShadow = true; scene.add(land); G.buildingMeshes.push(land);
  // muro del malecón (bahía) con baranda blanca
  for (const [x0, x1] of [[MIAMI.x0, BR - 11], [BR + 11, 440]]) {
    boxGeo(acc, 'white', 'white', (x0 + x1) / 2, MIAMI.z1 - 0.6, x1 - x0, 0.5, 0.95, 0, 8, 8);
    boxGeo(acc, 'cable', 'cable', (x0 + x1) / 2, MIAMI.z1 - 0.6, x1 - x0, 0.14, 0.1, 1.05, 8, 8);
  }
  for (const [z0, z1] of [[MIAMI.z0, MIAMI.z1]]) {
    // muro oeste con un hueco para el puente de la Gran Manzana (z = -985)
    boxGeo(acc, 'white', 'white', MIAMI.x0 + 0.6, (z0 + -996) / 2, 0.5, -996 - z0, 0.95, 0, 8, 8);
    boxGeo(acc, 'white', 'white', MIAMI.x0 + 0.6, (-974 + z1) / 2, 0.5, z1 + 974, 0.95, 0, 8, 8);
    // muro norte con un hueco para la calle al aeropuerto (x = 150)
    boxGeo(acc, 'white', 'white', (MIAMI.x0 + 139) / 2, MIAMI.z0 + 0.6, 139 - MIAMI.x0, 0.5, 0.95, 0, 8, 8);
    boxGeo(acc, 'white', 'white', (161 + 430) / 2, MIAMI.z0 + 0.6, 430 - 161, 0.5, 0.95, 0, 8, 8);
  }
  // arena de Miami Beach (se une con la playa de Punta Cana)
  const sg = new THREE.PlaneGeometry(130, 350, 26, 8).rotateX(-Math.PI / 2); sg.translate(505, 0, -975);
  const sp = sg.attributes.position, cols = [];
  for (let i = 0; i < sp.count; i++) { const x = sp.getX(i), z = sp.getZ(i); sp.setY(i, groundHeight(Math.max(440.01, x), z)); const wet = Math.min(1, Math.max(0, (x - 470) / 30)); cols.push(1 - wet * 0.35, 1 - wet * 0.35, 1 - wet * 0.3); }
  sg.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); sg.computeVertexNormals();
  const smap = T.sand.clone(); smap.repeat.set(130 / 8, 350 / 8); smap.needsUpdate = true;
  const sm = K.sandMat.clone(); sm.map = smap;
  const sand = new THREE.Mesh(sg, sm); sand.receiveShadow = true; scene.add(sand); G.buildingMeshes.push(sand);

  // ---------- calles ----------
  const road = (x0, z0, x1, z1, alongZ) => {
    const a = accGet(flatAcc, 'road');
    if (alongZ) quadUV(a, [x0, 0.05, z1], [x1, 0.05, z1], [x1, 0.05, z0], [x0, 0.05, z0], [0, 1, 0], [[0, z1 / 32], [1, z1 / 32], [1, z0 / 32], [0, z0 / 32]]);
    else quadUV(a, [x0, 0.05, z1], [x1, 0.05, z1], [x1, 0.05, z0], [x0, 0.05, z0], [0, 1, 0], [[0, x0 / 32], [0, x1 / 32], [1, x1 / 32], [1, x0 / 32]]);
  };
  for (const x of MX) road(x - RH, MZ[0] - RH, x + RH, MZ[2] + RH, true);
  for (const z of MZ) road(MX[0] - RH, z - RH, MX[3] + RH, z + RH, false);
  road(BR - RH, MZ[2] + RH, BR + RH, BRIDGE.z0, true);
  for (const x of MX) for (const z of MZ) quad(accGet(flatAcc, 'inter'), [x - RH, 0.08, z + RH], [x + RH, 0.08, z + RH], [x + RH, 0.08, z - RH], [x - RH, 0.08, z - RH], [0, 1, 0], 0, 0, 1, 1);

  // ---------- puente atirantado ----------
  const N = 28, zA = BRIDGE.z1, zB = BRIDGE.z0;
  const ra = accGet(acc, 'road');
  for (let i = 0; i < N; i++) {
    const za = zA + (zB - zA) * (i / N), zb = zA + (zB - zA) * ((i + 1) / N);
    const ha = bridgeH(za), hb = bridgeH(zb);
    beam('white', BR, ha - 0.62, za, BR, hb - 0.62, zb, 21, 1.3);
    // asfalto del tablero
    quadUV(ra, [BR - RH, ha + 0.07, za], [BR + RH, ha + 0.07, za], [BR + RH, hb + 0.07, zb], [BR - RH, hb + 0.07, zb], [0, 1, 0], [[0, za / 32], [1, za / 32], [1, zb / 32], [0, zb / 32]]);
    for (const s of [-1, 1]) {
      beam('sidewalk', BR + s * 9.2, ha + 0.18, za, BR + s * 9.2, hb + 0.18, zb, 2.4, 0.3);
      beam('cable', BR + s * 10.3, ha + 1.15, za, BR + s * 10.3, hb + 1.15, zb, 0.12, 0.12);
      beam('cable', BR + s * 10.3, ha + 0.7, za, BR + s * 10.3, hb + 0.7, zb, 0.06, 0.06);
      rod('cable', BR + s * 10.3, ha + 0.3, za, BR + s * 10.3, ha + 1.2, za, 0.05);
    }
  }
  // pilares en el agua
  for (let z = zA - 16; z > zB + 8; z -= 22) { const h = bridgeH(z); for (const s of [-1, 1]) cylinder(acc, 'white', BR + s * 6, -6, z, 1.1, h - 1.2 + 6); boxGeo(acc, 'white', 'white', BR, z, 14, 2, 1, h - 2.2, 8, 8); }
  // pilón en Y invertida con abanico de cables
  const zp = (zA + zB) / 2, hp = bridgeH(zp);
  for (const s of [-1, 1]) beam('white', BR + s * 17, -4, zp, BR, 46, zp, 2.4, 3.2);
  beam('white', BR - 15, hp - 2, zp, BR + 15, hp - 2, zp, 1.6, 1.8);
  beam('white', BR, 45, zp, BR, 78, zp, 2.6, 3.4);
  // tiras de luz por las patas y el mástil (de noche se ve desde Punta Cana)
  for (const s of [-1, 1]) for (const f of [-1, 1]) beam('neonC', BR + s * 17, -4, zp + f * 1.65, BR, 46, zp + f * 1.65, 0.25, 0.25);
  for (const f of [-1, 1]) beam('neonC', BR, 46, zp + f * 1.75, BR, 78, zp + f * 1.75, 0.25, 0.25);
  boxGeo(acc, 'neonP', 'neonP', BR, zp, 0.8, 0.8, 0.8, 78.2, 2, 2);
  for (const y of [60, 70]) boxGeo(acc, 'led', 'led', BR, zp, 2.8, 3.6, 0.3, y, 2, 2);
  for (let k = 0; k < 11; k++) for (const dir of [-1, 1]) for (const s of [-1, 1]) {
    const zz = zp + dir * (14 + k * 6.4), y0 = 50 + k * 2.6;
    rod('cable', BR + s * 0.9, y0, zp + dir * 1.4, BR + s * 10.25, bridgeH(zz) + 1.2, zz, 0.08);
  }
  for (let z = zA - 10; z > zB; z -= 24) for (const s of [-1, 1]) { const h = bridgeH(z); lamps.push({ x: BR + s * 10.1, z, y: h }); }
  // letrero de bienvenida
  neonSign('Welcome to Miami', BR + 26, 7, MIAMI.z1 - 4, 22, 5.5, 0, { color: '#ff4fc0', frame: '#22e6ff', bg: 'rgba(8,10,30,0.9)' });
  boxGeo(acc, 'white', 'white', BR + 26, MIAMI.z1 - 4.2, 23, 0.3, 0.6, 4, 8, 8);
  for (const s of [-1, 1]) boxGeo(acc, 'white', 'white', BR + 26 + s * 10.5, MIAMI.z1 - 4.4, 0.5, 0.5, 9.7, 0, 4, 4);

  // ---------- manzanas ----------
  const XB = [MIAMI.x0, ...MX, 440], ZB = [MIAMI.z0, ...MZ, MIAMI.z1];
  const isRx = (v) => MX.includes(v), isRz = (v) => MZ.includes(v);
  const deco = () => 'deco' + Math.floor(R() * 6);
  const crownN = ['neonC', 'neonP', 'neonV', 'led'];
  // torre de condominio: vidrio, losas blancas de balcón en cada piso, corona de luz arriba
  const slab = (x, z, w, d, h, key, label) => {
    building(acc, key, x, z, w, d, h, label);
    for (let y = 7; y < h - 3; y += 3.5) boxGeo(acc, 'white', 'white', x, z, w + 1.7, d + 1.7, 0.24, y - 0.24, 8, 8);
    const c = rpick(crownN);
    boxGeo(acc, c, c, x, z, w + 0.5, d + 0.5, 0.35, h - 1.6, 4, 4);
    boxGeo(acc, key, 'roof', x, z, w * 0.62, d * 0.62, 6, h + 0.9);
    boxGeo(acc, c, c, x, z, w * 0.62 + 0.3, d * 0.62 + 0.3, 0.3, h + 6.4, 4, 4);
  };
  const stepped = (x, z, w, d, h, key, label) => {
    building(acc, key, x, z, w, d, h * 0.55, label);
    boxGeo(acc, key, 'roof', x, z, w * 0.78, d * 0.78, h * 0.27, h * 0.55 + 0.9);
    boxGeo(acc, key, 'roof', x, z, w * 0.55, d * 0.55, h * 0.18, h * 0.82 + 0.9);
    for (const [f, y] of [[1.02, h * 0.55], [0.8, h * 0.82 + 0.9], [0.57, h + 0.9]]) boxGeo(acc, 'led', 'led', x, z, w * f + 0.2, d * f + 0.2, 0.4, y - 0.5, 4, 4);
    boxGeo(acc, 'cable', 'cable', x, z, 0.8, 0.8, 26, h + 0.9, 2, 2);
    boxGeo(acc, 'neonP', 'neonP', x, z, 1, 1, 1, h + 26.9, 2, 2);
  };
  const round = (x, z, r, h, key, label) => {
    tube(key, x, 0, z, r, h);
    disk('roof', x, h, z, r);
    for (let y = 7; y < h - 3; y += 3.5) { tube('white', x, y - 0.24, z, r + 0.9, 0.24, 28, true); appendGeo(acc, 'white', new THREE.RingGeometry(r - 0.1, r + 0.9, 28, 1).rotateX(-Math.PI / 2), M4().makeTranslation(x, y, z)); }
    tube(rpick(crownN), x, h - 1.4, z, r + 0.15, 0.4);
    tube(key, x, h, z, r * 0.6, 7); disk('roof', x, h + 7, z, r * 0.6);
    tube('lobby', x, 0.9, z, r + 0.08, 3.6);
    addBox(x - r * 0.9, z - r * 0.9, x + r * 0.9, z + r * 0.9, h + 7);
    BLDGS.push({ x, z, w: r * 2, d: r * 2, h, key: 'glass', label });
  };
  // hotel Art Deco: pastel, viseras sobre cada ventana, aleta central con neón, esquinas redondeadas, letrero vertical
  const HOTEL_NAMES = ['FLAMINGO', 'THE PALMS', 'CORAL', 'BRISA', 'SUNSET', 'MARLIN', 'BAHÍA', 'AQUA'];
  const NEON_COL = ['#ff4fc0', '#22e6ff', '#ffd23a', '#9b5cff', '#5dff9b'];
  let hn = 0;
  const decoHotel = (x0, hz, depth, wz) => {
    const key = deco(), h = rr(11.5, 15.5), x = x0 + depth / 2, name = HOTEL_NAMES[hn % HOTEL_NAMES.length], nc = NEON_COL[hn % NEON_COL.length]; hn++;
    building(acc, key, x, hz, depth, wz, h, 'Hotel ' + name.toLowerCase().replace(/(^|\s)\S/g, (m) => m.toUpperCase()));
    for (let y = 3.5; y < h - 1; y += 3.5) boxGeo(acc, 'white', 'white', x0 - 0.45, hz, 0.9, wz - 3, 0.16, y - 0.35, 4, 4);
    for (const s of [-1, 1]) tube(key, x0 + 1.4, 0, hz + s * (wz / 2 - 1.4), 1.6, h + 0.6, 16, false);
    const neon = nc === '#22e6ff' ? 'neonC' : nc === '#ffd23a' ? 'neonY' : nc === '#9b5cff' ? 'neonV' : 'neonP';
    boxGeo(acc, 'white', 'white', x0 - 0.5, hz, 1.6, 3, h + 5 - 4.6, 4.6, 4, 4); // aleta (arriba de la puerta)
    boxGeo(acc, neon, neon, x0 - 1.33, hz, 0.12, 0.25, h + 5 - 5, 4.8, 2, 2);
    boxGeo(acc, neon, neon, x0 - 0.3, hz, 0.12, wz - 1, 0.14, h - 0.5, 2, 2);
    boxGeo(acc, neon, neon, x0 - 0.3, hz, 0.12, wz - 1, 0.14, 4.3, 2, 2);
    for (const [rot, off] of [[0, 0.03], [Math.PI, -0.03]]) neonSign(name, x0 - 1.15, h - 2.6, hz + wz / 2 - 4 + off, 1.7, 6.5, rot, { vertical: true, w: 128, h: 512, color: nc, bg: 'rgba(18,14,28,0.96)', frame: '#ffffff' });
    neonSign(name, x0 - 0.97, 5.3, hz - wz / 2 + 4.5, 6, 1.4, -Math.PI / 2, { color: nc, bg: 'rgba(20,14,30,0.9)', font: 'bold 72px Impact, Arial Black, sans-serif' });
    // terraza con mesas y sombrillas delante (en la acera ancha)
    noTree.push([x0 - 6, hz - wz / 2, x + depth / 2 + 2, hz + wz / 2]);
  };

  for (let i = 0; i < XB.length - 1; i++) for (let j = 0; j < ZB.length - 1; j++) {
    const xa = XB[i], xb = XB[i + 1], za = ZB[j], zb = ZB[j + 1];
    const x0 = xa + (isRx(xa) ? RH : 3), x1 = xb - (isRx(xb) ? RH : i === XB.length - 2 ? 0 : 3);
    const z0 = za + (isRz(za) ? RH : 3), z1 = zb - (isRz(zb) ? RH : 3);
    flat(flatAcc, 'sidewalk', x0, z0, x1, z1, 0.06, 4);
    const ix0 = x0 + 5, ix1 = x1 - 5, iz0 = z0 + 5, iz1 = z1 - 5, bcx = (ix0 + ix1) / 2, bcz = (iz0 + iz1) / 2;
    const BW = ix1 - ix0, BD = iz1 - iz0;
    if (j === ZB.length - 2) {
      // malecón: paseo de adoquines, palmas y bancos frente a la bahía
      flat(flatAcc, 'pavers', ix0, iz0, ix1, iz1 + 3, 0.08, 6);
      noTree.push([ix0, iz0, ix1, iz1 + 3]);
      if (i === 2) {
        parkingLot(acc, ix0 + 2, iz0, ix1 - 2, iz1, ['ferrino', 'lambora', 'mclara', 'porsa', 'aston', 'veloce', 'volta', 'mustango']);
        continue;
      }
      for (let t = ix0 + 4; t < ix1 - 2; t += 9) { addPalm(t, iz1 - 1, 1.15); if (R() < 0.6) { K.benches.push([t + 4.5, iz1 - 1, Math.PI]); addCircle(t + 4.5, iz1 - 1, 0.5, 1); } }
      if (i === 4) for (let t = ix0 + 4; t < ix1; t += 8) addPalm(t, iz0 + 2);
      continue;
    }
    if (i === XB.length - 2) {
      // Ocean Drive: hoteles Art Deco mirando a la calle, parque de palmas detrás y luego la playa
      const hx0 = x0 + 4, depth = 28;
      if (BD > 60) { const n = 3, wz = (BD - 8) / n; for (let k = 0; k < n; k++) decoHotel(hx0, iz0 + 4 + wz * (k + 0.5), depth, wz - 5); }
      else if (BD > 18) decoHotel(hx0, bcz, depth, BD - 2);
      flat(flatAcc, 'lawn', hx0 + depth + 4, z0 + 1, 437, z1 - 1, 0.09, 8);
      for (let t = z0 + 3; t < z1 - 2; t += rr(6, 10)) addPalm(rr(hx0 + depth + 6, 436), t, 1.15);
      continue;
    }
    if (j === 0) {
      // borde norte: edificios bajos pastel con piscina en la azotea
      const n = Math.max(1, Math.round(BW / 40)), seg = BW / n;
      for (let k = 0; k < n; k++) {
        const w = seg - 8, x = ix0 + seg * (k + 0.5), h = rr(12, 24);
        building(acc, deco(), x, bcz, w, BD - 2, h, 'Edificio de apartamentos');
        flat(acc, 'pool', x - w * 0.3, bcz - (BD - 2) * 0.3, x + w * 0.3, bcz + (BD - 2) * 0.1, h + 1.0, 8);
      }
      continue;
    }
    flat(flatAcc, 'pavers', ix0, iz0, ix1, iz1, 0.08, 6);
    noTree.push([ix0, iz0, ix1, iz1]);
    if (i === 0) {
      // borde oeste: torre redonda frente a la bahía
      const r = Math.min(BW, BD) / 2 - 6;
      round(bcx, bcz, r, j === 1 ? rr(120, 140) : rr(95, 115), rpick(['mglass', 'mglass2']), 'Torre de apartamentos');
      for (const [a, b] of [[ix0 + 2, iz0 + 2], [ix0 + 2, iz1 - 2], [ix1 - 2, iz0 + 2], [ix1 - 2, iz1 - 2]]) addPalm(a, b, 1.2);
    } else if (i === 3) {
      // edificios medianos pastel
      for (const [ox, oz] of [[-1, -1], [1, 1]]) {
        const w = rr(26, 30), d = rr(26, 30), h = rr(22, 40);
        const x = bcx + ox * (BW / 2 - w / 2 - 1), z = bcz + oz * (BD / 2 - d / 2 - 1);
        building(acc, R() < 0.6 ? deco() : 'mglass3', x, z, w, d, h, 'Edificio de apartamentos');
        for (let y = 7; y < h - 3; y += 3.5) boxGeo(acc, 'white', 'white', x, z, w + 1.2, d + 1.2, 0.2, y - 0.2, 8, 8);
        flat(acc, 'pool', x - w * 0.3, z - d * 0.3, x + w * 0.3, z + d * 0.05, h + 1.0, 8);
      }
      for (const [a, b] of [[ix1 - 6, iz0 + 6], [ix0 + 6, iz1 - 6], [ix1 - 10, iz0 + 12], [ix0 + 12, iz1 - 10]]) addPalm(a, b, 1.2);
    } else {
      // Brickell: dos torres por manzana (la más alta: Torre Brisa con aguja)
      const landmark = i === 2 && j === 1;
      const w1 = rr(28, 32), h1 = landmark ? 190 : rr(95, 150), k1 = rpick(['mglass', 'mglass2', 'mglass3']);
      const x1t = bcx - (BW / 2 - w1 / 2 - 1), z1t = bcz - (BD / 2 - w1 / 2 - 1);
      if (landmark || R() < 0.35) stepped(x1t, z1t, w1, w1, h1, k1, landmark ? 'Torre Brisa' : 'Torre de oficinas');
      else slab(x1t, z1t, w1, w1 - 2, h1, k1, 'Torre de apartamentos');
      const w2 = rr(22, 26), h2 = rr(55, 90), k2 = rpick(['mglass', 'mglass2', 'mglass3']);
      slab(bcx + (BW / 2 - w2 / 2 - 1), bcz + (BD / 2 - w2 / 2 - 1), w2, w2, h2, k2, 'Torre de apartamentos');
      // plaza: fuente y palmas
      const fx = bcx + BW / 4, fz = bcz - BD / 4;
      cylinder(acc, 'white', fx, 0, fz, 4.2, 0.7); disk('pool', fx, 0.72, fz, 3.8, 20); cylinder(acc, 'white', fx, 0, fz, 0.5, 2.2);
      addCircle(fx, fz, 4.2, 0.7);
      for (const [a, b] of [[bcx - BW / 4, bcz + BD / 4], [bcx - BW / 4 + 8, bcz + BD / 4 + 6], [bcx - BW / 4 - 8, bcz + BD / 4 - 6], [bcx - BW / 4 + 9, bcz + BD / 4 - 8], [fx - 8, fz - 6], [fx + 8, fz + 6], [fx - 8, fz + 7], [fx + 8, fz - 7]]) addPalm(a, b, 1.25);
      // jardineras con césped alrededor de la fuente
      flat(flatAcc, 'lawn', bcx - BW / 2 + 2, bcz + 4, bcx - 4, bcz + BD / 2 - 2, 0.1, 8);
    }
  }

  // ---------- calles: palmas en fila, faroles, semáforos ----------
  const nearCross = (t, list, m) => list.some((c) => Math.abs(t - c) < m);
  for (const x of MX) for (let t = MZ[0] + 18; t <= MZ[2] - 18; t += 16) {
    if (nearCross(t, MZ, 16)) continue;
    for (const s of [-1, 1]) if (!(x === MX[3] && s > 0)) addPalm(x + s * 12.6, t, 1.2);
  }
  for (const z of MZ) for (let t = MX[0] + 18; t <= MX[3] - 18; t += 16) {
    if (nearCross(t, MX, 16)) continue;
    for (const s of [-1, 1]) addPalm(t, z + s * 12.6, 1.2);
  }
  for (const x of MX) for (let t = MZ[0]; t <= MZ[2]; t += 32) { if (nearCross(t, MZ, 14)) continue; lamps.push({ x: x - 9.3, z: t }, { x: x + 9.3, z: t }); addCircle(x - 9.3, t, 0.25, 6); addCircle(x + 9.3, t, 0.25, 6); }
  for (const z of MZ) for (let t = MX[0]; t <= MX[3]; t += 32) { if (nearCross(t, MX, 14)) continue; lamps.push({ x: t, z: z - 9.3 }, { x: t, z: z + 9.3 }); addCircle(t, z - 9.3, 0.25, 6); addCircle(t, z + 9.3, 0.25, 6); }
  for (const x of MX) for (const z of MZ) {
    K.tls.z.push([x + 9.6, z + 9.6], [x - 9.6, z - 9.6]); K.tls.x.push([x - 9.6, z + 9.6], [x + 9.6, z - 9.6]);
    for (const [a, b] of [[x + 9.6, z + 9.6], [x - 9.6, z - 9.6], [x - 9.6, z + 9.6], [x + 9.6, z - 9.6]]) addCircle(a, b, 0.2, 5);
  }
  // letreros de calle
  neonSign('OCEAN DR', MX[3] + 9.8, 4.2, MZ[1] + 12, 4, 0.9, -Math.PI / 2, { color: '#ffffff', bg: '#0b6b3a', font: 'bold 70px Arial Black, Arial' });
  neonSign('BRICKELL AV', BR + 9.8, 4.2, MZ[2] - 12, 4, 0.9, -Math.PI / 2, { color: '#ffffff', bg: '#0b6b3a', font: 'bold 70px Arial Black, Arial' });

  // ---------- playa: casetas de salvavidas de colores, sombrillas y palmas ----------
  const hutCols = ['deco0', 'deco1', 'deco2', 'deco3', 'deco4', 'deco5'];
  [-1105, -1045, -985, -925, -870].forEach((z, k) => {
    const x = 468, y = groundHeight(x, z), key = hutCols[k % hutCols.length];
    for (const [dx, dz] of [[-1.3, -1.3], [1.3, -1.3], [-1.3, 1.3], [1.3, 1.3]]) cylinder(acc, 'white', x + dx, y, z + dz, 0.12, 2.2);
    boxGeo(acc, 'white', 'white', x, z, 3.6, 3.6, 0.2, y + 2.2, 4, 4);
    boxGeo(acc, key, key, x, z, 3, 3, 2.3, y + 2.4, 3, 3);
    boxGeo(acc, 'neonC', 'neonC', x - 1.55, z, 0.1, 2.2, 0.12, y + 4.3, 2, 2);
    appendGeo(acc, key, new THREE.ConeGeometry(2.6, 1.2, 4).rotateY(Math.PI / 4), M4().makeTranslation(x, y + 5.3, z));
    beam('white', x - 1.8, y + 2.3, z, x - 5.5, y + 0.05, z, 1, 0.12);
    addBox(x - 1.8, z - 1.8, x + 1.8, z + 1.8, y + 5);
  });
  for (let z = MIAMI.z0 + 6; z < MIAMI.z1 + 40; z += rr(8, 13)) umbrellas.push({ x: rr(450, 486), z, r: R() * 6 });
  for (let z = MIAMI.z1 + 6; z < -700; z += rr(7, 12)) addPalm(rr(446, 470), z, 1.1); // la playa entre las dos ciudades
  parkingSpots.push({ x: 514, z: -1000, h: Math.PI / 2, spec: 'jetski' }, { x: 516, z: -940, h: Math.PI / 2, spec: 'lancha' });
}

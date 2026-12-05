// Vegetación realista: copas de árbol hechas de muchas "tarjetas" con textura de hojas (con transparencia),
// sombreadas como un volumen (normales hacia afuera de la copa) y movidas por el viento en el shader.
// Palmas con pencas recortadas (folíolos), cocos y tronco anillado. Hierba 3D alrededor del jugador.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const windU = { value: 0 };

function ctex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'); draw(x, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
const rnd = (() => { let s = 12345; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; })();

// racimo de hojas: muchas hojitas ovaladas con nervio, en distintos verdes (y flores si se pide)
function leafCluster(flowers) {
  return ctex(256, 256, (x, w, h) => {
    x.clearRect(0, 0, w, h);
    const N = 520;
    for (let i = 0; i < N; i++) {
      // más densas al centro, ralas en los bordes (silueta irregular)
      const a = rnd() * Math.PI * 2, r = Math.pow(rnd(), 0.55) * 116;
      const px = w / 2 + Math.cos(a) * r, py = h / 2 + Math.sin(a) * r;
      const L = 12 + rnd() * 12, Wd = L * (0.38 + rnd() * 0.12), ang = rnd() * Math.PI * 2;
      const l = 22 + rnd() * 26, hue = 85 + rnd() * 40, sat = 35 + rnd() * 25;
      x.save(); x.translate(px, py); x.rotate(ang);
      x.fillStyle = `hsl(${hue},${sat}%,${l}%)`;
      x.beginPath(); x.ellipse(0, 0, L / 2, Wd / 2, 0, 0, Math.PI * 2); x.fill();
      x.strokeStyle = `hsla(${hue},${sat}%,${l + 14}%,.7)`; x.lineWidth = 1;
      x.beginPath(); x.moveTo(-L / 2, 0); x.lineTo(L / 2, 0); x.stroke();
      x.restore();
      if (flowers && rnd() < 0.28) {
        x.fillStyle = `hsl(${2 + rnd() * 14},${85 + rnd() * 10}%,${45 + rnd() * 12}%)`;
        for (let k = 0; k < 5; k++) { x.beginPath(); x.arc(px + (rnd() - 0.5) * 10, py + (rnd() - 0.5) * 10, 2.5 + rnd() * 2.5, 0, Math.PI * 2); x.fill(); }
      }
    }
  });
}
// penca de palma: nervio central con folíolos largos a los dos lados
function frondTex() {
  return ctex(128, 512, (x, w, h) => {
    x.clearRect(0, 0, w, h);
    const cx = w / 2;
    for (let y = 18; y < h - 6; y += 5) {
      const t = y / h, len = Math.sin(Math.min(1, t * 1.15) * Math.PI) * 58 + 6;
      for (const sg of [-1, 1]) {
        const droop = 10 + t * 14;
        x.strokeStyle = `hsl(${92 + rnd() * 20},${45 + rnd() * 15}%,${26 + rnd() * 16}%)`;
        x.lineWidth = 3.2 - t * 1.4;
        x.beginPath(); x.moveTo(cx, y); x.quadraticCurveTo(cx + sg * len * 0.6, y + droop * 0.4, cx + sg * len, y + droop); x.stroke();
      }
    }
    x.strokeStyle = '#7a6a3a'; x.lineWidth = 4; x.beginPath(); x.moveTo(cx, 0); x.lineTo(cx, h); x.stroke();
  });
}
function barkTex(palm) {
  const t = ctex(64, 256, (x, w, h) => {
    x.fillStyle = palm ? '#8a7656' : '#5e4a38'; x.fillRect(0, 0, w, h);
    if (palm) for (let y = 0; y < h; y += 9) { x.fillStyle = 'rgba(40,28,15,.55)'; x.fillRect(0, y, w, 2); x.fillStyle = 'rgba(255,240,210,.12)'; x.fillRect(0, y + 2, w, 2); }
    else for (let i = 0; i < 60; i++) { x.strokeStyle = `rgba(${20 + rnd() * 30},${15 + rnd() * 20},10,.5)`; x.lineWidth = 1 + rnd() * 2; const xx = rnd() * w; x.beginPath(); x.moveTo(xx, 0); x.lineTo(xx + (rnd() - 0.5) * 8, h); x.stroke(); }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

// viento: mueve las hojas según la altura y la posición de cada instancia
function addWind(mat, amp, freq, trans = 0.16) {
  mat.onBeforeCompile = (sh) => {
    // hojas translúcidas: la luz del sol las atraviesa, así el envés no se ve negro
    sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      totalEmissiveRadiance += diffuseColor.rgb * ${trans.toFixed(3)};`);
    sh.uniforms.uWind = windU;
    sh.vertexShader = 'uniform float uWind;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec2 ip = vec2(instanceMatrix[3][0], instanceMatrix[3][2]);
      #else
        vec2 ip = vec2(0.0);
      #endif
      float hk = max(0.0, transformed.y - 2.0);
      float ph = uWind * ${freq.toFixed(2)} + ip.x * 0.13 + ip.y * 0.07;
      transformed.x += (sin(ph) * 0.6 + sin(ph * 2.7 + transformed.y) * 0.25) * ${amp.toFixed(3)} * hk;
      transformed.z += cos(ph * 0.8) * ${(amp * 0.6).toFixed(3)} * hk;`);
  };
  mat.customProgramCacheKey = () => 'wind' + amp + freq + trans;
  return mat;
}

// copa: tarjetas en un elipsoide; normales esféricas para que se ilumine como un volumen
function crownCards(n, cx, cy, cz, rx, ry, rz, size) {
  const parts = [];
  for (let i = 0; i < n; i++) {
    const u = rnd() * 2 - 1, th = rnd() * Math.PI * 2, rr = Math.cbrt(rnd()) * 0.8 + 0.2;
    const sx = Math.sqrt(1 - u * u) * Math.cos(th), sz = Math.sqrt(1 - u * u) * Math.sin(th);
    const px = cx + sx * rx * rr, py = cy + u * ry * rr, pz = cz + sz * rz * rr;
    const g = new THREE.PlaneGeometry(size * (0.8 + rnd() * 0.5), size * (0.8 + rnd() * 0.5));
    g.rotateX((rnd() - 0.5) * 1.6); g.rotateY(rnd() * Math.PI); g.rotateZ((rnd() - 0.5) * 0.8);
    g.translate(px, py, pz);
    const p = g.attributes.position, nn = g.attributes.normal;
    for (let k = 0; k < p.count; k++) {
      const dx = (p.getX(k) - cx) / rx, dy = (p.getY(k) - cy) / ry + 0.35, dz = (p.getZ(k) - cz) / rz, l = Math.hypot(dx, dy, dz) || 1;
      nn.setXYZ(k, dx / l, dy / l, dz / l);
    }
    parts.push(g.toNonIndexed());
  }
  return mergeGeometries(parts);
}
function branch(x0, y0, z0, x1, y1, z1, r0, r1) {
  const L = Math.hypot(x1 - x0, y1 - y0, z1 - z0);
  const g = new THREE.CylinderGeometry(r1, r0, L, 6, 1).translate(0, L / 2, 0);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(x1 - x0, y1 - y0, z1 - z0).normalize());
  g.applyQuaternion(q); g.translate(x0, y0, z0);
  return g.toNonIndexed();
}

let cache = null;
export function foliageAssets() {
  if (cache) return cache;
  const leafA = leafCluster(false), leafF = leafCluster(true);
  const mkLeaf = (map, amp) => addWind(new THREE.MeshStandardMaterial({ map, alphaTest: 0.35, alphaToCoverage: true, side: THREE.DoubleSide, roughness: 0.82, color: 0xffffff }), amp, 1.3);
  const bark = new THREE.MeshStandardMaterial({ map: barkTex(false), roughness: 1, color: 0xffffff });
  // árbol frondoso: tronco que se abre en 3 ramas y copa de ~34 tarjetas
  const trunk = mergeGeometries([
    new THREE.CylinderGeometry(0.2, 0.34, 3.4, 7).translate(0, 1.7, 0).toNonIndexed(),
    branch(0, 3.2, 0, 1.1, 5.0, 0.4, 0.16, 0.08), branch(0, 3.2, 0, -0.9, 5.2, -0.6, 0.15, 0.07), branch(0, 3.3, 0, 0.1, 5.9, 0.5, 0.14, 0.07),
  ]);
  const crown = mergeGeometries([crownCards(30, 0, 5.4, 0, 2.5, 1.8, 2.5, 2.6), crownCards(12, 0.9, 6.3, 0.3, 1.5, 1.0, 1.5, 2.0)]);
  const treeGeo = mergeGeometries([trunk, crown], true);
  // flamboyán: copa ancha y plana tipo sombrilla, con flores rojas
  const ftrunk = mergeGeometries([
    new THREE.CylinderGeometry(0.22, 0.36, 2.8, 7).translate(0, 1.4, 0).toNonIndexed(),
    branch(0, 2.6, 0, 2.2, 4.2, 0.6, 0.15, 0.07), branch(0, 2.6, 0, -2.0, 4.3, -0.8, 0.15, 0.07), branch(0, 2.6, 0, 0.3, 4.4, -2.0, 0.14, 0.07), branch(0, 2.6, 0, -0.4, 4.5, 2.0, 0.14, 0.07),
  ]);
  const fcrown = mergeGeometries([crownCards(40, 0, 4.7, 0, 4.0, 0.95, 4.0, 2.7)]);
  const flamGeo = mergeGeometries([ftrunk, fcrown], true);
  // arbusto
  const bushGeo = crownCards(12, 0, 0.7, 0, 1.0, 0.65, 1.0, 1.1);

  // palma: tronco curvo anillado, 12 pencas recortadas que cuelgan y cocos
  const pt = new THREE.CylinderGeometry(0.17, 0.3, 8, 8, 8).translate(0, 4, 0);
  const tp = pt.attributes.position;
  for (let i = 0; i < tp.count; i++) { const y = tp.getY(i); tp.setX(i, tp.getX(i) + 0.02 * y * y); }
  pt.computeVertexNormals();
  const topX = 0.02 * 64;
  const fronds = [];
  for (let k = 0; k < 12; k++) {
    const g = new THREE.PlaneGeometry(1.7, 5, 2, 8);
    const p = g.attributes.position;
    const droop = 0.18 + (k % 3) * 0.1;
    for (let i = 0; i < p.count; i++) {
      const t = (p.getY(i) + 2.5) / 5, xx = p.getX(i);
      // se arquea hacia abajo y los folíolos forman una "V"
      p.setXYZ(i, xx, 1.1 * t - (2.2 + droop * 4) * t * t - Math.abs(xx) * 0.45, 4.6 * t);
    }
    g.rotateY((k / 12) * Math.PI * 2 + (k % 2) * 0.2);
    g.translate(topX, 7.9 + (k % 2) * 0.15, 0);
    g.computeVertexNormals();
    // normales hacia arriba/afuera (luz más suave en las pencas)
    const n = g.attributes.normal;
    for (let i = 0; i < n.count; i++) { const ny = Math.abs(n.getY(i)); n.setXYZ(i, n.getX(i) * 0.4, ny + 0.6, n.getZ(i) * 0.4); }
    fronds.push(g.toNonIndexed());
  }
  const coco = [];
  for (let k = 0; k < 5; k++) { const a = k * 1.3; coco.push(new THREE.SphereGeometry(0.17, 7, 5).translate(topX + Math.cos(a) * 0.28, 7.55 - (k % 2) * 0.12, Math.sin(a) * 0.28).toNonIndexed()); }
  const palmGeo = mergeGeometries([mergeGeometries([pt.toNonIndexed(), ...coco]), mergeGeometries(fronds)], true);
  const palmBark = new THREE.MeshStandardMaterial({ map: barkTex(true), roughness: 1 });
  const frondMat = addWind(new THREE.MeshStandardMaterial({ map: frondTex(), alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.7 }), 0.035, 1.6, 0.26);

  cache = { treeGeo, flamGeo, bushGeo, palmGeo, bark, leaf: mkLeaf(leafA, 0.03), leafF: mkLeaf(leafF, 0.025), bush: mkLeaf(leafA, 0.0), palmBark, frondMat };
  return cache;
}

// ---------- Hierba 3D alrededor del jugador ----------
// Matas de hojas finas por celdas de 24 m; solo se dibujan las celdas cercanas. Cada celda se calcula una vez.
export function makeGrass(isGrass, quality) {
  const CELL = 24, RAD = quality === 'media' ? 1 : 2;
  const per = quality === 'ultra' ? 2600 : quality === 'alta' ? 1900 : 800;
  // una mata = 3 hojas cruzadas (triángulos alargados) con color de raíz oscuro y punta clara
  const blades = [];
  for (let k = 0; k < 3; k++) {
    const g = new THREE.BufferGeometry();
    const w = 0.045, h = 0.42;
    g.setAttribute('position', new THREE.Float32BufferAttribute([-w, 0, 0, w, 0, 0, 0.03, h, 0.02, -w * 0.6, 0, 0, w * 0.6, 0, 0, -0.04, h * 0.8, -0.03], 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0.5, 1, 0, 0, 1, 0, 0.5, 0.8], 2));
    g.rotateY(k * Math.PI / 3 + 0.3); g.translate((k - 1) * 0.05, 0, (k % 2) * 0.05);
    blades.push(g);
  }
  const geo = mergeGeometries(blades);
  const n = []; for (let i = 0; i < geo.attributes.position.count; i++) n.push(0, 1, 0);
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, side: THREE.DoubleSide });
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uWind = windU;
    sh.vertexShader = 'uniform float uWind; varying float vTip;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vec2 ip = vec2(instanceMatrix[3][0], instanceMatrix[3][2]);
      float tip = transformed.y / 0.42; vTip = tip;
      // se encoge con la distancia para que no termine de golpe
      vec3 wp0 = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
      float fade = 1.0 - smoothstep(${(CELL * (RAD + 0.2)).toFixed(1)} * 0.55, ${(CELL * (RAD + 0.2)).toFixed(1)}, distance(wp0.xz, cameraPosition.xz));
      transformed *= fade;
      float ph = uWind * 2.1 + ip.x * 0.35 + ip.y * 0.21;
      transformed.x += (sin(ph) * 0.07 + sin(ph * 2.3) * 0.03) * tip * tip;
      transformed.z += cos(ph * 0.9) * 0.05 * tip * tip;`);
    sh.fragmentShader = 'varying float vTip;\n' + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      diffuseColor.rgb *= mix(0.62, 1.05, vTip);`).replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
      normal = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz); // las dos caras de la hoja se iluminan como el césped`);
  };
  mat.customProgramCacheKey = () => 'grass';
  const cells = new Map();
  const group = new THREE.Group();
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3(), c = new THREE.Color();
  let rs = 1;
  const r = () => { rs = (rs * 16807) % 2147483647; return rs / 2147483647; };
  function build(ci, cj) {
    rs = (ci * 73856093 ^ cj * 19349663) >>> 0 || 7;
    const pts = [];
    for (let i = 0; i < per; i++) {
      const x = (ci + r()) * CELL, z = (cj + r()) * CELL;
      if (isGrass(x, z)) pts.push(x, z);
    }
    if (!pts.length) return null;
    const im = new THREE.InstancedMesh(geo, mat, pts.length / 2);
    for (let i = 0; i < pts.length; i += 2) {
      q.setFromEuler(e.set(0, r() * 6.28, 0)); const sc = 0.6 + r() * 0.7; s.set(sc, sc * (0.8 + r() * 0.6), sc); p.set(pts[i], 0.1, pts[i + 1]);
      m4.compose(p, q, s); im.setMatrixAt(i / 2, m4);
      c.setHSL(0.24 + r() * 0.07, 0.5 + r() * 0.2, 0.2 + r() * 0.09); im.setColorAt(i / 2, c);
    }
    im.receiveShadow = true; im.castShadow = false; im.computeBoundingSphere(); im.frustumCulled = true;
    return im;
  }
  function update(px, pz) {
    const ci0 = Math.floor(px / CELL), cj0 = Math.floor(pz / CELL);
    const want = new Set();
    let built = 0;
    for (let i = -RAD; i <= RAD; i++) for (let j = -RAD; j <= RAD; j++) {
      const k = (ci0 + i) + ',' + (cj0 + j); want.add(k);
      if (!cells.has(k)) { if (built >= 2) continue; built++; const im = build(ci0 + i, cj0 + j); cells.set(k, im); if (im) group.add(im); }
    }
    for (const [k, im] of cells) if (!want.has(k)) { if (im) { group.remove(im); im.dispose(); } cells.delete(k); }
  }
  return { group, update, mat };
}

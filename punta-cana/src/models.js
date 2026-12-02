import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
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
function paintMat(color) {
  let m = paintCache.get(color);
  if (!m) {
    m = new THREE.MeshPhysicalMaterial({ color, metalness: 0.55, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.08 });
    paintCache.set(color, m);
  }
  return m;
}
export const burntMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 1 });
const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x0c141c, metalness: 0.9, roughness: 0.06 });
const tireMat = new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.95 });
const rimMat = new THREE.MeshStandardMaterial({ color: 0xc8ccd0, metalness: 1, roughness: 0.25 });
export const headMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff6dd, emissiveIntensity: 0.6 });
const tailMat = new THREE.MeshStandardMaterial({ color: 0x550000, emissive: 0xff1010, emissiveIntensity: 0.8 });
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
  police: { name: 'Patrulla', profile: 'sedan', color: 0xf4f6f8, maxSpeed: 76, accel: 18, brake: 32, grip: 9, steer: 0.55, hp: 1100, W: 1.9, police: true },
  plane: { name: 'Avioneta Cessa 172', plane: true, hp: 700, thrust: 9.5, stall: 20, maxSpeed: 60 },
};
for (const k in CAR_SPECS) {
  const s = CAR_SPECS[k];
  if (s.plane) continue;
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
  // carrocería: perfil lateral extruido
  const s = new THREE.Shape();
  s.moveTo(p.pts[0][0], p.pts[0][1]);
  for (let i = 1; i < p.pts.length; i++) s.lineTo(p.pts[i][0], p.pts[i][1]);
  const by = p.pts[p.pts.length - 1][1];
  const ar = p.wheelR + 0.12;
  s.lineTo(p.wf + ar, by);
  s.absarc(p.wf, by, ar, 0, Math.PI, false);
  s.lineTo(p.wr + ar, by);
  s.absarc(p.wr, by, ar, 0, Math.PI, false);
  s.closePath();
  const depth = W - 0.16;
  const body = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.06, bevelSegments: 2, curveSegments: 10 });
  body.translate(0, 0, -depth / 2);
  body.rotateY(-Math.PI / 2);
  body.computeVertexNormals();

  // vidrios
  const ws = new THREE.Shape();
  ws.moveTo(p.win[0][0], p.win[0][1]);
  for (let i = 1; i < p.win.length; i++) ws.lineTo(p.win[i][0], p.win[i][1]);
  ws.closePath();
  const side = new THREE.ExtrudeGeometry(ws, { depth: W + 0.02, bevelEnabled: false });
  side.translate(0, 0, -(W + 0.02) / 2);
  side.rotateY(-Math.PI / 2);
  const parts = [side];
  const slab = (a, b) => {
    const dz = b[0] - a[0], dy = b[1] - a[1];
    const len = Math.hypot(dz, dy);
    const g = new THREE.BoxGeometry(W - 0.28, 0.03, len).toNonIndexed();
    const m = new THREE.Matrix4().makeRotationX(-Math.atan2(dy, dz));
    const nY = dz / len, nZ = -dy / len;
    m.setPosition(0, (a[1] + b[1]) / 2 + nY * 0.02, (a[0] + b[0]) / 2 + nZ * 0.02);
    g.applyMatrix4(m);
    return g;
  };
  parts.push(slab(p.wind[0], p.wind[1]));
  if (p.rear) parts.push(slab(p.rear[0], p.rear[1]));
  const glass = mergeGeometries(parts.map((g) => (g.index ? g.toNonIndexed() : g)));

  // luces
  const lg = (z, y) => {
    const a = new THREE.BoxGeometry(0.42, 0.12, 0.1).toNonIndexed(); a.translate(W / 2 - 0.38, y, z);
    const b = new THREE.BoxGeometry(0.42, 0.12, 0.1).toNonIndexed(); b.translate(-(W / 2 - 0.38), y, z);
    return mergeGeometries([a, b]);
  };
  const heads = lg(p.head[0], p.head[1]);
  const tails = lg(p.tail[0], p.tail[1]);

  // rueda
  const tire = new THREE.CylinderGeometry(p.wheelR, p.wheelR, 0.3, 18).rotateZ(Math.PI / 2);
  const rim = new THREE.CylinderGeometry(p.wheelR * 0.62, p.wheelR * 0.62, 0.32, 10).rotateZ(Math.PI / 2);
  const wheel = mergeGeometries([tire, rim], true);
  const r = { body, glass, heads, tails, wheel };
  geoCache.set(ck, r);
  return r;
}

export function makeCarModel(spec, colorOverride) {
  const p = PROFILES[spec.profile];
  const W = spec.W;
  const g = carGeometries(spec.profile, W);
  const color = colorOverride ?? spec.color ?? pick(SEDAN_COLORS);
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const bodyMesh = new THREE.Mesh(g.body, paintMat(color));
  bodyMesh.castShadow = true; bodyMesh.receiveShadow = true;
  body.add(bodyMesh);
  const glass = new THREE.Mesh(g.glass, glassMat);
  body.add(glass);
  body.add(new THREE.Mesh(g.heads, headMat));
  body.add(new THREE.Mesh(g.tails, tailMat));
  const topY = Math.max(...p.pts.map((q) => q[1]));
  if (spec.police) {
    const bar = new THREE.Group();
    const r = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.14, 0.3), sirenRed); r.position.x = 0.3;
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.14, 0.3), sirenBlue); b.position.x = -0.3;
    bar.add(r, b); bar.position.set(0, topY + 0.08, -0.2); body.add(bar);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, 0.18, 3.0), stdMat(0x0b3d91));
    stripe.position.set(0, 0.72, 0); body.add(stripe);
  }
  if (spec.taxi) {
    const sign = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.22, 0.3), stdMat(0xffffff, { emissive: 0xffe9a0, emissiveIntensity: 0.4 }));
    sign.position.set(0, topY + 0.12, -0.2); body.add(sign);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, 0.12, 3.6), stdMat(0x111111));
    stripe.position.set(0, 0.8, 0); body.add(stripe);
  }
  if (spec.profile === 'pickup') {
    const bed = new THREE.Mesh(new THREE.BoxGeometry(W - 0.25, 0.02, 1.8), darkMat);
    bed.position.set(0, 1.215, -1.75); body.add(bed);
    const bars = new THREE.Mesh(new THREE.BoxGeometry(W - 0.1, 0.08, 0.08), darkMat);
    bars.position.set(0, 1.55, -0.85); body.add(bars);
  }
  if (spec.profile === 'wedge' || spec.profile === 'super') {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(W - 0.2, 0.05, 0.35), stdMat(0x111111, { roughness: 0.4 }));
    wing.position.set(0, 1.02, -2.1); body.add(wing);
  }
  // detalles: parachoques trasero, escapes y retrovisores
  const rearZ = Math.min(...p.pts.map((q) => q[0]));
  const by = p.pts[0][1];
  const bumper = new THREE.Mesh(new THREE.BoxGeometry(W - 0.12, 0.2, 0.22), darkMat);
  bumper.position.set(0, by + 0.1, rearZ + 0.02); body.add(bumper);
  for (const sx of [-1, 1]) {
    const ex = new THREE.Mesh(exhaustGeo, rimMat); ex.position.set(sx * (W / 2 - 0.55), by + 0.12, rearZ - 0.06); body.add(ex);
    const mir = new THREE.Mesh(mirrorGeo, paintMat(color)); mir.position.set(sx * (W / 2 + 0.06), p.wind[1][1] + 0.08, p.wind[1][0] - 0.15); body.add(mir);
  }
  const wheels = [];
  const wx = W / 2 - 0.12;
  for (const [x, z, front] of [[wx, p.wf, true], [-wx, p.wf, true], [wx, p.wr, false], [-wx, p.wr, false]]) {
    const pivot = new THREE.Group(); pivot.position.set(x, p.wheelR, z);
    const spin = new THREE.Mesh(g.wheel, [tireMat, rimMat]); spin.castShadow = true;
    pivot.add(spin); root.add(pivot);
    wheels.push({ pivot, spin, front });
  }
  return { root, body, bodyMesh, wheels, color };
}

export function makePlaneModel() {
  const root = new THREE.Group();
  const body = new THREE.Group(); body.position.y = 1.25; root.add(body);
  const white = stdMat(0xf4f4f4, { roughness: 0.4, metalness: 0.2 });
  const red = stdMat(0xc8102e, { roughness: 0.4 });
  const fus = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.3, 7, 14).rotateX(Math.PI / 2), white);
  fus.castShadow = true; body.add(fus);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.6, 12).rotateX(Math.PI / 2), stdMat(0x333333));
  nose.position.z = 3.75; body.add(nose);
  const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.5, 3.5, 14, 1, true).rotateX(Math.PI / 2), red);
  stripe.position.set(0, -0.05, 0.6); stripe.scale.set(1, 0.6, 1); body.add(stripe);
  const cab = new THREE.Mesh(new THREE.SphereGeometry(0.62, 14, 10), glassMat);
  cab.scale.set(1, 0.75, 1.7); cab.position.set(0, 0.45, 1.3); body.add(cab);
  const wing = new THREE.Mesh(new THREE.BoxGeometry(11, 0.14, 1.6), white);
  wing.position.set(0, 0.85, 0.9); wing.castShadow = true; body.add(wing);
  for (const sx of [-1, 1]) {
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.15, 1.6), red); tip.position.set(sx * 5.3, 0.85, 0.9); body.add(tip);
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.4, 0.12), white);
    strut.position.set(sx * 1.6, 0.2, 0.9); strut.rotation.z = sx * 0.9; body.add(strut);
  }
  const ht = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.1, 1.0), white); ht.position.set(0, 0.1, -3.2); body.add(ht);
  const vt = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.5, 1.1), red); vt.position.set(0, 0.75, -3.25); vt.rotation.x = -0.3; body.add(vt);
  const prop = new THREE.Group(); prop.position.z = 4.05; body.add(prop);
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.2, 0.04), stdMat(0x222222)); prop.add(blade);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(1.1, 20), new THREE.MeshBasicMaterial({ color: 0x888888, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false }));
  prop.add(disc);
  const wheelG = new THREE.CylinderGeometry(0.25, 0.25, 0.15, 12).rotateZ(Math.PI / 2);
  for (const [x, z] of [[0, 2.4], [1.1, -0.2], [-1.1, -0.2]]) {
    const w = new THREE.Mesh(wheelG, tireMat); w.position.set(x, -1.0, z); body.add(w);
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.6, 0.06), stdMat(0x666666)); leg.position.set(x * 0.8, -0.7, z); body.add(leg);
  }
  return { root, body, prop, bodyMesh: fus };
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

// ---------- Personas ----------
const unitBox = new THREE.BoxGeometry(1, 1, 1);
const SKINS = [0x8d5524, 0xc68642, 0xe0ac69, 0x5c3a21, 0xf1c27d, 0x3d2210, 0xa0673a];
const SHIRTS = [0xffffff, 0x2a9d8f, 0xe76f51, 0xf4a261, 0x264653, 0xe9c46a, 0x3a86ff, 0xff006e, 0x8338ec, 0x06d6a0, 0xffbe0b];
const PANTS = [0x1d3557, 0x3d405b, 0xc2b280, 0x222222, 0x6b705c, 0xf1faee];
const HAIRS = [0x111111, 0x2b1b0f, 0x4a2c17, 0x8a6a3a, 0x222222];

export function makeHuman(o = {}) {
  const shirt = o.shirt ?? pick(SHIRTS), pants = o.pants ?? pick(PANTS);
  const skin = o.skin ?? pick(SKINS), hair = o.hair ?? pick(HAIRS);
  const root = new THREE.Group();
  const mk = (w, h, d, color, x, y, z, parent) => {
    const m = new THREE.Mesh(unitBox, stdMat(color));
    m.scale.set(w, h, d); m.position.set(x, y, z); m.castShadow = true; parent.add(m); return m;
  };
  const legL = new THREE.Group(); legL.position.set(0.12, 0.95, 0); root.add(legL);
  mk(0.21, 0.95, 0.25, pants, 0, -0.47, 0, legL);
  const legR = new THREE.Group(); legR.position.set(-0.12, 0.95, 0); root.add(legR);
  mk(0.21, 0.95, 0.25, pants, 0, -0.47, 0, legR);
  const torso = new THREE.Group(); torso.position.y = 0.95; root.add(torso);
  mk(0.5, 0.64, 0.28, shirt, 0, 0.33, 0, torso);
  mk(0.26, 0.28, 0.27, skin, 0, 0.82, 0, torso);
  mk(0.28, 0.09, 0.29, hair, 0, 0.99, -0.01, torso);
  const armL = new THREE.Group(); armL.position.set(0.33, 0.6, 0); torso.add(armL);
  mk(0.14, 0.64, 0.16, skin, 0, -0.3, 0, armL);
  const armR = new THREE.Group(); armR.position.set(-0.33, 0.6, 0); torso.add(armR);
  mk(0.14, 0.64, 0.16, skin, 0, -0.3, 0, armR);
  const gun = mk(0.07, 0.3, 0.12, 0x111111, 0, -0.62, 0.06, armR);
  gun.visible = false;
  if (o.cap) mk(0.3, 0.08, 0.36, o.cap, 0, 1.04, 0.04, torso);
  return { root, legL, legR, armL, armR, torso, gun };
}

export function animateHuman(m, phase, amp, aiming) {
  const s = Math.sin(phase) * amp;
  m.legL.rotation.x = s;
  m.legR.rotation.x = -s;
  m.armL.rotation.x = -s * 0.8;
  m.armR.rotation.x = aiming ? -Math.PI / 2 : s * 0.8;
}

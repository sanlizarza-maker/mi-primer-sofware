import * as THREE from 'three';
import { G } from './state.js';
import { rand } from './util.js';

const VS = `
attribute float size; attribute vec4 pcolor; varying vec4 vC; uniform float uScale;
void main(){ vC = pcolor; vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = size * uScale / max(0.1, -mv.z); gl_Position = projectionMatrix * mv; }`;
const FS = `
varying vec4 vC;
void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c); if(d > 0.5) discard;
  float a = vC.a * (1.0 - smoothstep(0.15, 0.5, d)); gl_FragColor = vec4(vC.rgb, a); }`;

class Particles {
  constructor(max, additive) {
    this.max = max; this.next = 0;
    this.pos = new Float32Array(max * 3); this.col = new Float32Array(max * 4); this.size = new Float32Array(max);
    this.vel = new Float32Array(max * 3); this.life = new Float32Array(max); this.maxLife = new Float32Array(max);
    this.grow = new Float32Array(max); this.grav = new Float32Array(max); this.alpha = new Float32Array(max); this.drag = new Float32Array(max);
    this.geo = new THREE.BufferGeometry();
    this.aPos = new THREE.BufferAttribute(this.pos, 3); this.aPos.setUsage(THREE.DynamicDrawUsage);
    this.aCol = new THREE.BufferAttribute(this.col, 4); this.aCol.setUsage(THREE.DynamicDrawUsage);
    this.aSize = new THREE.BufferAttribute(this.size, 1); this.aSize.setUsage(THREE.DynamicDrawUsage);
    this.geo.setAttribute('position', this.aPos); this.geo.setAttribute('pcolor', this.aCol); this.geo.setAttribute('size', this.aSize);
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uScale: G.pointScale }, vertexShader: VS, fragmentShader: FS,
      transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.points = new THREE.Points(this.geo, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
    G.scene.add(this.points);
    this.active = 0;
  }
  emit(x, y, z, vx, vy, vz, life, size, r, g, b, a, grow = 0, grav = 0, drag = 0) {
    const i = this.next; this.next = (this.next + 1) % this.max;
    const i3 = i * 3, i4 = i * 4;
    this.pos[i3] = x; this.pos[i3 + 1] = y; this.pos[i3 + 2] = z;
    this.vel[i3] = vx; this.vel[i3 + 1] = vy; this.vel[i3 + 2] = vz;
    this.col[i4] = r; this.col[i4 + 1] = g; this.col[i4 + 2] = b; this.col[i4 + 3] = a;
    this.alpha[i] = a; this.life[i] = life; this.maxLife[i] = life; this.size[i] = size;
    this.grow[i] = grow; this.grav[i] = grav; this.drag[i] = drag;
    this.active = 1.5;
  }
  update(dt) {
    if (this.active <= 0) return;
    let any = false;
    for (let i = 0; i < this.max; i++) {
      if (this.life[i] <= 0) continue;
      this.life[i] -= dt;
      if (this.life[i] <= 0) { this.size[i] = 0; continue; }
      any = true;
      const i3 = i * 3;
      const dr = 1 - this.drag[i] * dt;
      this.vel[i3] *= dr; this.vel[i3 + 2] *= dr;
      this.vel[i3 + 1] = this.vel[i3 + 1] * dr - this.grav[i] * dt;
      this.pos[i3] += this.vel[i3] * dt; this.pos[i3 + 1] += this.vel[i3 + 1] * dt; this.pos[i3 + 2] += this.vel[i3 + 2] * dt;
      if (this.pos[i3 + 1] < -1) this.pos[i3 + 1] = -1;
      this.size[i] += this.grow[i] * dt;
      this.col[i * 4 + 3] = this.alpha[i] * Math.min(1, (this.life[i] / this.maxLife[i]) * 1.5);
    }
    if (!any) this.active -= dt;
    this.aPos.needsUpdate = true; this.aCol.needsUpdate = true; this.aSize.needsUpdate = true;
  }
}

let fireP, smokeP, tracers, flashLight, decals = [], decalIdx = 0;
let skids = null, skIdx = 0;
const SKN = 600, skM = new THREE.Matrix4(), skQ = new THREE.Quaternion(), skS = new THREE.Vector3(1, 1, 1), skP = new THREE.Vector3(), skY = new THREE.Vector3(0, 1, 0);
export function skidMark(x, y, z, heading) {
  if (!skids) return;
  skQ.setFromAxisAngle(skY, heading); skP.set(x, y + 0.11, z);
  skM.compose(skP, skQ, skS);
  skids.setMatrixAt(skIdx, skM); skIdx = (skIdx + 1) % SKN;
  skids.count = Math.max(skids.count, skIdx === 0 ? SKN : skIdx);
  skids.instanceMatrix.needsUpdate = true;
}
const TR = 64;
let trPos, trCol, trLife, trGeo, trIdx = 0;

export function initEffects() {
  fireP = new Particles(1400, true);
  smokeP = new Particles(1400, false);
  trPos = new Float32Array(TR * 6); trCol = new Float32Array(TR * 6); trLife = new Float32Array(TR);
  trGeo = new THREE.BufferGeometry();
  trGeo.setAttribute('position', new THREE.BufferAttribute(trPos, 3));
  trGeo.setAttribute('color', new THREE.BufferAttribute(trCol, 3));
  tracers = new THREE.LineSegments(trGeo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  tracers.frustumCulled = false;
  G.scene.add(tracers);
  flashLight = new THREE.PointLight(0xffaa55, 0, 40, 2);
  G.scene.add(flashLight);
  // marcas de llanta: una sola malla instanciada (anillo circular)
  skids = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.26, 0.55).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x0a0a0a, transparent: true, opacity: 0.5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }), SKN);
  skids.count = 0; skids.frustumCulled = false; G.scene.add(skids);
  const dg = new THREE.CircleGeometry(1, 16).rotateX(-Math.PI / 2);
  for (let i = 0; i < 40; i++) {
    const m = new THREE.Mesh(dg, new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }));
    m.visible = false; G.scene.add(m); decals.push(m);
  }
}

let flashT = 0, flashI = 0;
export function flash(pos, intensity, dur = 0.08, color = 0xffaa55) {
  if (intensity < flashI * (flashT > 0 ? 1 : 0)) return;
  flashLight.position.copy(pos); flashLight.color.setHex(color);
  flashI = intensity; flashT = dur; flashLight.userData.dur = dur;
}

export function tracer(a, b) {
  const i = trIdx; trIdx = (trIdx + 1) % TR;
  trPos.set([a.x, a.y, a.z, b.x, b.y, b.z], i * 6);
  trLife[i] = 0.07;
}

export function decal(x, y, z, r, color, op = 0.85) {
  const m = decals[decalIdx]; decalIdx = (decalIdx + 1) % decals.length;
  m.position.set(x, y + 0.13, z); m.scale.setScalar(r); m.rotation.y = Math.random() * 6;
  m.material.color.setHex(color); m.material.opacity = op; m.visible = true;
}

export function muzzle(pos) {
  for (let i = 0; i < 3; i++) fireP.emit(pos.x, pos.y, pos.z, rand(-1, 1), rand(-1, 1), rand(-1, 1), 0.05, rand(0.3, 0.5), 1, 0.8, 0.3, 1);
  flash(pos, 6, 0.05, 0xffcc66);
}
export function sparks(pos, n = 8) {
  for (let i = 0; i < n; i++) fireP.emit(pos.x, pos.y, pos.z, rand(-4, 4), rand(1, 5), rand(-4, 4), rand(0.2, 0.45), rand(0.06, 0.12), 1, 0.75, 0.3, 1, 0, 12);
}
export function dust(pos, n = 5) {
  for (let i = 0; i < n; i++) smokeP.emit(pos.x, pos.y, pos.z, rand(-1, 1), rand(0.5, 2), rand(-1, 1), rand(0.5, 1), rand(0.2, 0.4), 0.6, 0.57, 0.5, 0.6, 0.8);
}
export function blood(pos, n = 10) {
  for (let i = 0; i < n; i++) smokeP.emit(pos.x, pos.y, pos.z, rand(-2, 2), rand(0, 3), rand(-2, 2), rand(0.3, 0.6), rand(0.08, 0.18), 0.5, 0, 0, 0.95, 0, 9);
}
export function smoke(pos, dark = 0.25, size = 1) {
  smokeP.emit(pos.x + rand(-0.4, 0.4), pos.y, pos.z + rand(-0.4, 0.4), rand(-0.3, 0.3), rand(1.5, 3), rand(-0.3, 0.3), rand(1.5, 2.5), size * rand(0.6, 1), dark, dark, dark, 0.55, 1.5 * size, 0, 0.3);
}
export function fire(pos, size = 1) {
  fireP.emit(pos.x + rand(-0.5, 0.5) * size, pos.y, pos.z + rand(-0.5, 0.5) * size, rand(-0.3, 0.3), rand(2, 4), rand(-0.3, 0.3), rand(0.3, 0.6), size * rand(0.6, 1.1), 1, rand(0.35, 0.6), 0.1, 0.9, -0.5);
}
export function foam(pos, sp = 10, vx = 0, vz = 0) {
  smokeP.emit(pos.x + rand(-0.3, 0.3), pos.y, pos.z + rand(-0.3, 0.3), vx + rand(-0.6, 0.6), rand(0.4, 1.0) + sp * 0.02, vz + rand(-0.6, 0.6), rand(0.5, 1.0), rand(0.25, 0.45) + sp * 0.008, 0.95, 0.97, 1, 0.5, 0.9, 3, 0.4);
}
export function exhaust(pos) {
  smokeP.emit(pos.x, pos.y, pos.z, rand(-0.3, 0.3), rand(0.2, 0.6), rand(-0.3, 0.3), 0.6, 0.25, 0.8, 0.8, 0.8, 0.25, 1.2);
}
export function explosionFx(pos, scale = 1) {
  for (let i = 0; i < 70; i++) {
    const th = Math.random() * Math.PI * 2, ph = Math.random() * Math.PI * 0.6, sp = rand(4, 13) * scale;
    fireP.emit(pos.x, pos.y + 0.5, pos.z, Math.cos(th) * Math.sin(ph) * sp, Math.cos(ph) * sp * 0.8, Math.sin(th) * Math.sin(ph) * sp,
      rand(0.5, 1.1), rand(1.5, 3.2) * scale, 1, rand(0.4, 0.8), 0.1, 1, 2.5, -1, 2.5);
  }
  for (let i = 0; i < 45; i++) {
    smokeP.emit(pos.x + rand(-2, 2), pos.y + rand(0, 2), pos.z + rand(-2, 2), rand(-3, 3), rand(2, 7), rand(-3, 3),
      rand(2.5, 4.5), rand(2, 3.5) * scale, 0.12, 0.11, 0.1, 0.75, 2.5, -0.5, 0.8);
  }
  sparks(pos, 30);
  flash(new THREE.Vector3(pos.x, pos.y + 2, pos.z), 60, 0.35, 0xff8833);
  decal(pos.x, 0, pos.z, 3.5 * scale, 0x0a0a0a, 0.8);
}

export function updateEffects(dt) {
  fireP.update(dt); smokeP.update(dt);
  let any = false;
  for (let i = 0; i < TR; i++) {
    if (trLife[i] > 0) {
      trLife[i] -= dt; any = true;
      const k = Math.max(0, trLife[i] / 0.07);
      trCol.set([1 * k, 0.85 * k, 0.4 * k, 1 * k, 0.85 * k, 0.4 * k], i * 6);
      if (trLife[i] <= 0) trCol.fill(0, i * 6, i * 6 + 6);
    }
  }
  if (any) { trGeo.attributes.position.needsUpdate = true; trGeo.attributes.color.needsUpdate = true; }
  if (flashT > 0) {
    flashT -= dt;
    flashLight.intensity = Math.max(0, flashI * (flashT / (flashLight.userData.dur || 0.1)));
    if (flashT <= 0) { flashLight.intensity = 0; flashI = 0; }
  }
}

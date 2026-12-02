import * as THREE from 'three';
import { G } from './state.js';
import { makeCarModel, makePlaneModel, CAR_SPECS, burntMat, headMat } from './models.js';
import { groundHeight, BOUNDS, PIER, WATER_Y } from './world.js';
import { resolveCircle, pointInside } from './collision.js';
import { clamp, wrapAngle, lerp } from './util.js';
import { sfx } from './audio.js';
import { smoke, fire, sparks, exhaust } from './effects.js';
import { explodeAt, addCrime, camVolume } from './combat.js';

const res = { hit: false, nx: 0, nz: 0 };
const tmp = { x: 0, z: 0 };

export class Vehicle {
  constructor(key, x, z, h, opts = {}) {
    this.key = key; this.spec = CAR_SPECS[key]; this.isPlane = !!this.spec.plane;
    this.parts = this.isPlane ? makePlaneModel() : makeCarModel(this.spec, opts.color);
    this.root = this.parts.root; this.root.userData.entity = this;
    this.pos = new THREE.Vector3(x, groundHeight(x, z), z);
    this.heading = h; this.vel = new THREE.Vector3();
    this.steer = 0; this.hp = this.spec.hp; this.maxHp = this.spec.hp;
    this.dead = false; this.burn = -1; this.driver = null; this.ai = null; this.deadTime = 0;
    this.pitch = 0; this.roll = 0; this.throttle = 0; this.airSpeed = 0; this.onGround = true;
    this.wheelSpin = 0; this.lean = 0; this.tilt = 0; this.lastVf = 0; this.persistent = !!opts.persistent; this.mission = false;
    this.lastHitBy = null; this.smokeT = 0;
    G.scene.add(this.root); G.vehicles.push(this);
    this.sync();
  }
  get speed() { return Math.hypot(this.vel.x, this.vel.z); }
  fwdSpeed() { return this.vel.x * Math.sin(this.heading) + this.vel.z * Math.cos(this.heading); }

  update(dt, c) {
    if (this.isPlane) this.updatePlane(dt, c); else this.updateCar(dt, c);
    this.updateDamage(dt);
    this.sync();
  }

  updateCar(dt, c) {
    const s = this.spec;
    const sh = Math.sin(this.heading), ch = Math.cos(this.heading);
    let vf = this.vel.x * sh + this.vel.z * ch;
    let vr = this.vel.x * -ch + this.vel.z * sh;
    const thr = this.dead || !c ? 0 : c.throttle;
    const hb = !c || this.dead ? true : !!c.handbrake;
    if (thr > 0) {
      if (vf < -0.5) vf += s.brake * thr * dt;
      else vf += s.accel * thr * Math.max(0, 1 - vf / s.maxSpeed) * dt;
    } else if (thr < 0) {
      if (vf > 0.5) vf += s.brake * thr * dt;
      else if (vf > -s.maxSpeed * 0.3) vf += s.accel * 0.6 * thr * dt;
    } else {
      const roll = 2.2 * dt;
      vf = Math.abs(vf) < roll ? 0 : vf - Math.sign(vf) * roll;
    }
    vf -= vf * Math.abs(vf) * 0.0006 * dt;
    if (hb) { const b = (c ? 9 : 14) * dt; vf = Math.abs(vf) < b ? 0 : vf - Math.sign(vf) * b; }
    const grip = hb && c ? 1.8 : s.grip;
    vr *= Math.exp(-grip * dt);
    const target = (c && !this.dead ? c.steer : 0) * s.steer / (1 + Math.abs(vf) / 28);
    this.steer += (target - this.steer) * Math.min(1, dt * 8);
    const yaw = (vf * Math.tan(this.steer) / 2.7) * (hb && c ? 1.4 : 1);
    this.vel.x = sh * vf - ch * vr;
    this.vel.z = ch * vf + sh * vr;
    this.heading = wrapAngle(this.heading - yaw * dt);
    this.pos.x += this.vel.x * dt; this.pos.z += this.vel.z * dt;
    this.collideStatic();
    this.pos.y = groundHeight(this.pos.x, this.pos.z);
    const acc = (vf - this.lastVf) / Math.max(dt, 1e-4); this.lastVf = vf;
    this.tilt = lerp(this.tilt, clamp(-acc * 0.004, -0.06, 0.06), Math.min(1, dt * 6));
    this.lean = lerp(this.lean, clamp(yaw * vf * 0.004, -0.09, 0.09), Math.min(1, dt * 6));
    this.wheelSpin += (vf * dt) / s.wheelR;
    // agua profunda
    if (this.pos.y < WATER_Y - 0.6 && !this.dead) { this.hp = 0; this.burn = 0.01; }
    if (c && thr !== 0 && Math.random() < 0.3 && this.driver === 'player') {
      exhaust({ x: this.pos.x - sh * s.L * 0.5, y: this.pos.y + 0.35, z: this.pos.z - ch * s.L * 0.5 });
    }
  }

  collideStatic() {
    const sh = Math.sin(this.heading), ch = Math.cos(this.heading);
    const off = this.spec.L * 0.27, r = this.spec.W * 0.55;
    let hit = false, nx = 0, nz = 0;
    for (const sg of [1, -1]) {
      tmp.x = this.pos.x + sh * off * sg; tmp.z = this.pos.z + ch * off * sg;
      const ox = tmp.x, oz = tmp.z;
      if (resolveCircle(tmp, r, this.pos.y + 0.5, res)) {
        this.pos.x += tmp.x - ox; this.pos.z += tmp.z - oz; hit = true; nx += res.nx; nz += res.nz;
      }
    }
    // límites del mapa
    const onP = this.pos.x > PIER.x0 && Math.abs(this.pos.z - PIER.z) < PIER.hw;
    const maxX = onP ? PIER.x1 - 3 : BOUNDS.maxX;
    if (this.pos.x > maxX) { this.pos.x = maxX; nx -= 1; hit = true; }
    if (this.pos.x < BOUNDS.minX) { this.pos.x = BOUNDS.minX; nx += 1; hit = true; }
    if (this.pos.z > BOUNDS.maxZ) { this.pos.z = BOUNDS.maxZ; nz -= 1; hit = true; }
    if (this.pos.z < BOUNDS.minZ) { this.pos.z = BOUNDS.minZ; nz += 1; hit = true; }
    if (hit) {
      const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l;
      const vn = this.vel.x * nx + this.vel.z * nz;
      if (vn < 0) {
        this.vel.x -= 1.3 * vn * nx; this.vel.z -= 1.3 * vn * nz;
        this.vel.x *= 0.9; this.vel.z *= 0.9;
        if (-vn > 7) {
          this.damage((-vn - 7) * 14, this.driver === 'player' ? 'self' : null);
          sfx('crash', camVolume(this.pos.x, this.pos.y, this.pos.z) * Math.min(1, -vn / 25));
          sparks({ x: this.pos.x - nx * 2, y: this.pos.y + 0.6, z: this.pos.z - nz * 2 }, 10);
          if (this.driver === 'player') G.shake = Math.max(G.shake, Math.min(1, -vn / 30));
        }
      }
    }
    return hit;
  }

  updatePlane(dt, c) {
    const s = this.spec; c = c || {};
    if (!this.dead) this.throttle = clamp(this.throttle + (c.throttle || 0) * 0.55 * dt, 0, 1);
    else this.throttle = 0;
    const eff = clamp((this.airSpeed - 8) / 22, 0, 1);
    const gh = groundHeight(this.pos.x, this.pos.z);
    const drag = 0.0035 * this.airSpeed * this.airSpeed + (this.onGround ? (c.brake ? 8 : 0.5) : 0);
    this.airSpeed += (this.throttle * s.thrust - drag - Math.sin(this.pitch) * 9.8) * dt;
    this.airSpeed = Math.max(0, this.airSpeed);
    if (this.onGround) {
      this.heading = wrapAngle(this.heading - (c.roll || 0) * 0.7 * dt * Math.min(1, this.airSpeed / 4) - (c.yaw || 0) * 0.5 * dt * Math.min(1, this.airSpeed / 4));
      this.roll *= Math.max(0, 1 - 6 * dt);
      this.pitch += (c.pitch || 0) * 0.8 * eff * dt;
      if (this.pitch < 0) this.pitch = 0;
    } else {
      this.pitch += (c.pitch || 0) * 1.0 * Math.max(0.3, eff) * dt;
      this.roll += (c.roll || 0) * 1.9 * Math.max(0.3, eff) * dt;
      if (!c.roll) this.roll -= this.roll * 0.9 * dt;
      this.heading = wrapAngle(this.heading + (-(c.yaw || 0) * 0.55 - Math.sin(this.roll) * 0.95) * eff * dt);
    }
    this.roll = clamp(this.roll, -1.35, 1.35);
    this.pitch = clamp(this.pitch, -1.1, 1.1);
    const cp = Math.cos(this.pitch);
    const sink = this.airSpeed < s.stall ? (1 - this.airSpeed / s.stall) * 14 : 0;
    this.vel.set(Math.sin(this.heading) * cp * this.airSpeed, Math.sin(this.pitch) * this.airSpeed - sink, Math.cos(this.heading) * cp * this.airSpeed);
    if (this.onGround && this.vel.y < 0) this.vel.y = 0;
    this.pos.addScaledVector(this.vel, dt);
    if (this.pos.y <= gh) {
      const impact = this.vel.y;
      if (!this.onGround && (impact < -9 || Math.abs(this.roll) > 0.55 || this.pitch < -0.3)) { this.pos.y = gh; this.crash(); return; }
      this.pos.y = gh;
      if (!this.onGround && gh < WATER_Y - 0.2) { this.crash(); return; }
      this.onGround = true;
    } else if (this.pos.y > gh + 0.4) this.onGround = false;
    if (this.onGround && gh < WATER_Y - 0.2 && this.airSpeed > 3) { this.crash(); return; }
    // edificios
    const sh = Math.sin(this.heading), ch = Math.cos(this.heading);
    const rx = -ch * Math.cos(this.roll), rz = sh * Math.cos(this.roll), ry = Math.sin(this.roll);
    const chk = (x, y, z) => { const col = pointInside(x, z, y); return col && y < col.h; };
    if (!this.dead && (chk(this.pos.x + sh * 3, this.pos.y + 1, this.pos.z + ch * 3) || chk(this.pos.x + rx * 5, this.pos.y + 2 - ry * 5, this.pos.z + rz * 5) || chk(this.pos.x - rx * 5, this.pos.y + 2 + ry * 5, this.pos.z - rz * 5))) {
      if (this.onGround && this.airSpeed < 8) {
        this.pos.x -= this.vel.x * dt * 2; this.pos.z -= this.vel.z * dt * 2; this.airSpeed = 0;
      } else { this.crash(); return; }
    }
    // límites lejanos
    if (Math.abs(this.pos.x) > 1450 || Math.abs(this.pos.z) > 1450) this.heading = wrapAngle(this.heading + Math.PI * dt * 0.5);
    if (this.pos.y > 700) this.pitch = Math.min(this.pitch, 0);
    this.parts.prop.rotation.z += (5 + this.throttle * 60) * dt;
  }

  crash() {
    this.vel.set(0, 0, 0); this.airSpeed = 0;
    this.hp = 0; this.explode();
  }

  damage(a, src) {
    if (this.dead || a <= 0) return;
    this.hp -= a;
    if (src) this.lastHitBy = src;
    if (src === 'player') {
      if (this.ai && this.ai.mode === 'traffic') this.ai.panic = 12;
      if (this.spec.police && Math.random() < 0.15) addCrime(1);
    }
    if (this.hp <= 0) { this.hp = 0; if (this.burn < 0) this.burn = 4.5; }
  }

  updateDamage(dt) {
    if (this.dead) {
      this.deadTime += dt;
      if (this.deadTime < 25 && Math.random() < 0.15) smoke({ x: this.pos.x, y: this.pos.y + 1.2, z: this.pos.z }, 0.1, 1.4);
      return;
    }
    const ratio = this.hp / this.maxHp;
    this.smokeT -= dt;
    if (ratio < 0.4 && this.smokeT <= 0) {
      this.smokeT = ratio < 0.2 ? 0.05 : 0.15;
      const sh = Math.sin(this.heading), ch = Math.cos(this.heading);
      smoke({ x: this.pos.x + sh * 1.5, y: this.pos.y + 1.1, z: this.pos.z + ch * 1.5 }, ratio < 0.2 ? 0.15 : 0.5, 0.8);
    }
    if (this.burn >= 0) {
      this.burn -= dt;
      const sh = Math.sin(this.heading), ch = Math.cos(this.heading);
      for (let i = 0; i < 3; i++) fire({ x: this.pos.x + sh * 1.4, y: this.pos.y + 1.0, z: this.pos.z + ch * 1.4 }, 1.2);
      if (this.burn <= 0) this.explode();
    }
  }

  explode() {
    if (this.dead) return;
    this.dead = true; this.hp = 0; this.burn = -1; this.deadTime = 0;
    if (this.parts.bodyMesh) this.parts.bodyMesh.material = burntMat;
    this.vel.x *= 0.3; this.vel.z *= 0.3;
    if (this.spec.police && this.lastHitBy === 'player') addCrime(2);
    const src = this.lastHitBy === 'player' || this.driver === 'player' ? 'player' : null;
    explodeAt(this.pos.clone().setY(this.pos.y + 0.8), src, this.isPlane ? 1.4 : 1);
    if (this.ai) this.ai.mode = 'dead';
  }

  sync() {
    this.root.position.copy(this.pos);
    if (this.isPlane) {
      this.root.rotation.set(-this.pitch, this.heading, this.roll, 'YXZ');
      return;
    }
    this.root.rotation.set(0, this.heading, 0);
    this.parts.body.rotation.set(this.tilt, 0, this.lean);
    for (const w of this.parts.wheels) {
      w.spin.rotation.x = this.wheelSpin;
      if (w.front) w.pivot.rotation.y = -this.steer;
    }
  }

  remove() {
    G.scene.remove(this.root);
    const i = G.vehicles.indexOf(this);
    if (i >= 0) G.vehicles.splice(i, 1);
    this.removed = true;
  }
}

// Colisiones entre vehículos y con peatones/jugador
export function vehicleInteractions(dt) {
  const V = G.vehicles;
  for (let i = 0; i < V.length; i++) {
    const a = V[i];
    if (a.isPlane && !a.onGround) continue;
    for (let j = i + 1; j < V.length; j++) {
      const b = V[j];
      if (b.isPlane && !b.onGround) continue;
      const dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z;
      if (Math.abs(dx) > 6 || Math.abs(dz) > 6) continue;
      // dos círculos por coche
      let best = null;
      const ca = circles(a), cb = circles(b);
      for (const p of ca) for (const q of cb) {
        const ex = q.x - p.x, ez = q.z - p.z, R = p.r + q.r, d2 = ex * ex + ez * ez;
        if (d2 < R * R) { const d = Math.sqrt(d2) || 0.01; const pen = R - d; if (!best || pen > best.pen) best = { nx: ex / d, nz: ez / d, pen }; }
      }
      if (!best) continue;
      const ma = a.isPlane ? 2 : a.spec.hp / 900, mb = b.isPlane ? 2 : b.spec.hp / 900;
      const wa = mb / (ma + mb), wb = ma / (ma + mb);
      a.pos.x -= best.nx * best.pen * wa; a.pos.z -= best.nz * best.pen * wa;
      b.pos.x += best.nx * best.pen * wb; b.pos.z += best.nz * best.pen * wb;
      const rv = (b.vel.x - a.vel.x) * best.nx + (b.vel.z - a.vel.z) * best.nz;
      if (rv < 0) {
        const imp = -1.4 * rv;
        a.vel.x -= best.nx * imp * wa; a.vel.z -= best.nz * imp * wa;
        b.vel.x += best.nx * imp * wb; b.vel.z += best.nz * imp * wb;
        if (-rv > 6) {
          const dmg = (-rv - 6) * 12;
          const srcA = b.driver === 'player' ? 'player' : null, srcB = a.driver === 'player' ? 'player' : null;
          a.damage(dmg * wa * 2, srcA); b.damage(dmg * wb * 2, srcB);
          sfx('crash', camVolume(a.pos.x, a.pos.y, a.pos.z) * Math.min(1, -rv / 20));
          sparks({ x: (a.pos.x + b.pos.x) / 2, y: a.pos.y + 0.7, z: (a.pos.z + b.pos.z) / 2 }, 12);
          if (a.driver === 'player' || b.driver === 'player') G.shake = Math.max(G.shake, Math.min(1, -rv / 25));
        }
      }
    }
  }
  // peatones atropellados
  for (const v of V) {
    const sp = v.speed;
    if (v.isPlane && !v.onGround) continue;
    for (const p of G.peds) {
      if (p.dead && !p.fly) continue;
      const dx = p.pos.x - v.pos.x, dz = p.pos.z - v.pos.z;
      if (dx * dx + dz * dz > 16) continue;
      if (p.pos.y > v.pos.y + 1.5) continue;
      for (const c of circles(v)) {
        const ex = p.pos.x - c.x, ez = p.pos.z - c.z, R = c.r + 0.35, d2 = ex * ex + ez * ez;
        if (d2 < R * R) {
          const d = Math.sqrt(d2) || 0.01;
          if (sp > 5 && !p.dead) {
            p.hitByCar(v, sp);
          } else { p.pos.x = c.x + (ex / d) * R; p.pos.z = c.z + (ez / d) * R; }
          break;
        }
      }
    }
  }
}

export function circles(v) {
  if (v.isPlane) return [{ x: v.pos.x, z: v.pos.z, r: 2.5 }];
  const sh = Math.sin(v.heading), ch = Math.cos(v.heading), off = v.spec.L * 0.27, r = v.spec.W * 0.55;
  return [{ x: v.pos.x + sh * off, z: v.pos.z + ch * off, r }, { x: v.pos.x - sh * off, z: v.pos.z - ch * off, r }];
}

export function setPoliceLights(t) {
  // se maneja en ai.js
}
export { headMat };

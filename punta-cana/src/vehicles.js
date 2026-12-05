import * as THREE from 'three';
import { G } from './state.js';
import { makeCarModel, makePlaneModel, makeBoatModel, CAR_SPECS, burntMat, headMat, tailMat, brakeMat, driverGeo, crackedGlassMat } from './models.js';
import { groundHeight, BOUNDS, clampLand, PIER, WATER_Y, waterUniforms, ISLANDS, islandNorm } from './world.js';
import { resolveCircle, pointInside } from './collision.js';
import { pushOutDoors } from './interiors.js';
import { clamp, wrapAngle, lerp } from './util.js';
import { sfx } from './audio.js';
import { smoke, fire, sparks, exhaust, foam, dust, skidMark } from './effects.js';
import { explodeAt, addCrime, camVolume } from './combat.js';

const res = { hit: false, nx: 0, nz: 0 };
const _dv = new THREE.Vector3();
const tmp = { x: 0, z: 0 };
// Mismas olas que el shader del agua
export function waveH(x, z, t) {
  return Math.sin(x * 0.045 + t * 1.1) * 0.22 + Math.sin(z * 0.06 - t * 0.9) * 0.16 + Math.sin((x + z) * 0.11 + t * 1.7) * 0.07 + Math.sin((x - z) * 0.21 + t * 2.3) * 0.03;
}
export const SHORE_X = 506; // a partir de aquí el agua es navegable

export class Vehicle {
  constructor(key, x, z, h, opts = {}) {
    this.key = key; this.spec = CAR_SPECS[key]; this.isPlane = !!this.spec.plane; this.isBoat = !!this.spec.boat;
    this.parts = this.isPlane ? makePlaneModel(this.spec) : this.isBoat ? makeBoatModel(this.spec, opts.color) : makeCarModel(this.spec, opts.color);
    this.root = this.parts.root; this.root.userData.entity = this;
    this.pos = new THREE.Vector3(x, this.isBoat ? WATER_Y : groundHeight(x, z), z);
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
    if (this.isPlane) this.updatePlane(dt, c); else if (this.isBoat) this.updateBoat(dt, c); else this.updateCar(dt, c);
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
    // nitro (solo el jugador)
    const boost = !!(c && c.nitro && this.nitro > 0 && thr > 0 && !this.dead);
    if (this.nitro === undefined) this.nitro = 1;
    this.nitro = boost ? Math.max(0, this.nitro - dt / 4) : Math.min(1, this.nitro + dt / 14);
    this.boosting = boost;
    const maxV = s.maxSpeed * (boost ? 1.22 : 1), acc = s.accel * (boost ? 1.9 : 1);
    if (thr > 0) {
      if (vf < -0.5) vf += s.brake * thr * dt;
      // curva de potencia: fuerte abajo, se suaviza cerca de la velocidad máxima
      else vf += acc * thr * Math.max(0, 1 - Math.pow(Math.max(0, vf) / maxV, 1.6)) * dt;
    } else if (thr < 0) {
      if (vf > 0.5) vf += s.brake * thr * dt;
      else if (vf > -s.maxSpeed * 0.3) vf += s.accel * 0.6 * thr * dt;
    } else {
      const roll = 2.0 * dt;
      vf = Math.abs(vf) < roll ? 0 : vf - Math.sign(vf) * roll;
    }
    vf -= vf * Math.abs(vf) * 0.00045 * dt;
    if (hb) { const b = (c ? 7 : 14) * dt; vf = Math.abs(vf) < b ? 0 : vf - Math.sign(vf) * b; }
    // agarre: carga aerodinámica a alta velocidad, menos agarre si ya está derrapando
    const slip = Math.abs(vr), pl = this.driver === 'player';
    let grip = s.grip * (1 + Math.min(0.35, Math.abs(vf) / 90));
    if (slip > (pl ? 6 : 4)) grip *= pl ? 0.78 : 0.55; // deslizando: el carro sigue derrapando (el jugador tiene control de estabilidad)
    if (pl && c && Math.abs(c.steer) < 0.1 && !hb) grip *= 1.35; // sin girar, el carro se endereza solo
    if (hb && c) grip = pl ? 2.0 : 1.3;
    if (c && thr > 0.5 && Math.abs(c.steer) > 0.4 && Math.abs(vf) > 12 && s.grip < 8.5) grip *= 0.7; // los muscle derrapan con potencia
    vr *= Math.exp(-grip * dt);
    // dirección: más rápida, menos ángulo a alta velocidad
    const steerIn = c && !this.dead ? c.steer : 0;
    const target = steerIn * s.steer / (1 + Math.abs(vf) / (pl ? 27 : 32));
    this.steer += (target - this.steer) * Math.min(1, dt * (Math.abs(target) > Math.abs(this.steer) ? (pl ? 7 : 9) : 12));
    let yaw = (vf * Math.tan(this.steer) / 2.7) * (hb && c ? 1.55 : 1);
    if (pl && !hb && !s.bike) {
      // límite de agarre lateral (~2.5 g): a alta velocidad gira firme pero ya no da latigazos ni trompos
      const maxYaw = (18 + s.grip * 1.0) / Math.max(5, Math.abs(vf));
      yaw = clamp(yaw, -maxYaw, maxYaw);
    }
    if (pl) { this.yawSm = lerp(this.yawSm || 0, yaw, Math.min(1, dt * 11)); yaw = this.yawSm; }
    // asistencia de contravolante: si derrapa, el carro tiende a alinearse con su trayectoria
    if (slip > 2 && Math.abs(vf) > 5 && !hb) yaw += clamp(vr * 0.12, -0.8, 0.8) * Math.sign(vf);
    // al derrapar con freno de mano la cola sale hacia fuera
    if (hb && c && Math.abs(vf) > 8) vr += yaw * vf * 0.05 * dt * 10;
    this.vel.x = sh * vf - ch * vr;
    this.vel.z = ch * vf + sh * vr;
    this.heading = wrapAngle(this.heading - yaw * dt);
    this.pos.x += this.vel.x * dt; this.pos.z += this.vel.z * dt;
    this.collideStatic();
    this.pos.y = groundHeight(this.pos.x, this.pos.z);
    const accel = (vf - this.lastVf) / Math.max(dt, 1e-4); this.lastVf = vf;
    this.tilt = lerp(this.tilt, clamp(-accel * 0.0045, -0.07, 0.07), Math.min(1, dt * 6));
    this.lean = lerp(this.lean, clamp(yaw * vf * 0.0045 + vr * 0.004, -0.1, 0.1), Math.min(1, dt * 6));
    this.wheelSpin += (vf * dt) / s.wheelR;
    if (s.bike) this.bikeLean = lerp(this.bikeLean || 0, clamp(yaw * Math.abs(vf) * 0.03, -0.42, 0.42), Math.min(1, dt * 5));
    // luces de freno
    const braking = !this.dead && ((thr < 0 && vf > 0.5) || (c && hb && Math.abs(vf) > 1));
    if (this.parts.tails) this.parts.tails.material = braking ? brakeMat : tailMat;
    // marcas de llanta y humo al derrapar
    const skidding = !this.dead && (slip > 3.2 || (hb && c && Math.abs(vf) > 6) || (braking && thr < 0 && vf > 22));
    this.skid = skidding ? Math.min(1, Math.max(slip / 10, Math.abs(vf) / 30)) : 0;
    if (skidding && this.pos.y > -0.3) {
      this.skidT = (this.skidT || 0) - dt;
      if (this.skidT <= 0) {
        this.skidT = 0.025;
        const wx = s.W / 2 - 0.15, wr = s.L * 0.3;
        for (const sg of [-1, 1]) skidMark(this.pos.x - sh * wr + ch * sg * wx, this.pos.y, this.pos.z - ch * wr - sh * sg * wx, this.heading);
        if (this.driver === 'player' && Math.random() < 0.5) dust({ x: this.pos.x - sh * wr, y: this.pos.y + 0.3, z: this.pos.z - ch * wr }, 1);
        // humo blanco de las llantas al derrapar fuerte
        if (this.driver === 'player' && !this.spec.bike && this.skid > 0.45 && Math.random() < 0.55) for (const sg of [-1, 1]) smoke({ x: this.pos.x - sh * wr + ch * sg * wx, y: this.pos.y + 0.25, z: this.pos.z - ch * wr - sh * sg * wx }, 0.82, 0.9 + this.skid * 0.8);
      }
    }
    // agua profunda
    if (this.pos.y < WATER_Y - 0.6 && !this.dead) { this.hp = 0; this.burn = 0.01; }
    if (c && thr !== 0 && Math.random() < 0.3 && this.driver === 'player') {
      exhaust({ x: this.pos.x - sh * s.L * 0.5, y: this.pos.y + 0.35, z: this.pos.z - ch * s.L * 0.5 });
    }
    if (boost) for (const sg of [-1, 1]) fire({ x: this.pos.x - sh * (s.L * 0.5 + 0.2) + ch * sg * (s.W / 2 - 0.55), y: this.pos.y + 0.4, z: this.pos.z - ch * (s.L * 0.5 + 0.2) - sh * sg * (s.W / 2 - 0.55) }, 0.35);
  }

  updateBoat(dt, c) {
    const s = this.spec;
    const sh = Math.sin(this.heading), ch = Math.cos(this.heading);
    let vf = this.vel.x * sh + this.vel.z * ch;
    let vr = this.vel.x * -ch + this.vel.z * sh;
    const thr = this.dead || !c ? 0 : c.throttle;
    if (thr > 0) vf += s.accel * thr * Math.max(0, 1 - vf / s.maxSpeed) * dt;
    else if (thr < 0) { if (vf > 0.5) vf += s.brake * thr * dt; else if (vf > -6) vf += s.accel * 0.4 * thr * dt; }
    // resistencia del agua
    vf -= vf * (0.35 + (c && c.handbrake ? 1.6 : 0)) * dt;
    vr *= Math.exp(-s.grip * dt);
    const shallow = this.pos.x < SHORE_X + 8;
    if (shallow) { vf *= Math.exp(-1.5 * dt); }
    const target = (c && !this.dead ? c.steer : 0);
    this.steer += (target - this.steer) * Math.min(1, dt * 5);
    const yaw = this.steer * s.steer * Math.min(1, Math.abs(vf) / 5) * Math.sign(vf || 1) * (1.15 - 0.4 * Math.min(1, Math.abs(vf) / s.maxSpeed));
    // al girar la popa derrapa hacia fuera
    vr += yaw * vf * 0.08 * dt;
    this.heading = wrapAngle(this.heading - yaw * dt);
    this.vel.x = sh * vf - ch * vr; this.vel.z = ch * vf + sh * vr;
    this.pos.x += this.vel.x * dt; this.pos.z += this.vel.z * dt;
    this.collideStatic();
    this.collidePier();
    this.collideIslands();
    // flotación sobre las olas
    const t = waterUniforms.uTime.value, hl = s.L * 0.4, hw = s.W * 0.45;
    const hF = waveH(this.pos.x + sh * hl, this.pos.z + ch * hl, t), hB = waveH(this.pos.x - sh * hl, this.pos.z - ch * hl, t);
    const hR = waveH(this.pos.x - ch * hw, this.pos.z + sh * hw, t), hL = waveH(this.pos.x + ch * hw, this.pos.z - sh * hw, t);
    const plane = Math.min(1, Math.max(0, vf) / (s.maxSpeed * 0.5));
    const ty = WATER_Y + (hF + hB + hR + hL) / 4 - s.draft + plane * 0.12 - (this.dead ? Math.min(2.5, this.deadTime * 0.25) : 0);
    this.pos.y = lerp(this.pos.y, ty, Math.min(1, dt * 6));
    const bow = -plane * (1 - plane * 0.5) * 0.16;
    this.tilt = lerp(this.tilt, Math.atan2(hB - hF, hl * 2) + bow, Math.min(1, dt * 5));
    this.lean = lerp(this.lean, Math.atan2(hR - hL, hw * 2) * 0.8 + clamp(yaw * vf * 0.012, -0.3, 0.3), Math.min(1, dt * 5));
    // estela
    const sp = Math.abs(vf);
    if (sp > 3 && !this.dead && Math.random() < Math.min(0.8, sp / 15) * (this.driver === 'player' ? 1 : 0.4)) {
      const bx = this.pos.x - sh * s.L * 0.5, bz = this.pos.z - ch * s.L * 0.5;
      foam({ x: bx, y: WATER_Y + 0.15, z: bz }, sp, -sh * sp * 0.15, -ch * sp * 0.15);
      if (sp > 12 && Math.random() < 0.5) for (const sg of [-1, 1]) foam({ x: this.pos.x + sh * s.L * 0.3 + ch * sg * s.W * 0.55, y: WATER_Y + 0.1, z: this.pos.z + ch * s.L * 0.3 - sh * sg * s.W * 0.55 }, sp * 0.5, ch * sg * 2, -sh * sg * 2);
    }
    if (this.parts.rider) this.parts.rider.visible = this.driver === 'player';
  }

  // las islas son orilla: el barco encalla suave en la arena y choca con el muelle
  collideIslands() {
    if (this.pos.x < 650) return;
    for (const isl of ISLANDS) {
      const d = islandNorm(isl, this.pos.x, this.pos.z), lim = 0.98 + (this.spec.L || 4) * 0.5 / Math.min(isl.rx, isl.rz);
      if (d < lim && d > 0.01) {
        const k = lim / d;
        const nx0 = this.pos.x, nz0 = this.pos.z;
        this.pos.x = isl.x + (this.pos.x - isl.x) * k; this.pos.z = isl.z + (this.pos.z - isl.z) * k;
        const px = this.pos.x - nx0, pz = this.pos.z - nz0, l = Math.hypot(px, pz) || 1, nx = px / l, nz = pz / l;
        const vn = this.vel.x * nx + this.vel.z * nz;
        if (vn < 0) { this.vel.x -= vn * nx; this.vel.z -= vn * nz; this.vel.multiplyScalar(0.92); }
      }
      // muelle de la isla
      const hw = 2.2, r = this.spec.W * 0.6;
      if (this.pos.x > isl.dockX0 - r && this.pos.x < isl.dockX1 && Math.abs(this.pos.z - isl.z) < hw + r) {
        if (this.pos.x < isl.dockX0) this.pos.x = isl.dockX0 - r;
        else this.pos.z = isl.z + Math.sign(this.pos.z - isl.z || 1) * (hw + r);
      }
    }
  }

  collidePier() {
    for (const cc of circles(this)) {
      const r = cc.r;
      if (cc.x < PIER.x0 - r || cc.x > PIER.x1 + r || Math.abs(cc.z - PIER.z) > PIER.hw + r) continue;
      let px = 0, pz = 0;
      if (cc.x > PIER.x1) px = PIER.x1 + r - cc.x;
      else { const sg = cc.z > PIER.z ? 1 : -1; pz = PIER.z + sg * (PIER.hw + r) - cc.z; }
      this.pos.x += px; this.pos.z += pz;
      const l = Math.hypot(px, pz) || 1, nx = px / l, nz = pz / l;
      const vn = this.vel.x * nx + this.vel.z * nz;
      if (vn < 0) {
        this.vel.x -= 1.4 * vn * nx; this.vel.z -= 1.4 * vn * nz;
        if (-vn > 7) { this.damage((-vn - 7) * 10, this.driver === 'player' ? 'self' : null); sfx('crash', camVolume(this.pos.x, this.pos.y, this.pos.z) * 0.6); }
      }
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
      if (!this.isBoat && !this.isPlane) {
        const bx = tmp.x, bz = tmp.z, n = pushOutDoors(tmp, r);
        if (n) { this.pos.x += tmp.x - bx; this.pos.z += tmp.z - bz; hit = true; nx += n.nx; nz += n.nz; }
      }
    }
    // límites del mapa
    const onP = this.pos.x > PIER.x0 && Math.abs(this.pos.z - PIER.z) < PIER.hw;
    if (this.isBoat) {
      const B = { minX: SHORE_X, maxX: 1500, minZ: -1500, maxZ: 1500 };
      if (this.pos.x > B.maxX) { this.pos.x = B.maxX; nx -= 1; hit = true; }
      if (this.pos.x < B.minX) { this.pos.x = B.minX; nx += 1; hit = true; }
      if (this.pos.z > B.maxZ) { this.pos.z = B.maxZ; nz -= 1; hit = true; }
      if (this.pos.z < B.minZ) { this.pos.z = B.minZ; nz += 1; hit = true; }
    } else if (onP) {
      if (this.pos.x > PIER.x1 - 3) { this.pos.x = PIER.x1 - 3; nx -= 1; hit = true; }
    } else {
      const n = clampLand(this.pos);
      if (n) { nx += n.nx; nz += n.nz; hit = true; }
    }
    if (hit) {
      const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l;
      const vn = this.vel.x * nx + this.vel.z * nz;
      if (vn < 0) {
        this.vel.x -= 1.3 * vn * nx; this.vel.z -= 1.3 * vn * nz;
        this.vel.x *= 0.9; this.vel.z *= 0.9;
        if (-vn > (this.isBoat && this.pos.x < SHORE_X + 1 ? 99 : 7)) {
          this.damage((-vn - 7) * 14, this.driver === 'player' ? 'self' : null);
          this.impact(-vn, nx, nz);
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
    if (!this.dead) this.throttle = clamp(this.throttle + (c.throttle || 0) * 0.8 * dt, 0, 1);
    else this.throttle = 0;
    const eff = clamp((this.airSpeed - s.stall * 0.4) / (s.stall * 1.1), 0, 1);
    const gh = groundHeight(this.pos.x, this.pos.z);
    const drag = s.cd * this.airSpeed * this.airSpeed + (this.onGround ? (c.brake ? 10 : 0.5) : 0);
    // postcombustión (Shift) en jets y cazas
    this.ab = !this.dead && c.boost && (s.style === 'jet' || s.style === 'fighter' || s.style === 'airliner') && this.throttle > 0.5 ? 1 : 0;
    this.airSpeed += (this.throttle * s.thrust * (1 + this.ab * (s.style === 'fighter' ? 0.75 : 0.4)) - drag - Math.sin(this.pitch) * 9.8) * dt;
    this.airSpeed = Math.max(0, this.airSpeed);
    if (this.onGround) {
      this.heading = wrapAngle(this.heading - (c.roll || 0) * 0.7 * dt * Math.min(1, this.airSpeed / 4) - (c.yaw || 0) * 0.5 * dt * Math.min(1, this.airSpeed / 4));
      this.roll *= Math.max(0, 1 - 6 * dt);
      this.pitch += (c.pitch || 0) * 0.8 * eff * dt;
      if (this.pitch < 0) this.pitch = 0;
    } else {
      this.pitch += (c.pitch || 0) * s.pitchR * Math.max(0.3, eff) * dt;
      this.roll += (c.roll || 0) * s.roll * Math.max(0.3, eff) * dt;
      // asistencia: sin tocar nada el avión se nivela solo (alas y nariz)
      if (!c.roll) this.roll -= this.roll * 1.7 * dt;
      if (!c.pitch) this.pitch -= this.pitch * 0.35 * dt;
      // al inclinarse gira y levanta un poco la nariz para no perder altura en la curva
      this.heading = wrapAngle(this.heading + (-(c.yaw || 0) * 0.6 - Math.sin(this.roll) * 1.05 * s.turn) * eff * dt);
      this.pitch += Math.abs(Math.sin(this.roll)) * 0.12 * eff * dt;
    }
    this.roll = s.style === 'acro' ? wrapAngle(this.roll) : clamp(this.roll, -1.35, 1.35);
    this.pitch = clamp(this.pitch, -1.1, 1.1);
    const cp = Math.cos(this.pitch);
    const sink = this.airSpeed < s.stall ? (1 - this.airSpeed / s.stall) * 11 : 0;
    this.vel.set(Math.sin(this.heading) * cp * this.airSpeed, Math.sin(this.pitch) * this.airSpeed - sink, Math.cos(this.heading) * cp * this.airSpeed);
    if (this.onGround && this.vel.y < 0) this.vel.y = 0;
    this.pos.addScaledVector(this.vel, dt);
    if (this.pos.y <= gh) {
      const impact = this.vel.y;
      // aterrizaje más tolerante: solo explota si bajas muy rápido, muy inclinado o de nariz
      if (!this.onGround && (impact < -12 || Math.abs(this.roll) > 0.75 || this.pitch < -0.4)) { this.pos.y = gh; this.crash(); return; }
      // aterrizar con el tren recogido: de panza
      if (!this.onGround && this.gearUp) { if (this.airSpeed > 14) { this.pos.y = gh; this.crash(); return; } this.damage(300, this.driver === 'player' ? 'self' : null); this.gearUp = false; }
      if (!this.onGround && impact < -6) { this.damage((-impact - 6) * 40, this.driver === 'player' ? 'self' : null); G.shake = Math.max(G.shake || 0, 0.4); }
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
    if (this.parts.props) for (const pp of this.parts.props) pp.rotation.z += (5 + this.throttle * 60) * dt; else this.parts.prop.rotation.z += (5 + this.throttle * 60) * dt;
    const pr = this.parts;
    if (pr.gear) { const k = this.gearK = lerp(this.gearK ?? 1, this.gearUp ? 0 : 1, Math.min(1, dt * 3)); pr.gear.scale.y = Math.max(0.01, k); pr.gear.visible = k > 0.03; }
    if (pr.burner) {
      const on = !this.dead && this.driver && this.throttle > 0.05;
      pr.burner.visible = on;
      if (on) { const z = 0.25 + this.throttle * 0.55 + this.ab * 1.1 + Math.random() * 0.12; pr.burner.scale.set(1 + this.ab * 0.2, 1 + this.ab * 0.2, z); }
    }
    if (pr.missiles) for (let i = 0; i < pr.missiles.length; i++) pr.missiles[i].visible = i < (this.missilesLeft ?? pr.missiles.length);
    this.jetFx(dt);
  }

  jetFx(dt) {
    // estela de humo del avión acrobático y de los motores del jet a fondo
    if (this.dead || this.onGround || !this.driver) return;
    const s = this.spec;
    if (s.style === 'acro' && this.throttle > 0.6 && Math.random() < 0.7) {
      const sh = Math.sin(this.heading), ch = Math.cos(this.heading);
      smoke({ x: this.pos.x - sh * 3.5, y: this.pos.y + 1.2, z: this.pos.z - ch * 3.5 }, 0.05, 2.2);
    }
  }

  crash() {
    this.vel.set(0, 0, 0); this.airSpeed = 0;
    this.hp = 0; this.explode();
  }

  // choque fuerte: abolladura donde pegó, vidrio estrellado y (si vas a mucha velocidad de frente) sales volando
  impact(force, nx, nz) {
    if (this.isPlane || this.isBoat || this.spec.tank || force < 8) return;
    const pr = this.parts;
    if (pr.bodyMesh && !pr.bike && (this.dents || 0) < 10) {
      const m = pr.bodyMesh;
      if (!this.dents) { this.origGeo = m.geometry; m.geometry = m.geometry.clone(); this.dents = 0; }
      this.dents++;
      m.updateMatrixWorld(true);
      const L = (this.spec.L || 4.4) * 0.5, sh = Math.sin(this.heading), ch = Math.cos(this.heading);
      // punto de impacto: en el borde del carro del lado del golpe
      const fwd = -(nx * sh + nz * ch), side = -(nx * ch - nz * sh);
      const ex = this.pos.x - nx * (Math.abs(fwd) > 0.6 ? L : this.spec.W * 0.5), ez = this.pos.z - nz * (Math.abs(fwd) > 0.6 ? L : this.spec.W * 0.5);
      const P = m.worldToLocal(_dv.set(ex, this.pos.y + 0.75, ez)).clone();
      const D = m.worldToLocal(_dv.set(ex + nx, this.pos.y + 0.75, ez + nz)).sub(P).normalize();
      const pos = m.geometry.attributes.position, amt = Math.min(0.32, (force - 7) * 0.014), R = 1.1;
      for (let i = 0; i < pos.count; i++) {
        const dx = pos.getX(i) - P.x, dy = (pos.getY(i) - P.y) * 0.6, dz = pos.getZ(i) - P.z, d = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (d < R) { const k = amt * (1 - d / R) * (0.75 + 0.5 * Math.sin(i * 12.9898)); pos.setXYZ(i, pos.getX(i) + D.x * k, pos.getY(i) + D.y * k - k * 0.25, pos.getZ(i) + D.z * k); }
      }
      pos.needsUpdate = true; m.geometry.computeVertexNormals();
      void side;
    }
    if (force > 16 && pr.glass && pr.glass.material !== crackedGlassMat) { pr.glass.userData.orig = pr.glass.material; pr.glass.material = crackedGlassMat; }
    const P2 = G.player;
    if (this.driver === 'player' && P2.vehicle === this && !this.spec.military) {
      const sh = Math.sin(this.heading), ch = Math.cos(this.heading), frontal = -(nx * sh + nz * ch);
      if ((this.spec.bike && force > 13) || (frontal > 0.55 && force > 24)) P2.eject(this, force);
    }
  }

  // taller: deja el carro como nuevo (vida, abolladuras y vidrios)
  repair() {
    this.hp = this.maxHp; this.burn = -1;
    if (this.dents && this.origGeo) { this.parts.bodyMesh.geometry.dispose(); this.parts.bodyMesh.geometry = this.origGeo; this.dents = 0; }
    const gl = this.parts.glass; if (gl && gl.userData.orig) { gl.material = gl.userData.orig; gl.userData.orig = null; }
  }

  damage(a, src) {
    if (this.dead || a <= 0) return;
    // los carros aguantan más: el del jugador recibe la mitad del daño, el resto un 30% menos
    if (!this.isPlane) a *= this.driver === 'player' ? 0.5 : 0.7;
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
    if (this.parts.rider) this.parts.rider.visible = false;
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
    this.parts.body.rotation.set(this.tilt, 0, this.parts.bike ? this.bikeLean || 0 : this.lean);
    if (this.parts.bike) this.parts.rider.visible = this.driver === 'player';
    const dv = this.parts.driver;
    if (dv) {
      dv.visible = !this.dead && (this.driver === 'player' || !!(this.ai && this.ai.mode !== 'dead'));
      if (this.driver === 'player' && !dv.userData.hero) { dv.geometry = driverGeo(0x9a8270, 0xd6a47c); dv.userData.hero = true; }
    }
    if (this.parts.turret) { this.parts.turret.rotation.y = this.turretYaw || 0; this.parts.barrel.rotation.x = -(this.barrelPitch || 0); }
    if (this.isBoat) return;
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
          a.impact(-rv * wa * 2, -best.nx, -best.nz); b.impact(-rv * wb * 2, best.nx, best.nz);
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
  if (v.isPlane) return [{ x: v.pos.x, z: v.pos.z, r: v.spec.style === 'airliner' ? 5.5 : 2.5 }];
  const sh = Math.sin(v.heading), ch = Math.cos(v.heading), off = v.spec.L * 0.27, r = v.spec.W * 0.55;
  return [{ x: v.pos.x + sh * off, z: v.pos.z + ch * off, r }, { x: v.pos.x - sh * off, z: v.pos.z - ch * off, r }];
}

export function setPoliceLights(t) {
  // se maneja en ai.js
}
export { headMat };

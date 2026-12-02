import * as THREE from 'three';
import { G } from './state.js';
import { makeHuman, animateHuman, sirenRed, sirenBlue } from './models.js';
import { Vehicle, circles } from './vehicles.js';
import { ROADS, SIDEWALKS, GMIN, GMAX, groundHeight, parkingSpots, LOC } from './world.js';
import { resolveCircle, lineOfSight, pointInside } from './collision.js';
import { rand, pick, clamp, wrapAngle } from './util.js';
import { blood, muzzle, tracer, decal } from './effects.js';
import { sfx, setSiren } from './audio.js';
import { addCrime, camVolume, STAR_T } from './combat.js';

const SW_MIN = GMIN - 10.5, SW_MAX = GMAX + 10.5;
const CIV_TARGET = 34, TRAFFIC_TARGET = 16;
const tv = new THREE.Vector3();

// ================= PEATONES =================
export class Ped {
  constructor(x, z, opts = {}) {
    this.isPed = true;
    this.type = opts.type || 'civ';
    const look = this.type === 'gang' ? { shirt: 0x8b0000, pants: 0x111111, cap: 0x111111 } : this.type === 'cop' ? { shirt: 0x1b3a6b, pants: 0x0d1b2a, cap: 0x0d1b2a } : {};
    this.m = makeHuman(look); this.root = this.m.root; this.root.userData.entity = this;
    this.pos = new THREE.Vector3(x, groundHeight(x, z), z);
    this.heading = 0; this.vy = 0;
    this.axis = opts.axis || 'z'; this.dir = opts.dir || 1; this.line = opts.line ?? x;
    this.speed = rand(1.1, 1.6); this.phase = Math.random() * 6;
    this.mission = !!opts.mission;
    G.scene.add(this.root); G.peds.push(this);
    this.reset(opts);
  }
  reset(opts = {}) {
    this.dead = false; this.fly = null; this.deadTime = 0; this.needRespawn = false; this.alert = false;
    this.hp = opts.hp || (this.type === 'gang' ? 90 : 60);
    this.state = this.type === 'gang' ? 'enemy' : 'walk';
    this.timer = 0; this.shootCD = rand(0.8, 2);
    this.root.rotation.set(0, 0, 0);
    this.m.gun.visible = this.type !== 'civ';
    this.root.visible = true;
  }
  damage(a, src, dir, explosive) {
    if (this.dead) return;
    this.hp -= a;
    if (this.hp <= 0) { this.die(src, dir, explosive); return; }
    if (this.type === 'civ') this.startFlee(src === 'player' ? G.player.getPos() : this.pos);
    else this.alert = true;
    if (src === 'player' && this.type === 'cop') addCrime(1);
  }
  hitByCar(v, sp) {
    const src = v.driver === 'player' ? 'player' : null;
    this.hp = 0;
    this.die(src, null, false);
    this.fly = { vx: v.vel.x * 0.7, vy: 3 + sp * 0.18, vz: v.vel.z * 0.7, spin: rand(-8, 8) };
    sfx('hit', camVolume(this.pos.x, this.pos.y, this.pos.z));
    blood({ x: this.pos.x, y: this.pos.y + 1, z: this.pos.z }, 12);
    v.vel.multiplyScalar(0.93);
  }
  die(src, dir, explosive) {
    this.dead = true; this.state = 'dead'; this.deadTime = 0; this.m.gun.visible = false;
    if (explosive) this.fly = { vx: (dir ? dir.x : 0) * 8, vy: 7, vz: (dir ? dir.z : 0) * 8, spin: rand(-10, 10) };
    else if (!this.fly) {
      this.root.rotation.x = -Math.PI / 2;
      decal(this.pos.x, this.pos.y, this.pos.z - Math.cos(this.heading) * 0.9, rand(0.7, 1.1), 0x4a0000);
    }
    if (src === 'player') {
      if (this.type === 'civ') addCrime(1);
      else if (this.type === 'cop') addCrime(3);
      if (Math.random() < 0.5 || this.type === 'gang') G.dropCash && G.dropCash(this.pos, this.type === 'gang' ? 80 + Math.random() * 120 : 10 + Math.random() * 50);
    }
    for (const p of G.peds) if (!p.dead && p.type === 'civ' && p.pos.distanceTo(this.pos) < 25) p.startFlee(this.pos);
  }
  startFlee(from) {
    if (this.type !== 'civ' || this.dead) return;
    this.state = 'flee'; this.timer = rand(6, 10); this.fleeFrom = { x: from.x, z: from.z };
  }
  update(dt) {
    if (this.dead) {
      this.deadTime += dt;
      if (this.fly) {
        this.fly.vy -= 20 * dt;
        this.pos.x += this.fly.vx * dt; this.pos.y += this.fly.vy * dt; this.pos.z += this.fly.vz * dt;
        this.root.rotation.x += this.fly.spin * dt;
        resolveCircle(this.pos, 0.3, this.pos.y);
        const gh = groundHeight(this.pos.x, this.pos.z);
        if (this.pos.y <= gh) {
          this.pos.y = gh; this.fly = null; this.root.rotation.set(-Math.PI / 2, this.heading, 0, 'YXZ');
          decal(this.pos.x, this.pos.y, this.pos.z, rand(0.7, 1.1), 0x4a0000);
        }
      }
      this.root.position.set(this.pos.x, this.pos.y + (this.fly ? 0.4 : 0.15), this.pos.z);
      return;
    }
    const prevx = this.pos.x, prevz = this.pos.z;
    let amp = 0.55, aim = false;
    if (this.state === 'walk') this.walk(dt);
    else if (this.state === 'flee') {
      this.timer -= dt;
      const dx = this.pos.x - this.fleeFrom.x, dz = this.pos.z - this.fleeFrom.z, l = Math.hypot(dx, dz) || 1;
      const sp = 5.5;
      this.heading = Math.atan2(dx / l + Math.sin(this.phase * 0.1) * 0.3, dz / l);
      this.pos.x += Math.sin(this.heading) * sp * dt; this.pos.z += Math.cos(this.heading) * sp * dt;
      resolveCircle(this.pos, 0.35, 0.5);
      amp = 1.0;
      if (this.timer <= 0) this.needRespawn = true;
    } else if (this.state === 'enemy') { aim = this.enemy(dt); }
    const moved = Math.hypot(this.pos.x - prevx, this.pos.z - prevz);
    this.phase += moved * 2.6;
    this.pos.y = groundHeight(this.pos.x, this.pos.z);
    this.root.position.set(this.pos.x, this.pos.y + 0.03, this.pos.z);
    this.root.rotation.y = this.heading;
    animateHuman(this.m, this.phase, moved > 0.001 ? amp : 0, aim);
  }
  walk(dt) {
    const prev = this.axis === 'z' ? this.pos.z : this.pos.x;
    const step = this.dir * this.speed * dt;
    if (this.axis === 'z') { this.pos.x = this.line; this.pos.z += step; } else { this.pos.z = this.line; this.pos.x += step; }
    const cur = this.axis === 'z' ? this.pos.z : this.pos.x;
    if (cur < SW_MIN || cur > SW_MAX) {
      this.dir *= -1;
      if (this.axis === 'z') this.pos.z = clamp(this.pos.z, SW_MIN, SW_MAX); else this.pos.x = clamp(this.pos.x, SW_MIN, SW_MAX);
    } else {
      for (const s of SIDEWALKS) {
        if ((prev - s) * (cur - s) < 0) {
          if (Math.random() < 0.35) {
            this.axis = this.axis === 'z' ? 'x' : 'z'; this.line = s; this.dir = Math.random() < 0.5 ? 1 : -1;
            if (this.axis === 'z') this.pos.x = s; else this.pos.z = s;
          }
          break;
        }
      }
    }
    this.heading = this.axis === 'z' ? (this.dir > 0 ? 0 : Math.PI) : (this.dir > 0 ? Math.PI / 2 : -Math.PI / 2);
    // reaccionar a disparos cercanos
    for (const n of G.noises) {
      if (G.time - n.t < 0.5 && Math.hypot(n.x - this.pos.x, n.z - this.pos.z) < n.r) { this.startFlee(n); break; }
    }
  }
  enemy(dt) {
    const P = G.player;
    if (P.dead) return false;
    const tp = P.getPos();
    const dx = tp.x - this.pos.x, dz = tp.z - this.pos.z, d = Math.hypot(dx, dz);
    if (!this.alert && d < 45) this.alert = true;
    if (!this.alert || d > 90) return false;
    this.heading = Math.atan2(dx, dz);
    const los = lineOfSight(this.pos.x, this.pos.z, tp.x, tp.z);
    let mv = 0;
    if (d > 20 || !los) mv = 3.2; else if (d < 8) mv = -2;
    const strafe = Math.sin(G.time * 0.8 + this.phase) * 1.5;
    const sh = Math.sin(this.heading), ch = Math.cos(this.heading);
    this.pos.x += (sh * mv - ch * strafe) * dt; this.pos.z += (ch * mv + sh * strafe) * dt;
    resolveCircle(this.pos, 0.35, 0.5);
    this.shootCD -= dt;
    if (this.shootCD <= 0 && los && d < 60) {
      this.shootCD = rand(0.7, 1.4);
      this.m.armR.updateMatrixWorld(true);
      const mp = this.m.gun.getWorldPosition(tv).clone();
      muzzle(mp);
      const hitChance = clamp(0.55 - d / 110, 0.12, 0.5) * (P.vehicle ? 0.7 : 1) * (P.moving ? 0.75 : 1);
      const hit = Math.random() < hitChance;
      const end = new THREE.Vector3(tp.x + (hit ? 0 : rand(-2, 2)), tp.y + 1.2 + (hit ? 0 : rand(-1, 1)), tp.z + (hit ? 0 : rand(-2, 2)));
      tracer(mp, end);
      sfx('shot', camVolume(this.pos.x, this.pos.y, this.pos.z) * 0.8);
      if (hit) { if (P.vehicle) P.vehicle.damage(35, 'enemy'); else P.damage(7, 'gang'); }
    }
    return true;
  }
  remove() {
    G.scene.remove(this.root);
    if (this.m.dispose) this.m.dispose();
    const i = G.peds.indexOf(this); if (i >= 0) G.peds.splice(i, 1);
  }
}

function sidewalkSpawn(px, pz, minD, maxD) {
  for (let t = 0; t < 20; t++) {
    const axis = Math.random() < 0.5 ? 'x' : 'z';
    const lines = SIDEWALKS.filter((s) => Math.abs(s - (axis === 'z' ? px : pz)) < maxD);
    if (!lines.length) continue;
    const line = pick(lines);
    const along = clamp((axis === 'z' ? pz : px) + rand(-maxD, maxD), SW_MIN, SW_MAX);
    const x = axis === 'z' ? line : along, z = axis === 'z' ? along : line;
    const d = Math.hypot(x - px, z - pz);
    if (d < minD || d > maxD) continue;
    return { x, z, axis, line, dir: Math.random() < 0.5 ? 1 : -1 };
  }
  return null;
}

export function spawnFleeingDriver(v, cop) {
  const sh = Math.sin(v.heading), ch = Math.cos(v.heading);
  const x = v.pos.x + ch * (v.spec.W / 2 + 1), z = v.pos.z - sh * (v.spec.W / 2 + 1);
  const p = new Ped(x, z, { type: cop ? 'cop' : 'civ' });
  if (cop) { p.alert = true; p.state = 'enemy'; p.m.gun.visible = true; }
  else p.startFlee(G.player.pos);
}

// ================= TRÁFICO =================
const NI = ROADS.length;
const nodePos = (n) => ({ x: ROADS[n[0]], z: ROADS[n[1]] });
function neighbors(n) {
  const [i, j] = n, o = [];
  if (i > 0) o.push([i - 1, j]); if (i < NI - 1) o.push([i + 1, j]);
  if (j > 0) o.push([i, j - 1]); if (j < NI - 1) o.push([i, j + 1]);
  return o;
}
function lane(a, b) {
  const A = nodePos(a), B = nodePos(b);
  const dx = Math.sign(B.x - A.x), dz = Math.sign(B.z - A.z);
  return { A, B, dx, dz, rx: -dz, rz: dx, len: Math.abs(B.x - A.x) + Math.abs(B.z - A.z) };
}
const same = (a, b) => a && b && a[0] === b[0] && a[1] === b[1];

function spawnTraffic(px, pz, minD, maxD, spec, mode = 'traffic') {
  for (let t = 0; t < 25; t++) {
    const a = [Math.floor(Math.random() * NI), Math.floor(Math.random() * NI)];
    const b = pick(neighbors(a));
    const L = lane(a, b);
    const along = rand(20, L.len - 30);
    const x = L.A.x + L.rx * 3.5 + L.dx * along, z = L.A.z + L.rz * 3.5 + L.dz * along;
    const d = Math.hypot(x - px, z - pz);
    if (d < minD || d > maxD) continue;
    if (G.vehicles.some((v) => Math.hypot(v.pos.x - x, v.pos.z - z) < 12)) continue;
    const v = new Vehicle(spec, x, z, Math.atan2(L.dx, L.dz));
    v.ai = { mode, a, b, next: null, panic: 0, stuck: 0, rev: 0, shootCD: rand(1, 2), honk: 0 };
    const sp = mode === 'police' ? 15 : 10;
    v.vel.set(Math.sin(v.heading) * sp, 0, Math.cos(v.heading) * sp);
    return v;
  }
  return null;
}

function obstacleAhead(v, range) {
  const sh = Math.sin(v.heading), ch = Math.cos(v.heading);
  const rx = -ch, rz = sh;
  let nearest = range;
  const test = (x, z, w) => {
    const ex = x - v.pos.x, ez = z - v.pos.z;
    const f = ex * sh + ez * ch;
    if (f <= 1 || f > range) return;
    const l = Math.abs(ex * rx + ez * rz);
    if (l < w) nearest = Math.min(nearest, f);
  };
  for (const o of G.vehicles) if (o !== v && !(o.isPlane && !o.onGround)) test(o.pos.x, o.pos.z, 2.6);
  for (const p of G.peds) if (!p.dead && Math.abs(p.pos.x - v.pos.x) < range && Math.abs(p.pos.z - v.pos.z) < range) test(p.pos.x, p.pos.z, 1.8);
  const P = G.player;
  if (!P.vehicle && !P.dead) test(P.pos.x, P.pos.z, 1.9);
  return nearest < range ? nearest : -1;
}

function steerTo(v, tx, tz, desired, gain = 2.2) {
  const diff = wrapAngle(Math.atan2(tx - v.pos.x, tz - v.pos.z) - v.heading);
  const vf = v.fwdSpeed();
  return { steer: clamp(-diff * gain, -1, 1), throttle: clamp((desired - vf) * 0.3, -1, 1), handbrake: false, diff };
}

function trafficCtrl(v, dt) {
  const ai = v.ai;
  let L = lane(ai.a, ai.b);
  const px = v.pos.x - (L.A.x + L.rx * 3.5), pz = v.pos.z - (L.A.z + L.rz * 3.5);
  const along = px * L.dx + pz * L.dz;
  if (!ai.next && along > L.len - 30) {
    const opts = neighbors(ai.b).filter((n) => !same(n, ai.a));
    ai.next = pick(opts);
  }
  let tx, tz, turning = false;
  if (ai.next && along > L.len - 13) {
    const N = lane(ai.b, ai.next);
    tx = N.A.x + N.rx * 3.5 + N.dx * 10; tz = N.A.z + N.rz * 3.5 + N.dz * 10;
    turning = N.dx !== L.dx || N.dz !== L.dz;
    if (Math.hypot(tx - v.pos.x, tz - v.pos.z) < 7 || along > L.len + 12) { ai.a = ai.b; ai.b = ai.next; ai.next = null; }
  } else {
    const ah = Math.min(along + 10, L.len - 12);
    tx = L.A.x + L.rx * 3.5 + L.dx * ah; tz = L.A.z + L.rz * 3.5 + L.dz * ah;
    if (ai.next && along > L.len - 25) {
      const N = lane(ai.b, ai.next); turning = N.dx !== L.dx || N.dz !== L.dz;
    }
  }
  ai.panic = Math.max(0, ai.panic - dt);
  let desired = ai.panic > 0 ? 24 : turning ? 7 : 13;
  const ob = obstacleAhead(v, ai.panic > 0 ? 9 : 15);
  if (ob > 0) {
    desired = ob < 7 ? 0 : Math.min(desired, (ob - 6) * 1.2);
    ai.honk -= dt;
    const P = G.player;
    if (ob < 9 && ai.honk <= 0 && !P.vehicle && Math.hypot(P.pos.x - v.pos.x, P.pos.z - v.pos.z) < 12) { ai.honk = 4; sfx('horn', camVolume(v.pos.x, v.pos.y, v.pos.z, 80)); }
  }
  const c = steerTo(v, tx, tz, desired);
  if (desired === 0) c.handbrake = v.speed < 0.5;
  return c;
}

function policeCtrl(v, dt) {
  const ai = v.ai, P = G.player;
  if (G.wanted === 0 || P.dead) {
    // patrulla tranquila
    return trafficCtrlSafe(v, dt);
  }
  const tp = P.getPos(), pv = P.vehicle ? P.vehicle.vel : tv.set(0, 0, 0);
  const tx = tp.x + pv.x * 0.5, tz = tp.z + pv.z * 0.5;
  const d = Math.hypot(tx - v.pos.x, tz - v.pos.z);
  let desired = d > 30 ? v.spec.maxSpeed * 0.85 : d > 12 ? 14 : 0;
  if (!P.vehicle && d < 25) desired = d > 8 ? 6 : 0;
  if (ai.rev > 0) { ai.rev -= dt; return { throttle: -1, steer: ai.revSteer, handbrake: false }; }
  const c = steerTo(v, tx, tz, desired, 2.6);
  if (desired > 3 && v.speed < 1.2) { ai.stuck += dt; if (ai.stuck > 1.2) { ai.rev = 1.3; ai.revSteer = -c.steer || 1; ai.stuck = 0; } } else ai.stuck = 0;
  if (desired === 0) c.handbrake = true;
  return c;
}
function trafficCtrlSafe(v, dt) {
  if (!v.ai.a) return { throttle: 0, steer: 0, handbrake: true };
  return trafficCtrl(v, dt);
}

// Coches de carrera (misión)
export function raceCtrl(v, dt) {
  const ai = v.ai;
  const cp = ai.cps[Math.min(ai.cp, ai.cps.length - 1)];
  const d = Math.hypot(cp.x - v.pos.x, cp.z - v.pos.z);
  if (d < 14) { ai.cp++; if (ai.cp >= ai.cps.length) { ai.finished = true; ai.cp = ai.cps.length; } }
  if (G.freeze || ai.finished) return { throttle: 0, steer: 0, handbrake: true };
  const c = steerTo(v, cp.x, cp.z, v.spec.maxSpeed * ai.skill, 2.4);
  if (Math.abs(c.diff) > 0.5 && v.speed > 22) c.throttle = -0.6;
  if (v.speed < 1 && !G.freeze) { ai.stuck = (ai.stuck || 0) + dt; if (ai.stuck > 1.5) { ai.rev = 1.2; ai.stuck = 0; } }
  if (ai.rev > 0) { ai.rev -= dt; return { throttle: -1, steer: -c.steer, handbrake: false }; }
  return c;
}

// ================= ACTUALIZACIÓN GENERAL =================
let pedT = 0, trafT = 0, polT = 0;
export function initAI() {
  G.spawnFleeingDriver = spawnFleeingDriver;
  const P = G.player;
  for (let i = 0; i < CIV_TARGET; i++) {
    const s = sidewalkSpawn(P.pos.x, P.pos.z, 15, 200);
    if (s) new Ped(s.x, s.z, s);
  }
  for (let i = 0; i < TRAFFIC_TARGET; i++) spawnTraffic(P.pos.x, P.pos.z, 40, 300, pickTrafficSpec());
  for (const sp of parkingSpots) {
    sp.vehicle = null;
    if (Math.hypot(sp.x - P.pos.x, sp.z - P.pos.z) < 130) { sp.vehicle = new Vehicle(sp.spec, sp.x, sp.z, sp.h, { persistent: true }); sp.vehicle.spot = sp; }
  }
}
function pickTrafficSpec() {
  const r = Math.random();
  return r < 0.5 ? 'sedan' : r < 0.68 ? 'taxi' : r < 0.85 ? 'tacona' : r < 0.9 ? 'ferrino' : r < 0.95 ? 'aston' : 'lambora';
}

export function updateAI(dt) {
  const P = G.player, pp = P.getPos();
  // peatones
  for (let i = G.peds.length - 1; i >= 0; i--) {
    const p = G.peds[i];
    const d = Math.hypot(p.pos.x - pp.x, p.pos.z - pp.z);
    p.root.visible = d < 170 || !!p.mission;
    if (d < 260 || p.mission) p.update(dt);
    if (p.mission) continue;
    const recycle = d > 250 || (p.needRespawn && d > 50) || (p.dead && p.deadTime > 40 && d > 30) || (p.dead && p.deadTime > 90);
    if (recycle) {
      if (p.type !== 'civ') { p.remove(); continue; }
      const s = sidewalkSpawn(pp.x, pp.z, 80, 200);
      if (s) {
        p.pos.set(s.x, 0, s.z); p.axis = s.axis; p.line = s.line; p.dir = s.dir; p.type = 'civ'; p.reset();
      }
    }
  }
  pedT -= dt;
  const civs = G.peds.filter((p) => p.type === 'civ').length;
  if (pedT <= 0 && civs < CIV_TARGET) {
    pedT = 0.5;
    const s = sidewalkSpawn(pp.x, pp.z, 80, 200);
    if (s) new Ped(s.x, s.z, s);
  }
  // vehículos estacionados persistentes
  for (const sp of parkingSpots) {
    const d = Math.hypot(sp.x - pp.x, sp.z - pp.z);
    if (!sp.vehicle && d < 130 && d > 60) {
      sp.vehicle = new Vehicle(sp.spec, sp.x, sp.z, sp.h, { persistent: true });
      sp.vehicle.spot = sp;
    } else if (sp.vehicle && d > 180 && sp.vehicle.driver !== 'player' && !sp.vehicle.mission) {
      sp.vehicle.remove(); sp.vehicle = null;
    } else if (sp.vehicle && (sp.vehicle.removed || Math.hypot(sp.vehicle.pos.x - sp.x, sp.vehicle.pos.z - sp.z) > 20)) {
      sp.vehicle.spot = null; sp.vehicle = null;
    }
  }
  // vehículos
  let traffic = 0;
  for (let i = G.vehicles.length - 1; i >= 0; i--) {
    const v = G.vehicles[i];
    if (v.driver === 'player') continue;
    const d = Math.hypot(v.pos.x - pp.x, v.pos.z - pp.z);
    const ai = v.ai;
    if (ai && ai.mode === 'traffic') traffic++;
    let c = null;
    if (ai && !v.dead) {
      if (ai.mode === 'traffic') c = trafficCtrl(v, dt);
      else if (ai.mode === 'police') c = policeCtrl(v, dt);
      else if (ai.mode === 'race') c = raceCtrl(v, dt);
    }
    if (d < 400 || v.mission || (ai && ai.mode === 'race')) v.update(dt, c);
    // eliminar lejanos
    const far = d > (v.dead ? 120 : 330);
    if (far && !v.mission && !v.spot && v !== G.plane && !(ai && ai.mode === 'race')) {
      if (!(ai && ai.mode === 'police' && G.wanted > 0 && d < 500)) v.remove();
    } else if (v.dead && v.deadTime > 60 && d > 60 && !v.mission) v.remove();
  }
  trafT -= dt;
  if (trafT <= 0 && traffic < TRAFFIC_TARGET) { trafT = 0.7; spawnTraffic(pp.x, pp.z, 120, 300, pickTrafficSpec()); }
  updateWanted(dt);
}

// ================= POLICÍA / BUSCADO =================
let bustT = 0, sirenFlip = 0;
export function updateWanted(dt) {
  const P = G.player, pp = P.getPos();
  const police = G.vehicles.filter((v) => v.ai && v.ai.mode === 'police' && !v.dead);
  sirenFlip += dt;
  const on = G.wanted > 0;
  const ph = Math.floor(sirenFlip * 6) % 2;
  sirenRed.emissiveIntensity = on ? (ph ? 3 : 0.1) : 0;
  sirenBlue.emissiveIntensity = on ? (ph ? 0.1 : 3) : 0;
  let nearest = 1e9;
  for (const v of police) nearest = Math.min(nearest, Math.hypot(v.pos.x - pp.x, v.pos.z - pp.z));
  setSiren(on ? clamp(1 - nearest / 150, 0, 1) : 0, G.time);
  if (G.wanted <= 0 || P.dead) { bustT = 0; return; }
  // ¿te ven?
  let seen = false;
  for (const v of police) {
    const d = Math.hypot(v.pos.x - pp.x, v.pos.z - pp.z);
    if (d < 90 && lineOfSight(v.pos.x, v.pos.z, pp.x, pp.z, 2)) { seen = true; break; }
  }
  for (const p of G.peds) if (p.type === 'cop' && !p.dead && p.pos.distanceTo(pp) < 60) seen = true;
  if (seen) G.lostTimer = 0; else G.lostTimer += dt;
  if (G.lostTimer > 10 + G.wanted * 3) {
    G.wanted--; G.crime = STAR_T[G.wanted]; G.lostTimer = 0;
  }
  // refuerzos
  const want = [0, 1, 2, 3, 4, 6][G.wanted];
  polT -= dt;
  if (police.length < want && polT <= 0) {
    polT = 3;
    const v = spawnTraffic(pp.x, pp.z, 110, 230, 'police', 'police');
    if (!v) polT = 0.5;
  }
  // disparos de la policía
  for (const v of police) {
    const d = Math.hypot(v.pos.x - pp.x, v.pos.z - pp.z);
    v.ai.shootCD -= dt;
    if (G.wanted >= 2 && d < 45 && v.ai.shootCD <= 0 && lineOfSight(v.pos.x, v.pos.z, pp.x, pp.z, 1.5)) {
      v.ai.shootCD = rand(0.5, 1.1) * (G.wanted >= 4 ? 0.6 : 1);
      const mp = new THREE.Vector3(v.pos.x, v.pos.y + 1.3, v.pos.z);
      muzzle(mp);
      const fast = P.vehicle && P.vehicle.speed > 20;
      const hit = Math.random() < (fast ? 0.12 : 0.24);
      tracer(mp, new THREE.Vector3(pp.x + (hit ? 0 : rand(-2, 2)), pp.y + 1.2, pp.z + (hit ? 0 : rand(-2, 2))));
      sfx('shot', camVolume(mp.x, mp.y, mp.z) * 0.7);
      if (hit) { if (P.vehicle) P.vehicle.damage(30, 'police'); else P.damage(6, 'police'); }
    }
  }
  // arresto
  let close = false;
  for (const v of police) if (Math.hypot(v.pos.x - pp.x, v.pos.z - pp.z) < 7 && v.speed < 4) close = true;
  for (const p of G.peds) if (p.type === 'cop' && !p.dead && p.pos.distanceTo(pp) < 2.5) close = true;
  const slow = !P.vehicle || P.vehicle.speed < 1.5;
  if (close && slow) bustT += dt; else bustT = Math.max(0, bustT - dt);
  if (bustT > 2.2) { bustT = 0; G.busted = true; }
  G.bustProgress = bustT / 2.2;
}

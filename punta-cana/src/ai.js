import * as THREE from 'three';
import { G } from './state.js';
import { makeHuman, animateHuman, sirenRed, sirenBlue, makeHeliModel } from './models.js';
import { Vehicle, circles } from './vehicles.js';
import { ROADS, SIDEWALKS, GMIN, GMAX, GRIDS, gridAt, groundHeight, floorY, parkingSpots, LOC, lightState, BEACH_X, BEACH_UMBRELLAS, PIER } from './world.js';
import { resolveCircle, lineOfSight, pointInside } from './collision.js';
import { rand, pick, clamp, wrapAngle } from './util.js';
import { blood, muzzle, tracer, decal } from './effects.js';
import { sfx, setSiren } from './audio.js';
import { addCrime, camVolume, STAR_T, explodeAt } from './combat.js';
import { SHORE_X } from './vehicles.js';
import { routeVia } from './interiors.js';
import { HUD } from './hud.js';

// aceras de cada cuadrícula (Punta Cana y Miami)
const SWS = GRIDS.map((g) => ({
  lx: g.xs.flatMap((r) => [r - 10.5, r + 10.5]), lz: g.zs.flatMap((r) => [r - 10.5, r + 10.5]),
  xmin: g.x0 - 10.5, xmax: g.x1 + 10.5, zmin: g.z0 - 10.5, zmax: g.z1 + 10.5,
}));
const swOf = (x, z) => SWS[GRIDS.indexOf(gridAt(x, z))];
const CIV_TARGET = 34, TRAFFIC_TARGET = 16;
const tv = new THREE.Vector3();

// ================= PEATONES =================
let HUD_SAY_T = 0;
export class Ped {
  constructor(x, z, opts = {}) {
    this.isPed = true;
    this.type = opts.type || 'civ';
    this.beach = !!opts.beach;
    const fem = Math.random() < 0.55;
    const look = opts.look ? opts.look : this.type === 'soldier' ? { shirt: 0x556b2f, pants: 0x4a5530, helmet: 0x3b4423, shoe: 0x2a2018, female: false } : this.beach ? { swim: fem ? 'f' : 'm', female: fem } : this.type === 'gang' ? { shirt: 0x8b0000, pants: 0x111111, cap: 0x111111 } : this.type === 'cop' ? { shirt: 0x24447a, pants: 0x0f1a2b, shoe: 0x111111, police: true, sleeves: true, female: false } : {};
    this.m = makeHuman(look); this.root = this.m.root; this.root.userData.entity = this;
    this.pos = new THREE.Vector3(x, opts.y ?? groundHeight(x, z), z);
    this.heading = 0; this.vy = 0;
    this.axis = opts.axis || 'z'; this.dir = opts.dir || 1; this.line = opts.line ?? x; this.sw = opts.sw || swOf(x, z);
    this.speed = rand(1.1, 1.6); this.phase = Math.random() * 6;
    this.mission = !!opts.mission;
    G.scene.add(this.root); G.peds.push(this);
    this.reset(opts);
  }
  reset(opts = {}) {
    this.dead = false; this.fly = null; this.deadTime = 0; this.needRespawn = false; this.alert = false;
    this.hp = opts.hp || (this.type === 'gang' ? 90 : this.type === 'cop' ? 100 : 60);
    this.state = this.type === 'soldier' ? 'guard' : this.type === 'gang' ? 'enemy' : this.beach ? (opts.sun ? 'sun' : 'stroll') : 'walk';
    this.timer = 0; this.shootCD = rand(0.8, 2);
    this.root.rotation.set(0, 0, 0);
    this.m.gun.visible = this.type !== 'civ';
    this.root.visible = true;
  }
  damage(a, src, dir, explosive) {
    if (this.dead) return;
    this.hp -= a;
    if (this.hp <= 0) { this.die(src, dir, explosive); return; }
    if (this.type === 'civ') {
      // algunos ciudadanos sacan un arma y se defienden
      if (src === 'player' && !this.clerk && !this.beach && Math.random() < 0.3) { this.type = 'gang'; this.state = 'enemy'; this.alert = true; this.m.gun.visible = true; this.armed = true; }
      else this.startFlee(src === 'player' ? G.player.getPos() : this.pos);
    } else this.alert = true;
    if (this.type === 'soldier' && src === 'player') { G.baseAlert = true; this.state = 'enemy'; }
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
    if (src === 'player') G.killCount = (G.killCount || 0) + 1;
    if (explosive) this.fly = { vx: (dir ? dir.x : 0) * 8, vy: 7, vz: (dir ? dir.z : 0) * 8, spin: rand(-10, 10) };
    else if (!this.fly) {
      this.root.rotation.x = -Math.PI / 2;
      decal(this.pos.x, this.pos.y, this.pos.z - Math.cos(this.heading) * 0.9, rand(0.7, 1.1), 0x4a0000);
    }
    if (src === 'player') {
      if (this.type === 'civ') addCrime(1);
      else if (this.type === 'cop') addCrime(3);
      else if (this.type === 'soldier') addCrime(2);
      if (Math.random() < 0.5 || this.type === 'gang') G.dropCash && G.dropCash(this.pos, this.type === 'gang' ? 80 + Math.random() * 120 : 10 + Math.random() * 50);
    }
    for (const p of G.peds) if (!p.dead && p.type === 'civ' && p.pos.distanceTo(this.pos) < 25) p.startFlee(this.pos);
  }
  // si un carro viene directo hacia él, se tira a un lado
  watchCars() {
    this.carChk = (this.carChk || 0) - 1;
    if (this.carChk > 0) return;
    this.carChk = 4;
    for (const v of G.vehicles) {
      const sp = v.speed;
      if (sp < 7 || v.isPlane || v.isBoat) continue;
      const ex = this.pos.x - v.pos.x, ez = this.pos.z - v.pos.z;
      if (Math.abs(ex) > 30 || Math.abs(ez) > 30) continue;
      const ux = v.vel.x / sp, uz = v.vel.z / sp;
      const along = ex * ux + ez * uz;
      if (along < 0 || along > sp * 1.3) continue;
      const lat = ex * -uz + ez * ux;
      if (Math.abs(lat) > 2.6) continue;
      const side = lat >= 0 ? 1 : -1;
      this.dodgeX = -uz * side; this.dodgeZ = ux * side; this.dodgeT = 0.45;
      this.heading = Math.atan2(this.dodgeX, this.dodgeZ);
      if (v.driver === 'player' && Math.random() < 0.6) { this.dodgeT = 0.45; this.fleeAfter = true; }
      return;
    }
    if (this.fleeAfter && !(this.dodgeT > 0)) { this.fleeAfter = false; this.startFlee(G.player.getPos()); }
  }
  startFlee(from) {
    if (this.type !== 'civ' || this.dead) return;
    this.state = 'flee'; this.timer = rand(6, 10); this.fleeFrom = { x: from.x, z: from.z };
    this.root.rotation.set(0, this.heading, 0);
  }
  update(dt) {
    if (this.dead) {
      this.deadTime += dt;
      if (this.fly) {
        this.fly.vy -= 20 * dt;
        this.pos.x += this.fly.vx * dt; this.pos.y += this.fly.vy * dt; this.pos.z += this.fly.vz * dt;
        this.root.rotation.x += this.fly.spin * dt;
        resolveCircle(this.pos, 0.3, this.pos.y);
        const gh = floorY(this.pos.x, this.pos.z, this.pos.y);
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
    if (this.dodgeT > 0) {
      // salto para esquivar un carro
      this.dodgeT -= dt;
      this.pos.x += this.dodgeX * 7 * dt; this.pos.z += this.dodgeZ * 7 * dt;
      resolveCircle(this.pos, 0.35, this.pos.y + 0.5); amp = 1.1;
    } else if (this.state === 'walk') this.walk(dt);
    else if (this.state === 'sun') {
      // tomando sol en la toalla
      if (this.heard()) this.startFlee(this.heard());
      else {
        this.pos.y = groundHeight(this.pos.x, this.pos.z);
        this.root.position.set(this.pos.x, this.pos.y + 0.16, this.pos.z);
        this.root.rotation.set(-Math.PI / 2, this.heading, 0, 'YXZ');
        animateHuman(this.m, 0, 0, false);
        this.m.armL.rotation.x = this.m.armR.rotation.x = this.sunArms;
        this.m.foreL.rotation.x = this.m.foreR.rotation.x = this.sunArms ? -1.2 : 0;
        return;
      }
    } else if (this.state === 'stroll') {
      // paseo por la orilla, ida y vuelta
      this.pos.x = this.line; this.pos.z += this.dir * this.speed * 0.8 * dt;
      if (Math.abs(this.pos.z - this.z0) > 70) this.dir = Math.sign(this.z0 - this.pos.z);
      this.heading = this.dir > 0 ? 0 : Math.PI;
      const h = this.heard(); if (h) this.startFlee(h);
    }
    else if (this.state === 'flee') {
      this.timer -= dt;
      const dx = this.pos.x - this.fleeFrom.x, dz = this.pos.z - this.fleeFrom.z, l = Math.hypot(dx, dz) || 1;
      const sp = 5.5;
      this.heading = Math.atan2(dx / l + Math.sin(this.phase * 0.1) * 0.3, dz / l);
      this.pos.x += Math.sin(this.heading) * sp * dt; this.pos.z += Math.cos(this.heading) * sp * dt;
      resolveCircle(this.pos, 0.35, this.pos.y + 0.5);
      amp = 1.0;
      if (this.timer <= 0) this.needRespawn = true;
    } else if (this.state === 'guard') {
      // soldado de guardia: vuelve a su puesto y vigila; si suena la alerta, ataca
      const pt = this.post, P = G.player.getPos();
      if (G.baseAlert && Math.hypot(P.x - this.pos.x, P.z - this.pos.z) < 170) { this.state = 'enemy'; this.alert = true; }
      else if (pt) {
        const dx = pt.x - this.pos.x, dz = pt.z - this.pos.z, d = Math.hypot(dx, dz);
        if (d > 0.8) { this.heading = Math.atan2(dx, dz); const sp = Math.min(d, 1.6 * dt); this.pos.x += dx / d * sp; this.pos.z += dz / d * sp; resolveCircle(this.pos, 0.35, this.pos.y + 0.5); }
        else this.heading = pt.look + Math.sin(G.time * 0.3 + this.phase) * 0.6;
      }
    } else if (this.state === 'enemy') { aim = this.enemy(dt); if (this.type === 'soldier' && !G.baseAlert && G.wanted === 0) { this.state = 'guard'; this.alert = false; } }
    else if (this.state === 'idle' && this.type === 'civ' && !this.clerk) {
      // gente quieta (por ejemplo en la discoteca): huye si oye tiros
      for (const n of G.noises) if (G.time - n.t < 0.5 && Math.hypot(n.x - this.pos.x, n.z - this.pos.z) < n.r) { this.startFlee(n); break; }
    }
    if (this.type === 'civ' && !this.clerk && !(this.dodgeT > 0)) this.watchCars();
    const moved = Math.hypot(this.pos.x - prevx, this.pos.z - prevz);
    this.phase += moved * 2.6;
    this.pos.y = floorY(this.pos.x, this.pos.z, this.pos.y);
    this.root.position.set(this.pos.x, this.pos.y + 0.03, this.pos.z);
    this.root.rotation.y = this.heading;
    animateHuman(this.m, this.phase, moved > 0.001 ? amp : 0, aim);
    if (this.dance && this.state === 'idle') danceAnim(this, G.time * 1.04 + this.phase);
  }
  heard() {
    for (const n of G.noises) if (G.time - n.t < 0.5 && Math.hypot(n.x - this.pos.x, n.z - this.pos.z) < n.r) return n;
    return null;
  }
  walk(dt) {
    const prev = this.axis === 'z' ? this.pos.z : this.pos.x;
    const step = this.dir * this.speed * dt;
    if (this.axis === 'z') { this.pos.x = this.line; this.pos.z += step; } else { this.pos.z = this.line; this.pos.x += step; }
    const cur = this.axis === 'z' ? this.pos.z : this.pos.x;
    const S = this.sw || SWS[0], lo = this.axis === 'z' ? S.zmin : S.xmin, hi = this.axis === 'z' ? S.zmax : S.xmax;
    if (cur < lo || cur > hi) {
      this.dir *= -1;
      if (this.axis === 'z') this.pos.z = clamp(this.pos.z, lo, hi); else this.pos.x = clamp(this.pos.x, lo, hi);
    } else {
      for (const s of (this.axis === 'z' ? S.lz : S.lx)) {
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
    const cop = this.type === 'cop';
    if (cop && G.wanted === 0) { this.alert = false; return false; }
    if (!this.alert && (d < 45 || (cop && d < 110))) this.alert = true;
    const sold = this.type === 'soldier';
    if (!this.alert || d > (cop || sold ? 140 : 90)) return false;
    this.heading = Math.atan2(dx, dz);
    const los = lineOfSight(this.pos.x, this.pos.z, tp.x, tp.z);
    // si el jugador está dentro de un local (o el agente adentro y el jugador afuera), entrar por la puerta
    const via = !los ? routeVia(this.pos, tp) : null;
    const hurt = this.hp < (cop ? 50 : 35);
    let mv = 0;
    // con 1 estrella la policía no dispara: corre a esposarte
    if (this.m.gun) this.m.gun.visible = !(cop && G.wanted <= 1);
    if (cop && G.wanted <= 1) {
      const mh2 = via ? Math.atan2(via.x - this.pos.x, via.z - this.pos.z) : this.heading;
      this.heading = mh2;
      const sp = d > 1.6 ? (d > 12 ? 5.6 : 4.2) : 0;
      this.pos.x += Math.sin(mh2) * sp * dt; this.pos.z += Math.cos(mh2) * sp * dt;
      resolveCircle(this.pos, 0.35, this.pos.y + 0.5);
      this.arrestRun = sp > 0;
      if (d < 3 && HUD_SAY_T < G.time) { HUD_SAY_T = G.time + 6; HUD.say('<b>Policía:</b> ¡Alto! ¡Las manos donde las vea!', 2.5); }
      return false;
    }
    this.arrestRun = false;
    // herido: retrocede buscando cubrirse; sano: se acerca hasta tener línea de tiro
    if (hurt && los && d < 35) mv = -3.5;
    else if (d > 22 || !los) mv = cop ? 4.2 : 3.4;
    else if (d < 8) mv = -2;
    let strafe = Math.sin(G.time * (hurt ? 1.6 : 0.8) + this.phase) * (hurt ? 3 : 1.6);
    let mh = this.heading;
    if (via) { mh = Math.atan2(via.x - this.pos.x, via.z - this.pos.z); mv = cop ? 4.4 : 3.6; strafe = 0; this.heading = mh; }
    const sh = Math.sin(mh), ch = Math.cos(mh);
    this.pos.x += (sh * mv - ch * strafe) * dt; this.pos.z += (ch * mv + sh * strafe) * dt;
    resolveCircle(this.pos, 0.35, this.pos.y + 0.5);
    this.shootCD -= dt;
    this.aimT = los ? (this.aimT || 0) + dt : 0;
    if (this.shootCD <= 0 && los && d < 65) {
      const lvl = cop ? G.wanted : 2;
      this.shootCD = rand(0.6, 1.2) * (cop && G.wanted >= 4 ? 0.6 : 1);
      this.m.armR.updateMatrixWorld(true);
      const mp = this.m.gun.getWorldPosition(tv).clone();
      muzzle(mp);
      // más puntería mientras más tiempo te tienen en la mira y más estrellas tengas
      const settle = Math.min(1, this.aimT / 2.5);
      const hitChance = clamp(0.5 - d / 120 + settle * 0.15 + lvl * 0.03, 0.12, 0.65) * (P.vehicle ? 0.75 : 1) * (P.moving ? 0.8 : 1) * (cop ? 0.6 : 1);
      const hit = Math.random() < hitChance;
      const end = new THREE.Vector3(tp.x + (hit ? 0 : rand(-2, 2)), tp.y + 1.2 + (hit ? 0 : rand(-1, 1)), tp.z + (hit ? 0 : rand(-2, 2)));
      tracer(mp, end);
      sfx((cop && G.wanted >= 4) || sold ? 'rifle' : 'shot', camVolume(this.pos.x, this.pos.y, this.pos.z) * 0.8);
      const dmg = (cop ? 2 + G.wanted * 0.4 : sold ? 7 : 6) * (this.weak ? 0.45 : 1);
      if (hit) { if (P.vehicle) P.vehicle.damage(dmg * 4, 'enemy'); else P.damage(dmg, cop ? 'police' : 'gang'); }
    }
    return true;
  }
  remove() {
    G.scene.remove(this.root); this.removed = true;
    if (this.towel) G.scene.remove(this.towel);
    if (this.m.dispose) this.m.dispose();
    const i = G.peds.indexOf(this); if (i >= 0) G.peds.splice(i, 1);
  }
}

// baile: brazos arriba, cadera y rebote al ritmo
function danceAnim(p, t) {
  const m = p.m, b = Math.sin(t * 8.1), k = Math.floor(p.phase * 10) % 3;
  m.armL.rotation.x = k === 0 ? -2.6 + b * 0.5 : -0.9 - b * 0.8; m.armR.rotation.x = k === 0 ? -2.6 - b * 0.5 : -0.9 + b * 0.8;
  m.armL.rotation.z = 0.35; m.armR.rotation.z = -0.35;
  m.foreL.rotation.x = m.foreR.rotation.x = -0.8;
  m.torso.rotation.y = Math.sin(t * 4.05) * 0.35;
  m.legL.rotation.x = Math.max(0, b) * 0.35; m.legR.rotation.x = Math.max(0, -b) * 0.35;
  m.kneeL.rotation.x = Math.max(0, b) * 0.5; m.kneeR.rotation.x = Math.max(0, -b) * 0.5;
  p.root.position.y += Math.abs(b) * 0.07;
  p.root.rotation.y = p.heading + Math.sin(t * 2) * 0.4;
}

function sidewalkSpawn(px, pz, minD, maxD) {
  for (let t = 0; t < 20; t++) {
    const axis = Math.random() < 0.5 ? 'x' : 'z';
    const S = swOf(px, pz);
    const lines = (axis === 'z' ? S.lx : S.lz).filter((s) => Math.abs(s - (axis === 'z' ? px : pz)) < maxD);
    if (!lines.length) continue;
    const line = pick(lines);
    const along = axis === 'z' ? clamp(pz + rand(-maxD, maxD), S.zmin, S.zmax) : clamp(px + rand(-maxD, maxD), S.xmin, S.xmax);
    const x = axis === 'z' ? line : along, z = axis === 'z' ? along : line;
    const d = Math.hypot(x - px, z - pz);
    if (d < minD || d > maxD) continue;
    return { x, z, axis, line, dir: Math.random() < 0.5 ? 1 : -1, sw: S };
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
// nodo = [i, j, cuadrícula]
const nodePos = (n) => { const g = GRIDS[n[2] || 0]; return { x: g.xs[n[0]], z: g.zs[n[1]] }; };
function neighbors(n) {
  const [i, j] = n, k = n[2] || 0, g = GRIDS[k], o = [];
  if (i > 0) o.push([i - 1, j, k]); if (i < g.xs.length - 1) o.push([i + 1, j, k]);
  if (j > 0) o.push([i, j - 1, k]); if (j < g.zs.length - 1) o.push([i, j + 1, k]);
  return o;
}
function lane(a, b) {
  const A = nodePos(a), B = nodePos(b);
  const dx = Math.sign(B.x - A.x), dz = Math.sign(B.z - A.z);
  return { A, B, dx, dz, rx: -dz, rz: dx, len: Math.abs(B.x - A.x) + Math.abs(B.z - A.z) };
}
const same = (a, b) => a && b && a[0] === b[0] && a[1] === b[1] && (a[2] || 0) === (b[2] || 0);

export function spawnTraffic(px, pz, minD, maxD, spec, mode = 'traffic') {
  for (let t = 0; t < 25; t++) {
    const k = GRIDS.indexOf(gridAt(px, pz)), g = GRIDS[k];
    const a = [Math.floor(Math.random() * g.xs.length), Math.floor(Math.random() * g.zs.length), k];
    const b = pick(neighbors(a));
    const L = lane(a, b);
    const along = rand(20, L.len - 30);
    const x = L.A.x + L.rx * 3.5 + L.dx * along, z = L.A.z + L.rz * 3.5 + L.dz * along;
    const d = Math.hypot(x - px, z - pz);
    if (d < minD || d > maxD) continue;
    if (G.vehicles.some((v) => Math.hypot(v.pos.x - x, v.pos.z - z) < 12)) continue;
    // en la Gran Manzana la mitad del tráfico son taxis amarillos
    if (mode === 'traffic' && ((g.ny && Math.random() < 0.45) || (k === 0 && Math.random() < 0.3))) spec = 'taxi';
    const v = new Vehicle(spec, x, z, Math.atan2(L.dx, L.dz));
    v.ai = { mode, a, b, next: null, panic: 0, stuck: 0, rev: 0, shootCD: rand(1, 2), honk: 0 };
    const sp = mode === 'police' ? 15 : 10;
    v.vel.set(Math.sin(v.heading) * sp, 0, Math.cos(v.heading) * sp);
    return v;
  }
  return null;
}

function obstacleAhead(v, range, skip = null) {
  const sh = Math.sin(v.heading), ch = Math.cos(v.heading);
  const rx = -ch, rz = sh;
  let nearest = range;
  obHit = null;
  const test = (x, z, w, o, lat = 0) => {
    const ex = x - v.pos.x, ez = z - v.pos.z;
    const f = ex * sh + ez * ch;
    if (f <= 1 || f > range) return;
    const l = Math.abs(ex * rx + ez * rz - lat);
    if (l < w && f < nearest) { nearest = f; obHit = o; }
  };
  const lat = 0;
  for (const o of G.vehicles) if (o !== v && o !== skip && !(o.isPlane && !o.onGround)) test(o.pos.x, o.pos.z, 2.6, o, lat);
  for (const p of G.peds) if (!p.dead && Math.abs(p.pos.x - v.pos.x) < range && Math.abs(p.pos.z - v.pos.z) < range) test(p.pos.x, p.pos.z, 1.8, p, lat);
  const P = G.player;
  if (!P.vehicle && !P.dead) test(P.pos.x, P.pos.z, 1.9, P, lat);
  return nearest < range ? nearest : -1;
}
let obHit = null;
// ¿está libre el carril contrario para rebasar? (mira 30 m hacia adelante a la izquierda)
function passClear(v, off, L) {
  const sh = L.dx, ch = L.dz, rx = L.rx, rz = L.rz;
  for (const o of G.vehicles) {
    if (o === v) continue;
    const ex = o.pos.x - v.pos.x, ez = o.pos.z - v.pos.z, f = ex * sh + ez * ch, l = ex * rx + ez * rz;
    if (f > -4 && f < 34 && Math.abs(l - off) < 2.8 && !(o.speed < 0.5 && f < 9)) return false;
  }
  return true;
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
  // disparos cerca: el conductor sale huyendo
  for (const n of G.noises) if (G.time - n.t < 0.4 && Math.hypot(n.x - v.pos.x, n.z - v.pos.z) < n.r) { ai.panic = Math.max(ai.panic, 8); break; }
  let desired = ai.panic > 0 ? 24 : turning ? 7 : 13;
  // semáforos: frena antes de la línea si no está en verde
  if (ai.panic <= 0) {
    const st = lightState(L.dx !== 0 ? 'x' : 'z');
    const toLine = L.len - 13.5 - along;
    if (st !== 'g' && toLine > -1 && toLine < 32 && !(st === 'y' && toLine < 8)) desired = Math.min(desired, Math.max(0, toLine * 0.8));
  }
  // rebasar: si lo que tiene adelante está parado (choque, carro abandonado, tú estacionado) y el otro carril está libre, lo esquiva
  const ob0 = obstacleAhead(v, ai.panic > 0 ? 9 : 15);
  const blocker = obHit;
  const stuckBehind = ob0 > 0 && ob0 < 11 && blocker && blocker !== G.player && (blocker.dead || (blocker.speed !== undefined && blocker.speed < 0.6 && !(blocker.ai && blocker.ai.mode === 'traffic' && !blocker.ai.passOff && lightState(L.dx !== 0 ? 'x' : 'z') !== 'g')));
  if (stuckBehind && v.speed < 3) ai.waitT = (ai.waitT || 0) + dt; else if (!ai.passOff) ai.waitT = 0;
  if (!ai.passOff && ai.waitT > 1.5 && !turning && passClear(v, -4.1, L)) { ai.passOff = -4.1; ai.passT = 4; ai.passBy = blocker; }
  if (ai.passOff) {
    ai.passT -= dt;
    // vuelve a su carril cuando ya pasó (o si viene alguien de frente)
    if (ai.passT <= 0 || turning || (ai.passT < 3 && !passClear(v, -4.1, L))) { ai.passOff = 0; ai.waitT = 0; ai.passBy = null; }
    else { const rx = L.rx, rz = L.rz; tx += rx * ai.passOff; tz += rz * ai.passOff; desired = Math.min(desired, 9); }
  }
  const ob = ai.passOff ? obstacleAhead(v, 10, ai.passBy) : ob0;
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
    if (v.isBoat) return { throttle: 0, steer: 0, handbrake: true };
    return trafficCtrlSafe(v, dt);
  }
  if (ai.mode === 'roadblock') return { throttle: 0, steer: 0, handbrake: true };
  const tp = P.getPos(), pv = P.vehicle ? P.vehicle.vel : tv.set(0, 0, 0);
  const seen = G.lostTimer < 3;
  let tx, tz;
  const dReal = Math.hypot(tp.x - v.pos.x, tp.z - v.pos.z);
  if (seen || dReal < 25) {
    // intercepta: apunta a donde vas a estar, no a donde estás
    const lead = clamp(dReal / Math.max(18, v.speed), 0.3, 1.6);
    tx = tp.x + pv.x * lead; tz = tp.z + pv.z * lead;
    // maniobra PIT: si va detrás de ti a alta velocidad, apunta a una esquina trasera y embiste
    if (P.vehicle && dReal < 22 && P.vehicle.speed > 10) {
      const ph = P.vehicle.heading, side = (ai.pitSide = ai.pitSide || (Math.random() < 0.5 ? 1 : -1));
      tx = tp.x - Math.sin(ph) * 1.8 + Math.cos(ph) * side * 1.2 + pv.x * 0.25;
      tz = tp.z - Math.cos(ph) * 1.8 - Math.sin(ph) * side * 1.2 + pv.z * 0.25;
    }
  } else {
    // te perdieron de vista: van a la última posición conocida y buscan alrededor
    const ls = G.lastSeen || tp;
    const a = G.time * 0.25 + (ai.searchOff = ai.searchOff ?? Math.random() * 6);
    tx = ls.x + Math.cos(a) * 45; tz = ls.z + Math.sin(a) * 45;
  }
  const d = Math.hypot(tx - v.pos.x, tz - v.pos.z);
  let desired = d > 30 ? v.spec.maxSpeed * 0.95 : d > 12 ? Math.max(16, (P.vehicle ? P.vehicle.speed + 7 : 14)) : (P.vehicle && P.vehicle.speed > 6 ? P.vehicle.speed + 6 : 0);
  if (!seen && dReal > 25) desired = Math.min(desired, 22);
  if (!P.vehicle && dReal < 25) desired = dReal > 9 ? 6 : 0;
  if (ai.rev > 0) { ai.rev -= dt; return { throttle: -1, steer: ai.revSteer, handbrake: false }; }
  const c = steerTo(v, tx, tz, desired, 2.8);
  if (Math.abs(c.diff) > 0.9 && v.speed > 18) c.throttle = Math.min(c.throttle, -0.4);
  if (desired > 3 && v.speed < 1.2) { ai.stuck += dt; if (ai.stuck > 1.0) { ai.rev = 1.1; ai.revSteer = -c.steer || 1; ai.stuck = 0; } } else ai.stuck = 0;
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
// ---------- gente en la playa (bañistas) ----------
const BEACH_TARGET = 14;
const towelGeo = new THREE.PlaneGeometry(0.95, 1.9);
const TOWEL_COLS = [0xff5d8f, 0x3a86ff, 0xffd60a, 0x2ec4b6, 0xffffff, 0xff9f1c, 0x9b5de5];
const towelMats = TOWEL_COLS.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95 }));
function spawnBeachPed(pz, minD, maxD) {
  const P = G.player.getPos();
  for (let t = 0; t < 12; t++) {
    const z = pz + rand(-maxD, maxD);
    if (Math.abs(z - PIER.z) < 12 || Math.abs(z) > 670) continue;
    const sun = Math.random() < 0.55;
    let x, heading = 0;
    if (sun) {
      const near = BEACH_UMBRELLAS.filter((u) => Math.abs(u.z - z) < 8);
      const u = near.length ? pick(near) : null;
      x = u ? u.x + rand(-1, 1) * 0.6 + (Math.random() < 0.5 ? 2.2 : -2.2) : rand(452, 484);
      heading = Math.random() < 0.5 ? Math.PI / 2 : -Math.PI / 2;
    } else x = rand(474, 488);
    const zz = sun && BEACH_UMBRELLAS.length ? z + rand(-1.5, 1.5) : z;
    const d = Math.hypot(x - P.x, zz - P.z);
    if (d < minD || d > maxD) continue;
    return makeBeachPed(x, zz, sun, heading);
  }
  return null;
}
function makeBeachPed(x, zz, sun, heading) {
  const p = new Ped(x, zz, { beach: true, sun, line: x });
  p.z0 = zz; p.heading = heading; p.speed = rand(0.9, 1.3); p.sunArms = Math.random() < 0.4 ? -2.9 : 0;
  if (sun) {
    const tw = new THREE.Mesh(towelGeo, pick(towelMats));
    tw.rotation.set(-Math.PI / 2, heading, 0, 'YXZ'); tw.position.set(x, groundHeight(x, zz) + 0.03, zz); tw.receiveShadow = true;
    // la toalla queda debajo del cuerpo (la cabeza apunta hacia -sin(heading))
    tw.position.x -= Math.sin(heading) * 0.85;
    G.scene.add(tw); p.towel = tw;
  }
  return p;
}
// coloca bañistas en un tramo concreto (para el tráiler)
export function stageBeach([z0, z1]) {
  for (const p of G.peds.filter((q) => q.beach && q.pos.z > z0 - 10 && q.pos.z < z1 + 10)) p.remove();
  for (let z = z0; z < z1; z += rand(5, 8)) {
    const sun = Math.random() < 0.6, x = sun ? rand(458, 470) : rand(474, 482);
    makeBeachPed(x, z, sun, Math.random() < 0.5 ? Math.PI / 2 : -Math.PI / 2);
  }
}
let beachT = 0;
function updateBeach(dt, pp) {
  beachT -= dt;
  const nearBeach = pp.x > 300;
  let n = 0;
  for (let i = G.peds.length - 1; i >= 0; i--) {
    const p = G.peds[i];
    if (!p.beach) continue;
    const d = Math.hypot(p.pos.x - pp.x, p.pos.z - pp.z);
    if (d > 210 || (p.needRespawn && d > 50) || (p.dead && p.deadTime > 40 && d > 30)) { p.remove(); continue; }
    n++;
  }
  if (nearBeach && beachT <= 0 && n < BEACH_TARGET) { beachT = 0.25; spawnBeachPed(pp.z, n < 4 ? 20 : 60, 150); }
}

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
  return r < 0.42 ? 'sedan' : r < 0.58 ? 'taxi' : r < 0.72 ? 'tacona' : r < 0.8 ? 'rango' : r < 0.85 ? 'mustango' : r < 0.89 ? 'ferrino' : r < 0.915 ? 'aston' : r < 0.94 ? 'volta' : r < 0.955 ? 'mclara' : r < 0.965 ? 'porsa' : r < 0.972 ? 'supremo' : r < 0.979 ? 'demonio' : r < 0.986 ? 'claseg' : r < 0.993 ? 'lambora' : r < 0.997 ? 'veloce' : 'rimac';
}

export function updateAI(dt) {
  const P = G.player, pp = P.getPos();
  // peatones
  for (let i = G.peds.length - 1; i >= 0; i--) {
    const p = G.peds[i];
    const d = Math.hypot(p.pos.x - pp.x, p.pos.z - pp.z);
    p.root.visible = d < 170 || !!p.mission;
    if (d < 260 || p.mission) p.update(dt);
    if (p.mission || p.beach || p.post) continue; // los soldados los maneja base.js
    const recycle = d > 250 || (p.needRespawn && d > 50) || (p.dead && p.deadTime > 40 && d > 30) || (p.dead && p.deadTime > 90);
    if (recycle) {
      if (p.type !== 'civ') { p.remove(); continue; }
      const s = sidewalkSpawn(pp.x, pp.z, 80, 200);
      if (s) {
        p.pos.set(s.x, 0, s.z); p.axis = s.axis; p.line = s.line; p.dir = s.dir; p.sw = s.sw; p.type = 'civ'; p.reset();
      }
    }
  }
  pedT -= dt;
  updateBeach(dt, pp);
  const civs = G.peds.filter((p) => p.type === 'civ' && !p.mission && !p.beach).length;
  if (pedT <= 0 && civs < CIV_TARGET) {
    pedT = 0.5;
    const s = sidewalkSpawn(pp.x, pp.z, 80, 200);
    if (s) new Ped(s.x, s.z, s);
  }
  // vehículos estacionados persistentes
  for (const sp of parkingSpots) {
    const d = Math.hypot(sp.x - pp.x, sp.z - pp.z);
    if (!sp.vehicle && d < 130 && (d > 60 || sp.island)) {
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
      else if (ai.mode === 'police' || ai.mode === 'roadblock') c = policeCtrl(v, dt);
      else if (ai.mode === 'race') c = raceCtrl(v, dt);
    }
    if (d < 400 || v.mission || (ai && ai.mode === 'race')) v.update(dt, c);
    // eliminar lejanos
    const far = d > (v.dead ? 120 : 330);
    if ((far || (ai && ai.mode === 'roadblock' && d > 260)) && !v.mission && !v.spot && !v.owned && v !== G.plane && !(ai && ai.mode === 'race')) {
      if (!(ai && ai.mode === 'police' && G.wanted > 0 && d < 500)) v.remove();
    } else if (v.dead && v.deadTime > 60 && d > 60 && !v.mission) v.remove();
  }
  trafT -= dt;
  if (trafT <= 0 && traffic < TRAFFIC_TARGET) { trafT = 0.7; spawnTraffic(pp.x, pp.z, 120, 300, pickTrafficSpec()); }
  updateWanted(dt);
}

// ================= POLICÍA / BUSCADO =================
let bustT = 0, sirenFlip = 0, blockT = 0, heliT = 0;
const isCop = (v) => v.ai && (v.ai.mode === 'police' || v.ai.mode === 'roadblock') && !v.dead;

// ---------- Helicóptero ----------
class Heli {
  constructor(x, z) {
    this.parts = makeHeliModel(); this.root = this.parts.root; this.root.userData.entity = this;
    this.pos = new THREE.Vector3(x, 70, z); this.vel = new THREE.Vector3(); this.heading = 0;
    this.hp = 700; this.dead = false; this.shootCD = 2; this.leave = 0; this.spin = 0;
    G.scene.add(this.root); G.helis.push(this);
  }
  damage(a, src) {
    if (this.dead) return;
    this.hp -= a;
    if (this.hp <= 0) { this.dead = true; this.fallV = 0; if (src === 'player') addCrime(3); HUD_say('¡Derribaste el helicóptero!'); }
  }
  update(dt) {
    const P = G.player, tp = P.getPos();
    this.parts.rotor.rotation.y += dt * 28;
    if (this.dead) {
      this.fallV += 18 * dt; this.pos.y -= this.fallV * dt; this.spin += dt * 4;
      this.root.rotation.y += this.spin * dt * 3;
      if (Math.random() < 0.6) fireFx(this.pos);
      if (this.pos.y <= groundHeight(this.pos.x, this.pos.z) + 1) { explodeAt(this.pos.clone(), 'player', 1.6); this.remove(); }
      this.root.position.copy(this.pos);
      return;
    }
    // se va si bajan las estrellas
    if (G.wanted < 4 || P.dead) this.leave += dt; else this.leave = 0;
    let gx, gz, gy = 34;
    if (this.leave > 0) { gx = this.pos.x + 300; gz = this.pos.z + 300; gy = 120; if (this.leave > 25) { this.remove(); return; } }
    else {
      const a = G.time * 0.35;
      gx = tp.x + Math.cos(a) * 28; gz = tp.z + Math.sin(a) * 28;
      gy = Math.max(gy, groundHeight(tp.x, tp.z) + 30);
    }
    const dx = gx - this.pos.x, dy = gy - this.pos.y, dz = gz - this.pos.z;
    const maxV = 42;
    this.vel.x += clamp(dx * 0.8 - this.vel.x, -14, 14) * dt; this.vel.z += clamp(dz * 0.8 - this.vel.z, -14, 14) * dt;
    const sp = Math.hypot(this.vel.x, this.vel.z); if (sp > maxV) { this.vel.x *= maxV / sp; this.vel.z *= maxV / sp; }
    this.vel.y = clamp(dy, -8, 8);
    this.pos.addScaledVector(this.vel, dt);
    const look = Math.atan2(tp.x - this.pos.x, tp.z - this.pos.z);
    this.heading = wrapAngle(this.heading + wrapAngle(look - this.heading) * Math.min(1, dt * 2));
    this.root.position.copy(this.pos);
    this.root.rotation.set(0, this.heading, 0);
    const sh = Math.sin(this.heading), ch = Math.cos(this.heading);
    const vfw = this.vel.x * sh + this.vel.z * ch, vrt = this.vel.x * -ch + this.vel.z * sh;
    this.parts.body.rotation.set(clamp(vfw * 0.012, -0.35, 0.35), 0, clamp(-vrt * 0.012, -0.35, 0.35));
    // reflector de noche, apuntando al jugador
    const beam = this.parts.beam;
    beam.material.opacity = G.night > 0.4 ? 0.1 : 0;
    if (beam.material.opacity > 0) { beam.lookAt(tp.x, tp.y, tp.z); beam.rotateX(Math.PI / 2); }
    // disparos desde la puerta
    const d = Math.hypot(tp.x - this.pos.x, tp.z - this.pos.z);
    this.shootCD -= dt;
    if (this.leave === 0 && d < 95 && this.shootCD <= 0 && !P.dead) {
      this.shootCD = rand(0.35, 0.7);
      const mp = new THREE.Vector3(this.pos.x, this.pos.y - 1, this.pos.z);
      const fast = P.vehicle && P.vehicle.speed > 25;
      const hit = Math.random() < (fast ? 0.08 : 0.15);
      tracer(mp, new THREE.Vector3(tp.x + (hit ? 0 : rand(-3, 3)), tp.y + 1, tp.z + (hit ? 0 : rand(-3, 3))));
      sfx('smg', camVolume(mp.x, mp.y, mp.z, 220) * 0.8);
      if (hit) { if (P.vehicle) P.vehicle.damage(17, 'police'); else P.damage(3, 'police'); }
    }
  }
  remove() { G.scene.remove(this.root); const i = G.helis.indexOf(this); if (i >= 0) G.helis.splice(i, 1); this.removed = true; }
}
let HUD_say = () => {}, fireFx = () => {};
export function setPoliceHooks(say, fx) { HUD_say = say; fireFx = fx; }

// Barricada en la calle por donde vas
function spawnRoadblock(P) {
  const v = P.vehicle; if (!v || v.isBoat || v.isPlane || v.speed < 10) return false;
  const ux = v.vel.x / v.speed, uz = v.vel.z / v.speed;
  const alongX = Math.abs(ux) > Math.abs(uz);
  const road = ROADS.reduce((b, r) => (Math.abs(r - (alongX ? v.pos.z : v.pos.x)) < Math.abs(b - (alongX ? v.pos.z : v.pos.x)) ? r : b), ROADS[0]);
  if (Math.abs(road - (alongX ? v.pos.z : v.pos.x)) > 9) return false;
  const ahead = 150;
  let px = alongX ? v.pos.x + Math.sign(ux) * ahead : road, pz = alongX ? road : v.pos.z + Math.sign(uz) * ahead;
  // no en un cruce
  for (const c of ROADS) { if (alongX && Math.abs(px - c) < 14) px += Math.sign(ux) * 18; if (!alongX && Math.abs(pz - c) < 14) pz += Math.sign(uz) * 18; }
  if (px < GMIN - 5 || px > GMAX + 5 || pz < GMIN - 5 || pz > GMAX + 5) return false;
  const units = [];
  for (const o of [-3.6, 3.6]) {
    const x = alongX ? px : road + o, z = alongX ? road + o : pz;
    const car = new Vehicle(G.wanted >= 4 ? 'policeSuv' : 'police', x, z, alongX ? (o > 0 ? 0 : Math.PI) : (o > 0 ? Math.PI / 2 : -Math.PI / 2));
    car.ai = { mode: 'roadblock', shootCD: rand(0.5, 1.5), stuck: 0, rev: 0 };
    units.push(car);
  }
  for (const o of [-1, 1]) {
    const x = alongX ? px - Math.sign(ux) * 3 : road + o * 6.5, z = alongX ? road + o * 6.5 : pz - Math.sign(uz) * 3;
    const cop = new Ped(x, z, { type: 'cop' }); cop.state = 'enemy'; cop.alert = true; cop.m.gun.visible = true;
  }
  return true;
}

export function updateWanted(dt) {
  const P = G.player, pp = P.getPos();
  const police = G.vehicles.filter(isCop);
  for (let i = G.helis.length - 1; i >= 0; i--) G.helis[i].update(dt);
  sirenFlip += dt;
  const on = G.wanted > 0;
  const ph = Math.floor(sirenFlip * 6) % 2;
  sirenRed.emissiveIntensity = on ? (ph ? 3 : 0.1) : 0;
  sirenBlue.emissiveIntensity = on ? (ph ? 0.1 : 3) : 0;
  // una luz real de sirena (roja/azul) sobre la patrulla más cercana: ilumina la calle y los carros
  const sirenLight = G.sirenLight;
  if (sirenLight) {
  let nv = null, nd = 1e9;
  for (const v of police) { const d = Math.hypot(v.pos.x - pp.x, v.pos.z - pp.z); if (d < nd) { nd = d; nv = v; } }
  if (on && nv && nd < 120) {
    sirenLight.position.set(nv.pos.x, nv.pos.y + 2.4, nv.pos.z);
    sirenLight.color.setHex(Math.floor(sirenFlip * 3) % 2 ? 0x1050ff : 0xff1010);
    sirenLight.intensity = (Math.floor(sirenFlip * 12) % 4 < 3 ? 28 : 4);
  } else sirenLight.intensity = 0;
  }
  let nearest = 1e9;
  for (const v of police) nearest = Math.min(nearest, Math.hypot(v.pos.x - pp.x, v.pos.z - pp.z));
  for (const h of G.helis) if (!h.dead) nearest = Math.min(nearest, Math.hypot(h.pos.x - pp.x, h.pos.z - pp.z) * 1.5);
  setSiren(on ? clamp(1 - nearest / 150, 0, 1) : 0, G.time);
  if (G.wanted <= 0 || P.dead) { bustT = 0; return; }
  // ¿te ven?
  let seen = false;
  for (const v of police) {
    const d = Math.hypot(v.pos.x - pp.x, v.pos.z - pp.z);
    if (d < 110 && lineOfSight(v.pos.x, v.pos.z, pp.x, pp.z, 2)) { seen = true; break; }
  }
  for (const p of G.peds) if (p.type === 'cop' && !p.dead && p.pos.distanceTo(pp) < 70) seen = true;
  for (const h of G.helis) if (!h.dead && h.leave === 0 && Math.hypot(h.pos.x - pp.x, h.pos.z - pp.z) < 140) seen = true;
  if (seen) { G.lostTimer = 0; G.lastSeen = { x: pp.x, z: pp.z }; } else G.lostTimer += dt;
  // cuesta más perderlos
  if (G.lostTimer > 12 + G.wanted * 5) {
    G.wanted--; G.crime = STAR_T[G.wanted]; G.lostTimer = 0;
  }
  // refuerzos
  const want = [0, 2, 3, 5, 7, 9][G.wanted];
  polT -= dt;
  const atSea = P.vehicle && P.vehicle.isBoat;
  if (police.filter((v) => v.ai.mode === 'police' && !v.isBoat).length < want && polT <= 0 && !atSea) {
    polT = 2;
    const v = spawnTraffic(pp.x, pp.z, 100, 220, G.wanted >= 4 && Math.random() < 0.5 ? 'policeSuv' : 'police', 'police');
    if (!v) polT = 0.4;
  }
  // lanchas de la policía si estás en el mar
  if (atSea && polT <= 0 && police.filter((v) => v.isBoat).length < Math.min(3, G.wanted)) {
    polT = 4;
    const a = Math.random() * Math.PI * 2, x = Math.max(SHORE_X + 20, pp.x + Math.cos(a) * 140), z = pp.z + Math.sin(a) * 140;
    const b = new Vehicle('lancha', x, z, Math.atan2(pp.x - x, pp.z - z), { color: 0x0b3d91 });
    b.ai = { mode: 'police', shootCD: rand(1, 2), stuck: 0, rev: 0 };
  }
  // barricadas
  blockT -= dt;
  if (G.wanted >= 3 && blockT <= 0 && P.vehicle && !atSea) { blockT = spawnRoadblock(P) ? 28 : 3; }
  // helicóptero
  heliT -= dt;
  if (G.wanted >= 4 && G.helis.filter((h) => !h.dead && h.leave === 0).length < (G.wanted >= 5 ? 2 : 1) && heliT <= 0) {
    heliT = 20;
    const a = Math.random() * Math.PI * 2;
    new Heli(pp.x + Math.cos(a) * 250, pp.z + Math.sin(a) * 250);
  }
  // policías que se bajan de la patrulla si estás a pie
  if (!P.vehicle) for (const v of police) {
    if (v.isBoat || v.ai.deployed || v.speed > 2) continue;
    if (Math.hypot(v.pos.x - pp.x, v.pos.z - pp.z) > 40) continue;
    v.ai.deployed = true;
    if (G.peds.filter((p) => p.type === 'cop' && !p.dead).length > 10) continue;
    for (const sg of [-1, 1]) {
      const sh = Math.sin(v.heading), ch = Math.cos(v.heading);
      const cop = new Ped(v.pos.x + ch * sg * 2, v.pos.z - sh * sg * 2, { type: 'cop' });
      cop.state = 'enemy'; cop.alert = true; cop.m.gun.visible = true;
    }
  }
  // disparos desde las patrullas
  for (const v of police) {
    const d = Math.hypot(v.pos.x - pp.x, v.pos.z - pp.z);
    v.ai.shootCD -= dt;
    if (G.wanted >= 2 && d < 50 && v.ai.shootCD <= 0 && lineOfSight(v.pos.x, v.pos.z, pp.x, pp.z, 1.5)) {
      v.ai.shootCD = rand(0.5, 1.0) * (G.wanted >= 4 ? 0.55 : 1);
      const mp = new THREE.Vector3(v.pos.x, v.pos.y + 1.3, v.pos.z);
      muzzle(mp);
      const fast = P.vehicle && P.vehicle.speed > 22;
      const hit = Math.random() < (fast ? 0.1 : 0.2) * (1 + G.wanted * 0.06);
      tracer(mp, new THREE.Vector3(pp.x + (hit ? 0 : rand(-2, 2)), pp.y + 1.2, pp.z + (hit ? 0 : rand(-2, 2))));
      sfx(G.wanted >= 4 ? 'rifle' : 'shot', camVolume(mp.x, mp.y, mp.z) * 0.7);
      if (hit) { if (P.vehicle) P.vehicle.damage(12 + G.wanted * 2, 'police'); else P.damage(1.6 + G.wanted * 0.3, 'police'); }
    }
  }
  // arresto
  let close = false;
  // a pie solo te esposa un policía a pie (las patrullas sueltan agentes)
  if (P.vehicle) for (const v of police) if (!v.isBoat && Math.hypot(v.pos.x - pp.x, v.pos.z - pp.z) < 7 && v.speed < 4) close = true;
  for (const p of G.peds) if (p.type === 'cop' && !p.dead && p.pos.distanceTo(pp) < 2.5) close = true;
  // atrapado en el carro: rodeado y casi detenido
  const slow = !P.vehicle || P.vehicle.speed < 1.5;
  if (close && slow) bustT += dt; else bustT = Math.max(0, bustT - dt);
  if (bustT > 2.2) { bustT = 0; G.busted = true; }
  G.bustProgress = bustT / 2.2;
}
G.__lane = (a, b) => lane(a, b);

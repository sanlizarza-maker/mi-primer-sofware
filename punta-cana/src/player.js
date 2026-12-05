import * as THREE from 'three';
import { G } from './state.js';
import { keys, mouse, wasPressed, axes } from './input.js';
import { makeHuman, animateHuman, makeGunModels } from './models.js';
import { groundHeight, floorY, BOUNDS, clampLand, PIER, onPier, LOC, islandAt, islandNorm, ISLANDS, onIslandDock } from './world.js';
import { resolveCircle, pointInside } from './collision.js';
import { clamp, wrapAngle, lerp } from './util.js';
import { WEAPONS, fireWeapon, fighterGuns } from './weapons.js';
import { sfx, setEngine } from './audio.js';
import { addCrime } from './combat.js';
import { tankFire } from './base.js';
import { HUD } from './hud.js';
import { circles, SHORE_X } from './vehicles.js';
import { interiorAt } from './interiors.js';

const _muz = new THREE.Vector3(), _bb = new THREE.Box3();
const v3 = new THREE.Vector3(), _flipQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI);

export class Player {
  constructor() {
    // protagonista: camiseta marrón, bermudas beige, zuecos azules con adornos
    this.m = makeHuman({ shirt: 0x9a8270, pants: 0xd8ccb2, skin: 0xd6a47c, hair: 0x2a1a10, female: false, shoe: 0x2f3e57, shorts: true, longShorts: true, sleeves: true, hairStyle: 'short', fringe: true, print: 0xf2efe8, clogs: true });
    this.root = this.m.root; this.root.userData.entity = this;
    this.pos = new THREE.Vector3(LOC.spawn.x, 0, LOC.spawn.z);
    this.heading = LOC.spawn.h; this.vy = 0; this.onGround = true;
    this.maxHp = 200; this.hp = 200; this.armor = 0; this.dead = false; this.vehicle = null; this.sinceHurt = 99;
    this.camYaw = this.heading; this.camPitch = -0.18; this.camIdle = 0;
    this.owned = WEAPONS.map((w, i) => i < 2);
    this.clip = WEAPONS.map((w, i) => (i === 1 ? 12 : 0));
    this.ammo = WEAPONS.map((w, i) => (i === 1 ? 48 : 0));
    this.weapon = 1; this.cool = 0; this.reload = 0;
    this.phase = 0; this.aiming = false; this.moving = false;
    this.camPos = new THREE.Vector3();
    this.hurtT = 0;
    // modelo distinto para cada arma; m.gun queda invisible y marca la boca del cañón
    this.guns = makeGunModels();
    for (const k in this.guns) this.m.foreR.add(this.guns[k].mesh);
    this.swapT = 0;
    G.scene.add(this.root);
  }
  getPos() { return this.vehicle ? this.vehicle.pos : this.pos; }
  // puerta cercana, salvo que haya un vehículo todavía más cerca
  doorPick() {
    const d = G.doorNear; if (!d || this.vehicle) return null;
    const v = this.nearestVehicle(); if (!v) return d;
    const dd = Math.hypot(d.x - this.pos.x, d.z - this.pos.z), dv = Math.hypot(v.pos.x - this.pos.x, v.pos.z - this.pos.z) - (v.spec.W || 2) / 2;
    return dd < dv ? d : null;
  }

  damage(a, src) {
    if (this.dead || G.godMode) return;
    if (this.armor > 0) { const ab = Math.min(this.armor, a * 0.8); this.armor -= ab; a -= ab; }
    this.hp -= a; this.sinceHurt = 0;
    HUD.hurt();
    if (this.hp <= 0) { this.hp = 0; this.dead = true; }
  }

  nearestVehicle() {
    let best = null, bd = 6;
    for (const v of G.vehicles) {
      if (v.dead) continue;
      const d = Math.hypot(v.pos.x - this.pos.x, v.pos.z - this.pos.z) - (v.isPlane ? (v.spec.style === 'airliner' ? 9 : v.spec.style === 'jet' || v.spec.style === 'fighter' ? 4 : 1.5) : v.isBoat ? Math.max(0, v.spec.L / 2 - 3) : 0);
      if (d < bd && Math.abs(v.pos.y - this.pos.y) < 3) { bd = d; best = v; }
    }
    return best;
  }

  enterVehicle(v) {
    if (v.ai && (v.ai.mode === 'traffic' || v.ai.mode === 'police' || v.ai.mode === 'race')) {
      if (v.ai.mode === 'race') return;
      G.spawnFleeingDriver && G.spawnFleeingDriver(v, v.ai.mode === 'police');
      if (v.ai.mode === 'police') addCrime(3);
      v.ai = null;
    } else if (v.spec.police) addCrime(2);
    this.vehicle = v; v.driver = 'player';
    this.root.visible = false;
    sfx('door', 0.8);
    this.camIdle = 0;
  }

  exitVehicle() {
    const v = this.vehicle;
    if (!v) return;
    if (v.isBoat) {
      const nearPier = v.pos.x > PIER.x0 - 2 && v.pos.x < PIER.x1 + 2 && Math.abs(v.pos.z - PIER.z) < PIER.hw + 5;
      if (nearPier) this.pos.set(clamp(v.pos.x, PIER.x0 + 2, PIER.x1 - 3), 0.8, PIER.z + Math.sign(v.pos.z - PIER.z || 1) * (PIER.hw - 1));
      else if (v.pos.x > 650 && ISLANDS.some((q) => islandNorm(q, v.pos.x, v.pos.z) < 1.35) || onIslandDock(v.pos.x, v.pos.z + 3) || onIslandDock(v.pos.x, v.pos.z - 3)) {
        // isla: bajas en la orilla más cercana o en el muelle
        const isl = ISLANDS.find((q) => islandNorm(q, v.pos.x, v.pos.z) < 1.35) || onIslandDock(v.pos.x, v.pos.z + 3) || onIslandDock(v.pos.x, v.pos.z - 3);
        const dk = v.pos.x > isl.dockX0 - 4 && v.pos.x < isl.dockX1 && Math.abs(v.pos.z - isl.z) < 9;
        if (dk) this.pos.set(clamp(v.pos.x, isl.dockX0 + 1, isl.dockX1), 0.8, isl.z);
        else { const a = Math.atan2((v.pos.z - isl.z) / isl.rz, (v.pos.x - isl.x) / isl.rx); const x = isl.x + Math.cos(a) * isl.rx * 0.84, z = isl.z + Math.sin(a) * isl.rz * 0.84; this.pos.set(x, groundHeight(x, z), z); }
      }
      else if (v.pos.x < SHORE_X + 14 || v.dead) { const x = SHORE_X - 16; this.pos.set(x, groundHeight(x, v.pos.z), clamp(v.pos.z, BOUNDS.minZ, BOUNDS.maxZ)); }
      else { HUD.hint('Acércate al muelle o a la orilla para bajarte'); return; }
      this.vy = 0; this.heading = v.heading;
      v.driver = null; this.vehicle = null; this.root.visible = true;
      if (v.parts.rider) v.parts.rider.visible = false;
      sfx('door', 0.6); setEngine(false, 0);
      return;
    }
    const sh = Math.sin(v.heading), ch = Math.cos(v.heading);
    const side = v.isPlane ? 3.2 : v.spec.W / 2 + 0.9;
    this.pos.set(v.pos.x + ch * side, v.pos.y, v.pos.z - sh * side);
    resolveCircle(this.pos, 0.4, this.pos.y + 0.5);
    for (const c of circles(v)) {
      const dx = this.pos.x - c.x, dz = this.pos.z - c.z, d = Math.hypot(dx, dz);
      if (d < c.r + 0.5) { this.pos.x = c.x + (dx / (d || 1)) * (c.r + 0.6); this.pos.z = c.z + (dz / (d || 1)) * (c.r + 0.6); }
    }
    this.vy = 0;
    if (v.isPlane && !v.onGround) { this.vy = 0; this.pos.y = v.pos.y; }
    else this.pos.y = groundHeight(this.pos.x, this.pos.z);
    this.heading = v.heading;
    v.driver = null;
    this.vehicle = null;
    this.root.visible = true;
    sfx('door', 0.8);
    setEngine(false, 0);
  }

  update(dt) {
    if (this.dead) return;
    this.hurtT -= dt;
    // la salud se recupera sola hasta la mitad si pasas un rato sin recibir daño
    this.sinceHurt += dt;
    if (this.sinceHurt > 6 && this.hp < this.maxHp * 0.5) this.hp = Math.min(this.maxHp * 0.5, this.hp + 6 * dt);
    // cámara con ratón
    const sens = G.scoped ? 0.0006 : 0.0023;
    if (mouse.dx || mouse.dy) this.camIdle = 0; else this.camIdle += dt;
    this.camYaw = wrapAngle(this.camYaw - mouse.dx * sens);
    this.camPitch = clamp(this.camPitch - mouse.dy * sens, -1.2, 0.6);

    if (!this.fly && (wasPressed('KeyF') || wasPressed('Enter'))) {
      if (this.vehicle) {
        if (this.vehicle.speed < 12 || this.vehicle.isPlane || this.vehicle.dead) this.exitVehicle();
        else HUD.hint('Frena para bajarte');
      } else {
        const d = this.doorPick();
        if (d && G.enterDoor) G.enterDoor(d);
        else { const v = this.nearestVehicle(); if (v) this.enterVehicle(v); }
      }
    }
    if (this.vehicle) { this.driveUpdate(dt); return; }
    this.footUpdate(dt);
  }

  driveUpdate(dt) {
    const v = this.vehicle;
    if (v.removed) { this.vehicle = null; this.root.visible = true; return; }
    this.pos.copy(v.pos);
    let c;
    if (v.isPlane) {
      c = {
        throttle: (keys.KeyW ? 1 : 0) - (keys.KeyS ? 1 : 0),
        pitch: clamp((keys.ArrowUp ? 1 : 0) - (keys.ArrowDown ? 1 : 0) - axes.y, -1, 1),
        roll: clamp((keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0) + axes.x, -1, 1),
        yaw: (keys.KeyE ? 1 : 0) - (keys.KeyQ ? 1 : 0),
        brake: !!keys.Space,
        boost: !!(keys.ShiftLeft || keys.ShiftRight),
      };
      setEngine(!v.dead, v.throttle + (v.ab ? 0.25 : 0), true);
      // G: subir/bajar el tren de aterrizaje · V: cámara de cabina
      if (wasPressed('KeyG') && v.parts.gear) {
        if (!v.onGround) { v.gearUp = !v.gearUp; G.flashHint && G.flashHint(v.gearUp ? 'Tren de aterrizaje ARRIBA (G para bajarlo antes de aterrizar)' : 'Tren de aterrizaje ABAJO', 2); sfx('door', 0.5); }
      }
      if (wasPressed('KeyV')) { this.cockpit = !this.cockpit; }
      if (v.spec.style === 'fighter' && !v.dead) fighterGuns(v, dt, mouse.left || keys.Mouse0, wasPressed('Mouse2') || wasPressed('KeyR'));
    } else {
      c = {
        throttle: clamp((keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0) - axes.y * 1.25, -1, 1),
        steer: clamp((keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0) + axes.x * 1.2, -1, 1),
        handbrake: !!keys.Space,
        nitro: !!(keys.ShiftLeft || keys.ShiftRight),
      };
      // sonido con cambios de marcha
      const ratio = Math.min(1.2, Math.abs(v.fwdSpeed()) / v.spec.maxSpeed) * (v.isBoat ? 3 : 6.2);
      const gear = Math.min(v.isBoat ? 2 : 5, Math.floor(ratio));
      const rpm = (v.isBoat ? 0.3 : 0.18) + Math.min(1, ratio - gear) * 0.7 + (c.throttle > 0 ? 0.08 : 0) + (v.boosting ? 0.1 : 0);
      setEngine(!v.dead, Math.min(1.1, rpm));
      if (wasPressed('KeyH')) { sfx('horn', 1); G.honk = G.time; }
      if (wasPressed('KeyC')) {
        // C: cámara normal → lejos → desde el capó (solo carros) → normal
        const n = v.isBoat || v.spec.tank ? 2 : 3;
        this.carCam = ((this.carCam || 0) + 1) % n;
        G.flashHint && G.flashHint(['Cámara normal', 'Cámara lejana', 'Cámara delantera'][this.carCam], 1.2);
      }
      if (!v.spec.tank && !v.dead) this.driveBy(v, dt);
      if (v.spec.tank) {
        // la torreta gira hacia donde mira la cámara (despacio, como un tanque de verdad) y el cañón sube/baja con ella
        const want = wrapAngle(this.camYaw - v.heading), cur = v.turretYaw || 0;
        const d = wrapAngle(want - cur);
        v.turretYaw = wrapAngle(cur + clamp(d, -1.3 * dt, 1.3 * dt));
        v.barrelPitch = clamp(this.camPitch + 0.2, -0.08, 0.32);
        c.nitro = false;
        if (wasPressed('Mouse0') && !v.dead) tankFire(v);
      }
    }
    if (G.freeze && v.mission) c = v.isPlane ? { throttle: 0 } : { throttle: 0, steer: 0, handbrake: true };
    v.update(dt, c);
  }

  // disparar desde el carro o la lancha: usa la pistola o el subfusil (o el arma de fuego que tengas) hacia donde mira la cámara
  driveBy(v, dt) {
    this.cool -= dt;
    let wi = this.weapon, w = WEAPONS[wi];
    const ok = (ww) => !ww.melee && !ww.rocket && !ww.throw && !ww.scope;
    if (!ok(w) || !(this.clip[wi] > 0 || this.ammo[wi] > 0)) {
      wi = -1;
      for (let i = 0; i < WEAPONS.length; i++) if (this.owned[i] && ok(WEAPONS[i]) && (this.clip[i] > 0 || this.ammo[i] > 0)) { wi = i; break; }
      if (wi < 0) { if (wasPressed('Mouse0')) G.flashHint && G.flashHint('No tienes balas para disparar desde el carro', 1.5); return; }
      w = WEAPONS[wi];
    }
    if (this.reload > 0) {
      this.reload -= dt;
      if (this.reload <= 0) { const need = w.clip - this.clip[wi], take = Math.min(need, this.ammo[wi]); this.clip[wi] += take; this.ammo[wi] -= take; }
      return;
    }
    const trigger = w.auto ? (mouse.left || keys.Mouse0) : wasPressed('Mouse0');
    if (!trigger || this.cool > 0 || G.uiOpen) return;
    if (this.clip[wi] <= 0) { this.weapon = wi; this.startReload(); return; }
    this.weapon = wi; // se queda con el arma que disparó
    // la bala sale por la ventanilla del lado al que apuntas
    const right = Math.sin(this.camYaw - v.heading) < 0 ? 1 : -1;
    _muz.set(v.pos.x + Math.cos(v.heading) * right * 1.0, v.pos.y + (v.isBoat ? 2.0 : 1.35), v.pos.z - Math.sin(v.heading) * right * 1.0);
    fireWeapon(this, _muz);
    this.clip[wi]--; this.cool = w.rate * 1.15;
    if (this.clip[wi] === 0) this.startReload();
    G.weaponFlash = Math.max(G.weaponFlash || 0, 0.6);
  }

  // sale disparado por el parabrisas después de un choque fuerte
  eject(v, force) {
    const sh = Math.sin(v.heading), ch = Math.cos(v.heading), L = (v.spec.L || 4.4) * 0.5 + 0.8;
    v.driver = null; this.vehicle = null; this.root.visible = true;
    if (v.parts.rider) v.parts.rider.visible = false;
    if (v.parts.driver) v.parts.driver.visible = false;
    setEngine(false, 0);
    this.pos.set(v.pos.x + sh * L, v.pos.y + 1.2, v.pos.z + ch * L);
    this.heading = v.heading;
    const sp = Math.min(force, 45) * 0.7;
    this.fly = { vx: sh * sp, vz: ch * sp, t: 0, down: false, downT: 0 };
    this.vy = 3.5 + sp * 0.12; this.onGround = false;
    this.root.rotation.order = 'YXZ';
    this.damage(Math.min(70, force * 1.4), 'crash');
    G.shake = Math.max(G.shake || 0, 1);
    sfx('hit', 1);
    G.flashHint && G.flashHint(v.spec.bike ? '¡Saliste volando de la moto!' : '¡Saliste volando por el parabrisas!', 2.5);
  }
  flyUpdate(dt) {
    const F = this.fly; F.t += dt;
    const gh = floorY(this.pos.x, this.pos.z, this.pos.y);
    if (!F.down) {
      this.pos.x += F.vx * dt; this.pos.z += F.vz * dt;
      this.vy -= 22 * dt; this.pos.y += this.vy * dt;
      const bx = this.pos.x, bz = this.pos.z;
      if (resolveCircle(this.pos, 0.4, this.pos.y + 0.5)) { F.vx *= -0.2; F.vz *= -0.2; void bx; void bz; }
      this.root.rotation.x = -F.t * 6.5; this.root.rotation.z = Math.sin(F.t * 5) * 0.4;
      if (this.pos.y <= gh) {
        this.pos.y = gh; F.down = true; F.downT = 0;
        this.damage(Math.min(50, Math.abs(this.vy) * 1.5 + Math.hypot(F.vx, F.vz) * 0.6), 'crash');
        sfx('hit', 0.8); this.vy = 0;
      }
    } else {
      // rueda por el suelo, se queda tirado un momento y se levanta
      F.downT += dt;
      const k = Math.exp(-3.5 * dt); F.vx *= k; F.vz *= k;
      this.pos.x += F.vx * dt; this.pos.z += F.vz * dt; this.pos.y = gh;
      resolveCircle(this.pos, 0.4, this.pos.y + 0.5);
      this.root.rotation.x = -Math.PI / 2 + Math.min(1, Math.max(0, F.downT - 1.3) / 0.5) * Math.PI / 2;
      this.root.rotation.z = 0;
      if (F.downT > 1.8) { this.fly = null; this.root.rotation.set(0, this.heading, 0); this.root.rotation.order = 'XYZ'; this.onGround = true; }
    }
    if (this.pos.x < 650) clampLand(this.pos); else { this.pos.x = Math.min(this.pos.x, 1500); this.pos.z = clamp(this.pos.z, -1500, 1500); }
    this.root.position.set(this.pos.x, this.pos.y + (F.down ? 0.12 : 0.5), this.pos.z);
    this.root.rotation.y = this.heading;
    if (this.dead) { this.fly = null; this.root.rotation.order = 'XYZ'; }
  }

  footUpdate(dt) {
    if (this.fly) { this.flyUpdate(dt); return; }
    // armas
    if (mouse.wheel) this.cycleWeapon(mouse.wheel > 0 ? 1 : -1);
    for (let i = 0; i < WEAPONS.length; i++) if (wasPressed('Digit' + (i + 1)) && this.owned[i]) this.selectWeapon(i);
    if (wasPressed('KeyQ')) this.cycleWeapon(-1);
    if (wasPressed('KeyE')) this.cycleWeapon(1);
    const w = WEAPONS[this.weapon];
    this.aiming = mouse.right && !w.melee;
    this.cool -= dt;
    if (this.reload > 0) {
      this.reload -= dt;
      if (this.reload <= 0) {
        const need = w.clip - this.clip[this.weapon], take = Math.min(need, this.ammo[this.weapon]);
        this.clip[this.weapon] += take; this.ammo[this.weapon] -= take;
      }
    }
    if (wasPressed('KeyR') && !w.melee) this.startReload();
    const trigger = w.auto ? mouse.left : wasPressed('Mouse0');
    if (trigger && this.cool <= 0 && this.reload <= 0 && !G.uiOpen) {
      if (w.melee) { fireWeapon(this); this.cool = w.rate; this.punchT = 0.25; }
      else if (this.clip[this.weapon] > 0) {
        this.heading = this.camYaw;
        this.root.rotation.y = this.heading; this.root.updateMatrixWorld(true);
        fireWeapon(this); this.clip[this.weapon]--; this.cool = w.rate; this.shootT = 0.6;
        if (this.clip[this.weapon] === 0) this.startReload();
      } else { sfx('empty', 0.6); this.cool = 0.3; this.startReload(); }
    }
    this.shootT = (this.shootT || 0) - dt;
    this.punchT = (this.punchT || 0) - dt;

    // movimiento
    const f = clamp((keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0) - axes.y, -1, 1);
    const r = clamp((keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0) + axes.x, -1, 1);
    const stick = Math.hypot(axes.x, axes.y);
    const sy = Math.sin(this.camYaw), cy = Math.cos(this.camYaw);
    let mx = sy * f - cy * r, mz = cy * f + sy * r;
    const ml = Math.hypot(mx, mz);
    this.moving = ml > 0.01;
    const sprint = keys.ShiftLeft || keys.ShiftRight || stick > 0.92 || G.touchRun;
    this.sprinting = sprint && this.moving;
    const speed = (this.aiming ? 2.6 : sprint ? 10.5 : 4.4) * (stick > 0.05 && stick < 0.92 ? Math.max(0.45, stick) : 1);
    if (this.moving) {
      mx /= ml; mz /= ml;
      this.pos.x += mx * speed * dt; this.pos.z += mz * speed * dt;
      if (!this.aiming && this.shootT <= 0) {
        const target = Math.atan2(mx, mz);
        this.heading = wrapAngle(this.heading + wrapAngle(target - this.heading) * Math.min(1, dt * 12));
      }
      this.phase += dt * (sprint ? 15 : 9);
    }
    if (this.aiming || this.shootT > 0) this.heading = this.camYaw;
    // salto y gravedad
    const pocket = this.pos.y < -100;
    const gh = floorY(this.pos.x, this.pos.z, this.pos.y);
    if (wasPressed('Space') && this.onGround) { this.vy = 6.5; this.onGround = false; }
    this.vy -= 22 * dt;
    this.pos.y += this.vy * dt;
    if (this.pos.y <= gh) {
      if (this.vy < -16) this.damage((-this.vy - 16) * 9, 'fall');
      this.pos.y = gh; this.vy = 0; this.onGround = true;
    } else if (this.pos.y > gh + 0.05) this.onGround = false;
    // colisiones
    resolveCircle(this.pos, 0.4, this.pos.y + 0.3);
    for (const v of G.vehicles) {
      if (v.isPlane && !v.onGround) continue;
      if (Math.abs(v.pos.x - this.pos.x) > 5 || Math.abs(v.pos.z - this.pos.z) > 5) continue;
      for (const c of circles(v)) {
        const dx = this.pos.x - c.x, dz = this.pos.z - c.z, R = c.r + 0.4, d = Math.hypot(dx, dz);
        if (d < R) {
          const nx = dx / (d || 1), nz = dz / (d || 1);
          this.pos.x = c.x + nx * R; this.pos.z = c.z + nz * R;
          const sp = v.speed;
          if (sp > 6 && this.hurtT <= 0) {
            this.damage(sp * 2.2, 'car'); this.hurtT = 0.8;
            this.vy = 5; this.pos.x += nx * 1.5; this.pos.z += nz * 1.5; sfx('hit', 1);
          }
        }
      }
    }
    for (const p of G.peds) {
      if (p.dead) continue;
      const dx = this.pos.x - p.pos.x, dz = this.pos.z - p.pos.z, d = Math.hypot(dx, dz);
      if (d < 0.75 && d > 0.001) { const push = (0.75 - d) / 2; this.pos.x += (dx / d) * push; this.pos.z += (dz / d) * push; p.pos.x -= (dx / d) * push; p.pos.z -= (dz / d) * push; }
    }
    // límites
    // en el muelle: no caerse por los lados (se mantiene dentro del muelle)
    if (this.pos.x > BOUNDS.maxX && this.pos.x < PIER.x1 && Math.abs(this.pos.z - PIER.z) < PIER.hw + 1.5) this.pos.z = clamp(this.pos.z, PIER.z - PIER.hw + 0.5, PIER.z + PIER.hw - 0.5);
    const pierOk = onPier(this.pos.x, this.pos.z);
    const isl = this.pos.x > 650 ? (islandAt(this.pos.x, this.pos.z, 1.0) || this.lastIsland) : null;
    const dock = this.pos.x > 650 && onIslandDock(this.pos.x, this.pos.z);
    if (pocket) { /* dentro de un edificio: las paredes del cuarto mandan */ }
    else if (dock) { this.pos.z = clamp(this.pos.z, dock.z - 1.8, dock.z + 1.8); this.pos.x = Math.max(this.pos.x, dock.dockX0 + 0.5); }
    else if (isl && islandNorm(isl, this.pos.x, this.pos.z) < 1.2) {
      // en una isla: no te sales al agua (salvo por el muelle)
      this.lastIsland = isl;
      const d = islandNorm(isl, this.pos.x, this.pos.z), lim = 0.9;
      const toDock = Math.abs(this.pos.z - isl.z) < 1.9 && this.pos.x < isl.x && this.pos.x < isl.dockX1 + 2;
      if (d > lim && !toDock) { this.pos.x = isl.x + (this.pos.x - isl.x) * lim / d; this.pos.z = isl.z + (this.pos.z - isl.z) * lim / d; }
    } else {
      this.lastIsland = null;
      clampLand(this.pos);
    }
    // animación
    this.root.position.set(this.pos.x, this.pos.y + 0.03, this.pos.z);
    this.root.rotation.y = this.heading;
    animateHuman(this.m, this.phase, this.moving ? (sprint ? 1.0 : 0.6) : 0, (this.aiming || this.shootT > 0) && !w.melee);
    if (!this.moving) { this.m.legL.rotation.x *= 0.8; this.m.legR.rotation.x *= 0.8; }
    if (this.punchT > 0) this.m.armR.rotation.x = -Math.PI / 2 * Math.sin((this.punchT / 0.25) * Math.PI);
    this.m.gun.visible = false;
    for (const k in this.guns) this.guns[k].mesh.visible = k === w.id;
    if (this.guns[w.id]) this.m.gun.position.set(0, -this.guns[w.id].muzzle, 0.05);
    // animación corta al cambiar de arma: baja y sube el brazo
    if (this.swapT > 0) { this.swapT -= dt; this.m.armR.rotation.x = -0.4 - Math.sin((this.swapT / 0.35) * Math.PI) * 0.9; }
  }

  startReload() {
    const w = WEAPONS[this.weapon];
    if (w.melee || this.reload > 0 || this.ammo[this.weapon] <= 0 || this.clip[this.weapon] >= w.clip) return;
    this.reload = 1.3; sfx('reload', 0.6);
  }
  selectWeapon(i) { if (this.owned[i] && i !== this.weapon) { this.weapon = i; this.reload = 0; this.cool = 0.3; this.swapT = 0.35; G.weaponFlash = 1.6; } }
  cycleWeapon(d) {
    const N = WEAPONS.length;
    for (let k = 1; k <= N; k++) {
      const i = (this.weapon + d * k + N * 10) % N;
      if (this.owned[i]) { this.selectWeapon(i); return; }
    }
  }
  give(i, ammo) {
    this.owned[i] = true;
    this.ammo[i] += ammo;
    if (this.clip[i] === 0) { const t = Math.min(WEAPONS[i].clip, this.ammo[i]); this.clip[i] += t; this.ammo[i] -= t; }
  }

  // ---------- Cámara ----------
  updateCamera(dt) {
    const cam = G.camera;
    const v = this.vehicle;
    if (v && v.isPlane && this.cockpit && !v.dead) {
      // vista desde la cabina: la cámara va pegada al avión (gira y se inclina con él)
      const seat = v.parts.seat || [0, 2.3, 1.2];
      v.root.updateMatrixWorld();
      cam.position.set(seat[0], seat[1], seat[2]).applyMatrix4(v.root.matrixWorld);
      cam.quaternion.copy(v.root.quaternion).multiply(_flipQ);
      let off = clamp(wrapAngle(this.camYaw - v.heading), -1.6, 1.6);
      if (this.camIdle > 0.9) off -= off * Math.min(1, dt * 3);
      this.camYaw = wrapAngle(v.heading + off);
      cam.rotateY(off);
      cam.fov += (72 - cam.fov) * Math.min(1, dt * 4); cam.updateProjectionMatrix();
      G.scoped = false;
      return;
    }
    if (v && !v.isPlane && !v.isBoat && !v.spec.tank && this.carCam === 2 && !v.dead) {
      // vista desde el capó: pegada al carro, mirando adelante (B = mirar atrás)
      if (!v._hood) { const g = v.parts.bodyMesh && v.parts.bodyMesh.geometry; if (g) { g.computeBoundingBox(); _bb.copy(g.boundingBox); } else _bb.set(new THREE.Vector3(-1, 0, -2), new THREE.Vector3(1, 1.3, 2)); v._hood = [0, _bb.min.y + (_bb.max.y - _bb.min.y) * 0.5, _bb.max.z + 0.7]; }
      v.root.updateMatrixWorld();
      cam.position.set(v._hood[0], v._hood[1], v._hood[2]).applyMatrix4(v.root.matrixWorld);
      cam.quaternion.copy(v.root.quaternion).multiply(_flipQ);
      let off = clamp(wrapAngle(this.camYaw - v.heading), -1.9, 1.9);
      if (this.camIdle > 0.9) off -= off * Math.min(1, dt * 3);
      this.camYaw = wrapAngle(v.heading + off);
      cam.rotateY(keys.KeyB ? Math.PI : off);
      cam.rotateX(-0.04);
      const f2 = 70 + Math.min(14, v.speed * 0.15) + (v.boosting ? 6 : 0);
      cam.fov += (f2 - cam.fov) * Math.min(1, dt * 4); cam.updateProjectionMatrix();
      G.scoped = false;
      return;
    }
    let tx, ty, tz, dist, side = 0;
    if (v) {
      tx = v.pos.x; ty = v.pos.y + (v.isPlane ? 2.5 : 1.5); tz = v.pos.z;
      dist = v.isPlane ? (v.spec.cam || 15) : (v.isBoat ? v.spec.L * 0.6 + 5 : v.spec.tank ? 11 : 7.2) + v.speed * 0.025;
      if (v.spec.tank) ty += 1.6;
      if (this.carCam === 1 && !v.isPlane) { dist *= 1.7; ty += 1.2; }
      // B: mirar hacia atrás mientras se mantiene
      if (keys.KeyB && !v.isPlane) { this.camYaw = wrapAngle(v.heading + Math.PI); this.camIdle = 0; this.camPitch = -0.12; }
      if (this.camIdle > (v.spec.tank ? 2.5 : 0.9)) {
        let target = v.isPlane ? v.heading : (v.fwdSpeed() < -2 ? wrapAngle(v.heading + Math.PI) : v.heading);
        // al derrapar la cámara sigue la trayectoria, no la trompa
        if (!v.isPlane && v.speed > 8 && v.fwdSpeed() > 2) target = wrapAngle(target + wrapAngle(Math.atan2(v.vel.x, v.vel.z) - target) * 0.6);
        this.camYaw = wrapAngle(this.camYaw + wrapAngle(target - this.camYaw) * Math.min(1, dt * 3.2));
        const tp = v.isPlane ? -0.12 - v.pitch * 0.5 : -0.16;
        this.camPitch += (tp - this.camPitch) * Math.min(1, dt * 2);
      }
    } else {
      tx = this.pos.x; ty = this.pos.y + 1.65; tz = this.pos.z;
      dist = this.aiming ? 2.4 : 4.6; side = this.aiming ? 0.7 : 0.35;
    }
    // dentro de un local: cámara más cerca y bajo el techo
    const room = !v ? interiorAt(this.pos.x, this.pos.z) : null;
    if (room) { dist = this.aiming ? 2.0 : 3.0; side = this.aiming ? 0.7 : 0.75; ty += 0.15; this.inRoom = room; } else this.inRoom = null;
    const cp = Math.cos(this.camPitch), sp = Math.sin(this.camPitch);
    const fx = Math.sin(this.camYaw) * cp, fy = sp, fz = Math.cos(this.camYaw) * cp;
    const rx = -Math.cos(this.camYaw), rz = Math.sin(this.camYaw);
    tx += rx * side; tz += rz * side;
    // evitar atravesar edificios: se avanza desde el personaje hacia atrás y se para antes de la primera pared
    let d = dist;
    for (let t = 0.12; t <= 1.0001; t += 0.06) {
      const px = tx - fx * dist * t, py = ty - fy * dist * t, pz = tz - fz * dist * t;
      if (pointInside(px, pz, py) || (room && interiorAt(px, pz) !== room)) { d = Math.max(0.3, dist * (t - 0.08)); break; }
    }
    this.camPos.set(tx - fx * d, ty - fy * d, tz - fz * d);
    if (room && this.camPos.y > room.ceil - 0.35) this.camPos.y = room.ceil - 0.35;
    // retraso suave de la cámara en vehículos (sensación de velocidad)
    if (v && !v.isPlane && this.camSm && dt > 0) {
      const k = Math.min(1, dt * 9);
      this.camSm.lerp(this.camPos, k);
      if (this.camSm.distanceTo(this.camPos) > 6) this.camSm.copy(this.camPos);
      this.camPos.copy(this.camSm);
    } else if (this.camSm) this.camSm.copy(this.camPos);
    else this.camSm = this.camPos.clone();
    const gmin = floorY(this.camPos.x, this.camPos.z, this.pos.y) + 0.4;
    if (this.camPos.y < gmin) this.camPos.y = gmin;
    cam.position.copy(this.camPos);
    if (G.shake > 0) {
      cam.position.x += (Math.random() - 0.5) * G.shake * 0.5;
      cam.position.y += (Math.random() - 0.5) * G.shake * 0.5;
      G.shake = Math.max(0, G.shake - dt * 2.5);
    }
    v3.set(tx + fx * 10, ty + fy * 10, tz + fz * 10);
    cam.lookAt(v3);
    const scoped = !v && this.aiming && WEAPONS[this.weapon].scope;
    G.scoped = scoped;
    const fov = v && !v.isPlane ? 62 + Math.min(18, v.speed * 0.2) + (v.boosting ? 8 : 0) : scoped ? 14 : this.aiming ? 50 : 62;
    cam.fov += (fov - cam.fov) * Math.min(1, dt * (scoped ? 10 : 4));
    cam.updateProjectionMatrix();
  }

  respawn(at) {
    if (this.vehicle) { this.vehicle.driver = null; this.vehicle = null; }
    this.pos.set(at.x, groundHeight(at.x, at.z), at.z);
    this.hp = this.maxHp; this.dead = false; this.vy = 0; this.root.visible = true; this.sinceHurt = 99;
    this.fly = null; this.lastIsland = null; this.root.rotation.order = "XYZ"; this.root.rotation.set(0, 0, 0);
    this.camPitch = -0.18;
  }
}

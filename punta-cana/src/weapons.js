import * as THREE from 'three';
import { G } from './state.js';
import { sfx } from './audio.js';
import { tracer, muzzle, sparks, dust, blood } from './effects.js';
import { noise, addCrime } from './combat.js';
import { rand } from './util.js';
import { netShot, netTargets } from './net.js';
import { smoke, fire } from './effects.js';
import { explodeAt } from './combat.js';
import { pointInside } from './collision.js';
import { groundHeight as groundH } from './world.js';

export const WEAPONS = [
  { id: 'fists', name: 'Puños', dmg: 18, range: 2.4, rate: 0.45, melee: true },
  { id: 'pistol', name: 'Pistola 9mm', dmg: 34, range: 160, rate: 0.22, clip: 12, spread: 0.008, sound: 'shot', price: 0, ammoPrice: 300, ammoPack: 48 },
  { id: 'smg', name: 'Subfusil', dmg: 17, range: 120, rate: 0.075, clip: 30, spread: 0.03, auto: true, sound: 'smg', price: 2500, ammoPrice: 500, ammoPack: 120 },
  { id: 'shotgun', name: 'Escopeta', dmg: 15, pellets: 8, range: 50, rate: 0.85, clip: 6, spread: 0.07, sound: 'shotgun', price: 4000, ammoPrice: 600, ammoPack: 24 },
  { id: 'rifle', name: 'Rifle de asalto', dmg: 30, range: 220, rate: 0.1, clip: 30, spread: 0.014, auto: true, sound: 'rifle', price: 9000, ammoPrice: 900, ammoPack: 120 },
  { id: 'machete', name: 'Machete', dmg: 60, range: 2.7, rate: 0.55, melee: true, price: 800, buyOnce: true },
  { id: 'sniper', name: 'Francotirador', dmg: 160, range: 450, rate: 1.25, clip: 5, spread: 0.0008, scope: true, sound: 'sniper', price: 15000, ammoPrice: 800, ammoPack: 20 },
  { id: 'rpg', name: 'Lanzacohetes', dmg: 0, range: 300, rate: 1.1, clip: 1, spread: 0.004, rocket: true, sound: 'rpg', price: 30000, ammoPrice: 2500, ammoPack: 5 },
  { id: 'grenade', name: 'Granadas', dmg: 0, range: 40, rate: 0.9, clip: 1, throw: true, sound: 'throw', price: 6000, ammoPrice: 2000, ammoPack: 5 },
];
export const WCOUNT = WEAPONS.length;

// ---------- cohetes y granadas ----------
const projectiles = [];
const rocketGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.7, 8).rotateX(Math.PI / 2);
const rocketMat = new THREE.MeshStandardMaterial({ color: 0x4b5320, roughness: 0.6, emissive: 0xff6a00, emissiveIntensity: 0.15 });
const nadeGeo = new THREE.SphereGeometry(0.09, 10, 8);
const nadeMat = new THREE.MeshStandardMaterial({ color: 0x3b4423, roughness: 0.7 });
function launch(kind, from, vel) {
  const mesh = new THREE.Mesh(kind === 'rocket' ? rocketGeo : nadeGeo, kind === 'rocket' ? rocketMat : nadeMat);
  mesh.position.copy(from); mesh.castShadow = true; G.scene.add(mesh);
  projectiles.push({ kind, mesh, pos: from.clone(), vel: vel.clone(), t: 0 });
}
function hitsSomething(p, prev) {
  if (p.y <= groundH(p.x, p.z) + 0.05) return true;
  const col = pointInside(p.x, p.z, p.y); if (col && p.y < col.h) return true;
  for (const v of G.vehicles) if (!v.dead && v.driver !== 'player' && Math.hypot(v.pos.x - p.x, v.pos.z - p.z) < (v.spec.W || 2) * 0.8 && p.y < v.pos.y + 2) return true;
  for (const h of G.helis) if (!h.dead && h.pos.distanceTo(p) < 4) return true;
  for (const q of G.peds) if (!q.dead && Math.hypot(q.pos.x - p.x, q.pos.z - p.z) < 0.6 && p.y > q.pos.y && p.y < q.pos.y + 1.9) return true;
  void prev; return false;
}
export function updateProjectiles(dt) {
  for (let i = projectiles.length - 1; i >= 0; i--) {
    const pr = projectiles[i]; pr.t += dt;
    const prev = pr.pos.clone();
    if (pr.kind === 'rocket') {
      pr.pos.addScaledVector(pr.vel, dt);
      pr.mesh.lookAt(pr.pos.clone().add(pr.vel));
      if (Math.random() < 0.9) smoke({ x: prev.x, y: prev.y, z: prev.z }, 0.15, 1.2);
      fire({ x: prev.x, y: prev.y, z: prev.z }, 0.4);
      if (hitsSomething(pr.pos, prev) || pr.t > 5) { explodeAt(pr.pos.clone(), 'player', 1.2); G.scene.remove(pr.mesh); projectiles.splice(i, 1); continue; }
    } else {
      pr.vel.y -= 14 * dt;
      pr.pos.addScaledVector(pr.vel, dt);
      const gh = groundH(pr.pos.x, pr.pos.z);
      if (pr.pos.y < gh + 0.09) { pr.pos.y = gh + 0.09; pr.vel.y = Math.abs(pr.vel.y) * 0.35; pr.vel.x *= 0.6; pr.vel.z *= 0.6; if (Math.abs(pr.vel.y) > 1) sfx('door', 0.25); }
      const col = pointInside(pr.pos.x, pr.pos.z, pr.pos.y);
      if (col && pr.pos.y < col.h) { pr.pos.copy(prev); pr.vel.x *= -0.4; pr.vel.z *= -0.4; }
      pr.mesh.rotation.x += dt * 8;
      if (pr.t > 2.6) { explodeAt(pr.pos.clone(), 'player', 1.0); G.scene.remove(pr.mesh); projectiles.splice(i, 1); continue; }
    }
    pr.mesh.position.copy(pr.pos);
  }
}

const ray = new THREE.Raycaster();
const dir = new THREE.Vector3(), origin = new THREE.Vector3(), muzzlePos = new THREE.Vector3(), endP = new THREE.Vector3();

function entityOf(obj) {
  while (obj) { if (obj.userData && obj.userData.entity) return obj.userData.entity; obj = obj.parent; }
  return null;
}

export function fireWeapon(player) {
  const w = WEAPONS[player.weapon];
  const cam = G.camera;
  player.m.armR.updateMatrixWorld(true);
  player.m.gun.getWorldPosition(muzzlePos);
  if (w.melee) {
    sfx('punch', 0.6);
    const fx = Math.sin(player.heading), fz = Math.cos(player.heading);
    for (const p of G.peds) {
      if (p.dead) continue;
      const dx = p.pos.x - player.pos.x, dz = p.pos.z - player.pos.z;
      const d = Math.hypot(dx, dz);
      if (d < w.range && (dx * fx + dz * fz) / (d || 1) > 0.4) {
        p.damage(w.dmg, 'player', { x: fx, z: fz });
        blood({ x: p.pos.x, y: p.pos.y + 1.5, z: p.pos.z }, 5);
        sfx('hit', 0.8);
        break;
      }
    }
    return;
  }
  if (w.rocket || w.throw) {
    // apunta hacia donde mira la cámara (punto a 60 m) y lanza desde la mano
    cam.getWorldDirection(dir);
    const target = cam.position.clone().addScaledVector(dir, w.rocket ? 120 : 30);
    const v = target.sub(muzzlePos).normalize();
    if (w.rocket) { launch('rocket', muzzlePos.clone().addScaledVector(v, 0.6), v.multiplyScalar(75)); sfx('rpg', 1); muzzle(muzzlePos); }
    else { v.y += 0.35; v.normalize(); launch('nade', muzzlePos.clone(), v.multiplyScalar(17)); sfx('punch', 0.4); }
    noise(player.pos.x, player.pos.z, 60);
    addCrime(w.rocket ? 1 : 0.5);
    return;
  }
  sfx(w.sound, 0.9);
  muzzle(muzzlePos);
  noise(player.pos.x, player.pos.z, w.scope ? 70 : 45);
  const targets = [];
  for (const p of G.peds) if (p.pos.distanceTo(player.pos) < w.range + 10) targets.push(p.root);
  for (const v of G.vehicles) if (v.pos.distanceTo(player.pos) < w.range + 10 && v !== player.vehicle) targets.push(v.root);
  for (const h of G.helis) if (!h.dead && h.pos.distanceTo(player.pos) < w.range + 60) targets.push(h.root);
  netTargets(targets, player.pos, w.range);
  for (const t of targets) t.updateMatrixWorld(true);
  const camToPlayer = cam.position.distanceTo(player.pos) + 0.6;
  const n = w.pellets || 1;
  for (let k = 0; k < n; k++) {
    cam.getWorldDirection(dir);
    const sp = w.spread * (player.aiming ? 0.6 : 1.3) + (player.moving ? 0.01 : 0);
    dir.x += rand(-sp, sp); dir.y += rand(-sp, sp); dir.z += rand(-sp, sp); dir.normalize();
    origin.copy(cam.position);
    ray.set(origin, dir); ray.far = w.range + camToPlayer; ray.near = camToPlayer;
    const hits = ray.intersectObjects(targets.concat(G.buildingMeshes), true);
    let hit = null;
    for (const h of hits) {
      const e = entityOf(h.object);
      if (e === player) continue;
      if (e && e.dead && e.isPed) continue;
      hit = h; hit.entity = e; break;
    }
    if (hit) endP.copy(hit.point); else endP.copy(origin).addScaledVector(dir, w.range + camToPlayer);
    if (k < 3) tracer(muzzlePos, endP);
    if (k === 0) netShot(muzzlePos, endP, w.sound);
    if (!hit) continue;
    const e = hit.entity;
    if (e && e.isRemote) {
      const head = !e.ghost && e.pos && hit.point.y > e.pos.y + 1.55;
      e.netHit(w.dmg * (head ? 2.5 : 1) * (e.pos ? 1 : 0.6));
    } else if (e && e.isPed) {
      const head = hit.point.y > e.pos.y + 1.55;
      e.damage(w.dmg * (head ? 3 : 1), 'player', { x: dir.x, z: dir.z });
      blood(hit.point, head ? 16 : 8);
    } else if (e && e.isVehicleEntity !== false && e.spec) {
      e.damage(w.dmg * 0.6, 'player');
      sparks(hit.point, 5);
      if (e.spec.police) addCrime(0.25);
    } else {
      sparks(hit.point, 4); dust(hit.point, 3);
    }
  }
}

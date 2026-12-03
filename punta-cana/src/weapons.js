import * as THREE from 'three';
import { G } from './state.js';
import { sfx } from './audio.js';
import { tracer, muzzle, sparks, dust, blood } from './effects.js';
import { noise, addCrime } from './combat.js';
import { rand } from './util.js';
import { netShot, netTargets } from './net.js';

export const WEAPONS = [
  { id: 'fists', name: 'Puños', dmg: 18, range: 2.4, rate: 0.45, melee: true },
  { id: 'pistol', name: 'Pistola 9mm', dmg: 34, range: 160, rate: 0.22, clip: 12, spread: 0.008, sound: 'shot', price: 0, ammoPrice: 300, ammoPack: 48 },
  { id: 'smg', name: 'Subfusil', dmg: 17, range: 120, rate: 0.075, clip: 30, spread: 0.03, auto: true, sound: 'smg', price: 2500, ammoPrice: 500, ammoPack: 120 },
  { id: 'shotgun', name: 'Escopeta', dmg: 15, pellets: 8, range: 50, rate: 0.85, clip: 6, spread: 0.07, sound: 'shotgun', price: 4000, ammoPrice: 600, ammoPack: 24 },
  { id: 'rifle', name: 'Rifle de asalto', dmg: 30, range: 220, rate: 0.1, clip: 30, spread: 0.014, auto: true, sound: 'rifle', price: 9000, ammoPrice: 900, ammoPack: 120 },
];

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
  sfx(w.sound, 0.9);
  muzzle(muzzlePos);
  noise(player.pos.x, player.pos.z, 45);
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

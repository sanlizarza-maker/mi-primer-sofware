// Atracos: tiendas (amenazar al cajero), banco (ventanilla → taladrar la bóveda → agarrar el dinero),
// joyería (romper vitrinas) y la caja fuerte de la discoteca.
import * as THREE from 'three';
import { G } from './state.js';
import { ROB_SITES } from './world.js';
import { Marker } from './missions.js';
import { Ped } from './ai.js';
import { HUD } from './hud.js';
import { WEAPONS } from './weapons.js';
import { wasPressed } from './input.js';
import { setWanted } from './combat.js';
import { sfx } from './audio.js';
import { sparks } from './effects.js';
import { interiorAt, clubQuiet } from './interiors.js';
import { fmtMoney, rand, wrapAngle } from './util.js';

let active = null;
const COOLDOWN = 300;
const SPAWN_D = 110, DESPAWN_D = 170;

export function initRobbery() {
  for (const s of ROB_SITES) {
    s.cool = 0; s.peds = [];
    if (s.robPos) s.marker = new Marker(s.robPos[0], s.robPos[1], 0.9, 0x6cff6c, 1.1);
    if (s.vault) { s.vaultMk = new Marker(s.vault.drillPos[0], s.vault.drillPos[1], 1.1, 0xff6b3d, 1.1); s.vaultMk.mesh.visible = false; }
  }
  G.robbing = () => active;
  G.robSites = ROB_SITES;
}

// ---------- personajes de cada local ----------
function mkPed(p, h, type, extra = {}) {
  const c = new Ped(p[0], p[1], { type, mission: true, hp: type === 'cop' ? 110 : undefined });
  c.state = 'idle'; c.alert = false; c.heading = h;
  c.root.position.set(p[0], 0.03, p[1]); c.root.rotation.y = h;
  c.m.gun.visible = type !== 'civ';
  Object.assign(c, extra);
  return c;
}
function spawnPeds(s) {
  const P = [];
  if (s.clerkPos) P.push(mkPed(s.clerkPos, s.clerkH, 'civ', { clerk: true }));
  if (s.guardPos) P.push(mkPed(s.guardPos, s.guardH, 'cop', { guard: true }));
  if (s.tellers) for (const t of s.tellers) P.push(mkPed(t.p, t.h, 'civ', { clerk: true }));
  if (s.guards) for (const t of s.guards) P.push(mkPed(t.p, t.h, 'cop', { guard: true }));
  if (s.bartender) P.push(mkPed(s.bartender.p, s.bartender.h, 'civ', { clerk: true }));
  if (s.bouncers) for (const t of s.bouncers) P.push(mkPed(t.p, t.h, 'gang', { guard: true }));
  if (s.dancers) for (const t of s.dancers) P.push(mkPed(t.p, t.h, 'civ', { dance: true }));
  s.peds = P;
}
function despawnPeds(s) { for (const p of s.peds) if (!p.removed) p.remove(); s.peds = []; }
function resetSite(s) {
  despawnPeds(s);
  if (s.vault) { const v = s.vault; v.open = v.target = 0; v.pivot.rotation.y = v.base; v.col.h = 3.5; }
  if (s.loot) for (const l of s.loot) { l.taken = false; l.g.visible = true; }
  if (s.cases) for (const c of s.cases) { c.broken = false; c.glass.visible = true; c.loot.visible = true; }
  if (s.type === 'safe') clubQuiet(false);
  s.dirty = false;
}
function hostile(s) {
  for (const p of s.peds) if (!p.dead && p.guard) { p.state = 'enemy'; p.alert = true; p.m.gun.visible = true; }
}
function handsUp(s) {
  for (const c of s.peds) {
    if (!c.clerk || c.dead || c.state !== 'idle') continue;
    c.m.armL.rotation.x = c.m.armR.rotation.x = -2.9; c.m.foreL.rotation.x = c.m.foreR.rotation.x = -0.3;
  }
}
function panic(s) { for (const p of s.peds) if (p.dance && !p.dead) p.startFlee(G.player.pos); }

// ---------- inicio y final ----------
function hasGun() { return !WEAPONS[G.player.weapon].melee; }
function start(s) {
  if (!hasGun()) { HUD.hint('Necesitas un arma de fuego para robar (compra una en la armería)'); return; }
  active = { s, t: 0, out: 0, stage: 0, cash: Math.round(rand(s.cash[0], s.cash[1]) / 10) * 10, got: 0, alarmT: 0, fx: 0 };
  s.dirty = true;
  sfx('reload', 0.8);
  hostile(s); panic(s);
  if (s.type === 'bank') {
    setWanted(Math.max(G.wanted, 3)); active.stage = 1; active.alarmT = 8;
    HUD.big('¡ATRACO AL BANCO!', '#ff4444', 2.5, 'Ve a la bóveda y taladra la puerta');
    s.vaultMk.mesh.visible = true;
  } else if (s.type === 'safe') {
    setWanted(Math.max(G.wanted, 2)); clubQuiet(true); active.alarmT = 4;
    HUD.big('¡LA CAJA FUERTE!', '#ff4444', 2, 'Ábrela antes de que lleguen los de seguridad');
  } else {
    setWanted(Math.max(G.wanted, s.guard ? 2 : 1));
    HUD.big('¡ATRACO!', '#ff4444', 2, 'Quédate en el local mientras llenan la bolsa · apúntale al cajero para que se apure');
  }
}

function finish(ok, msg) {
  const a = active; active = null;
  HUD.progress(null); HUD.objective('');
  const s = a.s;
  if (s.vaultMk) s.vaultMk.mesh.visible = false;
  if (ok) {
    if (s.type !== 'bank' && s.type !== 'jewel') { G.money += a.cash; a.got = a.cash; }
    setWanted(Math.max(G.wanted, s.stars));
    HUD.big(`+${fmtMoney(a.got)}`, '#7ee081', 3, msg || `Robaste ${s.name}. ¡Huye!`);
    sfx('cash', 1); s.cool = G.time + COOLDOWN;
    G.lastRob = { id: s.id, time: G.time, cash: a.got };
  } else {
    let part = 0;
    if (s.type === 'store' || s.type === 'safe') part = Math.round((a.cash * Math.min(1, a.t / s.time)) * 0.5 / 10) * 10;
    if (part > 0) { G.money += part; HUD.big('ATRACO INTERRUMPIDO', '#ff9f1c', 2.5, `Solo agarraste ${fmtMoney(part)}`); }
    else if (a.got > 0) HUD.big('TE FUISTE CON LO QUE PUDISTE', '#ff9f1c', 2.5, `${fmtMoney(a.got)}`);
    else HUD.big('ATRACO FALLIDO', '#ff4d4d', 2.5, msg || 'Te alejaste demasiado');
    s.cool = G.time + 60;
  }
}

// ---------- actualización ----------
const near = (p, q, r) => q && Math.hypot(p.x - q[0], p.z - q[1]) < r;
function aimingAt(ped) {
  const P = G.player;
  if (!P.aiming || !ped || ped.dead) return false;
  const dx = ped.pos.x - P.pos.x, dz = ped.pos.z - P.pos.z;
  return Math.hypot(dx, dz) < 11 && Math.abs(wrapAngle(Math.atan2(dx, dz) - P.camYaw)) < 0.22;
}

export function updateRobbery(dt) {
  const P = G.player, pp = P.getPos();
  G.nearRob = null;
  const here = !P.vehicle ? interiorAt(pp.x, pp.z) : null;
  for (const s of ROB_SITES) {
    const d = Math.hypot(pp.x - s.x, pp.z - s.z);
    const ready = G.time >= s.cool;
    if (s.marker) { s.marker.mesh.visible = ready && !active && d < 60; if (s.marker.mesh.visible) s.marker.update(G.time); }
    if (s.vaultMk && s.vaultMk.mesh.visible) s.vaultMk.update(G.time);
    // gente del local: aparece cerca, desaparece lejos; se repone cuando pasa el tiempo de espera
    if (active && active.s === s) continue;
    if (d > DESPAWN_D && (s.peds.length || s.dirty) && ready) resetSite(s);
    else if (d < SPAWN_D && !s.peds.length && ready && !s.dirty) spawnPeds(s);
    // disparos adentro: los de seguridad atacan y la gente huye
    if (s.peds.length && here === s.interior) {
      for (const n of G.noises) if (G.time - n.t < 0.3 && interiorAt(n.x, n.z) === s.interior) { hostile(s); panic(s); s.dirty = true; break; }
    }
    for (const p of s.peds) if (p.guard && p.alert && p.state === 'idle' && !p.dead) p.state = 'enemy';
  }
  if (active) { step(active, dt, here); return; }
  if (P.vehicle || P.dead) return;
  const m = G.mission;
  for (const s of ROB_SITES) {
    if (G.time < s.cool || here !== s.interior || !s.interior) continue;
    const blocked = m && !(m.def.allowRob === s.id);
    if (s.type === 'jewel') {
      const c = s.cases.find((k) => !k.broken && near(P.pos, [k.x, k.z], 1.5));
      if (!c) return;
      if (blocked) { HUD.hint('Termina la misión antes de robar'); return; }
      G.nearRob = s; HUD.hint(G.touch ? 'Toca ROBAR · romper vitrina' : 'G · Romper vitrina');
      if (wasPressed('KeyG')) smash(s, c);
      return;
    }
    const clerk = s.peds.find((p) => p.clerk);
    const atCounter = near(P.pos, s.robPos, 1.6);
    const threat = s.type === 'store' && aimingAt(clerk) && clerk.state === 'idle';
    if (!atCounter && !threat) continue;
    if (blocked) { HUD.hint('Termina la misión antes de robar'); return; }
    G.nearRob = s;
    const what = s.type === 'bank' ? 'Asaltar el banco' : s.type === 'safe' ? 'Abrir la caja fuerte' : `Robar ${s.name}`;
    HUD.hint(G.touch ? `Toca ROBAR · ${what}` : `G · ${what}`);
    if (wasPressed('KeyG') || (threat && hasGun())) start(s);
    return;
  }
}

function smash(s, c) {
  if (!hasGun() && WEAPONS[G.player.weapon].id !== 'fists') return;
  c.broken = true; c.glass.visible = false; c.loot.visible = false;
  sfx('glass', 1); sparks({ x: c.x, y: 1.2, z: c.z }, 14);
  const v = Math.round(rand(s.cash[0], s.cash[1]) / 10) * 10;
  G.money += v;
  if (!active) {
    active = { s, t: 0, out: 0, stage: 0, cash: 0, got: 0, alarmT: 6, fx: 0 };
    s.dirty = true; hostile(s);
    setWanted(Math.max(G.wanted, 2));
    HUD.big('¡SONÓ LA ALARMA!', '#ff4444', 2, 'Rompe todas las vitrinas que puedas y vete');
  }
  active.got += v;
  HUD.big(`+${fmtMoney(v)}`, '#7ee081', 1.2);
  if (s.cases.every((k) => k.broken)) finish(true, '¡Vaciaste la joyería! Ahora piérdete');
}

function step(a, dt, here) {
  const P = G.player, s = a.s;
  if (P.dead) { finish(false, 'Te tumbaron'); return; }
  const inside = here === s.interior;
  handsUp(s);
  // alarma
  if (a.alarmT > 0) { a.alarmT -= dt; a.fx -= dt; if (a.fx <= 0) { a.fx = 0.5; sfx('alarm', 0.5); } }

  if (s.type === 'jewel') {
    const left = s.cases.filter((k) => !k.broken).length;
    if (inside) {
      a.out = 0;
      HUD.objective(`Rompe las vitrinas (${s.cases.length - left}/${s.cases.length}) · ${fmtMoney(a.got)}`);
      const c = s.cases.find((k) => !k.broken && near(P.pos, [k.x, k.z], 1.5));
      if (c) { G.nearRob = s; HUD.hint(G.touch ? 'Toca ROBAR · romper vitrina' : 'G · Romper vitrina'); if (wasPressed('KeyG')) smash(s, c); }
    } else {
      a.out += dt;
      if (a.out > 1.5) finish(true, `Te llevaste ${s.cases.length - left} vitrinas. ¡Huye!`);
    }
    return;
  }

  if (s.type === 'bank') {
    const v = s.vault;
    if (a.stage === 1) {
      const at = !P.vehicle && near(P.pos, v.drillPos, 1.4);
      if (at) {
        a.t += dt; a.fx -= dt;
        if (a.fx <= 0) { a.fx = 0.13; sfx('drill', 0.7); sparks({ x: v.sparkPos[0], y: 1.6 + Math.sin(G.time * 9) * 0.3, z: v.sparkPos[1] }, 4); }
        HUD.objective(`Taladrando la bóveda… ${Math.round(a.t / s.time * 100)}%`);
      } else HUD.objective(inside ? 'Ve a la <b>puerta de la bóveda</b> y taladra' : '¡Vuelve al <b>banco</b>!');
      HUD.progress(Math.min(1, a.t / s.time));
      if (a.t >= s.time) {
        a.stage = 2; v.target = 1; s.vaultMk.mesh.visible = false; HUD.progress(null);
        sfx('vault', 1); setWanted(Math.max(G.wanted, 4)); G.shake = 0.6;
        HUD.big('¡BÓVEDA ABIERTA!', '#ffd34d', 2.5, 'Agarra el dinero y escapa');
      }
    } else if (a.stage === 2) {
      const per = Math.round(a.cash / s.loot.length / 10) * 10;
      if (v.open > 0.5) for (const l of s.loot) {
        if (l.taken || Math.hypot(P.pos.x - l.x, P.pos.z - l.z) > 1.3 || P.vehicle) continue;
        l.taken = true; l.g.visible = false; G.money += per; a.got += per;
        sfx('cash', 0.9); HUD.big(`+${fmtMoney(per)}`, '#7ee081', 1);
      }
      const n = s.loot.filter((l) => l.taken).length;
      HUD.objective(n < s.loot.length ? `Agarra el dinero (${n}/${s.loot.length}) · ${fmtMoney(a.got)} · después escapa` : `¡Bolsa llena! ${fmtMoney(a.got)} · <b>sal del banco</b>`);
      if (!inside && a.got > 0) { finish(true, '¡Robaste el banco! Ahora piérdete de la policía'); return; }
    }
    if (!inside) {
      const d = Math.hypot(P.getPos().x - s.x, P.getPos().z - s.z);
      if (d > 70) finish(false, 'Abandonaste el golpe');
    }
    return;
  }

  // tienda o caja fuerte: se llena la bolsa mientras sigas adentro
  const clerk = s.peds.find((p) => p.clerk);
  const fast = s.type === 'store' && aimingAt(clerk);
  if (inside) {
    a.out = 0;
    const prev = a.t; a.t += dt * (fast ? 1.7 : 1);
    if (Math.floor(a.t * 1.5) !== Math.floor(prev * 1.5)) sfx(s.type === 'safe' ? 'click' : 'cash', 0.35);
    HUD.objective(`${s.type === 'safe' ? 'Abriendo la caja fuerte' : 'Robando <b>' + s.name + '</b>'} · ${fmtMoney(Math.round(a.cash * Math.min(1, a.t / s.time)))}${fast ? ' · <b>¡apúrate!</b>' : ''}`);
    if (G.touch) HUD.hint('');
  } else {
    a.out += dt;
    HUD.objective(`¡Vuelve a <b>${s.name}</b>! (${Math.max(0, 4 - a.out).toFixed(1)} s)`);
  }
  HUD.progress(Math.min(1, a.t / s.time));
  if (a.t >= s.time) finish(true);
  else if (a.out > 4) finish(false);
}

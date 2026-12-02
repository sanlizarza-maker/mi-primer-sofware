// Atracos a tiendas y al banco
import { G } from './state.js';
import { ROB_SITES } from './world.js';
import { Marker } from './missions.js';
import { Ped } from './ai.js';
import { HUD } from './hud.js';
import { WEAPONS } from './weapons.js';
import { wasPressed } from './input.js';
import { setWanted } from './combat.js';
import { sfx } from './audio.js';
import { fmtMoney, rand } from './util.js';

let active = null;
const COOLDOWN = 300;

export function initRobbery() {
  for (const s of ROB_SITES) {
    s.marker = new Marker(s.x, s.z, s.type === 'bank' ? 2.4 : 1.8, 0x6cff6c, 2.2);
    s.cool = 0;
    spawnClerk(s);
  }
  G.robbing = () => active;
}

function spawnClerk(s) {
  if (!s.clerkPos) return;
  if (s.clerk && !s.clerk.removed) s.clerk.remove();
  const [x, z] = s.clerkPos;
  const c = new Ped(x, z, { type: 'civ', mission: true });
  c.state = 'idle'; c.heading = Math.atan2(s.fx, s.fz); c.clerk = true;
  c.root.position.set(x, 0.03, z); c.root.rotation.y = c.heading;
  s.clerk = c;
}

function handsUp(c, up) {
  if (!c || c.dead || c.state === 'flee') return;
  if (up) { c.m.armL.rotation.x = c.m.armR.rotation.x = -2.9; c.m.foreL.rotation.x = c.m.foreR.rotation.x = -0.3; }
}

function start(s) {
  const P = G.player;
  if (WEAPONS[P.weapon].melee) { HUD.hint('Necesitas un arma de fuego para robar (compra una en la armería)'); return; }
  active = { s, t: 0, out: 0, cash: Math.round(rand(s.cash[0], s.cash[1]) / 10) * 10, guards: [] };
  sfx('reload', 0.8);
  if (s.type === 'bank') {
    setWanted(Math.max(G.wanted, 3));
    HUD.big('¡ATRACO AL BANCO!', '#ff4444', 2.5, 'Aguanta en la bóveda hasta llenar la bolsa');
    for (const k of [-1, 1]) {
      const g = new Ped(s.x + s.fx * 6 - s.fz * k * 6, s.z + s.fz * 6 + s.fx * k * 6, { type: 'cop', hp: 120 });
      g.state = 'enemy'; g.alert = true; g.m.gun.visible = true;
      active.guards.push(g);
    }
  } else {
    setWanted(Math.max(G.wanted, 1));
    HUD.big('¡ATRACO!', '#ff4444', 2, 'Quédate en la tienda mientras el cajero llena la bolsa');
  }
}

function finish(ok) {
  const a = active; active = null;
  HUD.progress(null);
  const s = a.s;
  if (ok) {
    G.money += a.cash;
    setWanted(Math.max(G.wanted, s.stars));
    HUD.big(`+${fmtMoney(a.cash)}`, '#7ee081', 3, s.type === 'bank' ? '¡Robaste el banco! Ahora piérdete de la policía' : `Robaste ${s.name}. ¡Huye!`);
    sfx('cash', 1); s.cool = G.time + COOLDOWN;
    G.lastRob = { id: s.id, time: G.time };
  } else {
    const part = s.type === 'bank' ? 0 : Math.round((a.cash * Math.min(1, a.t / s.time)) * 0.5 / 10) * 10;
    if (part > 0) { G.money += part; HUD.big('ATRACO INTERRUMPIDO', '#ff9f1c', 2.5, `Solo agarraste ${fmtMoney(part)}`); }
    else HUD.big('ATRACO FALLIDO', '#ff4d4d', 2.5, 'Te alejaste demasiado');
    s.cool = G.time + 60;
  }
}

export function updateRobbery(dt) {
  const P = G.player;
  G.nearRob = null;
  for (const s of ROB_SITES) {
    const ready = G.time >= s.cool;
    // durante el atraco se oculta: la cámara quedaba dentro del cilindro y lo lavaba todo
    s.marker.mesh.visible = ready && !active;
    if (s.marker.mesh.visible) s.marker.update(G.time);
    // reponer al cajero cuando nadie mira
    if (s.clerkPos && ready && (!s.clerk || s.clerk.dead || s.clerk.state !== 'idle') && Math.hypot(P.pos.x - s.x, P.pos.z - s.z) > 90) spawnClerk(s);
  }
  if (active) {
    const s = active.s;
    if (P.dead) { finish(false); return; }
    const inside = !P.vehicle && Math.hypot(P.pos.x - s.x, P.pos.z - s.z) < s.marker.r + 2.2;
    if (inside) {
      active.out = 0;
      const prev = active.t; active.t += dt;
      if (Math.floor(active.t * 1.5) !== Math.floor(prev * 1.5)) sfx('cash', 0.35);
      HUD.objective(`Robando <b>${s.name}</b> · ${fmtMoney(Math.round(active.cash * Math.min(1, active.t / s.time)))}`);
      if (G.touch) HUD.hint('');
    } else {
      active.out += dt;
      HUD.objective(`¡Vuelve a <b>${s.name}</b>! (${Math.max(0, 3 - active.out).toFixed(1)} s)`);
    }
    HUD.progress(Math.min(1, active.t / s.time));
    handsUp(s.clerk, true);
    if (active.t >= s.time) { HUD.objective(''); finish(true); }
    else if (active.out > 3) { HUD.objective(''); finish(false); }
    return;
  }
  if (P.vehicle || P.dead) return;
  const m = G.mission;
  for (const s of ROB_SITES) {
    if (G.time < s.cool) continue;
    if (Math.hypot(P.pos.x - s.x, P.pos.z - s.z) > s.marker.r) continue;
    if (m && !(m.def.allowRob === s.id)) { HUD.hint('Termina la misión antes de robar'); return; }
    G.nearRob = s;
    HUD.hint(G.touch ? `Toca ROBAR · ${s.name}` : `G · Robar ${s.name}`);
    if (wasPressed('KeyG')) start(s);
    return;
  }
}

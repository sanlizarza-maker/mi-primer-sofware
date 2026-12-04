// Golpe al Casino Caribe: misión cooperativa (sirve solo o con amigos en la sala).
// El anfitrión de la sala (o tú, si juegas solo) lleva el estado y lo reparte a todos:
//  0 entrar al casino · 1 hackear la bóveda (más jugadores en la marca = más rápido)
//  2 agarrar el dinero de los 4 carritos · 3 escapar al garaje (2 estrellas) · 4 terminado
// Los guardias y la policía son de cada jugador (no se sincronizan), y son flojitos: es un golpe fácil.
import * as THREE from 'three';
import { G } from './state.js';
import { NET, netSend } from './net.js';
import { ROOMS } from './pockets.js';
import { Marker } from './missions.js';
import { HUD } from './hud.js';
import { sfx } from './audio.js';
import { Ped } from './ai.js';
import { fmtMoney } from './util.js';
import { setWanted } from './combat.js';
import { POCKET } from './world.js';

const START = { x: 371, z: -184 };
const DROP = { x: 150, z: 40 };
const REWARD = 60000;
const Y = POCKET.y;
let S = { on: false, step: 0, prog: 0, carts: [0, 0, 0, 0], id: 0 };
let startMk = null, dropMk = null, panelMk = null;
let sendT = 0, reqT = 0, paidId = -1, wasInside = false, starsGiven = -1, doneT = 0;
const guards = [];
const auth = () => !NET.on || NET.host;

function push() { if (NET.on && NET.host) netSend({ t: 'coopSt', s: S }); }
function begin() {
  S = { on: true, step: 0, prog: 0, carts: [0, 0, 0, 0], id: Date.now() % 1e9 };
  push();
}
export function coopCancel() {
  if (!S.on) return;
  if (auth()) { S = { ...S, on: false, step: 0 }; push(); }
  else netSend({ t: 'coop', a: 'cancel' });
}

function players() {
  const P = G.player, out = [{ p: P.getPos(), dead: P.dead }];
  if (NET.on) for (const r of NET.remotes.values()) out.push({ p: r.st && r.st.v ? r.vp : r.pos, dead: r.dead });
  return out;
}
const inCasino = (p) => { const I = ROOMS.casino && ROOMS.casino.I; return I && p.y < -100 && p.x > I.x0 && p.x < I.x1 && p.z > I.z0 && p.z < I.z1; };

// lógica de quien manda (anfitrión o jugador solo)
function hostTick(dt) {
  if (!S.on) return;
  const H = ROOMS.casino.heist, ps = players().filter((q) => !q.dead);
  const before = JSON.stringify(S);
  if (S.step === 0 && ps.some((q) => inCasino(q.p))) S.step = 1;
  else if (S.step === 1) {
    const n = ps.filter((q) => q.p.y < -100 && Math.hypot(q.p.x - H.panel.x, q.p.z - H.panel.z) < 1.6).length;
    if (n) S.prog = Math.min(1, S.prog + dt * 0.085 * Math.min(3, n));
    if (S.prog >= 1) S.step = 2;
  } else if (S.step === 2) {
    H.carts.forEach((c, i) => { if (!S.carts[i] && ps.some((q) => q.p.y < -100 && Math.hypot(q.p.x - c.x, q.p.z - c.z) < 1.5)) S.carts[i] = 1; });
    if (S.carts.every((c) => c)) S.step = 3;
  } else if (S.step === 3) {
    if (ps.some((q) => q.p.y > -100 && Math.hypot(q.p.x - DROP.x, q.p.z - DROP.z) < 9)) S.step = 4;
  } else if (S.step === 4) {
    doneT += dt;
    if (doneT > 6) { S.on = false; S.step = 0; doneT = 0; }
  }
  if (S.step !== 4) doneT = 0;
  sendT -= dt;
  if (JSON.stringify(S) !== before || sendT <= 0) { sendT = 0.5; push(); }
}

function spawnGuards() {
  const H = ROOMS.casino.heist;
  for (const g of H.guards) g.m.root.visible = false;
  for (const s of H.guardSpots) {
    const p = new Ped(s.x, s.z, { type: 'gang', y: Y, mission: true, hp: 35, look: { shirt: 0x111111, pants: 0x111111, cap: 0x111111, shades: true, female: false } });
    p.weak = true; p.state = 'enemy'; p.alert = true; p.m.gun.visible = true;
    guards.push(p);
  }
}
function clearGuards() {
  for (const p of guards) { p.dead = true; G.scene.remove(p.root); const i = G.peds.indexOf(p); if (i >= 0) G.peds.splice(i, 1); }
  guards.length = 0;
  const H = ROOMS.casino && ROOMS.casino.heist;
  if (H) for (const g of H.guards) g.m.root.visible = true;
}

const v3 = new THREE.Vector3();
// lo que ve cada jugador según el estado compartido
function local(dt) {
  const P = G.player, pp = P.getPos(), H = ROOMS.casino.heist;
  G.coop = S.on;
  // puertas
  const staffOpen = S.on && S.step >= 1 && S.step <= 3, vaultOpen = S.on && S.step >= 2 && S.step <= 3;
  H.staffCol.h = staffOpen ? Y - 50 : Y + 3;
  H.vaultCol.h = vaultOpen ? Y - 50 : Y + 3.2;
  v3.copy(H.staffBase); if (staffOpen) v3.y += 3.1; H.staffDoor.position.lerp(v3, Math.min(1, dt * 3));
  v3.copy(H.vaultBase); if (vaultOpen) { v3.x += H.F.rx * 3.3; v3.z += H.F.rz * 3.3; } H.vaultDoor.position.lerp(v3, Math.min(1, dt * 1.5));
  H.vaultDoor.children[0].rotation.z += vaultOpen ? 0 : (S.on && S.step === 1 ? dt * 3 : 0);
  H.carts.forEach((c, i) => { c.g.visible = !(S.on && S.carts[i]); });
  // marcas
  const showStart = !S.on && !G.mission;
  if (showStart && !startMk) startMk = new Marker(START.x, START.z, 1.8, 0xc77dff, 4);
  if (!showStart && startMk) { startMk.remove(); startMk = null; }
  const showPanel = S.on && S.step === 1;
  if (showPanel && !panelMk) panelMk = new Marker(H.panel.x, H.panel.z, 1.4, 0xffd34d, 0.4, Y);
  if (!showPanel && panelMk) { panelMk.remove(); panelMk = null; }
  const showDrop = S.on && S.step === 3;
  if (showDrop && !dropMk) dropMk = new Marker(DROP.x, DROP.z, 8, 0x7ee081, 3);
  if (!showDrop && dropMk) { dropMk.remove(); dropMk = null; }
  for (const m of [startMk, panelMk, dropMk]) if (m) m.update(G.time);
  // empezar
  reqT -= dt;
  if (startMk && !P.dead && Math.hypot(pp.x - START.x, pp.z - START.z) < 2.6 && pp.y > -100) {
    if (G.wanted > 0) HUD.hint('Pierde a la policía antes del golpe');
    else if (reqT <= 0) {
      reqT = 3;
      if (auth()) begin(); else netSend({ t: 'coop', a: 'start' });
      HUD.big('GOLPE AL CASINO', '#c77dff', 3, NET.on ? `Con tu sala · ${NET.remotes.size + 1} jugador(es)` : 'Llama a tus amigos: con más gente es más rápido');
      sfx('mission');
    }
  }
  const inside = inCasino(pp);
  // guardias
  if (S.on && (S.step === 1 || S.step === 2) && inside && !guards.length) spawnGuards();
  if ((!S.on || S.step >= 4) && guards.length) clearGuards();
  // estrellas al salir con el dinero
  if (S.on && S.step === 3 && wasInside && !inside && starsGiven !== S.id) { starsGiven = S.id; setWanted(Math.max(G.wanted, 2)); HUD.say('<b>Radio:</b> ¡Asalto en el Casino Caribe! Todas las unidades…', 4); }
  wasInside = inside;
  // objetivo
  if (S.on && !G.mission) {
    const who = NET.on ? ` · ${NET.remotes.size + 1} en el golpe` : '';
    if (S.step === 0) { HUD.objective('Entra al <b>Casino Caribe</b> (puerta dorada)' + who); G.objectivePos = { x: 380, z: -196 }; }
    else if (S.step === 1) { HUD.objective(`Párate en la <b>marca amarilla</b> frente a la bóveda para hackearla · <b>${Math.round(S.prog * 100)}%</b>${NET.on ? ' (más amigos = más rápido)' : ''}`); G.objectivePos = inside ? null : { x: 380, z: -196 }; }
    else if (S.step === 2) { HUD.objective(`Agarra el dinero de los <b>carritos</b> · ${S.carts.filter((c) => c).length}/4`); G.objectivePos = inside ? null : { x: 380, z: -196 }; }
    else if (S.step === 3) { HUD.objective('Sal del casino y lleva el dinero al <b>garaje</b> (marca verde)'); G.objectivePos = DROP; }
    else if (S.step === 4) { HUD.objective(''); G.objectivePos = null; }
  } else if (!S.on && G.coopObj) { HUD.objective(''); G.objectivePos = null; }
  G.coopObj = S.on;
  // premio (una vez por golpe)
  if (S.on && S.step === 4 && paidId !== S.id) {
    paidId = S.id;
    G.money += REWARD;
    HUD.big('¡GOLPE AL CASINO COMPLETADO!', '#ffd34d', 5, `+${fmtMoney(REWARD)}${NET.on ? ' para cada uno' : ''}`);
    sfx('mission');
    G.save && G.save();
  }
}

export function initCoop() {
  G.onNetMsg = (m) => {
    if (m.t === 'coop' && NET.host) { if (m.a === 'start' && !S.on) begin(); else if (m.a === 'cancel' && S.on) { S.on = false; push(); } }
    else if (m.t === 'coopSt' && !NET.host && m.s) S = m.s;
  };
  G.coopCancel = coopCancel;
  G.coopActive = () => S.on;
}
export function updateCoop(dt) {
  if (!ROOMS.casino) return;
  if (auth()) hostTick(dt);
  local(dt);
}

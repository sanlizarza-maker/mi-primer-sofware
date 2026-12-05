import * as THREE from 'three';
import { G } from './state.js';
import { ROADS, RH, GMIN, GMAX, RUNWAY, PIER, LOC, BEACH_X, ROB_SITES, ISLANDS, GRIDS, MIAMI, MX, MZ, BRIDGE, NY, NX, NZ, NYBR, NY_RUNWAY, MIA_AIR, MIA_RUNWAY } from './world.js';
import { colliders } from './collision.js';
import { WEAPONS } from './weapons.js';
import { iconSvg } from './wheel.js';
import { fmtMoney, clamp } from './util.js';
import { sfx } from './audio.js';
import { netBlips } from './net.js';

const $ = (id) => document.getElementById(id);
let mapCanvas = null, mm = null, el = {};
let bigT = 0, subT = 0, subQueue = [], shownMoney = 0;
const S = 1; // px por metro en el mapa estático
const _lp = new THREE.Vector3();
const OFF = 700, OZ = 1300, MAPW = 2100, MAPH = 2000; // el mapa llega hasta las islas (x = 1400) y Miami (z = -1130)

function buildMap() {
  mapCanvas = document.createElement('canvas');
  mapCanvas.width = MAPW; mapCanvas.height = MAPH;
  const c = mapCanvas.getContext('2d');
  c.fillStyle = '#1a6f9a'; c.fillRect(0, 0, MAPW, MAPH);
  c.fillStyle = '#2f9fb8'; c.fillRect(BEACH_X + 40 + OFF, 0, 120, MAPH);
  c.fillStyle = '#e2cf9c'; c.fillRect(BEACH_X + OFF, 0, 55, MAPH);
  for (const isl of ISLANDS) {
    c.fillStyle = '#2f9fb8'; c.beginPath(); c.ellipse(isl.x + OFF, isl.z + OZ, isl.rx * 1.15, isl.rz * 1.15, 0, 0, 7); c.fill();
    c.fillStyle = '#e2cf9c'; c.beginPath(); c.ellipse(isl.x + OFF, isl.z + OZ, isl.rx * 0.95, isl.rz * 0.95, 0, 0, 7); c.fill();
    c.fillStyle = '#4f7d45'; c.beginPath(); c.ellipse(isl.x + OFF, isl.z + OZ, isl.rx * 0.8, isl.rz * 0.8, 0, 0, 7); c.fill();
    c.fillStyle = '#8a6440'; c.fillRect(isl.dockX0 + OFF, isl.z - 2.2 + OZ, isl.dockX1 - isl.dockX0, 4.4);
    if (isl.strip) { c.fillStyle = '#3a3d42'; c.fillRect(isl.strip.x0 + OFF, isl.strip.z0 + OZ, isl.strip.x1 - isl.strip.x0, isl.strip.z1 - isl.strip.z0); }
  }
  c.fillStyle = '#3f6b39'; c.fillRect(-700 + OFF, -695 + OZ, BEACH_X + 700, 1390);
  c.fillStyle = '#545a60';
  for (const r of ROADS) {
    c.fillRect(r - RH + OFF, GMIN - RH + OZ, RH * 2, GMAX - GMIN + RH * 2);
    c.fillRect(GMIN - RH + OFF, r - RH + OZ, GMAX - GMIN + RH * 2, RH * 2);
  }
  c.fillRect(-250 - RH + OFF, -620 + OZ, RH * 2, 170);
  c.fillStyle = '#3a3d42'; c.fillRect(RUNWAY.x0 + OFF, RUNWAY.z0 + OZ, RUNWAY.x1 - RUNWAY.x0, RUNWAY.z1 - RUNWAY.z0);
  c.fillStyle = '#8a6440'; c.fillRect(PIER.x0 + OFF, PIER.z - PIER.hw + OZ, PIER.x1 - PIER.x0, PIER.hw * 2);
  // Miami, playa que la une y puente
  c.fillStyle = '#e2cf9c'; c.fillRect(BEACH_X + OFF, MIAMI.z0 - 20 + OZ, 55, -695 - MIAMI.z0 + 20);
  c.fillStyle = '#4c7a45'; c.fillRect(MIAMI.x0 + OFF, MIAMI.z0 + OZ, MIAMI.x1 - MIAMI.x0, MIAMI.z1 - MIAMI.z0);
  c.fillStyle = '#545a60';
  for (const x of MX) c.fillRect(x - RH + OFF, MZ[0] - RH + OZ, RH * 2, MZ[2] - MZ[0] + RH * 2);
  for (const z of MZ) c.fillRect(MX[0] - RH + OFF, z - RH + OZ, MX[3] - MX[0] + RH * 2, RH * 2);
  c.fillRect(BRIDGE.x - RH + OFF, -885 + OZ, RH * 2, 885 + GMIN);
  c.fillStyle = '#f2f2f2'; c.fillRect(BRIDGE.x - 2 + OFF, BRIDGE.z0 + OZ, 4, BRIDGE.z1 - BRIDGE.z0);
  // Gran Manzana, su aeropuerto, el puente colgante y el aeropuerto de Miami
  c.fillStyle = '#4c7a45'; c.fillRect(NY.x0 + OFF, NY.z0 + OZ, NY.x1 - NY.x0, NY.z1 - NY.z0);
  c.fillRect(MIA_AIR.x0 + OFF, MIA_AIR.z0 + OZ, MIA_AIR.x1 - MIA_AIR.x0, MIA_AIR.z1 - MIA_AIR.z0);
  c.fillStyle = '#545a60';
  for (const x of NX) c.fillRect(x - RH + OFF, NZ[0] - RH + OZ, RH * 2, NZ[NZ.length - 1] - NZ[0] + RH * 2);
  for (const z of NZ) c.fillRect(NX[0] - RH + OFF, z - RH + OZ, NX[NX.length - 1] - NX[0] + RH * 2, RH * 2);
  c.fillRect(NX[NX.length - 1] + OFF, NYBR.z - RH + OZ, MX[0] - NX[NX.length - 1], RH * 2);
  c.fillRect(MX[1] - RH + OFF, MIA_AIR.z1 - 6 + OZ, RH * 2, MZ[0] - MIA_AIR.z1 + 6);
  c.fillStyle = '#d9d2c2'; c.fillRect(NYBR.x0 + OFF, NYBR.z - 2 + OZ, NYBR.x1 - NYBR.x0, 4);
  c.fillStyle = '#3a3d42';
  for (const r of [NY_RUNWAY, MIA_RUNWAY]) c.fillRect(r.x0 + OFF, r.z0 + OZ, r.x1 - r.x0, r.z1 - r.z0);
  c.fillStyle = '#fff'; c.font = 'bold 30px sans-serif'; c.textAlign = 'center'; c.fillText('GRAN MANZANA', -330 + OFF, -760 + OZ);
  c.font = 'bold 16px sans-serif'; c.fillText('✈ AEROPUERTO', -560 + OFF, -1200 + OZ); c.fillText('✈ AEROPUERTO MIAMI', 215 + OFF, -1278 + OZ); c.fillText('✈ AEROPUERTO', -380 + OFF, -640 + OZ);
  c.fillStyle = '#fff'; c.font = 'bold 34px sans-serif'; c.textAlign = 'center'; c.fillText('MIAMI', 215 + OFF, -835 + OZ); c.font = 'bold 22px sans-serif'; c.fillText('GRAN MANZANA SUR', -150 + OFF, -700 + OZ);
  c.fillStyle = '#9aa1a8';
  for (const b of colliders) if (b.t === 0 && b.h > 3) c.fillRect(b.x0 + OFF, b.z0 + OZ, b.x1 - b.x0, b.z1 - b.z0);
}

// ---------- GPS: ruta más corta por las calles (cada ciudad es una cuadrícula; entre ellas, por el puente) ----------
let route = null, routeT = 0, routeKey = '';
function project(g, p) {
  // punto más cercano sobre alguna calle de la cuadrícula g
  const NX = g.xs.length, NZ = g.zs.length;
  let best = null, bd = Infinity;
  for (let i = 0; i < NX; i++) {
    const zc = clamp(p.z, g.z0, g.z1), d1 = Math.hypot(p.x - g.xs[i], p.z - zc);
    if (d1 < bd) { bd = d1; best = { x: g.xs[i], z: zc, vert: true, line: i, t: zc }; }
  }
  for (let j = 0; j < NZ; j++) {
    const xc = clamp(p.x, g.x0, g.x1), d2 = Math.hypot(p.x - xc, p.z - g.zs[j]);
    if (d2 < bd) { bd = d2; best = { x: xc, z: g.zs[j], vert: false, line: j, t: xc }; }
  }
  // índices de los dos cruces del tramo
  const L = best.vert ? g.zs : g.xs;
  let k = 0; while (k < L.length - 2 && best.t > L[k + 1]) k++;
  best.seg = k;
  best.ends = best.vert ? [best.line * NZ + k, best.line * NZ + k + 1] : [k * NZ + best.line, (k + 1) * NZ + best.line];
  return best;
}
function routeIn(g, from, to) {
  const NX = g.xs.length, NZ = g.zs.length;
  const nodeXY = (n) => ({ x: g.xs[Math.floor(n / NZ)], z: g.zs[n % NZ] });
  const S = project(g, from), T = project(g, to);
  const N = NX * NZ, s = N, t = N + 1, pos = (n) => (n === s ? S : n === t ? T : nodeXY(n));
  const adj = Array.from({ length: N + 2 }, () => []);
  const link = (a, b) => { const A = pos(a), B = pos(b), w = Math.abs(A.x - B.x) + Math.abs(A.z - B.z); adj[a].push([b, w]); adj[b].push([a, w]); };
  for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) {
    const n = i * NZ + j;
    if (i < NX - 1) link(n, n + NZ);
    if (j < NZ - 1) link(n, n + 1);
  }
  for (const e of S.ends) link(s, e);
  for (const e of T.ends) link(t, e);
  if (S.vert === T.vert && S.line === T.line && S.seg === T.seg) link(s, t);
  const dist = new Array(N + 2).fill(Infinity), prev = new Array(N + 2).fill(-1), done = new Array(N + 2).fill(false);
  dist[s] = 0;
  for (;;) {
    let u = -1;
    for (let i = 0; i < N + 2; i++) if (!done[i] && dist[i] < Infinity && (u < 0 || dist[i] < dist[u])) u = i;
    if (u < 0 || u === t) break;
    done[u] = true;
    for (const [v, w] of adj[u]) if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; prev[v] = u; }
  }
  const pts = [];
  for (let n = t; n >= 0; n = prev[n]) pts.push(pos(n));
  return pts.reverse();
}
// 0 = Punta Cana, 1 = Miami (y su aeropuerto), 2 = Gran Manzana
const cityOf = (p) => (p.z < -775 ? (p.x < -60 ? 2 : 1) : 0);
// puertas entre ciudades: [ciudad A, punto en A, ciudad B, punto en B]
const LINKS = [[0, { x: BRIDGE.x, z: GMIN }, 1, { x: BRIDGE.x, z: MZ[MZ.length - 1] }], [1, { x: MX[0], z: NYBR.z }, 2, { x: NX[NX.length - 1], z: NYBR.z }]];
function hop(a, b) { for (const [ca, pa, cb, pb] of LINKS) { if (ca === a && cb === b) return [pa, pb]; if (cb === a && ca === b) return [pb, pa]; } return null; }
function computeRoute(from, to) {
  let pts;
  const a = cityOf(from), b = cityOf(to);
  if (a === b) pts = routeIn(GRIDS[a], from, to);
  else {
    // de una ciudad a otra por los puentes (Punta Cana – Miami – Gran Manzana)
    const path = Math.abs(a - b) === 1 ? [a, b] : [a, 1, b];
    pts = []; let cur = from;
    for (let k = 0; k < path.length - 1; k++) {
      const [pa, pb] = hop(path[k], path[k + 1]);
      pts = pts.concat(routeIn(GRIDS[path[k]], cur, pa)); cur = pb;
    }
    pts = pts.concat(routeIn(GRIDS[b], cur, to));
  }
  const out = [{ x: from.x, z: from.z }];
  for (const p of pts.concat([{ x: to.x, z: to.z }])) { const l = out[out.length - 1]; if (Math.hypot(p.x - l.x, p.z - l.z) > 0.5) out.push({ x: p.x, z: p.z }); }
  // si estás más cerca en línea recta que por la calle (por ejemplo, ya en la misma cuadra), ruta directa
  if (Math.hypot(to.x - from.x, to.z - from.z) < 45) return [out[0], out[out.length - 1]];
  return out;
}
const routeTarget = () => G.waypoint || G.objectivePos || (!G.mission ? G.nextMissionPos : null);
function updateRoute(dt) {
  const tg = routeTarget(), pp = G.player.getPos();
  if (!tg) { route = null; return; }
  if (G.waypoint && Math.hypot(pp.x - G.waypoint.x, pp.z - G.waypoint.z) < 14) {
    G.waypoint = null; sfx('pickup', 0.6); HUD.hint('Llegaste a tu destino'); route = null; return;
  }
  routeT -= dt;
  const key = Math.round(tg.x) + ',' + Math.round(tg.z);
  if (routeT > 0 && key === routeKey && route) { route[0] = { x: pp.x, z: pp.z }; return; }
  routeT = 0.4; routeKey = key;
  route = computeRoute(pp, tg);
}
function routeLen() { let L = 0; for (let i = 1; i < route.length; i++) L += Math.hypot(route[i].x - route[i - 1].x, route[i].z - route[i - 1].z); return L; }
function strokeRoute(c, toXY, width) {
  if (!route || route.length < 2) return;
  c.lineJoin = c.lineCap = 'round';
  for (const [w, col] of [[width + 6, 'rgba(20,0,40,.75)'], [width, G.waypoint ? '#d65cff' : '#ffd34d']]) {
    c.strokeStyle = col; c.lineWidth = w; c.beginPath();
    route.forEach((p, i) => { const [x, y] = toXY(p.x, p.z); if (i) c.lineTo(x, y); else c.moveTo(x, y); });
    c.stroke();
  }
}
// clic o toque en el mapa grande: pone (o quita) el destino
function onMapTap(e) {
  e.preventDefault();
  const r = el.bigmapc.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width * MAPW - OFF, z = (e.clientY - r.top) / r.height * MAPH - OZ;
  if (G.waypoint && Math.hypot(x - G.waypoint.x, z - G.waypoint.z) < 30) { G.waypoint = null; sfx('click', 0.6); }
  else { G.waypoint = { x: clamp(x, -690, 1380), z: clamp(z, -1130, 690) }; sfx('pickup', 0.5); }
  routeT = 0;
  const tg = routeTarget(); route = tg ? computeRoute(G.player.getPos(), tg) : null; routeKey = '';
  drawBigMap();
}

export const HUD = {
  init() {
    for (const id of ['mapClose', 'mapClear']) el[id] = $(id);
    for (const id of ['hud', 'money', 'stars', 'wname', 'wammo', 'clock', 'hp', 'armor', 'speedo', 'spd', 'vname', 'vhp', 'alt', 'objective', 'timer', 'arrow', 'arrowDist', 'subtitle', 'big', 'hint', 'crosshair', 'progress', 'progressBar', 'hurt', 'bigmap', 'bigmapc', 'race'])
      el[id] = $(id);
    el.bigmapc.addEventListener('pointerdown', onMapTap);
    el.mapClose.addEventListener('pointerdown', (e) => { e.preventDefault(); G.closeMap && G.closeMap(); });
    el.mapClear.addEventListener('pointerdown', (e) => { e.preventDefault(); G.waypoint = null; const tg = routeTarget(); route = tg ? computeRoute(G.player.getPos(), tg) : null; drawBigMap(); });
    mm = $('minimap').getContext('2d');
    buildMap();
  },
  big(text, color = '#ffd34d', dur = 3.5, sub = '') {
    el.big.innerHTML = `<div style="color:${color}">${text}</div>${sub ? `<small>${sub}</small>` : ''}`;
    el.big.style.opacity = 1; bigT = dur;
  },
  say(text, dur = 5) { subQueue.push({ text, dur }); if (subT <= 0) nextSub(); },
  clearSay() { subQueue = []; subT = 0; el.subtitle.style.opacity = 0; },
  objective(text) { el.objective.innerHTML = text || ''; el.objective.style.display = text ? 'block' : 'none'; },
  hint(text) { if (el.hint.textContent !== text) el.hint.textContent = text || ''; el.hint.style.opacity = text ? 1 : 0; },
  hurt() { el.hurt.style.opacity = 0.7; },
  timer(sec) {
    if (sec == null) { el.timer.style.display = 'none'; return; }
    el.timer.style.display = 'block';
    const s = Math.max(0, Math.ceil(sec));
    el.timer.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    el.timer.style.color = sec < 10 ? '#ff5252' : '#fff';
  },
  progress(v) {
    if (v == null) { el.progress.style.display = 'none'; return; }
    el.progress.style.display = 'block'; el.progressBar.style.width = clamp(v, 0, 1) * 100 + '%';
  },
  race(text) { el.race.textContent = text || ''; el.race.style.display = text ? 'block' : 'none'; },

  update(dt) {
    const P = G.player;
    if (bigT > 0) { bigT -= dt; if (bigT <= 0) el.big.style.opacity = 0; }
    if (subT > 0) { subT -= dt; if (subT <= 0) nextSub(); }
    el.hurt.style.opacity = Math.max(0, parseFloat(el.hurt.style.opacity || 0) - dt * 1.5);
    shownMoney += (G.money - shownMoney) * Math.min(1, dt * 6);
    if (Math.abs(G.money - shownMoney) < 1) shownMoney = G.money;
    el.money.textContent = fmtMoney(shownMoney);
    let st = '';
    for (let i = 1; i <= 5; i++) {
      const on = i <= G.wanted;
      const blink = on && G.lostTimer > 3 && Math.floor(G.time * 4) % 2;
      st += `<span class="${on ? (blink ? 'star blink' : 'star on') : 'star'}">★</span>`;
    }
    el.stars.innerHTML = st;
    const w = WEAPONS[P.weapon];
    el.wname.textContent = w.name;
    if (el.wiconId !== w.id) { el.wiconId = w.id; document.getElementById('wicon').innerHTML = iconSvg(w.id); }
    if (G.weaponFlash > 0) { G.weaponFlash -= 1 / 60; document.getElementById('weapon').classList.toggle('flash', G.weaponFlash > 1.3); }
    el.wammo.textContent = w.melee ? '' : P.reload > 0 ? 'Recargando…' : `${P.clip[P.weapon]} / ${P.ammo[P.weapon]}`;
    const h = Math.floor(G.hour), m = Math.floor((G.hour % 1) * 60);
    el.clock.textContent = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    el.hp.style.width = (P.hp / P.maxHp * 100) + '%';
    el.hp.style.background = P.hp < P.maxHp * 0.25 ? '#ff3b3b' : '#47d16c';
    el.armor.style.width = P.armor + '%';
    el.armor.parentElement.style.display = P.armor > 0 ? 'block' : 'none';
    const v = P.vehicle;
    if (v) {
      el.speedo.style.display = 'block';
      el.spd.textContent = Math.round((v.isPlane ? v.airSpeed : v.speed) * 3.6);
      drawGauge((v.isPlane ? v.airSpeed : v.speed) / (v.spec.maxSpeed || 60), v.boosting || v.ab);
      el.vname.textContent = v.spec.name;
      el.vhp.firstElementChild.style.width = (v.hp / v.maxHp) * 100 + '%';
      if (v.isPlane) {
        const gh = Math.max(0, Math.round(v.pos.y));
        let t = `ALT ${gh} m · MOTOR ${Math.round(v.throttle * 100)}%`;
        if (v.ab) t += ' · 🔥';
        if (v.parts.gear) t += v.gearUp ? ' · TREN ↑' : ' · TREN ↓';
        if (v.parts.missiles) t += ` · MISILES ${v.missilesLeft ?? 4}`;
        if (v.gearUp && !v.onGround && gh < 40 && v.vel.y < 0) t += ' · ⚠ BAJA EL TREN (G)';
        el.alt.textContent = t;
      } else el.alt.textContent = '';
    } else el.speedo.style.display = 'none';
    // mira de blanco fijado del caza
    const lk = document.getElementById('lock');
    const tg = v && v.parts.missiles ? G.lockTarget : null;
    if (tg && !tg.dead) {
      _lp.set(tg.pos.x, tg.pos.y + 1, tg.pos.z).project(G.camera);
      if (_lp.z < 1) { lk.style.display = 'block'; lk.style.left = ((_lp.x + 1) / 2 * innerWidth) + 'px'; lk.style.top = ((1 - _lp.y) / 2 * innerHeight) + 'px'; } else lk.style.display = 'none';
    } else lk.style.display = 'none';
    el.crosshair.style.display = !v && !w.melee ? 'block' : 'none';
    document.body.classList.toggle('scoped', !!G.scoped);
    el.crosshair.className = P.aiming ? 'aim' : '';
    // flecha: con destino marcado apunta a la próxima esquina de la ruta; si no, al objetivo
    updateRoute(dt);
    const pp = P.getPos();
    let ob = G.objectivePos, dist = ob ? Math.hypot(ob.x - pp.x, ob.z - pp.z) : 0;
    if (G.waypoint && route && route.length > 1) {
      ob = route.find((q, i) => i > 0 && Math.hypot(q.x - pp.x, q.z - pp.z) > 12) || route[route.length - 1];
      dist = routeLen();
    }
    if (ob) {
      const rel = Math.atan2(ob.x - pp.x, ob.z - pp.z) - P.camYaw;
      el.arrow.style.display = 'block';
      el.arrow.classList.toggle('gps', !!G.waypoint);
      el.arrow.firstElementChild.style.transform = `rotate(${-rel}rad)`;
      el.arrowDist.textContent = (dist >= 1000 ? (dist / 1000).toFixed(1) + ' km' : Math.round(dist) + ' m');
    } else el.arrow.style.display = 'none';
    drawMinimap();
    if (!el.bigmap.classList.contains('hidden')) drawBigMap();
  },
  showMap(on) { el.bigmap.classList.toggle('hidden', !on); document.body.classList.toggle('map-open', on); if (on) drawBigMap(); },
  drawBigMap() { drawBigMap(); },
};

function nextSub() {
  const s = subQueue.shift();
  if (!s) { el.subtitle.style.opacity = 0; subT = 0; return; }
  el.subtitle.innerHTML = s.text; el.subtitle.style.opacity = 1; subT = s.dur;
}

function blips() {
  const out = [];
  const P = G.player;
  if (G.objectivePos) out.push({ ...G.objectivePos, c: '#ffd34d', s: 7, edge: true, label: '' });
  if (G.waypoint) out.push({ ...G.waypoint, c: '#d65cff', s: 8, edge: true, label: '★' });
  if (!G.mission && G.nextMissionPos) out.push({ ...G.nextMissionPos, c: '#ffd34d', s: 9, edge: true, label: 'M' });
  out.push({ ...LOC.shop, c: '#ff5050', s: 7, label: 'A', edge: false });
  for (const st of ROB_SITES) if (G.time >= (st.cool || 0)) out.push({ x: st.x, z: st.z, c: '#6cff6c', s: st.type === 'bank' ? 8 : 6, label: { bank: 'B', jewel: 'J', safe: '♪' }[st.type] || '$', edge: false });
  out.push({ ...LOC.save, c: '#3fa9ff', s: 7, label: 'C', edge: false });
  out.push({ ...LOC.hospital, c: '#ffffff', s: 6, label: 'H', edge: false });
  out.push({ x: -572, z: 527, c: '#9acd32', s: 8, label: '✪', edge: false });
  for (const v of G.vehicles) if (v.ai && v.ai.mode === 'police' && !v.dead) out.push({ x: v.pos.x, z: v.pos.z, c: Math.floor(G.time * 4) % 2 ? '#ff2a2a' : '#2a6bff', s: 4 });
  for (const p of G.peds) if (p.type === 'gang' && !p.dead && p.mission) out.push({ x: p.pos.x, z: p.pos.z, c: '#ff3b3b', s: 4 });
  if (G.propBlips) for (const b of G.propBlips()) out.push(b);
  if (G.mission && G.mission.blips) for (const b of G.mission.blips()) out.push(b);
  netBlips(out);
  return out;
}

// velocímetro circular: arco de 240° que se llena con la velocidad (rojo cerca del máximo)
let gctx = null;
function drawGauge(f, boost) {
  if (!gctx) { const c = document.getElementById('gauge'); if (!c) return; gctx = c.getContext('2d'); }
  const c = gctx, W = 320, R = W / 2, a0 = Math.PI * 0.75, sweep = Math.PI * 1.5;
  f = Math.max(0, Math.min(1.05, f));
  c.clearRect(0, 0, W, W);
  c.fillStyle = 'rgba(8,12,20,.55)'; c.beginPath(); c.arc(R, R, R - 6, 0, Math.PI * 2); c.fill();
  c.lineCap = 'round';
  c.strokeStyle = 'rgba(255,255,255,.14)'; c.lineWidth = 16; c.beginPath(); c.arc(R, R, R - 28, a0, a0 + sweep); c.stroke();
  const g = c.createLinearGradient(0, W, W, 0); g.addColorStop(0, '#3fd0ff'); g.addColorStop(0.6, '#ffd34d'); g.addColorStop(1, '#ff3b3b');
  c.strokeStyle = boost ? '#ff9f1c' : g; c.lineWidth = 16; c.shadowColor = boost ? '#ff9f1c' : '#3fd0ff'; c.shadowBlur = 14;
  c.beginPath(); c.arc(R, R, R - 28, a0, a0 + sweep * Math.min(1, f)); c.stroke(); c.shadowBlur = 0;
  c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3;
  for (let i = 0; i <= 10; i++) { const a = a0 + sweep * i / 10, r1 = R - 46, r2 = R - (i % 5 ? 54 : 62); c.beginPath(); c.moveTo(R + Math.cos(a) * r1, R + Math.sin(a) * r1); c.lineTo(R + Math.cos(a) * r2, R + Math.sin(a) * r2); c.stroke(); }
}
function mmPath(inset) {
  const W = 440, r = 46;
  mm.beginPath();
  if (mm.roundRect) mm.roundRect(inset, inset, W - inset * 2, W - inset * 2, r);
  else mm.rect(inset, inset, W - inset * 2, W - inset * 2);
}
function drawMinimap() {
  const P = G.player, pp = P.getPos();
  const W = 440, R = W / 2;
  mm.clearRect(0, 0, W, W);
  mm.save();
  mmPath(4); mm.clip();
  mm.fillStyle = '#1a6f9a'; mm.fillRect(0, 0, W, W);
  const v = P.vehicle;
  const zoom = v ? (v.isPlane ? 0.5 : 1.1 - Math.min(0.5, v.speed / 120)) : 2.2;
  const th = -Math.PI / 2 - Math.atan2(Math.cos(P.camYaw), Math.sin(P.camYaw));
  mm.translate(R, R); mm.rotate(th); mm.scale(zoom, zoom);
  mm.drawImage(mapCanvas, -(pp.x + OFF), -(pp.z + OZ));
  mm.restore();
  const cs = Math.cos(th), sn = Math.sin(th);
  const toMini = (x, z) => { const dx = (x - pp.x) * zoom, dz = (z - pp.z) * zoom; return [R + dx * cs - dz * sn, R + dx * sn + dz * cs]; };
  mm.save(); mmPath(6); mm.clip();
  strokeRoute(mm, toMini, 9);
  mm.restore();
  for (const b of blips()) {
    let [x, y] = toMini(b.x, b.z);
    const dx = x - R, dy = y - R, d = Math.hypot(dx, dy);
    if (d > R - 14) { if (!b.edge) continue; x = R + (dx / d) * (R - 14); y = R + (dy / d) * (R - 14); }
    drawBlip(mm, x, y, b);
  }
  // jugador
  const ph = v ? v.heading : P.heading;
  const ang = Math.atan2(Math.cos(ph), Math.sin(ph)) + th;
  mm.save(); mm.translate(R, R); mm.rotate(ang + Math.PI / 2);
  mm.fillStyle = '#fff'; mm.strokeStyle = '#000'; mm.lineWidth = 2;
  mm.beginPath(); mm.moveTo(0, -13); mm.lineTo(9, 10); mm.lineTo(0, 5); mm.lineTo(-9, 10); mm.closePath(); mm.fill(); mm.stroke();
  mm.restore();
  // marco moderno: borde fino blanco y viñeta suave
  const vg = mm.createRadialGradient(R, R, R * 0.6, R, R, R * 1.15); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.45)');
  mm.save(); mmPath(4); mm.clip(); mm.fillStyle = vg; mm.fillRect(0, 0, W, W); mm.restore();
  mm.strokeStyle = 'rgba(255,255,255,.85)'; mm.lineWidth = 3; mmPath(4); mm.stroke();
  mm.fillStyle = '#fff'; mm.font = 'bold 22px sans-serif'; mm.textAlign = 'center';
  const north = toMini(pp.x, pp.z - 1000); const ndx = north[0] - R, ndy = north[1] - R, nd = Math.hypot(ndx, ndy) || 1;
  mm.fillText('N', R + (ndx / nd) * (R - 22), R + (ndy / nd) * (R - 22) + 8);
}

function drawBlip(c, x, y, b) {
  c.fillStyle = b.c; c.strokeStyle = '#000'; c.lineWidth = 2;
  c.beginPath(); c.arc(x, y, b.s * 1.4, 0, Math.PI * 2); c.fill(); c.stroke();
  if (b.label) { c.fillStyle = '#000'; c.font = `bold ${b.s * 2}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(b.label, x, y + 1); }
}

function drawBigMap() {
  const c = el.bigmapc.getContext('2d');
  const W = el.bigmapc.width, k = W / MAPW;
  c.drawImage(mapCanvas, 0, 0, W, MAPH * k);
  const P = G.player, pp = P.getPos();
  const items = blips().concat([
    { ...LOC.airport, c: '#ffffff', s: 9, label: '✈' }, { ...LOC.police, c: '#2a6bff', s: 8, label: 'P' },
    { ...LOC.casino, c: '#c77dff', s: 8, label: '$' }, { ...LOC.marina, c: '#3fa9ff', s: 8, label: '⚓' }, { ...LOC.dealer, c: '#ff8800', s: 8, label: 'S' },
  ]);
  strokeRoute(c, (x, z) => [(x + OFF) * k, (z + OZ) * k], 7);
  for (const b of items) drawBlip(c, (b.x + OFF) * k, (b.z + OZ) * k, { ...b, s: b.s * 1.1 });
  const ph = P.vehicle ? P.vehicle.heading : P.heading;
  c.save(); c.translate((pp.x + OFF) * k, (pp.z + OZ) * k); c.rotate(Math.atan2(Math.cos(ph), Math.sin(ph)) + Math.PI / 2);
  c.fillStyle = '#fff'; c.strokeStyle = '#000'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(0, -14); c.lineTo(10, 11); c.lineTo(0, 6); c.lineTo(-10, 11); c.closePath(); c.fill(); c.stroke();
  c.restore();
}

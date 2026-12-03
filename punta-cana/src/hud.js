import { G } from './state.js';
import { ROADS, RH, GMIN, GMAX, RUNWAY, PIER, LOC, BEACH_X, ROB_SITES } from './world.js';
import { colliders } from './collision.js';
import { WEAPONS } from './weapons.js';
import { iconSvg } from './wheel.js';
import { fmtMoney, clamp } from './util.js';

const $ = (id) => document.getElementById(id);
let mapCanvas = null, mm = null, el = {};
let bigT = 0, subT = 0, subQueue = [], shownMoney = 0;
const S = 1; // px por metro en el mapa estático
const OFF = 700;

function buildMap() {
  mapCanvas = document.createElement('canvas');
  mapCanvas.width = 1400; mapCanvas.height = 1400;
  const c = mapCanvas.getContext('2d');
  c.fillStyle = '#1a6f9a'; c.fillRect(0, 0, 1400, 1400);
  c.fillStyle = '#2f9fb8'; c.fillRect(BEACH_X + 40 + OFF, 0, 120, 1400);
  c.fillStyle = '#e2cf9c'; c.fillRect(BEACH_X + OFF, 0, 55, 1400);
  c.fillStyle = '#3f6b39'; c.fillRect(-700 + OFF, -695 + OFF, BEACH_X + 700, 1390);
  c.fillStyle = '#545a60';
  for (const r of ROADS) {
    c.fillRect(r - RH + OFF, GMIN - RH + OFF, RH * 2, GMAX - GMIN + RH * 2);
    c.fillRect(GMIN - RH + OFF, r - RH + OFF, GMAX - GMIN + RH * 2, RH * 2);
  }
  c.fillRect(-250 - RH + OFF, -620 + OFF, RH * 2, 170);
  c.fillStyle = '#3a3d42'; c.fillRect(RUNWAY.x0 + OFF, RUNWAY.z0 + OFF, RUNWAY.x1 - RUNWAY.x0, RUNWAY.z1 - RUNWAY.z0);
  c.fillStyle = '#8a6440'; c.fillRect(PIER.x0 + OFF, PIER.z - PIER.hw + OFF, PIER.x1 - PIER.x0, PIER.hw * 2);
  c.fillStyle = '#9aa1a8';
  for (const b of colliders) if (b.t === 0 && b.h > 3) c.fillRect(b.x0 + OFF, b.z0 + OFF, b.x1 - b.x0, b.z1 - b.z0);
}

export const HUD = {
  init() {
    for (const id of ['hud', 'money', 'stars', 'wname', 'wammo', 'clock', 'hp', 'armor', 'speedo', 'spd', 'vname', 'vhp', 'alt', 'objective', 'timer', 'arrow', 'arrowDist', 'subtitle', 'big', 'hint', 'crosshair', 'progress', 'progressBar', 'hurt', 'bigmap', 'bigmapc', 'race'])
      el[id] = $(id);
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
    el.hp.style.width = P.hp + '%';
    el.hp.style.background = P.hp < 30 ? '#ff3b3b' : '#47d16c';
    el.armor.style.width = P.armor + '%';
    el.armor.parentElement.style.display = P.armor > 0 ? 'block' : 'none';
    const v = P.vehicle;
    if (v) {
      el.speedo.style.display = 'block';
      el.spd.textContent = Math.round((v.isPlane ? v.airSpeed : v.speed) * 3.6);
      el.vname.textContent = v.spec.name;
      el.vhp.firstElementChild.style.width = (v.hp / v.maxHp) * 100 + '%';
      el.alt.textContent = v.isPlane ? `ALT ${Math.max(0, Math.round(v.pos.y))} m · MOTOR ${Math.round(v.throttle * 100)}%` : '';
    } else el.speedo.style.display = 'none';
    el.crosshair.style.display = !v && !w.melee ? 'block' : 'none';
    el.crosshair.className = P.aiming ? 'aim' : '';
    // flecha del objetivo
    const ob = G.objectivePos;
    if (ob) {
      const pp = P.getPos();
      const rel = Math.atan2(ob.x - pp.x, ob.z - pp.z) - P.camYaw;
      el.arrow.style.display = 'block';
      el.arrow.firstElementChild.style.transform = `rotate(${-rel}rad)`;
      el.arrowDist.textContent = Math.round(Math.hypot(ob.x - pp.x, ob.z - pp.z)) + ' m';
    } else el.arrow.style.display = 'none';
    drawMinimap();
    if (!el.bigmap.classList.contains('hidden')) drawBigMap();
  },
  toggleMap() { el.bigmap.classList.toggle('hidden'); },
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
  if (!G.mission && G.nextMissionPos) out.push({ ...G.nextMissionPos, c: '#ffd34d', s: 9, edge: true, label: 'M' });
  out.push({ ...LOC.shop, c: '#ff5050', s: 7, label: 'A', edge: false });
  for (const st of ROB_SITES) if (G.time >= (st.cool || 0)) out.push({ x: st.x, z: st.z, c: '#6cff6c', s: st.type === 'bank' ? 8 : 6, label: { bank: 'B', jewel: 'J', safe: '♪' }[st.type] || '$', edge: false });
  out.push({ ...LOC.save, c: '#3fa9ff', s: 7, label: 'C', edge: false });
  out.push({ ...LOC.hospital, c: '#ffffff', s: 6, label: 'H', edge: false });
  for (const v of G.vehicles) if (v.ai && v.ai.mode === 'police' && !v.dead) out.push({ x: v.pos.x, z: v.pos.z, c: Math.floor(G.time * 4) % 2 ? '#ff2a2a' : '#2a6bff', s: 4 });
  for (const p of G.peds) if (p.type === 'gang' && !p.dead && p.mission) out.push({ x: p.pos.x, z: p.pos.z, c: '#ff3b3b', s: 4 });
  if (G.mission && G.mission.blips) for (const b of G.mission.blips()) out.push(b);
  return out;
}

function drawMinimap() {
  const P = G.player, pp = P.getPos();
  const W = 440, R = W / 2;
  mm.clearRect(0, 0, W, W);
  mm.save();
  mm.beginPath(); mm.arc(R, R, R - 4, 0, Math.PI * 2); mm.clip();
  mm.fillStyle = '#1a6f9a'; mm.fillRect(0, 0, W, W);
  const v = P.vehicle;
  const zoom = v ? (v.isPlane ? 0.5 : 1.1 - Math.min(0.5, v.speed / 120)) : 2.2;
  const th = -Math.PI / 2 - Math.atan2(Math.cos(P.camYaw), Math.sin(P.camYaw));
  mm.translate(R, R); mm.rotate(th); mm.scale(zoom, zoom);
  mm.drawImage(mapCanvas, -(pp.x + OFF), -(pp.z + OFF));
  mm.restore();
  const cs = Math.cos(th), sn = Math.sin(th);
  const toMini = (x, z) => { const dx = (x - pp.x) * zoom, dz = (z - pp.z) * zoom; return [R + dx * cs - dz * sn, R + dx * sn + dz * cs]; };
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
  mm.strokeStyle = 'rgba(0,0,0,0.7)'; mm.lineWidth = 8; mm.beginPath(); mm.arc(R, R, R - 4, 0, Math.PI * 2); mm.stroke();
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
  const W = el.bigmapc.width, k = W / 1400;
  c.drawImage(mapCanvas, 0, 0, W, W);
  const P = G.player, pp = P.getPos();
  const items = blips().concat([
    { ...LOC.airport, c: '#ffffff', s: 9, label: '✈' }, { ...LOC.police, c: '#2a6bff', s: 8, label: 'P' },
    { ...LOC.casino, c: '#c77dff', s: 8, label: '$' }, { ...LOC.marina, c: '#3fa9ff', s: 8, label: '⚓' }, { ...LOC.dealer, c: '#ff8800', s: 8, label: 'S' },
  ]);
  for (const b of items) drawBlip(c, (b.x + OFF) * k, (b.z + OFF) * k, { ...b, s: b.s * 1.1 });
  const ph = P.vehicle ? P.vehicle.heading : P.heading;
  c.save(); c.translate((pp.x + OFF) * k, (pp.z + OFF) * k); c.rotate(Math.atan2(Math.cos(ph), Math.sin(ph)) + Math.PI / 2);
  c.fillStyle = '#fff'; c.strokeStyle = '#000'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(0, -14); c.lineTo(10, 11); c.lineTo(0, 6); c.lineTo(-10, 11); c.closePath(); c.fill(); c.stroke();
  c.restore();
}

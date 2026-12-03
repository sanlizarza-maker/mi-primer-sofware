// Multijugador entre amigos (P2P con WebRTC vía PeerJS).
// Quien crea la sala es el anfitrión: los demás se conectan a él y él reenvía los mensajes (estrella).
// Se sincroniza: posición, animación, arma, vehículo, disparos, daño entre jugadores y la hora del día.
// NO se sincroniza: peatones, tráfico, policía ni misiones (cada uno tiene los suyos).
import * as THREE from 'three';
import { Peer } from 'peerjs';
import { G } from './state.js';
import { makeHuman, animateHuman, makeCarModel, makeBoatModel, makePlaneModel, CAR_SPECS } from './models.js';
import { tracer, muzzle, blood } from './effects.js';
import { sfx } from './audio.js';
import { camVolume } from './combat.js';
import { HUD } from './hud.js';
import { WEAPONS } from './weapons.js';

const PREFIX = 'puntacana-cyp-v1-';
const RATE = 1 / 15;
const COLORS = [0xe63946, 0x3a86ff, 0xffbe0b, 0x8338ec, 0x06d6a0, 0xff006e, 0xfb5607, 0x00b4d8];
export const NET = { on: false, host: false, id: '', code: '', name: '', color: 0x3a86ff, status: '', remotes: new Map(), conns: new Map() };
let peer = null, hostConn = null, sendT = 0, hourT = 0, wasDead = false, lastHitFrom = '';

// ---------- conexión ----------
function peerOpts() {
  const q = new URLSearchParams(location.search), o = { debug: 0 };
  if (q.get('peerhost')) { o.host = q.get('peerhost'); o.port = +(q.get('peerport') || 9000); o.path = q.get('peerpath') || '/'; o.secure = q.get('peersecure') === '1'; }
  return o;
}
function setStatus(s) { NET.status = s; G.onNetStatus && G.onNetStatus(s); }
const randCode = () => Array.from({ length: 4 }, () => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 31)]).join('');

export function hostRoom(name) {
  leaveRoom();
  NET.name = (name || 'Jugador').slice(0, 14); NET.code = randCode(); NET.host = true;
  NET.color = COLORS[0];
  setStatus('Creando sala…');
  peer = new Peer(PREFIX + NET.code, peerOpts());
  peer.on('open', (id) => { NET.on = true; NET.id = id; setStatus(`Sala ${NET.code} lista · comparte el código`); });
  peer.on('connection', (c) => {
    c.on('open', () => {
      NET.conns.set(c.peer, c);
      const color = COLORS[NET.conns.size % COLORS.length];
      c.send({ t: 'welcome', id: c.peer, color, hour: G.hour, host: NET.id });
    });
    c.on('data', (m) => onData(m, c));
    c.on('close', () => dropPeer(c.peer));
    c.on('error', () => dropPeer(c.peer));
  });
  peer.on('error', (e) => {
    if (e.type === 'unavailable-id') { setStatus('Ese código ya existe, intenta otra vez'); leaveRoom(); }
    else setStatus('Error de conexión: ' + (e.type || e.message));
  });
}

export function joinRoom(name, code) {
  leaveRoom();
  NET.name = (name || 'Jugador').slice(0, 14); NET.code = (code || '').trim().toUpperCase(); NET.host = false;
  if (NET.code.length < 4) { setStatus('Escribe el código de la sala'); return; }
  setStatus('Conectando…');
  peer = new Peer(peerOpts());
  peer.on('open', (id) => {
    NET.id = id;
    hostConn = peer.connect(PREFIX + NET.code, { serialization: 'json' });
    const timeout = setTimeout(() => { if (!NET.on) setStatus('No se encontró la sala ' + NET.code + '. ¿El código está bien y tu amigo sigue en la sala?'); }, 12000);
    hostConn.on('open', () => { clearTimeout(timeout); NET.on = true; setStatus(`Conectado a la sala ${NET.code}`); });
    hostConn.on('data', (m) => onData(m, hostConn));
    hostConn.on('close', () => { if (NET.on) { HUD.big('SALA CERRADA', '#ff4d4d', 2.5, 'El anfitrión se fue'); leaveRoom(); } });
  });
  peer.on('error', (e) => setStatus(e.type === 'peer-unavailable' ? 'No existe la sala ' + NET.code : 'Error de conexión: ' + (e.type || e.message)));
}

export function leaveRoom() {
  if (peer) { try { broadcast({ t: 'bye', i: NET.id }); peer.destroy(); } catch { /* nada */ } }
  peer = null; hostConn = null; NET.on = false; NET.conns.clear();
  for (const r of NET.remotes.values()) r.remove();
  NET.remotes.clear();
  setStatus('');
}

function dropPeer(pid) {
  NET.conns.delete(pid);
  const r = NET.remotes.get(pid);
  if (r) { HUD.say(`<b>${esc(r.name)}</b> salió de la sala`, 3); r.remove(); NET.remotes.delete(pid); }
  if (NET.host) broadcast({ t: 'bye', i: pid });
}

// envía a todos (anfitrión) o al anfitrión (cliente). except = no reenviar al que lo mandó
function broadcast(m, except) {
  if (NET.host) { for (const [pid, c] of NET.conns) if (pid !== except && c.open) c.send(m); }
  else if (hostConn && hostConn.open) hostConn.send(m);
}

// ---------- mensajes ----------
const esc = (s) => String(s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
function onData(m, from) {
  if (!m || typeof m !== 'object') return;
  if (NET.host && m.t !== 'hit') broadcast(m, from.peer); // reenviar a los demás
  switch (m.t) {
    case 'welcome':
      NET.color = m.color; G.hour = m.hour;
      HUD.big('¡CONECTADO!', '#7ee081', 2.5, `Sala ${NET.code} · pausa → "Ir con mis amigos"`);
      break;
    case 'st': {
      if (m.i === NET.id) return;
      let r = NET.remotes.get(m.i);
      if (!r) { r = new Remote(m.i, m); NET.remotes.set(m.i, r); HUD.say(`<b>${esc(r.name)}</b> entró a la sala`, 3); }
      r.apply(m);
      break;
    }
    case 'shot': {
      if (m.i === NET.id) return;
      const a = new THREE.Vector3().fromArray(m.a), b = new THREE.Vector3().fromArray(m.b);
      tracer(a, b); muzzle(a); sfx(m.s || 'shot', camVolume(a.x, a.y, a.z) * 0.8);
      break;
    }
    case 'hit':
      if (m.to === NET.id) takeHit(m);
      else if (NET.host) { const c = NET.conns.get(m.to); if (c && c.open) c.send(m); }
      break;
    case 'kill':
      HUD.say(m.k ? `💀 <b>${esc(m.k)}</b> tumbó a <b>${esc(m.v)}</b>` : `💀 <b>${esc(m.v)}</b> se murió`, 4);
      break;
    case 'hour': if (!NET.host) G.hour = m.h; break;
    case 'bye': { const r = NET.remotes.get(m.i); if (r) { HUD.say(`<b>${esc(r.name)}</b> salió de la sala`, 3); r.remove(); NET.remotes.delete(m.i); } break; }
  }
}

function takeHit(m) {
  const P = G.player;
  if (P.dead) return;
  lastHitFrom = m.n || '';
  if (m.veh && P.vehicle) P.vehicle.damage(m.d, 'enemy');
  else { P.damage(m.d, 'friend'); blood({ x: P.pos.x, y: P.pos.y + 1.3, z: P.pos.z }, 6); }
}

// ---------- jugadores remotos ----------
function nameTag(text, color) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 64;
  const x = c.getContext('2d');
  x.font = 'bold 34px Inter, Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.lineWidth = 7; x.strokeStyle = 'rgba(0,0,0,.85)'; x.strokeText(text, 128, 34);
  x.fillStyle = '#' + color.toString(16).padStart(6, '0'); x.fillText(text, 128, 34);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true }));
  s.scale.set(2.4, 0.6, 1); s.renderOrder = 10;
  return s;
}

class Remote {
  constructor(id, m) {
    this.id = id; this.name = String(m.n || 'Amigo').slice(0, 14); this.color = m.c || 0x3a86ff;
    this.isRemote = true;
    this.m = makeHuman({ shirt: this.color, pants: 0x222222, cap: this.color, female: false });
    this.root = this.m.root; this.root.userData.entity = this;
    this.tag = nameTag(this.name, this.color); G.scene.add(this.tag);
    this.pos = new THREE.Vector3().fromArray(m.p); this.tgt = this.pos.clone();
    this.heading = m.h || 0; this.phase = 0; this.st = m; this.ghost = null; this.ghostKey = '';
    this.vp = new THREE.Vector3();
    G.scene.add(this.root);
  }
  get dead() { return !!this.st.d; }
  apply(m) { this.st = m; this.tgt.fromArray(m.p); if (m.v) this.vp.fromArray(m.v.p); }
  // un disparo mío le pegó
  netHit(dmg, veh) {
    broadcast({ t: 'hit', to: this.id, d: Math.round(dmg), n: NET.name, veh: !!veh });
    if (!veh) blood({ x: this.pos.x, y: this.pos.y + 1.3, z: this.pos.z }, 8);
    sfx('hit', 0.6);
  }
  update(dt) {
    const m = this.st, k = Math.min(1, dt * 10);
    const prev = this.pos.clone();
    if (this.pos.distanceTo(this.tgt) > 25) this.pos.copy(this.tgt); else this.pos.lerp(this.tgt, k);
    let dh = (m.h || 0) - this.heading; dh = Math.atan2(Math.sin(dh), Math.cos(dh)); this.heading += dh * k;
    // vehículo
    const v = m.v;
    if (v && CAR_SPECS[v.k]) {
      if (this.ghostKey !== v.k + v.c) this.makeGhost(v);
      const g = this.ghost;
      if (g.pos.distanceTo(this.vp) > 30) g.pos.copy(this.vp); else g.pos.lerp(this.vp, k);
      let gh = v.h - g.heading; gh = Math.atan2(Math.sin(gh), Math.cos(gh)); g.heading += gh * k;
      g.parts.root.position.copy(g.pos);
      if (g.plane) g.parts.root.rotation.set(-(v.pi || 0), g.heading, v.ro || 0, 'YXZ');
      else { g.parts.root.rotation.set(0, g.heading, 0); g.parts.body.rotation.set(v.ti || 0, 0, v.le || 0); }
      if (g.parts.wheels) for (const w of g.parts.wheels) { w.spin.rotation.x += (v.sp || 0) * dt * 2.5; if (w.front) w.pivot.rotation.y = -(v.st || 0); }
      this.root.visible = false;
      this.tag.position.set(g.pos.x, g.pos.y + 3.2, g.pos.z);
    } else {
      if (this.ghost) this.dropGhost();
      this.root.visible = true;
      this.root.position.set(this.pos.x, this.pos.y + 0.03, this.pos.z);
      if (m.d) { this.root.rotation.set(-Math.PI / 2, this.heading, 0, 'YXZ'); }
      else {
        this.root.rotation.set(0, this.heading, 0);
        const moved = Math.hypot(this.pos.x - prev.x, this.pos.z - prev.z);
        this.phase += moved * 2.6;
        animateHuman(this.m, this.phase, moved > 0.002 ? (m.r ? 0.9 : 0.6) : 0, !!m.a);
        this.m.gun.visible = WEAPONS[m.w] ? !WEAPONS[m.w].melee : false;
      }
      this.tag.position.set(this.pos.x, this.pos.y + 2.35, this.pos.z);
    }
  }
  makeGhost(v) {
    this.dropGhost();
    const spec = CAR_SPECS[v.k];
    const parts = spec.plane ? makePlaneModel() : spec.boat ? makeBoatModel(spec, v.c) : makeCarModel(spec, v.c);
    parts.root.userData.entity = { isRemote: true, netHit: (d) => this.netHit(d, true), dead: false };
    G.scene.add(parts.root);
    this.ghost = { parts, pos: this.vp.clone(), heading: v.h, plane: !!spec.plane };
    this.ghostKey = v.k + v.c;
  }
  dropGhost() { if (this.ghost) { G.scene.remove(this.ghost.parts.root); this.ghost = null; this.ghostKey = ''; } }
  remove() { this.dropGhost(); G.scene.remove(this.root); G.scene.remove(this.tag); if (this.m.dispose) this.m.dispose(); }
}

// ---------- cada cuadro ----------
export function updateNet(dt) {
  if (!NET.on) return;
  for (const r of NET.remotes.values()) r.update(dt);
  const P = G.player;
  // aviso de muerte
  if (P.dead && !wasDead) broadcast({ t: 'kill', v: NET.name, k: lastHitFrom }), onData({ t: 'kill', v: NET.name, k: lastHitFrom }, { peer: NET.id });
  if (!P.dead) lastHitFrom = P.hp < 100 ? lastHitFrom : '';
  wasDead = P.dead;
  sendT -= dt;
  if (sendT > 0) return;
  sendT = RATE;
  const v = P.vehicle, r1 = (n) => Math.round(n * 100) / 100;
  const st = {
    t: 'st', i: NET.id, n: NET.name, c: NET.color,
    p: [r1(P.pos.x), r1(P.pos.y), r1(P.pos.z)], h: r1(P.heading), a: P.aiming ? 1 : 0, r: P.sprinting ? 1 : 0, w: P.weapon, d: P.dead ? 1 : 0,
    v: v ? { k: v.key, c: v.parts.color, p: [r1(v.pos.x), r1(v.pos.y), r1(v.pos.z)], h: r1(v.heading), pi: r1(v.pitch || 0), ro: r1(v.roll || 0), ti: r1(v.tilt || 0), le: r1(v.lean || 0), st: r1(v.steer || 0), sp: r1(v.fwdSpeed ? v.fwdSpeed() : 0) } : null,
  };
  broadcast(st);
  if (NET.host) { hourT -= RATE; if (hourT <= 0) { hourT = 10; broadcast({ t: 'hour', h: G.hour }); } }
}

// los disparos locales se ven en las pantallas de los demás
export function netShot(a, b, sound) {
  if (!NET.on) return;
  const r1 = (n) => Math.round(n * 100) / 100;
  broadcast({ t: 'shot', i: NET.id, a: [r1(a.x), r1(a.y), r1(a.z)], b: [r1(b.x), r1(b.y), r1(b.z)], s: sound });
}
export function netTargets(out, from, range) {
  if (!NET.on) return;
  for (const r of NET.remotes.values()) {
    if (r.ghost) { if (r.ghost.pos.distanceTo(from) < range + 10) out.push(r.ghost.parts.root); }
    else if (!r.dead && r.pos.distanceTo(from) < range + 10) out.push(r.root);
  }
}
export function netBlips(out) {
  if (!NET.on) return;
  for (const r of NET.remotes.values()) {
    const p = r.ghost ? r.ghost.pos : r.pos;
    out.push({ x: p.x, z: p.z, c: '#' + r.color.toString(16).padStart(6, '0'), s: 6, edge: true, label: r.name[0].toUpperCase() });
  }
}
// ir al lado de un amigo (el primero de la lista)
export function goToFriend() {
  const r = NET.remotes.values().next().value;
  if (!r) return false;
  const P = G.player;
  if (P.vehicle) P.exitVehicle();
  const p = r.ghost ? r.ghost.pos : r.pos;
  P.pos.set(p.x + 2.5, Math.max(0, p.y), p.z + 2.5);
  return true;
}

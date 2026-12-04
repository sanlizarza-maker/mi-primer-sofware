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

const PREFIX = 'puntacana-cyp-v2-';
const RATE = 1 / 15;
const MAX_PLAYERS = 8;
const PUBLIC_ROOMS = ['PUB1', 'PUB2', 'PUB3', 'PUB4', 'PUB5', 'PUB6'];
const COLORS = [0xe63946, 0x3a86ff, 0xffbe0b, 0x8338ec, 0x06d6a0, 0xff006e, 0xfb5607, 0x00b4d8];
export const NET = { on: false, host: false, id: '', code: '', name: '', color: 0x3a86ff, status: '', remotes: new Map(), conns: new Map(), roster: [], isPublic: false };
let peer = null, hostConn = null, sendT = 0, hourT = 0, wasDead = false, lastHitFrom = '';
let session = 0;
// latido: detecta jugadores (o anfitrión) que cerraron la pestaña sin avisar
let lastHost = 0;
const lastSeen = new Map();
const HB_TIMEOUT = 12000;
setInterval(() => {
  if (!NET.on) return;
  const now = performance.now();
  broadcast({ t: 'hb' });
  if (NET.host) {
    for (const [pid, c] of NET.conns) {
      if (!lastSeen.has(pid)) lastSeen.set(pid, now);
      if (now - lastSeen.get(pid) > HB_TIMEOUT) { lastSeen.delete(pid); try { c.close(); } catch { /* */ } dropPeer(pid, c); }
    }
  } else if (hostConn && now - lastHost > HB_TIMEOUT) { const c = hostConn; try { c.close(); } catch { /* */ } onHostLost(); }
}, 1000); // cambia cada vez que se entra/sale para cancelar reintentos viejos

// ---------- conexión ----------
function peerOpts() {
  const q = new URLSearchParams(location.search), o = { debug: 0 };
  if (q.get('peerhost')) { o.host = q.get('peerhost'); o.port = +(q.get('peerport') || 9000); o.path = q.get('peerpath') || '/'; o.secure = q.get('peersecure') === '1'; }
  return o;
}
function setStatus(s) { NET.status = s; G.onNetStatus && G.onNetStatus(s); }
const randCode = () => Array.from({ length: 4 }, () => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 31)]).join('');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const hostId = (code) => PREFIX + code;

// Crea un Peer y espera a que abra. Resuelve con el peer o con un error ('unavailable-id', 'network'...).
function openPeer(id) {
  return new Promise((resolve) => {
    const pr = id ? new Peer(id, peerOpts()) : new Peer(peerOpts());
    let done = false;
    const fin = (r) => { if (done) return; done = true; clearTimeout(to); resolve(r); };
    const to = setTimeout(() => { try { pr.destroy(); } catch { /* */ } fin({ err: 'timeout' }); }, 12000);
    pr.on('open', () => fin({ peer: pr }));
    pr.on('call', (c) => onVoiceCall(c));
    pr.on('error', (e) => { if (!done) { try { pr.destroy(); } catch { /* */ } fin({ err: e.type || 'error' }); } });
  });
}
// Intenta conectarse al anfitrión de una sala. Resuelve con la conexión abierta, 'full', o un error.
function tryConnect(code) {
  return new Promise((resolve) => {
    let done = false;
    const fin = (r) => { if (done) return; done = true; clearTimeout(to); peer.off('error', onErr); resolve(r); };
    const onErr = (e) => { if (e.type === 'peer-unavailable') fin({ err: 'noroom' }); else if (e.type === 'network' || e.type === 'server-error' || e.type === 'socket-error') fin({ err: 'network' }); };
    peer.on('error', onErr);
    const c = peer.connect(hostId(code), { serialization: 'json', metadata: { n: NET.name } });
    const to = setTimeout(() => { try { c.close(); } catch { /* */ } fin({ err: 'timeout' }); }, 9000);
    c.on('data', (m) => { if (m && m.t === 'full') { try { c.close(); } catch { /* */ } fin({ err: 'full' }); } });
    c.on('open', () => {
      // esperar el "welcome" (o "full") del anfitrión
      const w = (m) => { if (m && m.t === 'welcome') { c.off('data', w); fin({ conn: c, welcome: m }); } };
      c.on('data', w);
    });
  });
}

// Soy el anfitrión: aceptar conexiones
function becomeHost(pr, code) {
  if (peer && peer !== pr) { try { peer.destroy(); } catch { /* */ } }
  peer = pr; hostConn = null;
  NET.on = true; NET.host = true; NET.id = pr.id; NET.code = code; NET.color = COLORS[0];
  NET.roster = [{ i: NET.id, n: NET.name }];
  pr.on('connection', (c) => {
    c.on('open', () => {
      if (NET.conns.size >= MAX_PLAYERS - 1) { c.send({ t: 'full' }); setTimeout(() => c.close(), 300); return; }
      const old = NET.conns.get(c.peer);
      NET.conns.set(c.peer, c);
      if (old && old !== c) { try { old.close(); } catch { /* */ } }
      const color = COLORS[(NET.conns.size) % COLORS.length];
      c.send({ t: 'welcome', id: c.peer, color, hour: G.hour, host: NET.id });
      sendRoster();
    });
    c.on('data', (m) => onData(m, c));
    c.on('close', () => dropPeer(c.peer, c));
    c.on('error', () => dropPeer(c.peer, c));
  });
  pr.on('disconnected', () => { try { pr.reconnect(); } catch { /* */ } });
}
function sendRoster() {
  if (!NET.host) return;
  NET.roster = [{ i: NET.id, n: NET.name }].concat([...NET.conns.keys()].map((i) => ({ i, n: (NET.remotes.get(i) || {}).name || '' })));
  broadcast({ t: 'roster', r: NET.roster });
}

// Soy cliente conectado
function attachClient(c, welcome) {
  hostConn = c; NET.id = peer.id; lastHost = performance.now();
  NET.on = true; NET.host = false; NET.color = welcome.color; G.hour = welcome.hour;
  c.on('data', (m) => onData(m, c));
  c.on('close', () => onHostLost());
  c.on('error', () => onHostLost());
}

// Entrar a una sala: me conecto; si no existe (o el anfitrión se fue), la creo yo.
// rankDelay: espera antes de intentar quedarme con la sala (para que no todos lo intenten a la vez)
async function enterRoom(code, { create = true, rankDelay = 0, deadline = 30000 } = {}) {
  const my = session, t0 = performance.now();
  NET.code = code;
  if (!peer || peer.destroyed) {
    const r = await openPeer(null);
    if (my !== session) { r.peer && r.peer.destroy(); return 'cancel'; }
    if (r.err) return 'network';
    peer = r.peer;
    peer.on('disconnected', () => { try { if (!peer.destroyed) peer.reconnect(); } catch { /* */ } });
  }
  while (performance.now() - t0 < deadline) {
    const r = await tryConnect(code);
    if (my !== session) { if (r.conn) r.conn.close(); return 'cancel'; }
    if (r.conn) { attachClient(r.conn, r.welcome); return 'client'; }
    if (r.err === 'full') return 'full';
    if (r.err === 'network') { await wait(1500); continue; }
    if (create && performance.now() - t0 >= rankDelay) {
      const h = await openPeer(hostId(code));
      if (my !== session) { h.peer && h.peer.destroy(); return 'cancel'; }
      if (h.peer) { becomeHost(h.peer, code); return 'host'; }
      // 'unavailable-id': alguien más se quedó con la sala (o el anfitrión viejo todavía no se ha borrado)
    }
    await wait(1200 + Math.random() * 800);
  }
  return 'timeout';
}

function welcomeText(res) {
  const pub = NET.isPublic ? 'Partida pública' : 'Sala ' + NET.code;
  return res === 'host' ? `${pub} lista — ${NET.isPublic ? 'cualquiera que entre a «Jugar online» te va a ver' : 'comparte el código'}` : `Conectado: ${pub}`;
}

export async function hostRoom(name) {
  leaveRoom(); const my = ++session;
  NET.name = (name || 'Jugador').slice(0, 14); NET.isPublic = false;
  setStatus('Creando sala…');
  for (let k = 0; k < 4; k++) {
    const code = randCode();
    const h = await openPeer(hostId(code));
    if (my !== session) { h.peer && h.peer.destroy(); return; }
    if (h.peer) { becomeHost(h.peer, code); setStatus(welcomeText('host')); return; }
    if (h.err !== 'unavailable-id') { setStatus('No se pudo conectar al servidor (' + h.err + '). Revisa tu internet.'); return; }
  }
  setStatus('No se pudo crear la sala, intenta otra vez');
}

export async function joinRoom(name, code) {
  leaveRoom(); const my = ++session;
  NET.name = (name || 'Jugador').slice(0, 14); NET.isPublic = false;
  code = (code || '').trim().toUpperCase();
  if (code.length < 4) { setStatus('Escribe el código de la sala'); return; }
  setStatus('Conectando…');
  const r = await enterRoom(code, { create: false, deadline: 14000 });
  if (my !== session) return;
  if (r === 'client') { setStatus(welcomeText(r)); HUD.big('¡CONECTADO!', '#7ee081', 2.5, `Sala ${NET.code}`); }
  else if (r === 'full') { setStatus(`La sala ${code} está llena (máx. ${MAX_PLAYERS})`); leaveRoom(); }
  else if (r === 'network') { setStatus('No se pudo conectar al servidor. Revisa tu internet.'); leaveRoom(); }
  else { setStatus('No se encontró la sala ' + code + '. ¿El código está bien?'); leaveRoom(); }
}

// Partida pública: entra a la primera sala pública con espacio; si está vacía, la abre.
export async function playOnline(name) {
  leaveRoom(); const my = ++session;
  NET.name = (name || 'Jugador').slice(0, 14); NET.isPublic = true;
  for (const code of PUBLIC_ROOMS) {
    setStatus(`Buscando partida… (${code})`);
    const r = await enterRoom(code, { create: true, deadline: 20000 });
    if (my !== session) return;
    if (r === 'client' || r === 'host') {
      setStatus(welcomeText(r));
      HUD.big('¡EN LÍNEA!', '#7ee081', 2.5, r === 'host' ? 'Eres el primero · los demás van a aparecer aquí' : 'Partida pública');
      return;
    }
    if (r === 'network') { setStatus('No se pudo conectar al servidor. Revisa tu internet.'); leaveRoom(); return; }
    // llena o sin respuesta: probar la siguiente
  }
  setStatus('Todas las partidas públicas están llenas, crea una sala privada');
  leaveRoom();
}

// El anfitrión se fue: el siguiente de la lista se queda con la sala y los demás se reconectan.
async function onHostLost() {
  if (!NET.on || NET.host) return;
  const my = session, code = NET.code;
  const oldHost = NET.roster.length ? NET.roster[0].n : 'El anfitrión';
  hostConn = null; NET.on = false;
  for (const r of NET.remotes.values()) r.remove();
  NET.remotes.clear();
  const others = NET.roster.slice(1).map((q) => q.i).sort();
  const rank = Math.max(0, others.indexOf(NET.id));
  HUD.say(`<b>${esc(oldHost)}</b> salió · reconectando la sala…`, 4);
  setStatus('Reconectando…');
  const r = await enterRoom(code, { create: true, rankDelay: rank * 2500, deadline: 45000 });
  if (my !== session) return;
  if (r === 'host') { HUD.say('Ahora tú eres el anfitrión de la sala', 4); setStatus(welcomeText(r)); }
  else if (r === 'client') setStatus(welcomeText(r));
  else { HUD.big('SALA CERRADA', '#ff4d4d', 2.5, 'No se pudo reconectar'); leaveRoom(); }
}

export function leaveRoom() {
  session++;
  voiceLeave(true);
  const pr = peer;
  if (pr) { try { broadcast({ t: 'bye', i: NET.id }); } catch { /* nada */ } }
  peer = null; hostConn = null; NET.on = false; NET.host = false; NET.conns.clear(); NET.roster = [];
  if (pr) { try { pr.destroy(); } catch { /* nada */ } }
  for (const r of NET.remotes.values()) r.remove();
  NET.remotes.clear();
  setStatus('');
}

function dropPeer(pid, c) {
  if (!NET.conns.has(pid) || (c && NET.conns.get(pid) !== c)) return;
  NET.conns.delete(pid);
  const r = NET.remotes.get(pid);
  if (r) { HUD.say(`<b>${esc(r.name)}</b> salió de la sala`, 3); r.remove(); NET.remotes.delete(pid); }
  voiceDrop(pid);
  if (NET.host) { broadcast({ t: 'bye', i: pid }); sendRoster(); }
}

// envía a todos (anfitrión) o al anfitrión (cliente). except = no reenviar al que lo mandó
export function netSend(m) { broadcast(m); }
function broadcast(m, except) {
  if (NET.host) { for (const [pid, c] of NET.conns) if (pid !== except && c.open) c.send(m); }
  else if (hostConn && hostConn.open) hostConn.send(m);
}
export function netChat(text) {
  text = String(text || '').trim().slice(0, 120);
  if (!text || !NET.on) return;
  const m = { t: 'chat', n: NET.name, c: NET.color, x: text };
  broadcast(m); showChat(m);
}
function showChat(m) {
  NET.chatLog = (NET.chatLog || []).slice(-20).concat(m.n + ': ' + m.x);
  const col = '#' + (m.c || 0xffffff).toString(16).padStart(6, '0');
  HUD.say(`<b style="color:${col}">${esc(m.n)}:</b> ${esc(m.x)}`, 6);
}

// ---------- mensajes ----------
const esc = (s) => String(s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
function onData(m, from) {
  if (!m || typeof m !== 'object') return;
  if (NET.host) lastSeen.set(from.peer, performance.now()); else lastHost = performance.now();
  if (m.t === 'hb') return;
  if (NET.host && m.t !== 'hit') broadcast(m, from.peer); // reenviar a los demás
  switch (m.t) {
    case 'roster': if (!NET.host && Array.isArray(m.r)) NET.roster = m.r; break;
    case 'chat': showChat(m); break;
    case 'st': {
      if (m.i === NET.id) return;
      let r = NET.remotes.get(m.i);
      if (!r) { r = new Remote(m.i, m); NET.remotes.set(m.i, r); HUD.say(`<b>${esc(r.name)}</b> entró a la sala`, 3); if (NET.host) sendRoster(); }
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
    case 'bye': { const r = NET.remotes.get(m.i); if (r) { HUD.say(`<b>${esc(r.name)}</b> salió de la sala`, 3); r.remove(); NET.remotes.delete(m.i); } voiceDrop(m.i); break; }
    case 'voice': onVoiceMsg(m); break;
    default: if (G.onNetMsg) G.onNetMsg(m);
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
      if (g.parts.turret) g.parts.turret.rotation.y = v.ty || 0;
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
    const parts = spec.plane ? makePlaneModel(spec) : spec.boat ? makeBoatModel(spec, v.c) : makeCarModel(spec, v.c);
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
    v: v ? { k: v.key, c: v.parts.color, p: [r1(v.pos.x), r1(v.pos.y), r1(v.pos.z)], h: r1(v.heading), pi: r1(v.pitch || 0), ro: r1(v.roll || 0), ti: r1(v.tilt || 0), le: r1(v.lean || 0), st: r1(v.steer || 0), sp: r1(v.fwdSpeed ? v.fwdSpeed() : 0), ty: r1(v.turretYaw || 0) } : null,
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
export function goToFriend(id) {
  const r = id ? NET.remotes.get(id) : NET.remotes.values().next().value;
  if (!r) return false;
  const P = G.player;
  if (P.vehicle) P.exitVehicle();
  const p = r.ghost ? r.ghost.pos : r.pos;
  P.pos.set(p.x + 2.5, Math.max(0, p.y), p.z + 2.5);
  return true;
}

// ---------- llamada de voz entre amigos (WebRTC por PeerJS, todos con todos) ----------
// Quien entra a la llamada llama a los que ya están adentro. Cada 4 s se avisa quién está en la llamada
// para que los que llegan tarde lo sepan. Se oye a todos igual, estén donde estén en el mapa.
export const VOICE = { on: false, muted: false, stream: null, calls: new Map(), members: new Map(), level: new Map() };
G.__voice = VOICE;
let vctx = null;
function vName(id) { const r = NET.remotes.get(id); return r ? r.name : (VOICE.members.get(id) || 'Amigo'); }
function onVoiceMsg(m) {
  if (!m.i || m.i === NET.id) return;
  if (m.on) {
    const isNew = !VOICE.members.has(m.i);
    VOICE.members.set(m.i, m.n || 'Amigo');
    if (isNew && VOICE.on) HUD.say(`📞 <b>${esc(m.n || 'Amigo')}</b> entró a la llamada`, 3);
    // solo llama el de id menor (así nunca hay dos llamadas entre los mismos dos)
    if (VOICE.on && NET.id < m.i && !VOICE.calls.has(m.i)) callMember(m.i);
  } else {
    if (VOICE.members.has(m.i) && VOICE.on) HUD.say(`📞 <b>${esc(vName(m.i))}</b> salió de la llamada`, 3);
    VOICE.members.delete(m.i); voiceDrop(m.i);
  }
  G.onVoice && G.onVoice();
}
function attachStream(id, stream) {
  let a = document.getElementById('va_' + id);
  if (!a) { a = document.createElement('audio'); a.id = 'va_' + id; a.autoplay = true; a.playsInline = true; a.style.display = 'none'; document.body.appendChild(a); }
  a.srcObject = stream; a.play && a.play().catch(() => {});
  // medidor para mostrar quién está hablando
  try {
    vctx = vctx || new (window.AudioContext || window.webkitAudioContext)();
    const src = vctx.createMediaStreamSource(stream), an = vctx.createAnalyser(); an.fftSize = 256; src.connect(an);
    VOICE.level.set(id, { an, buf: new Uint8Array(an.fftSize), v: 0 });
  } catch { /* sin medidor */ }
  G.onVoice && G.onVoice();
}
function setupCall(c, id) {
  const old = VOICE.calls.get(id);
  if (old && old !== c) { try { old.close(); } catch { /* */ } }
  VOICE.calls.set(id, c);
  c.on('stream', (st) => attachStream(id, st));
  const end = () => { if (VOICE.calls.get(id) === c) voiceDrop(id); };
  c.on('close', end); c.on('error', end);
}
function onVoiceCall(c) {
  if (!VOICE.on || !VOICE.stream) { try { c.close(); } catch { /* */ } return; }
  c.answer(VOICE.stream);
  setupCall(c, c.peer);
  VOICE.members.set(c.peer, (c.metadata && c.metadata.n) || vName(c.peer));
}
function voiceDrop(id) {
  const c = VOICE.calls.get(id);
  if (c) { VOICE.calls.delete(id); try { c.close(); } catch { /* */ } }
  const a = document.getElementById('va_' + id); if (a) { a.srcObject = null; a.remove(); }
  VOICE.level.delete(id);
  G.onVoice && G.onVoice();
}
function callMember(id) {
  if (!peer || !VOICE.stream || id === NET.id || VOICE.calls.has(id)) return;
  try { const c = peer.call(id, VOICE.stream, { metadata: { n: NET.name } }); if (c) setupCall(c, id); } catch { /* */ }
}
export async function voiceJoin() {
  if (VOICE.on) return true;
  if (!NET.on) { HUD.say('📞 Primero entra a una sala o a «Jugar online» con tus amigos', 4); return false; }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { HUD.say('📞 Este navegador no deja usar el micrófono aquí (prueba la versión de Netlify con https)', 5); return false; }
  try {
    VOICE.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
  } catch (e) {
    HUD.say('📞 No se pudo usar el micrófono: ' + (e && e.name === 'NotAllowedError' ? 'diste «no permitir» (o esta página no puede pedirlo)' : (e && e.name) || 'error'), 5);
    return false;
  }
  VOICE.on = true; VOICE.muted = false;
  broadcast({ t: 'voice', i: NET.id, n: NET.name, on: 1 });
  for (const id of VOICE.members.keys()) if (NET.id < id) callMember(id);
  HUD.say(`📞 Entraste a la llamada${VOICE.members.size ? ' · ' + [...VOICE.members.keys()].map(vName).map(esc).join(', ') : ' · esperando a tus amigos'}`, 4);
  G.onVoice && G.onVoice();
  return true;
}
export function voiceLeave(silent) {
  if (!VOICE.on) return;
  VOICE.on = false;
  try { broadcast({ t: 'voice', i: NET.id, n: NET.name, on: 0 }); } catch { /* */ }
  for (const id of [...VOICE.calls.keys()]) voiceDrop(id);
  if (VOICE.stream) for (const t of VOICE.stream.getTracks()) t.stop();
  VOICE.stream = null;
  if (!silent) HUD.say('📞 Saliste de la llamada', 2);
  G.onVoice && G.onVoice();
}
export function voiceMute(m) {
  VOICE.muted = m === undefined ? !VOICE.muted : !!m;
  if (VOICE.stream) for (const t of VOICE.stream.getAudioTracks()) t.enabled = !VOICE.muted;
  G.onVoice && G.onVoice();
  return VOICE.muted;
}
export function voiceToggle() { if (VOICE.on) voiceLeave(); else voiceJoin(); }
// cada 4 s: avisar que sigo en la llamada y llamar a quien falte
setInterval(() => {
  if (!NET.on || !VOICE.on) return;
  broadcast({ t: 'voice', i: NET.id, n: NET.name, on: 1 });
  for (const id of VOICE.members.keys()) if (!VOICE.calls.has(id) && NET.id < id) callMember(id);
}, 4000);
export function voiceSpeaking() {
  const out = [];
  for (const [id, L] of VOICE.level) {
    L.an.getByteTimeDomainData(L.buf);
    let s = 0; for (let i = 0; i < L.buf.length; i++) { const d = (L.buf[i] - 128) / 128; s += d * d; }
    L.v = Math.max(Math.sqrt(s / L.buf.length), L.v * 0.85);
    out.push({ id, name: vName(id), talk: L.v > 0.03 });
  }
  for (const id of VOICE.members.keys()) if (!VOICE.level.has(id)) out.push({ id, name: vName(id), talk: false, wait: !document.getElementById('va_' + id) });
  return out;
}

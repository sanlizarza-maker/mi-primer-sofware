/* Isla Rota - multijugador entre navegadores (WebRTC con PeerJS). El anfitrión reenvía los mensajes. */
'use strict';
(function () {
  const G = window.G;
  const PREFIX = 'islarota-v1-';
  const net = {
    peer: null, conns: {}, hostConn: null, isHost: false, myId: null, hostId: null, code: '', players: [], active: false,
    onLobby: null, onStart: null, onError: null, onLeave: null,
    available() { return typeof window.Peer !== 'undefined' && typeof window.RTCPeerConnection !== 'undefined'; },
    me() { const s = G.save; return { id: this.myId, name: s.name, skin: s.skin, wrap: s.wrap, glider: s.glider }; },
    reset() {
      try { Object.values(this.conns).forEach((c) => c.close()); } catch (e) {}
      try { if (this.hostConn) this.hostConn.close(); } catch (e) {}
      try { if (this.peer) this.peer.destroy(); } catch (e) {}
      this.peer = null; this.conns = {}; this.hostConn = null; this.isHost = false; this.myId = null; this.hostId = null; this.players = []; this.active = false;
    },
    _peer(id, ready, fail) {
      let done = false;
      const to = setTimeout(() => { if (!done) { done = true; fail('No se pudo conectar al servidor de emparejamiento. Revisa tu conexión (dentro de Claude el multijugador está bloqueado: usa la versión publicada en Netlify).'); } }, 12000);
      try {
        const opts = Object.assign({ debug: 0 }, G.netConfig || {}); // G.netConfig permite usar un servidor propio
        this.peer = id ? new window.Peer(id, opts) : new window.Peer(opts);
      } catch (e) { clearTimeout(to); fail('Tu navegador no permite conexiones entre jugadores aquí.'); return; }
      this.peer.on('open', (pid) => { if (done) return; done = true; clearTimeout(to); this.myId = pid; ready(pid); });
      this.peer.on('error', (err) => {
        const type = err && err.type;
        if (!done) { done = true; clearTimeout(to); }
        if (type === 'unavailable-id') fail('Ese código ya está en uso, prueba otra vez.');
        else if (type === 'peer-unavailable') fail('No existe ninguna sala con ese código (o el anfitrión cerró).');
        else if (type === 'browser-incompatible') fail('Tu navegador no soporta WebRTC.');
        else fail('Error de red (' + (type || 'desconocido') + '). Dentro de Claude no funciona el multijugador: pruébalo en Netlify.');
      });
    },
    host(cb, fail) {
      this.reset();
      const code = Array.from({ length: 5 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]).join('');
      this.code = code;
      this._peer(PREFIX + code, (pid) => {
        this.isHost = true; this.hostId = pid; this.active = true;
        this.players = [this.me()];
        this.peer.on('connection', (c) => this._setupConn(c));
        cb(code);
        this._lobbyChanged();
      }, fail);
    },
    join(code, cb, fail) {
      this.reset();
      code = String(code || '').trim().toUpperCase();
      if (!/^[A-Z0-9]{5}$/.test(code)) { fail('El código tiene 5 letras/números.'); return; }
      this.code = code;
      this._peer(null, () => {
        const c = this.peer.connect(PREFIX + code, { reliable: true, serialization: 'json' });
        this.hostConn = c; this.hostId = PREFIX + code; this.active = true;
        const to = setTimeout(() => fail('El anfitrión no responde.'), 12000);
        c.on('open', () => { clearTimeout(to); c.send({ t: 'hello', p: this.me() }); cb(); });
        c.on('data', (d) => this._recv(d, this.hostId));
        c.on('close', () => { if (this.onLeave) this.onLeave('El anfitrión se desconectó.'); });
        c.on('error', () => {});
      }, fail);
    },
    _setupConn(c) {
      c.on('open', () => { this.conns[c.peer] = c; });
      c.on('data', (d) => this._recv(d, c.peer));
      c.on('close', () => {
        delete this.conns[c.peer];
        this.players = this.players.filter((p) => p.id !== c.peer);
        this._lobbyChanged();
        if (G.match && G.match.mp) G.onNet({ t: 'left', id: c.peer }, c.peer);
        this._broadcast({ t: 'left', id: c.peer }, null);
      });
      c.on('error', () => {});
    },
    _lobbyChanged() {
      if (this.isHost) this._broadcast({ t: 'lobby', players: this.players }, null);
      if (this.onLobby) this.onLobby(this.players);
    },
    _broadcast(msg, except) {
      for (const id in this.conns) { if (id === except) continue; try { this.conns[id].send(msg); } catch (e) {} }
    },
    _recv(msg, from) {
      if (!msg || typeof msg !== 'object' || typeof msg.t !== 'string') return;
      if (this.isHost) {
        if (msg.t === 'hello') {
          const p = msg.p || {};
          if (G.match && G.match.mp && G.match.phase !== 'over') { try { this.conns[from] && this.conns[from].send({ t: 'busy' }); } catch (e) {} return; }
          if (this.players.length >= 8) { try { this.conns[from] && this.conns[from].send({ t: 'full' }); } catch (e) {} return; }
          this.players = this.players.filter((x) => x.id !== from);
          this.players.push({ id: from, name: String(p.name || 'Jugador').slice(0, 16), skin: G.skinById(p.skin).id, wrap: String(p.wrap || 'wrap_none'), glider: String(p.glider || 'glider_lona') });
          this._lobbyChanged();
          return;
        }
        // reenviar a todos los demás
        if (msg.t !== 'lobby' && msg.t !== 'start') this._broadcast(msg, from);
      } else {
        if (msg.t === 'lobby') { this.players = Array.isArray(msg.players) ? msg.players : []; if (this.onLobby) this.onLobby(this.players); return; }
        if (msg.t === 'start') { if (this.onStart) this.onStart(msg); return; }
        if (msg.t === 'busy') { if (this.onError) this.onError('La partida de esa sala ya empezó. Espera a que termine.'); return; }
        if (msg.t === 'full') { if (this.onError) this.onError('La sala está llena (8 jugadores).'); return; }
      }
      if (G.match && G.match.mp) G.onNet(msg, from);
    },
    send(msg) {
      if (!this.active) return;
      if (this.isHost) this._broadcast(msg, null);
      else if (this.hostConn && this.hostConn.open) { try { this.hostConn.send(msg); } catch (e) {} }
    },
    startMatch(opts) {
      if (!this.isHost) return;
      const msg = Object.assign({ t: 'start', players: this.players }, opts);
      this._broadcast(msg, null);
      if (this.onStart) this.onStart(msg);
    },
    ownerOf(actor) { return actor.isBot ? this.hostId : actor.id; }
  };
  G.net = net;
})();

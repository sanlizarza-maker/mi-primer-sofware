/* Isla Rota - utilidades compartidas */
'use strict';
window.G = window.G || {};
(function () {
  const G = window.G;

  // ---------- Números aleatorios con semilla (mismo mundo en todos los jugadores) ----------
  G.makeRng = function (seed) {
    let a = seed >>> 0;
    const r = function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    r.range = (lo, hi) => lo + r() * (hi - lo);
    r.int = (lo, hi) => Math.floor(lo + r() * (hi - lo + 1));
    r.pick = (arr) => arr[Math.floor(r() * arr.length)];
    return r;
  };

  G.clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  G.lerp = (a, b, t) => a + (b - a) * t;
  G.smooth = (e0, e1, x) => { const t = G.clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };
  G.angDiff = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
  G.dist2 = (ax, az, bx, bz) => Math.hypot(ax - bx, az - bz);

  // ---------- Ruido de valor 2D (determinista) ----------
  let perm = new Uint8Array(512);
  G.seedNoise = function (seed) {
    const r = G.makeRng(seed ^ 0x9e3779b9);
    const p = new Uint8Array(256);
    for (let i = 0; i < 256; i++) p[i] = i;
    for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const t = p[i]; p[i] = p[j]; p[j] = t; }
    for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  };
  function hash(x, y) { return perm[(perm[x & 255] + y) & 255] / 255; }
  G.noise = function (x, y) {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    return G.lerp(G.lerp(a, b, u), G.lerp(c, d, u), v) * 2 - 1;
  };
  G.fbm = function (x, y, oct) {
    let s = 0, amp = 0.5, f = 1;
    for (let i = 0; i < (oct || 4); i++) { s += amp * G.noise(x * f, y * f); f *= 2.03; amp *= 0.5; }
    return s;
  };

  // ---------- Guardado (puede fallar en algunos navegadores: siempre con try/catch) ----------
  const KEY = 'islarota_save_v1';
  G.defaultSave = function () {
    return {
      coins: 300, xp: 0, level: 1, wins: 0, matches: 0, kills: 0,
      owned: ['recluta', 'wrap_none', 'glider_lona', 'kit_none'],
      skin: 'recluta', wrap: 'wrap_none', glider: 'glider_lona', kit: 'kit_none',
      name: 'Jugador' + Math.floor(Math.random() * 900 + 100),
      settings: { sens: 1, quality: 'media', bots: 24, difficulty: 'normal', volume: 0.6 }
    };
  };
  G.loadSave = function () {
    const def = G.defaultSave();
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return def;
      const s = JSON.parse(raw);
      const out = Object.assign(def, s);
      out.settings = Object.assign(G.defaultSave().settings, s.settings || {});
      if (!Array.isArray(out.owned)) out.owned = def.owned;
      return out;
    } catch (e) { return def; }
  };
  G.writeSave = function () {
    try { localStorage.setItem(KEY, JSON.stringify(G.save)); } catch (e) { /* sin guardado disponible */ }
  };

  // ---------- Sonido sintetizado (sin archivos) ----------
  G.audio = {
    ctx: null, master: null,
    init() {
      if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); return; }
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        this.ctx = new AC();
        this.master = this.ctx.createGain();
        this.master.gain.value = G.save ? G.save.settings.volume : 0.6;
        this.master.connect(this.ctx.destination);
        const len = this.ctx.sampleRate;
        this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const d = this.noiseBuf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      } catch (e) { this.ctx = null; }
    },
    setVolume(v) { if (this.master) this.master.gain.value = v; },
    noise(dur, freq, vol, q) {
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuf;
      const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = freq; f.Q.value = q || 1;
      const g = this.ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      src.connect(f); f.connect(g); g.connect(this.master);
      src.start(t, Math.random() * 0.5); src.stop(t + dur + 0.02);
    },
    tone(freq, dur, vol, type, slide) {
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const o = this.ctx.createOscillator(); o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t);
      if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
      const g = this.ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.02);
    },
    shot(kind, distFactor) {
      const v = 0.5 * (distFactor === undefined ? 1 : distFactor);
      if (v < 0.02) return;
      if (kind === 'sniper') { this.noise(0.7, 1800, v * 1.2); this.tone(90, 0.3, v * 0.6, 'sawtooth', 40); }
      else if (kind === 'shotgun') { this.noise(0.45, 1400, v * 1.2); this.tone(70, 0.25, v * 0.5, 'square', 35); }
      else if (kind === 'rocket') { this.noise(0.6, 600, v); }
      else if (kind === 'pistol') { this.noise(0.18, 2600, v * 0.8); }
      else { this.noise(0.14, 2200, v * 0.7); this.tone(120, 0.08, v * 0.3, 'square', 60); }
    },
    boom(distFactor) { const v = 0.8 * (distFactor === undefined ? 1 : distFactor); if (v < 0.02) return; this.noise(1.4, 400, v); this.tone(60, 0.8, v * 0.7, 'sine', 25); },
    hit(head) { this.tone(head ? 1500 : 900, 0.07, 0.25, 'triangle'); },
    pick() { this.tone(660, 0.08, 0.2, 'triangle'); this.tone(990, 0.12, 0.15, 'triangle'); },
    build() { this.noise(0.12, 900, 0.4); this.tone(200, 0.08, 0.2, 'square'); },
    click() { this.tone(500, 0.05, 0.15, 'square'); },
    coin() { this.tone(880, 0.1, 0.2, 'triangle'); setTimeout(() => this.tone(1320, 0.15, 0.2, 'triangle'), 90); },
    // motor continuo (coche / avión)
    engine: null,
    engineSet(on, pitch, vol, type) {
      if (!this.ctx) return;
      if (!on) { if (this.engine) { try { this.engine.g.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1); const e = this.engine; setTimeout(() => { try { e.o.stop(); e.o2.stop(); } catch (er) {} }, 400); } catch (e) {} this.engine = null; } return; }
      if (!this.engine || this.engine.type !== type) {
        if (this.engine) this.engineSet(false);
        const o = this.ctx.createOscillator(); o.type = type === 'plane' ? 'sawtooth' : 'sawtooth';
        const o2 = this.ctx.createOscillator(); o2.type = 'square';
        const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = type === 'plane' ? 500 : 900;
        const g = this.ctx.createGain(); g.gain.value = 0;
        o.connect(f); o2.connect(f); f.connect(g); g.connect(this.master); o.start(); o2.start();
        this.engine = { o, o2, g, f, type };
      }
      const t = this.ctx.currentTime;
      this.engine.o.frequency.setTargetAtTime(pitch, t, 0.05);
      this.engine.o2.frequency.setTargetAtTime(pitch * 0.5, t, 0.05);
      this.engine.g.gain.setTargetAtTime(vol, t, 0.08);
    }
  };

  // escapar texto que viene de otros jugadores antes de meterlo en HTML
  G.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
})();

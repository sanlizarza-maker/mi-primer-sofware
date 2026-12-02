'use strict';
(function () {
// =====================================================================
//  FÚTBOL 3D — motor del juego (Three.js)
// =====================================================================
const V3 = THREE.Vector3;
var postReady = false, slowT = 0;
const pick = a => a[(Math.random() * a.length) | 0];
const HL = 52.5, HW = 34, GW = 3.66, GH = 2.44, BR = 0.11, G = 9.81;
const $ = s => document.querySelector(s);
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const d2 = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
function hash(str) { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function hexRGB(h) { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function lum(h) { const [r, g, b] = hexRGB(h); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; }
function colDist(a, b) { const A = hexRGB(a), B = hexRGB(b); return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]); }

const ALL = {};
LEAGUES.forEach(l => l.teams.forEach(t => { t.league = l.id; ALL[t.id] = t; }));

// ---------- Ajustes ----------
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } },
  set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } },
};
const settings = Object.assign({ duration: 4, difficulty: 1, sound: true, quality: 'high', ambience: 'night', anaglyph: false }, store.get('f3d_settings') || {});
const saveSettings = () => store.set('f3d_settings', settings);

// =====================================================================
//  AUDIO (sintetizado, sin archivos)
// =====================================================================
const Sfx = {
  ctx: null, crowd: null,
  init() {
    if (this.ctx) { this.ctx.resume(); return; }
    try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    const ctx = this.ctx, len = ctx.sampleRate * 4;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.5; }
    const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 520; bp.Q.value = 0.4;
    this.crowd = ctx.createGain(); this.crowd.gain.value = 0;
    src.connect(bp).connect(this.crowd).connect(ctx.destination); src.start();
    const nb = ctx.createBuffer(1, ctx.sampleRate * 0.2, ctx.sampleRate), nd = nb.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    this.noise = nb;
  },
  setRain(v) {
    if (!this.ctx) return;
    if (!this.rainG) {
      const ctx = this.ctx, b = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const s = ctx.createBufferSource(); s.buffer = b; s.loop = true;
      const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 2500;
      this.rainG = ctx.createGain(); this.rainG.gain.value = 0; s.connect(f).connect(this.rainG).connect(ctx.destination); s.start();
    }
    this.rainG.gain.setTargetAtTime(settings.sound ? v : 0, this.ctx.currentTime, 0.8);
  },
  setCrowd(v, t = 0.6) { if (this.crowd) this.crowd.gain.setTargetAtTime(settings.sound ? v : 0, this.ctx.currentTime, t); },
  whistle(n = 1, long = false) {
    if (!this.ctx || !settings.sound) return;
    const ctx = this.ctx;
    for (let i = 0; i < n; i++) {
      const t0 = ctx.currentTime + i * 0.35, dur = long ? 0.8 : 0.22;
      const o = ctx.createOscillator(), lfo = ctx.createOscillator(), lg = ctx.createGain(), g = ctx.createGain();
      o.frequency.value = 2900; lfo.frequency.value = 32; lg.gain.value = 180;
      lfo.connect(lg).connect(o.frequency);
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(0.12, t0 + 0.02); g.gain.setValueAtTime(0.12, t0 + dur - 0.05); g.gain.linearRampToValueAtTime(0, t0 + dur);
      o.connect(g).connect(ctx.destination); o.start(t0); lfo.start(t0); o.stop(t0 + dur); lfo.stop(t0 + dur);
    }
  },
  kick(p = 0.5) {
    if (!this.ctx || !settings.sound) return;
    const ctx = this.ctx, t0 = ctx.currentTime;
    const s = ctx.createBufferSource(); s.buffer = this.noise;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.25 * (0.4 + p), t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.09);
    s.connect(f).connect(g).connect(ctx.destination); s.start(t0);
    const o = ctx.createOscillator(), og = ctx.createGain();
    o.frequency.setValueAtTime(150, t0); o.frequency.exponentialRampToValueAtTime(45, t0 + 0.1);
    og.gain.setValueAtTime(0.35 * (0.4 + p), t0); og.gain.exponentialRampToValueAtTime(0.001, t0 + 0.12);
    o.connect(og).connect(ctx.destination); o.start(t0); o.stop(t0 + 0.13);
  },
  cheer() { this.setCrowd(1.0, 0.08); clearTimeout(this._ct); this._ct = setTimeout(() => this.setCrowd(0.28, 1.5), 3500); },
};

// =====================================================================
//  RENDER / ESCENA
// =====================================================================
const canvas = $('#c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
const MAX_ANISO = renderer.capabilities.getMaxAnisotropy();

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, 1, 0.5, 900);

function canvasTex(c, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = MAX_ANISO;
  return t;
}
function mkCanvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }

// Cielo nocturno
let starField = null;
const glows = [], nets = [];
(function sky() {
  const [c, x] = mkCanvas(4, 512);
  const g = x.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#02040d'); g.addColorStop(0.55, '#0b1838'); g.addColorStop(1, '#25366a');
  x.fillStyle = g; x.fillRect(0, 0, 4, 512);
  scene.background = canvasTex(c);
  scene.fog = new THREE.Fog(0x0e1a3a, 220, 700);
  const n = 900, pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const th = Math.random() * Math.PI * 2, ph = Math.random() * Math.PI * 0.42;
    pos[i * 3] = Math.cos(th) * Math.sin(ph) * 600; pos[i * 3 + 1] = Math.cos(ph) * 600; pos[i * 3 + 2] = Math.sin(th) * Math.sin(ph) * 600;
  }
  const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  starField = new THREE.Points(gg, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.8 }));
  scene.add(starField);
})();

// Luces
const hemi = new THREE.HemisphereLight(0xc8d8ff, 0x203020, 0.7); scene.add(hemi);
const SUN_OFF = new V3(-35, 85, 45);
const sun = new THREE.DirectionalLight(0xfff6e8, 2.8);
sun.position.copy(SUN_OFF);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 30, bottom: -30, near: 30, far: 200 });
sun.shadow.bias = -0.0003; sun.shadow.normalBias = 0.025;
scene.add(sun); scene.add(sun.target);
// Mapa de entorno (reflejos suaves en camisetas, balón, botas)
(function envMap() {
  const es = new THREE.Scene();
  const [c, x] = mkCanvas(4, 256);
  const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#0a1430'); g.addColorStop(0.48, '#3b4f80'); g.addColorStop(0.52, '#2f5a2a'); g.addColorStop(1, '#183418');
  x.fillStyle = g; x.fillRect(0, 0, 4, 256);
  es.add(new THREE.Mesh(new THREE.SphereGeometry(100, 32, 16), new THREE.MeshBasicMaterial({ map: canvasTex(c), side: THREE.BackSide })));
  const lamp = new THREE.MeshBasicMaterial({ color: 0xffffff }); lamp.color.setScalar(6);
  [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(14, 8, 2), lamp); l.position.set(a * 60, 50, b * 45); l.lookAt(0, 0, 0); es.add(l); });
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(es, 0.03).texture;
  pm.dispose();
})();
const fill = new THREE.DirectionalLight(0xbfd0ff, 0.9); fill.position.set(40, 60, -50); scene.add(fill);

// ---------- Césped ----------
function makePitchTexture() {
  const M = 18, W = 115, H = 78, ox = 5, oy = 5;
  const [c, x] = mkCanvas(W * M, H * M);
  const n = 20;
  for (let i = 0; i < n; i++) { x.fillStyle = i % 2 ? '#38803a' : '#2f6f31'; x.fillRect(i * c.width / n, 0, c.width / n + 1, c.height); }
  // ruido de hierba
  const img = x.getImageData(0, 0, c.width, c.height), d = img.data;
  for (let i = 0; i < d.length; i += 4) { const r = (Math.random() - 0.5) * 18; d[i] += r * 0.6; d[i + 1] += r; d[i + 2] += r * 0.5; }
  x.putImageData(img, 0, 0);
  // viñeta suave de desgaste en las áreas
  [[ox + 6, oy + 34], [ox + 99, oy + 34], [ox + 52.5, oy + 34]].forEach(([px, py]) => {
    const g = x.createRadialGradient(px * M, py * M, 0, px * M, py * M, 9 * M);
    g.addColorStop(0, 'rgba(120,110,60,0.18)'); g.addColorStop(1, 'rgba(120,110,60,0)');
    x.fillStyle = g; x.fillRect(0, 0, c.width, c.height);
  });
  x.strokeStyle = 'rgba(255,255,255,0.92)'; x.fillStyle = 'rgba(255,255,255,0.92)'; x.lineWidth = 0.13 * M;
  const P = v => v * M;
  const rect = (a, b, w, h) => x.strokeRect(P(a + ox), P(b + oy), P(w), P(h));
  const arc = (a, b, r, s, e) => { x.beginPath(); x.arc(P(a + ox), P(b + oy), P(r), s, e); x.stroke(); };
  const spot = (a, b) => { x.beginPath(); x.arc(P(a + ox), P(b + oy), P(0.2), 0, Math.PI * 2); x.fill(); };
  rect(0, 0, 105, 68);
  x.beginPath(); x.moveTo(P(52.5 + ox), P(oy)); x.lineTo(P(52.5 + ox), P(68 + oy)); x.stroke();
  arc(52.5, 34, 9.15, 0, Math.PI * 2); spot(52.5, 34);
  rect(0, 34 - 20.16, 16.5, 40.32); rect(105 - 16.5, 34 - 20.16, 16.5, 40.32);
  rect(0, 34 - 9.16, 5.5, 18.32); rect(105 - 5.5, 34 - 9.16, 5.5, 18.32);
  spot(11, 34); spot(94, 34);
  const a = Math.acos(5.5 / 9.15);
  arc(11, 34, 9.15, -a, a); arc(94, 34, 9.15, Math.PI - a, Math.PI + a);
  arc(0, 0, 1, 0, Math.PI / 2); arc(105, 0, 1, Math.PI / 2, Math.PI); arc(0, 68, 1, -Math.PI / 2, 0); arc(105, 68, 1, Math.PI, Math.PI * 1.5);
  return canvasTex(c);
}
function makeGrassBump() {
  const [c, x] = mkCanvas(256, 256);
  x.fillStyle = '#808080'; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 5000; i++) {
    const v = (Math.random() * 120 + 60) | 0; x.strokeStyle = `rgb(${v},${v},${v})`; x.lineWidth = rand(0.6, 1.6);
    const px = Math.random() * 256, py = Math.random() * 256, l = rand(3, 8), a = rand(-0.4, 0.4);
    x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.sin(a) * l, py - Math.cos(a) * l); x.stroke();
  }
  const t = canvasTex(c, false); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(115 / 1.6, 78 / 1.6); return t;
}
const pitch = new THREE.Mesh(new THREE.PlaneGeometry(115, 78), new THREE.MeshStandardMaterial({ map: makePitchTexture(), bumpMap: makeGrassBump(), bumpScale: 1.2, roughness: 0.88, metalness: 0, envMapIntensity: 0.35 }));
pitch.rotation.x = -Math.PI / 2; pitch.receiveShadow = true; scene.add(pitch);
const outer = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: 0x1d3a22, roughness: 1 }));
outer.rotation.x = -Math.PI / 2; outer.position.y = -0.02; outer.receiveShadow = true; scene.add(outer);

// ---------- Porterías ----------
function makeNetTexture() {
  const [c, x] = mkCanvas(64, 64);
  x.strokeStyle = 'rgba(255,255,255,0.95)'; x.lineWidth = 3;
  x.beginPath(); x.moveTo(0, 0); x.lineTo(64, 0); x.moveTo(0, 0); x.lineTo(0, 64); x.stroke();
  const t = canvasTex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
const netBase = makeNetTexture();
function buildGoal(side) {
  const g = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, metalness: 0.2 });
  const r = 0.06;
  [-GW, GW].forEach(z => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(r, r, GH, 12), white);
    p.position.set(side * HL, GH / 2, z); p.castShadow = true; g.add(p);
    const back = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, GH, 6), white);
    back.position.set(side * (HL + 2), GH / 2, z); g.add(back);
  });
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(r, r, GW * 2 + 2 * r, 12), white);
  bar.rotation.x = Math.PI / 2; bar.position.set(side * HL, GH, 0); bar.castShadow = true; g.add(bar);
  const net = (w, h, sx = 1, sy = 1) => { const t = netBase.clone(); t.needsUpdate = true; t.repeat.set(w / 0.14, h / 0.14);
    return new THREE.Mesh(new THREE.PlaneGeometry(w, h, sx, sy), new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.25, side: THREE.DoubleSide, opacity: 0.85 })); };
  const nb = net(GW * 2, GH, 30, 12); nb.rotation.y = Math.PI / 2; nb.position.set(side * (HL + 2), GH / 2, 0); g.add(nb);
  nets[side > 0 ? 0 : 1] = { mesh: nb, base: nb.geometry.attributes.position.array.slice(), side, hit: null };
  const nt = net(2, GW * 2); nt.rotation.x = Math.PI / 2; nt.position.set(side * (HL + 1), GH, 0); g.add(nt);
  [-GW, GW].forEach(z => { const ns = net(2, GH); ns.position.set(side * (HL + 1), GH / 2, z); g.add(ns); });
  scene.add(g);
}
buildGoal(1); buildGoal(-1);
(function extras() {
  const pole = new THREE.MeshStandardMaterial({ color: 0xf5f5f5, roughness: 0.4 });
  const flagM = new THREE.MeshStandardMaterial({ color: 0xfacc15, side: THREE.DoubleSide, roughness: 0.6 });
  [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.5, 6), pole); p.position.set(a * HL, 0.75, b * HW); p.castShadow = true; scene.add(p);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.3), flagM); f.position.set(a * HL + 0.21, 1.33, b * HW); f.castShadow = true; scene.add(f);
  });
  // banquillos
  const shell = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.5, metalness: 0.3 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x9ec5e8, transparent: true, opacity: 0.35, roughness: 0.05, metalness: 0.1 });
  const seatM = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.5 });
  [-12, 12].forEach(x => {
    const g = new THREE.Group(); g.position.set(x, 0, -(HW + 5.6));
    const back = new THREE.Mesh(new THREE.BoxGeometry(9, 2.2, 0.12), shell); back.position.set(0, 1.1, -0.9); g.add(back);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(9, 0.06, 1.9), glass); roof.position.set(0, 2.2, 0); g.add(roof);
    [-4.5, 4.5].forEach(sx => { const side = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.2, 1.9), glass); side.position.set(sx, 1.1, 0); g.add(side); });
    for (let i = 0; i < 9; i++) { const st = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.5, 0.5), seatM); st.position.set(-4 + i, 0.5, -0.55); st.castShadow = true; g.add(st); }
    scene.add(g);
  });
})();

// ---------- Estadio ----------
let crowdMesh = null, crowdHeads = null, crowdBase = [], crowdSect = [];
const SKINS_C = ['#f1c7a5', '#e0ac85', '#c68a62', '#8a5a3a', '#5c3620', '#f5d0b5'];
const ROWS = 20;
(function buildStadium() {
  const concrete = new THREE.MeshStandardMaterial({ color: 0x4a5163, roughness: 0.9 });
  const seat = new THREE.MeshStandardMaterial({ color: 0x1c2b55, roughness: 0.8 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x2a2f3a, roughness: 0.6, metalness: 0.4 });
  const stands = [
    { cx: 0, cz: HW + 7, rot: 0, len: 128 },
    { cx: 0, cz: -(HW + 7), rot: Math.PI, len: 128 },
    { cx: HL + 9, cz: 0, rot: Math.PI / 2, len: 84 },
    { cx: -(HL + 9), cz: 0, rot: -Math.PI / 2, len: 84 },
  ];
  const seatsPos = [];
  stands.forEach((s, si) => {
    const grp = new THREE.Group(); grp.position.set(s.cx, 0, s.cz); grp.rotation.y = s.rot;
    for (let r = 0; r < ROWS; r++) {
      const h = (r + 1) * 0.55;
      const m = new THREE.Mesh(new THREE.BoxGeometry(s.len, h, 0.9), r % 2 ? seat : concrete);
      m.position.set(0, h / 2, r * 0.9 + 0.45); m.receiveShadow = true; grp.add(m);
      for (let x = -s.len / 2 + 0.5; x < s.len / 2 - 0.4; x += 0.72) {
        if (Math.random() < 0.1) continue;
        const lx = x + rand(-0.08, 0.08), ly = h + 0.36, lz = r * 0.9 + 0.45;
        const c = Math.cos(s.rot), sn = Math.sin(s.rot);
        seatsPos.push([s.cx + lx * c + lz * sn, ly, s.cz - lx * sn + lz * c, si]);
      }
    }
    const back = new THREE.Mesh(new THREE.BoxGeometry(s.len, ROWS * 0.55 + 9, 0.6), concrete);
    back.position.set(0, (ROWS * 0.55 + 9) / 2, ROWS * 0.9 + 0.3); grp.add(back);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(s.len + 2, 0.4, ROWS * 0.9 + 6), roofMat);
    roof.position.set(0, ROWS * 0.55 + 9, ROWS * 0.9 / 2 - 2); grp.add(roof);
    // tira de luces bajo el tejado
    const strip = new THREE.Mesh(new THREE.BoxGeometry(s.len, 0.25, 0.25), new THREE.MeshBasicMaterial({ color: 0xeaf2ff }));
    strip.position.set(0, ROWS * 0.55 + 8.7, -4.8); grp.add(strip);
    scene.add(grp);
  });
  const bodyG = new THREE.CylinderGeometry(0.15, 0.21, 0.56, 7); bodyG.translate(0, -0.08, 0);
  const headG = new THREE.SphereGeometry(0.1, 8, 6); headG.translate(0, 0.32, 0);
  crowdMesh = new THREE.InstancedMesh(bodyG, new THREE.MeshLambertMaterial(), seatsPos.length);
  crowdHeads = new THREE.InstancedMesh(headG, new THREE.MeshLambertMaterial(), seatsPos.length);
  const m = new THREE.Matrix4(), col = new THREE.Color();
  seatsPos.forEach((p, i) => {
    m.makeTranslation(p[0], p[1], p[2]); crowdMesh.setMatrixAt(i, m); crowdHeads.setMatrixAt(i, m); crowdBase.push(p);
    col.set(SKINS_C[(Math.random() * SKINS_C.length) | 0]); crowdHeads.setColorAt(i, col);
  });
  [crowdMesh, crowdHeads].forEach(cm => { cm.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(cm); });
  setCrowdColors('#ffffff', '#3355ff');

  // Vallas publicitarias LED
  const [c, x] = mkCanvas(1024, 64);
  const msgs = ['FÚTBOL 3D', '⚽', 'JUEGA LIMPIO', '⚽', 'LIGA 3D'];
  const grd = x.createLinearGradient(0, 0, 1024, 0); grd.addColorStop(0, '#0e7490'); grd.addColorStop(1, '#4d7c0f');
  x.fillStyle = grd; x.fillRect(0, 0, 1024, 64);
  x.fillStyle = '#fff'; x.font = 'italic 900 40px system-ui, sans-serif'; x.textBaseline = 'middle';
  let ax = 14; msgs.forEach(t => { x.fillText(t, ax, 34); ax += x.measureText(t).width + 40; });
  const adTex = canvasTex(c); adTex.wrapS = THREE.RepeatWrapping;
  const adBoard = (len, px, pz, ry) => {
    const t = adTex.clone(); t.needsUpdate = true; t.repeat.set(len / 30, 1);
    const mat = new THREE.MeshStandardMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.55 });
    const b = new THREE.Mesh(new THREE.BoxGeometry(len, 0.9, 0.12), mat);
    b.position.set(px, 0.45, pz); b.rotation.y = ry; b.castShadow = true; scene.add(b);
  };
  adBoard(110, 0, -(HW + 3.2), 0); adBoard(110, 0, HW + 3.2, Math.PI);
  adBoard(26, HL + 4.5, 15, -Math.PI / 2); adBoard(26, HL + 4.5, -15, -Math.PI / 2);
  adBoard(26, -(HL + 4.5), 15, Math.PI / 2); adBoard(26, -(HL + 4.5), -15, Math.PI / 2);

  // Torres de focos
  const [gc, gx] = mkCanvas(128, 128);
  const rg = gx.createRadialGradient(64, 64, 0, 64, 64, 64);
  rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(0.2, 'rgba(220,235,255,0.8)'); rg.addColorStop(1, 'rgba(180,200,255,0)');
  gx.fillStyle = rg; gx.fillRect(0, 0, 128, 128);
  const glowTex = canvasTex(gc);
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x8a93a6, metalness: 0.6, roughness: 0.4 });
  [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([sx, sz]) => {
    const px = sx * (HL + 22), pz = sz * (HW + 26);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.9, 44, 10), poleMat); pole.position.set(px, 22, pz); scene.add(pole);
    const head = new THREE.Mesh(new THREE.BoxGeometry(9, 5, 0.8), new THREE.MeshBasicMaterial({ color: 0xf3f7ff }));
    head.position.set(px, 45, pz); head.lookAt(0, 0, 0); scene.add(head);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false }));
    glow.scale.set(30, 30, 1); glow.position.set(px * 0.985, 45, pz * 0.985); scene.add(glow); glows.push(glow);
  });
})();

function setCrowdColors(a, b) {
  const col = new THREE.Color();
  const neutrals = ['#222831', '#e5e7eb', '#475569', '#1e3a8a', '#7f1d1d', '#334155', '#f5f5f4', '#0f172a'];
  crowdSect = [];
  for (let i = 0; i < crowdBase.length; i++) {
    const r = Math.random();
    const homeSide = crowdBase[i][3] !== 3; // la grada de un fondo es para el visitante
    let h = r < 0.55 ? (homeSide ? a : b) : r < 0.68 ? (homeSide ? b : a) : neutrals[(Math.random() * neutrals.length) | 0];
    col.set(h).multiplyScalar(rand(0.75, 1.05));
    crowdMesh.setColorAt(i, col);
  }
  crowdMesh.instanceColor.needsUpdate = true;
}
let crowdJump = 0;
const _m4 = new THREE.Matrix4();
function animateCrowd(dt, t) {
  if (crowdJump <= 0) return;
  crowdJump -= dt;
  const amp = clamp(crowdJump, 0, 1) * 0.45;
  for (let i = 0; i < crowdBase.length; i++) {
    const p = crowdBase[i];
    const y = p[1] + Math.max(0, Math.sin(t * 9 + i * 0.37)) * amp * (crowdJump <= 0 ? 0 : 1);
    _m4.makeTranslation(p[0], y, p[2]); crowdMesh.setMatrixAt(i, _m4); crowdHeads.setMatrixAt(i, _m4);
  }
  crowdMesh.instanceMatrix.needsUpdate = true; crowdHeads.instanceMatrix.needsUpdate = true;
}

// ---------- Balón ----------
function makeBallTexture() {
  const W = 1024, H = 512, [c, x] = mkCanvas(W, H);
  x.fillStyle = '#fbfbfb'; x.fillRect(0, 0, W, H);
  // paneles curvos estilo balón moderno
  for (let k = 0; k < 4; k++) {
    const ox = k * W / 4;
    x.fillStyle = k % 2 ? '#0e7490' : '#1e293b';
    x.beginPath(); x.moveTo(ox + 30, 120); x.bezierCurveTo(ox + 120, 60, ox + 200, 190, ox + 250, 140);
    x.bezierCurveTo(ox + 230, 220, ox + 110, 160, ox + 40, 210); x.closePath(); x.fill();
    x.fillStyle = '#facc15';
    x.beginPath(); x.moveTo(ox + 20, 330); x.bezierCurveTo(ox + 100, 280, ox + 180, 400, ox + 245, 350);
    x.bezierCurveTo(ox + 210, 410, ox + 120, 380, ox + 30, 380); x.closePath(); x.fill();
  }
  x.strokeStyle = 'rgba(0,0,0,0.25)'; x.lineWidth = 3;
  for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(i * W / 8, 0); x.bezierCurveTo(i * W / 8 + 60, H / 3, i * W / 8 - 60, H * 2 / 3, i * W / 8, H); x.stroke(); }
  x.beginPath(); x.moveTo(0, H / 2); x.lineTo(W, H / 2); x.stroke();
  return canvasTex(c);
}
const ballMesh = new THREE.Mesh(new THREE.SphereGeometry(BR, 32, 24), new THREE.MeshStandardMaterial({ map: makeBallTexture(), roughness: 0.32, envMapIntensity: 1.2 }));
ballMesh.castShadow = true; scene.add(ballMesh);

// ---------- Indicador de jugador controlado ----------
const ring = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.78, 36), new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.9, depthWrite: false }));
ring.rotation.x = -Math.PI / 2; ring.renderOrder = 2; scene.add(ring); ring.visible = false;
const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.4, 3), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
arrow.rotation.x = Math.PI; scene.add(arrow); arrow.visible = false;
const [lc, lx] = mkCanvas(512, 96);
const labelTex = canvasTex(lc);
const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: labelTex, depthTest: false, transparent: true }));
label.scale.set(4.2, 0.79, 1); label.renderOrder = 10; scene.add(label); label.visible = false;
function setLabel(txt) {
  lx.clearRect(0, 0, 512, 96);
  lx.font = '800 50px system-ui, sans-serif'; const w = Math.min(500, lx.measureText(txt).width + 44);
  lx.fillStyle = 'rgba(8,14,30,0.78)'; lx.beginPath(); lx.roundRect ? lx.roundRect(256 - w / 2, 10, w, 76, 18) : lx.rect(256 - w / 2, 10, w, 76); lx.fill();
  lx.fillStyle = '#fff'; lx.textAlign = 'center'; lx.textBaseline = 'middle'; lx.fillText(txt, 256, 50);
  labelTex.needsUpdate = true;
}

// =====================================================================
//  JUGADORES (modelo 3D articulado)
// =====================================================================
const SKINS = ['#f3cfb3', '#e6b28f', '#d09a72', '#b07a52', '#8a5a3a', '#6a4028', '#4e2e1c', '#f7dcc6'];
const HAIRS = ['#16100a', '#2a1a0e', '#4a2f1a', '#0b0b0b', '#8a6a3a', '#c9a35a', '#3a2a1f', '#6b3d1f'];
function lathe(pts, seg = 24, zs = 1) {
  const g = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
  g.scale(1, 1, zs); g.computeVertexNormals(); return g;
}
const geo = {
  // torso con forma: cintura estrecha, pecho y hombros anchos
  torso: lathe([[0.001, -0.01], [0.15, 0], [0.155, 0.08], [0.168, 0.2], [0.19, 0.33], [0.205, 0.44], [0.2, 0.52], [0.17, 0.58], [0.11, 0.625], [0.07, 0.64]], 28, 0.66),
  shorts: lathe([[0.168, 0], [0.175, 0.1], [0.172, 0.2], [0.158, 0.25]], 24, 0.72),
  shortLeg: new THREE.CylinderGeometry(0.1, 0.11, 0.17, 14, 1, true),
  thigh: lathe([[0.062, -0.44], [0.074, -0.36], [0.088, -0.2], [0.092, -0.06], [0.085, 0]], 14, 1),
  knee: new THREE.SphereGeometry(0.068, 12, 10),
  shin: lathe([[0.046, -0.4], [0.05, -0.3], [0.068, -0.14], [0.066, -0.04], [0.06, 0]], 14, 1),
  boot: new THREE.CapsuleGeometry(0.05, 0.15, 4, 10),
  sleeve: new THREE.CylinderGeometry(0.064, 0.058, 0.2, 14, 1, true),
  upper: lathe([[0.045, -0.29], [0.054, -0.2], [0.06, -0.08], [0.058, 0]], 12, 1),
  fore: lathe([[0.036, -0.26], [0.04, -0.2], [0.05, -0.06], [0.046, 0]], 12, 1),
  hand: new THREE.SphereGeometry(0.048, 10, 8),
  joint: new THREE.SphereGeometry(0.05, 10, 8),
  neck: new THREE.CylinderGeometry(0.052, 0.062, 0.12, 12),
  head: new THREE.SphereGeometry(0.112, 28, 22),
  jaw: new THREE.SphereGeometry(0.09, 20, 14, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55),
  hairCap: new THREE.SphereGeometry(0.118, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.46),
  hairBack: new THREE.SphereGeometry(0.117, 24, 14, Math.PI, Math.PI, 0.2, Math.PI * 0.55),
  curl: new THREE.SphereGeometry(0.045, 8, 6),
  eye: new THREE.SphereGeometry(0.014, 10, 8),
  pupil: new THREE.SphereGeometry(0.0085, 8, 6),
  brow: new THREE.BoxGeometry(0.046, 0.011, 0.014),
  nose: new THREE.ConeGeometry(0.019, 0.05, 4),
  noseS: new THREE.SphereGeometry(0.03, 12, 10),
  chin: new THREE.SphereGeometry(0.06, 14, 10),
  ear: new THREE.SphereGeometry(0.026, 8, 6),
  mouth: new THREE.BoxGeometry(0.04, 0.008, 0.01),
  beard: new THREE.SphereGeometry(0.104, 20, 12, Math.PI * 0.1, Math.PI * 0.8, Math.PI * 0.52, Math.PI * 0.3),
};
geo.boot.rotateX(Math.PI / 2); geo.boot.scale(1.05, 0.75, 1);
geo.nose.rotateX(Math.PI / 2);
const matCache = {};
const stdMat = (col, rough = 0.7) => { const k = col + rough; return matCache[k] || (matCache[k] = new THREE.MeshStandardMaterial({ color: col, roughness: rough })); };
const skinMat = col => { const k = 'skin' + col; return matCache[k] || (matCache[k] = new THREE.MeshStandardMaterial({ color: col, roughness: 0.55, metalness: 0 })); };

function drawPattern(x, kit, w, h, wrap) {
  x.fillStyle = kit.p; x.fillRect(0, 0, w, h);
  x.fillStyle = kit.s;
  if (kit.pattern === 'stripes') { const n = wrap ? 9 : 5; for (let i = 0; i < n; i++) x.fillRect((i + 0.25) * w / n, 0, w / n / 2, h); }
  else if (kit.pattern === 'halves') { if (wrap) { x.fillRect(0, 0, w * 0.25, h); x.fillRect(w * 0.75, 0, w * 0.25, h); } else x.fillRect(w / 2, 0, w / 2, h); }
  else if (kit.pattern === 'hoops') { for (let i = 1; i < 9; i += 2) x.fillRect(0, i * h / 9, w, h / 9); }
  else if (kit.pattern === 'band') x.fillRect(0, h * 0.3, w, h * 0.22); // franja horizontal (Boca)
  else if (kit.pattern === 'sash') { // banda diagonal (River)
    x.save(); x.strokeStyle = kit.s; x.lineWidth = wrap ? w * 0.075 : w * 0.22; x.lineCap = 'butt';
    const seg = (a, b) => { x.beginPath(); x.moveTo(a, -10); x.lineTo(b, h + 10); x.stroke(); };
    if (wrap) { seg(w * 0.88, w * 1.12); seg(-w * 0.12, w * 0.12); } else seg(w * 0.2, w * 0.8);
    x.restore();
  }
  else if (wrap) { x.fillRect(w * 0.245, 0, w * 0.012, h); x.fillRect(w * 0.743, 0, w * 0.012, h); } // franjas laterales
}
function fabric(x, w, h) {
  // sombreado y pliegues de la tela
  const g = x.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, 'rgba(255,255,255,0.08)'); g.addColorStop(0.6, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.22)');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  x.globalAlpha = 0.06;
  for (let i = 0; i < 26; i++) {
    x.strokeStyle = i % 2 ? '#000' : '#fff'; x.lineWidth = rand(2, 6);
    const sx = rand(0, w), sy = rand(h * 0.3, h);
    x.beginPath(); x.moveTo(sx, sy); x.quadraticCurveTo(sx + rand(-30, 30), sy - rand(20, 60), sx + rand(-40, 40), sy - rand(40, 110)); x.stroke();
  }
  x.globalAlpha = 1;
  const img = x.getImageData(0, 0, w, h), d = img.data;
  for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - 0.5) * 10; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  x.putImageData(img, 0, 0);
}
// Textura que envuelve el torso: u=0 frente, u=0.5 espalda
function shirtWrapTexture(kit, num, name) {
  const W = 512, H = 256, [c, x] = mkCanvas(W, H);
  drawPattern(x, kit, W, H, true);
  fabric(x, W, H);
  // cuello
  x.fillStyle = kit.s; x.fillRect(0, 0, W, 9);
  const dark = lum(kit.p) > 0.62 && kit.pattern !== 'stripes';
  const ink = dark ? '#151515' : '#ffffff', edge = dark ? 'rgba(255,255,255,.5)' : 'rgba(0,0,0,.55)';
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
  const txt = (t, px, py, font, lw) => { x.font = font; x.lineWidth = lw; x.strokeStyle = edge; x.strokeText(t, px, py); x.fillStyle = ink; x.fillText(t, px, py); };
  // espalda: nombre y dorsal
  txt(name.toUpperCase().slice(0, 13), W * 0.5, 42, '800 21px system-ui, sans-serif', 4);
  txt(String(num), W * 0.5, 130, '900 104px system-ui, sans-serif', 7);
  // frente: dorsal pequeño centrado y escudo genérico en el pecho
  txt(String(num), 0, 150, '900 40px system-ui, sans-serif', 4); txt(String(num), W, 150, '900 40px system-ui, sans-serif', 4);
  x.fillStyle = kit.s; x.strokeStyle = ink; x.lineWidth = 2;
  x.beginPath(); const cx = W * 0.92, cy = 70; x.moveTo(cx - 11, cy - 13); x.lineTo(cx + 11, cy - 13); x.lineTo(cx + 11, cy + 2); x.quadraticCurveTo(cx, cy + 17, cx - 11, cy + 2); x.closePath(); x.fill(); x.stroke();
  return canvasTex(c);
}
function plainKitTexture(kit) {
  const [c, x] = mkCanvas(128, 64); drawPattern(x, kit, 128, 64, false); fabric(x, 128, 64); return canvasTex(c);
}

// ---------- Texturas realistas: cara, pelo, tejido, medias ----------
function shadeHex(hex, f) { const [r, g, b] = hexRGB(hex); const c = v => clamp(Math.round(v * f), 0, 255); return `rgb(${c(r)},${c(g)},${c(b)})`; }
function mixHex(a, b, t) { const A = hexRGB(a), B = hexRGB(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`; }
const EYES = ['#4a2f1c', '#2b1a10', '#3b2a1a', '#5a7a3a', '#3d6e9e', '#1e130b'];
// La textura cubre la mitad delantera de la cabeza (repeat.x = 2)
function faceTexture(skinHex, hairHex, eyeHex, beard) {
  const S = settings.quality === 'medium' ? 256 : 512, [c, x] = mkCanvas(S, S);
  const X = f => f * S, Y = f => f * S;
  x.fillStyle = skinHex; x.fillRect(0, 0, S, S);
  // volumen: sombras suaves en sienes y bajo los pómulos
  const rg = (cx, cy, r, col) => { const g = x.createRadialGradient(X(cx), Y(cy), 0, X(cx), Y(cy), X(r)); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, S, S); };
  rg(0.36, 0.56, 0.09, 'rgba(200,80,70,0.13)'); rg(0.64, 0.56, 0.09, 'rgba(200,80,70,0.13)'); // mejillas
  rg(0.5, 0.5, 0.05, 'rgba(255,255,255,0.10)'); // brillo nariz
  rg(0.39, 0.47, 0.05, 'rgba(60,30,20,0.14)'); rg(0.61, 0.47, 0.05, 'rgba(60,30,20,0.14)'); // ojeras
  // tabique
  x.strokeStyle = 'rgba(60,30,20,0.16)'; x.lineWidth = X(0.012);
  [-1, 1].forEach(s => { x.beginPath(); x.moveTo(X(0.5 + s * 0.022), Y(0.43)); x.quadraticCurveTo(X(0.5 + s * 0.03), Y(0.5), X(0.5 + s * 0.035), Y(0.545)); x.stroke(); });
  // barba / sombra de afeitado: sigue la mandíbula (de patilla a patilla, bajo la boca) + bigote
  if (beard) {
    x.save();
    const g = x.createLinearGradient(0, Y(0.5), 0, Y(0.62));
    const col = beard === 2 ? shadeHex(hairHex, 0.85) : mixHex(skinHex, hairHex, 0.35);
    x.globalAlpha = beard === 2 ? 0.85 : 0.45;
    // máscara de la barba
    x.beginPath();
    x.moveTo(X(0.27), Y(0.48));
    x.quadraticCurveTo(X(0.29), Y(0.62), X(0.4), Y(0.6));
    x.quadraticCurveTo(X(0.5), Y(0.585), X(0.6), Y(0.6));
    x.quadraticCurveTo(X(0.71), Y(0.62), X(0.73), Y(0.48));
    x.lineTo(X(0.78), Y(0.42)); x.lineTo(X(0.78), Y(1)); x.lineTo(X(0.22), Y(1)); x.lineTo(X(0.22), Y(0.42)); x.closePath();
    x.clip();
    x.fillStyle = col; x.fillRect(0, 0, S, S);
    // textura de pelo
    for (let i = 0; i < S * 5; i++) { x.fillStyle = Math.random() < 0.5 ? shadeHex(hairHex, 0.6) : mixHex(skinHex, hairHex, 0.5); x.globalAlpha = 0.3; x.fillRect(Math.random() * S, Y(0.4) + Math.random() * Y(0.6), X(0.004), Y(0.009)); }
    x.restore();
    if (beard === 2) { // bigote
      x.save(); x.globalAlpha = 0.8; x.fillStyle = shadeHex(hairHex, 0.85);
      x.beginPath(); x.ellipse(X(0.5), Y(0.607), X(0.06), Y(0.011), 0, 0, Math.PI * 2); x.fill(); x.restore();
    }
  }
  // labios
  const lip = mixHex(skinHex, '#9a3f3a', 0.45);
  x.fillStyle = lip;
  x.beginPath(); x.ellipse(X(0.5), Y(0.627), X(0.05), Y(0.013), 0, 0, Math.PI * 2); x.fill();
  x.strokeStyle = shadeHex(skinHex, 0.45); x.lineWidth = X(0.005);
  x.beginPath(); x.moveTo(X(0.452), Y(0.625)); x.quadraticCurveTo(X(0.5), Y(0.632), X(0.548), Y(0.625)); x.stroke();
  // ojos
  [-1, 1].forEach(s => {
    const cx = X(0.5 + s * 0.112), cy = Y(0.452), w = X(0.045), hgt = Y(0.017);
    x.fillStyle = 'rgba(40,20,10,0.22)'; x.beginPath(); x.ellipse(cx, cy - hgt * 1.2, w * 1.1, hgt * 1.5, 0, Math.PI, 0); x.fill(); // párpado
    x.fillStyle = '#efe9e0'; x.beginPath(); x.ellipse(cx, cy, w, hgt, 0, 0, Math.PI * 2); x.fill();
    x.save(); x.beginPath(); x.ellipse(cx, cy, w, hgt, 0, 0, Math.PI * 2); x.clip();
    x.fillStyle = eyeHex; x.beginPath(); x.arc(cx, cy, hgt * 1.05, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#080808'; x.beginPath(); x.arc(cx, cy, hgt * 0.5, 0, Math.PI * 2); x.fill();
    x.fillStyle = 'rgba(255,255,255,0.9)'; x.beginPath(); x.arc(cx + hgt * 0.35, cy - hgt * 0.35, hgt * 0.25, 0, Math.PI * 2); x.fill();
    x.restore();
    x.strokeStyle = '#1a0f08'; x.lineWidth = X(0.008);
    x.beginPath(); x.ellipse(cx, cy, w, hgt, 0, Math.PI * 1.05, Math.PI * 1.95); x.stroke(); // pestañas
    // cejas
    x.strokeStyle = shadeHex(hairHex, 0.9); x.lineWidth = X(0.016); x.lineCap = 'round';
    x.beginPath(); x.moveTo(X(0.5 + s * 0.065), Y(0.385)); x.quadraticCurveTo(X(0.5 + s * 0.11), Y(0.36), X(0.5 + s * 0.16), Y(0.378)); x.stroke();
  });
  const t = canvasTex(c); t.repeat.set(2, 1); t.wrapS = THREE.ClampToEdgeWrapping; return t;
}
const hairTexCache = {};
function hairTexture(hex) {
  if (hairTexCache[hex]) return hairTexCache[hex];
  const [c, x] = mkCanvas(256, 256);
  x.fillStyle = hex; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2600; i++) {
    x.strokeStyle = Math.random() < 0.5 ? shadeHex(hex, 0.6) : shadeHex(hex, 1.5); x.globalAlpha = rand(0.15, 0.45); x.lineWidth = rand(0.5, 1.5);
    const px = Math.random() * 256, py = Math.random() * 256;
    x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + rand(-4, 4), py + 8, px + rand(-6, 6), py + rand(14, 26)); x.stroke();
  }
  x.globalAlpha = 1;
  return (hairTexCache[hex] = canvasTex(c));
}
const fabricBump = (() => {
  const [c, x] = mkCanvas(128, 128);
  x.fillStyle = '#808080'; x.fillRect(0, 0, 128, 128);
  for (let yy = 0; yy < 128; yy += 4) for (let xx = (yy / 4) % 2 * 2; xx < 128; xx += 4) { x.fillStyle = '#b0b0b0'; x.fillRect(xx, yy, 2, 2); }
  const t = canvasTex(c, false); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(14, 7); return t;
})();
const kitTexCache = {};
function sockTexture(kit) {
  const k = 'sock' + kit.socks + kit.s; if (kitTexCache[k]) return kitTexCache[k];
  const [c, x] = mkCanvas(64, 128);
  x.fillStyle = kit.socks; x.fillRect(0, 0, 64, 128);
  const band = colDist(kit.socks, kit.s) > 60 ? kit.s : kit.p;
  x.fillStyle = band; x.fillRect(0, 8, 64, 12); x.fillRect(0, 24, 64, 4);
  fabric(x, 64, 128);
  x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(0, 100, 64, 28); // zona de la bota
  return (kitTexCache[k] = canvasTex(c));
}
function shortsTexture(kit) {
  const k = 'shorts' + kit.shorts + kit.s + kit.p; if (kitTexCache[k]) return kitTexCache[k];
  const [c, x] = mkCanvas(256, 64);
  x.fillStyle = kit.shorts; x.fillRect(0, 0, 256, 64);
  const st = colDist(kit.shorts, kit.s) > 60 ? kit.s : kit.p;
  x.fillStyle = st; x.fillRect(256 * 0.24, 0, 8, 64); x.fillRect(256 * 0.74, 0, 8, 64);
  x.fillRect(0, 0, 256, 5);
  fabric(x, 256, 64);
  const t = canvasTex(c); t.wrapS = THREE.RepeatWrapping; return (kitTexCache[k] = t);
}
const blobTex = (() => {
  const [c, x] = mkCanvas(64, 64), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(0,0,0,0.6)'); g.addColorStop(0.5, 'rgba(0,0,0,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64); return canvasTex(c);
})();
const blobMat = new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
const blobGeo = new THREE.PlaneGeometry(1.25, 1.25).rotateX(-Math.PI / 2);
function clothMat(opts) {
  return settings.quality === 'medium'
    ? new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.72 }, opts))
    : new THREE.MeshPhysicalMaterial(Object.assign({ roughness: 0.68, sheen: 0.7, sheenRoughness: 0.45, sheenColor: new THREE.Color(0xffffff), bumpMap: fabricBump, bumpScale: 0.5 }, opts));
}

function buildPlayerMesh(kit, num, name, isGK) {
  const h = hash(name);
  const skin = skinMat(SKINS[h % SKINS.length]);
  const skinHex = SKINS[h % SKINS.length], hairHex = HAIRS[(h >>> 3) % HAIRS.length];
  const hair = (matCache['hair' + hairHex] = matCache['hair' + hairHex] || new THREE.MeshStandardMaterial({ map: hairTexture(hairHex), roughness: 0.6, metalness: 0.05 }));
  const beardKind = (h >>> 9) % 3 === 0 ? 2 : ((h >>> 13) % 2 ? 1 : 0);
  const faceMat = new THREE.MeshStandardMaterial({ map: faceTexture(skinHex, hairHex, EYES[(h >>> 15) % EYES.length], beardKind), roughness: 0.68 });
  const shirt = clothMat({ map: shirtWrapTexture(kit, num, name) });
  const plain = new THREE.MeshStandardMaterial({ map: plainKitTexture(kit), roughness: 0.72, side: THREE.DoubleSide });
  const sleeveMat = kit.pattern === 'sleeves' ? stdMat(kit.s) : new THREE.MeshStandardMaterial({ color: kit.pattern === 'stripes' ? kit.s : kit.p, roughness: 0.72, side: THREE.DoubleSide });
  const shortsMat = clothMat({ map: shortsTexture(kit), side: THREE.DoubleSide });
  const sockMat = new THREE.MeshStandardMaterial({ map: sockTexture(kit), roughness: 0.85 });
  const bootMat = new THREE.MeshStandardMaterial({ color: ['#111111', '#f5f5f5', '#e11d48', '#22d3ee', '#facc15', '#f97316'][(h >>> 7) % 6], roughness: 0.3, metalness: 0.2 });
  const dark = stdMat('#1a1a1a', 0.4), white = stdMat('#f4f4f4', 0.3);
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const add = (g, m, parent, x = 0, y = 0, z = 0, cast = true) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = cast; parent.add(o); return o; };
  const scale = 0.96 + ((h >>> 11) % 9) / 100; // estatura variable
  root.scale.setScalar(scale);

  // cadera / parte superior (pivota en la cintura para inclinarse)
  const upper = new THREE.Group(); upper.position.y = 0.96; body.add(upper);
  add(geo.torso, shirt, upper, 0, 0, 0);
  add(geo.shorts, shortsMat, body, 0, 0.78, 0);
  add(geo.neck, skin, upper, 0, 0.66, 0);
  // cabeza
  const head = new THREE.Group(); head.position.y = 0.7; upper.add(head);
  const hd = add(geo.head, faceMat, head, 0, 0.11, 0); hd.scale.set(0.9, 1.1, 1);
  [-1, 1].forEach(s => { add(geo.ear, skin, head, s * 0.1, 0.11, -0.005, false).scale.set(0.45, 1, 0.75); });
  add(geo.noseS, skin, head, 0, 0.1, 0.103, false).scale.set(0.55, 1.05, 0.75);
  // peinados
  const style = (h >>> 5) % 6;
  if (style !== 4) {
    const cap = add(geo.hairCap, hair, head, 0, 0.122, -0.008, false); cap.scale.set(0.93, style === 1 ? 1.02 : 1.08, 1.02);
    if (style !== 1) add(geo.hairBack, hair, head, 0, 0.1, -0.004, false).scale.set(0.93, 1.08, 1.03);
  }
  if (style === 2) for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; add(geo.curl, hair, head, Math.cos(a) * 0.075, 0.2 + Math.sin(i * 1.7) * 0.02, Math.sin(a) * 0.07 - 0.01, false); }
  if (style === 3) add(geo.curl, hair, head, 0, 0.19, -0.1, false).scale.set(1.1, 1.1, 1.1);
  if (style === 5) { const m = add(geo.brow, hair, head, 0, 0.235, -0.01, false); m.scale.set(1, 3, 13); }


  // piernas: cadera -> rodilla -> tobillo
  const hips = [], knees = [], shoulders = [], elbows = [];
  [-1, 1].forEach(s => {
    add(geo.shortLeg, shortsMat, body, s * 0.095, 0.73, 0);
    const hip = new THREE.Group(); hip.position.set(s * 0.095, 0.86, 0); body.add(hip);
    add(geo.thigh, skin, hip);
    const knee = new THREE.Group(); knee.position.y = -0.42; hip.add(knee);
    add(geo.knee, skin, knee, 0, 0, 0.005, false).scale.set(0.95, 1, 1);
    add(geo.shin, sockMat, knee);
    add(geo.boot, bootMat, knee, 0, -0.405, 0.05);
    hips.push(hip); knees.push(knee);
    // brazos: hombro -> codo -> mano
    const sh = new THREE.Group(); sh.position.set(s * 0.2, 0.53, 0); upper.add(sh);
    add(geo.joint, plain, sh, 0, 0, 0, false).scale.set(1.1, 0.9, 1);
    add(geo.sleeve, sleeveMat, sh, 0, -0.1, 0);
    add(geo.upper, isGK ? sleeveMat : skin, sh);
    const el = new THREE.Group(); el.position.y = -0.28; sh.add(el);
    add(geo.fore, isGK ? sleeveMat : skin, el);
    const hand = add(geo.hand, isGK ? stdMat('#e5e7eb', 0.5) : skin, el, 0, -0.29, 0.005);
    hand.scale.set(isGK ? 1.3 : 0.8, isGK ? 1.4 : 1.15, isGK ? 1 : 0.6);
    sh.rotation.z = s * 0.1;
    shoulders.push(sh); elbows.push(el);
  });
  scene.add(root);
  return { root, body, upper, head, hips, knees, shoulders, elbows, legs: hips, arms: shoulders };
}

// Pose de cada frame a partir del estado del jugador
function posePlayer(p, dt, t, celebrating) {
  const m = p.mesh, sp = Math.hypot(p.vel.x, p.vel.z);
  const amp = clamp(sp / 6.5, 0, 1), sprint = clamp((sp - 6) / 2, 0, 1);
  p.phase += sp * dt * 1.55 + (sp < 0.3 ? 0 : 0);
  const ph = p.phase;
  let y = 0;
  for (let i = 0; i < 2; i++) {
    const s = i === 0 ? Math.sin(ph) : Math.sin(ph + Math.PI);
    const c = i === 0 ? Math.cos(ph) : Math.cos(ph + Math.PI);
    m.hips[i].rotation.x = -s * amp * 0.85 - 0.04;
    m.knees[i].rotation.x = (0.08 + Math.max(0, c) * 1.25 * amp + 0.12 * amp);
    m.shoulders[i].rotation.x = s * amp * 0.75 + 0.05;
    m.elbows[i].rotation.x = -(0.25 + 1.05 * amp);
    m.hips[i].rotation.z = 0; m.shoulders[i].rotation.z = (i ? 1 : -1) * (0.1 + 0.04 * Math.sin(t * 1.8));
  }
  y = Math.abs(Math.sin(ph)) * 0.07 * amp - 0.02 * amp;
  m.upper.rotation.x = 0.08 + 0.1 * amp + 0.12 * sprint + (sp < 0.3 ? Math.sin(t * 2 + p.i) * 0.015 : 0);
  m.upper.rotation.y = Math.sin(ph) * 0.12 * amp;
  m.head.rotation.x = -m.upper.rotation.x * 0.7;
  // golpeo: armado y disparo de la pierna derecha
  if (p.kickT > 0) {
    p.kickT -= dt;
    const k = clamp(1 - p.kickT / 0.32, 0, 1);
    const hip = k < 0.35 ? 0.7 * (k / 0.35) : 0.7 - 2.1 * ((k - 0.35) / 0.65);
    const knee = k < 0.35 ? 1.4 * (k / 0.35) : Math.max(0, 1.4 - 3.5 * (k - 0.35));
    m.hips[1].rotation.x = hip; m.knees[1].rotation.x = knee;
    m.hips[0].rotation.x = -0.15; m.knees[0].rotation.x = 0.35;
    m.shoulders[0].rotation.z = -0.9; m.shoulders[1].rotation.z = 0.5; m.shoulders[0].rotation.x = -0.4;
    m.upper.rotation.x = -0.1 + k * 0.25;
  }
  m.body.rotation.z = 0;
  // portero: estirada
  if (p.isGK) {
    const lat = p.vel.x * Math.cos(p.facing) - p.vel.z * Math.sin(p.facing);
    const dive = clamp((Math.abs(lat) - 3.2) / 2.5, 0, 1);
    m.body.rotation.z = -Math.sign(lat) * dive * 1.25;
    y += dive * 0.35;
    if (dive > 0.1) { m.shoulders[0].rotation.z = -2.6 * dive; m.shoulders[1].rotation.z = 2.6 * dive; m.elbows[0].rotation.x = m.elbows[1].rotation.x = -0.1; }
    else if (sp < 1.5 && !p.kickT) { m.shoulders[0].rotation.z = -0.45; m.shoulders[1].rotation.z = 0.45; m.knees[0].rotation.x = m.knees[1].rotation.x = 0.35; m.hips[0].rotation.x = m.hips[1].rotation.x = -0.25; m.upper.rotation.x = 0.3; y -= 0.06; }
  }
  if (celebrating) {
    y = Math.max(0, Math.sin(t * 7 + p.i)) * 0.45;
    m.shoulders[0].rotation.x = m.shoulders[1].rotation.x = -2.8; m.elbows[0].rotation.x = m.elbows[1].rotation.x = -0.2;
    m.shoulders[0].rotation.z = -0.4; m.shoulders[1].rotation.z = 0.4; m.upper.rotation.x = -0.15;
  }
  if (p.stun > 0.3 && !p.isGK) { m.upper.rotation.x = 0.45; }
  if (p.burstT > 0) { m.body.rotation.z = (p.skillSide || 1) * 0.35 * Math.sin(p.burstT / 0.36 * Math.PI); m.shoulders[0].rotation.z = -0.9; m.shoulders[1].rotation.z = 0.9; }
  return y;
}

// ---------- Repeticiones ----------
const REC_LEN = 420; // ~7 s a 60 fps
const REC_SIZE = 22 * 16 + 7;
const rec = { buf: [], head: 0 };
function poseVals(p, out, o) {
  const m = p.mesh;
  out[o++] = m.root.position.x; out[o++] = m.root.position.y; out[o++] = m.root.position.z; out[o++] = m.root.rotation.y;
  out[o++] = m.body.rotation.z; out[o++] = m.upper.rotation.x; out[o++] = m.upper.rotation.y;
  for (let i = 0; i < 2; i++) { out[o++] = m.hips[i].rotation.x; out[o++] = m.knees[i].rotation.x; out[o++] = m.shoulders[i].rotation.x; out[o++] = m.shoulders[i].rotation.z; }
  out[o++] = m.elbows[0].rotation.x;
  return o;
}
function applyVals(p, a, o) {
  const m = p.mesh;
  m.root.position.set(a[o], a[o + 1], a[o + 2]); m.root.rotation.y = a[o + 3]; p.blob.position.set(a[o], 0.015, a[o + 2]);
  m.body.rotation.z = a[o + 4]; m.upper.rotation.x = a[o + 5]; m.upper.rotation.y = a[o + 6]; o += 7;
  for (let i = 0; i < 2; i++) { m.hips[i].rotation.x = a[o++]; m.knees[i].rotation.x = a[o++]; m.shoulders[i].rotation.x = a[o++]; m.shoulders[i].rotation.z = a[o++]; }
  m.elbows[0].rotation.x = m.elbows[1].rotation.x = a[o++];
  return o;
}
function recordFrame() {
  let f = rec.buf[rec.head];
  if (!f) f = rec.buf[rec.head] = new Float32Array(REC_SIZE);
  let o = 0;
  M.teams.forEach(T => T.players.forEach(p => { o = poseVals(p, f, o); }));
  f[o++] = ballMesh.position.x; f[o++] = ballMesh.position.y; f[o++] = ballMesh.position.z;
  f[o++] = ballMesh.quaternion.x; f[o++] = ballMesh.quaternion.y; f[o++] = ballMesh.quaternion.z; f[o++] = ballMesh.quaternion.w;
  rec.head = (rec.head + 1) % REC_LEN; rec.total = (rec.total || 0) + 1;
}
function applyFrame(idx) {
  const f = rec.buf[idx % REC_LEN]; if (!f) return;
  let o = 0;
  M.teams.forEach(T => T.players.forEach(p => { o = applyVals(p, f, o); }));
  ballMesh.position.set(f[o], f[o + 1], f[o + 2]); ballMesh.quaternion.set(f[o + 3], f[o + 4], f[o + 5], f[o + 6]);
}

// =====================================================================
//  ESTADO DEL PARTIDO
// =====================================================================
let M = null;          // partido actual
const DEBUG = { autoUser: false };
let paused = false;
const ball = { pos: new V3(0, BR, 0), vel: new V3(), owner: null, lastTouch: 0, lastKicker: null, ignore: null, ignoreT: 0, protectT: 0, shot: false, shotTeam: -1, tried: new Set() };
const dirOf = t => (t === 0 ? 1 : -1);
const DIFF_SPEED = [0.9, 1.0, 1.05], DIFF_STEAL = [0.4, 0.7, 1.05], DIFF_THINK = [1.5, 1.0, 0.7], DIFF_GK = [-0.15, 0, 0.08];

const GK_COLORS = ['#22c55e', '#f97316', '#a855f7', '#facc15', '#ec4899', '#111827', '#14b8a6'];
function gkKit(avoid) {
  let best = GK_COLORS[0], bd = -1;
  GK_COLORS.forEach(c => { const d = Math.min(...avoid.map(a => colDist(a, c))); if (d > bd) { bd = d; best = c; } });
  return { p: best, s: '#111111', pattern: 'solid', shorts: best, socks: best };
}

function makeTeam(data, idx, kit) {
  const T = { data, idx, kit, score: 0, players: [] };
  data.players.forEach(([num, name], i) => {
    const isGK = i === 0;
    const r = clamp(data.rating + (i >= 8 ? 2 : 0) + ((hash(name) % 7) - 3), 60, 95);
    let spd = 7.3 + (r - 80) * 0.06;
    if ([1, 4, 8, 10].includes(i)) spd += 0.35; if ([2, 3].includes(i)) spd -= 0.35; if (isGK) spd = 6.2;
    if (idx === 1) spd *= DIFF_SPEED[settings.difficulty];
    spd *= 1.12;
    const p = { team: idx, i, num, name, isGK, role: POSITIONS[i], rating: r, maxSpeed: spd,
      pos: new V3(), vel: new V3(), desired: new V3(), facing: idx === 0 ? Math.PI / 2 : -Math.PI / 2,
      phase: Math.random() * 6, kickT: 0, stun: 0, tackleCD: 0, decisionT: 0, holdT: 0, burstT: 0, burstV: new V3(), skillCD: 0,
      mesh: buildPlayerMesh(isGK ? kit.gk : kit, num, name, isGK) };
    p.blob = new THREE.Mesh(blobGeo, blobMat); p.blob.renderOrder = 1; scene.add(p.blob);
    T.players.push(p);
  });
  return T;
}

function disposeMatch() {
  if (!M) return;
  M.teams.forEach(T => T.players.forEach(p => {
    scene.remove(p.mesh.root); scene.remove(p.blob);
    p.mesh.root.traverse(o => { if (o.material) [].concat(o.material).forEach(m => { if (m.map) m.map.dispose(); if (!Object.values(matCache).includes(m)) m.dispose(); }); });
  }));
  M = null;
  Sfx.setRain(0);
}

function startMatch(userId, rivalId, opts = {}) {
  disposeMatch();
  Sfx.init();
  const ud = ALL[userId], rd = ALL[rivalId];
  const kitU = Object.assign({}, ud.kit);
  let kitR = Object.assign({}, rd.kit);
  if (colDist(kitU.p, kitR.p) < 140 || (kitR.pattern === 'stripes' && colDist(kitU.p, kitR.s) < 90 && colDist(kitU.s, kitR.p) < 140)) {
    const alt = lum(kitU.p) > 0.5 ? '#1f2937' : '#f3f4f6';
    kitR = { p: alt, s: rd.kit.p, pattern: 'solid', shorts: alt, socks: alt };
    if (colDist(kitU.p, alt) < 140) kitR = { p: '#facc15', s: '#111', pattern: 'solid', shorts: '#111', socks: '#facc15' };
  }
  kitU.gk = gkKit([kitU.p, kitR.p]); kitR.gk = gkKit([kitU.p, kitR.p, kitU.gk.p]);
  M = {
    teams: [makeTeam(ud, 0, kitU), makeTeam(rd, 1, kitR)],
    homeIdx: opts.userHome === false ? 1 : 0,
    career: !!opts.career, time: 0, half: 1, state: 'kickoff', stateT: 0,
    controlled: null, passTarget: null, passT: 0, scorers: [], restart: null, cornerFor: -1, cornerT: 0,
    length: settings.duration * 60,
  };
  rec.head = 0; rec.total = 0;
  setCrowdColors(M.teams[M.homeIdx].kit.p, M.teams[1 - M.homeIdx].kit.p);
  const H = M.teams[M.homeIdx], A = M.teams[1 - M.homeIdx];
  $('#hName').textContent = H.data.short; $('#aName').textContent = A.data.short;
  $('#hDot').style.background = H.kit.p; $('#aDot').style.background = A.kit.p;
  showScreen(null); $('#hud').classList.remove('hidden');
  if (isTouch) $('#touch').classList.remove('hidden');
  paused = false;
  M.firstKick = Math.random() < 0.5 ? 0 : 1;
  setupKickoff(M.firstKick);
  Sfx.setCrowd(0.28, 1);
  applyAmbience(settings.ambience);
  camTarget.set(0, 0, 0);
}

function formationWorld(p, x, z) { const d = dirOf(p.team); return new V3(x * d, 0, z * d); }

function setupKickoff(team) {
  M.state = 'kickoff'; M.stateT = 0; M.passTarget = null; M.restart = null; M.cornerFor = -1;
  M.teams.forEach(T => T.players.forEach(p => {
    const f = FORMATION_433[p.i];
    let x = Math.min(f.x, -1.2), z = f.z;
    if (T.idx !== team && Math.hypot(x, z) < 10) { const k = 10 / Math.max(0.1, Math.hypot(x, z)); x *= k; z *= k; x = Math.min(x, -1.2); }
    if (T.idx === team && p.i === 9) { x = -0.35; z = 0; }
    if (T.idx === team && p.i === 7) { x = -1.5; z = -6; }
    p.pos.copy(formationWorld(p, x, z)); p.vel.set(0, 0, 0); p.desired.set(0, 0, 0); p.stun = 0;
    p.facing = T.idx === 0 ? Math.PI / 2 : -Math.PI / 2;
  }));
  ball.pos.set(0, BR, 0); ball.vel.set(0, 0, 0);
  const st = M.teams[team].players[9];
  giveBall(st, true); ball.protectT = 99; st.decisionT = 1.6;
  if (team === 0) setControlled(st); else setControlled(nearestUser(ball.pos, true));
}

// =====================================================================
//  ACCIONES CON EL BALÓN
// =====================================================================
function setControlled(p) {
  if (!p || M.controlled === p) return;
  M.controlled = p;
  setLabel(p.name);
  $('#pNm').textContent = `${p.num} · ${p.name}`; $('#pPos').textContent = p.role;
}
function nearestUser(pt, excludeGK = true, exclude = null) {
  let best = null, bd = 1e9;
  M.teams[0].players.forEach(p => { if ((excludeGK && p.isGK) || p === exclude) return; const d = d2(p.pos, pt); if (d < bd) { bd = d; best = p; } });
  return best;
}
function giveBall(p, silent) {
  const prev = ball.owner;
  if (prev && prev !== p) prev.stun = 0.45;
  ball.owner = p; ball.lastTouch = p.team; ball.shot = false; ball.protectT = 0.55;
  ball.vel.set(0, 0, 0); M.passTarget = null;
  p.decisionT = rand(0.25, 0.5) * (p.team === 1 ? DIFF_THINK[settings.difficulty] : 1);
  if (p.isGK) p.holdT = 1.1;
  if (p.team === 0 && !p.isGK && !DEBUG.autoUser) setControlled(p);
}
function kickBall(p, v, power = 0.5) {
  ball.owner = null; ball.vel.copy(v); ball.pos.y = Math.max(ball.pos.y, BR);
  ball.ignore = p; ball.ignoreT = 0.28; ball.lastTouch = p.team; ball.lastKicker = p;
  ball.protectT = 0; ball.shot = false; ball.tried.clear(); ball.spinZ = 0; ball.spinT = 0; ball.slowDone = false;
  M.restartWas = M.restart;
  p.kickT = 0.32; M.restart = null;
  Sfx.kick(power);
  spawnTurf(ball.pos.x, ball.pos.z, power);
  if (power > 0.8) FX.shake = Math.max(FX.shake, 0.3);
}
function kickToPoint(p, tgt, lob) {
  const dx = tgt.x - ball.pos.x, dz = tgt.z - ball.pos.z, dist = Math.max(0.5, Math.hypot(dx, dz));
  const nx = dx / dist, nz = dz / dist;
  if (!lob) {
    const sp = clamp(7 + 0.85 * dist, 10, 30);
    kickBall(p, new V3(nx * sp, 0.8, nz * sp), sp / 30);
  } else {
    const T = clamp(0.7 + dist / 24, 0.9, 2.5), hs = dist / T;
    kickBall(p, new V3(nx * hs, G * T / 2, nz * hs), 0.7);
  }
}
function passTo(p, q, lob) {
  const dist = d2(p.pos, q.pos);
  const lead = q.vel.clone().multiplyScalar(clamp(dist / 22, 0.2, 0.9));
  const tgt = q.pos.clone().add(lead);
  tgt.x = clamp(tgt.x, -HL + 1, HL - 1); tgt.z = clamp(tgt.z, -HW + 1, HW - 1);
  kickToPoint(p, tgt, lob);
  M.passTarget = q; M.passT = 2.5;
  if (p.team === 0) setControlled(q);
}
function shoot(p, power, aimZ) {
  const dir = dirOf(p.team), gx = dir * (HL + 0.5);
  const dist = Math.hypot(gx - ball.pos.x, ball.pos.z);
  let tz = aimZ * (GW - 0.55), ty = 0.25 + power * power * 1.9;
  const skill = p.rating / 100 + (p.team === 1 ? (settings.difficulty - 1) * 0.04 : 0.02);
  const err = (1.12 - skill) * (0.5 + dist / 22) * (0.6 + power * 0.9);
  tz += (Math.random() - 0.5) * 2 * err * 1.9; ty += (Math.random() - 0.5) * err * 1.3; ty = Math.max(0.15, ty);
  const sp = clamp(dist * 0.85 + 8, 14, 22) + power * 12;
  // efecto: el balón sale hacia el centro y se curva hacia el palo
  const t0 = Math.hypot(gx - ball.pos.x, tz - ball.pos.z) / sp;
  const curl = Math.abs(tz) > 0.8 ? rand(3.5, 7) : 0, cs = Math.sign(tz) || 1;
  const tzAim = tz - 0.5 * curl * t0 * t0 * cs;
  const dx = gx - ball.pos.x, dz = tzAim - ball.pos.z, hd = Math.hypot(dx, dz), t = hd / sp;
  const vy = (ty - ball.pos.y + 0.5 * G * t * t) / t;
  kickBall(p, new V3(dx / hd * sp, vy, dz / hd * sp), 0.6 + power * 0.4);
  ball.spinZ = curl * cs; ball.spinT = t * 1.15;
  ball.shot = true; ball.shotTeam = p.team; ball.shotDist = dist; ball.penalty = M.restartWas === 'penalty';
  if (Math.random() < 0.5) say(pick(['¡Remata ' + p.name + '!', '¡Disparo de ' + p.name + '!', p.name + ' lo intenta…', '¡Chut de ' + p.name + '!']));
}
function laneBlock(a, b, r, team) {
  let n = 0; const abx = b.x - a.x, abz = b.z - a.z, L2 = abx * abx + abz * abz || 1;
  M.teams[1 - team].players.forEach(o => {
    const t = ((o.pos.x - a.x) * abx + (o.pos.z - a.z) * abz) / L2;
    if (t < 0.05 || t > 0.95) return;
    const px = a.x + abx * t, pz = a.z + abz * t;
    if (Math.hypot(o.pos.x - px, o.pos.z - pz) < r + t * 1.2) n++;
  });
  return n;
}
function nearestOpp(p) { let bd = 1e9; M.teams[1 - p.team].players.forEach(o => { const d = d2(o.pos, p.pos); if (d < bd) bd = d; }); return bd; }

// =====================================================================
//  CONTROLES
// =====================================================================
const keys = {};
const input = { x: 0, z: 0, jx: 0, jz: 0, sprint: false, tSprint: false, charging: false, chargeT: 0 };
const isTouch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
const KEYMAP = { Space: 'pass', KeyE: 'lob', KeyX: 'shoot', KeyK: 'shoot', KeyQ: 'switch', KeyJ: 'pass', KeyL: 'lob', KeyC: 'skill', KeyI: 'skill' };
addEventListener('keydown', e => {
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code) && M) e.preventDefault();
  if (e.repeat) return;
  keys[e.code] = true;
  if ((e.code === 'Escape' || e.code === 'KeyP') && M && M.state !== 'over') togglePause();
  if (KEYMAP[e.code]) actionDown(KEYMAP[e.code]);
});
addEventListener('keydown', () => skipReplay());
document.addEventListener('pointerdown', () => skipReplay());
addEventListener('keyup', e => { keys[e.code] = false; if (KEYMAP[e.code]) actionUp(KEYMAP[e.code]); });

function canAct() { return M && !paused && (M.state === 'play' || M.state === 'kickoff') && M.controlled; }
function actionDown(a) {
  if (!canAct()) return;
  const p = M.controlled, has = ball.owner === p;
  if (M.state === 'kickoff' && a !== 'pass' && a !== 'lob') return;
  if (a === 'pass' || a === 'lob') {
    if (has) { if (M.state === 'kickoff') { M.state = 'play'; Sfx.whistle(); } userPass(a === 'lob'); }
    else if (M.state === 'play') switchPlayer();
  } else if (a === 'shoot') {
    if (has) { input.charging = true; input.chargeT = 0; $('#power').classList.remove('hidden'); }
    else userTackle();
  } else if (a === 'switch') switchPlayer();
  else if (a === 'skill' && has && M.state === 'play') { let [ix, iz] = inputDir(); if (Math.hypot(ix, iz) < 0.2) { ix = Math.sin(p.facing); iz = Math.cos(p.facing); } const l = Math.hypot(ix, iz); doSkill(p, ix / l, iz / l); }
}
function actionUp(a) {
  if (a === 'shoot' && input.charging) releaseShot();
}
function releaseShot() {
  input.charging = false; $('#power').classList.add('hidden');
  if (!M || ball.owner !== M.controlled || M.state !== 'play') return;
  const power = clamp(input.chargeT / 0.9, 0.12, 1);
  let aim = input.z !== 0 || input.jz !== 0 ? clamp(input.z + input.jz, -1, 1) : rand(-0.6, 0.6);
  shoot(M.controlled, power, aim);
}
function inputDir() {
  let x = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0) + input.jx;
  let z = (keys.KeyS || keys.ArrowDown ? 1 : 0) - (keys.KeyW || keys.ArrowUp ? 1 : 0) + input.jz;
  const l = Math.hypot(x, z); if (l > 1) { x /= l; z /= l; }
  return [x, z];
}
function userPass(lob) {
  const p = M.controlled;
  let [ix, iz] = inputDir();
  if (Math.hypot(ix, iz) < 0.2) { ix = Math.sin(p.facing); iz = Math.cos(p.facing); }
  const l = Math.hypot(ix, iz); ix /= l; iz /= l;
  let best = null, bs = -1e9;
  M.teams[0].players.forEach(q => {
    if (q === p || q.isGK) return;
    const dx = q.pos.x - p.pos.x, dz = q.pos.z - p.pos.z, dist = Math.hypot(dx, dz);
    if (dist < 3 || dist > (lob ? 60 : 42)) return;
    const cos = (dx * ix + dz * iz) / dist;
    if (cos < 0.5) return;
    const s = cos * 3.2 - dist / 28 - (lob ? 0 : laneBlock(p.pos, q.pos, 1.1, 0) * 1.2);
    if (s > bs) { bs = s; best = q; }
  });
  if (best) passTo(p, best, lob);
  else kickToPoint(p, new V3(p.pos.x + ix * (lob ? 26 : 12), 0, p.pos.z + iz * (lob ? 26 : 12)), lob);
}
function switchPlayer() {
  const tgt = ball.pos.clone().addScaledVector(ball.vel, 0.35);
  let best = null, bs = 1e9;
  M.teams[0].players.forEach(q => {
    if (q.isGK || q === M.controlled) return;
    let s = d2(q.pos, tgt);
    if ((q.pos.x - ball.pos.x) > 3) s += 6;  // preferir jugadores por detrás del balón
    if (s < bs) { bs = s; best = q; }
  });
  setControlled(best);
}
function userTackle() {
  const p = M.controlled;
  if (p.tackleCD > 0 || M.state !== 'play') return;
  p.tackleCD = 0.9; p.kickT = 0.3;
  p.vel.x += Math.sin(p.facing) * 3; p.vel.z += Math.cos(p.facing) * 3;
  const o = ball.owner;
  if (o && o.team === 1 && d2(p.pos, o.pos) < 2.0 && ball.protectT <= 0) {
    const behind = Math.cos(p.facing - o.facing) > 0.6; // entrada por detrás
    if (Math.random() < 0.6 + (p.rating - o.rating) / 80 && !(behind && Math.random() < 0.35)) { giveBall(p); Sfx.kick(0.3); say(pick(['¡Gran entrada de ', '¡Robo limpio de ', '¡La recupera ']) + p.name + '!'); }
    else if (Math.random() < 0.4 || behind) foul(p, o);
    else p.stun = 0.5;
  } else if (!o && d2(p.pos, ball.pos) < 2 && ball.pos.y < 1) giveBall(p);
  else p.stun = 0.3;
}

// Táctil
(function touchSetup() {
  const zone = $('#joyZone'), base = $('#joyBase'), knob = $('#joyKnob');
  let jid = null, ox = 0, oy = 0;
  zone.addEventListener('pointerdown', e => {
    jid = e.pointerId; ox = e.clientX; oy = e.clientY; zone.setPointerCapture(jid);
    base.style.display = 'block'; base.style.left = (ox - 60) + 'px'; base.style.top = (oy - zone.getBoundingClientRect().top - 60) + 'px';
  });
  zone.addEventListener('pointermove', e => {
    if (e.pointerId !== jid) return;
    let dx = e.clientX - ox, dy = e.clientY - oy; const l = Math.hypot(dx, dy), mx = 50;
    if (l > mx) { dx *= mx / l; dy *= mx / l; }
    knob.style.left = (33 + dx) + 'px'; knob.style.top = (33 + dy) + 'px';
    input.jx = dx / mx; input.jz = dy / mx;
    input.tSprint = l > mx * 1.6 ? input.tSprint : input.tSprint;
  });
  const end = e => { if (e.pointerId !== jid) return; jid = null; input.jx = input.jz = 0; base.style.display = 'none'; knob.style.left = knob.style.top = '33px'; };
  zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end);
  const bind = (id, a) => {
    const el = $(id);
    el.addEventListener('pointerdown', e => { e.preventDefault(); el.classList.add('on'); if (a === 'sprint') input.tSprint = true; else actionDown(a); });
    const up = e => { el.classList.remove('on'); if (a === 'sprint') input.tSprint = false; else actionUp(a); };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('pointerleave', up);
  };
  bind('#bShoot', 'shoot'); bind('#bSkill', 'skill'); bind('#bPass', 'pass'); bind('#bLob', 'lob'); bind('#bSprint', 'sprint');
})();

// =====================================================================
//  IA
// =====================================================================
function formationTarget(p, hasBall) {
  const d = dirOf(p.team), f = FORMATION_433[p.i];
  const bx = ball.pos.x * d, bz = ball.pos.z * d;
  let x = f.x + (bx + 6) * 0.55 + (hasBall ? 11 : -3);
  let z = f.z * (hasBall ? 1.12 : 0.78) + bz * (hasBall ? 0.2 : 0.35);
  if (p.i >= 1 && p.i <= 4) x = Math.min(x, bx + (hasBall ? 4 : -2));
  if (hasBall && p.i >= 8) {
    // línea del fuera de juego: no pasar al último defensor rival
    let line = -1e9; M.teams[1 - p.team].players.forEach(o => { if (!o.isGK) line = Math.max(line, o.pos.x * d); });
    x = Math.min(x + Math.sin(M.time * 0.7 + p.i) * 3, Math.max(bx, line) - 0.5);
  }
  // córner: atacantes y defensores al área
  if (M.cornerFor >= 0 && M.cornerT > 0 && p.i >= 2 && p.i !== 6) {
    const att = M.cornerFor === p.team;
    const slot = (p.i * 7.3) % 1 - 0.5;
    if (att && p.i >= 5) { x = 41 + (p.i % 3) * 2.5; z = slot * 16; }
    if (!att && p.i <= 7) { x = -(46 - (p.i % 3) * 2); z = slot * 14; }
  }
  x = clamp(x, -48, 49); z = clamp(z, -31, 31);
  return new V3(x * d, 0, z * d);
}

function aiTeam(T, dt) {
  const opp = M.teams[1 - T.idx];
  const owner = ball.owner;
  const hasBall = owner && owner.team === T.idx;
  const oppBall = owner && owner.team !== T.idx;
  const controlled = T.idx === 0 ? M.controlled : null;
  const field = T.players.filter(p => !p.isGK && p !== controlled);
  const pred = ball.pos.clone().addScaledVector(ball.vel, 0.4);
  let pressers = [];
  if (oppBall) {
    const n = T.idx === 1 ? (settings.difficulty === 0 ? 1 : 2) : 1;
    pressers = field.slice().sort((a, b) => d2(a.pos, owner.pos) - d2(b.pos, owner.pos)).slice(0, n);
  }
  let chaser = null;
  if (!owner) {
    chaser = field.reduce((b, p) => (!b || d2(p.pos, pred) < d2(b.pos, pred) ? p : b), null);
    if (controlled && chaser && d2(controlled.pos, pred) < d2(chaser.pos, pred)) chaser = null;
  }
  T.players.forEach(p => {
    if (p === controlled && !DEBUG.autoUser) return;
    if (p.isGK) { owner === p ? aiCarrier(p, dt) : aiGK(p, dt); return; }
    if (owner === p) { aiCarrier(p, dt); return; }
    let tgt, mul = 0.7;
    if (M.passTarget === p && !owner) { tgt = interceptPoint(p); mul = 1; }
    else if (chaser === p) { tgt = pred; mul = 1; }
    else if (pressers[0] === p) { tgt = owner.pos.clone().addScaledVector(owner.vel, 0.35); mul = 0.97; if (M.restart) tgt = keepAway(tgt, p); }
    else if (pressers[1] === p) {
      const og = new V3(-dirOf(T.idx) * HL, 0, 0);
      tgt = owner.pos.clone().lerp(og, 0.18); mul = 0.85;
    } else { tgt = formationTarget(p, hasBall); mul = d2(tgt, p.pos) > 8 ? 0.85 : 0.55; }
    if (M.restart && oppBall) tgt = keepAway(tgt, p);
    steer(p, tgt, mul);
  });
}
function keepAway(tgt, p) {
  const dx = tgt.x - ball.pos.x, dz = tgt.z - ball.pos.z, l = Math.hypot(dx, dz);
  if (l < 7) { const k = 7 / Math.max(0.01, l); tgt = new V3(ball.pos.x + dx * k, 0, ball.pos.z + dz * k); if (l < 0.01) tgt.x += 7; }
  return tgt;
}
function interceptPoint(p) {
  const v = ball.vel, sp = Math.hypot(v.x, v.z);
  if (sp < 1) return ball.pos.clone();
  const nx = v.x / sp, nz = v.z / sp;
  const t = Math.max(0, (p.pos.x - ball.pos.x) * nx + (p.pos.z - ball.pos.z) * nz);
  return new V3(ball.pos.x + nx * t, 0, ball.pos.z + nz * t);
}
function steer(p, tgt, mul) {
  const dx = tgt.x - p.pos.x, dz = tgt.z - p.pos.z, l = Math.hypot(dx, dz);
  const s = p.maxSpeed * mul * clamp(l / 2.5, 0, 1);
  if (l < 0.05) p.desired.set(0, 0, 0); else p.desired.set(dx / l * s, 0, dz / l * s);
}
function aiGK(p, dt) {
  const d = dirOf(p.team), gx = -d * HL, b = ball.pos;
  let tx = gx + d * 1.3, tz = clamp(b.z * 0.22, -2.8, 2.8), mul = 0.8;
  const dist = Math.abs(b.x - gx);
  if (dist < 30) tx = gx + d * clamp(1.3 + (30 - dist) * 0.05, 1.3, 2.6);
  if (!ball.owner && ball.vel.x * -d > 3) {
    const t = (gx - b.x) / ball.vel.x;
    if (t > 0 && t < 2.2) { const zAt = b.z + ball.vel.z * t; if (Math.abs(zAt) < GW + 2) { tz = clamp(zAt, -GW, GW); mul = 1.35; } }
  }
  const inBox = Math.abs(b.x - gx) < 16 && Math.abs(b.z) < 19;
  if (!ball.owner && inBox && Math.hypot(ball.vel.x, ball.vel.z) < 12) {
    let nearest = true; const myD = d2(p.pos, b);
    M.teams.forEach(T => T.players.forEach(o => { if (o !== p && d2(o.pos, b) < myD - 1) nearest = false; }));
    if (nearest) { tx = b.x; tz = b.z; mul = 1.1; }
  }
  steer(p, new V3(tx, 0, tz), mul);
}
function blockedAhead(p) {
  const d = dirOf(p.team); let b = false;
  M.teams[1 - p.team].players.forEach(o => { const ah = (o.pos.x - p.pos.x) * d; if (ah > 0 && ah < 4 && Math.abs(o.pos.z - p.pos.z) < 2) b = true; });
  return b;
}
// Regate: arrancada lateral que deja atrás a los rivales cercanos
function doSkill(p, fx, fz) {
  if (p.skillCD > 0 || ball.owner !== p) return;
  p.skillCD = 1.2;
  const side = (p.skillSide = -(p.skillSide || 1));
  const a = side * 0.75, c = Math.cos(a), sn = Math.sin(a);
  const vx = fx * c - fz * sn, vz = fx * sn + fz * c, sp = p.maxSpeed * 1.4;
  p.burstV.set(vx * sp, 0, vz * sp); p.burstT = 0.36;
  ball.protectT = Math.max(ball.protectT, 0.5);
  let beaten = 0;
  M.teams[1 - p.team].players.forEach(o => { if (!o.isGK && d2(o.pos, p.pos) < 3.4 && Math.random() < 0.8 * p.rating / o.rating) { o.stun = 0.75; beaten++; } });
  if (beaten || p.team === 0) say(beaten ? pick(['¡Qué regate de ' + p.name + '!', '¡' + p.name + ' se va de su marcador!', '¡Lo deja sentado ' + p.name + '!']) : p.name + ' amaga…');
}
function bestPass(p, maxD = 45, anyDir = true) {
  const d = dirOf(p.team);
  let best = null, bs = -2.5;
  M.teams[p.team].players.forEach(q => {
    if (q === p || q.isGK) return;
    const dist = d2(p.pos, q.pos); if (dist < 4 || dist > maxD) return;
    const prog = (q.pos.x - p.pos.x) * d;
    if (!anyDir && prog < -2) return;
    const open = Math.min(8, nearestOpp(q));
    const lane = laneBlock(p.pos, q.pos, 1.3, p.team);
    const s = prog * (prog > 0 ? 0.32 : 0.5) + open * 0.5 - lane * 3.5 - dist * 0.04;
    if (s > bs) { bs = s; best = q; }
  });
  return best;
}
function aiCarrier(p, dt) {
  const d = dirOf(p.team);
  if (p.isGK) {
    p.desired.set(0, 0, 0); p.holdT -= dt;
    if (p.holdT <= 0) { const q = bestPass(p, 60); if (q) passTo(p, q, d2(p.pos, q.pos) > 24); else kickToPoint(p, new V3(0, 0, rand(-20, 20)), true); }
    return;
  }
  if (p.team === 0 && !DEBUG.autoUser) return; // los jugadores del usuario con balón los controla el usuario
  if (M.state === 'kickoff') { p.desired.set(0, 0, 0); return; }
  // conducir hacia la portería esquivando rivales
  let tz = p.pos.z * 0.55;
  M.teams[1 - p.team].players.forEach(o => {
    const ahead = (o.pos.x - p.pos.x) * d, lat = o.pos.z - p.pos.z;
    if (ahead > 0 && ahead < 6 && Math.abs(lat) < 3) tz = p.pos.z - Math.sign(lat || 1) * 8;
  });
  steer(p, new V3(d * HL, 0, clamp(tz, -30, 30)), 0.9);
  p.decisionT -= dt;
  if (p.decisionT > 0) return;
  p.decisionT = rand(0.25, 0.6) * DIFF_THINK[settings.difficulty];
  if (M.restart === 'penalty') { shoot(p, rand(0.55, 0.9), (Math.random() < 0.5 ? -1 : 1) * rand(0.5, 1) * d); return; }
  if (M.restart === 'freekick' && Math.hypot(d * HL - p.pos.x, p.pos.z) < 30 && Math.random() < 0.55) { shoot(p, rand(0.6, 0.9), (Math.random() < 0.5 ? -1 : 1) * rand(0.6, 1)); return; }
  if (!M.restart && blockedAhead(p) && p.skillCD <= 0 && Math.random() < 0.18) { doSkill(p, Math.sin(p.facing), Math.cos(p.facing)); return; }
  if (M.restart === 'corner') {
    const tgt = new V3(d * (HL - rand(8, 12)), 0, rand(-6, 6));
    kickToPoint(p, tgt, true); return;
  }
  const gDist = Math.hypot(d * HL - p.pos.x, p.pos.z);
  if (!M.restart && gDist < 28 && (gDist < 17 || Math.random() < 0.35)) {
    const gk = M.teams[1 - p.team].players[0];
    const aim = gk.pos.z * d > 0 ? -rand(0.4, 1) : rand(0.4, 1);
    shoot(p, rand(0.5, 0.95), aim * d); return;
  }
  const press = nearestOpp(p);
  let blocked = false;
  M.teams[1 - p.team].players.forEach(o => { const ah = (o.pos.x - p.pos.x) * d; if (ah > 0 && ah < 7 && Math.abs(o.pos.z - p.pos.z) < ah * 0.7 + 1) blocked = true; });
  const q = bestPass(p, 45, press < 2.8 || M.restart);
  if (!q) { if (M.restart) kickToPoint(p, new V3(p.pos.x + d * 15, 0, p.pos.z * 0.6), true); return; }
  const prog = (q.pos.x - p.pos.x) * d;
  // pase al hueco a un delantero adelantado
  if (!M.restart && prog > 12 && q.i >= 8 && Math.random() < 0.5) { passTo(p, q, d2(p.pos, q.pos) > 22); return; }
  const chance = M.restart ? 1 : press < 2.8 ? 0.85 : blocked ? 0.45 : 0.06;
  if (Math.random() < chance) passTo(p, q, d2(p.pos, q.pos) > 28);
}

// =====================================================================
//  ACTUALIZACIÓN
// =====================================================================
function updateUser(dt) {
  const p = M.controlled; if (!p) return;
  const [ix, iz] = inputDir();
  const sprint = keys.ShiftLeft || keys.ShiftRight || input.tSprint;
  const has = ball.owner === p;
  if (M.state === 'kickoff') { p.desired.set(0, 0, 0); return; }
  if (Math.hypot(ix, iz) < 0.1 && M.passTarget === p && !ball.owner) { steer(p, interceptPoint(p), 1); }
  else {
    const s = p.maxSpeed * (sprint ? 1.08 : 0.78) * (has ? 0.95 : 1);
    p.desired.set(ix * s, 0, iz * s);
  }
  if (input.charging) {
    input.chargeT += dt; $('#power div').style.width = clamp(input.chargeT / 0.9, 0, 1) * 100 + '%';
    if (input.chargeT >= 1.05) releaseShot();
  }
}

function updatePlayers(dt) {
  const all = M.teams[0].players.concat(M.teams[1].players);
  all.forEach(p => {
    p.stun = Math.max(0, p.stun - dt); p.tackleCD = Math.max(0, p.tackleCD - dt); p.skillCD = Math.max(0, p.skillCD - dt);
    let tgt = p.stun > 0 ? new V3() : p.desired;
    if (p.burstT > 0) { p.burstT -= dt; tgt = p.burstV; }
    const k = 1 - Math.exp(-(p.stun > 0 ? 3 : p.burstT > 0 ? 18 : p === M.controlled ? 13 : 7) * dt);
    p.vel.x += (tgt.x - p.vel.x) * k; p.vel.z += (tgt.z - p.vel.z) * k;
    p.pos.x += p.vel.x * dt; p.pos.z += p.vel.z * dt;
    p.pos.x = clamp(p.pos.x, -HL - 3, HL + 3); p.pos.z = clamp(p.pos.z, -HW - 2.5, HW + 2.5);
  });
  // separación entre jugadores
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
    const a = all[i], b = all[j], dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z, l = Math.hypot(dx, dz);
    if (l < 0.75 && l > 0.0001) { const push = (0.75 - l) / 2, nx = dx / l, nz = dz / l; a.pos.x -= nx * push; a.pos.z -= nz * push; b.pos.x += nx * push; b.pos.z += nz * push; }
  }
}

function updateBall(dt) {
  ball.ignoreT -= dt; if (ball.protectT < 90) ball.protectT -= dt;
  const o = ball.owner;
  if (o) {
    const sp = Math.hypot(o.vel.x, o.vel.z);
    const fx = Math.sin(o.facing), fz = Math.cos(o.facing);
    const tx = o.pos.x + fx * (0.45 + sp * 0.035), tz = o.pos.z + fz * (0.45 + sp * 0.035);
    const k = 1 - Math.exp(-20 * dt);
    const px = ball.pos.x, pz = ball.pos.z;
    ball.pos.x += (tx - ball.pos.x) * k; ball.pos.z += (tz - ball.pos.z) * k;
    ball.pos.y = BR + Math.abs(Math.sin(M.time * 9)) * 0.06 * clamp(sp / 5, 0, 1);
    ball.vel.set((ball.pos.x - px) / dt, 0, (ball.pos.z - pz) / dt);
  } else {
    const prevX = ball.pos.x;
    if (ball.spinT > 0) { ball.spinT -= dt; ball.vel.z += ball.spinZ * dt; }
    // cámara lenta si el tiro va a entrar
    if (ball.shot && !ball.slowDone) {
      const sd = dirOf(ball.shotTeam), gx = sd * HL, ahead = (gx - ball.pos.x) * sd;
      if (ahead > 0 && ahead < 11 && ball.vel.x * sd > 8) {
        const tt = ahead / Math.abs(ball.vel.x), zAt = ball.pos.z + ball.vel.z * tt, yAt = ball.pos.y + ball.vel.y * tt - 0.5 * G * tt * tt;
        if (Math.abs(zAt) < GW - 0.1 && yAt < GH && yAt > -0.5) { slowT = 0.85; ball.slowDone = true; }
      }
    }
    ball.vel.y -= G * dt;
    ball.pos.addScaledVector(ball.vel, dt);
    if (ball.pos.y <= BR) {
      ball.pos.y = BR;
      if (ball.vel.y < -1.2) ball.vel.y *= -0.5; else ball.vel.y = 0;
      const f = Math.exp(-0.78 * dt); ball.vel.x *= f; ball.vel.z *= f;
      const hs = Math.hypot(ball.vel.x, ball.vel.z);
      if (hs < 0.35) { ball.vel.x *= 0.9; ball.vel.z *= 0.9; }
    } else { const f = Math.exp(-0.06 * dt); ball.vel.x *= f; ball.vel.z *= f; }
    collideGoal(prevX);
  }
  // rotación visual
  const hs = Math.hypot(ball.vel.x, ball.vel.z);
  if (hs > 0.05) { const ax = new V3(ball.vel.z, 0, -ball.vel.x).normalize(); ballMesh.rotateOnWorldAxis(ax, hs * dt / BR); }
  ballMesh.position.copy(ball.pos);
}

function collideGoal(prevX) {
  const b = ball.pos, v = ball.vel;
  [1, -1].forEach(side => {
    const gx = side * HL;
    // postes
    [-GW, GW].forEach(pz => {
      const dx = b.x - gx, dz = b.z - pz, l = Math.hypot(dx, dz);
      if (l < 0.06 + BR && b.y < GH) {
        const nx = dx / l, nz = dz / l, dot = v.x * nx + v.z * nz;
        if (dot < 0) { v.x -= 2 * dot * nx; v.z -= 2 * dot * nz; v.multiplyScalar(0.7); Sfx.kick(0.8); ball.shot = false; }
        b.x = gx + nx * (0.06 + BR + 0.01); b.z = pz + nz * (0.06 + BR + 0.01);
      }
    });
    // larguero
    if (Math.abs(b.z) < GW && Math.abs(b.x - gx) < 0.06 + BR && Math.abs(b.y - GH) < 0.06 + BR) {
      if ((b.y - GH) * v.y < 0) v.y *= -0.6; if ((b.x - gx) * v.x < 0) v.x *= -0.6;
      Sfx.kick(0.8); ball.shot = false;
    }
    // red (durante celebración del gol)
    if (M.state === 'goal' && Math.abs(b.x) > HL && Math.sign(b.x) === side) {
      if (Math.abs(b.x) > HL + 1.85) { b.x = side * (HL + 1.85); v.x *= -0.15; v.z *= 0.5; }
      if (Math.abs(b.z) > GW - 0.15) { b.z = Math.sign(b.z) * (GW - 0.15); v.z *= -0.2; }
      if (b.y > GH - 0.15) { b.y = GH - 0.15; v.y *= -0.2; }
    }
  });
}

function checkPossession(dt) {
  const all = M.teams[0].players.concat(M.teams[1].players);
  if (ball.owner) {
    const o = ball.owner;
    if (ball.protectT > 0) return;
    for (const d of M.teams[1 - o.team].players) {
      if (d.stun > 0 || d.isGK || o.burstT > 0) continue;
      if (d2(d.pos, o.pos) > 1.15) continue;
      let rate = d.team === 1 ? DIFF_STEAL[settings.difficulty] : (d === M.controlled ? 0.5 : 0.6);
      rate *= Math.pow(d.rating / o.rating, 3);
      if (o === M.controlled) rate *= 0.65;
      if (Math.random() < rate * dt) { if (Math.random() < 0.08) foul(d, o); else giveBall(d); return; }
    }
    return;
  }
  let best = null, bd = 1e9;
  for (const p of all) {
    if (p.stun > 0 || (ball.ignore === p && ball.ignoreT > 0)) continue;
    const gkBox = p.isGK && Math.abs(p.pos.x + dirOf(p.team) * HL) < 16.5 && Math.abs(p.pos.z) < 20.2;
    const reach = gkBox ? 1.75 : 0.95, maxH = gkBox ? 2.6 : 1.15;
    const d = d2(p.pos, ball.pos);
    if (d < reach && ball.pos.y < maxH && d < bd) { bd = d; best = p; }
  }
  if (!best) return;
  const sp = ball.vel.length();
  const gkBox = best.isGK && Math.abs(best.pos.x + dirOf(best.team) * HL) < 16.5;
  if (gkBox && ball.shot && ball.shotTeam !== best.team) {
    if (ball.tried.has(best)) return; ball.tried.add(best);
    let pr = clamp(best.rating / 100 * 1.25 - sp / 65 - (ball.pos.y > 1.8 ? 0.12 : 0), 0.2, 0.93);
    if (best.team === 1) pr += DIFF_GK[settings.difficulty];
    if (ball.penalty) pr *= 0.45;
    if (Math.random() < pr) { giveBall(best); say(pick(['¡Paradón de ', '¡Qué parada de ', '¡Lo saca ']) + best.name + '!'); }
    else if (Math.random() < 0.45) {
      ball.vel.x *= -0.3; ball.vel.z += rand(-7, 7); ball.vel.y = Math.abs(ball.vel.y) * 0.4 + 2.5;
      ball.lastTouch = best.team; ball.shot = false; ball.ignore = best; ball.ignoreT = 0.6;
      say('¡Despeja ' + best.name + ' como puede!');
    }
    return;
  }
  if (sp > 21 && !best.isGK) { if (ball.tried.has(best)) return; ball.tried.add(best); if (Math.random() < 0.5) return; }
  giveBall(best);
}

function checkBounds() {
  const b = ball.pos;
  if (Math.abs(b.x) > HL + BR) {
    const side = Math.sign(b.x);
    if (Math.abs(b.z) < GW - BR && b.y < GH - BR) { goalScored(side > 0 ? 0 : 1); return; }
    const defT = side > 0 ? 1 : 0;
    if (ball.lastTouch === defT) {
      const sz = Math.sign(b.z) || 1;
      restart(1 - defT, new V3(side * (HL - 0.4), BR, sz * (HW - 0.4)), 'corner');
    } else restart(defT, new V3(side * (HL - 5.5), BR, rand(-5, 5)), 'goalkick');
  } else if (Math.abs(b.z) > HW + BR) {
    restart(1 - ball.lastTouch, new V3(clamp(b.x, -HL + 1, HL - 1), BR, Math.sign(b.z) * (HW - 0.2)), 'throw');
  }
}
const RESTART_NAMES = { corner: 'Córner', goalkick: 'Saque de puerta', throw: 'Saque de banda', freekick: 'Tiro libre', penalty: 'Penalti' };
function foul(off, vic) {
  if (M.state !== 'play') return;
  off.stun = 0.6; vic.stun = 0.4;
  const d = dirOf(vic.team);
  const inBox = (vic.pos.x * d) > HL - 16.5 && Math.abs(vic.pos.z) < 20.16;
  say(pick(['¡Falta de ' + off.name + '!', 'El árbitro pita falta de ' + off.name + '.', '¡Durísima entrada de ' + off.name + '!']));
  if (inBox) { const st = M.teams[vic.team].players.slice(8).sort((a, b) => b.rating - a.rating)[0]; restart(vic.team, new V3(d * (HL - 11), BR, 0), 'penalty', st); }
  else restart(vic.team, new V3(clamp(vic.pos.x, -HL + 2, HL - 2), BR, clamp(vic.pos.z, -HW + 1, HW - 1)), 'freekick', vic);
}
function restart(team, pos, type, forced) {
  ball.pos.copy(pos); ball.vel.set(0, 0, 0);
  const T = M.teams[team];
  let taker = forced || (type === 'goalkick' ? T.players[0] : T.players.filter(p => !p.isGK).reduce((b, p) => (!b || d2(p.pos, pos) < d2(b.pos, pos) ? p : b), null));
  const away = new V3(pos.x, 0, pos.z).normalize();
  taker.pos.set(pos.x + away.x * 0.6, 0, pos.z + away.z * 0.6); taker.vel.set(0, 0, 0);
  taker.facing = Math.atan2(-away.x, -away.z);
  const R = type === 'freekick' ? 9.15 : 7;
  M.teams[1 - team].players.forEach(o => { const d = d2(o.pos, pos); if (d < R) { const k = R / Math.max(0.1, d); o.pos.x = pos.x + (o.pos.x - pos.x) * k; o.pos.z = pos.z + (o.pos.z - pos.z) * k; } });
  if (type === 'penalty') {
    const d = dirOf(team), boxX = d * (HL - 16.5);
    M.teams.forEach(TT => TT.players.forEach(o => {
      if (o === taker) return;
      if (o.isGK && TT.idx !== team) { o.pos.set(d * (HL - 0.4), 0, 0); o.vel.set(0, 0, 0); return; }
      if ((o.pos.x - boxX) * d > -1.5) o.pos.x = boxX - d * rand(1.5, 4);
    }));
    taker.pos.set(pos.x - d * 1.2, 0, 0); taker.facing = d > 0 ? Math.PI / 2 : -Math.PI / 2;
  }
  giveBall(taker, true); ball.protectT = 99;
  taker.decisionT = 1.0; taker.holdT = 1.2;
  M.restart = type;
  if (type === 'corner') { M.cornerFor = team; M.cornerT = 6; }
  if (team === 0 && !taker.isGK) setControlled(taker);
  if (type === 'penalty') banner('¡PENALTI!', taker.name + ' lo lanzará', 2.2); else toast(RESTART_NAMES[type]);
  Sfx.whistle();
}

function goalScored(team) {
  M.state = 'goal'; M.stateT = 0; M.goalAbs = rec.total || 0; M.nextKick = 1 - team; M.goalSide = team === 0 ? 1 : -1;
  M.teams[team].score++;
  const k = ball.lastKicker;
  const own = k && k.team !== team;
  const minute = Math.min(90, Math.floor(M.time / M.length * 90) + 1);
  const name = k ? k.name + (own ? ' (p.p.)' : '') : '';
  M.scorers.push({ team, name, minute, scorerTeamName: M.teams[team].data.id, player: own ? null : k && k.name });
  banner(ball.shotDist > 22 && !own ? '¡GOLAZO!' : '¡GOOOL!', `${name} ${minute}'  ·  ${M.teams[team].data.name}`);
  say(own ? '¡En propia puerta! Mala suerte para ' + k.name + '.' : ball.shotDist > 22 ? '¡Golazo desde lejos de ' + name + '! ¡Increíble!' : pick(['¡' + name + ' no perdona!', '¡Qué definición de ' + name + '!', '¡Gol de ' + name + '! ¡El estadio explota!', '¡A la red! ¡' + name + '!']));
  spawnConfetti(team === 0 ? 1 : -1, M.teams[team].kit);
  Sfx.cheer(); Sfx.whistle(1); crowdJump = 3.2;
  hitNet(team === 0 ? 1 : -1, ball.pos.z, ball.pos.y); FX.shake = 0.55;
  updateScore();
}

function updateScore() {
  const H = M.teams[M.homeIdx], A = M.teams[1 - M.homeIdx];
  $('#hScore').textContent = `${H.score} - ${A.score}`;
}

let commT = 0;
function say(t) { const el = $('#comm'); if (!el) return; el.textContent = t; el.classList.remove('hidden'); el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; commT = 2.6; }
let toastT = 0;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.remove('hidden'); toastT = 1.8; }
let bannerT = 0;
function banner(big, sm, dur = 0) { bannerT = dur; $('#bannerBig').textContent = big; $('#bannerSm').textContent = sm || ''; const b = $('#banner'); b.classList.add('hidden'); void b.offsetWidth; b.classList.remove('hidden'); }

function updateMatch(dt) {
  M.stateT += dt;
  if (toastT > 0) { toastT -= dt; if (toastT <= 0) $('#toast').classList.add('hidden'); }
  if (bannerT > 0) { bannerT -= dt; if (bannerT <= 0) $('#banner').classList.add('hidden'); }
  if (commT > 0) { commT -= dt; if (commT <= 0) $('#comm').classList.add('hidden'); }
  if (M.cornerT > 0) M.cornerT -= dt;
  if (M.passT > 0) { M.passT -= dt; if (M.passT <= 0) M.passTarget = null; }
  switch (M.state) {
    case 'kickoff':
      updateUser(dt); aiTeam(M.teams[0], dt); aiTeam(M.teams[1], dt);
      M.teams.forEach(T => T.players.forEach(p => { if (ball.owner !== p) p.desired.set(0, 0, 0); }));
      updatePlayers(dt); updateBall(dt);
      if (M.stateT > 1.0 && ball.owner && ball.owner.team === 1) { M.state = 'play'; Sfx.whistle(); }
      if (M.stateT > 6 && ball.owner && ball.owner.team === 0) { M.state = 'play'; Sfx.whistle(); }
      if (ball.owner && ball.owner.team === 1 && M.state === 'play') ball.owner.decisionT = 0.4;
      break;
    case 'play': {
      M.time += dt;
      updateUser(dt); aiTeam(M.teams[0], dt); aiTeam(M.teams[1], dt);
      updatePlayers(dt); updateBall(dt); checkPossession(dt); checkBounds();
      if (M.state === 'play' && M.half === 1 && M.time >= M.length / 2) { M.half = 2; M.state = 'half'; M.stateT = 0; banner('DESCANSO', scoreLine()); Sfx.whistle(2, true); }
      else if (M.state === 'play' && M.time >= M.length) { M.state = 'over'; M.stateT = 0; banner('FINAL', scoreLine()); Sfx.whistle(3, true); Sfx.setCrowd(0.5, 0.3); }
      break;
    }
    case 'goal':
      M.teams.forEach(T => T.players.forEach(p => p.desired.multiplyScalar(0.9)));
      updatePlayers(dt); updateBall(dt);
      if (M.stateT > 2.8) { $('#banner').classList.add('hidden'); startReplay(); }
      break;
    case 'replay':
      M.repIdx += dt * 60 * 0.45;
      applyFrame(Math.floor(M.repIdx));
      if (M.repIdx >= M.repEnd) endReplay();
      break;
    case 'half':
      if (M.stateT > 2.6) { $('#banner').classList.add('hidden'); setupKickoff(1 - M.firstKick); }
      break;
    case 'over':
      M.teams.forEach(T => T.players.forEach(p => p.desired.multiplyScalar(0.9)));
      updatePlayers(dt);
      if (M.stateT > 3) { $('#banner').classList.add('hidden'); endMatch(); }
      break;
  }
  const minute = Math.min(90, Math.floor(M.time / M.length * 90));
  const ck = $('#clock'), txt = minute + "'"; if (ck.textContent !== txt) ck.textContent = txt;
}
function startReplay() {
  const total = rec.total || 0;
  const start = Math.max(M.goalAbs - 210, total - REC_LEN + 1, 0);
  if (total - start < 30) { endReplay(); return; }
  M.state = 'replay'; M.stateT = 0; M.repIdx = start; M.repEnd = Math.min(M.goalAbs + 45, total - 1);
  $('#replay').classList.remove('hidden');
}
function endReplay() {
  $('#replay').classList.add('hidden');
  if (M.time >= M.length) { M.state = 'over'; M.stateT = 2; } else setupKickoff(M.nextKick);
}
function skipReplay() { if (M && M.state === 'replay' && M.stateT > 0.4) endReplay(); }
const scoreLine = () => { const H = M.teams[M.homeIdx], A = M.teams[1 - M.homeIdx]; return `${H.data.short} ${H.score} - ${A.score} ${A.data.short}`; };

function animatePlayers(dt, t) {
  if (!M) return;
  if (M.state === 'replay') { ring.visible = arrow.visible = label.visible = false; return; }
  const lastGoalTeam = M.scorers.length ? M.scorers[M.scorers.length - 1].team : -1;
  M.teams.forEach(T => T.players.forEach(p => {
    const sp = Math.hypot(p.vel.x, p.vel.z);
    let face;
    if (sp > 0.5) face = Math.atan2(p.vel.x, p.vel.z);
    else face = Math.atan2(ball.pos.x - p.pos.x, ball.pos.z - p.pos.z);
    let da = face - p.facing; da = Math.atan2(Math.sin(da), Math.cos(da));
    p.facing += da * (1 - Math.exp(-(ball.owner === p ? 14 : 9) * dt));
    const y = posePlayer(p, dt, t, M.state === 'goal' && p.team === lastGoalTeam && !p.isGK);
    p.mesh.root.position.set(p.pos.x, y, p.pos.z);
    p.mesh.root.rotation.y = p.facing;
    p.blob.position.set(p.pos.x, 0.015, p.pos.z);
  }));
  const c = M.controlled;
  if (c && M.state !== 'over') {
    ring.visible = arrow.visible = label.visible = true;
    ring.position.set(c.pos.x, 0.03, c.pos.z);
    arrow.position.set(c.pos.x, 2.35 + Math.sin(t * 5) * 0.08, c.pos.z);
    label.position.set(c.pos.x, 2.95, c.pos.z);
  } else ring.visible = arrow.visible = label.visible = false;
}

// =====================================================================
//  CÁMARA
// =====================================================================
const camTarget = new V3();
let orbitT = 0;
const repLook = new V3();
function followShadow(x, z) {
  sun.target.position.set(x, 0, z);
  sun.position.set(x + SUN_OFF.x, SUN_OFF.y, z + SUN_OFF.z);
}
function updateCamera(dt) {
  if (DEBUG.cam) { camera.position.fromArray(DEBUG.cam[0]); camera.lookAt(...DEBUG.cam[1]); followShadow(DEBUG.cam[1][0], DEBUG.cam[1][2]); return; }
  if (!M) {
    orbitT += dt * 0.06;
    camera.position.set(Math.cos(orbitT) * 78, 34 + Math.sin(orbitT * 0.7) * 6, Math.sin(orbitT) * 58);
    camera.lookAt(0, 0, 0); followShadow(0, 0); return;
  }
  if (M.state === 'replay') {
    // cámara de repetición: baja, junto a la portería, siguiendo el balón
    const b = ballMesh.position, side = M.goalSide;
    repLook.lerp(b, M.stateT < 0.05 ? 1 : 1 - Math.exp(-5 * dt));
    camera.position.set(side * (HL + 3), 3.4, clamp(repLook.z * 0.4, -10, 10) + 15);
    camera.lookAt(repLook.x, 0.9, repLook.z);
    followShadow(repLook.x, repLook.z); return;
  }
  const k = 1 - Math.exp(-2.6 * dt);
  camTarget.x = lerp(camTarget.x, clamp(ball.pos.x, -44, 44), k);
  camTarget.z = lerp(camTarget.z, clamp(ball.pos.z, -22, 22), k);
  // zoom de retransmisión: más cerca cuando el balón está en un área
  const zoom = 1 - 0.18 * clamp((Math.abs(ball.pos.x) - 30) / 15, 0, 1);
  M.zoom = lerp(M.zoom || 1, slowT > 0 ? 0.72 : zoom, 1 - Math.exp(-(slowT > 0 ? 4 : 1.5) * dt));
  const portrait = camera.aspect < 1;
  const hgt = (portrait ? 30 : 14) * M.zoom, back = (portrait ? 22 : 21.5) * M.zoom;
  camera.position.set(camTarget.x * 0.92, hgt, camTarget.z * 0.6 + back);
  camera.lookAt(camTarget.x, 0, camTarget.z - (portrait ? 0 : 1.5));
  followShadow(camTarget.x, camTarget.z * 0.6);
}
function applyQuality() {
  const hi = settings.quality !== 'medium';
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, hi ? 2 : 1.25));
  const size = hi ? 2048 : 1024;
  if (sun.shadow.mapSize.x !== size) { sun.shadow.mapSize.set(size, size); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
  resize();
}
function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.fov = w / h < 1 ? 62 : 40; camera.updateProjectionMatrix();
  if (postReady) setupPost();
}
addEventListener('resize', resize);

// =====================================================================
//  EFECTOS: post-procesado (bloom, color, viñeta), 3D anaglifo,
//  ambientes (noche/día/lluvia), red que se mueve, partículas, temblor
// =====================================================================
const FX = { on: false, shake: 0 };
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const fsScene = new THREE.Scene();
const fsQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
fsScene.add(fsQuad);
const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const brightMat = new THREE.ShaderMaterial({
  uniforms: { tSrc: { value: null }, uThr: { value: 1.0 } }, vertexShader: VS, depthTest: false, depthWrite: false,
  fragmentShader: `uniform sampler2D tSrc; uniform float uThr; varying vec2 vUv;
    void main(){ vec3 c = texture2D(tSrc, vUv).rgb; float l = max(max(c.r,c.g),c.b);
      gl_FragColor = vec4(c * smoothstep(uThr, uThr * 1.6, l), 1.0); }` });
const blurMat = new THREE.ShaderMaterial({
  uniforms: { tSrc: { value: null }, uDir: { value: new THREE.Vector2() } }, vertexShader: VS, depthTest: false, depthWrite: false,
  fragmentShader: `uniform sampler2D tSrc; uniform vec2 uDir; varying vec2 vUv;
    void main(){ vec3 s = texture2D(tSrc, vUv).rgb * 0.227;
      s += (texture2D(tSrc, vUv + uDir * 1.385).rgb + texture2D(tSrc, vUv - uDir * 1.385).rgb) * 0.316;
      s += (texture2D(tSrc, vUv + uDir * 3.231).rgb + texture2D(tSrc, vUv - uDir * 3.231).rgb) * 0.070;
      gl_FragColor = vec4(s, 1.0); }` });
const finalMat = new THREE.ShaderMaterial({
  uniforms: { tScene: { value: null }, tLeft: { value: null }, tB1: { value: null }, tB2: { value: null }, tB3: { value: null },
    uBloom: { value: 0.55 }, uExp: { value: 1.1 }, uSat: { value: 0.98 }, uAna: { value: 0 }, uVig: { value: 0.35 }, uTime: { value: 0 } },
  vertexShader: VS, depthTest: false, depthWrite: false,
  fragmentShader: `uniform sampler2D tScene, tLeft, tB1, tB2, tB3; uniform float uBloom, uExp, uSat, uAna, uVig, uTime; varying vec2 vUv;
    vec3 aces(vec3 x){ x *= uExp * 0.6; return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
    vec3 grade(vec3 c){ float l = dot(c, vec3(0.2126,0.7152,0.0722)); c = mix(vec3(l), c, uSat);
      c = c * c * (3.0 - 2.0 * c) * 0.15 + c * 0.85; return c; }
    vec3 toSRGB(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0/2.4)) - 0.055, step(0.0031308, c)); }
    vec3 shade(vec3 hdr){ vec3 b = texture2D(tB1, vUv).rgb + texture2D(tB2, vUv).rgb * 0.8 + texture2D(tB3, vUv).rgb * 0.6;
      return toSRGB(grade(aces(hdr + b * uBloom))); }
    void main(){
      vec3 c = shade(texture2D(tScene, vUv).rgb);
      if (uAna > 0.5) { vec3 l = shade(texture2D(tLeft, vUv).rgb);
        float gl = dot(l, vec3(0.299,0.587,0.114)); c = vec3(gl, c.g, c.b); }
      vec2 d = vUv - 0.5; c *= 1.0 - uVig * smoothstep(0.35, 0.85, length(d * vec2(1.25, 1.0)));
      float n = fract(sin(dot(vUv * 1000.0 + uTime, vec2(12.9898,78.233))) * 43758.5453);
      c += (n - 0.5) / 255.0;
      gl_FragColor = vec4(c, 1.0); }` });

let rtMain = null, rtLeft = null, rtB = [];
function makeRT(w, h, samples) {
  const t = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: samples || 0 });
  t.texture.minFilter = t.texture.magFilter = THREE.LinearFilter; return t;
}
function setupPost() {
  [rtMain, rtLeft, ...rtB.flat()].forEach(t => t && t.dispose());
  rtMain = rtLeft = null; rtB = [];
  FX.on = settings.quality !== 'medium' && renderer.capabilities.isWebGL2;
  renderer.toneMapping = FX.on ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping;
  if (!FX.on) return;
  const sz = new THREE.Vector2(); renderer.getDrawingBufferSize(sz);
  rtMain = makeRT(sz.x, sz.y, 4);
  if (settings.anaglyph) rtLeft = makeRT(sz.x, sz.y, 4);
  for (let i = 1; i <= 3; i++) { const w = Math.max(8, sz.x >> (i + 1)), h = Math.max(8, sz.y >> (i + 1)); rtB.push([makeRT(w, h), makeRT(w, h)]); }
}
function fsPass(mat, target) { fsQuad.material = mat; renderer.setRenderTarget(target); renderer.render(fsScene, fsCam); }
const _right = new V3(), _camPos = new V3(), _look = new V3();
function renderFrame(t) {
  if (!FX.on) {
    if (settings.anaglyph) { renderer.setRenderTarget(null); }
    renderer.render(scene, camera); return;
  }
  if (settings.anaglyph && rtLeft) {
    // 3D estéreo (gafas rojo/cian): cámara izquierda desplazada
    _camPos.copy(camera.position);
    camera.getWorldDirection(_look); _right.crossVectors(_look, camera.up).normalize();
    const sep = 0.45;
    const tgt = _camPos.clone().addScaledVector(_look, 24);
    camera.position.addScaledVector(_right, -sep); camera.lookAt(tgt);
    renderer.setRenderTarget(rtLeft); renderer.render(scene, camera);
    camera.position.copy(_camPos).addScaledVector(_right, sep); camera.lookAt(tgt);
    renderer.setRenderTarget(rtMain); renderer.render(scene, camera);
    camera.position.copy(_camPos); camera.lookAt(tgt);
  } else { renderer.setRenderTarget(rtMain); renderer.render(scene, camera); }
  // bloom: brillo -> 3 niveles desenfocados
  let src = rtMain.texture;
  rtB.forEach(([a, b], i) => {
    if (i === 0) { brightMat.uniforms.tSrc.value = src; fsPass(brightMat, a); }
    else { blurMat.uniforms.tSrc.value = src; blurMat.uniforms.uDir.value.set(0, 0); fsPass(blurMat, a); }
    blurMat.uniforms.tSrc.value = a.texture; blurMat.uniforms.uDir.value.set(1 / a.width, 0); fsPass(blurMat, b);
    blurMat.uniforms.tSrc.value = b.texture; blurMat.uniforms.uDir.value.set(0, 1 / a.height); fsPass(blurMat, a);
    src = a.texture;
  });
  const u = finalMat.uniforms;
  u.tScene.value = rtMain.texture; u.tLeft.value = rtLeft ? rtLeft.texture : rtMain.texture;
  u.tB1.value = rtB[0][0].texture; u.tB2.value = rtB[1][0].texture; u.tB3.value = rtB[2][0].texture;
  u.uAna.value = settings.anaglyph && rtLeft ? 1 : 0; u.uTime.value = t % 10;
  fsPass(finalMat, null);
}

// ---------- Ambientes ----------
const AMB = {
  night: { sky: ['#02040d', '#0b1838', '#25366a'], fog: 0x0e1a3a, sun: 2.8, sunCol: 0xfff6e8, hemi: 0.7, exp: 1.1, stars: true, glow: true, off: [-35, 85, 45], bloom: 0.6, thr: 1.1, rough: 0.88 },
  day: { sky: ['#2c6fd1', '#69a7ec', '#cfe6ff'], fog: 0xa9c9ee, sun: 4.2, sunCol: 0xfff0d6, hemi: 1.1, exp: 1.0, stars: false, glow: false, off: [-70, 62, 38], bloom: 0.35, thr: 1.6, rough: 0.88 },
  rain: { sky: ['#1a1f29', '#2b3442', '#4a5568'], fog: 0x3a4250, sun: 1.6, sunCol: 0xdfe8ff, hemi: 0.8, exp: 1.0, stars: false, glow: true, off: [-35, 85, 45], bloom: 0.75, thr: 0.9, rough: 0.45, rain: true },
};
let curAmb = null;
function applyAmbience(name) {
  if (name === 'random') name = ['night', 'day', 'rain'][(Math.random() * 3) | 0];
  const a = AMB[name] || AMB.night; curAmb = name;
  const [c, x] = mkCanvas(4, 512), g = x.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, a.sky[0]); g.addColorStop(0.55, a.sky[1]); g.addColorStop(1, a.sky[2]);
  x.fillStyle = g; x.fillRect(0, 0, 4, 512);
  if (scene.background && scene.background.dispose) scene.background.dispose();
  scene.background = canvasTex(c);
  scene.fog.color.set(a.fog); scene.fog.near = a.rain ? 90 : 220; scene.fog.far = a.rain ? 380 : 700;
  sun.intensity = a.sun; sun.color.set(a.sunCol); hemi.intensity = a.hemi;
  SUN_OFF.set(...a.off);
  starField.visible = a.stars; glows.forEach(gw => gw.visible = a.glow);
  finalMat.uniforms.uExp.value = a.exp; finalMat.uniforms.uBloom.value = a.bloom; brightMat.uniforms.uThr.value = a.thr;
  renderer.toneMappingExposure = a.exp;
  pitch.material.roughness = a.rough; pitch.material.envMapIntensity = a.rain ? 0.9 : 0.35;
  rain.visible = !!a.rain; Sfx.setRain(a.rain && M ? 0.18 : 0);
}

// ---------- Lluvia ----------
const RAIN_N = 2600;
const rain = (() => {
  const pos = new Float32Array(RAIN_N * 6);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xaab8cc, transparent: true, opacity: 0.38, fog: false }));
  l.frustumCulled = false; l.visible = false; scene.add(l);
  l.userData.drops = Array.from({ length: RAIN_N }, () => [rand(-40, 40), rand(0, 30), rand(-30, 30)]);
  return l;
})();
function updateRain(dt) {
  if (!rain.visible) return;
  const c = camera.position, p = rain.geometry.attributes.position.array, d = rain.userData.drops;
  for (let i = 0; i < RAIN_N; i++) {
    const r = d[i]; r[1] -= 24 * dt; r[0] += 2 * dt;
    if (r[1] < 0) { r[0] = rand(-40, 40); r[1] = rand(22, 32); r[2] = rand(-30, 18); }
    const x = c.x + r[0], y = r[1], z = c.z - 18 + r[2];
    p[i * 6] = x; p[i * 6 + 1] = y; p[i * 6 + 2] = z; p[i * 6 + 3] = x - 0.08; p[i * 6 + 4] = y + 0.55; p[i * 6 + 5] = z;
  }
  rain.geometry.attributes.position.needsUpdate = true;
}

// ---------- Partículas de césped ----------
const TURF_N = 240;
const turf = (() => {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(TURF_N * 3).fill(-999), 3));
  const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: 0x4f7f2e, size: 0.07, transparent: true, opacity: 0.95 }));
  pts.frustumCulled = false; scene.add(pts);
  pts.userData.p = Array.from({ length: TURF_N }, () => ({ x: 0, y: -999, z: 0, vx: 0, vy: 0, vz: 0, life: 0 }));
  pts.userData.next = 0; return pts;
})();
function spawnTurf(x, z, power) {
  const n = Math.round(6 + power * 14), P = turf.userData.p;
  for (let i = 0; i < n; i++) {
    const q = P[turf.userData.next = (turf.userData.next + 1) % TURF_N];
    Object.assign(q, { x: x + rand(-0.15, 0.15), y: 0.05, z: z + rand(-0.15, 0.15), vx: rand(-1.5, 1.5), vy: rand(1.5, 3.5) * (0.5 + power), vz: rand(-1.5, 1.5), life: rand(0.5, 0.9) });
  }
}
function updateTurf(dt) {
  const P = turf.userData.p, a = turf.geometry.attributes.position.array;
  for (let i = 0; i < TURF_N; i++) {
    const q = P[i];
    if (q.life > 0) { q.life -= dt; q.vy -= 9.8 * dt; q.x += q.vx * dt; q.y = Math.max(0.01, q.y + q.vy * dt); q.z += q.vz * dt; if (q.life <= 0) q.y = -999; }
    a[i * 3] = q.x; a[i * 3 + 1] = q.y; a[i * 3 + 2] = q.z;
  }
  turf.geometry.attributes.position.needsUpdate = true;
}

// ---------- Red que se deforma ----------
function hitNet(side, z, y) {
  const n = nets[side > 0 ? 0 : 1]; if (!n) return;
  n.hit = { lx: -z, ly: y - GH / 2, t: 0 };
}
function updateNets(dt) {
  nets.forEach(n => {
    if (!n.hit) return;
    n.hit.t += dt;
    const pos = n.mesh.geometry.attributes.position, b = n.base, t = n.hit.t;
    const amp = 0.9 * Math.exp(-t * 2.2) * Math.cos(t * 9) * n.side;
    for (let i = 0; i < pos.count; i++) {
      const dx = b[i * 3] - n.hit.lx, dy = b[i * 3 + 1] - n.hit.ly;
      pos.array[i * 3 + 2] = amp * Math.exp(-(dx * dx + dy * dy) / 1.4);
    }
    pos.needsUpdate = true;
    if (t > 2.5) { n.hit = null; for (let i = 0; i < pos.count; i++) pos.array[i * 3 + 2] = 0; pos.needsUpdate = true; }
  });
}
function shakeCamera(dt) {
  if (FX.shake <= 0) return;
  FX.shake = Math.max(0, FX.shake - dt * 0.8);
  const s = FX.shake * FX.shake;
  camera.position.x += (Math.random() - 0.5) * s * 0.9; camera.position.y += (Math.random() - 0.5) * s * 0.6;
}

postReady = true; resize(); applyQuality(); applyAmbience(settings.ambience);

// ---------- Confeti en los goles ----------
const CONF_N = 700;
const confetti = (() => {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(CONF_N * 3).fill(-999), 3));
  g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(CONF_N * 3), 3));
  const pts = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.35, vertexColors: true, transparent: true, opacity: 0.95 }));
  pts.frustumCulled = false; scene.add(pts);
  pts.userData.p = Array.from({ length: CONF_N }, () => ({ x: 0, y: -999, z: 0, vx: 0, vy: 0, life: 0, ph: Math.random() * 6 }));
  return pts;
})();
function spawnConfetti(side, kit) {
  const P = confetti.userData.p, col = confetti.geometry.attributes.color, c = new THREE.Color(), cols = [kit.p, kit.s, '#ffffff', '#facc15'];
  P.forEach((q, i) => {
    Object.assign(q, { x: side * rand(HL + 6, HL + 24), y: rand(12, 26), z: rand(-32, 32), vx: -side * rand(0.5, 3), vy: rand(-1, 2), life: rand(3, 5.5) });
    c.set(cols[i % 4]); col.setXYZ(i, c.r, c.g, c.b);
  });
  col.needsUpdate = true;
}
function updateConfetti(dt) {
  const P = confetti.userData.p, a = confetti.geometry.attributes.position.array;
  let any = false;
  for (let i = 0; i < CONF_N; i++) {
    const q = P[i];
    if (q.life > 0) { any = true; q.life -= dt; q.vy = Math.max(q.vy - 3 * dt, -2.2); q.ph += dt * 6; q.x += (q.vx + Math.sin(q.ph) * 0.8) * dt; q.y += q.vy * dt; q.z += Math.cos(q.ph) * 0.8 * dt; if (q.life <= 0 || q.y < 0) { q.y = -999; q.life = 0; } }
    a[i * 3] = q.x; a[i * 3 + 1] = q.y; a[i * 3 + 2] = q.z;
  }
  if (any || confetti.userData.dirty) { confetti.geometry.attributes.position.needsUpdate = true; confetti.userData.dirty = any; }
}

// ---------- Videomarcadores ----------
const [jc, jx] = mkCanvas(512, 256);
const jumboTex = canvasTex(jc);
[1, -1].forEach(side => {
  const frame = new THREE.Mesh(new THREE.BoxGeometry(17.5, 9.5, 0.6), new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.5, roughness: 0.4 }));
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(16, 8), new THREE.MeshBasicMaterial({ map: jumboTex, toneMapped: false }));
  const x = side * 79.2;
  frame.position.set(x + side * 0.4, 25, 0); frame.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
  scr.position.set(x, 25, 0); scr.rotation.y = frame.rotation.y;
  scene.add(frame, scr);
});
let jumboKey = '';
function updateJumbo(t) {
  const H = M.teams[M.homeIdx], A = M.teams[1 - M.homeIdx];
  const goal = M.state === 'goal' || M.state === 'replay';
  const key = `${H.score}-${A.score}-${Math.floor(M.time / M.length * 90)}-${goal ? Math.floor(t * 3) % 2 : 'n'}`;
  if (key === jumboKey) return; jumboKey = key;
  const x = jx;
  x.fillStyle = '#05070d'; x.fillRect(0, 0, 512, 256);
  x.textAlign = 'center'; x.textBaseline = 'middle';
  if (goal && Math.floor(t * 3) % 2 === 0) {
    x.fillStyle = '#facc15'; x.font = 'italic 900 120px system-ui, sans-serif'; x.fillText('¡GOL!', 256, 128);
  } else {
    x.fillStyle = H.kit.p; x.fillRect(20, 40, 18, 90); x.fillStyle = A.kit.p; x.fillRect(474, 40, 18, 90);
    x.fillStyle = '#fff'; x.font = '900 64px system-ui, sans-serif';
    x.fillText(H.data.short, 120, 86); x.fillText(A.data.short, 392, 86);
    x.font = '900 96px system-ui, sans-serif'; x.fillText(`${H.score}-${A.score}`, 256, 90);
    x.fillStyle = '#22d3ee'; x.font = '800 44px system-ui, sans-serif'; x.fillText(Math.floor(M.time / M.length * 90) + "'", 256, 200);
  }
  jumboTex.needsUpdate = true;
}

// ---------- Minimapa ----------
const mini = $('#mini'), mx = mini.getContext('2d');
function drawMini() {
  const W = mini.width, H = mini.height, sx = W / 110, sz = H / 72;
  const P = (x, z) => [(x + 55) * sx, (z + 36) * sz];
  mx.fillStyle = 'rgba(20,70,30,0.85)'; mx.fillRect(0, 0, W, H);
  mx.strokeStyle = 'rgba(255,255,255,0.5)'; mx.lineWidth = 1;
  let [a, b] = P(-HL, -HW); mx.strokeRect(a, b, 105 * sx, 68 * sz);
  [a, b] = P(0, -HW); mx.beginPath(); mx.moveTo(a, b); mx.lineTo(a, b + 68 * sz); mx.stroke();
  [a, b] = P(0, 0); mx.beginPath(); mx.arc(a, b, 9.15 * sx, 0, 7); mx.stroke();
  mx.strokeRect(...P(-HL, -20.16), 16.5 * sx, 40.32 * sz); mx.strokeRect(...P(HL - 16.5, -20.16), 16.5 * sx, 40.32 * sz);
  M.teams.forEach(T => T.players.forEach(p => {
    const [x, y] = P(p.pos.x, p.pos.z);
    mx.fillStyle = T.kit.p; mx.beginPath(); mx.arc(x, y, 3.4, 0, 7); mx.fill();
    mx.strokeStyle = p === M.controlled ? '#facc15' : 'rgba(0,0,0,.6)'; mx.lineWidth = p === M.controlled ? 2 : 1; mx.stroke();
  }));
  const [bx, by] = P(ball.pos.x, ball.pos.z);
  mx.fillStyle = '#fff'; mx.beginPath(); mx.arc(bx, by, 2.4, 0, 7); mx.fill();
}

// =====================================================================
//  BUCLE PRINCIPAL
// =====================================================================
let last = performance.now(), clockT = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const rdt = Math.min((now - last) / 1000, 0.05); last = now; clockT += rdt;
  if (slowT > 0 && !paused) slowT -= rdt;
  const dt = slowT > 0 ? rdt * 0.28 : rdt;
  if (M && !paused) { updateMatch(dt); }
  animatePlayers(paused ? 0 : dt, clockT);
  updateConfetti(rdt); if (M && !paused) updateJumbo(clockT);
  if (M && !paused && (M.state === 'play' || M.state === 'goal')) recordFrame();
  animateCrowd(dt, clockT);
  updateCamera(rdt); shakeCamera(rdt);
  updateRain(dt); updateTurf(dt); updateNets(dt);
  renderFrame(clockT);
  if (M && !paused) drawMini();
}
requestAnimationFrame(frame);

// =====================================================================
//  LIGA
// =====================================================================
const CAREER_KEY = 'f3d_career';
let career = store.get(CAREER_KEY);
const saveCareer = () => store.set(CAREER_KEY, career);

function makeFixtures(ids) {
  const n = ids.length, arr = ids.slice(), rounds = [];
  for (let r = 0; r < n - 1; r++) {
    const pairs = [];
    for (let i = 0; i < n / 2; i++) { const a = arr[i], b = arr[n - 1 - i]; pairs.push(r % 2 ? [b, a] : [a, b]); }
    rounds.push(pairs);
    arr.splice(1, 0, arr.pop());
  }
  return rounds.concat(rounds.map(rs => rs.map(([a, b]) => [b, a])));
}
function newCareer(leagueId, teamId) {
  const L = LEAGUES.find(l => l.id === leagueId);
  const ids = L.teams.map(t => t.id).sort(() => Math.random() - 0.5);
  const table = {}; ids.forEach(id => table[id] = { pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0, pts: 0 });
  career = { league: leagueId, team: teamId, round: 0, fixtures: makeFixtures(ids), table, last: [], scorers: {}, season: (career && career.season ? career.season + 1 : 1) };
  saveCareer();
}
function poisson(l) { const L = Math.exp(-l); let k = 0, p = 1; do { k++; p *= Math.random(); } while (p > L); return k - 1; }
const SCORE_W = [0, 0.15, 0.25, 0.25, 0.15, 1, 0.5, 1.2, 2.4, 4, 2.4];
function pickScorer(teamId) {
  const t = ALL[teamId], tot = SCORE_W.reduce((a, b) => a + b, 0); let r = Math.random() * tot;
  for (let i = 0; i < 11; i++) { r -= SCORE_W[i]; if (r <= 0) return t.players[i][1]; }
  return t.players[9][1];
}
function simMatch(h, a) {
  const rh = ALL[h].rating, ra = ALL[a].rating;
  return [poisson(1.35 * Math.exp((rh - ra) / 10) * 1.08), poisson(1.35 * Math.exp((ra - rh) / 10) * 0.92)];
}
function applyResult(h, a, hg, ag, scorers) {
  const T = career.table, H = T[h], A = T[a];
  H.pj++; A.pj++; H.gf += hg; H.gc += ag; A.gf += ag; A.gc += hg;
  if (hg > ag) { H.g++; A.p++; H.pts += 3; } else if (hg < ag) { A.g++; H.p++; A.pts += 3; } else { H.e++; A.e++; H.pts++; A.pts++; }
  scorers.forEach(([tid, name]) => { const k = tid + '|' + name; career.scorers[k] = (career.scorers[k] || 0) + 1; });
  career.last.push([h, a, hg, ag]);
}
function sortedTable() {
  return Object.entries(career.table).sort((x, y) => y[1].pts - x[1].pts || (y[1].gf - y[1].gc) - (x[1].gf - x[1].gc) || y[1].gf - x[1].gf);
}
function userFixture() { const r = career.fixtures[career.round]; return r && r.find(f => f.includes(career.team)); }
function finishRound(userResult) {
  career.last = [];
  career.fixtures[career.round].forEach(([h, a]) => {
    if (userResult && h === userResult.h && a === userResult.a) { applyResult(h, a, userResult.hg, userResult.ag, userResult.scorers); return; }
    const [hg, ag] = simMatch(h, a);
    const sc = []; for (let i = 0; i < hg; i++) sc.push([h, pickScorer(h)]); for (let i = 0; i < ag; i++) sc.push([a, pickScorer(a)]);
    applyResult(h, a, hg, ag, sc);
  });
  career.round++;
  saveCareer();
}

// =====================================================================
//  INTERFAZ
// =====================================================================
const screens = ['#scrMenu', '#scrTeams', '#scrLeague', '#scrHelp', '#scrPause', '#scrResult'];
function showScreen(id) {
  screens.forEach(s => $(s).classList.toggle('hidden', s !== id));
  if (id && id !== '#scrPause') { $('#hud').classList.add('hidden'); $('#touch').classList.add('hidden'); }
  $('#rotateHint').classList.toggle('hidden', !(isTouch && !id && M));
}
function shirtCSS(kit) {
  const p = kit.p, s = kit.s;
  if (kit.pattern === 'stripes') return `repeating-linear-gradient(90deg, ${p} 0 7px, ${s} 7px 14px)`;
  if (kit.pattern === 'halves') return `linear-gradient(90deg, ${p} 50%, ${s} 50%)`;
  if (kit.pattern === 'hoops') return `repeating-linear-gradient(0deg, ${p} 0 7px, ${s} 7px 14px)`;
  if (kit.pattern === 'sleeves') return `linear-gradient(90deg, ${s} 18%, ${p} 18% 82%, ${s} 82%)`;
  if (kit.pattern === 'band') return `linear-gradient(180deg, ${p} 32%, ${s} 32% 58%, ${p} 58%)`;
  if (kit.pattern === 'sash') return `linear-gradient(135deg, ${p} 38%, ${s} 38% 60%, ${p} 60%)`;
  return p;
}
const stars = r => '★'.repeat(clamp(Math.round((r - 70) / 4), 1, 5)) + '☆'.repeat(5 - clamp(Math.round((r - 70) / 4), 1, 5));

let selMode = 'quick', selStep = 1, selUser = null, selLeague = LEAGUES[0].id;
function openTeams(mode) {
  selMode = mode; selStep = 1; selUser = null;
  renderTeams(); showScreen('#scrTeams');
}
function renderTeams() {
  $('#teamsTitle').textContent = selMode === 'league' ? 'Modo Liga · elige liga y equipo' : (selStep === 1 ? 'Elige tu equipo' : 'Elige el rival');
  const tabs = $('#leagueTabs'); tabs.innerHTML = '';
  LEAGUES.forEach(L => {
    const t = document.createElement('div'); t.className = 'tab' + (L.id === selLeague ? ' active' : '');
    t.textContent = L.name; t.onclick = () => { selLeague = L.id; renderTeams(); }; tabs.appendChild(t);
  });
  const grid = $('#teamGrid'); grid.innerHTML = '';
  LEAGUES.find(l => l.id === selLeague).teams.forEach(t => {
    const c = document.createElement('div'); c.className = 'card' + (selStep === 2 && t.id === selUser ? ' disabled' : '');
    c.innerHTML = `<div class="shirt" style="background:${shirtCSS(t.kit)}"></div><div><div class="nm">${t.name}</div><div class="rt"><span class="stars">${stars(t.rating)}</span> ${t.rating}</div></div>`;
    c.onclick = () => pickTeam(t.id);
    grid.appendChild(c);
  });
}
function pickTeam(id) {
  Sfx.init();
  if (selMode === 'league') { newCareer(selLeague, id); openLeague(); return; }
  if (selStep === 1) { selUser = id; selStep = 2; renderTeams(); return; }
  startMatch(selUser, id, {});
}

let lgTab = 'res';
function openLeague() {
  if (!career) { showScreen('#scrMenu'); return; }
  const L = LEAGUES.find(l => l.id === career.league), me = ALL[career.team];
  $('#lgTitle').innerHTML = `${L.name} <span class="muted">· Temporada ${career.season || 1} · ${me.name}</span>`;
  const rows = sortedTable();
  let html = '<tr><th>#</th><th style="text-align:left">Equipo</th><th>PJ</th><th>G</th><th>E</th><th>P</th><th>GF</th><th>GC</th><th>DG</th><th>Pts</th></tr>';
  rows.forEach(([id, s], i) => {
    const t = ALL[id];
    html += `<tr class="${id === career.team ? 'me' : ''}"><td>${i + 1}</td><td class="tn"><span class="dot" style="background:${shirtCSS(t.kit)}"></span>${t.name}</td><td>${s.pj}</td><td>${s.g}</td><td>${s.e}</td><td>${s.p}</td><td>${s.gf}</td><td>${s.gc}</td><td>${s.gf - s.gc}</td><td><b>${s.pts}</b></td></tr>`;
  });
  $('#lgTable').innerHTML = html;
  const total = career.fixtures.length, fx = userFixture();
  $('#lgChamp').innerHTML = '';
  if (!fx) {
    const champ = ALL[rows[0][0]], pos = rows.findIndex(r => r[0] === career.team) + 1;
    $('#lgChamp').innerHTML = `<div class="champ">🏆 Campeón: ${champ.name}</div>`;
    $('#lgFixture').innerHTML = `<div>${pos === 1 ? '¡Has ganado la liga! 🎉' : `Terminaste en la posición ${pos}.`}</div><div style="margin-top:12px"><button class="btn primary" id="lgNewSeason">Nueva temporada</button></div>`;
    $('#lgNewSeason').onclick = () => { newCareer(career.league, career.team); openLeague(); };
  } else {
    const [h, a] = fx, H = ALL[h], A = ALL[a];
    $('#lgFixture').innerHTML = `<div class="muted">Jornada ${career.round + 1} de ${total}</div>
      <div class="vs"><span class="dot" style="width:18px;height:18px;background:${shirtCSS(H.kit)}"></span>${H.short}<span class="muted">vs</span>${A.short}<span class="dot" style="width:18px;height:18px;background:${shirtCSS(A.kit)}"></span></div>
      <div class="muted">${h === career.team ? 'Juegas en casa' : 'Juegas fuera'} · ${H.name} – ${A.name}</div>
      <div class="row" style="margin-top:12px;justify-content:center"><button class="btn primary" id="lgPlay">⚽ Jugar</button><button class="btn small center" id="lgSim">Simular</button></div>`;
    $('#lgPlay').onclick = () => { const opp = h === career.team ? a : h; startMatch(career.team, opp, { career: true, userHome: h === career.team }); };
    $('#lgSim').onclick = () => { finishRound(null); openLeague(); };
  }
  renderLgSide();
  showScreen('#scrLeague');
}
function renderLgSide() {
  document.querySelectorAll('#scrLeague .tabs .tab').forEach(t => t.classList.toggle('active', t.dataset.t === lgTab));
  const el = $('#lgSide');
  if (lgTab === 'res') {
    el.innerHTML = career.last.length ? career.last.map(([h, a, hg, ag]) => `${ALL[h].name} <b>${hg} - ${ag}</b> ${ALL[a].name}`).join('<br>') : '<span class="muted">Aún no se ha jugado ninguna jornada.</span>';
  } else {
    const list = Object.entries(career.scorers).sort((a, b) => b[1] - a[1]).slice(0, 10);
    el.innerHTML = list.length ? list.map(([k, g], i) => { const [tid, n] = k.split('|'); return `${i + 1}. ${n} <span class="muted">(${ALL[tid].short})</span> — <b>${g}</b>`; }).join('<br>') : '<span class="muted">Sin goles todavía.</span>';
  }
}
document.querySelectorAll('#scrLeague .tabs .tab').forEach(t => t.onclick = () => { lgTab = t.dataset.t; renderLgSide(); });

function endMatch() {
  const H = M.teams[M.homeIdx], A = M.teams[1 - M.homeIdx];
  $('#resScore').innerHTML = `<span class="dot" style="width:18px;height:18px;background:${H.kit.p}"></span>${H.data.short} ${H.score} - ${A.score} ${A.data.short}<span class="dot" style="width:18px;height:18px;background:${A.kit.p}"></span>`;
  $('#resScorers').innerHTML = M.scorers.length ? M.scorers.map(s => `⚽ ${s.minute}' ${s.name} <span class="muted">(${ALL[s.scorerTeamName].short})</span>`).join('<br>') : '<span class="muted">Sin goles</span>';
  if (M.career && career) {
    const scorers = M.scorers.filter(s => s.player).map(s => [s.scorerTeamName, s.player]);
    finishRound({ h: H.data.id, a: A.data.id, hg: H.score, ag: A.score, scorers });
  }
  const wasCareer = M.career;
  $('#resNext').onclick = () => { disposeMatch(); Sfx.setCrowd(0.12, 1); wasCareer ? openLeague() : showScreen('#scrMenu'); refreshMenu(); };
  M.state = 'done';
  showScreen('#scrResult');
}

function togglePause() {
  if (!M || M.state === 'done') return;
  paused = !paused;
  if (paused) { showScreen('#scrPause'); $('#hud').classList.add('hidden'); }
  else { showScreen(null); $('#hud').classList.remove('hidden'); if (isTouch) $('#touch').classList.remove('hidden'); }
}
$('#pauseBtn').onclick = togglePause;
$('#pResume').onclick = togglePause;
$('#pQuit').onclick = () => { const c = M && M.career; paused = false; disposeMatch(); Sfx.setCrowd(0.12, 1); c ? openLeague() : showScreen('#scrMenu'); refreshMenu(); };

function refreshMenu() {
  $('#mContinue').classList.toggle('hidden', !career);
  $('#optAmb').value = settings.ambience; $('#optAna').checked = settings.anaglyph; $('#optGfx').value = settings.quality; $('#optDur').value = settings.duration; $('#optDiff').value = settings.difficulty; $('#optSound').checked = settings.sound;
}
$('#mQuick').onclick = () => openTeams('quick');
$('#mLeague').onclick = () => openTeams('league');
$('#mContinue').onclick = () => openLeague();
$('#mHelp').onclick = () => showScreen('#scrHelp');
$('#helpBack').onclick = () => showScreen('#scrMenu');
$('#teamsBack').onclick = () => { if (selMode === 'quick' && selStep === 2) { selStep = 1; renderTeams(); } else showScreen('#scrMenu'); };
$('#lgBack').onclick = () => { showScreen('#scrMenu'); refreshMenu(); };
let resetArmed = false;
$('#lgReset').onclick = () => {
  const b = $('#lgReset');
  if (!resetArmed) { resetArmed = true; b.textContent = '¿Seguro? Pulsa otra vez para borrar la liga'; setTimeout(() => { resetArmed = false; b.textContent = 'Abandonar liga'; }, 4000); return; }
  resetArmed = false; b.textContent = 'Abandonar liga';
  career = null; saveCareer(); showScreen('#scrMenu'); refreshMenu();
};
$('#optGfx').onchange = e => { settings.quality = e.target.value; if (settings.quality === 'medium') { settings.anaglyph = false; $('#optAna').checked = false; } saveSettings(); applyQuality(); };
$('#optAmb').onchange = e => { settings.ambience = e.target.value; saveSettings(); applyAmbience(settings.ambience); };
$('#optAna').onchange = e => { settings.anaglyph = e.target.checked; saveSettings(); if (settings.anaglyph && settings.quality === 'medium') { settings.quality = 'high'; $('#optGfx').value = 'high'; saveSettings(); } applyQuality(); };
$('#optDur').onchange = e => { settings.duration = +e.target.value; saveSettings(); };
$('#optDiff').onchange = e => { settings.difficulty = +e.target.value; saveSettings(); };
$('#optSound').onchange = e => { settings.sound = e.target.checked; saveSettings(); if (!settings.sound) Sfx.setCrowd(0, 0.1); };
refreshMenu();

// Exponer para pruebas
window.__f3d = { get M() { return M; }, ball, startMatch, settings,
  step(n, dt = 1 / 60) { for (let i = 0; i < n && M && M.state !== 'done'; i++) { updateMatch(dt); animatePlayers(dt, i * dt); if (M && (M.state === 'play' || M.state === 'goal')) recordFrame(); } },
  actionDown, actionUp, DEBUG, foul: (a, b) => foul(a, b) };
})();

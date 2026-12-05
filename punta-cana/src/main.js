import { NET, hostRoom, joinRoom, leaveRoom, updateNet, goToFriend, playOnline, netChat, voiceToggle, voiceSpeaking, VOICE } from './net.js';
import { initCoop, updateCoop } from './coop.js';
import { updateInteriors } from './interiors.js';
import { updateBase, buildBase } from './base.js';
import { initWheel, updateWheel } from './wheel.js';
import { playTrailer, updateTrailer } from './trailer.js';
import * as THREE from 'three';
import { G } from './state.js';
import { rayBlocked3D } from './collision.js';
import { initInput, endFrame, wasPressed, clearInput, keys, mouse } from './input.js';
import { updateCine } from './cine.js';
import { buildWorld, createEnvironment, LOC, groundHeight, floorY, updateTrafficLights } from './world.js';
import { initRobbery, updateRobbery } from './robbery.js';
import { fire } from './effects.js';
import { initEffects, updateEffects } from './effects.js';
import { Player } from './player.js';
import { initAI, updateAI, setPoliceHooks, Ped } from './ai.js';
import { vehicleInteractions, Vehicle } from './vehicles.js';
import { HUD } from './hud.js';
import { initMissions, updateMissions, failMission, MISSION_COUNT } from './missions.js';
import { initAudio, setEngine, setWaves, sfx, toggleMute, setSkid } from './audio.js';
import { WEAPONS, updateProjectiles } from './weapons.js';
import { setWanted } from './combat.js';
import { fmtMoney, clamp } from './util.js';
import { isTouchDevice, initTouch, updateTouch, resetTouch, updateDriveKeys } from './touch.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { initPhone, openPhone } from './phone.js';
import { updatePockets, pocketRoom } from './pockets.js';
import { initProperty, updateProperty, loadProps, propsSave } from './property.js';

// Corrección de color: un poco más de contraste y saturación + viñeta suave
const GradeShader = {
  uniforms: { tDiffuse: { value: null }, sat: { value: 1.1 }, contrast: { value: 1.08 }, vig: { value: 0.36 }, speed: { value: 0 }, px: { value: new THREE.Vector2(1 / 1920, 1 / 1080) }, sunUv: { value: new THREE.Vector2(0.5, 0.5) }, flare: { value: 0 }, aspect: { value: 1.78 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float sat, contrast, vig, speed, flare, aspect; uniform vec2 px, sunUv; varying vec2 vUv;
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      // sensación de velocidad: desenfoque radial y aberración de color en los bordes cuando vas muy rápido
      if (speed > 0.01) {
        vec2 dir = vUv - 0.5; float edge = smoothstep(0.12, 0.55, length(dir)) * speed;
        vec3 acc = c.rgb;
        for (int i = 1; i < 7; i++) acc += texture2D(tDiffuse, vUv - dir * float(i) * 0.011 * edge).rgb;
        c.rgb = acc / 7.0;
        c.r = mix(c.r, texture2D(tDiffuse, vUv + dir * 0.006 * edge).r, edge);
        c.b = mix(c.b, texture2D(tDiffuse, vUv - dir * 0.006 * edge).b, edge);
      }
      // enfoque suave (más nitidez en bordes y texturas)
      vec3 blur = (texture2D(tDiffuse, vUv + vec2(px.x, 0.0)).rgb + texture2D(tDiffuse, vUv - vec2(px.x, 0.0)).rgb + texture2D(tDiffuse, vUv + vec2(0.0, px.y)).rgb + texture2D(tDiffuse, vUv - vec2(0.0, px.y)).rgb) * 0.25;
      c.rgb = clamp(c.rgb + (c.rgb - blur) * 0.35, 0.0, 1.0);
      float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
      vec3 col = mix(vec3(l), c.rgb, sat);
      col = (col - 0.5) * contrast + 0.5;
      // tono de cine: sombras un poco frías, luces cálidas
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col += mix(vec3(-0.012, 0.0, 0.02), vec3(0.025, 0.012, -0.015), smoothstep(0.2, 0.8, lum));
      // destello del sol: brillo, rayos suaves y reflejos de lente en la línea sol-centro
      if (flare > 0.001) {
        vec2 a2 = vec2(aspect, 1.0);
        vec2 ds = (vUv - sunUv) * a2; float r = length(ds);
        float glow = exp(-r * 7.0) * 0.55 + exp(-r * 22.0) * 0.6;
        float ang = atan(ds.y, ds.x);
        float rays = pow(abs(sin(ang * 6.0 + 0.4)), 18.0) * exp(-r * 5.0) * 0.14;
        vec3 fc = vec3(1.0, 0.92, 0.78) * (glow + rays);
        vec2 axis = vec2(0.5) - sunUv;
        for (int i = 0; i < 4; i++) {
          float k = float(i) * 0.38 + 0.45;
          vec2 gp = sunUv + axis * k * 2.0;
          float gr = length((vUv - gp) * a2);
          float sz = 0.03 + float(i) * 0.025;
          float ring = smoothstep(sz, sz * 0.7, gr) * (0.10 - float(i) * 0.015);
          fc += ring * mix(vec3(0.5, 0.8, 1.0), vec3(1.0, 0.7, 0.5), float(i) / 3.0);
        }
        col += fc * flare;
      }
      vec2 d = vUv - 0.5; col *= 1.0 - vig * dot(d, d) * 1.6;
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), c.a);
    }`,
};

const canvas = document.getElementById('game');
const $ = (id) => document.getElementById(id);

// ---------- Guardado ----------
const SAVE_KEY = 'puntaCanaCalleYPlaya_v1';
function loadSave() {
  try { return JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch { return null; }
}
G.save = () => {
  const P = G.player;
  try { localStorage.setItem(SAVE_KEY, JSON.stringify({ money: G.money, progress: G.progress, owned: P.owned, ammo: P.ammo, clip: P.clip, hour: G.hour, props: propsSave(), medals: G.medals || {}, kills: G.killCount || 0 })); } catch { /* sin almacenamiento */ }
};

// ---------- Renderizador ----------
let renderer, env, clock, composer = null, bloom = null, headlight = null, gradePass = null;
const TOUCH = isTouchDevice();
function setupRenderer() {
  let q = null; try { q = localStorage.getItem('pcQuality'); } catch { /* */ }
  if (!q) q = TOUCH ? 'media' : 'alta';
  G.quality = q;
  renderer = new THREE.WebGLRenderer({ canvas, antialias: q !== 'baja', powerPreference: 'high-performance' });
  const dpr = { ultra: 2, alta: 1.75, media: TOUCH ? 1.5 : 1.25, baja: TOUCH ? 1 : 0.85 }[q] || 1.5;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, dpr));
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = q !== 'baja';
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  G.renderer = renderer;
  G.scene = new THREE.Scene();
  // luz de sirena (se crea desde el principio para no recompilar los shaders a mitad del juego)
  G.sirenLight = new THREE.PointLight(0xff0000, 0, 22, 2); G.scene.add(G.sirenLight);
  G.camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.3, 4000);
  addEventListener('resize', onResize);
}
// Posprocesado (resplandor de luces) solo en Ultra / Alta
function setupPost() {
  if (G.quality !== 'ultra' && G.quality !== 'alta') {
    // sin posprocesado (celulares): viñeta y color de cine con CSS (casi gratis)
    const v = document.createElement('div'); v.id = 'vignette'; canvas.after(v);
    document.body.classList.add('nopost');
    if (G.quality === 'baja') return;
    // Media (tablets): solo resplandor barato a baja resolución para que luces, neón y faros brillen
    const rtm = new THREE.WebGLRenderTarget(innerWidth * renderer.getPixelRatio(), innerHeight * renderer.getPixelRatio(), { type: THREE.HalfFloatType, samples: 2 });
    composer = new EffectComposer(renderer, rtm);
    composer.addPass(new RenderPass(G.scene, G.camera));
    bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth * 0.22, innerHeight * 0.22), 0.4, 0.5, 2.2);
    composer.addPass(bloom);
    composer.addPass(new OutputPass());
    return;
  }
  const rt = new THREE.WebGLRenderTarget(innerWidth * renderer.getPixelRatio(), innerHeight * renderer.getPixelRatio(), { type: THREE.HalfFloatType, samples: 4 });
  composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(G.scene, G.camera));
  if (G.quality === 'ultra') {
    // oclusión ambiental: sombras de contacto en esquinas, bajo los carros y entre edificios
    // (en Alta se calcula a media resolución y con menos muestras para que no pese tanto)
    const hq = G.quality === 'ultra', k = hq ? 1 : 0.5;
    const ao = new GTAOPass(G.scene, G.camera, Math.round(innerWidth * k), Math.round(innerHeight * k));
    ao.updateGtaoMaterial({ radius: 1.4, distanceExponent: 1, thickness: 1, scale: 1, samples: hq ? 16 : 8 });
    ao.blendIntensity = 0.9; G.aoPass = ao; G.aoK = k;
    composer.addPass(ao);
  }
  const scale = G.quality === 'ultra' ? 0.5 : 0.35;
  bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth * scale, innerHeight * scale), 0.4, 0.5, 2.2);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  gradePass = new ShaderPass(GradeShader);
  gradePass.uniforms.px.value.set(1 / (innerWidth * renderer.getPixelRatio()), 1 / (innerHeight * renderer.getPixelRatio()));
  composer.addPass(gradePass);
}
// destello del sol: posición en pantalla y si algún edificio lo tapa
const _sv = new THREE.Vector3(); let flareT = 0, flareVis = 0, flareTgt = 0;
function updateFlare() {
  const u = gradePass.uniforms, sd = G.sunDir;
  if (!sd || G.sunElev < 1 || G.pocketRoom && G.pocketRoom()) { u.flare.value *= 0.85; return; }
  const cp = G.camera.position;
  _sv.copy(sd).multiplyScalar(1000).add(cp).project(G.camera);
  const onScreen = _sv.z < 1 && Math.abs(_sv.x) < 1.25 && Math.abs(_sv.y) < 1.25;
  if (--flareT <= 0) {
    flareT = 4;
    flareTgt = onScreen && !rayBlocked3D(cp.x, cp.y, cp.z, sd.x, sd.y, sd.z, Math.min(700, (220 - cp.y) / Math.max(0.05, sd.y))) ? 1 : 0;
  }
  flareVis += (flareTgt - flareVis) * 0.2;
  const edge = 1 - Math.min(1, Math.max(0, Math.max(Math.abs(_sv.x), Math.abs(_sv.y)) - 0.85) / 0.4);
  u.sunUv.value.set(_sv.x * 0.5 + 0.5, _sv.y * 0.5 + 0.5);
  u.flare.value = flareVis * edge * Math.min(1, G.sunElev / 8) * (1 - G.night);
  u.aspect.value = innerWidth / innerHeight;
}
function onResize() {
  renderer.setSize(innerWidth, innerHeight);
  if (composer) composer.setSize(innerWidth, innerHeight);
  if (G.aoPass && G.aoK !== 1) G.aoPass.setSize(Math.round(innerWidth * G.aoK), Math.round(innerHeight * G.aoK));
  if (gradePass) gradePass.uniforms.px.value.set(1 / (innerWidth * renderer.getPixelRatio()), 1 / (innerHeight * renderer.getPixelRatio()));
  G.camera.aspect = innerWidth / innerHeight;
  G.camera.updateProjectionMatrix();
}
// Faro del carro del jugador (siempre existe para no recompilar shaders)
function setupHeadlight() {
  if (G.quality === 'baja') return;
  headlight = new THREE.SpotLight(0xfff1d6, 0, 70, 0.55, 0.45, 1.2);
  G.scene.add(headlight, headlight.target);
}
function updateHeadlight() {
  if (!headlight) return;
  const v = G.player.vehicle;
  const on = v && !v.dead && !v.isPlane && G.night > 0.35;
  headlight.intensity = on ? 260 * Math.min(1, (G.night - 0.35) * 3) : 0;
  if (!on) return;
  const sh = Math.sin(v.heading), ch = Math.cos(v.heading), L = v.spec.L / 2;
  headlight.position.set(v.pos.x + sh * L, v.pos.y + 0.9, v.pos.z + ch * L);
  headlight.target.position.set(v.pos.x + sh * (L + 25), v.pos.y - 1, v.pos.z + ch * (L + 25));
}

G.lockPointer = () => lockPointer();
function lockPointer() {
  if (mouse.free || G.touch) return;
  try { const r = canvas.requestPointerLock && canvas.requestPointerLock(); if (r && r.catch) r.catch(() => { mouse.free = true; }); if (!canvas.requestPointerLock) mouse.free = true; } catch { mouse.free = true; }
}

// ---------- Mapa grande (pausa el juego; tocar = marcar destino) ----------
function openMap() {
  if (G.uiOpen) return;
  G.uiOpen = true; G.mapOpen = true; clearInput(); resetTouch();
  document.exitPointerLock && document.exitPointerLock();
  HUD.showMap(true);
}
function closeMap() {
  if (!G.mapOpen) return;
  HUD.showMap(false); G.mapOpen = false; G.uiOpen = false; clearInput();
  lockPointer();
}
G.closeMap = closeMap; G.openMap = () => openMap();

// ---------- Paneles (armería, casas, concesionario, hangar, marina) ----------
let panelRender = null;
function openPanel(title, color, render) {
  G.uiOpen = true; clearInput(); resetTouch();
  document.exitPointerLock && document.exitPointerLock();
  $('shopTitle').textContent = title; $('shopTitle').style.color = color;
  $('shop').querySelector('.card').style.borderColor = color;
  panelRender = render;
  renderPanel();
  $('shop').classList.remove('hidden');
  $('shop').querySelector('.card').scrollTop = 0;
}
function closeShop() {
  $('shop').classList.add('hidden');
  G.uiOpen = false;
  lockPointer();
}
function renderPanel() {
  const list = $('shopList');
  list.innerHTML = '';
  const ui = {
    head(text) { const h = document.createElement('div'); h.className = 'shopHead'; h.textContent = text; list.appendChild(h); },
    note(html) { const h = document.createElement('p'); h.className = 'shopNote'; h.innerHTML = html; list.appendChild(h); },
    // fila con botón; si fn devuelve 'close' se cierra el panel
    row(name, desc, label, enabled, fn, cls) {
      const d = document.createElement('div'); d.className = 'shopRow';
      d.innerHTML = `<div><b>${name}</b><small>${desc}</small></div>`;
      const b = document.createElement('button'); b.textContent = label; if (cls) b.className = cls;
      b.disabled = !enabled;
      b.onclick = () => { const r = fn(); if (r === 'close') closeShop(); else renderPanel(); };
      d.appendChild(b); list.appendChild(d);
    },
    buy(name, desc, price, can, fn) {
      ui.row(name, desc, price ? fmtMoney(price) : 'Gratis', can && G.money >= price, () => { if (G.money < price) return; G.money -= price; sfx('cash'); return fn(); });
    },
  };
  panelRender(ui);
  $('shopMoney').textContent = fmtMoney(G.money);
}
G.openPanel = openPanel;
G.closePanel = closeShop;
function openShop() { openPanel('ARMERÍA', '#ff5050', renderArmory); }
function renderArmory(ui) {
  const P = G.player;
  const row = (name, desc, price, can, fn) => ui.buy(name, desc, price, can, fn);
  WEAPONS.forEach((w, i) => {
    if (w.melee) { if (w.buyOnce && !P.owned[i]) row(w.name, `Arma cuerpo a cuerpo · daño ${w.dmg}`, w.price, true, () => { P.owned[i] = true; }); return; }
    if (w.throw) { row(w.name, `+${w.ammoPack} granadas (tienes ${P.owned[i] ? P.clip[i] + P.ammo[i] : 0}) · explotan a los 2.5 s`, P.owned[i] ? w.ammoPrice : w.price, true, () => P.give(i, w.ammoPack)); return; }
    if (!P.owned[i]) row(w.name, `Daño ${w.dmg}${w.pellets ? '×' + w.pellets : ''} · cargador ${w.clip}`, w.price, true, () => P.give(i, w.ammoPack));
    else row(`Munición: ${w.name}`, `+${w.ammoPack} balas (tienes ${P.clip[i] + P.ammo[i]})`, w.ammoPrice, true, () => P.give(i, w.ammoPack));
  });
  row('Chaleco antibalas', `Blindaje 100 (tienes ${Math.round(P.armor)})`, 1500, P.armor < 100, () => { P.armor = 100; });
  row('Botiquín', `Salud llena (tienes ${Math.round(P.hp)} de ${P.maxHp})`, 500, P.hp < P.maxHp, () => { P.hp = P.maxHp; });
}
G.openShop = openShop;

// ---------- Dinero en el suelo ----------
const cashDrops = [];
const cashGeo = new THREE.BoxGeometry(0.4, 0.15, 0.25);
const cashMat = new THREE.MeshStandardMaterial({ color: 0x2e8b57, emissive: 0x1d5c39, emissiveIntensity: 0.5 });
G.dropCash = (pos, amount) => {
  const m = new THREE.Mesh(cashGeo, cashMat);
  m.position.set(pos.x, floorY(pos.x, pos.z, pos.y) + 0.3, pos.z);
  G.scene.add(m);
  cashDrops.push({ m, amount: Math.round(amount), t: 0 });
};
function updateCash(dt) {
  const P = G.player;
  for (let i = cashDrops.length - 1; i >= 0; i--) {
    const c = cashDrops[i];
    c.t += dt; c.m.rotation.y += dt * 3; c.m.position.y = floorY(c.m.position.x, c.m.position.z, c.m.position.y) + 0.35 + Math.sin(c.t * 4) * 0.1;
    const pp = P.getPos();
    if (!P.dead && Math.hypot(pp.x - c.m.position.x, pp.z - c.m.position.z) < 1.6) {
      G.money += c.amount; sfx('cash', 0.6); HUD.hint(`+${fmtMoney(c.amount)}`); hintT = 1.2;
      G.scene.remove(c.m); cashDrops.splice(i, 1);
    } else if (c.t > 60) { G.scene.remove(c.m); cashDrops.splice(i, 1); }
  }
}

// ---------- Muerte / arresto ----------
let deathT = 0, hintT = 0, voiceT = 0;
function drawVoice() {
  const el = document.getElementById('voice'); if (!el) return;
  if (!VOICE.on) { if (el.style.display !== 'none') el.style.display = 'none'; return; }
  el.style.display = '';
  const esc = (t) => String(t).replace(/[<>&]/g, '');
  const rows = voiceSpeaking().map((q) => `<div class="${q.talk ? 'talk' : ''}">${q.wait ? '⏳' : q.talk ? '🔊' : '🎧'} ${esc(q.name)}</div>`).join('');
  el.innerHTML = `<div class="vh">📞 Llamada ${VOICE.muted ? '· 🔇 silenciado' : '· 🎙️'}</div>${rows || '<div>Esperando a tus amigos…</div>'}<div class="vk">${G.touch ? 'Teléfono → Llamada' : 'K colgar'}</div>`;
}
G.flashHint = (t, d = 2) => { HUD.hint(t); hintT = d; };
function handleDeath(dt) {
  const P = G.player;
  if ((P.dead || G.busted) && deathT <= 0) {
    deathT = 4.5;
    const busted = G.busted && !P.dead;
    P.lastFate = busted ? 'busted' : 'dead';
    if (P.vehicle && busted) P.exitVehicle();
    if (P.dead) {
      if (P.vehicle) P.exitVehicle();
      P.root.rotation.x = -Math.PI / 2; P.root.position.y = P.pos.y + 0.2;
    }
    HUD.big(busted ? 'ARRESTADO' : 'ELIMINADO', busted ? '#5aa9ff' : '#ff3030', 4.5);
    sfx('fail');
    if (G.mission) failMission(busted ? 'Te arrestaron' : 'Te mataron');
    setEngine(false, 0);
    document.body.classList.add('dying');
  }
  if (deathT > 0) {
    deathT -= dt;
    if (deathT <= 0) {
      const busted = P.lastFate === 'busted';
      const loss = Math.min(Math.floor(G.money * 0.1), 5000);
      G.money -= loss;
      const home = !busted && G.homeSpawn ? G.homeSpawn(P.getPos()) : null;
      P.respawn(busted ? LOC.police : home || LOC.hospital);
      if (busted) { P.ammo = P.ammo.map((a) => Math.floor(a / 2)); }
      setWanted(0); G.busted = false;
      document.body.classList.remove('dying');
      HUD.big(busted ? 'Comisaría' : home ? home.name : 'Hospital', '#fff', 2.5, loss ? `-${fmtMoney(loss)} ${busted ? 'de fianza' : 'de cuenta médica'}` : '');
    }
  }
}

// ---------- Bucle principal ----------
let menuSkip = 0;
function loop() {
  requestAnimationFrame(loop);
  clock.update(); const dt = Math.min(clock.getDelta(), 0.05);
  if (G.mapOpen && (wasPressed('KeyM') || wasPressed('Escape'))) closeMap();
  const ts = G.inTrailer ? 0 : updateWheel(dt);
  if (G.inTrailer) updateTrailer(dt);
  else if (G.started && !G.paused && !G.uiOpen) step(dt * ts);
  else if (G.started) { G.player.updateCamera(0); }
  // en el menú el fondo se dibuja a pocos cuadros por segundo (deja CPU libre para conectarse con amigos)
  if (!G.started && !G.inTrailer) { menuSkip = (menuSkip + 1) % 4; if (menuSkip) { endFrame(); return; } }
  const focus = G.player.vehicle ? G.player.vehicle.pos : G.player.pos;
  env.update(G.hour, focus, G.time);
  G.pointScale.value = renderer.domElement.height / (2 * Math.tan(THREE.MathUtils.degToRad(G.camera.fov) / 2));
  if (G.started) updateHeadlight();
  if (composer) {
    bloom.threshold = 2.2 - G.night * 0.7; bloom.strength = 0.3 + G.night * 0.2;
    if (gradePass) { const v = G.player && G.player.vehicle; const sp = v && !v.isBoat ? (v.isPlane ? v.airSpeed / 160 : Math.abs(v.speed) / 62) : 0; const tgt = Math.min(1, Math.max(0, (sp - 0.55) * 1.6) + (v && v.boosting ? 0.45 : 0) + (v && v.ab ? 0.35 : 0)); gradePass.uniforms.speed.value += (tgt - gradePass.uniforms.speed.value) * 0.08; }
    if (gradePass) updateFlare();
    composer.render();
  } else renderer.render(G.scene, G.camera);
  endFrame();
}

function step(dt) {
  G.time += dt;
  G.hour = (G.hour + dt * (24 / 900)) % 24; // un día dura 15 minutos
  const P = G.player;
  if (wasPressed('KeyY') && !G.chatOpen && NET.on) { openChat(); return; }
  if (wasPressed('KeyM')) openMap();
  if (wasPressed('KeyP')) { openPhone(); return; }
  if (wasPressed('KeyN')) { const m = toggleMute(); HUD.hint(m ? 'Sonido apagado' : 'Sonido encendido'); hintT = 1.5; }
  if (wasPressed('KeyT')) { G.hour = (G.hour + 3) % 24; }
  if (wasPressed('KeyK')) voiceToggle();
  if (!G.cine) P.update(dt);
  updateNet(dt);
  updateAI(dt);
  vehicleInteractions(dt);
  updateEffects(dt);
  updateMissions(dt);
  updateCash(dt);
  handleDeath(dt);
  P.updateCamera(dt);
  updateCine(dt);
  updateTouch(); updateDriveKeys(dt);
  // sugerencias
  hintT -= dt;
  if (hintT <= 0) {
    let hint = '';
    if (!P.vehicle && !P.dead) {
      const v = P.nearestVehicle();
      const dp = P.doorPick();
      if (dp) hint = G.touch ? `Toca ENTRAR · ${dp.label}` : `F · Entrar · ${dp.label}`;
      else if (v) hint = G.touch ? `Toca SUBIR · ${v.spec.name}` : `F · Subir al ${v.spec.name}`;
      else if (P.pos.y < -100) { const R = pocketRoom(); if (R) hint = R.marks.map((m) => m.label).filter((l) => l !== 'Salir').length ? 'Camina a las marcas: salida (azul), ascensor (amarillo), cama (verde)' : 'Camina a la marca azul de la puerta para salir'; }
    } else if (P.vehicle && P.vehicle.isPlane && P.vehicle.onGround && P.vehicle.airSpeed < 2) hint = G.touch ? 'Mantén MOTOR + · joystick arriba para despegar' : 'W acelera · ↑ sube la nariz al despegar · F para bajar';
    HUD.hint(hint);
  }
  updateRobbery(dt);
  updateInteriors(dt);
  updatePockets(dt);
  updateCoop(dt);
  voiceT -= dt; if (voiceT <= 0) { voiceT = 0.2; drawVoice(); }
  updateBase(dt);
  updateProjectiles(dt);
  updateProperty(dt);
  updateTrafficLights();
  const pp = P.getPos();
  setWaves(clamp(1 - Math.abs(pp.x - 495) / 120, 0, 1));
  const pv = P.vehicle;
  setSkid(pv && !pv.isPlane && !pv.isBoat ? pv.skid || 0 : 0);
  const nb = $('nitroBar');
  if (pv && !pv.isPlane && !pv.isBoat) { nb.parentNode.style.display = 'block'; nb.style.width = Math.round((pv.nitro ?? 1) * 100) + '%'; nb.style.background = pv.boosting ? '#ff9f1c' : '#3fe0d0'; }
  else nb.parentNode.style.display = 'none';
  if (G.boats) G.boats.forEach((b, i) => { b.position.y = -1.4 + Math.sin(G.time * 1.3 + i) * 0.15; b.rotation.z = Math.sin(G.time + i) * 0.03; });
  HUD.update(dt);
  updateNetInfo();
}

// ---------- Menú / pausa ----------
function startGame() {
  initAudio();
  if (G.touch) {
    try { const el = document.documentElement; const r = el.requestFullscreen && el.requestFullscreen({ navigationUI: 'hide' }); if (r && r.then) r.then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => {})).catch(() => {}); } catch { /* */ }
  }
  $('menu').classList.add('hidden');
  // la primera vez se ve el tráiler antes de empezar
  let seen = false; try { seen = !!localStorage.getItem('pcTrailer'); } catch { /* */ }
  if (navigator.webdriver && !new URLSearchParams(location.search).has('trailer')) seen = true; // pruebas automáticas
  if (!G.started && !seen) {
    try { localStorage.setItem('pcTrailer', '1'); } catch { /* */ }
    playTrailer(beginPlay);
    return;
  }
  beginPlay();
}
function beginPlay() {
  document.body.classList.add('playing');
  if (G.touch) resetTouch();
  $('menu').classList.add('hidden');
  $('hud').classList.remove('hidden');
  if (!G.started) {
    G.started = true;
    HUD.big('PUNTA CANA', '#ffd34d', 4, 'Calle y Playa');
    if (G.progress === 0) HUD.say('Eres <b style="color:#ffd34d">Marcos «El Tiguere» Reyes</b>. Ve a la marca <b style="color:#ffd34d">amarilla</b> frente a la casa para empezar la historia. ' + (G.touch ? 'Toca <b>MAPA</b> para ver el mapa.' : 'Pulsa <b>M</b> para ver el mapa.'), 7);
  }
  G.paused = false;
  $('pause').classList.add('hidden');
  lockPointer();
}
G.pauseGame = () => { if (!G.started || G.uiOpen) return; G.paused = true; $('pause').classList.remove('hidden'); clearInput(); resetTouch(); renderNetPause(); };
// ---------- multijugador: menú y pausa ----------
const escH = (t) => String(t).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
function netName() {
  const el = $('mpName'), n = (el && el.value.trim()) || localStorage.getItem('pcName') || 'Jugador';
  try { localStorage.setItem('pcName', n); } catch { /* */ }
  return n;
}
function renderNetPause() {
  const box = $('pauseNet');
  if (!NET.on) {
    // también se puede entrar a jugar con otros sin volver al menú
    box.innerHTML = `<div class="row" style="justify-content:center"><button id="pOnline" class="btn">🌐 Jugar online</button><button id="pHost" class="btn sec">Crear sala</button>
      <input id="pCode" maxlength="4" placeholder="CÓDIGO" style="width:90px;text-transform:uppercase"><button id="pJoin" class="btn sec">Unirme</button></div><div class="note" id="pStatus">${escH(NET.status || '')}</div>`;
    $('pOnline').onclick = () => playOnline(netName());
    $('pHost').onclick = () => hostRoom(netName());
    $('pJoin').onclick = () => joinRoom(netName(), $('pCode').value);
    return;
  }
  const n = NET.remotes.size + 1;
  const title = NET.isPublic ? `🌐 Partida pública <b>${NET.code}</b>` : `Sala <b>${NET.code}</b>`;
  box.innerHTML = `<div class="mpcode">${title} · ${n} jugador${n > 1 ? 'es' : ''}${NET.host ? ' · eres el anfitrión' : ''}</div>
    <div class="mplist">${[...NET.remotes.values()].map((r) => `<button class="btn sec" data-go="${escH(r.id)}">Ir con ${escH(r.name)}</button>`).join('') || '<span class="note">Todavía no hay nadie más… invita a tus amigos</span>'}</div>
    <div class="row" style="justify-content:center"><input id="pChat" maxlength="120" placeholder="Mensaje para todos" style="width:220px"><button id="pSend" class="btn sec">Enviar</button></div>
    <div class="row" style="justify-content:center">${NET.isPublic ? '' : '<button id="mpCopy" class="btn sec">Copiar invitación</button>'}<button id="mpLeave" class="btn sec">Salir de la sala</button></div>`;
  box.querySelectorAll('[data-go]').forEach((b) => { b.onclick = () => { if (goToFriend(b.dataset.go)) startGame(); }; });
  const send = () => { netChat($('pChat').value); $('pChat').value = ''; };
  $('pSend').onclick = send; $('pChat').onkeydown = (e) => { if (e.key === 'Enter') send(); };
  if ($('mpCopy')) $('mpCopy').onclick = () => { const url = location.origin + location.pathname + '?sala=' + NET.code; navigator.clipboard && navigator.clipboard.writeText(url).then(() => { $('mpCopy').textContent = '¡Copiado!'; }, () => { $('mpCopy').textContent = url; }); };
  $('mpLeave').onclick = () => { leaveRoom(); renderNetPause(); };
}
// chat con la tecla Y
function openChat() {
  if (!NET.on || G.touch) return;
  G.chatOpen = true; clearInput();
  $('chatBox').classList.add('on'); $('chatIn').value = ''; $('chatIn').focus();
}
function closeChat(send) {
  if (!G.chatOpen) return;
  if (send) netChat($('chatIn').value);
  G.chatOpen = false; $('chatBox').classList.remove('on'); $('chatIn').blur(); clearInput();
}
function updateNetInfo() {
  const el = $('netInfo');
  el.classList.toggle('on', NET.on);
  if (NET.on) {
    const t = `🌐 ${NET.isPublic ? 'Online' : 'Sala ' + NET.code} · ${NET.remotes.size + 1} jugador${NET.remotes.size ? 'es' : ''}${G.touch ? '' : ' · Y = chat'}`;
    if (el.textContent !== t) el.textContent = t;
  }
}
function initNetMenu() {
  const q = new URLSearchParams(location.search);
  try { $('mpName').value = localStorage.getItem('pcName') || ''; } catch { /* */ }
  if (q.get('sala')) $('mpCode').value = q.get('sala').toUpperCase().slice(0, 4);
  G.onNetStatus = (s) => {
    $('mpStatus').textContent = s;
    if (NET.on && NET.host && !NET.isPublic) $('mpStatus').innerHTML = `Sala creada. Código: <b class="mpbig">${NET.code}</b> — dáselo a tus amigos y dale a JUGAR`;
    if (NET.on && NET.isPublic) $('mpStatus').innerHTML = `${escH(s)} — dale a <b>JUGAR</b>`;
    if (G.paused) renderNetPause();
  };
  $('mpOnline').onclick = () => playOnline(netName());
  $('mpHost').onclick = () => hostRoom(netName());
  $('mpJoin').onclick = () => joinRoom(netName(), $('mpCode').value);
  $('chatIn').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); closeChat(true); }
    else if (e.key === 'Escape') closeChat(false);
  });
}
document.addEventListener('pointerlockerror', () => { mouse.free = true; });
document.addEventListener('pointerlockchange', () => {
  const locked = document.pointerLockElement === canvas;
  if (!locked && G.started && !G.uiOpen && !G.paused && !G.inTrailer) { closeChat(false); G.paused = true; $('pause').classList.remove('hidden'); clearInput(); renderNetPause(); }
  if (locked) { G.paused = false; $('pause').classList.add('hidden'); }
});
canvas.addEventListener('click', () => {
  if (G.started && !G.uiOpen && document.pointerLockElement !== canvas) lockPointer();
});

function init() {
  setupRenderer();
  initInput(canvas);
  if (TOUCH) initTouch();
  addEventListener('touchstart', () => { if (!G.touch) { initTouch(); } }, { once: true, passive: true });
  G.buildBase = buildBase;
  buildWorld();
  env = createEnvironment(renderer);
  setupPost();
  setupHeadlight();
  initEffects();
  HUD.init();
  const save = loadSave();
  G.player = new Player();
  if (save) {
    G.money = save.money || 0; G.progress = save.progress || 0; G.medals = save.medals || {}; G.killCount = save.kills || 0;
    // las partidas viejas tenían 5 armas: se completan con las nuevas
    const pad = (arr, def) => def.map((d, i) => (arr && arr[i] !== undefined ? arr[i] : d));
    if (save.owned) G.player.owned = pad(save.owned, G.player.owned);
    if (save.ammo) G.player.ammo = pad(save.ammo, G.player.ammo);
    if (save.clip) G.player.clip = pad(save.clip, G.player.clip);
    if (typeof save.hour === 'number') G.hour = save.hour;
    $('continueInfo').textContent = `Partida guardada: ${fmtMoney(G.money)} · Misión ${Math.min(G.progress + 1, MISSION_COUNT)} de ${MISSION_COUNT}`;
  }
  G.player.camYaw = G.player.heading;
  initAI();
  initMissions();
  initProperty();
  initPhone();
  initCoop();
  loadProps(save && save.props);
  initRobbery(); initWheel();
  setPoliceHooks((t) => HUD.big(t, '#ffd34d', 2.5), (p) => fire({ x: p.x, y: p.y, z: p.z }, 1.5));
  clock = new THREE.Timer(); clock.connect && clock.connect(document);
  G.player.updateCamera(0.016);
  loop();
  $('loading').classList.add('hidden');
  $('playBtn').disabled = false;
  $('playBtn').onclick = startGame;
  $('resumeBtn').onclick = startGame;
  $('trailerBtn').onclick = () => { initAudio(); $('menu').classList.add('hidden'); playTrailer(() => { $('menu').classList.remove('hidden'); }); };
  $('shopClose').onclick = closeShop;
  initNetMenu();
  $('newBtn').onclick = () => {
    const b = $('newBtn');
    if (b.dataset.sure) { try { localStorage.removeItem(SAVE_KEY); } catch { /* */ } location.reload(); }
    else { b.dataset.sure = '1'; b.textContent = '¿Seguro? Click otra vez'; setTimeout(() => { delete b.dataset.sure; b.textContent = 'Nueva partida'; }, 3000); }
  };
  document.querySelectorAll('[data-q]').forEach((b) => {
    if (b.dataset.q === G.quality) b.classList.add('sel');
    b.onclick = () => { try { localStorage.setItem('pcQuality', b.dataset.q); } catch { /* */ } location.reload(); };
  });
  addEventListener('keydown', (e) => {
    if (G.phoneOpen && (e.code === 'Escape' || e.code === 'KeyP')) { G.closePhone(); return; }
    if (e.code === 'Escape' && G.uiOpen && !G.mapOpen) closeShop();
  });
  window.__G = G; G.__net = NET; G.VehicleCls = Vehicle; G.PedCls = Ped;
  window.__step = (dt, n) => { for (let i = 0; i < n; i++) { step(dt); endFrame(); } };
}

try { init(); }
catch (e) {
  console.error(e);
  $('loading').innerHTML = 'No se pudo iniciar el juego: ' + (e && e.message ? e.message : e) + '<br><small>Tu navegador necesita WebGL. Prueba con Chrome, Edge o Firefox actualizados.</small>';
}

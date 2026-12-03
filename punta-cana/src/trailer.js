// Tráiler de presentación: tomas de cámara por la isla con textos y música.
// Se ve al darle a JUGAR la primera vez y desde el botón «Ver tráiler» del menú. Se salta con cualquier tecla o toque.
import * as THREE from 'three';
import { G } from './state.js';
import { animateHuman } from './models.js';
import { Vehicle } from './vehicles.js';
import { updateAI, stageBeach } from './ai.js';
import { trailerMusic } from './audio.js';

export const HERO = { name: 'Marcos Reyes', nick: 'El Tiguere' };

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const ease = (t) => t * t * (3 - 2 * t);
// Cada toma: duración, hora del día, foco (para sombras y para que aparezca gente) y cámara (desde/hasta)
const SHOTS = [
  { d: 5, hour: 17.3, focus: [470, 40], cam: [V(560, 60, -120), V(600, 32, 60)], look: [V(430, 10, 0), V(420, 8, 120)],
    text: 'Una isla donde el sol nunca se apaga…' },
  { d: 4.5, hour: 16.4, focus: [468, 150], beachStage: [130, 180], cam: [V(486, 1.6, 120), V(486, 1.4, 150)], look: [V(462, 1.0, 140), V(462, 1.0, 175)],
    text: '…y todo el mundo vino a gozar.' },
  { d: 4.5, hour: 17.7, focus: [150, -60], car: true, text: 'Pero en la calle…' },
  { d: 4, hour: 21.5, focus: [-20, 4], cam: [V(-75, 3, -30), V(-62, 6, 30)], look: [V(-10, 6, 4), V(-10, 5, 4)],
    text: '…todo se juega por el dinero.' },
  { d: 4, hour: 23.2, focus: [345, 96], cam: [V(380, 2, 70), V(372, 3, 118)], look: [V(340, 5, 96), V(340, 5, 96)],
    text: 'Bancos. Joyerías. Discotecas.' },
  { d: 5.5, hour: 17.4, focus: [452, 60], hero: true, name: true },
  { d: 4.5, hour: 19.2, focus: [150, 50], cam: [V(320, 140, 260), V(260, 120, 200)], look: [V(100, 0, 0), V(90, 0, -20)], title: true },
];
const TOTAL = SHOTS.reduce((a, s) => a + s.d, 0);

let el, cap, nameEl, titleEl, fade, st = null;

function buildDom() {
  const css = document.createElement('style');
  css.textContent = `
  #trailer{position:fixed;inset:0;z-index:30;pointer-events:auto;cursor:pointer;display:none}
  #trailer.on{display:block}
  #trailer .bar{position:absolute;left:0;right:0;height:11vh;background:#000}
  #trailer .bar.t{top:0}#trailer .bar.b{bottom:0}
  #trailer .cap{position:absolute;left:0;right:0;bottom:14vh;text-align:center;font:italic 700 clamp(18px,3.2vw,40px)/1.2 Georgia,serif;color:#fff;text-shadow:0 2px 12px #000;opacity:0;transition:opacity .6s}
  #trailer .name{position:absolute;left:7vw;bottom:16vh;color:#fff;opacity:0;transition:opacity .7s, transform .7s;transform:translateX(-30px)}
  #trailer .name b{display:block;font:900 clamp(30px,6vw,78px)/0.95 Impact,'Arial Black',sans-serif;letter-spacing:2px;text-shadow:3px 3px 0 #000}
  #trailer .name i{display:inline-block;margin-top:6px;padding:3px 12px;background:#ffd34d;color:#111;font:900 clamp(14px,2vw,24px) 'Arial Black',sans-serif;font-style:normal}
  #trailer .name.on{opacity:1;transform:none}
  #trailer .title{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;transition:opacity .8s;text-align:center}
  #trailer .title b{font:900 clamp(44px,10vw,130px)/0.9 Impact,'Arial Black',sans-serif;color:#ffd34d;-webkit-text-stroke:3px #000;text-shadow:5px 5px 0 #000}
  #trailer .title span{font:900 clamp(18px,3vw,38px) 'Arial Black',sans-serif;color:#3fe0d0;text-shadow:3px 3px 0 #000;letter-spacing:6px}
  #trailer .title small{margin-top:18px;font:700 clamp(13px,1.6vw,20px) sans-serif;color:#fff;text-shadow:0 2px 6px #000}
  #trailer .fade{position:absolute;inset:0;background:#000;opacity:1;transition:opacity .5s;pointer-events:none}
  #trailer .skip{position:absolute;right:18px;top:calc(11vh + 12px);color:#fff;font:700 14px sans-serif;background:#0008;padding:6px 12px;border-radius:14px;border:1px solid #fff5}`;
  document.head.appendChild(css);
  el = document.createElement('div');
  el.id = 'trailer';
  el.innerHTML = `<div class="bar t"></div><div class="bar b"></div><div class="cap"></div>
    <div class="name"><b>MARCOS REYES</b><i>«EL TIGUERE»</i></div>
    <div class="title"><b>PUNTA CANA</b><span>CALLE Y PLAYA</span><small>Juega solo o con tus amigos</small></div>
    <div class="fade"></div><div class="skip"></div>`;
  document.body.appendChild(el);
  cap = el.querySelector('.cap'); nameEl = el.querySelector('.name'); titleEl = el.querySelector('.title'); fade = el.querySelector('.fade');
  el.querySelector('.skip').textContent = G.touch ? 'Toca para saltar ▸' : 'Cualquier tecla para saltar ▸';
  const skip = (e) => { if (st && st.t > 0.6) { e.preventDefault(); endTrailer(); } };
  el.addEventListener('pointerdown', skip);
  addEventListener('keydown', (e) => { if (st) skip(e); });
}

export const trailerOn = () => !!st;
G.trailerStep = (dt, n) => { for (let i = 0; i < n; i++) updateTrailer(dt); };

export function playTrailer(onDone) {
  if (!el) buildDom();
  const P = G.player;
  st = { t: 0, shot: -1, onDone, stopMusic: trailerMusic(TOTAL + 1), saved: { pos: P.pos.clone(), heading: P.heading, hour: G.hour, visible: P.root.visible } };
  el.classList.add('on'); fade.style.opacity = 1;
  el.querySelector('.skip').textContent = G.touch ? 'Toca para saltar ▸' : 'Cualquier tecla para saltar ▸';
  G.inTrailer = true;
}

function endTrailer() {
  if (!st) return;
  const s = st; st = null;
  s.stopMusic();
  if (s.car) s.car.remove();
  const P = G.player;
  P.pos.copy(s.saved.pos); P.heading = s.saved.heading; P.root.visible = s.saved.visible; G.hour = s.saved.hour;
  P.root.position.set(P.pos.x, P.pos.y + 0.03, P.pos.z); P.root.rotation.set(0, P.heading, 0);
  G.camera.fov = 62; G.camera.updateProjectionMatrix();
  el.classList.remove('on'); cap.style.opacity = 0; nameEl.classList.remove('on'); titleEl.style.opacity = 0;
  G.inTrailer = false;
  P.updateCamera(0.016);
  if (s.onDone) s.onDone();
}

function enterShot(i) {
  const sh = SHOTS[i], P = G.player;
  st.shot = i; st.st = 0;
  G.hour = sh.hour;
  P.pos.set(sh.focus[0], 0, sh.focus[1]);
  P.root.visible = !!sh.hero;
  // dejar que aparezca gente/tráfico alrededor del foco
  for (let k = 0; k < 24; k++) updateAI(0.15);
  cap.style.opacity = 0; nameEl.classList.remove('on'); titleEl.style.opacity = 0;
  if (sh.text) setTimeout(() => { if (st && st.shot === i) { cap.textContent = sh.text; cap.style.opacity = 1; } }, 350);
  if (sh.name) setTimeout(() => { if (st && st.shot === i) nameEl.classList.add('on'); }, 1200);
  if (sh.title) setTimeout(() => { if (st && st.shot === i) titleEl.style.opacity = 1; }, 500);
  if (st.car) { st.car.remove(); st.car = null; }
  if (sh.beachStage) stageBeach(sh.beachStage);
  if (sh.car) { st.car = new Vehicle('lambora', 150 + 3.5, -180, 0, { color: 0xffd34d }); st.car.driver = 'player'; }
  G.camera.fov = sh.hero ? 40 : 55; G.camera.updateProjectionMatrix();
  // fundido a negro breve entre tomas
  fade.style.transition = 'none'; fade.style.opacity = 1;
  requestAnimationFrame(() => { fade.style.transition = 'opacity .5s'; fade.style.opacity = 0; });
}

// Se llama cada cuadro mientras el tráiler está activo (en lugar de la simulación normal)
export function updateTrailer(dt) {
  if (!st) return;
  st.t += dt;
  let acc = 0, i = 0;
  while (i < SHOTS.length - 1 && st.t > acc + SHOTS[i].d) { acc += SHOTS[i].d; i++; }
  if (st.t >= TOTAL) { endTrailer(); return; }
  if (i !== st.shot) enterShot(i);
  const sh = SHOTS[i], k = (st.t - acc) / sh.d, e = ease(k);
  G.time += dt;
  updateAI(dt);
  const cam = G.camera, P = G.player;
  if (sh.car) {
    const v = st.car;
    v.pos.z += 38 * dt; v.wheelSpin += 38 * dt / 0.34; v.vel.set(0, 0, 38);
    v.sync();
    P.pos.set(v.pos.x, 0, v.pos.z);
    const side = 1 - e;
    cam.position.set(v.pos.x + 4.5 + side * 3, 0.9 + e * 1.5, v.pos.z - 9 + e * 13);
    cam.lookAt(v.pos.x, v.pos.y + 0.7, v.pos.z + 1);
  } else if (sh.hero) {
    // primer plano del protagonista: la cámara le da la vuelta despacio
    const hx = 452, hz = 60, face = -Math.PI / 2 + 0.35; // de cara al sol de la tarde
    P.pos.set(hx, 0, hz); P.heading = face;
    P.root.position.set(hx, 0.03, hz); P.root.rotation.set(0, face, 0);
    animateHuman(P.m, 0, 0, false);
    P.m.armL.rotation.x = -0.15; P.m.armR.rotation.x = -0.15;
    P.m.torso.rotation.y = Math.sin(st.t * 1.4) * 0.05;
    const a = face - 0.6 + e * 0.9, r = 2.8 - e * 1.3;
    cam.position.set(hx + Math.sin(a) * r, 1.45 + e * 0.2, hz + Math.cos(a) * r);
    cam.lookAt(hx, 1.4 + e * 0.25, hz);
  } else {
    cam.position.lerpVectors(sh.cam[0], sh.cam[1], e);
    const l = new THREE.Vector3().lerpVectors(sh.look[0], sh.look[1], e);
    cam.lookAt(l);
  }
  // fundido de salida al final
  if (st.t > TOTAL - 0.6) fade.style.opacity = 1;
}

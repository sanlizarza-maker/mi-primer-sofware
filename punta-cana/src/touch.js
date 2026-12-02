// Controles táctiles: joystick a la izquierda, arrastrar a la derecha para mirar, botones según el modo
import { G } from './state.js';
import { axes, mouse, virtualKey, clearInput } from './input.js';

const LOOK_GAIN = 2.4;
let layer, stick, knob, mode = '';
let stickId = null, stickX = 0, stickY = 0;
const lookIds = new Map();

export function isTouchDevice() {
  return (typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches) || (navigator.maxTouchPoints || 0) > 0 && 'ontouchstart' in window;
}

const BTNS = [
  // id, etiqueta, modos, acción
  ['fire', '🔫', 'foot', 'fire'],
  ['aim', '◎', 'foot', 'aim'],
  ['jump', '⤒', 'foot', 'Space'],
  ['wpn', '⇄', 'foot', 'KeyE'],
  ['reload', 'R', 'foot', 'KeyR'],
  ['enter', 'SUBIR', 'foot', 'KeyF'],
  ['exit', 'BAJAR', 'car plane boat', 'KeyF'],
  ['hbrake', 'FRENO', 'car boat', 'Space'],
  ['horn', '📯', 'car', 'KeyH'],
  ['nitro', 'NITRO', 'car', 'ShiftLeft'],
  ['rob', 'ROBAR', 'foot', 'KeyG'],
  ['thrUp', 'MOTOR +', 'plane', 'KeyW'],
  ['thrDn', 'MOTOR −', 'plane', 'KeyS'],
  ['pbrake', 'FRENOS', 'plane', 'Space'],
  ['map', 'MAPA', 'all', 'KeyM'],
  ['pause', 'II', 'all', 'pause'],
];

export function initTouch() {
  G.touch = true;
  document.body.classList.add('touch');
  layer = document.getElementById('touch');
  stick = document.getElementById('stick');
  knob = document.getElementById('knob');
  const btnWrap = document.getElementById('tbtns');
  for (const [id, label, modes, act] of BTNS) {
    const b = document.createElement('div');
    b.className = 'tbtn'; b.id = 'tb_' + id; b.textContent = label; b.dataset.modes = modes;
    btnWrap.appendChild(b);
    const down = (e) => {
      e.preventDefault(); e.stopPropagation();
      b.classList.add('on');
      if (act === 'fire') { mouse.left = true; virtualKey('Mouse0', true); }
      else if (act === 'aim') { mouse.right = !mouse.right; b.classList.toggle('lock', mouse.right); }
      else if (act === 'pause') { G.pauseGame && G.pauseGame(); }
      else virtualKey(act, true);
    };
    const up = (e) => {
      e.preventDefault(); e.stopPropagation();
      b.classList.remove('on');
      if (act === 'fire') { mouse.left = false; virtualKey('Mouse0', false); }
      else if (act !== 'aim' && act !== 'pause') virtualKey(act, false);
    };
    b.addEventListener('touchstart', down, { passive: false });
    b.addEventListener('touchend', up, { passive: false });
    b.addEventListener('touchcancel', up, { passive: false });
  }
  layer.addEventListener('touchstart', onStart, { passive: false });
  layer.addEventListener('touchmove', onMove, { passive: false });
  layer.addEventListener('touchend', onEnd, { passive: false });
  layer.addEventListener('touchcancel', onEnd, { passive: false });
}

function onStart(e) {
  e.preventDefault();
  for (const t of e.changedTouches) {
    if (t.clientX < innerWidth * 0.42 && stickId === null) {
      stickId = t.identifier; stickX = t.clientX; stickY = t.clientY;
      stick.style.left = stickX + 'px'; stick.style.top = stickY + 'px';
      stick.classList.add('on'); document.getElementById('stickHint').classList.add('off'); knob.style.transform = 'translate(-50%,-50%)';
    } else lookIds.set(t.identifier, { x: t.clientX, y: t.clientY });
  }
}
function onMove(e) {
  e.preventDefault();
  for (const t of e.changedTouches) {
    if (t.identifier === stickId) {
      const R = 55;
      let dx = t.clientX - stickX, dy = t.clientY - stickY;
      const d = Math.hypot(dx, dy);
      if (d > R) { dx *= R / d; dy *= R / d; }
      axes.x = dx / R; axes.y = dy / R;
      if (Math.abs(axes.x) < 0.12) axes.x = 0;
      if (Math.abs(axes.y) < 0.12) axes.y = 0;
      knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
    } else if (lookIds.has(t.identifier)) {
      const l = lookIds.get(t.identifier);
      mouse.dx += (t.clientX - l.x) * LOOK_GAIN; mouse.dy += (t.clientY - l.y) * LOOK_GAIN;
      l.x = t.clientX; l.y = t.clientY;
    }
  }
}
function onEnd(e) {
  for (const t of e.changedTouches) {
    if (t.identifier === stickId) { stickId = null; axes.x = axes.y = 0; stick.classList.remove('on'); }
    lookIds.delete(t.identifier);
  }
}

export function resetTouch() {
  stickId = null; lookIds.clear(); clearInput();
  if (stick) stick.classList.remove('on');
  document.querySelectorAll('.tbtn.on, .tbtn.lock').forEach((b) => b.classList.remove('on', 'lock'));
}

// Muestra los botones del modo actual
export function updateTouch() {
  if (!G.touch) return;
  const v = G.player && G.player.vehicle;
  const m = !v ? 'foot' : v.isPlane ? 'plane' : v.isBoat ? 'boat' : 'car';
  if (m !== mode) {
    mode = m;
    if (m !== 'foot') { mouse.right = false; mouse.left = false; }
    document.querySelectorAll('.tbtn').forEach((b) => {
      const ms = b.dataset.modes;
      b.style.display = ms === 'all' || ms.split(' ').includes(m) ? '' : 'none';
      b.classList.remove('lock');
    });
  }
  if (m === 'foot') {
    const near = !G.player.dead && G.player.nearestVehicle();
    document.getElementById('tb_enter').style.display = near ? '' : 'none';
    document.getElementById('tb_rob').style.display = G.nearRob ? '' : 'none';
  }
}

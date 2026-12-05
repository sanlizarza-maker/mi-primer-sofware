// Controles táctiles: joystick a la izquierda, arrastrar a la derecha para mirar, botones según el modo
import { G } from './state.js';
import { axes, mouse, virtualKey, clearInput } from './input.js';

const LOOK_GAIN = 2.4;
let layer, stick, knob, mode = '';
let stickId = null, stickX = 0, stickY = 0;
const lookIds = new Map();
let wheelTouch = null, wheelTimer = 0;

export function isTouchDevice() {
  return (typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches) || (navigator.maxTouchPoints || 0) > 0 && 'ontouchstart' in window;
}

const BTNS = [
  // id, etiqueta, modos, acción
  ['fire', '🔫', 'foot', 'fire'],
  ['aim', '◎', 'foot', 'aim'],
  ['jump', '⤒', 'foot', 'Space'],
  ['run', 'CORRER', 'foot', 'run'],
  ['wpn', '⇄', 'foot', 'wheel'],
  ['reload', 'R', 'foot', 'KeyR'],
  ['enter', 'SUBIR', 'foot', 'KeyF'],
  ['exit', 'BAJAR', 'car plane boat tank', 'KeyF'],
  ['gas', 'ACELERAR', 'car boat', 'KeyW'],
  ['brk', 'FRENO', 'car boat', 'KeyS'],
  ['hbrake', 'F. MANO', 'car boat tank', 'Space'],
  ['dshoot', '🔫', 'car boat', 'fire'],
  ['cam', '🎥', 'car boat tank', 'KeyC'],
  ['back', '👀', 'car boat', 'KeyB'],
  ['cannon', '💥', 'tank', 'fire'],
  ['horn', '📯', 'car', 'KeyH'],
  ['nitro', 'NITRO', 'car', 'ShiftLeft'],
  ['rob', 'ROBAR', 'foot', 'KeyG'],
  ['thrUp', 'MOTOR +', 'plane', 'KeyW'],
  ['thrDn', 'MOTOR −', 'plane', 'KeyS'],
  ['pbrake', 'FRENOS', 'plane', 'Space'],
  ['pfire', '🔫', 'plane', 'fire'],
  ['missile', '🚀', 'plane', 'KeyR'],
  ['ab', 'TURBO', 'plane', 'ShiftLeft'],
  ['gear', 'TREN', 'plane', 'KeyG'],
  ['cock', 'CABINA', 'plane', 'KeyV'],
  ['map', 'MAPA', 'all', 'KeyM'],
  ['pause', 'II', 'all', 'pause'],
  ['phone', '📱', 'all', 'KeyP'],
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
      else if (act === 'run') { G.touchRun = !G.touchRun; b.classList.toggle('lock', G.touchRun); }
      else if (act === 'wheel') {
        // toque corto = siguiente arma; mantener = rueda de armas (arrastra y suelta)
        const t = e.changedTouches[0];
        wheelTouch = { id: t.identifier, x: t.clientX, y: t.clientY, t0: e.timeStamp, moved: false };
        clearTimeout(wheelTimer);
        wheelTimer = setTimeout(() => { if (wheelTouch && G.wheel) { G.wheel.tx = G.wheel.ty = 0; G.wheel.touchHold = true; } }, 220);
      }
      else virtualKey(act, true);
    };
    const up = (e) => {
      e.preventDefault(); e.stopPropagation();
      b.classList.remove('on');
      if (act === 'fire') { mouse.left = false; virtualKey('Mouse0', false); }
      else if (act === 'wheel') {
        clearTimeout(wheelTimer);
        // toque rápido sin arrastrar = siguiente arma (aunque el celular vaya lento y la rueda ya se haya abierto)
        const tap = wheelTouch && !wheelTouch.moved && e.timeStamp - wheelTouch.t0 < 350;
        if (G.wheel && G.wheel.touchHold) { if (tap) G.wheel.tx = G.wheel.ty = 0; G.wheel.touchHold = false; } // al soltar se elige el arma
        if (tap) { virtualKey('KeyE', true); setTimeout(() => virtualKey('KeyE', false), 50); }
        wheelTouch = null;
      }
      else if (act !== 'aim' && act !== 'pause' && act !== 'run') virtualKey(act, false);
    };
    if (act === 'wheel') b.addEventListener('touchmove', (e) => {
      e.preventDefault(); e.stopPropagation();
      if (!wheelTouch) return;
      for (const t of e.changedTouches) if (t.identifier === wheelTouch.id && G.wheel) {
        G.wheel.tx = (t.clientX - wheelTouch.x) * 1.6; G.wheel.ty = (t.clientY - wheelTouch.y) * 1.6;
        if (Math.hypot(G.wheel.tx, G.wheel.ty) > 30) wheelTouch.moved = true;
        // si arrastra mucho antes de que pase el tiempo, abre la rueda igual
        if (!G.wheel.touchHold && Math.hypot(G.wheel.tx, G.wheel.ty) > 30) { clearTimeout(wheelTimer); G.wheel.touchHold = true; }
      }
    }, { passive: false });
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
  wheelTouch = null; clearTimeout(wheelTimer); if (G.wheel) G.wheel.touchHold = false;
  if (stick) stick.classList.remove('on');
  document.querySelectorAll('.tbtn.on, .tbtn.lock').forEach((b) => b.classList.remove('on', 'lock')); G.touchRun = false;
}

// Muestra los botones del modo actual
export function updateTouch() {
  if (!G.touch) return;
  const v = G.player && G.player.vehicle;
  const m = !v ? 'foot' : v.isPlane ? 'plane' : v.isBoat ? 'boat' : v.spec.tank ? 'tank' : 'car';
  if (m !== mode) {
    mode = m;
    document.body.classList.toggle('tankmode', m === 'tank');
    if (m !== 'foot') { mouse.right = false; mouse.left = false; }
    document.querySelectorAll('.tbtn').forEach((b) => {
      const ms = b.dataset.modes;
      b.style.display = ms === 'all' || ms.split(' ').includes(m) ? '' : 'none';
      b.classList.remove('lock');
    });
  }
  if (m === 'foot') {
    const dp = G.player.doorPick(); const near = !G.player.dead && (dp || G.player.nearestVehicle());
    const eb = document.getElementById('tb_enter');
    eb.style.display = near ? '' : 'none';
    const lbl = dp ? 'ENTRAR' : 'SUBIR';
    if (eb.textContent !== lbl) eb.textContent = lbl;
    document.getElementById('tb_rob').style.display = G.nearRob ? '' : 'none';
  }
}

// PC: panel con las teclas para manejar (también se puede hacer clic en cada una)
const DK = {
  car: [['W/S', 'Acelerar / frenar'], ['Espacio', 'Freno de mano', 'Space'], ['Shift', 'Nitro', 'ShiftLeft'], ['Clic', 'Disparar'], ['H', 'Claxon', 'KeyH'], ['C', 'Cámara', 'KeyC'], ['B', 'Mirar atrás', 'KeyB'], ['F', 'Bajar', 'KeyF']],
  boat: [['W/S', 'Acelerar / reversa'], ['Espacio', 'Frenar', 'Space'], ['Clic', 'Disparar'], ['C', 'Cámara', 'KeyC'], ['B', 'Mirar atrás', 'KeyB'], ['F', 'Bajar', 'KeyF']],
  tank: [['W/S', 'Avanzar'], ['Ratón', 'Torreta'], ['Clic', 'Cañón'], ['C', 'Cámara', 'KeyC'], ['F', 'Bajar', 'KeyF']],
  plane: [['W/S', 'Motor'], ['Flechas', 'Subir / bajar'], ['A/D', 'Girar'], ['Shift', 'Turbo', 'ShiftLeft'], ['G', 'Tren', 'KeyG'], ['V', 'Cabina', 'KeyV'], ['F', 'Bajar', 'KeyF']],
};
let dkEl = null, dkMode = '', dkT = 0;
export function updateDriveKeys(dt) {
  if (G.touch) return;
  const v = G.player && G.player.vehicle;
  const m = !v || !G.started ? '' : v.isPlane ? 'plane' : v.isBoat ? 'boat' : v.spec.tank ? 'tank' : 'car';
  if (!dkEl) {
    dkEl = document.createElement('div'); dkEl.id = 'driveKeys'; document.body.appendChild(dkEl);
    dkEl.addEventListener('mouseenter', () => { dkT = 0; });
  }
  if (m !== dkMode) {
    dkMode = m; dkT = 0;
    if (!m) { dkEl.className = ''; return; }
    dkEl.innerHTML = '';
    for (const [k, label, code] of DK[m]) {
      const d = document.createElement('div'); d.className = 'k'; d.innerHTML = `<b>${k}</b>${label}`;
      if (code) d.addEventListener('mousedown', (e) => { e.preventDefault(); e.stopPropagation(); virtualKey(code, true); setTimeout(() => virtualKey(code, false), code === 'KeyB' ? 900 : 90); });
      dkEl.appendChild(d);
    }
    dkEl.className = 'on';
  }
  if (!m) return;
  dkT += dt;
  dkEl.classList.toggle('dim', dkT > 9 && !G.cine);
  dkEl.style.visibility = G.cine || G.uiOpen ? 'hidden' : '';
}

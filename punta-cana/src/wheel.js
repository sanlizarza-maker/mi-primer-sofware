// Rueda de armas: mantén Tab (o mantén ⇄ en el celular), apunta con el ratón o el dedo y suelta.
// Mientras está abierta el juego va en cámara lenta.
import { G } from './state.js';
import { WEAPONS } from './weapons.js';
import { keys, mouse, consume } from './input.js';
import { sfx } from './audio.js';
import { fmtMoney } from './util.js';

// Siluetas laterales propias (viewBox 0 0 100 40, el cañón mira a la derecha)
export const ICONS = {
  fists: '<path d="M30 12h34c6 0 9 4 9 9v4c0 6-4 9-9 9H38c-5 0-8-3-8-8z"/><path d="M36 12V8c0-3 2-4 4-4s4 1 4 4v4M46 12V7c0-3 2-4 4-4s4 1 4 4v5M56 12V8c0-3 2-4 4-4s4 1 4 4v5" stroke="currentColor" stroke-width="3" fill="none"/><path d="M22 18h9v12h-9c-3 0-4-2-4-6s1-6 4-6z"/>',
  pistol: '<path d="M22 10h56v9H48l-3 4h-6l-4 14H24l5-18h-7z"/><rect x="74" y="8" width="3" height="3"/><path d="M41 19h5l-2 5h-4z" fill="none" stroke="currentColor" stroke-width="2"/>',
  smg: '<path d="M10 14h12l4-3h46v4h12v4H72v4H52l-4 3h-8l2-3H32l-4 14h-8l4-14h-4l-4-4H10z"/><path d="M44 23h7l-3 15h-7z"/><rect x="34" y="7" width="10" height="4"/>',
  shotgun: '<path d="M4 18l22-5h14v-2h56v5H40v5h28v5H44v-2h-4l-6 4H24L6 26z"/><path d="M28 23l4 10h-7l-4-9z"/>',
  rifle: '<path d="M4 15l20-3h8v-1h38v4h18v2h10v3H88v2H70v3H54l-6 3h-4l-4 12h-8l4-12h-4l-6-3h-2L6 27z"/><path d="M52 26l9 1-6 12h-8z"/><rect x="40" y="6" width="16" height="4"/><rect x="46" y="10" width="4" height="2"/>',
  machete: '<path d="M8 22h22v-5H8z"/><path d="M30 16c20-4 44-6 64-2-6 8-30 12-64 11z"/><rect x="5" y="18" width="5" height="3"/>',
  sniper: '<path d="M2 18l18-3h10v-1h44v3h24v3H74v2H58l-4 3h-4l-3 10h-7l3-10h-4l-6-3h-3L4 28z"/><rect x="34" y="6" width="24" height="6" rx="3"/><rect x="40" y="12" width="3" height="3"/><rect x="50" y="12" width="3" height="3"/><path d="M60 22l8 0-4 12h-3z"/>',
  rpg: '<rect x="10" y="15" width="70" height="9" rx="2"/><path d="M80 12l16 7-16 8z"/><path d="M36 24h7l-2 12h-6zM52 24h6l-2 9h-6z"/><rect x="30" y="9" width="10" height="6"/>',
  grenade: '<ellipse cx="50" cy="25" rx="13" ry="14"/><rect x="45" y="6" width="10" height="7"/><path d="M55 8h9v4h-9z"/><path d="M38 22h24M38 28h24M50 12v26" stroke="#000" stroke-opacity=".35" stroke-width="2"/>',
};
export const iconSvg = (id, cls = '') => `<svg class="${cls}" viewBox="0 0 100 40" fill="currentColor">${ICONS[id]}</svg>`;

const N = WEAPONS.length;
const SLOT = (Math.PI * 2) / N;
let el, slots = [], cursor, cName, cInfo, cIcon;
let open = false, sel = -1, vx = 0, vy = 0, openT = 0, lastShown = -2;

export function initWheel() {
  el = document.createElement('div');
  el.id = 'wheel';
  const R = 150, r = 62; // radios en px del aro (exterior / interior)
  let svg = `<svg class="ring" viewBox="-200 -200 400 400">`;
  for (let i = 0; i < N; i++) {
    const a0 = i * SLOT - SLOT / 2 - Math.PI / 2 + 0.025, a1 = a0 + SLOT - 0.05;
    const p = (rad, a) => `${(Math.cos(a) * rad).toFixed(1)} ${(Math.sin(a) * rad).toFixed(1)}`;
    svg += `<path class="seg" data-i="${i}" d="M${p(R, a0)} A${R} ${R} 0 0 1 ${p(R, a1)} L${p(r, a1)} A${r} ${r} 0 0 0 ${p(r, a0)}Z"/>`;
  }
  svg += '</svg>';
  el.innerHTML = `<div class="wbox">${svg}<div class="wcenter"><div class="wcicon"></div><div class="wcname"></div><div class="wcinfo"></div></div><div class="wcursor"></div></div><div class="whelp"></div>`;
  const box = el.querySelector('.wbox');
  for (let i = 0; i < N; i++) {
    const a = i * SLOT - Math.PI / 2, rr = 106;
    const s = document.createElement('div');
    s.className = 'wslot';
    s.style.left = `calc(50% + ${(Math.cos(a) * rr).toFixed(1)}px)`;
    s.style.top = `calc(50% + ${(Math.sin(a) * rr).toFixed(1)}px)`;
    s.innerHTML = `${iconSvg(WEAPONS[i].id, 'wico')}<div class="wammo"></div>`;
    box.appendChild(s);
    slots.push({ div: s, seg: el.querySelector(`.seg[data-i="${i}"]`), ammo: s.querySelector('.wammo') });
  }
  document.body.appendChild(el);
  cursor = el.querySelector('.wcursor');
  cName = el.querySelector('.wcname'); cInfo = el.querySelector('.wcinfo'); cIcon = el.querySelector('.wcicon');
  G.wheel = { touchHold: false, tx: 0, ty: 0 };
}

const canOpen = () => G.started && !G.paused && !G.uiOpen && G.player && !G.player.dead && !G.player.vehicle;

function show() {
  open = true; G.wheelOpen = true; vx = vy = 0; sel = -1; openT = 0; lastShown = -2;
  el.classList.add('on'); document.body.classList.add('wheel-open');
  el.querySelector('.whelp').textContent = G.touch ? 'Arrastra hacia un arma y suelta' : 'Mueve el ratón hacia un arma y suelta Tab';
  sfx('click', 0.5);
  refresh();
}

function hide(apply) {
  open = false; G.wheelOpen = false;
  el.classList.remove('on'); document.body.classList.remove('wheel-open');
  const P = G.player;
  if (apply && sel >= 0 && P.owned[sel] && sel !== P.weapon) { P.selectWeapon(sel); sfx('reload', 0.45); }
}

function refresh() {
  const P = G.player;
  for (let i = 0; i < N; i++) {
    const w = WEAPONS[i], s = slots[i], own = P.owned[i];
    s.div.classList.toggle('locked', !own);
    s.div.classList.toggle('cur', i === P.weapon);
    s.div.classList.toggle('sel', i === sel);
    s.seg.classList.toggle('sel', i === sel);
    s.seg.classList.toggle('cur', i === P.weapon);
    s.ammo.textContent = !own ? '🔒' : w.melee ? '∞' : `${P.clip[i] + P.ammo[i]}`;
  }
  const show = sel >= 0 ? sel : P.weapon;
  if (show === lastShown) return;
  lastShown = show;
  const w = WEAPONS[show], own = P.owned[show];
  cIcon.innerHTML = iconSvg(w.id);
  cName.textContent = w.name;
  cInfo.innerHTML = !own ? `Bloqueada · cómprala en la armería (${fmtMoney(w.price)})`
    : w.melee ? 'Cuerpo a cuerpo'
      : `${P.clip[show]} / ${P.ammo[show]} balas<br>${bars(w)}`;
}

// barras de daño / cadencia / alcance como referencia rápida
function bars(w) {
  const dmg = Math.min(1, (w.dmg * (w.pellets || 1)) / 120), rate = Math.min(1, 0.075 / w.rate), rng = Math.min(1, w.range / 220);
  const b = (l, v) => `<span class="wbar"><i>${l}</i><b style="width:${Math.round(v * 100)}%"></b></span>`;
  return b('Daño', dmg) + b('Cadencia', rate) + b('Alcance', rng);
}

// Se llama cada cuadro antes de la simulación. Devuelve el factor de tiempo (cámara lenta).
export function updateWheel(dt) {
  const want = canOpen() && (keys.Tab || G.wheel.touchHold);
  if (want && !open) show();
  else if (!want && open) hide(canOpen());
  if (!open) return 1;
  openT += dt;
  // el ratón (o el dedo) mueve un cursor virtual en lugar de la cámara
  if (G.wheel.touchHold) { vx = G.wheel.tx; vy = G.wheel.ty; }
  else { vx += mouse.dx * 0.9; vy += mouse.dy * 0.9; }
  const d = Math.hypot(vx, vy), maxR = 120;
  if (d > maxR) { vx *= maxR / d; vy *= maxR / d; }
  mouse.dx = mouse.dy = 0; mouse.wheel = 0; mouse.left = false; consume('Mouse0');
  const prev = sel;
  if (Math.hypot(vx, vy) > 28) {
    const a = Math.atan2(vy, vx) + Math.PI / 2;
    sel = ((Math.round(a / SLOT) % N) + N) % N;
  } else sel = -1;
  if (sel !== prev && sel >= 0) sfx('click', 0.25);
  cursor.style.transform = `translate(calc(-50% + ${vx.toFixed(0)}px), calc(-50% + ${vy.toFixed(0)}px))`;
  refresh();
  return 0.25;
}

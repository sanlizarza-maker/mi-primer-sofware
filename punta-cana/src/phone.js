// Teléfono: tecla P (o el botón 📱). Contactos, mapa, misiones, banco, inmobiliaria, mecánico y trucos.
import * as THREE from 'three';
import { G } from './state.js';
import { HUD } from './hud.js';
import { sfx } from './audio.js';
import { Vehicle } from './vehicles.js';
import { CAR_SPECS } from './models.js';
import { WEAPONS } from './weapons.js';
import { setWanted } from './combat.js';
import { ROADS, GMIN, GMAX, GRIDS, groundHeight, LOC, ISLANDS, HOUSES } from './world.js';
import { PROPS } from './property.js';
import { resolveCircle } from './collision.js';
import { fmtMoney } from './util.js';
import { clearInput } from './input.js';
import { NET, VOICE, voiceJoin, voiceLeave, voiceMute, goToFriend } from './net.js';

const $ = (id) => document.getElementById(id);
let screen = 'home';

// punto en el carril derecho de la calle más cercana (para que el mecánico te deje el carro)
function nearRoadPoint(x, z) {
  let best = null, bd = Infinity;
  for (const g of GRIDS) {
    for (const r of g.xs) {
      const t1 = Math.max(g.z0, Math.min(g.z1, z)), d1 = Math.abs(x - r) + Math.abs(z - t1) * 0.2;
      if (d1 < bd) { bd = d1; best = { x: r + 4, z: Math.min(t1 + 14, g.z1 - 14), h: 0 }; }
    }
    for (const r of g.zs) {
      const t2 = Math.max(g.x0, Math.min(g.x1, x)), d2 = Math.abs(z - r) + Math.abs(x - t2) * 0.2;
      if (d2 < bd) { bd = d2; best = { x: Math.min(t2 + 14, g.x1 - 14), z: r - 4, h: Math.PI / 2 }; }
    }
  }
  if (!best || bd > 260) return null;
  for (const v of G.vehicles) if (Math.hypot(v.pos.x - best.x, v.pos.z - best.z) < 6) { best.z += 9 * Math.cos(best.h); best.x += 9 * Math.sin(best.h); }
  return best;
}

const TAXI = [
  ['Casa segura', 194, 100], ['Centro (banco)', -30, 30], ['Aeropuerto', -380, -470], ['Marina y playa', 420, 520],
  ['Concesionario', 112, -90], ['Hospital', -68, -100], ['Casino', 360, -196], ['Torre Caribe 360', 4, -232],
  ['Miami · Ocean Drive', 354, -940], ['Miami · Brickell', 150, -1030],
];

function teleport(x, z, label) {
  const P = G.player;
  if (P.vehicle) { G.flashHint('Bájate del vehículo primero'); return false; }
  if (G.mission) { G.flashHint('No puedes usar el taxi durante una misión'); return false; }
  if (G.wanted > 0) { G.flashHint('Con la policía detrás nadie te lleva'); return false; }
  const p = { x, z }; resolveCircle(p, 0.6, 0.5);
  P.pos.set(p.x, groundHeight(p.x, p.z), p.z); P.vy = 0; P.lastIsland = null;
  document.body.classList.add('fade'); setTimeout(() => document.body.classList.remove('fade'), 700);
  HUD.big(label, '#ffd34d', 2);
  return true;
}

function spawnInFront(key) {
  const P = G.player; if (P.vehicle) { G.flashHint('Bájate primero'); return; }
  const s = CAR_SPECS[key]; if (!s) return;
  const dist = s.plane ? 18 : s.boat ? 12 : 7;
  const h = P.heading, x = P.pos.x + Math.sin(h) * dist, z = P.pos.z + Math.cos(h) * dist;
  if (s.boat && groundHeight(x, z) > -1.2) { G.flashHint('Los barcos solo aparecen en el agua'); return; }
  const v = new Vehicle(key, x, z, h, { persistent: true });
  if (s.plane) v.pos.y = groundHeight(x, z);
  G.flashHint(s.name + ' listo');
}

const APPS = [
  ['contactos', '📞', 'Contactos', '#2ecc71'], ['mapa', '🗺️', 'Mapa', '#3498db'], ['misiones', '🎯', 'Misiones', '#e67e22'],
  ['banco', '🏦', 'Banco', '#16a085'], ['inmo', '🏝️', 'Islas y casas', '#f1c40f'], ['mecanico', '🔧', 'Mecánico', '#7f8c8d'],
  ['llamada', '🎧', 'Llamada', '#27ae60'], ['trucos', '🕹️', 'Trucos', '#9b59b6'], ['hora', '🌤️', 'Clima y hora', '#5dade2'],
];

function render() {
  const b = $('phBody'); b.innerHTML = '';
  const h = Math.floor(G.hour), m = Math.floor((G.hour % 1) * 60);
  $('phTime').textContent = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  const back = () => { const k = document.createElement('div'); k.className = 'phBack'; k.textContent = '‹ Inicio'; k.onclick = () => { screen = 'home'; sfx('click', 0.5); render(); }; b.appendChild(k); };
  const title = (t) => { const d = document.createElement('div'); d.className = 'phTitle'; d.textContent = t; b.appendChild(d); };
  const item = (name, desc, fn, dis) => {
    const d = document.createElement('div'); d.className = 'phItem' + (dis ? ' dis' : '');
    d.innerHTML = `<b>${name}</b>${desc ? `<small>${desc}</small>` : ''}`;
    if (!dis) d.onclick = () => { sfx('click', 0.6); const r = fn(); if (r === 'close') closePhone(); else render(); };
    b.appendChild(d);
  };
  const P = G.player;
  if (screen === 'home') {
    const g = document.createElement('div'); g.className = 'phGrid';
    for (const [id, ic, name, col] of APPS) {
      const a = document.createElement('div'); a.className = 'phApp';
      a.innerHTML = `<i style="background:${col}">${ic}</i><span>${name}</span>`;
      a.onclick = () => {
        sfx('click', 0.6);
        if (id === 'mapa') { closePhone(); G.openMap && G.openMap(); return; }
        if (id === 'inmo') { closePhone(); G.openRealEstate(); return; }
        if (id === 'mecanico') { closePhone(); G.openGarage(); return; }
        if (id === 'ajustes') { closePhone(); return; }
        screen = id; render();
      };
      g.appendChild(a);
    }
    b.appendChild(g);
    const n = document.createElement('div'); n.className = 'phNote';
    n.innerHTML = G.nextMissionTitle ? `Próxima misión: <b>${G.nextMissionTitle}</b>` : G.mission ? 'Estás en una misión' : '¡Terminaste todas las misiones!';
    b.appendChild(n);
    return;
  }
  back();
  if (screen === 'contactos') {
    title('Contactos');
    item('🔧 Mecánico', 'Te trae cualquier vehículo tuyo · $250', () => { closePhone(); G.openGarage(); });
    item('🚕 Taxi', 'Te lleva rápido a cualquier parte · $300', () => { screen = 'taxi'; });
    const isl = ISLANDS.filter((q) => PROPS.islands.includes(q.id));
    if (isl.length) item('🚁 Helicóptero privado', 'Te deja en tu isla · $2,000', () => { screen = 'heli'; });
    const cost = 2500 * G.wanted;
    item('⚖️ Licenciado Pérez', G.wanted ? `Te quita las estrellas por ${fmtMoney(cost)}` : 'No te busca la policía', () => {
      if (G.mission) { G.flashHint('Durante una misión no puede ayudarte'); return; }
      G.money -= cost; setWanted(0); sfx('cash'); HUD.big('ESTRELLAS BORRADAS', '#7ee081', 2); return 'close';
    }, !G.wanted || G.money < cost);
    item('🏠 Mamá', '"¿Ya comiste, mijo?"', () => { HUD.say('Mamá: ¡Cuídate mucho y no te metas en problemas!', 3); return 'close'; });
  } else if (screen === 'taxi') {
    title('Taxi · $300');
    const dest = TAXI.slice();
    for (const id of PROPS.houses) { const h = HOUSES.find((q) => q.id === id); if (h) dest.push(['⌂ ' + h.name, h.door.x, h.door.z + 3]); }
    for (const [name, x, z] of dest) item(name, '', () => { if (G.money < 300) return; if (teleport(x, z, name)) { G.money -= 300; sfx('cash'); return 'close'; } }, G.money < 300);
  } else if (screen === 'heli') {
    title('Helicóptero · $2,000');
    for (const isl of ISLANDS.filter((q) => PROPS.islands.includes(q.id))) item(isl.name, '', () => {
      if (G.money < 2000) return; if (teleport(isl.door.x, isl.door.z + 3, isl.name)) { G.money -= 2000; sfx('cash'); return 'close'; }
    }, G.money < 2000);
  } else if (screen === 'misiones') {
    title('Misiones');
    if (G.mission) item('Misión en curso', 'Termínala o falla para empezar otra', () => {}, true);
    else if (G.nextMissionPos) item(G.nextMissionTitle || 'Siguiente misión', 'Marcar en el GPS (estrella amarilla M)', () => { G.waypoint = { ...G.nextMissionPos }; G.flashHint('Ruta marcada'); return 'close'; });
    else item('¡Completaste todo!', 'Eres una leyenda de Punta Cana', () => {}, true);
    item('Progreso', `${G.progress} misiones completadas`, () => {}, true);
    if (G.coopActive && G.coopActive()) item('💰 Cancelar el Golpe al Casino', 'Se cancela para toda la sala', () => { G.coopCancel(); return 'close'; });
    else item('💰 Golpe al Casino (con amigos)', 'Fácil · $60,000 para cada uno · marca morada frente al casino', () => { G.waypoint = { x: 371, z: -184 }; G.flashHint('Ruta marcada al casino'); return 'close'; }, !!G.mission);
  } else if (screen === 'banco') {
    title('Banco del Este');
    let worth = 0;
    item('Saldo', fmtMoney(G.money), () => {}, true);
    const nh = PROPS.houses.length, ni = PROPS.islands.length, nv = PROPS.vehicles.length;
    for (const id of PROPS.houses) worth += (HOUSES.find((q) => q.id === id) || { price: 0 }).price;
    for (const id of PROPS.islands) worth += (ISLANDS.find((q) => q.id === id) || { price: 0 }).price;
    item('Propiedades', `${nh} casa(s) · ${ni} isla(s) · ${nv} vehículo(s)`, () => {}, true);
    item('Valor de tus casas e islas', fmtMoney(worth), () => {}, true);
  } else if (screen === 'llamada') {
    title('Llamada con amigos');
    if (!NET.on) {
      item('No estás en una sala', 'Abre el menú (Esc) → Jugar online o crea una sala con tus amigos', () => {}, true);
    } else {
      const others = [...NET.remotes.values()];
      item(others.length ? `Sala: ${others.length + 1} jugadores` : 'Estás solo en la sala', others.map((r) => r.name).join(', ') || 'Comparte el código ' + NET.code, () => {}, true);
      if (!VOICE.on) item('🟢 Unirme a la llamada', 'Te pide permiso para el micrófono · tecla K', () => { voiceJoin().then(() => render()); });
      else {
        item(VOICE.muted ? '🎙️ Activar micrófono' : '🔇 Silenciar micrófono', '', () => { voiceMute(); });
        item('🔴 Colgar', 'Salir de la llamada · tecla K', () => { voiceLeave(); });
        for (const id of VOICE.members.keys()) { const r = NET.remotes.get(id); item('   🎧 ' + (r ? r.name : VOICE.members.get(id)), VOICE.calls.has(id) ? 'conectado' : 'conectando…', () => {}, true); }
      }
      if (others.length) item('📍 Ir con mis amigos', 'Te lleva al lado del primero', () => { if (P.vehicle || G.mission || G.wanted) { G.flashHint('Ahora no se puede'); return; } if (goToFriend()) return 'close'; });
    }
  } else if (screen === 'trucos') {
    title('Trucos');
    item('❤️ Vida y chaleco llenos', '', () => { P.hp = P.maxHp; P.armor = 100; G.flashHint('Vida llena'); });
    item('🔫 Todas las armas', 'Con munición', () => { WEAPONS.forEach((w, i) => { if (i) P.give(i, w.ammoPack ? w.ammoPack * 3 : 1); }); G.flashHint('Armas listas'); });
    item('🚓 Quitar policía', '', () => { if (G.mission) { G.flashHint('No durante una misión'); return; } setWanted(0); G.flashHint('Sin estrellas'); });
    item('Aparecer vehículo:', 'Sale delante de ti', () => {}, true);
    for (const k of ['caza', 'jet', 'airliner', 'twin', 'acro', 'tanque', 'veloce', 'moto', 'cigarro']) if (CAR_SPECS[k]) item('   ' + CAR_SPECS[k].name, '', () => { spawnInFront(k); return 'close'; });
    const n = document.createElement('div'); n.className = 'phNote'; n.textContent = 'No hay truco de dinero: eso se gana con misiones y robos.'; b.appendChild(n);
  } else if (screen === 'hora') {
    title('Clima y hora');
    for (const [name, hr] of [['Mañana (8:00)', 8], ['Mediodía (12:00)', 12], ['Atardecer (18:30)', 18.5], ['Noche (22:00)', 22]]) item(name, '', () => { G.hour = hr; });
    item('Adelantar 3 horas', 'También con la tecla T', () => { G.hour = (G.hour + 3) % 24; });
  }
}

export function openPhone() {
  if (G.uiOpen || !G.started || G.player.dead) return;
  G.uiOpen = true; G.phoneOpen = true; clearInput();
  document.exitPointerLock && document.exitPointerLock();
  screen = 'home'; render();
  $('phone').classList.remove('hidden');
  sfx('click', 0.8);
}
export function closePhone() {
  if (!G.phoneOpen) return;
  $('phone').classList.add('hidden');
  G.phoneOpen = false; G.uiOpen = false; clearInput();
  G.lockPointer && G.lockPointer();
}
export function initPhone() {
  G.nearRoadPoint = nearRoadPoint;
  G.openPhone = openPhone; G.closePhone = closePhone;
  $('phClose').onclick = closePhone;
  void THREE;
}

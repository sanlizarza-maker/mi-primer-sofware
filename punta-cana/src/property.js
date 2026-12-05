// Propiedades: comprar y vender casas, carros, aviones y yates.
// Casas: marca verde en la puerta (cartel SE VENDE). Carros: concesionario Supercarros.
// Aviones: hangar del aeropuerto. Barcos y yates: Marina Cap Cana. Todo se guarda con la partida.
import { G } from './state.js';
import { HUD } from './hud.js';
import { Vehicle } from './vehicles.js';
import { CAR_SPECS, paintMat } from './models.js';
import { Marker } from './missions.js';
import { HOUSES, houseSigns, groundHeight, ISLANDS, sign } from './world.js';
import { sfx } from './audio.js';
import { fmtMoney } from './util.js';

export const CATALOG = {
  car: [
    ['sedan', 9000], ['moto', 12000], ['tacona', 16000], ['mustango', 38000], ['rango', 45000], ['volta', 55000],
    ['claseg', 70000], ['porsa', 75000], ['supremo', 80000], ['aston', 95000], ['demonio', 110000], ['ferrino', 130000], ['mclara', 160000], ['lambora', 190000], ['veloce', 240000], ['rimac', 320000],
  ],
  plane: [['plane', 60000], ['acro', 110000], ['twin', 180000], ['jet', 420000], ['airliner', 950000], ['caza', 1500000]],
  boat: [['jetski', 9000], ['lancha', 40000], ['cigarro', 110000], ['yate', 380000]],
};
const PRICE = {};
for (const k in CATALOG) for (const [key, p] of CATALOG[k]) PRICE[key] = p;
const SELL_OWNED = 0.6, SELL_STOLEN = 0.25;
const catOf = (key) => (CAR_SPECS[key].plane ? 'plane' : CAR_SPECS[key].boat ? 'boat' : 'car');

// lugares de compra y dónde aparece lo que compras
const SHOPS = {
  car: { name: 'SUPERCARROS', color: '#ff8800', x: 108, z: -104, spawn: { x: 125, z: -64, h: Math.PI / 2 } },
  plane: { name: 'HANGAR PRIVADO', color: '#7fd8ff', x: -570, z: -490, spawn: { x: -530, z: -600, h: Math.PI / 2 } },
  boat: { name: 'MARINA CAP CANA', color: '#3fa9ff', x: 395, z: 482, spawn: { x: 550, z: 527, h: Math.PI / 2 }, spawnBig: { x: 548, z: 512.5, h: Math.PI / 2 } },
};

export const PROPS = { houses: [], vehicles: [], islands: [] }; // vehicles: [{ id, key }]
const live = new Map(); // id -> Vehicle en el mundo
// Taller Turbo: reparar y tunear el carro que traes (motor, frenos, suspensión, blindaje y pintura)
const TUNE = { x: 161.5, z: -120 };
const TUNE_COLORS = [['Rojo', 0xc8102e], ['Negro mate', 0x0d0f12], ['Blanco perla', 0xf2f2f2], ['Azul', 0x1f6fd1], ['Amarillo', 0xf5c400], ['Verde', 0x1b7a3a], ['Naranja', 0xff6a00], ['Morado', 0x6a2c91], ['Rosa', 0xff5fa2], ['Plata', 0xbfc3c7], ['Dorado', 0xc9a227]];
const UPG = [
  ['eng', 'Motor', 'Más velocidad y aceleración', [6000, 14000, 28000]],
  ['brk', 'Frenos', 'Frena en menos distancia', [3000, 7000, 12000]],
  ['sus', 'Suspensión y llantas', 'Más agarre en las curvas', [3000, 7000, 12000]],
  ['arm', 'Blindaje', 'Aguanta más choques y balas', [6000, 15000, 30000]],
];
export function applyMods(v, mods) {
  if (!mods) return;
  const base = CAR_SPECS[v.key];
  if (!v.spec._own) v.spec = { ...base, _own: true };
  const e = mods.eng || 0;
  v.spec.maxSpeed = base.maxSpeed * (1 + 0.07 * e); v.spec.accel = base.accel * (1 + 0.14 * e);
  v.spec.brake = base.brake * (1 + 0.12 * (mods.brk || 0)); v.spec.grip = base.grip * (1 + 0.07 * (mods.sus || 0));
  const old = v.maxHp; v.maxHp = base.hp * (1 + 0.5 * (mods.arm || 0)); v.hp = Math.min(v.maxHp, v.hp + Math.max(0, v.maxHp - old));
  if (mods.color != null && v.parts.bodyMesh) v.parts.bodyMesh.material = paintMat(mods.color);
  v.mods = mods;
}
function saveMods(v) {
  if (!v.owned) return;
  const item = PROPS.vehicles.find((q) => q.id === v.owned);
  if (item) { item.mods = { ...v.mods }; G.save(); }
}
function openTune() {
  G.openPanel('TALLER TURBO', '#ff3b6b', (ui) => {
    const v = G.player.vehicle;
    if (!v || v.isPlane || v.isBoat || v.spec.tank) { ui.note('Ven manejando un carro o una moto.'); return; }
    const mods = v.mods || {};
    ui.note(`<b>${v.spec.name}</b> · vida ${Math.round(v.hp)}/${Math.round(v.maxHp)}${v.owned ? ' · es tuyo: las mejoras se guardan' : ' · no es tuyo: las mejoras se pierden si lo dejas'}`);
    const dmg = v.hp < v.maxHp || v.dents || (v.parts.glass && v.parts.glass.userData.orig);
    ui.buy('Reparar', dmg ? 'Arregla abolladuras, vidrios y motor' : 'Está como nuevo', 500, !!dmg, () => { v.repair(); HUD.hint('Reparado'); });
    for (const [k, name, desc, prices] of UPG) {
      const lvl = mods[k] || 0;
      if (lvl >= 3) { ui.row(name + ' ★★★', 'Nivel máximo', 'Listo', false, () => {}); continue; }
      ui.buy(`${name} nivel ${lvl + 1}`, desc + ` (tienes nivel ${lvl}/3)`, prices[lvl], true, () => { applyMods(v, { ...mods, [k]: lvl + 1 }); if (k === 'arm') v.hp = v.maxHp; saveMods(v); });
    }
    ui.head('Pintura · $1,000');
    for (const [name, c] of TUNE_COLORS) ui.buy(name, mods.color === c ? 'Color actual' : '', 1000, mods.color !== c, () => { applyMods(v, { ...mods, color: c }); saveMods(v); });
  });
}
let markers = [];

export function loadProps(save) {
  PROPS.houses = (save && save.houses) || [];
  PROPS.vehicles = (save && save.vehicles) || [];
  PROPS.islands = (save && save.islands) || [];
  refreshSigns();
}
export const propsSave = () => ({ houses: PROPS.houses.slice(), vehicles: PROPS.vehicles.slice(), islands: PROPS.islands.slice() });

function refreshSigns() {
  for (const h of HOUSES) if (houseSigns[h.id]) houseSigns[h.id].visible = !PROPS.houses.includes(h.id);
  for (const m of markers) if (m.house) m.mesh.material.color.setHex(PROPS.houses.includes(m.house.id) ? 0x3fa9ff : 0x6cff6c);
  for (const m of markers) if (m.island) m.mesh.material.color.setHex(PROPS.islands.includes(m.island.id) ? 0x3fa9ff : 0xffd34d);
}

export function initProperty() {
  for (const h of HOUSES) { const m = new Marker(h.door.x, h.door.z, 1.5, 0x6cff6c); m.house = h; markers.push(m); }
  for (const isl of ISLANDS) { const m = new Marker(isl.door.x, isl.door.z, 1.8, 0xffd34d); m.island = isl; markers.push(m); }
  { const m = new Marker(TUNE.x, TUNE.z, 3, 0xff3b6b); m.tune = true; markers.push(m); sign('TALLER TURBO', 166.5, 4.2, TUNE.z, 9, 1.8, -Math.PI / 2, '#1a0b12', '#ff3b6b', 0.9); }
  for (const k in SHOPS) { const s = SHOPS[k]; const m = new Marker(s.x, s.z, 2.2, parseInt(s.color.slice(1), 16)); m.shop = k; markers.push(m); }
  refreshSigns();
  G.propBlips = propBlips;
  G.homeSpawn = homeSpawn;
  G.openRealEstate = openRealEstate;
  G.openGarage = openGarage;
}

// casa propia más cercana (para despertar ahí después de morir)
function homeSpawn(from) {
  let best = null, bd = Infinity;
  for (const id of PROPS.houses) {
    const h = HOUSES.find((q) => q.id === id); if (!h) continue;
    const d = Math.hypot(h.door.x - from.x, h.door.z - from.z);
    if (d < bd) { bd = d; best = h; }
  }
  for (const id of PROPS.islands) {
    const h = ISLANDS.find((q) => q.id === id); if (!h) continue;
    const d = Math.hypot(h.door.x - from.x, h.door.z - from.z);
    if (d < bd) { bd = d; best = h; }
  }
  return best ? { x: best.door.x, z: best.door.z + 3, name: best.name } : null;
}

function propBlips() {
  const out = [];
  for (const h of HOUSES) {
    const own = PROPS.houses.includes(h.id);
    out.push({ x: h.door.x, z: h.door.z, c: own ? '#3fa9ff' : '#6cff6c', s: own ? 7 : 6, label: own ? '⌂' : '$⌂', edge: false });
  }
  for (const isl of ISLANDS) {
    const own = PROPS.islands.includes(isl.id);
    out.push({ x: isl.door.x, z: isl.door.z, c: own ? '#3fa9ff' : '#ffd34d', s: own ? 8 : 7, label: own ? '⌂' : '$', edge: false });
  }
  out.push({ x: SHOPS.plane.x, z: SHOPS.plane.z, c: '#7fd8ff', s: 7, label: '✈', edge: false });
  out.push({ x: TUNE.x, z: TUNE.z, c: '#ff3b6b', s: 7, label: 'T', edge: false });
  return out;
}

let nextId = 1;
function newId() { let id; do id = 'v' + Date.now().toString(36) + (nextId++); while (PROPS.vehicles.some((v) => v.id === id)); return id; }

// saca un vehículo tuyo en un lugar (si ya estaba en el mundo, lo trae)
function deliver(item, at) {
  const P = G.player;
  const old = live.get(item.id);
  if (old && !old.removed) {
    if (P.vehicle === old) { HUD.hint('Ya estás manejando ese vehículo'); return false; }
    old.remove();
  }
  // apartar lo que esté estorbando en el lugar
  for (const v of G.vehicles.slice()) {
    if (v === P.vehicle || v.mission || v.driver === 'player') continue;
    if (Math.hypot(v.pos.x - at.x, v.pos.z - at.z) < (CAR_SPECS[item.key].yacht ? 12 : 5)) { if (v.spot) { v.spot.vehicle = null; v.spot = null; } v.remove(); }
  }
  const v = new Vehicle(item.key, at.x, at.z, at.h, { persistent: true });
  v.owned = item.id; live.set(item.id, v);
  if (item.mods) applyMods(v, item.mods);
  if (item.key === 'plane' || CAR_SPECS[item.key].plane) v.pos.y = groundHeight(at.x, at.z);
  G.waypoint = { x: at.x, z: at.z };
  return true;
}

function spawnPointFor(key, house) {
  const cat = catOf(key);
  if (house && house.dock) {
    if (cat === 'boat') return CAR_SPECS[key].yacht ? { ...house.dock, x: house.dock.x - 6, z: house.dock.z + 6 } : house.dock;
    if (cat === 'plane' && house.strip) return house.strip.spawn;
  }
  if (cat === 'car' && house) return house.garage;
  if (cat === 'boat') return CAR_SPECS[key].yacht ? SHOPS.boat.spawnBig : SHOPS.boat.spawn;
  return SHOPS[cat].spawn;
}

function sellItem(item) {
  const v = live.get(item.id);
  if (v && !v.removed) { if (G.player.vehicle === v) G.player.exitVehicle(); if (G.player.vehicle === v) return; v.remove(); }
  live.delete(item.id);
  PROPS.vehicles = PROPS.vehicles.filter((q) => q.id !== item.id);
  const gain = Math.round(PRICE[item.key] * SELL_OWNED);
  G.money += gain; sfx('cash');
  HUD.big('VENDIDO', '#ffb347', 2, `${CAR_SPECS[item.key].name} · +${fmtMoney(gain)}`);
  G.save();
}

function ownedRows(ui, cat, house) {
  const mine = PROPS.vehicles.filter((q) => catOf(q.key) === cat);
  if (house && house.dock && cat === 'car') return;
  if (!mine.length) return;
  ui.head(cat === 'car' ? 'Tus carros' : cat === 'plane' ? 'Tus aviones' : 'Tus barcos');
  for (const item of mine) {
    const v = live.get(item.id), out = v && !v.removed && !v.dead;
    const s = CAR_SPECS[item.key];
    ui.row(s.name, out ? (v.dead ? 'Destruido' : 'Afuera') : 'Guardado', out ? 'Traer aquí' : 'Sacar', true, () => {
      if (deliver(item, spawnPointFor(item.key, house))) { HUD.big('LISTO', '#5aa9ff', 2, `${s.name} te espera afuera`); return 'close'; }
    }, 'use');
    ui.row('', `Vender ${s.name} (${Math.round(SELL_OWNED * 100)}% de lo que costó)`, `+${fmtMoney(Math.round(PRICE[item.key] * SELL_OWNED))}`, true, () => sellItem(item), 'sell');
  }
}

function openShop(cat) {
  const s = SHOPS[cat];
  G.openPanel(s.name, s.color, (ui) => {
    const P = G.player, v = P.vehicle;
    if (cat === 'car' && v && !v.isPlane && !v.isBoat) {
      ui.head('Vender el carro que traes');
      if (v.owned) {
        const item = PROPS.vehicles.find((q) => q.id === v.owned);
        if (item) ui.row(v.spec.name, 'Es tuyo: te pagan el 60% de lo que costó', `+${fmtMoney(Math.round(PRICE[item.key] * SELL_OWNED))}`, true, () => { sellItem(item); return 'close'; }, 'sell');
      } else if (v.spec.police || v.spec.military || v.spec.tank || v.mission || !PRICE[v.key]) {
        ui.note('Este carro está fichado (policía, militar o de misión). Aquí no lo compran.');
      } else {
        const gain = Math.round(PRICE[v.key] * SELL_STOLEN * (0.5 + 0.5 * v.hp / v.maxHp));
        ui.row(v.spec.name, 'Robado: te dan poco y menos si está golpeado', `+${fmtMoney(gain)}`, true, () => {
          P.exitVehicle(); if (P.vehicle) return; v.remove(); G.money += gain; sfx('cash');
          HUD.big('VENDIDO', '#ffb347', 2, `+${fmtMoney(gain)}`); G.save(); return 'close';
        }, 'sell');
      }
    }
    ui.head(cat === 'car' ? 'Comprar carros' : cat === 'plane' ? 'Comprar aviones' : 'Comprar barcos y yates');
    if (cat === 'car') ui.note('Los carros que compres aparecen aquí afuera. Si tienes casa, también los puedes sacar desde tu garaje.');
    for (const [key, price] of CATALOG[cat]) {
      const sp = CAR_SPECS[key], n = PROPS.vehicles.filter((q) => q.key === key).length;
      const info = sp.plane ? `Vel. máx ${Math.round(sp.maxSpeed * 3.6)} km/h · despega a ${Math.round(sp.stall * 3.6)} km/h` : `Vel. máx ${Math.round(sp.maxSpeed * 3.6)} km/h`;
      ui.buy(sp.name, info + (n ? ` · tienes ${n}` : ''), price, true, () => {
        const item = { id: newId(), key };
        PROPS.vehicles.push(item);
        deliver(item, spawnPointFor(key, null));
        HUD.big('¡COMPRADO!', '#7ee081', 2.5, `${sp.name} te espera afuera`);
        G.save();
        return 'close';
      });
    }
    ownedRows(ui, cat, null);
  });
}

function openHouse(h) {
  const own = () => PROPS.houses.includes(h.id);
  G.openPanel(h.name.toUpperCase(), own() ? '#3fa9ff' : '#6cff6c', (ui) => {
    const P = G.player;
    if (!own()) {
      ui.note(h.desc + ' Si tienes casa: guardas la partida aquí, recuperas la salud y si te matan despiertas en tu casa más cercana.');
      ui.buy('Comprar casa', h.desc, h.price, true, () => {
        PROPS.houses.push(h.id); refreshSigns(); G.save();
        HUD.big('¡CASA COMPRADA!', '#7ee081', 3, h.name);
        return 'close';
      });
      return;
    }
    ui.head('Tu casa');
    ui.row('Guardar partida', 'Guarda todo lo que tienes', 'Guardar', true, () => { G.save(); HUD.big('PARTIDA GUARDADA', '#3fa9ff', 2); return 'close'; }, 'use');
    ui.row('Descansar', 'Duermes 8 horas: salud llena', 'Dormir', !G.mission && G.wanted === 0, () => {
      P.hp = P.maxHp; G.hour = (G.hour + 8) % 24; G.save();
      HUD.big('BUENOS DÍAS', '#ffd34d', 2.5, 'Salud llena · partida guardada'); return 'close';
    }, 'use');
    ownedRows(ui, 'car', h);
    ui.head('Vender');
    ui.row('Vender la casa', `Te pagan el ${Math.round(SELL_OWNED * 100)}% de lo que costó`, `+${fmtMoney(Math.round(h.price * SELL_OWNED))}`, true, () => {
      PROPS.houses = PROPS.houses.filter((q) => q !== h.id); refreshSigns();
      const gain = Math.round(h.price * SELL_OWNED); G.money += gain; sfx('cash'); G.save();
      HUD.big('CASA VENDIDA', '#ffb347', 2.5, `+${fmtMoney(gain)}`); return 'close';
    }, 'sell');
  });
}

function openIsland(isl) {
  const own = () => PROPS.islands.includes(isl.id);
  G.openPanel(isl.name.toUpperCase(), own() ? '#3fa9ff' : '#ffd34d', (ui) => {
    const P = G.player;
    if (!own()) {
      ui.note(isl.desc + ' Tu isla es tu casa: guardas, descansas, despiertas aquí si te matan y tus barcos llegan a tu muelle' + (isl.strip ? ' y tus aviones a tu pista.' : '.'));
      ui.buy('Comprar isla', isl.desc, isl.price, true, () => buyIsland(isl));
      return;
    }
    ui.head('Tu isla');
    ui.row('Guardar partida', 'Guarda todo lo que tienes', 'Guardar', true, () => { G.save(); HUD.big('PARTIDA GUARDADA', '#3fa9ff', 2); return 'close'; }, 'use');
    ui.row('Descansar', 'Duermes 8 horas: salud llena', 'Dormir', !G.mission && G.wanted === 0, () => {
      P.hp = P.maxHp; G.hour = (G.hour + 8) % 24; G.save();
      HUD.big('BUENOS DÍAS', '#ffd34d', 2.5, 'Salud llena · partida guardada'); return 'close';
    }, 'use');
    ownedRows(ui, 'boat', isl);
    if (isl.strip) ownedRows(ui, 'plane', isl);
    ui.head('Vender');
    ui.row('Vender la isla', `Te pagan el ${Math.round(SELL_OWNED * 100)}% de lo que costó`, `+${fmtMoney(Math.round(isl.price * SELL_OWNED))}`, true, () => {
      PROPS.islands = PROPS.islands.filter((q) => q !== isl.id); refreshSigns();
      const gain = Math.round(isl.price * SELL_OWNED); G.money += gain; sfx('cash'); G.save();
      HUD.big('ISLA VENDIDA', '#ffb347', 2.5, `+${fmtMoney(gain)}`); return 'close';
    }, 'sell');
  });
}
function buyIsland(isl) {
  PROPS.islands.push(isl.id); refreshSigns(); G.save();
  G.waypoint = { x: isl.door.x, z: isl.door.z };
  HUD.big('¡ISLA COMPRADA!', '#ffd34d', 3, `${isl.name} · ve en barco o en avión (tienes una moto acuática en el muelle de la marina)`);
  return 'close';
}
// Inmobiliaria (desde el teléfono): casas e islas
function openRealEstate() {
  G.openPanel('INMOBILIARIA', '#ffd34d', (ui) => {
    ui.head('Islas privadas');
    ui.note('Se llega en barco o en avión. Cada isla tiene muelle y una moto acuática para volver.');
    for (const isl of ISLANDS) {
      if (PROPS.islands.includes(isl.id)) ui.row(isl.name, 'Es tuya · ' + isl.desc, 'Marcar GPS', true, () => { G.waypoint = { x: isl.door.x, z: isl.door.z }; HUD.hint('Destino marcado'); return 'close'; }, 'use');
      else ui.buy(isl.name, isl.desc, isl.price, true, () => buyIsland(isl));
    }
    ui.head('Casas');
    for (const h of HOUSES) {
      if (PROPS.houses.includes(h.id)) ui.row(h.name, 'Es tuya · ' + h.desc, 'Marcar GPS', true, () => { G.waypoint = { x: h.door.x, z: h.door.z }; return 'close'; }, 'use');
      else ui.buy(h.name, h.desc, h.price, true, () => { PROPS.houses.push(h.id); refreshSigns(); G.save(); G.waypoint = { x: h.door.x, z: h.door.z }; HUD.big('¡CASA COMPRADA!', '#7ee081', 3, h.name); return 'close'; });
    }
  });
}
// Mecánico (desde el teléfono): te trae cualquier vehículo tuyo cerca
function openGarage() {
  G.openPanel('MECÁNICO', '#7ee081', (ui) => {
    const P = G.player, pp = P.getPos();
    if (!PROPS.vehicles.length) { ui.note('No tienes vehículos. Cómpralos en el concesionario (S), el hangar (✈) o la marina (⚓).'); return; }
    ui.note('El mecánico te deja el vehículo cerca. Los aviones van al hangar (o a la pista de tu isla) y los barcos a la marina (o al muelle de tu isla).');
    const myIsland = ISLANDS.find((q) => PROPS.islands.includes(q.id) && Math.hypot(q.x - pp.x, q.z - pp.z) < q.rx + 120);
    for (const item of PROPS.vehicles) {
      const sp = CAR_SPECS[item.key], cat = catOf(item.key);
      ui.buy(sp.name, cat === 'car' ? 'Te lo trae a la calle más cercana' : myIsland && (cat === 'boat' || myIsland.strip) ? 'A tu isla' : cat === 'plane' ? 'Al hangar' : 'A la marina', 250, true, () => {
        let at;
        if (cat === 'car') { const r = G.nearRoadPoint ? G.nearRoadPoint(pp.x, pp.z) : null; if (!r || myIsland) { HUD.hint('Aquí no llegan carros'); return; } at = r; }
        else at = spawnPointFor(item.key, myIsland || null);
        if (deliver(item, at)) { HUD.big('EN CAMINO', '#7ee081', 2, `${sp.name} te espera (sigue el GPS)`); G.save(); return 'close'; }
      });
    }
  });
}

export function updateProperty(dt) {
  const P = G.player;
  for (const m of markers) m.update(G.time);
  void dt;
  if (P.dead || G.uiOpen || G.inTrailer) return;
  for (const m of markers) {
    const inVeh = !!P.vehicle;
    // al concesionario se puede llegar manejando para vender el carro
    const ok = m.tune ? inVeh && !P.vehicle.isPlane && !P.vehicle.isBoat : !inVeh || (m.shop === 'car' && !P.vehicle.isPlane && !P.vehicle.isBoat);
    const inside = ok && m.inside(P.getPos(), inVeh ? 2.5 : 0);
    if (!inside) { m.armed = true; continue; }
    if (!m.armed) continue; // hay que salir de la marca para volver a abrirla
    if (inVeh && P.vehicle.speed > 3) { G.flashHint ? G.flashHint(m.tune ? 'Frena para entrar al taller' : 'Frena para vender el carro', 0.5) : 0; continue; }
    m.armed = false;
    if (m.tune) openTune(); else if (m.island) openIsland(m.island); else if (m.house) openHouse(m.house); else openShop(m.shop);
    return;
  }
}

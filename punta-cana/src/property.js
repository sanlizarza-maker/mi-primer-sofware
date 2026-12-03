// Propiedades: comprar y vender casas, carros, aviones y yates.
// Casas: marca verde en la puerta (cartel SE VENDE). Carros: concesionario Supercarros.
// Aviones: hangar del aeropuerto. Barcos y yates: Marina Cap Cana. Todo se guarda con la partida.
import { G } from './state.js';
import { HUD } from './hud.js';
import { Vehicle } from './vehicles.js';
import { CAR_SPECS } from './models.js';
import { Marker } from './missions.js';
import { HOUSES, houseSigns, groundHeight } from './world.js';
import { sfx } from './audio.js';
import { fmtMoney } from './util.js';

export const CATALOG = {
  car: [
    ['sedan', 9000], ['moto', 12000], ['tacona', 16000], ['mustango', 38000], ['rango', 45000], ['volta', 55000],
    ['porsa', 75000], ['aston', 95000], ['ferrino', 130000], ['mclara', 160000], ['lambora', 190000], ['veloce', 240000],
  ],
  plane: [['plane', 60000], ['acro', 110000], ['jet', 420000]],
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

export const PROPS = { houses: [], vehicles: [] }; // vehicles: [{ id, key }]
const live = new Map(); // id -> Vehicle en el mundo
let markers = [];

export function loadProps(save) {
  PROPS.houses = (save && save.houses) || [];
  PROPS.vehicles = (save && save.vehicles) || [];
  refreshSigns();
}
export const propsSave = () => ({ houses: PROPS.houses.slice(), vehicles: PROPS.vehicles.slice() });

function refreshSigns() {
  for (const h of HOUSES) if (houseSigns[h.id]) houseSigns[h.id].visible = !PROPS.houses.includes(h.id);
  for (const m of markers) if (m.house) m.mesh.material.color.setHex(PROPS.houses.includes(m.house.id) ? 0x3fa9ff : 0x6cff6c);
}

export function initProperty() {
  for (const h of HOUSES) { const m = new Marker(h.door.x, h.door.z, 1.5, 0x6cff6c); m.house = h; markers.push(m); }
  for (const k in SHOPS) { const s = SHOPS[k]; const m = new Marker(s.x, s.z, 2.2, parseInt(s.color.slice(1), 16)); m.shop = k; markers.push(m); }
  refreshSigns();
  G.propBlips = propBlips;
  G.homeSpawn = homeSpawn;
}

// casa propia más cercana (para despertar ahí después de morir)
function homeSpawn(from) {
  let best = null, bd = Infinity;
  for (const id of PROPS.houses) {
    const h = HOUSES.find((q) => q.id === id); if (!h) continue;
    const d = Math.hypot(h.door.x - from.x, h.door.z - from.z);
    if (d < bd) { bd = d; best = h; }
  }
  return best ? { x: best.door.x, z: best.door.z, name: best.name } : null;
}

function propBlips() {
  const out = [];
  for (const h of HOUSES) {
    const own = PROPS.houses.includes(h.id);
    out.push({ x: h.door.x, z: h.door.z, c: own ? '#3fa9ff' : '#6cff6c', s: own ? 7 : 6, label: own ? '⌂' : '$⌂', edge: false });
  }
  out.push({ x: SHOPS.plane.x, z: SHOPS.plane.z, c: '#7fd8ff', s: 7, label: '✈', edge: false });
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
  if (item.key === 'plane' || CAR_SPECS[item.key].plane) v.pos.y = groundHeight(at.x, at.z);
  G.waypoint = { x: at.x, z: at.z };
  return true;
}

function spawnPointFor(key, house) {
  const cat = catOf(key);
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

export function updateProperty(dt) {
  const P = G.player;
  for (const m of markers) m.update(G.time);
  void dt;
  if (P.dead || G.uiOpen || G.inTrailer) return;
  for (const m of markers) {
    const inVeh = !!P.vehicle;
    // al concesionario se puede llegar manejando para vender el carro
    const ok = !inVeh || (m.shop === 'car' && !P.vehicle.isPlane && !P.vehicle.isBoat);
    const inside = ok && m.inside(P.getPos(), inVeh ? 2.5 : 0);
    if (!inside) { m.armed = true; continue; }
    if (!m.armed) continue; // hay que salir de la marca para volver a abrirla
    if (inVeh && P.vehicle.speed > 3) { HUD.hint('Frena para vender el carro'); continue; }
    m.armed = false;
    if (m.house) openHouse(m.house); else openShop(m.shop);
    return;
  }
}

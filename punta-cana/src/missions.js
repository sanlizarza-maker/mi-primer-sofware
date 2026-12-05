import * as THREE from 'three';
import { G } from './state.js';
import { HUD } from './hud.js';
import { Vehicle } from './vehicles.js';
import { Ped, spawnTraffic } from './ai.js';
import { LOC, RUNWAY, groundHeight, ROB_SITES, WATER_Y } from './world.js';
import { startCine, showResults } from './cine.js';
import { sfx } from './audio.js';
import { setWanted, STAR_T } from './combat.js';
import { fmtMoney } from './util.js';
import { smoke } from './effects.js';

// ---------- Marcadores ----------
const markerGeo = new THREE.CylinderGeometry(1, 1, 1, 32, 1, true);
export class Marker {
  constructor(x, z, r = 1.6, color = 0xffd34d, h = 3, y) {
    this.x = x; this.z = z; this.r = r; this.y = y;
    this.mesh = new THREE.Mesh(markerGeo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.4, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.mesh.scale.set(r, h, r);
    this.mesh.position.set(x, (y ?? groundHeight(x, z)) + h / 2, z);
    G.scene.add(this.mesh);
  }
  inside(p, extra = 0) { return Math.hypot(p.x - this.x, p.z - this.z) < this.r + extra && (this.y === undefined ? p.y > -100 : Math.abs(p.y - this.y) < 20); }
  update(t) { this.mesh.material.opacity = 0.3 + Math.sin(t * 4) * 0.12; this.mesh.rotation.y = t; }
  remove() { G.scene.remove(this.mesh); this.mesh.material.dispose(); }
}
export class Ring {
  constructor(x, y, z, heading, r = 12) {
    this.x = x; this.y = y; this.z = z; this.r = r;
    this.mesh = new THREE.Mesh(new THREE.TorusGeometry(r, 0.7, 10, 40), new THREE.MeshBasicMaterial({ color: 0xffd34d, transparent: true, opacity: 0.85 }));
    this.mesh.position.set(x, y, z); this.mesh.rotation.y = heading;
    G.scene.add(this.mesh);
  }
  setActive(a) { this.mesh.material.color.setHex(a ? 0xffd34d : 0x3fa9ff); this.mesh.material.opacity = a ? 0.9 : 0.35; }
  remove() { G.scene.remove(this.mesh); this.mesh.geometry.dispose(); this.mesh.material.dispose(); }
}

const P = () => G.player;
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
function ensureVehicle(spec, x, z, h, color) {
  const v = new Vehicle(spec, x, z, h, { color });
  v.mission = true;
  return v;
}

// ---------- Misiones ----------
const MISSIONS = [
  {
    title: 'Llegada a Bávaro', start: { x: 175, z: 115 }, reward: 5000,
    begin(m) {
      HUD.say('<b>Tío Ramón:</b> ¡Klk, sobrino! Bienvenido a Punta Cana. Aquí se vive bien, pero hay que moverse.', 5);
      HUD.say('<b>Tío Ramón:</b> Te dejé un Ferrino Rosso en el concesionario Supercarros. Búscalo y llévalo a la Marina de Cap Cana.', 6);
      m.car = ensureVehicle('ferrino', 125, -76, Math.PI / 2);
      m.step = 0;
    },
    update(m, dt) {
      const p = P();
      if (m.car.dead) return { fail: '¡Destruiste el Ferrino!' };
      if (m.step === 0) {
        HUD.objective('Ve al <b>concesionario</b> y súbete al <b>Ferrino Rosso</b>');
        G.objectivePos = { x: m.car.pos.x, z: m.car.pos.z };
        if (p.vehicle === m.car) { m.step = 1; m.time = 150; m.mk = new Marker(LOC.marina.x, LOC.marina.z, 6); HUD.say('<b>Tío Ramón:</b> ¡Ese motor ruge! Tienes poco tiempo, el comprador está esperando en la marina.', 5); }
      } else {
        m.time -= dt; HUD.timer(m.time);
        m.mk.update(G.time);
        if (m.time <= 0) return { fail: 'Se acabó el tiempo' };
        if (p.vehicle !== m.car) { HUD.objective('Vuelve al <b>Ferrino</b>'); G.objectivePos = { x: m.car.pos.x, z: m.car.pos.z }; }
        else {
          HUD.objective('Lleva el Ferrino a la <b>Marina de Cap Cana</b> sin romperlo');
          G.objectivePos = { x: LOC.marina.x, z: LOC.marina.z };
          if (m.mk.inside(m.car.pos, 1) && m.car.speed < 8) return { ok: true, extra: m.car.hp < m.car.maxHp * 0.5 ? 'El carro llegó golpeado…' : '¡Llegó impecable!' };
        }
      }
    },
    end(m) { if (m.mk) m.mk.remove(); if (m.car && !m.ok) m.car.mission = false; if (m.car) m.car.mission = false; },
  },
  {
    title: 'Los Cuervos', start: { x: -462, z: 210 }, reward: 8000,
    begin(m) {
      HUD.say('<b>Tío Ramón:</b> Una banda, Los Cuervos, le está cobrando “peaje” a los turistas en los almacenes del oeste.', 5);
      HUD.say('<b>Tío Ramón:</b> Toma este subfusil. Sácalos de ahí. Cuidado, que ellos también disparan.', 5);
      P().give(2, 150); P().give(1, 48);
      HUD.big('SUBFUSIL', '#7fd8ff', 2.5, 'Rueda del ratón o 1-5 para cambiar de arma');
      m.gang = [[-570, 195], [-565, 212], [-580, 216], [-552, 200], [-575, 172], [-545, 228], [-590, 240]].map(([x, z]) => new Ped(x, z, { type: 'gang', mission: true, hp: 90 }));
    },
    update(m) {
      const alive = m.gang.filter((g) => !g.dead).length;
      HUD.objective(`Elimina a <b>Los Cuervos</b> (${alive} restantes)`);
      if (alive === 0) return { ok: true };
      const near = m.gang.find((g) => !g.dead);
      G.objectivePos = dist(P().getPos(), LOC.gang) > 80 ? { x: LOC.gang.x, z: LOC.gang.z } : near ? { x: near.pos.x, z: near.pos.z } : null;
    },
    end(m) { for (const g of m.gang || []) { g.mission = false; if (!g.dead) g.remove(); } },
  },
  {
    title: 'Vuelo Panorámico', who: 'Capitana Mena', start: { x: -380, z: -475 }, reward: 15000,
    begin(m) {
      HUD.say('<b>Capitana Mena:</b> El aeropuerto quiere un video aéreo de la costa. Súbete a la avioneta y pasa por todos los aros.', 6);
      HUD.say('<b>Controles de vuelo:</b> W/S motor · ↑/↓ subir/bajar la nariz · A/D inclinar · Q/E timón · Espacio frenos', 7);
      if (!G.plane || G.plane.dead || G.plane.removed) spawnPlane();
      m.step = 0;
      const pts = [[-60, 35, -600], [180, 55, -560], [400, 70, -420], [470, 60, -120], [470, 50, 180], [420, 45, 450], [180, 70, 520], [-200, 90, 320], [-450, 75, -60], [-560, 45, -420]];
      m.rings = pts.map((p, i) => {
        const n = pts[i + 1] || [-370, 0, -600];
        const prev = pts[i - 1] || [-640, 0, -600];
        const h = Math.atan2(n[0] - prev[0], n[2] - prev[2]);
        return new Ring(p[0], p[1], p[2], h);
      });
      m.idx = 0;
      m.rings.forEach((r, i) => r.setActive(i === 0));
    },
    update(m) {
      const p = P(), pl = G.plane;
      if (!pl || pl.dead) return { fail: 'La avioneta se estrelló' };
      if (m.step === 0) {
        HUD.objective('Súbete a la <b>avioneta</b> en la pista');
        G.objectivePos = { x: pl.pos.x, z: pl.pos.z };
        if (p.vehicle === pl) { m.step = 1; HUD.say('<b>Capitana Mena:</b> Acelera con W por la pista y cuando pases de ~90 km/h sube la nariz con ↑.', 6); }
      } else if (m.step === 1) {
        if (p.vehicle !== pl) { HUD.objective('Vuelve a la <b>avioneta</b>'); G.objectivePos = { x: pl.pos.x, z: pl.pos.z }; return; }
        const r = m.rings[m.idx];
        HUD.objective(`Pasa por los <b>aros</b> (${m.idx}/${m.rings.length})`);
        G.objectivePos = { x: r.x, z: r.z };
        const d = Math.hypot(pl.pos.x - r.x, pl.pos.y + 1.2 - r.y, pl.pos.z - r.z);
        if (d < r.r + 2) {
          sfx('pickup'); r.remove(); m.idx++;
          if (m.idx >= m.rings.length) { m.step = 2; HUD.say('<b>Capitana Mena:</b> ¡Tremendas tomas! Ahora aterriza en la pista con cuidado.', 5); }
          else m.rings[m.idx].setActive(true);
        }
      } else {
        HUD.objective('Aterriza en la <b>pista</b> y detente');
        G.objectivePos = { x: -370, z: -600 };
        if (pl.onGround && pl.airSpeed < 5 && pl.pos.x > RUNWAY.x0 && pl.pos.x < RUNWAY.x1 && pl.pos.z > RUNWAY.z0 - 10 && pl.pos.z < RUNWAY.z1 + 10) return { ok: true };
      }
    },
    end(m) { for (const r of m.rings || []) r.remove(); },
    blips(m) { return m.rings ? m.rings.slice(m.idx, m.idx + 1).map((r) => ({ x: r.x, z: r.z, c: '#ffd34d', s: 6, edge: true })) : []; },
  },
  {
    title: 'Carrera de la Costa', who: 'Yeimy', start: { x: 366, z: 300 }, reward: 20000,
    begin(m) {
      HUD.say('<b>Yeimy:</b> ¿Tú eres el sobrino de Ramón? Dicen que manejas duro. Te presto mi Lambora. Gánales a estos dos y es tuyo el premio.', 6);
      m.car = ensureVehicle('lambora', 353.5, 290, Math.PI);
      const cps = [[350, 100], [350, -100], [350, -300], [350, -450], [150, -450], [-50, -450], [-50, -250], [-50, -50], [-50, 150], [150, 150], [350, 150], [350, 280]].map(([x, z]) => ({ x, z }));
      m.cps = cps; m.cp = 0;
      m.rivals = [['ferrino', 346.5, 292, 0xff5a1f], ['aston', 346.5, 306, 0x1a1a1a]].map(([s, x, z, c], i) => {
        const v = ensureVehicle(s, x, z, Math.PI, c);
        v.ai = { mode: 'race', cps, cp: 0, skill: i === 0 ? 0.78 : 0.72, finished: false };
        return v;
      });
      m.step = 0; m.place = 1;
    },
    update(m, dt) {
      const p = P();
      if (m.car.dead) return { fail: 'Destruiste el Lambora' };
      if (m.step === 0) {
        HUD.objective('Súbete al <b>Lambora Toro</b>');
        G.objectivePos = { x: m.car.pos.x, z: m.car.pos.z };
        G.freeze = true;
        if (p.vehicle === m.car) { m.step = 1; m.count = 3.99; }
        return;
      }
      if (m.step === 1) {
        m.count -= dt;
        HUD.big(m.count > 1 ? String(Math.floor(m.count)) : '¡YA!', '#ffd34d', 0.6);
        if (m.count <= 1) { m.step = 2; G.freeze = false; m.mks = null; sfx('pickup'); }
        return;
      }
      if (p.vehicle !== m.car) { HUD.objective('¡Vuelve al Lambora!'); G.objectivePos = { x: m.car.pos.x, z: m.car.pos.z }; }
      const cp = m.cps[m.cp];
      if (!m.mk || m.mk.idx !== m.cp) { if (m.mk) m.mk.remove(); m.mk = new Marker(cp.x, cp.z, 9, 0xffd34d, 6); m.mk.idx = m.cp; }
      m.mk.update(G.time);
      if (p.vehicle === m.car) {
        HUD.objective(`Carrera · punto de control <b>${m.cp + 1}/${m.cps.length}</b>`);
        G.objectivePos = { x: cp.x, z: cp.z };
        if (dist(m.car.pos, cp) < 14) { m.cp++; sfx('pickup', 0.7); if (m.cp >= m.cps.length) { const ahead = m.rivals.filter((r) => r.ai.finished).length; if (ahead === 0) return { ok: true }; return { fail: `Llegaste de ${ahead + 1}º lugar` }; } }
      }
      let place = 1;
      for (const r of m.rivals) {
        if (r.ai.finished) { place++; continue; }
        const rp = r.ai.cp, rd = dist(r.pos, m.cps[Math.min(rp, m.cps.length - 1)]), md = dist(m.car.pos, cp);
        if (rp > m.cp || (rp === m.cp && rd < md)) place++;
      }
      HUD.race(`POSICIÓN ${place}/3`);
      if (m.rivals.every((r) => r.ai.finished)) return { fail: 'Llegaste de último' };
    },
    end(m) {
      G.freeze = false; HUD.race('');
      if (m.mk) m.mk.remove();
      for (const r of m.rivals || []) { r.mission = false; r.ai = null; }
      if (m.car) m.car.mission = false;
    },
    blips(m) { return m.rivals ? m.rivals.filter((r) => !r.dead).map((r) => ({ x: r.pos.x, z: r.pos.z, c: '#ff8800', s: 4 })) : []; },
  },
  {
    title: 'El Golpe del Casino', start: { x: 368, z: -175 }, reward: 50000,
    begin(m) {
      HUD.say('<b>Tío Ramón:</b> Esta es la grande. El Casino Caribe guarda la plata de la temporada alta.', 5);
      HUD.say('<b>Tío Ramón:</b> Párate en la puerta hasta que saquemos el dinero, después corre a la casa. La policía va a llegar rápido.', 6);
      m.mk = new Marker(LOC.casino.x, LOC.casino.z, 2.2, 0x6cff6c);
      m.step = 0; m.t = 0;
    },
    update(m, dt) {
      const p = P();
      if (m.step === 0) {
        m.mk.update(G.time);
        HUD.objective('Quédate en la <b>puerta del casino</b> mientras sacan el dinero');
        G.objectivePos = { x: LOC.casino.x, z: LOC.casino.z };
        if (!p.vehicle && m.mk.inside(p.pos)) { m.t += dt; HUD.progress(m.t / 10); if (Math.floor(m.t * 2) !== Math.floor((m.t - dt) * 2)) sfx('cash', 0.5); }
        else HUD.progress(m.t / 10);
        if (m.t >= 10) {
          HUD.progress(null); m.mk.remove(); m.step = 1;
          setWanted(4); HUD.big('¡ALARMA!', '#ff4444', 2.5);
          m.mk = new Marker(LOC.save.x, LOC.save.z, 3, 0x3fa9ff);
          HUD.say('<b>Tío Ramón:</b> ¡Tenemos el dinero! ¡Corre a la casa, rápido!', 4);
        }
      } else {
        m.mk.update(G.time);
        HUD.objective('Escapa a la <b>casa de seguridad</b>');
        G.objectivePos = { x: LOC.save.x, z: LOC.save.z };
        if (m.mk.inside(p.getPos(), 2)) { setWanted(0); return { ok: true }; }
      }
    },
    end(m) { HUD.progress(null); if (m.mk) m.mk.remove(); },
  },
  {
    title: 'La Bóveda del Este', start: { x: -20, z: 30 }, reward: 60000, allowRob: 'banco',
    begin(m) {
      HUD.say('<b>Tío Ramón:</b> El Banco del Este recibe hoy el dinero de todos los hoteles. Entra, llena la bolsa y no te dejes agarrar.', 6);
      HUD.say('<b>Tío Ramón:</b> Después ve a la marina. Te dejo una lancha: por mar no te pueden seguir los carros.', 6);
      m.step = 0; m.t0 = G.lastRob ? G.lastRob.time : -1;
    },
    update(m) {
      const p = P(), bank = ROB_SITES.find((s) => s.id === 'banco');
      if (m.step === 0) {
        const robbing = G.robbing && G.robbing();
        HUD.objective(robbing ? '' : `Entra al <b>Banco del Este</b>, asalta la ventanilla (${G.touch ? 'botón ROBAR' : 'tecla G'}, con un arma) y vacía la bóveda`);
        if (!robbing) G.objectivePos = { x: bank.x, z: bank.z };
        if (G.time < bank.cool && !(G.lastRob && G.lastRob.id === 'banco' && G.lastRob.time > m.t0)) bank.cool = 0;
        if (G.lastRob && G.lastRob.id === 'banco' && G.lastRob.time > m.t0) {
          m.step = 1; setWanted(5);
          m.boat = ensureVehicle('lancha', 522, 540, Math.PI / 2, 0x111111);
          HUD.say('<b>Tío Ramón:</b> ¡Tienes la plata! Toda la policía va para allá. ¡Corre a la lancha en la marina!', 5);
        }
      } else if (m.step === 1) {
        if (m.boat.dead) return { fail: 'Destruyeron la lancha' };
        HUD.objective('Llega a la <b>lancha</b> en la marina');
        G.objectivePos = { x: m.boat.pos.x, z: m.boat.pos.z };
        if (p.vehicle === m.boat) { m.step = 2; m.mk = new Marker(780, 300, 14, 0x3fa9ff, 6); m.mk.mesh.position.y = 1; HUD.say('<b>Tío Ramón:</b> Ahora mar adentro, al barco de pesca. Allá nadie te va a buscar.', 5); }
      } else {
        if (m.boat.dead) return { fail: 'Destruyeron la lancha' };
        m.mk.update(G.time);
        if (p.vehicle !== m.boat) { HUD.objective('Vuelve a la <b>lancha</b>'); G.objectivePos = { x: m.boat.pos.x, z: m.boat.pos.z }; return; }
        HUD.objective('Llega al <b>barco de pesca</b> mar adentro');
        G.objectivePos = { x: 780, z: 300 };
        if (m.mk.inside(m.boat.pos, 2)) { setWanted(0); return { ok: true, extra: '¡El botín está a salvo!' }; }
      }
    },
    end(m) { if (m.mk) m.mk.remove(); if (m.boat) m.boat.mission = false; },
    blips(m) { return m.step === 2 ? [{ x: 780, z: 300, c: '#3fa9ff', s: 7, edge: true }] : []; },
  },
  {
    title: 'Cacería del Cuervo', who: 'Yeimy', start: { x: 160.5, z: 40 }, reward: 35000,
    begin(m) {
      HUD.say('<b>Yeimy:</b> El jefe de Los Cuervos, “El Pinto”, anda por la ciudad en un Mustango negro. Viene a vengarse.', 6);
      HUD.say('<b>Yeimy:</b> Sácalo de la calle: destruye su carro antes de que se escape. Él y su gente disparan.', 6);
      const pp = P().getPos();
      m.car = spawnTraffic(pp.x, pp.z, 90, 200, 'mustango', 'traffic');
      if (!m.car) m.car = ensureVehicle('mustango', 153.5, -40, 0, 0x111111);
      m.car.mission = true; if (m.car.ai) m.car.ai.panic = 1e9;
      m.car.hp = m.car.maxHp = 2400;
      m.time = 200; m.shoot = 2;
    },
    update(m, dt) {
      const p = P(), c = m.car;
      if (c.dead) return { ok: true, extra: 'El Pinto no va a molestar más' };
      if (c.removed) return { fail: 'El Pinto se escapó' };
      m.time -= dt; HUD.timer(m.time);
      if (m.time <= 0) return { fail: 'El Pinto se escapó' };
      const pp = p.getPos(), d = dist(pp, c.pos);
      HUD.objective(`Destruye el <b>Mustango de El Pinto</b> · ${Math.round(c.hp / c.maxHp * 100)}%`);
      G.objectivePos = { x: c.pos.x, z: c.pos.z };
      if (d > 420) return { fail: 'El Pinto se escapó' };
      // sus pistoleros te disparan cuando estás cerca
      m.shoot -= dt;
      if (d < 40 && m.shoot <= 0) {
        m.shoot = 0.8;
        const hit = Math.random() < (p.vehicle && p.vehicle.speed > 20 ? 0.15 : 0.3);
        sfx('smg', 0.6);
        if (hit) { if (p.vehicle) p.vehicle.damage(30, 'enemy'); else p.damage(7, 'gang'); }
      }
    },
    end(m) { HUD.timer(null); if (m.car) { m.car.mission = false; if (m.car.ai) m.car.ai.panic = 5; } },
    blips(m) { return m.car && !m.car.dead ? [{ x: m.car.pos.x, z: m.car.pos.z, c: '#ff3030', s: 6, edge: true }] : []; },
  },
  {
    title: 'Entrega Aérea', who: 'Capitana Mena', start: { x: -420, z: -480 }, reward: 40000,
    begin(m) {
      HUD.say('<b>Capitana Mena:</b> Tengo tres paquetes que no pueden pasar por la aduana. Súbete a la avioneta y suéltalos volando bajito.', 6);
      HUD.say('<b>Capitana Mena:</b> Pasa por encima de cada bote de humo a menos de 60 metros de altura. Después aterriza.', 6);
      if (!G.plane || G.plane.dead || G.plane.removed) spawnPlane();
      m.drops = [[620, -300], [760, 260], [480, -640]].map(([x, z]) => ({ x, z, done: false }));
      m.idx = 0; m.step = 0; m.smoke = 0;
    },
    update(m, dt) {
      const p = P(), pl = G.plane;
      if (!pl || pl.dead) return { fail: 'La avioneta se estrelló' };
      if (m.step === 0) {
        HUD.objective('Súbete a la <b>avioneta</b> en la pista');
        G.objectivePos = { x: pl.pos.x, z: pl.pos.z };
        if (p.vehicle === pl) m.step = 1;
        return;
      }
      if (p.vehicle !== pl) { HUD.objective('Vuelve a la <b>avioneta</b>'); G.objectivePos = { x: pl.pos.x, z: pl.pos.z }; return; }
      if (m.step === 1) {
        const d = m.drops[m.idx];
        // humo de señal sobre el agua
        if (!m.mk || m.mk.idx !== m.idx) { if (m.mk) m.mk.remove(); m.mk = new Marker(d.x, d.z, 10, 0x7ee081, 60); m.mk.idx = m.idx; m.mk.mesh.position.y = 30; }
        m.mk.update(G.time);
        m.smoke -= dt; if (m.smoke <= 0) { m.smoke = 0.12; smoke({ x: d.x + (Math.random() - 0.5) * 4, y: 0, z: d.z + (Math.random() - 0.5) * 4 }, 0.02, 3); }
        const h = Math.hypot(pl.pos.x - d.x, pl.pos.z - d.z);
        HUD.objective(`Suelta el paquete <b>${m.idx + 1}/3</b> volando bajo (altura ${Math.round(pl.pos.y)} m${pl.pos.y > 60 ? ' · ¡baja!' : ''})`);
        G.objectivePos = { x: d.x, z: d.z };
        if (h < 45 && pl.pos.y < 60 && !pl.onGround) {
          sfx('pickup'); m.idx++;
          HUD.big('¡PAQUETE ENTREGADO!', '#7ee081', 1.5);
          if (m.idx >= m.drops.length) { m.step = 2; if (m.mk) { m.mk.remove(); m.mk = null; } HUD.say('<b>Capitana Mena:</b> Perfecto. Regresa y aterriza en la pista.', 5); }
        }
      } else {
        HUD.objective('Aterriza en la <b>pista</b> y detente');
        G.objectivePos = { x: -370, z: -600 };
        if (pl.onGround && pl.airSpeed < 5 && pl.pos.x > RUNWAY.x0 && pl.pos.x < RUNWAY.x1 && pl.pos.z > RUNWAY.z0 - 10 && pl.pos.z < RUNWAY.z1 + 10) return { ok: true };
      }
    },
    end(m) { if (m.mk) m.mk.remove(); },
    blips(m) { return m.step === 1 ? [{ ...m.drops[m.idx], c: '#7ee081', s: 7, edge: true }] : []; },
  },
  {
    title: 'Escolta VIP', who: 'Yeimy', start: { x: -310, z: -472 }, reward: 45000,
    begin(m) {
      HUD.say('<b>Yeimy:</b> Llegó un empresario importante al aeropuerto y alguien lo quiere muerto. Llévalo al Casino Caribe en la Rango.', 6);
      HUD.say('<b>Yeimy:</b> Si el carro queda muy golpeado, él se baja. Y ojo, que en el camino te van a emboscar.', 6);
      m.car = ensureVehicle('rango', -330, -462, Math.PI / 2, 0x111111);
      m.car.hp = m.car.maxHp = 2600;
      m.vip = new Ped(-334, -467, { mission: true }); m.vip.speed = 0;
      m.step = 0; m.time = 170; m.amb = null;
    },
    update(m, dt) {
      const p = P(), c = m.car;
      if (c.dead) return { fail: 'Destruyeron la Rango' };
      if (m.vip && m.vip.dead) return { fail: 'Mataron al VIP' };
      if (m.step === 0) {
        HUD.objective('Súbete a la <b>Rango Royal</b> negra');
        G.objectivePos = { x: c.pos.x, z: c.pos.z };
        if (p.vehicle === c) { m.step = 1; m.vip.remove(); m.vip = null; HUD.say('<b>VIP:</b> Rápido, al casino. Y maneja con cuidado, por favor.', 4); }
        return;
      }
      m.time -= dt; HUD.timer(m.time);
      if (m.time <= 0) return { fail: 'Llegaste tarde' };
      if (c.hp < c.maxHp * 0.35) return { fail: 'El VIP se asustó y se bajó' };
      if (p.vehicle !== c) { HUD.objective('Vuelve a la <b>Rango</b>'); G.objectivePos = { x: c.pos.x, z: c.pos.z }; return; }
      HUD.objective(`Lleva al VIP al <b>Casino Caribe</b> · carro ${Math.round(c.hp / c.maxHp * 100)}%`);
      G.objectivePos = { x: LOC.casino.x - 12, z: LOC.casino.z };
      // emboscada a mitad de camino
      if (!m.amb && c.pos.x > -60) {
        m.amb = [[10, -255], [20, -262], [-5, -244], [35, -258], [28, -240]].map(([x, z]) => new Ped(x, z, { type: 'gang', mission: true, hp: 70 }));
        HUD.say('<b>VIP:</b> ¡Nos están esperando! ¡Acelera!', 3);
      }
      if (Math.hypot(c.pos.x - (LOC.casino.x - 12), c.pos.z - LOC.casino.z) < 12 && c.speed < 6) return { ok: true, extra: 'El VIP te dejó propina' };
    },
    end(m) { HUD.timer(null); if (m.vip && !m.vip.removed) m.vip.remove(); for (const g of m.amb || []) { g.mission = false; if (!g.dead) g.remove(); } if (m.car) m.car.mission = false; },
  },
  {
    title: 'El Yate del Senador', start: { x: 420, z: 500 }, reward: 60000,
    begin(m) {
      HUD.say('<b>Tío Ramón:</b> Un senador corrupto tiene su yate en la marina, lleno de dinero sucio. Sus guardias están en el muelle.', 6);
      HUD.say('<b>Tío Ramón:</b> Llévate el yate a la cala del norte. Allí lo esperan mis hombres.', 5);
      m.yacht = ensureVehicle('yate', 580, 529.5, Math.PI / 2, 0x1a1a1a);
      m.guards = [[470, 520], [495, 518], [515, 522], [540, 518], [565, 521], [590, 519]].map(([x, z]) => new Ped(x, z, { type: 'gang', mission: true, hp: 80 }));
      for (const g of m.guards) g.pos.y = 0.8;
      m.step = 0;
    },
    update(m) {
      const p = P(), y = m.yacht;
      if (y.dead) return { fail: 'Hundiste el yate' };
      if (m.step === 0) {
        const alive = m.guards.filter((g) => !g.dead).length;
        HUD.objective(`Súbete al <b>yate negro</b> del senador${alive ? ` (${alive} guardias)` : ''}`);
        G.objectivePos = { x: y.pos.x, z: y.pos.z };
        if (p.vehicle === y) { m.step = 1; setWanted(2); m.mk = new Marker(560, -560, 16, 0x3fa9ff, 6); m.mk.mesh.position.y = 1; HUD.say('<b>Tío Ramón:</b> ¡Eso! Ahora al norte por la costa. La guardia costera ya sabe.', 5); }
        return;
      }
      m.mk.update(G.time);
      if (p.vehicle !== y) { HUD.objective('Vuelve al <b>yate</b>'); G.objectivePos = { x: y.pos.x, z: y.pos.z }; return; }
      HUD.objective('Lleva el yate a la <b>cala del norte</b>');
      G.objectivePos = { x: 560, z: -560 };
      if (m.mk.inside(y.pos, 2)) { setWanted(0); return { ok: true, extra: 'Había más dinero escondido en el yate' }; }
    },
    end(m) { if (m.mk) m.mk.remove(); for (const g of m.guards || []) { g.mission = false; if (!g.dead) g.remove(); } if (m.yacht) m.yacht.mission = false; },
    blips(m) { return m.step === 1 ? [{ x: 560, z: -560, c: '#3fa9ff', s: 7, edge: true }] : []; },
  },
  {
    title: 'Robo en la Base', who: 'Yeimy', start: { x: -430, z: 450 }, reward: 70000,
    begin(m) {
      HUD.say('<b>Yeimy:</b> Un comprador paga una fortuna por un tanque. Hay varios en la base militar, junto a los hangares.', 6);
      HUD.say('<b>Yeimy:</b> Métete, roba uno y llévalo al cruce cerca del aeropuerto. Los soldados no se van a quedar quietos.', 6);
      m.step = 0; m.dest = { x: -250, z: -450 };
    },
    update(m) {
      const p = P(), v = p.vehicle;
      if (m.step === 0) {
        HUD.objective('Entra a la <b>base militar</b> y roba un <b>tanque</b>');
        const t = G.vehicles.find((q) => q.spec.tank && !q.dead);
        G.objectivePos = t ? { x: t.pos.x, z: t.pos.z } : { x: -572, z: 527 };
        if (v && v.spec.tank) { m.tank = v; v.mission = true; m.step = 1; setWanted(4); m.mk = new Marker(m.dest.x, m.dest.z, 9, 0xffd34d, 5); HUD.say('<b>Yeimy:</b> ¡Lo tienes! Sal de ahí y llévalo al cruce.', 4); }
        return;
      }
      if (m.tank.dead) return { fail: 'Destruyeron el tanque' };
      m.mk.update(G.time);
      if (v !== m.tank) { HUD.objective('Vuelve al <b>tanque</b>'); G.objectivePos = { x: m.tank.pos.x, z: m.tank.pos.z }; return; }
      HUD.objective('Lleva el tanque al <b>cruce del aeropuerto</b>');
      G.objectivePos = m.dest;
      if (m.mk.inside(m.tank.pos, 3) && m.tank.speed < 5) { setWanted(0); return { ok: true, extra: 'El comprador quedó encantado' }; }
    },
    end(m) { if (m.mk) m.mk.remove(); if (m.tank) m.tank.mission = false; },
  },
  {
    title: 'Prueba de Fuego', start: { x: 360.5, z: -100 }, reward: 100000,
    begin(m) {
      HUD.say('<b>Tío Ramón:</b> Última prueba, sobrino. Toda la policía de Punta Cana te va a buscar: cinco estrellas.', 6);
      HUD.say('<b>Tío Ramón:</b> Aguanta vivo 90 segundos y después piérdelos. Si lo logras, la ciudad es tuya.', 6);
      setWanted(5); m.t = 90; m.step = 0;
    },
    update(m, dt) {
      if (m.step === 0) {
        m.t -= dt; HUD.timer(m.t);
        if (G.wanted < 5) setWanted(5);
        HUD.objective('¡Sobrevive con <b>5 estrellas</b>!');
        if (m.t <= 0) { m.step = 1; HUD.timer(null); HUD.say('<b>Tío Ramón:</b> ¡Aguantaste! Ahora piérdete de la policía.', 5); }
      } else {
        HUD.objective('Pierde a la <b>policía</b>');
        if (G.wanted === 0) return { ok: true, extra: 'Eres una leyenda de Punta Cana' };
      }
    },
    end() { HUD.timer(null); },
  },
  // ================= CAPÍTULO 2: MIAMI =================
  {
    title: 'Cruce a Miami', who: 'Tío Ramón', par: 120, start: { x: 158, z: -420 }, reward: 80000,
    begin(m) {
      HUD.say('<b>Tío Ramón:</b> Sobrino, Punta Cana se nos quedó chiquita. Tengo una contacta en Miami: Valeria Cruz.', 5);
      HUD.say('<b>Tío Ramón:</b> Pero la policía te tiene fichado. Coge ese Mustango y cruza el puente. ¡Ella te esconde en Ocean Drive!', 6);
      m.car = ensureVehicle('mustango', 154, -436, Math.PI, 0x111111);
      m.step = 0; m.time = 130;
    },
    update(m, dt) {
      const p = P();
      if (m.car.dead) return { fail: '¡Destruyeron el Mustango!' };
      if (m.step === 0) {
        HUD.objective('Súbete al <b>Mustango</b>');
        G.objectivePos = { x: m.car.pos.x, z: m.car.pos.z };
        if (p.vehicle === m.car) {
          m.step = 1; setWanted(3);
          // retén policial a mitad del puente: hay que esquivarlo
          m.block = [[146, -772, Math.PI / 2 - 0.25], [155, -800, Math.PI / 2 + 0.2]].map(([x, z, h]) => { const v = new Vehicle('police', x, z, h); v.ai = { mode: 'roadblock' }; v.mission = true; return v; });
          m.mk = new Marker(356, -1000, 6, 0xff4fc0);
          HUD.big('¡3 ESTRELLAS!', '#ff4d4d', 2.5, 'Hay un retén en el puente: ¡esquívalo!');
        }
      } else {
        m.time -= dt; HUD.timer(m.time); m.mk.update(G.time);
        if (m.time <= 0) return { fail: 'Te agarraron antes de llegar' };
        if (p.vehicle !== m.car) { HUD.objective('Vuelve al <b>Mustango</b>'); G.objectivePos = { x: m.car.pos.x, z: m.car.pos.z }; return; }
        if (G.wanted < 2) setWanted(2);
        HUD.objective('Cruza el <b>puente</b> y llega al garaje de <b>Ocean Drive</b>');
        G.objectivePos = { x: 356, z: -1000 };
        if (m.mk.inside(m.car.pos, 2)) { setWanted(0); return { ok: true, extra: 'Bienvenido a Miami' }; }
      }
    },
    end(m) { if (m.mk) m.mk.remove(); HUD.timer(null); for (const v of m.block || []) v.mission = false; if (m.car) m.car.mission = false; },
    blips(m) { return m.step === 1 ? [{ x: 356, z: -1000, c: '#ff4fc0', s: 7, edge: true }] : []; },
  },
  {
    title: 'Persecución en Brickell', who: 'Valeria Cruz', par: 90, start: { x: 150, z: -950 }, reward: 90000,
    begin(m) {
      HUD.say('<b>Valeria:</b> Así que tú eres el famoso sobrino. Demuéstralo.', 4);
      HUD.say('<b>Valeria:</b> Un mensajero del Rey lleva nuestro dinero en un Bugatta azul. Da dos vueltas por Brickell y luego se va por el puente. ¡Destrúyelo!', 7);
      P().give(2, 200);
      m.car = ensureVehicle('ferrino', 154, -935, Math.PI, 0xffffff);
      m.step = 0;
    },
    update(m) {
      const p = P();
      if (m.step === 0) {
        HUD.objective('Súbete al <b>Ferrino</b>');
        G.objectivePos = { x: m.car.pos.x, z: m.car.pos.z };
        if (p.vehicle === m.car) {
          m.step = 1;
          const loop = [[350, -985], [350, -1085], [50, -1085], [50, -885], [350, -885], [350, -985]];
          const cps = loop.concat(loop, [[150, -885], [150, -860], [150, -700], [150, -460], [150, -300], [150, -150]]).map(([x, z]) => ({ x, z }));
          m.tg = new Vehicle('veloce', 165, -981, Math.PI / 2, { color: 0x14306b });
          m.tg.mission = true; m.tg.hp = m.tg.maxHp = 650;
          m.tg.ai = { mode: 'race', cps, cp: 0, skill: 0.62 };
          HUD.big('¡AHÍ VA!', '#ff8800', 2, 'Choca o dispárale al Bugatta azul');
        }
      } else {
        if (m.tg.dead) return { ok: true, extra: 'Recuperaste el dinero' };
        if (m.tg.ai.finished) return { fail: 'El mensajero se escapó' };
        const left = m.tg.ai.cps.length - m.tg.ai.cp;
        HUD.objective(`Destruye el <b>Bugatta azul</b> · daño ${Math.round(100 - (m.tg.hp / m.tg.maxHp) * 100)}%${left <= 6 ? ' · <b style="color:#ff4d4d">¡se va por el puente!</b>' : ''}`);
        G.objectivePos = { x: m.tg.pos.x, z: m.tg.pos.z };
      }
    },
    end(m) { if (m.tg) { m.tg.mission = false; if (!m.tg.dead) m.tg.ai = null; } if (m.car) m.car.mission = false; },
    blips(m) { return m.tg && !m.tg.dead ? [{ x: m.tg.pos.x, z: m.tg.pos.z, c: '#ff3b30', s: 6, edge: true }] : []; },
  },
  {
    title: 'Lancha de Contrabando', who: 'Valeria Cruz', par: 150, start: { x: 488, z: -1010 }, reward: 110000,
    begin(m) {
      HUD.say('<b>Valeria:</b> Un avión soltó cinco paquetes al mar. Recógelos con la lancha rápida antes que la Guardia Costera.', 6);
      HUD.say('<b>Valeria:</b> Luego llévalos al muelle de la marina de Punta Cana. Tienes 3 minutos y medio.', 5);
      m.boat = ensureVehicle('cigarro', 522, -1010, Math.PI / 2);
      m.pk = [[610, -1090], [690, -900], [600, -720], [665, -470], [585, -190]].map(([x, z]) => {
        const mk = new Marker(x, z, 5, 0xffd34d, 4, WATER_Y);
        const crate = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.9, 1.4), new THREE.MeshStandardMaterial({ color: 0x8a6440, roughness: 0.9 }));
        crate.position.set(x, WATER_Y + 0.2, z); G.scene.add(crate); mk.crate = crate;
        return mk;
      });
      m.got = 0; m.step = 0; m.time = 210;
    },
    update(m, dt) {
      const p = P();
      if (m.boat.dead) return { fail: 'Hundiste la lancha' };
      if (m.step === 0) {
        HUD.objective('Súbete a la <b>lancha rápida</b>');
        G.objectivePos = { x: m.boat.pos.x, z: m.boat.pos.z };
        if (p.vehicle === m.boat) m.step = 1;
        return;
      }
      m.time -= dt; HUD.timer(m.time);
      if (m.time <= 0) return { fail: 'Se acabó el tiempo' };
      for (const k of m.pk) if (!k.done) { k.update(G.time); k.crate.position.y = WATER_Y + 0.2 + Math.sin(G.time * 2 + k.x) * 0.15; k.crate.rotation.y += dt * 0.5; }
      if (p.vehicle !== m.boat) { HUD.objective('Vuelve a la <b>lancha</b>'); G.objectivePos = { x: m.boat.pos.x, z: m.boat.pos.z }; return; }
      if (m.step === 1) {
        const next = m.pk.find((k) => !k.done);
        HUD.objective(`Recoge los <b>paquetes</b> (${m.got}/5)`);
        G.objectivePos = { x: next.x, z: next.z };
        if (next.inside(m.boat.pos, 2)) {
          next.done = true; next.remove(); G.scene.remove(next.crate); m.got++; sfx('pickup');
          if (m.got === 1) { setWanted(2); HUD.say('<b>Valeria:</b> ¡La Guardia Costera te vio! Acelera.', 4); }
          if (m.got >= 5) { m.step = 2; m.mk = new Marker(575, 492, 7, 0x3fa9ff, 4, WATER_Y); }
        }
      } else {
        m.mk.update(G.time);
        HUD.objective('Lleva los paquetes al <b>muelle de la marina</b>');
        G.objectivePos = { x: 575, z: 492 };
        if (m.mk.inside(m.boat.pos, 2)) { setWanted(0); return { ok: true, extra: '5 de 5 paquetes' }; }
      }
    },
    end(m) { HUD.timer(null); for (const k of m.pk || []) if (!k.done) { k.remove(); G.scene.remove(k.crate); } if (m.mk) m.mk.remove(); if (m.boat) m.boat.mission = false; },
    blips(m) { const n = (m.pk || []).find((k) => !k.done); return m.step === 1 && n ? [{ x: n.x, z: n.z, c: '#ffd34d', s: 6, edge: true }] : m.step === 2 ? [{ x: 575, z: 492, c: '#3fa9ff', s: 7, edge: true }] : []; },
  },
  {
    title: 'Halcón sobre la Bahía', who: 'Capitana Mena', par: 150, start: { x: -170, z: -570 }, reward: 140000,
    begin(m) {
      HUD.say('<b>Capitana Mena:</b> Los yates del Rey están cargando armas frente a Miami Beach. Te conseguí un caza.', 5);
      HUD.say('<b>Capitana Mena:</b> Despega, vuela al noreste y húndelos con misiles (clic derecho o R). Shift = postcombustión.', 7);
      m.jet = ensureVehicle('caza', -190, -600, -Math.PI / 2);
      m.yachts = [[700, -1150], [790, -1010], [660, -1260], [860, -1190]].map(([x, z], i) => { const v = new Vehicle('yate', x, z, i * 1.3); v.mission = true; v.hp = v.maxHp = 1200; return v; });
      m.step = 0;
    },
    update(m) {
      const p = P();
      if (m.jet.dead) return { fail: 'Se estrelló tu caza' };
      const alive = m.yachts.filter((y) => !y.dead);
      if (m.step === 0) {
        HUD.objective('Súbete al <b>caza</b> en la pista');
        G.objectivePos = { x: m.jet.pos.x, z: m.jet.pos.z };
        if (p.vehicle === m.jet) { m.step = 1; HUD.say('<b>Capitana Mena:</b> W a fondo, Shift para la postcombustión, y ↑ cuando pases de 150 km/h.', 5); }
        return;
      }
      if (!alive.length) return { ok: true, extra: 'Flota del Rey hundida' };
      const n = alive[0];
      HUD.objective(p.vehicle !== m.jet ? 'Vuelve al <b>caza</b>' : `Hunde los <b>yates del Rey</b> (${4 - alive.length}/4)`);
      G.objectivePos = p.vehicle !== m.jet ? { x: m.jet.pos.x, z: m.jet.pos.z } : { x: n.pos.x, z: n.pos.z };
    },
    end(m) { if (m.jet) m.jet.mission = false; for (const y of m.yachts || []) y.mission = false; },
    blips(m) { return (m.yachts || []).filter((y) => !y.dead).map((y) => ({ x: y.pos.x, z: y.pos.z, c: '#ff3b30', s: 6, edge: true })); },
  },
  {
    title: 'El Rey de Miami', who: 'Valeria Cruz', par: 200, start: { x: 150, z: -1040 }, reward: 250000,
    begin(m) {
      HUD.say('<b>Valeria:</b> Se acabó el juego para el Rey. Está con su gente en la plaza de Brickell, al lado de la Torre Brisa.', 5);
      HUD.say('<b>Valeria:</b> Te dejé un rifle y chaleco. Acaba con sus guardaespaldas. ¡No dejes que se escape!', 5);
      P().give(4, 120); P().give(2, 200); P().armor = 100;
      HUD.big('RIFLE', '#7fd8ff', 2);
      const pts = [[90, -955], [110, -945], [75, -930], [120, -920], [95, -905], [70, -950], [125, -960], [100, -915]];
      m.gang = pts.map(([x, z]) => new Ped(x, z, { type: 'gang', mission: true, hp: 110, look: { shirt: 0x111111, pants: 0x222222, shades: true } }));
      m.boss = new Ped(100, -935, { type: 'gang', mission: true, hp: 500, look: { shirt: 0xffffff, pants: 0xffffff, cap: 0xd4a017, shades: true } });
      m.step = 0;
    },
    update(m) {
      if (m.step === 0) {
        const alive = m.gang.filter((g) => !g.dead).length;
        HUD.objective(`Elimina a los <b>guardaespaldas del Rey</b> (${alive} restantes)`);
        const near = m.gang.find((g) => !g.dead) || m.boss;
        G.objectivePos = { x: near.pos.x, z: near.pos.z };
        if (alive <= 2 || m.boss.dead || m.boss.hp < 300) {
          m.step = 1;
          if (!m.boss.dead) m.boss.remove();
          const cps = [[150, -985], [150, -885], [150, -860], [150, -700], [150, -450], [-50, -450], [-250, -450], [-250, -620], [-500, -605]].map(([x, z]) => ({ x, z }));
          m.suv = new Vehicle('claseg', 128, -968, Math.PI / 2, { color: 0xd4a017 });
          m.suv.mission = true; m.suv.hp = m.suv.maxHp = 1500;
          m.suv.ai = { mode: 'race', cps, cp: 0, skill: 0.75 };
          HUD.big('¡EL REY SE ESCAPA!', '#ff4d4d', 3, 'Va al aeropuerto en su camioneta dorada');
          HUD.say('<b>Valeria:</b> ¡Va para su avión privado en Punta Cana! ¡Agarra un carro y dale!', 5);
        }
      } else {
        if (m.suv.dead) return { ok: true, extra: 'ERES EL REY DE MIAMI' };
        if (m.suv.ai.finished) return { fail: 'El Rey llegó a su avión y se fue' };
        HUD.objective(`Destruye la <b>camioneta dorada del Rey</b> · daño ${Math.round(100 - (m.suv.hp / m.suv.maxHp) * 100)}%`);
        G.objectivePos = { x: m.suv.pos.x, z: m.suv.pos.z };
      }
    },
    end(m) { for (const g of m.gang || []) { g.mission = false; if (!g.dead) g.remove(); } if (m.boss && !m.boss.dead) m.boss.mission = false; if (m.suv) { m.suv.mission = false; m.suv.ai = null; } },
    blips(m) { return m.suv && !m.suv.dead ? [{ x: m.suv.pos.x, z: m.suv.pos.z, c: '#ffd34d', s: 7, edge: true }] : (m.gang || []).filter((g) => !g.dead).map((g) => ({ x: g.pos.x, z: g.pos.z, c: '#ff3b30', s: 4 })); },
  },
];

function spawnPlane() {
  if (G.plane && !G.plane.removed) G.plane.remove();
  G.plane = new Vehicle('plane', LOC.plane.x, LOC.plane.z, LOC.plane.h);
}

let startMarker = null, shopMarker = null, saveMarker = null, saveCooldown = 0;
export function initMissions() {
  G.refreshStart = () => refreshStart();
  shopMarker = new Marker(LOC.shop.x, LOC.shop.z, 1.4, 0xff5050);
  saveMarker = new Marker(LOC.save.x, LOC.save.z, 1.4, 0x3fa9ff);
  spawnPlane();
  refreshStart();
}
export function refreshStart() {
  if (startMarker) { startMarker.remove(); startMarker = null; }
  G.nextMissionPos = null; G.nextMissionTitle = null;
  if (G.progress < MISSIONS.length && !G.mission) {
    if (G.coop) { setTimeout(refreshStart, 3000); return; }
    const s = MISSIONS[G.progress].start;
    startMarker = new Marker(s.x, s.z, 1.8, 0xffd34d, 4);
    G.nextMissionPos = { x: s.x, z: s.z }; G.nextMissionTitle = MISSIONS[G.progress].title;
  }
}

export function failMission(reason) {
  const m = G.mission;
  if (!m) return;
  m.def.end(m);
  G.mission = null; G.objectivePos = null;
  HUD.objective(''); HUD.timer(null); HUD.clearSay();
  HUD.big('MISIÓN FALLIDA', '#ff4d4d', 4, reason || '');
  sfx('fail');
  refreshStart();
}

export function updateMissions(dt) {
  const p = P();
  shopMarker.update(G.time); saveMarker.update(G.time);
  if (startMarker) startMarker.update(G.time);
  if (G.plane && G.plane.dead && G.plane.deadTime > 15 && !(G.mission && (G.mission.def === MISSIONS[2] || G.mission.def.title === 'Entrega Aérea'))) {
    const pp = p.getPos();
    if (Math.hypot(pp.x - LOC.plane.x, pp.z - LOC.plane.z) > 150) spawnPlane();
  }
  // tienda y guardado
  saveCooldown -= dt;
  if (!p.vehicle && !p.dead) {
    if (shopMarker.inside(p.pos) && !G.uiOpen && saveCooldown <= 0) { G.openShop(); saveCooldown = 3; }
    if (saveMarker.inside(p.pos) && saveCooldown <= 0 && !G.mission) {
      saveCooldown = 6; G.save(); p.hp = p.maxHp;
      HUD.big('PARTIDA GUARDADA', '#3fa9ff', 2, 'Salud restaurada');
    }
  }
  if (!G.mission) {
    if (G.coop) return;
    G.objectivePos = null;
    if (startMarker && !p.dead && startMarker.inside(p.getPos(), p.vehicle ? 1.5 : 0) && G.wanted === 0) {
      const def = MISSIONS[G.progress];
      startMarker.remove(); startMarker = null; G.nextMissionPos = null;
      const m = { def };
      G.mission = m;
      const chap = G.progress >= 12 ? 'Capítulo 2 · Miami' : 'Capítulo 1 · Punta Cana';
      if (!G.noCine) startCine({ x: def.start.x, z: def.start.z, title: def.title, chapter: `${chap} · Misión ${G.progress + 1} de ${MISSIONS.length}`, who: def.who || 'Tío Ramón' });
      else HUD.big(def.title.toUpperCase(), '#ffd34d', 3, `Misión ${G.progress + 1} de ${MISSIONS.length}`);
      m.t0 = G.time; m.dmg = 0; m.lastHp = p.hp + (p.armor || 0); m.k0 = G.killCount || 0;
      def.begin(m);
      m.blips = def.blips ? () => def.blips(m) : null;
    } else if (startMarker && startMarker.inside(p.getPos(), 2) && G.wanted > 0) {
      HUD.hint('Pierde a la policía antes de empezar una misión');
    }
    return;
  }
  const m = G.mission;
  if (G.cine) return; // la presentación de la misión está corriendo
  const hpNow = p.hp + (p.armor || 0);
  if (hpNow < m.lastHp) m.dmg += m.lastHp - hpNow;
  m.lastHp = hpNow;
  const r = m.def.update(m, dt);
  if (r && r.fail) failMission(r.fail);
  else if (r && r.ok) {
    m.ok = true;
    m.def.end(m);
    G.mission = null; G.objectivePos = null;
    HUD.objective(''); HUD.timer(null);
    const rs = showResults({ title: m.def.title, time: G.time - m.t0, dmg: m.dmg, kills: (G.killCount || 0) - m.k0, reward: m.def.reward, par: m.def.par || 240, extra: r.extra || '' });
    G.money += m.def.reward + rs.bonus;
    HUD.big('¡MISIÓN COMPLETADA!', '#ffd34d', 5, `+${fmtMoney(m.def.reward + rs.bonus)}${r.extra ? ' · ' + r.extra : ''}`);
    sfx('mission');
    G.progress++;
    if (G.progress === 12) setTimeout(() => HUD.big('CAPÍTULO 2: MIAMI', '#ff4fc0', 6, 'La próxima misión empieza al lado del puente'), 7500);
    if (G.progress >= MISSIONS.length) setTimeout(() => HUD.big('¡HISTORIA COMPLETADA!', '#7CFC00', 6, 'Punta Cana y Miami son tuyas. Sigue explorando libremente.'), 7500);
    G.save();
    refreshStart();
  }
}
export const MISSION_COUNT = MISSIONS.length;

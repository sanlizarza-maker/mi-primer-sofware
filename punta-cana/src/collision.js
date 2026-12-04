import { clamp } from './util.js';
// Rejilla espacial de colisionadores estáticos (cajas y círculos en el plano XZ)
const CELL = 40, OFF = 1000;
const grid = new Map();
export const colliders = [];
let stamp = 0;
const key = (cx, cz) => (cx + OFF) * 4096 + (cz + OFF);

function insert(c, x0, z0, x1, z1) {
  c.s = 0; colliders.push(c);
  for (let cx = Math.floor(x0 / CELL); cx <= Math.floor(x1 / CELL); cx++)
    for (let cz = Math.floor(z0 / CELL); cz <= Math.floor(z1 / CELL); cz++) {
      const k = key(cx, cz);
      let a = grid.get(k);
      if (!a) { a = []; grid.set(k, a); }
      a.push(c);
    }
  return c;
}
export const addBox = (x0, z0, x1, z1, h = 200) => insert({ t: 0, x0, z0, x1, z1, h }, x0, z0, x1, z1);
export const addCircle = (x, z, r, h = 10) => insert({ t: 1, x, z, r, h }, x - r, z - r, x + r, z + r);

const out = [];
export function query(x, z, r) {
  stamp++; out.length = 0;
  for (let cx = Math.floor((x - r) / CELL); cx <= Math.floor((x + r) / CELL); cx++)
    for (let cz = Math.floor((z - r) / CELL); cz <= Math.floor((z + r) / CELL); cz++) {
      const a = grid.get(key(cx, cz));
      if (!a) continue;
      for (const c of a) if (c.s !== stamp) { c.s = stamp; out.push(c); }
    }
  return out;
}

// Empuja un círculo fuera de los colisionadores. p tiene x,z. Devuelve true si chocó.
export function resolveCircle(p, r, y = 0, res = null) {
  let hit = false, nx = 0, nz = 0;
  const list = query(p.x, p.z, r + 1);
  for (let i = 0; i < list.length; i++) {
    const c = list[i];
    if (y > c.h) continue;
    if (c.t === 0) {
      const cx = clamp(p.x, c.x0, c.x1), cz = clamp(p.z, c.z0, c.z1);
      let dx = p.x - cx, dz = p.z - cz;
      const d2 = dx * dx + dz * dz;
      if (d2 < r * r) {
        if (d2 > 1e-8) {
          const d = Math.sqrt(d2), push = r - d;
          dx /= d; dz /= d;
          p.x += dx * push; p.z += dz * push; nx += dx; nz += dz;
        } else {
          const l = p.x - c.x0, rr = c.x1 - p.x, t = p.z - c.z0, b = c.z1 - p.z;
          const m = Math.min(l, rr, t, b);
          if (m === l) { p.x = c.x0 - r; nx -= 1; }
          else if (m === rr) { p.x = c.x1 + r; nx += 1; }
          else if (m === t) { p.z = c.z0 - r; nz -= 1; }
          else { p.z = c.z1 + r; nz += 1; }
        }
        hit = true;
      }
    } else {
      let dx = p.x - c.x, dz = p.z - c.z;
      const d2 = dx * dx + dz * dz, R = r + c.r;
      if (d2 < R * R && d2 > 1e-8) {
        const d = Math.sqrt(d2);
        dx /= d; dz /= d;
        p.x = c.x + dx * R; p.z = c.z + dz * R; nx += dx; nz += dz; hit = true;
      }
    }
  }
  if (res) { const l = Math.hypot(nx, nz) || 1; res.hit = hit; res.nx = nx / l; res.nz = nz / l; }
  return hit;
}

export function pointInside(x, z, y = 0) {
  const list = query(x, z, 0.1);
  for (const c of list) {
    if (y > c.h) continue;
    if (c.t === 0) { if (x > c.x0 && x < c.x1 && z > c.z0 && z < c.z1) return c; }
    else if ((x - c.x) ** 2 + (z - c.z) ** 2 < c.r * c.r) return c;
  }
  return null;
}

// Prueba exacta segmento contra cajas (las paredes de los interiores son finas y el muestreo cada 3 m las atravesaba)
export function lineOfSight(x1, z1, x2, z2, y = 1.5) {
  const dx = x2 - x1, dz = z2 - z1, d = Math.hypot(dx, dz);
  const list = query((x1 + x2) / 2, (z1 + z2) / 2, d / 2 + 1);
  for (let i = 0; i < list.length; i++) {
    const c = list[i];
    if (c.t !== 0 || y > c.h) continue;
    let t0 = 0.01, t1 = 0.99;
    if (Math.abs(dx) < 1e-9) { if (x1 <= c.x0 || x1 >= c.x1) continue; }
    else { let a = (c.x0 - x1) / dx, b = (c.x1 - x1) / dx; if (a > b) { const s = a; a = b; b = s; } if (a > t0) t0 = a; if (b < t1) t1 = b; if (t0 > t1) continue; }
    if (Math.abs(dz) < 1e-9) { if (z1 <= c.z0 || z1 >= c.z1) continue; }
    else { let a = (c.z0 - z1) / dz, b = (c.z1 - z1) / dz; if (a > b) { const s = a; a = b; b = s; } if (a > t0) t0 = a; if (b < t1) t1 = b; if (t0 > t1) continue; }
    return false;
  }
  return true;
}

// ¿Algún edificio tapa el rayo (3D)? Para el destello del sol.
export function rayBlocked3D(ox, oy, oz, dx, dy, dz, L) {
  const ex = ox + dx * L, ez = oz + dz * L;
  const list = query((ox + ex) / 2, (oz + ez) / 2, Math.hypot(ex - ox, ez - oz) / 2 + 1);
  for (let i = 0; i < list.length; i++) {
    const c = list[i];
    if (c.t !== 0 || c.h > 150 && c.x1 - c.x0 > 300) continue;
    let t0 = 0, t1 = L;
    if (Math.abs(dx) < 1e-9) { if (ox <= c.x0 || ox >= c.x1) continue; }
    else { let a = (c.x0 - ox) / dx, b = (c.x1 - ox) / dx; if (a > b) { const s = a; a = b; b = s; } if (a > t0) t0 = a; if (b < t1) t1 = b; if (t0 > t1) continue; }
    if (Math.abs(dz) < 1e-9) { if (oz <= c.z0 || oz >= c.z1) continue; }
    else { let a = (c.z0 - oz) / dz, b = (c.z1 - oz) / dz; if (a > b) { const s = a; a = b; b = s; } if (a > t0) t0 = a; if (b < t1) t1 = b; if (t0 > t1) continue; }
    // altura del rayo al entrar a la caja
    if (oy + dy * t0 < c.h) return true;
  }
  return false;
}

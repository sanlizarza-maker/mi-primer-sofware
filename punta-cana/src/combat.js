import { G } from './state.js';
import { explosionFx } from './effects.js';
import { sfx } from './audio.js';

export const STAR_T = [0, 1, 3, 6, 10, 16];

export function addCrime(n) {
  G.crime += n;
  let s = 0;
  for (let i = 0; i < STAR_T.length; i++) if (G.crime >= STAR_T[i]) s = i;
  if (s > G.wanted) { G.wanted = s; G.lostTimer = 0; }
}
export function setWanted(s) {
  G.wanted = Math.max(0, Math.min(5, s));
  G.crime = STAR_T[G.wanted];
  G.lostTimer = 0;
}

export function noise(x, z, r) {
  G.noises.push({ x, z, r, t: G.time });
  if (G.noises.length > 30) G.noises.shift();
}

export function camVolume(x, y, z, range = 160) {
  const c = G.camera.position;
  const d = Math.hypot(c.x - x, c.y - y, c.z - z);
  return Math.max(0, 1 - d / range);
}

export function explodeAt(pos, src, power = 1) {
  explosionFx(pos, power);
  sfx('explosion', camVolume(pos.x, pos.y, pos.z, 400));
  const cd = G.camera.position.distanceTo(pos);
  G.shake = Math.max(G.shake, 1.4 * Math.max(0, 1 - cd / 80));
  noise(pos.x, pos.z, 70);
  const R = 9 * power;
  for (const p of G.peds) {
    if (p.dead) continue;
    const d = Math.hypot(p.pos.x - pos.x, p.pos.z - pos.z);
    if (d < R) p.damage(220 * (1 - d / R), src, { x: (p.pos.x - pos.x) / (d || 1), z: (p.pos.z - pos.z) / (d || 1) }, true);
  }
  for (const v of G.vehicles) {
    if (v.dead) continue;
    const d = Math.hypot(v.pos.x - pos.x, v.pos.z - pos.z);
    if (d < R && d > 0.01) {
      v.damage(900 * (1 - d / R), src);
      if (v.hp <= 0) v.burn = Math.min(v.burn < 0 ? 99 : v.burn, 0.4 + Math.random() * 1.2);
      const k = 12 * (1 - d / R);
      v.vel.x += ((v.pos.x - pos.x) / d) * k; v.vel.z += ((v.pos.z - pos.z) / d) * k;
    }
  }
  const P = G.player;
  if (P && !P.dead) {
    const pp = P.getPos();
    const d = Math.hypot(pp.x - pos.x, pp.z - pos.z, (pp.y - pos.y) * 0.5);
    if (d < R) P.damage(130 * (1 - d / R) + (d < 0.5 ? 60 : 0), 'explosion');
  }
}

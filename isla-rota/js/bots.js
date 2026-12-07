/* Isla Rota - bots con IA: saquean, rotan con la tormenta, se cubren, apuntan con error humano */
'use strict';
(function () {
  const G = window.G;
  const DIFF = {
    facil: { acc: 0.3, react: 0.95, turn: 2.2, sight: 80, build: 0 },
    normal: { acc: 0.58, react: 0.55, turn: 4, sight: 110, build: 0.25 },
    dificil: { acc: 0.82, react: 0.3, turn: 7, sight: 140, build: 0.55 }
  };
  G.DIFF = DIFF;

  G.initBot = function (a, rng) {
    const poi = rng.pick(G.POIS);
    a.brain = {
      state: 'plane', target: null, goal: { x: poi.x + rng.range(-40, 40), z: poi.z + rng.range(-40, 40) },
      think: rng() * 0.3, aimErrX: 0, aimErrY: 0, errT: 0, strafe: 1, strafeT: 0, react: 0, lastSeen: null, lastSeenT: 0,
      jumpAt: 0, detour: 0, detourT: 0, stuckT: 0, lastPos: new THREE.Vector3(), lootTarget: null, healCheck: 0,
      heardFrom: null, dodgeT: 0, d: DIFF[G.match.difficulty] || DIFF.normal, roamT: 0
    };
    a.mats = 60;
    // salta cuando el avión pasa más cerca de su objetivo
    const dp = G.match.dropPlane;
    let best = 1e9, bestT = 5;
    for (let t = 3; t < dp.len / dp.speed; t += 0.5) {
      const x = dp.start.x + dp.dir.x * t * dp.speed, z = dp.start.z + dp.dir.z * t * dp.speed;
      const d = Math.hypot(x - a.brain.goal.x, z - a.brain.goal.z);
      if (d < best) { best = d; bestT = t; }
    }
    a.brain.jumpAt = Math.max(2, bestT - 4 + rng.range(-2, 2));
  };

  G.botOnHit = function (a, attacker) {
    if (!a.brain || !attacker || attacker === a) return;
    const b = a.brain;
    if (!b.target || !b.target.alive || Math.random() < 0.6) { b.target = attacker; b.react = Math.min(b.react, 0.25); }
    b.lastSeen = attacker.pos.clone(); b.lastSeenT = 0;
    // a veces construye un muro para cubrirse
    if (a.hp + a.shield < 70 && Math.random() < b.d.build && a.mats >= 10 && a.state === 'ground') {
      const yawSave = a.yaw;
      a.yaw = Math.atan2(-(attacker.pos.x - a.pos.x), -(attacker.pos.z - a.pos.z));
      G.tryBuild(a, 'wall');
      a.yaw = yawSave;
      b.dodgeT = 1.2;
    }
  };
  G.alertBots = function (shooter) {
    for (const a of G.match.actors) {
      if (!a.isBot || !a.alive || a === shooter || !a.brain) continue;
      const d = Math.hypot(a.pos.x - shooter.pos.x, a.pos.z - shooter.pos.z);
      if (d < 70 && !a.brain.target) { a.brain.heardFrom = shooter.pos.clone(); }
    }
  };

  function bestWeaponFor(a, dist) {
    let best = -1, score = -1;
    a.inv.forEach((it, i) => {
      if (!it || it.type !== 'weapon') return;
      const k = G.ammoKind(it.id);
      if (it.ammo <= 0 && a.ammo[k] <= 0) return;
      const kind = G.WEAPONS[it.id].kind;
      let s = 1;
      if (dist < 12) s = { shotgun: 10, smg: 8, rifle: 6, pistol: 4, sniper: 1, rocket: 2 }[kind];
      else if (dist < 60) s = { rifle: 10, smg: 7, pistol: 5, shotgun: 2, sniper: 5, rocket: 6 }[kind];
      else s = { sniper: 10, rifle: 8, pistol: 3, smg: 2, shotgun: 0.5, rocket: 5 }[kind];
      s += G.RARITY_ORDER.indexOf(it.rarity) * 0.6;
      if (s > score) { score = s; best = i; }
    });
    return best;
  }
  function hasGun(a) { return a.inv.some((it) => it && it.type === 'weapon' && (it.ammo > 0 || a.ammo[G.ammoKind(it.id)] > 0)); }
  function healSlot(a) {
    for (let i = 0; i < 5; i++) {
      const it = a.inv[i];
      if (!it || it.type !== 'item') continue;
      const d = G.ITEMS[it.id];
      if (d.heal && a.hp < d.max) return i;
      if (d.shield && a.shield < d.max) return i;
    }
    return -1;
  }
  function canSee(a, t, maxD) {
    const dx = t.pos.x - a.pos.x, dz = t.pos.z - a.pos.z, dy = t.pos.y - a.pos.y;
    const d = Math.hypot(dx, dz, dy);
    if (d > maxD) return false;
    if (d > 25) {
      const fx = -Math.sin(a.yaw), fz = -Math.cos(a.yaw);
      if ((dx * fx + dz * fz) / Math.max(0.01, Math.hypot(dx, dz)) < -0.2) return false;
    }
    return G.lineOfSight(a.pos.x, a.pos.y + 1.6, a.pos.z, t.mesh.position.x, t.mesh.position.y + 1.3, t.mesh.position.z);
  }
  function safeGoal(rng) {
    const s = G.match.storm;
    const cx = s.nextC ? s.nextC.x : s.cx, cz = s.nextC ? s.nextC.z : s.cz, r = s.nextR !== undefined ? s.nextR : s.r;
    for (let i = 0; i < 12; i++) {
      const ang = Math.random() * 6.28, rr = Math.sqrt(Math.random()) * Math.max(5, r * 0.75);
      const x = cx + Math.cos(ang) * rr, z = cz + Math.sin(ang) * rr;
      if (G.groundH(x, z) > 1.5) return { x, z };
    }
    return { x: cx, z: cz };
  }

  // devuelve dirección libre de obstáculos cerca de la deseada
  function steer(a, dx, dz) {
    const b = a.brain;
    const L = Math.hypot(dx, dz); if (L < 0.01) return { x: 0, z: 0, jump: false };
    dx /= L; dz /= L;
    if (b.detourT > 0) { b.detourT -= 0.016; const c = Math.cos(b.detour), s = Math.sin(b.detour); return { x: dx * c - dz * s, z: dx * s + dz * c, jump: false }; }
    const probe = (ang) => {
      const c = Math.cos(ang), s = Math.sin(ang);
      const px = dx * c - dz * s, pz = dx * s + dz * c;
      const h = G.raycast(a.pos.x, a.pos.y + 0.7, a.pos.z, px, 0, pz, 2.2, true);
      return { free: !h, px, pz };
    };
    const f = probe(0);
    if (f.free) return { x: dx, z: dz, jump: false };
    // ¿se puede saltar?
    const hi = G.raycast(a.pos.x, a.pos.y + 1.9, a.pos.z, dx, 0, dz, 2.2, true);
    if (!hi) return { x: dx, z: dz, jump: true };
    for (const ang of [0.7, -0.7, 1.4, -1.4, 2.2, -2.2]) {
      const p = probe(ang);
      if (p.free) { b.detour = ang; b.detourT = 0.7; return { x: p.px, z: p.pz, jump: false }; }
    }
    return { x: -dx, z: -dz, jump: true };
  }

  G.updateBot = function (a, dt) {
    const m = G.match, b = a.brain;
    if (!a.alive) return;
    const wish = { x: 0, z: 0 };
    let jump = false, sprint = false;
    if (a.state === 'plane') {
      if (m.time >= b.jumpAt || m.dropPlane.progress > 0.98) G.jumpFromPlane(a);
      return;
    }
    if (a.state === 'fall' || a.state === 'glide') {
      const dx = b.goal.x - a.pos.x, dz = b.goal.z - a.pos.z, L = Math.hypot(dx, dz);
      if (L > 3) { wish.x = dx / L; wish.z = dz / L; }
      a.yaw = Math.atan2(-wish.x || -Math.sin(a.yaw), -wish.z || -Math.cos(a.yaw));
      G.updateActorPhysics(a, dt, wish, false, false);
      return;
    }
    if (a.car) { G.exitCar(a); }
    G.updateActorTimers(a, dt);
    b.think -= dt; b.errT -= dt; b.strafeT -= dt; b.lastSeenT += dt; b.dodgeT -= dt;
    if (b.think <= 0) {
      b.think = 0.22 + Math.random() * 0.1;
      // ¿atascado?
      if (b.lastPos.distanceTo(a.pos) < 0.3 && (Math.abs(a.vel.x) + Math.abs(a.vel.z)) > 0.5) b.stuckT += 0.25; else b.stuckT = 0;
      b.lastPos.copy(a.pos);
      if (b.stuckT > 1.5) { b.detour = (Math.random() - 0.5) * 4; b.detourT = 1.2; b.stuckT = 0; jump = true; }
      // buscar enemigo visible
      if (!b.target || !b.target.alive) b.target = null;
      if (b.target && b.target.alive) {
        if (canSee(a, b.target, b.d.sight * 1.3)) { b.lastSeen = b.target.pos.clone(); b.lastSeenT = 0; }
        else if (b.lastSeenT > 7) b.target = null;
      }
      if (!b.target) {
        let best = null, bd = b.d.sight;
        for (const t of m.actors) {
          if (t === a || !t.alive || t.state !== 'ground' && t.state !== 'glide') continue;
          if (t.piloting) continue;
          const d = Math.hypot(t.pos.x - a.pos.x, t.pos.z - a.pos.z);
          if (d < bd && canSee(a, t, bd)) { bd = d; best = t; }
        }
        if (best) { b.target = best; b.react = b.d.react * (0.7 + Math.random() * 0.6); b.lastSeen = best.pos.clone(); b.lastSeenT = 0; }
      }
      // decidir estado
      const s = m.storm;
      const dStorm = Math.hypot(a.pos.x - s.cx, a.pos.z - s.cz);
      const gun = hasGun(a);
      const hs = healSlot(a);
      if (dStorm > s.r - 8 && (!b.target || dStorm > s.r + 15)) { b.state = 'rotate'; b.goal = safeGoal(); }
      else if (b.target && gun) b.state = 'fight';
      else if (b.target && !gun && Math.hypot(b.target.pos.x - a.pos.x, b.target.pos.z - a.pos.z) < 3.5) b.state = 'melee';
      else if (b.target && !gun && hasGun(b.target) && Math.hypot(b.target.pos.x - a.pos.x, b.target.pos.z - a.pos.z) < 30 && b.lastSeenT < 1) b.state = 'flee';
      else if (hs >= 0 && (a.hp < 70 || a.shield < 50) && b.lastSeenT > 3) { b.state = 'heal'; if (a.slot !== hs + 1) G.selectSlot(a, hs + 1); }
      else {
        if (b.target && !gun) b.target = null;
        // saquear lo cercano
        let lt = null, ld = gun ? 35 : 90;
        for (const c of m.chests) { if (c.opened) continue; const d = Math.hypot(c.pos.x - a.pos.x, c.pos.z - a.pos.z) + Math.abs(c.pos.y - a.pos.y) * 3; if (d < ld) { ld = d; lt = { chest: c }; } }
        for (const l of m.loot) {
          const it = l.item;
          if (it.type === 'weapon' && a.inv.indexOf(null) < 0) continue;
          if (it.type === 'item' && a.inv.indexOf(null) < 0) continue;
          const d = Math.hypot(l.pos.x - a.pos.x, l.pos.z - a.pos.z) + Math.abs(l.pos.y - a.pos.y) * 3;
          if (d < ld) { ld = d; lt = { loot: l }; }
        }
        if (lt) { b.state = 'loot'; b.lootTarget = lt; }
        else if (b.heardFrom) { b.state = 'investigate'; b.goal = { x: b.heardFrom.x, z: b.heardFrom.z }; b.heardFrom = null; }
        else if (b.state !== 'roam' || Math.hypot(b.goal.x - a.pos.x, b.goal.z - a.pos.z) < 8 || b.roamT > 25) { b.state = 'roam'; b.goal = safeGoal(); b.roamT = 0; }
      }
    }
    b.roamT += dt;
    let lookX = null, lookZ = null, aimY = null;
    const moveTo = (x, z, run) => {
      const dx = x - a.pos.x, dz = z - a.pos.z;
      if (Math.hypot(dx, dz) < 0.6) return;
      const st = steer(a, dx, dz);
      wish.x = st.x; wish.z = st.z; if (st.jump) jump = true;
      sprint = run;
    };
    switch (b.state) {
      case 'rotate': case 'roam': case 'investigate':
        moveTo(b.goal.x, b.goal.z, b.state === 'rotate' || Math.hypot(b.goal.x - a.pos.x, b.goal.z - a.pos.z) > 40);
        if (a.slot !== 0 && b.state === 'roam' && !hasGun(a)) G.selectSlot(a, 0);
        break;
      case 'loot': {
        const lt = b.lootTarget;
        const tp = lt.chest ? lt.chest.pos : lt.loot.pos;
        if ((lt.chest && lt.chest.opened) || (lt.loot && !m.lootById[lt.loot.lid])) { b.state = 'roam'; b.think = 0; break; }
        const d = Math.hypot(tp.x - a.pos.x, tp.z - a.pos.z);
        if (d < 2.2 && Math.abs(tp.y - a.pos.y) < 2) {
          if (lt.chest) G.openChest(lt.chest, a); else G.pickup(a, lt.loot, false);
          b.think = 0;
          const bw = bestWeaponFor(a, 30); if (bw >= 0 && a.slot !== bw + 1) G.selectSlot(a, bw + 1);
        } else moveTo(tp.x, tp.z, d > 15);
        break;
      }
      case 'heal': {
        const it = G.curItem(a);
        if (it && it.type === 'item' && a.healT <= 0) G.startHeal(a);
        if (a.healT <= 0 && (!it || it.type !== 'item')) { b.state = 'roam'; b.think = 0; }
        break;
      }
      case 'melee': {
        const t = b.target;
        if (!t || !t.alive) { b.state = 'roam'; break; }
        if (a.slot !== 0) G.selectSlot(a, 0);
        lookX = t.pos.x; lookZ = t.pos.z;
        moveTo(t.pos.x, t.pos.z, true);
        if (Math.hypot(t.pos.x - a.pos.x, t.pos.z - a.pos.z) < 2.2) {
          const d = new THREE.Vector3(-Math.sin(a.yaw), 0, -Math.cos(a.yaw));
          G.tryFire(a, a.pos.x, a.pos.y + 1.5, a.pos.z, d, false);
        }
        break;
      }
      case 'flee': {
        const t = b.target;
        if (t) moveTo(a.pos.x - (t.pos.x - a.pos.x), a.pos.z - (t.pos.z - a.pos.z), true);
        if (Math.random() < 0.02) jump = true;
        break;
      }
      case 'fight': {
        const t = b.target;
        if (!t) { b.state = 'roam'; break; }
        const tp = t.mesh.position;
        const dist = Math.hypot(tp.x - a.pos.x, tp.z - a.pos.z);
        const bw = bestWeaponFor(a, dist);
        if (bw >= 0 && a.slot !== bw + 1 && a.reloadT <= 0 && a.fireCd <= 0) G.selectSlot(a, bw + 1);
        const it = G.curItem(a);
        const w = it && it.type === 'weapon' ? G.WEAPONS[it.id] : null;
        const visible = b.lastSeenT < 0.3;
        if (visible) {
          // movimiento de combate: esquivar en zigzag y mantener distancia
          if (b.strafeT <= 0) { b.strafe = Math.random() < 0.5 ? -1 : 1; b.strafeT = 0.5 + Math.random() * 1.0; if (Math.random() < 0.25) jump = true; }
          const dx = (tp.x - a.pos.x) / Math.max(dist, 0.1), dz = (tp.z - a.pos.z) / Math.max(dist, 0.1);
          const pref = w ? (w.kind === 'shotgun' ? 6 : w.kind === 'smg' ? 12 : w.kind === 'sniper' ? 70 : 28) : 20;
          let fwd = dist > pref + 8 ? 1 : dist < pref - 5 ? -0.8 : 0;
          if (b.dodgeT > 0) fwd = 0;
          const st = steer(a, dx * fwd + -dz * b.strafe * 0.9, dz * fwd + dx * b.strafe * 0.9);
          wish.x = st.x; wish.z = st.z; if (st.jump) jump = true;
          lookX = tp.x; lookZ = tp.z;
          // apuntar con error que se reduce con el tiempo
          if (b.errT <= 0) {
            b.errT = 0.45 + Math.random() * 0.4;
            const spread = (1 - b.d.acc) * 0.11 * (1 + Math.hypot(t.vel.x, t.vel.z) / 8);
            b.aimErrX = (Math.random() - 0.5) * 2 * spread; b.aimErrY = (Math.random() - 0.5) * 2 * spread * 0.6;
          }
          let lead = 0;
          if (w && w.speed) lead = dist / w.speed;
          const ax = tp.x + t.vel.x * lead, az = tp.z + t.vel.z * lead;
          const ay = tp.y + (w && w.kind === 'rocket' ? 0.4 : 1.25) + (w && w.speed ? 0.5 * (w.gravity || 0) * lead * lead : 0);
          lookX = ax; lookZ = az; aimY = ay;
          b.react -= dt;
          if (b.react <= 0 && w) {
            const wantYaw = Math.atan2(-(ax - a.pos.x), -(az - a.pos.z));
            if (Math.abs(G.angDiff(a.yaw, wantYaw + b.aimErrX)) < 0.08 && dist < w.range) {
              const ox = a.pos.x, oy = a.pos.y + 1.55, oz = a.pos.z;
              const cp = Math.cos(a.pitch + b.aimErrY);
              const dir = new THREE.Vector3(-Math.sin(a.yaw) * cp, Math.sin(a.pitch + b.aimErrY), -Math.cos(a.yaw) * cp).normalize();
              G.tryFire(a, ox, oy, oz, dir, false);
            }
          }
          if (it && it.type === 'weapon' && it.ammo <= 0) G.startReload(a);
        } else if (b.lastSeen) {
          moveTo(b.lastSeen.x, b.lastSeen.z, false);
          if (it && it.type === 'weapon' && it.ammo < G.WEAPONS[it.id].mag * 0.5) G.startReload(a);
          const hs = healSlot(a);
          if (hs >= 0 && a.hp + a.shield < 60 && b.lastSeenT > 2) { G.selectSlot(a, hs + 1); b.state = 'heal'; }
        }
        break;
      }
    }
    // girar el cuerpo
    let wantYaw = a.yaw, wantPitch = 0;
    if (lookX !== null) {
      wantYaw = Math.atan2(-(lookX - a.pos.x), -(lookZ - a.pos.z));
      const hd = Math.hypot(lookX - a.pos.x, lookZ - a.pos.z);
      wantPitch = Math.atan2((aimY !== null ? aimY : a.pos.y + 1.5) - (a.pos.y + 1.55), hd);
    } else if (Math.abs(wish.x) + Math.abs(wish.z) > 0.1) wantYaw = Math.atan2(-wish.x, -wish.z);
    const turn = b.d.turn * dt;
    a.yaw += G.clamp(G.angDiff(a.yaw, wantYaw + (lookX !== null ? b.aimErrX : 0)), -turn, turn);
    a.pitch = G.lerp(a.pitch, wantPitch, Math.min(1, dt * b.d.turn));
    // recoger munición/madera al pasar por encima
    for (const l of m.loot) {
      if ((l.item.type === 'ammo' || l.item.type === 'mats') && Math.abs(l.pos.x - a.pos.x) < 1.5 && Math.abs(l.pos.z - a.pos.z) < 1.5 && Math.abs(l.pos.y - a.pos.y) < 2) { G.pickup(a, l, false); break; }
    }
    G.updateActorPhysics(a, dt, wish, jump, sprint);
  };
})();

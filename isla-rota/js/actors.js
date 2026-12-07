/* Isla Rota - jugadores, física, combate, botín, construcción y efectos */
'use strict';
(function () {
  const G = window.G;
  const GRAV = 24, R = 0.38, HGT = 1.8, STEP_UP = 0.55;
  const V = () => new THREE.Vector3();
  const tmpV = V(), tmpV2 = V();

  // ---------------- Actor ----------------
  G.createActor = function (o) {
    const m = G.match;
    const a = {
      id: o.id, name: o.name, isBot: !!o.isBot, isLocal: !!o.isLocal, isRemote: !!o.isRemote,
      pos: V(), vel: V(), yaw: 0, pitch: 0,
      hp: 100, shield: 0, alive: true, state: 'plane',
      skin: o.skin || 'recluta', wrap: o.wrap || 'wrap_none', glider: o.glider || 'glider_lona',
      inv: [null, null, null, null, null], slot: 0, mats: 0,
      ammo: { ligera: 0, pesada: 0, cartuchos: 0, cohetes: 0 },
      fireCd: 0, reloadT: 0, healT: 0, swing: 0, grounded: false, swim: false,
      kills: 0, place: 0, car: null, piloting: false, lastAttacker: null, spread: 0,
      netTarget: null, mesh: null, gliderMesh: null, gunMesh: null
    };
    a.mesh = G.makeCharacter(a.skin);
    a.mesh.visible = false;
    m.scene.add(a.mesh);
    a.gliderMesh = G.makeGlider(a.glider); a.gliderMesh.visible = false; a.mesh.add(a.gliderMesh);
    m.actors.push(a); m.byId[a.id] = a;
    return a;
  };
  G.ammoKind = (wid) => ({ pistola: 'ligera', subfusil: 'ligera', rifle: 'pesada', franco: 'pesada', escopeta: 'cartuchos', cohetes: 'cohetes' }[wid]);
  G.curItem = (a) => (a.slot === 0 ? null : a.inv[a.slot - 1]);
  G.curWeaponId = (a) => { const it = G.curItem(a); return it && it.type === 'weapon' ? it.id : (a.slot === 0 ? 'pico' : null); };

  function refreshGun(a) {
    const it = G.curItem(a);
    const key = a.slot === 0 ? 'pico' : it ? it.type + it.id + (it.rarity || '') : '';
    const u = a.mesh.userData;
    if (u.gunKey === key + a.wrap) return;
    u.gunKey = key + a.wrap;
    while (u.gun.children.length) u.gun.remove(u.gun.children[0]);
    while (u.hand.children.length) u.hand.remove(u.hand.children[0]);
    if (a.slot === 0) u.hand.add(G.makePickInHand());
    else if (it && it.type === 'weapon') u.gun.add(G.makeWeapon(it.id, it.rarity, a.wrap));
    else if (it && it.type === 'item') { const b = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.15, 0.2), G.mat(new THREE.Color(G.ITEMS[it.id].color).getHex())); u.gun.add(b); }
  }
  G.refreshGun = refreshGun;

  // ---------------- Física de personaje ----------------
  function overlapsXZ(a, b, r) { return a.pos.x + r > b.minX && a.pos.x - r < b.maxX && a.pos.z + r > b.minZ && a.pos.z - r < b.maxZ; }
  function resolveAxis(a, axis, prev) {
    const feet = a.pos.y;
    G.queryBoxes(a.pos.x - R, a.pos.z - R, a.pos.x + R, a.pos.z + R, (b) => {
      if (b.maxY <= feet + STEP_UP || b.minY >= feet + HGT) return;
      if (!overlapsXZ(a, b, R)) return;
      if (axis === 0) {
        if (prev + R <= b.minX + 0.05) a.pos.x = b.minX - R - 0.001;
        else if (prev - R >= b.maxX - 0.05) a.pos.x = b.maxX + R + 0.001;
        else a.pos.x = a.pos.x < (b.minX + b.maxX) / 2 ? b.minX - R - 0.001 : b.maxX + R + 0.001;
        a.vel.x = 0; a.blocked = true;
      } else {
        if (prev + R <= b.minZ + 0.05) a.pos.z = b.minZ - R - 0.001;
        else if (prev - R >= b.maxZ - 0.05) a.pos.z = b.maxZ + R + 0.001;
        else a.pos.z = a.pos.z < (b.minZ + b.maxZ) / 2 ? b.minZ - R - 0.001 : b.maxZ + R + 0.001;
        a.vel.z = 0; a.blocked = true;
      }
    });
  }
  function floorUnder(a, prevFeet) {
    let best = G.groundH(a.pos.x, a.pos.z);
    const lim = prevFeet + STEP_UP + 0.05;
    G.queryBoxes(a.pos.x - R, a.pos.z - R, a.pos.x + R, a.pos.z + R, (b) => {
      if (b.maxY <= lim && b.maxY > best && overlapsXZ(a, b, R * 0.85)) best = b.maxY;
    });
    for (const r of G.ramps) { const s = G.rampSurface(r, a.pos.x, a.pos.z); if (s !== null && s <= prevFeet + 0.9 && s > best) best = s; }
    if (G.slopes && G.slopes.length) { const s = G.slopeH(a.pos.x, a.pos.z); if (s <= prevFeet + 0.9 && s > best) best = s; }
    return best;
  }
  G.moveActor = function (a, dt) {
    const steps = Math.max(1, Math.ceil(Math.hypot(a.vel.x, a.vel.z, a.vel.y) * dt / 0.25));
    const sdt = dt / steps;
    a.blocked = false;
    for (let s = 0; s < steps; s++) {
      const px = a.pos.x; a.pos.x += a.vel.x * sdt; resolveAxis(a, 0, px);
      const pz = a.pos.z; a.pos.z += a.vel.z * sdt; resolveAxis(a, 2, pz);
      const prevFeet = a.pos.y;
      a.pos.y += a.vel.y * sdt;
      // techo
      if (a.vel.y > 0) {
        G.queryBoxes(a.pos.x - R, a.pos.z - R, a.pos.x + R, a.pos.z + R, (b) => {
          if (b.minY >= prevFeet + 1.0 && b.minY < a.pos.y + HGT && overlapsXZ(a, b, R * 0.9)) { a.pos.y = b.minY - HGT; a.vel.y = 0; }
        });
      }
      const fl = floorUnder(a, Math.max(prevFeet, a.pos.y));
      if (a.pos.y <= fl + 0.001) { a.pos.y = fl; if (a.vel.y < 0) a.vel.y = 0; a.grounded = true; }
      else a.grounded = a.pos.y - fl < 0.08 && a.vel.y <= 0;
      // agua
      a.swim = false;
      if (fl < -1.25 && a.pos.y < -1.25) { a.pos.y = -1.25; if (a.vel.y < 0) a.vel.y = 0; a.swim = true; a.grounded = true; }
    }
    const L = G.HALF - 5;
    a.pos.x = G.clamp(a.pos.x, -L, L); a.pos.z = G.clamp(a.pos.z, -L, L);
  };

  // wish: {x,z} dirección de mundo (longitud 0..1), jump, sprint
  G.updateActorPhysics = function (a, dt, wish, jump, sprint) {
    if (!a.alive || a.car || a.piloting) return;
    if (a.state === 'plane') return;
    if (a.state === 'fall') {
      a.vel.y = Math.max(a.vel.y - GRAV * dt, -48);
      a.vel.x = G.lerp(a.vel.x, wish.x * 22, dt * 2); a.vel.z = G.lerp(a.vel.z, wish.z * 22, dt * 2);
      const gh = G.groundH(a.pos.x, a.pos.z);
      if (a.pos.y - Math.max(gh, 0) < 55 || (jump && a.fallT > 1)) startGlide(a);
      a.fallT = (a.fallT || 0) + dt;
      G.moveActor(a, dt);
      if (a.grounded) land(a);
      return;
    }
    if (a.state === 'glide') {
      a.vel.y = G.lerp(a.vel.y, -7.5, dt * 3);
      a.vel.x = G.lerp(a.vel.x, wish.x * 17, dt * 1.6); a.vel.z = G.lerp(a.vel.z, wish.z * 17, dt * 1.6);
      G.moveActor(a, dt);
      if (a.grounded) land(a);
      return;
    }
    // en el suelo
    const armed = G.curWeaponId(a) && a.slot !== 0;
    let sp = a.swim ? 4.2 : (sprint && !a.ads ? 9.5 : 6.6);
    if (a.healT > 0) sp *= 0.45;
    const k = a.grounded ? 14 : 3.5;
    a.vel.x = G.lerp(a.vel.x, wish.x * sp, Math.min(1, dt * k));
    a.vel.z = G.lerp(a.vel.z, wish.z * sp, Math.min(1, dt * k));
    if (jump && a.grounded) { a.vel.y = a.swim ? 5 : 8.6; a.grounded = false; }
    a.vel.y -= GRAV * dt;
    G.moveActor(a, dt);
    const spd = Math.hypot(a.vel.x, a.vel.z);
    a.spread = G.lerp(a.spread, (a.grounded ? spd / 9 : 1.2) + (armed ? 0 : 0), dt * 8);
  };
  function startGlide(a) {
    a.state = 'glide';
    a.gliderMesh.visible = true;
  }
  function land(a) {
    a.state = 'ground';
    a.gliderMesh.visible = false;
    if (a.isLocal) { G.audio.tone(180, 0.15, 0.2, 'sine'); G.ui && G.ui.toast('¡Has aterrizado! Busca armas en cofres dorados.', 2500); }
  }
  G.jumpFromPlane = function (a) {
    if (a.state !== 'plane' || !a.alive) return;
    const p = G.match.dropPlane;
    a.state = 'fall'; a.fallT = 0;
    a.pos.copy(p.mesh.position); a.pos.y -= 5;
    a.vel.set(p.dir.x * 20, -5, p.dir.z * 20);
    a.mesh.visible = true;
    if (a.isLocal) G.audio.noise(0.5, 800, 0.3);
  };

  // ---------------- Daño ----------------
  G.applyDamage = function (target, dmg, attacker, head, wname, fromNet) {
    const m = G.match;
    if (!target || !target.alive || m.phase === 'over') return;
    dmg = Math.round(dmg);
    // en multijugador, cada máquina solo modifica a sus propios jugadores
    if (m.mp && !fromNet) {
      const owner = G.net.ownerOf(target);
      if (owner !== G.net.myId) {
        G.net.send({ t: 'hit', target: target.id, dmg, from: attacker ? attacker.id : null, head: !!head, w: wname });
        if (attacker && attacker.isLocal) G.ui.hitFeedback(target, dmg, head);
        return;
      }
    }
    if (attacker && attacker.isLocal && target !== attacker) G.ui.hitFeedback(target, dmg, head);
    let rest = dmg;
    if (target.shield > 0) { const s = Math.min(target.shield, rest); target.shield -= s; rest -= s; }
    target.hp -= rest;
    target.lastAttacker = attacker ? attacker.id : target.lastAttacker;
    if (target.isBot && G.botOnHit) G.botOnHit(target, attacker);
    if (target.isLocal) G.ui.damageFlash(attacker);
    if (target.hp <= 0) G.killActor(target, attacker, wname);
  };
  G.killActor = function (t, attacker, wname, fromNet) {
    const m = G.match;
    if (!t.alive) return;
    t.alive = false; t.hp = 0; t.shield = 0;
    t.place = m.actors.filter((x) => x.alive).length + 1;
    if (t.car) G.exitCar(t, true);
    if (t.piloting) G.exitPlane(t, true);
    t.mesh.visible = false;
    t.state = 'dead';
    if (attacker && attacker !== t) attacker.kills++;
    G.ui.killFeed(attacker ? attacker.name : 'La tormenta', t.name, wname || (attacker ? '' : 'tormenta'));
    G.spawnDeathFx(t.pos);
    // soltar botín
    if (!fromNet) {
      const drops = [];
      t.inv.forEach((it) => { if (it) drops.push(Object.assign({}, it)); });
      for (const k in t.ammo) if (t.ammo[k] > 0) drops.push({ type: 'ammo', id: k, count: t.ammo[k] });
      if (t.mats > 0) drops.push({ type: 'mats', count: t.mats });
      const list = drops.map((it, i) => {
        const ang = (i / Math.max(1, drops.length)) * Math.PI * 2;
        return { lid: 'd' + t.id + '_' + m.dropSeq++, item: it, x: t.pos.x + Math.cos(ang) * 1.5, z: t.pos.z + Math.sin(ang) * 1.5 };
      });
      list.forEach((d) => G.spawnLoot(d.item, d.x, G.surfaceH(d.x, d.z, t.pos.y + 1, 1.5) + 0.05, d.z, d.lid));
      if (m.mp) G.net.send({ t: 'died', id: t.id, killer: attacker ? attacker.id : null, w: wname || '', drops: list, y: t.pos.y });
    }
    if (t.isLocal) G.onLocalDeath(attacker);
    G.checkWin();
  };

  // ---------------- Disparo ----------------
  // impactos sobre personajes: esferas de cabeza y cuerpo
  function raySphere(ox, oy, oz, dx, dy, dz, cx, cy, cz, r) {
    const lx = cx - ox, ly = cy - oy, lz = cz - oz;
    const tc = lx * dx + ly * dy + lz * dz;
    if (tc < 0) return -1;
    const d2 = lx * lx + ly * ly + lz * lz - tc * tc;
    if (d2 > r * r) return -1;
    return tc - Math.sqrt(r * r - d2);
  }
  G.actorRenderPos = (a) => a.mesh.position;
  G.rayActors = function (ox, oy, oz, dx, dy, dz, maxT, ignore) {
    let best = maxT, hit = null;
    for (const a of G.match.actors) {
      if (!a.alive || a === ignore || a.state === 'plane') continue;
      const p = a.mesh.position;
      if (Math.abs(p.x - ox) > maxT + 3 && Math.abs(p.z - oz) > maxT + 3) continue;
      const by = a.car ? p.y + 0.3 : p.y;
      let t = raySphere(ox, oy, oz, dx, dy, dz, p.x, by + 1.68, p.z, 0.27);
      if (t >= 0 && t < best) { best = t; hit = { t, actor: a, head: true }; }
      t = raySphere(ox, oy, oz, dx, dy, dz, p.x, by + 1.2, p.z, 0.4);
      if (t >= 0 && t < best) { best = t; hit = { t, actor: a, head: false }; }
      t = raySphere(ox, oy, oz, dx, dy, dz, p.x, by + 0.55, p.z, 0.36);
      if (t >= 0 && t < best) { best = t; hit = { t, actor: a, head: false }; }
    }
    return hit;
  };
  G.weaponStats = function (it) {
    const w = G.WEAPONS[it.id], mult = G.RARITY[it.rarity || 'comun'].mult;
    return { w, dmg: w.dmg * mult, spread: w.spread * (2 - mult), rate: w.rate, reload: (w.reload || 1) * (1.15 - (mult - 1)) };
  };

  // origen y dirección: para el jugador vienen de la cámara; para bots, de los ojos
  G.tryFire = function (a, ox, oy, oz, dir, held) {
    const m = G.match;
    if (!a.alive || a.fireCd > 0 || a.reloadT > 0 || a.healT > 0 || a.state !== 'ground' || a.car) return false;
    if (a.slot === 0) { meleeSwing(a, ox, oy, oz, dir); return true; }
    const it = G.curItem(a);
    if (!it) return false;
    if (it.type === 'item') { G.startHeal(a); return false; }
    const st = G.weaponStats(it), w = st.w;
    if (!w.auto && held) return false;
    if (it.ammo <= 0) { G.startReload(a); return false; }
    it.ammo--;
    a.fireCd = st.rate;
    const muzzle = tmpV2.set(a.pos.x, a.pos.y + 1.45, a.pos.z);
    const spreadBase = st.spread * (1 + a.spread * 1.8) * (a.ads ? 0.45 : 1);
    if (w.speed) {
      const d = jitter(dir, spreadBase);
      G.spawnProjectile(a, ox, oy, oz, d, it.id, st.dmg);
      if (m.mp) G.net.send({ t: 'proj', from: a.id, o: [ox, oy, oz], d: [d.x, d.y, d.z], w: it.id });
    } else {
      const pellets = w.pellets || 1;
      const ends = [];
      for (let p = 0; p < pellets; p++) {
        const d = jitter(dir, spreadBase);
        const wh = G.raycast(ox, oy, oz, d.x, d.y, d.z, w.range, false);
        const wt = wh ? wh.t : w.range;
        const ah = G.rayActors(ox, oy, oz, d.x, d.y, d.z, wt, a);
        let endT = wt;
        if (ah) {
          endT = ah.t;
          let dmg = st.dmg * (ah.head ? (w.kind === 'shotgun' ? 1.6 : 1.75) : 1);
          if (w.kind === 'shotgun' && ah.t > 15) dmg *= Math.max(0.3, 1 - (ah.t - 15) / 30);
          G.applyDamage(ah.actor, dmg, a, ah.head, w.name);
          G.spawnBlood(ox + d.x * endT, oy + d.y * endT, oz + d.z * endT);
        } else if (wh) {
          if (wh.kind === 'box' && wh.box.build) G.damageBuild(wh.box.build, st.dmg * 0.8, a);
          if (wh.kind === 'ramp' && wh.ramp.build) G.damageBuild(wh.ramp.build, st.dmg * 0.8, a);
          G.spawnImpact(ox + d.x * endT, oy + d.y * endT, oz + d.z * endT, wh.kind);
        }
        ends.push([ox + d.x * endT, oy + d.y * endT, oz + d.z * endT]);
      }
      ends.forEach((e, i) => { if (i < 4) G.spawnTracer(muzzle.x, muzzle.y, muzzle.z, e[0], e[1], e[2]); });
      if (m.mp && (a.isLocal || (a.isBot && m.isHost))) G.net.send({ t: 'shot', from: a.id, o: [muzzle.x, muzzle.y, muzzle.z], e: ends.slice(0, 4), k: w.kind });
    }
    G.playShot(a, w.kind);
    G.alertBots && G.alertBots(a);
    if (it.ammo <= 0) G.startReload(a);
    if (a.isLocal) G.ui.recoil(w.kind);
    return true;
  };
  G.playShot = function (a, kind) {
    const L = G.match.local;
    const d = L ? a.mesh.position.distanceTo(L.mesh.position) : 0;
    G.audio.shot(kind, a.isLocal ? 1 : Math.max(0, 1 - d / 220) * 0.8);
    G.muzzleFlash(a);
  };
  function jitter(dir, s) {
    const d = new THREE.Vector3(dir.x + (Math.random() - 0.5) * 2 * s, dir.y + (Math.random() - 0.5) * 2 * s, dir.z + (Math.random() - 0.5) * 2 * s);
    return d.normalize();
  }
  function meleeSwing(a, ox, oy, oz, dir) {
    a.fireCd = G.WEAPONS.pico.rate; a.swing = 1;
    const fx = -Math.sin(a.yaw), fz = -Math.cos(a.yaw);
    const px = a.pos.x + fx * 1.4, pz = a.pos.z + fz * 1.4;
    G.audio.noise(0.08, 3000, 0.15);
    // personajes
    for (const t of G.match.actors) {
      if (t === a || !t.alive || t.state !== 'ground') continue;
      if (Math.hypot(t.pos.x - px, t.pos.z - pz) < 1.4 && Math.abs(t.pos.y - a.pos.y) < 1.6) { G.applyDamage(t, 20, a, false, 'Pico'); return; }
    }
    // construcciones
    const wh = G.raycast(a.pos.x, a.pos.y + 1.3, a.pos.z, dir.x, dir.y, dir.z, 3.2, true);
    if (wh && ((wh.kind === 'box' && wh.box.build) || (wh.kind === 'ramp' && wh.ramp.build))) {
      const b = wh.box ? wh.box.build : wh.ramp.build;
      G.damageBuild(b, 50, a); a.mats = Math.min(999, a.mats + 3); G.audio.build(); return;
    }
    // árboles: madera
    let best = null, bd = 2.6;
    for (const t of nearTrees(a.pos.x, a.pos.z, 4)) { const d = Math.hypot(t.x - px, t.z - pz); if (d < bd) { bd = d; best = t; } }
    if (best) {
      best.hp -= 50; a.mats = Math.min(999, a.mats + 12);
      G.audio.noise(0.15, 700, 0.35);
      if (a.isLocal) G.ui.toast('+12 madera', 700);
      shakeTree(best);
      if (best.hp <= 0) { G.removeTree(best); if (G.match.mp) G.net.send({ t: 'tree', id: best.id }); }
      return;
    }
    if (wh && wh.kind === 'box' && wh.box.mesh && wh.box.solid) { a.mats = Math.min(999, a.mats + 5); G.audio.noise(0.1, 1500, 0.3); if (a.isLocal) G.ui.toast('+5 madera', 600); }
  }
  function nearTrees(x, z, r) {
    const out = [];
    G.queryBoxes(x - r, z - r, x + r, z + r, (b) => { if (b.tree && !b.tree.dead) out.push(b.tree); });
    return out;
  }
  function shakeTree(t) { G.match.fx.push({ kind: 'shake', t, life: 0.25 }); }

  G.startReload = function (a) {
    const it = G.curItem(a);
    if (!it || it.type !== 'weapon' || a.reloadT > 0) return;
    const w = G.WEAPONS[it.id], k = G.ammoKind(it.id);
    if (it.ammo >= w.mag || a.ammo[k] <= 0) { if (a.isLocal && a.ammo[k] <= 0 && it.ammo <= 0) G.ui.toast('Sin munición ' + k, 1000); return; }
    a.reloadT = G.weaponStats(it).reload;
    a.reloadItem = it;
    if (a.isLocal) G.audio.tone(300, 0.1, 0.15, 'square');
  };
  function finishReload(a) {
    const it = a.reloadItem; a.reloadItem = null;
    if (!it || G.curItem(a) !== it) return;
    const w = G.WEAPONS[it.id], k = G.ammoKind(it.id);
    const need = w.mag - it.ammo, got = Math.min(need, a.ammo[k]);
    it.ammo += got; a.ammo[k] -= got;
    if (a.isLocal) G.audio.tone(500, 0.08, 0.15, 'square');
  }
  G.startHeal = function (a) {
    const it = G.curItem(a);
    if (!it || it.type !== 'item' || a.healT > 0 || a.state !== 'ground') return;
    const d = G.ITEMS[it.id];
    if (d.heal && a.hp >= d.max) { if (a.isLocal) G.ui.toast('Ya tienes la vida al máximo para esto', 1200); return; }
    if (d.shield && a.shield >= d.max) { if (a.isLocal) G.ui.toast('Escudo al máximo para esto', 1200); return; }
    a.healT = d.time; a.healTotal = d.time; a.healItem = it;
  };
  function finishHeal(a) {
    const it = a.healItem; a.healItem = null;
    if (!it || it.count <= 0) return;
    const d = G.ITEMS[it.id];
    if (d.heal) a.hp = Math.min(Math.max(a.hp, d.max === 100 ? 100 : Math.min(d.max, a.hp + d.heal)), 100);
    if (d.shield) a.shield = Math.min(Math.max(a.shield, Math.min(d.max, a.shield + d.shield)), 100);
    it.count--;
    if (it.count <= 0) { const i = a.inv.indexOf(it); if (i >= 0) a.inv[i] = null; }
    if (a.isLocal) G.audio.tone(700, 0.2, 0.2, 'sine', 1100);
  }
  G.cancelActions = function (a) { a.healT = 0; a.healItem = null; a.reloadT = 0; a.reloadItem = null; };
  G.selectSlot = function (a, s) {
    if (s === a.slot) return;
    G.cancelActions(a);
    a.slot = s; a.fireCd = Math.max(a.fireCd, 0.15);
    if (a.isLocal) { G.audio.click(); if (G.build) G.build.mode = null; }
  };

  G.updateActorTimers = function (a, dt) {
    if (a.fireCd > 0) a.fireCd -= dt;
    if (a.swing > 0) a.swing = Math.max(0, a.swing - dt * 3);
    if (a.reloadT > 0) { a.reloadT -= dt; if (a.reloadT <= 0) { a.reloadT = 0; finishReload(a); } }
    if (a.healT > 0) { a.healT -= dt; if (a.healT <= 0) { a.healT = 0; finishHeal(a); } }
  };

  // ---------------- Proyectiles (francotirador con caída de bala, cohetes) ----------------
  G.spawnProjectile = function (owner, ox, oy, oz, d, wid, dmg, visualOnly) {
    const w = G.WEAPONS[wid];
    const m = G.match;
    let mesh;
    if (w.kind === 'rocket') {
      mesh = new THREE.Group();
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.7, 8), G.mat(0x666a50)); b.rotation.x = Math.PI / 2; mesh.add(b);
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 6), new THREE.MeshBasicMaterial({ color: 0xffa020 })); fl.position.z = 0.45; mesh.add(fl);
    } else {
      mesh = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 1.6), new THREE.MeshBasicMaterial({ color: 0xfff2b0 }));
    }
    mesh.position.set(ox, oy, oz);
    m.scene.add(mesh);
    m.projectiles.push({ owner, pos: new THREE.Vector3(ox, oy, oz), vel: d.clone().multiplyScalar(w.speed), g: w.gravity || 0, wid, dmg, mesh, life: 6, visualOnly: !!visualOnly, smokeT: 0 });
  };
  function explode(x, y, z, owner, dmg, radius, visualOnly) {
    const m = G.match;
    G.spawnExplosion(x, y, z);
    const L = m.local;
    G.audio.boom(L ? Math.max(0, 1 - L.mesh.position.distanceTo(tmpV.set(x, y, z)) / 300) : 1);
    if (visualOnly) return;
    for (const a of m.actors) {
      if (!a.alive || a.state === 'plane') continue;
      const d = a.mesh.position.distanceTo(tmpV.set(x, y - 0.8, z));
      if (d < radius) G.applyDamage(a, dmg * (1 - d / radius * 0.7), owner, false, 'Lanzacohetes Volcán');
    }
    for (const id in m.builds) {
      const b = m.builds[id];
      if (Math.hypot(b.cx - x, b.cy - y, b.cz - z) < radius + 1) G.damageBuild(b, 600, owner);
    }
    for (const c of m.cars) if (c.alive && c.mesh.position.distanceTo(tmpV.set(x, y, z)) < radius) G.damageCar(c, 150, owner);
  }
  G.explode = explode;
  G.updateProjectiles = function (dt) {
    const m = G.match;
    for (let i = m.projectiles.length - 1; i >= 0; i--) {
      const p = m.projectiles[i];
      p.life -= dt;
      p.vel.y -= p.g * dt;
      const sp = p.vel.length();
      const d = tmpV.copy(p.vel).divideScalar(sp);
      const stepL = sp * dt;
      const wh = G.raycast(p.pos.x, p.pos.y, p.pos.z, d.x, d.y, d.z, stepL, false);
      const ah = G.rayActors(p.pos.x, p.pos.y, p.pos.z, d.x, d.y, d.z, wh ? wh.t : stepL, p.owner);
      const w = G.WEAPONS[p.wid];
      let done = false;
      if (ah || wh) {
        const t = ah ? ah.t : wh.t;
        const hx = p.pos.x + d.x * t, hy = p.pos.y + d.y * t, hz = p.pos.z + d.z * t;
        if (w.kind === 'rocket') explode(hx, hy, hz, p.owner, p.dmg, w.splash, p.visualOnly);
        else {
          if (ah && !p.visualOnly) G.applyDamage(ah.actor, p.dmg * (ah.head ? 2 : 1), p.owner, ah.head, w.name);
          else if (wh && !p.visualOnly) {
            if (wh.kind === 'box' && wh.box.build) G.damageBuild(wh.box.build, p.dmg, p.owner);
            if (wh.kind === 'ramp' && wh.ramp.build) G.damageBuild(wh.ramp.build, p.dmg, p.owner);
          }
          if (ah) G.spawnBlood(hx, hy, hz); else G.spawnImpact(hx, hy, hz, wh.kind);
        }
        done = true;
      } else {
        p.pos.addScaledVector(p.vel, dt);
      }
      p.mesh.position.copy(p.pos);
      p.mesh.lookAt(tmpV2.copy(p.pos).sub(p.vel));
      if (w.kind === 'rocket') { p.smokeT -= dt; if (p.smokeT <= 0) { p.smokeT = 0.03; G.spawnSmoke(p.pos.x, p.pos.y, p.pos.z, 0.4); } }
      if (done || p.life <= 0 || p.pos.y < -20) { m.scene.remove(p.mesh); m.projectiles.splice(i, 1); }
    }
  };

  // ---------------- Botín ----------------
  G.randomLoot = function (rng, chest) {
    const r = rng();
    const rar = () => { const x = rng() + (chest ? 0.25 : 0); return x > 1.1 ? 'legendario' : x > 0.85 ? 'epico' : x > 0.55 ? 'raro' : 'comun'; };
    if (r < 0.5 || chest) {
      const id = rng.pick(G.WEAPON_LOOT);
      return { type: 'weapon', id, rarity: rar(), ammo: G.WEAPONS[id].mag };
    }
    if (r < 0.75) { const id = rng.pick(['venda', 'venda', 'botiquin', 'escudito', 'escudito', 'escudo']); return { type: 'item', id, count: id === 'venda' ? 5 : id === 'escudito' ? 3 : 1, rarity: id === 'botiquin' || id === 'escudo' ? 'epico' : 'raro' }; }
    if (r < 0.92) { const k = rng.pick(['ligera', 'pesada', 'cartuchos', 'cohetes']); return { type: 'ammo', id: k, count: { ligera: 60, pesada: 30, cartuchos: 12, cohetes: 3 }[k] }; }
    return { type: 'mats', count: 50 };
  };
  G.spawnLoot = function (item, x, y, z, lid) {
    const m = G.match;
    if (m.lootById[lid]) return;
    const mesh = G.makeLootMesh(item);
    mesh.position.set(x, y, z);
    m.scene.add(mesh);
    const l = { lid, item, pos: new THREE.Vector3(x, y, z), mesh, t: Math.random() * 6 };
    m.loot.push(l); m.lootById[lid] = l;
    return l;
  };
  G.removeLoot = function (lid) {
    const m = G.match, l = m.lootById[lid];
    if (!l) return;
    m.scene.remove(l.mesh);
    delete m.lootById[lid];
    const i = m.loot.indexOf(l); if (i >= 0) m.loot.splice(i, 1);
  };
  G.openChest = function (c, byActor, fromNet) {
    const m = G.match;
    if (c.opened) return;
    c.opened = true;
    c.mesh.userData.lid.rotation.x = -1.9;
    c.mesh.userData.glow.visible = false;
    const rng = G.makeRng(m.seed * 31 + c.cid * 7919);
    const items = [G.randomLoot(rng, true), G.randomLoot(rng, false)];
    const w = items[0];
    items.push({ type: 'ammo', id: G.ammoKind(w.id), count: { ligera: 40, pesada: 24, cartuchos: 10, cohetes: 2 }[G.ammoKind(w.id)] });
    items.push({ type: 'mats', count: 30 });
    items.forEach((it, i) => {
      const a = c.yaw + (i - 1.5) * 0.6;
      const x = c.pos.x - Math.sin(a) * 1.4, z = c.pos.z - Math.cos(a) * 1.4;
      G.spawnLoot(it, x, G.surfaceH(x, z, c.pos.y + 0.5, 1) + 0.05, z, 'c' + c.cid + '_' + i);
    });
    if (byActor && byActor.isLocal) { G.audio.pick(); G.audio.coin(); }
    if (m.mp && !fromNet) G.net.send({ t: 'chest', cid: c.cid });
  };
  // intenta recoger: devuelve true si lo cogió
  G.pickup = function (a, l, force) {
    const it = l.item;
    if (it.type === 'ammo') { a.ammo[it.id] = Math.min(999, a.ammo[it.id] + it.count); }
    else if (it.type === 'mats') { a.mats = Math.min(999, a.mats + it.count); }
    else if (it.type === 'item') {
      const same = a.inv.find((x) => x && x.type === 'item' && x.id === it.id && x.count < G.ITEMS[it.id].stack);
      if (same) { same.count = Math.min(G.ITEMS[it.id].stack, same.count + it.count); }
      else {
        const free = a.inv.indexOf(null);
        if (free >= 0) a.inv[free] = { type: 'item', id: it.id, count: it.count, rarity: it.rarity };
        else if (force && a.slot > 0) { dropItem(a, a.slot - 1); a.inv[a.slot - 1] = { type: 'item', id: it.id, count: it.count, rarity: it.rarity }; }
        else return false;
      }
    } else if (it.type === 'weapon') {
      const free = a.inv.indexOf(null);
      const nw = { type: 'weapon', id: it.id, rarity: it.rarity, ammo: it.ammo };
      if (free >= 0) { a.inv[free] = nw; if (a.isBot) a.slot = free + 1; }
      else if (force && a.slot > 0) { dropItem(a, a.slot - 1); a.inv[a.slot - 1] = nw; }
      else return false;
      const k = G.ammoKind(it.id);
      if (!it.looted) a.ammo[k] += { ligera: 30, pesada: 20, cartuchos: 8, cohetes: 2 }[k];
    }
    G.removeLoot(l.lid);
    if (G.match.mp) G.net.send({ t: 'take', lid: l.lid });
    if (a.isLocal) { G.audio.pick(); G.ui.toast('Recogido: ' + G.itemName(it), 900); }
    G.cancelActions(a);
    return true;
  };
  function dropItem(a, idx) {
    const it = a.inv[idx]; if (!it) return;
    a.inv[idx] = null;
    const m = G.match;
    const x = a.pos.x + (Math.random() - 0.5) * 2, z = a.pos.z + (Math.random() - 0.5) * 2;
    const lid = 'x' + a.id + '_' + m.dropSeq++;
    const drop = Object.assign({}, it, { looted: true });
    G.spawnLoot(drop, x, G.surfaceH(x, z, a.pos.y + 1, 1.5) + 0.05, z, lid);
    if (m.mp) G.net.send({ t: 'drop', lid, item: drop, x, y: G.surfaceH(x, z, a.pos.y + 1, 1.5) + 0.05, z });
  }
  G.dropItem = dropItem;
  G.itemName = function (it) {
    if (it.type === 'weapon') return G.WEAPONS[it.id].name + ' (' + G.RARITY[it.rarity].name + ')';
    if (it.type === 'item') return G.ITEMS[it.id].name + ' x' + it.count;
    if (it.type === 'ammo') return 'Munición ' + it.id + ' x' + it.count;
    return 'Madera x' + it.count;
  };

  // ---------------- Construcción ----------------
  const BUILD_HP = 150;
  G.placeBuild = function (spec, owner, fromNet) {
    const m = G.match;
    if (m.builds[spec.bid]) return null;
    if (!G.woodMat) {
      const tex = G.canvasTex(128, 128, (g, w, h) => {
        g.fillStyle = '#b8814a'; g.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 32) {
          g.fillStyle = y % 64 ? '#a87240' : '#c08a52'; g.fillRect(0, y, w, 30);
          g.fillStyle = '#6a4320'; g.fillRect(0, y + 30, w, 2);
          for (let k = 0; k < 6; k++) { g.fillStyle = 'rgba(90,55,25,0.25)'; g.fillRect(Math.random() * w, y + 4 + Math.random() * 22, 30 + Math.random() * 50, 1.5); }
          g.fillStyle = '#5a3818'; g.fillRect((y * 37) % w, y, 2, 30);
        }
      });
      G.woodMat = new THREE.MeshLambertMaterial({ map: tex });
    }
    const woodMat = G.woodMat;
    const b = { bid: spec.bid, kind: spec.kind, hp: BUILD_HP, owner: owner ? owner.id : null, spec };
    if (spec.kind === 'wall') {
      const alongX = spec.dir === 0 || spec.dir === 2;
      const x0 = alongX ? spec.x : spec.x - 0.15, x1 = alongX ? spec.x + 4 : spec.x + 0.15;
      const z0 = alongX ? spec.z - 0.15 : spec.z, z1 = alongX ? spec.z + 0.15 : spec.z + 4;
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 4, z1 - z0), woodMat);
      mesh.position.set((x0 + x1) / 2, spec.y + 2, (z0 + z1) / 2);
      b.box = G.addBox({ minX: x0, minY: spec.y, minZ: z0, maxX: x1, maxY: spec.y + 4, maxZ: z1, build: b });
      b.mesh = mesh;
    } else if (spec.kind === 'floor') {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(4, 0.3, 4), woodMat);
      mesh.position.set(spec.x + 2, spec.y - 0.15, spec.z + 2);
      b.box = G.addBox({ minX: spec.x, minY: spec.y - 0.3, minZ: spec.z, maxX: spec.x + 4, maxY: spec.y, maxZ: spec.z + 4, build: b });
      b.mesh = mesh;
    } else {
      const r = { minX: spec.x, maxX: spec.x + 4, minZ: spec.z, maxZ: spec.z + 4, minY: spec.y, dir: spec.dir, build: b };
      b.mesh = G.addRampMesh(r, woodMat, 4);
      m.scene.remove(b.mesh);
      b.ramp = r;
    }
    // vetas de madera: líneas para que se vea construido
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(b.mesh.geometry), new THREE.LineBasicMaterial({ color: 0x6a4320 }));
    b.mesh.add(edges);
    b.mesh.castShadow = true; b.mesh.receiveShadow = true;
    m.scene.add(b.mesh);
    b.cx = b.mesh.position.x; b.cy = b.mesh.position.y; b.cz = b.mesh.position.z;
    b.mesh.scale.set(0.01, 0.01, 0.01); b.grow = 0;
    m.builds[spec.bid] = b;
    if (m.mp && !fromNet) G.net.send({ t: 'build', spec });
    return b;
  };
  G.damageBuild = function (b, dmg, by) {
    if (!b || b.dead) return;
    b.hp -= dmg;
    if (b.mesh && b.mesh.material) { /* parpadeo */ b.flash = 0.1; }
    if (b.hp <= 0) G.removeBuild(b.bid);
  };
  G.removeBuild = function (bid, fromNet) {
    const m = G.match, b = m.builds[bid];
    if (!b || b.dead) return;
    b.dead = true;
    if (b.box) G.removeBox(b.box);
    if (b.ramp) { const i = G.ramps.indexOf(b.ramp); if (i >= 0) G.ramps.splice(i, 1); }
    m.scene.remove(b.mesh);
    for (let i = 0; i < 6; i++) G.spawnDebris(b.cx, b.cy, b.cz, 0xb07a45);
    delete m.builds[bid];
    if (m.mp && !fromNet) G.net.send({ t: 'unbuild', bid });
  };
  // calcula dónde iría una pieza según posición y mirada
  G.buildSpecFor = function (a, kind) {
    const fx = -Math.sin(a.yaw), fz = -Math.cos(a.yaw);
    let dir;
    if (Math.abs(fx) > Math.abs(fz)) dir = fx > 0 ? 3 : 1; else dir = fz > 0 ? 0 : 2;
    const ix = Math.floor(a.pos.x / 4), iz = Math.floor(a.pos.z / 4);
    let y = Math.round(a.pos.y * 4) / 4;
    const step = [[0, 1], [-1, 0], [0, -1], [1, 0]][dir];
    // la celda hacia la que miras (un punto 2,2 m por delante)
    let cx = Math.floor((a.pos.x + step[0] * 2.2) / 4), cz = Math.floor((a.pos.z + step[1] * 2.2) / 4);
    if (kind === 'ramp') {
      // sobre una rampa: encadenar
      for (const r of G.ramps) {
        if (!r.build || r.dir !== dir) continue;
        if (G.rampSurface(r, a.pos.x, a.pos.z) !== null && Math.abs(G.rampSurface(r, a.pos.x, a.pos.z) - a.pos.y) < 0.6) {
          cx = Math.floor(r.minX / 4) + step[0]; cz = Math.floor(r.minZ / 4) + step[1]; y = r.maxY; break;
        }
      }
      return { kind, dir, x: cx * 4, y, z: cz * 4 };
    }
    if (kind === 'floor') return { kind, dir, x: cx * 4, y, z: cz * 4 };
    // muro en el borde de la celda actual
    let wx = ix * 4, wz = iz * 4;
    if (dir === 0) wz = (iz + 1) * 4; else if (dir === 3) wx = (ix + 1) * 4;
    return { kind, dir, x: wx, y: y - 0.05, z: wz };
  };
  G.buildExists = function (spec) {
    for (const id in G.match.builds) {
      const s = G.match.builds[id].spec;
      if (s.kind === spec.kind && Math.abs(s.x - spec.x) < 0.1 && Math.abs(s.z - spec.z) < 0.1 && Math.abs(s.y - spec.y) < 1.5 && (spec.kind !== 'wall' || (s.dir % 2) === (spec.dir % 2))) return true;
    }
    return false;
  };
  G.tryBuild = function (a, kind) {
    const m = G.match;
    if (a.mats < 10 || a.state !== 'ground' || a.car) { if (a.isLocal && a.mats < 10) G.ui.toast('Necesitas 10 de madera (golpea árboles con el pico)', 1500); return false; }
    const spec = G.buildSpecFor(a, kind);
    if (G.buildExists(spec)) return false;
    spec.bid = a.id + '_' + (m.buildSeq++);
    a.mats -= 10;
    G.placeBuild(spec, a);
    G.audio.build();
    return true;
  };

  // ---------------- Efectos visuales ----------------
  const fxGeo = { box: null, sphere: null };
  function fxMesh(color, size, opacity) {
    if (!fxGeo.box) { fxGeo.box = new THREE.BoxGeometry(1, 1, 1); fxGeo.sphere = new THREE.SphereGeometry(1, 10, 8); }
    const m = new THREE.Mesh(fxGeo.box, new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity }));
    m.scale.setScalar(size);
    return m;
  }
  G.spawnTracer = function (x0, y0, z0, x1, y1, z1) {
    const m = G.match;
    const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x0, y0, z0), new THREE.Vector3(x1, y1, z1)]);
    const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xfff0a0, transparent: true, opacity: 0.9 }));
    m.scene.add(line);
    m.fx.push({ kind: 'fade', obj: line, life: 0.08, max: 0.08, dispose: true });
  };
  G.spawnImpact = function (x, y, z, kind) {
    const m = G.match;
    const col = kind === 'water' ? 0xddeeff : kind === 'ground' ? 0x8a7a5a : 0xcccccc;
    for (let i = 0; i < 4; i++) {
      const p = fxMesh(col, 0.12, 1); p.position.set(x, y, z); m.scene.add(p);
      m.fx.push({ kind: 'particle', obj: p, vel: new THREE.Vector3((Math.random() - 0.5) * 4, Math.random() * 4, (Math.random() - 0.5) * 4), life: 0.4, max: 0.4 });
    }
  };
  G.spawnBlood = function (x, y, z) {
    const m = G.match;
    for (let i = 0; i < 5; i++) {
      const p = fxMesh(0x60d0ff, 0.1, 1); p.position.set(x, y, z); m.scene.add(p);
      m.fx.push({ kind: 'particle', obj: p, vel: new THREE.Vector3((Math.random() - 0.5) * 5, Math.random() * 4, (Math.random() - 0.5) * 5), life: 0.35, max: 0.35 });
    }
  };
  G.spawnDebris = function (x, y, z, color) {
    const m = G.match;
    const p = fxMesh(color, 0.4 + Math.random() * 0.4, 1); p.position.set(x + (Math.random() - 0.5) * 3, y + (Math.random() - 0.5) * 3, z + (Math.random() - 0.5) * 3); m.scene.add(p);
    m.fx.push({ kind: 'particle', obj: p, vel: new THREE.Vector3((Math.random() - 0.5) * 6, Math.random() * 6, (Math.random() - 0.5) * 6), life: 0.8, max: 0.8, grav: true });
  };
  G.spawnSmoke = function (x, y, z, s) {
    const m = G.match;
    const p = new THREE.Mesh(fxGeo.sphere || new THREE.SphereGeometry(1, 8, 6), new THREE.MeshBasicMaterial({ color: 0xaaaaaa, transparent: true, opacity: 0.5, depthWrite: false }));
    if (!fxGeo.sphere) { fxGeo.box = new THREE.BoxGeometry(1, 1, 1); fxGeo.sphere = p.geometry; }
    p.scale.setScalar(s); p.position.set(x, y, z); m.scene.add(p);
    m.fx.push({ kind: 'smoke', obj: p, life: 1.2, max: 1.2, s });
  };
  G.spawnExplosion = function (x, y, z) {
    const m = G.match;
    if (!fxGeo.sphere) { fxGeo.box = new THREE.BoxGeometry(1, 1, 1); fxGeo.sphere = new THREE.SphereGeometry(1, 10, 8); }
    const ball = new THREE.Mesh(fxGeo.sphere, new THREE.MeshBasicMaterial({ color: 0xffa030, transparent: true, opacity: 1, depthWrite: false }));
    ball.position.set(x, y, z); m.scene.add(ball);
    m.fx.push({ kind: 'boom', obj: ball, life: 0.6, max: 0.6 });
    for (let i = 0; i < 8; i++) G.spawnSmoke(x + (Math.random() - 0.5) * 3, y + Math.random() * 2, z + (Math.random() - 0.5) * 3, 1.2 + Math.random());
    for (let i = 0; i < 6; i++) G.spawnDebris(x, y, z, 0x333333);
    if (m.local && m.local.mesh.position.distanceTo(ball.position) < 40) G.ui.shake(0.6);
  };
  G.spawnDeathFx = function (p) {
    const m = G.match;
    for (let i = 0; i < 14; i++) {
      const q = fxMesh(i % 2 ? 0x7fe8ff : 0xffffff, 0.15, 1); q.position.set(p.x, p.y + 1, p.z); m.scene.add(q);
      m.fx.push({ kind: 'particle', obj: q, vel: new THREE.Vector3((Math.random() - 0.5) * 3, 2 + Math.random() * 5, (Math.random() - 0.5) * 3), life: 1.2, max: 1.2 });
    }
  };
  G.muzzleFlash = function (a) {
    const m = G.match;
    if (!a.mesh.visible) return;
    const f = fxMesh(0xffe070, 0.25, 1);
    const fx = -Math.sin(a.yaw), fz = -Math.cos(a.yaw);
    f.position.set(a.mesh.position.x + fx * 1.0 + Math.cos(a.yaw) * 0.2, a.mesh.position.y + 1.4, a.mesh.position.z + fz * 1.0 - Math.sin(a.yaw) * 0.2);
    m.scene.add(f);
    m.fx.push({ kind: 'fade', obj: f, life: 0.05, max: 0.05 });
  };
  G.updateFx = function (dt) {
    const m = G.match;
    for (let i = m.fx.length - 1; i >= 0; i--) {
      const f = m.fx[i];
      f.life -= dt;
      const k = Math.max(0, f.life / (f.max || 1));
      if (f.kind === 'particle') { if (f.grav || true) f.vel.y -= 12 * dt; f.obj.position.addScaledVector(f.vel, dt); f.obj.material.opacity = k; f.obj.material.transparent = true; }
      else if (f.kind === 'fade') { f.obj.material.opacity = k; }
      else if (f.kind === 'smoke') { f.obj.scale.setScalar(f.s * (1 + (1 - k) * 2)); f.obj.position.y += dt * 1.5; f.obj.material.opacity = 0.45 * k; }
      else if (f.kind === 'boom') { f.obj.scale.setScalar(1 + (1 - k) * 7); f.obj.material.opacity = k; f.obj.material.color.setHSL(0.08 * k, 1, 0.5 + 0.2 * k); }
      else if (f.kind === 'shake') {
        const t = f.t; if (!t.dead) { const mt = t.mtx.clone(); const s = Math.sin(f.life * 60) * 0.06; mt.multiply(new THREE.Matrix4().makeRotationZ(s)); G.trunkMesh.setMatrixAt(t.idx, mt); t.fMesh.setMatrixAt(t.fIdx, mt); if (f.life <= 0) { G.trunkMesh.setMatrixAt(t.idx, t.mtx); t.fMesh.setMatrixAt(t.fIdx, t.mtx); } G.trunkMesh.instanceMatrix.needsUpdate = true; t.fMesh.instanceMatrix.needsUpdate = true; }
      }
      if (f.life <= 0) {
        if (f.obj) { m.scene.remove(f.obj); if (f.dispose) { f.obj.geometry.dispose(); f.obj.material.dispose(); } else if (f.obj.material && f.obj.material.dispose) f.obj.material.dispose(); }
        m.fx.splice(i, 1);
      }
    }
  };

  // ---------------- Actualizar malla del personaje ----------------
  G.syncActorMesh = function (a, dt) {
    if (!a.alive) { a.mesh.visible = false; return; }
    // no dibujar personajes muy lejanos (rendimiento)
    const cam = G.camera.position;
    const far = !a.isLocal && Math.abs(a.pos.x - cam.x) + Math.abs(a.pos.z - cam.z) > 260;
    if (far && !a.car) { a.mesh.visible = false; if (a.netTarget) a.pos.copy(a.netTarget); return; }
    if (a.state === 'plane') { a.mesh.visible = false; return; }
    if (a.piloting) { a.mesh.visible = false; return; }
    a.mesh.visible = true;
    G.setCharLOD(a.mesh, !a.isLocal && Math.abs(a.pos.x - cam.x) + Math.abs(a.pos.z - cam.z) > 45);
    if (a.isRemote || (a.isBot && G.match.mp && !G.match.isHost)) {
      // interpolación de red
      if (a.netTarget) {
        const k = Math.min(1, dt * 12);
        a.mesh.position.lerp(a.netTarget, a.netTarget.distanceTo(a.mesh.position) > 15 ? 1 : k);
        a.pos.copy(a.mesh.position);
      }
    } else a.mesh.position.copy(a.pos);
    if (a.car) {
      const c = a.car;
      tmpV.set(-0.4, -0.62, 0.25).applyEuler(c.mesh.rotation);
      a.mesh.position.copy(c.mesh.position).add(tmpV);
      a.mesh.rotation.y = c.yaw; a.mesh.scale.setScalar(0.85);
    }
    else { a.mesh.rotation.y = a.yaw; a.mesh.scale.setScalar(1); }
    refreshGun(a);
    const sp = a.isRemote || (a.isBot && G.match.mp && !G.match.isHost) ? (a.netSpeed || 0) : Math.hypot(a.vel.x, a.vel.z);
    G.animateCharacter(a.mesh, dt, {
      speed: a.car ? 0 : sp, air: !a.grounded && a.state === 'ground', glide: a.state === 'glide', freefall: a.state === 'fall',
      armed: a.slot > 0 && G.curItem(a) && G.curItem(a).type === 'weapon', pitch: a.pitch, swing: a.swing
    });
    a.gliderMesh.visible = a.state === 'glide';
    if (a.car) G.sitPose(a.mesh);
  };
})();

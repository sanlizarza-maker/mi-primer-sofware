/* Isla Rota - coches deportivos con física y avión de pasajeros pilotable */
'use strict';
(function () {
  const G = window.G;
  const tmp = new THREE.Vector3();

  // ===================== COCHES =====================
  G.spawnCar = function (sp, cid) {
    const m = G.match;
    const mesh = G.makeCar(sp.model);
    const spec = G.CAR_MODELS[sp.model];
    const y = G.surfaceH(sp.x, sp.z, 200, 0);
    mesh.position.set(sp.x, y, sp.z); mesh.rotation.y = sp.yaw;
    m.scene.add(mesh);
    const car = { cid, model: sp.model, spec, mesh, yaw: sp.yaw, speed: 0, lat: 0, vy: 0, steer: 0, pitch: 0, roll: 0, hp: 500, alive: true, driver: null, grounded: true, boostT: 0 };
    m.cars.push(car);
    return car;
  };
  G.enterCar = function (a, car) {
    if (car.driver || !car.alive || a.car) return;
    car.driver = a; a.car = car;
    G.cancelActions(a);
    a.vel.set(0, 0, 0);
    if (a.isLocal) { G.audio.tone(120, 0.3, 0.3, 'sawtooth', 240); G.ui.toast(car.spec.name + ': W/S acelerar, A/D girar, Espacio derrape, Shift turbo, E salir', 4000); }
  };
  G.exitCar = function (a, silent) {
    const car = a.car; if (!car) return;
    car.driver = null; a.car = null;
    const lx = Math.cos(car.yaw) * -2.4, lz = -Math.sin(car.yaw) * -2.4;
    a.pos.set(car.mesh.position.x + lx, 0, car.mesh.position.z + lz);
    a.pos.y = G.surfaceH(a.pos.x, a.pos.z, car.mesh.position.y + 2, 2.5) + 0.05;
    a.vel.set(0, 0, 0); a.state = 'ground';
    if (a.isLocal) G.audio.engineSet(false);
  };
  G.damageCar = function (car, dmg, by) {
    if (!car.alive) return;
    car.hp -= dmg;
    if (car.hp <= 0) {
      car.alive = false;
      const p = car.mesh.position;
      if (car.driver) { const d = car.driver; G.exitCar(d, true); G.applyDamage(d, 60, by, false, 'Explosión'); }
      G.explode(p.x, p.y + 1, p.z, by, 60, 6, G.match.mp && by && !by.isLocal);
      car.mesh.traverse((o) => { if (o.material && o.material.color) { o.material = o.material.clone(); o.material.color.setHex(0x222222); } });
    }
  };
  // input: {throttle -1..1, steer -1..1 (positivo = izquierda), handbrake, boost}
  G.updateCar = function (car, dt, inp) {
    const s = car.spec;
    const fx = -Math.sin(car.yaw), fz = -Math.cos(car.yaw);
    const rx = Math.cos(car.yaw), rz = -Math.sin(car.yaw);
    const top = s.top * (inp.boost && car.boostT < 4 ? 1.35 : 1);
    if (inp.boost && Math.abs(car.speed) > 3) car.boostT += dt; else car.boostT = Math.max(0, car.boostT - dt * 0.5);
    if (car.grounded) {
      if (inp.throttle > 0) {
        if (car.speed < -0.5) car.speed += 28 * dt;
        else car.speed += s.accel * inp.throttle * (1 - Math.max(0, car.speed) / top * 0.75) * (inp.boost && car.boostT < 4 ? 1.6 : 1) * (car.shiftT > 0 ? 0.35 : 1) * dt;
      } else if (inp.throttle < 0) {
        if (car.speed > 0.5) car.speed -= 30 * dt;
        else car.speed = Math.max(car.speed - s.accel * 0.6 * dt, -11);
      } else car.speed -= Math.sign(car.speed) * Math.min(Math.abs(car.speed), 3 * dt);
      car.speed -= car.speed * Math.abs(car.speed) * 0.0009 * dt * 60 * 0.016;
      if (inp.handbrake) car.speed -= Math.sign(car.speed) * Math.min(Math.abs(car.speed), 6 * dt);
      car.speed = G.clamp(car.speed, -11, top);
      const maxSteer = G.lerp(0.6, 0.18, G.clamp(Math.abs(car.speed) / s.top, 0, 1));
      car.steer = G.lerp(car.steer, inp.steer * maxSteer, Math.min(1, dt * 6));
      let yawRate = car.speed / (s.base * 2) * Math.tan(car.steer);
      if (inp.handbrake) yawRate *= 1.5;
      // agarre limitado: si la curva pide más aceleración lateral de la que dan los neumáticos,
      // el coche subvira (gira menos) y desliza de lado
      const latA = Math.abs(yawRate * car.speed), maxA = (s.grip || 10) * (car.grounded ? 1 : 0.2);
      if (latA > maxA && !inp.handbrake) {
        const k = maxA / latA;
        car.lat += -yawRate * car.speed * (1 - k) * dt * 0.9;
        yawRate *= 0.55 + 0.45 * k;
      }
      car.yaw += yawRate * dt;
      // derrape: velocidad lateral que se va perdiendo
      car.lat += -yawRate * car.speed * dt * (inp.handbrake ? 0.55 : 0.12);
      car.lat *= Math.exp(-(inp.handbrake ? 1.2 : 7) * dt);
      car.yawRate = yawRate;
      if (Math.abs(car.lat) > 4 && car.driver && car.driver.isLocal && Math.random() < 0.5) G.spawnSmoke(car.mesh.position.x - fx * 1.5, car.mesh.position.y + 0.3, car.mesh.position.z - fz * 1.5, 0.5);
    }
    const p = car.mesh.position;
    const ox = p.x, oz = p.z;
    p.x += (fx * car.speed + rx * car.lat) * dt;
    p.z += (fz * car.speed + rz * car.lat) * dt;
    // colisiones con el mundo
    for (const off of [s.base + 0.9, 0, -(s.base + 0.9)]) {
      const cx = p.x + fx * off, cz = p.z + fz * off, r = 1.0;
      G.queryBoxes(cx - r, cz - r, cx + r, cz + r, (b) => {
        if (b.removed || b.maxY < p.y + 0.6 || b.minY > p.y + 1.4) return;
        if (cx + r <= b.minX || cx - r >= b.maxX || cz + r <= b.minZ || cz - r >= b.maxZ) return;
        if (b.tree && Math.abs(car.speed) > 12) { G.removeTree(b.tree); if (G.match.mp) G.net.send({ t: 'tree', id: b.tree.id }); car.speed *= 0.75; G.audio.noise(0.3, 600, 0.4); return; }
        if (b.build && Math.abs(car.speed) > 8) { G.damageBuild(b.build, 30 * Math.abs(car.speed) / 10, car.driver); car.speed *= 0.6; if (b.removed) return; }
        const pxl = cx + r - b.minX, pxr = b.maxX - (cx - r), pzl = cz + r - b.minZ, pzr = b.maxZ - (cz - r);
        const mn = Math.min(pxl, pxr, pzl, pzr);
        if (mn === pxl) p.x -= pxl; else if (mn === pxr) p.x += pxr; else if (mn === pzl) p.z -= pzl; else p.z += pzr;
        const imp = Math.abs(car.speed);
        if (imp > 9) { G.damageCar(car, (imp - 9) * 5, null); if (car.driver && car.driver.isLocal) { G.ui.shake(Math.min(1, imp / 30)); G.audio.noise(0.4, 500, Math.min(0.7, imp / 40)); } }
        car.speed *= -0.25; car.lat *= 0.5;
      });
    }
    const L = G.HALF - 8; p.x = G.clamp(p.x, -L, L); p.z = G.clamp(p.z, -L, L);
    // suelo bajo las 4 ruedas
    const hs = [];
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const wx = p.x + rx * sx * s.track + fx * -sz * s.base, wz = p.z + rz * sx * s.track + fz * -sz * s.base;
      hs.push(G.surfaceH(wx, wz, p.y + 0.9, 0.2));
    }
    const avg = (hs[0] + hs[1] + hs[2] + hs[3]) / 4;
    const front = (hs[0] + hs[1]) / 2, rear = (hs[2] + hs[3]) / 2, left = (hs[0] + hs[2]) / 2, right = (hs[1] + hs[3]) / 2;
    if (car.grounded) {
      if (avg < p.y - 0.25) { car.grounded = false; }
      else { car.vy = G.clamp((avg - p.y) / Math.max(dt, 0.001), -20, 20); p.y = avg; }
    }
    if (!car.grounded) {
      car.vy -= 24 * dt; p.y += car.vy * dt;
      if (p.y <= avg) {
        if (car.vy < -14) { G.damageCar(car, (-car.vy - 14) * 6, null); if (car.driver && car.driver.isLocal) G.ui.shake(0.5); }
        p.y = avg; car.vy = 0; car.grounded = true;
      }
    }
    // agua
    if (avg < -1) { car.speed *= Math.exp(-2.5 * dt); if (p.y < -0.9) p.y = -0.9; }
    const tp = car.grounded ? Math.atan2(front - rear, s.base * 2) : car.pitch - 0.2 * dt;
    const tr = car.grounded ? Math.atan2(right - left, s.track * 2) : car.roll;
    car.pitch = G.lerp(car.pitch, tp, Math.min(1, dt * 10));
    car.roll = G.lerp(car.roll, tr, Math.min(1, dt * 10));
    car.mesh.rotation.set(0, 0, 0);
    car.mesh.rotation.order = 'YXZ';
    car.mesh.rotation.set(car.pitch, car.yaw, car.roll);
    // atropellos
    if (Math.abs(car.speed) > 7) {
      for (const a of G.match.actors) {
        if (!a.alive || a.car || a === car.driver || a.state !== 'ground' || a.piloting) continue;
        if (Math.hypot(a.pos.x - p.x, a.pos.z - p.z) < 2.2 && Math.abs(a.pos.y - p.y) < 2) {
          G.applyDamage(a, Math.abs(car.speed) * 2.2, car.driver, false, car.spec.name);
          a.vel.x += fx * car.speed * 0.6; a.vel.y = 6; a.vel.z += fz * car.speed * 0.6;
          car.speed *= 0.7;
        }
      }
    }
    updateGearbox(car, dt);
    car.braking = !!inp && ((inp.throttle < 0 && car.speed > 0.5) || inp.handbrake);
    animateCar(car, dt, inp);
  };
  // caja de cambios automática de 6 marchas (para el sonido y el cuentarrevoluciones)
  const RATIOS = [0.2, 0.36, 0.52, 0.68, 0.84, 1.0];
  function updateGearbox(car, dt) {
    const top = car.spec.top, spd = Math.abs(car.speed);
    if (!car.gear) car.gear = 1;
    car.shiftT = Math.max(0, (car.shiftT || 0) - dt);
    if (car.speed < -0.5) { car.gearTxt = 'R'; car.gear = 1; }
    else {
      if (car.gear < 6 && spd > RATIOS[car.gear - 1] * top * 0.97) { car.gear++; car.shiftT = 0.18; }
      else if (car.gear > 1 && spd < RATIOS[car.gear - 2] * top * 0.8) car.gear--;
      car.gearTxt = spd < 0.3 ? 'N' : String(car.gear);
    }
    const hi = RATIOS[car.gear - 1] * top, lo = car.gear > 1 ? RATIOS[car.gear - 2] * top * 0.6 : 0;
    const target = 850 + 6600 * G.clamp((spd - lo) / Math.max(1, hi - lo), 0, 1);
    car.rpm = G.lerp(car.rpm || 850, car.shiftT > 0 ? target * 0.8 : target, Math.min(1, dt * 10));
  }
  G.carRatios = RATIOS;
  function animateCar(car, dt, inp) {
    const u = car.mesh.userData;
    // suspensión: cabeceo al acelerar/frenar, balanceo en curva
    const acc = (car.speed - (car.prevSpeed || 0)) / Math.max(dt, 0.001); car.prevSpeed = car.speed;
    // transferencia de peso: el morro se hunde al frenar y se levanta al acelerar; la carrocería se inclina en curva
    u.body.rotation.x = G.lerp(u.body.rotation.x, G.clamp(acc * 0.005, -0.07, 0.07), Math.min(1, dt * 5));
    u.body.rotation.z = G.lerp(u.body.rotation.z, G.clamp((car.yawRate || 0) * car.speed * 0.007, -0.09, 0.09), Math.min(1, dt * 5));
    if (u.brakeLights) {
      const m = car.braking ? u.tlOn : u.tlOff;
      for (const b of u.brakeLights) if (b.material !== m) b.material = m;
      u.revL.visible = car.speed < -0.5;
    }
    u.body.position.y = 0.04 + Math.sin(performance.now() * 0.03) * 0.004 * Math.min(1, Math.abs(car.speed) / 10);
    for (const w of u.wheels) {
      w.wm.rotation.x -= car.speed / u.spec.wheelR * dt;
      if (w.front) w.piv.rotation.y = car.steer;
    }
    if (inp && inp.boost && car.boostT < 4 && Math.abs(car.speed) > 5 && Math.random() < 0.6) {
      const fx = -Math.sin(car.yaw), fz = -Math.cos(car.yaw), p = car.mesh.position;
      G.spawnSmoke(p.x - fx * 2.6, p.y + 0.4, p.z - fz * 2.6, 0.3);
    }
  }
  G.animateCarRemote = function (car, dt) { animateCar(car, dt, null); };

  // ===================== AVIÓN =====================
  G.spawnAirliner = function () {
    const m = G.match;
    const mesh = G.makeAirliner();
    m.scene.add(mesh);
    const sp = G.planeSpawn;
    const pl = {
      mesh, pos: new THREE.Vector3(sp.x, sp.y + 4.0, sp.z), yaw: sp.yaw, pitch: 0, roll: 0, speed: 0, vs: 0,
      throttle: 0, engines: false, flaps: 0, gear: true, lights: true, autopilot: false, brakes: true,
      onGround: true, pilot: null, crashed: false, altHold: 0, cockpit: false, warn: '', auto: null
    };
    pl.colliders = [
      G.addBox({ minX: sp.x - 14, minY: sp.y + 2, minZ: sp.z - 2, maxX: sp.x + 16, maxY: sp.y + 6, maxZ: sp.z + 2, plane: true })
    ];
    m.airliner = pl;
    placePlaneMesh(pl);
    return pl;
  };
  function placePlaneMesh(pl) {
    pl.mesh.position.copy(pl.pos);
    pl.mesh.rotation.order = 'YXZ';
    pl.mesh.rotation.set(pl.pitch, pl.yaw, pl.roll);
    const u = pl.mesh.userData;
    u.gear.visible = pl.gear;
    const t = performance.now();
    u.strobe.visible = pl.lights && (t % 1200) < 90;
    u.navL.visible = u.navR.visible = pl.lights;
    u.landing.visible = pl.lights;
  }
  G.placePlaneMesh = placePlaneMesh;
  G.enterPlane = function (a) {
    const pl = G.match.airliner;
    if (!pl || pl.pilot || pl.crashed || !pl.onGround || Math.abs(pl.speed) > 3) return;
    pl.pilot = a; a.piloting = true;
    G.cancelActions(a);
    if (pl.colliders) { pl.colliders.forEach((b) => G.removeBox(b)); pl.colliders = null; }
    if (a.isLocal) { G.ui.showCockpit(true); G.ui.toast(G.save.settings.planeExpert ? 'Cabina: enciende MOTORES, sube la potencia (W) y tira hacia atrás a 45 m/s' : 'Pulsa DESPEGAR (T) y el avión despega solo', 5000); }
  };
  G.exitPlane = function (a, silent) {
    const pl = G.match.airliner;
    if (!pl || pl.pilot !== a) return;
    pl.pilot = null; a.piloting = false;
    if (a.isLocal) { G.ui.showCockpit(false); G.audio.engineSet(false); }
    if (silent) return;
    const fx = -Math.sin(pl.yaw), fz = -Math.cos(pl.yaw);
    const rx = Math.cos(pl.yaw), rz = -Math.sin(pl.yaw);
    if (pl.onGround) {
      a.pos.set(pl.pos.x - rx * 5 + fx * 8, 0, pl.pos.z - rz * 5 + fz * 8);
      a.pos.y = G.surfaceH(a.pos.x, a.pos.z, 300, 0) + 0.05;
      a.state = 'ground'; a.vel.set(0, 0, 0);
    } else {
      // salto en paracaídas desde el avión
      a.pos.set(pl.pos.x - rx * 4, pl.pos.y - 4, pl.pos.z - rz * 4);
      a.vel.set(fx * pl.speed * 0.4, -2, fz * pl.speed * 0.4);
      a.state = 'fall'; a.fallT = 0;
      pl.autopilot = true; pl.altHold = pl.pos.y;
      if (a.isLocal) G.ui.toast('¡Saltaste del avión! Pulsa Espacio para abrir el planeador', 2500);
    }
  };
  G.planeCmd = function (cmd) {
    const pl = G.match && G.match.airliner;
    if (!pl || !pl.pilot || !pl.pilot.isLocal) return;
    G.audio.click();
    if (cmd === 'engines') { pl.engines = !pl.engines; if (pl.engines) G.audio.tone(80, 1.5, 0.3, 'sawtooth', 300); }
    else if (cmd === 'flaps') pl.flaps = (pl.flaps + 1) % 3;
    else if (cmd === 'gear') { if (pl.onGround) { G.ui.toast('No puedes subir el tren en tierra', 1500); return; } pl.gear = !pl.gear; }
    else if (cmd === 'lights') pl.lights = !pl.lights;
    else if (cmd === 'autopilot') { if (pl.onGround) { G.ui.toast('El piloto automático solo funciona en el aire', 1500); return; } pl.autopilot = !pl.autopilot; pl.altHold = pl.pos.y; }
    else if (cmd === 'brakes') pl.brakes = !pl.brakes;
    else if (cmd === 'camera') pl.cockpit = !pl.cockpit;
    else if (cmd === 'exit') G.exitPlane(pl.pilot);
  };
  // ===================== MODO FÁCIL: piloto asistido =====================
  // inp: { turn: -1..1 (derecha +), climb: -1..1 (subir +) }
  function groundAhead(pl, dists) {
    const fx = -Math.sin(pl.yaw), fz = -Math.cos(pl.yaw);
    let h = G.WATER_Y;
    for (const d of dists) h = Math.max(h, G.groundH(pl.pos.x + fx * d, pl.pos.z + fz * d));
    return h;
  }
  function headingTo(pl, x, z) { return Math.atan2(-(x - pl.pos.x), -(z - pl.pos.z)); } // yaw que apunta a (x,z)
  function rollFor(pl, wantYaw, maxBank) {
    const err = G.angDiff(pl.yaw, wantYaw); // >0: hay que girar a la izquierda (yaw sube)
    return G.clamp(err * 1.6, -maxBank, maxBank); // alabeo + gira a la izquierda en este modelo
  }
  G.planeAuto = function (mode) {
    const pl = G.match && G.match.airliner;
    if (!pl || !pl.pilot || !pl.pilot.isLocal || pl.crashed) return;
    G.audio.click();
    if (mode === 'takeoff') {
      if (!pl.onGround) { G.ui.toast('Ya estás volando', 1500); return; }
      pl.auto = 'taxi'; pl.engines = true; pl.lights = true; pl.brakes = false; pl.flaps = 1;
      const rw = G.runway;
      pl.rwDir = pl.pos.x > (rw.x0 + rw.x1) / 2 ? -1 : 1; // despega alejándose del extremo más cercano
      pl.rwStart = pl.rwDir > 0 ? rw.x0 + 15 : rw.x1 - 15;
      G.ui.toast('Despegue automático: rodando hasta la pista…', 3000);
    } else if (mode === 'land') {
      if (pl.onGround) { G.ui.toast('Ya estás en tierra', 1500); return; }
      const rw = G.runway;
      // se aproxima siempre desde el este (sobre el mar): por el oeste está la ciudad
      pl.ldDir = -1;
      pl.ldTd = pl.ldDir > 0 ? rw.x0 + 30 : rw.x1 - 30; // punto de toma
      pl.auto = 'approach';
      G.ui.toast('Aterrizaje automático: volando a la pista…', 3000);
    } else if (mode === 'cancel') { pl.auto = null; pl.altHold = pl.pos.y; }
  };
  G.updatePlaneEasy = function (pl, dt, inp) {
    const rw = G.runway;
    const out = { throttle: 0, pitch: 0, roll: 0, yaw: 0 };
    const gh = Math.max(G.groundH(pl.pos.x, pl.pos.z), G.WATER_Y);
    const alt = pl.pos.y - gh - (pl.gear ? 4 : 1.8);
    const vsNow = pl.onGround ? 0 : pl.speed * Math.sin(pl.pitch) + pl.vs;
    pl.autopilot = false;
    // el jugador toma el control si toca los mandos durante una maniobra automática en el aire
    if ((inp.turn || inp.climb) && (pl.auto === 'approach' || pl.auto === 'final' || pl.auto === 'climb')) { pl.auto = null; pl.altHold = pl.pos.y; G.ui.toast('Control manual', 1200); }
    const flyTo = (wantYaw, wantVs, wantSpeed, maxBank) => {
      const wantRoll = rollFor(pl, wantYaw, maxBank);
      out.roll = G.clamp((pl.roll - wantRoll) * 2.2, -1, 1);
      const wantPitch = G.clamp(Math.asin(G.clamp(wantVs / Math.max(pl.speed, 20), -0.6, 0.6)) + 0.03, -0.35, 0.4);
      out.pitch = G.clamp((wantPitch - pl.pitch) * 3 - (vsNow - wantVs) * 0.04, -1, 1);
      pl.throttle = G.clamp(pl.throttle + G.clamp((wantSpeed - pl.speed) * 0.1, -1, 1) * dt * 1.5, 0, 1);
    };
    if (pl.onGround) {
      pl.engines = pl.engines || !!pl.auto;
      const rwYaw = (dir) => (dir > 0 ? -Math.PI / 2 : Math.PI / 2);
      if (pl.auto === 'taxi') {
        // rodar hasta la cabecera; cerca de la pista, incorporarse siguiendo el eje
        const tx = pl.rwStart, tz = rw.z;
        const d = Math.hypot(tx - pl.pos.x, tz - pl.pos.z);
        if (d < 18) pl.taxiAlign = true;
        const want = pl.taxiAlign ? headingTo(pl, pl.pos.x + pl.rwDir * 22, rw.z) : headingTo(pl, tx, tz);
        const err = G.angDiff(pl.yaw, want);
        pl.yaw += G.clamp(err, -0.7 * dt, 0.7 * dt);
        const wantSpd = Math.abs(err) > 0.5 ? 5 : pl.taxiAlign ? 6 : 14;
        pl.throttle = pl.speed < wantSpd ? 0.35 : 0;
        pl.brakes = pl.speed > wantSpd + 2;
        if (pl.taxiAlign && Math.abs(G.angDiff(pl.yaw, rwYaw(pl.rwDir))) < 0.06 && Math.abs(pl.pos.z - rw.z) < 4) { pl.auto = 'roll'; pl.taxiAlign = false; pl.brakes = false; G.ui.toast('¡Motores a tope! Despegando…', 2500); }
      } else if (pl.auto === 'roll') {
        const want = headingTo(pl, pl.pos.x + pl.rwDir * 120, rw.z);
        pl.yaw += G.clamp(G.angDiff(pl.yaw, want), -0.3 * dt, 0.3 * dt);
        pl.throttle = 1; pl.brakes = false; pl.flaps = 1;
        if (pl.speed > 38) out.pitch = 1;
      } else if (pl.auto === 'rollout') {
        pl.throttle = 0; pl.brakes = true; pl.flaps = 2;
        const want = headingTo(pl, pl.pos.x + pl.ldDir * 120, rw.z);
        pl.yaw += G.clamp(G.angDiff(pl.yaw, want), -0.3 * dt, 0.3 * dt);
        if (pl.speed < 0.5) { pl.auto = null; pl.flaps = 0; G.ui.toast('¡Aterrizaje completado! Pulsa E para bajar', 3500); }
      } else {
        // sin maniobra: SUBIR en tierra inicia el despegue automático
        pl.throttle = 0; pl.brakes = true;
        if (inp.climb > 0) G.planeAuto('takeoff');
        if (inp.turn) pl.yaw -= inp.turn * 0.4 * dt * (pl.speed < 1 ? 0 : 1);
      }
      return out;
    }
    // ---- en el aire ----
    if (pl.auto === 'roll' || pl.auto === 'taxi') pl.auto = 'climb';
    const terrain = groundAhead(pl, [0, 120, 260, 420]);
    if (pl.auto === 'climb') {
      const want = headingTo(pl, pl.pos.x + pl.rwDir * 300, rw.z);
      flyTo(want, 7, 70, 0.3);
      if (alt > 25 && pl.gear) pl.gear = false;
      if (alt > 60) pl.flaps = 0;
      if (alt > 110) { pl.auto = null; pl.altHold = pl.pos.y; G.ui.toast('¡En el aire! Usa ◀ ▶ para girar y ▲ ▼ para subir o bajar', 4000); }
    } else if (pl.auto === 'approach' || pl.auto === 'final') {
      const dir = pl.ldDir, td = pl.ldTd;
      const along = (pl.pos.x - td) * dir; // negativo antes del punto de toma
      const cross = pl.pos.z - rw.z;
      const rwYaw = dir > 0 ? -Math.PI / 2 : Math.PI / 2;
      // ley de guiado: rumbo de pista + ángulo de intercepción proporcional a la desviación lateral
      const interceptYaw = rwYaw + dir * G.clamp(cross * 0.008, -1.0, 1.0);
      if (pl.auto === 'approach') {
        // ir al lado correcto de la pista, lejos y alto, antes de alinearse
        const fixX = td - dir * 1000;
        const want = along < -700 ? interceptYaw : headingTo(pl, fixX, rw.z + Math.sign(cross || 1) * 250);
        const wantAlt = Math.max(rw.y + 4 + G.clamp(-along, 650, 1100) * 0.07, terrain + 50);
        flyTo(want, G.clamp((wantAlt - pl.pos.y) * 0.25, -9, 8), 60, 0.6);
        if (along < -700 && Math.abs(G.angDiff(pl.yaw, rwYaw)) < 1.2) { pl.auto = 'final'; G.ui.toast('Aproximación final: tren abajo, flaps', 2500); }
      } else {
        pl.gear = true; pl.flaps = 2;
        const distTo = Math.max(0, -along);
        const want = distTo > 150 ? interceptYaw : rwYaw + dir * G.clamp(cross * 0.02, -0.25, 0.25);
        const wantAlt = rw.y + 4 + distTo * 0.07;
        let wantVs = G.clamp((wantAlt - pl.pos.y) * 0.4 - pl.speed * 0.07, -10, 3);
        const altRw = pl.pos.y - rw.y - 4; // altura sobre la pista
        if (altRw < 3 && distTo < 300) wantVs = -1.8; // enderezar justo antes de tocar
        flyTo(want, wantVs, altRw < 6 ? 42 : 50, distTo > 400 ? 0.6 : 0.3);
        // abortar si llegamos mal: muy alto, muy desviado o pasada la pista
        if (along > 250 || (along > -150 && (altRw > 35 || Math.abs(cross) > 25))) { pl.auto = 'approach'; G.ui.toast('Mala aproximación: damos otra vuelta', 2500); }
      }
    } else {
      // vuelo manual asistido: girar con alabeo automático, subir/bajar con velocidad vertical
      const turnRate = -inp.turn * 0.55; // rad/s deseados
      const wantYaw = pl.yaw + turnRate * 1.2;
      let wantVs;
      if (inp.climb) { wantVs = inp.climb * 9; pl.altHold = pl.pos.y; }
      else wantVs = G.clamp((pl.altHold - pl.pos.y) * 0.3, -5, 5);
      // protección contra el suelo
      if (pl.pos.y < terrain + 45) { wantVs = Math.max(wantVs, 6); pl.altHold = Math.max(pl.altHold, terrain + 60); pl.warn = 'TERRENO'; }
      if (alt > 30 && pl.gear) pl.gear = false;
      if (alt > 60) pl.flaps = 0;
      flyTo(wantYaw, wantVs, inp.climb > 0 ? 75 : 68, 0.6);
    }
    return out;
  };
  // tras la toma de contacto en modo automático, frenar solo
  G.planeTouchdown = function (pl) { if (pl.auto === 'final' || pl.auto === 'approach') pl.auto = 'rollout'; };
  // inp: {throttle(-1,0,1), pitch, roll, yaw}
  G.updatePlane = function (pl, dt, inp) {
    if (pl.crashed) return;
    const pilotless = !pl.pilot;
    if (pilotless && pl.onGround && pl.speed < 0.1) return;
    if (inp.throttle) pl.throttle = G.clamp(pl.throttle + inp.throttle * dt * 0.45, 0, 1);
    let pIn = inp.pitch || 0, rIn = inp.roll || 0, yIn = inp.yaw || 0;
    if (pl.autopilot && !pl.onGround) {
      const vsTot = pl.speed * Math.sin(pl.pitch) + pl.vs;
      pIn = G.clamp((pl.altHold - pl.pos.y) * 0.015 - vsTot * 0.06 - pl.pitch * 1.5 + 0.04, -0.6, 0.6);
      if (Math.abs(inp.roll || 0) < 0.05) rIn = G.clamp(-pl.roll * 1.8, -0.8, 0.8);
      if (pilotless) { pl.altHold -= dt * 2.5; pl.throttle = 0.6; }
    }
    const eff = G.clamp(pl.speed / 45, 0, 1);
    const thrust = pl.engines ? pl.throttle * 12 : 0;
    let drag = 0.0016 * pl.speed * pl.speed * (1 + pl.flaps * 0.35 + (pl.gear ? 0.25 : 0));
    if (pl.onGround) drag += pl.brakes ? 7 : 0.4;
    pl.speed += (thrust - drag - 9.8 * Math.sin(pl.pitch)) * dt;
    pl.speed = Math.max(0, pl.speed);
    const lift = 0.0040 * pl.speed * pl.speed * (1 + pl.flaps * 0.18) * Math.cos(pl.roll);
    pl.warn = '';
    if (pl.onGround) {
      // en pista
      pl.roll = G.lerp(pl.roll, 0, dt * 5);
      const rot = pl.speed > 34 ? 1 : 0;
      pl.pitch = G.clamp(pl.pitch + pIn * 0.5 * dt * rot - (rot ? 0 : pl.pitch * dt * 3), 0, 0.22);
      pl.yaw += yIn * 0.5 * (1 - eff * 0.75) * dt + rIn * 0.25 * (1 - eff) * dt;
      const gh = groundUnderPlane(pl);
      pl.vs = 0;
      if (lift > 9.8 * Math.cos(pl.pitch) && pl.pitch > 0.03) { pl.onGround = false; pl.vs = 0.5; if (pl.pilot && pl.pilot.isLocal) G.ui.toast('¡Despegue! Sube el tren (G) para ganar velocidad', 3000); }
      else pl.pos.y = gh + (pl.gear ? 4.0 : 1.8);
      if (!pl.gear && pl.speed > 5) { pl.speed -= 15 * dt; if (Math.random() < 0.3) G.spawnSmoke(pl.pos.x, pl.pos.y - 1.5, pl.pos.z, 1); }
    } else {
      pl.pitch += pIn * 0.75 * eff * dt;
      pl.roll -= rIn * 1.4 * eff * dt;
      pl.pitch = G.clamp(pl.pitch, -0.8, 0.55);
      pl.roll = G.clamp(pl.roll, -1.3, 1.3);
      pl.yaw += (Math.sin(pl.roll) * 0.55 * eff + yIn * 0.18 * eff) * dt;
      pl.vs += (lift - 9.8 * Math.cos(pl.pitch)) * dt;
      pl.vs *= Math.exp(-1.2 * dt);
      pl.vs = G.clamp(pl.vs, -30, 8);
      if (pl.speed < 34) pl.warn = 'PÉRDIDA';
      if (pl.speed < 34) pl.pitch -= (34 - pl.speed) * 0.01 * dt;
    }
    const cp = Math.cos(pl.pitch);
    const fx = -Math.sin(pl.yaw) * cp, fy = Math.sin(pl.pitch), fz = -Math.cos(pl.yaw) * cp;
    pl.pos.x += fx * pl.speed * dt; pl.pos.z += fz * pl.speed * dt;
    if (!pl.onGround) pl.pos.y += (fy * pl.speed + pl.vs) * dt;
    const LIM = 1400;
    if (Math.abs(pl.pos.x) > LIM || Math.abs(pl.pos.z) > LIM) { pl.yaw += Math.PI * dt * 0.3; }
    if (pl.pos.y > 320) { pl.pos.y = 320; pl.pitch = Math.min(pl.pitch, 0); pl.vs = Math.min(pl.vs, 0); }
    // aterrizaje o choque
    if (!pl.onGround) {
      const gh = groundUnderPlane(pl);
      const alt = pl.pos.y - gh;
      if (alt < 60 && !pl.gear) pl.warn = 'TREN ARRIBA';
      if (alt < 4.0 || (!pl.gear && alt < 1.8)) {
        const vsTot = fy * pl.speed + pl.vs;
        if (pl.gear && vsTot > -7.5 && Math.abs(pl.roll) < 0.3 && pl.pitch > -0.12 && gh > 0.5) {
          pl.onGround = true; pl.pos.y = gh + 4.0; pl.vs = 0; G.planeTouchdown(pl);
          if (pl.pilot && pl.pilot.isLocal) { G.ui.toast('¡Aterrizaje perfecto! Usa FRENOS para parar', 3000); G.ui.shake(0.3); }
        } else crash(pl);
      }
      // choque con edificios
      for (const off of [16, 0, -10]) {
        const x = pl.pos.x + fx * off, y = pl.pos.y + fy * off, z = pl.pos.z + fz * off;
        let hit = false;
        G.queryBoxes(x - 2, z - 2, x + 2, z + 2, (b) => { if (!b.plane && x > b.minX - 2 && x < b.maxX + 2 && z > b.minZ - 2 && z < b.maxZ + 2 && y > b.minY - 2 && y < b.maxY + 2) hit = true; });
        if (hit) { crash(pl); break; }
      }
    }
    placePlaneMesh(pl);
    if (pl.pilot && pl.pilot.isLocal) G.audio.engineSet(pl.engines, 40 + pl.throttle * 70 + pl.speed * 0.4, pl.engines ? 0.12 + pl.throttle * 0.12 : 0, 'plane');
  };
  function groundUnderPlane(pl) {
    return Math.max(G.surfaceH(pl.pos.x, pl.pos.z, pl.pos.y - 3.5, 0.6), G.WATER_Y);
  }
  function crash(pl) {
    if (pl.crashed) return;
    pl.crashed = true;
    const p = pl.pos;
    const pilot = pl.pilot;
    const localAuth = !G.match.mp || (pilot ? pilot.isLocal : G.match.isHost);
    G.explode(p.x, p.y, p.z, pilot, 120, 16, !localAuth);
    for (let i = 0; i < 4; i++) G.spawnExplosion(p.x + (Math.random() - 0.5) * 20, p.y + Math.random() * 4, p.z + (Math.random() - 0.5) * 20);
    pl.mesh.visible = false;
    if (pilot) {
      pl.pilot = null; pilot.piloting = false;
      if (pilot.isLocal) { G.ui.showCockpit(false); G.audio.engineSet(false); }
      pilot.pos.copy(p);
      if (localAuth) G.applyDamage(pilot, 999, null, false, 'Accidente aéreo');
    }
    if (G.match.mp && localAuth) G.net.send({ t: 'crash', x: p.x, y: p.y, z: p.z });
  }
  G.crashPlaneRemote = function (x, y, z) {
    const pl = G.match.airliner; if (!pl || pl.crashed) return;
    pl.pos.set(x, y, z); pl.pilot = null; crash(pl);
  };

  // ===================== AVIÓN DE SALTO (sobrevuela la isla al empezar) =====================
  G.spawnDropPlane = function (rng) {
    const m = G.match;
    const ang = rng() * Math.PI * 2;
    const off = rng.range(-150, 150);
    const dir = new THREE.Vector3(Math.cos(ang), 0, Math.sin(ang));
    const perp = new THREE.Vector3(-dir.z, 0, dir.x);
    const start = dir.clone().multiplyScalar(-750).addScaledVector(perp, off);
    const end = dir.clone().multiplyScalar(750).addScaledVector(perp, off);
    const mesh = G.makeAirliner();
    mesh.userData.gear.visible = false;
    m.scene.add(mesh);
    const dp = { mesh, start, end, dir, speed: 48, t: 0, len: 1500, y: 175 };
    dp.yaw = Math.atan2(-dir.x, -dir.z);
    mesh.position.set(start.x, dp.y, start.z);
    mesh.rotation.set(0, dp.yaw, 0);
    m.dropPlane = dp;
    return dp;
  };
  G.updateDropPlane = function (dt) {
    const dp = G.match.dropPlane; if (!dp) return;
    dp.t += dt;
    const d = Math.min(dp.t * dp.speed, dp.len + 600);
    dp.mesh.position.set(dp.start.x + dp.dir.x * d, dp.y, dp.start.z + dp.dir.z * d);
    dp.mesh.rotation.set(0, dp.yaw, Math.sin(dp.t * 0.5) * 0.03);
    dp.progress = d / dp.len;
    const u = dp.mesh.userData; u.strobe.visible = (performance.now() % 1000) < 80;
    if (d > dp.len + 590) { dp.mesh.visible = false; }
  };
})();

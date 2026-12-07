/* Isla Rota - bucle principal, controles, cámara, tormenta y flujo de la partida */
'use strict';
(function () {
  const G = window.G;
  let renderer, camera, clock, lobbyScene, lobbyCam, lobbyChar = null, lobbySkin = '';
  const input = { keys: {}, mdx: 0, mdy: 0, lmb: false, rmb: false, lmbPrev: false, pressed: {}, touch: { mx: 0, mz: 0, fire: false, aim: false, jump: false } };
  G.input = input;
  G.build = { mode: null, ghost: null };
  const V3 = THREE.Vector3;
  const tmp = new V3(), tmp2 = new V3();

  // ---------------- Arranque ----------------
  G.init = function () {
    G.save = G.loadSave();
    const canvas = document.getElementById('game');
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: G.save.settings.quality !== 'baja', powerPreference: 'high-performance' });
    } catch (e) {
      document.getElementById('fatal').style.display = 'flex';
      return;
    }
    applyQuality();
    renderer.outputEncoding = THREE.sRGBEncoding;
    G.gfx.setupRenderer(renderer);
    camera = new THREE.PerspectiveCamera(72, 1, 0.1, 3000);
    camera.rotation.order = 'YXZ';
    G.camera = camera; G.renderer = renderer;
    clock = new THREE.Clock();
    buildLobbyScene();
    window.addEventListener('resize', resize); resize();
    bindInput(canvas);
    G.ui.init();
    requestAnimationFrame(loop);
  };
  function applyQuality() {
    const q = G.save.settings.quality;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, q === 'alta' ? 2 : q === 'media' ? 1.25 : 0.8));
    renderer.shadowMap.enabled = q !== 'baja';
    renderer.shadowMap.type = q === 'alta' ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
    G.gfx.setupPost(renderer, q);
  }
  G.applyQuality = function () { applyQuality(); resize(); if (G.match && G.match.sun) G.match.sun.castShadow = G.save.settings.quality !== 'baja'; };
  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    if (lobbyCam) { lobbyCam.aspect = w / h; lobbyCam.updateProjectionMatrix(); }
  }

  // ---------------- Escena del lobby (vista previa del personaje) ----------------
  function buildLobbyScene() {
    lobbyScene = new THREE.Scene();
    lobbyScene.background = new THREE.Color(0x14233a);
    lobbyScene.fog = new THREE.Fog(0x14233a, 12, 40);
    lobbyCam = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    lobbyCam.position.set(0, 1.45, 4.0); lobbyCam.lookAt(0, 1.05, 0);
    lobbyScene.add(new THREE.HemisphereLight(0xbfdcff, 0x302020, 0.9));
    const key = new THREE.DirectionalLight(0xffe2b8, 1.0); key.position.set(3, 5, 4); lobbyScene.add(key);
    const rim = new THREE.DirectionalLight(0x4fc3ff, 0.8); rim.position.set(-4, 3, -3); lobbyScene.add(rim);
    const plat = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.6, 0.3, 32), new THREE.MeshPhongMaterial({ color: 0x24324a, shininess: 60 }));
    plat.position.y = -0.15; lobbyScene.add(plat);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.04, 8, 48), new THREE.MeshBasicMaterial({ color: 0xffb52e }));
    ring.rotation.x = Math.PI / 2; ring.position.y = 0.02; lobbyScene.add(ring);
    // islas flotantes rotas al fondo
    const rockM = new THREE.MeshPhongMaterial({ color: 0x5b6b4a, flatShading: true, shininess: 5 });
    for (let i = 0; i < 9; i++) {
      const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.6 + Math.random() * 1.4, 0), rockM);
      const a = (i / 9) * Math.PI * 2;
      r.position.set(Math.cos(a) * (8 + Math.random() * 6), 0.5 + Math.random() * 4, -6 - Math.random() * 10);
      r.userData.f = Math.random() * 6; lobbyScene.add(r);
    }
  }
  G.setLobbySkin = function (id) { lobbySkin = id; };
  function renderLobby(dt) {
    const want = lobbySkin || G.save.skin;
    if (!lobbyChar || lobbyChar.userData.skin !== want) {
      if (lobbyChar) lobbyScene.remove(lobbyChar);
      lobbyChar = G.makeCharacter(want);
      const kit = G.KITS.find((k) => k.id === G.save.kit);
      if (kit && kit.weapon) lobbyChar.userData.gun.add(G.makeWeapon(kit.weapon, kit.wr, G.save.wrap));
      else lobbyChar.userData.hand.add(G.makePickInHand());
      lobbyScene.add(lobbyChar);
    }
    const t = performance.now() / 1000;
    lobbyChar.rotation.y = Math.sin(t * 0.5) * 0.6 + Math.PI;
    G.animateCharacter(lobbyChar, dt, { speed: 0, armed: !!(G.KITS.find((k) => k.id === G.save.kit) || {}).weapon, pitch: 0, swing: 0 });
    lobbyChar.userData.body.position.y = Math.sin(t * 2) * 0.02;
    lobbyScene.children.forEach((o) => { if (o.userData.f !== undefined) { o.position.y += Math.sin(t + o.userData.f) * 0.002; o.rotation.y += dt * 0.1; } });
    renderer.render(lobbyScene, lobbyCam);
  }

  // ---------------- Entrada ----------------
  function bindInput(canvas) {
    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) return;
      const k = e.code;
      if (!input.keys[k]) input.pressed[k] = true;
      input.keys[k] = true;
      if (G.match && ['Space', 'Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(k)) e.preventDefault();
    });
    window.addEventListener('keyup', (e) => { input.keys[e.code] = false; });
    window.addEventListener('blur', () => { input.keys = {}; input.lmb = input.rmb = false; });
    canvas.addEventListener('mousedown', (e) => {
      G.audio.init();
      if (!G.match) return;
      if (!G.locked() && !G.match.paused && !(G.match.local && G.match.local.piloting)) G.lockPointer();
      if (e.button === 0) input.lmb = true;
      if (e.button === 2) input.rmb = true;
    });
    window.addEventListener('mouseup', (e) => { if (e.button === 0) input.lmb = false; if (e.button === 2) input.rmb = false; });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('mousemove', (e) => {
      if (!G.match) return;
      if (G.locked() || (G.noLock && !G.match.paused && !G.isTouch)) { input.mdx += e.movementX || 0; input.mdy += e.movementY || 0; }
    });
    window.addEventListener('wheel', (e) => {
      if (!G.match || !G.match.local) return;
      const a = G.match.local;
      if (a.piloting || a.car) return;
      const s = (a.slot + (e.deltaY > 0 ? 1 : -1) + 6) % 6;
      G.selectSlot(a, s);
    }, { passive: true });
    document.addEventListener('pointerlockchange', () => {
      if (!G.match || G.match.phase === 'over' && !G.match.local.alive) return;
      if (!G.locked() && !G.match.local.piloting && !G.ui.mapOpen && !G.isTouch && !G.noLock) G.ui.pause(true);
    });
    document.addEventListener('pointerlockerror', () => { G.noLock = true; });
  }
  G.locked = () => document.pointerLockElement === document.getElementById('game');
  G.lockPointer = function () {
    if (G.isTouch || G.noLock) return;
    try {
      const c = document.getElementById('game');
      const p = c.requestPointerLock && c.requestPointerLock();
      if (p && p.catch) p.catch(() => { G.noLock = true; });
    } catch (e) { G.noLock = true; }
  };
  const key = (c) => !!input.keys[c];
  const pressed = (c) => { const v = !!input.pressed[c]; return v; };

  // ---------------- Partida ----------------
  G.startMatch = function (opts) {
    G.audio.init();
    if (G.match) disposeMatch();
    const seed = opts.seed >>> 0;
    const scene = new THREE.Scene();
    G.gfx.reset();
    scene.background = new THREE.Color(G.gfx.HORIZON);
    scene.fog = new THREE.Fog(G.gfx.HORIZON, 220, 1350);
    const hemi = new THREE.HemisphereLight(0xcfe4ff, 0x6b6248, 0.66); scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xffe4bf, 1.85);
    sun.position.copy(G.gfx.SUN_DIR).multiplyScalar(250);
    sun.castShadow = G.save.settings.quality !== 'baja';
    const sz = G.save.settings.quality === 'alta' ? 2048 : 1024;
    sun.shadow.mapSize.set(sz, sz);
    sun.shadow.camera.left = -70; sun.shadow.camera.right = 70; sun.shadow.camera.top = 70; sun.shadow.camera.bottom = -70;
    sun.shadow.camera.near = 10; sun.shadow.camera.far = 500; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
    scene.add(sun); scene.add(sun.target);
    const skyM = G.gfx.makeSky(scene);
    G.gfx.makeEnv(renderer, scene);
    const m = G.match = {
      seed, scene, sun, skyM, mp: !!opts.mp, isHost: !!opts.isHost, difficulty: opts.difficulty || 'normal',
      actors: [], byId: {}, loot: [], lootById: {}, chests: [], builds: {}, projectiles: [], fx: [], cars: [],
      time: 0, phase: 'plane', dropSeq: 0, buildSeq: 0, netT: 0, botNetT: 0, local: null, paused: false, ended: false, total: 0, stormTick: 0
    };
    // nubes
    const cloudM = new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x8a96a8, transparent: true, opacity: 0.93, depthWrite: false });
    const cloudGeo = new THREE.IcosahedronGeometry(1, 2);
    const clouds = G.match.clouds = [];
    const crng = G.makeRng(seed + 99);
    for (let i = 0; i < 26; i++) {
      const g = new THREE.Group();
      const n = 7 + Math.floor(crng() * 6), len = crng.range(40, 90);
      for (let k = 0; k < n; k++) {
        const t = k / (n - 1) - 0.5, r = crng.range(10, 20) * (1 - Math.abs(t) * 0.9);
        const s = new THREE.Mesh(cloudGeo, cloudM);
        s.scale.set(r * 1.25, r * 0.62, r);
        s.position.set(t * len + crng.range(-5, 5), r * 0.25 + crng.range(-2, 3), crng.range(-10, 10));
        g.add(s);
      }
      g.rotation.y = crng() * 6.28;
      g.position.set(crng.range(-950, 950), crng.range(230, 300), crng.range(-950, 950));
      g.userData.v = crng.range(2, 5);
      scene.add(g); clouds.push(g);
    }
    G.buildWorld(scene, seed);
    G.gfx.setGrassLight(hemi.color, hemi.intensity, sun.color, sun.intensity);
    const rng = G.makeRng(seed + 1);
    G.spawnDropPlane(rng);
    initStorm(G.makeRng(seed + 2));
    // botín
    const lrng = G.makeRng(seed + 3);
    G.lootSpots.forEach((sp, i) => {
      if (sp.chest) {
        const mesh = G.makeChest();
        const yaw = lrng() * Math.PI * 2;
        mesh.position.set(sp.x, sp.y, sp.z); mesh.rotation.y = yaw;
        scene.add(mesh);
        const ch = { cid: m.chests.length, pos: new V3(sp.x, sp.y, sp.z), yaw, mesh, opened: false };
        m.chests.push(ch);
        G.addBox({ minX: sp.x - 0.5, minY: sp.y, minZ: sp.z - 0.5, maxX: sp.x + 0.5, maxY: sp.y + 0.55, maxZ: sp.z + 0.5, noRay: true });
      } else {
        const it = G.randomLoot(lrng, false);
        G.spawnLoot(it, sp.x, sp.y + 0.05, sp.z, 'f' + i);
      }
    });
    G.carSpawns.forEach((sp, i) => G.spawnCar(sp, i));
    G.spawnAirliner();
    // jugadores humanos
    const humans = opts.humans;
    humans.forEach((h) => {
      const a = G.createActor({ id: h.id, name: h.name, skin: h.skin, wrap: h.wrap, glider: h.glider, isLocal: h.id === opts.myId, isRemote: h.id !== opts.myId });
      if (a.isLocal) m.local = a;
    });
    // bots
    const brng = G.makeRng(seed + 4);
    const names = G.BOT_NAMES.slice();
    for (let i = 0; i < opts.bots; i++) {
      const ni = Math.floor(brng() * names.length);
      const nm = names.splice(ni, 1)[0] || ('Bot' + i);
      const sk = brng.pick(G.SKINS).id;
      const a = G.createActor({ id: 'b' + i, name: nm, skin: sk, isBot: true, wrap: brng() < 0.3 ? brng.pick(G.WRAPS).id : 'wrap_none', glider: brng.pick(G.GLIDERS).id });
      G.initBot(a, brng);
    }
    m.total = m.actors.length;
    // kit inicial
    const kit = G.KITS.find((k) => k.id === G.save.kit);
    if (kit && kit.weapon && m.local) {
      m.local.inv[0] = { type: 'weapon', id: kit.weapon, rarity: kit.wr, ammo: G.WEAPONS[kit.weapon].mag };
      m.local.ammo[G.ammoKind(kit.weapon)] += 60;
    }
    G.build.ghost = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0x4fc3ff, transparent: true, opacity: 0.35, depthWrite: false }));
    G.build.ghost.visible = false; scene.add(G.build.ghost);
    G.build.mode = null;
    G.ui.enterMatch();
    G.lockPointer();
  };
  function disposeMatch() {
    const m = G.match;
    G.audio.engineSet(false);
    m.scene.traverse((o) => {
      if (o.geometry && o.geometry.dispose) o.geometry.dispose();
      if (o.material) { const mats = Array.isArray(o.material) ? o.material : [o.material]; mats.forEach((mm) => { if (mm.map) mm.map.dispose(); }); }
    });
    renderer.renderLists.dispose();
    G.match = null;
  }
  G.leaveMatch = function () {
    if (!G.match) return;
    disposeMatch();
    if (document.exitPointerLock && G.locked()) document.exitPointerLock();
    G.ui.exitMatch();
  };

  // ---------------- Tormenta ----------------
  const STORM_PHASES = [
    { wait: 70, shrink: 40, r: 380, dmg: 1 }, { wait: 45, shrink: 35, r: 230, dmg: 2 }, { wait: 40, shrink: 30, r: 130, dmg: 4 },
    { wait: 30, shrink: 25, r: 65, dmg: 6 }, { wait: 25, shrink: 20, r: 25, dmg: 8 }, { wait: 20, shrink: 20, r: 0, dmg: 10 }
  ];
  function initStorm(rng) {
    const sched = [];
    let cx = 0, cz = 0, r = 900, t = 0;
    for (const ph of STORM_PHASES) {
      let nx = cx, nz = cz;
      for (let i = 0; i < 40; i++) {
        const a = rng() * Math.PI * 2, d = rng() * (r - ph.r) * 0.85;
        const x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
        if (G.groundH(x, z) > 2 && Math.hypot(x, z) < 420) { nx = x; nz = z; break; }
      }
      sched.push({ fromC: { x: cx, z: cz }, fromR: r, toC: { x: nx, z: nz }, toR: ph.r, waitEnd: t + ph.wait, shrinkEnd: t + ph.wait + ph.shrink, dmg: ph.dmg });
      t += ph.wait + ph.shrink; cx = nx; cz = nz; r = ph.r;
    }
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 700, 96, 1, true), G.gfx.stormMaterial());
    mesh.position.y = 200; mesh.renderOrder = 2;
    G.match.scene.add(mesh);
    G.match.storm = { sched, mesh, cx: 0, cz: 0, r: 900, dmg: 1, idx: 0, shrinking: false, timeLeft: 0, nextC: null, nextR: 900 };
  }
  function updateStorm(dt) {
    const m = G.match, s = m.storm;
    const t = m.time;
    let ph = s.sched.find((p) => t < p.shrinkEnd) || s.sched[s.sched.length - 1];
    s.idx = s.sched.indexOf(ph);
    if (t < ph.waitEnd) {
      s.cx = ph.fromC.x; s.cz = ph.fromC.z; s.r = ph.fromR; s.shrinking = false; s.timeLeft = ph.waitEnd - t;
    } else {
      const k = G.clamp((t - ph.waitEnd) / (ph.shrinkEnd - ph.waitEnd), 0, 1);
      s.cx = G.lerp(ph.fromC.x, ph.toC.x, k); s.cz = G.lerp(ph.fromC.z, ph.toC.z, k); s.r = G.lerp(ph.fromR, ph.toR, k);
      s.shrinking = k < 1; s.timeLeft = Math.max(0, ph.shrinkEnd - t);
    }
    s.nextC = ph.toC; s.nextR = ph.toR; s.dmg = ph.dmg;
    s.mesh.position.x = s.cx; s.mesh.position.z = s.cz;
    s.mesh.scale.set(Math.max(0.5, s.r), 1, Math.max(0.5, s.r));
    // daño cada segundo a los jugadores que controla esta máquina
    m.stormTick += dt;
    if (m.stormTick >= 1) {
      m.stormTick -= 1;
      for (const a of m.actors) {
        if (!a.alive || a.state === 'plane' || a.state === 'fall') continue;
        const mine = a.isLocal || (a.isBot && (!m.mp || m.isHost));
        if (!mine) continue;
        const p = a.piloting ? m.airliner.pos : a.pos;
        if (Math.hypot(p.x - s.cx, p.z - s.cz) > s.r) {
          a.hp -= s.dmg;
          if (a.isLocal) { G.ui.damageFlash(null); G.audio.tone(200, 0.15, 0.15, 'sine', 120); }
          if (a.hp <= 0) G.killActor(a, null, 'tormenta');
        }
      }
    }
  }

  // ---------------- Victoria / derrota ----------------
  G.checkWin = function () {
    const m = G.match; if (!m || m.phase === 'over') return;
    const alive = m.actors.filter((a) => a.alive);
    if (alive.length <= 1) {
      m.phase = 'over';
      if (alive[0] && alive[0].isLocal) { alive[0].place = 1; G.ui.endScreen(1, alive[0].kills, true); }
      else if (alive[0]) G.ui.toast(alive[0].name + ' ha ganado la partida', 5000);
    }
  };
  G.onLocalDeath = function (killer) {
    const m = G.match, a = m.local;
    m.spectate = killer && killer.alive ? killer : null;
    G.ui.endScreen(a.place, a.kills, false, killer ? killer.name : null);
  };

  // ---------------- Interacción (E) ----------------
  function nearestInteract(a) {
    const m = G.match;
    let best = null, bd = 2.6;
    if (a.state !== 'ground') return null;
    for (const c of m.chests) { if (c.opened) continue; const d = c.pos.distanceTo(tmp.set(a.pos.x, a.pos.y + 0.3, a.pos.z)); if (d < bd) { bd = d; best = { kind: 'chest', obj: c, label: 'Abrir cofre' }; } }
    for (const l of m.loot) { const d = l.pos.distanceTo(tmp.set(a.pos.x, a.pos.y + 0.3, a.pos.z)); if (d < Math.min(bd, 2.2)) { bd = d; best = { kind: 'loot', obj: l, label: 'Coger ' + G.itemName(l.item) }; } }
    for (const c of m.cars) { if (!c.alive || c.driver) continue; const d = c.mesh.position.distanceTo(a.pos); if (d < 3.6 && d < bd + 1.2) { bd = d; best = { kind: 'car', obj: c, label: 'Conducir ' + c.spec.name }; } }
    const pl = m.airliner;
    if (pl && !pl.crashed && !pl.pilot && pl.onGround && pl.speed < 3) {
      const d = Math.hypot(pl.pos.x - a.pos.x, pl.pos.z - a.pos.z);
      if (d < 13 && Math.abs(pl.pos.y - a.pos.y) < 8) best = { kind: 'plane', obj: pl, label: 'Pilotar avión Albatros AR-300' };
    }
    return best;
  }
  G.nearestInteract = nearestInteract;
  function interact(a) {
    if (a.car) { G.exitCar(a); return; }
    if (a.piloting) { G.exitPlane(a); return; }
    const it = nearestInteract(a);
    if (!it) return;
    if (it.kind === 'chest') G.openChest(it.obj, a);
    else if (it.kind === 'loot') G.pickup(a, it.obj, true);
    else if (it.kind === 'car') G.enterCar(a, it.obj);
    else if (it.kind === 'plane') { G.enterPlane(a); if (document.exitPointerLock && G.locked()) document.exitPointerLock(); }
  }

  // ---------------- Control del jugador local ----------------
  function localControl(a, dt) {
    const m = G.match, sens = G.save.settings.sens;
    const t = input.touch;
    const zoom = a.ads ? (G.curWeaponId(a) === 'franco' ? 0.3 : 0.6) : 1;
    if (!a.piloting) {
      a.yaw -= input.mdx * 0.0022 * sens * zoom;
      a.pitch -= input.mdy * 0.0022 * sens * zoom;
      a.pitch = G.clamp(a.pitch, -1.45, 1.45);
    }
    input.mdx = 0; input.mdy = 0;
    if (!a.alive) return;
    if (m.paused) return;
    // slots
    const slotKeys = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6'];
    slotKeys.forEach((k, i) => { if (pressed(k) && !a.car && !a.piloting) G.selectSlot(a, i); });
    if (pressed('KeyM')) G.ui.toggleMap();
    if (pressed('KeyE') || pressed('KeyF') || t.use) { t.use = false; interact(a); }
    if (a.state === 'plane') {
      if (pressed('Space') || t.jump) { t.jump = false; G.jumpFromPlane(a); }
      return;
    }
    let mx = (key('KeyD') ? 1 : 0) - (key('KeyA') ? 1 : 0) + t.mx;
    let mz = (key('KeyW') ? 1 : 0) - (key('KeyS') ? 1 : 0) + t.mz;
    const ml = Math.hypot(mx, mz); if (ml > 1) { mx /= ml; mz /= ml; }
    // coche
    if (a.car) {
      const car = a.car;
      G.updateCar(car, dt, { throttle: mz, steer: -mx, handbrake: key('Space') || t.jump, boost: key('ShiftLeft') || key('ShiftRight') || t.aim });
      a.pos.copy(car.mesh.position);
      G.audio.engineSet(true, 38 + (car.rpm || 850) * 0.024 + (car.boostT > 0 && car.boostT < 4 ? 25 : 0), 0.06 + Math.max(0, mz) * 0.05 + Math.min(0.05, Math.abs(car.speed) / 400), 'car');
      G.ui.carHud(car);
      return;
    }
    // avión
    if (a.piloting) {
      const pl = m.airliner;
      if (!G.save.settings.planeExpert) {
        // MODO FÁCIL: W/↑ subir, S/↓ bajar, A/← y D/→ girar, T despegar, L aterrizar
        const turn = G.clamp((key('KeyD') || key('ArrowRight') ? 1 : 0) - (key('KeyA') || key('ArrowLeft') ? 1 : 0) + (t.ezTurn || 0) + (t.mx || 0), -1, 1);
        const climb = G.clamp((key('KeyW') || key('ArrowUp') ? 1 : 0) - (key('KeyS') || key('ArrowDown') ? 1 : 0) + (t.ezClimb || 0) - (t.mz || 0), -1, 1);
        if (pressed('KeyT')) G.planeAuto('takeoff');
        if (pressed('KeyL')) G.planeAuto('land');
        if (pressed('KeyV')) G.planeCmd('camera');
        const o = G.updatePlaneEasy(pl, dt, { turn, climb });
        G.updatePlane(pl, dt, o);
        if (pl.pilot === a) a.pos.copy(pl.pos);
        return;
      }
      const thr = (key('KeyW') || key('ShiftLeft') ? 1 : 0) - (key('KeyS') || key('ControlLeft') ? 1 : 0);
      const pIn = (key('ArrowDown') ? 1 : 0) - (key('ArrowUp') ? 1 : 0) + (t.mz ? -t.mz : 0);
      const rIn = (key('ArrowRight') ? 1 : 0) - (key('ArrowLeft') ? 1 : 0) + (t.mx || 0);
      const yIn = (key('KeyA') ? 1 : 0) - (key('KeyD') ? 1 : 0);
      if (pressed('KeyG')) G.planeCmd('gear');
      if (pressed('KeyL')) G.planeCmd('lights');
      if (pressed('KeyP')) G.planeCmd('autopilot');
      if (pressed('KeyB') || pressed('Space')) G.planeCmd('brakes');
      if (pressed('KeyI')) G.planeCmd('engines');
      if (pressed('KeyV')) G.planeCmd('camera');
      if (pressed('KeyR')) G.planeCmd('flaps');
      if (pl.autopilot && (pIn || rIn)) pl.autopilot = false;
      G.updatePlane(pl, dt, { throttle: thr + (t.thr || 0), pitch: pIn, roll: rIn, yaw: yIn });
      if (pl.pilot === a) a.pos.copy(pl.pos);
      return;
    }
    const fx = -Math.sin(a.yaw), fz = -Math.cos(a.yaw), rx = Math.cos(a.yaw), rz = -Math.sin(a.yaw);
    const wish = { x: fx * mz + rx * mx, z: fz * mz + rz * mx };
    const jump = key('Space') || t.jump; if (a.state !== 'ground') t.jump = false; else if (t.jump && a.grounded) t.jump = false;
    a.ads = (input.rmb || t.aim) && a.slot > 0 && G.curItem(a) && G.curItem(a).type === 'weapon' && a.state === 'ground';
    G.updateActorPhysics(a, dt, wish, jump, key('ShiftLeft') || key('ShiftRight'));
    G.updateActorTimers(a, dt);
    if (a.state !== 'ground') return;
    // construcción
    if (pressed('KeyQ') || pressed('KeyZ')) G.build.mode = G.build.mode === 'wall' ? null : 'wall';
    if (pressed('KeyX')) G.build.mode = G.build.mode === 'ramp' ? null : 'ramp';
    if (pressed('KeyC')) G.build.mode = G.build.mode === 'floor' ? null : 'floor';
    if (t.build) { t.build = false; G.build.mode = G.build.mode === null ? 'wall' : G.build.mode === 'wall' ? 'ramp' : G.build.mode === 'ramp' ? 'floor' : null; }
    if (pressed('KeyR')) G.startReload(a);
    if (pressed('KeyH')) {
      const hi = a.inv.findIndex((it) => it && it.type === 'item');
      if (hi >= 0) { G.selectSlot(a, hi + 1); G.startHeal(a); }
    }
    const fire = input.lmb || t.fire;
    if (G.build.mode) {
      if (fire && !input.lmbPrev) G.tryBuild(a, G.build.mode);
    } else if (fire) {
      updateCamera(0); camera.updateMatrixWorld(); const dir = new V3(); camera.getWorldDirection(dir);
      const head = tmp.set(a.pos.x, a.pos.y + 1.5, a.pos.z);
      const tStart = Math.max(0, tmp2.copy(head).sub(camera.position).dot(dir));
      const o = tmp2.copy(camera.position).addScaledVector(dir, tStart);
      const held = input.lmbPrev;
      const it = G.curItem(a);
      if (it && it.type === 'item') { if (!held) G.startHeal(a); }
      else G.tryFire(a, o.x, o.y, o.z, dir, held);
    }
    input.lmbPrev = fire;
    // recoger automáticamente
    for (const l of m.loot) {
      if (Math.abs(l.pos.x - a.pos.x) > 1.3 || Math.abs(l.pos.z - a.pos.z) > 1.3 || Math.abs(l.pos.y - a.pos.y) > 1.8) continue;
      const ty = l.item.type;
      if (ty === 'ammo' || ty === 'mats' || ((ty === 'weapon' || ty === 'item') && a.inv.indexOf(null) >= 0 && !l.item.looted)) { G.pickup(a, l, false); break; }
    }
  }
  function updateGhost(a) {
    const g = G.build.ghost;
    if (!g) return;
    if (!G.build.mode || !a.alive || a.state !== 'ground' || a.car || a.piloting) { g.visible = false; return; }
    const s = G.buildSpecFor(a, G.build.mode);
    g.visible = true;
    g.rotation.set(0, 0, 0);
    if (s.kind === 'wall') { const ax = s.dir === 0 || s.dir === 2; g.scale.set(ax ? 4 : 0.3, 4, ax ? 0.3 : 4); g.position.set(ax ? s.x + 2 : s.x, s.y + 2, ax ? s.z : s.z + 2); }
    else if (s.kind === 'floor') { g.scale.set(4, 0.3, 4); g.position.set(s.x + 2, s.y - 0.15, s.z + 2); }
    else {
      g.scale.set(4, 0.3, 5.66); g.position.set(s.x + 2, s.y + 2, s.z + 2);
      const ang = Math.PI / 4;
      if (s.dir === 0) g.rotation.set(-ang, 0, 0); else if (s.dir === 2) g.rotation.set(ang, 0, 0);
      else if (s.dir === 1) { g.rotation.set(0, Math.PI / 2, 0); g.rotateX(ang); } else { g.rotation.set(0, Math.PI / 2, 0); g.rotateX(-ang); }
    }
    g.material.color.setHex(a.mats >= 10 && !G.buildExists(s) ? 0x4fc3ff : 0xff4040);
  }

  // ---------------- Cámara ----------------
  let shake = 0;
  G.addShake = (v) => { shake = Math.max(shake, v); };
  function updateCamera(dt) {
    const m = G.match, a = m.local;
    let fov = 72;
    if (!a) return;
    const target = (!a.alive && m.spectate && m.spectate.alive) ? m.spectate : a;
    if (a.state === 'plane' && a.alive) {
      const p = m.dropPlane.mesh.position;
      const cp = Math.cos(a.pitch * 0.5 - 0.35);
      camera.position.set(p.x + Math.sin(a.yaw) * 70 * cp, p.y + 20 - Math.sin(a.pitch * 0.5 - 0.35) * 70, p.z + Math.cos(a.yaw) * 70 * cp);
      camera.lookAt(p);
    } else if (a.car && a.alive) {
      const c = a.car, p = c.mesh.position;
      const fx = -Math.sin(c.yaw), fz = -Math.cos(c.yaw);
      const want = tmp.set(p.x - fx * 8.5, p.y + 3.2, p.z - fz * 8.5);
      const gh = G.groundH(want.x, want.z) + 1; if (want.y < gh) want.y = gh;
      camera.position.lerp(want, Math.min(1, dt * 6));
      camera.lookAt(p.x + fx * 4, p.y + 1.2, p.z + fz * 4);
      fov = 72 + Math.min(18, Math.abs(c.speed) * 0.4);
    } else if (a.piloting && a.alive) {
      const pl = m.airliner;
      const cp = Math.cos(pl.pitch);
      const fx = -Math.sin(pl.yaw) * cp, fy = Math.sin(pl.pitch), fz = -Math.cos(pl.yaw) * cp;
      if (pl.cockpit) {
        camera.position.set(pl.pos.x + fx * 15.5, pl.pos.y + fy * 15.5 + 1.1, pl.pos.z + fz * 15.5);
        camera.rotation.set(pl.pitch, pl.yaw, pl.roll);
      } else {
        const want = tmp.set(pl.pos.x - fx * 48, pl.pos.y - fy * 48 + 12, pl.pos.z - fz * 48);
        const gh = G.groundH(want.x, want.z) + 2; if (want.y < gh) want.y = gh;
        camera.position.lerp(want, Math.min(1, dt * 4));
        camera.lookAt(pl.pos.x + fx * 10, pl.pos.y + 3, pl.pos.z + fz * 10);
      }
    } else {
      const p = target.mesh.position;
      const yaw = target === a ? a.yaw : (m.specYaw = (m.specYaw || 0) + dt * 0.3);
      const pitch = target === a ? a.pitch : -0.3;
      const air = target.state === 'fall' || target.state === 'glide';
      let dist = air ? 7 : a.ads && target === a ? 1.9 : 3.6;
      if (!a.alive && !m.spectate) dist = 9;
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      const back = tmp.set(Math.sin(yaw) * cp, -sp, Math.cos(yaw) * cp);
      const right = tmp2.set(Math.cos(yaw), 0, -Math.sin(yaw));
      // el hombro no debe atravesar paredes cuando estás pegado a una
      let off = air ? 0 : 0.75;
      if (off) { const hs = G.raycast(p.x, p.y + 1.62, p.z, right.x, 0, right.z, off + 0.3, true, true); if (hs) off = Math.max(0, hs.t - 0.3); }
      const piv = new V3(p.x, p.y + 1.62, p.z).addScaledVector(right, off);
      const hit = G.raycast(piv.x, piv.y, piv.z, back.x, back.y, back.z, dist + 0.3, false, true);
      const d = hit ? Math.max(0.4, hit.t - 0.3) : dist;
      camera.position.set(piv.x + back.x * d, piv.y + back.y * d, piv.z + back.z * d);
      const gh = G.groundH(camera.position.x, camera.position.z) + 0.3;
      if (camera.position.y < gh) camera.position.y = gh;
      if (camera.position.y < 0.3 && G.groundH(camera.position.x, camera.position.z) < 0) camera.position.y = 0.3;
      camera.rotation.set(pitch, yaw, 0);
      if (a.ads && target === a) fov = G.curWeaponId(a) === 'franco' ? 22 : 52;
    }
    if (shake > 0) {
      camera.position.x += (Math.random() - 0.5) * shake * 0.5;
      camera.position.y += (Math.random() - 0.5) * shake * 0.5;
      shake = Math.max(0, shake - dt * 2.5);
    }
    if (Math.abs(camera.fov - fov) > 0.1) { camera.fov = G.lerp(camera.fov, fov, Math.min(1, dt * 12)); camera.updateProjectionMatrix(); }
    // sombra y cielo siguen al jugador
    const cpos = camera.position;
    // la sombra sigue a la cámara en pasos de un texel (evita que tiemble)
    const tx = 140 / m.sun.shadow.mapSize.x, sxp = Math.round(cpos.x / tx) * tx, szp = Math.round(cpos.z / tx) * tx;
    m.sun.target.position.set(sxp, cpos.y - 20, szp);
    m.sun.position.copy(G.gfx.SUN_DIR).multiplyScalar(250).add(m.sun.target.position);
    if (m.clouds) for (const c of m.clouds) { c.position.x += c.userData.v * dt; if (c.position.x > 1000) c.position.x -= 2000; }
    G.gfx.update(m.time, cpos);
  }

  // ---------------- Red: enviar estado ----------------
  const ST = { plane: 0, fall: 1, glide: 2, ground: 3, dead: 4 };
  const STR = ['plane', 'fall', 'glide', 'ground', 'dead'];
  const r2 = (v) => Math.round(v * 100) / 100;
  function netSend(dt) {
    const m = G.match;
    m.netT -= dt;
    if (m.netT <= 0 && m.local && m.local.alive) {
      m.netT = 1 / 15;
      const a = m.local, it = G.curItem(a);
      const msg = { t: 'st', id: a.id, p: [r2(a.pos.x), r2(a.pos.y), r2(a.pos.z)], y: r2(a.yaw), pt: r2(a.pitch), hp: a.hp, sh: a.shield, s: ST[a.state], sl: a.slot, w: it && it.type === 'weapon' ? it.id : '', r: it ? it.rarity : '', sp: r2(Math.hypot(a.vel.x, a.vel.z)), k: a.kills };
      if (a.car) { const c = a.car, p = c.mesh.position; msg.c = [c.cid, r2(p.x), r2(p.y), r2(p.z), r2(c.yaw), r2(c.pitch), r2(c.roll), r2(c.steer), r2(c.speed)]; }
      if (a.piloting) { const pl = m.airliner; msg.pl = [r2(pl.pos.x), r2(pl.pos.y), r2(pl.pos.z), r2(pl.yaw), r2(pl.pitch), r2(pl.roll), pl.gear ? 1 : 0, pl.lights ? 1 : 0, r2(pl.speed)]; }
      G.net.send(msg);
    }
    if (m.isHost) {
      m.botNetT -= dt;
      if (m.botNetT <= 0) {
        m.botNetT = 0.1;
        const l = [];
        for (const a of m.actors) {
          if (!a.isBot || !a.alive) continue;
          const it = G.curItem(a);
          l.push([a.id, r2(a.pos.x), r2(a.pos.y), r2(a.pos.z), r2(a.yaw), r2(a.pitch), ST[a.state], it && it.type === 'weapon' ? it.id : '', it ? it.rarity : '', a.hp, a.shield, r2(Math.hypot(a.vel.x, a.vel.z)), a.slot, a.kills]);
        }
        G.net.send({ t: 'bots', l, time: r2(m.time) });
      }
    }
  }
  function applyRemoteState(a, p, yaw, pitch, s, w, r, sp, slot) {
    if (!a.netTarget) { a.netTarget = new V3(p[0], p[1], p[2]); a.mesh.position.copy(a.netTarget); a.pos.copy(a.netTarget); }
    else a.netTarget.set(+p[0] || 0, +p[1] || 0, +p[2] || 0);
    a.yaw = +yaw || 0; a.pitch = +pitch || 0;
    const ns = STR[s] || 'ground';
    if (a.alive) a.state = ns;
    a.netSpeed = +sp || 0;
    a.grounded = ns === 'ground';
    if (w && G.WEAPONS[w]) { a.inv[0] = { type: 'weapon', id: w, rarity: G.RARITY[r] ? r : 'comun', ammo: 1 }; a.slot = 1; }
    else { a.inv[0] = null; a.slot = 0; }
  }
  // ---------------- Red: recibir ----------------
  G.onNet = function (msg, from) {
    const m = G.match; if (!m) return;
    const A = (id) => m.byId[id];
    switch (msg.t) {
      case 'st': {
        const a = A(msg.id); if (!a || a.isLocal || !Array.isArray(msg.p)) return;
        applyRemoteState(a, msg.p, msg.y, msg.pt, msg.s, msg.w, msg.r, msg.sp, msg.sl);
        a.hp = +msg.hp || 0; a.shield = +msg.sh || 0; a.kills = +msg.k || 0;
        if (Array.isArray(msg.c)) {
          const car = m.cars[msg.c[0]];
          if (car) {
            if (a.car && a.car !== car) { a.car.driver = null; }
            car.driver = a; a.car = car;
            car.mesh.position.set(msg.c[1], msg.c[2], msg.c[3]); car.yaw = msg.c[4]; car.pitch = msg.c[5]; car.roll = msg.c[6]; car.steer = msg.c[7]; car.speed = msg.c[8];
            car.mesh.rotation.order = 'YXZ'; car.mesh.rotation.set(car.pitch, car.yaw, car.roll);
          }
        } else if (a.car) { a.car.driver = null; a.car.speed = 0; a.car = null; }
        if (Array.isArray(msg.pl) && m.airliner && !m.airliner.crashed) {
          const pl = m.airliner;
          if (pl.colliders) { pl.colliders.forEach((b) => G.removeBox(b)); pl.colliders = null; }
          pl.pilot = a; a.piloting = true;
          pl.pos.set(msg.pl[0], msg.pl[1], msg.pl[2]); pl.yaw = msg.pl[3]; pl.pitch = msg.pl[4]; pl.roll = msg.pl[5]; pl.gear = !!msg.pl[6]; pl.lights = !!msg.pl[7]; pl.speed = msg.pl[8];
          pl.onGround = false;
          G.placePlaneMesh(pl);
        } else if (a.piloting && m.airliner) { m.airliner.pilot = null; a.piloting = false; }
        break;
      }
      case 'bots': {
        if (m.isHost || !Array.isArray(msg.l)) return;
        for (const e of msg.l) {
          const a = A(e[0]); if (!a || !a.isBot) continue;
          applyRemoteState(a, [e[1], e[2], e[3]], e[4], e[5], e[6], e[7], e[8], e[11], e[12]);
          a.hp = +e[9] || 0; a.shield = +e[10] || 0; a.kills = +e[13] || 0;
        }
        if (typeof msg.time === 'number' && Math.abs(msg.time - m.time) > 1.5) m.time = msg.time;
        break;
      }
      case 'hit': {
        const t = A(msg.target); if (!t) return;
        const mine = t.isLocal || (t.isBot && m.isHost);
        if (mine) G.applyDamage(t, G.clamp(+msg.dmg || 0, 0, 300), A(msg.from), !!msg.head, String(msg.w || ''), true);
        break;
      }
      case 'died': {
        const t = A(msg.id); if (!t) return;
        if (t.alive) { if (typeof msg.y === 'number') t.pos.y = msg.y; G.killActor(t, A(msg.killer), String(msg.w || ''), true); }
        if (Array.isArray(msg.drops)) msg.drops.forEach((d) => { if (d && validItem(d.item)) G.spawnLoot(d.item, +d.x, G.surfaceH(+d.x, +d.z, t.pos.y + 1, 1.5) + 0.05, +d.z, String(d.lid)); });
        break;
      }
      case 'shot': {
        const a = A(msg.from); if (!a || !Array.isArray(msg.e)) return;
        msg.e.slice(0, 4).forEach((e) => G.spawnTracer(msg.o[0], msg.o[1], msg.o[2], e[0], e[1], e[2]));
        G.playShot(a, String(msg.k));
        break;
      }
      case 'proj': {
        const a = A(msg.from); if (!a || !G.WEAPONS[msg.w]) return;
        G.spawnProjectile(a, msg.o[0], msg.o[1], msg.o[2], new V3(msg.d[0], msg.d[1], msg.d[2]).normalize(), msg.w, 0, true);
        G.playShot(a, G.WEAPONS[msg.w].kind);
        break;
      }
      case 'take': G.removeLoot(String(msg.lid)); break;
      case 'drop': if (validItem(msg.item)) G.spawnLoot(msg.item, +msg.x, +msg.y, +msg.z, String(msg.lid)); break;
      case 'chest': { const c = m.chests[msg.cid]; if (c) G.openChest(c, null, true); break; }
      case 'build': if (msg.spec && ['wall', 'floor', 'ramp'].includes(msg.spec.kind)) G.placeBuild({ bid: String(msg.spec.bid), kind: msg.spec.kind, dir: (msg.spec.dir | 0) & 3, x: +msg.spec.x, y: +msg.spec.y, z: +msg.spec.z }, null, true); break;
      case 'unbuild': G.removeBuild(String(msg.bid), true); break;
      case 'tree': { const t = G.trees[msg.id]; if (t) G.removeTree(t); break; }
      case 'crash': G.crashPlaneRemote(+msg.x, +msg.y, +msg.z); break;
      case 'left': { const a = A(msg.id); if (a && a.alive) { G.killActor(a, null, 'desconexión', true); } break; }
    }
  };
  function validItem(it) {
    if (!it || typeof it !== 'object') return false;
    if (it.type === 'weapon') return !!G.WEAPONS[it.id] && it.id !== 'pico' && !!G.RARITY[it.rarity];
    if (it.type === 'item') return !!G.ITEMS[it.id];
    if (it.type === 'ammo') return ['ligera', 'pesada', 'cartuchos', 'cohetes'].includes(it.id);
    return it.type === 'mats';
  }

  // ---------------- Bucle ----------------
  let hudT = 0;
  function loop() {
    requestAnimationFrame(loop);
    const dt = Math.min(clock.getDelta(), 0.05);
    try {
      if (!G.match) { renderLobby(dt); input.pressed = {}; return; }
      updateMatch(dt);
      G.gfx.render(renderer, G.match.scene, camera);
    } catch (e) {
      console.error(e);
      G.ui && G.ui.toast('Error: ' + e.message, 4000);
    }
    input.pressed = {};
  }
  function updateMatch(dt) {
    const m = G.match;
    m.time += dt;
    const a = m.local;
    G.updateDropPlane(dt);
    if (m.phase === 'plane' && m.dropPlane.progress > 0.04) m.phase = 'play';
    // expulsar a todos al final del recorrido
    if (m.dropPlane.progress > 0.98) for (const x of m.actors) if (x.state === 'plane' && (x.isLocal || (x.isBot && (!m.mp || m.isHost)))) G.jumpFromPlane(x);
    if (a) localControl(a, dt);
    if (!m.mp || m.isHost) for (const b of m.actors) if (b.isBot) G.updateBot(b, dt);
    // avión sin piloto que sigue volando
    const pl = m.airliner;
    if (pl && !pl.crashed && !pl.pilot && !pl.onGround && (!m.mp || m.isHost)) G.updatePlane(pl, dt, {});
    for (const c of m.cars) if (c.driver && !c.driver.isLocal) G.animateCarRemote(c, dt);
    G.updateProjectiles(dt);
    G.updateFx(dt);
    updateStorm(dt);
    for (const x of m.actors) G.syncActorMesh(x, dt);
    // detalles animados
    const cp = camera.position;
    for (const l of m.loot) {
      const vis = Math.abs(l.pos.x - cp.x) + Math.abs(l.pos.z - cp.z) < 150;
      l.mesh.visible = vis;
      if (!vis) continue;
      l.t += dt; l.mesh.userData.spin.rotation.y += dt * 1.5; l.mesh.userData.spin.position.y = 0.6 + Math.sin(l.t * 2) * 0.08;
    }
    for (const c of m.chests) c.mesh.visible = Math.abs(c.pos.x - cp.x) + Math.abs(c.pos.z - cp.z) < 220;
    if (G.windmill) G.windmill.rotation.z += dt * 0.8;
    if (G.beacon) G.beacon.visible = (m.time % 1.2) < 0.6;
    if (G.boat) { G.boat.position.y = Math.sin(m.time * 0.8) * 0.25; G.boat.rotation.z = Math.sin(m.time * 0.6) * 0.03; }
    for (const id in m.builds) { const b = m.builds[id]; if (b.grow < 1) { b.grow = Math.min(1, b.grow + dt * 6); b.mesh.scale.setScalar(b.grow); } }
    if (a) updateGhost(a);
    updateCamera(dt);
    if (m.mp) netSend(dt);
    hudT -= dt;
    G.ui.updateHUD(dt, hudT <= 0);
    if (hudT <= 0) hudT = 0.1;
  }
  G.shakeCam = (v) => G.addShake(v);
  G._step = updateMatch; // usado por las pruebas automáticas
})();

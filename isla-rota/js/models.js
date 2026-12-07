/* Isla Rota - modelos 3D: personajes, armas, coches, avión, planeador, cofres */
'use strict';
(function () {
  const G = window.G;
  const matCache = new Map();
  function mat(color, opts) {
    const k = color + JSON.stringify(opts || {});
    if (matCache.has(k)) return matCache.get(k);
    const o = Object.assign({ color }, opts || {});
    const m = (o.shininess !== undefined || o.specular !== undefined) ? new THREE.MeshPhongMaterial(o) : new THREE.MeshLambertMaterial(o);
    matCache.set(k, m);
    return m;
  }
  G.mat = mat;
  const geoCache = new Map();
  function bgeo(w, h, d) { const k = w + ',' + h + ',' + d; if (!geoCache.has(k)) geoCache.set(k, new THREE.BoxGeometry(w, h, d)); return geoCache.get(k); }
  function part(geo, m, x, y, z, parent) { const p = new THREE.Mesh(geo, m); p.position.set(x, y, z); p.castShadow = true; if (parent) parent.add(p); return p; }

  // ---------------- PERSONAJE ----------------
  // mira hacia -z; los pies en y=0
  G.makeCharacter = function (skinId) {
    const s = G.skinById(skinId);
    const root = new THREE.Group();
    const body = new THREE.Group(); root.add(body);
    const opts = s.translucent ? { transparent: true, opacity: 0.85 } : {};
    const mBody = mat(s.body, opts), mLegs = mat(s.legs, opts), mSkin = mat(s.skin, opts), mHair = mat(s.hair, opts), mAcc = mat(s.accColor, opts);
    const mGlow = s.glow ? new THREE.MeshBasicMaterial({ color: s.glow }) : null;
    const mDark = mat(0x15171c);
    // piernas
    const legs = [];
    for (const sx of [-0.14, 0.14]) {
      const hip = new THREE.Group(); hip.position.set(sx, 0.92, 0); body.add(hip);
      part(bgeo(0.22, 0.82, 0.24), mLegs, 0, -0.43, 0, hip);
      part(bgeo(0.25, 0.14, 0.34), mDark, 0, -0.86, -0.04, hip);
      legs.push(hip);
    }
    // torso
    const torso = new THREE.Group(); torso.position.y = 0.92; body.add(torso);
    part(bgeo(0.56, 0.62, 0.32), mBody, 0, 0.33, 0, torso);
    part(bgeo(0.58, 0.12, 0.34), mDark, 0, 0.04, 0, torso); // cinturón
    if (mGlow) { part(bgeo(0.06, 0.5, 0.02), mGlow, -0.16, 0.36, -0.17, torso); part(bgeo(0.06, 0.5, 0.02), mGlow, 0.16, 0.36, -0.17, torso); }
    part(bgeo(0.4, 0.4, 0.14), mat(0x3a3f2a), 0, 0.36, 0.22, torso); // mochila
    // brazos
    const arms = [];
    for (const sx of [-0.37, 0.37]) {
      const sh = new THREE.Group(); sh.position.set(sx, 0.58, 0); torso.add(sh);
      part(bgeo(0.17, 0.56, 0.18), mBody, 0, -0.26, 0, sh);
      part(bgeo(0.15, 0.13, 0.15), mSkin, 0, -0.58, 0, sh);
      arms.push(sh);
    }
    // cabeza
    const head = new THREE.Group(); head.position.y = 0.72; torso.add(head);
    part(bgeo(0.36, 0.38, 0.36), mSkin, 0, 0.2, 0, head);
    if (!s.robot && s.acc !== 'casco') {
      part(bgeo(0.38, 0.12, 0.38), mHair, 0, 0.42, 0.01, head);
      part(bgeo(0.38, 0.22, 0.08), mHair, 0, 0.3, 0.17, head);
      part(bgeo(0.06, 0.07, 0.02), mDark, -0.08, 0.22, -0.185, head);
      part(bgeo(0.06, 0.07, 0.02), mDark, 0.08, 0.22, -0.185, head);
      part(bgeo(0.12, 0.03, 0.02), mat(0x9a4a3a), 0, 0.1, -0.185, head);
    }
    if (s.robot) {
      part(bgeo(0.3, 0.1, 0.02), mGlow || mDark, 0, 0.22, -0.19, head);
      part(bgeo(0.03, 0.25, 0.03), mAcc, 0.1, 0.5, 0, head);
      part(new THREE.SphereGeometry(0.05, 6, 6), mAcc, 0.1, 0.64, 0, head);
    }
    switch (s.acc) {
      case 'gorra': part(bgeo(0.4, 0.1, 0.4), mAcc, 0, 0.44, 0, head); part(bgeo(0.36, 0.04, 0.2), mAcc, 0, 0.4, -0.27, head); break;
      case 'orejas': for (const sx of [-0.12, 0.12]) { const e = part(new THREE.ConeGeometry(0.08, 0.2, 4), mAcc, sx, 0.56, 0, head); e.rotation.y = Math.PI / 4; } break;
      case 'tricornio': { const h = part(new THREE.CylinderGeometry(0.32, 0.32, 0.08, 3), mAcc, 0, 0.46, 0, head); h.rotation.y = Math.PI; part(bgeo(0.24, 0.12, 0.24), mAcc, 0, 0.53, 0, head); break; }
      case 'kabuto': part(bgeo(0.44, 0.16, 0.44), mBody, 0, 0.46, 0, head); { const c = part(new THREE.ConeGeometry(0.06, 0.3, 4), mAcc, -0.12, 0.62, -0.1, head); c.rotation.z = 0.5; const c2 = part(new THREE.ConeGeometry(0.06, 0.3, 4), mAcc, 0.12, 0.62, -0.1, head); c2.rotation.z = -0.5; } break;
      case 'casco': part(new THREE.SphereGeometry(0.28, 14, 10), mat(0xf4f4f4, { shininess: 80 }), 0, 0.22, 0, head); part(new THREE.SphereGeometry(0.2, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(s.accColor, { shininess: 120, specular: 0xffffff }), 0, 0.22, -0.12, head).rotation.x = -Math.PI / 2; break;
      case 'cuernos': for (const sx of [-1, 1]) { const c = part(new THREE.ConeGeometry(0.06, 0.32, 5), mGlow || mAcc, sx * 0.2, 0.5, 0, head); c.rotation.z = -sx * 0.6; } part(bgeo(0.3, 0.06, 0.02), mGlow || mAcc, 0, 0.24, -0.19, head); break;
      case 'capucha': part(bgeo(0.44, 0.46, 0.44), mAcc, 0, 0.24, 0.03, head); part(bgeo(0.3, 0.3, 0.02), mDark, 0, 0.2, -0.2, head); part(bgeo(0.06, 0.04, 0.02), mGlow, -0.07, 0.24, -0.215, head); part(bgeo(0.06, 0.04, 0.02), mGlow, 0.07, 0.24, -0.215, head); break;
    }
    // soporte del arma
    const gun = new THREE.Group(); gun.position.set(0.18, 0.42, -0.35); torso.add(gun);
    root.userData = { body, legs, arms, torso, head, gun, phase: 0, skin: s.id, gunKey: '' };
    return root;
  };

  // pose y animación del personaje
  G.animateCharacter = function (ch, dt, st) {
    const u = ch.userData;
    const speed = st.speed || 0;
    u.phase += dt * (3 + speed * 1.4);
    const sw = Math.sin(u.phase) * Math.min(1, speed / 5) * 0.8;
    const air = st.air;
    u.legs[0].rotation.x = air ? -0.5 : sw;
    u.legs[1].rotation.x = air ? 0.2 : -sw;
    u.torso.rotation.x = 0;
    if (st.glide) {
      u.arms[0].rotation.set(Math.PI, 0, 0.25); u.arms[1].rotation.set(Math.PI, 0, -0.25);
      u.legs[0].rotation.x = 0.3; u.legs[1].rotation.x = -0.2;
    } else if (st.freefall) {
      u.arms[0].rotation.set(0, 0, 1.2); u.arms[1].rotation.set(0, 0, -1.2);
      u.legs[0].rotation.x = 0.4; u.legs[1].rotation.x = 0.2; u.torso.rotation.x = 0;
    } else if (st.armed) {
      const p = G.clamp(-st.pitch, -1, 1) * 0.8;
      u.arms[0].rotation.set(-1.45 + p, 0, 0.7); u.arms[1].rotation.set(-1.45 + p, 0, -0.1);
      u.gun.rotation.x = p;
      u.gun.position.y = 0.42 + Math.sin(p) * 0.3;
    } else {
      u.arms[0].rotation.set(-sw, 0, 0.08); u.arms[1].rotation.set(sw, 0, -0.08);
      if (st.swing > 0) u.arms[1].rotation.set(-1.8 + (1 - st.swing) * 2.5, 0, 0);
    }
    u.head.rotation.x = G.clamp(-st.pitch, -0.6, 0.6) * 0.5;
    u.body.position.y = air ? 0 : Math.abs(Math.sin(u.phase)) * Math.min(1, speed / 6) * 0.06;
  };

  // ---------------- ARMAS ----------------
  G.makeWeapon = function (id, rarity, wrapId) {
    const w = G.WEAPONS[id];
    const g = new THREE.Group();
    const wrap = G.WRAPS.find((x) => x.id === wrapId);
    const mainColor = wrap && wrap.color ? wrap.color : w.color || 0x444444;
    const mMain = wrap && wrap.color ? mat(mainColor, { shininess: wrap.metal ? 100 : 30, specular: wrap.metal ? 0xffffff : 0x222222, emissive: wrap.emissive || 0 }) : mat(mainColor, { shininess: 40, specular: 0x333333 });
    const mDark = mat(0x1a1c20, { shininess: 30 });
    const mR = new THREE.MeshBasicMaterial({ color: new THREE.Color(G.RARITY[rarity || 'comun'].color) });
    if (id === 'pico') {
      part(bgeo(0.05, 0.05, 0.9), mat(0x6b4a2b), 0, 0, -0.3, g);
      const hd = part(bgeo(0.6, 0.08, 0.08), mat(0xb8c2cc, { shininess: 90 }), 0, 0, -0.72, g); hd.rotation.z = 0.15;
      return g;
    }
    const k = w.kind;
    const L = { pistol: 0.35, smg: 0.55, shotgun: 0.85, rifle: 0.85, sniper: 1.2, rocket: 1.1 }[k];
    if (k === 'rocket') {
      const t = part(new THREE.CylinderGeometry(0.11, 0.11, L, 12), mMain, 0, 0.05, -L / 2 + 0.2, g); t.rotation.x = Math.PI / 2;
      part(bgeo(0.06, 0.18, 0.08), mDark, 0, -0.1, -0.1, g);
      const tip = part(new THREE.CylinderGeometry(0.13, 0.11, 0.12, 12), mDark, 0, 0.05, -L + 0.2, g); tip.rotation.x = Math.PI / 2;
      part(bgeo(0.03, 0.05, 0.3), mR, 0.1, 0.12, -0.3, g);
      return g;
    }
    part(bgeo(0.08, 0.13, L * 0.6), mMain, 0, 0, -L * 0.25, g);
    const brl = part(new THREE.CylinderGeometry(0.025, 0.025, L * 0.5, 8), mDark, 0, 0.03, -L * 0.75, g); brl.rotation.x = Math.PI / 2;
    part(bgeo(0.06, 0.16, 0.08), mDark, 0, -0.12, -0.02, g); // empuñadura
    if (k !== 'pistol') {
      part(bgeo(0.07, 0.12, 0.28), mMain, 0, -0.02, 0.18, g); // culata
      part(bgeo(0.05, 0.18, 0.07), mDark, 0, -0.13, -0.25, g); // cargador
    }
    if (k === 'shotgun') { const p = part(new THREE.CylinderGeometry(0.04, 0.04, 0.3, 8), mat(0x6b4a2b), 0, -0.04, -L * 0.6, g); p.rotation.x = Math.PI / 2; }
    if (k === 'sniper' || k === 'rifle') {
      const sc = part(new THREE.CylinderGeometry(0.04, 0.045, k === 'sniper' ? 0.36 : 0.18, 10), mDark, 0, 0.11, -L * 0.3, g); sc.rotation.x = Math.PI / 2;
    }
    part(bgeo(0.02, 0.03, L * 0.4), mR, 0.045, 0.03, -L * 0.25, g);
    return g;
  };

  // ---------------- COCHES ----------------
  function extrude(points, depth, m, bevel) {
    const sh = new THREE.Shape();
    points.forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y)));
    sh.closePath();
    const geo = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: !!bevel, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 2, steps: 1 });
    geo.translate(0, 0, -depth / 2);
    geo.rotateY(Math.PI / 2);
    const mesh = new THREE.Mesh(geo, m); mesh.castShadow = true; mesh.receiveShadow = true;
    return mesh;
  }
  G.CAR_MODELS = {
    furia: { name: 'Furia GT', color: 0xd0101a, top: 34, accel: 17, wheelR: 0.36, track: 0.86, base: 1.42, mass: 1 },
    rayo: { name: 'Rayo S', color: 0xf2c500, top: 31, accel: 18.5, wheelR: 0.35, track: 0.86, base: 1.4, mass: 0.95 },
    toro: { name: 'Toro 4x4', color: 0x2f5d8a, top: 26, accel: 12, wheelR: 0.46, track: 0.92, base: 1.55, mass: 1.4 }
  };
  G.makeCar = function (model) {
    const spec = G.CAR_MODELS[model];
    const root = new THREE.Group();
    const body = new THREE.Group(); root.add(body);
    const paint = mat(spec.color, { shininess: 120, specular: 0xffffff });
    const glass = mat(0x10161e, { shininess: 150, specular: 0xaaccff, transparent: true, opacity: 0.85 });
    const black = mat(0x16171a, { shininess: 20 });
    if (model === 'toro') {
      body.add(extrude([[2.5, 0.45], [2.55, 1.1], [1.4, 1.25], [0.9, 1.3], [-2.5, 1.3], [-2.55, 0.45]], 1.95, paint, true));
      body.add(extrude([[0.85, 1.25], [0.45, 1.95], [-0.8, 1.95], [-0.95, 1.25]], 1.75, glass, false));
      const cabTop = part(bgeo(1.78, 0.08, 1.35), paint, 0, 1.97, 0.18, body);
      cabTop.castShadow = true;
      part(bgeo(1.9, 0.1, 1.6), black, 0, 1.32, 1.65, body);
      part(bgeo(2.1, 0.3, 0.2), mat(0xc0c4c8, { shininess: 90 }), 0, 0.55, -2.62, body);
      part(bgeo(2.05, 0.18, 0.18), mat(0xc0c4c8, { shininess: 90 }), 0, 0.55, 2.6, body);
    } else {
      body.add(extrude([[2.35, 0.32], [2.42, 0.55], [1.7, 0.74], [0.55, 0.9], [-1.6, 0.92], [-2.3, 0.9], [-2.38, 0.38], [-1.9, 0.26], [1.9, 0.26]], 1.9, paint, true));
      body.add(extrude([[0.6, 0.88], [-0.15, 1.24], [-0.95, 1.24], [-1.65, 0.9]], 1.5, glass, false));
      // tomas de aire y alerón
      part(bgeo(0.06, 0.3, 0.9), black, -1.0, 0.62, 0.35, body); part(bgeo(0.06, 0.3, 0.9), black, 1.0, 0.62, 0.35, body);
      if (model === 'furia') { part(bgeo(1.9, 0.06, 0.4), black, 0, 1.2, 2.15, body); part(bgeo(0.08, 0.28, 0.1), black, -0.6, 1.05, 2.15, body); part(bgeo(0.08, 0.28, 0.1), black, 0.6, 1.05, 2.15, body); }
      else { part(bgeo(1.9, 0.05, 0.35), paint, 0, 1.0, 2.2, body); }
      part(bgeo(1.4, 0.12, 0.1), black, 0, 0.42, -2.42, body);
      part(bgeo(0.6, 0.08, 0.3), mat(0x2a2a2a), 0, 0.32, 2.4, body);
    }
    // luces
    const hl = new THREE.MeshBasicMaterial({ color: 0xfffbe0 }), tl = new THREE.MeshBasicMaterial({ color: 0xff1a1a });
    const zF = model === 'toro' ? -2.58 : -2.4, zR = model === 'toro' ? 2.58 : 2.36, yL = model === 'toro' ? 0.95 : 0.55;
    for (const sx of [-0.65, 0.65]) { part(bgeo(0.42, 0.1, 0.06), hl, sx, yL, zF, body); part(bgeo(0.4, 0.09, 0.06), tl, sx, yL + 0.15, zR, body); }
    // ruedas
    const wheels = [];
    const tyreGeo = new THREE.CylinderGeometry(spec.wheelR, spec.wheelR, 0.3, 18); tyreGeo.rotateZ(Math.PI / 2);
    const rimGeo = new THREE.CylinderGeometry(spec.wheelR * 0.62, spec.wheelR * 0.62, 0.32, 10); rimGeo.rotateZ(Math.PI / 2);
    const rimM = mat(0xd8dde2, { shininess: 120, specular: 0xffffff });
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const piv = new THREE.Group(); piv.position.set(sx * spec.track, spec.wheelR, sz * spec.base); root.add(piv);
      const wm = new THREE.Group(); piv.add(wm);
      const t = new THREE.Mesh(tyreGeo, black); t.castShadow = true; wm.add(t);
      wm.add(new THREE.Mesh(rimGeo, rimM));
      part(bgeo(0.34, 0.08, spec.wheelR * 1.1), rimM, 0, 0, 0, wm);
      wheels.push({ piv, wm, front: sz < 0 });
    }
    root.userData = { body, wheels, spec };
    return root;
  };

  // ---------------- AVIÓN DE PASAJEROS ----------------
  G.makeAirliner = function () {
    const root = new THREE.Group();
    const white = mat(0xf4f6f8, { shininess: 70, specular: 0x666666 });
    const blue = mat(0x0d3b66, { shininess: 60 });
    const gray = mat(0x9aa3ab, { shininess: 80, specular: 0x888888 });
    const dark = mat(0x101418, { shininess: 120, specular: 0x8899aa });
    const livery = G.canvasTex(1024, 128, (g, w, h) => {
      g.fillStyle = '#f4f6f8'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#0d3b66'; g.fillRect(0, h * 0.72, w, h * 0.28);
      g.fillStyle = '#e8b21a'; g.fillRect(0, h * 0.66, w, h * 0.05);
      g.fillStyle = '#1b2530';
      for (let x = 60; x < w - 120; x += 22) g.fillRect(x, h * 0.36, 10, 14);
      g.fillStyle = '#0d3b66'; g.font = 'bold 34px sans-serif'; g.fillText('ISLA ROTA AIR', 300, 34);
    });
    livery.wrapS = livery.wrapT = THREE.ClampToEdgeWrapping;
    const fusM = new THREE.MeshPhongMaterial({ map: livery, shininess: 70, specular: 0x555555 });
    const fus = new THREE.Mesh(new THREE.CylinderGeometry(2, 2, 28, 24, 1, true), fusM);
    fus.rotation.x = Math.PI / 2; fus.rotation.y = -Math.PI / 2; fus.castShadow = true; root.add(fus);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(2, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), white);
    nose.rotation.x = -Math.PI / 2; nose.scale.set(1, 2.1, 1); nose.position.z = -14; nose.castShadow = true; root.add(nose);
    const cockpit = new THREE.Mesh(new THREE.SphereGeometry(2.02, 16, 8, -0.7, 1.4, 0.95, 0.35), dark);
    cockpit.rotation.x = -Math.PI / 2; cockpit.scale.set(1, 2.1, 1); cockpit.position.z = -14; root.add(cockpit);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(2, 9, 24, 1, true), white);
    tail.rotation.x = Math.PI / 2; tail.position.set(0, 0.6, 18.5); tail.scale.set(1, 1, 0.6); tail.castShadow = true; root.add(tail);
    // alas (planta en flecha)
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, -3.2); wingShape.lineTo(16.5, 3.2); wingShape.lineTo(16.8, 4.6); wingShape.lineTo(0, 3.2); wingShape.closePath();
    const wingGeo = new THREE.ExtrudeGeometry(wingShape, { depth: 0.35, bevelEnabled: false });
    wingGeo.rotateX(Math.PI / 2);
    for (const sx of [1, -1]) {
      const wgt = new THREE.Mesh(wingGeo, white); wgt.scale.x = sx; wgt.position.set(0, -0.9, 1); wgt.rotation.z = sx * 0.06; wgt.castShadow = true; root.add(wgt);
      const tip = part(bgeo(0.15, 1.6, 1.2), blue, sx * 16.7, -0.2, 4.6, root); tip.rotation.z = sx * 0.2;
      // motor
      const eng = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 0.9, 3.6, 16), gray); eng.rotation.x = Math.PI / 2; eng.position.set(sx * 5.8, -2.1, -1.6); eng.castShadow = true; root.add(eng);
      const intake = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.1, 16), dark); intake.rotation.x = Math.PI / 2; intake.position.set(sx * 5.8, -2.1, -3.42); root.add(intake);
      part(bgeo(0.3, 1.0, 2.2), white, sx * 5.8, -1.4, -0.8, root);
    }
    // estabilizadores
    const hs = new THREE.Shape(); hs.moveTo(0, 0); hs.lineTo(6, 2.2); hs.lineTo(6, 3.4); hs.lineTo(0, 3.2); hs.closePath();
    const hsGeo = new THREE.ExtrudeGeometry(hs, { depth: 0.2, bevelEnabled: false }); hsGeo.rotateX(Math.PI / 2);
    for (const sx of [1, -1]) { const h = new THREE.Mesh(hsGeo, white); h.scale.x = sx; h.position.set(0, 0.8, 18); h.castShadow = true; root.add(h); }
    const vs = new THREE.Shape(); vs.moveTo(0, 0); vs.lineTo(5.5, 0); vs.lineTo(6.5, 6.2); vs.lineTo(4.4, 6.2); vs.closePath();
    const vsGeo = new THREE.ExtrudeGeometry(vs, { depth: 0.3, bevelEnabled: false }); vsGeo.rotateY(-Math.PI / 2);
    const fin = new THREE.Mesh(vsGeo, blue); fin.position.set(0.15, 1.6, 16.2); fin.castShadow = true; root.add(fin);
    // tren de aterrizaje
    const gear = new THREE.Group(); root.add(gear);
    const tyre = new THREE.CylinderGeometry(0.55, 0.55, 0.45, 14); tyre.rotateZ(Math.PI / 2);
    const tm = mat(0x111111);
    for (const [x, z] of [[0, -11], [-3, 2.5], [3, 2.5]]) {
      part(bgeo(0.25, 2, 0.25), gray, x, -2.4, z, gear);
      for (const o of (x === 0 ? [0] : [-0.35, 0.35])) { const t = new THREE.Mesh(tyre, tm); t.position.set(x + o, -3.45, z); gear.add(t); }
    }
    // luces de navegación
    const navL = part(new THREE.SphereGeometry(0.25, 6, 6), new THREE.MeshBasicMaterial({ color: 0xff2020 }), -16.8, -0.2, 4.6, root);
    const navR = part(new THREE.SphereGeometry(0.25, 6, 6), new THREE.MeshBasicMaterial({ color: 0x20ff40 }), 16.8, -0.2, 4.6, root);
    const strobe = part(new THREE.SphereGeometry(0.3, 6, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), 0, 7.6, 21.5, root);
    const landing = part(bgeo(0.6, 0.3, 0.2), new THREE.MeshBasicMaterial({ color: 0xffffcc }), 0, -1.6, -12.5, root);
    root.userData = { gear, navL, navR, strobe, landing, gearH: 4.0 };
    return root;
  };

  // ---------------- PLANEADOR ----------------
  G.makeGlider = function (id) {
    const gl = G.GLIDERS.find((x) => x.id === id) || G.GLIDERS[0];
    const g = new THREE.Group();
    const m1 = new THREE.MeshLambertMaterial({ color: gl.color, side: THREE.DoubleSide }), m2 = new THREE.MeshLambertMaterial({ color: gl.color2, side: THREE.DoubleSide });
    for (let i = 0; i < 6; i++) {
      const seg = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.05, 1.3), i % 2 ? m2 : m1);
      const a = (i - 2.5) * 0.18;
      seg.position.set((i - 2.5) * 0.6, 2.3 - Math.abs(i - 2.5) * 0.12, 0); seg.rotation.z = -a;
      if (id === 'glider_murcielago' || id === 'glider_dragon') seg.scale.z = 1 + Math.abs(i - 2.5) * 0.15;
      g.add(seg);
    }
    const lineM = new THREE.LineBasicMaterial({ color: 0x222222 });
    const pts = [];
    for (const sx of [-1.5, 1.5]) pts.push(new THREE.Vector3(sx, 2.1, 0), new THREE.Vector3(sx * 0.2, 1.5, 0));
    g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), lineM));
    return g;
  };

  // ---------------- COFRE / BOTÍN ----------------
  G.makeChest = function () {
    const g = new THREE.Group();
    const gold = mat(0xd9a520, { shininess: 100, specular: 0xffee88, emissive: 0x3a2800 });
    const wood = mat(0x7a4a22);
    part(bgeo(1.1, 0.55, 0.7), wood, 0, 0.28, 0, g);
    const lid = new THREE.Group(); lid.position.set(0, 0.55, 0.35); g.add(lid);
    part(bgeo(1.12, 0.25, 0.72), gold, 0, 0.12, -0.35, lid);
    part(bgeo(1.14, 0.08, 0.1), gold, 0, 0.28, 0, g);
    part(bgeo(0.16, 0.2, 0.06), mat(0x222222), 0, 0.5, -0.37, g);
    const glow = new THREE.Mesh(new THREE.RingGeometry(0.7, 0.9, 20), new THREE.MeshBasicMaterial({ color: 0xffd040, transparent: true, opacity: 0.6, side: THREE.DoubleSide }));
    glow.rotation.x = -Math.PI / 2; glow.position.y = 0.03; g.add(glow);
    g.userData = { lid, glow };
    return g;
  };
  G.makeLootMesh = function (item) {
    const g = new THREE.Group();
    const color = item.rarity ? G.RARITY[item.rarity].color : '#ffffff';
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.35, 0.55, 18), new THREE.MeshBasicMaterial({ color: new THREE.Color(color), transparent: true, opacity: 0.75, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.04; g.add(ring);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.2, 6, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(color), transparent: true, opacity: 0.35 }));
    beam.position.y = 1.1; g.add(beam);
    const spin = new THREE.Group(); spin.position.y = 0.6; g.add(spin);
    if (item.type === 'weapon') { const w = G.makeWeapon(item.id, item.rarity); w.rotation.y = Math.PI / 2; spin.add(w); }
    else if (item.type === 'item') {
      const it = G.ITEMS[item.id];
      const m = new THREE.Mesh(item.id.startsWith('escud') ? new THREE.OctahedronGeometry(0.22) : new THREE.BoxGeometry(0.35, 0.25, 0.35), mat(new THREE.Color(it.color).getHex(), { emissive: 0x111111 }));
      spin.add(m);
    } else if (item.type === 'ammo') { spin.add(new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.25, 0.25), mat(0x4a6a2a))); }
    else if (item.type === 'mats') { spin.add(new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.15, 0.3), mat(0x9a6a3c))); }
    g.userData = { spin };
    return g;
  };
})();

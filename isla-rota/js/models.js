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

  // ---------------- PERSONAJE (humano realista) ----------------
  // mira hacia -z; los pies en y=0; altura ~1.77 m
  // Cada segmento del esqueleto (pelvis, torso, cabeza, brazo, antebrazo, muslo, pierna)
  // se fusiona en una sola malla con colores por vértice para que dibujar 25 personas sea barato.
  const humanMat = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 14, specular: 0x262626 });
  const glowMat = new THREE.MeshBasicMaterial({ vertexColors: true });
  const _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color();
  function Builder() { this.p = []; this.n = []; this.c = []; this.gp = []; this.gn = []; this.gc = []; }
  Builder.prototype.add = function (geo, color, x, y, z, sx, sy, sz, rx, ry, rz, glow) {
    if (LO && Math.max(sx || 1, sy || 1, sz || 1) < 0.02) return; // detalles diminutos fuera
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    _e.set(rx || 0, ry || 0, rz || 0); _q.setFromEuler(_e);
    _m4.compose(_v.set(x || 0, y || 0, z || 0), _q, _s.set(sx || 1, sy || 1, sz || 1));
    g.applyMatrix4(_m4);
    const P = g.attributes.position.array, N = g.attributes.normal.array;
    _c.set(color).convertSRGBToLinear();
    const tp = glow ? this.gp : this.p, tn = glow ? this.gn : this.n, tc = glow ? this.gc : this.c;
    for (let i = 0; i < P.length; i += 3) {
      tp.push(P[i], P[i + 1], P[i + 2]); tn.push(N[i], N[i + 1], N[i + 2]); tc.push(_c.r, _c.g, _c.b);
    }
    g.dispose();
  };
  function mk(p, n, c) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
    g.computeBoundingSphere();
    return g;
  }
  Builder.prototype.build = function () { return { main: this.p.length ? mk(this.p, this.n, this.c) : null, glow: this.gp.length ? mk(this.gp, this.gn, this.gc) : null }; };

  // primitivas reutilizables
  const PG = {};
  let LO = false; // versión de bajo detalle para personajes lejanos
  function sph(seg) { if (LO) seg = Math.min(seg, 7); const k = 's' + seg; return PG[k] || (PG[k] = new THREE.SphereGeometry(1, seg, Math.max(6, seg * 0.7 | 0))); }
  function cyl(seg) { const k = 'c' + seg; return PG[k] || (PG[k] = new THREE.CylinderGeometry(1, 1, 1, seg)); }
  function cone(seg) { const k = 'k' + seg; return PG[k] || (PG[k] = new THREE.ConeGeometry(1, 1, seg)); }
  function cube() { return PG.b || (PG.b = new THREE.BoxGeometry(1, 1, 1)); }
  function torus(t) { const k = 't' + t + LO; return PG[k] || (PG[k] = new THREE.TorusGeometry(1, t, LO ? 4 : 6, LO ? 10 : 18)); }
  function partSph(key, ps, pl, ts, tl) { key += LO; return PG[key] || (PG[key] = new THREE.SphereGeometry(1, LO ? 9 : 18, LO ? 6 : 12, ps, pl, ts, tl)); }
  // extremidad torneada a lo largo de -y; prof = [[t (0 arriba..1 abajo), radio], ...]
  function limbGeo(len, prof, seg) {
    seg = LO ? 6 : seg;
    const key = 'l' + len + JSON.stringify(prof) + (seg || 10);
    if (PG[key]) return PG[key];
    const pts = [];
    const rb = prof[prof.length - 1][1], rt = prof[0][1];
    pts.push(new THREE.Vector2(0.0001, -len - rb * 0.55));
    pts.push(new THREE.Vector2(rb * 0.75, -len - rb * 0.38));
    for (let i = prof.length - 1; i >= 0; i--) pts.push(new THREE.Vector2(prof[i][1], -prof[i][0] * len));
    pts.push(new THREE.Vector2(rt * 0.75, rt * 0.38));
    pts.push(new THREE.Vector2(0.0001, rt * 0.55));
    return (PG[key] = new THREE.LatheGeometry(pts, seg || 10));
  }
  function latheGeo(key, prof, seg) {
    if (LO) { key += 'LO'; seg = 8; }
    if (PG[key]) return PG[key];
    return (PG[key] = new THREE.LatheGeometry(prof.map((p) => new THREE.Vector2(p[1], p[0])), seg || 14));
  }
  function shade(hex, k) { _c.set(hex); return new THREE.Color(Math.min(1, _c.r * k), Math.min(1, _c.g * k), Math.min(1, _c.b * k)).getHex(); }

  // cabeza esculpida: esfera deformada con mandíbula, barbilla y frente (una sola superficie suave)
  function headGeo(F) {
    const key = 'head' + F + LO;
    if (PG[key]) return PG[key];
    const g = new THREE.SphereGeometry(1, LO ? 10 : 26, LO ? 8 : 20);
    const P = g.attributes.position;
    for (let i = 0; i < P.count; i++) {
      let x = P.getX(i), y = P.getY(i), z = P.getZ(i);
      if (y < 0) {
        const d = -y;
        x *= 1 - (F ? 0.34 : 0.27) * Math.pow(d, 1.4);       // mandíbula más estrecha
        y *= F ? 1.12 : 1.18;                                   // cara más larga
        if (z < 0) z *= 1 + 0.12 * d - 0.08 * d * d;             // barbilla al frente
        else z *= 1 - 0.25 * d;                                  // nuca
      } else if (z < 0) z *= 1 - 0.1 * y * y;                    // frente algo plana
      if (z < 0 && Math.abs(x) > 0.45 && y > -0.2 && y < 0.35) z *= 0.97; // sienes
      P.setXYZ(i, x * 0.093, y * 0.112, z * 0.104);
    }
    g.computeVertexNormals();
    return (PG[key] = g);
  }
  const geoCacheH = new Map();
  function buildHumanGeos(s, lo) {
    const ck = s.id + (lo ? '_lo' : '');
    if (geoCacheH.has(ck)) return geoCacheH.get(ck);
    LO = !!lo;
    const F = !!s.female;
    const skin = s.skin, top = s.top, bottom = s.bottom, shoes = s.shoes || 0x2a2622, sole = s.sole || 0xe8e4dc;
    const lips = new THREE.Color(skin).lerp(new THREE.Color(0xa0474a), 0.45).getHex();
    const skinD = shade(skin, 0.86);
    const R = {};
    const shX = F ? 0.175 : 0.195; // hombro
    const hipX = F ? 0.095 : 0.09;

    // ---- PELVIS (en body, y=0.92) ----
    let b = new Builder();
    const pelv = F ? [[0.02, 0.15], [-0.06, 0.172], [-0.12, 0.16], [-0.17, 0.11], [-0.2, 0.02]] : [[0.02, 0.15], [-0.06, 0.158], [-0.12, 0.148], [-0.17, 0.1], [-0.2, 0.02]];
    b.add(latheGeo('pelv' + F, pelv), bottom, 0, 0, 0, 1, 1, 0.72);
    if (s.belt !== false) {
      b.add(cyl(16), s.beltColor || 0x2a1e16, 0, -0.01, 0, 0.156, 0.045, 0.156 * 0.74);
      b.add(cube(), 0xc8b070, 0, -0.01, -0.117, 0.05, 0.035, 0.012);
    }
    if (s.overalls) { b.add(cube(), top, 0, 0.0, -0.11, 0.2, 0.08, 0.01); }
    R.pelvis = b.build();

    // ---- TORSO (origen en cintura y=0.92) ----
    b = new Builder();
    const chest = F
      ? [[-0.02, 0.0001], [-0.02, 0.135], [0.08, 0.128], [0.2, 0.145], [0.32, 0.16], [0.42, 0.162], [0.48, 0.14], [0.52, 0.09], [0.54, 0.05], [0.545, 0.0001]]
      : [[-0.02, 0.0001], [-0.02, 0.148], [0.1, 0.152], [0.24, 0.178], [0.36, 0.196], [0.44, 0.196], [0.49, 0.165], [0.525, 0.1], [0.545, 0.055], [0.55, 0.0001]];
    b.add(latheGeo('chest' + F, chest, 16), top, 0, 0, 0, 1, 1, F ? 0.66 : 0.62);
    if (F) for (const sx of [-0.052, 0.052]) b.add(sph(12), top, sx, 0.32, -0.068, 0.056, 0.048, 0.034);
    // trapecios y deltoides
    for (const sx of [-1, 1]) {
      b.add(sph(14), s.armor ? s.armorColor : top, sx * (shX - 0.015), 0.465, 0, 0.06, 0.055, 0.062);
      b.add(sph(12), top, sx * 0.08, 0.51, 0.01, 0.07, 0.035, 0.05);
    }
    // cuello
    b.add(cyl(10), skin, 0, 0.6, 0.005, F ? 0.045 : 0.054, 0.14, F ? 0.045 : 0.054);
    if (!F) b.add(sph(8), skin, 0, 0.59, -0.035, 0.022, 0.035, 0.02); // nuez
    // cuello de la ropa
    if (s.collar) b.add(torus(0.35), s.collarColor || top, 0, 0.55, 0.005, 0.072, 0.072, 0.06, Math.PI / 2, 0, 0);
    // cremallera / botones
    if (s.zip) b.add(cube(), s.zip, 0, 0.27, F ? -0.112 : -0.124, 0.012, 0.48, 0.006);
    if (s.stripes) for (const sx of [-0.07, 0.07]) b.add(cube(), s.stripes, sx, 0.26, F ? -0.112 : -0.124, 0.018, 0.42, 0.006, 0, 0, 0, true);
    // chaleco táctico / armadura
    if (s.vest) {
      const vc = s.vest;
      b.add(latheGeo('vest' + F, chest.slice(1, 7).map((p) => [p[0], p[1] + 0.018]).concat([[0.42, 0.0001]]).map((p, i) => i === 0 ? [0.06, p[1]] : p), 14), vc, 0, 0, 0, 1, 1, F ? 0.7 : 0.66);
      for (const sx of [-0.075, 0, 0.075]) b.add(cube(), shade(vc, 0.82), sx, 0.18, -0.135, 0.06, 0.08, 0.03);
      b.add(cube(), shade(vc, 0.82), -0.08, 0.34, -0.14, 0.06, 0.05, 0.025);
    }
    if (s.armor) {
      const ac = s.armorColor;
      b.add(latheGeo('arm' + F, [[0.08, 0.0001], [0.08, 0.17], [0.22, 0.2], [0.36, 0.215], [0.45, 0.205], [0.5, 0.16], [0.5, 0.0001]], 12), ac, 0, 0, 0, 1, 1, 0.66);
      for (let i = 0; i < 3; i++) b.add(cube(), shade(ac, 1.25), 0, 0.14 + i * 0.1, -0.142, 0.22 - i * 0.02, 0.012, 0.012, 0, 0, 0, !!s.armorGlow);
      if (s.armorGlow) { b.add(cube(), s.armorGlow, -0.06, 0.3, -0.143, 0.012, 0.3, 0.008, 0, 0, 0.3, true); b.add(cube(), s.armorGlow, 0.07, 0.25, -0.143, 0.01, 0.22, 0.008, 0, 0, -0.4, true); }
    }
    if (s.overalls) {
      b.add(cube(), s.bottom, 0, 0.2, F ? -0.11 : -0.122, 0.2, 0.26, 0.02);
      for (const sx of [-0.07, 0.07]) { b.add(cube(), s.bottom, sx, 0.4, -0.115, 0.035, 0.24, 0.02, 0.18, 0, 0); b.add(cube(), s.bottom, sx, 0.38, 0.1, 0.035, 0.28, 0.02, -0.18, 0, 0); b.add(sph(6), 0xc8c8c8, sx, 0.31, -0.13, 0.012, 0.012, 0.008); }
      b.add(cube(), shade(s.bottom, 0.8), 0, 0.22, -0.134, 0.09, 0.07, 0.01);
    }
    if (s.hoodBack) b.add(sph(12), s.hoodBack, 0, 0.53, 0.09, 0.13, 0.08, 0.08);
    // mochila
    if (s.pack) {
      const pc = s.pack;
      b.add(cube(), pc, 0, 0.3, 0.155, 0.28, 0.36, 0.13);
      b.add(cyl(10), shade(pc, 0.85), 0, 0.12, 0.17, 0.14, 0.26, 0.06, 0, 0, Math.PI / 2);
      b.add(cube(), shade(pc, 0.8), 0, 0.33, 0.225, 0.2, 0.16, 0.02);
      for (const sx of [-0.09, 0.09]) b.add(cube(), shade(pc, 0.7), sx, 0.36, -0.08, 0.03, 0.3, 0.01, 0.15, 0, 0);
      if (s.packGlow) for (const sx of [-0.06, 0, 0.06]) b.add(sph(6), s.packGlow, sx, 0.42, 0.222, 0.014, 0.014, 0.01, 0, 0, 0, true);
    }
    R.torso = b.build();

    // ---- CABEZA (origen en la base del cráneo, y≈1.505) ----
    b = new Builder();
    const hs = F ? 0.95 : 1;
    // cráneo, mandíbula, pómulos
    b.add(headGeo(F), skin, 0, 0.125, 0.005, hs, hs, hs);
        // orejas
    for (const sx of [-1, 1]) { b.add(sph(10), skin, sx * 0.091 * hs, 0.118, 0.008, 0.012, 0.03, 0.022); b.add(sph(6), skinD, sx * 0.096 * hs, 0.118, 0.008, 0.005, 0.018, 0.012); }
    // nariz
    b.add(sph(10), skin, 0, 0.123, -0.097 * hs, 0.011, 0.03, 0.014, -0.25, 0, 0);
    b.add(sph(10), skin, 0, 0.104, -0.105 * hs, 0.0115, 0.0105, 0.012);
    for (const sx of [-1, 1]) b.add(sph(8), skin, sx * 0.0105, 0.1, -0.097 * hs, 0.0075, 0.0065, 0.0075);
    // ojos: esclerótica, iris, pupila, párpado
    const iris = s.eyes || 0x4a3020;
    for (const sx of [-1, 1]) {
      const ex = sx * 0.035 * hs, ey = 0.137, ez = -0.093 * hs;
      b.add(sph(10), skinD, ex, ey + 0.004, ez - 0.002, 0.021, 0.013, 0.012); // cuenca
      b.add(sph(10), 0xf4f1ea, ex, ey, ez - 0.003, 0.016, 0.0105, 0.011);
      b.add(sph(10), iris, ex, ey, ez - 0.0115, 0.0085, 0.0085, 0.004);
      b.add(sph(8), 0x080808, ex, ey, ez - 0.0145, 0.0042, 0.0042, 0.002);
      b.add(sph(6), 0xffffff, ex + 0.003, ey + 0.003, ez - 0.0158, 0.0016, 0.0016, 0.001);
      b.add(sph(10), skin, ex, ey + 0.0105, ez - 0.003, 0.018, 0.005, 0.012); // párpado
      // ceja
      b.add(cube(), s.brow || s.hairColor || 0x2a1a10, ex + sx * 0.002, ey + 0.021, ez - 0.006, 0.032, F ? 0.005 : 0.0075, 0.008, 0, 0, sx * -0.12);
      if (F) b.add(cube(), 0x1a1210, ex + sx * 0.004, ey + 0.009, ez - 0.012, 0.024, 0.0025, 0.004, 0, 0, sx * -0.08); // pestañas
    }
    // boca
    b.add(sph(10), lips, 0, 0.078, -0.098 * hs, 0.019, 0.0048, 0.007);
    b.add(sph(10), shade(lips, 1.05), 0, 0.0695, -0.096 * hs, 0.018, 0.006, 0.008);
    b.add(cube(), shade(lips, 0.55), 0, 0.0725, -0.103 * hs, 0.034, 0.0015, 0.002);
    // pelo
    const hc = s.hairColor || 0x2a1a10;
    const cap = (k) => b.add(partSph('hcap', 0, Math.PI * 2, 0, 1.32), hc, 0, 0.13, 0.008, 0.099 * hs * k, 0.12 * hs * k, 0.111 * hs * k);
    const backH = (k, tl) => b.add(partSph('hback' + tl, 0, Math.PI, 0, tl), hc, 0, 0.13, 0.008, 0.099 * hs * k, 0.12 * hs * k, 0.111 * hs * k);
    switch (s.hair) {
      case 'corto': cap(1.05); backH(1.04, 2.0); for (const sx of [-1, 1]) b.add(cube(), hc, sx * 0.088, 0.13, 0.0, 0.012, 0.05, 0.05); break;
      case 'rapado': cap(1.015); backH(1.01, 2.05); break;
      case 'largo':
        cap(1.06); backH(1.05, 2.2);
        b.add(sph(14), hc, 0, 0.0, 0.04, 0.1 * hs, 0.17, 0.065);
        for (const sx of [-1, 1]) b.add(sph(10), hc, sx * 0.085, 0.04, -0.005, 0.03, 0.13, 0.05);
        break;
      case 'coleta':
        cap(1.05); backH(1.04, 2.0);
        b.add(sph(8), hc, 0, 0.16, 0.115, 0.03, 0.03, 0.03);
        b.add(limbGeo(0.24, [[0, 0.035], [0.5, 0.032], [1, 0.012]], 8), hc, 0, 0.16, 0.13, 1, 1, 1, -0.35, 0, 0);
        break;
      case 'mono':
        cap(1.04); backH(1.035, 2.0);
        b.add(sph(10), hc, 0, 0.25, 0.04, 0.035, 0.04, 0.035);
        b.add(cyl(8), shade(hc, 0.6), 0, 0.225, 0.03, 0.02, 0.02, 0.02);
        break;
    }
    // barba
    if (s.beard) {
      b.add(partSph('beard', Math.PI, Math.PI, 1.75, 1.2), hc, 0, 0.072, -0.03, 0.075 * hs, 0.074, 0.079);
      b.add(sph(10), hc, 0, 0.042, -0.068, 0.031, 0.026, 0.026);
      b.add(sph(10), hc, 0, 0.0855, -0.1, 0.026, 0.0065, 0.009);
    }
    // accesorios de cabeza
    const ac = s.accColor || 0x222222;
    switch (s.acc) {
      case 'gorra':
        b.add(partSph('capc', 0, Math.PI * 2, 0, 1.45), ac, 0, 0.13, 0.005, 0.104, 0.122, 0.116);
        b.add(cyl(14), ac, 0, 0.162, -0.12, 0.075, 0.008, 0.06, 0.18, 0, 0);
        b.add(sph(6), shade(ac, 0.7), 0, 0.25, 0.005, 0.012, 0.008, 0.012);
        b.add(cube(), 0xffffff, 0, 0.2, -0.104, 0.04, 0.025, 0.005, -0.4, 0, 0);
        break;
      case 'orejas':
        b.add(PG.arc || (PG.arc = new THREE.TorusGeometry(1, 0.1, 6, 16, Math.PI)), ac, 0, 0.125, 0.0, 0.104, 0.128, 0.11, 0.15, 0, 0);
        for (const sx of [-1, 1]) { b.add(cone(4), ac, sx * 0.06, 0.27, -0.01, 0.035, 0.08, 0.02, 0, 0, sx * -0.3); b.add(cone(4), 0x1a1a1a, sx * 0.06, 0.265, -0.018, 0.02, 0.05, 0.01, 0, 0, sx * -0.3); }
        break;
      case 'tricornio':
        b.add(cyl(14), ac, 0, 0.215, 0.005, 0.1, 0.07, 0.11);
        b.add(new THREE.CylinderGeometry(1, 0.62, 1, 3, 1, true), ac, 0, 0.215, 0.005, 0.2, 0.06, 0.2, 0, Math.PI, 0);
        b.add(torus(0.08), 0xd8b04a, 0, 0.245, 0.005, 0.2, 0.2, 0.2, Math.PI / 2, 0, Math.PI / 6);
        break;
      case 'gafas':
        b.add(torus(0.12), 0x2a2a2a, 0, 0.19, 0.005, 0.1, 0.1, 0.11, Math.PI / 2 - 0.3, 0, 0);
        for (const sx of [-1, 1]) { b.add(cyl(12), 0x5a4a30, sx * 0.034, 0.205, -0.093, 0.025, 0.02, 0.025, Math.PI / 2 - 0.5, 0, 0); b.add(cyl(12), s.glow || 0x7dff6a, sx * 0.034, 0.21, -0.103, 0.019, 0.004, 0.019, Math.PI / 2 - 0.5, 0, 0, true); }
        break;
      case 'cinta':
        b.add(torus(0.12), ac, 0, 0.18, 0.008, 0.1, 0.1, 0.111, Math.PI / 2 - 0.1, 0, 0);
        b.add(cube(), ac, 0.0, 0.16, 0.13, 0.03, 0.1, 0.008, 0.4, 0, 0.2);
        b.add(sph(6), 0xffffff, 0, 0.183, -0.11, 0.015, 0.015, 0.004);
        break;
      case 'casco': {
        const hc2 = 0xf2f2f2;
        b.add(partSph('helm', 3 * Math.PI / 2 + 0.75, Math.PI * 2 - 1.5, 0, Math.PI * 0.78), hc2, 0, 0.12, 0.01, 0.16, 0.18, 0.165);
        b.add(torus(0.12), 0xd0d0d0, 0, 0.12, -0.02, 0.105, 0.135, 0.12, 0, 0, 0);
        b.add(partSph('visor', 3 * Math.PI / 2 - 0.85, 1.7, 0.18, 0.55), ac, 0, 0.12, 0.01, 0.168, 0.188, 0.172, 0, 0, 0, true);
        b.add(torus(0.18), 0xcfcfcf, 0, -0.03, 0.0, 0.13, 0.13, 0.12, Math.PI / 2, 0, 0);
        for (const sx of [-1, 1]) b.add(cyl(10), 0xbdbdbd, sx * 0.16, 0.12, 0.02, 0.025, 0.02, 0.025, 0, 0, Math.PI / 2);
        break;
      }
      case 'cuernos': {
        b.add(partSph('khelm', 0, Math.PI * 2, 0, 1.62), ac, 0, 0.13, 0.008, 0.108, 0.128, 0.12);
        b.add(cube(), shade(ac, 1.2), 0, 0.12, -0.12, 0.014, 0.075, 0.014);
        for (const sx of [-1, 1]) {
          b.add(cube(), ac, sx * 0.083, 0.07, -0.04, 0.02, 0.07, 0.08);
          b.add(PG.trunc || (PG.trunc = new THREE.CylinderGeometry(0.45, 1, 1, 8)), 0xe8dcc0, sx * 0.13, 0.24, 0.0, 0.026, 0.12, 0.026, 0, 0, sx * -0.9);
          b.add(cone(8), 0xc8b8a0, sx * 0.188, 0.311, 0.0, 0.0118, 0.075, 0.0118, 0, 0, sx * -0.25);
        }
        break;
      }
      case 'capucha':
        b.add(partSph('hood', 3 * Math.PI / 2 + 0.8, Math.PI * 2 - 1.6, 0, Math.PI * 0.68), s.hoodColor || top, 0, 0.11, 0.02, 0.13, 0.155, 0.14);
        b.add(torus(0.2), s.furColor || 0xf4f0e8, 0, 0.115, -0.065, 0.108, 0.135, 0.08, 0, 0, 0);
        break;
    }
    R.head = b.build();

    // ---- BRAZOS ----
    const ua = 0.29, fa = 0.255;
    const sleeveC = s.sleeve === 'none' ? skin : top;
    const fore = s.sleeve === 'long' ? top : skin;
    b = new Builder();
    b.add(limbGeo(ua, [[0, 0.052], [0.35, 0.05], [1, 0.039]]), skin);
    if (s.sleeve !== 'none') b.add(limbGeo(s.sleeve === 'long' ? ua : ua * 0.5, [[0, 0.06], [1, s.sleeve === 'long' ? 0.047 : 0.05]]), sleeveC);
    if (s.armor) b.add(partSph('pauld', 0, Math.PI * 2, 0, 1.4), s.armorColor, 0, 0.0, 0, 0.072, 0.06, 0.068);
    if (s.stripes && s.sleeve === 'long') b.add(cube(), s.stripes, 0, -ua / 2, 0.0, 0.1, 0.01, 0.1, 0, 0, 0, true);
    R.upperArm = b.build();
    b = new Builder();
    b.add(limbGeo(fa, [[0, 0.042], [0.3, 0.043], [1, 0.03]]), fore === top ? top : skin);
    if (s.sleeve === 'long') b.add(cyl(10), shade(top, 0.8), 0, -fa + 0.02, 0, 0.037, 0.035, 0.037);
    if (s.armor) b.add(limbGeo(fa * 0.7, [[0, 0.05], [1, 0.042]]), s.armorColor, 0, -fa * 0.25, 0);
    // mano: palma, dedos, pulgar
    const hcol = s.gloves || skin;
    b.add(sph(10), hcol, 0, -fa - 0.055, 0, 0.022, 0.05, 0.042);
    b.add(sph(10), hcol, 0, -fa - 0.115, -0.003, 0.018, 0.04, 0.038);
    b.add(limbGeo(0.05, [[0, 0.012], [1, 0.01]], 6), hcol, 0, -fa - 0.04, -0.035, 1, 1, 1, 0.7, 0, 0);
    if (s.gloves && s.glovesCuff) b.add(cyl(10), s.glovesCuff, 0, -fa - 0.005, 0, 0.042, 0.035, 0.042);
    R.foreArm = b.build();

    // ---- PIERNAS ----
    const th = 0.44, sh = 0.41;
    b = new Builder();
    const tw = F ? 0.092 : 0.088;
    b.add(limbGeo(th, [[0, tw], [0.3, tw * 0.9], [0.8, 0.06], [1, 0.054]], 12), s.shorts ? skin : bottom);
    if (s.shorts) b.add(limbGeo(th * 0.45, [[0, tw + 0.01], [1, tw * 0.95]], 12), bottom);
    if (s.pockets) b.add(cube(), shade(bottom, 0.85), 0, -0.22, -0.078, 0.09, 0.1, 0.03);
    if (s.armor) b.add(partSph('tasset', Math.PI, Math.PI, 0.3, 1.2), s.armorColor, 0, -0.12, 0, 0.1, 0.16, 0.1);
    R.thigh = b.build();
    b = new Builder();
    const bootTop = s.boots ? 0.55 : 0;
    b.add(limbGeo(sh, [[0, 0.054], [0.25, 0.06], [0.55, 0.05], [1, 0.037]], 12), s.shorts ? skin : bottom);
    if (s.boots) b.add(limbGeo(sh * bootTop, [[0, 0.058], [1, 0.05]], 12), shoes, 0, -sh * (1 - bootTop), 0);
    else b.add(cyl(10), s.sock || 0xf0f0f0, 0, -sh + 0.015, 0, 0.041, 0.04, 0.041);
    if (s.armor) b.add(sph(10), shade(s.armorColor, 1.2), 0, 0.0, -0.04, 0.05, 0.05, 0.03);
    // zapato
    b.add(sph(12), shoes, 0, -sh - 0.03, -0.045, 0.054, 0.048, 0.13);
    b.add(cube(), sole, 0, -sh - 0.067, -0.045, 0.1, 0.022, 0.27);
    if (!s.boots) b.add(cube(), 0xffffff, 0, -sh - 0.02, -0.11, 0.06, 0.004, 0.04, -0.4, 0, 0);
    R.shin = b.build();
    R.dims = { shX, hipX, ua, fa, th, sh };
    geoCacheH.set(ck, R);
    LO = false;
    return R;
  }

  function segMesh(parent, geos, out) {
    if (geos.main) { const m = new THREE.Mesh(geos.main, humanMat); m.castShadow = true; parent.add(m); out.push(m); }
    if (geos.glow) { const m = new THREE.Mesh(geos.glow, glowMat); parent.add(m); out.push(m); }
  }
  G.makeCharacter = function (skinId) {
    const s = G.skinById(skinId);
    const R = buildHumanGeos(s), RL = buildHumanGeos(s, true);
    const hi = [], lo = [];
    const D = R.dims;
    const root = new THREE.Group();
    const body = new THREE.Group(); root.add(body);
    const pelvis = new THREE.Group(); pelvis.position.y = 0.92; body.add(pelvis);
    segMesh(pelvis, R.pelvis, hi); segMesh(pelvis, RL.pelvis, lo);
    const legs = [], knees = [];
    for (const sx of [-1, 1]) {
      const hip = new THREE.Group(); hip.position.set(sx * D.hipX, -0.04, 0); pelvis.add(hip);
      segMesh(hip, R.thigh, hi); segMesh(hip, RL.thigh, lo);
      const knee = new THREE.Group(); knee.position.y = -D.th; hip.add(knee);
      segMesh(knee, R.shin, hi); segMesh(knee, RL.shin, lo);
      legs.push(hip); knees.push(knee);
    }
    const torso = new THREE.Group(); torso.position.y = 0.92; body.add(torso);
    segMesh(torso, R.torso, hi); segMesh(torso, RL.torso, lo);
    const arms = [], elbows = [];
    let hand = null;
    for (const sx of [-1, 1]) {
      const shg = new THREE.Group(); shg.position.set(sx * D.shX, 0.47, 0); torso.add(shg);
      segMesh(shg, R.upperArm, hi); segMesh(shg, RL.upperArm, lo);
      const el = new THREE.Group(); el.position.y = -D.ua; shg.add(el);
      segMesh(el, R.foreArm, hi); segMesh(el, RL.foreArm, lo);
      arms.push(shg); elbows.push(el);
      if (sx > 0) { hand = new THREE.Group(); hand.position.set(0, -D.fa - 0.08, -0.005); el.add(hand); }
    }
    const head = new THREE.Group(); head.position.y = 0.585; torso.add(head);
    segMesh(head, R.head, hi); segMesh(head, RL.head, lo);
    const gun = new THREE.Group(); gun.position.set(0.16, 0.3, -0.42); torso.add(gun);
    root.userData = { body, legs, knees, arms, elbows, torso, head, gun, hand, pelvis, phase: Math.random() * 6, hi, lo, isLo: false, skin: s.id, gunKey: '', breath: Math.random() * 6 };
    for (const m of lo) m.visible = false;
    return root;
  };
  G.setCharLOD = function (ch, lo) {
    const u = ch.userData;
    if (u.isLo === lo) return;
    u.isLo = lo;
    for (const m of u.hi) m.visible = !lo;
    for (const m of u.lo) m.visible = lo;
  };

  // pose de conducir (sentado)
  G.sitPose = function (ch) {
    const u = ch.userData;
    for (let i = 0; i < 2; i++) { u.legs[i].rotation.set(1.45, 0, i ? -0.06 : 0.06); u.knees[i].rotation.x = -1.35; }
    u.arms[0].rotation.set(0.95, 0, 0.18); u.arms[1].rotation.set(0.95, 0, -0.18);
    u.elbows[0].rotation.x = 0.5; u.elbows[1].rotation.x = 0.5;
    u.torso.rotation.x = -0.12; u.body.position.y = 0;
  };

  // pose y animación del personaje (con codos y rodillas)
  G.animateCharacter = function (ch, dt, st) {
    const u = ch.userData;
    const speed = st.speed || 0;
    const run = Math.min(1, speed / 6.5);
    u.phase += dt * (2.2 + speed * 1.15);
    u.breath += dt * 1.6;
    const ph = u.phase, amp = Math.min(1, speed / 4);
    const sw = Math.sin(ph) * (0.38 + run * 0.22) * amp;
    const air = st.air;
    const L = u.legs, K = u.knees, A = u.arms, E = u.elbows;
    // piernas: el muslo oscila; la rodilla se dobla cuando la pierna va hacia atrás y al levantarla
    for (let i = 0; i < 2; i++) {
      const s = i === 0 ? 1 : -1;
      const swing = sw * s;
      L[i].rotation.set(swing, 0, i ? -0.03 : 0.03);
      K[i].rotation.x = -(0.08 + amp * (0.3 + run * 0.8) * Math.max(0, Math.cos(ph) * s));
    }
    u.torso.rotation.set(-0.06 * run, Math.sin(ph) * 0.06 * amp, 0);
    u.pelvis.rotation.y = -Math.sin(ph) * 0.07 * amp;
    if (air) { L[0].rotation.x = 0.55; K[0].rotation.x = -0.9; L[1].rotation.x = -0.15; K[1].rotation.x = -0.45; }
    const breath = Math.sin(u.breath) * 0.012;
    if (st.glide) {
      A[0].rotation.set(2.9, 0, 0.3); A[1].rotation.set(2.9, 0, -0.3); E[0].rotation.x = 0.35; E[1].rotation.x = 0.35;
      L[0].rotation.x = 0.25; L[1].rotation.x = 0.1; K[0].rotation.x = -0.4; K[1].rotation.x = -0.25;
    } else if (st.freefall) {
      A[0].rotation.set(0.4, 0, -1.25); A[1].rotation.set(0.4, 0, 1.25); E[0].rotation.x = 0.5; E[1].rotation.x = 0.5;
      L[0].rotation.set(-0.15, 0, 0.25); L[1].rotation.set(-0.15, 0, -0.25); K[0].rotation.x = -0.9; K[1].rotation.x = -0.9;
      u.torso.rotation.x = 0;
    } else if (st.armed) {
      const p = G.clamp(st.pitch || 0, -1, 1) * 0.75;
      // brazo derecho (+x) al gatillo, izquierdo sujeta el guardamanos
      A[1].rotation.set(0.75 + p, 0, -0.08); E[1].rotation.x = 1.0;
      A[0].rotation.set(1.2 + p, 0.2, 0.4); E[0].rotation.x = 0.55;
      u.gun.rotation.x = p;
      u.gun.position.set(0.16, 0.3 + Math.sin(p) * 0.28, -0.42 + (1 - Math.cos(p)) * 0.2);
      u.torso.rotation.y += 0.12;
    } else {
      A[0].rotation.set(-sw * 0.9 + breath, 0, 0.1); A[1].rotation.set(sw * 0.9 + breath, 0, -0.1);
      E[0].rotation.x = 0.2 + Math.max(0, -sw) * 0.6 + run * 0.7; E[1].rotation.x = 0.2 + Math.max(0, sw) * 0.6 + run * 0.7;
      if (st.swing > 0) { const k = 1 - st.swing; A[1].rotation.set(2.4 - k * 2.6, 0, -0.2); E[1].rotation.x = 0.3 + k * 0.4; }
    }
    u.head.rotation.set(G.clamp(st.pitch || 0, -0.6, 0.6) * 0.5, -u.torso.rotation.y * 0.8, 0);
    u.body.position.y = air ? 0 : -Math.abs(Math.cos(ph)) * 0.035 * amp + breath * 0.3;
  };

  G.makePickInHand = function () { const p = G.makeWeapon('pico'); p.rotation.x = 0.55; p.position.set(0, 0.02, 0.1); return p; };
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
    furia: { name: 'Furia GT', color: 0xc8101a, top: 36, accel: 16, wheelR: 0.35, track: 0.86, base: 1.42, mass: 1, grip: 10.5 },
    rayo: { name: 'Rayo S', color: 0xf2b800, top: 33, accel: 17.5, wheelR: 0.34, track: 0.86, base: 1.4, mass: 0.95, grip: 11 },
    toro: { name: 'Toro 4x4', color: 0x2f5d8a, top: 27, accel: 11.5, wheelR: 0.46, track: 0.92, base: 1.55, mass: 1.4, grip: 8 }
  };
  // perfil lateral suave: interpola una lista de puntos con una curva Catmull-Rom cerrada
  function smoothProfile(pts, n) {
    const v = pts.map(([x, y]) => new THREE.Vector2(x, y));
    const curve = new THREE.SplineCurve(v.concat([v[0]]));
    return curve.getPoints(n).map((p) => [p.x, p.y]);
  }
  let _plate = null;
  function plateMat() {
    if (_plate) return _plate;
    const c = document.createElement('canvas'); c.width = 128; c.height = 32;
    const g = c.getContext('2d');
    g.fillStyle = '#f4f4ee'; g.fillRect(0, 0, 128, 32); g.fillStyle = '#1d4fa8'; g.fillRect(0, 0, 14, 32);
    g.strokeStyle = '#222'; g.lineWidth = 2; g.strokeRect(1, 1, 126, 30);
    g.fillStyle = '#111'; g.font = 'bold 22px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('IR 2026', 70, 17);
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding;
    return (_plate = new THREE.MeshBasicMaterial({ map: t }));
  }
  const carMats = {};
  G.makeCar = function (model) {
    const spec = G.CAR_MODELS[model];
    const root = new THREE.Group();
    const body = new THREE.Group(); root.add(body);
    // materiales físicos: reflejan el cielo (mapa de entorno de la escena)
    const pkey = 'car' + spec.color;
    if (!carMats[pkey]) carMats[pkey] = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(spec.color).convertSRGBToLinear(), metalness: 0.15, roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.07, envMapIntensity: 0.4 });
    const paint = carMats[pkey];
    const glass = carMats.glass || (carMats.glass = new THREE.MeshPhysicalMaterial({ color: 0x0e1822, metalness: 0.2, roughness: 0.04, transparent: true, opacity: 0.55, envMapIntensity: 1.6 }));
    const black = mat(0x141518, { shininess: 25 });
    const trim = carMats.trim || (carMats.trim = new THREE.MeshStandardMaterial({ color: 0x1c1d20, metalness: 0.3, roughness: 0.45 }));
    const chrome = carMats.chrome || (carMats.chrome = new THREE.MeshStandardMaterial({ color: 0xe6eaee, metalness: 1, roughness: 0.12 }));
    const seatM = mat(model === 'toro' ? 0x6a5a48 : 0x1e1e22, { shininess: 10 });
    const hl = new THREE.MeshBasicMaterial({ color: 0xfffbe8 });
    const tlOff = new THREE.MeshLambertMaterial({ color: 0x8a1010, emissive: 0x3a0000 });
    const tlOn = new THREE.MeshBasicMaterial({ color: 0xff2a2a });
    const brakeLights = [];
    const isToro = model === 'toro';
    let zF, zR, yL, halfW;
    if (isToro) {
      halfW = 0.98;
      body.add(extrude(smoothProfile([[2.55, 0.5], [2.6, 1.05], [2.2, 1.22], [1.3, 1.3], [-2.5, 1.32], [-2.6, 1.0], [-2.55, 0.5], [-1.6, 0.42], [1.6, 0.42]], 60), 1.9, paint, true));
      // cabina con pilares y cristales
      body.add(extrude([[1.25, 1.28], [0.75, 1.98], [-0.9, 2.0], [-1.05, 1.3]], 1.78, glass, false));
      for (const sx of [-0.88, 0.88]) {
        part(bgeo(0.06, 0.78, 0.1), paint, sx, 1.63, -1.0, body).rotation.x = -0.65;
        part(bgeo(0.06, 0.72, 0.1), paint, sx, 1.64, 0.0, body);
        part(bgeo(0.06, 0.7, 0.1), paint, sx, 1.64, 0.98, body);
      }
      part(bgeo(1.84, 0.08, 1.75), paint, 0, 2.02, -0.07, body);
      // baca, defensa, rueda de repuesto
      for (const sx of [-0.7, 0.7]) part(bgeo(0.05, 0.05, 1.6), chrome, sx, 2.12, -0.05, body);
      for (let i = 0; i < 4; i++) part(bgeo(1.45, 0.04, 0.04), chrome, 0, 2.13, -0.7 + i * 0.45, body);
      part(bgeo(1.6, 0.08, 0.08), chrome, 0, 0.75, -2.78, body); part(bgeo(1.6, 0.08, 0.08), chrome, 0, 1.0, -2.78, body);
      for (const sx of [-0.6, 0.6]) part(bgeo(0.08, 0.5, 0.08), chrome, sx, 0.8, -2.74, body);
      const spare = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.26, 18), black); spare.rotation.x = Math.PI / 2; spare.position.set(0, 1.0, 2.75); body.add(spare);
      part(bgeo(2.1, 0.3, 0.2), trim, 0, 0.55, -2.65, body);
      part(bgeo(2.05, 0.2, 0.18), trim, 0, 0.55, 2.62, body);
      // pasos de rueda negros
      for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) part(bgeo(0.12, 0.18, 1.2), black, sx * 1.0, 1.0, sz * spec.base, body);
      zF = -2.62; zR = 2.62; yL = 1.0;
    } else {
      halfW = 0.96;
      const low = model === 'furia';
      const prof = low
        ? [[2.42, 0.36], [2.48, 0.52], [2.2, 0.66], [1.4, 0.78], [0.6, 0.86], [-0.2, 0.92], [-1.7, 0.95], [-2.3, 0.9], [-2.42, 0.6], [-2.38, 0.36], [-1.9, 0.28], [0, 0.26], [1.9, 0.28]]
        : [[2.38, 0.36], [2.45, 0.56], [2.1, 0.72], [1.3, 0.84], [0.5, 0.92], [-0.4, 0.98], [-1.7, 1.0], [-2.28, 0.94], [-2.4, 0.62], [-2.36, 0.36], [-1.9, 0.28], [0, 0.27], [1.9, 0.28]];
      body.add(extrude(smoothProfile(prof, 90), 1.86, paint, true));
      const gh = low ? [[0.62, 0.86], [0.05, 1.2], [-0.5, 1.26], [-1.15, 1.22], [-1.75, 0.94]] : [[0.55, 0.92], [-0.05, 1.28], [-0.6, 1.33], [-1.3, 1.3], [-1.85, 0.98]];
      const ghs = smoothProfile(gh.concat([[-1.6, 0.9], [0.4, 0.88]]), 50);
      body.add(extrude(ghs, 1.46, glass, false));
      // techo pintado y pilares (sobre el cristal)
      const roofY = low ? 1.24 : 1.31;
      part(bgeo(1.36, 0.05, 0.75), paint, 0, roofY, low ? 0.15 : 0.1, body);
      for (const sx of [-0.72, 0.72]) {
        const a = part(bgeo(0.05, 0.05, 0.75), paint, sx, roofY - 0.18, low ? -0.33 : -0.4, body); a.rotation.x = -0.55; a.scale.y = 1;
        part(bgeo(0.05, 0.36, 0.08), paint, sx, roofY - 0.18, low ? -0.12 : -0.15, body);
        const c = part(bgeo(0.05, 0.05, 0.7), paint, sx, roofY - 0.2, low ? 0.85 : 0.95, body); c.rotation.x = 0.55;
      }
      // líneas de puertas, manillas, faldones, difusor, rejilla, splitter
      for (const sx of [-1, 1]) {
        part(bgeo(0.01, 0.5, 0.02), black, sx * 0.995, 0.6, -0.45, body);
        part(bgeo(0.01, 0.42, 0.02), black, sx * 0.995, 0.62, 0.75, body);
        part(bgeo(0.02, 0.04, 0.16), chrome, sx * 1.0, 0.78, 0.55, body);
        part(bgeo(0.06, 0.08, 3.4), black, sx * 0.97, 0.3, 0, body);
        // retrovisor
        part(bgeo(0.06, 0.05, 0.12), black, sx * 0.98, 0.94, -0.55, body);
        part(bgeo(0.2, 0.12, 0.16), paint, sx * 1.1, 0.98, -0.58, body);
        part(bgeo(0.01, 0.09, 0.12), chrome, sx * 1.1, 0.98, -0.5, body);
        // tomas de aire laterales
        part(bgeo(0.03, 0.18, 0.5), black, sx * 0.99, 0.6, 1.2, body);
      }
      part(bgeo(1.5, 0.22, 0.05), black, 0, 0.42, -2.47, body); // rejilla
      for (let i = -3; i <= 3; i++) part(bgeo(0.02, 0.2, 0.06), trim, i * 0.2, 0.42, -2.48, body);
      part(bgeo(1.86, 0.05, 0.25), black, 0, 0.27, -2.4, body); // splitter
      part(bgeo(1.4, 0.16, 0.18), black, 0, 0.32, 2.38, body); // difusor
      for (let i = -2; i <= 2; i++) part(bgeo(0.02, 0.16, 0.2), trim, i * 0.25, 0.32, 2.4, body);
      // escapes dobles
      for (const sx of [-0.55, 0.55]) { const ex = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.25, 10), chrome); ex.rotation.x = Math.PI / 2; ex.position.set(sx, 0.32, 2.44); body.add(ex); }
      // alerón
      if (low) { part(bgeo(1.8, 0.05, 0.36), black, 0, 1.15, 2.15, body); for (const sx of [-0.55, 0.55]) part(bgeo(0.06, 0.24, 0.1), black, sx, 1.02, 2.15, body); }
      else part(bgeo(1.6, 0.04, 0.26), paint, 0, 1.02, 2.22, body);
      zF = -2.44; zR = 2.36; yL = 0.6;
    }
    // interior: asientos, salpicadero y volante (se ven a través del cristal)
    const seatY = isToro ? 0.95 : 0.42;
    for (const sx of [-0.4, 0.4]) {
      part(bgeo(0.5, 0.12, 0.5), seatM, sx, seatY + 0.08, 0.25, body);
      const back = part(bgeo(0.5, 0.62, 0.12), seatM, sx, seatY + 0.42, 0.52, body); back.rotation.x = -0.18;
      part(bgeo(0.28, 0.16, 0.1), seatM, sx, seatY + 0.8, 0.58, body);
    }
    part(bgeo(1.6, 0.22, 0.4), trim, 0, seatY + 0.42, isToro ? -0.95 : -0.5, body);
    const wheelS = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.025, 6, 16), black);
    wheelS.position.set(-0.4, seatY + 0.5, isToro ? -0.68 : -0.24); wheelS.rotation.x = -0.35; body.add(wheelS);
    part(bgeo(0.04, 0.04, 0.3), black, -0.4, seatY + 0.46, isToro ? -0.8 : -0.36, body).rotation.x = -0.35;
    // faros, pilotos (se encienden al frenar) y matrículas
    for (const sx of [-1, 1]) {
      const hx = sx * (halfW - 0.3);
      part(bgeo(0.44, 0.12, 0.06), glass, hx, yL, zF, body);
      part(bgeo(0.16, 0.08, 0.04), hl, hx - sx * 0.1, yL, zF - 0.01, body);
      part(bgeo(0.16, 0.08, 0.04), hl, hx + sx * 0.1, yL, zF - 0.01, body);
      part(bgeo(0.36, 0.02, 0.04), hl, hx, yL - 0.08, zF - 0.01, body); // luz diurna
      const t1 = part(bgeo(0.46, 0.09, 0.05), tlOff, hx, yL + (isToro ? 0.0 : 0.2), zR, body);
      brakeLights.push(t1);
    }
    if (!isToro) { const strip = part(bgeo(1.0, 0.03, 0.04), tlOff, 0, 0.8, zR - 0.01, body); brakeLights.push(strip); }
    const plate = plateMat();
    const pf = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.13), plate); pf.position.set(0, isToro ? 0.62 : 0.34, zF - 0.06); pf.rotation.y = Math.PI; body.add(pf);
    const pr = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.13), plate); pr.position.set(0, isToro ? 0.72 : 0.52, zR + 0.04); body.add(pr);
    const revL = part(bgeo(0.12, 0.06, 0.04), new THREE.MeshBasicMaterial({ color: 0xffffff }), 0, (isToro ? 0.72 : 0.52) + 0.12, zR + 0.03, body); revL.visible = false;
    // ruedas: neumático, llanta de 5 radios, disco y pinza de freno roja
    const wheels = [];
    const R = spec.wheelR;
    const tyreGeo = new THREE.CylinderGeometry(R, R, 0.28, 22); tyreGeo.rotateZ(Math.PI / 2);
    const wallGeo = new THREE.TorusGeometry(R * 0.82, R * 0.16, 6, 20); wallGeo.rotateY(Math.PI / 2);
    const rimGeo = new THREE.CylinderGeometry(R * 0.66, R * 0.66, 0.24, 18); rimGeo.rotateZ(Math.PI / 2);
    const discGeo = new THREE.CylinderGeometry(R * 0.52, R * 0.52, 0.04, 16); discGeo.rotateZ(Math.PI / 2);
    const rimM = isToro ? mat(0x3a3d42, { shininess: 60 }) : mat(0xc8ccd2, { shininess: 140, specular: 0xffffff });
    const darkRim = mat(0x2a2c30, { shininess: 40 });
    const caliper = mat(isToro ? 0x5a5a5a : 0xd8261a, { shininess: 60 });
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const piv = new THREE.Group(); piv.position.set(sx * spec.track, R, sz * spec.base); root.add(piv);
      // pinza fija (no gira con la rueda)
      part(bgeo(0.08, R * 0.5, R * 0.36), caliper, sx * -0.06, R * 0.32, 0, piv);
      const wm = new THREE.Group(); piv.add(wm);
      const t = new THREE.Mesh(tyreGeo, black); t.castShadow = true; wm.add(t);
      for (const s2 of [-1, 1]) { const w2 = new THREE.Mesh(wallGeo, black); w2.position.x = s2 * 0.13; wm.add(w2); }
      wm.add(new THREE.Mesh(rimGeo, darkRim));
      const disc = new THREE.Mesh(discGeo, mat(0x8a8d92, { shininess: 80 })); disc.position.x = sx * -0.04; wm.add(disc);
      for (let k = 0; k < 5; k++) {
        const sp = new THREE.Mesh(bgeo(0.05, R * 1.22, 0.07), rimM);
        sp.position.x = sx * 0.11; sp.rotation.x = (k / 5) * Math.PI * 2; wm.add(sp);
      }
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.16, R * 0.16, 0.05, 10), rimM); hub.rotation.z = Math.PI / 2; hub.position.x = sx * 0.13; wm.add(hub);
      wheels.push({ piv, wm, front: sz < 0 });
    }
    root.userData = { body, wheels, spec, brakeLights, tlOn, tlOff, revL };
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

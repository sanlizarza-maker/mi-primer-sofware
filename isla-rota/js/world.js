/* Isla Rota - el mapa: terreno, la grieta, aeropuerto, ciudad, colisiones y rayos */
'use strict';
(function () {
  const G = window.G;
  const HALF = 600, R = 540, N = 240, STEP = (HALF * 2) / N;
  G.HALF = HALF;
  G.WATER_Y = 0;

  // ---------------- Zonas aplanadas y puntos de interés ----------------
  const ZONES = [
    { id: 'aeropuerto', x0: 30, x1: 370, z0: 110, z1: 270, min: 4, blend: 30 },
    { id: 'ciudad', x0: -250, x1: -60, z0: 30, z1: 230, min: 5, blend: 30 },
    { id: 'pueblo', x0: 80, x1: 185, z0: -105, z1: -20, min: 4, blend: 25 },
    { id: 'granja', x0: 135, x1: 235, z0: -305, z1: -210, min: 4, blend: 25 },
    { id: 'muelle', x0: 355, x1: 430, z0: -155, z1: -85, min: 2.6, max: 2.6, blend: 25 },
    { id: 'faro', x0: -228, x1: -182, z0: -455, z1: -410, min: 5, blend: 18 },
    { id: 'cumbre', x0: -312, x1: -288, z0: -192, z1: -168, min: 5, blend: 14 }
  ];
  G.POIS = [
    { name: 'Aeropuerto Rota', x: 200, z: 190 },
    { name: 'Ciudad Quebrada', x: -155, z: 130 },
    { name: 'Pueblo Quieto', x: 132, z: -62 },
    { name: 'Granja Ventosa', x: 185, z: -258 },
    { name: 'Muelle Salado', x: 400, z: -120 },
    { name: 'Faro Partido', x: -205, z: -432 },
    { name: 'Cumbre Rota', x: -300, z: -180 },
    { name: 'Bosque Hueco', x: -330, z: 300 },
    { name: 'La Grieta', x: 10, z: -150 }
  ];
  const BRIDGES_Z = [150, -60, -300, 380];

  G.crackX = (z) => -15 + 22 * Math.sin(z / 85) + 8 * Math.sin(z / 31);

  function natural(x, z) {
    const d = Math.hypot(x, z);
    const ang = Math.atan2(z, x);
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const rr = R * (1 + 0.11 * G.noise(ca * 2 + 5, sa * 2 + 5) + 0.05 * G.noise(ca * 6 + 9, sa * 6 + 9));
    const t = d / rr;
    const mask = 1 - G.smooth(0.8, 1.0, t);
    let land = 5 + 13 * (G.fbm(x * 0.0045, z * 0.0045, 4) + 0.5);
    land += 78 * Math.exp(-((x + 300) * (x + 300) + (z + 180) * (z + 180)) / (2 * 85 * 85));
    land += 18 * Math.exp(-((x - 260) * (x - 260) + (z + 330) * (z + 330)) / (2 * 60 * 60));
    return G.lerp(-14, land, mask);
  }
  function rectDist(x, z, zn) {
    const dx = Math.max(zn.x0 - x, 0, x - zn.x1), dz = Math.max(zn.z0 - z, 0, z - zn.z1);
    return Math.hypot(dx, dz);
  }
  function analytic(x, z) {
    let h = natural(x, z);
    for (const zn of ZONES) {
      const f = 1 - G.smooth(0, zn.blend, rectDist(x, z, zn));
      if (f > 0) h = G.lerp(h, zn.h, f);
    }
    // la grieta que parte la isla
    const cd = Math.abs(x - G.crackX(z));
    if (cd < 24 && h > -4) {
      const f = 1 - G.smooth(8, 24, cd);
      h = G.lerp(h, -4.5, f);
    }
    return h;
  }

  // ---------------- Malla de alturas (física = lo que se ve) ----------------
  let H = null;
  G.groundH = function (x, z) {
    const gx = (x + HALF) / STEP, gz = (z + HALF) / STEP;
    if (gx < 0 || gz < 0 || gx >= N || gz >= N) return -14;
    const i = Math.floor(gx), j = Math.floor(gz);
    const fx = gx - i, fz = gz - j;
    const W = N + 1;
    const h00 = H[j * W + i], h10 = H[j * W + i + 1], h01 = H[(j + 1) * W + i], h11 = H[(j + 1) * W + i + 1];
    if (fx + fz < 1) return h00 + (h10 - h00) * fx + (h01 - h00) * fz;
    return h11 + (h01 - h11) * (1 - fx) + (h10 - h11) * (1 - fz);
  };
  G.groundNormal = function (x, z, out) {
    const e = 1.5;
    const hx = G.groundH(x + e, z) - G.groundH(x - e, z);
    const hz = G.groundH(x, z + e) - G.groundH(x, z - e);
    out.set(-hx, 2 * e, -hz).normalize();
    return out;
  };

  // ---------------- Colisiones: cajas en rejilla ----------------
  const CELL = 16;
  let grid = new Map(), stamp = 1;
  G.boxes = [];
  G.ramps = [];
  const key = (ix, iz) => (ix + 200) * 1000 + (iz + 200);
  G.addBox = function (b) {
    b.stamp = 0;
    G.boxes.push(b);
    b.cells = [];
    for (let ix = Math.floor(b.minX / CELL); ix <= Math.floor(b.maxX / CELL); ix++)
      for (let iz = Math.floor(b.minZ / CELL); iz <= Math.floor(b.maxZ / CELL); iz++) {
        const k = key(ix, iz);
        let arr = grid.get(k);
        if (!arr) { arr = []; grid.set(k, arr); }
        arr.push(b); b.cells.push(k);
      }
    return b;
  };
  G.removeBox = function (b) {
    for (const k of b.cells || []) { const arr = grid.get(k); if (arr) { const i = arr.indexOf(b); if (i >= 0) arr.splice(i, 1); } }
    const i = G.boxes.indexOf(b); if (i >= 0) G.boxes.splice(i, 1);
    b.removed = true;
  };
  G.queryBoxes = function (minX, minZ, maxX, maxZ, cb) {
    stamp++;
    for (let ix = Math.floor(minX / CELL); ix <= Math.floor(maxX / CELL); ix++)
      for (let iz = Math.floor(minZ / CELL); iz <= Math.floor(maxZ / CELL); iz++) {
        const arr = grid.get(key(ix, iz));
        if (!arr) continue;
        for (const b of arr) { if (b.stamp === stamp) continue; b.stamp = stamp; cb(b); }
      }
  };
  G.rampSurface = function (r, x, z) {
    if (x < r.minX || x > r.maxX || z < r.minZ || z > r.maxZ) return null;
    let t;
    if (r.dir === 0) t = (z - r.minZ) / 4; else if (r.dir === 1) t = (r.maxX - x) / 4;
    else if (r.dir === 2) t = (r.maxZ - z) / 4; else t = (x - r.minX) / 4;
    return r.minY + G.clamp(t, 0, 1) * 4;
  };
  // altura de la superficie más alta bajo (x,z) que no esté por encima de y+tol
  G.surfaceH = function (x, z, y, tol) {
    let best = G.groundH(x, z);
    const lim = y + (tol === undefined ? 0.7 : tol);
    G.queryBoxes(x - 0.1, z - 0.1, x + 0.1, z + 0.1, (b) => {
      if (x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ && b.maxY <= lim && b.maxY > best) best = b.maxY;
    });
    for (const r of G.ramps) { const s = G.rampSurface(r, x, z); if (s !== null && s <= lim && s > best) best = s; }
    if (G.slopes) { const s = G.slopeH(x, z); if (s <= lim + 0.5 && s > best) best = s; }
    return best;
  };

  // ---------------- Rayos ----------------
  function rayBox(ox, oy, oz, dx, dy, dz, b, maxT) {
    let tmin = 0, tmax = maxT;
    const o = [ox, oy, oz], d = [dx, dy, dz], mn = [b.minX, b.minY, b.minZ], mx = [b.maxX, b.maxY, b.maxZ];
    for (let a = 0; a < 3; a++) {
      if (Math.abs(d[a]) < 1e-9) { if (o[a] < mn[a] || o[a] > mx[a]) return -1; }
      else {
        let t1 = (mn[a] - o[a]) / d[a], t2 = (mx[a] - o[a]) / d[a];
        if (t1 > t2) { const tt = t1; t1 = t2; t2 = tt; }
        if (t1 > tmin) tmin = t1; if (t2 < tmax) tmax = t2;
        if (tmin > tmax) return -1;
      }
    }
    return tmin;
  }
  function rayRamp(ox, oy, oz, dx, dy, dz, r, maxT) {
    // plano inclinado: y = minY + 4*t(x,z)
    let a = 0, c = 0, k;
    if (r.dir === 0) { c = 1; k = -r.minZ; } else if (r.dir === 1) { a = -1; k = r.maxX; } else if (r.dir === 2) { c = -1; k = r.maxZ; } else { a = 1; k = -r.minX; }
    // y - minY - (a*x + c*z + k) = 0
    const denom = dy - (a * dx + c * dz);
    if (Math.abs(denom) < 1e-6) return -1;
    const t = (r.minY + a * ox + c * oz + k - oy) / denom;
    if (t < 0 || t > maxT) return -1;
    const px = ox + dx * t, pz = oz + dz * t;
    if (px < r.minX || px > r.maxX || pz < r.minZ || pz > r.maxZ) return -1;
    return t;
  }
  G.raycast = function (ox, oy, oz, dx, dy, dz, maxT, skipTerrain, hitGlass) {
    let best = maxT, hit = null;
    // DDA en la rejilla XZ
    let ix = Math.floor(ox / CELL), iz = Math.floor(oz / CELL);
    const stepX = dx > 0 ? 1 : -1, stepZ = dz > 0 ? 1 : -1;
    const tDX = Math.abs(dx) > 1e-9 ? Math.abs(CELL / dx) : Infinity, tDZ = Math.abs(dz) > 1e-9 ? Math.abs(CELL / dz) : Infinity;
    let tMX = Math.abs(dx) > 1e-9 ? ((dx > 0 ? (ix + 1) * CELL - ox : ox - ix * CELL) / Math.abs(dx)) : Infinity;
    let tMZ = Math.abs(dz) > 1e-9 ? ((dz > 0 ? (iz + 1) * CELL - oz : oz - iz * CELL) / Math.abs(dz)) : Infinity;
    stamp++;
    let tCell = 0, guard = 0;
    while (tCell <= best && guard++ < 400) {
      const arr = grid.get(key(ix, iz));
      if (arr) for (const b of arr) {
        if (b.stamp === stamp || (b.noRay && !hitGlass)) continue; b.stamp = stamp;
        const t = rayBox(ox, oy, oz, dx, dy, dz, b, best);
        if (t >= 0 && t < best) { best = t; hit = { t, kind: 'box', box: b }; }
      }
      if (tMX < tMZ) { tCell = tMX; tMX += tDX; ix += stepX; } else { tCell = tMZ; tMZ += tDZ; iz += stepZ; }
    }
    for (const r of G.ramps) {
      const t = rayRamp(ox, oy, oz, dx, dy, dz, r, best);
      if (t >= 0 && t < best) { best = t; hit = { t, kind: 'ramp', ramp: r }; }
    }
    if (!skipTerrain) {
      const st = 1.5;
      let prevT = 0;
      for (let t = st; t <= best + st; t += st) {
        const tt = Math.min(t, best);
        const y = oy + dy * tt;
        if (y < G.groundH(ox + dx * tt, oz + dz * tt)) {
          let lo = prevT, hi = tt;
          for (let i = 0; i < 7; i++) { const m = (lo + hi) / 2; if (oy + dy * m < G.groundH(ox + dx * m, oz + dz * m)) hi = m; else lo = m; }
          if (hi < best) { best = hi; hit = { t: hi, kind: 'ground' }; }
          break;
        }
        prevT = tt;
        if (tt >= best) break;
      }
      // el agua frena las balas
      if (dy < 0 && oy > 0) { const tw = -oy / dy; if (tw < best) { best = tw; hit = { t: tw, kind: 'water' }; } }
    }
    return hit;
  };
  G.lineOfSight = function (ax, ay, az, bx, by, bz) {
    const dx = bx - ax, dy = by - ay, dz = bz - az, L = Math.hypot(dx, dy, dz);
    if (L < 0.01) return true;
    const h = G.raycast(ax, ay, az, dx / L, dy / L, dz / L, L - 0.3, false);
    return !h || h.kind === 'water';
  };

  // ---------------- Texturas generadas ----------------
  function canvasTex(w, h, draw, rep) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    if (rep) t.repeat.set(rep[0], rep[1]);
    t.anisotropy = 4;
    return t;
  }
  G.canvasTex = canvasTex;

  // ---------------- Construcción del mundo ----------------
  G.buildWorld = function (scene, seed) {
    G.seedNoise(seed);
    const rng = G.makeRng(seed);
    grid = new Map(); G.boxes = []; G.ramps = []; G.slopes = [];
    G.lootSpots = []; G.carSpawns = []; G.trees = []; G.worldMeshes = [];
    for (const zn of ZONES) {
      const n = natural((zn.x0 + zn.x1) / 2, (zn.z0 + zn.z1) / 2);
      zn.h = Math.max(zn.min, n);
      if (zn.max !== undefined) zn.h = Math.min(zn.h, zn.max);
    }
    G.zoneH = (id) => ZONES.find((z) => z.id === id).h;

    // alturas
    const W = N + 1;
    H = new Float32Array(W * W);
    for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) H[j * W + i] = analytic(-HALF + i * STEP, -HALF + j * STEP);

    // ---- terreno ----
    const pos = new Float32Array(W * W * 3), col = new Float32Array(W * W * 3), uv = new Float32Array(W * W * 2);
    const L = (hex) => new THREE.Color(hex).convertSRGBToLinear();
    const cSand = L(0xd8c48e), cSandWet = L(0xa89670), cGrass = L(0x6f9e3f), cGrass2 = L(0x4c7a2e), cDry = L(0xa9a05c), cRock = L(0x8b8378), cRock2 = L(0x6e675e), cSnow = L(0xeef2f5), cMud = L(0x6a5c44), cForest = L(0x48702f), cMowed = L(0x5a8a36), tmp = new THREE.Color();
    for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) {
      const k = j * W + i, x = -HALF + i * STEP, z = -HALF + j * STEP, h = H[k];
      pos[k * 3] = x; pos[k * 3 + 1] = h; pos[k * 3 + 2] = z;
      uv[k * 2] = i / 4; uv[k * 2 + 1] = j / 4;
      const sx = (H[j * W + Math.min(i + 1, N)] - H[j * W + Math.max(i - 1, 0)]) / (2 * STEP);
      const sz = (H[Math.min(j + 1, N) * W + i] - H[Math.max(j - 1, 0) * W + i]) / (2 * STEP);
      const slope = Math.hypot(sx, sz);
      const n = G.noise(x * 0.05, z * 0.05), n2 = G.noise(x * 0.012 + 11, z * 0.012 - 4), n3 = G.noise(x * 0.2, z * 0.2);
      tmp.copy(cGrass).lerp(cGrass2, G.clamp(n * 0.5 + 0.5, 0, 1));
      tmp.lerp(cDry, G.clamp(n2 * 1.2 - 0.25, 0, 0.35));
      const fd = Math.hypot(x + 330, z - 300);
      if (fd < 150) tmp.lerp(cForest, (1 - fd / 150) * 0.8);
      tmp.multiplyScalar(0.94 + n3 * 0.1);
      for (const zn of ZONES) if (zn.id === 'aeropuerto' || zn.id === 'muelle' || zn.id === 'ciudad') {
        const zd = rectDist(x, z, zn); if (zd < 12) tmp.lerp(cMowed, (1 - zd / 12) * 0.85);
      }
      const rockT = G.clamp((h - 38) / 8, 0, 1) + G.clamp((slope - 0.55) * 2.2, 0, 1);
      if (rockT > 0) tmp.lerp(tmpC(cRock, cRock2, n3), G.clamp(rockT, 0, 1));
      if (h > 60) tmp.lerp(cSnow, G.clamp((h - 60) / 5, 0, 1));
      if (h < 3.2) tmp.lerp(cSand, G.clamp((3.2 - h) / 1.4, 0, 1));
      if (h < 0.6) tmp.lerp(cSandWet, G.clamp((0.6 - h) / 1.2, 0, 1));
      if (h < -2) tmp.lerp(cMud, G.clamp((-2 - h) / 4, 0, 0.6));
      col[k * 3] = tmp.r; col[k * 3 + 1] = tmp.g; col[k * 3 + 2] = tmp.b;
    }
    function tmpC(a, b, t) { return a.clone().lerp(b, G.clamp(t * 0.5 + 0.5, 0, 1)); }
    const idx = [];
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const a = j * W + i, b = j * W + i + 1, c = (j + 1) * W + i, d = (j + 1) * W + i + 1;
      idx.push(a, c, b, b, c, d);
    }
    const tg = new THREE.BufferGeometry();
    tg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    tg.setAttribute('color', new THREE.BufferAttribute(col, 3));
    tg.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    tg.setIndex(idx);
    tg.computeVertexNormals();
    const grain = canvasTex(256, 256, (g, w, h) => {
      // r: detalle fino (briznas y tierra) · g: manchas grandes · ambos repetibles sin costuras
      const im = g.createImageData(w, h), r = G.makeRng(91);
      const fine = new Float32Array(w * h).fill(0.55), big = new Float32Array(w * h).fill(0.5);
      for (let p = 0; p < w * h; p++) fine[p] += (r() - 0.5) * 0.3;
      for (let s = 0; s < 4500; s++) { // briznas y piedritas
        const x0 = r() * w, y0 = r() * h, len = 2 + r() * 7, a = r() * Math.PI * 2, v = (r() - 0.45) * 0.9;
        for (let t = 0; t < len; t++) { const x = Math.floor(x0 + Math.cos(a) * t + w) % w, y = Math.floor(y0 + Math.sin(a) * t + h) % h; fine[y * w + x] += v * (1 - t / len); }
      }
      for (let s = 0; s < 60; s++) { // manchas suaves
        const x0 = r() * w, y0 = r() * h, rad = 12 + r() * 40, v = (r() - 0.5) * 0.5;
        for (let y = -rad; y <= rad; y++) for (let x = -rad; x <= rad; x++) {
          const d = Math.hypot(x, y) / rad; if (d > 1) continue;
          const px = Math.floor(x0 + x + w) % w, py = Math.floor(y0 + y + h) % h;
          big[py * w + px] += v * (1 - d * d);
        }
      }
      for (let p = 0; p < w * h; p++) {
        im.data[p * 4] = G.clamp(fine[p], 0, 1) * 255; im.data[p * 4 + 1] = G.clamp(big[p], 0, 1) * 255; im.data[p * 4 + 2] = 128; im.data[p * 4 + 3] = 255;
      }
      g.putImageData(im, 0, 0);
    });
    const terrainMat = new THREE.MeshLambertMaterial({ vertexColors: true, map: grain });
    terrainMat.onBeforeCompile = (sh) => {
      sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', `
        #ifdef USE_MAP
          float t1 = texture2D(map, vUv * 6.0).r;
          float t1b = texture2D(map, vUv * 1.3 + 0.17).r;
          float t2 = texture2D(map, vUv * 0.37 + 0.31).g;
          float fd = 1.0 / gl_FragCoord.w;
          float fine = mix(t1, t1b, smoothstep(15.0, 90.0, fd));
          fine = mix(fine, 0.55, smoothstep(120.0, 500.0, fd));
          diffuseColor.rgb *= (0.5 + 0.92 * fine) * (0.72 + 0.56 * t2);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.12, 1.0, 0.75), clamp((t2 - 0.5) * 2.0, 0.0, 1.0));
        #endif`);
    };
    terrainMat.customProgramCacheKey = () => 'terrainDetail';
    const terrain = new THREE.Mesh(tg, terrainMat);
    terrain.receiveShadow = true;
    scene.add(terrain);

    // ---- agua ----
    // (el agua se crea más abajo, cuando ya se conoce dónde crece el pasto)

    // ---- materiales comunes ----
    const M = {
      concrete: new THREE.MeshLambertMaterial({ color: 0xc9c4ba }),
      dark: new THREE.MeshLambertMaterial({ color: 0x3a3d42 }),
      wood: new THREE.MeshLambertMaterial({ color: 0x9a6a3c }),
      roofRed: new THREE.MeshLambertMaterial({ color: 0xa8402e }),
      roofGray: new THREE.MeshLambertMaterial({ color: 0x5b6068 }),
      glass: new THREE.MeshPhysicalMaterial({ color: 0x9cc6dc, metalness: 0.1, roughness: 0.05, transparent: true, opacity: 0.38, envMapIntensity: 1.4 }),
      white: new THREE.MeshLambertMaterial({ color: 0xf2f2f0 }),
      metal: new THREE.MeshStandardMaterial({ color: 0x9aa3ab, metalness: 0.7, roughness: 0.35 }),
      red: new THREE.MeshLambertMaterial({ color: 0xc8352a }),
      asphalt: new THREE.MeshLambertMaterial({ color: 0x3b3e43 }),
      yellow: new THREE.MeshLambertMaterial({ color: 0xf2c230 })
    };
    G.M = M;
    const houseColors = [0xe8d9b5, 0xd9a07a, 0xb8d4c8, 0xe6c7cf, 0xc7d0e6, 0xf0e2a8, 0xd2b48c];

    const statics = [];
    G.houses = [];
    function box(x0, y0, z0, x1, y1, z1, mat, opts) {
      const geo = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
      const m = new THREE.Mesh(geo, mat);
      m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
      m.castShadow = !(opts && opts.noShadow); m.receiveShadow = true;
      scene.add(m); statics.push(m);
      if (!opts || !opts.noCollide) G.addBox({ minX: x0, minY: y0, minZ: z0, maxX: x1, maxY: y1, maxZ: z1, mesh: m, solid: true, noRay: !!(opts && opts.noRay) });
      return m;
    }
    G.worldBox = box;

    // ---------------- TEXTURAS DE EDIFICIOS ----------------
    const noiseFill = (g, w, h, base, amt) => {
      g.fillStyle = base; g.fillRect(0, 0, w, h);
      for (let i = 0; i < w * h * 0.25; i++) { const v = Math.random(); g.fillStyle = v < 0.5 ? `rgba(0,0,0,${Math.random() * amt})` : `rgba(255,255,255,${Math.random() * amt})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
    };
    const TX = {
      metal: canvasTex(128, 128, (g, w, h) => {
        noiseFill(g, w, h, '#eef1f4', 0.05);
        for (let x = 0; x < w; x += 8) { const gr = g.createLinearGradient(x, 0, x + 8, 0); gr.addColorStop(0, 'rgba(0,0,0,0.25)'); gr.addColorStop(0.45, 'rgba(255,255,255,0.3)'); gr.addColorStop(1, 'rgba(0,0,0,0.2)'); g.fillStyle = gr; g.fillRect(x, 0, 8, h); }
        g.fillStyle = 'rgba(120,80,40,0.12)'; for (let i = 0; i < 10; i++) g.fillRect(Math.random() * w, h - 10 - Math.random() * 20, 3, 30);
      }),
      plaster: canvasTex(128, 128, (g, w, h) => { noiseFill(g, w, h, '#f4f1ea', 0.06); }),
      siding: canvasTex(128, 128, (g, w, h) => {
        noiseFill(g, w, h, '#f6f4ef', 0.04);
        for (let y = 0; y < h; y += 16) { const gr = g.createLinearGradient(0, y, 0, y + 16); gr.addColorStop(0, 'rgba(255,255,255,0.25)'); gr.addColorStop(0.85, 'rgba(0,0,0,0.05)'); gr.addColorStop(1, 'rgba(0,0,0,0.35)'); g.fillStyle = gr; g.fillRect(0, y, w, 16); }
      }),
      brick: canvasTex(128, 128, (g, w, h) => {
        g.fillStyle = '#cfc6b8'; g.fillRect(0, 0, w, h);
        for (let r = 0; r < 16; r++) for (let c = -1; c < 5; c++) {
          const x = c * 32 + (r % 2) * 16, y = r * 8;
          const t = 0.75 + Math.random() * 0.3;
          g.fillStyle = `rgb(${(170 * t) | 0},${(78 * t) | 0},${(56 * t) | 0})`; g.fillRect(x + 1, y + 1, 30, 6);
        }
      }),
      floor: canvasTex(128, 128, (g, w, h) => {
        for (let r = 0; r < 8; r++) {
          const t = 0.8 + Math.random() * 0.25;
          g.fillStyle = `rgb(${(176 * t) | 0},${(122 * t) | 0},${(74 * t) | 0})`; g.fillRect(0, r * 16, w, 16);
          g.fillStyle = 'rgba(60,35,15,0.6)'; g.fillRect(0, r * 16, w, 1); g.fillRect(((r * 53) % 128), r * 16, 1, 16);
          for (let k = 0; k < 6; k++) { g.fillStyle = 'rgba(80,50,20,0.15)'; g.fillRect(Math.random() * w, r * 16 + 3 + Math.random() * 10, 20 + Math.random() * 30, 1); }
        }
      }),
      tile: canvasTex(128, 128, (g, w, h) => {
        g.fillStyle = '#e8e6e0'; g.fillRect(0, 0, w, h);
        g.fillStyle = '#b8b4ac'; for (let i = 0; i <= 4; i++) { g.fillRect(i * 32 - 1, 0, 2, h); g.fillRect(0, i * 32 - 1, w, 2); }
      }),
      roof: canvasTex(128, 128, (g, w, h) => {
        g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h);
        for (let r = 0; r < 8; r++) for (let c = -1; c < 9; c++) {
          const x = c * 16 + (r % 2) * 8, y = r * 16;
          const gr = g.createLinearGradient(0, y, 0, y + 16); gr.addColorStop(0, 'rgba(0,0,0,0.0)'); gr.addColorStop(0.8, 'rgba(0,0,0,0.12)'); gr.addColorStop(1, 'rgba(0,0,0,0.45)');
          g.fillStyle = gr; g.fillRect(x, y, 15, 16);
          g.fillStyle = `rgba(255,255,255,${Math.random() * 0.12})`; g.fillRect(x + 2, y + 2, 11, 6);
        }
      }),
      facade: canvasTex(128, 128, (g, w, h) => {
        // fachada de oficinas: 2x2 ventanas por repetición (cada repetición = 6 m x 8 m = 2 pisos)
        noiseFill(g, w, h, '#d8d4cc', 0.05);
        for (let fy = 0; fy < 2; fy++) for (let fx = 0; fx < 2; fx++) {
          const x = fx * 64 + 8, y = fy * 64 + 14;
          g.fillStyle = '#9a968e'; g.fillRect(x - 2, y - 2, 52, 40);
          const lit = Math.random() < 0.3;
          const gr = g.createLinearGradient(x, y, x + 48, y + 36);
          gr.addColorStop(0, lit ? '#fff2b8' : '#5f84a6'); gr.addColorStop(1, lit ? '#e8c878' : '#1e3247');
          g.fillStyle = gr; g.fillRect(x, y, 48, 36);
          g.fillStyle = '#e8e6e0'; g.fillRect(x + 23, y, 2, 36); g.fillRect(x, y + 17, 48, 2);
          g.fillStyle = 'rgba(255,255,255,0.25)'; g.beginPath(); g.moveTo(x, y + 36); g.lineTo(x + 18, y); g.lineTo(x + 26, y); g.lineTo(x + 8, y + 36); g.fill();
          g.fillStyle = '#bdb8ae'; g.fillRect(x - 6, y + 40, 60, 4);
        }
      })
    };
    for (const k in TX) TX[k].encoding = THREE.sRGBEncoding; // colores fieles
    // ajusta las UV de una caja a metros reales (para que ladrillos y tablas no se estiren)
    function uvMeters(m, sx, sy, sz, tile) {
      const uv = m.geometry.attributes.uv;
      const dims = [[sz, sy], [sz, sy], [sx, sz], [sx, sz], [sx, sy], [sx, sy]];
      for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) {
        const i = f * 4 + k;
        uv.setXY(i, uv.getX(i) * dims[f][0] / tile, uv.getY(i) * dims[f][1] / tile);
      }
      uv.needsUpdate = true;
    }
    const texMatCache = new Map();
    function texMat(kind, color) {
      const k = kind + color;
      if (!texMatCache.has(k)) texMatCache.set(k, new THREE.MeshLambertMaterial({ color: new THREE.Color(color).convertSRGBToLinear(), map: TX[kind] }));
      return texMatCache.get(k);
    }
    const TILE = { metal: 2.5, plaster: 3, siding: 2.4, brick: 2.2, floor: 2.4, tile: 1.6, roof: 2.2, facade: 6 };
    function tbox(x0, y0, z0, x1, y1, z1, kind, color, opts) {
      const m = box(x0, y0, z0, x1, y1, z1, texMat(kind, color), opts);
      uvMeters(m, x1 - x0, y1 - y0, z1 - z0, TILE[kind]);
      return m;
    }
    G.tbox = tbox;

    // ---------------- ESCALERAS CON PELDAÑOS ----------------
    // el colisionador sigue siendo una rampa (suave para andar), pero se ven peldaños de verdad
    function addStairs(r, mat, width) {
      r.maxY = r.minY + 4;
      G.ramps.push(r);
      const n = 16, alongZ = r.dir === 0 || r.dir === 2;
      for (let i = 0; i < n; i++) {
        const y1 = r.minY + (i + 1) * (4 / n);
        let a0, a1;
        if (r.dir === 0) { a0 = r.minZ + i * 0.25; a1 = r.minZ + 4; }
        else if (r.dir === 2) { a0 = r.maxZ - 4; a1 = r.maxZ - i * 0.25; }
        else if (r.dir === 3) { a0 = r.minX + i * 0.25; a1 = r.minX + 4; }
        else { a0 = r.maxX - 4; a1 = r.maxX - i * 0.25; }
        // solo el peldaño visible (huella + tabica), no un bloque macizo
        const ya = y1 - 0.25;
        if (alongZ) {
          const s0 = r.dir === 0 ? a0 : a1 - 0.25, s1 = s0 + 0.25;
          box(r.minX, ya, s0, r.maxX, y1, s1, mat, { noCollide: true });
        } else {
          const s0 = r.dir === 3 ? a0 : a1 - 0.25, s1 = s0 + 0.25;
          box(s0, ya, r.minZ, s1, y1, r.maxZ, mat, { noCollide: true });
        }
      }
      // zanca (viga lateral) inclinada
      const len = Math.hypot(4, 4);
      const zg = new THREE.BoxGeometry(alongZ ? 0.12 : len, 0.35, alongZ ? len : 0.12);
      const cxm = (r.minX + r.maxX) / 2, czm = (r.minZ + r.maxZ) / 2;
      for (const side of [0, 1]) {
        const zm = new THREE.Mesh(zg, mat);
        if (alongZ) { zm.position.set(side ? r.maxX - 0.06 : r.minX + 0.06, r.minY + 1.9, czm); zm.rotation.x = r.dir === 0 ? -Math.PI / 4 : Math.PI / 4; }
        else { zm.position.set(cxm, r.minY + 1.9, side ? r.maxZ - 0.06 : r.minZ + 0.06); zm.rotation.z = r.dir === 3 ? Math.PI / 4 : -Math.PI / 4; }
        zm.castShadow = true; scene.add(zm); statics.push(zm);
      }
      return r;
    }

    // ---------------- CASAS CON INTERIOR ----------------
    // side: lado de la puerta ('n' z-, 's' z+, 'e' x+, 'w' x-). opts: { style, flat, barn }
    const STYLES = ['plaster', 'siding', 'brick'];
    const ceilMat = new THREE.MeshLambertMaterial({ color: 0xf4f0e8, emissive: 0x4a4640 });
    function house(cx, cz, w, d, h, side, color, floors, opts) {
      opts = opts || {};
      floors = floors || 1;
      const y0 = G.groundH(cx, cz);
      G.houses.push({ cx, cz, w, d, side, floors, y0, h });
      const style = opts.style || (opts.barn ? 'siding' : rng.pick(STYLES));
      const wallColor = style === 'brick' ? 0xffffff : color;
      const t = 0.3;
      // marco local: lx a la derecha, lz hacia la puerta
      const ns = side === 'n' || side === 's';
      const LW = ns ? w : d, LD = ns ? d : w;
      const toW = (lx, lz) => side === 's' ? [cx + lx, cz + lz] : side === 'n' ? [cx - lx, cz - lz] : side === 'e' ? [cx + lz, cz - lx] : [cx - lz, cz + lx];
      const L = (lx0, ly0, lz0, lx1, ly1, lz1) => { const a = toW(lx0, lz0), b = toW(lx1, lz1); return [Math.min(a[0], b[0]), y0 + ly0, Math.min(a[1], b[1]), Math.max(a[0], b[0]), y0 + ly1, Math.max(a[1], b[1])]; };
      const lbox = (lx0, ly0, lz0, lx1, ly1, lz1, mat, o) => { const c = L(lx0, ly0, lz0, lx1, ly1, lz1); return box(c[0], c[1], c[2], c[3], c[4], c[5], mat, o); };
      const ltbox = (lx0, ly0, lz0, lx1, ly1, lz1, kind, col, o) => { const c = L(lx0, ly0, lz0, lx1, ly1, lz1); return tbox(c[0], c[1], c[2], c[3], c[4], c[5], kind, col, o); };
      const stairDir = { s: 2, n: 0, e: 1, w: 3 }[side]; // sube hacia el fondo de la casa
      const hx = LW / 2, hz = LD / 2, top = h * floors;
      const fnd = 0.18;
      // cimiento y suelo interior de madera
      lbox(-hx - 0.25, -2, -hz - 0.25, hx + 0.25, fnd, hz + 0.25, M.concrete, { noShadow: true });
      ltbox(-hx + t, fnd, -hz + t, hx - t, fnd + 0.02, hz - t, opts.barn ? 'plaster' : 'floor', opts.barn ? 0x8a7a5a : 0xffffff, { noCollide: true, noShadow: true });

      // ---- paredes con huecos reales (puerta y ventanas) ----
      const door = opts.barn ? 3.6 : 1.5, dh = opts.barn ? 3.6 : 2.3;
      const winW = 1.25, winH = 1.3, sill = 0.95;
      const frameMat = M.white, glass = M.glass;
      const shutterCol = rng.pick([0x2f5d50, 0x3b4f7a, 0x7a3b2f, 0x4a4a4a, 0x8a6a3a]);
      const useShutters = style !== 'brick' && !opts.barn && rng() < 0.6;
      // wall: a = coordenada a lo largo, fijo = plano de la pared; ops = huecos [{a0,a1,y0,y1}]
      function wall(alongX, fixed, a0, a1, ops) {
        const cuts = new Set([a0, a1]);
        for (const o of ops) { cuts.add(Math.max(a0, o.a0)); cuts.add(Math.min(a1, o.a1)); }
        const cs = [...cuts].sort((p, q) => p - q);
        for (let i = 0; i < cs.length - 1; i++) {
          const p = cs[i], q = cs[i + 1];
          if (q - p < 0.01) continue;
          const m = (p + q) / 2;
          const holes = ops.filter((o) => o.a0 <= m && o.a1 >= m).sort((u, v) => u.y0 - v.y0);
          let yb = fnd;
          const spans = [];
          for (const o of holes) { if (o.y0 > yb) spans.push([yb, o.y0]); yb = Math.max(yb, o.y1); }
          if (yb < top) spans.push([yb, top]);
          for (const [s0, s1] of spans) {
            if (alongX) ltbox(p, s0, fixed - t / 2, q, s1, fixed + t / 2, style, wallColor);
            else ltbox(fixed - t / 2, s0, p, fixed + t / 2, s1, q, style, wallColor);
          }
        }
        // marcos, cristales, alféizares y contraventanas
        for (const o of ops) {
          const out = fixed > 0 ? 1 : -1; // hacia fuera
          const fo = fixed + out * (t / 2 + 0.03);
          const fr = (a0_, y0_, a1_, y1_) => alongX ? lbox(a0_, y0_, fo - 0.04, a1_, y1_, fo + 0.04, frameMat, { noCollide: true }) : lbox(fo - 0.04, y0_, a0_, fo + 0.04, y1_, a1_, frameMat, { noCollide: true });
          fr(o.a0 - 0.1, o.y1, o.a1 + 0.1, o.y1 + 0.1);
          fr(o.a0 - 0.1, o.y0 - (o.door ? 0 : 0.08), o.a0, o.y1);
          fr(o.a1, o.y0 - (o.door ? 0 : 0.08), o.a1 + 0.1, o.y1);
          if (!o.door) {
            // alféizar
            if (alongX) lbox(o.a0 - 0.15, o.y0 - 0.1, fixed - t / 2 - 0.05, o.a1 + 0.15, o.y0, fixed + t / 2 + 0.05 + (out > 0 ? 0.12 : 0), frameMat, { noCollide: true });
            else lbox(fixed - t / 2 - 0.05 - (out < 0 ? 0.12 : 0), o.y0 - 0.1, o.a0 - 0.15, fixed + t / 2 + 0.05 + (out > 0 ? 0.12 : 0), o.y0, o.a1 + 0.15, frameMat, { noCollide: true });
            // cristal: bloquea el paso pero deja pasar las balas
            const gT = 0.04;
            if (alongX) lbox(o.a0, o.y0, fixed - gT, o.a1, o.y1, fixed + gT, glass, { noRay: true, noShadow: true });
            else lbox(fixed - gT, o.y0, o.a0, fixed + gT, o.y1, o.a1, glass, { noRay: true, noShadow: true });
            // parteluz en cruz
            const mid = (o.a0 + o.a1) / 2, my = (o.y0 + o.y1) / 2;
            if (alongX) { lbox(mid - 0.03, o.y0, fixed - 0.06, mid + 0.03, o.y1, fixed + 0.06, frameMat, { noCollide: true }); lbox(o.a0, my - 0.03, fixed - 0.06, o.a1, my + 0.03, fixed + 0.06, frameMat, { noCollide: true }); }
            else { lbox(fixed - 0.06, o.y0, mid - 0.03, fixed + 0.06, o.y1, mid + 0.03, frameMat, { noCollide: true }); lbox(fixed - 0.06, my - 0.03, o.a0, fixed + 0.06, my + 0.03, o.a1, frameMat, { noCollide: true }); }
            if (useShutters) {
              const sm = G.mat(shutterCol), so = fixed + out * (t / 2 + 0.06);
              for (const [s0, s1] of [[o.a0 - 0.7, o.a0 - 0.1], [o.a1 + 0.1, o.a1 + 0.7]]) {
                if (alongX) lbox(s0, o.y0, so - 0.03, s1, o.y1, so + 0.03, sm, { noCollide: true });
                else lbox(so - 0.03, o.y0, s0, so + 0.03, o.y1, s1, sm, { noCollide: true });
              }
            }
          }
        }
      }
      // ventanas repartidas por la pared
      function winsFor(len, skipCenter) {
        const n = Math.max(1, Math.floor((len - 1.5) / 3.2));
        const res = [];
        for (let i = 0; i < n; i++) {
          const c = -len / 2 + (i + 0.5) * (len / n);
          if (skipCenter && Math.abs(c) < door / 2 + winW / 2 + 0.4) continue;
          res.push(c);
        }
        return res;
      }
      const front = [], back = [], left = [], right = [];
      front.push({ a0: -door / 2, a1: door / 2, y0: fnd, y1: fnd + dh, door: true });
      for (let f = 0; f < floors; f++) {
        const fy = f * h + fnd;
        if (opts.barn) { for (const c of [-LW / 3, LW / 3]) left.push({ a0: c - 0.6, a1: c + 0.6, y0: fy + 2.4, y1: fy + 3.4 }), right.push({ a0: c - 0.6, a1: c + 0.6, y0: fy + 2.4, y1: fy + 3.4 }); continue; }
        for (const c of winsFor(LW, f === 0)) front.push({ a0: c - winW / 2, a1: c + winW / 2, y0: fy + sill, y1: fy + sill + winH });
        for (const c of winsFor(LW, false)) back.push({ a0: c - winW / 2, a1: c + winW / 2, y0: fy + sill, y1: fy + sill + winH });
        for (const c of winsFor(LD, false)) {
          left.push({ a0: c - winW / 2, a1: c + winW / 2, y0: fy + sill, y1: fy + sill + winH });
          // a la derecha está la escalera: sin ventanas tapadas por ella
          if (floors === 1 || c < -2.2 || c > 3.2) right.push({ a0: c - winW / 2, a1: c + winW / 2, y0: fy + sill, y1: fy + sill + winH });
        }
      }
      wall(true, hz - t / 2, -hx, hx, front);
      wall(true, -hz + t / 2, -hx, hx, back);
      wall(false, -hx + t / 2, -hz + t, hz - t, left);
      wall(false, hx - t / 2, -hz + t, hz - t, right);
      // hoja de puerta abierta pegada a la pared interior
      if (!opts.barn) {
        const dm = G.mat(rng.pick([0x6b3f22, 0x8a2a2a, 0x2a4a6a, 0x3a5a3a]));
        lbox(door / 2, fnd, hz - t - door + 0.05, door / 2 + 0.06, fnd + dh - 0.05, hz - t, dm, { noCollide: true });
        lbox(door / 2 + 0.06, fnd + 1.0, hz - t - door + 0.2, door / 2 + 0.12, fnd + 1.08, hz - t - door + 0.28, M.metal, { noCollide: true });
        // escalón y felpudo
        lbox(-door / 2 - 0.3, -0.2, hz + 0.25, door / 2 + 0.3, 0.08, hz + 0.9, M.concrete, { noShadow: true });
        lbox(-0.5, fnd, hz - t - 0.9, 0.5, fnd + 0.03, hz - t - 0.2, G.mat(0x7a5a3a), { noCollide: true, noShadow: true });
      }

      // ---- pisos superiores con hueco de escalera, barandilla y escaleras con peldaños ----
      const sx0 = hx - t - 1.6, sx1 = hx - t, sz0 = -1.5, sz1 = 2.5; // hueco (local)
      for (let f = 1; f < floors; f++) {
        const fy = f * h + fnd;
        // forjado en 3 piezas alrededor del hueco
        ltbox(-hx + t, fy - 0.3, -hz + t, hx - t, fy, sz0, 'floor', 0xffffff);
        ltbox(-hx + t, fy - 0.3, sz0, sx0, fy, hz - t, 'floor', 0xffffff);
        ltbox(sx0, fy - 0.3, sz1, sx1, fy, hz - t, 'floor', 0xffffff);
        // techo blanco por debajo
        lbox(-hx + t, fy - 0.32, -hz + t, hx - t, fy - 0.3, hz - t, ceilMat, { noCollide: true, noShadow: true });
        // barandilla
        const railM = M.dark;
        lbox(sx0 - 0.05, fy, sz0, sx0 + 0.05, fy + 1.0, sz1, railM);
        if (f === floors - 1) lbox(sx0, fy, sz1 - 0.05, sx1, fy + 1.0, sz1 + 0.05, railM);
        for (let q = sz0; q <= sz1; q += 0.5) lbox(sx0 - 0.02, fy, q - 0.02, sx0 + 0.02, fy + 1.0, q + 0.02, railM, { noCollide: true });
        // escalera: sube del piso f-1 al f, hacia el fondo
        const c = L(sx0, 0, sz0, sx1, 0, sz1);
        addStairs({ minX: c[0], maxX: c[3], minZ: c[2], maxZ: c[5], minY: y0 + fy - 4, dir: stairDir, static: true }, G.mat(0x8a5a32), 1.6);
      }

      // ---- tejado ----
      const roofCol = rng.pick([0xa8402e, 0x8a3a2a, 0x5b6068, 0x4a4f58, 0x6a4a3a]);
      // losa del techo (colisión y techo interior)
      ltbox(-hx - 0.3, top + fnd, -hz - 0.3, hx + 0.3, top + fnd + 0.25, hz + 0.3, opts.flat ? 'plaster' : 'roof', opts.flat ? 0xb8b4ac : roofCol);
      lbox(-hx + t, top + fnd - 0.02, -hz + t, hx - t, top + fnd, hz - t, ceilMat, { noCollide: true, noShadow: true });
      if (opts.flat) {
        // azotea con pretil y depósito de agua
        ltbox(-hx - 0.3, top + fnd + 0.25, -hz - 0.3, hx + 0.3, top + fnd + 1.1, -hz, style, wallColor);
        ltbox(-hx - 0.3, top + fnd + 0.25, hz, hx + 0.3, top + fnd + 1.1, hz + 0.3, style, wallColor);
        ltbox(-hx - 0.3, top + fnd + 0.25, -hz, -hx, top + fnd + 1.1, hz, style, wallColor);
        ltbox(hx, top + fnd + 0.25, -hz, hx + 0.3, top + fnd + 1.1, hz, style, wallColor);
        lbox(-hx + 1, top + fnd + 0.25, -hz + 1, -hx + 3, top + fnd + 1.6, -hz + 2.5, M.metal);
        lbox(hx - 3, top + fnd + 0.25, -hz + 1, hx - 1, top + fnd + 1.0, -hz + 2, M.dark);
      } else {
        // tejado a dos aguas con tejas: la cumbrera va por el lado largo
        const ridgeAlongX = w >= d;
        const span = ridgeAlongX ? d + 0.8 : w + 0.8, len = ridgeAlongX ? w + 1.2 : d + 1.2;
        const rise = span * (opts.barn ? 0.42 : 0.33);
        const slope = Math.hypot(span / 2, rise), ang = Math.atan2(rise, span / 2);
        const rm = texMat('roof', roofCol);
        const ry = y0 + top + fnd + 0.25;
        for (const sgn of [-1, 1]) {
          const g = new THREE.BoxGeometry(ridgeAlongX ? len : slope + 0.3, 0.16, ridgeAlongX ? slope + 0.3 : len);
          const m = new THREE.Mesh(g, rm);
          if (ridgeAlongX) { m.position.set(cx, ry + rise / 2, cz + sgn * span / 4); m.rotation.x = sgn * ang; }
          else { m.position.set(cx + sgn * span / 4, ry + rise / 2, cz); m.rotation.z = -sgn * ang; }
          uvMeters(m, ridgeAlongX ? len : slope, 0.16, ridgeAlongX ? slope : len, TILE.roof);
          m.castShadow = true; m.receiveShadow = true; scene.add(m); statics.push(m);
        }
        // cumbrera
        const rg = new THREE.Mesh(new THREE.BoxGeometry(ridgeAlongX ? len : 0.3, 0.22, ridgeAlongX ? 0.3 : len), G.mat(shadeHex(roofCol, 0.7)));
        rg.position.set(cx, ry + rise + 0.04, cz); scene.add(rg); statics.push(rg);
        // hastiales (triángulos de pared)
        const shp = new THREE.Shape(); shp.moveTo(-span / 2 + 0.4, 0); shp.lineTo(span / 2 - 0.4, 0); shp.lineTo(0, rise - 0.25); shp.lineTo(-span / 2 + 0.4, 0);
        const gg = new THREE.ExtrudeGeometry(shp, { depth: 0.3, bevelEnabled: false });
        const gm = texMat(style, wallColor);
        for (const sgn of [-1, 1]) {
          const m = new THREE.Mesh(gg, gm);
          const uvs = m.geometry.attributes.uv; for (let i = 0; i < uvs.count; i++) uvs.setXY(i, uvs.getX(i) / TILE[style], uvs.getY(i) / TILE[style]);
          if (ridgeAlongX) { m.rotation.y = Math.PI / 2; m.position.set(cx + sgn * (w / 2) - (sgn > 0 ? 0.3 : 0), ry, cz); }
          else { m.position.set(cx, ry, cz + sgn * (d / 2) - (sgn > 0 ? 0.3 : 0)); }
          m.castShadow = true; scene.add(m); statics.push(m);
        }
        // chimenea
        if (!opts.barn && rng() < 0.7) {
          const chx = ridgeAlongX ? cx + w / 4 : cx + span / 4 - 0.6, chz = ridgeAlongX ? cz + span / 4 - 0.6 : cz + d / 4;
          tbox(chx - 0.45, ry, chz - 0.45, chx + 0.45, ry + rise + 1.0, chz + 0.45, 'brick', 0xffffff, { noCollide: true });
          box(chx - 0.55, ry + rise + 1.0, chz - 0.55, chx + 0.55, ry + rise + 1.15, chz + 0.55, M.dark, { noCollide: true });
        }
      }

      // ---- muebles ----
      const ix0 = -hx + t, ix1 = hx - t, iz0 = -hz + t, iz1 = hz - t;
      const F = fnd;
      const wood = G.mat(0x7a5232), woodL = G.mat(0xb08a5a), fabric = G.mat(rng.pick([0x5a6a8a, 0x8a5a4a, 0x4a6a5a, 0x7a7a7a, 0x9a8a6a])), white = M.white, dark = M.dark;
      function table(lx, lz, sx, sz, hgt, mat) {
        lbox(lx - sx / 2, F + hgt - 0.05, lz - sz / 2, lx + sx / 2, F + hgt, lz + sz / 2, mat);
        for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) lbox(lx + a * (sx / 2 - 0.08) - 0.03, F, lz + b * (sz / 2 - 0.08) - 0.03, lx + a * (sx / 2 - 0.08) + 0.03, F + hgt - 0.05, lz + b * (sz / 2 - 0.08) + 0.03, mat, { noCollide: true });
      }
      function chair(lx, lz, face) {
        lbox(lx - 0.22, F + 0.42, lz - 0.22, lx + 0.22, F + 0.47, lz + 0.22, woodL, { noCollide: true });
        for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) lbox(lx + a * 0.18 - 0.02, F, lz + b * 0.18 - 0.02, lx + a * 0.18 + 0.02, F + 0.42, lz + b * 0.18 + 0.02, woodL, { noCollide: true });
        const bz = lz + face * 0.2;
        lbox(lx - 0.22, F + 0.47, bz - 0.025, lx + 0.22, F + 0.95, bz + 0.025, woodL, { noCollide: true });
      }
      function sofa(lx0, lz0, lx1, lz1, backSide) {
        // backSide: 'l' respaldo hacia -x
        lbox(lx0, F, lz0, lx1, F + 0.42, lz1, fabric);
        if (backSide === 'l') lbox(lx0, F + 0.42, lz0, lx0 + 0.22, F + 0.9, lz1, fabric, { noCollide: true });
        else lbox(lx0, F + 0.42, lz0, lx1, F + 0.9, lz0 + 0.22, fabric, { noCollide: true });
        // reposabrazos
        if (backSide === 'l') { lbox(lx0, F + 0.42, lz0, lx1, F + 0.62, lz0 + 0.18, fabric, { noCollide: true }); lbox(lx0, F + 0.42, lz1 - 0.18, lx1, F + 0.62, lz1, fabric, { noCollide: true }); }
        else { lbox(lx0, F + 0.42, lz0, lx0 + 0.18, F + 0.62, lz1, fabric, { noCollide: true }); lbox(lx1 - 0.18, F + 0.42, lz0, lx1, F + 0.62, lz1, fabric, { noCollide: true }); }
        // cojines
        const cm = G.mat(shadeHex(fabric.color.getHex(), 1.2));
        if (backSide === 'l') { lbox(lx0 + 0.22, F + 0.42, lz0 + 0.2, lx0 + 0.36, F + 0.75, (lz0 + lz1) / 2 - 0.05, cm, { noCollide: true }); lbox(lx0 + 0.22, F + 0.42, (lz0 + lz1) / 2 + 0.05, lx0 + 0.36, F + 0.75, lz1 - 0.2, cm, { noCollide: true }); }
      }
      function rug(lx0, lz0, lx1, lz1, col) { lbox(lx0, F + 0.02, lz0, lx1, F + 0.035, lz1, G.mat(col), { noCollide: true, noShadow: true }); }
      function plant(lx, lz) {
        lbox(lx - 0.18, F, lz - 0.18, lx + 0.18, F + 0.4, lz + 0.18, G.mat(0xb05a3a), { noCollide: true });
        const p = L(lx, 0, lz, lx, 0, lz);
        const leaves = new THREE.Mesh(new THREE.IcosahedronGeometry(0.38, 0), G.mat(0x3a7a3a));
        leaves.position.set(p[0], y0 + F + 0.8, p[2]); leaves.scale.y = 1.3; scene.add(leaves); statics.push(leaves);
      }
      function bed(lx0, lz0, lx1, lz1, headAtBack) {
        lbox(lx0, F, lz0, lx1, F + 0.45, lz1, wood);
        lbox(lx0 + 0.04, F + 0.45, lz0 + 0.04, lx1 - 0.04, F + 0.62, lz1 - 0.04, white, { noCollide: true });
        const blanket = G.mat(rng.pick([0x3a5a8a, 0x8a3a4a, 0x5a7a4a, 0xd8b04a]));
        if (headAtBack) {
          lbox(lx0 + 0.02, F + 0.5, lz0 + 0.7, lx1 - 0.02, F + 0.66, lz1 - 0.02, blanket, { noCollide: true });
          lbox(lx0 + 0.15, F + 0.62, lz0 + 0.12, lx1 - 0.15, F + 0.76, lz0 + 0.5, white, { noCollide: true });
          lbox(lx0, F, lz0 - 0.06, lx1, F + 1.1, lz0, wood, { noCollide: true });
        }
      }
      function shelf(lx0, lz0, lx1, lz1, hgt) {
        lbox(lx0, F, lz0, lx1, F + hgt, lz1, wood);
        const bookCols = [0x8a2a2a, 0x2a4a8a, 0xd8b04a, 0x3a6a3a, 0xe8e0d0];
        for (let s = 1; s < 4; s++) {
          const yy = F + (hgt / 4) * s;
          const alongX = (lx1 - lx0) > (lz1 - lz0);
          for (let b = 0; b < 5; b++) {
            const f0 = 0.1 + b * 0.16;
            const bm = G.mat(bookCols[(b + s) % bookCols.length]);
            if (alongX) lbox(lx0 + f0, yy + 0.01, lz0 - 0.02, lx0 + f0 + 0.1, yy + 0.3, lz0 + 0.1, bm, { noCollide: true });
            else lbox(lx1 - 0.1, yy + 0.01, lz0 + f0, lx1 + 0.02, yy + 0.3, lz0 + f0 + 0.1, bm, { noCollide: true });
          }
        }
      }
      function kitchen(lx0, lx1, lz0) {
        // muebles bajos con encimera, fregadero, cocina y frigorífico
        lbox(lx0, F, lz0, lx1 - 0.8, F + 0.86, lz0 + 0.6, white);
        lbox(lx0 - 0.02, F + 0.86, lz0, lx1 - 0.78, F + 0.9, lz0 + 0.64, G.mat(0x3a3a3e), { noCollide: true });
        const sinkX = (lx0 + lx1 - 0.8) / 2;
        lbox(sinkX - 0.3, F + 0.9, lz0 + 0.12, sinkX + 0.3, F + 0.905, lz0 + 0.5, M.metal, { noCollide: true });
        lbox(sinkX - 0.03, F + 0.9, lz0 + 0.05, sinkX + 0.03, F + 1.2, lz0 + 0.1, M.metal, { noCollide: true });
        for (let q = lx0 + 0.3; q < lx1 - 1.0; q += 0.6) lbox(q - 0.02, F + 0.6, lz0 + 0.6, q + 0.02, F + 0.62, lz0 + 0.62, M.metal, { noCollide: true });
        // armarios altos
        lbox(lx0, F + 1.5, lz0, lx1 - 0.8, F + 2.2, lz0 + 0.35, white, { noCollide: true });
        // frigorífico
        lbox(lx1 - 0.78, F, lz0, lx1, F + 1.85, lz0 + 0.7, G.mat(0xe8e8e8, { shininess: 60 }));
        lbox(lx1 - 0.74, F + 1.1, lz0 + 0.7, lx1 - 0.7, F + 1.5, lz0 + 0.73, M.metal, { noCollide: true });
      }
      function tv(lx0, lx1, lz0) {
        lbox(lx0, F, lz0, lx1, F + 0.5, lz0 + 0.45, wood);
        const mid = (lx0 + lx1) / 2;
        lbox(mid - 0.65, F + 0.62, lz0 + 0.12, mid + 0.65, F + 1.36, lz0 + 0.17, G.mat(0x0c0c10, { shininess: 90 }), { noCollide: true });
        lbox(mid - 0.08, F + 0.5, lz0 + 0.12, mid + 0.08, F + 0.62, lz0 + 0.2, dark, { noCollide: true });
      }

      if (opts.barn) {
        // pacas de heno y un tractor de juguete... de verdad: pacas y bebederos
        const hay = G.mat(0xd8b860);
        for (let i = 0; i < 6; i++) lbox(-hx + 1 + (i % 3) * 1.3, F + Math.floor(i / 3) * 0.6, -hz + 1, -hx + 2.2 + (i % 3) * 1.3, F + 0.6 + Math.floor(i / 3) * 0.6, -hz + 2.2, hay);
        lbox(hx - 3, F, -hz + 0.6, hx - 0.6, F + 0.6, -hz + 1.2, M.metal);
        for (let i = 0; i < 3; i++) lbox(-hx + 0.4, F, -2 + i * 2.2, -hx + 0.5, F + 1.3, -0.4 + i * 2.2, wood, { noCollide: true });
      } else if (LW >= 10 && LD >= 8) {
        // planta baja: cocina al fondo-izquierda, comedor, salón delante-izquierda, TV al fondo
        kitchen(ix0, Math.min(ix0 + 3.6, -0.6), iz0);
        table(ix0 + 2.2, -0.6, 1.5, 0.85, 0.76, woodL);
        chair(ix0 + 1.7, -1.35, -1); chair(ix0 + 2.7, -1.35, -1); chair(ix0 + 1.7, 0.15, 1); chair(ix0 + 2.7, 0.15, 1);
        sofa(ix0, 1.4, ix0 + 0.9, Math.min(1.4 + 2.2, iz1 - 0.4), 'l');
        table(ix0 + 1.9, 1.4 + 1.1, 0.6, 1.0, 0.42, wood);
        rug(ix0 + 1.1, 1.3, ix0 + 3.2, Math.min(3.8, iz1 - 0.3), 0x8a3a3a);
        tv(0.4, Math.min(2.4, sx0 - 0.4), iz0);
        plant(ix1 - 0.4, iz1 - 0.4);
        if (floors === 1) {
          bed(ix1 - 1.5, iz0 + 0.1, ix1 - 0.05, iz0 + 2.1, true);
          shelf(ix1 - 0.35, -0.2, ix1, 1.4, 1.8);
        }
        // pisos superiores: dormitorio
        for (let f = 1; f < floors; f++) {
          const fy = f * h;
          const FL = F + fy;
          const lb = (a, b, c, d2, e, f2, m, o) => lbox(a, b + fy, c, d2, e + fy, f2, m, o);
          lb(ix0 + 0.05, F, iz0 + 0.1, ix0 + 1.65, F + 0.45, iz0 + 2.2, wood);
          lb(ix0 + 0.09, F + 0.45, iz0 + 0.14, ix0 + 1.61, F + 0.62, iz0 + 2.16, white, { noCollide: true });
          lb(ix0 + 0.1, F + 0.5, iz0 + 0.8, ix0 + 1.6, F + 0.66, iz0 + 2.15, G.mat(rng.pick([0x3a5a8a, 0x8a3a4a, 0x5a7a4a])), { noCollide: true });
          lb(ix0 + 0.25, F + 0.62, iz0 + 0.15, ix0 + 1.45, F + 0.76, iz0 + 0.55, white, { noCollide: true });
          lb(ix0 + 1.75, F, iz0 + 0.1, ix0 + 2.25, F + 0.55, iz0 + 0.55, wood);
          lb(ix0, F, 0.6, ix0 + 0.6, F + 2.0, 2.4, wood); // armario
          lb(ix0 + 0.6, F + 1.0, 1.45, ix0 + 0.63, F + 1.2, 1.55, M.metal, { noCollide: true });
          lb(0.2, F, iz0, 1.6, F + 0.75, iz0 + 0.7, woodL); // escritorio
          lb(0.7, F + 0.75, iz0 + 0.1, 1.1, F + 1.05, iz0 + 0.14, dark, { noCollide: true });
          lb(ix0 + 0.8, F + 0.02, -0.5, ix0 + 2.8, F + 0.035, 0.6, G.mat(0x4a5a7a), { noCollide: true, noShadow: true });
          void FL;
        }
      } else {
        // casa pequeña: cama, mesa y estufa
        bed(ix0 + 0.05, iz0 + 0.05, ix0 + 1.45, iz0 + 2.05, true);
        table(ix1 - 1.2, -0.3, 1.0, 0.8, 0.76, woodL);
        chair(ix1 - 1.2, 0.35, 1);
        lbox(ix1 - 0.8, F, iz0, ix1, F + 0.9, iz0 + 0.7, G.mat(0x2a2a2a));
        rug(-0.9, -0.6, 0.9, 1.0, 0x6a4a8a);
      }

      // porche con tejadillo en casas de una planta
      if (floors === 1 && !opts.barn && rng() < 0.6) {
        lbox(-door / 2 - 1.2, -0.3, hz + 0.25, door / 2 + 1.2, 0.12, hz + 2.2, M.wood, { noShadow: true });
        for (const px of [-door / 2 - 1.05, door / 2 + 1.05]) lbox(px - 0.08, 0.12, hz + 2.0, px + 0.08, 2.6, hz + 2.16, M.white, { noCollide: true });
        lbox(-door / 2 - 1.3, 2.6, hz + 0.15, door / 2 + 1.3, 2.75, hz + 2.35, texMat('roof', roofCol), { noCollide: true });
      }

      // botín dentro (en coordenadas locales)
      const lp = (lx, ly, lz, chest) => { const p = toW(lx, lz); G.lootSpots.push({ x: p[0], y: y0 + ly, z: p[1], chest }); };
      if (opts.barn) { lp(0, fnd + 0.05, 0, true); lp(hx - 2, fnd + 0.05, hz - 2, false); }
      else {
        lp(Math.min(hx * 0.5, sx0 - 1), fnd + 0.05, hz * 0.45, rng() < 0.7);
        lp(0.6, fnd + 0.05, -0.8, false);
        for (let f = 1; f < floors; f++) lp(-hx * 0.15, f * h + fnd + 0.05, hz * 0.5, f === floors - 1 || rng() < 0.5);
      }
    }
    function shadeHex(hex, k) { const c = new THREE.Color(hex); return new THREE.Color(Math.min(1, c.r * k), Math.min(1, c.g * k), Math.min(1, c.b * k)).getHex(); }
    G.house = house;
    function addRampMesh(r, mat, width) {
      const len = Math.hypot(4, 4);
      const w = width || 4;
      const geo = new THREE.BoxGeometry(w, 0.25, len);
      const m = new THREE.Mesh(geo, mat);
      const cx = (r.minX + r.maxX) / 2, cz = (r.minZ + r.maxZ) / 2;
      m.position.set(cx, r.minY + 2, cz);
      const ang = Math.PI / 4;
      if (r.dir === 0) m.rotation.set(-ang, 0, 0);
      else if (r.dir === 2) m.rotation.set(ang, 0, 0);
      else if (r.dir === 1) { m.rotation.set(0, Math.PI / 2, 0); m.rotateX(ang); }
      else { m.rotation.set(0, Math.PI / 2, 0); m.rotateX(-ang); }
      // ajustar el ancho para rampas estrechas en x
      if (r.dir === 0 || r.dir === 2) m.scale.x = (r.maxX - r.minX) / w;
      else m.scale.x = (r.maxZ - r.minZ) / w;
      m.castShadow = true; m.receiveShadow = true;
      scene.add(m); r.mesh = m; r.maxY = r.minY + 4;
      G.ramps.push(r);
      return m;
    }
    G.addRampMesh = addRampMesh;

    // ---------------- AEROPUERTO ROTA ----------------
    const ay = G.zoneH('aeropuerto');
    G.airportY = ay;
    const rwTex = canvasTex(256, 1024, (g, w, h) => {
      g.fillStyle = '#34373c'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(255,255,255,${Math.random() * 0.05})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
      g.fillStyle = '#f4f4f4';
      for (let y = 120; y < h - 120; y += 60) g.fillRect(w / 2 - 3, y, 6, 32);
      for (let i = 0; i < 8; i++) { g.fillRect(20 + i * 28, 14, 14, 80); g.fillRect(20 + i * 28, h - 94, 14, 80); }
      g.fillRect(8, 0, 4, h); g.fillRect(w - 12, 0, 4, h);
      g.font = 'bold 40px sans-serif'; g.textAlign = 'center';
      g.save(); g.translate(w / 2, 130); g.fillText('09', 0, 0); g.restore();
      g.save(); g.translate(w / 2, h - 110); g.rotate(Math.PI); g.fillText('27', 0, 0); g.restore();
    });
    const runway = new THREE.Mesh(new THREE.PlaneGeometry(30, 320), new THREE.MeshLambertMaterial({ map: rwTex }));
    runway.rotation.x = -Math.PI / 2; runway.rotation.z = Math.PI / 2;
    runway.position.set(200, ay + 0.06, 175); runway.receiveShadow = true; scene.add(runway);
    G.runway = { x0: 40, x1: 360, z: 175, y: ay };
    // calle de rodaje y plataforma
    const apron = new THREE.Mesh(new THREE.PlaneGeometry(150, 50), M.asphalt);
    apron.rotation.x = -Math.PI / 2; apron.position.set(200, ay + 0.05, 225); apron.receiveShadow = true; scene.add(apron);
    const taxi = new THREE.Mesh(new THREE.PlaneGeometry(14, 30), M.asphalt);
    taxi.rotation.x = -Math.PI / 2; taxi.position.set(140, ay + 0.055, 197); scene.add(taxi);
    // luces de pista
    const lightMat = new THREE.MeshBasicMaterial({ color: 0xfff2a8 });
    const lightGeo = new THREE.BoxGeometry(0.5, 0.3, 0.5);
    for (let x = 42; x <= 358; x += 16) for (const z of [159.5, 190.5]) {
      const l = new THREE.Mesh(lightGeo, lightMat); l.position.set(x, ay + 0.15, z); scene.add(l);
    }
    // terminal (se puede entrar)
    const tx0 = 150, tx1 = 250, tz0 = 238, tz1 = 262, th = 9;
    box(tx0, ay - 1, tz0, tx1, ay + 0.2, tz1, M.concrete, { noShadow: true });
    const termMat = new THREE.MeshLambertMaterial({ color: 0xdfe3e6 });
    box(tx0, ay, tz1 - 0.5, tx1, ay + th, tz1, termMat);
    box(tx0, ay, tz0, tx0 + 0.5, ay + th, tz1, termMat);
    box(tx1 - 0.5, ay, tz0, tx1, ay + th, tz1, termMat);
    // fachada de cristal con 3 puertas
    for (let i = 0; i < 4; i++) {
      const sx = tx0 + 0.5 + i * 25, ex = sx + 21;
      box(sx, ay, tz0, ex, ay + th, tz0 + 0.3, M.glass, { noShadow: true });
      if (i < 3) box(ex, ay + 3.2, tz0, ex + 4, ay + th, tz0 + 0.3, M.glass, { noShadow: true });
    }
    box(tx0 - 2, ay + th, tz0 - 4, tx1 + 2, ay + th + 0.8, tz1 + 1, M.white);
    const sign = canvasTex(512, 64, (g, w, h) => { g.fillStyle = '#0d3b66'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('AEROPUERTO ISLA ROTA', w / 2, h / 2 + 2); });
    const signM = new THREE.Mesh(new THREE.PlaneGeometry(40, 5), new THREE.MeshBasicMaterial({ map: sign }));
    signM.position.set(200, ay + th + 3.2, tz0 - 4.1); signM.rotation.y = Math.PI; scene.add(signM);
    box(198, ay + th + 0.8, tz0 - 4.2, 202, ay + th + 0.9, tz0 - 4, M.dark, { noCollide: true });
    // mostradores y cintas dentro
    for (let i = 0; i < 5; i++) box(160 + i * 18, ay, 252, 168 + i * 18, ay + 1.1, 255, M.dark);
    for (let i = 0; i < 6; i++) G.lootSpots.push({ x: 158 + i * 17, y: ay + 0.2, z: 246, chest: i % 2 === 0 });
    // torre de control
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.4, 30, 16), M.concrete);
    tower.position.set(290, ay + 15, 250); tower.castShadow = true; scene.add(tower);
    G.addBox({ minX: 287.5, minY: ay, minZ: 247.5, maxX: 292.5, maxY: ay + 30, maxZ: 252.5 });
    const cab = new THREE.Mesh(new THREE.CylinderGeometry(6, 5, 5, 8), M.glass); cab.position.set(290, ay + 32.5, 250); scene.add(cab);
    const capT = new THREE.Mesh(new THREE.CylinderGeometry(6.6, 6.6, 0.8, 8), M.white); capT.position.set(290, ay + 35.4, 250); scene.add(capT);
    box(284, ay + 29.6, 244, 296, ay + 30, 256, M.concrete);
    G.lootSpots.push({ x: 290, y: ay + 30.1, z: 247, chest: true });
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.6, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff2020 })); beacon.position.set(290, ay + 36.5, 250); scene.add(beacon);
    G.beacon = beacon;
    // escalera exterior de la torre (rampas en zigzag)
    for (let k = 0; k < 7; k++) {
      const r = { minX: 293, maxX: 296, minZ: k % 2 === 0 ? 244 : 248, maxZ: k % 2 === 0 ? 248 : 252, minY: ay + k * 4, dir: k % 2 === 0 ? 0 : 2, static: true };
      if (k === 6) { r.minY = ay + 26; }
      addRampMesh(r, M.metal, 3);
      box(293, ay + k * 4 + 3.8, k % 2 === 0 ? 248 : 243, 296, ay + k * 4 + 4, k % 2 === 0 ? 253 : 244, M.metal);
    }
    // hangar
    const hx0 = 60, hx1 = 110, hz0 = 210, hz1 = 255, hh = 16;
    const hangMat = new THREE.MeshLambertMaterial({ color: 0x6d7a86 });
    tbox(hx0, ay, hz1 - 0.6, hx1, ay + hh, hz1, 'metal', 0x8796a3);
    tbox(hx0, ay, hz0, hx0 + 0.6, ay + hh, hz1, 'metal', 0x8796a3);
    tbox(hx1 - 0.6, ay, hz0, hx1, ay + hh, hz1, 'metal', 0x8796a3);
    void hangMat;
    box(hx0 - 1, ay + hh, hz0 - 1, hx1 + 1, ay + hh + 1, hz1 + 1, M.roofGray);
    G.lootSpots.push({ x: 75, y: ay + 0.2, z: 240, chest: true }, { x: 95, y: ay + 0.2, z: 235, chest: true }, { x: 85, y: ay + 0.2, z: 225, chest: false });
    // depósitos de combustible
    for (let i = 0; i < 3; i++) {
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(4, 4, 8, 16), M.white);
      tank.position.set(330 + i * 10, ay + 4, 232); tank.castShadow = true; scene.add(tank);
      G.addBox({ minX: 326 + i * 10, minY: ay, minZ: 228, maxX: 334 + i * 10, maxY: ay + 8, maxZ: 236 });
    }
    // contenedores de equipaje
    for (let i = 0; i < 4; i++) box(125 + i * 4, ay, 230, 128 + i * 4, ay + 2.4, 236, i % 2 ? M.yellow : M.red);
    G.planeSpawn = { x: 205, y: ay, z: 222, yaw: Math.PI / 2 };
    G.carSpawns.push({ x: 140, z: 222, yaw: 0, model: 'furia' }, { x: 260, z: 230, yaw: Math.PI, model: 'toro' });

    // ---------------- CIUDAD QUEBRADA ----------------
    const cy = G.zoneH('ciudad');
    const cityAsph = new THREE.Mesh(new THREE.PlaneGeometry(196, 206), M.asphalt);
    cityAsph.rotation.x = -Math.PI / 2; cityAsph.position.set(-155, cy + 0.04, 130); cityAsph.receiveShadow = true; scene.add(cityAsph);
    // rótulos de tiendas (un atlas; cada rótulo usa una franja distinta)
    const SHOPS = ['SUPER ROTA', 'CAFÉ GRIETA', 'FARMACIA', 'PANADERÍA', 'FERRETERÍA', 'MODA ISLA', 'PIZZERÍA', 'LIBRERÍA'];
    const shopTex = canvasTex(512, 512, (g, w, h) => {
      const cols = ['#c8352a', '#2a6a4a', '#1d6f8a', '#b8862a', '#4a4a5a', '#8a2a6a', '#d8542a', '#2a4a8a'];
      SHOPS.forEach((s, i) => {
        g.fillStyle = cols[i]; g.fillRect(0, i * 64, w, 64);
        g.fillStyle = 'rgba(255,255,255,0.15)'; g.fillRect(0, i * 64, w, 6);
        g.fillStyle = '#fff'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, w / 2, i * 64 + 34);
      });
    });
    shopTex.wrapS = shopTex.wrapT = THREE.ClampToEdgeWrapping; shopTex.encoding = THREE.sRGBEncoding;
    const signMat = new THREE.MeshLambertMaterial({ map: shopTex, emissive: 0x222222 });
    function signPlane(x, y, z, rotY, wdt, idx) {
      const g = new THREE.PlaneGeometry(wdt, wdt / 8);
      const uv = g.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - (idx + 1 - uv.getY(i)) / 8);
      const m = new THREE.Mesh(g, signMat); m.position.set(x, y, z); m.rotation.y = rotY; scene.add(m); statics.push(m);
    }
    // edificio de oficinas con tienda en la planta baja (se puede entrar)
    function shopTower(cx, cz, w, d, hgt, side) {
      const y0 = cy, gh = 4.6, t = 0.4;
      const ns = side === 'n' || side === 's';
      const LW = ns ? w : d, LD = ns ? d : w, hx = LW / 2, hz = LD / 2;
      const toW = (lx, lz) => side === 's' ? [cx + lx, cz + lz] : side === 'n' ? [cx - lx, cz - lz] : side === 'e' ? [cx + lz, cz - lx] : [cx - lz, cz + lx];
      const L = (a, b, c, d2, e, f) => { const p = toW(a, c), q = toW(d2, f); return [Math.min(p[0], q[0]), y0 + b, Math.min(p[1], q[1]), Math.max(p[0], q[0]), y0 + e, Math.max(p[1], q[1])]; };
      const lb = (a, b, c, d2, e, f, m, o) => { const k = L(a, b, c, d2, e, f); return box(k[0], k[1], k[2], k[3], k[4], k[5], m, o); };
      const ltb = (a, b, c, d2, e, f, kind, col, o) => { const k = L(a, b, c, d2, e, f); return tbox(k[0], k[1], k[2], k[3], k[4], k[5], kind, col, o); };
      const col = rng.pick([0xe8e4dc, 0xd8cfc0, 0xc8d0d8, 0xe0d4c8, 0xd0c8c0]);
      // suelo de baldosas
      lb(-hx, -1, -hz, hx, 0.15, hz, M.concrete, { noShadow: true });
      ltb(-hx + t, 0.15, -hz + t, hx - t, 0.17, hz - t, 'tile', 0xffffff, { noCollide: true, noShadow: true });
      // paredes de la planta baja: fondo y laterales macizos
      ltb(-hx, 0.15, -hz, hx, gh, -hz + t, 'plaster', col);
      ltb(-hx, 0.15, -hz + t, -hx + t, gh, hz, 'plaster', col);
      ltb(hx - t, 0.15, -hz + t, hx, gh, hz, 'plaster', col);
      // escaparate: pilares, cristales y puerta central de 2.2 m
      const door = 2.2;
      const pillars = [-hx, -door / 2 - 0.4, door / 2, hx - 0.4];
      for (const px of [-hx + 0.0, hx - 0.5]) ltb(px, 0.15, hz - t, px + 0.5, gh, hz, 'plaster', col);
      ltb(-door / 2 - 0.4, 0.15, hz - t, -door / 2, gh, hz, 'plaster', col);
      ltb(door / 2, 0.15, hz - t, door / 2 + 0.4, gh, hz, 'plaster', col);
      ltb(-hx, 3.2, hz - t, hx, gh, hz, 'plaster', col);
      for (const [a0, a1] of [[-hx + 0.5, -door / 2 - 0.4], [door / 2 + 0.4, hx - 0.5]]) {
        lb(a0, 0.15, hz - 0.25, a1, 0.6, hz - 0.15, M.dark);
        lb(a0, 0.6, hz - 0.22, a1, 3.2, hz - 0.18, M.glass, { noRay: true, noShadow: true });
        for (let q = a0 + 2; q < a1 - 0.5; q += 2) lb(q - 0.04, 0.6, hz - 0.26, q + 0.04, 3.2, hz - 0.14, M.dark, { noCollide: true });
      }
      void pillars;
      // marco de la puerta y toldo
      lb(-door / 2, 2.8, hz - 0.3, door / 2, 3.2, hz - 0.1, M.dark, { noCollide: true });
      const awn = G.mat(rng.pick([0xc8352a, 0x2a6a4a, 0x1d6f8a, 0xd8a02a]));
      lb(-hx + 0.4, 3.3, hz, hx - 0.4, 3.45, hz + 1.6, awn, { noCollide: true });
      // rótulo
      const sp = toW(0, hz + 0.05), rotY = { s: 0, n: Math.PI, e: Math.PI / 2, w: -Math.PI / 2 }[side];
      signPlane(sp[0], y0 + 3.95, sp[1], rotY, Math.min(LW - 2, 10), Math.floor(rng() * SHOPS.length));
      // techo de la tienda y pisos de oficinas (macizos, con fachada de ventanas)
      lb(-hx, gh, -hz, hx, gh + 0.4, hz, M.concrete);
      lb(-hx + t, gh - 0.02, -hz + t, hx - t, gh, hz - t, ceilMat, { noCollide: true, noShadow: true });
      const k = L(-hx, gh + 0.4, -hz, hx, hgt, hz);
      tbox(k[0], k[1], k[2], k[3], k[4], k[5], 'facade', col);
      // cornisa y azotea
      lb(-hx - 0.3, hgt, -hz - 0.3, hx + 0.3, hgt + 0.5, hz + 0.3, M.dark);
      lb(-hx + 2, hgt + 0.5, -hz + 2, -hx + 4.5, hgt + 1.7, -hz + 3.5, M.metal);
      lb(hx - 5, hgt + 0.5, -hz + 2, hx - 2, hgt + 2.6, -hz + 4.5, G.mat(0x8a8a8a));
      // interior: estanterías, mostrador con caja, neveras
      const shelfM = G.mat(0xe8e8e8), prod = [0xd84a3a, 0x3a8ad8, 0xf2c230, 0x4ab84a, 0xe88a2a];
      for (let i = 0; i < 3; i++) {
        const lx = -hx + 2.5 + i * Math.max(2.6, (LW - 7) / 3);
        if (lx > hx - 4) break;
        lb(lx - 0.35, 0.15, -hz + 2.5, lx + 0.35, 1.8, hz - 4.5, shelfM);
        for (let s = 0; s < 3; s++) for (let q = -hz + 2.7; q < hz - 4.7; q += 0.7)
          lb(lx - 0.42, 0.45 + s * 0.5, q, lx + 0.42, 0.7 + s * 0.5, q + 0.5, G.mat(prod[(((i + s + Math.round(q * 3)) % 5) + 5) % 5]), { noCollide: true });
      }
      lb(hx - 3.2, 0.15, hz - 4, hx - 1.2, 1.05, hz - 2.8, G.mat(0x6a4a2a));
      lb(hx - 2.6, 1.05, hz - 3.8, hx - 1.8, 1.4, hz - 3.2, M.dark, { noCollide: true });
      for (let q = -hx + 1; q < hx - 2; q += 1.4) lb(q, 0.15, -hz + t, q + 1.2, 2.1, -hz + t + 0.8, G.mat(0xd8e8f0, { shininess: 80 }));
      const lp = (lx, lz, ch) => { const p = toW(lx, lz); G.lootSpots.push({ x: p[0], y: y0 + 0.2, z: p[1], chest: ch }); };
      lp(hx - 2.2, hz - 1.6, true); lp(-hx + 1.4, hz - 2.2, false); lp(0, -hz + 1.6, rng() < 0.5);
      G.lootSpots.push({ x: cx, y: y0 + hgt + 0.55, z: cz, chest: true });
    }
    for (let bx = 0; bx < 4; bx++) for (let bz = 0; bz < 4; bz++) {
      const cx = -230 + bx * 50 + 15, cz = 52 + bz * 50 + 15;
      // acera de la manzana con bordillo
      tbox(cx - 21, cy - 0.5, cz - 21, cx + 21, cy + 0.14, cz + 21, 'tile', 0xc8c4bc, { noShadow: true });
      const r = rng();
      const side = rng.pick(['n', 's', 'e', 'w']);
      if (r < 0.3) {
        house(cx, cz, 16, 14, 4, side, rng.pick(houseColors), 2);
      } else if (r < 0.38) {
        // plaza con fuente, bancos y árboles
        const f = new THREE.Mesh(new THREE.CylinderGeometry(4, 4.5, 1, 20), M.concrete); f.position.set(cx, cy + 0.5, cz); scene.add(f);
        G.addBox({ minX: cx - 4, minY: cy, minZ: cz - 4, maxX: cx + 4, maxY: cy + 1, maxZ: cz + 4 });
        const wtr = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.6, 0.2, 20), new THREE.MeshPhongMaterial({ color: 0x4fb8e8 })); wtr.position.set(cx, cy + 1, cz); scene.add(wtr);
        const col2 = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.6, 3, 10), M.concrete); col2.position.set(cx, cy + 2, cz); scene.add(col2);
        for (const [bx2, bz2] of [[8, 0], [-8, 0], [0, 8], [0, -8]]) {
          box(cx + bx2 - (bz2 ? 1 : 0.3), cy + 0.14, cz + bz2 - (bz2 ? 0.3 : 1), cx + bx2 + (bz2 ? 1 : 0.3), cy + 0.6, cz + bz2 + (bz2 ? 0.3 : 1), G.mat(0x7a5232));
        }
        G.lootSpots.push({ x: cx + 7, y: cy + 0.2, z: cz + 5, chest: true });
      } else if (r < 0.62) {
        // bloque de pisos: 3 plantas con escalera interior y azotea
        house(cx, cz, 18, 16, 4, side, rng.pick([0xd8b89a, 0xc8a080, 0xe8d8c0, 0xb8c8d0]), 3, { flat: true, style: rng() < 0.6 ? 'brick' : 'plaster' });
      } else {
        const hgt = 16 + Math.floor(rng() * 5) * 6;
        const w = 18 + Math.floor(rng() * 4) * 2, d = 18 + Math.floor(rng() * 4) * 2;
        shopTower(cx, cz, w, d, hgt, side);
      }
    }
    // farolas con brazo y luz
    const lampM = new THREE.MeshBasicMaterial({ color: 0xfff2c0 });
    for (let i = 0; i < 12; i++) {
      const lx = -240 + i * 16, lz = 40 + (i % 2) * 180;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 6, 6), M.dark); pole.position.set(lx, cy + 3, lz); scene.add(pole); statics.push(pole);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 1.6), M.dark); arm.position.set(lx, cy + 5.9, lz + (i % 2 ? -0.7 : 0.7)); scene.add(arm); statics.push(arm);
      const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.15, 0.3), lampM); bulb.position.set(lx, cy + 5.8, lz + (i % 2 ? -1.4 : 1.4)); scene.add(bulb); statics.push(bulb);
    }
    // marcas viales: líneas discontinuas en las calles
    const lineM = new THREE.MeshBasicMaterial({ color: 0xf2f2e8 });
    for (let k = 0; k < 5; k++) {
      const sx = -230 + k * 50 - 10, sz = 52 + k * 50 - 10;
      for (let q = 45; q < 225; q += 6) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.02, 2.6), lineM); m.position.set(sx, cy + 0.06, q); scene.add(m); statics.push(m); }
      for (let q = -250; q < -55; q += 6) { const m = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.02, 0.2), lineM); m.position.set(q, cy + 0.06, sz); scene.add(m); statics.push(m); }
    }
    G.carSpawns.push({ x: -100, z: 95, yaw: 0, model: 'rayo' }, { x: -200, z: 175, yaw: Math.PI / 2, model: 'furia' });

    // ---------------- PUEBLO QUIETO ----------------
    const pv = [[100, -85, 's'], [130, -88, 's'], [160, -85, 's'], [100, -40, 'n'], [130, -37, 'n'], [165, -40, 'w']];
    for (const [x, z, s] of pv) house(x, z, 12, 10, 4, s, rng.pick(houseColors), rng() < 0.35 ? 2 : 1);
    G.carSpawns.push({ x: 130, z: -62, yaw: Math.PI / 2, model: 'toro' });

    // ---------------- GRANJA VENTOSA ----------------
    const gy = G.zoneH('granja');
    house(170, -260, 20, 14, 6, 'e', 0xa8322a, 1, { barn: true });
    house(212, -235, 10, 9, 4, 's', 0xf0e2a8, 2);
    const silo = new THREE.Mesh(new THREE.CylinderGeometry(4, 4, 18, 16), M.metal); silo.position.set(205, gy + 9, -285); silo.castShadow = true; scene.add(silo);
    const siloTop = new THREE.Mesh(new THREE.SphereGeometry(4, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), M.roofRed); siloTop.position.set(205, gy + 18, -285); scene.add(siloTop);
    G.addBox({ minX: 201, minY: gy, minZ: -289, maxX: 209, maxY: gy + 18, maxZ: -281 });
    // molino de viento
    const mill = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.8, 16, 8), M.white); mill.position.set(150, gy + 8, -225); scene.add(mill);
    const blades = new THREE.Group(); blades.position.set(150, gy + 16, -224.2);
    for (let i = 0; i < 4; i++) { const bl = new THREE.Mesh(new THREE.BoxGeometry(0.8, 7, 0.1), M.white); bl.position.y = 3.5; const p = new THREE.Group(); p.rotation.z = i * Math.PI / 2; p.add(bl); blades.add(p); }
    scene.add(blades); G.windmill = blades;
    // balas de paja
    for (let i = 0; i < 6; i++) { const hb = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1.6, 12), new THREE.MeshLambertMaterial({ color: 0xe0c060 })); hb.rotation.z = Math.PI / 2; hb.position.set(145 + i * 3.2, gy + 1, -295); scene.add(hb); G.addBox({ minX: 144.2 + i * 3.2, minY: gy, minZ: -296, maxX: 145.8 + i * 3.2, maxY: gy + 2, maxZ: -294 }); }
    G.carSpawns.push({ x: 190, z: -225, yaw: 0, model: 'toro' });

    // ---------------- MUELLE SALADO ----------------
    const my = G.zoneH('muelle');
    house(375, -135, 12, 10, 4, 'e', 0x6e8fa8, 1);
    house(375, -105, 12, 10, 4, 'e', 0xd8c8a0, 1);
    box(400, my - 0.4, -126, 470, my + 0.2, -114, M.wood); // muelle
    for (let x = 404; x < 470; x += 8) for (const z of [-125.5, -114.5]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 8, 6), M.wood); p.position.set(x, my - 4, z); scene.add(p); }
    for (let i = 0; i < 5; i++) box(408 + i * 4, my + 0.2, -150 + (i % 2) * 3, 411 + i * 4, my + 2.8, -143 + (i % 2) * 3, i % 2 ? M.red : new THREE.MeshLambertMaterial({ color: 0x2a6fb0 }));
    G.lootSpots.push({ x: 465, y: my + 0.25, z: -120, chest: true }, { x: 420, y: my + 0.25, z: -120, chest: false });
    // barco
    const boat = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.BoxGeometry(16, 3, 6), new THREE.MeshLambertMaterial({ color: 0xf2f2f2 })); hull.position.y = 0.5; boat.add(hull);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(5, 3, 4), new THREE.MeshLambertMaterial({ color: 0x2a6fb0 })); cabin.position.set(-2, 3.5, 0); boat.add(cabin);
    boat.position.set(445, 0, -134); scene.add(boat); G.boat = boat;
    G.addBox({ minX: 437, minY: -1, minZ: -137, maxX: 453, maxY: 2, maxZ: -131 });
    G.lootSpots.push({ x: 448, y: 2.05, z: -134, chest: true });
    G.carSpawns.push({ x: 380, z: -90, yaw: -Math.PI / 2, model: 'rayo' });

    // ---------------- FARO PARTIDO ----------------
    const fy = G.zoneH('faro');
    const fBase = new THREE.Mesh(new THREE.CylinderGeometry(4, 5.5, 26, 16), M.white); fBase.position.set(-205, fy + 13, -432); fBase.castShadow = true; scene.add(fBase);
    for (let i = 0; i < 3; i++) { const st = new THREE.Mesh(new THREE.CylinderGeometry(4.6 - i * 0.4, 4.9 - i * 0.4, 2.5, 16), M.red); st.position.set(-205, fy + 5 + i * 7, -432); scene.add(st); }
    G.addBox({ minX: -209, minY: fy, minZ: -436, maxX: -201, maxY: fy + 26, maxZ: -428 });
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 3, 12), new THREE.MeshBasicMaterial({ color: 0xfff6c0 })); lamp.position.set(-205, fy + 27.5, -432); scene.add(lamp);
    // la mitad rota del faro, caída
    const broken = new THREE.Mesh(new THREE.CylinderGeometry(3, 3.6, 12, 16), M.white); broken.rotation.z = Math.PI / 2 - 0.15; broken.position.set(-190, fy + 2.5, -420); broken.castShadow = true; scene.add(broken);
    G.addBox({ minX: -197, minY: fy, minZ: -423, maxX: -183, maxY: fy + 5, maxZ: -417 });
    house(-218, -416, 9, 8, 4, 'e', 0xe8e0d0, 1);

    // ---------------- CUMBRE ROTA ----------------
    const ky = G.zoneH('cumbre');
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 1.2, 30, 6), M.red); ant.position.set(-300, ky + 15, -180); scene.add(ant);
    G.addBox({ minX: -301, minY: ky, minZ: -181, maxX: -299, maxY: ky + 30, maxZ: -179 });
    house(-306, -186, 8, 7, 3.5, 'e', 0x8a7a6a, 1);

    // ---------------- PUENTES SOBRE LA GRIETA ----------------
    for (const bz of BRIDGES_Z) {
      const cx = G.crackX(bz);
      const hL = G.groundH(cx - 26, bz), hR = G.groundH(cx + 26, bz);
      if (Math.max(hL, hR) < 1) continue;
      const deck = Math.max(hL, hR, 3) + 0.3;
      box(cx - 26, deck - 0.7, bz - 6, cx + 26, deck, bz + 6, M.concrete);
      box(cx - 26, deck, bz - 6, cx + 26, deck + 1.1, bz - 5.6, M.metal);
      box(cx - 26, deck, bz + 5.6, cx + 26, deck + 1.1, bz + 6, M.metal);
      for (const px of [cx - 9, cx + 9]) { const p = new THREE.Mesh(new THREE.BoxGeometry(2, 14, 2), M.concrete); p.position.set(px, deck - 7.5, bz); scene.add(p); }
      // rampas de acceso si el puente queda alto
      for (const side of [-1, 1]) {
        const gh = G.groundH(cx + side * 30, bz);
        const diff = deck - gh;
        if (diff > 0.6) {
          const L = Math.min(diff * 3, 30);
          const rx0 = side < 0 ? cx - 26 - L : cx + 26, rx1 = side < 0 ? cx - 26 : cx + 26 + L;
          const rampGeo = new THREE.BoxGeometry(Math.hypot(L, diff), 0.5, 12);
          const rm = new THREE.Mesh(rampGeo, M.concrete);
          rm.position.set((rx0 + rx1) / 2, deck - diff / 2 - 0.2, bz); rm.receiveShadow = true; scene.add(rm);
          rm.rotation.z = side < 0 ? Math.atan2(diff, L) : -Math.atan2(diff, L);
          G.slopes = G.slopes || [];
          G.slopes.push({ x0: rx0, x1: rx1, z0: bz - 6, z1: bz + 6, yLow: deck - diff, yHigh: deck, highAtX1: side < 0 });
        }
      }
    }

    // ---------------- CARRETERAS (cintas sobre el terreno) ----------------
    const roads = [
      [[-60, 150], [G.crackX(150) - 30, 150], [G.crackX(150) + 30, 150], [40, 205], [140, 205]],
      [[-60, 60], [-20, 20], [G.crackX(-60) - 30, -60], [G.crackX(-60) + 30, -60], [80, -60]],
      [[132, -105], [150, -170], [175, -210]],
      [[185, -60], [280, -80], [360, -110]],
      [[210, 110], [200, 40], [150, -20]],
      [[-60, 120], [-60, 40]]
    ];
    const rp = [], ri = [], ruv = [];
    const roadY = (x, z) => {
      let y = G.groundH(x, z);
      for (const s of G.slopes || []) if (x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1) { const t = (x - s.x0) / (s.x1 - s.x0); y = Math.max(y, s.highAtX1 ? G.lerp(s.yLow, s.yHigh, t) : G.lerp(s.yHigh, s.yLow, t)); }
      G.queryBoxes(x - 0.1, z - 0.1, x + 0.1, z + 0.1, (b) => { if (b.mesh && b.maxY - b.minY < 1 && x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ) y = Math.max(y, b.maxY); });
      return y;
    };
    for (const road of roads) {
      for (let s = 0; s < road.length - 1; s++) {
        const [ax, az] = road[s], [bx, bz] = road[s + 1];
        const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(L / 3));
        const v0 = road.vAcc || 0; road.vAcc = v0 + L / 8;
        const nx = -(bz - az) / L * 4, nz = (bx - ax) / L * 4;
        for (let k = 0; k <= n; k++) {
          const t = k / n, x = ax + (bx - ax) * t, z = az + (bz - az) * t;
          const base = rp.length / 3;
          rp.push(x + nx, roadY(x + nx, z + nz) + 0.14, z + nz, x - nx, roadY(x - nx, z - nz) + 0.14, z - nz);
          ruv.push(0, v0 + t * L / 8, 1, v0 + t * L / 8);
          if (k > 0) ri.push(base - 2, base - 1, base, base - 1, base + 1, base);
        }
      }
    }
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(rp, 3)); rg.setAttribute('uv', new THREE.Float32BufferAttribute(ruv, 2)); rg.setIndex(ri); rg.computeVertexNormals();
    const asphalt = canvasTex(128, 256, (g, w, h) => {
      const im = g.createImageData(w, h), r = G.makeRng(33);
      for (let p = 0; p < w * h; p++) { const v = 70 + (r() - 0.5) * 26 + (r() < 0.03 ? 25 : 0); im.data[p * 4] = v; im.data[p * 4 + 1] = v + 1; im.data[p * 4 + 2] = v + 4; im.data[p * 4 + 3] = 255; }
      g.putImageData(im, 0, 0);
      g.fillStyle = 'rgba(30,30,32,0.12)'; for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(r() * w, r() * h, 6 + r() * 14, 10 + r() * 30, 0, 0, 6.3); g.fill(); }
      g.fillStyle = 'rgba(235,235,225,0.85)'; g.fillRect(5, 0, 4, h); g.fillRect(w - 9, 0, 4, h);
      g.fillStyle = 'rgba(240,200,60,0.9)'; g.fillRect(w / 2 - 2, 10, 4, h / 2 - 20); g.fillRect(w / 2 - 2, h / 2 + 10, 4, h / 2 - 20);
    });
    asphalt.encoding = THREE.sRGBEncoding;
    const roadMesh = new THREE.Mesh(rg, new THREE.MeshLambertMaterial({ map: asphalt, polygonOffset: true, polygonOffsetFactor: -2, side: THREE.DoubleSide }));
    roadMesh.receiveShadow = true; scene.add(roadMesh);
    G.roads = roads;

    // ---------------- ÁRBOLES Y ROCAS ----------------
    const treeSpots = [];
    const blocked = (x, z) => {
      for (const zn of ZONES) if (rectDist(x, z, zn) < 6 && zn.id !== 'cumbre') return true;
      if (Math.abs(x - G.crackX(z)) < 26) return true;
      for (const road of roads) for (let s = 0; s < road.length - 1; s++) {
        const [ax, az] = road[s], [bx, bz] = road[s + 1];
        const vx = bx - ax, vz = bz - az, L2 = vx * vx + vz * vz;
        const t = G.clamp(((x - ax) * vx + (z - az) * vz) / L2, 0, 1);
        if (Math.hypot(x - ax - vx * t, z - az - vz * t) < 8) return true;
      }
      return false;
    };
    for (let i = 0; i < 2600 && treeSpots.length < 900; i++) {
      let x, z;
      if (i < 700) { x = -330 + rng.range(-110, 110); z = 300 + rng.range(-110, 110); } // Bosque Hueco
      else { x = rng.range(-HALF, HALF); z = rng.range(-HALF, HALF); }
      const h = G.groundH(x, z);
      if (h < 2.5 || h > 50) continue;
      if (blocked(x, z)) continue;
      if (i >= 700 && G.noise(x * 0.01 + 3, z * 0.01) < -0.05) continue;
      treeSpots.push({ x, z, y: h, s: rng.range(0.8, 1.5), kind: rng() < 0.6 ? 0 : 1 });
    }
    // ---- geometrías de árboles con colores por vértice ----
    const LC = (hex) => new THREE.Color(hex).convertSRGBToLinear();
    function paint(geo, fn) { // fn(x,y,z) -> THREE.Color
      const p = geo.attributes.position, c = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i++) { const k = fn(p.getX(i), p.getY(i), p.getZ(i)); c[i * 3] = k.r; c[i * 3 + 1] = k.g; c[i * 3 + 2] = k.b; }
      geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
      return geo;
    }
    function mergeGeos(list) {
      const geos = list.map((g) => (g.index ? g.toNonIndexed() : g));
      let n = 0; geos.forEach((g) => { n += g.attributes.position.count; });
      const P = new Float32Array(n * 3), Nn = new Float32Array(n * 3), C = new Float32Array(n * 3);
      let o = 0;
      geos.forEach((g) => { P.set(g.attributes.position.array, o * 3); Nn.set(g.attributes.normal.array, o * 3); C.set(g.attributes.color.array, o * 3); o += g.attributes.position.count; });
      const m = new THREE.BufferGeometry();
      m.setAttribute('position', new THREE.BufferAttribute(P, 3)); m.setAttribute('normal', new THREE.BufferAttribute(Nn, 3)); m.setAttribute('color', new THREE.BufferAttribute(C, 3));
      return m;
    }
    const trng = G.makeRng(seed + 555);
    function jitter(geo, amt, keepBottom) {
      const p = geo.attributes.position, seen = new Map();
      for (let i = 0; i < p.count; i++) {
        const key = Math.round(p.getX(i) * 100) + ',' + Math.round(p.getY(i) * 100) + ',' + Math.round(p.getZ(i) * 100);
        let d = seen.get(key); if (!d) { d = [(trng() - 0.5) * amt, (trng() - 0.5) * amt, (trng() - 0.5) * amt]; seen.set(key, d); }
        p.setXYZ(i, p.getX(i) + d[0], p.getY(i) + (keepBottom ? 0 : d[1]), p.getZ(i) + d[2]);
      }
    }
    // pino: capas de ramas caídas
    function pineGeo(tiers, baseR, h0, tierH, step) {
      const parts = [], dark = LC(0x1f4a26), light = LC(0x3d7a3c);
      for (let k = 0; k < tiers; k++) {
        const r = baseR * (1 - k / (tiers + 0.6)), y0 = h0 + k * step;
        const cone = new THREE.ConeGeometry(r, tierH, 10, 2, true);
        const p = cone.attributes.position;
        for (let i = 0; i < p.count; i++) { // borde de abajo un poco caído y ondulado
          const y = p.getY(i); if (y < -tierH * 0.49) { const a = Math.atan2(p.getZ(i), p.getX(i)); p.setY(i, y - 0.25 - 0.18 * Math.sin(a * 5 + k)); }
        }
        cone.rotateY(k * 0.7);
        cone.translate(0, y0 + tierH / 2, 0);
        cone.computeVertexNormals();
        paint(cone, (x, y) => { const t = G.clamp((y - y0) / tierH, 0, 1); return dark.clone().lerp(light, t * 0.85 + k / tiers * 0.15); });
        parts.push(cone);
      }
      const top = new THREE.ConeGeometry(baseR * 0.22, tierH * 0.9, 8); top.translate(0, h0 + tiers * step + tierH * 0.35, 0); paint(top, () => light);
      parts.push(top);
      // fondo de cada capa (para que no se vea hueco desde abajo)
      for (let k = 0; k < tiers; k++) {
        const r = baseR * (1 - k / (tiers + 0.6)) * 0.95;
        const disc = new THREE.CircleGeometry(r, 10); disc.rotateX(Math.PI / 2); disc.translate(0, h0 + k * step - 0.2, 0); paint(disc, () => dark);
        parts.push(disc);
      }
      return mergeGeos(parts);
    }
    // frondoso: copa de bultos con normales suaves y ramas
    function leafyGeo(blobs, cy, spread, base, detail) {
      const parts = [], center = new THREE.Vector3(0, cy, 0);
      const dark = LC(base[0]), light = LC(base[1]), bark = LC(0x5a4030);
      for (let b = 0; b < blobs; b++) {
        const a = (b / blobs) * Math.PI * 2 + trng() * 0.5, rr = b === 0 ? 0 : spread * (0.55 + trng() * 0.45);
        const s = (b === 0 ? 1.45 : 1.0 + trng() * 0.45) * spread * 0.85;
        const ico = new THREE.IcosahedronGeometry(1, detail === undefined ? 1 : detail);
        jitter(ico, 0.28);
        ico.scale(s, s * 0.82, s);
        ico.translate(Math.cos(a) * rr, cy + (b === 0 ? 0.6 : (trng() - 0.3) * spread * 0.7), Math.sin(a) * rr);
        // normales mezcladas con la dirección desde el centro de la copa: luz más suave
        const p = ico.attributes.position, nr = ico.attributes.normal, v = new THREE.Vector3(), nn = new THREE.Vector3();
        ico.computeVertexNormals();
        for (let i = 0; i < p.count; i++) {
          v.set(p.getX(i), p.getY(i), p.getZ(i)).sub(center).normalize();
          nn.set(nr.getX(i), nr.getY(i), nr.getZ(i)).lerp(v, 0.7).normalize();
          nr.setXYZ(i, nn.x, nn.y, nn.z);
        }
        paint(ico, (x, y) => dark.clone().lerp(light, G.clamp((y - (cy - spread)) / (spread * 2.2), 0, 1)));
        parts.push(ico);
      }
      for (let k = 0; k < 3; k++) { // ramas
        const br = new THREE.CylinderGeometry(0.06, 0.11, spread * 1.1, 5); br.translate(0, spread * 0.55, 0);
        br.rotateZ(0.75); br.rotateY(k * 2.1 + 0.4); br.translate(0, cy - spread * 0.8, 0);
        paint(br, () => bark); parts.push(br);
      }
      return mergeGeos(parts);
    }
    const TREE_KINDS = [
      { geo: pineGeo(5, 2.4, 1.8, 2.6, 1.55), trunkH: 4.5, trunkR: 0.24, sway: [3, 0.0016] },
      { geo: pineGeo(4, 2.0, 2.2, 2.4, 1.6), trunkH: 4.5, trunkR: 0.2, sway: [3, 0.0018] },
      { geo: leafyGeo(6, 5.6, 2.1, [0x2f5e22, 0x6f9a3a]), trunkH: 4.6, trunkR: 0.26, sway: [3.5, 0.0022] },
      { geo: leafyGeo(5, 5.0, 1.8, [0x3a6420, 0x82a040]), trunkH: 4.0, trunkR: 0.2, sway: [3.2, 0.0024] }
    ];
    treeSpots.forEach((t) => { t.kind = t.kind === 0 ? (trng() < 0.6 ? 0 : 1) : (trng() < 0.55 ? 2 : 3); });
    const trunkGeo = new THREE.CylinderGeometry(0.62, 1, 1, 7, 3); trunkGeo.translate(0, 0.5, 0);
    jitter(trunkGeo, 0.12, true); trunkGeo.computeVertexNormals();
    const barkTex = canvasTex(64, 256, (g, w, h) => {
      g.fillStyle = '#7a5a40'; g.fillRect(0, 0, w, h);
      const r = G.makeRng(17);
      for (let i = 0; i < 120; i++) { g.strokeStyle = r() < 0.5 ? 'rgba(40,25,15,0.5)' : 'rgba(160,130,100,0.35)'; g.lineWidth = 1 + r() * 2; const x = r() * w; g.beginPath(); g.moveTo(x, r() * h); g.lineTo(x + (r() - 0.5) * 4, r() * h); g.stroke(); }
    });
    barkTex.encoding = THREE.sRGBEncoding;
    const trunkMat = new THREE.MeshLambertMaterial({ map: barkTex, color: 0xffffff });
    const trunkM = new THREE.InstancedMesh(trunkGeo, trunkMat, Math.max(1, treeSpots.length));
    const foliage = TREE_KINDS.map((k) => {
      const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
      G.gfx.windify(mat, k.sway[0], k.sway[1]);
      const n = treeSpots.filter((t) => t.kind === TREE_KINDS.indexOf(k)).length;
      const im = new THREE.InstancedMesh(k.geo, mat, Math.max(1, n));
      im.setColorAt(0, new THREE.Color(1, 1, 1)); // crea el búfer de colores con el tamaño completo
      im.n = 0;
      return im;
    });
    const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), ps = new THREE.Vector3(), tcol = new THREE.Color();
    const up = new THREE.Vector3(0, 1, 0);
    treeSpots.forEach((t, i) => {
      const K = TREE_KINDS[t.kind];
      q.setFromAxisAngle(up, trng() * 6.28);
      sc.set(t.s, t.s, t.s); ps.set(t.x, t.y - 0.2, t.z);
      mtx.compose(ps, q, sc);
      const fm = foliage[t.kind];
      fm.setMatrixAt(fm.n, mtx);
      tcol.setHSL(0.0, 0, 1); tcol.offsetHSL((trng() - 0.5) * 0.04, 0, 0); tcol.multiplyScalar(0.82 + trng() * 0.3);
      fm.setColorAt(fm.n, tcol);
      t.fIdx = fm.n++; t.fMesh = fm;
      sc.set(K.trunkR * t.s, K.trunkH * t.s, K.trunkR * t.s); mtx.compose(ps, q, sc);
      trunkM.setMatrixAt(i, mtx);
      t.idx = i; t.hp = 150; t.mtx = mtx.clone();
      t.box = G.addBox({ minX: t.x - 0.4 * t.s, minY: t.y, minZ: t.z - 0.4 * t.s, maxX: t.x + 0.4 * t.s, maxY: t.y + 4.5 * t.s, maxZ: t.z + 0.4 * t.s, tree: t });
      t.id = i;
    });
    trunkM.count = treeSpots.length;
    foliage.forEach((f) => { f.count = f.n; });
    [trunkM, ...foliage].forEach((m) => { m.castShadow = true; m.receiveShadow = true; scene.add(m); if (m.instanceColor) m.instanceColor.needsUpdate = true; });
    G.trees = treeSpots; G.trunkMesh = trunkM;
    G.removeTree = function (t) {
      if (t.dead) return; t.dead = true;
      const z = new THREE.Matrix4().makeScale(0, 0, 0);
      trunkM.setMatrixAt(t.idx, z); trunkM.instanceMatrix.needsUpdate = true;
      t.fMesh.setMatrixAt(t.fIdx, z); t.fMesh.instanceMatrix.needsUpdate = true;
      G.removeBox(t.box);
    };
    // rocas con forma irregular y musgo arriba
    const rockGeo = new THREE.DodecahedronGeometry(1.6, 1);
    jitter(rockGeo, 0.55); rockGeo.computeVertexNormals();
    const rG = LC(0x8e8a84), rD = LC(0x6c6964), rMoss = LC(0x5f7a3a);
    paint(rockGeo, (x, y, z) => { const n = G.noise(x * 1.7, z * 1.7 + y); const c = rD.clone().lerp(rG, G.clamp(n * 0.6 + 0.6, 0, 1)); return y > 0.9 ? c.lerp(rMoss, G.clamp((y - 0.9) * 0.9, 0, 0.7)) : c; });
    const rocks = [];
    for (let i = 0; i < 260; i++) {
      const x = rng.range(-HALF, HALF), z = rng.range(-HALF, HALF), h = G.groundH(x, z);
      if (h < 1 || blocked(x, z)) continue;
      rocks.push({ x, z, y: h, s: rng.range(0.6, 2.2) });
    }
    const rockM = new THREE.InstancedMesh(rockGeo, new THREE.MeshPhongMaterial({ vertexColors: true, flatShading: true, shininess: 4, specular: 0x111111 }), rocks.length);
    rocks.forEach((r, i) => {
      q.setFromEuler(new THREE.Euler(rng() * 0.5, rng() * 6, rng() * 0.5)); sc.set(r.s * 1.3, r.s * 0.8, r.s); ps.set(r.x, r.y + r.s * 0.2, r.z);
      mtx.compose(ps, q, sc); rockM.setMatrixAt(i, mtx);
      G.addBox({ minX: r.x - r.s, minY: r.y - 1, minZ: r.z - r.s, maxX: r.x + r.s, maxY: r.y + r.s * 1.1, maxZ: r.z + r.s });
    });
    rockM.castShadow = true; rockM.receiveShadow = true; scene.add(rockM);

    // ---- dónde crece el pasto (0..1 por vértice del terreno) ----
    const GW = N + 1, gmask = new Float32Array(GW * GW);
    const bareZones = ZONES.filter((z) => z.id === 'aeropuerto' || z.id === 'ciudad' || z.id === 'muelle');
    for (let j = 0; j < GW; j++) for (let i = 0; i < GW; i++) {
      const k = j * GW + i, x = -HALF + i * STEP, z = -HALF + j * STEP, h = H[k];
      let m = G.clamp((h - 2.8) / 1.5, 0, 1) * (1 - G.clamp((h - 36) / 6, 0, 1));
      const sx = (H[j * GW + Math.min(i + 1, N)] - H[j * GW + Math.max(i - 1, 0)]) / (2 * STEP);
      const sz = (H[Math.min(j + 1, N) * GW + i] - H[Math.max(j - 1, 0) * GW + i]) / (2 * STEP);
      m *= 1 - G.clamp((Math.hypot(sx, sz) - 0.45) * 3, 0, 1);
      if (m > 0) for (const zn of bareZones) m *= G.clamp((rectDist(x, z, zn) - 1) / 6, 0, 1);
      if (m > 0) for (const hs of G.houses) { const r = Math.max(hs.w, hs.d) / 2 + 2; if (Math.abs(x - hs.cx) < r + 3 && Math.abs(z - hs.cz) < r + 3) m *= G.clamp((Math.max(Math.abs(x - hs.cx), Math.abs(z - hs.cz)) - r) / 3, 0, 1); }
      if (m > 0) for (const road of roads) for (let sI = 0; sI < road.length - 1; sI++) {
        const [ax, az] = road[sI], [bx, bz] = road[sI + 1];
        const vx = bx - ax, vz = bz - az, L2 = vx * vx + vz * vz;
        const tt = G.clamp(((x - ax) * vx + (z - az) * vz) / L2, 0, 1);
        m *= G.clamp((Math.hypot(x - ax - vx * tt, z - az - vz * tt) - 4) / 4, 0, 1);
      }
      if (m > 0) m *= 0.55 + 0.45 * G.clamp(G.noise(x * 0.03 + 5, z * 0.03) * 1.5 + 0.6, 0, 1);
      gmask[k] = m;
    }
    G.gfx.setTerrain({ H, N, HALF, STEP, col, mask: gmask });
    G.water = G.gfx.makeWater(scene);
    G.gfx.makeGrass(scene, G.renderer, G.save.settings.quality);

    // arbustos (decoración, sin colisión)
    const bushGeo = leafyGeo(3, 0.55, 0.55, [0x2f5a22, 0x6d963a], 0);
    const bushes = [];
    for (let i = 0; i < 2400 && bushes.length < 480; i++) {
      const x = rng.range(-HALF, HALF), z = rng.range(-HALF, HALF);
      const gi = Math.round((x + HALF) / STEP), gj = Math.round((z + HALF) / STEP);
      if (gi < 0 || gj < 0 || gi > N || gj > N || gmask[gj * GW + gi] < 0.5) continue;
      if (blocked(x, z)) continue;
      bushes.push({ x, z, y: G.groundH(x, z), s: rng.range(0.7, 1.6) });
    }
    const bushM = new THREE.InstancedMesh(bushGeo, new THREE.MeshLambertMaterial({ vertexColors: true }), Math.max(1, bushes.length));
    bushes.forEach((bu, i) => {
      q.setFromAxisAngle(up, rng() * 6.28); sc.set(bu.s, bu.s * 0.8, bu.s); ps.set(bu.x, bu.y - 0.15, bu.z);
      mtx.compose(ps, q, sc); bushM.setMatrixAt(i, mtx);
      tcol.setRGB(1, 1, 1).multiplyScalar(0.8 + rng() * 0.35); bushM.setColorAt(i, tcol);
    });
    bushM.count = bushes.length; bushM.castShadow = false; bushM.receiveShadow = true; scene.add(bushM);

    // botín suelto por la isla
    for (let i = 0; i < 70; i++) {
      const x = rng.range(-450, 450), z = rng.range(-450, 450), h = G.groundH(x, z);
      if (h < 2 || Math.abs(x - G.crackX(z)) < 25) continue;
      G.lootSpots.push({ x, y: h + 0.1, z, chest: rng() < 0.4 });
    }
    // coches extra por carreteras
    G.carSpawns.push({ x: 250, z: -85, yaw: 0.2, model: 'furia' }, { x: -40, z: 20, yaw: 0.8, model: 'rayo' }, { x: 205, z: 60, yaw: 1.6, model: 'furia' });

    buildMinimap();
    mergeStatic(scene, statics);
  };
  // junta todas las piezas fijas que comparten material en una sola malla (menos llamadas de dibujo)
  function mergeStatic(scene, list) {
    const groups = new Map();
    for (const m of list) {
      if (!m.parent) continue;
      const k = m.material.uuid;
      if (!groups.has(k)) groups.set(k, { mat: m.material, shadow: false, ms: [] });
      const gr = groups.get(k); gr.ms.push(m); if (m.castShadow) gr.shadow = true;
    }
    const v = new THREE.Vector3(), nm = new THREE.Matrix3();
    for (const gr of groups.values()) {
      if (gr.ms.length < 2) continue;
      let vc = 0, ic = 0;
      for (const m of gr.ms) { const g = m.geometry; vc += g.attributes.position.count; ic += g.index ? g.index.count : g.attributes.position.count; }
      const pos = new Float32Array(vc * 3), nor = new Float32Array(vc * 3), uv = new Float32Array(vc * 2), idx = new Uint32Array(ic);
      let vo = 0, io = 0;
      for (const m of gr.ms) {
        m.updateMatrixWorld(true);
        const g = m.geometry, P = g.attributes.position, Nn = g.attributes.normal, U = g.attributes.uv;
        nm.getNormalMatrix(m.matrixWorld);
        for (let i = 0; i < P.count; i++) {
          v.fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld);
          pos[(vo + i) * 3] = v.x; pos[(vo + i) * 3 + 1] = v.y; pos[(vo + i) * 3 + 2] = v.z;
          v.fromBufferAttribute(Nn, i).applyMatrix3(nm).normalize();
          nor[(vo + i) * 3] = v.x; nor[(vo + i) * 3 + 1] = v.y; nor[(vo + i) * 3 + 2] = v.z;
          if (U) { uv[(vo + i) * 2] = U.getX(i); uv[(vo + i) * 2 + 1] = U.getY(i); }
        }
        if (g.index) { for (let i = 0; i < g.index.count; i++) idx[io + i] = g.index.getX(i) + vo; io += g.index.count; }
        else { for (let i = 0; i < P.count; i++) idx[io + i] = vo + i; io += P.count; }
        vo += P.count;
        scene.remove(m);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      geo.setIndex(new THREE.BufferAttribute(idx, 1));
      geo.computeBoundingSphere();
      const mesh = new THREE.Mesh(geo, gr.mat);
      mesh.castShadow = gr.shadow; mesh.receiveShadow = true;
      scene.add(mesh);
    }
  }
  // pendientes de acceso a puentes cuentan como suelo
  G.slopeH = function (x, z) {
    let y = -Infinity;
    for (const s of G.slopes || []) if (x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1) { const t = (x - s.x0) / (s.x1 - s.x0); y = Math.max(y, s.highAtX1 ? G.lerp(s.yLow, s.yHigh, t) : G.lerp(s.yHigh, s.yLow, t)); }
    return y;
  };

  // ---------------- Imagen del minimapa ----------------
  function buildMinimap() {
    const S = 512, c = document.createElement('canvas'); c.width = S; c.height = S;
    const g = c.getContext('2d'), im = g.createImageData(S, S);
    for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) {
      const x = -HALF + (px / S) * HALF * 2, z = -HALF + (py / S) * HALF * 2, h = G.groundH(x, z);
      let r, gg, b;
      if (h < 0) { const d = G.clamp(-h / 14, 0, 1); r = 40 - d * 20; gg = 140 - d * 50; b = 200 - d * 40; }
      else if (h < 2) { r = 225; gg = 210; b = 150; }
      else if (h > 60) { r = 240; gg = 240; b = 245; }
      else if (h > 38) { r = 140; gg = 134; b = 124; }
      else { const s = G.clamp(h / 40, 0, 1); r = 90 + s * 40; gg = 165 - s * 30; b = 70; }
      const k = (py * S + px) * 4; im.data[k] = r; im.data[k + 1] = gg; im.data[k + 2] = b; im.data[k + 3] = 255;
    }
    g.putImageData(im, 0, 0);
    const toP = (v) => ((v + HALF) / (HALF * 2)) * S;
    g.strokeStyle = '#555a60'; g.lineWidth = 3; g.lineCap = 'round';
    for (const road of G.roads) { g.beginPath(); road.forEach(([x, z], i) => (i ? g.lineTo(toP(x), toP(z)) : g.moveTo(toP(x), toP(z)))); g.stroke(); }
    g.fillStyle = 'rgba(80,80,90,0.85)';
    G.boxes.forEach((b) => { if (b.mesh && (b.maxX - b.minX) > 3 && !b.tree) g.fillRect(toP(b.minX), toP(b.minZ), Math.max(1, toP(b.maxX) - toP(b.minX)), Math.max(1, toP(b.maxZ) - toP(b.minZ))); });
    G.mapCanvas = c;
  }
})();

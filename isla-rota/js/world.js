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
  G.raycast = function (ox, oy, oz, dx, dy, dz, maxT, skipTerrain) {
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
        if (b.stamp === stamp || b.noRay) continue; b.stamp = stamp;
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
    const cSand = new THREE.Color(0xe3d29b), cGrass = new THREE.Color(0x5fa83f), cGrass2 = new THREE.Color(0x3f8a34), cRock = new THREE.Color(0x8a8378), cSnow = new THREE.Color(0xf4f6f8), cMud = new THREE.Color(0x7a6a4a), tmp = new THREE.Color();
    for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) {
      const k = j * W + i, x = -HALF + i * STEP, z = -HALF + j * STEP, h = H[k];
      pos[k * 3] = x; pos[k * 3 + 1] = h; pos[k * 3 + 2] = z;
      uv[k * 2] = i / 4; uv[k * 2 + 1] = j / 4;
      const slope = Math.abs((H[Math.min(k + 1, W * W - 1)] - H[Math.max(k - 1, 0)])) / STEP;
      const n = G.noise(x * 0.05, z * 0.05);
      if (h < 1.8) tmp.copy(cSand);
      else if (h > 62) tmp.copy(cSnow);
      else if (h > 40 || slope > 0.9) tmp.copy(cRock).lerp(cGrass2, G.clamp(0.3 - slope * 0.2, 0, 0.3));
      else tmp.copy(cGrass).lerp(cGrass2, G.clamp(n * 0.5 + 0.5, 0, 1));
      if (h >= 1.8 && h < 3) tmp.lerp(cSand, 1 - (h - 1.8) / 1.2);
      if (h < -1) tmp.lerp(cMud, 0.5);
      col[k * 3] = tmp.r; col[k * 3 + 1] = tmp.g; col[k * 3 + 2] = tmp.b;
    }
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
    const grain = canvasTex(128, 128, (g, w, h) => {
      const im = g.createImageData(w, h);
      for (let p = 0; p < w * h; p++) { const v = 200 + Math.random() * 55; im.data[p * 4] = v; im.data[p * 4 + 1] = v; im.data[p * 4 + 2] = v; im.data[p * 4 + 3] = 255; }
      g.putImageData(im, 0, 0);
    });
    const terrain = new THREE.Mesh(tg, new THREE.MeshLambertMaterial({ vertexColors: true, map: grain }));
    terrain.receiveShadow = true;
    scene.add(terrain);

    // ---- agua ----
    const water = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000, 1, 1), new THREE.MeshPhongMaterial({ color: 0x1f7fb8, transparent: true, opacity: 0.88, shininess: 80, specular: 0x6699bb }));
    water.rotation.x = -Math.PI / 2; water.position.y = G.WATER_Y;
    scene.add(water); G.water = water;

    // ---- materiales comunes ----
    const M = {
      concrete: new THREE.MeshLambertMaterial({ color: 0xc9c4ba }),
      dark: new THREE.MeshLambertMaterial({ color: 0x3a3d42 }),
      wood: new THREE.MeshLambertMaterial({ color: 0x9a6a3c }),
      roofRed: new THREE.MeshLambertMaterial({ color: 0xa8402e }),
      roofGray: new THREE.MeshLambertMaterial({ color: 0x5b6068 }),
      glass: new THREE.MeshPhongMaterial({ color: 0x8fc8e8, transparent: true, opacity: 0.45, shininess: 100 }),
      white: new THREE.MeshLambertMaterial({ color: 0xf2f2f0 }),
      metal: new THREE.MeshPhongMaterial({ color: 0x9aa3ab, shininess: 60 }),
      red: new THREE.MeshLambertMaterial({ color: 0xc8352a }),
      asphalt: new THREE.MeshLambertMaterial({ color: 0x3b3e43 }),
      yellow: new THREE.MeshLambertMaterial({ color: 0xf2c230 })
    };
    G.M = M;
    const houseColors = [0xe8d9b5, 0xd9a07a, 0xb8d4c8, 0xe6c7cf, 0xc7d0e6, 0xf0e2a8, 0xd2b48c];

    const statics = [];
    function box(x0, y0, z0, x1, y1, z1, mat, opts) {
      const geo = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
      const m = new THREE.Mesh(geo, mat);
      m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
      m.castShadow = !(opts && opts.noShadow); m.receiveShadow = true;
      scene.add(m); statics.push(m);
      if (!opts || !opts.noCollide) G.addBox({ minX: x0, minY: y0, minZ: z0, maxX: x1, maxY: y1, maxZ: z1, mesh: m, solid: true });
      return m;
    }
    G.worldBox = box;

    // casa con puerta (side: 'n' z-, 's' z+, 'e' x+, 'w' x-)
    function house(cx, cz, w, d, h, side, color, floors) {
      floors = floors || 1;
      const y0 = G.groundH(cx, cz);
      const mat = G.mat(color);
      const t = 0.4, x0 = cx - w / 2, x1 = cx + w / 2, z0 = cz - d / 2, z1 = cz + d / 2, top = y0 + h * floors;
      box(x0 - 0.2, y0 - 2, z0 - 0.2, x1 + 0.2, y0 + 0.15, z1 + 0.2, M.wood, { noShadow: true });
      const door = 2.4, dh = 3;
      const wall = (ax0, az0, ax1, az1, isDoor) => {
        if (!isDoor) { box(ax0, y0, az0, ax1, top, az1, mat); return; }
        const alongX = (ax1 - ax0) > (az1 - az0);
        if (alongX) {
          const m = (ax0 + ax1) / 2;
          box(ax0, y0, az0, m - door / 2, top, az1, mat);
          box(m + door / 2, y0, az0, ax1, top, az1, mat);
          box(m - door / 2, y0 + dh, az0, m + door / 2, top, az1, mat);
        } else {
          const m = (az0 + az1) / 2;
          box(ax0, y0, az0, ax1, top, m - door / 2, mat);
          box(ax0, y0, m + door / 2, ax1, top, az1, mat);
          box(ax0, y0 + dh, m - door / 2, ax1, top, m + door / 2, mat);
        }
      };
      wall(x0, z0, x1, z0 + t, side === 'n');
      wall(x0, z1 - t, x1, z1, side === 's');
      wall(x0, z0 + t, x0 + t, z1 - t, side === 'w');
      wall(x1 - t, z0 + t, x1, z1 - t, side === 'e');
      // ventanas (decorativas)
      const winMat = M.glass;
      for (let f = 0; f < floors; f++) {
        const wy = y0 + f * h + 1.6;
        [[cx - w / 4, z0 - 0.05], [cx + w / 4, z0 - 0.05], [cx - w / 4, z1 + 0.05], [cx + w / 4, z1 + 0.05]].forEach(([wx, wz]) => {
          if (Math.abs(wx - cx) < door && ((side === 'n' && wz < cz) || (side === 's' && wz > cz))) return;
          const win = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.2), winMat);
          win.position.set(wx, wy, wz); if (wz > cz) win.rotation.y = 0; else win.rotation.y = Math.PI;
          scene.add(win); statics.push(win);
        });
      }
      // segundo piso
      if (floors > 1) {
        for (let f = 1; f < floors; f++) {
          const fy = y0 + f * h;
          box(x0 + t, fy - 0.3, z0 + t, x1 - t, fy, cz - 1.5, M.wood);
          // escalera (rampa interior)
          // escalera interior: sube hacia z- (dir 2)
          const r = { minX: x1 - t - 2.2, maxX: x1 - t, minZ: cz - 1.5, maxZ: cz + 2.5, minY: fy - 4, dir: 2, static: true };
          addRampMesh(r, M.wood, 2.2);
        }
      }
      // tejado a dos aguas
      const roofMat = rng() < 0.5 ? M.roofRed : M.roofGray;
      box(x0 - 0.5, top, z0 - 0.5, x1 + 0.5, top + 0.3, z1 + 0.5, roofMat);
      const prism = new THREE.CylinderGeometry(0, 1, 1, 4, 1);
      const roof = new THREE.Mesh(prism, roofMat);
      roof.scale.set((w + 1) * 0.72, 2.2, (d + 1) * 0.72); roof.rotation.y = Math.PI / 4;
      roof.position.set(cx, top + 1.4, cz); roof.castShadow = true; scene.add(roof);
      // botín dentro
      G.lootSpots.push({ x: cx - w / 4, y: y0 + 0.2, z: cz, chest: rng() < 0.65 });
      G.lootSpots.push({ x: cx + w / 4, y: y0 + 0.2, z: cz + d / 5, chest: false });
      if (floors > 1) G.lootSpots.push({ x: cx - w / 4, y: y0 + h + 0.05, z: z0 + 2, chest: true });
    }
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
    box(hx0, ay, hz1 - 0.6, hx1, ay + hh, hz1, hangMat);
    box(hx0, ay, hz0, hx0 + 0.6, ay + hh, hz1, hangMat);
    box(hx1 - 0.6, ay, hz0, hx1, ay + hh, hz1, hangMat);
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
    const winTex = canvasTex(128, 256, (g, w, h) => {
      g.fillStyle = '#7d8590'; g.fillRect(0, 0, w, h);
      for (let y = 6; y < h; y += 32) for (let x = 6; x < w; x += 32) { g.fillStyle = Math.random() < 0.3 ? '#f6e7a1' : '#2a3f55'; g.fillRect(x, y, 20, 22); }
    });
    const towerColors = [0x8d99a6, 0xb4a48c, 0x9c8a8a, 0x7f9aa0, 0xa8a8b8];
    const towerMats = towerColors.map((c) => new THREE.MeshLambertMaterial({ color: c, map: winTex }));
    for (let bx = 0; bx < 4; bx++) for (let bz = 0; bz < 4; bz++) {
      const cx = -230 + bx * 50 + 15, cz = 52 + bz * 50 + 15;
      const r = rng();
      if (r < 0.32) {
        house(cx, cz, 16, 14, 4, rng.pick(['n', 's', 'e', 'w']), rng.pick(houseColors), 2);
      } else if (r < 0.42) {
        // plaza con fuente
        const f = new THREE.Mesh(new THREE.CylinderGeometry(4, 4.5, 1, 20), M.concrete); f.position.set(cx, cy + 0.5, cz); scene.add(f);
        G.addBox({ minX: cx - 4, minY: cy, minZ: cz - 4, maxX: cx + 4, maxY: cy + 1, maxZ: cz + 4 });
        const wtr = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.6, 0.2, 20), new THREE.MeshPhongMaterial({ color: 0x4fb8e8 })); wtr.position.set(cx, cy + 1, cz); scene.add(wtr);
        G.lootSpots.push({ x: cx + 7, y: cy + 0.2, z: cz, chest: true });
      } else {
        const hgt = 14 + Math.floor(rng() * 6) * 6;
        const w = 18 + rng() * 8, d = 18 + rng() * 8;
        const mat = towerMats[Math.floor(rng() * towerMats.length)];
        const m = box(cx - w / 2, cy, cz - d / 2, cx + w / 2, cy + hgt, cz + d / 2, mat);
        const uvA = m.geometry.attributes.uv;
        for (let q = 0; q < uvA.count; q++) uvA.setXY(q, uvA.getX(q) * w / 8, uvA.getY(q) * hgt / 12);
        box(cx - w / 2 - 0.3, cy + hgt, cz - d / 2 - 0.3, cx + w / 2 + 0.3, cy + hgt + 0.8, cz + d / 2 + 0.3, M.dark);
        G.lootSpots.push({ x: cx, y: cy + hgt + 0.85, z: cz, chest: true });
        G.lootSpots.push({ x: cx + w / 2 + 2, y: cy + 0.2, z: cz + rng.range(-5, 5), chest: false });
      }
    }
    // farolas
    for (let i = 0; i < 12; i++) {
      const lx = -240 + i * 16, lz = 40 + (i % 2) * 180;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 6, 6), M.dark); pole.position.set(lx, cy + 3, lz); scene.add(pole);
    }
    G.carSpawns.push({ x: -100, z: 95, yaw: 0, model: 'rayo' }, { x: -200, z: 175, yaw: Math.PI / 2, model: 'furia' });

    // ---------------- PUEBLO QUIETO ----------------
    const pv = [[100, -85, 's'], [130, -88, 's'], [160, -85, 's'], [100, -40, 'n'], [130, -37, 'n'], [165, -40, 'w']];
    for (const [x, z, s] of pv) house(x, z, 12, 10, 4, s, rng.pick(houseColors), rng() < 0.35 ? 2 : 1);
    G.carSpawns.push({ x: 130, z: -62, yaw: Math.PI / 2, model: 'toro' });

    // ---------------- GRANJA VENTOSA ----------------
    const gy = G.zoneH('granja');
    house(170, -260, 20, 14, 6, 'e', 0xa8322a, 1);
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
    const rp = [], ri = [];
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
        const nx = -(bz - az) / L * 4, nz = (bx - ax) / L * 4;
        for (let k = 0; k <= n; k++) {
          const t = k / n, x = ax + (bx - ax) * t, z = az + (bz - az) * t;
          const base = rp.length / 3;
          rp.push(x + nx, roadY(x + nx, z + nz) + 0.14, z + nz, x - nx, roadY(x - nx, z - nz) + 0.14, z - nz);
          if (k > 0) ri.push(base - 2, base - 1, base, base - 1, base + 1, base);
        }
      }
    }
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(rp, 3)); rg.setIndex(ri); rg.computeVertexNormals();
    const roadMesh = new THREE.Mesh(rg, new THREE.MeshLambertMaterial({ color: 0x45484d, polygonOffset: true, polygonOffsetFactor: -2, side: THREE.DoubleSide }));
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
    const trunkGeo = new THREE.CylinderGeometry(0.25, 0.4, 4, 6); trunkGeo.translate(0, 2, 0);
    const pineGeo = new THREE.ConeGeometry(2.4, 6, 7); pineGeo.translate(0, 6.5, 0);
    const roundGeo = new THREE.IcosahedronGeometry(2.8, 0); roundGeo.translate(0, 5.6, 0);
    const trunkM = new THREE.InstancedMesh(trunkGeo, new THREE.MeshLambertMaterial({ color: 0x6b4a2b }), treeSpots.length);
    const pines = treeSpots.filter((t) => t.kind === 0), rounds = treeSpots.filter((t) => t.kind === 1);
    const pineM = new THREE.InstancedMesh(pineGeo, new THREE.MeshLambertMaterial({ color: 0x2f7a3a }), Math.max(1, pines.length));
    const roundM = new THREE.InstancedMesh(roundGeo, new THREE.MeshPhongMaterial({ color: 0x4f9a35, flatShading: true, shininess: 5 }), Math.max(1, rounds.length));
    const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), ps = new THREE.Vector3();
    let pi = 0, ri2 = 0;
    treeSpots.forEach((t, i) => {
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rng() * 6.28);
      sc.set(t.s, t.s, t.s); ps.set(t.x, t.y - 0.2, t.z);
      mtx.compose(ps, q, sc);
      trunkM.setMatrixAt(i, mtx);
      t.idx = i; t.hp = 150; t.mtx = mtx.clone();
      if (t.kind === 0) { pineM.setMatrixAt(pi, mtx); t.fIdx = pi++; t.fMesh = pineM; } else { roundM.setMatrixAt(ri2, mtx); t.fIdx = ri2++; t.fMesh = roundM; }
      t.box = G.addBox({ minX: t.x - 0.4 * t.s, minY: t.y, minZ: t.z - 0.4 * t.s, maxX: t.x + 0.4 * t.s, maxY: t.y + 4.5 * t.s, maxZ: t.z + 0.4 * t.s, tree: t });
      t.id = i;
    });
    pineM.count = pines.length; roundM.count = rounds.length;
    [trunkM, pineM, roundM].forEach((m) => { m.castShadow = true; m.receiveShadow = true; scene.add(m); });
    G.trees = treeSpots; G.trunkMesh = trunkM;
    G.removeTree = function (t) {
      if (t.dead) return; t.dead = true;
      const z = new THREE.Matrix4().makeScale(0, 0, 0);
      trunkM.setMatrixAt(t.idx, z); trunkM.instanceMatrix.needsUpdate = true;
      t.fMesh.setMatrixAt(t.fIdx, z); t.fMesh.instanceMatrix.needsUpdate = true;
      G.removeBox(t.box);
    };
    // rocas
    const rockGeo = new THREE.DodecahedronGeometry(1.6, 0);
    const rocks = [];
    for (let i = 0; i < 260; i++) {
      const x = rng.range(-HALF, HALF), z = rng.range(-HALF, HALF), h = G.groundH(x, z);
      if (h < 1 || blocked(x, z)) continue;
      rocks.push({ x, z, y: h, s: rng.range(0.6, 2.2) });
    }
    const rockM = new THREE.InstancedMesh(rockGeo, new THREE.MeshPhongMaterial({ color: 0x8d8a85, flatShading: true, shininess: 5 }), rocks.length);
    rocks.forEach((r, i) => {
      q.setFromEuler(new THREE.Euler(rng(), rng() * 6, rng())); sc.set(r.s * 1.3, r.s, r.s); ps.set(r.x, r.y + r.s * 0.3, r.z);
      mtx.compose(ps, q, sc); rockM.setMatrixAt(i, mtx);
      G.addBox({ minX: r.x - r.s, minY: r.y - 1, minZ: r.z - r.s, maxX: r.x + r.s, maxY: r.y + r.s * 1.2, maxZ: r.z + r.s });
    });
    rockM.castShadow = true; rockM.receiveShadow = true; scene.add(rockM);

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
      const k = m.material.uuid + (m.castShadow ? 's' : 'n');
      if (!groups.has(k)) groups.set(k, { mat: m.material, shadow: m.castShadow, ms: [] });
      groups.get(k).ms.push(m);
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

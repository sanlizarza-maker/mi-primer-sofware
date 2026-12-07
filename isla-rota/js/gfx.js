/* Isla Rota - efectos gráficos: cielo, agua con olas y espuma, pasto con viento, tono de imagen */
'use strict';
(function () {
  const G = window.G;
  const gfx = G.gfx = {};
  // colores del cielo en espacio de pantalla (la niebla de three se mezcla después de codificar)
  gfx.HORIZON = 0xd3e4ef;
  gfx.ZENITH = 0x3a78d0;
  gfx.SUN_DIR = new THREE.Vector3(150, 125, 70).normalize(); // sol de media tarde: sombras más largas
  gfx.windU = { value: 0 };
  let grass = null, water = null, sky = null;

  gfx.setupRenderer = function (r) {
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.0;
  };

  // ---------------- Cielo ----------------
  function skyMaterial(env) {
    return new THREE.ShaderMaterial({
      uniforms: {
        zen: { value: new THREE.Color(gfx.ZENITH) },
        hor: { value: new THREE.Color(gfx.HORIZON) },
        gnd: { value: new THREE.Color(0x56603e) },
        sunDir: { value: gfx.SUN_DIR.clone() },
        env: { value: env ? 1 : 0 }
      },
      vertexShader: `varying vec3 vDir;
        void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `uniform vec3 zen; uniform vec3 hor; uniform vec3 gnd; uniform vec3 sunDir; uniform float env; varying vec3 vDir;
        void main(){
          vec3 d = normalize(vDir);
          float y = d.y;
          vec3 c = mix(hor, zen, pow(clamp(y, 0.0, 1.0), 0.5));
          c = mix(c, hor * 0.92, smoothstep(0.0, -0.15, y));
          float s = max(dot(d, sunDir), 0.0);
          c += vec3(1.0, 0.82, 0.55) * (pow(s, 5.0) * 0.25 + pow(s, 50.0) * 0.4);
          c = mix(c, vec3(1.0, 0.97, 0.88), smoothstep(0.9990, 0.9995, s));
          if (env > 0.5) {
            c = mix(c, gnd, smoothstep(0.0, -0.08, y));
            c = pow(c, vec3(2.2));
            c += vec3(4.0, 3.4, 2.6) * smoothstep(0.995, 0.999, s);
          }
          gl_FragColor = vec4(c, 1.0);
          ${env ? '#include <encodings_fragment>' : ''}
        }`,
      side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false
    });
  }
  gfx.makeSky = function (scene) {
    sky = new THREE.Mesh(new THREE.SphereGeometry(2200, 32, 16), skyMaterial(false));
    sky.renderOrder = -10;
    scene.add(sky);
    return sky;
  };

  // reflejos: mapa de entorno a partir del cielo (para coches, cristales y metal)
  let envRT = null;
  gfx.makeEnv = function (renderer, scene) {
    try {
      if (!envRT) {
        const es = new THREE.Scene();
        es.add(new THREE.Mesh(new THREE.SphereGeometry(40, 32, 16), skyMaterial(true)));
        const pm = new THREE.PMREMGenerator(renderer);
        envRT = pm.fromScene(es, 0);
        pm.dispose();
      }
      scene.environment = envRT.texture;
      gfx.envMap = envRT.texture;
    } catch (e) { console.warn('sin reflejos', e); }
  };

  // ---------------- Postprocesado: antialias, bloom, color y viñeta ----------------
  const post = { on: false };
  const quadGeo = new THREE.PlaneGeometry(2, 2);
  const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quadScene = new THREE.Scene();
  const quad = new THREE.Mesh(quadGeo, null); quad.frustumCulled = false; quadScene.add(quad);
  const VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
  function pass(frag, uniforms) {
    return new THREE.ShaderMaterial({ uniforms, vertexShader: VS, fragmentShader: frag, depthTest: false, depthWrite: false, toneMapped: false });
  }
  function rt(w, h) {
    const t = new THREE.WebGLRenderTarget(w, h, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false });
    return t;
  }
  gfx.setupPost = function (renderer, quality) {
    post.on = quality !== 'baja' && renderer.capabilities.isWebGL2 && !!THREE.WebGLMultisampleRenderTarget;
    if (!post.on) return;
    if (post.scene) return;
    post.scene = new THREE.WebGLMultisampleRenderTarget(4, 4, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    post.scene.samples = 4;
    // sin esto three usa profundidad de 16 bits en el render multimuestra: el agua "atraviesa" el terreno de lejos
    post.scene.depthTexture = new THREE.DepthTexture(4, 4);
    post.scene.depthTexture.type = THREE.UnsignedIntType;
    post.scene.texture.encoding = THREE.sRGBEncoding;
    post.a1 = rt(4, 4); post.b1 = rt(4, 4); post.a2 = rt(4, 4); post.b2 = rt(4, 4);
    post.bright = pass(`uniform sampler2D t; varying vec2 vUv;
      void main(){ vec3 c = texture2D(t, vUv).rgb; float l = max(c.r, max(c.g, c.b));
        gl_FragColor = vec4(c * smoothstep(0.82, 1.0, l), 1.0); }`, { t: { value: null } });
    post.blur = pass(`uniform sampler2D t; uniform vec2 dir; varying vec2 vUv;
      void main(){ vec3 c = texture2D(t, vUv).rgb * 0.227;
        c += (texture2D(t, vUv + dir * 1.38).rgb + texture2D(t, vUv - dir * 1.38).rgb) * 0.316;
        c += (texture2D(t, vUv + dir * 3.23).rgb + texture2D(t, vUv - dir * 3.23).rgb) * 0.070;
        gl_FragColor = vec4(c, 1.0); }`, { t: { value: null }, dir: { value: new THREE.Vector2() } });
    post.copy = pass(`uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor = texture2D(t, vUv); }`, { t: { value: null } });
    post.comp = pass(`uniform sampler2D tS; uniform sampler2D tB1; uniform sampler2D tB2; uniform float bloomK; uniform float hurt; varying vec2 vUv;
      void main(){
        vec3 c = texture2D(tS, vUv).rgb;
        vec3 b = texture2D(tB1, vUv).rgb * 0.7 + texture2D(tB2, vUv).rgb * 0.9;
        c = 1.0 - (1.0 - c) * (1.0 - b * bloomK);
        float l = dot(c, vec3(0.299, 0.587, 0.114));
        c = mix(vec3(l), c, 1.1);
        c = (c - 0.5) * 1.06 + 0.5;
        c += vec3(0.018, 0.008, -0.012) * l + vec3(-0.008, 0.0, 0.014) * (1.0 - l);
        vec2 d = vUv - 0.5;
        c *= 1.0 - 0.42 * dot(d, d) * 1.8;
        c = mix(c, vec3(0.55, 0.0, 0.0), hurt * smoothstep(0.15, 0.7, length(d)));
        gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
      }`, { tS: { value: null }, tB1: { value: null }, tB2: { value: null }, bloomK: { value: 0.5 }, hurt: { value: 0 } });
  };
  gfx.hurt = 0;
  gfx.postEnabled = function (v) { if (post.scene) post.on = !!v; return post.on; };
  const sz = new THREE.Vector2();
  function draw(renderer, m, target) { quad.material = m; renderer.setRenderTarget(target); renderer.render(quadScene, quadCam); }
  gfx.render = function (renderer, scene, camera) {
    if (!post.on) { renderer.setRenderTarget(null); renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(sz);
    const w = Math.max(4, sz.x | 0), h = Math.max(4, sz.y | 0);
    if (post.w !== w || post.h !== h) {
      post.w = w; post.h = h;
      post.scene.setSize(w, h);
      const w1 = Math.max(4, w >> 2), h1 = Math.max(4, h >> 2), w2 = Math.max(4, w >> 3), h2 = Math.max(4, h >> 3);
      post.a1.setSize(w1, h1); post.b1.setSize(w1, h1); post.a2.setSize(w2, h2); post.b2.setSize(w2, h2);
      post.s1 = new THREE.Vector2(1 / w1, 1 / h1); post.s2 = new THREE.Vector2(1 / w2, 1 / h2);
    }
    renderer.setRenderTarget(post.scene);
    renderer.render(scene, camera);
    const ac = renderer.autoClear; renderer.autoClear = true;
    renderer.info.autoReset = false; // las estadísticas reflejan la escena, no las pasadas de postprocesado
    post.bright.uniforms.t.value = post.scene.texture; draw(renderer, post.bright, post.a1);
    post.blur.uniforms.t.value = post.a1.texture; post.blur.uniforms.dir.value.set(post.s1.x, 0); draw(renderer, post.blur, post.b1);
    post.blur.uniforms.t.value = post.b1.texture; post.blur.uniforms.dir.value.set(0, post.s1.y); draw(renderer, post.blur, post.a1);
    post.copy.uniforms.t.value = post.a1.texture; draw(renderer, post.copy, post.a2);
    post.blur.uniforms.t.value = post.a2.texture; post.blur.uniforms.dir.value.set(post.s2.x, 0); draw(renderer, post.blur, post.b2);
    post.blur.uniforms.t.value = post.b2.texture; post.blur.uniforms.dir.value.set(0, post.s2.y); draw(renderer, post.blur, post.a2);
    const c = post.comp.uniforms;
    c.tS.value = post.scene.texture; c.tB1.value = post.a1.texture; c.tB2.value = post.a2.texture; c.hurt.value = gfx.hurt;
    draw(renderer, post.comp, null);
    renderer.autoClear = ac;
    renderer.info.autoReset = true;
  };

  // ---------------- Texturas de datos del terreno ----------------
  // td: { H, N, HALF, STEP, col (Float32 rgb lineal por vértice), mask (Float32 0..1 por vértice) }
  gfx.setTerrain = function (td) {
    gfx.td = td;
    const W = td.N + 1;
    // profundidad del agua (bytes, filtrado lineal)
    const dd = new Uint8Array(W * W * 4);
    for (let k = 0; k < W * W; k++) {
      const d = G.clamp((G.WATER_Y - td.H[k]) / 14, 0, 1);
      dd[k * 4] = Math.round(d * 255); dd[k * 4 + 3] = 255;
    }
    td.depthTex = new THREE.DataTexture(dd, W, W, THREE.RGBAFormat);
    td.depthTex.magFilter = td.depthTex.minFilter = THREE.LinearFilter;
    td.depthTex.needsUpdate = true;
    // color del terreno para teñir el pasto
    const cd = new Uint8Array(W * W * 4);
    for (let k = 0; k < W * W; k++) {
      cd[k * 4] = Math.round(G.clamp(td.col[k * 3], 0, 1) * 255);
      cd[k * 4 + 1] = Math.round(G.clamp(td.col[k * 3 + 1], 0, 1) * 255);
      cd[k * 4 + 2] = Math.round(G.clamp(td.col[k * 3 + 2], 0, 1) * 255);
      cd[k * 4 + 3] = 255;
    }
    td.colTex = new THREE.DataTexture(cd, W, W, THREE.RGBAFormat);
    td.colTex.magFilter = td.colTex.minFilter = THREE.LinearFilter;
    td.colTex.needsUpdate = true;
  };

  // ---------------- Agua ----------------
  gfx.makeWater = function (scene) {
    const td = gfx.td;
    const uniforms = THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
      time: { value: 0 },
      dMap: { value: null },
      halfS: { value: td.HALF },
      texel: { value: 0.5 / (td.N + 1) },
      sunDir: { value: gfx.SUN_DIR.clone() },
      deep: { value: new THREE.Color(0x0f4f7a) },
      shallow: { value: new THREE.Color(0x2fb3b4) },
      skyC: { value: new THREE.Color(0x5d93d8) },
      horC: { value: new THREE.Color(gfx.HORIZON) }
    }]);
    uniforms.dMap.value = td.depthTex;
    const mat = new THREE.ShaderMaterial({
      uniforms, fog: true, transparent: true, toneMapped: false,
      vertexShader: `varying vec3 vW;
        #include <common>
        #include <fog_pars_vertex>
        void main(){
          vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
          vec4 mvPosition = viewMatrix * w;
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: `uniform float time; uniform sampler2D dMap; uniform float halfS; uniform float texel;
        uniform vec3 sunDir; uniform vec3 deep; uniform vec3 shallow; uniform vec3 skyC; uniform vec3 horC;
        varying vec3 vW;
        #include <common>
        #include <fog_pars_fragment>
        float hsh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(hsh(i), hsh(i+vec2(1,0)), f.x), mix(hsh(i+vec2(0,1)), hsh(i+vec2(1,1)), f.x), f.y); }
        vec2 wv(vec2 p, vec2 dir, float fr, float sp, float am){
          float ph = dot(p, dir) * fr + time * sp; return dir * cos(ph) * fr * am; }
        void main(){
          vec2 uv = (vW.xz + halfS) / (2.0 * halfS);
          float depth = 1.0;
          if (uv.x > texel && uv.x < 1.0 - texel && uv.y > texel && uv.y < 1.0 - texel) depth = texture2D(dMap, uv).r;
          float dist = length(cameraPosition - vW);
          float det = 1.0 - smoothstep(60.0, 600.0, dist);
          float far = 0.25 + 0.75 * (1.0 - smoothstep(150.0, 900.0, dist));
          vec2 g = wv(vW.xz, vec2(0.8, 0.6), 0.09, 1.1, 0.5) + wv(vW.xz, vec2(-0.5, 0.86), 0.16, 1.7, 0.25)
                 + wv(vW.xz, vec2(0.95, -0.3), 0.31, 2.3, 0.12) * det + wv(vW.xz, vec2(-0.2, -0.98), 0.62, 3.1, 0.05) * det;
          g += (vec2(vnoise(vW.xz * 0.9 + time * 0.6), vnoise(vW.xz * 0.9 - time * 0.5 + 7.0)) - 0.5) * 0.12 * det;
          g *= far;
          vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
          vec3 v = normalize(cameraPosition - vW);
          float fres = 0.04 + 0.96 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
          vec3 wc = mix(shallow, deep, smoothstep(0.0, 0.45, depth));
          vec3 r = reflect(-v, n);
          vec3 refl = mix(horC, skyC, clamp(r.y * 2.5, 0.0, 1.0));
          vec3 col = mix(wc, refl, clamp(fres, 0.0, 0.9));
          vec3 hv = normalize(sunDir + v);
          col += vec3(1.0, 0.94, 0.8) * (pow(max(dot(n, hv), 0.0), 300.0) * 3.0 + pow(max(dot(n, hv), 0.0), 40.0) * 0.12);
          // espuma en la orilla
          float fn = vnoise(vW.xz * 0.7 + vec2(time * 0.25, time * 0.18));
          float band = sin(depth * 140.0 - time * 1.6 + fn * 3.0) * 0.5 + 0.5;
          float shore = 1.0 - smoothstep(0.0, 0.07, depth);
          float foam = shore * smoothstep(0.45, 0.8, band * 0.6 + fn * 0.5 + shore * 0.35);
          foam = max(foam, (1.0 - smoothstep(0.0, 0.012, depth)) * 0.9);
          col = mix(col, vec3(0.96, 0.98, 1.0), clamp(foam, 0.0, 1.0) * 0.85);
          float alpha = mix(0.5, 0.97, smoothstep(0.0, 0.2, depth));
          alpha = max(alpha, foam * 0.9);
          gl_FragColor = vec4(col, alpha);
          #include <fog_fragment>
        }`
    });
    water = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000, 1, 1), mat);
    water.rotation.x = -Math.PI / 2; water.position.y = G.WATER_Y;
    water.renderOrder = 1;
    scene.add(water);
    return water;
  };

  // ---------------- Pasto con viento (se dibuja alrededor de la cámara) ----------------
  function bladeClumpGeo() {
    const pos = [];
    const r = G.makeRng(777);
    const blades = 5;
    for (let b = 0; b < blades; b++) {
      const a = r() * Math.PI * 2, rad = r() * 0.16;
      const bx = Math.cos(a) * rad, bz = Math.sin(a) * rad;
      const h = 0.24 + r() * 0.26, w = 0.035 + r() * 0.02;
      const fa = r() * Math.PI; const fx = Math.cos(fa), fz = Math.sin(fa);
      const lean = 0.06 + r() * 0.1, lx = Math.cos(a) * lean, lz = Math.sin(a) * lean;
      const P = (s, y, k) => [bx + fx * s * w * k + lx * (y / h) * (y / h), y, bz + fz * s * w * k + lz * (y / h) * (y / h)];
      const bl = P(-1, 0, 1), br = P(1, 0, 1), ml = P(-1, h * 0.55, 0.75), mr = P(1, h * 0.55, 0.75), tp = P(0, h, 0);
      pos.push(...bl, ...br, ...ml, ...br, ...mr, ...ml, ...ml, ...mr, ...tp);
    }
    return pos;
  }
  gfx.makeGrass = function (scene, renderer, quality) {
    if (quality === 'baja') return null;
    const caps = renderer.capabilities;
    if (caps.maxVertexTextures < 2) return null;
    if (!caps.isWebGL2 && !renderer.extensions.get('OES_texture_float')) return null;
    const td = gfx.td, W = td.N + 1;
    const hd = new Float32Array(W * W * 4);
    for (let k = 0; k < W * W; k++) { hd[k * 4] = td.H[k]; hd[k * 4 + 1] = td.mask[k]; hd[k * 4 + 3] = 1; }
    const hTex = new THREE.DataTexture(hd, W, W, THREE.RGBAFormat, THREE.FloatType);
    hTex.magFilter = hTex.minFilter = THREE.NearestFilter; hTex.needsUpdate = true;

    const mobile = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    const count = quality === 'alta' ? (mobile ? 10000 : 16000) : (mobile ? 5000 : 8000);
    const T = quality === 'alta' ? 84 : 64;
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(bladeClumpGeo(), 3));
    const offs = new Float32Array(count * 3), r = G.makeRng(4242);
    // reparto estratificado (jitter en rejilla) para que no queden huecos
    const side = Math.ceil(Math.sqrt(count)), cell = T / side;
    for (let i = 0; i < count; i++) {
      const cx = i % side, cz = Math.floor(i / side);
      offs[i * 3] = (cx + r()) * cell; offs[i * 3 + 1] = (cz + r()) * cell; offs[i * 3 + 2] = r();
    }
    g.setAttribute('offs', new THREE.InstancedBufferAttribute(offs, 3));
    g.instanceCount = count;
    const uniforms = THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
      hMap: { value: null }, cMap: { value: null },
      camC: { value: new THREE.Vector3() }, T: { value: T }, time: { value: 0 },
      gridN: { value: td.N }, halfS: { value: td.HALF }, stepS: { value: td.STEP },
      lightCol: { value: new THREE.Color(1, 1, 1) }
    }]);
    uniforms.hMap.value = hTex; uniforms.cMap.value = td.colTex;
    const mat = new THREE.ShaderMaterial({
      uniforms, fog: true, side: THREE.DoubleSide,
      vertexShader: `uniform sampler2D hMap; uniform sampler2D cMap; uniform vec3 camC; uniform float T; uniform float time;
        uniform float gridN; uniform float halfS; uniform float stepS;
        attribute vec3 offs; varying vec3 vCol;
        #include <common>
        #include <fog_pars_vertex>
        vec2 terr(vec2 gp){
          float W = gridN + 1.0; vec2 i = floor(gp); vec2 f = gp - i; float px = 1.0 / W;
          vec2 uv = (i + 0.5) * px;
          vec2 a = texture2D(hMap, uv).rg, b = texture2D(hMap, uv + vec2(px, 0.0)).rg;
          vec2 c = texture2D(hMap, uv + vec2(0.0, px)).rg, d = texture2D(hMap, uv + vec2(px, px)).rg;
          float h = (f.x + f.y < 1.0) ? a.x + (b.x - a.x) * f.x + (c.x - a.x) * f.y
                                      : d.x + (c.x - d.x) * (1.0 - f.x) + (b.x - d.x) * (1.0 - f.y);
          float m = mix(mix(a.y, b.y, f.x), mix(c.y, d.y, f.x), f.y);
          return vec2(h, m);
        }
        void main(){
          vec2 rel = mod(offs.xy - camC.xz + T * 0.5, T) - T * 0.5;
          vec2 wp = camC.xz + rel;
          vec2 gp = clamp((wp + halfS) / stepS, 0.0, gridN - 0.001);
          vec2 hm = terr(gp);
          float d = length(rel);
          float fade = 1.0 - smoothstep(T * 0.3, T * 0.48, d);
          float s = step(offs.z, hm.y * 1.15 - 0.1) * fade * (0.7 + 0.5 * fract(offs.z * 13.7));
          vec3 p = position * s;
          float a = offs.z * 61.0; float ca = cos(a), sa = sin(a);
          p.xz = vec2(ca * p.x - sa * p.z, sa * p.x + ca * p.z);
          float bend = position.y * position.y * 3.0;
          float w = sin(time * 1.6 + wp.x * 0.13 + wp.y * 0.09) * 0.6 + sin(time * 3.1 + wp.x * 0.5 + wp.y * 0.3) * 0.25;
          p.x += (w + 0.35) * bend * 0.35 * s; p.z += (w * 0.5 + 0.2) * bend * 0.25 * s;
          vec3 world = vec3(wp.x, hm.x - 0.03, wp.y) + p;
          vec3 tc = texture2D(cMap, (gp + 0.5) / (gridN + 1.0)).rgb;
          float hy = clamp(position.y / 0.48, 0.0, 1.0);
          vCol = tc * mix(0.55, 1.3, hy) * (0.85 + 0.3 * fract(offs.z * 7.31));
          vCol.r += hy * 0.04; vCol.g += hy * 0.05;
          vec4 mvPosition = viewMatrix * vec4(world, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: `uniform vec3 lightCol; varying vec3 vCol;
        #include <common>
        #include <fog_pars_fragment>
        void main(){
          gl_FragColor = vec4(vCol * lightCol, 1.0);
          #include <tonemapping_fragment>
          #include <encodings_fragment>
          #include <fog_fragment>
        }`
    });
    grass = new THREE.Mesh(g, mat);
    grass.frustumCulled = false;
    grass.renderOrder = 0;
    scene.add(grass);
    return grass;
  };

  gfx.setGrassLight = function (hemiCol, hemiI, sunCol, sunI) {
    if (!grass) return;
    const c = grass.material.uniforms.lightCol.value;
    c.copy(hemiCol).multiplyScalar(hemiI * 0.8).add(sunCol.clone().multiplyScalar(sunI * 0.62));
  };

  gfx.update = function (time, camPos) {
    gfx.windU.value = time;
    if (sky) sky.position.set(camPos.x, 0, camPos.z);
    if (water) water.material.uniforms.time.value = time;
    if (stormMat) stormMat.uniforms.time.value = time;
    if (grass) { grass.material.uniforms.time.value = time; grass.material.uniforms.camC.value.copy(camPos); }
  };

  // muro de la tormenta: rayas animadas, más transparente de lejos y hacia arriba
  let stormMat = null;
  gfx.stormMaterial = function () {
    stormMat = new THREE.ShaderMaterial({
      uniforms: { time: { value: 0 }, col: { value: new THREE.Color(0x9b3cff) } },
      vertexShader: `varying vec3 vW; varying float vY;
        void main(){ vY = uv.y; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `uniform float time; uniform vec3 col; varying vec3 vW; varying float vY;
        float hsh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(hsh(i), hsh(i+vec2(1,0)), f.x), mix(hsh(i+vec2(0,1)), hsh(i+vec2(1,1)), f.x), f.y); }
        void main(){
          float d = length(cameraPosition.xz - vW.xz);
          float ang = atan(vW.z, vW.x);
          float n = vn(vec2(ang * 40.0, vW.y * 0.02 - time * 0.4)) * 0.6 + vn(vec2(ang * 120.0, vW.y * 0.05 + time * 0.7)) * 0.4;
          float a = 0.16 + 0.22 * n;
          a *= 0.35 + 0.65 * (1.0 - smoothstep(120.0, 900.0, d));
          a *= 1.0 - smoothstep(0.55, 1.0, vY);
          gl_FragColor = vec4(col * (0.9 + n * 0.5), a);
        }`,
      transparent: true, side: THREE.DoubleSide, depthWrite: false, fog: false, toneMapped: false
    });
    return stormMat;
  };

  gfx.reset = function () { grass = null; water = null; sky = null; };

  // balanceo de árboles con el viento (follaje instanciado)
  gfx.windify = function (mat, startY, amount) {
    mat.onBeforeCompile = function (sh) {
      sh.uniforms.uWind = gfx.windU;
      sh.vertexShader = 'uniform float uWind;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec2 ip = vec2(instanceMatrix[3][0], instanceMatrix[3][2]);
        #else
          vec2 ip = vec2(0.0);
        #endif
        float sw = max(transformed.y - ${startY.toFixed(2)}, 0.0); sw = sw * sw * ${amount.toFixed(4)};
        transformed.x += (sin(uWind * 1.3 + ip.x * 0.07 + ip.y * 0.05) + 0.4) * sw;
        transformed.z += sin(uWind * 1.05 + ip.x * 0.05 - ip.y * 0.04) * sw * 0.6;`);
    };
    mat.customProgramCacheKey = () => 'wind' + startY + '_' + amount;
  };
})();

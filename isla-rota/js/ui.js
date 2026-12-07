/* Isla Rota - menús, tienda, taquilla, HUD, minimapa, cabina y controles táctiles */
'use strict';
(function () {
  const G = window.G;
  const $ = (id) => document.getElementById(id);
  const ui = { mapOpen: false };
  G.ui = ui;
  let thumbRenderer = null;
  const thumbCache = {};

  // ---------------- Miniaturas 3D para la tienda ----------------
  function thumb(kind, id) {
    const k = kind + ':' + id;
    if (thumbCache[k]) return thumbCache[k];
    try {
      if (!thumbRenderer) {
        const c = document.createElement('canvas'); c.width = 200; c.height = 240;
        thumbRenderer = new THREE.WebGLRenderer({ canvas: c, antialias: true, alpha: true, preserveDrawingBuffer: true });
        thumbRenderer.setSize(200, 240, false);
        thumbRenderer.outputEncoding = THREE.sRGBEncoding;
      }
      const sc = new THREE.Scene();
      sc.add(new THREE.HemisphereLight(0xffffff, 0x404060, 1.0));
      const d = new THREE.DirectionalLight(0xffffff, 0.8); d.position.set(2, 3, 4); sc.add(d);
      const cam = new THREE.PerspectiveCamera(30, 200 / 240, 0.1, 50);
      let obj;
      if (kind === 'skin') { obj = G.makeCharacter(id); obj.rotation.y = Math.PI + 0.5; G.animateCharacter(obj, 0, { speed: 0, pitch: 0 }); cam.position.set(0, 1.3, 3.5); cam.lookAt(0, 1.0, 0); }
      else if (kind === 'wrap') { obj = G.makeWeapon('rifle', 'epico', id); obj.rotation.set(0.1, Math.PI / 2 + 0.3, 0); cam.position.set(0, 0.1, 2.4); cam.lookAt(0, 0, -0.1); obj.position.z = 0.4; }
      else if (kind === 'glider') { obj = G.makeGlider(id); obj.rotation.set(0.5, 0.4, 0); cam.position.set(0, 2.2, 6.5); cam.lookAt(0, 1.7, 0); }
      else { const kit = G.KITS.find((x) => x.id === id); obj = kit.weapon ? G.makeWeapon(kit.weapon, kit.wr) : G.makeWeapon('pico'); obj.rotation.set(0.1, Math.PI / 2 + 0.3, 0); obj.position.z = 0.4; cam.position.set(0, 0.1, 2.4); cam.lookAt(0, 0, -0.1); }
      sc.add(obj);
      thumbRenderer.render(sc, cam);
      thumbCache[k] = thumbRenderer.domElement.toDataURL();
      sc.traverse((o) => { if (o.geometry && !o.geometry.parameters) o.geometry.dispose && o.geometry.dispose(); });
    } catch (e) { thumbCache[k] = ''; }
    return thumbCache[k];
  }

  // ---------------- Menú principal ----------------
  ui.init = function () {
    G.isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0 && window.matchMedia('(pointer: coarse)').matches);
    document.body.classList.toggle('touch', G.isTouch);
    document.querySelectorAll('.tab').forEach((b) => b.addEventListener('click', () => { G.audio.init(); G.audio.click(); showTab(b.dataset.tab); }));
    $('btnPlay').addEventListener('click', () => { G.audio.init(); startSolo(); });
    $('btnHost').addEventListener('click', hostRoom);
    $('btnJoin').addEventListener('click', joinRoom);
    $('btnStartMp').addEventListener('click', startMp);
    $('btnLeaveRoom').addEventListener('click', () => { G.net.reset(); renderMpLobby(); });
    $('btnCopyCode').addEventListener('click', () => { try { navigator.clipboard.writeText(G.net.code).then(() => ui.toast('Código copiado', 1200), () => {}); } catch (e) {} });
    $('btnResume').addEventListener('click', () => { ui.pause(false); G.lockPointer(); });
    $('btnQuit').addEventListener('click', () => { ui.pause(false); quitMatch(); });
    $('btnEndLobby').addEventListener('click', quitMatch);
    $('btnSpectate').addEventListener('click', () => { $('end').classList.add('mini'); });
    $('bigmap').addEventListener('click', () => ui.toggleMap());
    // ajustes
    const s = G.save.settings;
    $('setName').value = G.save.name;
    $('setSens').value = s.sens; $('setVol').value = s.volume; $('setBots').value = s.bots; $('setDiff').value = s.difficulty; $('setQual').value = s.quality;
    $('setName').addEventListener('change', (e) => { G.save.name = (e.target.value || 'Jugador').slice(0, 16); G.writeSave(); });
    $('setSens').addEventListener('input', (e) => { s.sens = +e.target.value; $('sensVal').textContent = s.sens.toFixed(1); G.writeSave(); });
    $('setVol').addEventListener('input', (e) => { s.volume = +e.target.value; G.audio.setVolume(s.volume); G.writeSave(); });
    $('setBots').addEventListener('input', (e) => { s.bots = +e.target.value; $('botsVal').textContent = s.bots; G.writeSave(); });
    $('setDiff').addEventListener('change', (e) => { s.difficulty = e.target.value; G.writeSave(); });
    $('setQual').addEventListener('change', (e) => { s.quality = e.target.value; G.writeSave(); G.applyQuality(); });
    $('btnReset').addEventListener('click', () => { if ($('btnReset').dataset.sure) { G.save = G.defaultSave(); G.writeSave(); location.reload(); } else { $('btnReset').dataset.sure = '1'; $('btnReset').textContent = 'Pulsa otra vez para confirmar'; } });
    $('sensVal').textContent = (+s.sens).toFixed(1); $('botsVal').textContent = s.bots;
    // tienda / taquilla: filtros
    document.querySelectorAll('.shopcat').forEach((b) => b.addEventListener('click', () => { document.querySelectorAll('.shopcat').forEach((x) => x.classList.toggle('on', x === b)); renderShop(b.dataset.cat); }));
    G.net.onLobby = renderMpLobby;
    G.net.onStart = (msg) => beginMatchFromNet(msg);
    G.net.onError = (t) => { $('mpMsg').textContent = t; };
    G.net.onLeave = (t) => { if (G.match && G.match.mp) { ui.toast(t, 5000); } $('mpMsg').textContent = t; G.net.reset(); renderMpLobby(); };
    if (!G.net.available()) $('mpNote').textContent = 'Este navegador no permite multijugador aquí. En la versión de Netlify sí funciona.';
    initTouch();
    refreshTop();
    renderShop('skins');
    renderLocker();
    renderMpLobby();
    showTab('play');
    $('loading').style.display = 'none';
    $('menu').style.display = 'flex';
  };
  function showTab(t) {
    document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('on', b.dataset.tab === t));
    document.querySelectorAll('.panel').forEach((p) => p.classList.toggle('on', p.id === 'p_' + t));
    if (t === 'shop') renderShop(document.querySelector('.shopcat.on').dataset.cat);
    if (t === 'locker') renderLocker();
    G.setLobbySkin('');
  }
  function refreshTop() {
    const s = G.save;
    $('coins').textContent = s.coins;
    const need = s.level * 500;
    $('lvl').textContent = s.level;
    $('xpbar').style.width = Math.min(100, (s.xp / need) * 100) + '%';
    $('stats').textContent = s.matches + ' partidas · ' + s.wins + ' victorias · ' + s.kills + ' bajas';
    $('playerName').textContent = s.name;
    const kit = G.KITS.find((k) => k.id === s.kit);
    $('loadout').textContent = G.skinById(s.skin).name + ' · ' + (kit && kit.weapon ? kit.name : 'sin kit inicial');
  }
  ui.refreshTop = refreshTop;
  function allItems(cat) {
    if (cat === 'skins') return G.SKINS.map((x) => ({ x, kind: 'skin', slot: 'skin' }));
    if (cat === 'wraps') return G.WRAPS.map((x) => ({ x, kind: 'wrap', slot: 'wrap' }));
    if (cat === 'gliders') return G.GLIDERS.map((x) => ({ x, kind: 'glider', slot: 'glider' }));
    return G.KITS.map((x) => ({ x, kind: 'kit', slot: 'kit' }));
  }
  function card(o, mode) {
    const s = G.save, x = o.x, owned = s.owned.includes(x.id), eq = s[o.slot] === x.id;
    const r = G.RARITY[x.rarity];
    const el = document.createElement('div');
    el.className = 'card' + (eq ? ' eq' : '');
    el.style.setProperty('--rc', r.color);
    const img = thumb(o.kind, x.id);
    el.innerHTML = '<div class="thumb">' + (img ? '<img alt="" src="' + img + '">' : '') + '</div><div class="cname"></div><div class="crar"></div><button class="cbtn"></button>';
    el.querySelector('.cname').textContent = x.name;
    el.querySelector('.crar').textContent = r.name + (x.desc ? ' · ' + x.desc : '');
    const b = el.querySelector('.cbtn');
    if (eq) { b.textContent = 'Equipado'; b.disabled = true; }
    else if (owned) { b.textContent = 'Equipar'; b.onclick = () => { s[o.slot] = x.id; G.writeSave(); G.audio.click(); refreshAll(); }; }
    else {
      b.textContent = x.price + ' monedas';
      b.classList.add('buy');
      if (s.coins < x.price) b.classList.add('poor');
      b.onclick = () => {
        if (s.coins < x.price) { ui.toast('Te faltan ' + (x.price - s.coins) + ' monedas. ¡Juega partidas para ganar más!', 2200); return; }
        s.coins -= x.price; s.owned.push(x.id); s[o.slot] = x.id; G.writeSave(); G.audio.coin();
        ui.toast('¡Comprado: ' + x.name + '!', 1800); refreshAll();
      };
    }
    if (o.kind === 'skin') el.addEventListener('mouseenter', () => G.setLobbySkin(x.id));
    if (o.kind === 'skin') el.addEventListener('mouseleave', () => G.setLobbySkin(''));
    return el;
  }
  function refreshAll() { refreshTop(); renderShop(document.querySelector('.shopcat.on').dataset.cat); renderLocker(); }
  function renderShop(cat) {
    const box = $('shopGrid'); box.innerHTML = '';
    allItems(cat).filter((o) => o.x.price > 0).forEach((o) => box.appendChild(card(o, 'shop')));
  }
  function renderLocker() {
    const box = $('lockerGrid'); box.innerHTML = '';
    ['skins', 'wraps', 'gliders', 'kits'].forEach((cat) => {
      const h = document.createElement('h3'); h.textContent = { skins: 'Personajes', wraps: 'Envolturas de armas', gliders: 'Planeadores', kits: 'Kit inicial' }[cat]; box.appendChild(h);
      const g = document.createElement('div'); g.className = 'grid';
      allItems(cat).filter((o) => G.save.owned.includes(o.x.id)).forEach((o) => g.appendChild(card(o, 'locker')));
      box.appendChild(g);
    });
  }

  // ---------------- Inicio de partidas ----------------
  function startSolo() {
    const s = G.save;
    showLoading('Generando Isla Rota…');
    setTimeout(() => {
      G.startMatch({ seed: (Math.random() * 1e9) | 0, mp: false, isHost: true, difficulty: s.settings.difficulty, bots: s.settings.bots, myId: 'yo', humans: [{ id: 'yo', name: s.name, skin: s.skin, wrap: s.wrap, glider: s.glider }] });
      hideLoading();
    }, 60);
  }
  function hostRoom() {
    G.audio.init();
    if (!G.net.available()) { $('mpMsg').textContent = 'Multijugador no disponible en este navegador o dentro de Claude. Publica el juego en Netlify.'; return; }
    $('mpMsg').textContent = 'Creando sala…';
    G.net.host((code) => { $('mpMsg').textContent = 'Sala creada. Comparte el código con tus amigos.'; renderMpLobby(); }, (err) => { $('mpMsg').textContent = err; G.net.reset(); renderMpLobby(); });
  }
  function joinRoom() {
    G.audio.init();
    if (!G.net.available()) { $('mpMsg').textContent = 'Multijugador no disponible en este navegador o dentro de Claude. Publica el juego en Netlify.'; return; }
    $('mpMsg').textContent = 'Conectando…';
    G.net.join($('joinCode').value, () => { $('mpMsg').textContent = 'Conectado. Esperando a que el anfitrión empiece.'; renderMpLobby(); }, (err) => { $('mpMsg').textContent = err; G.net.reset(); renderMpLobby(); });
  }
  function startMp() {
    if (!G.net.isHost) return;
    const s = G.save.settings;
    const humans = G.net.players.length;
    G.net.startMatch({ seed: (Math.random() * 1e9) | 0, bots: Math.max(0, s.bots - (humans - 1)), difficulty: s.difficulty });
  }
  function beginMatchFromNet(msg) {
    const players = (Array.isArray(msg.players) ? msg.players : []).slice(0, 8).map((p) => ({ id: String(p.id), name: String(p.name || 'Jugador').slice(0, 16), skin: G.skinById(p.skin).id, wrap: G.WRAPS.find((w) => w.id === p.wrap) ? p.wrap : 'wrap_none', glider: G.GLIDERS.find((g) => g.id === p.glider) ? p.glider : 'glider_lona' }));
    if (!players.find((p) => p.id === G.net.myId)) return;
    showLoading('Generando Isla Rota…');
    setTimeout(() => {
      G.startMatch({ seed: msg.seed | 0, mp: true, isHost: G.net.isHost, difficulty: G.DIFF[msg.difficulty] ? msg.difficulty : 'normal', bots: G.clamp(msg.bots | 0, 0, 60), myId: G.net.myId, humans: players });
      hideLoading();
    }, 60);
  }
  function renderMpLobby() {
    const n = G.net;
    $('mpIdle').style.display = n.active ? 'none' : 'block';
    $('mpRoom').style.display = n.active ? 'block' : 'none';
    if (!n.active) return;
    $('roomCode').textContent = n.code;
    const list = $('roomPlayers'); list.innerHTML = '';
    n.players.forEach((p, i) => { const li = document.createElement('li'); li.textContent = (i === 0 ? 'Anfitrión · ' : '') + p.name + ' — ' + G.skinById(p.skin).name; list.appendChild(li); });
    $('btnStartMp').style.display = n.isHost ? 'inline-block' : 'none';
    $('roomWait').style.display = n.isHost ? 'none' : 'block';
  }
  function showLoading(t) { $('loadingText').textContent = t; $('loading').style.display = 'flex'; }
  function hideLoading() { $('loading').style.display = 'none'; }
  function quitMatch() {
    G.leaveMatch();
  }
  ui.enterMatch = function () {
    $('menu').style.display = 'none'; $('end').style.display = 'none'; $('end').classList.remove('mini');
    $('hud').style.display = 'block'; $('pause').style.display = 'none';
    if (G.isTouch) $('touch').style.display = 'block';
    ui.toast(G.isTouch ? 'Toca SALTAR para lanzarte del avión' : 'Pulsa ESPACIO para saltar del avión. Haz clic para controlar la cámara.', 4500);
    $('killfeed').innerHTML = '';
    lastHot = '';
  };
  ui.exitMatch = function () {
    $('hud').style.display = 'none'; $('touch').style.display = 'none'; $('cockpit').style.display = 'none'; $('end').style.display = 'none'; $('pause').style.display = 'none'; $('bigmap').style.display = 'none';
    $('menu').style.display = 'flex'; ui.mapOpen = false;
    refreshTop(); renderMpLobby();
    if (G.net.active) showTab('mp');
  };
  ui.pause = function (on) {
    if (!G.match) return;
    G.match.paused = on;
    $('pause').style.display = on ? 'flex' : 'none';
    if (G.match.mp) $('pauseNote').textContent = 'En multijugador la partida sigue mientras estás en pausa.';
    else $('pauseNote').textContent = 'La isla sigue viva: los bots no esperan. ¡Vuelve pronto!';
  };

  // ---------------- Fin de partida y recompensas ----------------
  ui.endScreen = function (place, kills, win, killer) {
    const m = G.match;
    if (m.ended) return;
    m.ended = true;
    const total = m.total;
    const rw = G.rewardFor(place, total, kills);
    const s = G.save;
    s.coins += rw.coins; s.xp += rw.xp; s.matches++; s.kills += kills; if (win) s.wins++;
    let lvlUp = 0;
    while (s.xp >= s.level * 500) { s.xp -= s.level * 500; s.level++; lvlUp++; s.coins += 100; }
    G.writeSave();
    $('endTitle').textContent = win ? '¡VICTORIA EN ISLA ROTA!' : 'Eliminado';
    $('endPlace').textContent = '#' + place;
    $('endSub').textContent = win ? 'Última persona en pie de ' + total + '.' : (killer ? 'Te eliminó ' + killer + '.' : 'La tormenta te alcanzó.') + ' Puesto ' + place + ' de ' + total + '.';
    $('endKills').textContent = kills;
    $('endCoins').textContent = '+' + rw.coins + (lvlUp ? ' (+' + lvlUp * 100 + ' por subir de nivel)' : '');
    $('endXp').textContent = '+' + rw.xp + ' XP' + (lvlUp ? ' · ¡Nivel ' + s.level + '!' : '');
    $('btnSpectate').style.display = win ? 'none' : 'inline-block';
    $('end').style.display = 'flex';
    $('end').classList.toggle('win', win);
    if (document.exitPointerLock && G.locked()) document.exitPointerLock();
    G.audio.coin();
    if (win) { setTimeout(() => G.audio.coin(), 300); setTimeout(() => G.audio.coin(), 600); }
  };

  // ---------------- Mensajes ----------------
  let toastT = null;
  ui.toast = function (t, ms) {
    const el = $('toast'); el.textContent = t; el.style.opacity = 1;
    clearTimeout(toastT); toastT = setTimeout(() => { el.style.opacity = 0; }, ms || 2000);
  };
  ui.killFeed = function (k, v, w) {
    const el = document.createElement('div');
    const a = document.createElement('b'); a.textContent = k;
    const b = document.createElement('b'); b.textContent = v;
    el.appendChild(a); el.appendChild(document.createTextNode(' eliminó a ')); el.appendChild(b);
    if (w) { const i = document.createElement('i'); i.textContent = ' · ' + w; el.appendChild(i); }
    const L = G.match && G.match.local;
    if (L && (k === L.name || v === L.name)) el.className = 'me';
    const f = $('killfeed'); f.prepend(el);
    while (f.children.length > 5) f.removeChild(f.lastChild);
    setTimeout(() => el.remove(), 7000);
  };
  ui.hitFeedback = function (target, dmg, head) {
    const hm = $('hitmarker'); hm.classList.remove('show', 'head'); void hm.offsetWidth; hm.classList.add('show'); if (head) hm.classList.add('head');
    G.audio.hit(head);
    const p = target.mesh.position.clone(); p.y += 2.1;
    p.project(G.camera);
    if (p.z > 1) return;
    const el = document.createElement('div');
    el.className = 'dmg' + (head ? ' head' : '') + (target.shield > 0 ? ' sh' : '');
    el.textContent = dmg;
    el.style.left = ((p.x * 0.5 + 0.5) * window.innerWidth + (Math.random() - 0.5) * 30) + 'px';
    el.style.top = ((-p.y * 0.5 + 0.5) * window.innerHeight) + 'px';
    $('hud').appendChild(el);
    setTimeout(() => el.remove(), 900);
  };
  ui.damageFlash = function (attacker) {
    const el = $('dmgflash'); el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
    const L = G.match.local;
    if (attacker && L) {
      const ang = Math.atan2(-(attacker.pos.x - L.pos.x), -(attacker.pos.z - L.pos.z));
      const rel = G.angDiff(L.yaw, ang);
      const ind = $('dmgdir'); ind.style.transform = 'translate(-50%,-50%) rotate(' + (-rel) + 'rad)'; ind.classList.remove('show'); void ind.offsetWidth; ind.classList.add('show');
    }
  };
  ui.recoil = function (kind) {
    const a = G.match.local;
    const k = { pistol: 0.012, smg: 0.006, shotgun: 0.04, rifle: 0.009, sniper: 0.06, rocket: 0.05 }[kind] || 0.01;
    a.pitch += k * (a.ads ? 0.6 : 1); a.yaw += (Math.random() - 0.5) * k * 0.5;
    if (kind === 'shotgun' || kind === 'sniper' || kind === 'rocket') G.addShake(0.15);
  };
  ui.shake = (v) => G.addShake(v);

  // ---------------- Mapa ----------------
  ui.toggleMap = function () {
    ui.mapOpen = !ui.mapOpen;
    $('bigmap').style.display = ui.mapOpen ? 'flex' : 'none';
    if (ui.mapOpen) drawBigMap();
  };
  function w2m(x, S) { return ((x + G.HALF) / (G.HALF * 2)) * S; }
  function drawBigMap() {
    const c = $('bigmapCanvas'), g = c.getContext('2d'), S = c.width;
    const m = G.match; if (!m) return;
    g.drawImage(G.mapCanvas, 0, 0, S, S);
    const s = m.storm;
    g.fillStyle = 'rgba(120,40,200,0.35)';
    g.beginPath(); g.rect(0, 0, S, S); g.arc(w2m(s.cx, S), w2m(s.cz, S), s.r / (G.HALF * 2) * S, 0, Math.PI * 2, true); g.fill();
    g.strokeStyle = '#fff'; g.lineWidth = 2; g.setLineDash([8, 6]);
    if (s.nextC) { g.beginPath(); g.arc(w2m(s.nextC.x, S), w2m(s.nextC.z, S), s.nextR / (G.HALF * 2) * S, 0, Math.PI * 2); g.stroke(); }
    g.setLineDash([]);
    if (m.dropPlane && m.dropPlane.progress < 1) {
      g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(w2m(m.dropPlane.start.x, S), w2m(m.dropPlane.start.z, S)); g.lineTo(w2m(m.dropPlane.end.x, S), w2m(m.dropPlane.end.z, S)); g.stroke();
    }
    g.font = 'bold ' + Math.round(S / 45) + 'px Nunito, sans-serif'; g.textAlign = 'center';
    for (const p of G.POIS) {
      const x = w2m(p.x, S), y = w2m(p.z, S);
      g.fillStyle = 'rgba(0,0,0,0.55)'; g.fillText(p.name, x + 1, y + 1);
      g.fillStyle = '#fff'; g.fillText(p.name, x, y);
    }
    const L = m.local;
    if (L) drawArrow(g, w2m(L.pos.x, S), w2m(L.pos.z, S), L.yaw, 10, '#ffd23a');
  }
  function drawArrow(g, x, y, yaw, s, col) {
    g.save(); g.translate(x, y); g.rotate(-yaw);
    g.fillStyle = col; g.strokeStyle = '#000'; g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(0, -s); g.lineTo(s * 0.7, s * 0.8); g.lineTo(0, s * 0.4); g.lineTo(-s * 0.7, s * 0.8); g.closePath(); g.fill(); g.stroke();
    g.restore();
  }
  function drawMinimap() {
    const m = G.match, L = m.local; if (!L) return;
    const c = $('minimap'), g = c.getContext('2d'), S = c.width;
    const view = 260;
    const p = L.piloting ? m.airliner.pos : (L.state === 'plane' ? m.dropPlane.mesh.position : L.pos);
    const src = G.mapCanvas.width, k = src / (G.HALF * 2);
    const sx = (p.x + G.HALF - view / 2) * k, sy = (p.z + G.HALF - view / 2) * k;
    g.fillStyle = '#1f6fa0'; g.fillRect(0, 0, S, S);
    g.drawImage(G.mapCanvas, sx, sy, view * k, view * k, 0, 0, S, S);
    const toM = (x, z) => [((x - p.x) / view + 0.5) * S, ((z - p.z) / view + 0.5) * S];
    const s = m.storm;
    const [cx, cy] = toM(s.cx, s.cz);
    g.fillStyle = 'rgba(120,40,200,0.4)';
    g.beginPath(); g.rect(0, 0, S, S); g.arc(cx, cy, s.r / view * S, 0, Math.PI * 2, true); g.fill();
    if (s.nextC) { const [nx, ny] = toM(s.nextC.x, s.nextC.z); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.setLineDash([5, 4]); g.beginPath(); g.arc(nx, ny, s.nextR / view * S, 0, Math.PI * 2); g.stroke(); g.setLineDash([]); }
    // compañeros humanos en multijugador
    for (const a of m.actors) if (a.isRemote && a.alive && a.state !== 'plane') { const [x, y] = toM(a.mesh.position.x, a.mesh.position.z); g.fillStyle = '#4fc3ff'; g.beginPath(); g.arc(x, y, 3.5, 0, 6.3); g.fill(); }
    const yaw = L.car ? L.car.yaw : L.piloting ? m.airliner.yaw : L.yaw;
    drawArrow(g, S / 2, S / 2, yaw, 7, '#ffd23a');
    // brújula
    const deg = ((-yaw * 180 / Math.PI) % 360 + 360) % 360;
    $('compass').textContent = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'][Math.round(deg / 45) % 8] + ' ' + Math.round(deg) + '°';
  }

  // ---------------- HUD ----------------
  let lastHot = '';
  const fmt = (t) => { t = Math.max(0, Math.ceil(t)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
  ui.updateHUD = function (dt, slow) {
    const m = G.match, a = m.local; if (!a) return;
    if (!a.car || !a.alive) ui.carHud(null);
    drawMinimap();
    if (ui.mapOpen && slow) drawBigMap();
    // mira dinámica
    const spr = 6 + (a.spread || 0) * 14 + (a.ads ? -3 : 0);
    const ch = $('cross');
    ch.style.setProperty('--g', Math.max(2, spr) + 'px');
    const wid = G.curWeaponId(a);
    const sniperScope = a.ads && wid === 'franco';
    $('scope').style.display = sniperScope ? 'block' : 'none';
    ch.style.display = (a.state === 'ground' && !a.car && !a.piloting && a.alive && !sniperScope) ? 'block' : 'none';
    // tormenta: viñeta si estás fuera
    const s = m.storm;
    const pp = a.piloting ? m.airliner.pos : a.pos;
    const outside = a.alive && a.state !== 'plane' && Math.hypot(pp.x - s.cx, pp.z - s.cz) > s.r;
    $('stormvig').style.opacity = outside ? 1 : 0;
    // progreso de recarga / curación
    const prog = $('prog');
    if (a.reloadT > 0 && a.reloadItem) { prog.style.display = 'block'; $('progLbl').textContent = 'Recargando'; $('progBar').style.width = (100 - a.reloadT / G.weaponStats(a.reloadItem).reload * 100) + '%'; }
    else if (a.healT > 0) { prog.style.display = 'block'; $('progLbl').textContent = 'Usando ' + (a.healItem ? G.ITEMS[a.healItem.id].name : ''); $('progBar').style.width = (100 - a.healT / a.healTotal * 100) + '%'; }
    else prog.style.display = 'none';
    if (!slow) return;
    $('hpBar').style.width = Math.max(0, a.hp) + '%'; $('hpTxt').textContent = Math.max(0, Math.ceil(a.hp));
    $('shBar').style.width = a.shield + '%'; $('shTxt').textContent = Math.ceil(a.shield);
    const alive = m.actors.filter((x) => x.alive).length;
    $('alive').textContent = alive; $('kills').textContent = a.kills;
    $('stormTxt').textContent = s.r <= 0.5 ? 'La tormenta lo cubre todo' : (s.shrinking ? 'La tormenta se cierra · ' : 'Se cierra en ') + fmt(s.timeLeft);
    $('mats').textContent = a.mats;
    // barra de objetos
    const hot = JSON.stringify([a.slot, a.inv.map((it) => it ? [it.id, it.rarity, it.ammo, it.count] : 0), a.ammo]);
    if (hot !== lastHot) {
      lastHot = hot;
      const box = $('hotbar'); box.innerHTML = '';
      for (let i = 0; i < 6; i++) {
        const it = i === 0 ? { type: 'pico' } : a.inv[i - 1];
        const d = document.createElement('div');
        d.className = 'slot' + (a.slot === i ? ' on' : '');
        d.dataset.slot = i;
        let name = '', sub = '', col = 'rgba(255,255,255,0.1)';
        if (it && it.type === 'pico') { name = 'Pico'; sub = 'madera'; }
        else if (it && it.type === 'weapon') { name = G.WEAPONS[it.id].name.split(' ')[0]; sub = it.ammo + ' · ' + a.ammo[G.ammoKind(it.id)]; col = G.RARITY[it.rarity].color; }
        else if (it && it.type === 'item') { name = G.ITEMS[it.id].name; sub = 'x' + it.count; col = G.RARITY[it.rarity || 'raro'].color; }
        d.style.setProperty('--rc', col);
        d.innerHTML = '<span class="k">' + (i + 1) + '</span><span class="n"></span><span class="s"></span>';
        d.querySelector('.n').textContent = name; d.querySelector('.s').textContent = sub;
        d.addEventListener('click', () => G.selectSlot(a, i));
        d.addEventListener('touchstart', (e) => { e.preventDefault(); G.selectSlot(a, i); }, { passive: false });
        box.appendChild(d);
      }
      const it = G.curItem(a);
      if (it && it.type === 'weapon') { $('ammo').style.display = 'block'; $('ammoMag').textContent = it.ammo; $('ammoRes').textContent = a.ammo[G.ammoKind(it.id)]; $('ammoName').textContent = G.WEAPONS[it.id].name; $('ammoName').style.color = G.RARITY[it.rarity].color; }
      else $('ammo').style.display = 'none';
    }
    // indicaciones
    let hint = '';
    if (!a.alive) hint = m.spectate && m.spectate.alive ? 'Observando a ' + m.spectate.name : '';
    else if (a.state === 'plane') hint = (G.isTouch ? 'Toca SALTAR' : 'ESPACIO para saltar') + ' · M para ver el mapa';
    else if (a.state === 'fall') hint = 'Caída libre · el planeador se abre solo cerca del suelo' + (G.isTouch ? '' : ' (o pulsa ESPACIO)');
    else if (a.car) hint = 'W/S acelerar · A/D girar · ESPACIO derrape · SHIFT turbo · E bajar';
    else if (G.build.mode) hint = 'Construyendo: ' + { wall: 'muro', ramp: 'rampa', floor: 'suelo' }[G.build.mode] + ' (10 madera) · clic para colocar · Q/X/C cambian';
    else { const n = G.nearestInteract(a); if (n) hint = (G.isTouch ? 'USAR: ' : 'E · ') + n.label; }
    $('hint').textContent = hint;
    $('hint').style.display = hint ? 'block' : 'none';
    if (outside && a.alive) $('hint2').textContent = '¡Estás en la tormenta! Corre hacia la zona segura (mira el minimapa)';
    else $('hint2').textContent = '';
    if (a.piloting) updateCockpit(m.airliner);
  };

  // ---------------- Cabina del avión ----------------
  // velocímetro, marcha y revoluciones del coche
  let carHudOn = false;
  ui.carHud = function (car) {
    if (!car) { if (carHudOn) { $('carHud').style.display = 'none'; carHudOn = false; } return; }
    if (!carHudOn) { $('carHud').style.display = 'flex'; carHudOn = true; }
    $('chSpd').textContent = Math.round(Math.abs(car.speed) * 3.6);
    $('chGear').textContent = car.gearTxt || 'N';
    const r = (car.rpm || 850) / 7500;
    $('chRpm').style.width = Math.round(r * 100) + '%';
    $('chRpm').classList.toggle('red', r > 0.88);
    $('chName').textContent = car.spec.name;
  };
  ui.showCockpit = function (on) {
    $('cockpit').style.display = on ? 'flex' : 'none';
    $('cockpit').classList.toggle('easy', !G.save.settings.planeExpert);
    document.body.classList.toggle('ezfly', on && !G.save.settings.planeExpert);
    document.body.classList.toggle('piloting', on);
    $('hotbar').style.display = on ? 'none' : 'flex';
  };
  function updateCockpit(pl) {
    if (!G.save.settings.planeExpert) return updateEasy(pl);
    const set = (id, on, lbl) => { const b = $(id); b.classList.toggle('lit', !!on); if (lbl) b.querySelector('small').textContent = lbl; };
    set('cbEng', pl.engines, pl.engines ? 'ENCENDIDOS' : 'APAGADOS');
    set('cbFlaps', pl.flaps > 0, ['0', '1', '2'][pl.flaps]);
    set('cbGear', pl.gear, pl.gear ? 'ABAJO' : 'ARRIBA');
    set('cbLights', pl.lights, pl.lights ? 'ON' : 'OFF');
    set('cbAp', pl.autopilot, pl.autopilot ? 'ON' : 'OFF');
    set('cbBrk', pl.brakes, pl.brakes ? 'PUESTOS' : 'SUELTOS');
    set('cbCam', pl.cockpit, pl.cockpit ? 'CABINA' : 'EXTERIOR');
    $('inSpd').textContent = Math.round(pl.speed * 1.944);
    const gh = Math.max(G.groundH(pl.pos.x, pl.pos.z), 0);
    $('inAlt').textContent = Math.round((pl.pos.y - gh - (pl.gear ? 4 : 1.8)) * 3.28);
    const vs = pl.onGround ? 0 : (Math.sin(pl.pitch) * pl.speed + pl.vs);
    $('inVs').textContent = (vs >= 0 ? '+' : '') + Math.round(vs * 196.85);
    let hdg = ((-pl.yaw * 180 / Math.PI) % 360 + 360) % 360;
    $('inHdg').textContent = String(Math.round(hdg)).padStart(3, '0') + '°';
    $('inThr').style.height = Math.round(pl.throttle * 100) + '%';
    $('inThrTxt').textContent = Math.round(pl.throttle * 100) + '%';
    $('inWarn').textContent = pl.warn || (pl.onGround && pl.speed < 2 && !pl.engines ? 'Enciende los motores' : pl.onGround && pl.speed > 30 ? 'Tira hacia atrás (↓) para rotar' : '');
    // horizonte artificial
    const c = $('horizon'), g = c.getContext('2d'), W = c.width, H = c.height;
    g.save(); g.clearRect(0, 0, W, H);
    g.beginPath(); g.arc(W / 2, H / 2, W / 2 - 2, 0, Math.PI * 2); g.clip();
    g.translate(W / 2, H / 2); g.rotate(pl.roll);
    const off = pl.pitch * 90;
    g.fillStyle = '#3a8ee8'; g.fillRect(-W, -H * 2 + off, W * 2, H * 2);
    g.fillStyle = '#8a5a2a'; g.fillRect(-W, off, W * 2, H * 2);
    g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(-W, off); g.lineTo(W, off); g.stroke();
    g.lineWidth = 1; for (let i = -3; i <= 3; i++) if (i) { g.beginPath(); g.moveTo(-12, off - i * 15); g.lineTo(12, off - i * 15); g.stroke(); }
    g.restore();
    g.strokeStyle = '#ffd23a'; g.lineWidth = 3; g.beginPath(); g.moveTo(W / 2 - 28, H / 2); g.lineTo(W / 2 - 8, H / 2); g.lineTo(W / 2, H / 2 + 6); g.lineTo(W / 2 + 8, H / 2); g.lineTo(W / 2 + 28, H / 2); g.stroke();
  }
  function updateEasy(pl) {
    const gh = Math.max(G.groundH(pl.pos.x, pl.pos.z), 0);
    const alt = Math.max(0, pl.pos.y - gh - (pl.gear ? 4 : 1.8));
    $('ezSpd').textContent = Math.round(pl.speed * 3.6);
    $('ezAlt').textContent = Math.round(alt);
    const A = { taxi: ['Rodando a la pista', 'Despegue automático en curso'], roll: ['¡Despegando!', 'Motores a tope'], climb: ['Subiendo', 'Ganando altura…'],
      approach: ['Volando a la pista', 'Aterrizaje automático en curso'], final: ['Aproximación final', 'Tren abajo · bajando suave'], rollout: ['¡Tocamos tierra!', 'Frenando…'] };
    let st, help, alert = false;
    if (pl.auto && A[pl.auto]) [st, help] = A[pl.auto];
    else if (pl.onGround) { st = 'En tierra'; help = pl.speed > 1 ? 'Frenando…' : 'Pulsa DESPEGAR (o ▲ SUBIR) para volar'; }
    else if (pl.speed < 36) { st = '¡Muy lento!'; help = 'Baja el morro (▼) para ganar velocidad'; alert = true; }
    else if (alt < 50) { st = 'Muy bajo'; help = 'Sube (▲) o pulsa ATERRIZAR'; alert = true; }
    else { st = 'Volando'; help = '◀ ▶ girar · ▲ ▼ subir/bajar · ATERRIZAR cuando quieras'; }
    $('ezStatus').textContent = st; $('ezHelp').textContent = help;
    $('ezStatus').parentElement.classList.toggle('alert', alert);
    $('ezTakeoff').classList.toggle('lit', pl.auto === 'taxi' || pl.auto === 'roll' || pl.auto === 'climb');
    $('ezLand').classList.toggle('lit', pl.auto === 'approach' || pl.auto === 'final' || pl.auto === 'rollout');
    $('ezExit').querySelector('small').textContent = pl.onGround ? '/ BAJAR · E' : 'en paracaídas · E';
    $('ezExit').firstChild.textContent = pl.onGround ? 'SALIR' : 'SALTAR';
    const T = G.input.touch;
    $('ezLeft').classList.toggle('on', T.ezTurn < 0); $('ezRight').classList.toggle('on', T.ezTurn > 0);
    $('ezUp').classList.toggle('on', T.ezClimb > 0); $('ezDown').classList.toggle('on', T.ezClimb < 0);
  }
  function bindCockpit() {
    const setMode = (expert) => { G.save.settings.planeExpert = expert; G.writeSave(); $('cockpit').classList.toggle('easy', !expert); document.body.classList.toggle('ezfly', !expert); G.ui.toast(expert ? 'Modo experto: todos los mandos del avión' : 'Modo fácil: el avión se pilota casi solo', 2500); };
    $('ezMode').addEventListener('click', () => setMode(true));
    $('cbMode').addEventListener('click', () => setMode(false));
    $('ezTakeoff').addEventListener('click', () => G.planeAuto('takeoff'));
    $('ezLand').addEventListener('click', () => G.planeAuto('land'));
    $('ezExit').addEventListener('click', () => G.planeCmd('exit'));
    $('ezCam').addEventListener('click', () => G.planeCmd('camera'));
    const holdEz = (id, prop, v) => {
      const el = $(id);
      const on = (e) => { e.preventDefault(); G.input.touch[prop] = v; };
      const off = (e) => { e.preventDefault(); if (G.input.touch[prop] === v) G.input.touch[prop] = 0; };
      el.addEventListener('pointerdown', (e) => { el.setPointerCapture && el.setPointerCapture(e.pointerId); on(e); });
      el.addEventListener('pointerup', off); el.addEventListener('pointercancel', off); el.addEventListener('lostpointercapture', off);
      el.addEventListener('contextmenu', (e) => e.preventDefault());
    };
    holdEz('ezLeft', 'ezTurn', -1); holdEz('ezRight', 'ezTurn', 1); holdEz('ezUp', 'ezClimb', 1); holdEz('ezDown', 'ezClimb', -1);
    const map = { cbEng: 'engines', cbFlaps: 'flaps', cbGear: 'gear', cbLights: 'lights', cbAp: 'autopilot', cbBrk: 'brakes', cbCam: 'camera', cbExit: 'exit' };
    for (const id in map) $(id).addEventListener('click', () => G.planeCmd(map[id]));
    const hold = (id, prop, v) => {
      const el = $(id);
      const on = (e) => { e.preventDefault(); G.input.touch[prop] = v; };
      const off = (e) => { e.preventDefault(); G.input.touch[prop] = 0; };
      el.addEventListener('mousedown', on); el.addEventListener('touchstart', on, { passive: false });
      el.addEventListener('mouseup', off); el.addEventListener('mouseleave', off); el.addEventListener('touchend', off);
    };
    hold('cbThrUp', 'thr', 1); hold('cbThrDn', 'thr', -1);
  }

  // ---------------- Controles táctiles ----------------
  function initTouch() {
    bindCockpit();
    const T = G.input.touch;
    const joy = $('joy'), knob = $('knob');
    let joyId = null, jx = 0, jy = 0, lookId = null, lx = 0, ly = 0;
    const R = 55;
    joy.addEventListener('touchstart', (e) => { e.preventDefault(); G.audio.init(); const t = e.changedTouches[0]; joyId = t.identifier; const r = joy.getBoundingClientRect(); jx = r.left + r.width / 2; jy = r.top + r.height / 2; moveJoy(t); }, { passive: false });
    function moveJoy(t) {
      let dx = t.clientX - jx, dy = t.clientY - jy; const L = Math.hypot(dx, dy);
      if (L > R) { dx *= R / L; dy *= R / L; }
      knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      T.mx = dx / R; T.mz = -dy / R;
    }
    const look = $('lookzone');
    look.addEventListener('touchstart', (e) => { e.preventDefault(); G.audio.init(); const t = e.changedTouches[0]; lookId = t.identifier; lx = t.clientX; ly = t.clientY; }, { passive: false });
    window.addEventListener('touchmove', (e) => {
      for (const t of e.changedTouches) {
        if (t.identifier === joyId) moveJoy(t);
        else if (t.identifier === lookId) { G.input.mdx += (t.clientX - lx) * 2.2; G.input.mdy += (t.clientY - ly) * 2.2; lx = t.clientX; ly = t.clientY; }
      }
    }, { passive: false });
    const end = (e) => {
      for (const t of e.changedTouches) {
        if (t.identifier === joyId) { joyId = null; T.mx = 0; T.mz = 0; knob.style.transform = ''; }
        if (t.identifier === lookId) lookId = null;
      }
    };
    window.addEventListener('touchend', end); window.addEventListener('touchcancel', end);
    const btn = (id, on, off) => {
      const el = $(id);
      el.addEventListener('touchstart', (e) => { e.preventDefault(); G.audio.init(); on(); el.classList.add('down'); }, { passive: false });
      el.addEventListener('touchend', (e) => { e.preventDefault(); if (off) off(); el.classList.remove('down'); }, { passive: false });
    };
    btn('tFire', () => { T.fire = true; }, () => { T.fire = false; });
    btn('tAim', () => { T.aim = !T.aim; $('tAim').classList.toggle('lit', T.aim); });
    btn('tJump', () => { T.jump = true; }, () => { setTimeout(() => { T.jump = false; }, 120); });
    btn('tUse', () => { T.use = true; });
    btn('tReload', () => { if (G.match && G.match.local) G.startReload(G.match.local); });
    btn('tBuild', () => { T.build = true; });
    btn('tMap', () => ui.toggleMap());
    btn('tPause', () => ui.pause(true));
  }
})();

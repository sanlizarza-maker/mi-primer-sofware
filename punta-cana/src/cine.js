// Presentación de misiones estilo película: barras negras, cámara que gira alrededor del lugar,
// tarjeta con el título. Y al terminar, pantalla de resultados con tiempo, daño, bajas y medalla.
import { G } from './state.js';
import { groundHeight } from './world.js';
import { sfx } from './audio.js';
import { fmtMoney } from './util.js';

const $ = (id) => document.getElementById(id);
let cine = null, res = null;

function ensureDom() {
  if ($('cineTop')) return;
  const css = document.createElement('style');
  css.textContent = `
  .cineBar{position:fixed;left:0;right:0;height:0;background:#000;z-index:40;transition:height .45s ease;pointer-events:none}
  #cineTop{top:0} #cineBot{bottom:0}
  #cineCard{position:fixed;left:0;bottom:13vh;padding:18px 60px 18px 6vw;background:linear-gradient(90deg,rgba(0,0,0,.62),rgba(0,0,0,.35) 70%,transparent);z-index:41;pointer-events:none;opacity:0;transform:translateX(-30px);transition:opacity .5s,transform .5s;font-family:Inter,system-ui,sans-serif;color:#fff;text-shadow:0 3px 12px rgba(0,0,0,.8)}
  #cineCard.on{opacity:1;transform:none}
  #cineCard .ch{font-size:clamp(12px,1.6vw,18px);letter-spacing:.35em;font-weight:800;color:#ffd34d;text-transform:uppercase}
  #cineCard .tt{font-size:clamp(30px,5.4vw,72px);font-weight:900;line-height:1;margin:.1em 0 .15em;font-style:italic;letter-spacing:-.01em;background:linear-gradient(90deg,#fff,#ffe9a8);-webkit-background-clip:text;background-clip:text;color:transparent}
  #cineCard .who{font-size:clamp(13px,1.7vw,20px);font-weight:700;opacity:.9}
  #cineSkip{position:fixed;right:3vw;bottom:3vh;z-index:42;color:#fff;font:600 13px Inter,system-ui,sans-serif;opacity:0;transition:opacity .4s;pointer-events:none}
  #results{position:fixed;inset:0;z-index:45;display:none;align-items:center;justify-content:center;background:radial-gradient(ellipse at center,rgba(10,6,20,.55),rgba(0,0,0,.85));font-family:Inter,system-ui,sans-serif;color:#fff}
  #results.on{display:flex;animation:resIn .4s ease}
  @keyframes resIn{from{opacity:0;transform:scale(1.06)}to{opacity:1;transform:none}}
  #results .box{min-width:min(440px,88vw);padding:26px 30px;border-radius:18px;background:linear-gradient(160deg,rgba(30,22,52,.94),rgba(10,10,18,.94));border:1px solid rgba(255,255,255,.12);box-shadow:0 20px 60px rgba(0,0,0,.6)}
  #results h1{margin:0;font-size:clamp(26px,4vw,40px);font-weight:900;font-style:italic;color:#ffd34d;letter-spacing:-.01em}
  #results h2{margin:2px 0 16px;font-size:15px;font-weight:700;opacity:.75}
  #results .row{display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.08);font-size:16px;font-weight:600}
  #results .row b{font-variant-numeric:tabular-nums}
  #results .medal{display:flex;align-items:center;gap:14px;margin:16px 0 8px}
  #results .disc{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;font-size:30px;font-weight:900;color:#2a1a00;box-shadow:inset 0 -6px 12px rgba(0,0,0,.25),0 6px 20px rgba(0,0,0,.4);animation:spin 1s ease}
  @keyframes spin{from{transform:rotateY(540deg) scale(.4)}to{transform:none}}
  #results .cash{font-size:30px;font-weight:900;color:#7CFC00;font-variant-numeric:tabular-nums}
  #results .tap{margin-top:14px;font-size:12px;opacity:.6;text-align:center}`;
  document.head.appendChild(css);
  const mk = (id, cls, html = '') => { const d = document.createElement('div'); d.id = id; if (cls) d.className = cls; d.innerHTML = html; document.body.appendChild(d); return d; };
  mk('cineTop', 'cineBar'); mk('cineBot', 'cineBar'); mk('cineCard'); mk('cineSkip', '', G.touch ? 'Toca para saltar' : 'Espacio / clic para saltar');
  const r = mk('results');
  const close = (e) => { if (e) e.preventDefault(); if (res && res.t > 1.2) endResults(); };
  r.addEventListener('pointerdown', close);
  const skip = () => { if (cine && cine.t > 0.6) cine.t = Math.max(cine.t, cine.dur - 0.5); };
  window.addEventListener('keydown', (e) => { if (e.code === 'Space' || e.code === 'Enter' || e.code === 'Escape') { if (cine) skip(); else if (res) close(); } });
  window.addEventListener('pointerdown', () => { if (cine) skip(); });
}

// empieza la presentación: x,z del lugar, título, capítulo, quién habla
export function startCine({ x, z, title, chapter, who, dur = 4.2, radius = 26, height = 10 }) {
  ensureDom();
  cine = { x, z, y: groundHeight(x, z) + 2, title, t: 0, dur, radius, height, a0: Math.atan2(G.camera.position.x - x, G.camera.position.z - z) };
  G.cine = cine;
  $('cineTop').style.height = $('cineBot').style.height = '11vh';
  const card = $('cineCard');
  card.innerHTML = `<div class="ch">${chapter || ''}</div><div class="tt">${title}</div><div class="who">${who || ''}</div>`;
  setTimeout(() => card.classList.add('on'), 250);
  $('cineSkip').style.opacity = 0.7;
  const hud = $('hud'); if (hud) hud.style.opacity = 0;
  sfx('mission', 0.5);
}
export function cineActive() { return !!cine; }
function endCine() {
  cine = null; G.cine = null;
  $('cineTop').style.height = $('cineBot').style.height = '0';
  $('cineCard').classList.remove('on'); $('cineSkip').style.opacity = 0;
  const hud = $('hud'); if (hud) hud.style.opacity = '';
}
// llamar cada cuadro después de la cámara del jugador
export function updateCine(dt) {
  if (res) { res.t += dt; if (res.t > 8) endResults(); }
  if (!cine) return;
  cine.t += dt;
  const k = cine.t / cine.dur, cam = G.camera;
  const a = cine.a0 + k * 1.3, r = cine.radius * (1.25 - k * 0.35);
  cam.position.set(cine.x + Math.sin(a) * r, cine.y + cine.height * (1.2 - k * 0.5), cine.z + Math.cos(a) * r);
  cam.lookAt(cine.x, cine.y + 1, cine.z);
  if (cine.t >= cine.dur) endCine();
}

// pantalla de resultados
export function showResults({ title, time, dmg, kills, reward, par = 240, extra = '' }) {
  ensureDom();
  // medalla: rápido y sin recibir mucho daño = oro
  const score = (time <= par ? 2 : time <= par * 1.6 ? 1 : 0) + (dmg <= 40 ? 2 : dmg <= 110 ? 1 : 0);
  const medal = score >= 4 ? ['ORO', '#ffd34d', 0.25] : score >= 2 ? ['PLATA', '#d9dee5', 0.1] : ['BRONCE', '#d08a4a', 0];
  const bonus = Math.round(reward * medal[2]);
  const mm = Math.floor(time / 60), ss = String(Math.floor(time % 60)).padStart(2, '0');
  const r = $('results');
  r.innerHTML = `<div class="box"><h1>¡MISIÓN COMPLETADA!</h1><h2>${title}${extra ? ' · ' + extra : ''}</h2>
    <div class="row"><span>Tiempo</span><b>${mm}:${ss}</b></div>
    <div class="row"><span>Daño recibido</span><b>${Math.round(dmg)}</b></div>
    <div class="row"><span>Enemigos eliminados</span><b>${kills}</b></div>
    <div class="medal"><div class="disc" style="background:radial-gradient(circle at 35% 30%,#fff,${medal[1]} 45%,#7a5a20)">★</div>
      <div><div style="font-weight:900;font-size:22px;color:${medal[1]}">MEDALLA DE ${medal[0]}</div><div style="opacity:.7;font-size:13px">${bonus ? 'Bono +' + Math.round(medal[2] * 100) + '%' : 'Hazla más rápido y sin daño para el oro'}</div></div></div>
    <div class="row" style="border:none"><span>Pago</span><span class="cash" id="resCash">$0</span></div>
    <div class="tap">${G.touch ? 'Toca para continuar' : 'Clic o Espacio para continuar'}</div></div>`;
  r.classList.add('on');
  res = { t: 0 };
  const total = reward + bonus, t0 = performance.now();
  const tick = () => { if (!res) return; const k = Math.min(1, (performance.now() - t0) / 1400); $('resCash').textContent = fmtMoney(Math.round(total * k)); if (k < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
  G.medals = G.medals || {};
  const rank = { BRONCE: 1, PLATA: 2, ORO: 3 }[medal[0]];
  if ((G.medals[title] || 0) < rank) G.medals[title] = rank;
  return { bonus, medal: medal[0] };
}
function endResults() { res = null; const r = $('results'); if (r) r.classList.remove('on'); }

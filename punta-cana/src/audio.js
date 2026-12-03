// Sonido sintetizado con WebAudio (no usa archivos externos)
let ctx = null, master = null, noiseBuf = null, skidGain = null;
let engOsc, engOsc2, engGain, engFilter, sirenOsc, sirenGain, waveGain, propGain, propOsc;
let muted = false;

export function initAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  try {
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.45; master.connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // motor
    engFilter = ctx.createBiquadFilter(); engFilter.type = 'lowpass'; engFilter.frequency.value = 700;
    engGain = ctx.createGain(); engGain.gain.value = 0;
    engOsc = ctx.createOscillator(); engOsc.type = 'sawtooth'; engOsc.frequency.value = 50;
    engOsc2 = ctx.createOscillator(); engOsc2.type = 'square'; engOsc2.frequency.value = 25;
    const g2 = ctx.createGain(); g2.gain.value = 0.4;
    engOsc.connect(engFilter); engOsc2.connect(g2); g2.connect(engFilter);
    engFilter.connect(engGain); engGain.connect(master);
    engOsc.start(); engOsc2.start();
    // hélice avioneta
    propOsc = ctx.createOscillator(); propOsc.type = 'sawtooth'; propOsc.frequency.value = 30;
    const pf = ctx.createBiquadFilter(); pf.type = 'lowpass'; pf.frequency.value = 400;
    propGain = ctx.createGain(); propGain.gain.value = 0;
    propOsc.connect(pf); pf.connect(propGain); propGain.connect(master); propOsc.start();
    // sirena
    sirenOsc = ctx.createOscillator(); sirenOsc.type = 'triangle'; sirenOsc.frequency.value = 700;
    sirenGain = ctx.createGain(); sirenGain.gain.value = 0;
    sirenOsc.connect(sirenGain); sirenGain.connect(master); sirenOsc.start();
    // chirrido de llantas
    const ss = ctx.createBufferSource(); ss.buffer = noiseBuf; ss.loop = true;
    const sf = ctx.createBiquadFilter(); sf.type = 'bandpass'; sf.frequency.value = 1900; sf.Q.value = 6;
    skidGain = ctx.createGain(); skidGain.gain.value = 0;
    ss.connect(sf); sf.connect(skidGain); skidGain.connect(master); ss.start();
    // olas
    const ws = ctx.createBufferSource(); ws.buffer = noiseBuf; ws.loop = true;
    const wf = ctx.createBiquadFilter(); wf.type = 'lowpass'; wf.frequency.value = 350;
    waveGain = ctx.createGain(); waveGain.gain.value = 0;
    ws.connect(wf); wf.connect(waveGain); waveGain.connect(master); ws.start();
  } catch (e) { console.warn('Audio no disponible', e); ctx = null; }
}

function noiseBurst(dur, freq, vol, type = 'lowpass', q = 1) {
  const t = ctx.currentTime;
  const src = ctx.createBufferSource(); src.buffer = noiseBuf;
  const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
  const g = ctx.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  src.connect(f); f.connect(g); g.connect(master);
  src.start(t, Math.random() * 1.0, dur + 0.05);
}
function tone(freq, dur, vol, type = 'sine', t0 = 0, slide = 0) {
  const t = ctx.currentTime + t0;
  const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq * slide), t + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
}

export function sfx(type, vol = 1) {
  if (!ctx || muted || vol <= 0.01) return;
  vol = Math.min(1, vol);
  switch (type) {
    case 'shot': noiseBurst(0.18, 1800, 0.9 * vol); tone(140, 0.08, 0.4 * vol, 'square', 0, 0.4); break;
    case 'smg': noiseBurst(0.1, 2200, 0.6 * vol); break;
    case 'rifle': noiseBurst(0.16, 1400, 0.9 * vol); tone(110, 0.1, 0.4 * vol, 'square', 0, 0.3); break;
    case 'shotgun': noiseBurst(0.4, 900, 1.0 * vol); tone(80, 0.2, 0.6 * vol, 'square', 0, 0.3); break;
    case 'punch': noiseBurst(0.08, 500, 0.5 * vol); break;
    case 'explosion': noiseBurst(1.6, 300, 1.0 * vol); tone(60, 1.0, 0.8 * vol, 'sine', 0, 0.3); break;
    case 'crash': noiseBurst(0.35, 700, 0.8 * vol, 'bandpass', 0.8); break;
    case 'hit': noiseBurst(0.06, 3000, 0.3 * vol, 'highpass'); break;
    case 'horn': tone(400, 0.4, 0.25 * vol, 'square'); tone(500, 0.4, 0.2 * vol, 'square'); break;
    case 'pickup': tone(880, 0.12, 0.3 * vol, 'triangle'); tone(1320, 0.18, 0.3 * vol, 'triangle', 0.08); break;
    case 'kick': tone(110, 0.18, 0.55 * vol, 'sine', 0, 0.35); break;
    case 'hat': noiseBurst(0.04, 7000, 0.18 * vol, 'highpass'); break;
    case 'bass': tone(vol > 0 ? 55 : 55, 0.22, 0.3 * vol, 'sawtooth', 0, 1); break;
    case 'drill': noiseBurst(0.14, 2600, 0.35 * vol, 'bandpass', 4); tone(320, 0.14, 0.08 * vol, 'sawtooth'); break;
    case 'glass': noiseBurst(0.35, 4500, 0.8 * vol, 'highpass'); tone(2400, 0.12, 0.15 * vol, 'triangle', 0, 0.5); break;
    case 'alarm': tone(880, 0.25, 0.22 * vol, 'square'); tone(660, 0.25, 0.22 * vol, 'square', 0.25); break;
    case 'vault': noiseBurst(1.2, 200, 0.9 * vol); tone(70, 1.2, 0.5 * vol, 'sawtooth', 0, 0.6); break;
    case 'click': tone(900, 0.03, 0.12 * vol, 'triangle'); break;
    case 'empty': tone(1200, 0.04, 0.15 * vol, 'square'); break;
    case 'reload': tone(600, 0.05, 0.2 * vol, 'square'); tone(400, 0.05, 0.2 * vol, 'square', 0.15); break;
    case 'door': noiseBurst(0.12, 300, 0.4 * vol); break;
    case 'mission':
      [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.35, 0.25 * vol, 'triangle', i * 0.13));
      break;
    case 'fail':
      [392, 330, 262].forEach((f, i) => tone(f, 0.45, 0.25 * vol, 'sawtooth', i * 0.18));
      break;
    case 'cash': tone(1568, 0.1, 0.2 * vol, 'square'); tone(2093, 0.25, 0.2 * vol, 'square', 0.08); break;
  }
}

export function setEngine(on, rpm, isPlane = false) {
  if (!ctx) return;
  const t = ctx.currentTime;
  const target = muted ? 0 : on && !isPlane ? 0.12 : 0;
  engGain.gain.setTargetAtTime(target, t, 0.1);
  engOsc.frequency.setTargetAtTime(45 + rpm * 160, t, 0.05);
  engOsc2.frequency.setTargetAtTime(22 + rpm * 80, t, 0.05);
  engFilter.frequency.setTargetAtTime(400 + rpm * 1600, t, 0.05);
  propGain.gain.setTargetAtTime(muted ? 0 : on && isPlane ? 0.18 : 0, t, 0.2);
  propOsc.frequency.setTargetAtTime(25 + rpm * 60, t, 0.1);
}
export function setSiren(level, time) {
  if (!ctx) return;
  const t = ctx.currentTime;
  sirenGain.gain.setTargetAtTime(muted ? 0 : level * 0.06, t, 0.1);
  sirenOsc.frequency.setTargetAtTime(Math.sin(time * 3) > 0 ? 960 : 720, t, 0.05);
}
export function setSkid(v) {
  if (!ctx || !skidGain) return;
  skidGain.gain.setTargetAtTime(muted ? 0 : v * 0.35, ctx.currentTime, 0.06);
}
export function setWaves(v) {
  if (!ctx) return;
  waveGain.gain.setTargetAtTime(muted ? 0 : v * 0.25, ctx.currentTime, 0.5);
}
export function toggleMute() { muted = !muted; if (master) master.gain.value = muted ? 0 : 0.45; return muted; }

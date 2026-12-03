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
    case 'sniper': noiseBurst(0.5, 1100, 1.0 * vol); tone(70, 0.35, 0.7 * vol, 'square', 0, 0.25); break;
    case 'rpg': noiseBurst(0.9, 600, 0.8 * vol, 'bandpass', 0.7); tone(180, 0.6, 0.3 * vol, 'sawtooth', 0, 0.2); break;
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

// Música del tráiler: sintetizador sencillo (acordes + bajo + batería) programado de una vez.
// Devuelve una función para cortarla (por si el jugador salta el tráiler).
export function trailerMusic(len = 30) {
  if (!ctx) return () => {};
  const out = ctx.createGain(); out.gain.value = 0.9; out.connect(master);
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1400; lp.connect(out);
  const t0 = ctx.currentTime + 0.05, beat = 60 / 96;
  const note = (f, start, dur, vol, type, dest = lp, slide = 0) => {
    const t = t0 + start, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, f * slide), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.08, dur * 0.3));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.05);
  };
  const noise = (start, dur, freq, vol) => {
    const t = t0 + start, s = ctx.createBufferSource(); s.buffer = noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = freq;
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(out); s.start(t); s.stop(t + dur + 0.05);
  };
  // La menor – Fa – Do – Sol
  const chords = [[220, 261.6, 329.6], [174.6, 220, 261.6], [130.8, 196, 261.6], [196, 246.9, 293.7]];
  const roots = [55, 43.65, 65.4, 49];
  const bars = Math.ceil(len / (beat * 4));
  for (let b = 0; b < bars; b++) {
    const s = b * beat * 4, c = chords[b % 4];
    for (const f of c) { note(f, s, beat * 4, 0.05, 'sawtooth'); note(f * 1.005, s, beat * 4, 0.03, 'sawtooth'); }
    if (b >= 1) for (let i = 0; i < 8; i++) note(roots[b % 4] * (i % 2 ? 2 : 1), s + i * beat / 2, beat * 0.45, 0.22, 'square');
    if (b >= 2) for (let i = 0; i < 4; i++) {
      note(120, s + i * beat, 0.2, 0.6, 'sine', out, 0.3);
      if (i % 2) noise(s + i * beat, 0.16, 1800, 0.25);
      noise(s + i * beat + beat / 2, 0.04, 7000, 0.12);
    }
    // melodía en los compases centrales
    if (b >= 4 && b < bars - 1) {
      const mel = [659.3, 587.3, 523.3, 587.3, 659.3, 784, 659.3, 523.3];
      for (let i = 0; i < 4; i++) note(mel[(b * 4 + i) % 8], s + i * beat, beat * 0.9, 0.06, 'triangle');
    }
  }
  note(55, bars * beat * 4, 3, 0.4, 'sawtooth', out, 0.5);
  return () => { const t = ctx.currentTime; out.gain.setValueAtTime(out.gain.value, t); out.gain.linearRampToValueAtTime(0.0001, t + 0.4); setTimeout(() => out.disconnect(), 600); };
}

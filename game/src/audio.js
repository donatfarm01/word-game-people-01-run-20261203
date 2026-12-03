// audio.js — tiny synthesized sound effects, no audio files needed.
// All sounds are short WebAudio oscillator blips, created on first user gesture.

let ctx = null;
let muted = false;

export function setMuted(value) {
  muted = !!value;
}

export function isMuted() {
  return muted;
}

function ensureCtx() {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AC = window.AudioContext ?? window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function blip(freq, durMs, type = 'sine', gain = 0.08, whenMs = 0) {
  if (muted) return;
  const ac = ensureCtx();
  if (!ac) return;
  const t0 = ac.currentTime + whenMs / 1000;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + durMs / 1000);
  osc.connect(g).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + durMs / 1000 + 0.02);
}

export const sfx = {
  dig() {
    blip(170, 90, 'triangle', 0.1);
  },
  select() {
    blip(660, 60, 'sine', 0.06);
  },
  deselect() {
    blip(440, 60, 'sine', 0.05);
  },
  error() {
    blip(130, 160, 'sawtooth', 0.06);
  },
  word() {
    blip(523, 90, 'sine', 0.08, 0);
    blip(659, 90, 'sine', 0.08, 90);
    blip(784, 140, 'sine', 0.09, 180);
  },
  level() {
    blip(392, 110, 'triangle', 0.09, 0);
    blip(523, 110, 'triangle', 0.09, 110);
    blip(659, 110, 'triangle', 0.09, 220);
    blip(784, 200, 'triangle', 0.1, 330);
  },
  click() {
    blip(880, 40, 'sine', 0.05);
  },
};

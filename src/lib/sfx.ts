// Lightweight Web Audio synth for hacker-style beeps & glitches.
// No assets, no network, no dependencies.

let ctx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let unlocked = false;
let muted = false;

const getCtx = (): AudioContext | null => {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    masterGain = ctx.createGain();
    masterGain.gain.value = 0.08; // keep it subtle
    masterGain.connect(ctx.destination);
  }
  return ctx;
};

// Browsers require a user gesture before audio can play.
export const unlockAudio = () => {
  if (unlocked) return;
  const c = getCtx();
  if (!c) return;
  if (c.state === 'suspended') c.resume().catch(() => {});
  unlocked = true;
};

export const setMuted = (value: boolean) => {
  muted = value;
};

export const isMuted = () => muted;

const playOsc = (
  freq: number,
  duration: number,
  type: OscillatorType = 'square',
  gain = 0.6,
  startOffset = 0,
) => {
  const c = getCtx();
  if (!c || !masterGain || muted) return;
  const t0 = c.currentTime + startOffset;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(g);
  g.connect(masterGain);
  osc.start(t0);
  osc.stop(t0 + duration + 0.02);
};

// Short high beep — used on hover/click feedback
export const playBeep = () => {
  playOsc(880, 0.08, 'square', 0.4);
};

// Glitch burst — used on page transition (overlay flash)
export const playGlitch = () => {
  const c = getCtx();
  if (!c || !masterGain || muted) return;

  // Layer 1: descending square chirp
  playOsc(1200, 0.06, 'square', 0.35, 0);
  playOsc(700, 0.05, 'square', 0.3, 0.05);
  playOsc(420, 0.07, 'sawtooth', 0.25, 0.1);

  // Layer 2: short noise burst for "static"
  const bufferSize = Math.floor(c.sampleRate * 0.12);
  const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  }
  const noise = c.createBufferSource();
  noise.buffer = buffer;
  const noiseGain = c.createGain();
  noiseGain.gain.value = 0.15;
  const filter = c.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.value = 1500;
  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(masterGain);
  noise.start();
  noise.stop(c.currentTime + 0.12);
};

// Soft confirmation tone — used when transition completes
export const playConfirm = () => {
  playOsc(660, 0.08, 'sine', 0.3, 0);
  playOsc(990, 0.1, 'sine', 0.25, 0.06);
};

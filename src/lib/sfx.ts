// Tiny Web Audio synth. Sound is off until the visitor turns it on.
let ctx: AudioContext | null = null;
let on = false;

export const setSound = (value: boolean) => {
  on = value;
  if (!on) return;
  ctx ??= new AudioContext();
  void ctx.resume();
  tone(520, 0.12);
};

function tone(freq: number, length: number, type: OscillatorType = "sine", at = 0, volume = 0.08) {
  if (!on || !ctx) return;
  const t = ctx.currentTime + at, osc = ctx.createOscillator(), gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(volume, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + length);
}

export const clunk = () => {
  tone(90, 0.2, "square", 0, 0.12);
  [180, 240, 320, 430, 580].forEach((f, i) => tone(f, 0.22, "triangle", 0.15 + i * 0.1));
};
export const knock = () => tone(210, 0.09, "square", 0, 0.1);

/** Tiny Web Audio helper: UI blips, a breath noise and a synthesised "Happy Birthday". */

const KEY = "mm20.muted";
const listeners = new Set<(muted: boolean) => void>();

let ctx: AudioContext | null = null;
let muted = false;
try {
  muted = localStorage.getItem(KEY) === "1";
} catch {
  muted = false;
}

export function isMuted(): boolean {
  return muted;
}

export function setMuted(next: boolean): void {
  muted = next;
  try {
    localStorage.setItem(KEY, next ? "1" : "0");
  } catch {
    /* storage unavailable */
  }
  listeners.forEach((fn) => fn(next));
}

export function subscribe(fn: (muted: boolean) => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

function getCtx(): AudioContext | null {
  try {
    if (!ctx) {
      const AC =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

interface ToneOptions {
  type?: OscillatorType;
  gain?: number;
  attack?: number;
  release?: number;
}

function tone(ac: AudioContext, freq: number, start: number, dur: number, opts: ToneOptions = {}): void {
  const { type = "triangle", gain = 0.1, attack = 0.012, release = 0.14 } = opts;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const holdUntil = Math.max(start + attack, start + dur - release);
  g.gain.setValueAtTime(0.0001, start);
  g.gain.linearRampToValueAtTime(gain, start + attack);
  g.gain.setValueAtTime(gain, holdUntil);
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur + 0.08);
  osc.connect(g);
  g.connect(ac.destination);
  osc.start(start);
  osc.stop(start + dur + 0.12);
}

function noiseBurst(ac: AudioContext, duration: number, gain: number, frequency: number): void {
  const len = Math.max(1, Math.floor(ac.sampleRate * duration));
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    const env = Math.sin((i / len) * Math.PI);
    data[i] = (Math.random() * 2 - 1) * env;
  }
  const src = ac.createBufferSource();
  src.buffer = buf;
  const filter = ac.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = frequency;
  filter.Q.value = 0.6;
  const g = ac.createGain();
  g.gain.value = gain;
  src.connect(filter);
  filter.connect(g);
  g.connect(ac.destination);
  src.start();
}

/** Soft two-note blip for small interactions. */
export function playPop(): void {
  if (muted) return;
  const ac = getCtx();
  if (!ac) return;
  const t = ac.currentTime;
  tone(ac, 620, t, 0.09, { type: "sine", gain: 0.07 });
  tone(ac, 930, t + 0.07, 0.12, { type: "sine", gain: 0.05 });
}

/** Single candle snuff. */
export function playPuff(): void {
  if (muted) return;
  const ac = getCtx();
  if (!ac) return;
  noiseBurst(ac, 0.22, 0.3, 1100);
}

/** Long breath across all the candles. */
export function playBlow(): void {
  if (muted) return;
  const ac = getCtx();
  if (!ac) return;
  noiseBurst(ac, 0.9, 0.32, 700);
}

const N = {
  C4: 261.63,
  E4: 329.63,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
};

/** [frequency, beats] in 3/4 time */
const MELODY: [number, number][] = [
  [N.G4, 0.75], [N.G4, 0.25], [N.A4, 1], [N.G4, 1], [N.C5, 1], [N.B4, 2],
  [N.G4, 0.75], [N.G4, 0.25], [N.A4, 1], [N.G4, 1], [N.D5, 1], [N.C5, 2],
  [N.G4, 0.75], [N.G4, 0.25], [N.G5, 1], [N.E5, 1], [N.C5, 1], [N.B4, 1], [N.A4, 2],
  [N.F5, 0.75], [N.F5, 0.25], [N.E5, 1], [N.C5, 1], [N.D5, 1], [N.C5, 2],
];

/** Music-box style "Happy Birthday to You". */
/**
 * Retained for anyone who wants to trigger a music-box rendition, but the
 * main birthday flow now uses the Spotify embed instead.
 */
export function playHappyBirthday(): void {
  if (muted) return;
  const ac = getCtx();
  if (!ac) return;
  const beat = 0.42;
  const start = ac.currentTime + 0.08;
  let t = start;
  for (const [freq, beats] of MELODY) {
    const dur = beats * beat;
    tone(ac, freq, t, dur * 0.9, { type: "triangle", gain: 0.09 });
    tone(ac, freq * 2, t, dur * 0.5, { type: "sine", gain: 0.025 });
    t += dur;
  }
  const chordAt = t - 2 * beat + 0.02;
  for (const f of [N.C4, N.E4, N.G4, N.C5]) {
    tone(ac, f, chordAt, 1.6, { type: "sine", gain: 0.05, release: 0.9 });
  }
}

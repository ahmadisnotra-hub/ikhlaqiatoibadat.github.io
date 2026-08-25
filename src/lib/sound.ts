import { useBook } from "./store";

let ctx: AudioContext | null = null;

function audio() {
  if (typeof window === "undefined") return null;
  const isEnabled = useBook.getState().soundEnabled;
  if (!isEnabled) return null;
  if (!ctx) {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function tone(freq: number, start: number, dur: number, type: OscillatorType, gain = 0.08) {
  const ac = audio();
  if (!ac) return;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ac.currentTime + start);
  g.gain.setValueAtTime(0.0001, ac.currentTime + start);
  g.gain.exponentialRampToValueAtTime(gain, ac.currentTime + start + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + start + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(ac.currentTime + start);
  osc.stop(ac.currentTime + start + dur + 0.02);
}

export function playFlip() {
  const ac = audio();
  if (!ac) return;
  const buffer = ac.createBuffer(1, ac.sampleRate * 0.3, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    const t = i / data.length;
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 3) * 0.3 * Math.sin(t * Math.PI);
  }
  const src = ac.createBufferSource();
  const filter = ac.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 2600;
  const g = ac.createGain();
  g.gain.value = 0.4;
  src.buffer = buffer;
  src.connect(filter).connect(g).connect(ac.destination);
  src.start();
}

export function playCorrect() {
  tone(523.25, 0, 0.12, "sine", 0.09); // C5
  tone(659.25, 0.08, 0.12, "sine", 0.1); // E5
  tone(783.99, 0.16, 0.25, "sine", 0.12); // G5
}

export function playWrong() {
  tone(220, 0, 0.15, "triangle", 0.07);
  tone(196, 0.12, 0.22, "triangle", 0.06);
}

export function playStars(count: number) {
  if (count <= 0) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  for (let i = 0; i < count; i++) {
    const n = notes[i % notes.length] ?? 523.25;
    tone(n, i * 0.11, 0.2, "sine", 0.09);
  }
}

export function playFanfare() {
  const ac = audio();
  if (!ac) return;
  const chords = [
    { f: 523.25, t: 0, d: 0.18 },
    { f: 659.25, t: 0.15, d: 0.18 },
    { f: 783.99, t: 0.3, d: 0.22 },
    { f: 1046.5, t: 0.48, d: 0.5 },
    { f: 1318.5, t: 0.52, d: 0.6 },
  ];
  chords.forEach(({ f, t, d }) => {
    tone(f, t, d, "sine", 0.12);
  });
}

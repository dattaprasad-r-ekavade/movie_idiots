// Synthesises the Indian instrument one-shots that the Road to Doomsday bed plays through SoundCraft's Sampler.
// Everything is generated here (no third-party samples), so the music stays original and royalty-free.
//   node scripts/soundcraft/indian-samples.mjs   → projects/series/music/samples/*.wav (48 kHz, 16-bit mono)
// tanpura (D3, jawari buzz, long ring) · sitar (D4, plucked with buzz and sympathetic strings)
// bansuri (D5, breathy flute with delayed vibrato) · tabla strokes: na, tin (dayan), ge (bayan glide), ka (slap)
import {mkdirSync, writeFileSync} from 'node:fs';
import path from 'node:path';

const SR = 48000;
const OUT = path.resolve('projects/series/music/samples');
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);

// Deterministic noise so every run writes the same files.
let seed = 12345;
const noise = () => ((seed = (seed * 1103515245 + 12345) >>> 0) / 2 ** 32) * 2 - 1;

function writeWav(name, data) {
  const peak = data.reduce((m, v) => Math.max(m, Math.abs(v)), 0) || 1;
  const buf = Buffer.alloc(44 + data.length * 2);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + data.length * 2, 4); buf.write('WAVE', 8);
  buf.write('fmt ', 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34);
  buf.write('data', 36); buf.writeUInt32LE(data.length * 2, 40);
  data.forEach((v, i) => buf.writeInt16LE(Math.round((v / peak) * 0.89 * 32767), 44 + i * 2));
  writeFileSync(path.join(OUT, `${name}.wav`), buf);
}

/** Karplus-Strong string with a fractional delay, a damping filter and a jawari-style buzz on the bridge. */
function string(f, seconds, {decay = 0.996, bright = 0.5, buzz = 0, pluck = 1} = {}) {
  const n = Math.round(seconds * SR);
  const period = SR / f;
  const size = Math.ceil(period) + 2;
  const line = new Float64Array(size);
  for (let i = 0; i < size; i++) line[i] = noise() * pluck;
  // Smooth the burst a little so the attack is a pluck, not white noise.
  for (let k = 0; k < 2; k++) for (let i = 1; i < size; i++) line[i] = 0.5 * (line[i] + line[i - 1]);
  const out = new Float64Array(n);
  let w = 0, last = 0;
  for (let i = 0; i < n; i++) {
    const r = (w - period + size * 4) % size;
    const i0 = Math.floor(r), frac = r - i0;
    const a = line[i0 % size], b = line[(i0 + 1) % size];
    let y = a + (b - a) * frac;
    // One-pole loop filter: `bright` keeps more of the high harmonics.
    y = decay * (bright * y + (1 - bright) * last);
    last = y;
    // Jawari: the curved bridge grazes the string and folds energy into upper partials.
    if (buzz) y = y + buzz * (Math.tanh(4 * y) - y) * 0.5;
    line[w] = y;
    w = (w + 1) % size;
    out[i] = y;
  }
  return out;
}

const mix = (n, ...parts) => {
  const out = new Float64Array(n);
  for (const [sig, gain = 1, offset = 0] of parts) for (let i = 0; i < sig.length && i + offset < n; i++) out[i + offset] += sig[i] * gain;
  return out;
};
const fadeOut = (sig, seconds) => {
  const k = Math.round(seconds * SR);
  for (let i = 0; i < k; i++) sig[sig.length - 1 - i] *= i / k;
  return sig;
};

mkdirSync(OUT, {recursive: true});

// Tanpura: a long, buzzing open string (Sa = D3).
{
  const s = 7;
  writeWav('tanpura', fadeOut(mix(s * SR, [string(hz(50), s, {decay: 0.9994, bright: 0.72, buzz: 0.9})], [string(hz(50) * 1.0015, s, {decay: 0.9993, bright: 0.7, buzz: 0.8}), 0.6]), 0.6));
}

// Sitar: bright buzzing pluck plus quiet sympathetic strings on Sa and Pa.
{
  const s = 3.2, n = s * SR;
  const main = string(hz(62), s, {decay: 0.9975, bright: 0.8, buzz: 0.7});
  const symp = [62, 69, 74].map((m) => [string(hz(m), s, {decay: 0.9992, bright: 0.6, buzz: 0.3, pluck: 0.08}), 0.35, Math.round(0.02 * SR)]);
  writeWav('sitar', fadeOut(mix(n, [main], ...symp), 0.3));
}

// Santoor-like hammered string: brighter and shorter, no buzz.
{
  const s = 2.2;
  writeWav('santoor', fadeOut(mix(s * SR, [string(hz(62), s, {decay: 0.9965, bright: 0.9})], [string(hz(62) * 1.003, s, {decay: 0.9965, bright: 0.9}), 0.8]), 0.3));
}

// Bansuri: soft harmonic tone, breath noise, slow attack, vibrato after the onset (Sa = D5).
{
  const s = 4.5, n = Math.round(s * SR), f = hz(74);
  const out = new Float64Array(n);
  let phase = 0, lp = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const vib = 1 + 0.006 * Math.sin(2 * Math.PI * 5.2 * t) * Math.min(1, Math.max(0, (t - 0.5) / 0.6));
    phase += (2 * Math.PI * f * vib) / SR;
    const env = Math.min(1, t / 0.12) * (t > s - 0.5 ? (s - t) / 0.5 : 1);
    lp += 0.08 * (noise() - lp);
    out[i] = env * (Math.sin(phase) + 0.18 * Math.sin(2 * phase) + 0.06 * Math.sin(3 * phase) + 0.5 * lp * (0.6 + 0.4 * Math.sin(phase)));
  }
  writeWav('bansuri', out);
}

// Tabla. Dayan strokes ring at harmonic modes (the syahi makes the membrane nearly harmonic).
function dayan(f, seconds, damp) {
  const n = Math.round(seconds * SR), out = new Float64Array(n);
  const modes = [[1, 1, 1], [2, 0.5, 1.6], [3, 0.35, 2.2], [4, 0.2, 3], [5, 0.12, 3.6]];
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let v = 0;
    for (const [m, a, d] of modes) v += a * Math.sin(2 * Math.PI * f * m * t) * Math.exp((-t * d * 3.2) / damp);
    // Finger click.
    if (t < 0.006) v += noise() * (1 - t / 0.006) * 0.8;
    out[i] = v;
  }
  return out;
}
writeWav('tabla-na', dayan(hz(62), 1.2, 0.55));
writeWav('tabla-tin', dayan(hz(62), 0.5, 0.18));

// Bayan "ge": low, round, with the wrist pressing the pitch up.
{
  const s = 1.1, n = Math.round(s * SR), out = new Float64Array(n);
  let phase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const f = 72 + 38 * (1 - Math.exp(-t / 0.12));
    phase += (2 * Math.PI * f) / SR;
    out[i] = (Math.sin(phase) + 0.25 * Math.sin(2 * phase)) * Math.exp(-t * 3.4) + (t < 0.008 ? noise() * 0.5 * (1 - t / 0.008) : 0);
  }
  writeWav('tabla-ge', out);
}

// Bayan "ka": flat-hand slap, a short damped thud.
{
  const s = 0.25, n = Math.round(s * SR), out = new Float64Array(n);
  let lp = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    lp += 0.25 * (noise() - lp);
    out[i] = (lp * 1.4 + Math.sin(2 * Math.PI * 140 * t) * 0.6) * Math.exp(-t * 38);
  }
  writeWav('tabla-ka', out);
}

console.log(`Wrote samples to ${OUT}`);

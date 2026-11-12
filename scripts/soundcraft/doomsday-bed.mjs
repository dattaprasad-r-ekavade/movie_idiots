// Original music bed for Road to Doomsday, composed and mixed in SoundCraft (headless `soundcraft-cli script`).
//   node scripts/soundcraft/indian-samples.mjs                       (once: synthesises the instrument samples)
//   node scripts/soundcraft/doomsday-bed.mjs SLUG [--seconds 300]   → public/series/SLUG/music.wav (+ .scraft session)
// Indian cinematic score (owner feedback, Nov 2026: "not too western"): raga Kirwani on D (D E F G A B♭ C♯),
// a tanpura drone (Pa Sa Sa Sa), a sitar ostinato, a bansuri melody and tabla in keherwa (dha ge na ti na ka dhi na),
// over a soft string pad (Dm–B♭–Gm–A) and a round bass. Sections build and drop; the episode ducks it under narration.
import {execFileSync} from 'node:child_process';
import {existsSync, mkdirSync, writeFileSync} from 'node:fs';
import path from 'node:path';

const SC = process.env.SOUNDCRAFT_CLI || 'C:\\Program Files\\SoundCraft\\soundcraft-cli.exe';
const slug = process.argv[2];
if (!slug) throw new Error('Usage: node scripts/soundcraft/doomsday-bed.mjs SLUG [--seconds 300]');
const i = process.argv.indexOf('--seconds');
const SECONDS = i > 0 ? Number(process.argv[i + 1]) : 300;
const SAMPLES = path.resolve('projects/series/music/samples');
if (!existsSync(path.join(SAMPLES, 'tanpura.wav'))) throw new Error('Run node scripts/soundcraft/indian-samples.mjs first');

const BPM = 84, SR = 48000, PPQ = 960, BAR = PPQ * 4, E = PPQ / 2;
const barSeconds = (60 / BPM) * 4;
const BARS = Math.ceil(SECONDS / barSeconds / 8) * 8;
const samples = (bars) => Math.round(bars * barSeconds * SR);

// Two bars per chord: Dm, B♭, Gm, A (pad voicing, bass root, sitar tones from the raga).
const CHORDS = [
  {pad: [50, 53, 57, 62], bass: 38, sitar: [62, 69, 74, 65]},
  {pad: [46, 50, 53, 58], bass: 34, sitar: [62, 65, 70, 74]},
  {pad: [43, 50, 55, 58], bass: 31, sitar: [62, 67, 70, 74]},
  {pad: [45, 52, 57, 61], bass: 33, sitar: [61, 64, 69, 73]},
];
// Bansuri melody over the 8-bar chord cycle, in Kirwani: [pitch, start in eighths, length in eighths].
const MELODY = [
  [[81, 0, 2], [82, 2, 1], [81, 3, 1], [77, 4, 4]],
  [[76, 0, 2], [77, 2, 2], [74, 4, 4]],
  [[77, 0, 2], [79, 2, 2], [81, 4, 2], [82, 6, 2]],
  [[81, 0, 6], [79, 6, 2]],
  [[79, 0, 2], [82, 2, 2], [81, 4, 2], [79, 6, 2]],
  [[77, 0, 4], [76, 4, 2], [77, 6, 2]],
  [[76, 0, 2], [77, 2, 2], [76, 4, 2], [73, 6, 2]],
  [[74, 0, 8]],
];
// Keherwa theka, one stroke per eighth: dha ge na ti | na ka dhi na.
const THEKA = [['na', 'ge'], ['ge'], ['na'], ['tin'], ['na'], ['ka'], ['na', 'ge'], ['na']];

// Sections in 8-bar blocks: which parts play.
const SECTION = ['intro', 'build', 'groove', 'melody', 'break', 'build', 'groove', 'peak', 'groove', 'break', 'melody', 'peak', 'groove', 'outro'];
const parts = (block) => {
  if (block === BARS / 8 - 1) return {tanpura: true, pad: true};
  return {
    intro: {tanpura: true, pad: true},
    build: {tanpura: true, pad: true, sitar: true, ge: true},
    groove: {tanpura: true, pad: true, sitar: true, tabla: true, bass: true},
    melody: {tanpura: true, pad: true, sitar: true, tabla: true, bass: true, bansuri: true},
    peak: {tanpura: true, pad: true, sitar: true, tabla: true, bass: true, bansuri: true, santoor: true},
    break: {tanpura: true, bansuri: true, santoor: true},
    outro: {tanpura: true, pad: true, bass: true},
  }[SECTION[Math.min(block, SECTION.length - 1)]];
};

const lines = [`session.new {"sample_rate":${SR}}`, `event.tempo {"bpm":${BPM}}`];
const NAMES = [];
const inserts = (name, list) => list.forEach(([plugin, p], k) => lines.push(`mix.insert ${JSON.stringify({track: name, slot: k, plugin, params: p})}`));
const synth = (name, params, fx = []) => {
  NAMES.push(name);
  lines.push(`track.new ${JSON.stringify({kind: 'instrument', name, instrument: 'subtractive_synth', format: 'stereo'})}`);
  lines.push(`mix.instrument ${JSON.stringify({track: name, plugin: 'subtractive_synth', params})}`);
  inserts(name, fx);
};
const sampler = (name, file, root, params, fx = []) => {
  NAMES.push(name);
  lines.push(`track.new ${JSON.stringify({kind: 'instrument', name, instrument: 'sampler', format: 'stereo'})}`);
  lines.push(`mix.sampler_load ${JSON.stringify({track: name, path: path.join(SAMPLES, `${file}.wav`), params: {root_note: root, key_low: 0, key_high: 127, attack: 1, decay: 4000, sustain: 100, loop_mode: 0, ...params}})}`);
  inserts(name, fx);
};

synth('Pad', {osc1_wave: 0, osc2_wave: 2, osc2_detune: 8, osc_mix: 40, cutoff: 700, resonance: 5, filter_env_amount: 5, amp_attack: 1800, amp_decay: 800, amp_sustain: 85, amp_release: 3000, level: -20}, [['chorus', {mix: 30, depth: 35}], ['plate_reverb', {mix: 40, decay: 5, size: 85, low_cut: 180}]]);
synth('Bass', {osc1_wave: 2, osc2_wave: 0, osc2_semitones: -12, osc_mix: 30, cutoff: 300, resonance: 8, filter_env_amount: 15, amp_attack: 8, amp_decay: 900, amp_sustain: 40, amp_release: 400, level: -14});
sampler('Tanpura', 'tanpura', 50, {release: 2500, level: -8}, [['chorus', {mix: 20, depth: 20}], ['plate_reverb', {mix: 30, decay: 4, size: 80, low_cut: 120}]]);
sampler('Sitar', 'sitar', 62, {release: 800, level: -10}, [['mod_delay', {time: 357, feedback: 25, mix: 18, lpf: 5000}], ['plate_reverb', {mix: 28, decay: 3, size: 70}]]);
sampler('Santoor', 'santoor', 62, {release: 600, level: -14}, [['plate_reverb', {mix: 35, decay: 3.5, size: 75}]]);
sampler('Bansuri', 'bansuri', 74, {attack: 60, release: 500, level: -9}, [['mod_delay', {time: 714, feedback: 30, mix: 20, lpf: 4000}], ['plate_reverb', {mix: 40, decay: 4.5, size: 85}]]);
sampler('Na', 'tabla-na', 62, {release: 300, level: -10}, [['room_reverb', {mix: 14}]]);
sampler('Tin', 'tabla-tin', 62, {release: 120, level: -12}, [['room_reverb', {mix: 14}]]);
sampler('Ge', 'tabla-ge', 38, {release: 400, level: -8}, [['room_reverb', {mix: 12}]]);
sampler('Ka', 'tabla-ka', 38, {release: 80, level: -14}, [['room_reverb', {mix: 12}]]);
lines.push(`track.new ${JSON.stringify({kind: 'master', name: 'Master', format: 'stereo'})}`);
lines.push(`mix.insert ${JSON.stringify({track: NAMES.length + 1, slot: 0, plugin: 'maximizer', params: {threshold: -8, ceiling: -1, release: 120}})}`);

// One MIDI clip per track over the whole bed. Object ids depend on what the engine creates, so a probe
// run of the setup lines reports the clip ids the full script will get.
for (const name of NAMES) lines.push(`midi.new_clip ${JSON.stringify({track: name, start: 0, end: samples(BARS)})}`);
const probe = path.resolve('projects/series/music', `${slug}-probe.sc`);
mkdirSync(path.dirname(probe), {recursive: true});
writeFileSync(probe, lines.join('\n') + '\n');
const ids = execFileSync(SC, ['script', probe], {encoding: 'utf8'}).split('\n').filter((l) => l.startsWith('midi.new_clip:')).map((l) => JSON.parse(l.slice(l.indexOf('{'))).clip);
const clipIds = Object.fromEntries(NAMES.map((n, k) => [n, ids[k]]));
const note = (clip, pitch, start, length, velocity) => lines.push(`midi.note_add ${JSON.stringify({clip: clipIds[clip], pitch, start_ticks: Math.round(start), length_ticks: Math.round(length), velocity: Math.max(1, Math.min(127, Math.round(velocity)))})}`);
const STROKE = {na: ['Na', 62], tin: ['Tin', 62], ge: ['Ge', 38], ka: ['Ka', 38]};

for (let bar = 0; bar < BARS; bar++) {
  const p = parts(Math.floor(bar / 8));
  const chord = CHORDS[Math.floor(bar / 2) % 4];
  const t0 = bar * BAR;
  // Tanpura cycle every bar: Pa, Sa, Sa, low Sa.
  if (p.tanpura) [45, 50, 50, 38].forEach((n, k) => note('Tanpura', n, t0 + k * PPQ, PPQ * 2, k === 0 ? 70 : 62));
  if (p.pad && bar % 2 === 0) chord.pad.forEach((n) => note('Pad', n, t0, BAR * 2 - 60, 60));
  if (p.bass) [0, 2.5].forEach((b, k) => note('Bass', chord.bass, t0 + b * PPQ, k ? PPQ : PPQ * 2, k ? 70 : 92));
  // Sitar ostinato in eighths, with a mid-bar accent.
  if (p.sitar) [0, 1, 2, 1, 3, 1, 2, 1].forEach((k, e) => note('Sitar', chord.sitar[k], t0 + e * E, E * 2, e === 0 ? 96 : e === 4 ? 84 : 62));
  // Santoor: soft tremolo on the chord's top note (the hammered roll).
  if (p.santoor) for (let s = 0; s < 16; s++) note('Santoor', chord.sitar[2] + 12, t0 + s * (PPQ / 4), PPQ / 4, 38 + (s % 4 === 0 ? 18 : 0));
  if (p.bansuri) MELODY[bar % 8].forEach(([n, s, l]) => note('Bansuri', n - 12, t0 + s * E, l * E - 40, 88));
  if (p.ge && !p.tabla) [0, 3].forEach((e) => note('Ge', 38, t0 + e * E, E * 2, 70));
  if (p.tabla) {
    THEKA.forEach((strokes, e) => (bar % 8 === 7 && e >= 6 ? [] : strokes).forEach((s) => note(STROKE[s][0], STROKE[s][1], t0 + e * E, E, (e === 0 ? 112 : e === 4 ? 70 : 88) + (s === 'ge' ? -6 : 0))));
    // Tirakita fill (ti ra ki ta, then dha) into every new 8-bar block.
    if (bar % 8 === 7) ['tin', 'tin', 'ka', 'tin'].forEach((s, k) => note(STROKE[s][0], STROKE[s][1], t0 + 3 * PPQ + k * (PPQ / 4), PPQ / 4, 90 - k * 6));
  }
}

const dir = path.resolve('public/series', slug);
const src = path.resolve('projects/series/music');
mkdirSync(dir, {recursive: true});
const out = path.join(dir, 'music.wav');
lines.push(`file.bounce_mix ${JSON.stringify({path: out, format: 'wav', bit_depth: 24, start: 0, end: samples(BARS) + SR * 4})}`);
const script = path.join(src, `${slug}.sc`);
writeFileSync(script, lines.join('\n') + '\n');
const result = execFileSync(SC, ['script', script, '--save', path.join(src, `${slug}.scraft`)], {encoding: 'utf8', maxBuffer: 64 * 1024 * 1024});
const last = result.trim().split('\n').pop();
console.log(`${BARS} bars at ${BPM} bpm (${(BARS * barSeconds).toFixed(0)} s) → ${out}\n${last}`);

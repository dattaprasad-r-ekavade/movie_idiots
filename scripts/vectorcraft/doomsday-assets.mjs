// Road to Doomsday vector art, drawn and exported by VectorCraft (headless `vectorcraft-cli run`).
//   node scripts/vectorcraft/doomsday-assets.mjs        → public/series/assets/*.png (+ .vectorcraft sources)
// Original vector art only: no studio logos. Text that changes per episode is set in Remotion.
import {execFileSync} from 'node:child_process';
import {mkdirSync, writeFileSync} from 'node:fs';
import path from 'node:path';

const VC = process.env.VECTORCRAFT_CLI || 'C:\\Program Files\\VectorCraft\\vectorcraft-cli.exe';
const OUT = path.resolve('public/series/assets');
const SRC = path.resolve('projects/series/assets-src');
mkdirSync(OUT, {recursive: true});
mkdirSync(SRC, {recursive: true});

const STEEL = [{offset: 0, color: '#e8edf2'}, {offset: 0.45, color: '#8c99a6'}, {offset: 0.55, color: '#5d6873'}, {offset: 1, color: '#c9d2da'}];
const GOLD = '#f2ba4b';
const DOOM_GREEN = '#2f7d3a';

const doc = (width, height) => ({command: 'file.new', params: {width, height, units: 'Pixels', backgroundContents: 'transparent'}});
const fill = (color) => ({command: 'paint.setFill', params: {color}});
const grad = (stops, angle = 90, kind = 'linear') => ({command: 'paint.setFill', params: {gradient: {kind, stops, angle}}});
const noStroke = {command: 'paint.setStroke', params: {none: true}};
const noFill = {command: 'paint.setFill', params: {none: true}};
const stroke = (color, width) => [{command: 'paint.setStroke', params: {color}}, {command: 'stroke.set', params: {weight: width}}];
const glow = (color, blur, opacity = 75) => ({command: 'effect.apply', params: {effect: 'stylize.outerGlow', params: {color, blur, opacity, mode: 'screen'}}});
const shadow = (blur = 12, y = 10) => ({command: 'effect.apply', params: {effect: 'stylize.dropShadow', params: {blur, x: 0, y, opacity: 70, color: '#000000'}}});
const rough = (size = 2, detail = 30) => ({command: 'effect.apply', params: {effect: 'distort.roughen', params: {size, detail, relative: false, points: 'corner', seed: 7}}});
const rect = (x, y, width, height, radius = 0) => ({command: 'shape.rectangle', params: {x, y, width, height, radius}});
const ellipse = (x, y, width, height) => ({command: 'shape.ellipse', params: {x, y, width, height}});
const pathD = (d) => ({command: 'path.create', params: {d, closed: true}});
const text = (x, y, t, size, color, font = 'Arial Black', justify = 'center') => ({command: 'text.create', params: {x, y, text: t, size, font, color, justify}});

function render(name, steps) {
  const file = path.join(SRC, `${name}.json`);
  writeFileSync(file, JSON.stringify(steps, null, 1));
  const out = execFileSync(VC, ['run', '--commands', file, '--export', path.join(OUT, `${name}.png`), '--scale', '2', '--export', path.join(SRC, `${name}.vectorcraft`)], {encoding: 'utf8'});
  const failed = out.split('\n').filter((l) => l.includes('"error"'));
  if (failed.length) throw new Error(`${name}: ${failed.join('\n').slice(0, 800)}`);
  console.log(`${name}.png`);
}

// Wordmark: steel letters over a road that runs to a vanishing point.
render('logo', [
  doc(1600, 640),
  pathD('M 600 640 L 788 455 L 812 455 L 1000 640 Z'), grad([{offset: 0, color: '#0e1116'}, {offset: 1, color: '#2a313b'}], 90), noStroke,
  ...[0, 1, 2, 3].map((i) => {
    const y = 625 - i * 45, w = 12 - i * 2, h = 30 - i * 6;
    return [rect(800 - w / 2, y - h, w, h, 2), fill(GOLD), noStroke];
  }).flat(),
  ellipse(785, 440, 30, 30), fill(DOOM_GREEN), noStroke, glow('#5cff7a', 40, 90),
  text(800, 250, 'ROAD TO', 96, '#c9d2da'), shadow(10, 6),
  text(800, 400, 'DOOMSDAY', 200, '#ffffff'), grad(STEEL, 90), shadow(16, 10), glow('#3cff6a', 18, 45),
]);

// Doom-style iron mask (generic, original drawing) in a green hood.
render('doom-mask', [
  doc(900, 1100),
  pathD('M 450 40 C 760 60 880 320 870 640 C 860 900 760 1060 450 1090 C 140 1060 40 900 30 640 C 20 320 140 60 450 40 Z'),
  grad([{offset: 0, color: '#1f5a28'}, {offset: 1, color: '#0b2410'}], 90), noStroke, shadow(30, 20),
  pathD('M 450 170 C 640 175 720 300 720 470 L 715 760 C 700 900 600 985 450 1000 C 300 985 200 900 185 760 L 180 470 C 180 300 260 175 450 170 Z'),
  grad(STEEL, 0), noStroke, glow('#000000', 30, 60),
  pathD('M 255 455 L 400 470 L 395 505 L 262 498 Z'), fill('#0a0c0f'), noStroke, glow('#4dff73', 22, 85),
  pathD('M 645 455 L 500 470 L 505 505 L 638 498 Z'), fill('#0a0c0f'), noStroke, glow('#4dff73', 22, 85),
  pathD('M 445 520 L 455 520 L 470 690 L 430 690 Z'), fill('#6d7883'), noStroke,
  ...[0, 1, 2, 3, 4].map((i) => [rect(345 + i * 44, 760, 26, 120, 6), fill('#14181d'), noStroke]).flat(),
  rect(330, 745, 240, 12, 4), fill('#aab4be'), noStroke,
  ...[[260, 300], [640, 300], [250, 860], [650, 860]].map(([x, y]) => [ellipse(x - 10, y - 10, 20, 20), fill('#c9d2da'), noStroke]).flat(),
]);

// Verdict stamps.
for (const [name, label, color] of [['stamp-essential', 'ESSENTIAL', '#e0413a'], ['stamp-optional', 'OPTIONAL', GOLD], ['stamp-skip', 'SKIP', '#8c99a6']]) {
  render(name, [
    doc(900, 900),
    ellipse(60, 60, 780, 780), noFill, ...stroke(color, 26), rough(1.2, 12),
    ellipse(110, 110, 680, 680), noFill, ...stroke(color, 8), rough(0.8, 12),
    rect(30, 370, 840, 170, 10), fill(color), noStroke, rough(1.2, 12),
    text(450, 495, label, label.length > 6 ? 118 : 150, '#111319'),
    text(450, 260, 'ROAD TO DOOMSDAY', 46, color),
    text(450, 690, 'VERDICT', 56, color),
  ]);
}

// Arc reactor (thread 1).
render('reactor', [
  doc(800, 800),
  ellipse(40, 40, 720, 720), grad([{offset: 0, color: '#3a4250'}, {offset: 1, color: '#12161c'}], 0, 'radial'), noStroke,
  ellipse(110, 110, 580, 580), fill('#0b0f14'), noStroke,
  ...Array.from({length: 10}, (_, i) => {
    const a = (i / 10) * Math.PI * 2, r1 = 210, r2 = 285, s = 0.2;
    const p = (r, d) => `${400 + r * Math.cos(a + d)} ${400 + r * Math.sin(a + d)}`;
    return [pathD(`M ${p(r1, -s * 0.8)} L ${p(r2, -s)} L ${p(r2, s)} L ${p(r1, s * 0.8)} Z`), fill('#bfe9ff'), noStroke, glow('#4fc3ff', 18, 80)];
  }).flat(),
  ellipse(250, 250, 300, 300), noFill, ...stroke('#9fdcff', 14), glow('#4fc3ff', 30, 90),
  ellipse(320, 320, 160, 160), grad([{offset: 0, color: '#ffffff'}, {offset: 1, color: '#7fd3ff'}], 0, 'radial'), noStroke, glow('#4fc3ff', 60, 100),
]);

// Ten rings around a centre (thread 2).
render('ten-rings', [
  doc(800, 800),
  ...Array.from({length: 10}, (_, i) => {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2, x = 400 + 255 * Math.cos(a), y = 400 + 255 * Math.sin(a);
    return [ellipse(x - 85, y - 85, 170, 170), noFill, ...stroke(i % 2 ? '#f2ba4b' : '#ffd77a', 22), glow('#ffb43c', 16, 70)];
  }).flat(),
  ellipse(300, 300, 200, 200), fill('#7a1010'), noStroke, glow('#ff3b3b', 30, 70),
]);

// Eye and "bigger universe" orbit (thread 3).
render('universe', [
  doc(800, 800),
  ...[0, 1, 2].map((i) => [ellipse(400 - (340 - i * 70), 400 - (130 + i * 40), (340 - i * 70) * 2, (130 + i * 40) * 2), noFill, ...stroke(['#4fc3ff', '#f2ba4b', '#5cff7a'][i], 8), glow(['#4fc3ff', '#f2ba4b', '#5cff7a'][i], 14, 70)]).flat(),
  ellipse(330, 330, 140, 140), fill('#e8edf2'), noStroke, glow('#ffffff', 40, 90),
  ...[[120, 300], [690, 470], [250, 560], [560, 230], [400, 690]].map(([x, y], i) => [ellipse(x - 18, y - 18, 36, 36), fill(['#e0413a', '#4fc3ff', '#5cff7a', '#f2ba4b', '#c9d2da'][i]), noStroke, glow('#ffffff', 10, 50)]).flat(),
]);

// Hex badge frame for the thread numbers (number set in Remotion).
render('badge', [
  doc(600, 600),
  {command: 'shape.polygon', params: {cx: 300, cy: 300, radius: 270, sides: 6, rotation: 30}}, grad([{offset: 0, color: '#2a313b'}, {offset: 1, color: '#0e1116'}], 90), ...stroke(GOLD, 14), shadow(20, 12),
  {command: 'shape.polygon', params: {cx: 300, cy: 300, radius: 228, sides: 6, rotation: 30}}, noFill, ...stroke('#5d6873', 4),
]);

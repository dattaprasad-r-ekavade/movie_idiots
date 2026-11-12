// Thumbnail comparison sheet: each candidate large (640x360) plus the sizes viewers actually see it at
// (320x180 suggested/search, 168x94 smallest feed tile), on YouTube's dark background, labelled A, B, C...
//   node scripts/photocraft/preview.mjs OUT.jpg a.jpg b.jpg [c.jpg ...]
// Judge every candidate at 168x94 first: if the subject and the words do not read there, it is not a 7.
import {execFileSync} from 'node:child_process';
import {mkdtempSync, copyFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';

const [out, ...inputs] = process.argv.slice(2);
if (!out || inputs.length === 0) {
  console.error('Usage: node scripts/photocraft/preview.mjs OUT.jpg a.jpg b.jpg ...');
  process.exit(1);
}
// drawtext needs a font path without a drive colon, so run ffmpeg from a temp dir holding a copy of Arial.
const dir = mkdtempSync(join(tmpdir(), 'thumbsheet-'));
copyFileSync('C:/Windows/Fonts/arialbd.ttf', join(dir, 'f.ttf'));
const args = ['-v', 'error', '-y'];
for (const f of inputs) args.push('-i', resolve(f));
const rows = inputs.map((_, i) => {
  const L = String.fromCharCode(65 + i);
  return `[${i}:v]split=3[b${i}][m${i}][s${i}];` +
    `[b${i}]scale=640:360[B${i}];[m${i}]scale=320:180[M${i}];[s${i}]scale=168:94[S${i}];` +
    `color=c=0x0f0f0f:s=1060x400[bg${i}];` +
    `[bg${i}][B${i}]overlay=20:20[t${i}];[t${i}][M${i}]overlay=680:20[u${i}];[u${i}][S${i}]overlay=680:226[v${i}];` +
    `[v${i}]drawtext=fontfile=f.ttf:text='${L}':x=1010:y=20:fontsize=40:fontcolor=white,` +
    `drawtext=fontfile=f.ttf:text='320x180':x=680:y=203:fontsize=14:fontcolor=0xaaaaaa,` +
    `drawtext=fontfile=f.ttf:text='168x94':x=680:y=326:fontsize=14:fontcolor=0xaaaaaa[r${i}]`;
});
const graph = rows.join(';') + ';' + inputs.map((_, i) => `[r${i}]`).join('') + (inputs.length > 1 ? `vstack=${inputs.length}[o]` : 'null[o]');
execFileSync('ffmpeg', [...args, '-filter_complex', graph, '-map', '[o]', '-frames:v', '1', resolve(out)], {cwd: dir, stdio: 'inherit'});
console.log(`Wrote ${out}`);

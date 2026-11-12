// FilmCraft finishing pass for a Road to Doomsday episode (1920x1080), driven through FilmCraft's MCP server.
//   node scripts/filmcraft/finish-episode.mjs SLUG
// Reads projects/series/SLUG/episode.mp4 and cues.json (written by `npm run series -- render SLUG`):
//   V1 + A1 the Remotion render · V2 the EffectCraft opener hit on the title card (projects/series/fx/opener.mov)
//   V3 a light full-length grade · V4 a warm light-leak flash on every chapter start
//   V5 camera shake when the mascot jumps in and on the Doom reveal
// Exports projects/series/SLUG/episode-filmcraft.mp4 (H.264, -14 LUFS) and saves SLUG.fcproj for hand edits.
import {existsSync, readFileSync} from 'node:fs';
import path from 'node:path';
import {connect} from './client.mjs';

const slug = process.argv[2];
if (!slug) throw new Error('Usage: finish-episode.mjs SLUG');
const out = path.resolve('projects/series', slug);
const video = path.join(out, 'episode.mp4');
const opener = path.resolve('projects/series/fx/opener.mov');
if (!existsSync(video)) throw new Error(`${video} not found; run npm run series -- render ${slug}`);
const cues = JSON.parse(readFileSync(path.join(out, 'cues.json'), 'utf8'));

const fc = await connect();
try {
  await fc.run('file.newProject', {name: `${slug} finish`});
  await fc.run('file.newSequence', {name: slug, width: 1920, height: 1080, fps: 30, video: 5, audio: 2});
  const imported = await fc.tool('media_import', {paths: [video, ...(existsSync(opener) ? [opener] : [])]});
  const [videoId, openerId] = imported.items;

  await fc.place({item: videoId, track: 'V1', audioTrack: 'A1', seconds: 0});

  // V3: keep the film clips natural; a touch of contrast, vignette and grain ties clips and cards together.
  const grade = await fc.adjustment(cues.total, 'V3', 0);
  await fc.fx(grade, 'lumetri', {contrast: 8, saturation: 104, vibrance: 6});
  await fc.fx(grade, 'vignette', {amount: -0.18, feather: 70});
  await fc.fx(grade, 'noise', {amount: 3});

  // V4: a short warm flash where each chapter starts (not on the cold open).
  for (const [i, c] of cues.chapters.entries()) {
    if (c.t < 1) continue;
    const leak = await fc.adjustment(0.5, 'V4', c.t - 0.15);
    await fc.fx(leak, 'light_leaks', {intensity: 26, seed: i + 5, speed: 2});
  }

  // V5: a hit of camera shake when the host jumps in and on the Doom reveal.
  for (const t of [...cues.mascot.map((m) => m + 0.2), ...cues.doom.map((d) => d + 0.5)]) {
    const shake = await fc.adjustment(0.45, 'V5', t);
    await fc.fx(shake, 'camera_shake', {amount: 22, frequency: 10});
  }

  // V2: the EffectCraft hit lands as the title card's logo springs in.
  if (openerId !== undefined && cues.title !== undefined) await fc.place({item: openerId, track: 'V2', seconds: cues.title + 0.1, audio: false});

  await fc.run('file.saveAs', {path: path.join(out, `${slug}.fcproj`)});
  const exportPath = path.join(out, 'episode-filmcraft.mp4');
  await fc.run('file.exportMedia', {path: exportPath, format: 'h264', width: 1920, height: 1080, fps: 30, crf: 17, loudnessLufs: -14, wait: true});
  console.log(`Wrote ${exportPath}`);
} finally {
  fc.close();
}

// Road to Doomsday long-form episodes (English). See docs/road-to-doomsday.md.
//   tsx scripts/series.ts clips SLUG                 cut the episode's film clips (6 s max) into public/series/SLUG/clips
//   tsx scripts/series.ts voice SLUG [--voice ID] [--lang en|hi|none]ElevenLabs English narration per beat + timing.json
//   tsx scripts/series.ts check SLUG                 beat table and edit statistics (footage share, long holds) from timing.json
//   tsx scripts/series.ts render SLUG [--draft] [--beats A-B]   Remotion render → projects/series/SLUG/episode.mp4
//                                                    --beats renders only those beats (numbers from `check`) to draft-beatsA-B.mp4
//   tsx scripts/series.ts sheet SLUG [--every 6]     contact sheets of the render for review
import {execFileSync, spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {renderMedia, selectComposition} from '@remotion/renderer';
import {cachedBundle, chromiumOptions, renderConcurrency} from '../src/bundle';
import {OWNER_VOICE, speakElevenLabs} from '../src/elevenlabs';
import {parseCsv as readCsv} from '../src/csv';
import {EPISODES} from '../src/series/episodes';
import {editReport, segments} from '../src/series/shots';
import {MAX_CLIP_SECONDS, seconds, type Timing} from '../src/series/types';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = path.join(ROOT, 'public');
const [command, slug, ...rest] = process.argv.slice(2);
const option = (name: string, fallback: string) => {
  const i = rest.indexOf(`--${name}`);
  return i >= 0 && rest[i + 1] ? rest[i + 1] : fallback;
};
const flag = (name: string) => rest.includes(`--${name}`);
const episode = () => EPISODES.find((e) => e.slug === slug) ?? (() => { throw new Error(`Unknown episode "${slug}". Known: ${EPISODES.map((e) => e.slug).join(', ')}`); })();
const assetDir = (...p: string[]) => path.join(PUBLIC, 'series', slug, ...p);
const outDir = (...p: string[]) => path.join(ROOT, 'projects', 'series', slug, ...p);
const probe = (file: string) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], {encoding: 'utf8'}).trim());

/** Default narrator: the owner's cloned English voice. */
const NARRATOR = OWNER_VOICE;
/** Silence after each narrated beat (longer before a new chapter) and around each film clip, in seconds. */
const BREATH = 0.18;
const CHAPTER_BREATH = 0.4;
/** Pauses inside a line longer than MAX_PAUSE are cut to KEEP_PAUSE; the tail is cut TAIL after the last word. */
const MAX_PAUSE = 0.5;
const KEEP_PAUSE = 0.3;
const TAIL = 0.15;
const CLIP_PAD = 0.25;

/** Index (among audio streams) of the English track, or 0 when no track is tagged English. */
const englishAudio = (file: string) => {
  const langs = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'a', '-show_entries', 'stream_tags=language', '-of', 'csv=p=0', file]).toString().trim().split(/\r?\n/);
  return Math.max(0, langs.findIndex((l) => /^(eng|en)$/i.test(l.trim())));
};

function clips() {
  const e = episode();
  mkdirSync(assetDir('clips'), {recursive: true});
  for (const [id, c] of Object.entries(e.clips)) {
    const length = seconds(c.to) - seconds(c.from);
    if (length <= 0 || length > MAX_CLIP_SECONDS) throw new Error(`${id}: ${length.toFixed(2)} s; clips must be 0-${MAX_CLIP_SECONDS} s`);
    const out = assetDir('clips', `${id}.mp4`);
    // Recut when the timecodes change (a sidecar records the range each file was cut from).
    const stamp = `${c.from}-${c.to}${c.broll ? ' broll' : ''}${c.source ? ` ${c.source}` : ''}${c.crop ? ` crop ${c.crop}` : ''}${c.gamma ? ` gamma ${c.gamma}` : ''}${c.flip ? ' flip' : ''}`;
    const sidecar = `${out}.range`;
    if (existsSync(out) && existsSync(sidecar) && readFileSync(sidecar, 'utf8') === stamp) continue;
    const src = c.source ?? e.source;
    // Dual-audio copies (Hindi default + English) must cut with the English track; take the first video stream only.
    const audio = c.broll ? ['-an'] : ['-map', `0:a:${englishAudio(src)}`, '-c:a', 'aac', '-b:a', '192k', '-ac', '2'];
    execFileSync('ffmpeg', ['-v', 'error', '-ss', c.from, '-i', src, '-t', length.toFixed(3), '-map', '0:v:0', ...(c.crop || c.gamma || c.flip ? ['-vf', [c.crop && `crop=${c.crop}`, c.gamma && `eq=gamma=${c.gamma}:saturation=1.06`, c.flip && 'hflip'].filter(Boolean).join(',')] : []), '-c:v', 'libx264', '-crf', '16', '-preset', 'medium', '-pix_fmt', 'yuv420p', ...audio, '-movflags', '+faststart', '-y', out]);
    writeFileSync(sidecar, stamp);
    console.log(`${id}.mp4  ${length.toFixed(2)} s${c.broll ? ' (muted b-roll)' : ''}`);
  }
  // A clip that starts or ends a few frames across a shot change shows a flash of the neighbouring shot.
  for (const [id, c] of Object.entries(e.clips)) {
    const length = seconds(c.to) - seconds(c.from);
    for (const t of shotChanges(assetDir('clips', `${id}.mp4`))) {
      if (t < EDGE) console.warn(`WARN ${id}: shot change ${t.toFixed(2)} s after the start; move \`from\` ${t.toFixed(2)} s later (or earlier, to take the whole shot)`);
      else if (length - t < EDGE) console.warn(`WARN ${id}: shot change ${(length - t).toFixed(2)} s before the end; move \`to\` ${(length - t).toFixed(2)} s earlier`);
    }
  }
}

/** A shot change this close to either end of a clip reads as a flash frame, not as a cut. */
const EDGE = 0.6;

/** Times (seconds into the file) of hard cuts inside a clip, from ffmpeg's scene score. */
function shotChanges(file: string): number[] {
  const log = spawnSync('ffmpeg', ['-hide_banner', '-i', file, '-vf', "select='gt(scene,0.3)',showinfo", '-an', '-f', 'null', '-'], {encoding: 'utf8'}).stderr ?? '';
  return [...log.matchAll(/pts_time:([\d.]+)/g)].map((m) => Number(m[1]));
}

/** Copies an earlier take of the same line (any file name, e.g. the old beat-number names) to `file`. */
function reuseVoice(dir: string, text: string, take: string, file: string) {
  for (const name of readdirSync(dir).filter((n) => n.endsWith('.json'))) {
    const cue = JSON.parse(readFileSync(path.join(dir, name), 'utf8'));
    const mp3 = path.join(dir, name.replace(/\.json$/, '.mp3'));
    if (cue.text === text && (cue.take ?? `${cue.voice}|en`) === take && existsSync(mp3)) {
      copyFileSync(mp3, file);
      writeFileSync(file.replace(/\.mp3$/, '.json'), JSON.stringify(cue));
      return;
    }
  }
}

type Cue = {start: number; end: number; text: string};

/**
 * The paid take stays untouched in voice/ (it is the cache). This writes voice/tight/KEY.mp3 with long pauses cut
 * to KEEP_PAUSE and the trailing silence removed, and returns that file, its shifted cues and its length.
 */
function tighten(file: string, words: Cue[]): {file: string; words: Cue[]; duration: number} {
  const length = probe(file);
  if (!words?.length) return {file, words, duration: length};
  const end = Math.min(length, words[words.length - 1].end + TAIL);
  const gaps = words.slice(1).map((w, i) => [words[i].end, w.start]).filter(([a, b]) => b - a > MAX_PAUSE);
  const pad = KEEP_PAUSE / 2;
  const keep: [number, number][] = [];
  let from = 0;
  for (const [a, b] of gaps) { keep.push([from, a + pad]); from = b - pad; }
  keep.push([from, end]);
  const out = path.join(path.dirname(file), 'tight', path.basename(file));
  mkdirSync(path.dirname(out), {recursive: true});
  const stamp = `${out}.range`;
  const plan = JSON.stringify(keep);
  if (!existsSync(out) || !existsSync(stamp) || readFileSync(stamp, 'utf8') !== plan) {
    const parts = keep.map(([a, b], i) => `[0:a]atrim=start=${a.toFixed(3)}:end=${b.toFixed(3)},asetpts=PTS-STARTPTS[p${i}]`);
    const graph = `${parts.join(';')};${keep.map((_, i) => `[p${i}]`).join('')}concat=n=${keep.length}:v=0:a=1[out]`;
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', file, '-filter_complex', graph, '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', out]);
    writeFileSync(stamp, plan);
  }
  const duration = probe(out);
  const shift = (t: number) => t - gaps.filter(([, b]) => t >= b).reduce((n, [a, b]) => n + (b - a - KEEP_PAUSE), 0);
  return {file: out, words: words.map((w) => ({...w, start: shift(w.start), end: Math.min(shift(w.end), duration)})), duration};
}

async function voice() {
  const e = episode();
  process.env.ELEVENLABS_VOICE_ID = option('voice', NARRATOR);
  // --lang en (default) | hi (Indian-accented English from the clone) | none (no language code: the clone's own accent).
  const lang = option('lang', 'en');
  process.env.ELEVENLABS_LANGUAGE = lang === 'none' ? '' : lang;
  const settings = lang === 'none' ? {stability: 0.6, similarity_boost: 0.95, style: 0.1} : lang === 'hi' ? {stability: 0.5, similarity_boost: 0.85, style: 0.15} : {stability: 0.5, similarity_boost: 0.8, style: 0.15};
  const take = `${process.env.ELEVENLABS_VOICE_ID}|${lang}`;
  mkdirSync(assetDir('voice'), {recursive: true});
  const said = e.beats.map((b) => ('say' in b ? b.say : ''));
  const timing: Timing = {beats: [], total: 0};
  let t = 0;
  for (const [i, b] of e.beats.entries()) {
    if ('hold' in b) {
      timing.beats.push({start: t, duration: b.hold});
      t += b.hold;
      continue;
    }
    if ('clip' in b) {
      const c = e.clips[b.clip];
      const duration = seconds(c.to) - seconds(c.from) + CLIP_PAD * 2;
      timing.beats.push({start: t, duration});
      t += duration;
      continue;
    }
    // Voice files are keyed by the line and the take, so inserting or moving beats never re-voices (paid) lines.
    const key = createHash('sha1').update(`${take}\n${b.say}`).digest('hex').slice(0, 12);
    const file = assetDir('voice', `${key}.mp3`);
    const cueFile = file.replace(/\.mp3$/, '.json');
    if (!existsSync(cueFile)) reuseVoice(assetDir('voice'), b.say, take, file);
    const cached = existsSync(cueFile) && JSON.parse(readFileSync(cueFile, 'utf8'));
    let words = cached && cached.text === b.say && (cached.take ?? `${cached.voice}|en`) === take ? cached.words : undefined;
    if (!words) {
      words = await speakElevenLabs({text: b.say, output: file, previousText: said.slice(0, i).filter(Boolean).slice(-1)[0], nextText: said.slice(i + 1).find(Boolean), voiceSettings: settings});
      writeFileSync(cueFile, JSON.stringify({text: b.say, voice: process.env.ELEVENLABS_VOICE_ID, take, words}));
      console.log(`voiced beat ${i}`);
    }
    const tight = tighten(file, words);
    const next = e.beats[i + 1];
    const duration = tight.duration + (next?.chapter ? CHAPTER_BREATH : BREATH);
    timing.beats.push({start: t, duration, voice: path.relative(PUBLIC, tight.file).replace(/\\/g, '/'), words: tight.words});
    t += duration;
  }
  timing.total = t;
  writeFileSync(assetDir('timing.json'), JSON.stringify(timing, null, 1));
  console.log(`Timing: ${Math.floor(t / 60)} min ${Math.round(t % 60)} s`);
}

/** Times the FilmCraft finish needs (title hit, chapter starts, card slams) and YouTube chapter marks. */
function writeCues(timing: Timing) {
  const e = episode();
  const at = (pred: (b: (typeof e.beats)[number]) => boolean) => e.beats.flatMap((b, i) => (pred(b) ? [timing.beats[i].start] : []));
  const hasCard = (card: string) => (b: (typeof e.beats)[number]) => 'shots' in b && b.shots.some((s) => 'card' in s && s.card === card);
  const chapters = e.beats.flatMap((b, i) => (b.chapter ? [{name: b.chapter, t: timing.beats[i].start}] : []));
  const hasMascot = (b: (typeof e.beats)[number]) => 'shots' in b && b.shots.some((s) => 'mascot' in s);
  const cues = {total: timing.total, title: at(hasCard('title'))[0], doom: at(hasCard('doom')), mascot: at(hasMascot), chapters};
  writeFileSync(outDir('cues.json'), JSON.stringify(cues, null, 1));
  writeFileSync(outDir('chapters.txt'), chapters.map((c, i) => `${mmss(i ? c.t : 0)} ${c.name}`).join('\n') + '\n');
}

async function serve() {
  // Reused while src/ is unchanged; public/ is linked into it, not copied (src/bundle.ts).
  return cachedBundle('series', path.join(ROOT, 'src/series/index.tsx'));
}

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/** check SLUG: the beat table (numbers for `render --beats`) and how much of the runtime is footage, stills and cards. */
function check() {
  const e = episode();
  const timing = JSON.parse(readFileSync(assetDir('timing.json'), 'utf8')) as Timing;
  const all = segments(e, timing);
  for (const [i, beat] of e.beats.entries()) {
    const b = timing.beats[i];
    if (!b) continue;
    const shots = all.filter((s) => s.beat === i).map((s) => `${s.picture}:${s.what} ${s.duration.toFixed(1)}s`).join(' | ');
    console.log(`${String(i).padStart(3)}  ${mmss(b.start).padStart(5)}  ${b.duration.toFixed(1).padStart(5)} s  ${beat.chapter ? `[${beat.chapter}] ` : ''}${shots}`);
  }
  const r = editReport(e, timing);
  const pct = (n: number) => `${((100 * n) / r.total).toFixed(0)}%`;
  console.log(`\n${e.film}: ${mmss(r.total)} before the end page, ${all.length} pictures, ${r.averageShot.toFixed(1)} s each on average`);
  console.log(`  film clips ${pct(r.seconds.clip)} · b-roll ${pct(r.seconds.broll)} · stills ${pct(r.seconds.image)} · cards ${pct(r.seconds.card)} · host ${pct(r.seconds.mascot)}`);
  console.log(`  first narration at ${mmss(r.firstNarrationAt ?? 0)}, title card at ${r.titleAt === undefined ? 'none' : mmss(r.titleAt)}`);
  for (const w of r.warnings) console.log(`WARN ${w}`);
  if (!r.warnings.length) console.log('Edit check: clean');
}

async function render() {
  const draft = flag('draft');
  const timing = JSON.parse(readFileSync(assetDir('timing.json'), 'utf8')) as Timing;
  const serveUrl = await serve();
  timing.music = existsSync(assetDir('music.wav'));
  const inputProps = {slug, timing};
  const composition = await selectComposition({serveUrl, id: 'episode', inputProps, logLevel: 'error'});
  mkdirSync(outDir(), {recursive: true});
  // --beats A-B: render only those beats, for a quick look at a change. The full episode file is not touched.
  const beats = option('beats', '');
  let frameRange: [number, number] | undefined;
  if (beats) {
    const [a, b = a] = beats.split('-').map(Number);
    if (!timing.beats[a] || !timing.beats[b] || b < a) throw new Error(`--beats ${beats}: use beat numbers 0-${timing.beats.length - 1} from \`series check ${slug}\``);
    const frame = (s: number) => Math.round(s * composition.fps);
    frameRange = [frame(timing.beats[a].start), Math.min(composition.durationInFrames, frame(timing.beats[b].start + timing.beats[b].duration)) - 1];
  }
  // Cues depend only on timing.json, so partial renders (the parts of a long episode) write them too.
  writeCues(timing);
  const output = outDir(beats ? `draft-beats${beats}.mp4` : draft ? 'draft.mp4' : 'episode.mp4');
  // The intermediate file goes to the temp folder, so the project drive needs room only for the result.
  const raw = path.join(tmpdir(), `${slug}-${path.basename(output, '.mp4')}.raw.mp4`);
  let last = -1;
  const started = Date.now();
  await renderMedia({serveUrl, composition, inputProps, codec: 'h264', audioCodec: 'aac', crf: draft ? 26 : 17, scale: draft ? 0.5 : 1, concurrency: renderConcurrency(), chromiumOptions: chromiumOptions(), frameRange, outputLocation: raw, overwrite: true, logLevel: 'error',
    onProgress: ({progress}) => { const p = Math.floor(progress * 10); if (p !== last) { last = p; process.stdout.write(`${p * 10}% `); } }});
  // Remotion writes full-range (yuvj420p, untagged) H.264. Convert to limited-range BT.709 yuv420p, as the Shorts do,
  // so FilmCraft and YouTube do not have to guess the range (crushed blacks or washed-out greys).
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', raw, '-vf', 'scale=in_range=auto:out_range=tv:out_color_matrix=bt709,format=yuv420p', '-c:v', 'libx264', '-crf', draft ? '24' : '16', '-preset', 'medium',
    '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'copy', '-movflags', '+faststart', output]);
  rmSync(raw);
  console.log(`\nWrote ${output} (${probe(output).toFixed(1)} s) in ${mmss((Date.now() - started) / 1000)}`);
}

function sheet() {
  const every = Number(option('every', '6'));
  const file = existsSync(outDir('episode.mp4')) && !flag('draft') ? outDir('episode.mp4') : outDir('draft.mp4');
  execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-vf', `fps=1/${every},scale=480:-1,tile=5x6`, '-fps_mode', 'vfr', '-y', outDir('sheet-%02d.jpg')]);
  console.log(`Sheets of ${path.basename(file)} every ${every} s → ${outDir('sheet-*.jpg')}`);
}

// ---- YouTube text: package SLUG → projects/series/SLUG/youtube.txt ----

const SITE_NAMES: Record<string, string> = {
  'en.wikipedia.org': 'Wikipedia', 'cmu.edu': 'Carnegie Mellon University', 'screencrush.com': 'ScreenCrush', 'boxofficemojo.com': 'Box Office Mojo',
  'editorial.rottentomatoes.com': 'Rotten Tomatoes', 'moviefone.com': 'Moviefone', 'time.com': 'TIME', 'etonline.com': 'Entertainment Tonight',
  'slashfilm.com': '/Film', 'faroutmagazine.co.uk': 'Far Out Magazine', 'mentalfloss.com': 'Mental Floss', 'syfy.com': 'SYFY Wire',
  'screenrant.com': 'Screen Rant', 'looper.com': 'Looper', 'deadline.com': 'Deadline', 'variety.com': 'Variety', 'hollywoodreporter.com': 'The Hollywood Reporter',
};
/** Episode music (owner choice): "Sandhya" from the music-maker library and the sample libraries it plays. */
const MUSIC_CREDIT = '"Sandhya", original music made for Movie Idiots. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0). Orchestral samples: VSCO 2 Community Edition by Versilian Studios and Simon Dalzell. Additional samples: Versilian Community Sample Library (VCSL) by Versilian Studios.';

function pack() {
  const e = episode();
  if (!e.youtube) throw new Error(`${slug} has no youtube text in its episode file`);
  const used = new Set<string>(['poster-theatrical']);
  JSON.stringify(e.beats, (k, v) => {
    if ((k === 'image' || k === 'screen') && typeof v === 'string') used.add(v);
    if (k === 'card' && v === 'doom') used.add('doom-teaser-poster');
    if (k === 'poster' && typeof v === 'string') used.add(v);
    return v;
  });
  type Row = {file: string; label: string; source: string; credit: string; rights: string};
  const ledger: Row[] = JSON.parse(readFileSync(assetDir('images', 'images.json'), 'utf8'));
  const rows = ledger.filter((x) => used.has(x.file.replace(/\.jpe?g$/, '')));
  const missing = [...used].filter((u) => !rows.some((x) => x.file.replace(/\.jpe?g$/, '') === u));
  if (missing.length) throw new Error(`Not in the image ledger: ${missing.join(', ')}`);
  const free = rows.filter((x) => !/^Copyrighted/.test(x.rights));
  const owned = rows.filter((x) => /^Copyrighted/.test(x.rights));
  const site = (u: string) => {
    const url = new URL(u);
    const host = url.hostname.replace(/^www\./, '');
    const page = host === 'en.wikipedia.org' ? ` (${decodeURIComponent(url.pathname.split('/').pop()!).replace(/_/g, ' ')})` : '';
    return `${SITE_NAMES[host] ?? host}${page}: ${u}`;
  };
  const text = `TITLE
${e.title}

DESCRIPTION
${e.youtube.description}

${seriesLines(e).en.join('\n')}

${e.youtube.hashtags.map((h) => `#${h}`).join(' ')}

CHAPTERS
${readFileSync(outDir('chapters.txt'), 'utf8').trim()}

SOURCES
${(e.sources ?? []).map((s) => site(s.url)).join('\n')}

IMAGE CREDITS
Creative Commons and public domain:
${free.map((x) => `- ${x.label}. ${x.credit}, ${x.rights.split(' (')[0]}. ${x.source}`).join('\n')}

Posters and stills: ${[...new Set(owned.map((x) => x.credit))].join('; ')}. ${owned.length} images, used for commentary and review.

${e.footageCredit ? `FOOTAGE CREDITS
${e.footageCredit}

` : ''}FAIR USE
This video is commentary and criticism. Short film clips (6 seconds or less each), posters and stills are used to discuss and review the film. ${e.film} and all related characters belong to ${e.standalone?.owner ?? 'Marvel Studios'}. Movie Idiots is not affiliated with ${e.standalone?.notAffiliated ?? 'Marvel, Disney, Paramount or Universal'}.

MUSIC
${e.musicCredit ?? MUSIC_CREDIT}

TAGS
${e.youtube.tags.join(', ')}
`.replace(/ \(flickr\.com\/photos\/[^)]*\)/g, '');
  writeFileSync(outDir('youtube.txt'), text);
  console.log(`Wrote ${path.relative(ROOT, outDir('youtube.txt'))}: ${rows.length} images (${free.length} free, ${owned.length} copyrighted), ${(e.sources ?? []).length} sources`);
}

// ---- YouTube upload (src/youtube.ts). Dry run unless --confirm. ----

/** youtube.txt sections (TITLE, DESCRIPTION, CHAPTERS, ..., TAGS) → upload text. */
function uploadText() {
  const text = readFileSync(outDir('youtube.txt'), 'utf8').replace(/\r/g, '');
  const parts = text.split(/^([A-Z][A-Z /]+)\n/m).slice(1);
  const sec: Record<string, string> = {};
  for (let i = 0; i < parts.length; i += 2) sec[parts[i].trim()] = parts[i + 1].trim();
  const title = sec.TITLE;
  const tags = sec.TAGS.split(',').map((t) => t.trim()).filter(Boolean);
  const titleCase = (h: string) => h.charAt(0) + h.slice(1).toLowerCase();
  let description = Object.entries(sec)
    .filter(([k]) => k !== 'TITLE' && k !== 'TAGS')
    .map(([k, v]) => (k === 'DESCRIPTION' ? v : `${titleCase(k)}\n${v}`))
    .join('\n\n');
  // The channel cannot post links until it has YouTube's advanced features (see scripts/short.ts).
  if (process.env.YOUTUBE_DESCRIPTION_LINKS !== '1') description = description.replace(/\s*(?:[:—–-]\s*)?\(?(?:https?:\/\/|www\.)\S+\)?/g, '').replace(/\n{3,}/g, '\n\n');
  if (!title || title.length > 100) throw new Error(`Title must be 1-100 characters (${title?.length})`);
  if (tags.join(', ').length > 500) throw new Error('Tags exceed 500 characters');
  if (Buffer.byteLength(description) > 5000) throw new Error(`Description is ${Buffer.byteLength(description)} bytes; YouTube allows 5000`);
  if (/[<>]/.test(title + description)) throw new Error('YouTube rejects "<" and ">"');
  return {title, description, tags};
}

const SERIES_LINE = 'Road to Doomsday: one Marvel movie at a time, from the very beginning.';
const SERIES_LINE_HI = 'Road to Doomsday: शुरुआत से, एक-एक करके हर Marvel film.';

/** Description lines after the opening paragraph: the series line and next film, or a standalone episode's own line. */
function seriesLines(e: ReturnType<typeof episode>) {
  if (e.standalone) return {en: [e.standalone.line], hi: [e.standalone.lineHi]};
  return {en: [SERIES_LINE, `Next on the road: ${e.next}.`], hi: [SERIES_LINE_HI, `अगली film: ${e.next}.`]};
}

/** Hindi title/description from episode.youtube.hi: swaps the opening paragraph and series lines, keeps chapters, sources and credits. */
function hindiText(t: {title: string; description: string}) {
  const e = episode();
  const hi = e.youtube?.hi;
  if (!hi) return undefined;
  const swaps: [string, string][] = [
    [e.youtube!.description, hi.description],
    ...seriesLines(e).en.map((l, i): [string, string] => [l, seriesLines(e).hi[i]]),
  ];
  let description = t.description;
  for (const [a, b] of swaps) {
    if (!description.includes(a)) throw new Error(`youtube.txt does not contain "${a.slice(0, 60)}..."; run series package first`);
    description = description.replace(a, b);
  }
  if (!hi.title || hi.title.length > 100) throw new Error(`Hindi title must be 1-100 characters (${hi.title.length})`);
  if (Buffer.byteLength(description) > 5000) throw new Error(`Hindi description is ${Buffer.byteLength(description)} bytes; YouTube allows 5000`);
  if (/[<>]/.test(hi.title + description)) throw new Error('YouTube rejects "<" and ">"');
  return {title: hi.title, description};
}

/** Latest live upload of this episode, from uploads.csv. */
function videoId() {
  const rows = readCsv(readFileSync(path.join(ROOT, 'docs', 'uploads.csv'), 'utf8'));
  const col = Object.fromEntries(rows[0].map((h, i) => [h, i]));
  const live = rows.slice(1).filter((r) => r[col.slug] === slug && r[col.video_id] && !/DELETED/i.test(r[col.notes] ?? ''));
  const id = live.at(-1)?.[col.video_id];
  if (!id) throw new Error(`No upload of ${slug} in docs/uploads.csv`);
  return id;
}

/** localize SLUG [--confirm]: add the Hindi title/description (episode.youtube.hi) to the episode's uploaded video. */
async function localize() {
  const hi = hindiText(uploadText());
  if (!hi) throw new Error(`${slug} has no youtube.hi text`);
  const id = videoId();
  console.log(`${slug}: https://youtu.be/${id}\n  hi title: ${hi.title} (${hi.title.length} chars)\n  hi description: ${Buffer.byteLength(hi.description)} bytes`);
  if (!flag('confirm')) return console.log(`Dry run: nothing is sent. Add --confirm to send it.\n\n${hi.description.split('\n\n').slice(0, 3).join('\n\n')}`);
  const {localize: send} = await import('../src/youtube');
  const r = await send(id, 'hi', hi);
  console.log(`  Hindi translation set (default ${r.defaultLanguage}: ${r.title})`);
}

/** upload SLUG --at "YYYY-MM-DD HH:mm" (India time) [--confirm]: private upload that goes public at that time. */
async function upload() {
  const {channel, setThumbnail, upload: send} = await import('../src/youtube');
  const {parseCsv, stringifyCsv} = await import('../src/csv');
  const at = option('at', '');
  const m = at.match(/^(\d{4}-\d{2}-\d{2})[ T](\d{1,2}):(\d{2})$/);
  if (!m) throw new Error('Pass --at "YYYY-MM-DD HH:mm" (India time)');
  const when = new Date(`${m[1]}T${m[2].padStart(2, '0')}:${m[3]}:00+05:30`);
  const lead = Number(option('min-lead', '60'));
  if (when.getTime() < Date.now() + lead * 60 * 1000) throw new Error(`Schedule at least ${lead} min ahead (--min-lead N to change)`);
  const file = outDir(option('file', 'episode-filmcraft.mp4'));
  const thumb = outDir('thumbnail.jpg');
  const t = uploadText();
  const hi = hindiText(t);
  const ist = when.toLocaleString('en-IN', {timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short'});
  console.log(`${slug}\n  file: ${path.relative(ROOT, file)} (${Math.round(probe(file))} s)\n  title: ${t.title}\n  publish: ${ist} IST\n  description: ${Buffer.byteLength(t.description)} bytes\n  tags: ${t.tags.length}\n  thumbnail: ${existsSync(thumb) ? path.relative(ROOT, thumb) : 'none'}\n  hindi: ${hi ? hi.title : 'none'}`);
  if (!flag('confirm')) return console.log('Dry run: nothing is sent. Add --confirm to upload.');
  console.log(`Channel: ${(await channel()).title}`);
  const res = await send({file, title: t.title, description: t.description, tags: t.tags, publishAt: when, language: 'en', categoryId: '1', ...(hi ? {localizations: {hi}} : {})});
  console.log(`  uploaded: https://youtu.be/${res.id} (${res.status?.privacyStatus}, goes public ${ist} IST)`);
  if (existsSync(thumb)) {
    try {
      await setThumbnail(res.id, thumb);
      console.log('  thumbnail set');
    } catch (err) {
      console.log(`  thumbnail NOT set (${(err as Error).message}); add it in YouTube Studio`);
    }
  }
  const csv = path.join(ROOT, 'docs', 'uploads.csv');
  const rows = parseCsv(readFileSync(csv, 'utf8'));
  const col = Object.fromEntries(rows[0].map((h, i) => [h, i]));
  const row = rows[0].map(() => '');
  const set = (k: string, v: string) => k in col && (row[col[k]] = v);
  set('uploaded', m[1]);
  set('slug', slug);
  set('title', t.title);
  set('length_s', String(Math.round(probe(file))));
  set('format', 'series');
  set('video_id', res.id);
  set('notes', `${episode().standalone ? 'Standalone long-form' : 'Road to Doomsday long-form'}; uploaded via API ${new Date().toISOString().slice(0, 10)}, scheduled ${ist} IST`);
  rows.push(row);
  writeFileSync(csv, stringifyCsv(rows));
}

/** thumbnail SLUG [--file F] [--confirm]: replace the thumbnail of the episode's latest upload (video id from uploads.csv). */
async function thumbnail() {
  const id = videoId();
  const file = path.resolve(option('file', outDir('thumbnail.jpg')));
  console.log(`${slug}: set https://youtu.be/${id} thumbnail to ${path.relative(ROOT, file)}`);
  if (!flag('confirm')) return console.log('Dry run: nothing is sent. Add --confirm to replace it.');
  const {setThumbnail} = await import('../src/youtube');
  await setThumbnail(id, file);
  console.log('  thumbnail set');
}

const commands: Record<string, () => unknown> = {clips, voice, check, render, sheet, package: pack, upload, thumbnail, localize};
if (!commands[command] || !slug) {
  console.error('Usage: series.ts clips|voice|check|render|sheet|package|upload|thumbnail|localize SLUG [--voice ID] [--lang en|hi|none] [--draft] [--beats A-B] [--every s] [--at "YYYY-MM-DD HH:mm" --confirm] [--file F]');
  process.exit(1);
}
Promise.resolve(commands[command]()).catch((err) => { console.error(err instanceof Error ? err.message : err); process.exit(1); });

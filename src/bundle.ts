// Cached Remotion bundles.
//
// `bundle()` rebuilds the webpack bundle and copies all of public/ (about 2 GB of stills, clips and
// voice) into a new temp folder on every command. Here the bundle is built once per state of src/
// into .cache/remotion/NAME-HASH and reused, and public/ is linked into it (a junction on Windows,
// a symlink elsewhere) instead of copied. New or changed files in public/ are seen at once.
import {createHash} from 'node:crypto';
import {existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, symlinkSync, unlinkSync, utimesSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import {bundle} from '@remotion/bundler';
import {PUBLIC, ROOT} from './paths';

const CACHE = path.join(ROOT, '.cache', 'remotion');
/** Bundles not used for this long are deleted. A render that started earlier may still read an older one. */
const KEEP_MS = 24 * 60 * 60 * 1000;

function sourceFiles(dir: string, out: string[] = []): string[] {
  for (const e of readdirSync(dir, {withFileTypes: true})) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) sourceFiles(p, out);
    else out.push(p);
  }
  return out;
}

/** Everything the bundle is built from: the files in src/ and the installed package versions. */
export function sourceHash(): string {
  const hash = createHash('sha1');
  const src = path.join(ROOT, 'src');
  for (const file of sourceFiles(src).sort()) hash.update(path.relative(src, file)).update('\0').update(readFileSync(file)).update('\0');
  hash.update(readFileSync(path.join(ROOT, 'package-lock.json')));
  return hash.digest('hex').slice(0, 12);
}

/** Deletes one cached bundle. The public/ link is removed first, as a link, so its target is never touched. */
function removeBundle(dir: string) {
  const link = path.join(dir, 'public');
  const st = lstatSync(link, {throwIfNoEntry: false});
  if (st) {
    if (!st.isSymbolicLink()) throw new Error(`${link} is a real folder, not a link to public/; delete ${dir} by hand`);
    unlinkSync(link);
  }
  rmSync(dir, {recursive: true, force: true});
}

function linkPublic(dir: string) {
  const link = path.join(dir, 'public');
  const st = lstatSync(link, {throwIfNoEntry: false});
  if (st?.isSymbolicLink()) return;
  if (st) throw new Error(`${link} exists and is not a link to public/`);
  symlinkSync(PUBLIC, link, 'junction');
}

/**
 * Serve URL (a folder) for a Remotion entry point. `name` keeps the Shorts and series bundles apart.
 * Set REMOTION_BUNDLE_CACHE=0 to build a new bundle every time.
 */
export async function cachedBundle(name: string, entryPoint: string): Promise<string> {
  const dir = path.join(CACHE, `${name}-${sourceHash()}`);
  const marker = path.join(dir, '.complete');
  if (process.env.REMOTION_BUNDLE_CACHE === '0' && existsSync(dir)) removeBundle(dir);
  if (!existsSync(marker)) {
    if (existsSync(dir)) removeBundle(dir); // an interrupted build
    mkdirSync(dir, {recursive: true});
    // A publicDir that does not exist: bundle() then copies nothing.
    await bundle({entryPoint, outDir: dir, publicDir: path.join(CACHE, 'no-public'), onProgress: () => {}});
    linkPublic(dir);
    writeFileSync(marker, '');
  }
  linkPublic(dir);
  const now = new Date();
  utimesSync(marker, now, now);
  for (const other of readdirSync(CACHE)) {
    const old = path.join(CACHE, other);
    if (old === dir || !other.startsWith(`${name}-`)) continue;
    const used = statSync(path.join(old, '.complete'), {throwIfNoEntry: false})?.mtimeMs ?? statSync(old).mtimeMs;
    if (now.getTime() - used > KEEP_MS) removeBundle(old);
  }
  return dir;
}

// Render settings, measured 11 Nov 2026 on the production machine (i7-13650HX, RTX 4060), frames per second:
//                        software, 4 tabs   software, 12 tabs   GPU (angle), 8 tabs
//   Short (1080x1920)          8.8                 9.8                 14.5
//   episode, theatre           5.7                 5.3                 14.8
//   episode, stills           14.6                16.3                 27.4
// Chrome's software rasteriser is the limit, so more tabs alone give almost nothing. With the GPU,
// 4 / 6 / 8 / 12 tabs gave 11.9 / 13.3 / 14.8 / 14.9 fps. GPU frames match software frames to the
// eye (SSIM 0.99); software frames are bit-identical between runs, GPU frames are not guaranteed to be.

/** True when Chrome draws with the GPU. Default on Windows; RENDER_GL=software turns it off, RENDER_GL=angle forces it. */
export function gpuRender(): boolean {
  const env = process.env.RENDER_GL?.toLowerCase();
  if (env) return env === 'angle';
  return process.platform === 'win32';
}

/** Pass as `chromiumOptions` to renderMedia / renderFrames / renderStill. */
export function chromiumOptions(): {gl?: 'angle'} {
  return gpuRender() ? {gl: 'angle'} : {};
}

/**
 * Chrome tabs that render frames in parallel. RENDER_CONCURRENCY overrides the default
 * (a number, or a percentage of the logical cores like "50%").
 */
export function renderConcurrency(): number | string {
  const env = process.env.RENDER_CONCURRENCY;
  if (env) return /%$/.test(env) ? env : Number(env);
  return gpuRender() ? 8 : 4;
}

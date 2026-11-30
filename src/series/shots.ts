// Shot timing inside a narrated beat, and edit statistics for an episode. No React or Remotion
// imports: Episode.tsx (the picture) and scripts/series.ts (`series check`) both use it.
import {seconds as timecode, type Episode, type Shot, type Timing} from './types';

export const FPS = 30;
export type Words = NonNullable<Timing['beats'][number]['words']>;
const f = (s: number) => Math.round(s * FPS);

export const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9$]/g, '');

/**
 * Start frame of each shot. A shot with `at` starts on the first narration word that begins with it (after the
 * previous shot); the other shots split the words between their anchored neighbours evenly.
 */
export function shotStarts(shots: Shot[], frames: number, words?: Words): number[] {
  if (!words?.length) return shots.map((_, i) => Math.round((i * frames) / shots.length));
  const idx: (number | undefined)[] = shots.map(() => undefined);
  idx[0] = 0;
  let after = 0;
  shots.forEach((s, i) => {
    if (i === 0 || !s.at) return;
    const want = norm(s.at);
    const hit = words.findIndex((w, k) => k > after && norm(w.text).startsWith(want));
    if (hit < 0) throw new Error(`Shot anchor "${s.at}" not found in narration`);
    idx[i] = after = hit;
  });
  // Fill unanchored shots by word count between anchors (the last segment ends after the final word).
  for (let i = 1; i < shots.length; i++) {
    if (idx[i] !== undefined) continue;
    let j = i;
    while (j < shots.length && idx[j] === undefined) j++;
    const lo = idx[i - 1]!, hi = j < shots.length ? idx[j]! : words.length;
    for (let k = i; k < j; k++) idx[k] = Math.round(lo + ((k - i + 1) * (hi - lo)) / (j - i + 1));
    i = j - 1;
  }
  return idx.map((k, i) => (i === 0 ? 0 : Math.min(frames - 1, f(words[k!].start) - 3)));
}

// ---------- edit statistics (`series check`) ----------

/** What fills the frame: a film clip with its own sound, muted film b-roll on the theatre screen, full-frame looping footage (evidence look), a still, the host, or a card. */
export type Picture = 'clip' | 'broll' | 'footage' | 'image' | 'mascot' | 'card';
/** One picture on the timeline, in seconds. `what` is the clip id, image key or card name. */
export type Segment = {beat: number; start: number; duration: number; picture: Picture; what: string};

const pictureOf = (shot: Shot): {picture: Picture; what: string} =>
  'broll' in shot ? {picture: 'broll', what: shot.broll}
  : 'footage' in shot ? {picture: 'footage', what: shot.footage}
  : 'evidence' in shot ? {picture: 'card', what: `evidence:${shot.evidence.kind}`}
  : 'image' in shot ? {picture: 'image', what: shot.image}
  : 'mascot' in shot ? {picture: 'mascot', what: shot.mascot.bubble ?? shot.mascot.pose}
  : {picture: 'card', what: shot.card};

/** Every picture of the episode in order, with its real start and length from `timing`. */
export function segments(e: Episode, timing: Timing): Segment[] {
  const out: Segment[] = [];
  e.beats.forEach((beat, i) => {
    const b = timing.beats[i];
    if (!b) return;
    if ('clip' in beat) return void out.push({beat: i, start: b.start, duration: b.duration, picture: 'clip', what: beat.clip});
    const frames = f(b.start + b.duration) - f(b.start);
    const starts = shotStarts(beat.shots, frames, 'say' in beat ? b.words : undefined);
    beat.shots.forEach((shot, k) => {
      const from = starts[k], to = k === beat.shots.length - 1 ? frames : starts[k + 1];
      out.push({beat: i, start: b.start + from / FPS, duration: Math.max(0, to - from) / FPS, ...pictureOf(shot)});
    });
  });
  return out;
}

export type EditLimits = {
  /** A still on screen longer than this is a slide, not a cut. */
  maxHold: number;
  /** The same for a text card (list, steps, numbers, score), which animates in parts. Call-to-action cards are not checked. */
  maxCardHold: number;
  /** Longest run with no film footage (clip or b-roll) on screen. */
  maxNoFootage: number;
  /** Film footage as a share of the runtime (the end page is not counted). */
  minFootageShare: number;
  /** The title card and the first narration should both be past by this time. */
  maxOpen: number;
};
export const EDIT_LIMITS: EditLimits = {maxHold: 8, maxCardHold: 12, maxNoFootage: 45, minFootageShare: 0.4, maxOpen: 30};
const CTA_CARDS = ['subscribe', 'outro', 'endscreen'];

export type EditReport = {
  total: number;
  /** Seconds on screen by picture kind. */
  seconds: Record<Picture, number>;
  footageShare: number;
  /** Mean seconds per picture. */
  averageShot: number;
  titleAt?: number;
  firstNarrationAt?: number;
  longHolds: Segment[];
  noFootageRuns: {start: number; duration: number}[];
  /** Images shown more than once: key and count. */
  reused: [string, number][];
  warnings: string[];
};

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/**
 * Measures how much of an episode is an edit of film footage and how much is stills and cards.
 * The channel rule is footage first, graphics in support; this puts numbers on it before a render.
 */
export function editReport(e: Episode, timing: Timing, limits: EditLimits = EDIT_LIMITS): EditReport {
  // The closing end page (a `hold` beat) is a fixed YouTube element, not part of the edit.
  const body = segments(e, timing).filter((s) => !('hold' in e.beats[s.beat]));
  const seconds: Record<Picture, number> = {clip: 0, broll: 0, footage: 0, image: 0, mascot: 0, card: 0};
  for (const s of body) seconds[s.picture] += s.duration;
  const total = body.reduce((n, s) => n + s.duration, 0);
  const footage = (s: Segment) => s.picture === 'clip' || s.picture === 'broll' || s.picture === 'footage';
  const footageShare = total ? (seconds.clip + seconds.broll + seconds.footage) / total : 0;

  const longHolds = body.filter((s) => (s.picture === 'image' && s.duration > limits.maxHold) || (s.picture === 'card' && !CTA_CARDS.includes(s.what) && s.duration > limits.maxCardHold));
  const noFootageRuns: {start: number; duration: number}[] = [];
  let run: {start: number; duration: number} | undefined;
  for (const s of body) {
    if (footage(s)) run = undefined;
    else if (run) run.duration += s.duration;
    else noFootageRuns.push((run = {start: s.start, duration: s.duration}));
  }
  const counts = new Map<string, number>();
  for (const s of body) if (s.picture === 'image') counts.set(s.what, (counts.get(s.what) ?? 0) + 1);
  const reused = [...counts].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]);
  const titleAt = body.find((s) => s.picture === 'card' && s.what === 'title')?.start;
  const firstSay = e.beats.findIndex((b) => 'say' in b);
  const firstNarrationAt = firstSay >= 0 ? timing.beats[firstSay]?.start : undefined;

  const warnings: string[] = [];
  if (footageShare < limits.minFootageShare) warnings.push(`Film footage fills ${(footageShare * 100).toFixed(0)}% of the runtime; aim for ${limits.minFootageShare * 100}% or more (stills ${(100 * seconds.image / total).toFixed(0)}%, cards ${(100 * seconds.card / total).toFixed(0)}%)`);
  if (titleAt !== undefined && titleAt > limits.maxOpen) warnings.push(`The title card comes at ${mmss(titleAt)}; shorten the opening to ${limits.maxOpen} s or less`);
  for (const s of longHolds) warnings.push(`${mmss(s.start)} beat ${s.beat}: ${s.picture} "${s.what}" holds ${s.duration.toFixed(1)} s; cut to footage or add a shot`);
  for (const r of noFootageRuns.filter((x) => x.duration > limits.maxNoFootage)) warnings.push(`${mmss(r.start)}: ${r.duration.toFixed(0)} s with no film footage on screen`);
  // B-roll plays once: held past its own length, the last frame freezes on the theatre screen.
  for (const s of body.filter((x) => x.picture === 'broll')) {
    const c = e.clips[s.what];
    const length = c ? timecode(c.to) - timecode(c.from) : 0;
    if (c && s.duration > length + 0.3) warnings.push(`${mmss(s.start)} beat ${s.beat}: b-roll "${s.what}" is ${length.toFixed(1)} s but holds ${s.duration.toFixed(1)} s; the last ${(s.duration - length).toFixed(1)} s is a frozen frame. Add a shot or a longer clip`);
  }
  for (const [key, n] of reused.filter(([, n]) => n > 2)) warnings.push(`Image "${key}" is used ${n} times`);
  return {total, seconds, footageShare, averageShot: body.length ? total / body.length : 0, titleAt, firstNarrationAt, longHolds, noFootageRuns, reused, warnings};
}

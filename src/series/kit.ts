// Shared look and timing helpers for the evidence cards (evidence.tsx, diagrams.tsx).
// One palette, two type families and one entrance for every card: the consistency is the look.
import {interpolate, staticFile, useCurrentFrame} from 'remotion';
import {FPS, norm, type Words} from './shots';

export const K = {
  panel: '#101114',
  /** A raised area inside a panel (a diagram row, an image well). */
  panel2: '#1a1c22',
  line: '#2c2f37',
  ink: '#f5f1e7',
  dim: '#aeb5bf',
  gold: '#f2ba4b',
  red: '#e0413a',
  green: '#39d98a',
  /** Text on gold. */
  dark: '#0b0b0d',
};
/** `title` for headlines and labels (always upper case), `body` for running text. Both are loaded by ./fonts. */
export const KF = {title: '"Arial Black", "Mukta", sans-serif', body: '"Mukta", sans-serif'};

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/** 0 to 1 over `frames`, starting at frame `start` of the shot. Use it for opacity and a small rise. */
export function useAppear(start = 0, frames = 10) {
  const frame = useCurrentFrame();
  return interpolate(frame - start, [0, frames], [0, 1], {...clamp, easing: ease});
}

/** Frame of the shot where the narration says a word that begins with `word`; `fallback` when it is not said here. */
export function wordFrame(words: Words | undefined, word: string | undefined, fallback: number) {
  if (!word) return fallback;
  const want = norm(word);
  const hit = words?.find((w) => w.start >= -0.05 && norm(w.text).startsWith(want));
  return hit ? Math.max(0, Math.round(hit.start * FPS) - 2) : fallback;
}

/** Start frame of each diagram item: its `at` word, or an even spread over the first two thirds of the shot. */
export function itemFrames(items: {at?: string}[], words: Words | undefined, duration: number) {
  return items.map((item, i) => wordFrame(words, item.at, Math.round(10 + (i * duration * 0.66) / Math.max(1, items.length))));
}

/** Image keys are file stems in public/series/SLUG/images (an exact file name also works). */
export const kitImage = (slug: string, key: string) => staticFile(`series/${slug}/images/${/\.(jpe?g|png|webp)$/i.test(key) ? key : `${key}.jpg`}`);

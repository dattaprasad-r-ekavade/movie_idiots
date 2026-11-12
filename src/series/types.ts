// Road to Doomsday long-form episodes (English, 1920x1080). See docs/road-to-doomsday.md.
// Episodes must not date themselves: no countdowns, release dates or episode numbers on screen or in narration.

/** A cut from the source film. Timecodes are HH:MM:SS.mmm in the source; at most 6 s each.
 * `source` overrides the episode's film file (double-bill episodes cut from two films). */
export type Clip = {from: string; to: string; line?: string; broll?: boolean; source?: string};

export type Card =
  | {card: 'title' | 'next'}
  /** The Doomsday link: an image beside up to four lines (defaults: Downey returns as Doctor Doom, teaser poster). */
  | {card: 'doom'; poster?: string; lines?: [string, string, string, string?]}
  | {card: 'chapter'; text: string; kicker?: string}
  | {card: 'list'; title: string; items: string[]}
  | {card: 'steps'; title: string; items: {year: string; text: string}[]}
  | {card: 'numbers'; items: {value: string; label: string}[]}
  | {card: 'love'; n: number; text: string}
  /** The owner's own score ("My take" chapter): score out of 10 plus up to three short reasons. */
  | {card: 'score'; score: string; reasons: string[]; cons?: string[]}
  /** Reusable calls to action (src/series/cta.tsx); the cursor clicks land on the spoken words. */
  | {card: 'subscribe' | 'outro'}
  /** Closing end page with spaces for YouTube end-screen elements; use it in a `hold` beat (music up, no narration). */
  | {card: 'endscreen'};

export type MascotPose = 'idle' | 'wave' | 'point' | 'shrug' | 'present' | 'facepalm' | 'thumbsUp' | 'think';
export type MascotExpression = 'neutral' | 'happy' | 'shock' | 'skeptic' | 'wink' | 'sad' | 'angry';

/**
 * One picture inside a narrated beat. `at` is the narration word where the shot starts (the first match after the
 * previous shot); shots without `at` split the remaining words evenly. The first shot always starts with the beat.
 * broll: a muted film shot, always shown on the theatre screen. image: a credited still from images.json.
 * mascot: the TV-head host steps in front of the theatre and talks the line, with an optional speech bubble.
 */
export type Shot = (
  | {broll: string}
  | {image: string; caption?: string}
  | {mascot: {pose: MascotPose; expression?: MascotExpression; bubble?: string; screen?: string}}
  | Card
) & {at?: string};

/** clip: a film clip. say: narration over shots. hold: shots for `hold` seconds with no narration (music comes up). */
export type Beat = {chapter?: string} & ({clip: string} | {say: string; shots: Shot[]} | {hold: number; shots: Shot[]});

export type Episode = {
  slug: string;
  film: string;
  year: number;
  title: string;
  source: string;
  next: string;
  clips: Record<string, Clip>;
  beats: Beat[];
  /** Episodes uploaded before 11 Nov 2026 showed a top-left "MOVIE IDIOTS" logo and chapter tag; the owner dropped both from Age of Ultron on. */
  legacyBug?: boolean;
  /** Fact sources (URL + what it supports); listed by site name in the YouTube description. */
  sources?: {url: string; note: string}[];
  /** YouTube text for `series package` (see the youtube-seo skill): opening paragraph(s), 3 hashtags, tags. */
  youtube?: {
    description: string;
    hashtags: string[];
    tags: string[];
    /** Hindi title and opening paragraph, shown to viewers whose YouTube language is Hindi (`series localize`). The rest of the description (chapters, sources, credits) stays as packaged. */
    hi?: {title: string; description: string};
  };
};

export const MAX_CLIP_SECONDS = 6;

export const seconds = (tc: string) => {
  const [h, m, s] = tc.split(':').map(Number);
  return h * 3600 + m * 60 + s;
};

/** Per-beat timing written by `series voice`: narration length and word cues, or clip length. */
export type Timing = {
  beats: {start: number; duration: number; voice?: string; words?: {start: number; end: number; text: string}[]}[];
  total: number;
  /** false when the episode has no music.wav yet. */
  music?: boolean;
};

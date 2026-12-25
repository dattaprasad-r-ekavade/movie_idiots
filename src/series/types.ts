// Road to Doomsday long-form episodes (English, 1920x1080). See docs/road-to-doomsday.md.
// Episodes must not date themselves: no countdowns, release dates or episode numbers on screen or in narration.

/** A cut from the source film. Timecodes are HH:MM:SS.mmm in the source; at most 6 s each.
 * `source` overrides the episode's film file (double-bill episodes cut from two films).
 * `crop` is an ffmpeg crop (w:h:x:y) that removes bars baked into a trailer. `gamma` above 1 lifts a dark shot. `flip` mirrors the picture. */
export type Clip = {from: string; to: string; line?: string; broll?: boolean; source?: string; crop?: string; gamma?: number; flip?: boolean};

export type Card =
  | {card: 'title' | 'next'}
  /** The Doomsday link: an image beside up to four lines (defaults: Downey returns as Doctor Doom, teaser poster). */
  | {card: 'doom'; poster?: string; lines?: [string, string, string, string?]}
  | {card: 'chapter'; text: string; kicker?: string}
  | {card: 'list'; title: string; items: string[]; /** Marker before each item: 'x' (default, a red cross), 'check' or 'number'. */ mark?: 'x' | 'check' | 'number'}
  | {card: 'steps'; title: string; items: {year: string; text: string}[]}
  | {card: 'numbers'; items: {value: string; label: string}[]}
  | {card: 'love'; n: number; text: string}
  /** The owner's own score ("My take" chapter): score out of 10 plus up to three short reasons. */
  | {card: 'score'; score: string; reasons: string[]; cons?: string[]}
  /** Reusable calls to action (src/series/cta.tsx); the cursor clicks land on the spoken words. */
  | {card: 'subscribe' | 'outro'}
  /** Closing end page with spaces for YouTube end-screen elements; use it in a `hold` beat (music up, no narration). */
  | {card: 'endscreen'};

/**
 * Evidence cards (src/series/evidence.tsx): a dark panel over moving footage, which blurs and dims while the card
 * is up. Sample look of 16 Nov 2026; not yet the house style. Text on a source or quote card is copied exactly
 * from the published source, never paraphrased.
 */
/** A phrase inside a card's text that the highlighter sweeps. `at` is the narration word where the sweep starts. */
export type Mark = string | {text: string; at?: string};
export type Evidence =
  /** An article: who wrote it, when and where, its headline, and an excerpt. `image` is an images.json key. */
  | {kind: 'source'; site: string; by?: string; date?: string; headline: string; text: string; mark?: Mark | Mark[]; image?: string; imageAt?: 'left' | 'top'}
  | {kind: 'quote'; text: string; who: string; role?: string; source?: string; image?: string; mark?: Mark | Mark[]}
  | {kind: 'person'; image: string; name: string; role: string; note?: string}
  /** A screenshot of a real page (an images.json key). */
  | {kind: 'web'; image: string; site?: string}
  /** `title` is a full sentence that states the point; the diagram builds up in steps. */
  | {kind: 'claim'; title: string; diagram: Diagram; note?: string};

/** Each item appears on its `at` narration word, or the items spread evenly over the first two thirds of the shot. */
export type Diagram =
  | {type: 'timeline'; items: {when: string; text: string; image?: string; at?: string}[]}
  /** Two or more rows of the same things to compare (promised / shipped). `tag` adds a tick or a cross pill. */
  | {type: 'compare'; rows: {label: string; items: {text: string; image?: string; tag?: 'yes' | 'no'; tagText?: string; at?: string}[]}[]}
  | {type: 'flow'; steps: {text: string; sub?: string; image?: string; at?: string}[]}
  /** Cells "yes" and "no" draw as a tick and a cross; any other text is shown as it is. */
  | {type: 'table'; columns: string[]; rows: {label: string; cells: string[]; at?: string}[]};

export type MascotPose ='idle' | 'wave' | 'point' | 'shrug' | 'present' | 'facepalm' | 'thumbsUp' | 'think';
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
  /** Evidence look: a muted film shot that fills the frame (no theatre) and loops while it is held. */
  | {footage: string}
  /** Evidence look: a card over blurred footage. `over` is a clip id; default is the footage already running. */
  | {evidence: Evidence; over?: string}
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
  /** Slug whose clips and images this episode shows (default: its own). For samples that re-cut another episode. */
  assets?: string;
  /** Episodes uploaded before 11 Nov 2026 showed a top-left "MOVIE IDIOTS" logo and chapter tag; the owner dropped both from Age of Ultron on. */
  legacyBug?: boolean;
  /** 'full' (from the episode after Eternals): film clips and b-roll fill the frame; the theatre stays only for the
   * cold open (beats before the title card), the "My take" chapter and the host. Default 'theatre' keeps the old look. */
  screen?: 'theatre' | 'full';
  /** Caption spelling for words respelled in `say` for the voice (e.g. {Jow: 'Zhao'}); replaced inside each caption word. */
  captionText?: Record<string, string>;
  /** Description credit for the music bed when it is not the default "Sandhya" track (scripts/series.ts MUSIC_CREDIT). */
  musicCredit?: string;
  /** Description credit for trailer and interview footage (channels and titles). */
  footageCredit?: string;
  /** Standalone episodes outside Road to Doomsday: end-screen and description text in place of the series lines. */
  standalone?: {
    /** Small line above the film name on the title card (default "A Movie Idiots revisit"). */
    kicker?: string;
    /** End-screen line under the logo (default "One Marvel movie at a time"). */
    tagline: string;
    /** Label above the next-video box and on the `next` card (default "Next on the road"). */
    nextLabel: string;
    /** Description lines in place of the series line and "Next on the road" (English, Hindi). */
    line: string;
    lineHi: string;
    /** Rights holders for the fair-use line (default "Marvel Studios"), and the companies Movie Idiots is not affiliated with. */
    owner: string;
    notAffiliated: string;
    /** End-screen accent and background glow colours (default Doomsday green). The series logo is not shown. */
    accent?: string;
    glow?: string;
  };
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

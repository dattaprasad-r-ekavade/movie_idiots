// Mental Facts #8. Avengers: Doomsday's final trailer: 563 million views in 24 hours (Deadline, via Pirates &
// Princesses and Ticketdirect, both 27 Nov 2026), a Disney record and second of all time behind Spider-Man: Brand New
// Day (718.6 million, Ticketdirect only). Teaser: 503 million in 24 hours (both pages). Trailer released Mon 23 Nov.
// The Endgame 2018 trailer figure could not be read (Fox News redirect), so it is not used.
// Topic, title and take ("Nostalgia sells") approved by the owner on 27 Nov 2026.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'doomsday-views';
export const title = 'Mental Facts #8: Doomsday trailer के 1 दिन में 56 करोड़ views?';
export const format = 'fun-facts' as const;
export const topic = 'doomsday';
export const music = 'city-lights';
export const shape = 'statement' as const;
export const ending = 'ask' as const;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    source: 0,
    en: "Doomsday's trailer pulled 563 million views in 24 hours.",
    text: 'Doomsday के trailer ने 24 घंटे में 56 करोड़ views बटोरे.',
    delivery: {emotion: 'awed', cues: [{word: '56', tag: 'emphasis'}]},
  },
  {
    id: 'f1',
    role: 'setup',
    source: 0,
    en: 'According to Deadline, no trailer from any Disney studio has had a bigger first day.',
    text: 'Deadline के मुताबिक, Disney के किसी भी studio के trailer का इतना बड़ा पहला दिन कभी नहीं रहा.',
    delivery: {emotion: 'matter-of-fact'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: 1,
    en: 'Even its own first teaser got 503 million, so the final trailer beat that too.',
    text: 'इसके पहले teaser को भी 50 करोड़ views मिले थे, final trailer उससे भी आगे निकल गया.',
    delivery: {emotion: 'playful', cues: [{word: 'teaser', tag: 'emphasis'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: 1,
    en: "But the all-time record is still Spider-Man: Brand New Day's: about 72 crore views.",
    text: 'लेकिन all-time record अब भी Spider-Man: Brand New Day के trailer का है: करीब 72 करोड़ views.',
    delivery: {emotion: 'teasing', cues: [{word: '72', tag: 'pause'}]},
  },
  {
    id: 'take',
    role: 'take',
    approved: true,
    en: "I think people aren't coming to see Doomsday, they're coming to see Steve Rogers return.",
    text: 'मुझे लगता है, लोग Doomsday नहीं, Steve Rogers की वापसी देखने आ रहे हैं.',
    delivery: {emotion: 'thoughtful'},
  },
  {
    id: 'loop',
    role: 'loop',
    source: 0,
    en: 'And this trailer only came out on Monday, the 23rd. Our idiots: Doomsday, hit or flop?',
    text: 'और ये trailer सिर्फ 23 November को आया था. हमारे idiots, Doomsday: hit या flop?',
    delivery: {emotion: 'curious', music: 'swell'},
  },
];

export const sources = [
  {
    url: 'https://piratesandprincesses.net/avengers-doomsdays-final-trailer-hit-563m-views-a-disney-record/',
    note: '27 Nov 2026: the final trailer "pulled 563 million views in its first 24 hours, Deadline reported", the most-watched first day for any trailer from a Disney-owned studio; "dropped Monday, Nov. 23"; second all-time behind Brand New Day\'s first trailer; teaser "503 million views on its first day".',
  },
  {
    url: 'https://ticketdirect.co.nz/the-final-trailer-for-avengers-doomsday-reached-563-million-views-in-24-hours',
    note: '27 Nov 2026 (via Deadline): 563 million in 24 hours, most viewed Disney trailer of all time; second of any studio behind Spider-Man: Brand New Day (718.6 million in 24 hours); teaser 503 million in 24 hours.',
  },
];

export const lexicon: Record<string, string> = {
  doomsday: 'डूम्सडे',
  final: 'फ़ाइनल',
  trailer: 'ट्रेलर',
  disney: 'डिज़्नी',
  views: 'व्यूज़',
  deadline: 'डेडलाइन',
  studio: 'स्टूडियो',
  teaser: 'टीज़र',
  'all-time': 'ऑल-टाइम',
  record: 'रिकॉर्ड',
  'spider-man': 'स्पाइडर-मैन',
  spider: 'स्पाइडर',
  man: 'मैन',
  all: 'ऑल',
  time: 'टाइम',
  brand: 'ब्रैंड',
  new: 'न्यू',
  day: 'डे',
  steve: 'स्टीव',
  rogers: 'रॉजर्स',
  november: 'नवंबर',
  idiots: 'इडियट्स',
  hit: 'हिट',
  flop: 'फ़्लॉप',
};

const DOOM = {src: 'shorts/doomsday-views/stills/doom.jpg', film: 'Avengers: Doomsday', year: 2026, credit: 'Marvel Studios / Disney (via TMDB)', aspect: 1.78, focus: '50% 45%'};
const DPOSTER = {src: 'shorts/doomsday-views/stills/doomsday-poster.jpg', film: 'Avengers: Doomsday', year: 2026, credit: 'Marvel Studios / Disney (via TMDB)', aspect: 0.67, focus: '50% 30%'};
const FF = {src: 'shorts/doomsday-views/stills/fantastic-four.jpg', film: 'Avengers: Doomsday', year: 2026, credit: 'Marvel Studios / Disney (via TMDB)', aspect: 1.78, focus: '50% 40%'};
const BND = {src: 'shorts/doomsday-views/stills/bnd-poster.jpg', film: 'Spider-Man: Brand New Day', year: 2026, credit: 'Sony Pictures / Marvel Studios (via TMDB)', aspect: 0.67, focus: '50% 30%'};
const STEVE = {src: 'shorts/doomsday-views/stills/steve.jpg', film: 'Avengers: Infinity War', year: 2018, credit: 'Marvel Studios / Disney (via TMDB)', aspect: 1.78, focus: '50% 35%'};

export const plan: FunFactsPlan = {
  design: 'v2',
  palette: 'velvet',
  kicker: 'Mental Facts #8',
  hook: {
    lines: ['hook'],
    headline: '1 दिन में 56 करोड़\nviews बटोरे',
    accent: ['56'],
    still: DOOM,
    cuts: [{...DPOSTER, word: 'views'}],
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'Disney का\nसबसे बड़ा दिन',
      accent: ['Disney'],
      still: DPOSTER,
      layout: 'number',
      number: {word: 'पहला', value: 563, suffix: 'M', label: 'Views in 24 hours · Deadline'},
    },
    {
      lines: ['f2'],
      headline: 'Teaser: 50 करोड़\nTrailer: 56 करोड़',
      accent: ['56'],
      layout: 'versus',
      versus: {top: {...FF}, bottom: {...DOOM, word: 'final'}, middle: '503M vs 563M'},
      react: {word: 'आगे', expression: 'shock', pose: 'point'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'Record अब भी\nSpider-Man का',
    accent: ['Spider-Man'],
    still: BND,
  },
  take: {
    lines: ['take'],
    headline: 'असली draw\nSteve Rogers है?',
    accent: ['Steve'],
    still: STEVE,
  },
  loop: {lines: ['loop'], headline: 'Trailer: सिर्फ\n23 November को', accent: ['23']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Mental Facts #8: Doomsday trailer के 1 दिन में 56 करोड़ views?',
  altTitles: [
    'Mental Facts #8: Disney का सबसे बड़ा trailer, फिर भी record Spider-Man का',
    'Mental Facts #8: Doomsday trailer ने Disney record तोड़ा',
  ],
  description: `Mental Facts from Movie Idiots #8. Avengers: Doomsday के final trailer (23 November) को पहले 24 घंटे में 56.3 करोड़ (563 million) views मिले, Deadline के मुताबिक. ये Disney के किसी भी studio के trailer का सबसे बड़ा पहला दिन है. Doomsday के पहले teaser को 24 घंटे में 50.3 करोड़ (503 million) views मिले थे. All-time record अब भी Spider-Man: Brand New Day के trailer का है: 71.9 करोड़ (718.6 million). Doomsday India में 17 December को आ रही है.\n\nSources:\nPirates & Princesses (citing Deadline), 27 Nov 2026 — https://piratesandprincesses.net/avengers-doomsdays-final-trailer-hit-563m-views-a-disney-record/\nTicketdirect (via Deadline), 27 Nov 2026 — https://ticketdirect.co.nz/the-final-trailer-for-avengers-doomsday-reached-563-million-views-in-24-hours\n\nStills: Marvel Studios / Disney, Sony Pictures (via TMDB). Used for commentary.\n\nMovie Idiots.\n\n#MentalFacts #AvengersDoomsday #SpiderMan #BrandNewDay #Marvel #HindiShorts #MovieIdiots`,
  tags: ['mental facts', 'avengers doomsday', 'doomsday final trailer', 'doomsday trailer views', 'spider-man brand new day', 'steve rogers', 'marvel', 'disney record', 'hindi shorts', 'movie idiots'],
  settings: {category: 'Film & Animation', language: 'Hindi', madeForKids: false, visibility: 'Private', alteredContent: 'No (stylised edit of credited stills)', audience: 'Not made for kids'},
};

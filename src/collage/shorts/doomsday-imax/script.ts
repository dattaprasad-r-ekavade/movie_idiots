// Mental Facts #2. The IMAX arrangement is framed as the plan reported on 28 Sep 2026,
// not as breaking news. No claim is taken from an unfetched search summary.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'doomsday-imax';
export const title = 'Mental Facts #2: Doomsday को US IMAX क्यों नहीं?';
export const format = 'fun-facts' as const;
export const topic = 'doomsday';
export const music = 'neon-bhairav';
export const honorific = false;
export const shape = 'question' as const;
export const ending = 'ask' as const;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    source: [1, 2],
    en: 'Why was Doomsday not going to get US IMAX?',
    text: 'Doomsday को US IMAX क्यों नहीं मिलना था?',
    say: 'डूम्सडे को यू एस आइमैक्स क्यों नहीं मिलना था?',
    delivery: {emotion: 'skeptical', sfx: [{word: 'IMAX', sound: 'stamp.wav', volume: 0.45}]},
  },
  {
    id: 'f1',
    role: 'setup',
    source: 2,
    en: 'According to the September 28 report, Disney moved Doomsday into December.',
    text: '28 September की report के मुताबिक, Disney ने Doomsday को December में shift किया.',
    say: 'ट्वेंटी एट्थ सितंबर की रिपोर्ट के मुताबिक, डिज़्नी ने डूम्सडे को दिसंबर में शिफ़्ट किया।',
    delivery: {emotion: 'matter-of-fact', cues: [{word: 'December', tag: 'emphasis'}]},
  },
  {
    id: 'f2',
    role: 'tension',
    source: 2,
    en: 'But IMAX already had an exclusive deal with Warner Bros. for Dune 3.',
    text: 'पर Warner Bros. की Dune 3 के लिए IMAX deal पहले से exclusive थी.',
    say: 'पर वॉर्नर ब्रदर्स की ड्यून थ्री के लिए आइमैक्स डील पहले से एक्सक्लूसिव थी।',
    delivery: {emotion: 'matter-of-fact', cues: [{word: 'exclusive', tag: 'emphasis'}]},
  },
  {
    id: 'f3',
    role: 'tension',
    source: 0,
    en: 'According to Wikipedia, Doomsday will open in more than four thousand US theaters on December 18.',
    text: 'Wikipedia के मुताबिक Doomsday 18 December को 4,000 से ज़्यादा US theatres में आएगी.',
    say: 'विकिपीडिया के मुताबिक डूम्सडे एटीन्थ दिसंबर को चार हज़ार से ज़्यादा यू एस थिएटर्स में आएगी।',
    delivery: {emotion: 'dry', cues: [{word: '4,000', tag: 'dramatic'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [1, 2],
    en: 'The reported plan gave Dune 3 IMAX screens worldwide, while Doomsday would not play in IMAX across North America.',
    text: 'Reported plan में Dune 3 को worldwide IMAX screens मिलनी थीं, जबकि Doomsday North America में IMAX पर नहीं आनी थी.',
    say: 'रिपोर्टेड प्लान में ड्यून थ्री को वर्ल्डवाइड आइमैक्स स्क्रीन्स मिलनी थीं, जबकि डूम्सडे नॉर्थ अमेरिका में आइमैक्स पर नहीं आनी थी।',
    delivery: {emotion: 'punchy', music: 'drop', cues: [{word: 'Dune', tag: 'emphasis'}]},
  },
  {
    id: 'take',
    role: 'take',
    approved: true,
    en: 'I think the real problem in movie economics is that screen deals come before a film earns anything.',
    text: 'मुझे लगता है, films की कमाई से पहले screens की deal होना movie economics की असली problem है.',
    say: 'मुझे लगता है, फ़िल्म्स की कमाई से पहले स्क्रीन्स की डील होना मूवी इकोनॉमिक्स की असली प्रॉब्लम है।',
    delivery: {emotion: 'frustrated'},
  },
  {
    id: 'loop',
    role: 'loop',
    en: 'Our idiots, you tell me: hit or flop?',
    text: 'हमारे idiots, आप बताओ: hit या flop?',
    say: 'हमारे इडियट्स, आप बताओ: हिट या फ़्लॉप?',
    delivery: {emotion: 'playful', music: 'swell'},
  },
];

export const sources = [
  {
    url: 'https://en.wikipedia.org/wiki/Avengers:_Doomsday',
    note: 'Wikipedia release plan: Avengers: Doomsday opens in more than 4,000 US theatres on 18 Dec 2026.',
  },
  {
    url: 'https://comicbookmovie.com/avengers/avengers-doomsday/avengers-doomsday-and-spider-man-brand-new-day-will-be-released-in-imax---but-not-in-the-us-a226603',
    note: '26 Feb 2026: IMAX investor material listed Doomsday for select international markets, not North America.',
  },
  {
    url: 'https://www.thewrap.com/creative-content/movies/marvel-infinity-vision-avengers-doomsday-strategy-imax/',
    note: '28 Sep 2026: reported that Disney moved Doomsday into December and gave up IMAX because IMAX already had an exclusive Warner Bros. deal for Dune: Part Three; Dune was to receive IMAX screens worldwide.',
  },
];

export const lexicon: Record<string, string> = {
  doomsday: 'डूम्सडे',
  us: 'यू एस',
  imax: 'आइमैक्स',
  september: 'सितंबर',
  thewrap: 'द रैप',
  disney: 'डिज़्नी',
  shift: 'शिफ़्ट',
  warner: 'वॉर्नर',
  bros: 'ब्रदर्स',
  exclusive: 'एक्सक्लूसिव',
  wikipedia: 'विकिपीडिया',
  north: 'नॉर्थ',
  america: 'अमेरिका',
  worldwide: 'वर्ल्डवाइड',
  report: 'रिपोर्ट',
  plan: 'प्लान',
  december: 'दिसंबर',
  screens: 'स्क्रीन्स',
  dune: 'ड्यून',
  theatres: 'थिएटर्स',
  opening: 'ओपनिंग',
  same: 'सेम',
  date: 'डेट',
  premium: 'प्रीमियम',
  deals: 'डील्स',
  movie: 'मूवी',
  economics: 'इकनॉमिक्स',
  test: 'टेस्ट',
  box: 'बॉक्स',
  office: 'ऑफ़िस',
  idiots: 'इडियट्स',
  hit: 'हिट',
  flop: 'फ़्लॉप',
};

const POSTER = {src: 'shorts/doomsday-imax/stills/doomsday-poster.jpg', film: 'Avengers: Doomsday', year: 2026, credit: 'Marvel Studios / Disney (via TMDB)', aspect: 1.1, focus: '50% 30%'};
const DUNE3 = {src: 'shorts/doomsday-imax/stills/dune3-poster.jpg', film: 'Dune: Part Three', year: 2026, credit: 'Warner Bros. / Legendary (via TMDB)', aspect: 1.1, focus: '50% 82%'};
const BFI = {src: 'shorts/doomsday-imax/stills/bfi-imax.jpg', film: 'An IMAX cinema (BFI IMAX, London)', credit: 'Matt Brown / Wikimedia Commons (CC BY 2.0)', aspect: 4 / 3, focus: '50% 50%'};

export const plan: FunFactsPlan = {
  design: 'v2',
  palette: 'newsprint',
  kicker: 'Mental Facts #2',
  hook: {
    lines: ['hook'],
    headline: 'Doomsday को US IMAX\nक्यों नहीं मिलना था?',
    accent: ['IMAX'],
    still: POSTER,
    cuts: [{...DUNE3, word: 'IMAX', replace: true}],
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'Disney ने Doomsday को\nDecember में shift किया',
      accent: ['December'],
      still: POSTER,
      layout: 'ticket',
      ticket: {word: 'December', title: 'RELEASE MOVE', figure: 'DEC', sub: 'reported 28 Sep'},
    },
    {
      lines: ['f2'],
      headline: 'Exclusive IMAX deal:\nDune 3 पहले से locked',
      accent: ['Exclusive'],
      still: DUNE3,
      layout: 'stack',
      cuts: [{...BFI, word: 'IMAX'}],
      pop: {word: 'exclusive', text: 'EXCLUSIVE'},
    },
    {
      lines: ['f3'],
      headline: '18 December:\n4,000+ US theatres',
      accent: ['4,000+'],
      still: POSTER,
      layout: 'number',
      number: {word: '4,000', value: 4000, suffix: '+', label: 'US theatres'},
      react: {word: '4,000', expression: 'skeptic', pose: 'shrug'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'Dune 3: IMAX\nDoomsday: बिना IMAX',
    accent: ['IMAX'],
    still: DUNE3,
    cuts: [{...POSTER, word: 'Doomsday', replace: true}],
  },
  take: {
    lines: ['take'],
    headline: 'पहले screens की deal,\nफिर कमाई',
    accent: ['deal'],
    still: BFI,
    cuts: [{...POSTER, word: 'economics', replace: true}],
  },
  loop: {lines: ['loop'], headline: 'हमारे idiots:\nhit या flop?', accent: ['hit']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Mental Facts #2: Doomsday को US IMAX क्यों नहीं?',
  altTitles: [
    'Mental Facts #2: Doomsday का reported IMAX plan',
    'Mental Facts #2: Doomsday को North America IMAX नहीं?',
  ],
  description: `Mental Facts from Movie Idiots #2. यह Short 28 September 2026 तक reported plan पर है. TheWrap के मुताबिक Disney ने Doomsday को December में move किया, लेकिन IMAX की Warner Bros. के साथ Dune: Part Three के लिए exclusive deal पहले से थी; Dune 3 को worldwide IMAX screens मिलनी थीं. Wikipedia के मुताबिक Doomsday 18 December को 4,000 से ज़्यादा US theatres में आएगी. ComicBookMovie ने February में reported North America IMAX exclusion को cover किया था. Plan बदल सकता है.\n\nSources:\nAvengers: Doomsday — https://en.wikipedia.org/wiki/Avengers:_Doomsday\nComicBookMovie, 26 Feb 2026 — https://comicbookmovie.com/avengers/avengers-doomsday/avengers-doomsday-and-spider-man-brand-new-day-will-be-released-in-imax---but-not-in-the-us-a226603\nTheWrap, 28 Sep 2026 — https://www.thewrap.com/creative-content/movies/marvel-infinity-vision-avengers-doomsday-strategy-imax/\n\nMovie Idiots.\n\n#MentalFacts #AvengersDoomsday #Dune3 #IMAX #HindiShorts #MovieIdiots`,
  tags: ['mental facts', 'avengers doomsday', 'dune part three', 'dune 3', 'imax', 'robert downey jr', 'movie business', 'hindi shorts', 'movie idiots'],
  settings: {category: 'Film & Animation', language: 'Hindi', madeForKids: false, visibility: 'Private', alteredContent: 'No (stylised edit of credited stills)', audience: 'Not made for kids'},
};

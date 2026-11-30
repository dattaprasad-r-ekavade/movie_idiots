// Mental Facts #11. Avengers: Doomsday's first NRG tracking: $270M+ domestic three-day opening (Deadline, via ABC News,
// Screen Rant, ComingSoon, 25 Nov 2026): NRG's highest initial forecast ever, and above Spider-Man: No Way Home's
// December record ($260.1M). Still below Endgame ($357.1M) and Spider-Man: Brand New Day ($360.1M, the all-time
// domestic opening record, Aug 2026), whose NRG estimate was only $180M ("first" per one page only). US presales "well past $100
// million" (Deadline via The Main Street Mouse, single page, hedged). India date not in these sources: not used.
// Topic, title and take ("tracking always underrates Marvel") approved by the owner on 28 Nov 2026.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'doomsday-tracking';
export const title = 'Mental Facts #11: Doomsday की tracking $270M, फिर भी Endgame से पीछे?';
export const format = 'fun-facts' as const;
export const topic = 'doomsday';
export const music = 'city-lights';
export const shape = 'statement' as const;
export const ending = 'twist' as const;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    source: 0,
    en: 'Doomsday is tracking for at least a 270 million dollar opening.',
    text: 'Doomsday की opening का अंदाज़ा: कम से कम 270 million dollar.',
    delivery: {emotion: 'awed', cues: [{word: '270', tag: 'emphasis'}]},
  },
  {
    id: 'f1',
    role: 'setup',
    source: 1,
    en: "That is NRG's biggest first forecast ever, and above No Way Home's December record of 260.",
    text: 'NRG ने इतना बड़ा पहला forecast कभी नहीं दिया. ये No Way Home के 260 million वाले December record से भी ऊपर है.',
    delivery: {emotion: 'brisk'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: 2,
    en: "Yet it is below Endgame's 357. And the all-time record now belongs to Brand New Day: 360.",
    text: 'फिर भी ये Endgame के 357 से नीचे है. और all-time record अब Brand New Day का है: 360 million.',
    delivery: {emotion: 'dry', cues: [{word: 'Brand', tag: 'emphasis'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: 3,
    en: 'Meanwhile US presales have reportedly crossed 100 million, three weeks before release.',
    text: 'वहीं US में presales reportedly 100 million पार कर चुकी हैं, release से तीन हफ्ते पहले.',
    delivery: {emotion: 'intrigued'},
  },
  {
    id: 'take',
    role: 'take',
    approved: true,
    en: 'I think tracking always underrates Marvel.',
    text: 'मुझे लगता है, tracking हमेशा Marvel को कम आंकती है.',
    delivery: {emotion: 'knowing'},
  },
  {
    id: 'loop',
    role: 'loop',
    source: 1,
    en: "Because NRG's estimate for Brand New Day was just 180 million, and its opening came out double.",
    text: 'क्योंकि Brand New Day के लिए NRG का अंदाज़ा सिर्फ 180 million था, और opening निकली दोगुनी.',
    delivery: {emotion: 'mischievous', music: 'swell', cues: [{word: 'दोगुनी', tag: 'emphasis'}]},
  },
];

export const sources = [
  {
    url: 'https://abcnews.com/GMA/Culture/avengers-doomsday-domestic-presale-numbers-set-shatter-box/story?id=138454842',
    note: 'ABC News, 25 Nov 2026: "tracking at $270 million for its domestic three-day opening weekend"; "the highest number recorded for a film\'s initial NRG forecast and the largest December opening to date"; No Way Home holds the December record at $260 million; opens 18 Dec with Dune: Part Three.',
  },
  {
    url: 'https://screenrant.com/avengers-doomsday-box-office-nrg-opening-weekend-projections-record/',
    note: 'Screen Rant, 25 Nov 2026 (citing Deadline): NRG three-week tracking "$270 million or more"; No Way Home $260.1M; Endgame $357.1M; NRG\'s "$180 million projections" for Spider-Man: Brand New Day, which "ultimately made $360.1 million, breaking the record for the biggest domestic debut of all time".',
  },
  {
    url: 'https://www.comingsoon.net/movies/news/2230858-avengers-doomsday-opening-weekend-box-office-tracking-below-endgame',
    note: 'ComingSoon, 25 Nov 2026: "at least $270 million domestically"; "Endgame\'s $357.1 million domestic opening weekend"; Brand New Day estimated at $180M, "ultimately earned $360.1 million ... setting a new domestic opening record".',
  },
  {
    url: 'https://themainstreetmouse.com/2026/11/26/avengers-doomsday-box-office-tracking-270-million/',
    note: 'The Main Street Mouse, 26 Nov 2026: "Deadline also reports that U.S. presales for Doomsday are already well past $100 million"; Dune: Part Three tracking around $75M.',
  },
];

export const lexicon: Record<string, string> = {
  doomsday: 'डूम्सडे',
  opening: 'ओपनिंग',
  million: 'मिलियन',
  dollar: 'डॉलर',
  nrg: 'एन आर जी',
  forecast: 'फ़ोरकास्ट',
  no: 'नो',
  way: 'वे',
  home: 'होम',
  december: 'दिसंबर',
  record: 'रिकॉर्ड',
  endgame: 'एंडगेम',
  all: 'ऑल',
  time: 'टाइम',
  brand: 'ब्रैंड',
  new: 'न्यू',
  day: 'डे',
  us: 'यू एस',
  presales: 'प्रीसेल्स',
  reportedly: 'रिपोर्टेडली',
  release: 'रिलीज़',
  tracking: 'ट्रैकिंग',
  kam: 'कम',
  marvel: 'मार्वल',
};

const DOOM = {src: 'shorts/doomsday-tracking/stills/doom.jpg', film: 'Avengers: Doomsday', year: 2026, credit: 'Marvel Studios / Disney (via TMDB)', aspect: 1.78, focus: '50% 45%'};
const DPOSTER = {src: 'shorts/doomsday-tracking/stills/doomsday-poster.jpg', film: 'Avengers: Doomsday', year: 2026, credit: 'Marvel Studios / Disney (via TMDB)', aspect: 0.67, focus: '50% 30%'};
const FF = {src: 'shorts/doomsday-tracking/stills/fantastic-four.jpg', film: 'Avengers: Doomsday', year: 2026, credit: 'Marvel Studios / Disney (via TMDB)', aspect: 1.78, focus: '50% 40%'};
const BND = {src: 'shorts/doomsday-tracking/stills/bnd-poster.jpg', film: 'Spider-Man: Brand New Day', year: 2026, credit: 'Sony Pictures / Marvel Studios (via TMDB)', aspect: 0.67, focus: '50% 30%'};
const ENDGAME = {src: 'shorts/doomsday-tracking/stills/endgame.jpg', film: 'Avengers: Endgame', year: 2019, credit: 'Marvel Studios / Disney (via TMDB)', aspect: 1.78, focus: '45% 35%'};

export const plan: FunFactsPlan = {
  design: 'v2',
  palette: 'newsprint',
  kicker: 'Mental Facts #11',
  hook: {
    lines: ['hook'],
    headline: 'Doomsday $270M से\nखुल सकती है?',
    accent: ['$270M'],
    still: DOOM,
    cuts: [{...DPOSTER, word: 'million'}],
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'NRG का अब तक का\nसबसे बड़ा पहला forecast',
      accent: ['सबसे'],
      still: FF,
      layout: 'number',
      number: {word: 'No', value: 270, prefix: '$', suffix: 'M+', label: 'NRG tracking, US opening · Deadline'},
    },
    {
      lines: ['f2'],
      headline: 'Endgame $357M,\nBrand New Day $360M',
      accent: ['$360M'],
      still: ENDGAME,
      cuts: [{...BND, word: 'Brand'}],
      react: {word: 'record', expression: 'shock', pose: 'point'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'Presales: $100M+\n(reportedly)',
    accent: ['$100M'],
    still: DPOSTER,
  },
  take: {
    lines: ['take'],
    headline: 'Tracking हमेशा\nकम आंकती है?',
    accent: ['कम'],
    still: DOOM,
  },
  loop: {lines: ['loop'], headline: 'Brand New Day:\n$180M → $360M', accent: ['$360M']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Mental Facts #11: Doomsday की tracking $270M, फिर भी Endgame से पीछे?',
  altTitles: [
    'Mental Facts #11: Doomsday का $270M forecast, record फिर भी Spider-Man का?',
    'Mental Facts #11: Doomsday का tracking record तोड़ गया',
  ],
  description: `Mental Facts from Movie Idiots #11. NRG की पहली tracking में Avengers: Doomsday की US opening $270 million+ बताई गई है, NRG का अब तक का सबसे बड़ा पहला forecast, और No Way Home के $260 million वाले December record से ऊपर. फिर भी ये Endgame ($357.1M) से नीचे है, और all-time domestic opening record अब Spider-Man: Brand New Day ($360.1M) का है, जिसके लिए NRG का अंदाज़ा सिर्फ $180M था. US presales reportedly $100 million पार. Tracking estimates बदलते रहते हैं.\n\nSources:\nABC News, 25 Nov 2026 — https://abcnews.com/GMA/Culture/avengers-doomsday-domestic-presale-numbers-set-shatter-box/story?id=138454842\nScreen Rant, 25 Nov 2026 — https://screenrant.com/avengers-doomsday-box-office-nrg-opening-weekend-projections-record/\nComingSoon, 25 Nov 2026 — https://www.comingsoon.net/movies/news/2230858-avengers-doomsday-opening-weekend-box-office-tracking-below-endgame\nThe Main Street Mouse, 26 Nov 2026 — https://themainstreetmouse.com/2026/11/26/avengers-doomsday-box-office-tracking-270-million/\n\nImages: Marvel Studios / Disney, Sony Pictures (via TMDB). Used for commentary.\n\nMovie Idiots.\n\n#MentalFacts #AvengersDoomsday #BoxOffice #Marvel #MCU #HindiShorts #MovieIdiots`,
  tags: ['mental facts', 'avengers doomsday', 'doomsday box office', 'doomsday opening weekend', 'nrg tracking', 'avengers endgame', 'spider-man brand new day', 'no way home', 'marvel box office', 'mcu', 'hindi shorts', 'movie idiots'],
  settings: {category: 'Film & Animation', language: 'Hindi', madeForKids: false, visibility: 'Private', alteredContent: 'No (stylised edit of credited images)', audience: 'Not made for kids'},
};

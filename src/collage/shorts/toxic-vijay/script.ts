// Mental Facts #21. Yash's Toxic vs Vijay's Jana Nayagan in Hindi. Topic chosen by the owner on 8 Dec 2026 ("toxic vs
// Vijay"); title 3 ("8 गुना ज़्यादा कमाई, फिर भी Toxic flop क्यों?") and take C approved on 8 Dec 2026, for 10 Dec 2026
// 19:00 IST. News peg: m9.news, 6 Dec 2026 (South films in the 2026 Hindi market).
// Figures (all Hindi-version NET, India):
//   Toxic: closing ₹143.92 cr net (Koimoi, 17 Sep 2026), "a target of 200 crore net to enter the safe zone", recovered
//     71.96%, "a losing verdict". Day 1 Hindi ₹55 cr net (Sacnilk, 27 Aug 2026; Koimoi 54.5).
//   Jana Nayagan (Hindi version "Jan Neta"): ₹17.1 cr net (Koimoi, 14 Aug 2026; Sacnilk 17.11), "valued at 9 crore",
//     "plus verdict", "released with zero promotions". Koimoi: "didn't turn out to be a deserving farewell to Thalapathy
//     Vijay's acting career" -> say "farewell film" only, no politics.
//   143.92 / 17.1 = 8.4 -> "8 गुना से ज़्यादा".
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'toxic-vijay';
export const title = 'Mental Facts #21: 8 गुना ज़्यादा कमाई, फिर भी Toxic flop क्यों?';
export const format = 'fun-facts' as const;
export const topic = 'toxic';
export const music = 'neon-bhairav';
export const shape = 'statement' as const;
export const ending = 'ask' as const;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    source: 0,
    en: "Yash's Toxic earned eight times more, and still flopped.",
    text: 'Yash की Toxic 8 गुना कमाकर भी flop.',
    say: 'यश की टॉक्सिक आठ गुना कमाकर भी फ़्लॉप.',
    delivery: {emotion: 'incredulous', cues: [{word: 'flop', tag: 'emphasis'}]},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [0, 1],
    en: 'Toxic opened at 55 crore on day one in Hindi, and closed at about 144 crore net.',
    text: 'पहले दिन ही Hindi में 55 करोड़ आए, और run करीब 144 करोड़ net पर खत्म हुआ.',
    say: 'पहले दिन ही हिंदी में पचपन करोड़ आए, और रन करीब एक सौ चौवालीस करोड़ नेट पर खत्म हुआ.',
    delivery: {emotion: 'brisk', cues: [{word: '144', tag: 'emphasis'}]},
  },
  {
    id: 'f2',
    role: 'tension',
    source: 0,
    en: 'But Koimoi says the safe zone was 200 crore. So the verdict: loss.',
    text: 'पर Koimoi के मुताबिक safe zone 200 करोड़ पर था. यानी verdict: loss.',
    say: 'पर कोइमोई के मुताबिक सेफ़ ज़ोन दो सौ करोड़ पर था. यानी वर्डिक्ट: लॉस.',
    delivery: {emotion: 'grave', cues: [{word: 'loss', tag: 'pause'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [2, 3],
    en: "Vijay's farewell film made only 17 crore in Hindi, with zero promotion. But the Hindi version cost just 9 crore. Verdict: plus.",
    text: 'Vijay की farewell film Hindi में सिर्फ़ 17 करोड़, वो भी बिना promotion. पर Hindi version की कीमत थी बस 9 करोड़. Verdict: plus.',
    say: 'विजय की फ़ेयरवेल फ़िल्म हिंदी में सिर्फ़ सत्रह करोड़, वो भी बिना प्रमोशन. पर हिंदी वर्ज़न की कीमत थी बस नौ करोड़. वर्डिक्ट: प्लस.',
    delivery: {emotion: 'amused', cues: [{word: '9', tag: 'emphasis'}]},
  },
  {
    id: 'take',
    role: 'take',
    approved: true,
    en: 'I think the bigger the hype, the bigger the loss. Vijay\'s film won without any promotion.',
    text: 'मुझे लगता है, hype जितना बड़ा, loss उतना बड़ा. Vijay की film बिना promotion के जीत गई.',
    delivery: {emotion: 'sarcastic', cues: [{word: 'hype', tag: 'emphasis'}]},
  },
  {
    id: 'loop',
    role: 'loop',
    en: 'So tell me, fellow idiots: is the 144-crore flop bigger, or the 17-crore plus?',
    text: 'तो साथी idiots, आप बताओ: 144 करोड़ वाला flop बड़ा, या 17 करोड़ वाला plus?',
    say: 'तो साथी इडियट्स, आप बताओ: एक सौ चौवालीस करोड़ वाला फ़्लॉप बड़ा, या सत्रह करोड़ वाला प्लस?',
    delivery: {emotion: 'teasing', music: 'swell', cues: [{word: 'plus', tag: 'emphasis'}]},
  },
];

/** Take options shown to the owner on 8 Dec 2026; C approved. */
export const takeOptions = [
  {id: 'A', lens: 'economics (owner view 3)', text: 'मुझे लगता है, आज hit या flop collection नहीं, खरीदने की कीमत तय करती है.'},
  {id: 'B', lens: 'economics (owner view 3)', text: 'मेरे हिसाब से ₹180 करोड़ का Hindi deal ही असली villain था, Toxic नहीं.'},
  {id: 'C', lens: 'economics (owner view 3)', text: 'मुझे लगता है, hype जितना बड़ा, loss उतना बड़ा. Vijay की film बिना promotion के जीत गई.'},
];

export const sources = [
  {
    url: 'https://www.koimoi.com/box-office/toxic-hindi-box-office-closing-collection-wraps-up-its-run-as-10th-highest-grossing-south-indian-film-in-hindi/',
    note: 'Koimoi, 17 Sep 2026: Toxic (Hindi) closed at ₹143.92 cr net (₹169.83 cr gross); "a target of 200 crore net to enter the safe zone"; recovered 71.96%; "a losing verdict".',
  },
  {
    url: 'https://www.sacnilk.com/news/toxic-box-office-every-record-yashs-film-broke-on-day-1',
    note: 'Sacnilk, 27 Aug 2026: Toxic Hindi day 1 ₹55 cr net (Koimoi gives 54.5).',
  },
  {
    url: 'https://www.koimoi.com/box-office/jan-neta-box-office-closing-collection-wraps-up-as-kollywoods-4th-highest-grossing-film-in-hindi/',
    note: 'Koimoi, 14 Aug 2026: Jan Neta (Hindi Jana Nayagan) closed at ₹17.1 cr net (₹20.17 cr gross); "valued at 9 crore"; "plus verdict"; "released with zero promotions"; "a deserving farewell to Thalapathy Vijay\'s acting career".',
  },
  {
    url: 'https://www.sacnilk.com/quicknews/Thalapathy_69_2025_Box_Office_Collection_Day_22',
    note: 'Sacnilk: Jana Nayagan Hindi ₹17.11 cr net (8.8% of India net).',
  },
  {
    url: 'https://www.m9.news/movienews/south-films-hindi-market-2026-yash-toxic/',
    note: 'm9.news, 6 Dec 2026: news peg (South films in the Hindi market in 2026). Its figures are not used.',
  },
];

export const lexicon: Record<string, string> = {
  yash: 'यश',
  toxic: 'टॉक्सिक',
  hindi: 'हिंदी',
  flop: 'फ़्लॉप',
  net: 'नेट',
  koimoi: 'कोइमोई',
  safe: 'सेफ़',
  zone: 'ज़ोन',
  verdict: 'वर्डिक्ट',
  loss: 'लॉस',
  vijay: 'विजय',
  farewell: 'फ़ेयरवेल',
  film: 'फ़िल्म',
  promotion: 'प्रमोशन',
  version: 'वर्ज़न',
  plus: 'प्लस',
  hype: 'हाइप',
  idiots: 'इडियट्स',
  run: 'रन',
};

const YASH = {src: 'shorts/toxic-vijay/stills/toxic-yash.jpg', film: 'Toxic', year: 2026, credit: 'via TMDB', aspect: 1.78, focus: '50% 30%'};
const TFIRE = {src: 'shorts/toxic-vijay/stills/toxic-fire.jpg', film: 'Toxic', year: 2026, credit: 'via TMDB', aspect: 1.78, focus: '50% 40%'};
const TPOSTER = {src: 'shorts/toxic-vijay/stills/toxic-poster.jpg', film: 'Toxic', year: 2026, credit: 'via TMDB', aspect: 0.67, focus: '50% 40%'};
const VIJAY = {src: 'shorts/toxic-vijay/stills/jn-vijay.jpg', film: 'Jana Nayagan', year: 2026, credit: 'via TMDB', aspect: 1.78, focus: '50% 30%'};
const JPOSTER = {src: 'shorts/toxic-vijay/stills/jan-neta-poster.jpg', film: 'Jan Neta (Hindi)', year: 2026, credit: 'via TMDB', aspect: 0.67, focus: '50% 30%'};
const THRONE = {src: 'shorts/toxic-vijay/stills/jn-throne.jpg', film: 'Jana Nayagan', year: 2026, credit: 'via TMDB', aspect: 1.78, focus: '50% 35%'};

export const plan: FunFactsPlan = {
  design: 'v2',
  palette: 'lagoon',
  kicker: 'Mental Facts #21',
  hook: {
    lines: ['hook'],
    headline: '8 गुना ज़्यादा कमाई,\nफिर भी flop',
    accent: ['flop'],
    still: YASH,
    cuts: [{...VIJAY, word: '8'}, {...YASH, word: 'flop'}],
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'Toxic · Hindi net',
      accent: ['Toxic'],
      still: TFIRE,
      layout: 'number',
      number: {word: '144', value: 144, prefix: '₹', suffix: ' करोड़', label: 'Hindi net · Koimoi closing'},
    },
    {
      lines: ['f2'],
      headline: 'Safe zone:\n₹200 करोड़',
      accent: ['₹200'],
      still: TPOSTER,
      layout: 'ticket',
      ticket: {word: '200', title: 'TOXIC · HINDI · KOIMOI', figure: '72%', sub: 'Target recovered · Verdict: loss'},
      react: {word: 'loss', expression: 'shock', pose: 'facepalm'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: '₹17 करोड़ कमाई,\n₹9 करोड़ कीमत',
    accent: ['₹9'],
    still: JPOSTER,
    cuts: [{...THRONE, word: 'version'}],
  },
  take: {
    lines: ['take'],
    headline: 'Hype बड़ा,\nloss बड़ा',
    accent: ['loss'],
    still: VIJAY,
  },
  loop: {lines: ['loop'], headline: 'कौन बड़ा: flop या plus?', accent: ['plus']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Mental Facts #21: 8 गुना ज़्यादा कमाई, फिर भी Toxic flop क्यों?',
  altTitles: [
    'Mental Facts #21: Yash की Toxic ₹144 करोड़ में flop, Vijay की film ₹17 करोड़ में plus?',
    'Mental Facts #21: Hindi में Toxic हारी, Vijay की आख़िरी film जीती?',
  ],
  description: `Mental Facts from Movie Idiots #21. Yash की Toxic ने Hindi में पहले दिन करीब ₹55 करोड़ net कमाए (Sacnilk) और ₹143.92 करोड़ net पर run खत्म किया (Koimoi). पर Koimoi के मुताबिक Hindi version का safe-zone target ₹200 करोड़ net था, यानी करीब 72% recovery और losing verdict. Vijay की Jana Nayagan का Hindi version (Jan Neta) बिना promotion के ₹17.1 करोड़ net लाया, पर उसकी कीमत ₹9 करोड़ थी, इसलिए Koimoi ने उसे plus verdict दिया. ये trade trackers के estimates हैं.\n\nSources:\nKoimoi, 17 Sep 2026 — https://www.koimoi.com/box-office/toxic-hindi-box-office-closing-collection-wraps-up-its-run-as-10th-highest-grossing-south-indian-film-in-hindi/\nSacnilk, 27 Aug 2026 — https://www.sacnilk.com/news/toxic-box-office-every-record-yashs-film-broke-on-day-1\nKoimoi, 14 Aug 2026 — https://www.koimoi.com/box-office/jan-neta-box-office-closing-collection-wraps-up-as-kollywoods-4th-highest-grossing-film-in-hindi/\n\nImages: publicity art of Toxic (2026) and Jana Nayagan (2026), via TMDB. Used for commentary.\n\nMovie Idiots.\n\n#MentalFacts #Toxic #Yash #JanaNayagan #Vijay #BoxOffice #HindiShorts #MovieIdiots`,
  tags: ['mental facts', 'toxic', 'toxic box office', 'yash', 'toxic hindi collection', 'jana nayagan', 'jan neta', 'vijay', 'thalapathy vijay', 'south films hindi', 'box office', 'hindi shorts', 'movie idiots'],
  settings: {category: 'Film & Animation', language: 'Hindi', madeForKids: false, visibility: 'Private', alteredContent: 'No (stylised edit of credited images)', audience: 'Not made for kids'},
};

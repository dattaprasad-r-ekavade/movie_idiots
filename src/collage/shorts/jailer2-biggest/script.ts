// Trial Short, design v2, shape `statement`. Mental Facts #2.
// Jailer 2 is the highest-grossing Tamil film; it beat Rajinikanth's own 2.0.
// Figures are tracker estimates as of 17-18 Nov 2026 (Koimoi, Sacnilk via HT / India Today / Gulf News).
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'jailer2-biggest';
export const title = 'Mental Facts #2: Jailer 2 सबसे बड़ी Tamil film बन गई #shorts';
export const format = 'fun-facts' as const;
export const topic = 'rajini';
export const music = 'neon-bhairav';
export const honorific = true;
export const shape = 'statement' as const;
export const ending = 'twist' as const;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: "Rajinikanth's Jailer 2 is now the biggest Tamil film.",
    text: 'Rajinikanth की Jailer 2 सबसे बड़ी Tamil film बन गई.',
    say: 'रजनीकांत की जेलर टू सबसे बड़ी तमिल फ़िल्म बन गई।',
    delivery: {emotion: 'impressed', sfx: [{word: 'बड़ी', sound: 'stamp.wav', volume: 0.45}]},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [0, 1],
    en: 'It is the first Tamil film to cross eight hundred crore worldwide. Koimoi now has it around eight hundred and thirty-five.',
    text: 'पहली Tamil film है जिसने 800 करोड़ पार किए. Koimoi के मुताबिक अब कमाई 835 के आसपास है.',
    say: 'पहली तमिल फ़िल्म है जिसने आठ सौ करोड़ पार किए। कॉइमॉइ के मुताबिक अब कमाई आठ सौ पैंतीस के आसपास है।',
    delivery: {emotion: 'calm', cues: [{word: '800', tag: 'emphasis'}]},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [2, 3],
    en: 'For eight years that record sat with 2.0, at about six hundred and ninety-one crore on Sacnilk.',
    text: '8 साल ये record 2.0 के पास रहा. Sacnilk के मुताबिक करीब 691 करोड़.',
    say: 'आठ साल ये रिकॉर्ड टू पॉइंट ज़ीरो के पास रहा। सकनिल्क के मुताबिक क़रीब छह सौ इक्यानवे करोड़।',
    delivery: {emotion: 'conspiratorial', sfx: [{word: '2.0', sound: 'pop.wav', volume: 0.4}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [2, 3],
    en: 'That 2.0 was Rajinikanth\'s film too. So he broke his own record.',
    text: 'वो 2.0 भी Rajinikanth की ही film थी. यानी उन्होंने अपना ही record तोड़ दिया.',
    say: 'वो टू पॉइंट ज़ीरो भी रजनीकांत की ही फ़िल्म थी। यानी उन्होंने अपना ही रिकॉर्ड तोड़ दिया।',
    delivery: {emotion: 'deadpan', cues: [{word: 'अपना', tag: 'amused'}]},
  },
  {
    id: 'take',
    role: 'take',
    approved: false,
    en: 'I think a sequel to a proven hit is now the safest business in the industry.',
    text: 'मुझे लगता है, proven hit का sequel अब सबसे सुरक्षित business है.',
    say: 'मुझे लगता है, प्रूवन हिट का सीक्वल अब सबसे सुरक्षित बिज़नेस है।',
    delivery: {emotion: 'thoughtful'},
  },
  {
    id: 'loop',
    role: 'loop',
    source: [4, 5],
    en: 'And it has also gone past Chhaava.',
    text: 'और हाँ, ये Chhaava से भी आगे निकल गई.',
    say: 'और हाँ, ये छावा से भी आगे निकल गई।',
    delivery: {emotion: 'teasing'},
  },
];

export const sources = [
  {
    url: 'https://www.indiatoday.in/movies/regional-cinema/story/jailer-2-box-office-rs-800-crore-highest-grossing-tamil-film-20-rajinikanth-3030391-2026-11-02',
    note: 'India Today, 2 Nov 2026: Jailer 2 crossed ₹800 crore worldwide in 18 days (Sacnilk ₹807.25 cr); first Tamil film in the ₹800-crore club; India gross ₹533.75 cr vs 2.0 India gross ~₹519 cr.',
  },
  {
    url: 'https://www.koimoi.com/box-office/daily-breakdown/jailer-2-day-wise-box-office-collection/',
    note: 'Koimoi day-wise tracker, updated 17 Nov 2026: 33 days India net ₹474.26 cr / India gross ₹559.65 cr / overseas ₹275.1 cr / worldwide ₹834.75 cr. Day 34 total ₹835.02 cr worldwide. Budget listed as ₹350 cr.',
  },
  {
    url: 'https://www.hindustantimes.com/entertainment/tamil-cinema/jailer-2-worldwide-box-office-collection-rajinikanth-starrer-is-the-highest-grossing-tamil-film-ever-kollywoods-first-700-crore-grosser-beats-20-101792989632642.html',
    note: 'Hindustan Times, 26 Oct 2026: on day 11 Jailer 2 beat 2.0\'s ₹691 crore worldwide record (Sacnilk) and became the first Tamil film past ₹700 crore (₹710 cr that day).',
  },
  {
    url: 'https://www.sacnilk.com/news/20_Box_Office_Collection_All_Language_India_Overseas_Worldwide',
    note: 'Sacnilk 2.0 (2018) lifetime: worldwide ₹691.00 cr, India gross ₹519 cr, overseas ₹172 cr.',
  },
  {
    url: 'https://gulfnews.com/entertainment/rajinikanths-jailer-2-beats-chhava-all-the-records-the-tamil-blockbuster-has-broken-1.500732315',
    note: 'Gulf News, 2 Nov 2026: on the third weekend Jailer 2 moved past PK (₹769 cr) and Chhaava (₹807 cr); worldwide ~₹808 cr on day 18.',
  },
  {
    url: 'https://www.koimoi.com/box-office/jailer-2-worldwide-box-office-day-37-beats-chhaava-to-achieve-its-final-global-milestone/',
    note: 'Koimoi, 8 Nov 2026: Jailer 2 worldwide ₹828.07 cr surpassed Chhaava ₹827.06 cr, 15th highest-grossing Indian film at that count.',
  },
];

export const lexicon: Record<string, string> = {
  rajinikanth: 'रजनीकांत',
  jailer: 'जेलर',
  tamil: 'तमिल',
  koimoi: 'कॉइमॉइ',
  sacnilk: 'सकनिल्क',
  record: 'रिकॉर्ड',
  proven: 'प्रूवन',
  hit: 'हिट',
  sequel: 'सीक्वल',
  business: 'बिज़नेस',
  chhaava: 'छावा',
};

const RAJINI = {
  src: 'shorts/jailer2-biggest/stills/rajini.jpg',
  film: 'Rajinikanth',
  credit: 'Dani Charles, Silverscreen Media / Wikimedia Commons (CC BY-SA 3.0)',
  aspect: 1200 / 1800,
  focus: '50% 25%',
};
const JAILER2 = {
  src: 'shorts/jailer2-biggest/stills/jailer2.jpg',
  film: 'Jailer 2',
  year: 2026,
  credit: 'Sun Pictures (poster via TMDB)',
  aspect: 2000 / 3000,
  focus: '50% 55%',
};
const TWO = {
  src: 'shorts/jailer2-biggest/stills/two.jpg',
  film: '2.0',
  year: 2018,
  credit: 'Lyca Productions (poster via TMDB)',
  aspect: 1463 / 2048,
  focus: '50% 30%',
};
export const plan: FunFactsPlan = {
  design: 'v2',
  palette: 'marquee',
  kicker: 'Mental Facts #2',
  hook: {
    lines: ['hook'],
    headline: 'Tamil की सबसे बड़ी\nfilm बन गई',
    accent: ['सबसे बड़ी'],
    still: RAJINI,
    cuts: [{...JAILER2, word: 'Jailer'}],
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'पहली Tamil film:\n₹800 करोड़ पार',
      accent: ['₹800'],
      layout: 'number',
      number: {word: '800', value: 800, prefix: '₹', suffix: ' करोड़', label: 'worldwide · Koimoi ~₹835 cr'},
      still: JAILER2,
      react: {word: 'पार', expression: 'shock'},
    },
    {
      lines: ['f2'],
      headline: 'पुराना record:\n2.0, ₹691 करोड़',
      accent: ['2.0'],
      layout: 'print',
      still: TWO,
      pop: {word: '8', text: '8 YEARS'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'अपना ही record\nतोड़ दिया',
    accent: ['अपना'],
    still: TWO,
    cuts: [{...RAJINI, word: 'तोड़', replace: true}],
    react: {word: 'तोड़', expression: 'wink'},
  },
  take: {
    lines: ['take'],
    headline: 'Sequel अब\nsafest business',
    accent: ['Sequel'],
    still: JAILER2,
  },
  loop: {
    lines: ['loop'],
    headline: 'Chhaava से भी\nआगे निकल गई',
    accent: ['Chhaava'],
  },
  // Loop returns to the hook still (Rajinikanth) so a replay reads as one shot.
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Mental Facts #2: Jailer 2 सबसे बड़ी Tamil film बन गई #shorts',
  altTitles: [
    'Rajinikanth ने अपना ही 2.0 record तोड़ दिया? #shorts',
    'Jailer 2 ने 2.0 और Chhaava दोनों पीछे छोड़ दिए #shorts',
  ],
  description: `Mental Facts from Movie Idiots #2. Rajinikanth की Jailer 2 (Nelson Dilipkumar, 15 Oct 2026) Sacnilk और Hindustan Times के मुताबिक 2.0 (करीब ₹691 करोड़ worldwide) को पीछे छोड़कर सबसे बड़ी Tamil film बन गई, और India Today के मुताबिक पहली Tamil film है जिसने ₹800 करोड़ पार किए. Koimoi के 17 Nov 2026 tracker पर worldwide करीब ₹835 करोड़ है. 2.0 (2018) भी Rajinikanth की film थी. Gulf News और Koimoi के मुताबिक Jailer 2 ने Chhaava को भी पार किया. Box office आंकड़े trackers के estimates हैं और बदल सकते हैं.

Sources:
Jailer 2 box office Rs 800 crore, India Today, 2 Nov 2026 — https://www.indiatoday.in/movies/regional-cinema/story/jailer-2-box-office-rs-800-crore-highest-grossing-tamil-film-20-rajinikanth-3030391-2026-11-02
Jailer 2 Day Wise Box Office Collection, Koimoi, 17 Nov 2026 — https://www.koimoi.com/box-office/daily-breakdown/jailer-2-day-wise-box-office-collection/
Jailer 2 highest-grossing Tamil film, Hindustan Times, 26 Oct 2026 — https://www.hindustantimes.com/entertainment/tamil-cinema/jailer-2-worldwide-box-office-collection-rajinikanth-starrer-is-the-highest-grossing-tamil-film-ever-kollywoods-first-700-crore-grosser-beats-20-101792989632642.html
2.0 Box Office Collection, Sacnilk — https://www.sacnilk.com/news/20_Box_Office_Collection_All_Language_India_Overseas_Worldwide
Rajinikanth’s Jailer 2 beats Chhava, Gulf News, 2 Nov 2026 — https://gulfnews.com/entertainment/rajinikanths-jailer-2-beats-chhava-all-the-records-the-tamil-blockbuster-has-broken-1.500732315
Jailer 2 beats Chhaava, Koimoi, 8 Nov 2026 — https://www.koimoi.com/box-office/jailer-2-worldwide-box-office-day-37-beats-chhaava-to-achieve-its-final-global-milestone/

Movie Idiots.

#MentalFacts #Jailer2 #Rajinikanth #TamilCinema #BoxOffice #HindiShorts #MovieIdiots`,
  tags: [
    'mental facts',
    'jailer 2',
    'jailer 2 box office',
    'rajinikanth',
    'jailer 2 biggest tamil film',
    '2.0 box office',
    'chhaava',
    'tamil box office',
    'hindi shorts',
    'movie idiots',
  ],
  settings: {
    category: 'Film & Animation',
    language: 'Hindi',
    madeForKids: false,
    visibility: 'Private',
    alteredContent: 'No (stylised original animation, not realistic)',
    audience: 'Not made for kids',
  },
};

// "Did you know?" Short, design v2. Hook: did Netflix pay ₹88 crore for Suriya's ₹30 crore film Scene?
// Both figures are trade reports (Sacnilk, Filmibeat citing BoxOfficeX); ₹30 cr excludes Suriya's fee.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'scene-netflix';
export const title = 'Suriya की ₹30 करोड़ की film को Netflix ने ₹88 करोड़ दिए? #shorts';
export const format = 'fun-facts' as const;
export const topic = 'suriya';
export const music = 'neon-bhairav';
export const honorific = true;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: 'Did Netflix pay ₹88 crore for Suriya’s ₹30 crore film?',
    text: 'Suriya की ₹30 करोड़ की film को Netflix ने ₹88 करोड़ दिए?',
    say: 'सूर्या की तीस करोड़ की फ़िल्म को नेटफ़्लिक्स ने अठासी करोड़ दिए?',
    delivery: {emotion: 'curious'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [0, 1],
    en: 'Suriya’s Scene came to theatres this week, from Aavesham director Jithu Madhavan.',
    text: 'Suriya की Scene इसी हफ़्ते theatres में आई है, director हैं Aavesham वाले Jithu Madhavan.',
    say: 'सूर्या की सीन इसी हफ़्ते थिएटर्स में आई है, डायरेक्टर हैं आवेशम वाले जीतू माधवन।',
    delivery: {emotion: 'storytelling'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [0, 1],
    en: 'But reports say its budget, without Suriya’s fee, is only about ₹30 crore.',
    text: 'पर reports के मुताबिक़ इसका budget, Suriya की fees छोड़कर, सिर्फ़ करीब ₹30 करोड़ है.',
    say: 'पर रिपोर्ट्स के मुताबिक़ इसका बजट, सूर्या की फ़ीस छोड़कर, सिर्फ़ क़रीब तीस करोड़ है।',
    delivery: {emotion: 'conspiratorial'},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [0, 1],
    en: 'And Netflix reportedly bought its streaming rights for ₹88 crore, almost three times the budget.',
    text: 'और Netflix ने इसके streaming rights reportedly ₹88 करोड़ में लिए, यानी budget का करीब तीन गुना.',
    say: 'और नेटफ़्लिक्स ने इसके स्ट्रीमिंग राइट्स रिपोर्टेडली अठासी करोड़ में लिए, यानी बजट का क़रीब तीन गुना।',
    delivery: {emotion: 'storytelling', cues: [{word: 'तीन', tag: 'surprised'}]},
  },
  {
    id: 'loop',
    role: 'loop',
    en: 'A ₹30 crore film, an ₹88 crore deal?',
    text: '₹30 करोड़ की film, ₹88 करोड़ का deal?',
    say: 'तीस करोड़ की फ़िल्म, अठासी करोड़ की डील?',
    delivery: {emotion: 'playful'},
  },
];

export const sources = [
  {
    url: 'https://www.sacnilk.com/news/suriya-starrer-scene-reportedly-fetches-88-cr-from-netflix-nearly-3x-its-production-budget',
    note: 'Sacnilk, Nov 2026: Netflix acquired Scene\'s streaming rights; "industry buzz suggests that the deal could be worth around ₹88 crore"; "reportedly mounted at a budget of around ₹30 crore excluding Suriya\'s remuneration"; "nearly three times". Director Jithu Madhavan (Romancham, Aavesham). Release 6 Nov 2026.',
  },
  {
    url: 'https://www.filmibeat.com/tamil/news/2026/scene-cast-salary-how-much-did-suriya-nazriya-nazim-naslen-and-jithu-madhavan-charge-for-the-film-536851.html',
    note: 'Filmibeat, Nov 2026 (citing BoxOfficeX estimates): "₹30 crore towards base production costs, excluding Suriya\'s remuneration"; "a reported ₹88 crore Netflix digital rights deal". Figures not officially confirmed.',
  },
];

export const lexicon: Record<string, string> = {
  suriya: 'सूर्या',
  film: 'फ़िल्म',
  netflix: 'नेटफ़्लिक्स',
  scene: 'सीन',
  theatres: 'थिएटर्स',
  director: 'डायरेक्टर',
  aavesham: 'आवेशम',
  jithu: 'जीतू',
  madhavan: 'माधवन',
  reports: 'रिपोर्ट्स',
  budget: 'बजट',
  fees: 'फ़ीस',
  streaming: 'स्ट्रीमिंग',
  rights: 'राइट्स',
  reportedly: 'रिपोर्टेडली',
  deal: 'डील',
};

const JAIL = {src: 'shorts/scene-netflix/stills/still.jpg', film: 'Scene', year: 2026, credit: 'Zhagaram Studios / 2D Entertainment (via Sacnilk)', aspect: 1, focus: '52% 50%'};
const POSTER = {src: 'shorts/scene-netflix/stills/poster.jpg', film: 'Scene', year: 2026, credit: 'Zhagaram Studios / 2D Entertainment (via Filmibeat)', aspect: 1, focus: '0% 40%'};
const SURIYA = {src: 'shorts/scene-netflix/stills/suriya.jpg', film: 'Suriya', credit: 'Bollywood Hungama / Wikimedia Commons (CC BY 3.0)', aspect: 585 / 879, focus: '50% 25%'};

export const plan: FunFactsPlan = {
  kicker: 'Did you know?',
  design: 'v2',
  palette: 'lagoon',
  hook: {
    lines: ['hook'],
    headline: 'Netflix ने ₹88\nकरोड़ दिए?',
    accent: ['₹88'],
    still: POSTER,
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'Aavesham वाले\ndirector की film',
      accent: ['Aavesham'],
      layout: 'print',
      still: JAIL,
    },
    {
      lines: ['f2'],
      headline: 'Budget सिर्फ़\n₹30 करोड़',
      accent: ['₹30'],
      layout: 'number',
      number: {word: '₹30', value: 30, prefix: '₹', suffix: ' करोड़', label: 'reported budget, Suriya की fees के बिना'},
      still: SURIYA,
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'Netflix deal:\nbudget का 3 गुना',
    accent: ['3'],
    still: POSTER,
  },
  loop: {lines: ['loop']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Suriya की ₹30 करोड़ की film को Netflix ने ₹88 करोड़ दिए? #shorts',
  altTitles: [
    'Suriya की Scene का Netflix deal budget का 3 गुना? #shorts',
    'Scene: ₹30 करोड़ का budget, ₹88 करोड़ का Netflix deal? #shorts',
  ],
  description: `Suriya की Scene (director Jithu Madhavan, Aavesham और Romancham वाले) 6 November 2026 को release हुई. Sacnilk और Filmibeat (BoxOfficeX के estimates) के मुताबिक़ film का base budget, Suriya की fees छोड़कर, करीब ₹30 करोड़ है, और Netflix ने streaming rights reportedly करीब ₹88 करोड़ में लिए. ये figures officially confirm नहीं हैं.

Sources:
Suriya starrer Scene reportedly fetches ₹88 Cr from Netflix, Sacnilk (November 2026) — https://www.sacnilk.com/news/suriya-starrer-scene-reportedly-fetches-88-cr-from-netflix-nearly-3x-its-production-budget
Scene cast salary, Filmibeat (November 2026) — https://www.filmibeat.com/tamil/news/2026/scene-cast-salary-how-much-did-suriya-nazriya-nazim-naslen-and-jithu-madhavan-charge-for-the-film-536851.html

Movie Idiots.

#Scene #Suriya #JithuMadhavan #Netflix #TamilCinema #HindiShorts #MovieIdiots`,
  tags: [
    'scene', 'scene movie', 'suriya', 'suriya scene', 'jithu madhavan', 'scene netflix', 'scene budget',
    'nazriya', 'naslen', 'tamil cinema', 'hindi shorts', 'movie idiots',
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

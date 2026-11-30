// "Did you know?" Short, design v2, shape `versus`. Mental Facts #1 (19 Nov 2026, 19:00).
// Diwali clash, 6 Nov 2026: Nayanthara's Mookuthi Amman 2 (reported budget ₹90-100 cr) vs Suriya's Scene. Figures are
// tracker estimates as of 15-16 Nov (Sacnilk, Koimoi); the narration rounds them and says "reports" for the budget.
// Title and take chosen by the owner (17 Nov 2026). Box office only: no comment on the film's mythology (no religion).
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'mookuthi-flop';
export const title = 'Mental Facts #1: Nayanthara की ₹100 करोड़ की film का हाल देखो #shorts';
export const format = 'fun-facts' as const;
export const topic = 'mookuthi';
export const music = 'mass-entry';
export const honorific = true;
// Name both sides, then the big budget, the small number, the first film's history, and the other side's total.
export const shape = 'versus' as const;
export const ending = 'ask' as const;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: 'Diwali clash: Nayanthara versus Suriya.',
    text: 'Diwali की टक्कर: Nayanthara बनाम Suriya.',
    say: 'दिवाली की टक्कर: नयनतारा बनाम सूर्या।',
    delivery: {emotion: 'excited'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [0, 1],
    en: 'Nayanthara\'s Mookuthi Amman 2 reportedly cost ninety to one hundred crore rupees.',
    text: 'Reports के मुताबिक, Nayanthara की Mookuthi Amman 2 का budget 90 से 100 करोड़ था.',
    say: 'रिपोर्ट्स के मुताबिक, नयनतारा की मूकुत्ती अम्मन टू का बजट नब्बे से सौ करोड़ था।',
    delivery: {emotion: 'matter-of-fact'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [1, 2],
    en: 'In ten days, its India net was just twenty crore. About twenty percent of the budget.',
    text: '10 दिन में India net? सिर्फ़ 20 करोड़ रहा. यानी budget का करीब 20 percent ही निकला.',
    say: 'दस दिन में इंडिया नेट? सिर्फ़ बीस करोड़ रहा। यानी बजट का करीब बीस परसेंट ही निकला।',
    delivery: {emotion: 'tense', cues: [{word: 'सिर्फ़', tag: 'emphasis'}]},
  },
  {
    id: 'f3',
    role: 'tension',
    source: 3,
    en: 'And the first Mookuthi Amman? In 2020 it went straight to OTT, and critics liked it.',
    text: 'और पहली Mookuthi Amman? 2020 में सीधे OTT पर आई थी, और critics को पसंद आई थी.',
    say: 'और पहली मूकुत्ती अम्मन? दो हज़ार बीस में सीधे ओटीटी पर आई थी, और क्रिटिक्स को पसंद आई थी।',
    delivery: {emotion: 'curious'},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [4, 5],
    en: 'Suriya\'s Scene came out the same day, and made about two hundred and forty-eight crore worldwide in eleven days.',
    text: 'उसी दिन आई Suriya की Scene ने 11 दिन में करीब 248 करोड़ worldwide कमा लिए.',
    say: 'उसी दिन आई सूर्या की सीन ने ग्यारह दिन में करीब दो सौ अड़तालीस करोड़ वर्ल्डवाइड कमा लिए।',
    delivery: {emotion: 'amused', cues: [{word: '248', tag: 'emphasis'}]},
  },
  {
    id: 'take',
    role: 'take',
    approved: true,
    en: 'In my view, a sequel doesn\'t run on a name alone. Every franchise should learn that.',
    text: 'मेरे हिसाब से, सिर्फ़ नाम के भरोसे sequel नहीं चलता. और ये बात हर franchise को सीखनी चाहिए.',
    say: 'मेरे हिसाब से, सिर्फ़ नाम के भरोसे सीक्वल नहीं चलता। और ये बात हर फ़्रैंचाइज़ को सीखनी चाहिए।',
    delivery: {emotion: 'serious'},
  },
  {
    id: 'loop',
    role: 'loop',
    en: 'Our idiots, you tell me: hit or flop?',
    text: 'हमारे idiots, आप बताओ: hit या flop?',
    say: 'हमारे इडियट्स, आप बताओ: हिट या फ़्लॉप?',
    delivery: {emotion: 'playful'},
  },
];

export const sources = [
  {url: 'https://en.wikipedia.org/wiki/Mookuthi_Amman_2', note: 'Directed by Sundar C, starring Nayanthara; released 6 November 2026 (Diwali); budget ₹90-100 crore; mostly negative reviews, "inferior to its predecessor", "subsequently considered a box-office bomb".'},
  {url: 'https://www.koimoi.com/box-office/mookuthi-amman-2-box-office-nayantharas-film-recovers-just-20-of-its-budget-after-10-days/', note: 'Koimoi, ~16 Nov 2026: after 10 days, 20.13 crore net in India; recovered only 20.13% of its budget.'},
  {url: 'https://www.sacnilk.com/quicknews/Mookuthi_Amman_2_2026_Box_Office_Collection_Day_10', note: 'Sacnilk: Day 10 (15 Nov) ₹84 L net; India net ₹20.09 Cr, India gross ₹22.25 Cr.'},
  {url: 'https://en.wikipedia.org/wiki/Mookuthi_Amman', note: 'Mookuthi Amman (2020), Nayanthara and RJ Balaji; released on Disney+ Hotstar on 14 November 2020 after a theatrical release was cancelled due to COVID-19; positive reviews.'},
  {url: 'https://www.sacnilk.com/quicknews/Scene_2026_Box_Office_Collection_Day_11', note: 'Sacnilk: Scene worldwide gross ₹247.85 Cr after Day 11 (16 Nov); India net ₹139.35 Cr; overseas ₹86 Cr.'},
  {url: 'https://www.theweek.in/news/entertainment/2026/11/16/suriya-scene-box-office-collection-day-eleven-250-crore.html', note: 'The Week, 16 Nov 2026: Scene nearing the ₹250-crore worldwide mark after 11 days.'},
];

export const lexicon: Record<string, string> = {
  diwali: 'दिवाली',
  nayanthara: 'नयनतारा',
  suriya: 'सूर्या',
  reports: 'रिपोर्ट्स',
  mookuthi: 'मूकुत्ती',
  amman: 'अम्मन',
  budget: 'बजट',
  india: 'इंडिया',
  net: 'नेट',
  percent: 'परसेंट',
  ott: 'ओटीटी',
  critics: 'क्रिटिक्स',
  scene: 'सीन',
  worldwide: 'वर्ल्डवाइड',
  sequel: 'सीक्वल',
  franchise: 'फ़्रैंचाइज़',
  idiots: 'इडियट्स',
  hit: 'हिट',
  flop: 'फ़्लॉप',
};

const NAYAN = {src: 'shorts/mookuthi-flop/stills/nayanthara.jpg', film: 'Nayanthara', year: 2026, credit: 'Reaaaan / Wikimedia Commons (CC0)', aspect: 1122 / 1402, focus: '50% 30%'};
const SURIYA = {src: 'shorts/mookuthi-flop/stills/suriya.jpg', film: 'Suriya', credit: 'Bollywood Hungama / Wikimedia Commons (CC BY 3.0)', aspect: 585 / 879, focus: '50% 25%'};
const MA2 = {src: 'shorts/mookuthi-flop/stills/ma2-poster.jpg', film: 'Mookuthi Amman 2', year: 2026, credit: 'Vels Film International', aspect: 2000 / 3000, focus: '50% 25%'};
const MA1 = {src: 'shorts/mookuthi-flop/stills/ma1-poster.jpg', film: 'Mookuthi Amman', year: 2020, credit: 'Vels Film International', aspect: 2 / 3, focus: '50% 30%'};
const SCENE = {src: 'shorts/mookuthi-flop/stills/scene-poster.jpg', film: 'Scene', year: 2026, credit: 'Zhagaram Studios / 2D Entertainment', aspect: 1, focus: '0% 40%'};
const SCENE_STILL = {src: 'shorts/mookuthi-flop/stills/scene-still.jpg', film: 'Scene', year: 2026, credit: 'Zhagaram Studios / 2D Entertainment', aspect: 1, focus: '52% 50%'};

export const plan: FunFactsPlan = {
  design: 'v2',
  palette: 'velvet',
  kicker: 'Mental Facts #1',
  hook: {
    lines: ['hook'],
    headline: 'Nayanthara बनाम\nSuriya: कौन जीता?',
    accent: ['बनाम'],
    still: NAYAN,
    cuts: [{...SURIYA, word: 'Suriya.'}],
  },
  facts: [
    {lines: ['f1'], headline: 'Budget:\n₹90-100 करोड़', accent: ['करोड़'], still: MA2},
    {
      lines: ['f2'],
      headline: '10 दिन में\nसिर्फ़ ₹20 करोड़',
      accent: ['₹20'],
      layout: 'number',
      number: {word: '20', value: 20, prefix: '₹', suffix: ' करोड़', label: 'India net, 10 दिन'},
      still: MA2,
      react: {word: 'percent', expression: 'shock'},
    },
    {lines: ['f3'], headline: 'पहली film:\nसीधे OTT पर', accent: ['OTT'], still: MA1},
  ],
  payoff: {lines: ['payoff'], headline: 'Scene: ₹248 करोड़\n11 दिन में', accent: ['₹248'], still: SCENE, cuts: [{...SCENE_STILL, word: 'worldwide'}], react: {word: 'कमा', expression: 'shock'}},
  take: {lines: ['take'], headline: 'नाम से sequel\nनहीं चलता', accent: ['sequel'], still: MA2},
  loop: {lines: ['loop'], headline: 'आप बताओ:\nhit या flop?', accent: ['hit']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Mental Facts #1: Nayanthara की ₹100 करोड़ की film का हाल देखो #shorts',
  altTitles: [
    'Suriya vs Nayanthara: Diwali clash किसने जीता? #shorts',
    '₹248 करोड़ vs ₹20 करोड़: Suriya vs Nayanthara #shorts',
  ],
  description: `Mental Facts from Movie Idiots #1. Diwali (6 November 2026) पर Nayanthara की Mookuthi Amman 2 और Suriya की Scene एक साथ आईं. Mookuthi Amman 2 का budget reports के मुताबिक ₹90-100 करोड़ था; Sacnilk और Koimoi के मुताबिक 10 दिन में India net करीब ₹20 करोड़ रहा, यानी budget का करीब 20%. पहली Mookuthi Amman (2020) COVID की वजह से सीधे Disney+ Hotstar पर आई थी और critics को पसंद आई थी. उसी दिन आई Scene ने Sacnilk के मुताबिक 11 दिन में करीब ₹248 करोड़ worldwide कमाए. Box office आंकड़े trackers के estimates हैं और बदल सकते हैं.

Sources:
Mookuthi Amman 2, Wikipedia — https://en.wikipedia.org/wiki/Mookuthi_Amman_2
Mookuthi Amman 2 Box Office: Recovers Just 20% Of Its Budget After 10 Days, Koimoi — https://www.koimoi.com/box-office/mookuthi-amman-2-box-office-nayantharas-film-recovers-just-20-of-its-budget-after-10-days/
Mookuthi Amman 2 Box Office Collection Day 10, Sacnilk — https://www.sacnilk.com/quicknews/Mookuthi_Amman_2_2026_Box_Office_Collection_Day_10
Mookuthi Amman, Wikipedia — https://en.wikipedia.org/wiki/Mookuthi_Amman
Scene Box Office Collection Day 11, Sacnilk — https://www.sacnilk.com/quicknews/Scene_2026_Box_Office_Collection_Day_11
Scene Day 11 Box Office Collection, The Week — https://www.theweek.in/news/entertainment/2026/11/16/suriya-scene-box-office-collection-day-eleven-250-crore.html

Movie Idiots.

#MentalFacts #Nayanthara #Suriya #MookuthiAmman2 #Scene #BoxOffice #HindiShorts #MovieIdiots`,
  tags: ['mental facts', 'mental facts movie idiots', 'nayanthara', 'mookuthi amman 2', 'mookuthi amman 2 box office', 'suriya', 'scene box office', 'suriya scene', 'diwali clash 2026', 'tamil box office', 'box office hindi', 'hindi shorts', 'movie idiots'],
  settings: {
    category: 'Film & Animation',
    language: 'Hindi',
    madeForKids: false,
    visibility: 'Private',
    alteredContent: 'No (stylised original animation, not realistic)',
    audience: 'Not made for kids',
  },
};

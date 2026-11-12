// "Did you know?" Short, design v2. Hook: did SRK's King earn ₹665 crore before release?
// Answer: those are pre-release deals (theatrical, overseas, Netflix, music, satellite), not box office or profit.
// Facts: Pinkvilla exclusive (2 Nov 2026), Sacnilk (2 Nov 2026, citing Pinkvilla). All figures are trade reports.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'king-665';
export const title = 'SRK की King ने release से पहले ₹665 करोड़ कमा लिए? #shorts';
export const format = 'fun-facts' as const;
export const topic = 'srk';
export const music = 'mass-entry';
export const honorific = true;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: 'Did SRK’s King make ₹665 crore before release?',
    text: 'SRK की King ने release से पहले ₹665 करोड़ कमा लिए?',
    say: 'एस आर के की किंग ने रिलीज़ से पहले छह सौ पैंसठ करोड़ कमा लिए?',
    delivery: {emotion: 'curious'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [0, 1],
    en: 'King’s budget was first ₹200 crore, and it grew to about ₹400 crore.',
    text: 'King का budget पहले ₹200 करोड़ था, जो बढ़कर करीब ₹400 करोड़ हो गया.',
    say: 'किंग का बजट पहले दो सौ करोड़ था, जो बढ़कर क़रीब चार सौ करोड़ हो गया।',
    delivery: {emotion: 'storytelling'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [0, 1],
    en: 'But theatre, overseas, Netflix and music deals are reportedly worth ₹665 crore.',
    text: 'पर theatre, overseas, Netflix और music के deals reportedly ₹665 करोड़ के हो चुके हैं.',
    say: 'पर थिएटर, ओवरसीज़, नेटफ़्लिक्स और म्यूज़िक के डील्स रिपोर्टेडली छह सौ पैंसठ करोड़ के हो चुके हैं।',
    delivery: {emotion: 'conspiratorial', cues: [{word: '₹665', tag: 'surprised'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [0, 1],
    en: 'So before release, the deals already beat the cost by ₹225 crore. But these are deals, not profit yet.',
    text: 'यानी release से पहले ही deals, खर्च से ₹225 करोड़ ज़्यादा. पर ये अभी deals हैं, profit नहीं.',
    say: 'यानी रिलीज़ से पहले ही डील्स, ख़र्च से दो सौ पच्चीस करोड़ ज़्यादा। पर ये अभी डील्स हैं, प्रॉफ़िट नहीं।',
    delivery: {emotion: 'storytelling', cues: [{word: 'profit', tag: 'serious'}]},
  },
  {
    id: 'loop',
    role: 'loop',
    en: '₹665 crore... before release?',
    text: '₹665 करोड़... release से पहले?',
    say: 'छह सौ पैंसठ करोड़... रिलीज़ से पहले?',
    delivery: {emotion: 'playful'},
  },
];

export const sources = [
  {
    url: 'https://www.pinkvilla.com/entertainment/box-office/exclusive-shah-rukh-khan-commands-market-like-a-king-pre-release-economics-revealed-1406236',
    note: 'Pinkvilla exclusive, 2 Nov 2026: King made "at a staggering Rs. 400 crore approx", "initially budgeted at Rs. 200 crore"; overseas MG Rs 175 cr (Phars), domestic theatrical advance Rs 250 cr (Pen Marudhar), Netflix base Rs 150 cr, music "a record Rs. 65 crore", satellite Rs 25 cr; "All these add up to Rs. 665 crore in recoveries." About Rs 40 cr release expenses.',
  },
  {
    url: 'https://www.sacnilk.com/news/shah-rukh-khans-king-commands-the-market-like-a-king-as-pre-release-deals-reach-665-crore',
    note: 'Sacnilk, 2 Nov 2026 (citing Pinkvilla): reported Rs 665 cr "already exceeds the estimated ₹400 crore production cost and ₹40 crore release expenditure by ₹225 crore"; "should not be treated as certified profit". Release 24 Dec 2026.',
  },
];

export const lexicon: Record<string, string> = {
  srk: 'एस आर के',
  king: 'किंग',
  release: 'रिलीज़',
  budget: 'बजट',
  theatre: 'थिएटर',
  overseas: 'ओवरसीज़',
  netflix: 'नेटफ़्लिक्स',
  music: 'म्यूज़िक',
  deals: 'डील्स',
  reportedly: 'रिपोर्टेडली',
  profit: 'प्रॉफ़िट',
};

const FIRST = {src: 'shorts/king-665/stills/first-look.jpg', film: 'King', year: 2026, credit: 'Red Chillies Entertainment / Marflix (via Sacnilk)', aspect: 1, focus: '50% 35%'};
const TITLE = {src: 'shorts/king-665/stills/title.png', film: 'King', year: 2026, credit: 'Red Chillies Entertainment / Marflix (via Pinkvilla)', aspect: 1280 / 720, focus: '50% 40%'};

export const plan: FunFactsPlan = {
  kicker: 'Did you know?',
  design: 'v2',
  palette: 'marquee',
  hook: {
    lines: ['hook'],
    headline: 'King ने release से\nपहले ₹665 करोड़ कमाए?',
    accent: ['₹665'],
    still: FIRST,
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'Budget हुआ\nदोगुना',
      accent: ['दोगुना'],
      layout: 'number',
      number: {word: '₹400', value: 400, prefix: '₹', suffix: ' करोड़', label: 'King का reported budget (पहले ₹200 cr)'},
      still: TITLE,
    },
    {
      lines: ['f2'],
      headline: 'Deals पहले ही\nपक्के',
      accent: ['पक्के'],
      layout: 'ticket',
      ticket: {word: 'Netflix', title: 'KING', figure: '₹665 करोड़', sub: 'pre-release deals (reported)'},
      still: FIRST,
      pop: {word: '₹665', text: '₹665 CR'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'खर्च से ₹225 करोड़\nज़्यादा, पर profit नहीं',
    accent: ['₹225'],
    still: TITLE,
  },
  loop: {lines: ['loop']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'SRK की King ने release से पहले ₹665 करोड़ कमा लिए? #shorts',
  altTitles: [
    'King के deals ₹665 करोड़ के, release से पहले? #shorts',
    'SRK की King का budget ₹400 करोड़, deals ₹665 करोड़? #shorts',
  ],
  description: `Shah Rukh Khan की King (director Siddharth Anand, release 24 December 2026) का budget reportedly ₹200 करोड़ से बढ़कर करीब ₹400 करोड़ हो गया. Pinkvilla के मुताबिक़ release से पहले के deals: India theatrical ₹250 करोड़ (Pen Marudhar), overseas ₹175 करोड़ (Phars Films), Netflix ₹150 करोड़, music ₹65 करोड़, satellite ₹25 करोड़. कुल ₹665 करोड़. ये reported deal values हैं, box office या profit नहीं.

Sources:
Shah Rukh Khan commands market like a King, pre-release economics revealed, Pinkvilla (2 November 2026) — https://www.pinkvilla.com/entertainment/box-office/exclusive-shah-rukh-khan-commands-market-like-a-king-pre-release-economics-revealed-1406236
King's pre-release deals reach ₹665 crore, Sacnilk (2 November 2026) — https://www.sacnilk.com/news/shah-rukh-khans-king-commands-the-market-like-a-king-as-pre-release-deals-reach-665-crore

Movie Idiots.

#King #ShahRukhKhan #SRK #SiddharthAnand #Bollywood #HindiShorts #MovieIdiots`,
  tags: [
    'king', 'king movie', 'shah rukh khan', 'srk', 'king budget', 'king pre release business', 'king 665 crore',
    'king netflix', 'siddharth anand', 'bollywood box office', 'hindi shorts', 'movie idiots',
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

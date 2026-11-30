// Mental Facts #10. Dhanush's OM (Chapter 1: Udhiram / O.M: Operation Mole), released 20 Nov 2026: career-best
// opening weekend (~₹85 cr worldwide, Sacnilk 23 Nov; Deccan Herald quotes a ₹101.7 cr poster, not used), but
// weak word of mouth; after six days the Tamil Nadu distributor share is ~₹16 cr against reportedly ₹30 cr rights
// (53%, Sacnilk 26 Nov). Day-wise India net from The Open Press (26 Nov). Follow-up to `om-dhanush` (12 Nov).
// Topic and take ("Hit या flop, Monday बताएगा") picked by the owner on 27 Nov 2026.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'om-flop';
export const title = 'Mental Facts #10: Dhanush की सबसे बड़ी opening, फिर भी recovery आधी?';
export const format = 'fun-facts' as const;
export const topic = 'dhanush';
export const music = 'neon-bhairav';
export const honorific = true;
export const shape = 'myth' as const;
export const ending = 'ask' as const;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    source: 0,
    en: "Dhanush's career-best opening, so a hit? Not necessarily.",
    text: 'Dhanush की career-best opening, तो hit? ज़रूरी नहीं.',
    delivery: {emotion: 'knowing', cues: [{word: 'ज़रूरी', tag: 'pause'}]},
  },
  {
    id: 'f1',
    role: 'setup',
    source: 0,
    en: "OM made about 85 crore worldwide in three days. Sacnilk says that beats even Kuberaa's 78 crore.",
    text: 'OM ने तीन दिन में दुनिया भर से करीब 85 करोड़ कमाए. Sacnilk के हिसाब से ये Kuberaa के 78 करोड़ से भी आगे है.',
    delivery: {emotion: 'impressed'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: 2,
    en: 'But word of mouth was weak: about 16 crore net on Sunday, just 4 on Wednesday.',
    text: 'लेकिन word of mouth कमज़ोर था: Sunday को करीब 16 करोड़ net, Wednesday को बस 4.',
    delivery: {emotion: 'deflated', cues: [{word: 'बस', tag: 'emphasis'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: 1,
    en: 'In fact, Tamil Nadu rights reportedly sold for 30 crore. In six days the distributor share there was about 16 crore, just over half.',
    text: 'असल में, Tamil Nadu के rights reportedly 30 करोड़ में बिके थे. छह दिन में वहां distributor share करीब 16 करोड़ रहा, यानी आधे से थोड़ा ज़्यादा.',
    delivery: {emotion: 'grave'},
  },
  {
    id: 'take',
    role: 'take',
    approved: true,
    en: 'The way I see it, hit or flop, Monday will tell.',
    text: 'मेरे हिसाब से, hit या flop, ये Monday बताएगा.',
    delivery: {emotion: 'wry'},
  },
  {
    id: 'loop',
    role: 'loop',
    source: 1,
    en: 'It has already crossed 100 crore worldwide. Our idiots: OM, hit or flop?',
    text: 'वैसे worldwide सौ करोड़ तो पार हो चुके हैं. हमारे idiots, OM: hit या flop?',
    delivery: {emotion: 'playful', music: 'swell'},
  },
];

export const sources = [
  {
    url: 'https://www.sacnilk.com/news/om-chapter-1-udhiram-opening-weekend-box-office-becomes-dhanushs-career-best-with-85-crore-worldwide',
    note: 'Sacnilk, 23 Nov 2026: "collects ₹85.30 crore worldwide in three days"; India net ₹50.25 cr; beats Kuberaa (~₹78 cr WW) and Tere Ishk Mein (~₹68 cr) for "a new career-best opening weekend"; "despite weak word of mouth"; "mixed-to-negative audience reactions". Released 20 Nov 2026; dir. Rajkumar Periasamy; Dhanush, Mammootty, Sai Pallavi.',
  },
  {
    url: 'https://www.sacnilk.com/news/dhanushs-om-box-office-recovers-just-53-of-reported-tamil-nadu-rights-value-as-overseas-business-slows-down',
    note: 'Sacnilk, 26 Nov 2026: TN rights "acquired by AGS Entertainment for ₹30 crore" (reportedly); "distributor share of approximately ₹16 crore" after six days, "just over 53%"; worldwide "an estimated ₹106.25 crore"; "₹100 crore club may not be enough to ensure a profitable venture for its distributors".',
  },
  {
    url: 'https://theopenpress.in/article/om-chapter-1-udhiram-box-office-collection-day-6-worldwide',
    note: 'The Open Press, 26 Nov 2026: India net day-wise D1 (Fri 20 Nov) ₹18.10 cr, D2 ₹15.75, D3 (Sun) ₹15.90, D4 ₹6.30, D5 ₹5.40, D6 (Wed 25 Nov) ₹4.10; total ₹65.55 cr net; worldwide ₹106.25 cr.',
  },
];

export const lexicon: Record<string, string> = {
  dhanush: 'धनुष',
  opening: 'ओपनिंग',
  film: 'फ़िल्म',
  hit: 'हिट',
  om: 'ओम',
  sacnilk: 'सैकनिल्क',
  kuberaa: 'कुबेरा',
  word: 'वर्ड',
  of: 'ऑफ़',
  mouth: 'माउथ',
  sunday: 'संडे',
  career: 'करियर',
  best: 'बेस्ट',
  share: 'शेयर',
  net: 'नेट',
  wednesday: 'वेडनेसडे',
  tamil: 'तमिल',
  nadu: 'नाडु',
  rights: 'राइट्स',
  reportedly: 'रिपोर्टेडली',
  distributor: 'डिस्ट्रीब्यूटर',
  flop: 'फ़्लॉप',
  monday: 'मंडे',
  worldwide: 'वर्ल्डवाइड',
  idiots: 'इडियट्स',
};

const DHANUSH = {src: 'shorts/om-flop/stills/dhanush.jpg', film: 'Dhanush', credit: 'Dani Charles, Silverscreen Media (CC BY-SA 3.0)', aspect: 0.67, focus: '50% 25%'};
const POSTER = {src: 'shorts/om-flop/stills/om-poster.jpg', film: 'OM', year: 2026, credit: 'RTake Studios / Wunderbar Films (via District)', aspect: 0.75, focus: '50% 30%'};
const BANNER = {src: 'shorts/om-flop/stills/om-banner.jpg', film: 'OM', year: 2026, credit: 'RTake Studios / Wunderbar Films (via District)', aspect: 1.52, focus: '50% 40%'};
const STILL = {src: 'shorts/om-flop/stills/om-still.jpg', film: 'OM', year: 2026, credit: 'RTake Studios / Wunderbar Films (via The Hollywood Reporter India)', aspect: 1.78, focus: '17% 35%'};

export const plan: FunFactsPlan = {
  design: 'v2',
  palette: 'lagoon',
  kicker: 'Mental Facts #10',
  hook: {
    lines: ['hook'],
    headline: 'Career-best opening,\nपर film hit है?',
    accent: ['hit'],
    still: DHANUSH,
    cuts: [{...POSTER, word: 'opening'}],
  },
  facts: [
    {
      lines: ['f1'],
      headline: '3 दिन में\n₹85 करोड़',
      accent: ['₹85'],
      still: POSTER,
      layout: 'number',
      number: {word: '85', value: 85, prefix: '₹', suffix: ' cr', label: 'Worldwide, 3 days · Sacnilk'},
    },
    {
      lines: ['f2'],
      headline: 'Sunday ₹16 करोड़,\nWednesday ₹4 करोड़',
      accent: ['₹4'],
      still: STILL,
      cuts: [{...POSTER, word: 'Wednesday'}],
      react: {word: 'बस', expression: 'shock', pose: 'point'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: '₹30 करोड़ के rights,\nshare ₹16 करोड़',
    accent: ['₹16'],
    still: BANNER,
  },
  take: {
    lines: ['take'],
    headline: 'Hit या flop?\nMonday बताएगा',
    accent: ['Monday'],
    still: DHANUSH,
  },
  loop: {lines: ['loop'], headline: 'Worldwide:\n₹100 करोड़ पार', accent: ['₹100']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Mental Facts #10: Dhanush की सबसे बड़ी opening, फिर भी recovery आधी?',
  altTitles: [
    'Mental Facts #10: OM ने 85 करोड़ की opening ली, फिर भी distributor का share आधा?',
    'Mental Facts #10: Dhanush की OM hit या flop?',
  ],
  description: `Mental Facts from Movie Idiots #10. Dhanush, Mammootty और Sai Pallavi की OM (20 November) ने तीन दिन में दुनिया भर से करीब ₹85 करोड़ कमाए, Sacnilk के हिसाब से Dhanush का अब तक का सबसे बड़ा worldwide opening weekend. लेकिन word of mouth कमज़ोर रहा: India net Sunday को करीब ₹16 करोड़ और Wednesday को ₹4 करोड़. Tamil Nadu के rights reportedly ₹30 करोड़ में बिके; छह दिन में distributor share करीब ₹16 करोड़ (53%). Worldwide ₹106 करोड़ पार. Box office के आंकड़े trackers के estimates हैं.\n\nSources:\nSacnilk, 23 Nov 2026 — https://www.sacnilk.com/news/om-chapter-1-udhiram-opening-weekend-box-office-becomes-dhanushs-career-best-with-85-crore-worldwide\nSacnilk, 26 Nov 2026 — https://www.sacnilk.com/news/dhanushs-om-box-office-recovers-just-53-of-reported-tamil-nadu-rights-value-as-overseas-business-slows-down\nThe Open Press, 26 Nov 2026 — https://theopenpress.in/article/om-chapter-1-udhiram-box-office-collection-day-6-worldwide\n\nPhotos: Dani Charles, Silverscreen Media (CC BY-SA 3.0), via Wikimedia Commons; OM poster and stills: RTake Studios / Wunderbar Films. Used for commentary.\n\nMovie Idiots.\n\n#MentalFacts #Dhanush #OM #BoxOffice #TamilCinema #HindiShorts #MovieIdiots`,
  tags: ['mental facts', 'dhanush', 'om movie', 'om chapter 1 udhiram', 'om operation mole', 'om box office', 'mammootty', 'sai pallavi', 'dhanush box office', 'tamil box office', 'hit or flop', 'hindi shorts', 'movie idiots'],
  settings: {category: 'Film & Animation', language: 'Hindi', madeForKids: false, visibility: 'Private', alteredContent: 'No (stylised edit of credited photos)', audience: 'Not made for kids'},
};

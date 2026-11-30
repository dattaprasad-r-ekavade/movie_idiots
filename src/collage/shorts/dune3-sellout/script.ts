// Mental Facts #5. Runtime uses the two fetched 151-minute reports; the unfetched 2 h 20 m listing is excluded.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'dune3-sellout';
export const title = 'Mental Facts #5: Dune 3 ने BFI IMAX पर 33,000 tickets बेचे';
export const format = 'fun-facts' as const;
export const topic = 'dune';
export const music = 'sandhya';
export const honorific = false;
export const shape = 'statement' as const;
export const ending = 'ask' as const;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    source: 0,
    en: 'Dune 3 sold 33,000 tickets at London\'s BFI IMAX in 24 hours.',
    text: 'Dune 3 ने London के BFI IMAX पर 24 घंटे में 33,000 tickets बेचे.',
    say: 'ड्यून थ्री ने लंदन के बी एफ आई आइमैक्स पर चौबीस घंटे में तैंतीस हज़ार टिकट्स बेचे।',
    delivery: {emotion: 'astonished', cues: [{word: '33,000', tag: 'emphasis'}]},
  },
  {
    id: 'f1',
    role: 'setup',
    source: 1,
    en: 'Back in April, all three BFI IMAX opening-weekend screenings had already sold out.',
    text: 'April में BFI IMAX की opening-weekend की तीनों screenings पहले ही sold out हो चुकी थीं.',
    say: 'अप्रैल में बी एफ आई आइमैक्स की ओपनिंग वीकेंड की तीनों स्क्रीनिंग्स पहले ही सोल्ड आउट हो चुकी थीं।',
    delivery: {emotion: 'building', cues: [{word: 'तीनों', tag: 'emphasis'}]},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [2, 3],
    en: 'The Irish ratings body lists the film at 151 minutes.',
    text: 'IFCO के मुताबिक film 151 minutes की है.',
    say: 'आई एफ सी ओ के मुताबिक फ़िल्म एक सौ इक्यावन मिनट्स की है।',
    delivery: {emotion: 'deadpan', cues: [{word: '151', tag: 'dramatic'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: 0,
    en: 'The October report said that the 33,000 figure broke The Odyssey\'s first-day presale record at BFI IMAX.',
    text: 'October की report के मुताबिक, 33,000 tickets ने BFI IMAX पर The Odyssey का first-day presale record तोड़ दिया.',
    say: 'अक्टूबर की रिपोर्ट के मुताबिक, तैंतीस हज़ार टिकट्स ने बी एफ आई आइमैक्स पर द ओडिसी का फ़र्स्ट डे प्रीसेल रिकॉर्ड तोड़ दिया।',
    delivery: {emotion: 'impressed', music: 'swell'},
  },
  {
    id: 'take',
    role: 'take',
    approved: true,
    en: 'I think premium-format hype has turned movie economics into concert-ticket economics.',
    text: 'मुझे लगता है, premium-format hype ने movie economics को concert-ticket economics बना दिया है.',
    say: 'मुझे लगता है, प्रीमियम फ़ॉर्मैट हाइप ने मूवी इकोनॉमिक्स को कॉन्सर्ट टिकट इकोनॉमिक्स बना दिया है।',
    delivery: {emotion: 'analytical'},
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
    url: 'https://fictionhorizon.com/dune-part-three-shatters-london-imax-presale-record-topping-even-the-odyssey/',
    note: '21 Oct 2026: 33,000 advance tickets sold in 24 hours, ahead of The Odyssey for the venue\'s first-day presale record; 71 minutes in expanded 1.90:1 IMAX ratio.',
  },
  {
    url: 'https://filmstories.co.uk/news/dune-part-iii-imax-screenings-are-already-selling-out/',
    note: '7 Apr 2026: all three BFI IMAX opening-weekend screenings had sold out.',
  },
  {
    url: 'https://www.slashfilm.com/2306919/dune-part-three-runtime/',
    note: '4 Nov 2026: reported a 151-minute runtime, or 2 hours 31 minutes, citing the Irish Film Classification Office.',
  },
  {
    url: 'https://www.worldofreel.com/blog/2026/11/3/dune-part-three-runtime-is-2-hours-and-30-minutes',
    note: '3 Nov 2026: said the Irish Film Classification Office logged the film at 151 minutes.',
  },
];

export const lexicon: Record<string, string> = {
  dune: 'ड्यून',
  london: 'लंदन',
  imax: 'आइमैक्स',
  tickets: 'टिकट्स',
  april: 'अप्रैल',
  bfi: 'बी एफ आई',
  opening: 'ओपनिंग',
  weekend: 'वीकेंड',
  screenings: 'स्क्रीनिंग्स',
  sold: 'सोल्ड',
  out: 'आउट',
  ifco: 'आई एफ सी ओ',
  minutes: 'मिनट्स',
  hours: 'आवर्स',
  venue: 'वेन्यू',
  first: 'फ़र्स्ट',
  day: 'डे',
  presale: 'प्रीसेल',
  record: 'रिकॉर्ड',
  october: 'अक्टूबर',
  the: 'द',
  odyssey: 'ओडिसी',
  event: 'इवेंट',
  idiots: 'इडियट्स',
  hit: 'हिट',
  flop: 'फ़्लॉप',
};

const DUNE3 = {src: 'shorts/dune3-sellout/stills/dune3-poster.jpg', film: 'Dune: Part Three', year: 2026, credit: 'Warner Bros. / Legendary (via TMDB)', aspect: 1.1, focus: '50% 100%'};
const BFI = {src: 'shorts/dune3-sellout/stills/bfi-imax.jpg', film: 'BFI IMAX, London', credit: 'Matt Brown / Wikimedia Commons (CC BY 2.0)', aspect: 4 / 3, focus: '50% 50%'};

export const plan: FunFactsPlan = {
  design: 'v2',
  palette: {bg: ['#24160d', '#090705'], accent: '#f08a24', text: '#fff4df', ink: '#211006', texture: 'grain'},
  kicker: 'Mental Facts #5',
  hook: {
    lines: ['hook'],
    headline: 'Dune 3 ने BFI IMAX पर\n33,000 tickets बेच दिए',
    accent: ['33,000'],
    still: DUNE3,
    cuts: [{...BFI, word: 'BFI', replace: true}],
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'BFI opening weekend:\n3 shows sold out',
      accent: ['3'],
      still: BFI,
      layout: 'ticket',
      ticket: {word: 'तीनों', title: 'BFI IMAX', figure: '3/3', sub: 'sold out, opening weekend'},
    },
    {
      lines: ['f2'],
      headline: 'IFCO listing:\n151 minutes',
      accent: ['151'],
      still: DUNE3,
      layout: 'number',
      number: {word: '151', value: 151, suffix: ' min', label: '2 h 31 min'},
      react: {word: '151', expression: 'shock', pose: 'shrug'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'BFI first-day record:\nOdyssey का record टूटा',
    accent: ['टूटा'],
    still: BFI,
    cuts: [{...DUNE3, word: '33,000', replace: true}, {...BFI, focus: '20% 50%', word: 'record', replace: true}],
  },
  take: {
    lines: ['take'],
    headline: 'अब concert-ticket\neconomics',
    accent: ['concert-ticket'],
    still: DUNE3,
    cuts: [{...BFI, word: 'hype', replace: true}],
  },
  loop: {lines: ['loop'], headline: 'हमारे idiots:\nhit या flop?', accent: ['hit']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Mental Facts #5: Dune 3 ने BFI IMAX पर 33,000 tickets बेचे',
  altTitles: [
    'Mental Facts #5: BFI IMAX पर Odyssey का record टूटा',
    'Mental Facts #5: Dune 3 के 33,000 BFI IMAX tickets',
  ],
  description: `Mental Facts from Movie Idiots #5. October की report के मुताबिक Dune: Part Three ने BFI IMAX London पर 24 घंटे में 33,000 advance tickets बेचे और The Odyssey का first-day presale record तोड़ा. April में BFI IMAX की तीन opening-weekend screenings sold out बताई गई थीं. Slashfilm और World of Reel, दोनों ने IFCO के एक ही data पर report किया कि film 151 minutes की है.\n\nSources:\nFiction Horizon, 21 Oct 2026 — https://fictionhorizon.com/dune-part-three-shatters-london-imax-presale-record-topping-even-the-odyssey/\nFilm Stories, 7 Apr 2026 — https://filmstories.co.uk/news/dune-part-iii-imax-screenings-are-already-selling-out/\nSlashfilm, 4 Nov 2026 — https://www.slashfilm.com/2306919/dune-part-three-runtime/\nWorld of Reel, 3 Nov 2026 — https://www.worldofreel.com/blog/2026/11/3/dune-part-three-runtime-is-2-hours-and-30-minutes\n\nStill: Timothée Chalamet (2024) — ManoSolo13241324 / Wikimedia Commons, CC0.\n\nMovie Idiots.\n\n#MentalFacts #Dune3 #DunePartThree #IMAX #DenisVilleneuve #HindiShorts #MovieIdiots`,
  tags: ['mental facts', 'dune part three', 'dune 3', 'dune imax', 'denis villeneuve', 'timothee chalamet', 'imax tickets', 'dune runtime', 'hindi shorts', 'movie idiots'],
  settings: {category: 'Film & Animation', language: 'Hindi', madeForKids: false, visibility: 'Private', alteredContent: 'No (stylised edit of credited stills)', audience: 'Not made for kids'},
};

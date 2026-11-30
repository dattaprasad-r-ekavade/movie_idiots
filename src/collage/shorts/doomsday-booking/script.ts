// Mental Facts #7. Avengers: Doomsday's India advance booking, against Ramayana, Dhurandhar 2, Pushpa 2 and
// Endgame. Numbers re-checked 25 Nov 2026: ETV Bharat (24 Nov, quoting Sacnilk) read in full; Sacnilk's live
// widget showed ₹61.05 cr on 25 Nov (the script keeps the dated ₹57 cr figure). Endgame from PTI (The Week) and
// AFP (Malay Mail), both quoting BookMyShow. Take A approved by the owner on 25 Nov 2026.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'doomsday-booking';
export const title = 'Mental Facts #7: Doomsday की booking Ramayana से भी तेज़?';
export const format = 'fun-facts' as const;
export const topic = 'doomsday';
export const music = 'city-lights';
export const shape = 'versus' as const;
export const ending = 'twist' as const;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    source: 0,
    en: 'Doomsday versus Ramayana: in advance booking, Doomsday has pulled ahead.',
    text: 'Doomsday बनाम Ramayana: advance booking में Doomsday आगे निकली.',
    delivery: {emotion: 'excited', cues: [{word: 'Ramayana', tag: 'emphasis'}]},
  },
  {
    id: 'f1',
    role: 'setup',
    source: 0,
    en: 'According to Sacnilk, 57 crore rupees of tickets were sold 23 days before release.',
    text: 'Sacnilk के मुताबिक, release से 23 दिन पहले ही 57 करोड़ के tickets बिक चुके हैं.',
    delivery: {emotion: 'brisk'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: 0,
    en: 'Ramayana and Dhurandhar 2 touched 50 crore only in the last week before release.',
    text: 'Ramayana और Dhurandhar 2 ने 50 करोड़, release से पहले के आखिरी हफ्ते में छुआ था.',
    delivery: {emotion: 'amused', cues: [{word: 'हफ्ते', tag: 'emphasis'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: 0,
    en: "But the opening-day record is Pushpa 2's: about 91 crore. Doomsday's first day has 24 crore so far.",
    text: 'पर opening day का record Pushpa 2 का है: करीब 91 करोड़. Doomsday के पहले दिन के अभी 24 करोड़ हैं.',
    delivery: {emotion: 'skeptical', cues: [{word: '24', tag: 'pause'}]},
  },
  {
    id: 'take',
    role: 'take',
    approved: true,
    en: "I think once crores sell in advance, the film's quality stops mattering.",
    text: 'मुझे लगता है, advance में करोड़ों बिक जाएं, तो film की quality matter ही नहीं करती.',
    delivery: {emotion: 'wry'},
  },
  {
    id: 'loop',
    role: 'loop',
    source: 2,
    en: 'And in 2019, Endgame sold 2.5 million tickets in advance. Our idiots: Doomsday, hit or flop?',
    text: 'और 2019 में Endgame ने advance में 25 लाख tickets बेचे थे. हमारे idiots, Doomsday: hit या flop?',
    delivery: {emotion: 'mischievous', music: 'swell'},
  },
];

export const sources = [
  {
    url: 'https://www.etvbharat.com/en/entertainment/marvel-film-avengers-doomsday-advance-booking-crosses-in-india-beats-ramayana-and-dhurandhar-2-enn26112403277',
    note: '24 Nov 2026, quoting Sacnilk: ₹57.71 cr advance (incl. blocked seats; ₹49.51 cr without) "with 23 days left until release"; Ramayana and Dhurandhar: The Revenge crossed ₹50 cr "less than a week before" release; opening day ₹24.32 cr; Pushpa 2 "around Rs 91 crore in opening-day pre-sales in 2024"; India release 17 Dec.',
  },
  {
    url: 'https://www.sacnilk.com/livetracker/Avengers_Doomsday_2026_Advance-Booking-Live',
    note: 'Live tracker; homepage widget on 25 Nov 2026 ~12:00 IST: ₹61.05 cr total pre-sales (₹52.87 cr without block seats). Numbers move daily.',
  },
  {
    url: 'https://www.theweek.in/news/entertainment/2019/04/29/Avengers-Endgame-mints-Rs-157-crore-in-opening-weekend.html',
    note: 'PTI, 29 Apr 2019: Endgame ₹157.20 cr nett in three days, record Hollywood opening weekend in India; BookMyShow: "over 2.5 million tickets in advance booking", a record for a Hollywood movie in India.',
  },
  {
    url: 'https://www.malaymail.com/news/showbiz/2019/04/25/avengers-endgame-breaks-india-booking-records/1747017',
    note: 'AFP, 25 Apr 2019: "more than 2.5 million advance tickets" (BookMyShow COO Ashish Saksena), a ticket every 18 seconds.',
  },
];

export const lexicon: Record<string, string> = {
  doomsday: 'डूम्सडे',
  advance: 'एडवांस',
  booking: 'बुकिंग',
  ramayana: 'रामायण',
  sacnilk: 'सैकनिल्क',
  release: 'रिलीज़',
  tickets: 'टिकट्स',
  dhurandhar: 'धुरंधर',
  record: 'रिकॉर्ड',
  opening: 'ओपनिंग',
  day: 'डे',
  pushpa: 'पुष्पा',
  quality: 'क्वालिटी',
  film: 'फ़िल्म',
  matter: 'मैटर',
  endgame: 'एंडगेम',
  idiots: 'इडियट्स',
  hit: 'हिट',
  flop: 'फ़्लॉप',
};

const DOOM = {src: 'shorts/doomsday-booking/stills/doom.jpg', film: 'Avengers: Doomsday', year: 2026, credit: 'Marvel Studios / Disney (via TMDB)', aspect: 1.78, focus: '50% 45%'};
const DPOSTER = {src: 'shorts/doomsday-booking/stills/doomsday-poster.jpg', film: 'Avengers: Doomsday', year: 2026, credit: 'Marvel Studios / Disney (via TMDB)', aspect: 1.1, focus: '50% 30%'};
const RAMAYANA = {src: 'shorts/doomsday-booking/stills/ramayana-poster.jpg', film: 'Ramayana', year: 2026, credit: 'Prime Focus Studios', aspect: 0.67, focus: '50% 30%'};
const PUSHPA = {src: 'shorts/doomsday-booking/stills/pushpa2.jpg', film: 'Pushpa 2: The Rule', year: 2024, credit: 'Mythri Movie Makers (via TMDB)', aspect: 1.78, focus: '45% 45%'};
const ENDGAME = {src: 'shorts/doomsday-booking/stills/endgame.jpg', film: 'Avengers: Endgame', year: 2019, credit: 'Marvel Studios / Disney (via TMDB)', aspect: 1.78, focus: '45% 35%'};

export const plan: FunFactsPlan = {
  design: 'v2',
  palette: 'marquee',
  kicker: 'Mental Facts #7',
  hook: {
    lines: ['hook'],
    headline: 'Booking में Doomsday\nआगे निकली',
    accent: ['Doomsday'],
    still: DOOM,
    cuts: [{...RAMAYANA, word: 'Ramayana'}],
  },
  facts: [
    {
      lines: ['f1'],
      headline: '23 दिन पहले\n57 करोड़',
      accent: ['57'],
      still: DPOSTER,
      layout: 'number',
      number: {word: '57', value: 57, prefix: '₹', suffix: ' करोड़', label: 'Pre-sales · Sacnilk, 24 Nov'},
    },
    {
      lines: ['f2'],
      headline: 'Ramayana: आखिरी\nहफ्ते में 50',
      accent: ['50'],
      layout: 'versus',
      versus: {top: {...RAMAYANA}, bottom: {...DOOM, word: 'हफ्ते'}, middle: '<7 vs 23 दिन'},
      react: {word: 'हफ्ते', expression: 'shock', pose: 'point'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'Opening day:\nPushpa 2 आगे',
    accent: ['Pushpa'],
    still: PUSHPA,
    cuts: [{...DOOM, focus: '50% 40%', word: 'Doomsday', replace: true}],
  },
  take: {
    lines: ['take'],
    headline: 'Quality से\nफ़र्क पड़ता है?',
    accent: ['Quality'],
    still: ENDGAME,
  },
  loop: {lines: ['loop'], headline: 'Endgame: 25 लाख\nadvance tickets', accent: ['25']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Mental Facts #7: Doomsday की booking Ramayana से भी तेज़?',
  altTitles: [
    'Mental Facts #7: 23 दिन पहले ही 57 करोड़ की booking',
    'Mental Facts #7: Doomsday vs Pushpa 2, असली record किसका?',
  ],
  description: `Mental Facts from Movie Idiots #7. Avengers: Doomsday की India advance booking release से 23 दिन पहले ₹57 करोड़ पार कर गई (Sacnilk, 24 November; blocked seats मिलाकर). Ramayana और Dhurandhar 2 ने ₹50 करोड़ release से एक हफ्ते पहले छुआ था. Opening day pre-sales का record अब भी Pushpa 2 के करीब ₹91 करोड़ का है. 2019 में Avengers: Endgame ने India में 25 लाख से ज़्यादा advance tickets बेचे थे (BookMyShow). Doomsday India में 17 December को आ रही है.\n\nSources:\nETV Bharat (Sacnilk figures), 24 Nov 2026 — https://www.etvbharat.com/en/entertainment/marvel-film-avengers-doomsday-advance-booking-crosses-in-india-beats-ramayana-and-dhurandhar-2-enn26112403277\nSacnilk advance booking tracker — https://www.sacnilk.com/livetracker/Avengers_Doomsday_2026_Advance-Booking-Live\nThe Week (PTI), 29 Apr 2019 — https://www.theweek.in/news/entertainment/2019/04/29/Avengers-Endgame-mints-Rs-157-crore-in-opening-weekend.html\nMalay Mail (AFP), 25 Apr 2019 — https://www.malaymail.com/news/showbiz/2019/04/25/avengers-endgame-breaks-india-booking-records/1747017\n\nStills: Marvel Studios / Disney, Mythri Movie Makers (via TMDB); Ramayana poster: Prime Focus Studios. Used for commentary.\n\nMovie Idiots.\n\n#MentalFacts #AvengersDoomsday #Ramayana #Pushpa2 #AvengersEndgame #BoxOffice #HindiShorts #MovieIdiots`,
  tags: ['mental facts', 'avengers doomsday', 'doomsday advance booking', 'ramayana', 'dhurandhar 2', 'pushpa 2', 'avengers endgame', 'box office india', 'hindi shorts', 'movie idiots'],
  settings: {category: 'Film & Animation', language: 'Hindi', madeForKids: false, visibility: 'Private', alteredContent: 'No (stylised edit of credited stills)', audience: 'Not made for kids'},
};

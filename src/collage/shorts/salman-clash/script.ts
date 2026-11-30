// Mental Facts #9. Salman Khan at an ABP summit in Hyderabad: Maatrubhumi can clash with Avengers: Doomsday and
// Dune 3 "anytime", but "No way" with Shah Rukh Khan's King (24 Dec, with Suhana Khan). Quotes from Free Press Journal
// (21 Nov 2026); Siasat (22 Nov 2026) confirms the Hollywood/King split, the 4 Dec date and the Eetha clash.
// NewsBytes returned 403 and is not used. Title and take ("Easy to say") approved by the owner on 27 Nov 2026.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'salman-clash';
export const title = 'Mental Facts #9: Salman को Avengers से डर नहीं, पर King से No Way?';
export const format = 'fun-facts' as const;
export const topic = 'salman';
export const music = 'city-lights';
export const shape = 'question' as const;
export const ending = 'twist' as const;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    source: 0,
    en: 'Salman will take on Avengers, but not Shah Rukh?',
    text: 'Salman Avengers से भिड़ेंगे, पर Shah Rukh से नहीं?',
    delivery: {emotion: 'intrigued', cues: [{word: 'Shah', tag: 'emphasis'}]},
  },
  {
    id: 'f1',
    role: 'setup',
    source: 0,
    en: 'At an ABP summit in Hyderabad he said: I will clash with Avengers and Dune anytime.',
    text: 'Hyderabad में ABP के summit में उन्होंने कहा: Avengers और Dune से मैं कभी भी clash कर लूंगा.',
    delivery: {emotion: 'confident'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: 0,
    en: "But Shah Rukh's King, with Suhana, comes on 24 December. On that, Salman said: no way.",
    text: 'लेकिन Shah Rukh की King, जिसमें Suhana भी हैं, 24 December को आ रही है. उस पर Salman बोले: No way.',
    delivery: {emotion: 'amused', cues: [{word: 'No', tag: 'emphasis'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: 0,
    en: 'The reason: his Maatrubhumi is on 4 December. If he moves the date, it lands one week before King.',
    text: 'वजह: उनकी Maatrubhumi 4 December को है. Date खिसकी, तो King से बस एक हफ्ता पहले आ जाती.',
    delivery: {emotion: 'matter-of-fact', cues: [{word: 'हफ्ता', tag: 'pause'}]},
  },
  {
    id: 'take',
    role: 'take',
    approved: true,
    en: "I think it's very easy not to fear Doomsday when you release on 4 December.",
    text: 'मुझे लगता है, 4 December को आकर Doomsday से न डरना बहुत आसान है.',
    delivery: {emotion: 'sarcastic'},
  },
  {
    id: 'loop',
    role: 'loop',
    source: 1,
    en: "And on the same 4 December, Shraddha Kapoor's Eetha releases too. Our idiots: hit or flop?",
    text: 'और उसी 4 December को Shraddha Kapoor की Eetha भी आ रही है. हमारे idiots, Maatrubhumi: hit या flop?',
    delivery: {emotion: 'playful', music: 'swell'},
  },
];

export const sources = [
  {
    url: 'https://www.freepressjournal.in/entertainment/video-salman-khan-says-maatrubhumi-can-clash-with-avengers-and-dune-but-no-way-with-shah-rukh-khan-suhana-khans-kingheres-why',
    note: 'FPJ, updated 21 Nov 2026: at an ABP summit in Hyderabad, "Avengers and Dune, I will clash with them anytime"; "Shah Rukh is coming on December 24. I am not going to clash with Shah Rukh and his daughter, Suhana. No way."; "if I leave my release date, Shah Rukh\'s film comes out one week later"; Maatrubhumi 4 Dec, Eetha the same day.',
  },
  {
    url: 'https://www.siasat.com/salman-khan-ready-to-clash-with-doomsday-but-not-this-star-3583580/',
    note: 'Siasat, 22 Nov 2026: Salman could compete with Avengers: Doomsday and Dune 3 anytime but not with King; Maatrubhumi on 4 December 2026, the same date as Shraddha Kapoor\'s Eetha; he called her to apologise.',
  },
];

export const lexicon: Record<string, string> = {
  salman: 'सलमान',
  avengers: 'अवेंजर्स',
  shah: 'शाह',
  rukh: 'रुख़',
  hyderabad: 'हैदराबाद',
  abp: 'ए बी पी',
  summit: 'समिट',
  dune: 'ड्यून',
  clash: 'क्लैश',
  king: 'किंग',
  suhana: 'सुहाना',
  december: 'दिसंबर',
  no: 'नो',
  way: 'वे',
  maatrubhumi: 'मातृभूमि',
  date: 'डेट',
  doomsday: 'डूम्सडे',
  shraddha: 'श्रद्धा',
  kapoor: 'कपूर',
  eetha: 'ईथा',
  idiots: 'इडियट्स',
  hit: 'हिट',
  flop: 'फ़्लॉप',
};

const SALMAN = {src: 'shorts/salman-clash/stills/salman.jpg', film: 'Salman Khan', year: 2012, credit: 'Bollywood Hungama (CC BY 3.0)', aspect: 0.66, focus: '50% 25%'};
const SRK = {src: 'shorts/salman-clash/stills/srk.jpg', film: 'Shah Rukh Khan', credit: 'Gopalthora (CC BY-SA 4.0)', aspect: 0.74, focus: '50% 20%'};
const DPOSTER = {src: 'shorts/salman-clash/stills/doomsday-poster.jpg', film: 'Avengers: Doomsday', year: 2026, credit: 'Marvel Studios / Disney (via TMDB)', aspect: 0.67, focus: '50% 30%'};

export const plan: FunFactsPlan = {
  design: 'v2',
  palette: 'marquee',
  kicker: 'Mental Facts #9',
  hook: {
    lines: ['hook'],
    headline: 'Avengers से भिड़ेंगे,\nSRK से नहीं?',
    accent: ['SRK'],
    still: SALMAN,
    cuts: [{...SRK, word: 'Shah'}],
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'Avengers, Dune:\nकभी भी clash करूंगा',
      accent: ['Avengers'],
      still: DPOSTER,
    },
    {
      lines: ['f2'],
      headline: 'King, 24 December:\nNo way',
      accent: ['No'],
      still: SRK,
      cuts: [{...SALMAN, word: 'बोले'}],
      react: {word: 'way', expression: 'shock', pose: 'point'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'Date बदली तो\nKing से 1 हफ्ता पहले',
    accent: ['1'],
    still: SALMAN,
    cuts: [{...SRK, word: 'King'}],
  },
  take: {
    lines: ['take'],
    headline: '4 December को\nडर किसका है?',
    accent: ['4'],
    still: DPOSTER,
  },
  loop: {lines: ['loop'], headline: '4 December:\nEetha भी आ रही है', accent: ['Eetha']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Mental Facts #9: Salman को Avengers से डर नहीं, पर King से No Way?',
  altTitles: [
    'Mental Facts #9: Salman Doomsday से टकराएंगे, पर SRK से नहीं?',
    'Mental Facts #9: Salman ने बताया, King से clash क्यों नहीं',
  ],
  description: `Mental Facts from Movie Idiots #9. Hyderabad में ABP के एक summit में Salman Khan ने कहा कि उनकी Maatrubhumi, Avengers: Doomsday और Dune 3 से "anytime" clash कर सकती है, लेकिन Shah Rukh Khan की King (24 December, Suhana Khan के साथ) से "No way". उनकी वजह: Maatrubhumi 4 December को है, और date बदली तो King से सिर्फ एक हफ्ता पहले आ जाती. उसी 4 December को Shraddha Kapoor की Eetha भी आ रही है.\n\nSources:\nFree Press Journal, 21 Nov 2026 — https://www.freepressjournal.in/entertainment/video-salman-khan-says-maatrubhumi-can-clash-with-avengers-and-dune-but-no-way-with-shah-rukh-khan-suhana-khans-kingheres-why\nSiasat, 22 Nov 2026 — https://www.siasat.com/salman-khan-ready-to-clash-with-doomsday-but-not-this-star-3583580/\n\nPhotos: Bollywood Hungama (CC BY 3.0), Gopalthora (CC BY-SA 4.0), via Wikimedia Commons; Avengers: Doomsday poster: Marvel Studios / Disney (via TMDB). Used for commentary.\n\nMovie Idiots.\n\n#MentalFacts #SalmanKhan #ShahRukhKhan #King #AvengersDoomsday #HindiShorts #MovieIdiots`,
  tags: ['mental facts', 'salman khan', 'maatrubhumi', 'shah rukh khan', 'king movie', 'suhana khan', 'avengers doomsday', 'dune 3', 'box office clash', 'shraddha kapoor eetha', 'hindi shorts', 'movie idiots'],
  settings: {category: 'Film & Animation', language: 'Hindi', madeForKids: false, visibility: 'Private', alteredContent: 'No (stylised edit of credited photos)', audience: 'Not made for kids'},
};

// Mental Facts #3. Scope is screens, shows and reported box-office exhibition only.
// The conflicting release dates are deliberately not used; there is no political or religious commentary.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'pyre-shows';
export const title = 'Mental Facts #3: Pyre के 200+ shows वापस जुड़ रहे हैं?';
export const format = 'fun-facts' as const;
export const topic = 'pyre';
export const music = 'pahadi-winter';
export const honorific = true;
export const shape = 'statement' as const;
export const ending = 'ask' as const;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    source: 2,
    en: 'According to Kapri, more than two hundred Pyre shows were being added back.',
    text: 'Kapri के मुताबिक Pyre के 200 से ज़्यादा shows वापस जुड़ रहे हैं.',
    say: 'कापड़ी के मुताबिक पायर के दो सौ से ज़्यादा शोज़ वापस जुड़ रहे हैं।',
    delivery: {emotion: 'relieved', cues: [{word: '200', tag: 'emphasis'}]},
  },
  {
    id: 'f1',
    role: 'setup',
    source: 0,
    en: 'According to Kapri, after going from eighty to four hundred screens, its showtimes fell by seventy-five percent in two days.',
    text: 'Kapri के मुताबिक, 80 से 400 screens के बाद दो दिन में 75% showtimes कम हुए.',
    say: 'कापड़ी के मुताबिक, अस्सी से चार सौ स्क्रीन्स के बाद दो दिन में पचहत्तर परसेंट शो टाइम्स कम हुए।',
    delivery: {emotion: 'concerned', music: 'drop', cues: [{word: '75', tag: 'dramatic'}]},
  },
  {
    id: 'f2',
    role: 'tension',
    source: 1,
    en: 'According to Kapri, Haldwani went from twelve or thirteen daily shows to just one.',
    text: 'Kapri के मुताबिक Haldwani में रोज़ के 12–13 shows घटकर सिर्फ़ 1 रह गए.',
    say: 'कापड़ी के मुताबिक हल्द्वानी में रोज़ के बारह-तेरह शोज़ घटकर सिर्फ़ एक रह गए।',
    delivery: {emotion: 'incredulous', cues: [{word: '1', tag: 'whispers'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: 2,
    en: 'More shows were due to be added from November 13, Kapri said on X.',
    text: '13 November से और shows जुड़ने थे, Kapri ने X पर बताया.',
    say: 'थर्टीन्थ नवंबर से और शोज़ जुड़ने थे, कापड़ी ने एक्स पर बताया।',
    delivery: {emotion: 'triumphant', cues: [{word: 'और', tag: 'excited'}]},
  },
  {
    id: 'take',
    role: 'take',
    approved: true,
    en: 'I think pulling a film from screens within two days is the worst habit in movie economics.',
    text: 'मुझे लगता है, एक film को दो दिन में screens से हटाना movie economics की सबसे खराब आदत है.',
    say: 'मुझे लगता है, एक फ़िल्म को दो दिन में स्क्रीन्स से हटाना मूवी इकोनॉमिक्स की सबसे ख़राब आदत है।',
    delivery: {emotion: 'firm'},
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
    url: 'https://www.outlookindia.com/art-entertainment/vinod-kapris-pyre-shows-cut-down-after-ramayana-release',
    note: '8 Nov 2026: Vinod Kapri claimed Pyre lost 75% of its showtimes within two days.',
  },
  {
    url: 'https://www.outlookindia.com/art-entertainment/vinod-kapri-flags-shrinking-pyre-screenings-in-haldwani-says-several-towns-have-lost-shows',
    note: '11 Nov 2026: Haldwani daily shows reportedly fell from 12–13 in the opening week to one.',
  },
  {
    url: 'https://www.outlookindia.com/art-entertainment/vinod-kapris-pyre-gets-200-more-shows-after-ramayana-row',
    note: '12 Nov 2026 report: Kapri said on X that more than 200 Pyre shows would be added from Friday, 13 Nov.',
  },
];

export const lexicon: Record<string, string> = {
  kapri: 'कापड़ी',
  pyre: 'पायर',
  shows: 'शोज़',
  screens: 'स्क्रीन्स',
  showtimes: 'शो टाइम्स',
  haldwani: 'हल्द्वानी',
  november: 'नवंबर',
  x: 'एक्स',
  audience: 'ऑडियंस',
  economics: 'इकनॉमिक्स',
  idiots: 'इडियट्स',
  hit: 'हिट',
  flop: 'फ़्लॉप',
};

const KAPRI = {src: 'shorts/pyre-shows/stills/kapri.jpg', film: 'Vinod Kapri', credit: 'Bue.rahuljaiswal / Wikimedia Commons (CC BY-SA 4.0)', aspect: 1.05, focus: '50% 22%'};
const PYRE = {src: 'shorts/pyre-shows/stills/pyre-poster.jpg', film: 'Pyre', year: 2026, credit: 'Pyre producers (via TMDB)', aspect: 1.1, focus: '50% 15%'};

export const plan: FunFactsPlan = {
  design: 'v2',
  palette: 'lagoon',
  kicker: 'Mental Facts #3',
  hook: {
    lines: ['hook'],
    headline: 'Kapri: Pyre के 200+ shows\nवापस जुड़ रहे हैं',
    accent: ['200'],
    still: PYRE,
    cuts: [{...KAPRI, word: 'Kapri', replace: true}, {...PYRE, word: 'Pyre', replace: true}],
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'Kapri का दावा:\nदो दिन में 75% shows कटे',
      accent: ['75%'],
      still: PYRE,
      layout: 'number',
      number: {word: '75', value: 75, suffix: '%', label: 'showtimes, Kapri claim'},
    },
    {
      lines: ['f2'],
      headline: 'Haldwani:\n12–13 से सिर्फ़ 1',
      accent: ['1'],
      still: KAPRI,
      layout: 'ticket',
      ticket: {word: '1', title: 'HALDWANI', figure: '1', sub: 'daily shows, पहले 12–13'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: '13 Nov से\nऔर shows जुड़ने थे',
    accent: ['13 Nov'],
    still: KAPRI,
  },
  take: {
    lines: ['take'],
    headline: 'दो दिन में हटाना:\nसबसे खराब आदत',
    accent: ['खराब'],
    still: PYRE,
  },
  loop: {lines: ['loop'], headline: 'हमारे idiots:\nhit या flop?', accent: ['hit']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Mental Facts #3: Pyre के 200+ shows वापस जुड़ रहे हैं?',
  altTitles: [
    'Mental Facts #3: Pyre के 200+ shows वापस जुड़ रहे हैं?',
    'Mental Facts #3: Kapri ने 200+ shows की बात कही',
    'Mental Facts #3: 13 shows से 1, फिर comeback',
  ],
  description: `Mental Facts from Movie Idiots #3. Kapri के मुताबिक Pyre 80 से 400 screens तक पहुँची, फिर दो दिन में 75% showtimes कम हुए. Kapri के मुताबिक Haldwani में रोज़ के shows 12–13 से घटकर एक रह गए. 12 November की report ने उनके X post को quote किया: 13 November से 200 से ज़्यादा shows वापस जुड़ने थे. यह November 12–13 तक reported status है.\n\nSources:\nOutlook India, 8 Nov 2026 — https://www.outlookindia.com/art-entertainment/vinod-kapris-pyre-shows-cut-down-after-ramayana-release\nOutlook India, 11 Nov 2026 — https://www.outlookindia.com/art-entertainment/vinod-kapri-flags-shrinking-pyre-screenings-in-haldwani-says-several-towns-have-lost-shows\nOutlook India, 12 Nov 2026 — https://www.outlookindia.com/art-entertainment/vinod-kapris-pyre-gets-200-more-shows-after-ramayana-row\n\nStill: Vinod Kapri — Bue.rahuljaiswal / Wikimedia Commons, CC BY-SA 4.0.\n\nMovie Idiots.\n\n#MentalFacts #Pyre #VinodKapri #BoxOffice #HindiShorts #MovieIdiots`,
  tags: ['mental facts', 'pyre film', 'vinod kapri', 'pyre shows', 'cinema screens', 'independent film', 'box office hindi', 'hindi shorts', 'movie idiots'],
  settings: {category: 'Film & Animation', language: 'Hindi', madeForKids: false, visibility: 'Private', alteredContent: 'No (stylised edit of credited stills)', audience: 'Not made for kids'},
};

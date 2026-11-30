// Mental Facts #4. Sandra Hüller's role is hidden. Every proposed character is labelled as a fan guess,
// never a fact; the casting itself is attributed to THR-based reports rather than to Marvel.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'huller-doomsday';
export const title = 'Mental Facts #4: Doomsday में Sandra Hüller कौन?';
export const format = 'fun-facts' as const;
export const topic = 'doomsday';
export const music = 'city-lights';
export const honorific = true;
export const shape = 'myth' as const;
export const ending = 'ask' as const;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    source: [0, 1],
    en: 'Fans are guessing Sandra Hüller\'s Doomsday role.',
    text: 'Fans Sandra Hüller का Doomsday role guess कर रहे हैं.',
    say: 'फ़ैन्स सान्द्रा ह्यूलर का डूम्सडे रोल गेस कर रहे हैं।',
    delivery: {emotion: 'intrigued', cues: [{word: 'guess', tag: 'whispers'}]},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [0, 2],
    en: 'October reports citing The Hollywood Reporter said Hüller may have a Doomsday cameo; Marvel did not confirm it.',
    text: 'October की reports में THR के हवाले से Hüller की Doomsday cameo की बात हुई; Marvel ने confirm नहीं किया.',
    say: 'अक्टूबर की रिपोर्ट्स में टी एच आर के हवाले से ह्यूलर की डूम्सडे कैमियो की बात हुई; मार्वल ने कन्फ़र्म नहीं किया।',
    delivery: {emotion: 'measured', cues: [{word: 'cameo', tag: 'emphasis'}]},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [1, 2],
    en: 'But her role is still hidden; it is only said to be a cameo.',
    text: 'लेकिन उनका role अभी hidden है; सिर्फ़ cameo की खबर दी गई है.',
    say: 'लेकिन उनका रोल अभी हिडन है; सिर्फ़ कैमियो की खबर दी गई है।',
    delivery: {emotion: 'cautious', music: 'drop', cues: [{word: 'hidden', tag: 'dramatic'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: 0,
    en: 'The witch idea is Nerdist\'s own guess.',
    text: 'Witch वाला idea Nerdist का अपना guess है.',
    say: 'विच वाला आइडिया नर्डिस्ट का अपना गेस है।',
    delivery: {emotion: 'corrective', cues: [{word: 'guess', tag: 'emphasis'}]},
  },
  {
    id: 'take',
    role: 'take',
    approved: true,
    en: 'I think audiences love a mystery, but treating every theory as confirmation is not right.',
    text: 'मुझे लगता है, audience को mystery पसंद है, पर हर theory को confirmation समझना सही नहीं है.',
    say: 'मुझे लगता है, ऑडियंस को मिस्ट्री पसंद है, पर हर थ्योरी को कन्फ़र्मेशन समझना सही नहीं है।',
    delivery: {emotion: 'wry'},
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
    url: 'https://nerdist.com/article/sandra-huller-avengers-doomsday-secret-cameo-role-latverian-witch-marvel/',
    note: '23 Oct 2026: THR-based report of Sandra Hüller joining the cast; the original report did not identify her role and Nerdist labelled character ideas as guesses.',
  },
  {
    url: 'https://www.avclub.com/sandra-huller-avengers-doomsday-cameo-confirmed',
    note: '24 Oct 2026: described the role as said to be a cameo and still under wraps.',
  },
  {
    url: 'https://www.moviefone.com/news/sandra-huller-to-cameo-in-avengers-doomsday/',
    note: '28 Oct 2026: said the report began after Hüller\'s name appeared on the British Stunt Register; Marvel was not commenting or confirming.',
  },
];

export const lexicon: Record<string, string> = {
  fans: 'फ़ैन्स',
  sandra: 'सान्द्रा',
  huller: 'ह्यूलर',
  doomsday: 'डूम्सडे',
  role: 'रोल',
  guess: 'गेस',
  thr: 'टी एच आर',
  october: 'अक्टूबर',
  reports: 'रिपोर्ट्स',
  oscar: 'ऑस्कर',
  nominee: 'नॉमिनी',
  cameo: 'कैमियो',
  marvel: 'मार्वल',
  confirm: 'कन्फ़र्म',
  hidden: 'हिडन',
  witch: 'विच',
  idea: 'आइडिया',
  nerdist: 'नर्डिस्ट',
  fan: 'फ़ैन',
  theories: 'थ्योरीज़',
  judge: 'जज',
  idiots: 'इडियट्स',
  hit: 'हिट',
  flop: 'फ़्लॉप',
};

const POSTER = {src: 'shorts/huller-doomsday/stills/doomsday-poster.jpg', film: 'Avengers: Doomsday', year: 2026, credit: 'Marvel Studios / Disney (via TMDB)', aspect: 1.1, focus: '50% 30%'};
const HULLER = {src: 'shorts/huller-doomsday/stills/huller.jpg', film: 'Sandra Hüller', year: 2023, credit: 'Martin Kraft / Wikimedia Commons (CC BY-SA 4.0)', aspect: 1.0, focus: '50% 22%'};

export const plan: FunFactsPlan = {
  design: 'v2',
  palette: 'marquee',
  kicker: 'Mental Facts #4',
  hook: {
    lines: ['hook'],
    headline: 'Sandra Hüller का role\nfans guess कर रहे हैं',
    accent: ['guess'],
    still: POSTER,
    cuts: [{...HULLER, word: 'Hüller', replace: true}, {...POSTER, focus: '50% 70%', word: 'Doomsday', replace: true}],
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'THR के हवाले से:\nreported cameo',
      accent: ['cameo'],
      still: POSTER,
      layout: 'stack',
      cuts: [{...HULLER, word: 'Hüller'}, {...POSTER, focus: '50% 75%', word: 'Marvel'}],
      pop: {word: 'cameo', text: 'REPORTED'},
    },
    {
      lines: ['f2'],
      headline: 'Role अभी भी\nHIDDEN',
      accent: ['HIDDEN'],
      still: POSTER,
      layout: 'ticket',
      ticket: {word: 'hidden', title: 'HER ROLE', figure: '???', sub: 'Marvel: no comment'},
      react: {word: 'hidden', expression: 'skeptic', pose: 'think'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'सिर्फ़ guesses',
    accent: ['guesses'],
    still: POSTER,
    cuts: [{...POSTER, focus: '50% 80%', word: 'Nerdist', replace: true}],
  },
  take: {
    lines: ['take'],
    headline: 'Theory है,\nconfirmation नहीं',
    accent: ['confirmation'],
    still: POSTER,
    cuts: [{...POSTER, focus: '50% 85%', word: 'theory', replace: true}],
  },
  loop: {lines: ['loop'], headline: 'हमारे idiots:\nhit या flop?', accent: ['hit']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Mental Facts #4: Doomsday में Sandra Hüller कौन?',
  altTitles: [
    'Mental Facts #4: Hüller cameo की report आई',
    'Mental Facts #4: Doomsday role पर सिर्फ़ guesses',
  ],
  description: `Mental Facts from Movie Idiots #4. October की THR-based reports के मुताबिक Hüller की cameo की बात है। Marvel ने इसे confirm नहीं किया, और role under wraps है. Witch वाला idea Nerdist का अपना guess है.\n\nSources:\nNerdist, 23 Oct 2026 — https://nerdist.com/article/sandra-huller-avengers-doomsday-secret-cameo-role-latverian-witch-marvel/\nAV Club, 24 Oct 2026 — https://www.avclub.com/sandra-huller-avengers-doomsday-cameo-confirmed\nMoviefone, 28 Oct 2026 — https://www.moviefone.com/news/sandra-huller-to-cameo-in-avengers-doomsday/\n\nStill: Sandra Hüller at the Berlinale (2023) — Martin Kraft / Wikimedia Commons, CC BY-SA 4.0.\n\nMovie Idiots.\n\n#MentalFacts #SandraHuller #AvengersDoomsday #DoctorDoom #HindiShorts #MovieIdiots`,
  tags: ['mental facts', 'sandra huller', 'avengers doomsday', 'doomsday cameo', 'doctor doom', 'marvel casting', 'fan theories', 'hindi shorts', 'movie idiots'],
  settings: {category: 'Film & Animation', language: 'Hindi', madeForKids: false, visibility: 'Private', alteredContent: 'No (stylised edit of credited stills)', audience: 'Not made for kids'},
};

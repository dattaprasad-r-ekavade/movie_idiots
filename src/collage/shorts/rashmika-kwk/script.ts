// "Did you know?" Short, design v2. Hook: why did Rashmika ask Vijay to marry her 100 times?
// Koffee With Karan season 9 episode 2 (Oct 2026). Facts: ThePrint (quotes from the episode), Plex episode listing.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'rashmika-kwk';
export const title = 'Rashmika ने Vijay से 100 बार शादी के लिए क्यों पूछा? #shorts';
export const format = 'fun-facts' as const;
export const topic = 'virosh';
export const music = 'golden-hour';
export const honorific = true;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: 'Why did Rashmika ask Vijay about marriage 100 times?',
    text: 'Rashmika ने Vijay से 100 बार शादी के लिए क्यों पूछा?',
    say: 'रश्मिका ने विजय से सौ बार शादी के लिए क्यों पूछा?',
    delivery: {emotion: 'curious'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [0, 1],
    en: 'On Koffee With Karan, Rashmika said she told Vijay at an airport, let’s get married.',
    text: 'Koffee With Karan पर Rashmika ने बताया, airport पर उन्होंने Vijay से कहा, चलो शादी करते हैं.',
    say: 'कॉफ़ी विद करण पर रश्मिका ने बताया, एयरपोर्ट पर उन्होंने विजय से कहा, चलो शादी करते हैं।',
    delivery: {emotion: 'storytelling'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [0],
    en: 'But Vijay replied, okay, ask me 100 times. And Rashmika kept asking for a whole year.',
    text: 'पर Vijay का जवाब था, ठीक है, मुझसे 100 बार पूछो. और Rashmika पूरे एक साल पूछती रहीं.',
    say: 'पर विजय का जवाब था, ठीक है, मुझसे सौ बार पूछो। और रश्मिका पूरे एक साल पूछती रहीं।',
    delivery: {emotion: 'conspiratorial', cues: [{word: '100', tag: 'surprised'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [0],
    en: 'Vijay said he was testing the relationship; marriage should not be an emotional impulse. They married in February in Udaipur.',
    text: 'Vijay ने कहा, वो रिश्ते को test कर रहे थे, शादी emotional impulse में नहीं होनी चाहिए. फिर February में दोनों ने Udaipur में शादी की.',
    say: 'विजय ने कहा, वो रिश्ते को टेस्ट कर रहे थे, शादी इमोशनल इम्पल्स में नहीं होनी चाहिए। फिर फ़रवरी में दोनों ने उदयपुर में शादी की।',
    delivery: {emotion: 'storytelling', cues: [{word: 'test', tag: 'thoughtful'}]},
  },
  {
    id: 'loop',
    role: 'loop',
    en: '100 times... for marriage?',
    text: '100 बार... शादी के लिए?',
    say: 'सौ बार... शादी के लिए?',
    delivery: {emotion: 'playful'},
  },
];

export const sources = [
  {
    url: 'https://theprint.in/feature/vijay-deverakonda-rashmika-mandanna-kwk/3078168/',
    note: 'ThePrint, Oct 2026: on Koffee With Karan, Rashmika recalled saying "Let\'s get married" at an airport; Vijay replied "Okay, you ask me a 100 times"; Rashmika: "I asked him for an entire year"; Vijay: "I was testing the relationship... it cannot be an emotional impulse"; they married on 26 February 2026 in Udaipur.',
  },
  {
    url: 'https://watch.plex.tv/show/koffee-with-karan/season/9/episode/2',
    note: 'Plex listing: Koffee With Karan season 9, episode 2, Rashmika Mandanna and Vijay Deverakonda, their first Koffee appearance as a married couple.',
  },
];

export const lexicon: Record<string, string> = {
  rashmika: 'रश्मिका',
  vijay: 'विजय',
  koffee: 'कॉफ़ी',
  with: 'विद',
  karan: 'करण',
  airport: 'एयरपोर्ट',
  test: 'टेस्ट',
  emotional: 'इमोशनल',
  impulse: 'इम्पल्स',
  february: 'फ़रवरी',
  udaipur: 'उदयपुर',
};

const COUCH = {src: 'shorts/rashmika-kwk/stills/kwk.jpg', film: 'Koffee With Karan', year: 2026, credit: 'JioHotstar / Dharmatic (via ThePrint)', aspect: 4 / 3, focus: '50% 40%'};
const KARAN = {src: 'shorts/rashmika-kwk/stills/karan.jpg', film: 'Koffee With Karan', year: 2026, credit: 'JioHotstar (via Plex)', aspect: 1, focus: '38% 35%'};

export const plan: FunFactsPlan = {
  kicker: 'Did you know?',
  design: 'v2',
  palette: 'velvet',
  hook: {
    lines: ['hook'],
    headline: '100 बार शादी के\nलिए क्यों पूछा?',
    accent: ['100'],
    still: COUCH,
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'Airport पर\nproposal',
      accent: ['proposal'],
      layout: 'print',
      still: KARAN,
    },
    {
      lines: ['f2'],
      headline: '"मुझसे 100\nबार पूछो"',
      accent: ['100'],
      layout: 'number',
      number: {word: '100', value: 100, label: 'बार पूछो · पूरे एक साल'},
      still: COUCH,
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'रिश्ते का test,\nफिर Udaipur में शादी',
    accent: ['test,'],
    still: COUCH,
  },
  loop: {lines: ['loop']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Rashmika ने Vijay से 100 बार शादी के लिए क्यों पूछा? #shorts',
  altTitles: [
    'Vijay ने Rashmika से कहा "100 बार पूछो"? #shorts',
    'Koffee With Karan पर Vijay-Rashmika का शादी वाला किस्सा #shorts',
  ],
  description: `Koffee With Karan season 9 पर Rashmika Mandanna ने बताया कि airport पर उन्होंने Vijay Deverakonda से कहा "Let's get married", और Vijay ने जवाब दिया "Okay, you ask me a 100 times". Rashmika ने कहा "I asked him for an entire year". Vijay के मुताबिक़ वो रिश्ते को test कर रहे थे, क्योंकि शादी emotional impulse में नहीं होनी चाहिए. दोनों ने 26 February 2026 को Udaipur में शादी की (ThePrint).

Sources:
Vijay Deverakonda reveals on KWK why he made Rashmika ask him about marriage 100 times, ThePrint (October 2026) — https://theprint.in/feature/vijay-deverakonda-rashmika-mandanna-kwk/3078168/
Koffee With Karan season 9 episode 2, Plex — https://watch.plex.tv/show/koffee-with-karan/season/9/episode/2

Movie Idiots.

#RashmikaMandanna #VijayDeverakonda #KoffeeWithKaran #KaranJohar #Virosh #HindiShorts #MovieIdiots`,
  tags: [
    'rashmika mandanna', 'vijay deverakonda', 'koffee with karan', 'koffee with karan season 9', 'karan johar',
    'virosh', 'rashmika vijay marriage', 'rashmika vijay kwk', 'bollywood news', 'hindi shorts', 'movie idiots',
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

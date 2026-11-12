// "Did you know?" Short, design v2. Hook: did a ₹2 crore film make ₹113 crore?
// Budget ₹2 cr is "reported" (Wikipedia); ₹113.25 cr India gross by its 5th Monday (Pinkvilla); low opening, word of mouth (Wikipedia, Sacnilk).
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'premada-oorali';
export const title = '₹2 करोड़ की film ने ₹113 करोड़ कमा लिए? #shorts';
export const format = 'fun-facts' as const;
export const topic = 'premada';
export const music = 'spring-dream';
export const honorific = true;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: 'Did a ₹2 crore film make ₹113 crore?',
    text: '₹2 करोड़ की film ने ₹113 करोड़ कमा लिए?',
    say: 'दो करोड़ की फ़िल्म ने एक सौ तेरह करोड़ कमा लिए?',
    delivery: {emotion: 'curious'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [2],
    en: 'The Kannada film Premada Oorali released quietly in September, with new faces.',
    text: 'Kannada film Premada Oorali September में चुपचाप release हुई, नए चेहरों के साथ.',
    say: 'कन्नड़ फ़िल्म प्रेमदा ऊरली सितंबर में चुपचाप रिलीज़ हुई, नए चेहरों के साथ।',
    delivery: {emotion: 'storytelling'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [2, 1],
    en: 'The first week was weak, but then word of mouth kept growing the crowds.',
    text: 'पहला हफ़्ता कमज़ोर था, पर फिर word of mouth से भीड़ बढ़ती गई.',
    say: 'पहला हफ़्ता कमज़ोर था, पर फिर वर्ड ऑफ़ माउथ से भीड़ बढ़ती गई।',
    delivery: {emotion: 'conspiratorial', cues: [{word: 'बढ़ती', tag: 'excited'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [0, 2],
    en: 'Made on a reported ₹2 crore, it has now crossed ₹113 crore gross in India.',
    text: 'करीब ₹2 करोड़ के reported budget वाली ये film, India में ₹113 करोड़ gross पार कर चुकी है.',
    say: 'क़रीब दो करोड़ के रिपोर्टेड बजट वाली ये फ़िल्म, इंडिया में एक सौ तेरह करोड़ ग्रॉस पार कर चुकी है।',
    delivery: {emotion: 'storytelling', cues: [{word: '₹113', tag: 'surprised'}]},
  },
  {
    id: 'loop',
    role: 'loop',
    en: '₹2 crore to ₹113 crore?',
    text: '₹2 करोड़ से ₹113 करोड़?',
    say: 'दो करोड़ से एक सौ तेरह करोड़?',
    delivery: {emotion: 'playful'},
  },
];

export const sources = [
  {
    url: 'https://www.pinkvilla.com/entertainment/box-office/premada-oorali-box-office-collections-kannada-film-maintains-strong-momentum-on-5th-monday-grosses-rs-113-crore-1406130',
    note: 'Pinkvilla, Nov 2026: Premada Oorali "took its entire run to Rs. 113.25 crore gross at the Indian box office" by its 5th Monday; director Manoj Kumar; expected to close around Rs 125 cr.',
  },
  {
    url: 'https://www.sacnilk.com/quicknews/Premada_Oorali_2026_Box_Office_Collection_Day_41',
    note: 'Sacnilk, 3 Nov 2026: sixth weekend gross ₹4.83 cr, "nearly five times its opening"; shows rose from 708 to 795 in week six.',
  },
  {
    url: 'https://en.wikipedia.org/wiki/Premada_Oorali',
    note: 'Wikipedia: Kannada film by Manoj Kumar, released 25 Sep 2026; "Initially opening with low earnings", word of mouth "from the third week", "sleeper hit"; "made on a reported budget of ₹2 crore". Stars Shree Raam, Thapaswini Poonacha.',
  },
];

export const lexicon: Record<string, string> = {
  film: 'फ़िल्म',
  kannada: 'कन्नड़',
  premada: 'प्रेमदा',
  oorali: 'ऊरली',
  september: 'सितंबर',
  release: 'रिलीज़',
  word: 'वर्ड',
  of: 'ऑफ़',
  mouth: 'माउथ',
  reported: 'रिपोर्टेड',
  budget: 'बजट',
  india: 'इंडिया',
  gross: 'ग्रॉस',
};

const STILL = {src: 'shorts/premada-oorali/stills/still.jpg', film: 'Premada Oorali', year: 2026, credit: 'Vanilla Entertainments / Janakamma Productions (via Sacnilk)', aspect: 1, focus: '33% 40%'};
const POSTER = {src: 'shorts/premada-oorali/stills/poster.jpg', film: 'Premada Oorali', year: 2026, credit: 'Vanilla Entertainments / Janakamma Productions (poster via Wikipedia)', aspect: 4 / 3, focus: '55% 50%'};
const COUPLE = {src: 'shorts/premada-oorali/stills/couple.webp', film: 'Premada Oorali', year: 2026, credit: 'Vanilla Entertainments / Janakamma Productions (via Pinkvilla)', aspect: 1, focus: '55% 40%'};

export const plan: FunFactsPlan = {
  kicker: 'Did you know?',
  design: 'v2',
  palette: 'newsprint',
  hook: {
    lines: ['hook'],
    headline: '₹2 करोड़ की film,\n₹113 करोड़ कमाई?',
    accent: ['₹113'],
    still: STILL,
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'चुपचाप आई\nKannada film',
      accent: ['Kannada'],
      layout: 'print',
      still: POSTER,
    },
    {
      lines: ['f2'],
      headline: 'Word of mouth\nने बचाया',
      accent: ['mouth'],
      layout: 'ticket',
      ticket: {word: 'mouth', title: 'PREMADA OORALI', figure: 'HOUSEFULL', sub: 'week 3 onwards'},
      still: COUPLE,
      pop: {word: 'बढ़ती', text: 'WORD OF MOUTH'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: '₹2 करोड़ से\n₹113 करोड़ gross',
    accent: ['₹113'],
    still: STILL,
  },
  loop: {lines: ['loop']},
};

export const component = funFacts(plan);

export const youtube = {
  title: '₹2 करोड़ की film ने ₹113 करोड़ कमा लिए? #shorts',
  altTitles: [
    'Premada Oorali: ₹2 करोड़ से ₹113 करोड़ तक? #shorts',
    'Kannada की ये छोटी film ₹100 करोड़ पार कैसे? #shorts',
  ],
  description: `Kannada film Premada Oorali (director Manoj Kumar) 25 September 2026 को release हुई. Opening कमज़ोर थी, पर तीसरे हफ़्ते से word of mouth से film चल पड़ी (Wikipedia, Sacnilk). Reported budget करीब ₹2 करोड़ (Wikipedia), और Pinkvilla के मुताबिक़ film India में ₹113.25 करोड़ gross पार कर चुकी है.

Sources:
Premada Oorali box office collections, 5th Monday, Pinkvilla (November 2026) — https://www.pinkvilla.com/entertainment/box-office/premada-oorali-box-office-collections-kannada-film-maintains-strong-momentum-on-5th-monday-grosses-rs-113-crore-1406130
Premada Oorali box office collection day 41, Sacnilk (November 2026) — https://www.sacnilk.com/quicknews/Premada_Oorali_2026_Box_Office_Collection_Day_41
Premada Oorali, Wikipedia — https://en.wikipedia.org/wiki/Premada_Oorali

Movie Idiots.

#PremadaOorali #KannadaCinema #Sandalwood #SleeperHit #BoxOffice #HindiShorts #MovieIdiots`,
  tags: [
    'premada oorali', 'premada oorali box office', 'kannada movie', 'sandalwood', 'sleeper hit', 'manoj kumar',
    'kannada cinema 2026', 'low budget hit', 'box office', 'hindi shorts', 'movie idiots',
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

// "Did you know?" Short, design v2, shape `statement`. Ramayana: Part One passed Yash's KGF: Chapter 1 in four days.
// Facts: The Week (9 Nov 2026, Sacnilk India figures), Khaleej Times (9 Nov 2026), Wikipedia (KGF: Chapter 1 total),
// Oneindia (30 Oct 2026, cast). The film is discussed as a film and a business only (docs/channel-voice.md section 8).
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'ramayana-kgf';
export const title = 'Ramayana ने 4 दिन में Yash की KGF 1 पीछे छोड़ दी #shorts';
export const format = 'fun-facts' as const;
export const topic = 'ramayana';
export const music = 'mass-entry';
export const honorific = true;
// A "yes" answer and one big number: say it first, then how, and the catch.
export const shape = 'statement' as const;
export const ending = 'ask' as const;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: 'Ramayana passed Yash’s KGF 1 in four days.',
    text: 'Ramayana ने चार दिन में KGF 1 पार कर दी.',
    say: 'रामायण ने चार दिन में के जी एफ़ वन पार कर दी।',
    delivery: {emotion: 'excited'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [0, 1],
    en: 'It made ₹127 crore on day one, and about ₹500 crore worldwide by Sunday.',
    text: 'पहले दिन ₹127 करोड़ आए, और Sunday तक दुनिया भर से करीब ₹500 करोड़ हो गए.',
    say: 'पहले दिन एक सौ सत्ताईस करोड़ आए, और संडे तक दुनिया भर से क़रीब पाँच सौ करोड़ हो गए।',
    delivery: {emotion: 'matter-of-fact'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [2, 3],
    en: 'KGF 1 made about ₹250 crore in its whole run. And here, Yash is not even the hero. He plays Ravana.',
    text: 'KGF 1 ने पूरी run में करीब ₹250 करोड़ कमाए थे. और यहाँ Yash hero भी नहीं हैं. वो रावण बने हैं.',
    say: 'के जी एफ़ वन ने पूरी रन में क़रीब ढाई सौ करोड़ कमाए थे। और यहाँ यश हीरो भी नहीं हैं। वो रावण बने हैं।',
    delivery: {emotion: 'amused', cues: [{word: 'रावण', tag: 'smirks'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [0, 1],
    en: 'So in Yash’s list, only KGF 2 is ahead now. And Adipurush’s entire lifetime run? Crossed in four days.',
    text: 'यानी Yash की list में अब सिर्फ़ KGF 2 आगे है. और Adipurush की पूरी कमाई? चार दिन में पार.',
    say: 'यानी यश की लिस्ट में अब सिर्फ़ के जी एफ़ टू आगे है। और आदिपुरुष की पूरी कमाई? चार दिन में पार।',
    delivery: {emotion: 'impressed', cues: [{word: 'Adipurush', tag: 'laughs softly'}]},
  },
  {
    id: 'take',
    role: 'take',
    approved: true,
    en: 'For me, the real test is the second week.',
    text: 'मेरे हिसाब से असली test तो दूसरा हफ़्ता है.',
    say: 'मेरे हिसाब से असली टेस्ट तो दूसरा हफ़्ता है।',
    delivery: {emotion: 'calm'},
  },
  {
    id: 'loop',
    role: 'loop',
    en: 'Fellow idiots, which Yash do you want: KGF Yash, or Ravana Yash?',
    text: 'साथी idiots, आपको कौन-सा Yash चाहिए: KGF वाला, या रावण वाला?',
    say: 'साथी इडियट्स, आपको कौन-सा यश चाहिए: के जी एफ़ वाला, या रावण वाला?',
    delivery: {emotion: 'playful'},
  },
];

export const sources = [
  {
    url: 'https://www.theweek.in/news/entertainment/2026/11/09/ramayana-day-4-worldwide-box-office-500-crore-collection.html',
    note: 'The Week, 9 Nov 2026. Headline: "After four days, \'Ramayana\' becomes Yash\'s second-highest grossing film after \'KGF: Chapter 2\'". Opening day "₹127 crore"; "worldwide gross collection to ₹507.20 crore" after day 4; India gross ₹285.20 cr, net ₹238.85 cr (Sacnilk); overseas ₹222 cr. "For Yash, it ranks second behind KGF: Chapter 2".',
  },
  {
    url: 'https://www.khaleejtimes.com/entertainment/ranbir-kapoor-ramayana-worldwide-box-office-collection',
    note: 'Khaleej Times, 9 Nov 2026 (Sacnilk via India Today): about Rs 4.99 billion (₹499 cr) worldwide in the opening weekend, to Sunday 8 Nov; "has surpassed the lifetime worldwide box-office collection of Prabhas\' Adipurush in just four days" (Adipurush about Rs 3.93 billion). Telegraph figure Rs 5.07 billion.',
  },
  {
    url: 'https://en.wikipedia.org/wiki/K.G.F:_Chapter_1',
    note: 'KGF: Chapter 1 (2018) "earned ₹250 crore ... in its entire theatrical run" (infobox: est. ₹250 crore).',
  },
  {
    url: 'https://www.oneindia.com/entertainment/ramayana-runtime-revealed-ranbir-kapoors-film-gets-u-certificate-without-a-single-cut-8246171.html',
    note: 'Oneindia, 30 Oct 2026: Ranbir Kapoor as Rama, Yash as Ravana, Sai Pallavi as Sita.',
  },
];

export const lexicon: Record<string, string> = {
  ramayana: 'रामायण',
  yash: 'यश',
  kgf: 'के जी एफ़',
  sunday: 'संडे',
  run: 'रन',
  hero: 'हीरो',
  list: 'लिस्ट',
  adipurush: 'आदिपुरुष',
  test: 'टेस्ट',
  idiots: 'इडियट्स',
};

const POSTER = {src: 'shorts/ramayana-kgf/stills/poster.jpg', film: 'Ramayana', year: 2026, credit: 'Prime Focus Studios', aspect: 842 / 1263, focus: '50% 30%'};
const YASH = {src: 'shorts/ramayana-kgf/stills/yash.jpg', film: 'Yash', year: 2015, credit: 'Bollywood Hungama / Wikimedia Commons (CC BY 3.0)', aspect: 916 / 1582, focus: '50% 15%'};
const KGF = {src: 'shorts/ramayana-kgf/stills/kgf.jpg', film: 'K.G.F: Chapter 1', year: 2018, credit: 'Hombale Films', aspect: 3000 / 1685, focus: '50% 40%'};

export const plan: FunFactsPlan = {
  design: 'v2',
  palette: 'lagoon',
  hook: {lines: ['hook'], headline: 'Ramayana ने KGF 1\nपीछे छोड़ दी', accent: ['KGF'], still: POSTER, cuts: [{...KGF, word: 'KGF'}]},
  facts: [
    {
      lines: ['f1'],
      headline: 'चार दिन,\nदुनिया भर से',
      accent: ['चार'],
      layout: 'number',
      number: {word: '₹500', value: 500, prefix: '₹', suffix: ' करोड़', label: 'worldwide gross, 4 दिन (Sacnilk / The Week)'},
      still: POSTER,
    },
    {
      lines: ['f2'],
      headline: 'Yash यहाँ\nhero नहीं',
      accent: ['hero'],
      layout: 'versus',
      versus: {top: {...KGF, word: 'KGF'}, bottom: {...YASH, word: 'रावण'}, middle: 'HERO vs रावण'},
      react: {word: 'रावण', expression: 'shock'},
    },
  ],
  payoff: {lines: ['payoff'], headline: 'अब सिर्फ़\nKGF 2 आगे', accent: ['KGF 2'], still: YASH, react: {word: 'Adipurush', expression: 'happy'}},
  take: {lines: ['take'], headline: 'असली test\nदूसरा हफ़्ता', accent: ['दूसरा']},
  loop: {lines: ['loop'], headline: 'KGF वाला Yash\nया रावण वाला?', accent: ['रावण']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Ramayana ने 4 दिन में Yash की KGF 1 पीछे छोड़ दी #shorts',
  altTitles: [
    'Ramayana: 4 दिन में ₹500 करोड़, Yash की दूसरी सबसे बड़ी film #shorts',
    'रावण बनकर Yash ने अपनी ही KGF 1 पीछे छोड़ दी #shorts',
  ],
  description: `Ramayana: Part One (director Nitesh Tiwari; Ranbir Kapoor राम, Yash रावण) ने पहले दिन ₹127 करोड़ और चार दिन में दुनिया भर से करीब ₹500 करोड़ gross कमाए (Sacnilk / The Week: ₹507.20 करोड़). The Week के मुताबिक ये अब Yash की दूसरी सबसे बड़ी film है, सिर्फ़ KGF: Chapter 2 के पीछे. KGF: Chapter 1 ने पूरी run में करीब ₹250 करोड़ कमाए थे. Khaleej Times के मुताबिक Ramayana ने चार दिन में Adipurush की पूरी worldwide कमाई भी पार कर ली. सभी आँकड़े trade estimates हैं.

Sources:
After four days, 'Ramayana' becomes Yash's second-highest grossing film after 'KGF: Chapter 2', The Week (9 November 2026) — https://www.theweek.in/news/entertainment/2026/11/09/ramayana-day-4-worldwide-box-office-500-crore-collection.html
Ranbir Kapoor's 'Ramayana' nears Rs 5bn in worldwide collections, overtakes 'Adipurush', Khaleej Times (9 November 2026) — https://www.khaleejtimes.com/entertainment/ranbir-kapoor-ramayana-worldwide-box-office-collection
K.G.F: Chapter 1, Wikipedia — https://en.wikipedia.org/wiki/K.G.F:_Chapter_1

Movie Idiots.

#Ramayana #Yash #KGF #RanbirKapoor #BoxOffice #HindiShorts #MovieIdiots`,
  tags: ['ramayana', 'ramayana box office', 'ramayana collection', 'yash', 'yash ravana', 'kgf chapter 1', 'kgf 2', 'ranbir kapoor', 'adipurush', 'nitesh tiwari', 'bollywood box office', 'hindi shorts', 'movie idiots'],
  settings: {
    category: 'Film & Animation',
    language: 'Hindi',
    madeForKids: false,
    visibility: 'Private',
    alteredContent: 'No (stylised original animation, not realistic)',
    audience: 'Not made for kids',
  },
};

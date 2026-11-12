// "Did you know?" Short, design v2, shape `myth`. Belief: a big Hindi film's money comes from India.
// Ramayana: Part One after four days: ₹214-222 crore of about ₹500 crore came from overseas (about 43%).
// Facts: The Week (9 Nov 2026), Khaleej Times (9 Nov 2026, Sacnilk via India Today). Film and business only.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'ramayana-overseas';
export const title = 'Ramayana के हर ₹100 में ₹43 विदेश से आए #shorts';
export const format = 'fun-facts' as const;
export const topic = 'ramayana';
export const music = 'city-lights';
export const honorific = true;
// A well-known "fact" that is half true: the real version is in the payoff.
export const shape = 'myth' as const;
export const ending = 'twist' as const;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: 'Ramayana’s money comes from India? Not all of it.',
    text: 'Ramayana का पैसा India से आता है? पूरा नहीं.',
    say: 'रामायण का पैसा इंडिया से आता है? पूरा नहीं।',
    delivery: {emotion: 'teasing'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [0, 1],
    en: 'In India it made ₹285 crore in four days. Feels like that is the real money, and abroad is a bonus.',
    text: 'India में चार दिन में ₹285 करोड़ आए. लगता है यही असली कमाई है, विदेश तो bonus है.',
    say: 'इंडिया में चार दिन में दो सौ पचासी करोड़ आए। लगता है यही असली कमाई है, विदेश तो बोनस है।',
    delivery: {emotion: 'matter-of-fact'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [0, 1],
    en: 'But more than ₹210 crore came from abroad, out of about ₹500 crore worldwide.',
    text: 'पर विदेश से ₹210 करोड़ से ज़्यादा आए, कुल करीब ₹500 करोड़ में से.',
    say: 'पर विदेश से दो सौ दस करोड़ से ज़्यादा आए, कुल क़रीब पाँच सौ करोड़ में से।',
    delivery: {emotion: 'surprised', cues: [{word: 'विदेश', tag: 'emphasis'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [0, 1],
    en: 'So out of every ₹100, about ₹43 came from abroad. That is no bonus.',
    text: 'मतलब हर ₹100 में से करीब ₹43 विदेश से आए. ये bonus नहीं है.',
    say: 'मतलब हर सौ रुपये में से क़रीब तैंतालीस विदेश से आए। ये बोनस नहीं है।',
    delivery: {emotion: 'serious'},
  },
  {
    id: 'take',
    role: 'take',
    approved: true,
    en: 'I think the overseas audience will now help decide the budgets of big Hindi films.',
    text: 'मुझे लगता है, अब बड़ी Hindi films का budget विदेश की audience भी तय करेगी.',
    say: 'मुझे लगता है, अब बड़ी हिंदी फ़िल्म्स का बजट विदेश की ऑडियंस भी तय करेगी।',
    delivery: {emotion: 'thoughtful'},
  },
  {
    id: 'loop',
    role: 'loop',
    source: 0,
    en: 'And from IMAX screens alone, reportedly six million dollars.',
    text: 'और अकेले IMAX screens से, reportedly 6 million dollar.',
    say: 'और अकेले आईमैक्स स्क्रीन्स से, रिपोर्टेडली सिक्स मिलियन डॉलर।',
    delivery: {emotion: 'impressed'},
  },
];

export const sources = [
  {
    url: 'https://www.theweek.in/news/entertainment/2026/11/09/ramayana-day-4-worldwide-box-office-500-crore-collection.html',
    note: 'The Week, 9 Nov 2026: after day 4, "worldwide gross collection to ₹507.20 crore"; overseas "₹53 crore on Day 4, taking its total overseas gross collection to ₹222 crore" (222/507 = 43.8%); India gross ₹285.20 cr (Sacnilk). IMAX: "$6 million", "reportedly", source not named.',
  },
  {
    url: 'https://www.khaleejtimes.com/entertainment/ranbir-kapoor-ramayana-worldwide-box-office-collection',
    note: 'Khaleej Times, 9 Nov 2026 (Sacnilk via India Today), to Sunday 8 Nov: about Rs 4.99 billion (₹499 cr) worldwide; "overseas gross collections reached Rs 2.14 billion" (₹214 cr; 214/499 = 42.9%); domestic gross Rs 2.85 billion. Cites The Telegraph: Rs 5.07 billion worldwide, Rs 2.22 billion overseas.',
  },
];

export const lexicon: Record<string, string> = {
  ramayana: 'रामायण',
  india: 'इंडिया',
  hindi: 'हिंदी',
  theatres: 'थिएटर्स',
  bonus: 'बोनस',
  films: 'फ़िल्म्स',
  audience: 'ऑडियंस',
  budget: 'बजट',
  imax: 'आईमैक्स',
  screens: 'स्क्रीन्स',
  reportedly: 'रिपोर्टेडली',
  million: 'मिलियन',
  dollar: 'डॉलर',
};

const POSTER = {src: 'shorts/ramayana-overseas/stills/poster.jpg', film: 'Ramayana', year: 2026, credit: 'Prime Focus Studios', aspect: 842 / 1263, focus: '50% 30%'};
const YASH = {src: 'shorts/ramayana-overseas/stills/yash.jpg', film: 'Yash', year: 2015, credit: 'Bollywood Hungama / Wikimedia Commons (CC BY 3.0)', aspect: 916 / 1582, focus: '50% 15%'};

export const plan: FunFactsPlan = {
  design: 'v2',
  palette: 'newsprint',
  hook: {lines: ['hook'], headline: 'Ramayana का पैसा\nसिर्फ़ India से आया?', accent: ['India'], still: POSTER, pop: {word: 'पूरा', text: 'NOT ALL'}},
  facts: [
    {
      lines: ['f1'],
      headline: 'India से\n₹285 करोड़ आए',
      accent: ['₹285'],
      layout: 'ticket',
      ticket: {word: '₹285', title: 'RAMAYANA', figure: '₹285 करोड़', sub: 'India gross, 4 दिन (Sacnilk)'},
      still: POSTER,
      react: {word: 'bonus', expression: 'skeptic'},
    },
    {
      lines: ['f2'],
      headline: 'चार दिन में\nविदेश से',
      accent: ['विदेश'],
      layout: 'number',
      number: {word: '₹210', value: 210, prefix: '₹', suffix: '+ करोड़', label: 'overseas gross, 4 दिन (करीब ₹500 cr में से)'},
      still: YASH,
    },
  ],
  payoff: {lines: ['payoff'], headline: 'हर ₹100 में\n₹43 विदेश से', accent: ['₹43'], still: POSTER},
  take: {lines: ['take'], headline: 'Budget अब\nविदेश भी तय करेगा', accent: ['विदेश']},
  loop: {lines: ['loop'], headline: 'अकेले IMAX:\n$6 million', accent: ['IMAX']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Ramayana के हर ₹100 में ₹43 विदेश से आए #shorts',
  altTitles: [
    'Ramayana की करीब 43% कमाई विदेश से #shorts',
    'Ramayana ने विदेश से 4 दिन में ₹210 करोड़ से ज़्यादा कमाए #shorts',
  ],
  description: `Ramayana: Part One (director Nitesh Tiwari; Ranbir Kapoor, Yash, Sai Pallavi) ने चार दिन में दुनिया भर से करीब ₹500 करोड़ gross कमाए. इसमें से overseas gross: The Week के मुताबिक ₹222 करोड़ (₹507.20 करोड़ में से), Khaleej Times / Sacnilk के मुताबिक ₹214 करोड़ (₹499 करोड़ में से). यानी करीब 43%. The Week के मुताबिक IMAX से reportedly $6 million. सभी आँकड़े trade estimates हैं.

Sources:
After four days, 'Ramayana' becomes Yash's second-highest grossing film after 'KGF: Chapter 2', The Week (9 November 2026) — https://www.theweek.in/news/entertainment/2026/11/09/ramayana-day-4-worldwide-box-office-500-crore-collection.html
Ranbir Kapoor's 'Ramayana' nears Rs 5bn in worldwide collections, overtakes 'Adipurush', Khaleej Times (9 November 2026) — https://www.khaleejtimes.com/entertainment/ranbir-kapoor-ramayana-worldwide-box-office-collection

Movie Idiots.

#Ramayana #RanbirKapoor #Yash #BoxOffice #Overseas #HindiShorts #MovieIdiots`,
  tags: ['ramayana', 'ramayana overseas collection', 'ramayana box office', 'ramayana worldwide', 'ranbir kapoor', 'yash', 'sai pallavi', 'nitesh tiwari', 'overseas box office', 'imax', 'bollywood box office', 'hindi shorts', 'movie idiots'],
  settings: {
    category: 'Film & Animation',
    language: 'Hindi',
    madeForKids: false,
    visibility: 'Private',
    alteredContent: 'No (stylised original animation, not realistic)',
    audience: 'Not made for kids',
  },
};

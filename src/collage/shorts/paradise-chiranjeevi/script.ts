// "Did you know?" Short, design v2. Hook: after a ₹200 crore film, is Chiranjeevi's film shelved?
// Single source (Sacnilk, 28 Oct 2026). The shelving is a report, not official: the lines say so.
// The Paradise: budget up to ₹200 cr, ~₹173.85 cr worldwide; Nani (producer) said the Chiranjeevi film fell behind schedule.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'paradise-chiranjeevi';
export const title = '₹200 करोड़ की film के बाद Chiranjeevi की film बंद? #shorts';
export const format = 'fun-facts' as const;
export const topic = 'chiranjeevi';
export const music = 'pahadi-winter';
export const honorific = true;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: 'After a ₹200 crore film, is Chiranjeevi’s film shelved?',
    text: '₹200 करोड़ की film के बाद Chiranjeevi की film बंद हो गई?',
    say: 'दो सौ करोड़ की फ़िल्म के बाद चिरंजीवी की फ़िल्म बंद हो गई?',
    delivery: {emotion: 'curious'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [0],
    en: 'Nani’s The Paradise was reportedly made on a budget of up to ₹200 crore.',
    text: 'Nani की The Paradise, reportedly ₹200 करोड़ तक के budget में बनी थी.',
    say: 'नानी की द पैराडाइज़, रिपोर्टेडली दो सौ करोड़ तक के बजट में बनी थी।',
    delivery: {emotion: 'storytelling'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [0],
    en: 'But it made about ₹174 crore worldwide. And its director Srikanth Odela’s next film was with Chiranjeevi.',
    text: 'पर film ने worldwide करीब ₹174 करोड़ कमाए. और इसके director Srikanth Odela की अगली film, Chiranjeevi के साथ थी.',
    say: 'पर फ़िल्म ने वर्ल्डवाइड क़रीब एक सौ चौहत्तर करोड़ कमाए। और इसके डायरेक्टर श्रीकांत ओडेला की अगली फ़िल्म, चिरंजीवी के साथ थी।',
    delivery: {emotion: 'conspiratorial', cues: [{word: 'Chiranjeevi', tag: 'serious'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [0],
    en: 'Now reports say that film is shelved. But officially, it is not cancelled yet.',
    text: 'अब reports कहती हैं, वो film रुक गई है. पर officially, ये अभी cancel नहीं हुई.',
    say: 'अब रिपोर्ट्स कहती हैं, वो फ़िल्म रुक गई है। पर ऑफ़िशियली, ये अभी कैंसल नहीं हुई।',
    delivery: {emotion: 'storytelling', cues: [{word: 'officially,', tag: 'serious'}]},
  },
  {
    id: 'loop',
    role: 'loop',
    en: 'Chiranjeevi’s film... really shelved?',
    text: 'Chiranjeevi की film... सच में बंद?',
    say: 'चिरंजीवी की फ़िल्म... सच में बंद?',
    delivery: {emotion: 'playful'},
  },
];

export const sources = [
  {
    url: 'https://www.sacnilk.com/news/chiranjeevi-srikanth-odela-film-reportedly-shelved-amid-questions-over-the-paradises-box-office-performance',
    note: 'Sacnilk, 28 Oct 2026: Chiranjeevi-Srikanth Odela film "reportedly shelved"; The Paradise (Nani, Sept 2026) had "a reported budget of up to ₹200 crore" and "finished at approximately ₹173.85 crore worldwide"; Nani told THR India the film fell behind schedule; "remains uncertain rather than officially cancelled"; "no official statement has established" the box office caused it.',
  },
];

export const lexicon: Record<string, string> = {
  film: 'फ़िल्म',
  chiranjeevi: 'चिरंजीवी',
  nani: 'नानी',
  the: 'द',
  paradise: 'पैराडाइज़',
  reportedly: 'रिपोर्टेडली',
  budget: 'बजट',
  worldwide: 'वर्ल्डवाइड',
  director: 'डायरेक्टर',
  srikanth: 'श्रीकांत',
  odela: 'ओडेला',
  reports: 'रिपोर्ट्स',
  officially: 'ऑफ़िशियली',
  cancel: 'कैंसल',
};

const DUO = {src: 'shorts/paradise-chiranjeevi/stills/chiranjeevi-odela.jpg', film: 'Chiranjeevi and Srikanth Odela', credit: 'Film announcement photo (via Sacnilk)', aspect: 4 / 3, focus: '55% 35%'};
const CHIRU = {src: 'shorts/paradise-chiranjeevi/stills/chiranjeevi.jpg', film: 'Chiranjeevi', credit: 'Ministry of Tourism, Government of India / Wikimedia Commons (GODL-India)', aspect: 971 / 1012, focus: '50% 30%'};

export const plan: FunFactsPlan = {
  kicker: 'Did you know?',
  design: 'v2',
  palette: 'newsprint',
  hook: {
    lines: ['hook'],
    headline: 'Chiranjeevi की\nfilm बंद हो गई?',
    accent: ['बंद?'],
    still: DUO,
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'The Paradise:\n₹200 करोड़ तक',
      accent: ['₹200'],
      layout: 'number',
      number: {word: '₹200', value: 200, prefix: '₹', suffix: ' करोड़', label: 'The Paradise · reported budget (up to)'},
      still: DUO,
    },
    {
      lines: ['f2'],
      headline: 'कमाई करीब\n₹174 करोड़',
      accent: ['₹174'],
      layout: 'print',
      still: CHIRU,
      pop: {word: 'Chiranjeevi', text: 'NEXT: CHIRANJEEVI'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'Reports: रुकी,\nofficially cancel नहीं',
    accent: ['रुकी,'],
    still: DUO,
  },
  loop: {lines: ['loop']},
};

export const component = funFacts(plan);

export const youtube = {
  title: '₹200 करोड़ की film के बाद Chiranjeevi की film बंद? #shorts',
  altTitles: [
    'The Paradise के बाद Chiranjeevi-Srikanth Odela film रुकी? #shorts',
    'Nani की The Paradise का असर Chiranjeevi की film पर? #shorts',
  ],
  description: `Nani की The Paradise (director Srikanth Odela, September 2026) reportedly ₹200 करोड़ तक के budget में बनी और worldwide करीब ₹173.85 करोड़ कमाए (Sacnilk). Odela की अगली film Chiranjeevi के साथ थी, जिसे reports के मुताबिक़ shelve कर दिया गया है. Nani ने कहा था कि film schedule से पीछे चल रही है. Officially film cancel नहीं हुई है, और box office से इसका सीधा संबंध confirm नहीं है.

Source:
Chiranjeevi-Srikanth Odela film reportedly shelved, Sacnilk (28 October 2026) — https://www.sacnilk.com/news/chiranjeevi-srikanth-odela-film-reportedly-shelved-amid-questions-over-the-paradises-box-office-performance

Movie Idiots.

#Chiranjeevi #TheParadise #Nani #SrikanthOdela #TeluguCinema #HindiShorts #MovieIdiots`,
  tags: [
    'chiranjeevi', 'the paradise', 'nani', 'srikanth odela', 'chiranjeevi odela film', 'chiranjeevi film shelved',
    'the paradise box office', 'megastar', 'telugu cinema', 'hindi shorts', 'movie idiots',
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

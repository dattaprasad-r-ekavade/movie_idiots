// "Did you know?" Short, design v2. Hook: was Shraddha's Eetha sold for ₹90 crore before release?
// PVR Inox all-India distribution, reportedly ₹90 cr on advance (Pinkvilla exclusive, 1 Nov; Sacnilk 2 Nov citing Pinkvilla).
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'eetha-90';
export const title = 'Shraddha की Eetha release से पहले ₹90 करोड़ में बिकी? #shorts';
export const format = 'fun-facts' as const;
export const topic = 'shraddha';
export const music = 'golden-hour';
export const honorific = true;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: 'Was Shraddha’s Eetha sold for ₹90 crore before release?',
    text: 'Shraddha की Eetha release से पहले ₹90 करोड़ में बिकी?',
    say: 'श्रद्धा की ईठा रिलीज़ से पहले नब्बे करोड़ में बिकी?',
    delivery: {emotion: 'curious'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [0, 1],
    en: 'After Stree 2, Shraddha is bringing Eetha with Chhaava director Laxman Utekar.',
    text: 'Stree 2 के बाद Shraddha, Chhaava के director Laxman Utekar के साथ Eetha ला रही हैं.',
    say: 'स्त्री टू के बाद श्रद्धा, छावा के डायरेक्टर लक्ष्मण उतेकर के साथ ईठा ला रही हैं।',
    delivery: {emotion: 'storytelling'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [1],
    en: 'But it is a story of Tamasha and Lavani artists, not a big masala entertainer.',
    text: 'पर ये Tamasha और Lavani artists की कहानी है, कोई बड़ा masala entertainer नहीं.',
    say: 'पर ये तमाशा और लावणी आर्टिस्ट्स की कहानी है, कोई बड़ा मसाला एंटरटेनर नहीं।',
    delivery: {emotion: 'conspiratorial'},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [0, 1],
    en: 'Still, PVR Inox reportedly took its all-India rights for ₹90 crore, a huge deal for a female-led film.',
    text: 'फिर भी PVR Inox ने इसके all-India rights reportedly ₹90 करोड़ में लिए, female-led film के लिए बहुत बड़ा deal.',
    say: 'फिर भी पी वी आर आइनॉक्स ने इसके ऑल इंडिया राइट्स रिपोर्टेडली नब्बे करोड़ में लिए, फ़ीमेल लेड फ़िल्म के लिए बहुत बड़ी डील।',
    delivery: {emotion: 'storytelling', cues: [{word: '₹90', tag: 'surprised'}]},
  },
  {
    id: 'loop',
    role: 'loop',
    en: '₹90 crore... before release?',
    text: '₹90 करोड़... release से पहले?',
    say: 'नब्बे करोड़... रिलीज़ से पहले?',
    delivery: {emotion: 'playful'},
  },
];

export const sources = [
  {
    url: 'https://www.pinkvilla.com/entertainment/box-office/exclusive-shraddha-kapoors-eetha-fetches-whopping-rs-90-crore-from-pvr-inox-for-all-india-distribution-1406222',
    note: 'Pinkvilla exclusive, Nov 2026: "PVR Inox has bagged the domestic distribution rights of Eetha for a whopping amount of Rs. 90 crore"; "on an advance basis"; "a big deal, especially for a women-centric film"; first collaboration of Shraddha Kapoor and Laxman Utekar (Stree 2, Chhaava); release 4 Dec.',
  },
  {
    url: 'https://www.sacnilk.com/news/shraddha-kapoors-eetha-reportedly-bags-90-crore-theatrical-deal-among-biggest-for-female-led-films',
    note: 'Sacnilk, 2 Nov 2026 (citing Pinkvilla): "one of the biggest theatrical distribution deals for a female-led Hindi film"; film "rooted in Maharashtra\'s traditional Tamasha and Lavani culture rather than a conventional commercial entertainer".',
  },
];

export const lexicon: Record<string, string> = {
  shraddha: 'श्रद्धा',
  eetha: 'ईठा',
  release: 'रिलीज़',
  stree: 'स्त्री',
  chhaava: 'छावा',
  director: 'डायरेक्टर',
  laxman: 'लक्ष्मण',
  utekar: 'उतेकर',
  tamasha: 'तमाशा',
  lavani: 'लावणी',
  artists: 'आर्टिस्ट्स',
  masala: 'मसाला',
  entertainer: 'एंटरटेनर',
  pvr: 'पी वी आर',
  inox: 'आइनॉक्स',
  rights: 'राइट्स',
  reportedly: 'रिपोर्टेडली',
  film: 'फ़िल्म',
  deal: 'डील',
};

const STILL = {src: 'shorts/eetha-90/stills/still.webp', film: 'Eetha', year: 2026, credit: 'Maddock Films (via Pinkvilla)', aspect: 1, focus: '50% 30%'};
const SHRADDHA = {src: 'shorts/eetha-90/stills/shraddha.jpg', film: 'Shraddha Kapoor', credit: 'Bollywood Hungama / Wikimedia Commons (CC BY 3.0)', aspect: 585 / 882, focus: '50% 25%'};

export const plan: FunFactsPlan = {
  kicker: 'Did you know?',
  design: 'v2',
  palette: 'marquee',
  hook: {
    lines: ['hook'],
    headline: 'Eetha release से\nपहले ₹90 करोड़ में बिकी?',
    accent: ['₹90'],
    still: STILL,
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'Stree 2 + Chhaava\nकी जोड़ी',
      accent: ['Chhaava'],
      layout: 'print',
      still: SHRADDHA,
    },
    {
      lines: ['f2'],
      headline: 'Masala नहीं,\nTamasha की कहानी',
      accent: ['Tamasha'],
      layout: 'ticket',
      ticket: {word: 'Lavani', title: 'EETHA', figure: '4 DEC', sub: 'Tamasha · Lavani'},
      still: STILL,
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'PVR Inox: ₹90\nकरोड़ का deal',
    accent: ['₹90'],
    still: SHRADDHA,
  },
  loop: {lines: ['loop']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Shraddha की Eetha release से पहले ₹90 करोड़ में बिकी? #shorts',
  altTitles: [
    'Eetha का ₹90 करोड़ deal, female-led film के लिए record? #shorts',
    'Stree 2 के बाद Shraddha की film पर ₹90 करोड़ का दांव? #shorts',
  ],
  description: `Shraddha Kapoor की Eetha (director Laxman Utekar, Maddock Films, release 4 December 2026) Tamasha और Lavani artists की कहानी है. Pinkvilla के मुताबिक़ PVR Inox ने इसके all-India distribution rights advance basis पर reportedly ₹90 करोड़ में लिए. Sacnilk इसे female-led Hindi film के सबसे बड़े theatrical deals में गिनता है.

Sources:
Shraddha Kapoor's Eetha fetches Rs 90 crore from PVR Inox, Pinkvilla (November 2026) — https://www.pinkvilla.com/entertainment/box-office/exclusive-shraddha-kapoors-eetha-fetches-whopping-rs-90-crore-from-pvr-inox-for-all-india-distribution-1406222
Eetha reportedly bags 90 crore theatrical deal, Sacnilk (2 November 2026) — https://www.sacnilk.com/news/shraddha-kapoors-eetha-reportedly-bags-90-crore-theatrical-deal-among-biggest-for-female-led-films

Movie Idiots.

#Eetha #ShraddhaKapoor #LaxmanUtekar #Maddock #Bollywood #HindiShorts #MovieIdiots`,
  tags: [
    'eetha', 'eetha movie', 'shraddha kapoor', 'laxman utekar', 'eetha pvr inox', 'eetha 90 crore', 'tamasha',
    'lavani', 'maddock films', 'bollywood', 'hindi shorts', 'movie idiots',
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

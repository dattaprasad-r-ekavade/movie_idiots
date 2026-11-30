// Mental Facts #13. Sooraj Barjatya's Yeh Prem Mol Liya (27 Nov 2026; Ayushmann Khurrana as Prem Mishra, Sharvari).
// Sacnilk only (Bollywood Hungama is lower: 3.67 / 4.83 cr; do not mix): Day 1 ₹4.00 cr net, Day 2 ₹5.25 cr (+31%),
// two-day ₹9.25 cr net, worldwide ₹18.75 cr. Budget "approximately Rs 60-70 crore" per FPJ (single, "according to
// reports"). Vivah (2006): opening ₹0.83 cr, lifetime ~₹31.6 cr, Hit (Bollywood Hungama, Koimoi). Uunchai left out
// (opened slow but ended a flop). Salman's Instagram Story via India.com (single source).
// TODO 1 Dec: add the Monday (Day 4) Sacnilk figure to f2/payoff before the final voice.
// Topic, title A and take 1 approved by the owner on 29 Nov 2026.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'barjatya-monday';
export const title = 'Mental Facts #13: Barjatya की family film, Monday को पास या फेल?';
export const format = 'fun-facts' as const;
export const topic = 'barjatya';
export const music = 'golden-hour';
export const honorific = true;
export const shape = 'question' as const;
export const ending = 'twist' as const;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    source: 0,
    en: "Barjatya's new Prem is not Salman. Will it work?",
    text: 'Barjatya की नई film में Prem, Salman नहीं. चलेगी?',
    delivery: {emotion: 'curious', cues: [{word: 'Salman', tag: 'emphasis'}]},
  },
  {
    id: 'f1',
    role: 'setup',
    source: 1,
    en: 'In Yeh Prem Mol Liya, Ayushmann plays Prem. Sacnilk says it opened at just 4 crore, then grew 31 percent on Saturday.',
    text: 'Yeh Prem Mol Liya में Prem हैं Ayushmann. Sacnilk के हिसाब से film 4 करोड़ पर खुली, फिर Saturday को 31 प्रतिशत बढ़ी.',
    delivery: {emotion: 'measured'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: 0,
    en: 'But the budget is reportedly about 60 to 70 crore, and the film runs almost three hours.',
    text: 'लेकिन budget reportedly करीब 60 से 70 करोड़ है, और film करीब तीन घंटे लंबी है.',
    delivery: {emotion: 'concerned', cues: [{word: 'तीन', tag: 'emphasis'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: 3,
    en: "Barjatya has been here before. Vivah opened under 1 crore, and still ended as a hit with over 30 crore.",
    text: 'Barjatya ये पहले देख चुके हैं. Vivah पहले दिन एक करोड़ से भी कम पर खुली थी, और फिर 30 करोड़ से ज़्यादा कमाकर hit बनी.',
    delivery: {emotion: 'warm'},
  },
  {
    id: 'take',
    role: 'take',
    approved: true,
    en: "I think Barjatya's films always start slow, but run long.",
    text: 'मुझे लगता है, Barjatya की films हमेशा धीरे चलती हैं, पर लंबी चलती हैं.',
    delivery: {emotion: 'knowing'},
  },
  {
    id: 'loop',
    role: 'loop',
    source: 5,
    en: 'And the old Prem, Salman, wrote to him: lots of love, from your Prem.',
    text: 'और पुराने Prem, Salman ने उन्हें लिखा: Bahut saara prem, from your Prem.',
    delivery: {emotion: 'playful', music: 'swell', cues: [{word: 'Prem', tag: 'pause'}]},
  },
];

export const sources = [
  {
    url: 'https://www.sacnilk.com/quicknews/yeh_prem_mol_liya_2026_Box_Office_Collection_Day_2',
    note: 'Sacnilk, 28 Nov 2026: Day 1 ₹4.00 cr net; Day 2 "a net of ₹5.25 Cr across 7,126 shows" (+31%); worldwide gross ₹18.75 cr; runtime 2h 53m.',
  },
  {
    url: 'https://www.india.com/entertainment/bollywood/yeh-prem-mol-liya-box-office-collection-day-2-sooraj-barjatya-film-sees-31-percent-jump-inches-towards-rs-20-crore-worldwide-8548905/',
    note: 'India.com, 29 Nov 2026: same Sacnilk figures, ₹9.25 cr net in two days; Ayushmann plays Prem Mishra.',
  },
  {
    url: 'https://www.freepressjournal.in/entertainment/yeh-prem-mol-liya-box-office-collection-day-2-ayushmann-khurrana-sharvaris-film-sees-growth-after-slow-opening-collects-525-crore',
    note: 'FPJ, 29 Nov 2026: "According to reports, Sooraj Barjatya\'s directorial has been made on a budget of approximately Rs 60-70 crore."',
  },
  {
    url: 'https://www.bollywoodhungama.com/movie/vivah/box-office/',
    note: 'Vivah (2006): opening ₹0.83 cr; lifetime ₹31.56 cr nett; "The performance of Vivah was Hit." Koimoi: "It\'s Day 1 number was less than 1 crore" and 31.60 cr lifetime.',
  },
  {
    url: 'https://www.koimoi.com/box-office/fact-o-meter/fact-o-meter-6-box-office-facts-about-shahid-kapoor-amrita-rao-starrer-vivah-that-you-must-know/',
    note: 'Koimoi, 3 Jul 2020: Vivah "Day 1 number was less than 1 crore"; lifetime 31.60 crores.',
  },
  {
    url: 'https://www.india.com/entertainment/bollywood/salman-khan-congratulates-sooraj-barjatya-on-yeh-prem-mol-liya-sends-love-to-ayushmann-khurrana-sharvari-8548932/',
    note: 'India.com, 29 Nov 2026: Salman\'s Instagram Story: "Badhai Ho Sooraj Babu, Hearing Great Things about Yeh Prem Mol liya!! Bahut Saara Prem from your Prem."',
  },
];

export const lexicon: Record<string, string> = {
  barjatya: 'बड़जात्या',
  film: 'फ़िल्म',
  films: 'फ़िल्में',
  prem: 'प्रेम',
  salman: 'सलमान',
  yeh: 'ये',
  mol: 'मोल',
  liya: 'लिया',
  ayushmann: 'आयुष्मान',
  sacnilk: 'सैकनिल्क',
  saturday: 'सैटरडे',
  budget: 'बजट',
  reportedly: 'रिपोर्टेडली',
  vivah: 'विवाह',
  hit: 'हिट',
  bahut: 'बहुत',
  saara: 'सारा',
  from: 'फ़्रॉम',
  your: 'योर',
};

const BARJATYA = {src: 'shorts/barjatya-monday/stills/barjatya.jpg', film: 'Sooraj Barjatya', credit: 'Bollywood Hungama (CC BY 3.0)', aspect: 1.33, focus: '50% 30%'};
const AYUSHMANN = {src: 'shorts/barjatya-monday/stills/ayushmann.jpg', film: 'Ayushmann Khurrana', credit: 'Bollywood Hungama (CC BY 3.0)', aspect: 0.73, focus: '50% 25%'};
const STILL = {src: 'shorts/barjatya-monday/stills/ypml-still.webp', film: 'Yeh Prem Mol Liya', year: 2026, credit: 'Rajshri Films (via Pinkvilla)', aspect: 1.78, focus: '50% 35%'};
const COVER = {src: 'shorts/barjatya-monday/stills/ypml-cover.jpg', film: 'Yeh Prem Mol Liya', year: 2026, credit: 'Rajshri Films (via Bollywood Hungama)', aspect: 3.0, focus: '50% 30%'};
const SALMAN = {src: 'shorts/barjatya-monday/stills/salman.jpg', film: 'Salman Khan', year: 2012, credit: 'Bollywood Hungama (CC BY 3.0)', aspect: 0.66, focus: '50% 25%'};

export const plan: FunFactsPlan = {
  design: 'v2',
  palette: 'lagoon',
  kicker: 'Mental Facts #13',
  hook: {
    lines: ['hook'],
    headline: 'Salman के बिना\nBarjatya का Prem चलेगा?',
    accent: ['Prem'],
    still: STILL,
    cuts: [{...SALMAN, word: 'Salman'}],
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'Day 1 ₹4 करोड़,\nSaturday +31%',
      accent: ['+31%'],
      still: AYUSHMANN,
      layout: 'number',
      number: {word: '31', value: 31, prefix: '+', suffix: '%', label: 'Saturday vs Friday, India net · Sacnilk'},
    },
    {
      lines: ['f2'],
      headline: 'Budget ~₹60-70 करोड़ (रिपोर्ट),\nलगभग 3 घंटे',
      accent: ['3'],
      still: COVER,
      cuts: [{...STILL, word: 'तीन'}],
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'Vivah: ₹1 करोड़ से कम\nसे hit तक',
    accent: ['hit'],
    still: BARJATYA,
    react: {word: 'hit', expression: 'happy', pose: 'point'},
  },
  take: {
    lines: ['take'],
    headline: 'धीरे चलती हैं,\nलंबी चलती हैं?',
    accent: ['लंबी'],
    still: STILL,
  },
  loop: {lines: ['loop'], headline: 'Salman:\n"from your Prem"', accent: ['Prem"']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Mental Facts #13: Barjatya की family film, Monday को पास या फेल?',
  altTitles: [
    'Mental Facts #13: Yeh Prem Mol Liya Saturday को 31% बढ़ी, फिर Monday?',
    'Mental Facts #13: Salman के बिना Barjatya का Prem चलेगा?',
  ],
  description: `Mental Facts from Movie Idiots #13. Sooraj Barjatya की Yeh Prem Mol Liya (27 November) में Prem बने हैं Ayushmann Khurrana. Sacnilk के हिसाब से film पहले दिन ₹4 करोड़ net पर खुली और Saturday को 31% बढ़कर ₹5.25 करोड़; दो दिन में ₹9.25 करोड़ net, worldwide gross ₹18.75 करोड़. Budget reportedly करीब ₹60-70 करोड़, runtime करीब तीन घंटे. Barjatya की Vivah (2006) पहले दिन एक करोड़ से कम पर खुली थी और करीब ₹31 करोड़ कमाकर hit बनी. Box office के आंकड़े trackers के estimates हैं.\n\nSources:\nSacnilk, 28 Nov 2026 — https://www.sacnilk.com/quicknews/yeh_prem_mol_liya_2026_Box_Office_Collection_Day_2\nIndia.com, 29 Nov 2026 — https://www.india.com/entertainment/bollywood/yeh-prem-mol-liya-box-office-collection-day-2-sooraj-barjatya-film-sees-31-percent-jump-inches-towards-rs-20-crore-worldwide-8548905/\nFree Press Journal, 29 Nov 2026 — https://www.freepressjournal.in/entertainment/yeh-prem-mol-liya-box-office-collection-day-2-ayushmann-khurrana-sharvaris-film-sees-growth-after-slow-opening-collects-525-crore\nBollywood Hungama (Vivah) — https://www.bollywoodhungama.com/movie/vivah/box-office/\nKoimoi (Vivah) — https://www.koimoi.com/box-office/fact-o-meter/fact-o-meter-6-box-office-facts-about-shahid-kapoor-amrita-rao-starrer-vivah-that-you-must-know/\nIndia.com, 29 Nov 2026 — https://www.india.com/entertainment/bollywood/salman-khan-congratulates-sooraj-barjatya-on-yeh-prem-mol-liya-sends-love-to-ayushmann-khurrana-sharvari-8548932/\n\nPhotos: Bollywood Hungama (CC BY 3.0), via Wikimedia Commons; Yeh Prem Mol Liya images: Rajshri Films. Used for commentary.\n\nMovie Idiots.\n\n#MentalFacts #YehPremMolLiya #SoorajBarjatya #AyushmannKhurrana #BoxOffice #HindiShorts #MovieIdiots`,
  tags: ['mental facts', 'yeh prem mol liya', 'yeh prem mol liya box office', 'sooraj barjatya', 'ayushmann khurrana', 'sharvari', 'salman khan prem', 'vivah', 'rajshri', 'bollywood box office', 'hindi shorts', 'movie idiots'],
  settings: {category: 'Film & Animation', language: 'Hindi', madeForKids: false, visibility: 'Private', alteredContent: 'No (stylised edit of credited images)', audience: 'Not made for kids'},
};

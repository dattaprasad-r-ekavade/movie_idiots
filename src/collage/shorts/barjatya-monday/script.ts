// Mental Facts #13. Sooraj Barjatya's Yeh Prem Mol Liya (27 Nov 2026; Ayushmann Khurrana as Prem Mishra, Sharvari).
// Sacnilk only, re-checked 1 Dec 2026 (final figures): Fri 3.75 (revised from 4.00), Sat 5.25 (+40%), Sun 5.65,
// Mon 1.70 (-69.9% vs Sunday); four days 16.35 cr net, worldwide 30.80. Bollywood Hungama is lower (3.67 / 4.83 /
// 5.23 / 1.65): do not mix. Budget Rs 60-70 crore: unconfirmed reports (FPJ, TOI). Vivah (2006): opening 0.83 cr,
// lifetime ~31.6 cr net, Hit (Bollywood Hungama, Koimoi). Uunchai left out (opened slow but ended a flop).
// Topic, title A and take 1 approved by the owner on 29 Nov 2026, before the Monday figure. Checked 1 Dec: "always"
// in the take is contradicted by Prem Ratan Dhan Payo (40.35 cr opening, Bollywood Hungama); owner told.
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
    en: 'In Yeh Prem Mol Liya, Ayushmann plays Prem. Sacnilk says it opened at just 3.75 crore, then grew 40 percent on Saturday.',
    text: 'Yeh Prem Mol Liya में Prem हैं Ayushmann. Sacnilk के हिसाब से film पौने चार करोड़ पर खुली, फिर Saturday को 40 प्रतिशत बढ़ी.',
    delivery: {emotion: 'measured'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: 0,
    en: 'But Monday fell almost 70 percent from Sunday, to just 1.70 crore. And the budget is reportedly 60 to 70 crore.',
    text: 'लेकिन Monday की कमाई Sunday से करीब 70 प्रतिशत गिरी: सिर्फ़ एक करोड़ सत्तर लाख. और budget reportedly 60 से 70 करोड़ है.',
    delivery: {emotion: 'concerned', cues: [{word: 'गिरी', tag: 'emphasis'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: 3,
    en: "Barjatya's Vivah also opened under 1 crore, and ended as a hit with over 30 crore.",
    text: 'Barjatya की Vivah भी पहले दिन एक करोड़ से कम पर खुली थी, और 30 करोड़ से ज़्यादा कमाकर hit बनी.',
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
    en: 'And the old Prem, Salman, wrote on Instagram: lots of love, from your Prem.',
    text: 'और पुराने Prem, Salman ने Instagram पर लिखा: Bahut saara prem, from your Prem.',
    delivery: {emotion: 'playful', music: 'swell', cues: [{word: 'Prem', tag: 'pause'}]},
  },
];

export const sources = [
  {
    url: 'https://www.sacnilk.com/quicknews/yeh_prem_mol_liya_2026_Box_Office_Collection_Day_4',
    note: 'Sacnilk, 30 Nov 2026 10:17 pm: Day 4 (Monday) ₹1.70 cr net, final; "69.9% drop" vs Sunday ₹5.65 cr.',
  },
  {
    url: 'https://www.sacnilk.com/quicknews/yeh_prem_mol_liya_2026_Box_Office_Collection_Day_2',
    note: 'Sacnilk: Day 1 ₹3.75 cr net (final, revised from 4.00); Day 2 ₹5.25 cr, "a 40.0% rise". Runtime 2h 53m.',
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
  monday: 'मंडे',
  sunday: 'संडे',
  instagram: 'इंस्टाग्राम',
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
const POSTER = {src: 'shorts/barjatya-monday/stills/poster.jpg', credit: 'Rajshri Films (via Bollywood Hungama)', aspect: 0.8, focus: '50% 40%'};
const FAMILY = {src: 'shorts/barjatya-monday/stills/family.jpg', credit: 'Rajshri Films (via Bollywood Hungama)', aspect: 0.8, focus: '50% 40%'};
const COUPLE = {src: 'shorts/barjatya-monday/stills/couple.jpg', credit: 'Rajshri Films (via Bollywood Hungama)', aspect: 0.81, focus: '50% 40%'};
const DRUM = {src: 'shorts/barjatya-monday/stills/drum.jpg', film: 'Yeh Prem Mol Liya', year: 2026, credit: 'Rajshri Films (via TMDB)', aspect: 1.78, focus: '50% 40%'};
const VIVAH_POSTER = {src: 'shorts/barjatya-monday/stills/vivah-poster.jpg', credit: 'Rajshri Productions (via TMDB)', aspect: 0.67, focus: '50% 40%'};
const VIVAH = {src: 'shorts/barjatya-monday/stills/vivah-still.jpg', film: 'Vivah', year: 2006, credit: 'Rajshri Productions (via Indian Express)', aspect: 1.8, focus: '50% 40%'};
const HAHK = {src: 'shorts/barjatya-monday/stills/hahk.jpg', credit: 'Rajshri Productions (via TMDB)', aspect: 0.67, focus: '50% 40%'};
const SALMAN_SOORAJ = {src: 'shorts/barjatya-monday/stills/salman-sooraj.jpg', film: 'Salman Khan, Sooraj Barjatya', credit: 'Times of India', aspect: 1.78, focus: '50% 40%'};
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
      headline: 'Day 1 ₹3.75 करोड़,\nSaturday +40%',
      accent: ['+40%'],
      still: POSTER,
      cuts: [{...AYUSHMANN, word: 'Ayushmann', replace: true}, {...COUPLE, word: 'खुली', replace: true}, {...DRUM, word: 'Saturday', replace: true}],
      pop: {word: '40', text: '+40%'},
    },
    {
      lines: ['f2'],
      headline: 'Monday ₹1.70 करोड़,\nSunday से -70%',
      accent: ['-70%'],
      still: FAMILY,
      cuts: [{...DRUM, word: 'गिरी', replace: true}, {...POSTER, word: 'budget', replace: true}],
      pop: {word: '70', text: '-70%'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'Vivah: ₹1 करोड़ से कम\nसे hit तक',
    accent: ['hit'],
    still: BARJATYA,
    cuts: [{...VIVAH_POSTER, word: 'Vivah'}, {...VIVAH, word: '30'}],
    react: {word: 'hit', expression: 'happy', pose: 'point'},
  },
  take: {
    lines: ['take'],
    headline: 'धीरे चलती हैं,\nलंबी चलती हैं?',
    accent: ['लंबी'],
    still: HAHK,
    cuts: [{...COUPLE, word: 'लंबी'}],
  },
  loop: {lines: ['loop'], headline: 'Salman:\n"from your Prem"', accent: ['Prem"'], cuts: [{...SALMAN, word: 'Salman'}, {...SALMAN_SOORAJ, word: 'Bahut'}, {...STILL, word: 'from'}]},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Mental Facts #13: Barjatya की family film, Monday को पास या फेल?',
  altTitles: [
    'Mental Facts #13: Yeh Prem Mol Liya Saturday को 40% बढ़ी, फिर Monday?',
    'Mental Facts #13: Salman के बिना Barjatya का Prem चलेगा?',
  ],
  description: `Mental Facts from Movie Idiots #13. Sooraj Barjatya की Yeh Prem Mol Liya (27 November) में Prem बने हैं Ayushmann Khurrana. Sacnilk के हिसाब से film पहले दिन ₹3.75 करोड़ net पर खुली, Saturday को 40% बढ़कर ₹5.25 करोड़, और Monday को Sunday से करीब 70% गिरकर ₹1.70 करोड़; चार दिन में ₹16.35 करोड़ net, worldwide gross ₹30.80 करोड़. Budget reports में ₹60-70 करोड़ बताया गया है (makers ने confirm नहीं किया). Barjatya की Vivah (2006) पहले दिन एक करोड़ से कम पर खुली थी और करीब ₹31 करोड़ net कमाकर hit बनी. Box office के आंकड़े trackers के estimates हैं.\n\nSources:\nSacnilk Day 4 — https://www.sacnilk.com/quicknews/yeh_prem_mol_liya_2026_Box_Office_Collection_Day_4\nSacnilk Day 2 — https://www.sacnilk.com/quicknews/yeh_prem_mol_liya_2026_Box_Office_Collection_Day_2\nFree Press Journal, 29 Nov 2026 — https://www.freepressjournal.in/entertainment/yeh-prem-mol-liya-box-office-collection-day-2-ayushmann-khurrana-sharvaris-film-sees-growth-after-slow-opening-collects-525-crore\nBollywood Hungama (Vivah) — https://www.bollywoodhungama.com/movie/vivah/box-office/\nKoimoi (Vivah) — https://www.koimoi.com/box-office/fact-o-meter/fact-o-meter-6-box-office-facts-about-shahid-kapoor-amrita-rao-starrer-vivah-that-you-must-know/\nIndia.com, 29 Nov 2026 — https://www.india.com/entertainment/bollywood/salman-khan-congratulates-sooraj-barjatya-on-yeh-prem-mol-liya-sends-love-to-ayushmann-khurrana-sharvari-8548932/\n\nPhotos: Bollywood Hungama (CC BY 3.0), via Wikimedia Commons; Yeh Prem Mol Liya, Vivah और Hum Aapke Hain Koun images: Rajshri (via Bollywood Hungama, Pinkvilla, TMDB, Indian Express); Salman-Barjatya photo: Times of India. Used for commentary.\n\nMovie Idiots.\n\n#MentalFacts #YehPremMolLiya #SoorajBarjatya #AyushmannKhurrana #BoxOffice #HindiShorts #MovieIdiots`,
  tags: ['mental facts', 'yeh prem mol liya', 'yeh prem mol liya box office', 'sooraj barjatya', 'ayushmann khurrana', 'sharvari', 'salman khan prem', 'vivah', 'rajshri', 'bollywood box office', 'hindi shorts', 'movie idiots'],
  settings: {category: 'Film & Animation', language: 'Hindi', madeForKids: false, visibility: 'Private', alteredContent: 'No (stylised edit of credited images)', audience: 'Not made for kids'},
};

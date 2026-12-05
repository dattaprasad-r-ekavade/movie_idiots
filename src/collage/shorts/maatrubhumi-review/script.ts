// Mental Facts #17 (review Short). Maatrubhumi: May War Rest in Peace (dir. Apoorva Lakhia, released 4 Dec 2026).
// Owner brief (5 Dec 2026): audience reactions, critics, ticket sales, predictions, and whether it can be Salman's first
// film below 100 crore. Research: projects/shorts/maatrubhumi-review/research/codex-A.md and codex-B.md (5 Dec, afternoon).
// Day 1 trackers differ (Bollywood Hungama 6.40, Sacnilk 6.75 crore India net): the script names Sacnilk.
// "First below 100 crore" is not literally true (Main Aurr Mrs Khanna 2009; Antim 2021, where Aayush Sharma was the
// lead; Radhe 2021, a pandemic hybrid release), so the hook asks the question and the payoff uses only the two most
// recent Salman films, which both crossed 100 crore. No named analyst has a post-release lifetime forecast: none is given.
// Galwan subject: not discussed (no politics). Take (owner lens 2, the audience) and title 2 approved by the owner on 5 Dec 2026.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'maatrubhumi-review';
export const title = 'Mental Facts #17: Salman की Maatrubhumi, पहले दिन सिर्फ़ 6.75 करोड़';
export const format = 'fun-facts' as const;
export const topic = 'salman';
export const music = 'mass-entry';
export const honorific = true;
export const shape = 'question' as const;
export const ending = 'ask' as const;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    source: 0,
    en: "Will Salman's new film stop below 100 crore?",
    text: 'Salman की नई film 100 करोड़ से नीचे रुकेगी?',
    delivery: {emotion: 'skeptical', cues: [{word: 'नीचे', tag: 'emphasis'}]},
  },
  {
    id: 'f1',
    role: 'setup',
    source: 0,
    en: 'Sacnilk says Maatrubhumi made about 6.75 crore on day one.',
    text: 'Sacnilk के मुताबिक Maatrubhumi ने पहले दिन करीब 6.75 करोड़ कमाए.',
    say: 'सैकनिल्क के मुताबिक मातृभूमि ने पहले दिन करीब पौने सात करोड़ कमाए.',
    delivery: {emotion: 'blunt'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: 1,
    en: "One fan on X wrote: what an entry! But critics split, from four stars to Outlook's one.",
    text: 'X पर एक fan ने लिखा: what an entry! लेकिन critics बंट गए, चार star से Outlook के एक star तक.',
    delivery: {emotion: 'amused', cues: [{word: 'लेकिन', tag: 'pause'}]},
  },
  {
    id: 'f3',
    role: 'tension',
    source: 2,
    en: 'Trade analyst Ramesh Bala had predicted 8 to 12 crore. It came in lower.',
    text: 'Trade analyst Ramesh Bala ने 8 से 12 करोड़ बताए थे. Film उससे भी नीचे रही.',
    delivery: {emotion: 'dry'},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: 3,
    en: "As the hero, Salman's last two films both crossed 100 crore. This one needs about 15 times its first day.",
    text: 'Hero के तौर पर Salman की पिछली दो films 100 करोड़ पार गईं. इसे पहले दिन का करीब 15 गुना चाहिए.',
    delivery: {emotion: 'grave', cues: [{word: '15', tag: 'emphasis'}]},
  },
  {
    id: 'take',
    role: 'take',
    approved: true,
    en: "I think our audience saves Bhai despite the flaws. Let's see this time.",
    text: 'मुझे लगता है, हमारी audience कमियों के बावजूद Bhai को बचा लेती है. इस बार देखते हैं.',
    delivery: {emotion: 'firm'},
  },
  {
    id: 'loop',
    role: 'loop',
    source: 2,
    en: 'Monday will decide. Our idiots: Maatrubhumi, hit or flop?',
    text: 'Monday बताएगा. हमारे idiots, Maatrubhumi: hit या flop?',
    delivery: {emotion: 'teasing', music: 'swell'},
  },
];

export const sources = [
  {
    url: 'https://www.sacnilk.com/quicknews/Battle_of_Galwan_2026_Box_Office_Collection_Day_1',
    note: 'Sacnilk, updated 4 Dec 2026, 10:08 PM IST: day 1 India net 6.75 crore, India gross 8.00 crore, 9,204 shows; overseas 3.75 crore, worldwide 11.75 crore gross. Bollywood Hungama reports 6.40 crore net (5 Dec, 9:04 AM): https://www.bollywoodhungama.com/news/box-office-special-features/maatrubhumi-box-office-day-1-salman-khan-film-opens-at-rs-6-40-crores-sells-over-3-lakh-tickets-across-nearly-9000-shows/ . Sikandar day 1: Koimoi 30.06 crore net (https://www.koimoi.com/box-office/sikandar-box-office-collection-day-1-salman-khan-fails-to-beat-shah-rukh-khans-biggest-eid-record), Sacnilk 26.00 crore net (https://www.sacnilk.com/quicknews/Sikandar_2025_Box_Office_Collection_Day_1).',
  },
  {
    url: 'https://www.indiatoday.in/movies/bollywood/story/maatrubhumi-x-review-salman-bhai-in-his-element-but-viewers-have-mixed-reactions-3053594-2026-12-04',
    note: 'India Today, 4 Dec 2026: X reactions, "BHAI SAHAB, WHAT AN ENTRY!" and "#Maatrubhumi: DISASTER"; mixed. Critics: Bollywood Bubble 4/5 (https://www.bollywoodbubble.com/movie-reviews/maatrubhumi-review-salman-khan-roars-with-patriotism-a-powerful-message-and-his-signature-swag/); Outlook (Aishani Biswas) 1/5 (https://www.outlookindia.com/art-entertainment/movie-review/maatrubhumi-review-salman-khans-war-drama-loses-its-way-in-a-battle-for-peace); Times of India 2.5/5 "preaches peace but lacks punch".',
  },
  {
    url: 'https://varietyindia.com/maatrubhumi-vs-eetha-box-office-prediction-salman-khans-film-may-open-at-8-12-crore-shraddha-kapoors-eyes-5-8/',
    note: 'Variety India, 2 Dec 2026: Ramesh Bala projected 8-12 crore day 1 and 24-36 crore opening weekend. No named post-release lifetime forecast found (5 Dec). Koimoi advance: 1.36 lakh tickets, "Salman Khan\'s lowest opening day pre-sales post-covid" (https://www.koimoi.com/box-office/maatrubhumi-box-office-day-1-advance-booking-final-records-salman-khans-lowest-opening-day-pre-sales-post-covid/).',
  },
  {
    url: 'https://www.bollywoodhungama.com/movie/tiger-3/box-office/',
    note: 'Salman\'s last two lead releases before Maatrubhumi: Tiger 3 (Nov 2023) lifetime 285.52 crore net (Bollywood Hungama) and Sikandar (Mar 2025). Before them, Kisi Ka Bhai Kisi Ki Jaan (Apr 2023) 110.53 crore (Bollywood Hungama; Box Office India 101.44). Sikandar lifetime 103.45 crore (Bollywood Hungama, https://www.bollywoodhungama.com/celebrity/salman-khan/box-office/crore-club/) / 110.36 crore (Sacnilk). 100 / 6.75 = 14.8, "about 15 times".',
  },
];

export const lexicon: Record<string, string> = {
  salman: 'सलमान',
  x: 'एक्स',
  hero: 'हीरो',
  audience: 'ऑडियंस',
  maatrubhumi: 'मातृभूमि',
  film: 'फ़िल्म',
  films: 'फ़िल्म्स',
  sikandar: 'सिकंदर',
  theatre: 'थिएटर',
  fans: 'फ़ैन्स',
  bhai: 'भाई',
  sahab: 'साहब',
  what: 'व्हॉट',
  an: 'एन',
  entry: 'एंट्री',
  critics: 'क्रिटिक्स',
  star: 'स्टार',
  outlook: 'आउटलुक',
  release: 'रिलीज़',
  trade: 'ट्रेड',
  analyst: 'एनालिस्ट',
  ramesh: 'रमेश',
  bala: 'बाला',
  opening: 'ओपनिंग',
  kisi: 'किसी',
  ka: 'का',
  ki: 'की',
  jaan: 'जान',
  monday: 'मंडे',
  idiots: 'इडियट्स',
  hit: 'हिट',
  flop: 'फ़्लॉप',
};

const WAR = {src: 'shorts/maatrubhumi-review/stills/war.jpg', film: 'Maatrubhumi', year: 2026, credit: 'Salman Khan Films (via Bollywood Hungama)', aspect: 1.3, focus: '50% 30%'};
const COUPLE = {src: 'shorts/maatrubhumi-review/stills/couple.jpg', film: 'Maatrubhumi', year: 2026, credit: 'Salman Khan Films (via Bollywood Hungama)', aspect: 1.6, focus: '50% 0%'};
const SALMAN = {src: 'shorts/maatrubhumi-review/stills/salman.jpg', film: 'Salman Khan', year: 2012, credit: 'Bollywood Hungama (CC BY 3.0)', aspect: 0.66, focus: '50% 25%'};
const TRAILER = {src: 'shorts/maatrubhumi-review/stills/trailer.jpg', film: 'Maatrubhumi', year: 2026, credit: 'Salman Khan Films (via India.com)', aspect: 1.78, focus: '48% 30%'};

export const plan: FunFactsPlan = {
  design: 'v2',
  palette: 'lagoon',
  kicker: 'Mental Facts #17',
  hook: {
    lines: ['hook'],
    headline: 'Salman का नाम\n100 करोड़ तक चलेगा?',
    accent: ['100'],
    still: WAR,
    cuts: [{...TRAILER, word: 'नीचे'}],
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'पहले दिन\nसिर्फ़ ₹6.75 करोड़',
      accent: ['₹6.75'],
      still: TRAILER,
      layout: 'ticket',
      ticket: {word: '6.75', title: 'DAY 1 · INDIA NET', figure: '₹6.75 CR', sub: 'Sacnilk'},
    },
    {
      lines: ['f2'],
      headline: 'Fans: सीटियां\nCritics: 4★ से 1★',
      accent: ['1★'],
      still: COUPLE,
      cuts: [{...WAR, word: 'critics'}],
      react: {word: 'Outlook', expression: 'shock', pose: 'point'},
    },
    {
      lines: ['f3'],
      headline: 'Prediction से\nभी नीचे',
      accent: ['नीचे'],
      layout: 'versus',
      versus: {top: {...TRAILER}, bottom: {...SALMAN, word: 'Film'}, middle: '₹8-12 vs ₹6.75'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: '100 करोड़ के लिए\n15 गुना चाहिए',
    accent: ['15'],
    still: WAR,
  },
  take: {
    lines: ['take'],
    headline: 'Audience फिर\nबचा सकती है?',
    accent: ['Audience'],
    still: SALMAN,
  },
  loop: {lines: ['loop'], headline: 'Monday बताएगा', accent: ['Monday']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Mental Facts #17: Salman की Maatrubhumi, पहले दिन सिर्फ़ 6.75 करोड़',
  altTitles: [
    'Mental Facts #17: Maatrubhumi 100 करोड़ से नीचे रुकेगी?',
    'Mental Facts #17: Fans ने सीटियां मारीं, Outlook ने 1 star दिया',
    'Mental Facts #17: Maatrubhumi review: hit या flop?',
  ],
  description: `Mental Facts from Movie Idiots #17. Salman Khan की Maatrubhumi (director Apoorva Lakhia) 4 December को release हुई. Sacnilk के मुताबिक पहले दिन India net करीब 6.75 करोड़ (Bollywood Hungama: 6.40 करोड़), जो Sikandar के पहले दिन के आधे से भी कम है (Sacnilk: 26 करोड़ net; Koimoi: 30.06 करोड़ net). India Today के मुताबिक theatres में entry पर सीटियां बजीं, पर critics बंटे: Bollywood Bubble ने 4/5 दिए, Outlook ने 1/5. Release से पहले Ramesh Bala ने पहले दिन के लिए 8 से 12 करोड़ बताए थे. Hero के तौर पर Salman की पिछली दो films, Tiger 3 (285.52 करोड़) और Sikandar (103.45 करोड़), दोनों 100 करोड़ net पार गई थीं (Bollywood Hungama). ये सारे आंकड़े trade trackers के हैं, और trackers के आंकड़े अलग-अलग हैं.\n\nSources:\nSacnilk, 4 Dec 2026 — https://www.sacnilk.com/quicknews/Battle_of_Galwan_2026_Box_Office_Collection_Day_1\nBollywood Hungama, 5 Dec 2026 — https://www.bollywoodhungama.com/news/box-office-special-features/maatrubhumi-box-office-day-1-salman-khan-film-opens-at-rs-6-40-crores-sells-over-3-lakh-tickets-across-nearly-9000-shows/\nIndia Today, 4 Dec 2026 — https://www.indiatoday.in/movies/bollywood/story/maatrubhumi-x-review-salman-bhai-in-his-element-but-viewers-have-mixed-reactions-3053594-2026-12-04\nOutlook, 4 Dec 2026 — https://www.outlookindia.com/art-entertainment/movie-review/maatrubhumi-review-salman-khans-war-drama-loses-its-way-in-a-battle-for-peace\nBollywood Bubble — https://www.bollywoodbubble.com/movie-reviews/maatrubhumi-review-salman-khan-roars-with-patriotism-a-powerful-message-and-his-signature-swag/\nKoimoi (Sikandar day 1) — https://www.koimoi.com/box-office/sikandar-box-office-collection-day-1-salman-khan-fails-to-beat-shah-rukh-khans-biggest-eid-record\nSacnilk (Sikandar day 1) — https://www.sacnilk.com/quicknews/Sikandar_2025_Box_Office_Collection_Day_1\nVariety India, 2 Dec 2026 — https://varietyindia.com/maatrubhumi-vs-eetha-box-office-prediction-salman-khans-film-may-open-at-8-12-crore-shraddha-kapoors-eyes-5-8/\nBollywood Hungama (Tiger 3) — https://www.bollywoodhungama.com/movie/tiger-3/box-office/\nBollywood Hungama (Sikandar) — https://www.bollywoodhungama.com/celebrity/salman-khan/box-office/crore-club/\n\nPhotos: Bollywood Hungama (CC BY 3.0), via Wikimedia Commons; Maatrubhumi stills: Salman Khan Films. Used for commentary.\n\nMovie Idiots.\n\n#MentalFacts #SalmanKhan #Maatrubhumi #Bollywood #HindiShorts #MovieIdiots`,
  tags: ['mental facts', 'salman khan', 'maatrubhumi', 'maatrubhumi review', 'maatrubhumi box office', 'maatrubhumi day 1 collection', 'salman khan box office', 'apoorva lakhia', 'bollywood news', 'hindi shorts', 'movie idiots'],
  settings: {category: 'Film & Animation', language: 'Hindi', madeForKids: false, visibility: 'Private', alteredContent: 'No (stylised edit of credited images)', audience: 'Not made for kids'},
};

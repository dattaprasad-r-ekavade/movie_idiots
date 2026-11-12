// "Did you know?" Short, design v2 (newsprint). Hook: how is Ayushmann's ₹65 crore film doing?
// Facts: Udta Teer (2026, Ayushmann Khurrana, Sara Ali Khan) moved from 9 Oct to 23 Oct to avoid
// Drishyam 3 (Business Today); opening ₹4.10 cr net (Sacnilk); 9-day India net about ₹38 cr (Sacnilk,
// 1 Nov 2026; Bollywood Hungama ₹36.84 cr). Budget ₹65 cr is unofficial (Digit; FPJ "50-65"; Wikipedia).
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'udta-teer';
export const title = 'Ayushmann की ₹65 करोड़ की film का हाल क्या है? #shorts';
export const format = 'fun-facts' as const;
// Background bed from public/music (original, music-mania); credited automatically in youtube.txt.
export const topic = 'ayushmann';
export const music = 'golden-hour';
export const honorific = true;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: "How is Ayushmann's ₹65 crore film doing?",
    text: "Ayushmann की ₹65 करोड़ की film का हाल क्या है?",
    say: "आयुष्मान की पैंसठ करोड़ की फ़िल्म का हाल क्या है?",
    delivery: {emotion: 'curious'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [2, 5],
    en: "The spy comedy Udta Teer dodged Drishyam 3 and released on 23 October.",
    text: "Spy comedy Udta Teer, Drishyam 3 से बचकर 23 October को आई.",
    say: "स्पाई कॉमेडी उड़ता तीर, दृश्यम थ्री से बचकर तेईस अक्टूबर को आई।",
    delivery: {emotion: 'storytelling'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [1, 0],
    en: "But on day one, it opened at just ₹4.10 crore.",
    text: "पर पहले दिन opening सिर्फ़ ₹4.10 करोड़ की मिली.",
    say: "पर पहले दिन ओपनिंग सिर्फ़ चार करोड़ दस लाख की मिली।",
    delivery: {emotion: 'conspiratorial', cues: [{word: 'सिर्फ़', tag: 'surprised'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [0, 3, 4, 6],
    en: "In 9 days, about ₹38 crore net in India. Reports put the budget at ₹65 crore.",
    text: "9 दिन में India में करीब ₹38 करोड़ net. Reports के मुताबिक budget ₹65 करोड़.",
    say: "नौ दिन में इंडिया में करीब अड़तीस करोड़ नेट। रिपोर्ट्स के मुताबिक बजट पैंसठ करोड़।",
    delivery: {emotion: 'storytelling', cues: [{word: 'करीब', tag: 'surprised'}]},
  },
  {
    id: 'loop',
    role: 'loop',
    en: "The ₹65 crore film's state?",
    text: "₹65 करोड़ वाली film का हाल?",
    say: "पैंसठ करोड़ वाली फ़िल्म का हाल?",
    delivery: {emotion: 'playful'},
  },
];

export const sources = [
  {
    url: 'https://www.sacnilk.com/news/Udta_Teer_2026_Box_Office_Collection_Day_Wise_Worldwide',
    note: 'Sacnilk tracker, updated 1 Nov 2026, 1:29 AM IST. Day-wise India net, days 1-9 (23-31 Oct 2026): total "₹37.75 Cr" India net; "worldwide gross after 9 days is ₹55.53 Cr". No budget, no verdict. Same figures on the Day 9 quicknews page (https://www.sacnilk.com/quicknews/Udta_Teer_2026_Box_Office_Collection_Day_9, 31 Oct 2026).',
  },
  {
    url: 'https://www.sacnilk.com/news/ayushmann-khurranas-udta-teer-opens-at-410-cr-misses-his-top-5-openers-and-falls-83-short-of-all-time-best-thamma',
    note: 'Sacnilk, 24 Oct 2026. Udta Teer "opened at ₹4.10 crore India net on Friday, October 23"; spy comedy that "stars Sara Ali Khan alongside Ayushmann".',
  },
  {
    url: 'https://www.businesstoday.in/trending/box-office/story/drishyam-the-conclusion-box-office-collection-day-1-ajay-devgn-gets-his-biggest-opener-udta-teer-release-postponed-to-avoid-clash-559288-2026-10-03',
    note: 'Business Today, 3 Oct 2026. "Udta Teer, which was scheduled to release in theatres on October 9, will now come on October 23." Postponed to avoid the clash with Drishyam 3.',
  },
  {
    url: 'https://www.bollywoodhungama.com/movie/udta-teer/box-office/',
    note: 'Bollywood Hungama tracker, read 1 Nov 2026. Days 1-9 India nett total "36.84 cr." (day 9, 31 Oct, marked LIVE: ₹3.99 cr); worldwide gross 51.65 cr. Second tracker for the 9-day total (lower than Sacnilk).',
  },
  {
    url: 'https://www.digit.in/news/entertainment/udta-teer-ott-release-timeline-streaming-platform-and-more-details.html',
    note: 'Digit, 30 Oct 2026. "Udta Teer was made on an estimated total budget of Rs 65 crore" (includes production, salaries, marketing; core production about Rs 50 crore).',
  },
  {
    url: 'https://en.wikipedia.org/wiki/Udta_Teer',
    note: 'Wikipedia, read 1 Nov 2026. Infobox budget "₹65 crore" (cites The Free Press Journal, 27 Oct 2026); release date 23 October 2026; "moved further to 23 October 2026" from 9 October 2026; director Aakash Kaushik.',
  },
  {
    url: 'https://www.freepressjournal.in/entertainment/udta-teer-box-office-collection-day-7-ayushmann-khurrana-sara-ali-khans-film-sees-minimal-drop-collects-260-crore',
    note: 'Free Press Journal, 30 Oct 2026. "Udta Teer is reportedly made at a cost of Rs 50-65 crore"; makers have not announced it. Day 7 India net Rs 31.25 crore (Sacnilk).',
  },
];

// Per-short pronunciations for names and titles the shared lexicon does not know.
export const lexicon: Record<string, string> = {
  ayushmann: 'आयुष्मान',
  khurrana: 'खुराना',
  udta: 'उड़ता',
  teer: 'तीर',
  drishyam: 'दृश्यम',
  spy: 'स्पाई',
  comedy: 'कॉमेडी',
  october: 'अक्टूबर',
  opening: 'ओपनिंग',
  india: 'इंडिया',
  net: 'नेट',
  reports: 'रिपोर्ट्स',
  budget: 'बजट',
  sara: 'सारा',
};

const POSTER = {src: 'shorts/udta-teer/stills/poster.jpg', film: 'Udta Teer', year: 2026, credit: 'Dharma Productions / Sikhya Entertainment', aspect: 1667 / 2500, focus: '30% 50%'};
const AYUSHMANN = {src: 'shorts/udta-teer/stills/ayushmann.jpg', film: 'Ayushmann Khurrana', year: 2018, credit: 'Megha Thakker / Wikimedia Commons (CC BY-SA 4.0)', aspect: 2048 / 1367, focus: '58% 35%'};

export const plan: FunFactsPlan = {
  kicker: 'Did you know?',
  design: 'v2',
  palette: 'newsprint',
  hook: {
    lines: ['hook'],
    headline: '₹65 करोड़ की film का\nहाल क्या है?',
    accent: ['₹65'],
    // Official poster from TMDB (original size, 1667 px wide): sharp from the first frame.
    still: POSTER,
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'Drishyam 3 से\nबचकर आई',
      accent: ['बचकर'],
      layout: 'number',
      number: {word: '23', value: 23, suffix: ' Oct', label: 'Release · 9 Oct से shift'},
      still: AYUSHMANN,
    },
    {
      lines: ['f2'],
      headline: 'Opening मिली\n₹4.10 करोड़',
      accent: ['₹4.10'],
      layout: 'ticket',
      ticket: {word: 'opening', title: 'UDTA TEER', figure: '₹4.10 करोड़', sub: 'Day 1 · India net'},
      still: POSTER,
      pop: {word: 'सिर्फ़', text: 'DAY 1'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: '9 दिन में\n₹38 करोड़ net',
    accent: ['₹38'],
    still: AYUSHMANN,
  },
  loop: {lines: ['loop']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Ayushmann की ₹65 करोड़ की film का हाल क्या है? #shorts',
  altTitles: [
    'Udta Teer: 9 दिन में ₹38 करोड़, budget ₹65 करोड़ #shorts',
    'Ayushmann और Sara की Udta Teer का box office #shorts',
  ],
  description: `Ayushmann Khurrana और Sara Ali Khan की spy comedy Udta Teer, Drishyam 3 से clash टालने के लिए 9 October की जगह 23 October 2026 को release हुई (Business Today). Sacnilk के मुताबिक पहले दिन ₹4.10 करोड़ net और 9 दिन में India में ₹37.75 करोड़ net (Bollywood Hungama: ₹36.84 करोड़). Budget officially announced नहीं है; reports इसे करीब ₹65 करोड़ बताती हैं (Digit; Wikipedia; Free Press Journal: ₹50-65 करोड़).

Sources:
Udta Teer day-wise collection, Sacnilk (1 Nov 2026) — https://www.sacnilk.com/news/Udta_Teer_2026_Box_Office_Collection_Day_Wise_Worldwide
Udta Teer opens at ₹4.10 Cr, Sacnilk (24 Oct 2026) — https://www.sacnilk.com/news/ayushmann-khurranas-udta-teer-opens-at-410-cr-misses-his-top-5-openers-and-falls-83-short-of-all-time-best-thamma
Udta Teer release postponed to avoid clash, Business Today (3 Oct 2026) — https://www.businesstoday.in/trending/box-office/story/drishyam-the-conclusion-box-office-collection-day-1-ajay-devgn-gets-his-biggest-opener-udta-teer-release-postponed-to-avoid-clash-559288-2026-10-03
Udta Teer box office, Bollywood Hungama — https://www.bollywoodhungama.com/movie/udta-teer/box-office/
Udta Teer OTT release and budget, Digit (30 Oct 2026) — https://www.digit.in/news/entertainment/udta-teer-ott-release-timeline-streaming-platform-and-more-details.html
Udta Teer, Wikipedia — https://en.wikipedia.org/wiki/Udta_Teer
Udta Teer Day 7, Free Press Journal (30 Oct 2026) — https://www.freepressjournal.in/entertainment/udta-teer-box-office-collection-day-7-ayushmann-khurrana-sara-ali-khans-film-sees-minimal-drop-collects-260-crore

Box office figures are tracker estimates (Sacnilk, Bollywood Hungama) and differ by source. The budget is unofficial.

Images:
Udta Teer (2026) official poster, Dharma Productions / Sikhya Entertainment, via TMDB — https://www.themoviedb.org/movie/1375156 . Copyrighted; used as credited commentary on the film.
Ayushmann Khurrana at IFP Season 8 (2018), photo by Megha Thakker, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Ayushmann_Khurrana_at_IFP_Season_8.jpg . CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0).

Movie Idiots.

#UdtaTeer #AyushmannKhurrana #SaraAliKhan #BoxOffice #BollywoodNews #HindiShorts #MovieIdiots`,
  tags: [
    'udta teer', 'udta teer box office', 'udta teer collection', 'ayushmann khurrana', 'sara ali khan',
    'udta teer budget', 'spy comedy', 'bollywood box office', 'bollywood news', 'hindi shorts', 'movie idiots',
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

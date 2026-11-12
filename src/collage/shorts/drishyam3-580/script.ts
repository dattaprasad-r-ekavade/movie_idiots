// "Did you know?" Short, design v2 (marquee). Hook: has Ajay Devgn's Drishyam 3 earned ₹580 crore?
// Facts: Sacnilk (day 29 page, 30 Oct 2026; day-wise page, updated 1 Nov 2026) for ₹580.22 cr worldwide,
// ₹374 cr India net and ₹1 cr on day 29; Bollymoviereviewz (31 Oct 2026) for day 29 ₹1 cr and a lower
// ₹552.25 cr worldwide; Wikipedia (Drishyam: The Conclusion, the highest-grossing Hindi films list and
// Drishyam 2) for ₹550-575 cr and Drishyam 2's ₹345.05 cr. The ₹580 cr figure is Sacnilk's alone: the
// payoff names the tracker.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'drishyam3-580';
export const title = 'Drishyam 3 ने ₹580 करोड़ कमा लिए? #shorts';
export const format = 'fun-facts' as const;
// Background bed from public/music (original, music-mania); credited automatically in youtube.txt.
export const topic = 'drishyam';
export const music = 'neon-bhairav';
export const honorific = false;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: "Has Ajay Devgn's Drishyam 3 earned ₹580 crore?",
    text: "Ajay Devgn की Drishyam 3 ने ₹580 करोड़ कमा लिए?",
    say: "अजय देवगन की दृश्यम थ्री ने पाँच सौ अस्सी करोड़ रुपये कमा लिए?",
    delivery: {emotion: 'curious'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [3, 5],
    en: "Drishyam 2 had earned about ₹345 crore worldwide.",
    text: "Drishyam 2 ने पूरी दुनिया में करीब ₹345 करोड़ कमाए थे.",
    say: "दृश्यम टू ने पूरी दुनिया में करीब तीन सौ पैंतालीस करोड़ कमाए थे।",
    delivery: {emotion: 'storytelling'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [0, 4],
    en: "But even a month later, it still earns about ₹1 crore a day.",
    text: "पर एक महीने बाद भी ये रोज़ करीब ₹1 करोड़ कमा रही है.",
    say: "पर एक महीने बाद भी ये रोज़ करीब एक करोड़ कमा रही है।",
    delivery: {emotion: 'conspiratorial', cues: [{word: 'रोज़', tag: 'surprised'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [0, 1, 2, 4, 5],
    en: "Yes! Per Sacnilk, about ₹580 crore worldwide. Way ahead of Drishyam 2.",
    text: "हाँ! Sacnilk के मुताबिक worldwide करीब ₹580 करोड़. यानी Drishyam 2 से कहीं आगे.",
    say: "हाँ! सैकनिल्क के मुताबिक वर्ल्डवाइड करीब पाँच सौ अस्सी करोड़। यानी दृश्यम टू से कहीं आगे।",
    delivery: {emotion: 'excited', cues: [{word: 'कहीं', tag: 'excited'}]},
  },
  {
    id: 'loop',
    role: 'loop',
    en: "Really, ₹580 crore?",
    text: "सच में ₹580 करोड़?",
    say: "सच में पाँच सौ अस्सी करोड़?",
    delivery: {emotion: 'playful'},
  },
];

export const sources = [
  {
    url: 'https://www.sacnilk.com/quicknews/drishyam_3_hindi_2026_Box_Office_Collection_Day_29',
    note: 'Sacnilk, 30 Oct 2026 (updated 10:45 PM IST). Day 29 India net "₹1.00 Cr" (from ₹90 L on day 28); total India net ₹374.00 Cr; worldwide gross "₹580.22 Cr"; overseas ₹132.30 Cr; 2,987 shows on day 29.',
  },
  {
    url: 'https://www.sacnilk.com/quicknews/drishyam_3_hindi_2026_Box_Office_Collection_Day_Wise_Worldwide',
    note: 'Sacnilk day-wise page, updated 1 Nov 2026, 1:29 AM IST. Release 2 Oct 2026. After 30 days: worldwide gross "₹582.39 Cr", India net ₹375.60 Cr, India gross ₹449.84 Cr, overseas ₹132.55 Cr. Day 29 ₹1.00 Cr, day 30 ₹1.60 Cr net.',
  },
  {
    url: 'https://en.wikipedia.org/wiki/Drishyam:_The_Conclusion',
    note: 'Wikipedia, read 1 Nov 2026. Infobox box office "₹569.38 crore" (cites Bollywood Hungama); Box office section: "₹550.65 crore" worldwide (Bollywood Hungama, retrieved 22 Oct 2026). Budget est. ₹100-110 crore. Lower than Sacnilk.',
  },
  {
    url: 'https://en.wikipedia.org/wiki/Drishyam_2_(2022_film)',
    note: 'Wikipedia: Drishyam 2 (released 18 Nov 2022) worldwide "₹345.05 crore"; ₹240.54 crore net in India.',
  },
  {
    url: 'https://www.bollymoviereviewz.com/2026/10/drishyam-3-the-conclusion-budget-box-office-collection-day-1-worldwide-daywise.html',
    note: 'Bollymoviereviewz, 31 Oct 2026: day 29 "1 Crore" net; worldwide gross "Rs 552.25 Crore"; India net 358-359 crore (trade). Lower than Sacnilk.',
  },
  {
    url: 'https://en.wikipedia.org/wiki/List_of_highest-grossing_Hindi_films',
    note: 'Wikipedia list, read 1 Nov 2026: Drishyam: The Conclusion rank 14, "₹574.65 crore" worldwide (cites Sacnilk, retrieved 27 Oct 2026). Franchise table: Drishyam 2 ₹345.05 crore.',
  },
];

// Per-short pronunciations for names and titles the shared lexicon does not know.
export const lexicon: Record<string, string> = {
  drishyam: 'दृश्यम',
  ajay: 'अजय',
  devgn: 'देवगन',
  sacnilk: 'सैकनिल्क',
  worldwide: 'वर्ल्डवाइड',
  film: 'फ़िल्म',
};

const POSTER = {src: 'shorts/drishyam3-580/stills/poster.jpg', film: 'Drishyam: The Conclusion', year: 2026, credit: 'Panorama Studios', aspect: 960 / 1440, focus: '50% 30%'};
const DEVGN = {src: 'shorts/drishyam3-580/stills/devgn2009.jpg', film: 'Ajay Devgn', year: 2009, credit: 'Steve Punter / Wikimedia Commons (CC BY-SA 2.0)', aspect: 2393 / 2631, focus: '45% 30%'};

export const plan: FunFactsPlan = {
  kicker: 'Did you know?',
  design: 'v2',
  palette: 'marquee',
  hook: {
    lines: ['hook'],
    headline: 'Drishyam 3 ने\n₹580 करोड़ कमाए?',
    accent: ['₹580'],
    // Official poster from TMDB (original size): sharp from the first frame.
    still: POSTER,
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'Drishyam 2 की\nपूरी कमाई',
      accent: ['Drishyam 2'],
      layout: 'number',
      number: {word: 'करीब', value: 345, prefix: '₹', suffix: ' करोड़', label: 'Worldwide · 2022'},
      still: POSTER,
    },
    {
      lines: ['f2'],
      headline: 'एक महीने बाद भी\nरोज़ ₹1 करोड़',
      accent: ['₹1'],
      layout: 'ticket',
      ticket: {word: 'रोज़', title: 'DAY 29', figure: '₹1 करोड़', sub: 'India net · Sacnilk'},
      still: POSTER,
      pop: {word: 'महीने', text: 'STILL RUNNING'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'Worldwide करीब\n₹580 करोड़',
    accent: ['₹580'],
    still: DEVGN,
  },
  loop: {lines: ['loop']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Drishyam 3 ने ₹580 करोड़ कमा लिए? #shorts',
  altTitles: [
    'Ajay Devgn की Drishyam 3, एक महीने बाद भी रोज़ ₹1 करोड़ #shorts',
    'Drishyam 3 vs Drishyam 2: ₹580 करोड़ vs ₹345 करोड़ #shorts',
  ],
  description: `Ajay Devgn की Drishyam: The Conclusion (Drishyam 3) 2 अक्टूबर 2026 को release हुई. Sacnilk के मुताबिक 29वें दिन (30 Oct) भी इसने India में करीब ₹1 करोड़ net कमाए, और worldwide total करीब ₹580 करोड़ पहुँचा (1 Nov तक ₹582 करोड़). दूसरे आँकड़े कम हैं: Wikipedia (Bollywood Hungama) ₹550-569 करोड़, Bollymoviereviewz ₹552 करोड़. Drishyam 2 ने worldwide करीब ₹345 करोड़ कमाए थे (Wikipedia).

Sources:
Drishyam 3: The Conclusion day 29, Sacnilk (30 Oct 2026) — https://www.sacnilk.com/quicknews/drishyam_3_hindi_2026_Box_Office_Collection_Day_29
Drishyam 3: The Conclusion day-wise worldwide, Sacnilk (1 Nov 2026) — https://www.sacnilk.com/quicknews/drishyam_3_hindi_2026_Box_Office_Collection_Day_Wise_Worldwide
Drishyam: The Conclusion, Wikipedia — https://en.wikipedia.org/wiki/Drishyam:_The_Conclusion
Drishyam 2 (2022 film), Wikipedia — https://en.wikipedia.org/wiki/Drishyam_2_(2022_film)
Drishyam 3 box office day 30, Bollymoviereviewz (31 Oct 2026) — https://www.bollymoviereviewz.com/2026/10/drishyam-3-the-conclusion-budget-box-office-collection-day-1-worldwide-daywise.html
List of highest-grossing Hindi films, Wikipedia — https://en.wikipedia.org/wiki/List_of_highest-grossing_Hindi_films

Box office figures are trade tracker estimates, differ between sources and are reported, not audited by Movie Idiots.

Images:
Drishyam: The Conclusion (2026) Hindi poster, Panorama Studios, via TMDB — https://www.themoviedb.org/movie/1269325 . Copyrighted; used as credited commentary on the film.
Ajay Devgn at the London Dreams premiere event, 2009, photo by Steve Punter, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Ajay-Devgan-LondonDreams01_(cropped).jpg . CC BY-SA 2.0 (https://creativecommons.org/licenses/by-sa/2.0).

Movie Idiots.

#Drishyam3 #AjayDevgn #DrishyamTheConclusion #BoxOffice #BollywoodNews #HindiShorts #MovieIdiots`,
  tags: [
    'drishyam 3', 'drishyam the conclusion', 'ajay devgn', 'drishyam 3 box office', 'drishyam 3 collection',
    'drishyam 2', 'bollywood box office', 'bollywood news', 'hindi shorts', 'movie idiots',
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

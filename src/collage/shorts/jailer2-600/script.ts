// "Did you know?" Short, design v2 (velvet). Hook: did Rajinikanth's Jailer 2 cross ₹600 crore?
// Facts: Wikipedia (Jailer 2023: lifetime est. ₹605-650 cr; Jailer 2: release 15 Oct 2026, ₹765 cr),
// Pinkvilla (24 Oct 2026: ~₹609 cr worldwide by 2nd Friday, India 2nd Friday ₹16 cr, past Jailer's
// lifetime), Gulf News (26 Oct 2026, Sacnilk: past the original's lifetime) and Sacnilk (31 Oct 2026,
// day 17: ₹790.85 cr worldwide). All box office figures are tracker estimates and differ by source.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'jailer2-600';
export const title = 'Jailer 2 ने ₹600 करोड़ पार किए? #shorts';
export const format = 'fun-facts' as const;
// Background bed from public/music (original, music-mania); credited automatically in youtube.txt.
export const topic = 'rajini';
export const music = 'neon-bhairav';
export const honorific = true;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: "Did Rajinikanth's Jailer 2 cross ₹600 crore?",
    text: "Rajinikanth की Jailer 2 ने ₹600 करोड़ पार किए?",
    say: "रजनीकांत की जेलर टू ने छह सौ करोड़ पार किए?",
    delivery: {emotion: 'curious'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [1],
    en: "The first Jailer earned about ₹605-650 crore worldwide.",
    text: "पहली Jailer ने worldwide करीब ₹605-650 करोड़ कमाए थे.",
    say: "पहली जेलर ने वर्ल्डवाइड करीब छह सौ पाँच से छह सौ पचास करोड़ कमाए थे।",
    delivery: {emotion: 'storytelling'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [2],
    en: "But by the second Friday, its daily India earnings fell to ₹16 crore.",
    text: "पर दूसरे Friday तक India में रोज़ की कमाई ₹16 करोड़ रह गई.",
    say: "पर दूसरे फ़्राइडे तक इंडिया में रोज़ की कमाई सोलह करोड़ रह गई।",
    delivery: {emotion: 'conspiratorial', cues: [{word: 'रह', tag: 'surprised'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [2, 3, 0, 4],
    en: "Yes! About ₹609 crore by the second Friday, ahead of the first Jailer. Now past ₹700 crore too.",
    text: "हाँ! दूसरे Friday तक करीब ₹609 करोड़, पहली Jailer से आगे. अब ₹700 करोड़ भी पार.",
    say: "हाँ! दूसरे फ़्राइडे तक करीब छह सौ नौ करोड़, पहली जेलर से आगे। अब सात सौ करोड़ भी पार।",
    delivery: {emotion: 'excited', cues: [{word: 'अब', tag: 'excited'}]},
  },
  {
    id: 'loop',
    role: 'loop',
    en: "Jailer 2, past ₹600 crore?",
    text: "Jailer 2, ₹600 करोड़ पार?",
    say: "जेलर टू, छह सौ करोड़ पार?",
    delivery: {emotion: 'playful'},
  },
];

export const sources = [
  {
    url: 'https://en.wikipedia.org/wiki/Jailer_2',
    note: 'Read 1 Nov 2026. Infobox: release "15 October 2026"; director Nelson Dilipkumar; box office "₹765 crore" (cites Bollywood Hungama, "SMASHES past Rs. 735 crores in just 12 days"). Box office section: "estimated seven-day total collection stood at ₹549 crore".',
  },
  {
    url: 'https://en.wikipedia.org/wiki/Jailer_(2023_Tamil_film)',
    note: 'Read 1 Nov 2026. Infobox: box office "est. ₹605–650 crore". Box office section: ₹605 crore per India Today; "₹650 crore ... worldwide in its total theatrical run" per Cinema Express and Firstpost.',
  },
  {
    url: 'https://www.pinkvilla.com/entertainment/box-office/jailer-2-box-office-collections-superstar-rajinikanth-starrer-tops-rs-600-cr-worldwide-with-a-strong-2nd-friday-1406082',
    note: 'Pinkvilla (tracker estimate), 24 Oct 2026. Worldwide "Rs. 609 crore approx so far" after the 2nd Friday; India gross 2nd Friday Rs. 16.00 cr (India total Rs. 390 cr). "has surpassed the lifetime collection of the first Jailer."',
  },
  {
    url: 'https://gulfnews.com/amp/story/entertainment%2Frajinikanths-jailer-2-crosses-rs-71-billion-worldwide-could-its-ending-set-up-jailer-3-1.500723427',
    note: 'Gulf News, updated 26 Oct 2026. "approximately Rs7.1035 billion worldwide as of October 26" (about ₹710 cr, per Sacnilk). Jailer 2 "surpassed the original Jailer\'s lifetime worldwide collection".',
  },
  {
    url: 'https://sacnilk.com/quicknews/Jailer_2_2026_Box_Office_Collection_Day_17',
    note: 'Sacnilk (tracker estimate), 31 Oct 2026. Day 17: India net ₹444.75 Cr, India gross ₹520.35 Cr, overseas ₹270.50 Cr, "worldwide gross collection to ₹790.85 Cr".',
  },
];

// Per-short pronunciations for names and titles the shared lexicon does not know.
export const lexicon: Record<string, string> = {
  rajinikanth: 'रजनीकांत',
  jailer: 'जेलर',
  worldwide: 'वर्ल्डवाइड',
  friday: 'फ़्राइडे',
  india: 'इंडिया',
};

const POSTER = {src: 'shorts/jailer2-600/stills/poster.jpg', film: 'Jailer 2', year: 2026, credit: 'Sun Pictures (poster via TMDB)', aspect: 2000 / 3000, focus: '50% 62%'};
const RAJINI = {src: 'shorts/jailer2-600/stills/rajini.jpg', film: 'Rajinikanth', credit: 'Dani Charles, Silverscreen Media / Wikimedia Commons (CC BY-SA 3.0)', aspect: 1200 / 1800, focus: '50% 25%'};

export const plan: FunFactsPlan = {
  kicker: 'Did you know?',
  design: 'v2',
  palette: 'velvet',
  hook: {
    lines: ['hook'],
    headline: 'Jailer 2 ने ₹600\nकरोड़ पार किए?',
    accent: ['₹600'],
    // Official poster from TMDB (original size): sharp from the first frame.
    still: POSTER,
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'पहली Jailer ने\nइतना कमाया था',
      accent: ['Jailer'],
      layout: 'number',
      number: {word: 'करोड़', value: 650, prefix: '₹', suffix: ' करोड़', label: 'Jailer (2023) · est. ₹605-650 cr'},
      still: RAJINI,
    },
    {
      lines: ['f2'],
      headline: 'Daily कमाई\n₹16 करोड़ रह गई',
      accent: ['₹16'],
      layout: 'ticket',
      ticket: {word: 'Friday', title: 'JAILER 2', figure: '₹16 करोड़', sub: '2nd Friday · India gross'},
      still: POSTER,
      pop: {word: 'रह', text: 'SLOWDOWN?'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'पहली Jailer से आगे,\nअब ₹700 करोड़ पार',
    accent: ['₹700'],
    still: RAJINI,
  },
  loop: {lines: ['loop']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Jailer 2 ने ₹600 करोड़ पार किए? #shorts',
  altTitles: [
    'Rajinikanth की Jailer 2, पहली Jailer से आगे #shorts',
    'Jailer 2 box office: अब ₹700 करोड़ पार #shorts',
  ],
  description: `Rajinikanth की Jailer 2 (Nelson Dilipkumar, release 15 October 2026) ने दूसरे Friday तक worldwide करीब ₹609 करोड़ कमाए और पहली Jailer (2023, करीब ₹605-650 करोड़) की lifetime कमाई पार कर ली (Pinkvilla; Gulf News; Wikipedia). Sacnilk के मुताबिक 17 दिन में worldwide gross करीब ₹790.85 करोड़ है, और Wikipedia ₹765 करोड़ बताता है.

Sources:
Jailer 2 box office tops Rs 600 cr worldwide, Pinkvilla (24 Oct 2026) — https://www.pinkvilla.com/entertainment/box-office/jailer-2-box-office-collections-superstar-rajinikanth-starrer-tops-rs-600-cr-worldwide-with-a-strong-2nd-friday-1406082
Jailer 2 Box Office Collection Day 17, Sacnilk (31 Oct 2026) — https://sacnilk.com/quicknews/Jailer_2_2026_Box_Office_Collection_Day_17
Jailer 2 crosses Rs 7.1 billion worldwide, Gulf News (26 Oct 2026) — https://gulfnews.com/amp/story/entertainment%2Frajinikanths-jailer-2-crosses-rs-71-billion-worldwide-could-its-ending-set-up-jailer-3-1.500723427
Jailer 2, Wikipedia — https://en.wikipedia.org/wiki/Jailer_2
Jailer (2023 Tamil film), Wikipedia — https://en.wikipedia.org/wiki/Jailer_(2023_Tamil_film)

Box office figures are trade tracker estimates (Pinkvilla, Sacnilk) and differ by source.

Images:
Jailer 2 (2026) official poster, Sun Pictures, via TMDB — https://www.themoviedb.org/movie/1234139-2 . Copyrighted; used as credited commentary on the film.
Rajinikanth at the inauguration of the MGR statue, photo by Dani Charles, Silverscreen Media, via Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Rajinikanth_at_the_Inauguration_of_MGR_Statue.jpg . CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0).

Movie Idiots.

#Jailer2 #Rajinikanth #BoxOffice #NelsonDilipkumar #TamilCinema #HindiShorts #MovieIdiots`,
  tags: [
    'jailer 2', 'jailer 2 box office', 'jailer 2 collection', 'rajinikanth', 'jailer 2 600 crore',
    'jailer 2 worldwide collection', 'nelson dilipkumar', 'tamil box office', 'hindi shorts', 'movie idiots',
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

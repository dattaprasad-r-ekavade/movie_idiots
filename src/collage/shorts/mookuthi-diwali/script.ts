// "Did you know?" Short, design v2 (velvet). Hook: will a ₹100 crore film clash with Ramayana this Diwali?
// Facts: ETV Bharat (21 Oct 2026) and Sacnilk (27 Oct 2026) for the 5 Nov / 6 Nov dates; ETV Bharat and
// Filmibeat (6 Mar 2025) for the ₹100 crore budget, which is a reported figure, so the payoff says "reports के मुताबिक".
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'mookuthi-diwali';
export const title = 'Diwali पर Ramayana से टक्कर लेगी ₹100 करोड़ की film? #shorts';
export const format = 'fun-facts' as const;
// Background bed from public/music (original, music-mania); credited automatically in youtube.txt.
export const topic = 'mookuthi';
export const music = 'mass-entry';
export const honorific = true;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: 'Will a ₹100 crore film clash with Ramayana this Diwali?',
    text: 'Diwali पर Ramayana से टक्कर लेगी ₹100 करोड़ की film?',
    say: 'दिवाली पर रामायण से टक्कर लेगी सौ करोड़ की फ़िल्म?',
    delivery: {emotion: 'curious'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [0, 1, 3],
    en: 'Ramayana arrives on 5 November, leading the Diwali race.',
    text: 'Ramayana 5 नवंबर को आ रही है, Diwali race में सबसे आगे.',
    say: 'रामायण पाँच नवंबर को आ रही है, दिवाली रेस में सबसे आगे।',
    delivery: {emotion: 'storytelling'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [0, 1],
    en: 'But just one day later, on 6 November, a Tamil film arrives too.',
    text: 'पर सिर्फ़ एक दिन बाद, 6 नवंबर को, एक Tamil film भी आ रही है.',
    say: 'पर सिर्फ़ एक दिन बाद, छह नवंबर को, एक तमिल फ़िल्म भी आ रही है।',
    delivery: {emotion: 'conspiratorial', cues: [{word: 'सिर्फ़', tag: 'surprised'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [0, 2],
    en: "It's Nayanthara's Mookuthi Amman 2, a reported ₹100 crore budget, directed by Sundar C.",
    text: 'वो है Nayanthara की Mookuthi Amman 2, reports के मुताबिक ₹100 करोड़ budget, director Sundar C.',
    say: 'वो है नयनतारा की मूकुत्ती अम्मन टू, रिपोर्ट्स के मुताबिक सौ करोड़ का बजट, डायरेक्टर सुंदर सी।',
    delivery: {emotion: 'excited', cues: [{word: 'Nayanthara', tag: 'excited'}]},
  },
  {
    id: 'loop',
    role: 'loop',
    en: '₹100 crore film versus Ramayana?',
    text: '₹100 करोड़ की film, Ramayana से टक्कर?',
    say: 'सौ करोड़ की फ़िल्म, रामायण से टक्कर?',
    delivery: {emotion: 'playful'},
  },
];

export const sources = [
  {
    url: 'https://www.etvbharat.com/en/entertainment/diwali-2026-releases-ramayana-leads-festive-race-as-moonwalk-mookuthi-amman-2-scene-join-the-line-up-enn26102102378',
    note: 'ETV Bharat, 21 Oct 2026: headline "Ramayana leads festive race"; Ramayana "Scheduled to release on November 5"; Mookuthi Amman 2 "scheduled to arrive in theatres on November 6", "mounted on a reported budget of Rs 100 crore", "Directed by Sundar C", Nayanthara as the goddess; Suriya\'s Scene (Tamil) "scheduled for November 6".',
  },
  {
    url: 'https://www.sacnilk.com/news/can-ramayana-lead-diwali-2026-to-a-record-box-office-weekend-and-beat-2024s-22775-cr-benchmark',
    note: 'Sacnilk, 27 Oct 2026: Ramayana "Releases Thu 5 Nov 2026"; Suriya\'s Scene and Nayanthara\'s Mookuthi Amman 2 open on Friday, November 6. No budget given.',
  },
  {
    url: 'https://filmibeat.com/tamil/news/2025/mookuthi-amman-2-nayanthara-leads-100-crore-epic-in-a-new-cinematic-franchise-helmed-by-sundar-c-447447.html',
    note: 'Filmibeat, 6 Mar 2025: Mookuthi Amman 2 is "a grand-scale cinematic spectacle with a ₹100 crore budget"; Sundar C directs; Vels Film International and Ivy Entertainment produce.',
  },
  {
    url: 'https://www.dtnext.in/entertainment/cinema/deepavali-2026-here-is-the-list-of-tamil-films-hitting-theatres',
    note: 'DT Next, updated 16 Oct 2026: Ramayana first instalment "scheduled for release on November 5"; "Nayanthara-starrer Mookuthi Amman 2"; "Sundar C has directed the sequel". Tamil films release on November 5 and 6.',
  },
];

// Per-short pronunciations for names and titles the shared lexicon does not know.
export const lexicon: Record<string, string> = {
  diwali: 'दिवाली',
  ramayana: 'रामायण',
  mookuthi: 'मूकुत्ती',
  amman: 'अम्मन',
  nayanthara: 'नयनतारा',
  sundar: 'सुंदर',
  tamil: 'तमिल',
  race: 'रेस',
  reports: 'रिपोर्ट्स',
  director: 'डायरेक्टर',
  budget: 'बजट',
};

const POSTER = {src: 'shorts/mookuthi-diwali/stills/poster.jpg', film: 'Mookuthi Amman 2', year: 2026, credit: 'Vels Film International (poster via TMDB)', aspect: 2000 / 3000, focus: '50% 25%'};
const RAMAYANA = {src: 'shorts/mookuthi-diwali/stills/ramayana.jpg', film: 'Ramayana: Part One', year: 2026, credit: 'Prime Focus Studios (poster via TMDB)', aspect: 975 / 1462, focus: '50% 35%'};

export const plan: FunFactsPlan = {
  kicker: 'Did you know?',
  design: 'v2',
  palette: 'velvet',
  hook: {
    lines: ['hook'],
    headline: '₹100 करोड़ की film\nRamayana से भिड़ रही है?',
    accent: ['₹100'],
    // Official poster from TMDB (original size): sharp from the first frame.
    still: POSTER,
  },
  facts: [
    {
      lines: ['f1'],
      headline: '5 नवंबर को\nRamayana आ रही है',
      accent: ['नवंबर'],
      layout: 'print',
      still: RAMAYANA,
    },
    {
      lines: ['f2'],
      headline: 'अगले ही दिन\nदूसरी बड़ी film',
      accent: ['अगले'],
      layout: 'ticket',
      ticket: {word: 'Tamil', title: 'TAMIL FILM', figure: '6 NOV', sub: 'Ramayana के अगले दिन'},
      still: POSTER,
      pop: {word: 'बाद', text: 'NEXT DAY'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'Nayanthara की\n₹100 करोड़ वाली film',
    accent: ['₹100'],
    still: POSTER,
  },
  loop: {lines: ['loop']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Diwali पर Ramayana से टक्कर लेगी ₹100 करोड़ की film? #shorts',
  altTitles: [
    'Ramayana के अगले दिन आ रही है Nayanthara की Mookuthi Amman 2 #shorts',
    'Diwali 2026: Ramayana vs Mookuthi Amman 2 #shorts',
  ],
  description: `Ramayana: Part One 5 नवंबर को release हो रही है, और सिर्फ़ एक दिन बाद, 6 नवंबर को, Nayanthara की Tamil film Mookuthi Amman 2 आ रही है (ETV Bharat; Sacnilk). Sundar C की इस film का budget reports के मुताबिक ₹100 करोड़ है (ETV Bharat; Filmibeat). Suriya की Scene भी 6 नवंबर को Tamil Diwali line-up में है (ETV Bharat; Sacnilk).

Sources:
Diwali 2026 releases: Ramayana leads festive race, ETV Bharat (21 Oct 2026) — https://www.etvbharat.com/en/entertainment/diwali-2026-releases-ramayana-leads-festive-race-as-moonwalk-mookuthi-amman-2-scene-join-the-line-up-enn26102102378
Can Ramayana lead Diwali 2026 to a record box office weekend, Sacnilk (27 Oct 2026) — https://www.sacnilk.com/news/can-ramayana-lead-diwali-2026-to-a-record-box-office-weekend-and-beat-2024s-22775-cr-benchmark
Mookuthi Amman 2: Nayanthara leads ₹100 crore epic, Filmibeat (6 Mar 2025) — https://filmibeat.com/tamil/news/2025/mookuthi-amman-2-nayanthara-leads-100-crore-epic-in-a-new-cinematic-franchise-helmed-by-sundar-c-447447.html
Deepavali 2026: list of Tamil films hitting theatres, DT Next (16 Oct 2026) — https://www.dtnext.in/entertainment/cinema/deepavali-2026-here-is-the-list-of-tamil-films-hitting-theatres

Budget is a reported figure, not an official one.

Images:
Mookuthi Amman 2 poster, Vels Film International, via TMDB (https://www.themoviedb.org/movie/1327835). Copyrighted; used as credited commentary on the film.
Ramayana poster, Prime Focus Studios, via TMDB (https://www.themoviedb.org/movie/656908). Copyrighted; used as credited commentary on the film.

Movie Idiots.

#MookuthiAmman2 #Nayanthara #Ramayana #Diwali2026 #BoxOffice #HindiShorts #MovieIdiots`,
  tags: [
    'mookuthi amman 2', 'nayanthara', 'ramayana', 'ramayana part one', 'diwali 2026 releases', 'ramayana vs mookuthi amman 2',
    'sundar c', 'tamil diwali release', 'diwali box office clash', 'hindi shorts', 'movie idiots',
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

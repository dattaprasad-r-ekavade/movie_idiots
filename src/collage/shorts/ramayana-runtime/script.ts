// "Did you know?" Short, design v2 (newsprint). Hook: Ramayana runs 3 h 15 min, and not a single cut?
// Facts: Ramayana: Part 1 (2026, Nitesh Tiwari, Ranbir Kapoor, Yash, Sai Pallavi) got a CBFC U certificate
// on 30 Oct 2026 at 195 minutes with no cuts (Sacnilk + Oneindia; Free Press Journal for U + 195 min).
// Yash's ~65 minutes is reported by Sacnilk only and is unconfirmed by the makers: the line says "reports".
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'ramayana-runtime';
export const title = 'Ramayana 3 घंटे 15 मिनट की, और एक भी cut नहीं? #shorts';
export const format = 'fun-facts' as const;
// Background bed from public/music (original, music-mania); credited automatically in youtube.txt.
export const topic = 'ramayana';
export const music = 'mass-entry';
export const honorific = false;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: 'Ramayana runs 3 hours 15 minutes, not a single cut?',
    text: 'Ramayana 3 घंटे 15 मिनट की, एक भी cut नहीं?',
    say: 'रामायण तीन घंटे पंद्रह मिनट की, एक भी कट नहीं?',
    delivery: {emotion: 'curious'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [0, 2],
    en: "Ranbir's Ramayana releases on 5 November.",
    text: 'Ranbir की Ramayana 5 नवंबर को release हो रही है.',
    say: 'रणबीर की रामायण पाँच नवंबर को रिलीज़ हो रही है।',
    delivery: {emotion: 'storytelling'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [0],
    en: "But reports say Yash's screen time alone is about 65 minutes.",
    text: 'पर reports कहती हैं, अकेले Yash का screen time करीब 65 मिनट.',
    say: 'पर रिपोर्ट्स कहती हैं, अकेले यश का स्क्रीन टाइम करीब पैंसठ मिनट।',
    delivery: {emotion: 'conspiratorial', cues: [{word: 'अकेले', tag: 'surprised'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [0, 1, 2],
    en: 'Yes! The CBFC passed all 195 minutes, without a single cut, with a U certificate.',
    text: 'हाँ! CBFC ने पूरे 195 मिनट पास किए, बिना एक भी cut, U certificate के साथ.',
    say: 'हाँ! सीबीएफ़सी ने पूरे एक सौ पचानवे मिनट पास किए, बिना एक भी कट, यू सर्टिफ़िकेट के साथ।',
    delivery: {emotion: 'excited', cues: [{word: 'बिना', tag: 'excited'}]},
  },
  {
    id: 'loop',
    role: 'loop',
    en: '3 hours 15 minutes, zero cuts?',
    text: '3 घंटे 15 मिनट, zero cut?',
    say: 'तीन घंटे पंद्रह मिनट, ज़ीरो कट?',
    delivery: {emotion: 'playful'},
  },
];

export const sources = [
  {
    url: 'https://www.sacnilk.com/news/ramayana-gets-u-certificate-with-no-cuts-as-yashs-65-minute-screen-time-sparks-buzz',
    note: 'Sacnilk, 30 Oct 2026, 6:14 PM IST. "Ramayana: Part 1 has received a U certificate from the Central Board of Film Certification (CBFC)." "The certification, dated October 30". Hindi version "195 minutes, or 3 hours and 15 minutes"; "has reportedly been cleared without any cuts." Release "worldwide on November 5 in five Indian languages." Yash reportedly about 65 minutes as Ravana, but "the makers have not officially confirmed his exact screen time."',
  },
  {
    url: 'https://www.oneindia.com/entertainment/ramayana-runtime-revealed-ranbir-kapoors-film-gets-u-certificate-without-a-single-cut-8246171.html',
    note: 'Oneindia, 30 Oct 2026, 18:50 IST. CBFC "has awarded the film a \'U\' certificate"; "handed over to the makers on 30 October"; "a runtime of 195 minutes"; "has cleared the censor process without any cuts or modifications." Ranbir Kapoor as Rama, Yash as Ravana, Sai Pallavi as Sita.',
  },
  {
    url: 'https://www.freepressjournal.in/entertainment/ramayana-gets-u-certificate-from-cbfc-runtime-of-ranbir-kapoor-sai-pallavi-and-yash-starrer-is-195-minutes',
    note: 'Free Press Journal, updated 30 Oct 2026, 07:31 PM IST. Citing Taran Adarsh: Hindi version got a "U" certificate from CBFC on 30 Oct 2026, "with a runtime of 195 minutes." "is all set to release on November 5, 2026." Does not mention cuts.',
  },
];

// Per-short pronunciations for names and titles the shared lexicon does not know.
export const lexicon: Record<string, string> = {
  ramayana: 'रामायण',
  ranbir: 'रणबीर',
  kapoor: 'कपूर',
  yash: 'यश',
  release: 'रिलीज़',
  reports: 'रिपोर्ट्स',
  screen: 'स्क्रीन',
  time: 'टाइम',
  cut: 'कट',
  cbfc: 'सीबीएफ़सी',
  certificate: 'सर्टिफ़िकेट',
  zero: 'ज़ीरो',
  u: 'यू',
};

const POSTER = {src: 'shorts/ramayana-runtime/stills/poster.jpg', film: 'Ramayana', year: 2026, credit: 'Prime Focus Studios', aspect: 842 / 1263, focus: '50% 30%'};
const YASH = {src: 'shorts/ramayana-runtime/stills/yash.jpg', film: 'Yash', year: 2015, credit: 'Bollywood Hungama / Wikimedia Commons (CC BY 3.0)', aspect: 916 / 1582, focus: '50% 15%'};

export const plan: FunFactsPlan = {
  kicker: 'Did you know?',
  design: 'v2',
  palette: 'newsprint',
  hook: {
    lines: ['hook'],
    headline: '3 घंटे 15 मिनट, पर\nएक भी cut नहीं हुआ?',
    accent: ['15'],
    // Official poster from TMDB (original size): sharp from the first frame.
    still: POSTER,
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'Ramayana आ रही है\n5 नवंबर को',
      accent: ['नवंबर'],
      layout: 'print',
      still: POSTER,
    },
    {
      lines: ['f2'],
      headline: 'अकेले Yash\nकरीब 65 मिनट',
      accent: ['65'],
      layout: 'number',
      number: {word: '65', value: 65, suffix: ' मिनट', label: 'Yash (reported)'},
      still: YASH,
      pop: {word: 'अकेले', text: 'RAVANA'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: '195 मिनट को\nU, बिना cut',
    accent: ['U'],
    still: POSTER,
    react: {word: 'बिना', expression: 'shock', pose: 'shrug'},
  },
  loop: {lines: ['loop']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Ramayana 3 घंटे 15 मिनट की, और एक भी cut नहीं? #shorts',
  altTitles: [
    'Ramayana को CBFC से U, 195 मिनट और zero cut #shorts',
    'Ramayana में Yash का screen time करीब 65 मिनट? #shorts',
  ],
  description: `Nitesh Tiwari की Ramayana: Part 1 (Ranbir Kapoor, Yash, Sai Pallavi) को 30 अक्टूबर 2026 को CBFC से U certificate मिला. Runtime 195 मिनट, यानी 3 घंटे 15 मिनट, और film बिना किसी cut के पास हुई (Sacnilk; Oneindia; Free Press Journal). Reports के मुताबिक़ Yash का screen time करीब 65 मिनट है, पर makers ने इसकी पुष्टि नहीं की (Sacnilk). Film 5 नवंबर 2026 को release हो रही है.

Sources:
Ramayana gets U certificate with no cuts, Sacnilk (30 Oct 2026) — https://www.sacnilk.com/news/ramayana-gets-u-certificate-with-no-cuts-as-yashs-65-minute-screen-time-sparks-buzz
Ramayana runtime revealed, Oneindia (30 Oct 2026) — https://www.oneindia.com/entertainment/ramayana-runtime-revealed-ranbir-kapoors-film-gets-u-certificate-without-a-single-cut-8246171.html
Ramayana gets U certificate from CBFC, Free Press Journal (30 Oct 2026) — https://www.freepressjournal.in/entertainment/ramayana-gets-u-certificate-from-cbfc-runtime-of-ranbir-kapoor-sai-pallavi-and-yash-starrer-is-195-minutes

Images:
Ramayana (2026) official poster, Prime Focus Studios, via TMDB — https://www.themoviedb.org/movie/656908 . Copyrighted; used as credited commentary on the film.
Yash, 2015, Bollywood Hungama via Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Yash_Kannada_actor.jpg . CC BY 3.0 (https://creativecommons.org/licenses/by/3.0).

Movie Idiots.

#Ramayana #RanbirKapoor #Yash #SaiPallavi #NiteshTiwari #CBFC #MovieIdiots`,
  tags: [
    'ramayana', 'ramayana part 1', 'ramayana runtime', 'ramayana u certificate', 'ramayana cbfc',
    'ranbir kapoor', 'yash', 'sai pallavi', 'nitesh tiwari', 'yash screen time', 'bollywood news', 'movie idiots',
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

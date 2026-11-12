// "Did you know?" Short, design v2 (velvet). Hook: did the film made from the Mirzapur web series cross ₹300 crore?
// Facts: The Hollywood Reporter India (7 Sep 2026: series premiered on Prime Video in 2018; ~₹132 cr global debut),
// Sacnilk (release 4 Sep 2026; ₹339.87 cr worldwide by day 58) and Business Today (30/31 Oct 2026, per Koimoi:
// ₹336.83 cr worldwide, ₹90 cr budget). Box office figures are tracker estimates (see `sources`).
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'mirzapur-movie';
export const title = 'Web series से बनी film ने ₹300 करोड़ पार किए? #shorts';
export const format = 'fun-facts' as const;
// Background bed from public/music (original, music-mania); credited automatically in youtube.txt.
export const topic = 'mirzapur';
export const music = 'city-lights';
export const honorific = false;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: 'The film made from the Mirzapur series crossed ₹300 crore?',
    text: 'Mirzapur series से बनी film ने ₹300 करोड़ पार किए?',
    say: 'मिर्ज़ापुर सीरीज़ से बनी फ़िल्म ने तीन सौ करोड़ पार किए?',
    delivery: {emotion: 'curious'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [0, 1],
    en: 'A 2018 Prime Video series reached theatres as a film on 4 September.',
    text: '2018 की Prime Video series, 4 September को film बनकर theatres में आई.',
    say: 'दो हज़ार अठारह की प्राइम वीडियो सीरीज़, चार सितंबर को फ़िल्म बनकर थिएटर्स में आई।',
    delivery: {emotion: 'storytelling'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [0],
    en: 'But a ticket for an OTT story? The first weekend alone brought about ₹132 crore.',
    text: 'पर OTT की कहानी के लिए ticket? पहले weekend ही करीब ₹132 करोड़.',
    say: 'पर ओटीटी की कहानी के लिए टिकट? पहले वीकेंड ही करीब एक सौ बत्तीस करोड़।',
    delivery: {emotion: 'conspiratorial', cues: [{word: 'ही', tag: 'surprised'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [1, 2],
    en: 'Yes! Trackers say about ₹336 crore worldwide, on a budget of about ₹90 crore.',
    text: 'हाँ! Trackers के मुताबिक worldwide करीब ₹336 करोड़, budget सिर्फ़ ₹90 करोड़.',
    say: 'हाँ! ट्रैकर्स के मुताबिक वर्ल्डवाइड करीब तीन सौ छत्तीस करोड़, बजट सिर्फ़ नब्बे करोड़।',
    delivery: {emotion: 'excited', cues: [{word: 'सिर्फ़', tag: 'surprised'}]},
  },
  {
    id: 'loop',
    role: 'loop',
    en: 'A web series, ₹300 crore?',
    text: 'Web series से ₹300 करोड़?',
    say: 'वेब सीरीज़ से तीन सौ करोड़?',
    delivery: {emotion: 'playful'},
  },
];

export const sources = [
  {
    url: 'https://www.hollywoodreporterindia.com/features/insight/mirzapur-the-movie-box-office-big-screen-transition-pays-off-with-over-130-crore-global-debut',
    note: 'The Hollywood Reporter India, updated 7 Sep 2026: "the first big-screen adaptation for the landmark Mirzapur franchise", which "originally premiered on Prime Video in 2018"; "opened on Friday to a whopping ₹25.75 crore" (Sacnilk); "Globally, the film has grossed an estimated ₹132 crore." Cast: Pankaj Tripathi, Ali Fazal, Divyenndu.',
  },
  {
    url: 'https://www.sacnilk.com/quicknews/Mirzapur_The_Movie_2026_Box_Office_Collection_Day_Wise_Worldwide',
    note: 'Sacnilk (tracker), updated 31 Oct 2026: "Theatrical Release: 04 Sep 2026"; "worldwide gross after 58 days is ₹339.87 Cr"; India ₹230.61 cr net, overseas ₹65.50 cr.',
  },
  {
    url: 'https://www.businesstoday.in/latest/photo/from-ott-hit-to-rs336-crore-movie-mirzapurs-box-office-journey-takes-an-unexpected-turn-564741-2026-10-30',
    note: 'Business Today, 30 Oct 2026 (updated 31 Oct), citing Koimoi: "ended its seven-week theatrical run with a staggering ₹336.83 crore worldwide"; "₹233.73 crore net in India"; "A ₹90-crore budget"; "expected to reach Prime Video on October 30". Budget is single-source.',
  },
];

// Per-short pronunciations for names and titles the shared lexicon does not know.
export const lexicon: Record<string, string> = {
  mirzapur: 'मिर्ज़ापुर',
  web: 'वेब',
  series: 'सीरीज़',
  prime: 'प्राइम',
  video: 'वीडियो',
  september: 'सितंबर',
  theatres: 'थिएटर्स',
  ott: 'ओटीटी',
  ticket: 'टिकट',
  weekend: 'वीकेंड',
  trackers: 'ट्रैकर्स',
  worldwide: 'वर्ल्डवाइड',
  budget: 'बजट',
  pankaj: 'पंकज',
  tripathi: 'त्रिपाठी',
};

const POSTER = {src: 'shorts/mirzapur-movie/stills/poster.jpg', film: 'Mirzapur: The Movie', year: 2026, credit: 'Mirzapur: The Movie poster (via TMDB)', aspect: 900 / 1350, focus: '50% 20%'};
const PANKAJ = {src: 'shorts/mirzapur-movie/stills/pankaj.jpg', film: 'Pankaj Tripathi', credit: 'Maximilian Bühn / Wikimedia Commons (CC BY-SA 4.0)', aspect: 853 / 1280, focus: '50% 35%'};

export const plan: FunFactsPlan = {
  kicker: 'Did you know?',
  design: 'v2',
  palette: 'velvet',
  hook: {
    lines: ['hook'],
    headline: 'Web series की film ने\n₹300 करोड़ पार किए?',
    accent: ['₹300'],
    // Official poster from TMDB (original size): sharp from the first frame.
    still: POSTER,
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'Series अब\ntheatres में आई',
      accent: ['theatres'],
      layout: 'print',
      still: PANKAJ,
    },
    {
      lines: ['f2'],
      headline: 'पहले weekend ही\n₹132 करोड़ आए',
      accent: ['₹132'],
      layout: 'number',
      number: {word: '₹132', value: 132, prefix: '₹', suffix: ' करोड़', label: 'Worldwide, first weekend (est.)'},
      still: POSTER,
      pop: {word: 'ticket?', text: 'OTT → THEATRE'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'Worldwide करीब\n₹336 करोड़ कमाए',
    accent: ['₹336'],
    still: POSTER,
  },
  loop: {lines: ['loop']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Web series से बनी film ने ₹300 करोड़ पार किए? #shorts',
  altTitles: [
    'Mirzapur: The Movie ने worldwide ₹336 करोड़ कमाए #shorts',
    'OTT से theatre तक: Mirzapur का ₹300 करोड़ वाला सफ़र #shorts',
  ],
  description: `Mirzapur 2018 में Prime Video की web series थी, और 4 September 2026 को Mirzapur: The Movie बनकर theatres में आई (The Hollywood Reporter India; Sacnilk). पहले weekend में ही worldwide करीब ₹132 करोड़ आए (The Hollywood Reporter India). Trackers के मुताबिक film ने worldwide करीब ₹336.83 करोड़ (Koimoi, via Business Today) से ₹339.87 करोड़ (Sacnilk) कमाए, और budget करीब ₹90 करोड़ बताया गया (Business Today).

Sources:
Mirzapur: The Movie box office, big-screen transition pays off, The Hollywood Reporter India (7 Sep 2026) — https://www.hollywoodreporterindia.com/features/insight/mirzapur-the-movie-box-office-big-screen-transition-pays-off-with-over-130-crore-global-debut
Mirzapur The Movie 2026 box office collection day wise worldwide, Sacnilk (updated 31 Oct 2026) — https://www.sacnilk.com/quicknews/Mirzapur_The_Movie_2026_Box_Office_Collection_Day_Wise_Worldwide
From OTT hit to Rs 336 crore movie, Business Today (30 Oct 2026) — https://www.businesstoday.in/latest/photo/from-ott-hit-to-rs336-crore-movie-mirzapurs-box-office-journey-takes-an-unexpected-turn-564741-2026-10-30

Box office figures are tracker estimates, reported and not audited by Movie Idiots.

Images:
Pankaj Tripathi, photo by Maximilian Bühn, Wikimedia Commons (https://commons.wikimedia.org/wiki/File:Pankaj_Tripathi_World_Premiere_Newton_Zoopalast_Berlinale_2017_06.jpg). CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0).
Mirzapur: The Movie poster, via TMDB (https://www.themoviedb.org/movie/1378537). Copyrighted; used as credited commentary on the film.

Movie Idiots.

#MirzapurTheMovie #Mirzapur #PankajTripathi #BoxOffice #HindiShorts #BollywoodNews #MovieIdiots`,
  tags: [
    'mirzapur the movie', 'mirzapur movie box office', 'mirzapur', 'mirzapur 2026', 'pankaj tripathi', 'ali fazal',
    'divyenndu', 'kaleen bhaiya', 'munna bhaiya', 'web series to film', 'bollywood box office', 'hindi shorts', 'movie idiots',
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

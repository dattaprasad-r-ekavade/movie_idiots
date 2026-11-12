// "Did you know?" Short, design v2 (marquee). Hook: does Ranbir Kapoor play two roles in Ramayana?
// Facts: Ramayana: Part 1 (Nitesh Tiwari) releases 5 Nov 2026 (Free Press Journal, 30 Oct 2026).
// Teaser axe hint (Koimoi; Siasat, 4 Apr 2026). Ranbir confirmed he plays both Lord Ram and Lord
// Parshuram, both Vishnu avatars (Gulf News; Variety India; Koimoi; Siasat, all 4 Apr 2026, citing
// his Collider interview). The Amitabh-as-Jatayu report is left out: later reports name Anupam Kher.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'ramayana-roles';
export const title = 'Ramayana में Ranbir के दो रोल? #shorts';
export const format = 'fun-facts' as const;
// Background bed from public/music (original, music-mania); credited automatically in youtube.txt.
export const topic = 'ramayana';
export const music = 'sandhya';
export const honorific = true;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: 'Two roles for Ranbir in Ramayana?',
    text: 'Ramayana में Ranbir के दो रोल?',
    say: 'रामायण में रणबीर के दो रोल?',
    delivery: {emotion: 'curious'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [0, 1],
    en: 'In Ramayana, releasing on 5 November, Ranbir plays Lord Ram.',
    text: '5 नवंबर को आ रही Ramayana में Ranbir भगवान राम बने हैं.',
    say: 'पाँच नवंबर को आ रही रामायण में रणबीर भगवान राम बने हैं।',
    delivery: {emotion: 'storytelling'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [3, 4],
    en: 'But in the teaser, an axe was also seen in his hand.',
    text: 'पर teaser में उनके हाथ में एक फरसा भी दिखा.',
    say: 'पर टीज़र में उनके हाथ में एक फरसा भी दिखा।',
    delivery: {emotion: 'conspiratorial', cues: [{word: 'फरसा', tag: 'surprised'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [1, 2, 3, 4],
    en: 'Yes! Ranbir himself has confirmed it: along with Ram, he also plays Parshuram. Both are avatars of Vishnu.',
    text: 'हाँ! Ranbir खुद confirm कर चुके हैं: राम के साथ वो परशुराम भी बने हैं. दोनों विष्णु के अवतार.',
    say: 'हाँ! रणबीर खुद कन्फ़र्म कर चुके हैं: राम के साथ वो परशुराम भी बने हैं। दोनों विष्णु के अवतार।',
    delivery: {emotion: 'excited', cues: [{word: 'परशुराम', tag: 'excited'}]},
  },
  {
    id: 'loop',
    role: 'loop',
    en: 'One Ranbir, two avatars?',
    text: 'एक Ranbir, दो अवतार?',
    say: 'एक रणबीर, दो अवतार?',
    delivery: {emotion: 'playful'},
  },
];

export const sources = [
  {
    url: 'https://www.freepressjournal.in/entertainment/ramayana-gets-u-certificate-from-cbfc-runtime-of-ranbir-kapoor-sai-pallavi-and-yash-starrer-is-195-minutes',
    note: 'Free Press Journal, updated 30 Oct 2026: Nitesh Tiwari\'s Ramayana, "starring Ranbir Kapoor, Sai Pallavi, and Yash", "is all set to release on November 5, 2026." (Used only for the release date.)',
  },
  {
    url: 'https://gulfnews.com/entertainment/not-just-lord-rama-ranbir-kapoor-confirms-a-surprise-second-role-in-ramayana-1.500496060',
    note: 'Gulf News, updated 4 Apr 2026: Ranbir confirmed to Collider at the Los Angeles teaser event that he plays Lord Rama and also Lord Parshurama: "Lord Vishnu had different avatars. Lord Rama was an avatar, and Lord Parshurama was an avatar before Lord Rama."',
  },
  {
    url: 'https://varietyindia.com/ranbir-kapoor-confirms-playing-a-double-role-in-ramayana-reveals-runtime-of-both-parts/',
    note: 'Variety India, 4 Apr 2026: Ranbir plays Lord Rama and Lord Parshurama; same Collider quote; he changed his voice and body language for the two characters.',
  },
  {
    url: 'https://www.koimoi.com/bollywood-news/ranbir-kapoor-to-play-double-role-in-nitesh-tiwaris-ramayana-heres-what-we-know/',
    note: 'Koimoi, 4 Apr 2026: Ranbir mainly plays Lord Ram and "is also set to appear briefly as Lord Parshuram"; the teaser hints at it by "featuring Ranbir Kapoor wielding a powerful battle-axe".',
  },
  {
    url: 'https://www.siasat.com/ranbir-kapoors-confirms-double-role-in-ramayana-lord-ram-and-3446340/',
    note: 'Siasat, 4 Apr 2026: the 2 Apr teaser showed "Ram catching a golden axe, hinting at the presence of Lord Parshuram"; Ranbir "officially confirmed that he will be playing a double role", Lord Ram and Lord Parshuram.',
  },
];

// Per-short pronunciations for names and titles the shared lexicon does not know.
export const lexicon: Record<string, string> = {
  ramayana: 'रामायण',
  ranbir: 'रणबीर',
  kapoor: 'कपूर',
  teaser: 'टीज़र',
  confirm: 'कन्फ़र्म',
  vishnu: 'विष्णु',
};

const POSTER = {src: 'shorts/ramayana-roles/stills/poster.jpg', film: 'Ramayana', year: 2026, credit: 'Prime Focus Studios', aspect: 842 / 1263, focus: '50% 30%'};
const RANBIR = {src: 'shorts/ramayana-roles/stills/ranbir.jpg', film: 'Ranbir Kapoor', year: 2022, credit: 'Bollywood Hungama / Wikimedia Commons (CC BY 3.0)', aspect: 634 / 930, focus: '38% 12%'};

export const plan: FunFactsPlan = {
  kicker: 'Did you know?',
  design: 'v2',
  palette: 'marquee',
  hook: {
    lines: ['hook'],
    headline: 'Ranbir निभा रहे हैं\nदो रोल?',
    accent: ['दो'],
    // Commons photo, watermark removed by the uploader: sharp from the first frame.
    still: RANBIR,
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'Ranbir बने हैं\nभगवान राम',
      accent: ['राम'],
      layout: 'number',
      number: {word: 'नवंबर', value: 5, suffix: ' Nov', label: 'Release · 2026'},
      still: RANBIR,
    },
    {
      lines: ['f2'],
      headline: 'Teaser में दिखा\nएक फरसा',
      accent: ['फरसा'],
      layout: 'ticket',
      ticket: {word: 'फरसा', title: 'TEASER', figure: 'फरसा?', sub: 'धनुष के अलावा'},
      still: POSTER,
      pop: {word: 'फरसा', text: 'AXE?'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'राम भी,\nपरशुराम भी',
    accent: ['परशुराम'],
    still: POSTER,
  },
  loop: {lines: ['loop']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Ramayana में Ranbir के दो रोल? #shorts',
  altTitles: [
    'Ranbir Kapoor: Ramayana में राम भी, परशुराम भी #shorts',
    'Ramayana teaser का फरसा, Ranbir का दूसरा रोल #shorts',
  ],
  description: `Nitesh Tiwari की Ramayana: Part 1 (Ranbir Kapoor, Sai Pallavi, Yash) 5 नवंबर 2026 को release हो रही है (Free Press Journal). Ranbir इसमें भगवान राम बने हैं, और teaser में उनके हाथ में एक फरसा दिखा (Koimoi; Siasat). Ranbir ने Collider से बात करते हुए confirm किया कि वो परशुराम का रोल भी कर रहे हैं, दोनों विष्णु के अवतार (Gulf News; Variety India).

Sources:
Ramayana gets U certificate, Free Press Journal (30 Oct 2026) — https://www.freepressjournal.in/entertainment/ramayana-gets-u-certificate-from-cbfc-runtime-of-ranbir-kapoor-sai-pallavi-and-yash-starrer-is-195-minutes
Ranbir Kapoor confirms a surprise second role, Gulf News (4 Apr 2026) — https://gulfnews.com/entertainment/not-just-lord-rama-ranbir-kapoor-confirms-a-surprise-second-role-in-ramayana-1.500496060
Ranbir Kapoor confirms playing a double role, Variety India (4 Apr 2026) — https://varietyindia.com/ranbir-kapoor-confirms-playing-a-double-role-in-ramayana-reveals-runtime-of-both-parts/
Ranbir Kapoor to play double role, Koimoi (4 Apr 2026) — https://www.koimoi.com/bollywood-news/ranbir-kapoor-to-play-double-role-in-nitesh-tiwaris-ramayana-heres-what-we-know/
Ranbir Kapoor confirms double role, Siasat (4 Apr 2026) — https://www.siasat.com/ranbir-kapoors-confirms-double-role-in-ramayana-lord-ram-and-3446340/

Images:
Ramayana (2026) official poster, Prime Focus Studios, via TMDB — https://www.themoviedb.org/movie/656908 . Copyrighted; used as credited commentary on the film.
Ranbir Kapoor with Alia Bhatt, 2022, Bollywood Hungama via Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Ranbir_Kapoor_and_Alia_Bhatt.jpg . CC BY 3.0 (https://creativecommons.org/licenses/by/3.0).

Movie Idiots.

#Ramayana #RanbirKapoor #Parshuram #NiteshTiwari #BollywoodNews #MovieIdiots`,
  tags: [
    'ramayana', 'ramayana part 1', 'ranbir kapoor', 'ranbir kapoor double role', 'parshuram', 'lord ram',
    'nitesh tiwari', 'ramayana teaser', 'bollywood news', 'movie idiots',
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

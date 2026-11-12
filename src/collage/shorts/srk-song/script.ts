// "Did you know?" Short, design v2. Hook: did SRK break his own 24-hour record?
// Tu Mil Jaaye (King) 36.3M YouTube views in 24 h vs Zinda Banda (Jawan) 34.6M; Ed Sheeran verse.
// Facts: Dynamite News (3 Nov), UNI (3 Nov), ThePrint (Nov 2026, Ed Sheeran Instagram post).
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'srk-song';
export const title = 'SRK ने 24 घंटे में अपना ही record तोड़ दिया? #shorts';
export const format = 'fun-facts' as const;
export const topic = 'srk';
export const music = 'city-lights';
export const honorific = true;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: 'Did SRK break his own record in 24 hours?',
    text: 'SRK ने 24 घंटे में अपना ही record तोड़ दिया?',
    say: 'एस आर के ने चौबीस घंटे में अपना ही रिकॉर्ड तोड़ दिया?',
    delivery: {emotion: 'curious'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [0, 2],
    en: 'King’s song Tu Mil Jaaye came out on SRK’s 61st birthday.',
    text: 'King का गाना Tu Mil Jaaye, SRK के 61वें birthday पर आया.',
    say: 'किंग का गाना तू मिल जाए, एस आर के के इकसठवें बर्थडे पर आया।',
    delivery: {emotion: 'storytelling'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [0, 2],
    en: 'But until now the record was Jawan’s Zinda Banda: 34.6 million YouTube views in 24 hours.',
    text: 'पर अब तक record था Jawan के Zinda Banda का, 24 घंटे में 3.46 करोड़ YouTube views.',
    say: 'पर अब तक रिकॉर्ड था जवान के ज़िंदा बंदा का, चौबीस घंटे में तीन करोड़ छियालीस लाख यूट्यूब व्यूज़।',
    delivery: {emotion: 'conspiratorial'},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [0, 1, 2],
    en: 'Tu Mil Jaaye got 36.3 million in 24 hours. And Ed Sheeran sings a verse in it!',
    text: 'Tu Mil Jaaye को 24 घंटे में 3.63 करोड़ views मिले. और इसमें Ed Sheeran का verse भी है!',
    say: 'तू मिल जाए को चौबीस घंटे में तीन करोड़ तिरसठ लाख व्यूज़ मिले। और इसमें एड शीरन का वर्स भी है!',
    delivery: {emotion: 'storytelling', cues: [{word: 'Sheeran', tag: 'excited'}]},
  },
  {
    id: 'loop',
    role: 'loop',
    en: 'His own record... broken by SRK?',
    text: 'अपना ही record... SRK ने तोड़ा?',
    say: 'अपना ही रिकॉर्ड... एस आर के ने तोड़ा?',
    delivery: {emotion: 'playful'},
  },
];

export const sources = [
  {
    url: 'https://www.dynamitenews.com/entertainment/shah-rukh-khans-tu-mil-jaaye-sets-record-with-36-million-youtube-views-in-24-hours',
    note: 'Dynamite News, Nov 2026: Tu Mil Jaaye "Released on November 2 to mark Shah Rukh Khan\'s 61st birthday"; "36.3 million views" on YouTube in 24 h, 60M+ across platforms; previous record Zinda Banda (Jawan, 2023) "34.6 million YouTube views during its first 24 hours".',
  },
  {
    url: 'https://www.uniindia.com/entertainment/ent-tu-mil-jaye-60-million/235147',
    note: 'UNI, 3 Nov 2026: first song from King crossed 60 million views across platforms within a day; "over 3.63 crore views" on YouTube; "most viewed Indian film song in 24 hours".',
  },
  {
    url: 'https://theprint.in/entertainment/one-night-two-songs-how-ed-sheeran-and-srk-made-tu-mil-jaaye-and-sapphire-happen/3089572/',
    note: 'ThePrint, Nov 2026: Ed Sheeran "wrote and recorded his verse for \'Tu Mil Jaaye\'"; sung by Arijit Singh and Madhubanti Bagchi, composed by Sachin-Jigar; "Khan broke his own record set by \'Zinda Banda\'"; King releases 24 Dec.',
  },
];

export const lexicon: Record<string, string> = {
  srk: 'एस आर के',
  record: 'रिकॉर्ड',
  king: 'किंग',
  tu: 'तू',
  mil: 'मिल',
  jaaye: 'जाए',
  birthday: 'बर्थडे',
  jawan: 'जवान',
  zinda: 'ज़िंदा',
  banda: 'बंदा',
  youtube: 'यूट्यूब',
  views: 'व्यूज़',
  ed: 'एड',
  sheeran: 'शीरन',
  verse: 'वर्स',
};

const SONG = {src: 'shorts/srk-song/stills/song.jpg', film: 'King', year: 2026, credit: 'Red Chillies Entertainment (song poster via Dynamite News)', aspect: 1, focus: '66% 40%'};
const ED_SRK = {src: 'shorts/srk-song/stills/sheeran-srk.jpg', film: 'Tu Mil Jaaye', year: 2026, credit: 'Ed Sheeran Instagram / music video screengrab (via ThePrint)', aspect: 4 / 3, focus: '50% 40%'};
const ED = {src: 'shorts/srk-song/stills/sheeran.jpg', film: 'Ed Sheeran', credit: 'Harald Krichel / Wikimedia Commons (CC BY-SA 3.0)', aspect: 1920 / 2427, focus: '50% 25%'};

export const plan: FunFactsPlan = {
  kicker: 'Did you know?',
  design: 'v2',
  palette: 'velvet',
  hook: {
    lines: ['hook'],
    headline: 'SRK ने अपना ही\nrecord तोड़ दिया?',
    accent: ['record'],
    still: SONG,
  },
  facts: [
    {
      lines: ['f1'],
      headline: '61वें birthday\nपर नया गाना',
      accent: ['61वें'],
      layout: 'print',
      still: SONG,
    },
    {
      lines: ['f2'],
      headline: 'Zinda Banda का\nrecord',
      accent: ['Zinda'],
      layout: 'ticket',
      ticket: {word: '3.46', title: 'ZINDA BANDA', figure: '34.6M', sub: 'Jawan · 24 घंटे में YouTube views'},
      still: ED_SRK,
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: '36.3M views,\nऔर Ed Sheeran भी',
    accent: ['36.3M'],
    still: ED,
  },
  loop: {lines: ['loop']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'SRK ने 24 घंटे में अपना ही record तोड़ दिया? #shorts',
  altTitles: [
    'Tu Mil Jaaye ने Zinda Banda का record तोड़ा? #shorts',
    'SRK के King song में Ed Sheeran? #shorts',
  ],
  description: `King का पहला गाना Tu Mil Jaaye, Shah Rukh Khan के 61वें birthday (2 November 2026) पर आया. 24 घंटे में इसे YouTube पर 36.3 million (3.63 करोड़) views मिले, जबकि पिछला record SRK के ही Jawan के Zinda Banda का था, 34.6 million (Dynamite News, UNI, ThePrint). गाने में Shah Rukh और Deepika हैं, आवाज़ Arijit Singh और Madhubanti Bagchi की, music Sachin-Jigar का, और Ed Sheeran का एक verse भी. King 24 December 2026 को release होगी.

Sources:
Tu Mil Jaaye sets record with 36 million YouTube views in 24 hours, Dynamite News (November 2026) — https://www.dynamitenews.com/entertainment/shah-rukh-khans-tu-mil-jaaye-sets-record-with-36-million-youtube-views-in-24-hours
King song Tu Mil Jaye crosses 60 million views in 24 hours, UNI (3 November 2026) — https://www.uniindia.com/entertainment/ent-tu-mil-jaye-60-million/235147
How Ed Sheeran and SRK made Tu Mil Jaaye and Sapphire happen, ThePrint (November 2026) — https://theprint.in/entertainment/one-night-two-songs-how-ed-sheeran-and-srk-made-tu-mil-jaaye-and-sapphire-happen/3089572/

Movie Idiots.

#TuMilJaaye #King #ShahRukhKhan #EdSheeran #DeepikaPadukone #HindiShorts #MovieIdiots`,
  tags: [
    'tu mil jaaye', 'king song', 'shah rukh khan', 'srk', 'ed sheeran', 'ed sheeran srk', 'zinda banda record',
    'deepika padukone', 'arijit singh', 'king movie', 'hindi shorts', 'movie idiots',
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

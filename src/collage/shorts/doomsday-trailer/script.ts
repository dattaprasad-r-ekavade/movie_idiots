// Mental Facts #6. The Avengers: Doomsday final trailer (released 23 Nov 2026). Every trailer detail is from
// Good Morning America's write-up (read in full); 9to5Marvel's secondhand breakdown agrees on the son and the
// Fantastic Four. The take is unapproved until the owner picks one of the options in the report.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'doomsday-trailer';
export const title = 'Mental Facts #6: Doomsday trailer में Steve Rogers का बेटा?';
export const format = 'fun-facts' as const;
export const topic = 'doomsday';
export const music = 'city-lights';
export const honorific = true;
export const shape = 'story' as const;
export const ending = 'tease' as const;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    source: [0, 1],
    en: 'In the Doomsday trailer, Steve Rogers is a father.',
    text: 'Doomsday trailer में Steve Rogers अब एक पापा हैं.',
    say: 'डूम्सडे ट्रेलर में स्टीव रॉजर्स अब एक पापा हैं।',
    delivery: {emotion: 'stunned', cues: [{word: 'पापा', tag: 'emphasis'}]},
  },
  {
    id: 'f1',
    role: 'setup',
    source: 0,
    en: 'Steve and Peggy\'s teenage son asks: "Dad, were you a superhero?"',
    text: 'Steve और Peggy का teenage बेटा पूछता है: Dad, क्या आप superhero थे?',
    say: 'स्टीव और पेगी का टीनएज बेटा पूछता है: डैड, क्या आप सुपरहीरो थे?',
    delivery: {emotion: 'tender', cues: [{word: 'superhero', tag: 'curious'}]},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [0, 1],
    en: 'Then the Fantastic Four turn up in their front yard, and Reed asks: "Are you Steve Rogers?"',
    text: 'फिर Fantastic Four उनके front yard में आ जाते हैं, और Reed पूछता है: क्या आप Steve Rogers हैं?',
    say: 'फिर फ़ैन्टास्टिक फ़ोर उनके फ़्रंट यार्ड में आ जाते हैं, और रीड पूछता है: क्या आप स्टीव रॉजर्स हैं?',
    delivery: {emotion: 'suspenseful', music: 'drop', cues: [{word: 'Rogers', tag: 'whispers'}]},
  },
  {
    id: 'f3',
    role: 'tension',
    source: 0,
    en: 'So Steve admits: they did not know their choices would have consequences.',
    text: 'तो Steve मानते हैं: पता नहीं था कि उन choices के consequences होंगे.',
    say: 'तो स्टीव मानते हैं: पता नहीं था कि उन चॉइसेज़ के कॉन्सिक्वेंसेज़ होंगे।',
    delivery: {emotion: 'regretful'},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: 0,
    en: 'And Doctor Doom says: you have all lived stolen lives, and now you must give them back.',
    text: 'और Doctor Doom कहता है: तुम सबने stolen lives जी हैं, अब उन्हें लौटाना होगा.',
    say: 'और डॉक्टर डूम कहता है: तुम सबने स्टोलन लाइव्स जी हैं, अब उन्हें लौटाना होगा।',
    delivery: {emotion: 'ominous', cues: [{word: 'लौटाना', tag: 'emphasis'}]},
  },
  {
    id: 'take',
    role: 'take',
    approved: true,
    en: 'I think Marvel\'s money now goes on old memories, not new heroes.',
    text: 'मुझे लगता है, Marvel का पैसा अब नए heroes पर नहीं, पुरानी यादों पर लग रहा है.',
    say: 'मुझे लगता है, मार्वल का पैसा अब नए हीरोज़ पर नहीं, पुरानी यादों पर लग रहा है।',
    delivery: {emotion: 'sardonic'},
  },
  {
    id: 'loop',
    role: 'loop',
    en: 'Our idiots, you tell me: hit or flop?',
    text: 'हमारे idiots, आप बताओ: hit या flop?',
    say: 'हमारे इडियट्स, आप बताओ: हिट या फ़्लॉप?',
    delivery: {emotion: 'teasing', music: 'swell'},
  },
];

export const sources = [
  {
    url: 'https://www.goodmorningamerica.com/culture/story/avengers-doomsday-final-trailer-released-138375955',
    note: '23 Nov 2026 (Kelly McCarthy): final trailer opens on Steve and Peggy; son (Wesley Holloway) asks "Dad, were you a superhero?"; Fantastic Four in the front yard, Reed asks "Are you Steve Rogers?"; Steve on choices having consequences; Doom on "stolen lives"; Hailee Steinfeld announced Sunday; US release 18 Dec.',
  },
  {
    url: 'https://www.9to5marvel.com/avengers-doomsday/',
    note: 'Updated 24 Nov 2026: final trailer out 23 Nov; Steinfeld confirmed as Kate Bishop by Marvel Studios on 22 Nov; India release 17 Dec. Its trailer breakdown is secondhand.',
  },
];

export const lexicon: Record<string, string> = {
  doomsday: 'डूम्सडे',
  trailer: 'ट्रेलर',
  steve: 'स्टीव',
  rogers: 'रॉजर्स',
  final: 'फ़ाइनल',
  peggy: 'पेगी',
  teenage: 'टीनएज',
  dad: 'डैड',
  superhero: 'सुपरहीरो',
  fantastic: 'फ़ैन्टास्टिक',
  four: 'फ़ोर',
  front: 'फ़्रंट',
  yard: 'यार्ड',
  reed: 'रीड',
  choices: 'चॉइसेज़',
  consequences: 'कॉन्सिक्वेंसेज़',
  doctor: 'डॉक्टर',
  doom: 'डूम',
  stolen: 'स्टोलन',
  lives: 'लाइव्स',
  marvel: 'मार्वल',
  heroes: 'हीरोज़',
  idiots: 'इडियट्स',
  hit: 'हिट',
  flop: 'फ़्लॉप',
};

const STEVE = {src: 'shorts/doomsday-trailer/stills/steve.jpg', film: 'Avengers: Infinity War', year: 2018, credit: 'Marvel Studios / Disney (via TMDB)', aspect: 1.78, focus: '50% 35%'};
const PEGGY = {src: 'shorts/doomsday-trailer/stills/atwell.jpg', film: 'Hayley Atwell', year: 2025, credit: 'Harald Krichel / Wikimedia Commons (CC BY-SA 4.0)', aspect: 0.71, focus: '50% 22%'};
const EVANS = {src: 'shorts/doomsday-trailer/stills/evans.jpg', film: 'Chris Evans', year: 2013, credit: 'Gage Skidmore / Wikimedia Commons (CC BY-SA 3.0)', aspect: 0.73, focus: '50% 25%'};
const FF = {src: 'shorts/doomsday-trailer/stills/fantastic-four.jpg', film: 'Avengers: Doomsday', year: 2026, credit: 'Marvel Studios / Disney (via TMDB)', aspect: 1.78, focus: '55% 50%'};
const DOOM = {src: 'shorts/doomsday-trailer/stills/doom.jpg', film: 'Avengers: Doomsday', year: 2026, credit: 'Marvel Studios / Disney (via TMDB)', aspect: 1.78, focus: '50% 45%'};
const POSTER = {src: 'shorts/doomsday-trailer/stills/doomsday-poster.jpg', film: 'Avengers: Doomsday', year: 2026, credit: 'Marvel Studios / Disney (via TMDB)', aspect: 1.1, focus: '50% 30%'};

export const plan: FunFactsPlan = {
  design: 'v2',
  palette: 'velvet',
  kicker: 'Mental Facts #6',
  hook: {
    lines: ['hook'],
    headline: 'Steve Rogers\nअब पापा हैं?',
    accent: ['पापा'],
    still: STEVE,
    cuts: [{...STEVE, focus: '50% 28%', word: 'पापा', replace: true}],
  },
  facts: [
    {
      lines: ['f1'],
      headline: '"Dad, क्या आप\nsuperhero थे?"',
      accent: ['superhero'],
      still: PEGGY,
      layout: 'stack',
      cuts: [{...STEVE, focus: '50% 40%', word: 'Steve'}, {...PEGGY, word: 'Peggy'}],
    },
    {
      lines: ['f2'],
      headline: 'Fantastic Four\ndoor पर',
      accent: ['Fantastic'],
      still: FF,
      layout: 'print',
      cuts: [{...FF, focus: '60% 50%', word: 'Reed', replace: true}],
      react: {word: 'Rogers', expression: 'shock', pose: 'point'},
    },
    {
      lines: ['f3'],
      headline: 'Choices के\nconsequences',
      accent: ['consequences'],
      still: EVANS,
      layout: 'stack',
      cuts: [{...EVANS, focus: '50% 20%', word: 'choices'}],
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: '"Stolen lives"\nलौटानी होंगी',
    accent: ['Stolen'],
    still: DOOM,
    cuts: [{...DOOM, focus: '50% 40%', word: 'Doom', replace: true}],
  },
  take: {
    lines: ['take'],
    headline: 'नए heroes नहीं,\nपुरानी यादें',
    accent: ['यादें'],
    still: POSTER,
    cuts: [{...POSTER, focus: '50% 80%', word: 'यादों', replace: true}],
  },
  loop: {lines: ['loop'], headline: 'हमारे idiots:\nhit या flop?', accent: ['hit']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Mental Facts #6: Doomsday trailer में Steve Rogers का बेटा?',
  altTitles: [
    'Mental Facts #6: Fantastic Four ने पूछा, क्या आप Steve Rogers हैं?',
    'Mental Facts #6: Doom बोला, stolen lives लौटाओ',
  ],
  description: `Mental Facts from Movie Idiots #6. Avengers: Doomsday का final trailer 23 November को आया: Steve और Peggy का teenage बेटा, front yard में Fantastic Four, और Doctor Doom की "stolen lives" वाली line. Marvel ने Hailee Steinfeld को भी cast में announce किया. Doomsday India में 17 December, US में 18 December को आ रही है.\n\nSources:\nGood Morning America, 23 Nov 2026 — https://www.goodmorningamerica.com/culture/story/avengers-doomsday-final-trailer-released-138375955\n9to5Marvel, updated 24 Nov 2026 — https://www.9to5marvel.com/avengers-doomsday/\n\nStills: Marvel Studios / Disney (via TMDB), used for commentary. Hayley Atwell at Cannes (2025) — Harald Krichel / Wikimedia Commons, CC BY-SA 4.0. Chris Evans — Gage Skidmore / Wikimedia Commons, CC BY-SA 3.0.\n\nMovie Idiots.\n\n#MentalFacts #AvengersDoomsday #CaptainAmerica #SteveRogers #FantasticFour #DoctorDoom #HindiShorts #MovieIdiots`,
  tags: ['mental facts', 'avengers doomsday', 'doomsday trailer', 'steve rogers son', 'captain america', 'fantastic four', 'doctor doom', 'hailee steinfeld', 'hindi shorts', 'movie idiots'],
  settings: {category: 'Film & Animation', language: 'Hindi', madeForKids: false, visibility: 'Private', alteredContent: 'No (stylised edit of credited stills)', audience: 'Not made for kids'},
};

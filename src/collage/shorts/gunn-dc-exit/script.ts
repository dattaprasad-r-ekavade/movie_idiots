// "Did you know?" Short, design v2, shape `story`. First Hollywood trial Short (12:00 slot, owner request 13 Nov 2026).
// Skydance announced on 9 Nov 2026 that James Gunn and Peter Safran leave DC Studios; Jeremy Latcham (ex-Marvel,
// executive producer on Guardians of the Galaxy) takes over on 1 Dec. "Stepped down" vs "fired" differs by outlet,
// so the narration says "reports". Title and take chosen by the owner (13 Nov 2026).
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'gunn-dc-exit';
export const title = 'James Gunn को DC Studios ने निकाल दिया?? #shorts';
export const format = 'fun-facts' as const;
export const topic = 'dc-studios';
export const music = 'neon-bhairav';
export const honorific = true;
// Say it first (Gunn is out), then how, then the catch (who replaces him).
export const shape = 'statement' as const;
export const ending = 'ask' as const;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: 'The man who brought back Superman is no longer the boss of DC.',
    text: 'Superman लाने वाले James Gunn, अब DC के boss नहीं.',
    say: 'सुपरमैन लाने वाले जेम्स गन, अब डीसी के बॉस नहीं।',
    delivery: {emotion: 'surprised'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [0, 1],
    en: 'On November 9, Skydance said Gunn and Peter Safran are leaving DC Studios.',
    text: '9 November को Skydance ने बताया: Gunn और Peter Safran DC Studios छोड़ रहे हैं.',
    say: 'नौ नवंबर को स्काईडांस ने बताया: गन और पीटर सफ़रान डीसी स्टूडियोज़ छोड़ रहे हैं।',
    delivery: {emotion: 'matter-of-fact'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: 2,
    en: 'Reportedly, they found out just three days earlier, after being told they would stay.',
    text: 'Reports के मुताबिक, दोनों को ये ख़बर सिर्फ़ तीन दिन पहले मिली, जबकि उन्हें कहा गया था कि वो रहेंगे.',
    say: 'रिपोर्ट्स के मुताबिक, दोनों को ये ख़बर सिर्फ़ तीन दिन पहले मिली, जबकि उन्हें कहा गया था कि वो रहेंगे।',
    delivery: {emotion: 'tense', cues: [{word: 'तीन', tag: 'emphasis'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: 4,
    en: 'So who is the new boss? Jeremy Latcham, thirteen years at Marvel, and an executive producer on Gunn\'s own Guardians of the Galaxy.',
    text: 'तो नया boss कौन? Marvel में 13 साल रहे Jeremy Latcham. वही, जो Gunn की Guardians of the Galaxy के executive producer थे.',
    say: 'तो नया बॉस कौन? मार्वल में तेरह साल रहे जेरेमी लैचम। वही, जो गन की गार्डियंस ऑफ़ द गैलेक्सी के एग्ज़ीक्यूटिव प्रोड्यूसर थे।',
    delivery: {emotion: 'amused', cues: [{word: 'Guardians', tag: 'smirks'}]},
  },
  {
    id: 'take',
    role: 'take',
    approved: true,
    en: 'I think DC is heading for another reset, and fans will be confused all over again.',
    text: 'मुझे लगता है, DC फिर से reset के रास्ते पर है, और fans फिर से confuse होंगे.',
    say: 'मुझे लगता है, डीसी फिर से रीसेट के रास्ते पर है, और फ़ैन्स फिर से कन्फ़्यूज़ होंगे।',
    delivery: {emotion: 'thoughtful'},
  },
  {
    id: 'loop',
    role: 'loop',
    en: 'Our idiots, for DC: hit or flop?',
    text: 'हमारे idiots, DC के लिए ये hit या flop?',
    say: 'हमारे इडियट्स, डीसी के लिए ये हिट या फ़्लॉप?',
    delivery: {emotion: 'playful'},
  },
];

export const sources = [
  {url: 'https://deadline.com/2026/11/dc-studios-james-gunn-peter-safran-leaving-1237217374/', note: 'Deadline, Nov 2026: Skydance announced on 9 November that James Gunn and Peter Safran exit as co-heads of DC Studios; Jeremy Latcham takes over from 1 December.'},
  {url: 'https://www.rollingstone.com/tv-movies/tv-movie-news/james-gunn-stepping-down-dc-studios-1235654788/', note: 'Rolling Stone, Nov 2026: Superman director James Gunn steps down as co-lead of DC Studios.'},
  {url: 'https://mensjournal.com/news/the-real-reason-behind-the-unexpected-exit-of-dcus-james-gunn-despite-promises-he-would-keep-position', note: 'Men\'s Journal, citing The Hollywood Reporter\'s sources: Gunn and Safran were assured they would keep their positions after the merger, and learned their fate on Friday 6 November.'},
  {url: 'https://deadline.com/2026/11/james-gunn-dc-studios-1237217532/', note: 'Deadline, Nov 2026: Gunn\'s statement, "incredibly relieved and excited to get back to pure filmmaking", not "immediately done" with DC; Man of Tomorrow still on his slate (release 9 July 2027 per other reports).'},
  {url: 'https://hollywoodlife.com/feature/who-is-jeremy-latcham-new-dc-studios-boss-5582247/', note: 'HollywoodLife: Latcham spent 13 years at Marvel Studios (joined 2004, SVP production and development); executive producer on The Avengers, Guardians of the Galaxy, Avengers: Age of Ultron and Spider-Man: Homecoming; named president and chief creative officer of DC Studios, effective 1 December 2026.'},
];

export const lexicon: Record<string, string> = {
  james: 'जेम्स',
  gunn: 'गन',
  superman: 'सुपरमैन',
  dc: 'डीसी',
  boss: 'बॉस',
  skydance: 'स्काईडांस',
  peter: 'पीटर',
  safran: 'सफ़रान',
  studios: 'स्टूडियोज़',
  reports: 'रिपोर्ट्स',
  relieved: 'रिलीव्ड',
  films: 'फ़िल्में',
  man: 'मैन',
  of: 'ऑफ़',
  tomorrow: 'टुमॉरो',
  direct: 'डायरेक्ट',
  marvel: 'मार्वल',
  jeremy: 'जेरेमी',
  latcham: 'लैचम',
  guardians: 'गार्डियंस',
  the: 'द',
  galaxy: 'गैलेक्सी',
  executive: 'एग्ज़ीक्यूटिव',
  producer: 'प्रोड्यूसर',
  reset: 'रीसेट',
  fans: 'फ़ैन्स',
  confuse: 'कन्फ़्यूज़',
  idiots: 'इडियट्स',
  hit: 'हिट',
  flop: 'फ़्लॉप',
  november: 'नवंबर',
};

const SUPERMAN = {src: 'shorts/gunn-dc-exit/stills/superman.jpg', film: 'Superman', year: 2025, credit: 'DC Studios / Warner Bros. Pictures', aspect: 2 / 3, focus: '50% 25%'};
const GUNN = {src: 'shorts/gunn-dc-exit/stills/gunn.jpg', film: 'James Gunn', credit: 'Gage Skidmore / Wikimedia Commons (CC BY-SA 3.0)', aspect: 1664 / 2136, focus: '50% 25%'};
const SAFRAN = {src: 'shorts/gunn-dc-exit/stills/safran.jpg', film: 'Peter Safran', year: 2025, credit: 'Patrick Cristiano / Wikimedia Commons (CC BY-SA 4.0)', aspect: 577 / 607, focus: '50% 30%'};
const GOTG = {src: 'shorts/gunn-dc-exit/stills/gotg.jpg', film: 'Guardians of the Galaxy', year: 2014, credit: 'Marvel Studios', aspect: 2 / 3, focus: '50% 30%'};

export const plan: FunFactsPlan = {
  design: 'v2',
  palette: 'velvet',
  kicker: 'Mental Facts: Hollywood',
  hook: {lines: ['hook'], headline: 'James Gunn अब\nDC के boss नहीं रहे', accent: ['Gunn'], still: SUPERMAN, cuts: [{...GUNN, word: 'Gunn'}]},
  facts: [
    {
      lines: ['f1'],
      headline: 'Gunn और Safran\nदोनों बाहर',
      accent: ['बाहर'],
      layout: 'versus',
      versus: {top: {...GUNN, word: 'Gunn'}, bottom: {...SAFRAN, word: 'Peter'}, middle: 'DC STUDIOS'},
    },
    {
      lines: ['f2'],
      headline: 'सिर्फ़ तीन दिन\nपहले ख़बर मिली',
      accent: ['तीन'],
      layout: 'number',
      number: {word: 'तीन', value: 3, suffix: ' दिन', label: 'का notice (reported)'},
      still: GUNN,
      react: {word: 'रहेंगे', expression: 'shock'},
    },
  ],
  payoff: {lines: ['payoff'], headline: 'नया boss\nMarvel से', accent: ['Marvel'], still: GOTG, react: {word: 'Guardians', expression: 'shock'}},
  take: {lines: ['take'], headline: 'DC फिर से\nreset पर', accent: ['reset']},
  loop: {lines: ['loop'], headline: 'DC के लिए\nhit या flop?', accent: ['hit']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'James Gunn को DC Studios ने निकाल दिया?? #shorts',
  altTitles: [
    'Superman वाले James Gunn अब DC के boss नहीं #shorts',
    'DC का नया boss Marvel से आया, और Gunn बाहर #shorts',
  ],
  description: `Skydance ने 9 November को बताया कि James Gunn और Peter Safran DC Studios के co-heads नहीं रहेंगे. 1 December से Jeremy Latcham (Marvel Studios में 13 साल, Guardians of the Galaxy के executive producer) DC Studios संभालेंगे. The Hollywood Reporter के sources के मुताबिक दोनों को 6 November को पता चला. Gunn ने कहा कि वो "pure filmmaking" पर लौटकर relieved हैं, और Man of Tomorrow अब भी उनकी film है. कुछ reports इसे stepping down कहती हैं, कुछ firing.

Sources:
DC Studios Shakeup: James Gunn, Peter Safran Out, Ex-Marvel Exec In, Deadline — https://deadline.com/2026/11/dc-studios-james-gunn-peter-safran-leaving-1237217374/
James Gunn Speaks Out Following DC Studios Departure, Deadline — https://deadline.com/2026/11/james-gunn-dc-studios-1237217532/
'Superman' Director James Gunn Steps Down as Co-Lead of DC Studios, Rolling Stone — https://www.rollingstone.com/tv-movies/tv-movie-news/james-gunn-stepping-down-dc-studios-1235654788/
The Real Reason Behind the Unexpected Exit of DCU's James Gunn, Men's Journal — https://mensjournal.com/news/the-real-reason-behind-the-unexpected-exit-of-dcus-james-gunn-despite-promises-he-would-keep-position
Who Is Jeremy Latcham?, HollywoodLife — https://hollywoodlife.com/feature/who-is-jeremy-latcham-new-dc-studios-boss-5582247/

Movie Idiots.

#JamesGunn #DCStudios #Superman #Marvel #Hollywood #HindiShorts #MovieIdiots`,
  tags: ['james gunn', 'james gunn dc', 'dc studios', 'james gunn fired', 'peter safran', 'jeremy latcham', 'superman', 'man of tomorrow', 'dcu', 'skydance', 'marvel', 'hollywood news hindi', 'hindi shorts', 'movie idiots'],
  settings: {
    category: 'Film & Animation',
    language: 'Hindi',
    madeForKids: false,
    visibility: 'Private',
    alteredContent: 'No (stylised original animation, not realistic)',
    audience: 'Not made for kids',
  },
};

// "Did you know?" Short, design v2, shape `statement`. Hollywood news Short for 17 Nov 2026, 12:00 (owner request 16 Nov).
// Amazon MGM Studios announced on 16 Nov 2026 that Robert Pattinson is the next James Bond, in Denis Villeneuve's film.
// Not numbered in the Mental Facts series (owner, 16 Nov). Title and take chosen by the owner (16 Nov 2026).
// The screen-test names come from TheWrap and Consequence ("reported"), so the narration says "reports".
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'pattinson-bond';
export const title = 'नया James Bond मिल गया - Robert Pattinson #shorts';
export const format = 'fun-facts' as const;
export const topic = 'james-bond';
export const music = 'city-lights';
export const honorific = true;
// Ask it (the Twilight vampire as Bond?), confirm it, then how he got it, then the catch (Villeneuve and Dune).
export const shape = 'question' as const;
export const ending = 'ask' as const;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: 'The Twilight vampire will now be James Bond?',
    text: 'Twilight वाले vampire अब James Bond बनेंगे?',
    say: 'ट्वाइलाइट वाले वैम्पायर अब जेम्स बॉन्ड बनेंगे?',
    delivery: {emotion: 'surprised'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [0, 1],
    en: 'Yes. Today Amazon MGM announced it: Robert Pattinson is the next 007, after Daniel Craig.',
    text: 'हाँ. आज Amazon MGM ने announce किया: Robert Pattinson होंगे अगले 007, Daniel Craig के बाद.',
    say: 'हाँ। आज अमेज़न एमजीएम ने अनाउंस किया: रॉबर्ट पैटिनसन होंगे अगले डबल ओ सेवन, डेनियल क्रेग के बाद।',
    delivery: {emotion: 'matter-of-fact'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [1, 2],
    en: 'Reports say Callum Turner, Josh O\'Connor and Jack Lowden screen-tested too. And Pattinson joined the race late.',
    text: 'Reports के मुताबिक, Callum Turner, Josh O\'Connor और Jack Lowden ने भी screen test दिया था. और Pattinson तो race में late आए थे.',
    say: 'रिपोर्ट्स के मुताबिक, कैलम टर्नर, जॉश ओकॉनर और जैक लाउडन ने भी स्क्रीन टेस्ट दिया था। और पैटिनसन तो रेस में लेट आए थे।',
    delivery: {emotion: 'tense', cues: [{word: 'late', tag: 'emphasis'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [0],
    en: 'The director is Dune\'s Denis Villeneuve. And this December, Pattinson is also in his Dune: Part Three.',
    text: 'Director हैं Dune वाले Denis Villeneuve. और इसी December, Pattinson उन्हीं की Dune: Part Three में भी दिखेंगे.',
    say: 'डायरेक्टर हैं ड्यून वाले डेनिस विलनव। और इसी दिसंबर, पैटिनसन उन्हीं की ड्यून पार्ट थ्री में भी दिखेंगे।',
    delivery: {emotion: 'amused', cues: [{word: 'Dune:', tag: 'smirks'}]},
  },
  {
    id: 'take',
    role: 'take',
    approved: true,
    en: 'In my view, good call. He proved himself as Batman, so Bond will work too.',
    text: 'मेरे हिसाब से, सही है. Batman में साबित कर दिया, Bond भी चलेगा.',
    say: 'मेरे हिसाब से, सही है। बैटमैन में साबित कर दिया, बॉन्ड भी चलेगा।',
    delivery: {emotion: 'confident'},
  },
  {
    id: 'loop',
    role: 'loop',
    en: 'Our idiots, the new Bond: hit or flop?',
    text: 'हमारे idiots, नया Bond: hit या flop?',
    say: 'हमारे इडियट्स, नया बॉन्ड: हिट या फ़्लॉप?',
    delivery: {emotion: 'playful'},
  },
];

export const sources = [
  {url: 'https://www.aboutamazon.com/news/entertainment/james-bond-robert-pattinson-cast-amazon-mgm-film', note: 'Amazon, 16 Nov 2026: "Today, Amazon MGM Studios announced that Robert Pattinson will take on the iconic role of James Bond." Denis Villeneuve directs, Steven Knight wrote the script, Amy Pascal and David Heyman produce. Pattinson: "To say this role is a dream come true is an understatement." Known for The Twilight Saga; in production on The Batman Part II; later this year in Villeneuve\'s Dune: Part Three as a Face Dancer assassin.'},
  {url: 'https://www.thewrap.com/creative-content/movies/robert-pattinson-james-bond-actor/', note: 'TheWrap, 16 Nov 2026: screen tests in late October included Callum Turner, Josh O\'Connor and Jack Lowden; Pattinson "was a latecomer to the audition process"; Daniel Craig\'s run ended with No Time to Die (2021).'},
  {url: 'https://consequence.net/2026/11/robert-pattinson-cast-next-james-bond/', note: 'Consequence, 16 Nov 2026: Pattinson "was reported to have screen-tested alongside Nicholas Hoult, Callum Turner, Jack Lowden, and Josh O\'Connor"; the film is set for a 2028 release; Craig left the role with 2021\'s No Time to Die after five films.'},
  {url: 'https://www.slashfilm.com/2317588/robert-pattinson-cast-next-james-bond-daniel-craig/', note: 'SlashFilm, 16 Nov 2026: Pattinson replaces Daniel Craig; the 26th Bond film, currently untitled.'},
];

export const lexicon: Record<string, string> = {
  james: 'जेम्स',
  bond: 'बॉन्ड',
  twilight: 'ट्वाइलाइट',
  vampire: 'वैम्पायर',
  amazon: 'अमेज़न',
  mgm: 'एमजीएम',
  announce: 'अनाउंस',
  robert: 'रॉबर्ट',
  pattinson: 'पैटिनसन',
  daniel: 'डेनियल',
  craig: 'क्रेग',
  reports: 'रिपोर्ट्स',
  callum: 'कैलम',
  turner: 'टर्नर',
  josh: 'जॉश',
  "o'connor": 'ओकॉनर',
  jack: 'जैक',
  lowden: 'लाउडन',
  screen: 'स्क्रीन',
  test: 'टेस्ट',
  race: 'रेस',
  late: 'लेट',
  director: 'डायरेक्टर',
  dune: 'ड्यून',
  denis: 'डेनिस',
  villeneuve: 'विलनव',
  december: 'दिसंबर',
  part: 'पार्ट',
  three: 'थ्री',
  batman: 'बैटमैन',
  idiots: 'इडियट्स',
  hit: 'हिट',
  flop: 'फ़्लॉप',
};

const PATTINSON = {src: 'shorts/pattinson-bond/stills/pattinson.jpg', film: 'Robert Pattinson', year: 2025, credit: 'Harald Krichel / Wikimedia Commons (CC BY-SA 4.0)', aspect: 2342 / 3122, focus: '50% 25%'};
const TWILIGHT = {src: 'shorts/pattinson-bond/stills/twilight.jpg', film: 'Twilight', year: 2008, credit: 'Summit Entertainment', aspect: 2 / 3, focus: '50% 30%'};
const NTTD = {src: 'shorts/pattinson-bond/stills/no-time-to-die.jpg', film: 'No Time to Die', year: 2021, credit: 'MGM / Eon Productions / Universal Pictures', aspect: 2 / 3, focus: '50% 30%'};
const CRAIG = {src: 'shorts/pattinson-bond/stills/craig.jpg', film: 'Daniel Craig', year: 2024, credit: 'Harald Krichel / Wikimedia Commons (CC BY-SA 4.0)', aspect: 1607 / 2143, focus: '50% 25%'};
const VILLENEUVE = {src: 'shorts/pattinson-bond/stills/villeneuve.jpg', film: 'Denis Villeneuve', year: 2017, credit: 'Gage Skidmore / Wikimedia Commons (CC BY-SA 3.0)', aspect: 2424 / 3256, focus: '50% 25%'};
const BATMAN = {src: 'shorts/pattinson-bond/stills/the-batman.jpg', film: 'The Batman', year: 2022, credit: 'Warner Bros. Pictures / DC', aspect: 2 / 3, focus: '50% 30%'};

export const plan: FunFactsPlan = {
  design: 'v2',
  palette: 'velvet',
  kicker: 'Hollywood News',
  hook: {lines: ['hook'], headline: 'Vampire अब\nBond बनेंगे?', accent: ['Bond'], still: PATTINSON, cuts: [{...TWILIGHT, word: 'Twilight'}]},
  facts: [
    {
      lines: ['f1'],
      headline: 'Craig के बाद\nPattinson',
      accent: ['Pattinson'],
      layout: 'versus',
      versus: {top: {...CRAIG, src: 'shorts/pattinson-bond/stills/craig-wide.jpg', aspect: 900 / 370, focus: '50% 50%', word: 'Daniel'}, bottom: {...PATTINSON, src: 'shorts/pattinson-bond/stills/pattinson-wide.jpg', aspect: 900 / 370, focus: '50% 50%', word: 'Robert'}, middle: '007'},
    },
    {
      lines: ['f2'],
      headline: 'Race में late,\nफिर भी जीते',
      accent: ['late'],
      still: NTTD,
      cuts: [{...PATTINSON, word: 'Pattinson'}],
      react: {word: 'late', expression: 'shock'},
    },
  ],
  payoff: {lines: ['payoff'], headline: 'Director:\nDune वाले Villeneuve', accent: ['Villeneuve'], still: VILLENEUVE, react: {word: 'Dune:', expression: 'shock'}},
  take: {lines: ['take'], headline: 'Batman चला,\nBond भी चलेगा', accent: ['Bond'], still: BATMAN},
  loop: {lines: ['loop'], headline: 'नया Bond:\nhit या flop?', accent: ['hit']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'नया James Bond मिल गया - Robert Pattinson #shorts',
  altTitles: [
    'Twilight वाला vampire अब 007 #shorts',
    'Batman के बाद अब James Bond: Robert Pattinson #shorts',
  ],
  description: `Amazon MGM Studios ने 16 November 2026 को announce किया कि Robert Pattinson अगले James Bond होंगे. Film Denis Villeneuve direct करेंगे, script Steven Knight की है, और Amy Pascal और David Heyman produce कर रहे हैं. TheWrap और Consequence के मुताबिक, screen tests में Callum Turner, Josh O'Connor और Jack Lowden भी थे. Pattinson, Daniel Craig की जगह लेंगे, जिनकी आख़िरी Bond film No Time to Die (2021) थी. Reports के मुताबिक film 2028 में आएगी. इसी December Pattinson, Villeneuve की Dune: Part Three में भी दिखेंगे.

Sources:
Robert Pattinson is the new James Bond, Amazon — https://www.aboutamazon.com/news/entertainment/james-bond-robert-pattinson-cast-amazon-mgm-film
Robert Pattinson Is the New James Bond, TheWrap — https://www.thewrap.com/creative-content/movies/robert-pattinson-james-bond-actor/
Robert Pattinson Cast as the Next James Bond, Consequence — https://consequence.net/2026/11/robert-pattinson-cast-next-james-bond/
Robert Pattinson Officially Cast As Next James Bond, SlashFilm — https://www.slashfilm.com/2317588/robert-pattinson-cast-next-james-bond-daniel-craig/

Movie Idiots.

#JamesBond #RobertPattinson #007 #DenisVilleneuve #Hollywood #HindiShorts #MovieIdiots`,
  tags: ['robert pattinson', 'robert pattinson james bond', 'new james bond', 'james bond', '007', 'denis villeneuve', 'denis villeneuve bond', 'amazon mgm bond', 'daniel craig', 'next james bond', 'the batman', 'twilight', 'dune part three', 'hollywood news hindi', 'hindi shorts', 'movie idiots'],
  settings: {
    category: 'Film & Animation',
    language: 'Hindi',
    madeForKids: false,
    visibility: 'Private',
    alteredContent: 'No (stylised original animation, not realistic)',
    audience: 'Not made for kids',
  },
};

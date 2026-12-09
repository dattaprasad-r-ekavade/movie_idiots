// Mental Facts #22. Avengers: Doomsday gets no IMAX in India; Dune: Part Three holds the IMAX screens, Doomsday plays in
// Disney's "Infinity Vision". Topic plan for 11-16 Dec approved by the owner on 9 Dec 2026; for 11 Dec 2026 19:00 IST.
// Figures and claims:
//   Siasat (28 Nov 2026): "Avengers: Doomsday is set to miss out on an IMAX release in India"; India release 17 Dec;
//     Infinity Vision "is not an entirely new projection technology... existing premium cinema screens that meet Disney's
//     technical standards are awarded the certification"; "at least 45 feet in width"; fans "dubbed the clash 'Dunesday'".
//   THR India (1 Dec 2026): "three-week worldwide IMAX deal" for Dune: Part Three and "shot using IMAX-certified camera"
//     (both in the page's AI-generated, newsroom-reviewed summary -> hedged "reports के मुताबिक"); IMAX CEO Rich Gelfond
//     "feels that the certification is a branding exercise that does not add new screens".
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'doomsday-infinity';
export const title = 'Mental Facts #22: Doomsday को India में IMAX क्यों नहीं मिला?';
export const format = 'fun-facts' as const;
export const topic = 'doomsday';
export const music = 'city-lights';
export const shape = 'question' as const;
export const ending = 'tease' as const;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    source: 0,
    en: 'Why is Avengers Doomsday not getting IMAX in India?',
    text: 'Avengers Doomsday को India में IMAX क्यों नहीं मिला?',
    say: 'एवेंजर्स डूम्सडे को इंडिया में आईमैक्स क्यों नहीं मिला?',
    delivery: {emotion: 'puzzled', cues: [{word: 'IMAX', tag: 'emphasis'}]},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [0, 1],
    en: 'Because the IMAX screens went to Dune: Part Three. Reports say it has a three-week worldwide IMAX deal.',
    text: 'क्योंकि IMAX screens Dune: Part Three ले गई. Reports के मुताबिक उसकी तीन हफ़्ते की worldwide IMAX deal है.',
    say: 'क्योंकि आईमैक्स स्क्रीन्स ड्यून पार्ट थ्री ले गई. रिपोर्ट्स के मुताबिक उसकी तीन हफ़्ते की वर्ल्डवाइड आईमैक्स डील है.',
    delivery: {emotion: 'explanatory', cues: [{word: 'तीन', tag: 'emphasis'}]},
  },
  {
    id: 'f2',
    role: 'tension',
    source: 0,
    en: "So Disney brought Infinity Vision. It isn't a new screen; Disney just puts its certificate on existing screens at least 45 feet wide.",
    text: 'तो Disney लाया Infinity Vision. ये नई screen नहीं है, Disney बस 45 feet से चौड़ी पुरानी screens पर अपना certificate लगाता है.',
    say: 'तो डिज़्नी लाया इन्फ़िनिटी विज़न. ये नई स्क्रीन नहीं है, डिज़्नी बस पैंतालीस फ़ीट से चौड़ी पुरानी स्क्रीन्स पर अपना सर्टिफ़िकेट लगाता है.',
    delivery: {emotion: 'mocking', cues: [{word: 'certificate', tag: 'emphasis'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [0, 1],
    en: "IMAX's CEO calls it just branding. Fans have named the clash: Dunesday.",
    text: 'IMAX के CEO इसे बस branding कहते हैं. Fans ने इस clash को नाम दे दिया: Dunesday.',
    say: 'आईमैक्स के सीईओ इसे बस ब्रैंडिंग कहते हैं. फ़ैन्स ने इस क्लैश को नाम दे दिया: ड्यून्सडे.',
    delivery: {emotion: 'knowing', cues: [{word: 'Dunesday', tag: 'pause'}]},
  },
  {
    id: 'take',
    role: 'take',
    approved: true,
    en: "I think a new sticker doesn't make a screen any bigger.",
    text: 'मुझे लगता है, नया sticker लगाने से screen बड़ी नहीं होती.',
    say: 'मुझे लगता है, नया स्टिकर लगाने से स्क्रीन बड़ी नहीं होती.',
    delivery: {emotion: 'dry', cues: [{word: 'sticker', tag: 'emphasis'}]},
  },
  {
    id: 'loop',
    role: 'loop',
    en: 'On December 17 we find out how big Doom looks in Infinity Vision.',
    text: '17 December को पता चलेगा, Infinity Vision में Doom कितना बड़ा दिखता है.',
    say: 'सत्रह दिसंबर को पता चलेगा, इन्फ़िनिटी विज़न में डूम कितना बड़ा दिखता है.',
    delivery: {emotion: 'excited', music: 'swell', cues: [{word: 'Doom', tag: 'emphasis'}]},
  },
];

/** Take options shown to the owner on 9 Dec 2026; A approved. */
export const takeOptions = [
  {id: 'A', lens: 'economics (owner view 3)', text: 'मुझे लगता है, नया sticker लगाने से screen बड़ी नहीं होती.'},
  {id: 'B', lens: 'audience (owner view 2)', text: 'मुझे लगता है, Doom को फ़र्क नहीं पड़ेगा. Fans तो किसी भी screen पर सीटियाँ मारेंगे.'},
  {id: 'C', lens: 'economics (owner view 3)', text: 'मेरे हिसाब से असली लड़ाई film की नहीं, screens की है. Screens कम, बड़ी films ज़्यादा.'},
];

export const sources = [
  {
    url: 'https://www.siasat.com/how-to-watch-avengers-doomsday-as-dune-3-takes-over-imax-screens-3588694/',
    note: 'Siasat, 28 Nov 2026: Doomsday "set to miss out on an IMAX release in India"; India release 17 Dec 2026; Infinity Vision is a Disney certification for "existing premium cinema screens", "at least 45 feet in width"; fans "dubbed the clash \'Dunesday\'".',
  },
  {
    url: 'https://www.hollywoodreporterindia.com/features/insight/dune-part-three-on-imax-and-avengers-doomsday-on-infinity-vision-differences-explained',
    note: 'THR India, 1 Dec 2026: "three-week worldwide IMAX deal" for Dune: Part Three, "shot using IMAX-certified camera" (AI summary, newsroom reviewed); IMAX CEO Rich Gelfond "feels that the certification is a branding exercise that does not add new screens".',
  },
];

export const lexicon: Record<string, string> = {
  avengers: 'एवेंजर्स',
  doomsday: 'डूम्सडे',
  india: 'इंडिया',
  imax: 'आईमैक्स',
  dune: 'ड्यून',
  disney: 'डिज़्नी',
  infinity: 'इन्फ़िनिटी',
  vision: 'विज़न',
  screen: 'स्क्रीन',
  screens: 'स्क्रीन्स',
  sticker: 'स्टिकर',
  doom: 'डूम',
  dunesday: 'ड्यून्सडे',
  branding: 'ब्रैंडिंग',
  fans: 'फ़ैन्स',
  clash: 'क्लैश',
  certificate: 'सर्टिफ़िकेट',
  premium: 'प्रीमियम',
};

const TMDB_DOOM = 'Marvel Studios / Disney (via TMDB)';
const TMDB_DUNE = 'Legendary / Warner Bros. (via TMDB)';
const DOOM = {src: 'shorts/doomsday-infinity/stills/doom.jpg', film: 'Avengers: Doomsday', year: 2026, credit: TMDB_DOOM, aspect: 1.78, focus: '50% 40%'};
const DPOSTER = {src: 'shorts/doomsday-infinity/stills/doomsday-poster.jpg', film: 'Avengers: Doomsday', year: 2026, credit: TMDB_DOOM, aspect: 0.67, focus: '50% 30%'};
const FF = {src: 'shorts/doomsday-infinity/stills/fantastic-four.jpg', film: 'Avengers: Doomsday', year: 2026, credit: TMDB_DOOM, aspect: 1.78, focus: '50% 40%'};
const DUNE_PAUL = {src: 'shorts/doomsday-infinity/stills/dune3-paul.jpg', film: 'Dune: Part Three', year: 2026, credit: TMDB_DUNE, aspect: 1.78, focus: '70% 45%'};
const DUNE_SUN = {src: 'shorts/doomsday-infinity/stills/dune3-sun.jpg', film: 'Dune: Part Three', year: 2026, credit: TMDB_DUNE, aspect: 1.78, focus: '50% 60%'};

export const plan: FunFactsPlan = {
  design: 'v2',
  palette: 'velvet',
  kicker: 'Mental Facts #22',
  hook: {
    lines: ['hook'],
    headline: 'Doomsday को IMAX\nक्यों नहीं मिला?',
    accent: ['IMAX'],
    still: DOOM,
    cuts: [{...DUNE_PAUL, word: 'मिला'}],
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'IMAX: Dune के नाम',
      accent: ['Dune'],
      still: DUNE_SUN,
      layout: 'versus',
      versus: {top: {...DOOM}, bottom: {...DUNE_PAUL, word: 'Dune'}, middle: 'IMAX'},
    },
    {
      lines: ['f2'],
      headline: 'Infinity Vision:\nनया नाम, पुरानी screen',
      accent: ['Infinity'],
      still: FF,
      layout: 'number',
      number: {word: '45', value: 45, suffix: ' feet', label: 'Infinity Vision · minimum screen width'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'IMAX CEO: "बस branding"',
    accent: ['branding'],
    still: DUNE_SUN,
    cuts: [{...DOOM, word: 'Dunesday'}],
    react: {word: 'branding', expression: 'skeptic', pose: 'shrug'},
  },
  take: {
    lines: ['take'],
    headline: 'Sticker से screen\nबड़ी नहीं होती',
    accent: ['Sticker'],
    still: DPOSTER,
  },
  loop: {lines: ['loop'], headline: '17 Dec: Doom कितना बड़ा?', accent: ['17 Dec']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Mental Facts #22: Doomsday को India में IMAX क्यों नहीं मिला?',
  altTitles: [
    'Mental Facts #22: IMAX पर Dune, Doomsday को मिला Infinity Vision',
    'Mental Facts #22: Doomsday vs Dune, IMAX किसका?',
  ],
  description: `Mental Facts from Movie Idiots #22. Avengers: Doomsday 17 December को India में release हो रही है, पर IMAX पर नहीं (Siasat). IMAX screens Dune: Part Three के पास हैं: reports के मुताबिक उसकी तीन हफ़्ते की worldwide IMAX deal है (THR India). Doomsday Disney के Infinity Vision में चलेगी, जो नई technology नहीं, बल्कि कम से कम 45 feet चौड़ी पुरानी premium screens को मिला Disney certificate है. IMAX CEO Rich Gelfond इसे branding मानते हैं जो नई screens नहीं जोड़ती.\n\nSources:\nSiasat, 28 Nov 2026 — https://www.siasat.com/how-to-watch-avengers-doomsday-as-dune-3-takes-over-imax-screens-3588694/\nThe Hollywood Reporter India, 1 Dec 2026 — https://www.hollywoodreporterindia.com/features/insight/dune-part-three-on-imax-and-avengers-doomsday-on-infinity-vision-differences-explained\n\nImages: publicity art of Avengers: Doomsday (2026) and Dune: Part Three (2026), via TMDB. Used for commentary.\n\nMovie Idiots.\n\n#MentalFacts #AvengersDoomsday #DunePartThree #IMAX #InfinityVision #Marvel #HindiShorts #MovieIdiots`,
  tags: ['mental facts', 'avengers doomsday', 'doomsday imax', 'dune part three', 'dune 3 imax', 'infinity vision', 'imax india', 'dunesday', 'marvel', 'doctor doom', 'hindi shorts', 'movie idiots'],
  settings: {category: 'Film & Animation', language: 'Hindi', madeForKids: false, visibility: 'Private', alteredContent: 'No (stylised edit of credited images)', audience: 'Not made for kids'},
};

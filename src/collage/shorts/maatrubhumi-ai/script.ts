// Mental Facts #12. Maatrubhumi: May War Rest in Peace (dir. Apoorva Lakhia, 4 Dec 2026): the trailer (10 Nov) drew
// "AI slop" claims from viewers (FPJ, 11 Nov: "Five different scenes, five different faces!", "Face ka wound bhi change
// ho gaya"); 50M+ views in under 24 hours (UNI, 12 Nov). Salman's reply at a Hyderabad press conference on 20 Nov
// (India.com, 21 Nov): "Are these people AI specialists? Are they VFX specialists?", "God bless them", "I will show you
// the whole film on December 4". The 85M-in-three-days figure is on M9 only: not used. Nothing confirms or rules out AI
// use: the script reports the claims as claims. War/army subject: kept to the trailer, no politics.
// Topic, title 2 and take 3 approved by the owner on 29 Nov 2026.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'maatrubhumi-ai';
export const title = 'Mental Facts #12: Trolls को Salman का जवाब: God bless them';
export const format = 'fun-facts' as const;
export const topic = 'salman';
export const music = 'mass-entry';
export const honorific = true;
export const shape = 'story' as const;
export const ending = 'ask' as const;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    source: 0,
    en: "Salman's new trailer, and people said: AI slop.",
    text: 'Salman का नया trailer, और लोग बोले: AI slop.',
    delivery: {emotion: 'incredulous', cues: [{word: 'AI', tag: 'pause'}]},
  },
  {
    id: 'f1',
    role: 'setup',
    source: 1,
    en: 'The Maatrubhumi trailer got more than 50 million views in under 24 hours.',
    text: 'Maatrubhumi के trailer को 24 घंटे से पहले 50 million से ज़्यादा views मिले.',
    delivery: {emotion: 'brisk'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: 0,
    en: 'But people questioned the scenes. One wrote: five scenes, five faces. Another wrote: even the wound on his face changed.',
    text: 'लेकिन लोगों ने scenes पर सवाल उठाए. एक ने लिखा: पांच scenes, पांच चेहरे. दूसरे ने लिखा: चेहरे का घाव तक बदल गया.',
    delivery: {emotion: 'suspicious', cues: [{word: 'घाव', tag: 'emphasis'}]},
  },
  {
    id: 'f3',
    role: 'tension',
    source: 2,
    en: 'Ten days later in Hyderabad, Salman asked: are these people AI specialists?',
    text: 'दस दिन बाद Hyderabad में Salman ने पूछा: क्या ये लोग AI specialist हैं?',
    delivery: {emotion: 'sarcastic'},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: 2,
    en: 'And he said: if talking badly about me gets them views, I am more than happy. God bless them.',
    text: 'और बोले: मेरे बारे में बुरा बोलकर उन्हें views मिलते हैं, तो मैं बहुत खुश हूं. God bless them.',
    delivery: {emotion: 'amused', cues: [{word: 'God', tag: 'pause'}]},
  },
  {
    id: 'take',
    role: 'take',
    approved: true,
    en: 'I think a trailer for a film based on true events should not look like this.',
    text: 'मुझे लगता है, सच्ची घटना पर बनी film का trailer ऐसा नहीं दिखना चाहिए.',
    delivery: {emotion: 'firm'},
  },
  {
    id: 'loop',
    role: 'loop',
    source: 2,
    en: 'The whole film comes on 4 December. Our idiots: Maatrubhumi, hit or flop?',
    text: 'पूरी film 4 December को. हमारे idiots, Maatrubhumi: hit या flop?',
    delivery: {emotion: 'playful', music: 'swell'},
  },
];

export const sources = [
  {
    url: 'https://www.freepressjournal.in/entertainment/crazy-negligence-salman-khans-maatrubhumi-trailer-faces-backlash-as-fans-claim-to-spot-ai-generated-scenes-point-out-actors-changing-face-and-injury',
    note: 'FPJ, updated 11 Nov 2026: trailer unveiled late on 10 Nov; fans claim AI-generated scenes: "Let\'s not normalise AI slop in films!", "Five different scenes, five different faces!", "Face ka wound bhi change ho gaya"; dir. Apoorva Lakhia.',
  },
  {
    url: 'https://www.uniindia.com/entertainment/ent-maatrubhumi-trailer-12ent3/243663',
    note: 'UNI, 12 Nov 2026: trailer "garnering more than 50 million views in less than 24 hours after its release".',
  },
  {
    url: 'https://www.india.com/entertainment/bollywood/salman-khan-breaks-silence-on-maatrubhumi-trailer-backlash-8546764/',
    note: 'India.com, 21 Nov 2026: press conference in Hyderabad on 20 Nov 2026 with Chitrangda Singh and Apoorva Lakhia; "Are these people AI specialists? Are they VFX specialists?"; "If talking badly about my film or me helps them gain views, or followers..." "I am more than happy. God bless them."; "I will show you the whole film on December 4."; team worked at real locations.',
  },
  {
    url: 'https://theprint.in/entertainment/salman-khans-maatrubhumi-trailer-takes-viewers-to-the-2020-galwan-valley-clash/3095690/',
    note: 'ThePrint, 11 Nov 2026: "The film is based on the 2020 Galwan Valley clash between Indian and Chinese troops." Supports the take: "सच्ची घटना पर बनी film".',
  },
];

export const lexicon: Record<string, string> = {
  critics: 'क्रिटिक्स',
  salman: 'सलमान',
  maatrubhumi: 'मातृभूमि',
  trailer: 'ट्रेलर',
  ai: 'ए आई',
  slop: 'स्लॉप',
  november: 'नवंबर',
  december: 'दिसंबर',
  million: 'मिलियन',
  views: 'व्यूज़',
  frames: 'फ़्रेम्स',
  scenes: 'सीन्स',
  hyderabad: 'हैदराबाद',
  press: 'प्रेस',
  conference: 'कॉन्फ़्रेंस',
  specialist: 'स्पेशलिस्ट',
  vfx: 'वी एफ एक्स',
  trolls: 'ट्रोल्स',
  film: 'फ़िल्म',
  god: 'गॉड',
  bless: 'ब्लेस',
  them: 'देम',
  idiots: 'इडियट्स',
  hit: 'हिट',
  flop: 'फ़्लॉप',
};

const SALMAN = {src: 'shorts/maatrubhumi-ai/stills/salman.jpg', film: 'Salman Khan', year: 2012, credit: 'Bollywood Hungama (CC BY 3.0)', aspect: 0.66, focus: '50% 25%'};
const FACES = {src: 'shorts/maatrubhumi-ai/stills/trailer1.jpg', film: 'Maatrubhumi', year: 2026, credit: 'Salman Khan Films (via Free Press Journal)', aspect: 1.78, focus: '50% 30%'};
const WALK = {src: 'shorts/maatrubhumi-ai/stills/trailer2.jpg', film: 'Maatrubhumi', year: 2026, credit: 'Salman Khan Films (via India.com)', aspect: 1.78, focus: '48% 30%'};

export const plan: FunFactsPlan = {
  design: 'v2',
  palette: 'velvet',
  kicker: 'Mental Facts #12',
  hook: {
    lines: ['hook'],
    headline: 'Salman का trailer\nAI slop है?',
    accent: ['AI'],
    still: FACES,
    cuts: [{...WALK, word: 'slop'}],
  },
  facts: [
    {
      lines: ['f1'],
      headline: '24 घंटे में\n50M+ views',
      accent: ['50M+'],
      still: SALMAN,
      layout: 'number',
      number: {word: '50', value: 50, suffix: 'M+', label: 'Views in under 24 hours · UNI'},
    },
    {
      lines: ['f2'],
      headline: '5 scenes में\n5 अलग चेहरे हैं?',
      accent: ['चेहरे?'],
      still: WALK,
      cuts: [{...FACES, word: 'पांच'}],
      react: {word: 'पांच', expression: 'shock', pose: 'point'},
    },
    {
      lines: ['f3'],
      headline: 'क्या ये लोग\nAI specialist हैं?',
      accent: ['AI'],
      still: SALMAN,
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'Critics के लिए:\nGod bless them',
    accent: ['God'],
    still: WALK,
  },
  take: {
    lines: ['take'],
    headline: 'सच्ची घटना पर\nऐसा trailer चलेगा?',
    accent: ['सच्ची'],
    still: FACES,
  },
  loop: {lines: ['loop'], headline: '4 December:\nपूरी film', accent: ['4']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Mental Facts #12: Trolls को Salman का जवाब: God bless them',
  altTitles: [
    'Mental Facts #12: Trolls को Salman ने thank you क्यों कहा?',
    'Mental Facts #12: Salman का trailer AI slop? Views फिर भी 50 million+',
    'Mental Facts #12: Maatrubhumi trailer पर AI का आरोप, Salman का जवाब',
  ],
  description: `Mental Facts from Movie Idiots #12. Salman Khan की Maatrubhumi (director Apoorva Lakhia, 4 December) का trailer 10 November की रात आया और UNI के मुताबिक 24 घंटे से पहले 50 million से ज़्यादा views पार कर गया. लेकिन कुछ viewers ने दावा किया कि trailer में AI-generated scenes हैं. एक user ने लिखा "पांच scenes, पांच अलग चेहरे", दूसरे ने कहा कि चेहरे का घाव तक बदल गया. 20 November को Hyderabad की press conference में Salman ने पूछा कि क्या ये लोग AI specialist हैं, और film के बारे में बुरा बोलने वालों के लिए कहा, "God bless them". AI इस्तेमाल हुआ या नहीं, ये किसी source ने confirm नहीं किया है.\n\nSources:\nFree Press Journal, 11 Nov 2026 — https://www.freepressjournal.in/entertainment/crazy-negligence-salman-khans-maatrubhumi-trailer-faces-backlash-as-fans-claim-to-spot-ai-generated-scenes-point-out-actors-changing-face-and-injury\nUNI, 12 Nov 2026 — https://www.uniindia.com/entertainment/ent-maatrubhumi-trailer-12ent3/243663\nIndia.com, 21 Nov 2026 — https://www.india.com/entertainment/bollywood/salman-khan-breaks-silence-on-maatrubhumi-trailer-backlash-8546764/\nThePrint, 11 Nov 2026 — https://theprint.in/entertainment/salman-khans-maatrubhumi-trailer-takes-viewers-to-the-2020-galwan-valley-clash/3095690/\n\nPhotos: Bollywood Hungama (CC BY 3.0), via Wikimedia Commons; Maatrubhumi trailer frames: Salman Khan Films. Used for commentary.\n\nMovie Idiots.\n\n#MentalFacts #SalmanKhan #Maatrubhumi #Bollywood #HindiShorts #MovieIdiots`,
  tags: ['mental facts', 'salman khan', 'maatrubhumi', 'maatrubhumi trailer', 'maatrubhumi ai', 'salman khan trolls', 'apoorva lakhia', 'bollywood news', 'hindi shorts', 'movie idiots'],
  settings: {category: 'Film & Animation', language: 'Hindi', madeForKids: false, visibility: 'Private', alteredContent: 'No (stylised edit of credited images)', audience: 'Not made for kids'},
};

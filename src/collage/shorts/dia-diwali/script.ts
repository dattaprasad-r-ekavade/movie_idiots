// "Did you know?" Short, design v2. Hook: why did the High Court back Dia Mirza over her Diwali video?
// Sensitive (political/religious): lines state only what the sources report; no opinion on any person or party.
// Facts: ThePrint/ANI (Nov 2026), Outlook India (4 Nov 2026), Dynamite News headline (HC orders BMC to restore).
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'dia-diwali';
export const title = 'Diwali video पर Dia Mirza को High Court का साथ क्यों? #shorts';
export const format = 'fun-facts' as const;
export const topic = 'dia';
export const music = 'sandhya';
export const honorific = true;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: 'Why did the High Court back Dia Mirza over a Diwali video?',
    text: 'Diwali video पर Dia Mirza को High Court का साथ क्यों मिला?',
    say: 'दिवाली वीडियो पर दिया मिर्ज़ा को हाई कोर्ट का साथ क्यों मिला?',
    delivery: {emotion: 'curious'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [0, 1],
    en: 'Following High Court directions, the BMC made a campaign against firecracker noise, and Dia recorded a video for free.',
    text: 'High Court के directions पर BMC ने पटाखों के शोर के ख़िलाफ़ campaign बनाया, और Dia ने उसमें free में video दिया.',
    say: 'हाई कोर्ट के डायरेक्शन्स पर बी एम सी ने पटाखों के शोर के ख़िलाफ़ कैंपेन बनाया, और दिया ने उसमें फ़्री में वीडियो दिया।',
    delivery: {emotion: 'storytelling'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [0, 1],
    en: 'But BJP leaders objected, and the BMC removed only Dia’s video.',
    text: 'पर BJP नेताओं ने विरोध किया, और BMC ने सिर्फ़ Dia का video हटा दिया.',
    say: 'पर बी जे पी नेताओं ने विरोध किया, और बी एम सी ने सिर्फ़ दिया का वीडियो हटा दिया।',
    delivery: {emotion: 'conspiratorial', cues: [{word: 'सिर्फ़', tag: 'serious'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [1, 2],
    en: 'Then the Bombay High Court said, we are a secular country, and asked for the video to be put back.',
    text: 'फिर Bombay High Court ने कहा, हम एक secular देश हैं, और video वापस लगाने को कहा.',
    say: 'फिर बॉम्बे हाई कोर्ट ने कहा, हम एक सेक्युलर देश हैं, और वीडियो वापस लगाने को कहा।',
    delivery: {emotion: 'storytelling', cues: [{word: 'secular', tag: 'serious'}]},
  },
  {
    id: 'loop',
    role: 'loop',
    en: 'One Diwali video... and so much controversy?',
    text: 'Diwali का एक video... और इतना विवाद?',
    say: 'दिवाली का एक वीडियो... और इतना विवाद?',
    delivery: {emotion: 'playful'},
  },
];

export const sources = [
  {
    url: 'https://theprint.in/india/dia-mirza-questions-criticism-over-pollution-free-diwali-campaign-says-its-a-matter-of-public-health/3088360/?amp=',
    note: 'ThePrint (ANI), Nov 2026: Mirza says the video was recorded "at the request of the BMC and in line with Bombay HC directives"; Mumbai BJP chief Ameet Satam objected; BMC "allegedly removed Mirza\'s video", while videos of Madhuri Dixit, Nishigandha Wad and Ajinkya Rahane stayed.',
  },
  {
    url: 'https://www.outlookindia.com/art-entertainment/inside-the-political-firestorm-over-dia-mirzas-clean-diwali-appeal',
    note: 'Outlook India, 4 Nov 2026: BMC uploaded the campaign videos on 1 Nov; clip removed after Satam\'s post; on 3 Nov a Bombay HC bench (Justices Girish Kulkarni, Neela Gokhale) said "We are a secular country" and that restoring the clip would be "ideal"; campaign was pro bono, Mirza "didn\'t charge a fee".',
  },
  {
    url: 'https://www.dynamitenews.com/entertainment/shah-rukh-khans-tu-mil-jaaye-sets-record-with-36-million-youtube-views-in-24-hours',
    note: 'Dynamite News (related headline on the page): "India Is Secular: Bombay HC Slams Politicians, Orders BMC to Restore Dia Mirza\'s Anti-Cracker Diwali Video".',
  },
];

export const lexicon: Record<string, string> = {
  diwali: 'दिवाली',
  video: 'वीडियो',
  dia: 'दिया',
  mirza: 'मिर्ज़ा',
  high: 'हाई',
  court: 'कोर्ट',
  directions: 'डायरेक्शन्स',
  bmc: 'बी एम सी',
  campaign: 'कैंपेन',
  free: 'फ़्री',
  bjp: 'बी जे पी',
  bombay: 'बॉम्बे',
  secular: 'सेक्युलर',
};

const DIA = {src: 'shorts/dia-diwali/stills/dia.jpg', film: 'Dia Mirza', credit: 'Bollywood Hungama / Wikimedia Commons (CC BY 3.0)', aspect: 600 / 904, focus: '50% 25%'};
const EVENT = {src: 'shorts/dia-diwali/stills/dia-event.jpg', film: 'Dia Mirza', credit: 'Bol Bollywood Shorts / Wikimedia Commons (CC BY 3.0)', aspect: 4 / 3, focus: '60% 35%'};

export const plan: FunFactsPlan = {
  kicker: 'Did you know?',
  design: 'v2',
  palette: 'lagoon',
  hook: {
    lines: ['hook'],
    headline: 'Dia Mirza को High\nCourt का साथ क्यों मिला?',
    accent: ['High'],
    still: DIA,
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'पटाखों के शोर पर\nfree video',
      accent: ['free'],
      layout: 'print',
      still: EVENT,
      pop: {word: 'free', text: 'NO FEE'},
    },
    {
      lines: ['f2'],
      headline: 'सिर्फ़ Dia का\nvideo हटा',
      accent: ['सिर्फ़'],
      layout: 'ticket',
      ticket: {word: 'BMC', title: 'BMC CAMPAIGN', figure: 'REMOVED', sub: 'सिर्फ़ एक video'},
      still: DIA,
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: '"हम secular\nदेश हैं"',
    accent: ['secular'],
    still: EVENT,
  },
  loop: {lines: ['loop']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Diwali video पर Dia Mirza को High Court का साथ क्यों? #shorts',
  altTitles: [
    'Dia Mirza का Diwali video BMC ने क्यों हटाया? #shorts',
    'Bombay High Court: "We are a secular country" — Dia Mirza video #shorts',
  ],
  description: `BMC ने Bombay High Court के directions पर पटाखों के शोर के ख़िलाफ़ campaign बनाया, जिसमें Dia Mirza, Madhuri Dixit, Nishigandha Wad और Ajinkya Rahane के videos थे. Dia ने कोई fee नहीं ली. BJP नेताओं के विरोध के बाद BMC ने सिर्फ़ Dia का video हटाया. 3 November 2026 को Bombay High Court ने कहा "We are a secular country" और video वापस लगाने को कहा (ThePrint/ANI, Outlook India, Dynamite News). हम सिर्फ़ reported बातें बता रहे हैं, किसी पक्ष की राय नहीं.

Sources:
BJP criticises, BMC takes down Dia Mirza's pollution-free Diwali appeal, ThePrint/ANI (November 2026) — https://theprint.in/india/dia-mirza-questions-criticism-over-pollution-free-diwali-campaign-says-its-a-matter-of-public-health/3088360/?amp=
Inside the political firestorm over Dia Mirza's clean Diwali appeal, Outlook India (4 November 2026) — https://www.outlookindia.com/art-entertainment/inside-the-political-firestorm-over-dia-mirzas-clean-diwali-appeal

Movie Idiots.

#DiaMirza #Diwali #BombayHighCourt #BMC #Bollywood #HindiShorts #MovieIdiots`,
  tags: [
    'dia mirza', 'dia mirza diwali', 'dia mirza bmc', 'bombay high court', 'diwali video', 'green diwali',
    'firecrackers', 'bmc campaign', 'bollywood news', 'hindi shorts', 'movie idiots',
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

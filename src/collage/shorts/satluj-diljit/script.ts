// "Did you know?" Short, design v2 (lagoon). Hook: why was Diljit Dosanjh's Satluj pulled in India in 2 days?
// Facts: Wikipedia (Satluj, earlier Punjab '95; ZEE5 release 3 July 2026; pulled in India two days later),
// ThePrint (11 Jul 2026: ZEE5 cited "current developments"; government sources cite "security concerns"),
// The News Minute (8 Jul 2026, PTI: security concerns, IT Rules; government has not commented; 127 cuts reported;
// director says uncut), ThePrint (1 Jul 2025: CBFC demanding 127 cuts), Tribune (31 Oct 2026: Delhi concert remarks).
// Sensitive topic: the lines state only what the sources report. No opinion on the people or the dispute.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'satluj-diljit';
export const title = 'Diljit की film India में 2 दिन में क्यों हटी? #shorts';
export const format = 'fun-facts' as const;
// Background bed from public/music (original, music-mania); credited automatically in youtube.txt.
export const topic = 'diljit';
export const music = 'pahadi-winter';
export const honorific = true;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: "Why was Diljit's film pulled in India within 2 days?",
    text: 'Diljit की film India में 2 दिन में क्यों हटी?',
    say: 'दिलजीत की फ़िल्म इंडिया में दो दिन में क्यों हटी?',
    delivery: {emotion: 'curious'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [3, 2],
    en: 'The censor board asked for 127 cuts, yet Satluj came on ZEE5 uncut.',
    text: 'Censor board ने 127 cuts माँगे, फिर भी Satluj ZEE5 पर uncut आई.',
    say: 'सेंसर बोर्ड ने एक सौ सत्ताईस कट्स माँगे, फिर भी सतलुज ज़ी फ़ाइव पर अनकट आई।',
    delivery: {emotion: 'storytelling'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [0, 1, 2],
    en: "But within 2 days ZEE5 pulled it in India, saying only 'current developments'.",
    text: "लेकिन 2 दिन में ZEE5 ने India में हटा दी, बस 'current developments' बोलकर.",
    say: 'लेकिन दो दिन में ज़ी फ़ाइव ने इंडिया में हटा दी, बस करंट डेवलपमेंट्स बोलकर।',
    delivery: {emotion: 'conspiratorial', cues: [{word: 'बस', tag: 'surprised'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [1, 2],
    en: 'Reports say the government had it removed, citing security concerns. The government has not commented officially.',
    text: 'Reports के मुताबिक, security concerns बताकर सरकार ने हटवाई. सरकार ने officially कुछ नहीं कहा.',
    say: 'रिपोर्ट्स के मुताबिक, सिक्योरिटी कंसर्न्स बताकर सरकार ने हटवाई। सरकार ने ऑफ़िशियली कुछ नहीं कहा।',
    delivery: {emotion: 'storytelling', cues: [{word: 'security', tag: 'conspiratorial'}]},
  },
  {
    id: 'loop',
    role: 'loop',
    en: "Diljit's film... why was it pulled?",
    text: 'Diljit की film... क्यों हटी?',
    say: 'दिलजीत की फ़िल्म... क्यों हटी?',
    delivery: {emotion: 'playful'},
  },
];

export const sources = [
  {
    url: 'https://en.wikipedia.org/wiki/Satluj_(film)',
    note: 'Directed by Honey Trehan; Diljit Dosanjh plays activist Jaswant Singh Khalra; earlier titled Punjab 95. "digitally released on ZEE5 on 3 July 2026"; two days later "pulled from ZEE5 India until further notice". Revising committee "demanded more than 120 cuts". No official reason given. Also says it was removed from ZEE5 international on 11 July 2026 (so this Short does not claim it is still available abroad).',
  },
  {
    url: 'https://theprint.in/opinion/newsmaker-of-the-week/diljit-dosanjhs-satluj-punjabs-biggest-controversy/2983591/',
    note: 'ThePrint, 11 Jul 2026. Film "finally appeared on ZEE5 on 3 July"; "Within two days, the film was made unavailable for viewers in India." ZEE5 cited "current developments"; government sources said the Centre sought removal citing "security concerns".',
  },
  {
    url: 'https://www.thenewsminute.com/flix/explained-why-diljit-dosanjhs-satluj-was-removed-from-ott-two-days-after-release',
    note: 'The News Minute, 8 Jul 2026. Released 3 July on ZEE5; missing by the evening of 5 July. ZEE5: unavailable in India "until further notice" due to "current developments". Per PTI, the Union government cited security concerns and IT Rules, 2021 obligations; "The Union government has not publicly commented on the reported direction." CBFC first suggested 21 cuts, list reportedly grew to 127; director Honey Trehan says the ZEE5 version was released "without any cuts or compromises".',
  },
  {
    url: 'https://theprint.in/opinion/127-cuts-for-punjab-95-shows-institutional-paranoia/2675412/',
    note: 'ThePrint, 1 Jul 2025: "The CBFC is demanding 127 cuts to Honey Trehan\'s" Punjab 95.',
  },
  {
    url: 'https://tribuneindia.com/news/entertainment/the-film-you-are-making-fun-of-we-fought-for-it-diljit-dosanjh-addresses-satluj-controversy-at-delhi-concert',
    note: 'The Tribune, updated 31 Oct 2026: at the opening Delhi show of his Aura India Tour 2026 (JLN Stadium), Diljit said "The film you are making fun of on stage, Jaswant Singh Khalra\'s film — we fought for that film for a long time." Satluj premiered on ZEE5 on 3 July and was taken down within two days. Used in the description only.',
  },
];

// Per-short pronunciations for names and titles the shared lexicon does not know.
export const lexicon: Record<string, string> = {
  diljit: 'दिलजीत',
  dosanjh: 'दोसांझ',
  satluj: 'सतलुज',
  zee5: 'ज़ी फ़ाइव',
  india: 'इंडिया',
  censor: 'सेंसर',
  board: 'बोर्ड',
  cuts: 'कट्स',
  uncut: 'अनकट',
  current: 'करंट',
  developments: 'डेवलपमेंट्स',
  reports: 'रिपोर्ट्स',
  security: 'सिक्योरिटी',
  concerns: 'कंसर्न्स',
  officially: 'ऑफ़िशियली',
};

const DILJIT = {src: 'shorts/satluj-diljit/stills/diljit.jpg', film: 'Diljit Dosanjh', year: 2017, credit: 'Laura Lee Dooley / Wikimedia Commons (CC BY 2.0)', aspect: 1280 / 1501, focus: '45% 40%'};
const POSTER = {src: 'shorts/satluj-diljit/stills/poster.jpg', film: 'Satluj', year: 2026, credit: 'RSVP Movies / MacGuffin Pictures', aspect: 1163 / 1745, focus: '70% 30%'};

export const plan: FunFactsPlan = {
  kicker: 'Did you know?',
  design: 'v2',
  palette: 'lagoon',
  hook: {
    lines: ['hook'],
    headline: 'Diljit की film\n2 दिन में हट गई?',
    accent: ['2'],
    still: DILJIT,
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'Censor board ने\n127 cuts माँगे',
      accent: ['127'],
      layout: 'number',
      number: {word: '127', value: 127, label: 'cuts माँगे गए'},
      still: POSTER,
    },
    {
      lines: ['f2'],
      headline: 'ZEE5 India से\n2 दिन में गायब',
      accent: ['गायब'],
      layout: 'print',
      still: POSTER,
      pop: {word: 'बस', text: '"CURRENT DEVELOPMENTS"'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'Reports: security\nconcerns बताए',
    accent: ['security'],
    still: DILJIT,
  },
  loop: {lines: ['loop']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Diljit की film India में 2 दिन में क्यों हटी? #shorts',
  altTitles: [
    'Satluj: 127 cuts की माँग, फिर ZEE5 से 2 दिन में गायब #shorts',
    'Diljit Dosanjh की Satluj India में क्यों नहीं दिख रही? #shorts',
  ],
  description: `Honey Trehan की Satluj (पहले Punjab '95), जिसमें Diljit Dosanjh ने activist Jaswant Singh Khalra का role किया, censor board से 127 cuts की माँग के बाद (ThePrint; The News Minute) 3 July 2026 को ZEE5 पर आई और दो दिन में India में हटा दी गई (Wikipedia; ThePrint). ZEE5 ने सिर्फ़ "current developments" कहा; reports के मुताबिक सरकार ने security concerns बताकर हटवाई, पर सरकार ने officially कुछ नहीं कहा (ThePrint; The News Minute/PTI). हाल ही में अपने Aura India Tour के Delhi concert में Diljit ने इस film पर बात की (The Tribune, 31 Oct 2026).

Sources:
Satluj (film), Wikipedia — https://en.wikipedia.org/wiki/Satluj_(film)
Diljit Dosanjh's Satluj, ThePrint (11 Jul 2026) — https://theprint.in/opinion/newsmaker-of-the-week/diljit-dosanjhs-satluj-punjabs-biggest-controversy/2983591/
Why Satluj was removed from OTT, The News Minute (8 Jul 2026) — https://www.thenewsminute.com/flix/explained-why-diljit-dosanjhs-satluj-was-removed-from-ott-two-days-after-release
127 cuts for Punjab 95, ThePrint (1 Jul 2025) — https://theprint.in/opinion/127-cuts-for-punjab-95-shows-institutional-paranoia/2675412/
Diljit addresses Satluj controversy at Delhi concert, The Tribune (31 Oct 2026) — https://tribuneindia.com/news/entertainment/the-film-you-are-making-fun-of-we-fought-for-it-diljit-dosanjh-addresses-satluj-controversy-at-delhi-concert

The reason for the removal is as reported by the outlets above; it has not been officially confirmed.

Images:
Diljit Dosanjh, IIFA 2017, photo by Laura Lee Dooley, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Diljit_Dosanjh_-_IIFA_2017_Green_Carpet_(35586489253)_(cropped).jpg . CC BY 2.0 (https://creativecommons.org/licenses/by/2.0).
Satluj (2026) poster, RSVP Movies / MacGuffin Pictures, via TMDB — https://www.themoviedb.org/movie/1155818-satluj-punjab-95 . Copyrighted; used as credited commentary on the film.

Movie Idiots.

#Satluj #DiljitDosanjh #Punjab95 #ZEE5 #BollywoodNews #HindiShorts #MovieIdiots`,
  tags: [
    'satluj', 'satluj film', 'punjab 95', 'diljit dosanjh', 'diljit dosanjh satluj', 'satluj zee5',
    'satluj removed', 'honey trehan', 'bollywood news', 'hindi shorts', 'movie idiots',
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

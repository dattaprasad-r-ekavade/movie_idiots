// Mental Facts #20. Dhurandhar + Dhurandhar: The Revenge theatrical re-release. Topic chosen by the owner on 7 Dec 2026
// ("go with dhurandhar re-release news"). Title 1 and take A approved, final approved ("go") on 7 Dec 2026 for
// 9 Dec 2026 19:00 IST.
// Official (Business Today, 5 Dec 2026, embedding Aditya Dhar's X post): "Dhurandhar and Dhurandhar The Revenge returns to
// the big screen on 19th March 2027", announced on 5 Dec 2026, the first anniversary of Dhurandhar (5 Dec 2025).
// 19 March 2027 is the first anniversary of The Revenge (19 Mar 2026, Wikipedia).
// Rumour (myth): an X post said 20 December, both parts merged into one film of about 3 h 40 min. No outlet confirms it.
// Deleted scenes / BTS: Bollywood Hungama SCOOP, unnamed source, "expected": hedge once ("Bollywood Hungama के source के मुताबिक").
// The official post does not say whether the films are merged or shown separately: do not claim either.
// Keep to the release news: no politics from the films' story.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'dhurandhar-rerelease';
export const title = 'Mental Facts #20: Dhurandhar फिर theatres में, पर 20 December को नहीं';
export const format = 'fun-facts' as const;
export const topic = 'dhurandhar';
export const music = 'mass-entry';
export const shape = 'myth' as const;
export const ending = 'echo' as const;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    source: 2,
    en: 'Dhurandhar returns on 20 December, says the buzz.',
    text: 'Dhurandhar 20 December को लौट रही है, ऐसी खबर है.',
    say: 'धुरंधर बीस दिसंबर को लौट रही है, ऐसी खबर है.',
    delivery: {emotion: 'teasing', cues: [{word: '20', tag: 'emphasis'}]},
  },
  {
    id: 'f1',
    role: 'setup',
    source: 2,
    en: 'A post went viral on X: both parts joined into one film, 3 hours 40 minutes long.',
    text: 'X पर एक post वायरल हुआ: दोनों parts जोड़कर, 3 घंटे 40 मिनट की एक film.',
    say: 'एक्स पर एक पोस्ट वायरल हुआ: दोनों पार्ट्स जोड़कर, तीन घंटे चालीस मिनट की एक फ़िल्म.',
    delivery: {emotion: 'conspiratorial', cues: [{word: '40', tag: 'emphasis'}]},
  },
  {
    id: 'f2',
    role: 'tension',
    source: 0,
    en: 'Aditya Dhar gave the real date himself on 5 December, the first film\'s birthday.',
    text: 'Aditya Dhar ने असली date खुद 5 December को बताई, पहली film के birthday पर.',
    say: 'आदित्य धर ने असली डेट खुद पाँच दिसंबर को बताई, पहली फ़िल्म के बर्थडे पर.',
    delivery: {emotion: 'firm', cues: [{word: 'खुद', tag: 'emphasis'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [0, 1, 3],
    en: '19 March 2027, The Revenge\'s birthday. And according to a Bollywood Hungama source, with deleted scenes.',
    text: '19 March 2027, यानी The Revenge का birthday. और Bollywood Hungama के source के मुताबिक, deleted scenes के साथ.',
    say: 'उन्नीस मार्च दो हज़ार सत्ताईस, यानी द रिवेंज का बर्थडे. और बॉलीवुड हंगामा के सोर्स के मुताबिक, डिलीटेड सीन्स के साथ.',
    delivery: {emotion: 'excited', cues: [{word: 'deleted', tag: 'emphasis'}]},
  },
  {
    id: 'take',
    role: 'take',
    approved: true,
    en: 'I think selling an old hit again is cheaper than making a new film.',
    text: 'मुझे लगता है, नई film बनाने से सस्ता है पुरानी hit दोबारा बेचना.',
    delivery: {emotion: 'wry', cues: [{word: 'सस्ता', tag: 'emphasis'}]},
  },
  {
    id: 'loop',
    role: 'loop',
    en: 'So Dhurandhar is coming back, just not on 20 December.',
    text: 'तो Dhurandhar लौट रही है, बस 20 December को नहीं.',
    say: 'तो धुरंधर लौट रही है, बस बीस दिसंबर को नहीं.',
    delivery: {emotion: 'amused', music: 'swell', cues: [{word: 'नहीं', tag: 'emphasis'}]},
  },
];

/** Take options for the owner (none voiced with ElevenLabs until one is approved). */
export const takeOptions = [
  {id: 'A', lens: 'economics (owner view 3)', text: 'मुझे लगता है, नई film बनाने से सस्ता है पुरानी hit दोबारा बेचना.'},
  {id: 'B', lens: 'audience (owner view 2)', text: 'मुझे लगता है, हमारी audience नई film से ज़्यादा, देखी हुई hit के लिए ticket लेगी.'},
  {id: 'C', lens: 'neutral', text: 'मेरे हिसाब से, deleted scenes नहीं हुए, तो ये बस एक महंगा rewatch है.'},
];

export const sources = [
  {
    url: 'https://www.businesstoday.in/trending/entertainment/story/dhurandhar-dhurandhar-the-revenge-to-release-in-theatres-again-heres-when-you-can-watch-the-aditya-dhar-directorial-571433-2026-12-05',
    note: 'Business Today, 5 Dec 2026: Aditya Dhar\'s X post (@AdityaDharFilms, 5 Dec 2026) quoted in full: "Dhurandhar and Dhurandhar The Revenge returns to the big screen on 19th March 2027"; Jio Studios / B62 Studios: "Happy Dhurandhar Day ... re-releasing on 19th March 2027". Does not say merged or separate.',
  },
  {
    url: 'https://www.bollywoodhungama.com/news/bollywood/scoop-dhurandhar-and-dhurandhar-the-revenge-expected-to-re-release-with-never-before-seen-footage-and-exciting-bts-moments/',
    note: 'Bollywood Hungama, 7 Dec 2026 (SCOOP, unnamed source): "expected to feature deleted scenes that couldn\'t make it to the original theatrical cut", plus BTS moments; confirms 19 Mar 2027 as official.',
  },
  {
    url: 'https://x.com/MostlyKohli/status/2128865371570479396',
    note: 'X post (fan account): claims a 20 December re-release, both parts merged into one film of about 3 h 40 min, cut scenes restored. Unconfirmed; used only as the rumour the Short corrects.',
  },
  {
    url: 'https://en.wikipedia.org/wiki/Production_of_Dhurandhar_and_Dhurandhar:_The_Revenge',
    note: 'Wikipedia: release dates 5 December 2025 (Dhurandhar) and 19 March 2026 (The Revenge); combined gross ₹3,203-3,280 crore.',
  },
];

export const lexicon: Record<string, string> = {
  dhurandhar: 'धुरंधर',
  december: 'दिसंबर',
  theatres: 'थिएटर्स',
  post: 'पोस्ट',
  parts: 'पार्ट्स',
  film: 'फ़िल्म',
  aditya: 'आदित्य',
  dhar: 'धर',
  date: 'डेट',
  birthday: 'बर्थडे',
  march: 'मार्च',
  the: 'द',
  revenge: 'रिवेंज',
  bollywood: 'बॉलीवुड',
  hungama: 'हंगामा',
  source: 'सोर्स',
  deleted: 'डिलीटेड',
  scenes: 'सीन्स',
  hit: 'हिट',
  audience: 'ऑडियंस',
  ticket: 'टिकट',
  rewatch: 'री-वॉच',
};

const WALK = {src: 'shorts/dhurandhar-rerelease/stills/dhurandhar-walk.jpg', film: 'Dhurandhar', year: 2025, credit: 'Jio Studios / B62 Studios (via TMDB)', aspect: 1.78, focus: '50% 35%'};
const DPOSTER = {src: 'shorts/dhurandhar-rerelease/stills/dhurandhar-poster.jpg', film: 'Dhurandhar', year: 2025, credit: 'Jio Studios / B62 Studios (via TMDB)', aspect: 0.67, focus: '50% 30%'};
const REVENGE = {src: 'shorts/dhurandhar-rerelease/stills/revenge-street.jpg', film: 'Dhurandhar: The Revenge', year: 2026, credit: 'Jio Studios / B62 Studios (via TMDB)', aspect: 1.78, focus: '50% 35%'};
const RPOSTER = {src: 'shorts/dhurandhar-rerelease/stills/revenge-poster.jpg', film: 'Dhurandhar: The Revenge', year: 2026, credit: 'Jio Studios / B62 Studios (via TMDB)', aspect: 0.67, focus: '50% 30%'};
const DHAR = {src: 'shorts/dhurandhar-rerelease/stills/aditya-dhar.jpg', film: 'Aditya Dhar at IFFI 2019', year: 2019, credit: 'Ministry of Information and Broadcasting (GODL-India)', aspect: 0.8, focus: '50% 30%'};

export const plan: FunFactsPlan = {
  design: 'v2',
  palette: 'newsprint',
  kicker: 'Mental Facts #20',
  hook: {
    lines: ['hook'],
    headline: 'Dhurandhar 20 Dec को\nलौट रही है',
    accent: ['20'],
    still: WALK,
    cuts: [{...REVENGE, word: 'लौट'}],
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'X पर वायरल:\nदोनों parts एक साथ',
      accent: ['वायरल'],
      still: DPOSTER,
      layout: 'ticket',
      ticket: {word: '40', title: 'X पर वायरल · MERGED CUT', figure: '3:40', sub: 'Unconfirmed'},
    },
    {
      lines: ['f2'],
      headline: 'Aditya Dhar ने\nखुद बताया',
      accent: ['खुद'],
      still: DHAR,
      react: {word: 'birthday', expression: 'shock', pose: 'point'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'असली date:\n19 March 2027',
    accent: ['19 March 2027'],
    still: RPOSTER,
    cuts: [{...REVENGE, word: 'deleted'}],
  },
  take: {
    lines: ['take'],
    headline: 'पुरानी hit,\nसस्ता सौदा',
    accent: ['सस्ता'],
    still: DPOSTER,
  },
  loop: {lines: ['loop'], headline: '20 December को नहीं', accent: ['नहीं']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Mental Facts #20: Dhurandhar फिर theatres में, पर 20 December को नहीं',
  altTitles: [
    'Mental Facts #20: Dhurandhar की re-release date क्या है?',
    'Mental Facts #20: Dhurandhar लौट रही है, असली date ये है',
  ],
  description: `Mental Facts from Movie Idiots #20. X पर एक post वायरल हुआ कि Dhurandhar 20 December को फिर release होगी, दोनों parts जोड़कर करीब 3 घंटे 40 मिनट की एक film. Aditya Dhar ने 5 December 2026 को, Dhurandhar की पहली anniversary पर, X पर बताया कि Dhurandhar और Dhurandhar: The Revenge 19 March 2027 को बड़े पर्दे पर लौटेंगी, जो The Revenge की पहली anniversary है. Official post में ये नहीं लिखा कि दोनों films जोड़कर दिखाई जाएँगी या अलग. Bollywood Hungama के एक source के मुताबिक re-release में deleted scenes और BTS moments हो सकते हैं; ये अभी confirm नहीं है.\n\nSources:\nBusiness Today, 5 Dec 2026 — https://www.businesstoday.in/trending/entertainment/story/dhurandhar-dhurandhar-the-revenge-to-release-in-theatres-again-heres-when-you-can-watch-the-aditya-dhar-directorial-571433-2026-12-05\nBollywood Hungama, 7 Dec 2026 — https://www.bollywoodhungama.com/news/bollywood/scoop-dhurandhar-and-dhurandhar-the-revenge-expected-to-re-release-with-never-before-seen-footage-and-exciting-bts-moments/\n\nImages: Jio Studios / B62 Studios (via TMDB), used for commentary. Aditya Dhar photo: Ministry of Information and Broadcasting, GODL-India (Wikimedia Commons).\n\nMovie Idiots.\n\n#MentalFacts #Dhurandhar #DhurandharTheRevenge #AdityaDhar #ReRelease #HindiShorts #MovieIdiots`,
  tags: ['mental facts', 'dhurandhar', 'dhurandhar re-release', 'dhurandhar the revenge', 'dhurandhar re release date', 'aditya dhar', 'ranveer singh', 'bollywood re-release', 'hindi shorts', 'movie idiots'],
  settings: {category: 'Film & Animation', language: 'Hindi', madeForKids: false, visibility: 'Private', alteredContent: 'No (stylised edit of credited images)', audience: 'Not made for kids'},
};

// "Did you know?" Short, design v2 (lagoon). Hook: why did Janhvi Kapoor call her own film wrong?
// Facts: Koffee with Karan 9 (episode with Varun Dhawan, late Oct 2026). The Statesman, ETV Bharat and
// The Hollywood Reporter India report her remarks on Peddi (2026, Ram Charan, dir. Buchi Babu Sana);
// THR India and India News Network report the "bound script" remark and the backlash.
// The 6-minute re-edit is covered by peddi-scenes, not here. No claims about chat screenshots.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'janhvi-peddi';
export const title = 'Janhvi ने अपनी ही film को गलत क्यों कहा? #shorts';
export const format = 'fun-facts' as const;
// Background bed from public/music (original, music-mania); credited automatically in youtube.txt.
export const topic = 'peddi';
export const music = 'spring-dream';
export const honorific = true;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: 'Why did Janhvi call her own film wrong?',
    text: 'Janhvi ने अपनी ही film को गलत क्यों कहा?',
    say: 'जाह्नवी ने अपनी ही फ़िल्म को गलत क्यों कहा?',
    delivery: {emotion: 'curious'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [0, 1, 2],
    en: 'On Koffee with Karan 9, she was asked questions about Peddi, her film with Ram Charan.',
    text: 'Koffee with Karan 9 पर उनसे Ram Charan वाली Peddi पर सवाल पूछे गए.',
    say: 'कॉफ़ी विद करण नाइन पर उनसे राम चरण वाली पेद्दी पर सवाल पूछे गए।',
    delivery: {emotion: 'storytelling'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [2, 3],
    en: 'But her remark that the South rarely has bound scripts made people angry.',
    text: 'लेकिन South में bound script कम होती है, इस बात पर लोग भड़क गए.',
    say: 'लेकिन साउथ में बाउंड स्क्रिप्ट कम होती है, इस बात पर लोग भड़क गए।',
    delivery: {emotion: 'conspiratorial', cues: [{word: 'भड़क', tag: 'surprised'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [0, 1, 2],
    en: 'Because, in her words, Peddi had extreme objectification, and she should have spoken up back then.',
    text: 'क्योंकि उनके मुताबिक Peddi में extreme objectification हुआ, और उन्हें तभी आवाज़ उठानी चाहिए थी.',
    say: 'क्योंकि उनके मुताबिक पेद्दी में एक्सट्रीम ऑब्जेक्टिफ़िकेशन हुआ, और उन्हें तभी आवाज़ उठानी चाहिए थी।',
    delivery: {emotion: 'storytelling', cues: [{word: 'तभी', tag: 'surprised'}]},
  },
  {
    id: 'loop',
    role: 'loop',
    en: 'Her own film, wrong?',
    text: 'अपनी ही film गलत?',
    say: 'अपनी ही फ़िल्म गलत?',
    delivery: {emotion: 'playful'},
  },
];

export const sources = [
  {
    url: 'https://www.thestatesman.com/entertainment/bollywood/koffee-with-karan-janhvi-kapoor-says-films-like-peddi-hurt-her-gender-everything-she-said-about-the-backlash-1503656432.html',
    note: 'The Statesman, 29 Oct 2026. Latest episode of Koffee with Karan 9; Peddi directed by Buchi Babu Sana, Janhvi opposite Ram Charan, released June 4. Quote: "Could I have done more? Could I have been more vigilant? One hundred per cent, yes. Was it problematic? Was it extreme objectification? ... Yes." Says she "wished she had spoken up on set".',
  },
  {
    url: 'https://www.etvbharat.com/en/entertainment/what-is-peddi-controversy-janhvi-kapoor-reflects-on-objectification-says-she-should-have-spoken-up-enn26102902466',
    note: 'ETV Bharat, 29 Oct 2026. Headline: "Janhvi Kapoor reflects on objectification, says she should have spoken up." Same quote ("Was it extreme objectification? ... Yes."). Co-guest Varun Dhawan on Koffee With Karan 9; co-star Ram Charan; director Buchi Babu Sana.',
  },
  {
    url: 'https://hollywoodreporterindia.com/amp/story/features/insight/janhvi-kapoor-addresses-peddi-depiction-as-extreme-objectification-i-shouldve-taken-advantage-of-my-privilege-and-done-more',
    note: 'The Hollywood Reporter India, updated 29 Oct 2026. Koffee With Karan Season 9 with Varun Dhawan. Quotes: "Was it problematic, was it extreme objectification?"; "I should have taken advantage of my privilege"; "In the south, very rarely there is a bound script."',
  },
  {
    url: 'https://www.indianewsnetwork.com/en/janhvi-kapoor-criticised-comments-south-indian-cinema-20261030',
    note: 'India News Network, 30 Oct 2026. Kapoor criticised for her remark that scripts in the South are rarely bound; commentators said Tamil, Telugu, Kannada and Malayalam cinema each have distinct identities; social media users accused her of shifting blame.',
  },
];

// Per-short pronunciations for names and titles the shared lexicon does not know.
export const lexicon: Record<string, string> = {
  janhvi: 'जाह्नवी',
  kapoor: 'कपूर',
  peddi: 'पेद्दी',
  koffee: 'कॉफ़ी',
  with: 'विद',
  karan: 'करण',
  ram: 'राम',
  charan: 'चरण',
  south: 'साउथ',
  bound: 'बाउंड',
  script: 'स्क्रिप्ट',
  extreme: 'एक्सट्रीम',
  objectification: 'ऑब्जेक्टिफ़िकेशन',
};

const JANHVI = {src: 'shorts/janhvi-peddi/stills/janhvi.jpg', film: 'Janhvi Kapoor', credit: 'Gabriel Hutchinson / Wikimedia Commons (CC BY-SA 4.0)', aspect: 1280 / 1792, focus: '50% 22%'};
const POSTER = {src: 'shorts/janhvi-peddi/stills/poster.jpg', film: 'Peddi', year: 2026, credit: 'Peddi (2026) official poster, via TMDB', aspect: 2000 / 3000, focus: '50% 30%'};

export const plan: FunFactsPlan = {
  kicker: 'Did you know?',
  design: 'v2',
  palette: 'lagoon',
  hook: {
    lines: ['hook'],
    headline: 'Janhvi ने अपनी film\nको गलत कहा?',
    accent: ['गलत'],
    still: JANHVI,
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'Koffee with Karan\nपर Peddi का सवाल',
      accent: ['Peddi'],
      layout: 'ticket',
      ticket: {word: 'Peddi', title: 'KOFFEE WITH KARAN', figure: 'S9', sub: 'with Varun Dhawan'},
      still: JANHVI,
    },
    {
      lines: ['f2'],
      headline: '"Bound script" पर\nलोग भड़के',
      accent: ['भड़के'],
      layout: 'print',
      still: POSTER,
      pop: {word: 'भड़क', text: 'BACKLASH'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'उन्हें तभी आवाज़\nउठानी चाहिए थी',
    accent: ['आवाज़'],
    still: JANHVI,
  },
  loop: {lines: ['loop']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Janhvi ने अपनी ही film को गलत क्यों कहा? #shorts',
  altTitles: [
    'Janhvi Kapoor: Peddi में extreme objectification था #shorts',
    'Koffee with Karan 9 पर Janhvi ने Peddi पर क्या कहा? #shorts',
  ],
  description: `Koffee with Karan 9 (Varun Dhawan के साथ वाला episode) पर Janhvi Kapoor ने Ram Charan के साथ अपनी film Peddi (2026, director Buchi Babu Sana) के बारे में खुलकर बात की. उनके मुताबिक film में extreme objectification था, और उन्हें ज़्यादा vigilant रहना और आवाज़ उठानी चाहिए थी (The Statesman; ETV Bharat; The Hollywood Reporter India). South में bound script कम होने वाली उनकी बात पर कई लोगों ने आपत्ति जताई (The Hollywood Reporter India; India News Network).

Sources:
Janhvi Kapoor says films like Peddi hurt her gender, The Statesman (29 Oct 2026) — https://www.thestatesman.com/entertainment/bollywood/koffee-with-karan-janhvi-kapoor-says-films-like-peddi-hurt-her-gender-everything-she-said-about-the-backlash-1503656432.html
What is Peddi controversy, ETV Bharat (29 Oct 2026) — https://www.etvbharat.com/en/entertainment/what-is-peddi-controversy-janhvi-kapoor-reflects-on-objectification-says-she-should-have-spoken-up-enn26102902466
Janhvi Kapoor addresses Peddi depiction, The Hollywood Reporter India (29 Oct 2026) — https://hollywoodreporterindia.com/amp/story/features/insight/janhvi-kapoor-addresses-peddi-depiction-as-extreme-objectification-i-shouldve-taken-advantage-of-my-privilege-and-done-more
Janhvi Kapoor criticised for comments on South Indian cinema, India News Network (30 Oct 2026) — https://www.indianewsnetwork.com/en/janhvi-kapoor-criticised-comments-south-indian-cinema-20261030

Images:
Janhvi Kapoor at TIFF 2025, photo by Gabriel Hutchinson, Wikimedia Commons (https://commons.wikimedia.org/wiki/File:Janhvi_Kapoor_at_TIFF_2025_01.jpg). CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0).
Peddi (2026) official poster, via TMDB (https://www.themoviedb.org/movie/1057265). Copyrighted; used as credited commentary on the film.

Movie Idiots.

#JanhviKapoor #Peddi #KoffeeWithKaran #RamCharan #BollywoodNews #MovieIdiots`,
  tags: [
    'janhvi kapoor', 'peddi', 'koffee with karan', 'koffee with karan 9', 'janhvi kapoor peddi',
    'ram charan', 'buchi babu sana', 'varun dhawan', 'bollywood news', 'movie idiots',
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

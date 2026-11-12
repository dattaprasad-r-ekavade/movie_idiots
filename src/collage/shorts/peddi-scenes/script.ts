// "Did you know?" Short, design v2 (newsprint). Hook: why were 6 minutes of new scenes added to Peddi?
// The re-edit happened in June 2026 (film released 4 June). The news hook is Janhvi Kapoor's
// Koffee With Karan 9 comments (Gulte, 28 Oct 2026); the janhvi-peddi Short covers those, so one line only.
// Facts: Business Today (9 Jun), Outlook India (12 Jun), Odisha TV, Pinkvilla, THR India (18 Jun), Wikipedia.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'peddi-scenes';
export const title = 'Peddi में 6 minute नए scenes क्यों जोड़े गए? #shorts';
export const format = 'fun-facts' as const;
// Background bed from public/music (original, music-mania); credited automatically in youtube.txt.
export const topic = 'peddi';
export const music = 'city-lights';
export const honorific = true;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: 'Why were 6 minutes of new scenes added to Peddi?',
    text: 'Peddi में 6 minute नए scenes क्यों जोड़े गए?',
    say: 'पेद्दी में छह मिनट नए सीन्स क्यों जोड़े गए?',
    delivery: {emotion: 'curious'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [5],
    en: 'Janhvi recently spoke about Ram Charan’s Peddi on Koffee With Karan.',
    text: 'Ram Charan की Peddi पर Janhvi ने हाल ही में Koffee With Karan में बात की है.',
    say: 'राम चरण की पेद्दी पर जाह्नवी ने हाल ही में कॉफ़ी विद करण में बात की है।',
    delivery: {emotion: 'storytelling'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [2, 1],
    en: 'But back in June, the director had admitted a few shots were misleading.',
    text: 'पर June में ही director ने माना था, कुछ shots misleading थे.',
    say: 'पर जून में ही डायरेक्टर ने माना था, कुछ शॉट्स मिसलीडिंग थे।',
    delivery: {emotion: 'conspiratorial', cues: [{word: 'misleading', tag: 'surprised'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [0, 2, 3, 4],
    en: 'After the backlash, those scenes were cut, and 5 minutes 56 seconds of new scenes were added.',
    text: 'Backlash के बाद वो scenes हटे, और 5 minute 56 second नए scenes जोड़े गए.',
    say: 'बैकलैश के बाद वो सीन्स हटे, और पाँच मिनट छप्पन सेकंड नए सीन्स जोड़े गए।',
    delivery: {emotion: 'storytelling', cues: [{word: 'हटे,', tag: 'surprised'}]},
  },
  {
    id: 'loop',
    role: 'loop',
    en: '6 minutes of new scenes... why?',
    text: '6 minute नए scenes... क्यों?',
    say: 'छह मिनट नए सीन्स... क्यों?',
    delivery: {emotion: 'playful'},
  },
];

export const sources = [
  {
    url: 'https://odishatv.in/entertainment/peddi-ram-charans-film-gets-6-minutes-of-new-footage-as-controversial-janhvi-kapoor-scenes-are-removed-12051182',
    note: 'Odisha TV, 18 Jun 2026: makers are "removing scenes that drew criticism for objectifying Janhvi\'s character"; official handles announced "5 mins 56 seconds of new scenes will be added from tomorrow in theatres." Director Buchi Babu Sana: "We have already edited it."',
  },
  {
    url: 'https://www.outlookindia.com/art-entertainment/south-cinema/peddi-ram-charan-janhvi-kapoors-film-undergoes-re-editing-after-severe-backlash-report',
    note: 'Outlook India, 12 Jun 2026 (citing Variety India): "The scenes objectifying Janhvi\'s character are removed"; director admitted "a few shots turned misleading" and took "corrective measures to remove them." Character: Achiyyamma.',
  },
  {
    url: 'https://www.businesstoday.in/trending/entertainment/story/few-scenes-featuring-janhvi-kapoor-were-peddi-director-to-remove-controversial-scenes-535811-2026-06-09',
    note: 'Business Today, 9 Jun 2026: "certain scenes and camera shots that drew negative reactions have been removed"; Buchi Babu Sana said "a few shots turned misleading". Film already released and running.',
  },
  {
    url: 'https://www.pinkvilla.com/entertainment/south/peddi-ram-charan-starrer-makers-confirm-additional-5-minutes-and-56-seconds-footage-added-to-film-say-experience-gets-better-1403795',
    note: 'Pinkvilla, 18 Jun 2026: makers confirmed "an extra 5 minutes and 56 seconds of footage" in an official social media post; criticism "directed at the portrayal of Janhvi Kapoor\'s character."',
  },
  {
    url: 'https://www.hollywoodreporterindia.com/amp/story/features/insight/peddi-nearly-six-minutes-of-new-footage-added-to-ram-charan-janhvi-kapoor-film',
    note: 'The Hollywood Reporter India, 18 Jun 2026: Peddi "returns to theatres with 5 minutes 56 seconds of new footage" (producer Vriddhi Cinemas on X); director said it was "never our intention to objectify" and "we have decided to make changes to the concerned portions."',
  },
  {
    url: 'https://www.gulte.com/movienews/438641/janhvi-kapoors-first-public-reaction-to-peddi-controversy',
    note: 'Gulte, 28 Oct 2026: Janhvi Kapoor spoke about the Peddi controversy on Koffee With Karan ("It was a violating experience in a way.").',
  },
  {
    url: 'https://en.wikipedia.org/wiki/Peddi',
    note: 'Wikipedia: released 4 June 2026; written and directed by Buchi Babu Sana; Janhvi Kapoor plays Achiyamma; film "drew widespread criticism over the perceived objectification" of her character; portions "would be modified or removed."',
  },
];

// Per-short pronunciations for names and titles the shared lexicon does not know.
export const lexicon: Record<string, string> = {
  peddi: 'पेद्दी',
  ram: 'राम',
  charan: 'चरण',
  janhvi: 'जाह्नवी',
  koffee: 'कॉफ़ी',
  with: 'विद',
  karan: 'करण',
  june: 'जून',
  director: 'डायरेक्टर',
  shots: 'शॉट्स',
  misleading: 'मिसलीडिंग',
  backlash: 'बैकलैश',
  scenes: 'सीन्स',
  minute: 'मिनट',
  second: 'सेकंड',
};

const POSTER = {src: 'shorts/peddi-scenes/stills/poster.jpg', film: 'Peddi', year: 2026, credit: 'Peddi poster, Vriddhi Cinemas (via TMDB)', aspect: 2000 / 3000, focus: '50% 30%'};
const RAM = {src: 'shorts/peddi-scenes/stills/ramcharan.jpg', film: 'Ram Charan', credit: 'Bollywood Hungama / Wikimedia Commons (CC BY 3.0)', aspect: 930 / 1152, focus: '50% 30%'};

export const plan: FunFactsPlan = {
  kicker: 'Did you know?',
  design: 'v2',
  palette: 'newsprint',
  hook: {
    lines: ['hook'],
    headline: '6 minute नए scenes\nक्यों जोड़े गए?',
    accent: ['6'],
    still: POSTER,
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'Janhvi ने फिर\nबात छेड़ी',
      accent: ['फिर'],
      layout: 'print',
      still: RAM,
    },
    {
      lines: ['f2'],
      headline: 'Director ने\nग़लती मानी',
      accent: ['मानी'],
      layout: 'ticket',
      ticket: {word: 'June', title: 'PEDDI', figure: 'RE-EDIT', sub: 'June 2026'},
      still: POSTER,
      pop: {word: 'misleading', text: 'MISLEADING'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'Scenes हटे,\n5:56 नए जुड़े',
    accent: ['5:56'],
    still: POSTER,
  },
  loop: {lines: ['loop']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Peddi में 6 minute नए scenes क्यों जोड़े गए? #shorts',
  altTitles: [
    'Peddi re-edit: Janhvi के scenes हटे, 5:56 नए जुड़े #shorts',
    'Ram Charan की Peddi theatres में क्यों बदली गई? #shorts',
  ],
  description: `Ram Charan और Janhvi Kapoor की Peddi (4 June 2026 release, director Buchi Babu Sana) पर Janhvi के किरदार Achiyamma के portrayal को लेकर backlash हुआ. June में director ने माना कि कुछ shots misleading थे, और वो scenes हटाए गए (Business Today, Outlook India, Odisha TV). फिर makers ने theatres में 5 minute 56 second नए scenes जोड़े (Pinkvilla, The Hollywood Reporter India). 28 October को Janhvi ने Koffee With Karan पर इस controversy पर बात की (Gulte).

Sources:
Peddi director to remove controversial scenes, Business Today (9 June 2026) — https://www.businesstoday.in/trending/entertainment/story/few-scenes-featuring-janhvi-kapoor-were-peddi-director-to-remove-controversial-scenes-535811-2026-06-09
Peddi undergoes re-editing after severe backlash, Outlook India (12 June 2026) — https://www.outlookindia.com/art-entertainment/south-cinema/peddi-ram-charan-janhvi-kapoors-film-undergoes-re-editing-after-severe-backlash-report
Peddi gets 6 minutes of new footage, Odisha TV (18 June 2026) — https://odishatv.in/entertainment/peddi-ram-charans-film-gets-6-minutes-of-new-footage-as-controversial-janhvi-kapoor-scenes-are-removed-12051182
Makers confirm additional 5 minutes and 56 seconds footage, Pinkvilla (18 June 2026) — https://www.pinkvilla.com/entertainment/south/peddi-ram-charan-starrer-makers-confirm-additional-5-minutes-and-56-seconds-footage-added-to-film-say-experience-gets-better-1403795
Peddi: nearly six minutes of new footage added, The Hollywood Reporter India (18 June 2026) — https://www.hollywoodreporterindia.com/amp/story/features/insight/peddi-nearly-six-minutes-of-new-footage-added-to-ram-charan-janhvi-kapoor-film
Janhvi Kapoor's first public reaction to Peddi controversy, Gulte (28 October 2026) — https://www.gulte.com/movienews/438641/janhvi-kapoors-first-public-reaction-to-peddi-controversy
Peddi, Wikipedia — https://en.wikipedia.org/wiki/Peddi

Images:
Peddi poster, Vriddhi Cinemas, via TMDB (https://www.themoviedb.org/movie/1057265). Copyrighted; used as credited commentary on the film.
Ram Charan, photo by Bollywood Hungama, Wikimedia Commons (https://commons.wikimedia.org/wiki/File:Ram_Charan_2024_(cropped).jpg). CC BY 3.0 (https://creativecommons.org/licenses/by/3.0).

Movie Idiots.

#Peddi #RamCharan #JanhviKapoor #BuchiBabuSana #TeluguCinema #HindiShorts #MovieIdiots`,
  tags: [
    'peddi', 'peddi movie', 'ram charan', 'janhvi kapoor', 'peddi new scenes', 'peddi re edit',
    'peddi controversy', 'buchi babu sana', 'achiyamma', 'koffee with karan', 'telugu cinema', 'hindi shorts', 'movie idiots',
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

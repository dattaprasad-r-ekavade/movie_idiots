// Mental Facts #19. Avengers: Doomsday (India release Thu 17 Dec 2026) and a possible ₹100 crore gross opening day,
// the first for a Hollywood film in India. Topic and title approved by the owner on 7 Dec 2026.
// All figures are India GROSS from Sacnilk (do not mix with net): day-1 advance ₹53.27 cr gross, 10.53 lakh tickets,
// data as of 7 Dec 23:50 IST (refreshed 8 Dec 01:40); records table (opening day gross): Spider-Man: Brand New Day ₹72.50 cr (2026),
// Endgame ₹65.00 cr (2019); day-1 advance on 19 Nov (the morning after bookings opened): ₹16.50 cr gross.
// The ₹100 crore is Sacnilk's framing ("comes into sight", "early projections indicating a 100+ crore start"),
// not a named forecast: say it as a projection. Pinkvilla's ₹95-105 cr net was not confirmed on any page: not used.
// LOCK BEFORE VOICING: refresh the day-1 advance from Sacnilk's First Day Advance Booking Report on the morning of
// the final; round down ("52 करोड़ से ज़्यादा").
// Take A approved by the owner on 7 Dec 2026; final approved ("go") for 8 Dec 2026 19:00 IST.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'doomsday-100cr';
export const title = 'Mental Facts #19: Avengers Doomsday पहले दिन ₹100 करोड़?';
export const format = 'fun-facts' as const;
export const topic = 'doomsday';
export const music = 'city-lights';
export const shape = 'versus' as const;
export const ending = 'twist' as const;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    source: 0,
    en: "Doomsday versus Spider-Man: India's opening record is in danger.",
    text: 'Doomsday बनाम Spider-Man: India का opening record खतरे में है.',
    delivery: {emotion: 'intrigued', cues: [{word: 'Spider-Man', tag: 'emphasis'}]},
  },
  {
    id: 'f1',
    role: 'setup',
    source: 1,
    en: 'Nine days before release, 53 crore of opening-day tickets are already sold.',
    text: 'Release से नौ दिन पहले ही, पहले दिन के 53 करोड़ के tickets बिक चुके हैं.',
    say: 'रिलीज़ से नौ दिन पहले ही, पहले दिन के तिरपन करोड़ के टिकट्स बिक चुके हैं.',
    delivery: {emotion: 'impressed', cues: [{word: '53', tag: 'emphasis'}]},
  },
  {
    id: 'f2',
    role: 'tension',
    source: 0,
    en: "The Hollywood opening record belongs to Brand New Day: 72 and a half crore. Even Endgame stopped at 65.",
    text: 'Hollywood का opening record Brand New Day का है: साढ़े 72 करोड़. Endgame भी 65 पर रुक गई थी.',
    say: 'हॉलीवुड का ओपनिंग रिकॉर्ड ब्रैंड न्यू डे का है: साढ़े बहत्तर करोड़. एंडगेम भी पैंसठ पर रुक गई थी.',
    delivery: {emotion: 'matter-of-fact', cues: [{word: 'Endgame', tag: 'pause'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [0, 2],
    en: 'Sacnilk now says 100 crore is in sight. No Hollywood film has ever opened that big in India.',
    text: 'Sacnilk कहता है, अब 100 करोड़ नज़र में है. India में कोई Hollywood film इतनी बड़ी नहीं खुली.',
    say: 'सैकनिल्क कहता है, अब सौ करोड़ नज़र में है. इंडिया में कोई हॉलीवुड फ़िल्म इतनी बड़ी नहीं खुली.',
    delivery: {emotion: 'awed', cues: [{word: '100', tag: 'emphasis'}]},
  },
  {
    id: 'take',
    role: 'take',
    approved: true,
    en: 'I think this record is being built by expensive tickets, not just by fans.',
    text: 'मुझे लगता है, ये record सिर्फ़ fans नहीं, महंगे tickets बना रहे हैं.',
    delivery: {emotion: 'wry', cues: [{word: 'महंगे', tag: 'emphasis'}]},
  },
  {
    id: 'loop',
    role: 'loop',
    source: 0,
    en: 'And the morning after bookings opened, that day-one number was only 16 and a half crore.',
    text: 'और booking खुलने के अगली सुबह, यही आंकड़ा सिर्फ़ साढ़े 16 करोड़ था.',
    say: 'और बुकिंग खुलने के अगली सुबह, यही आंकड़ा सिर्फ़ साढ़े सोलह करोड़ था.',
    delivery: {emotion: 'knowing', music: 'swell', cues: [{word: 'सिर्फ़', tag: 'emphasis'}]},
  },
];

/** Take options for the owner (none voiced with ElevenLabs until one is approved). */
export const takeOptions = [
  {id: 'A', lens: 'economics', text: 'मुझे लगता है, ये record सिर्फ़ fans नहीं, महंगे tickets बना रहे हैं.', note: 'Koimoi (2 Dec) put the average ticket at ₹628; could be added to the description.'},
  {id: 'B', lens: 'tracking underrates Marvel (owner, 28 Nov)', text: 'मुझे लगता है, 100 करोड़ होगा. Marvel को हमेशा कम आंका जाता है.'},
  {id: 'C', lens: 'neutral', text: 'मेरे हिसाब से record टूटेगा, पर 100 करोड़ अभी दूर है.'},
];

export const sources = [
  {
    url: 'https://www.sacnilk.com/news/avengers-doomsday-set-for-biggest-opening-day-in-india-for-hollywood-as-100-crore-gross-comes-into-sight',
    note: 'Sacnilk, 19 Nov 2026: release Thu 17 Dec; day 1 advance 16.50 cr gross (2.25 lakh+ tickets, 1,762 shows, early-morning data); "a potential ... 100 crore gross opening"; India opening-day gross records: Spider-Man: Brand New Day ₹72.50 cr (2026), Avengers: Endgame ₹65.00 cr (2019).',
  },
  {
    url: 'https://www.sacnilk.com/quicknews/Avengers_Doomsday_2026_First_Day_Advance_Booking_Report',
    note: 'Sacnilk, updated 8 Dec 2026 00:20 IST (data 23:50, 7 Dec): day 1 (Thu 17 Dec) ₹53.27 cr gross [₹47.95 cr without block seats]; 10.53 lakh tickets; 11,157 shows; four days ₹126.39 cr gross.',
  },
  {
    url: 'https://www.sacnilk.com/news/avengers-doomsday-weekend-pre-sales-cross-75-crore-gross-in-india-with-17-days-still-to-go',
    note: 'Sacnilk, 30 Nov 2026: four-day pre-sales past 75 crore gross; "early projections indicating a 100+ crore start".',
  },
  {
    url: 'https://www.theweek.in/news/entertainment/2026/11/21/avengers-doomsday-advance-bookings-india.amp.html',
    note: 'The Week, 21 Nov 2026 (Sacnilk data): "the existing Indian opening-day record of ₹72.50 crore held by Spider-Man: Brand New Day"; "speculation that it could cross ₹100 crore on its first day".',
  },
  {
    url: 'https://www.koimoi.com/box-office/avengers-doomsday-india-box-office-day-1-advance-booking-registers-2nd-biggest-hollywood-opening-in-2026-1-in-every-10-shows-sold-out/',
    note: 'Koimoi, 2 Dec 2026: average ticket price Rs 628 (for take A only; its net/gross figures are not used).',
  },
];

export const lexicon: Record<string, string> = {
  doomsday: 'डूम्सडे',
  spider: 'स्पाइडर',
  man: 'मैन',
  india: 'इंडिया',
  record: 'रिकॉर्ड',
  release: 'रिलीज़',
  tickets: 'टिकट्स',
  hollywood: 'हॉलीवुड',
  opening: 'ओपनिंग',
  brand: 'ब्रैंड',
  new: 'न्यू',
  day: 'डे',
  endgame: 'एंडगेम',
  sacnilk: 'सैकनिल्क',
  film: 'फ़िल्म',
  fans: 'फ़ैन्स',
  booking: 'बुकिंग',
};

const DOOM = {src: 'shorts/doomsday-100cr/stills/doom.jpg', film: 'Avengers: Doomsday', year: 2026, credit: 'Marvel Studios / Disney (via TMDB)', aspect: 1.78, focus: '50% 45%'};
const DPOSTER = {src: 'shorts/doomsday-100cr/stills/doomsday-poster.jpg', film: 'Avengers: Doomsday', year: 2026, credit: 'Marvel Studios / Disney (via TMDB)', aspect: 0.67, focus: '50% 30%'};
const FF = {src: 'shorts/doomsday-100cr/stills/fantastic-four.jpg', film: 'Avengers: Doomsday', year: 2026, credit: 'Marvel Studios / Disney (via TMDB)', aspect: 1.78, focus: '50% 40%'};
const BND = {src: 'shorts/doomsday-100cr/stills/bnd-poster.jpg', film: 'Spider-Man: Brand New Day', year: 2026, credit: 'Sony Pictures / Marvel Studios (via TMDB)', aspect: 0.67, focus: '50% 30%'};
const ENDGAME = {src: 'shorts/doomsday-100cr/stills/endgame.jpg', film: 'Avengers: Endgame', year: 2019, credit: 'Marvel Studios / Disney (via TMDB)', aspect: 1.78, focus: '45% 35%'};

export const plan: FunFactsPlan = {
  design: 'v2',
  palette: 'marquee',
  kicker: 'Mental Facts #19',
  hook: {
    lines: ['hook'],
    headline: 'Spider-Man का record\nखतरे में है',
    accent: ['Spider-Man'],
    still: DOOM,
    cuts: [{...BND, word: 'Spider-Man'}],
  },
  facts: [
    {
      lines: ['f1'],
      headline: '9 दिन पहले ही\n₹53 करोड़',
      accent: ['₹53'],
      still: FF,
      layout: 'number',
      number: {word: '53', value: 53, prefix: '₹', suffix: ' करोड़', label: 'Day 1 advance · India gross · Sacnilk'},
    },
    {
      lines: ['f2'],
      headline: 'Brand New Day ₹72.5\nEndgame ₹65',
      accent: ['₹72.5'],
      still: BND,
      cuts: [{...ENDGAME, word: 'Endgame'}],
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: '₹100 करोड़\nनज़र में है',
    accent: ['₹100'],
    still: DPOSTER,
  },
  take: {
    lines: ['take'],
    headline: 'Record कौन\nबना रहा है?',
    accent: ['कौन'],
    still: DOOM,
  },
  loop: {lines: ['loop'], headline: '19 Nov: ₹16.5 करोड़', accent: ['₹16.5']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Mental Facts #19: Avengers Doomsday पहले दिन ₹100 करोड़?',
  altTitles: [
    'Mental Facts #19: Doomsday तोड़ेगी Spider-Man का India record?',
    'Mental Facts #19: Doomsday के 9 दिन पहले ₹53 करोड़ के tickets',
  ],
  description: `Mental Facts from Movie Idiots #19. Avengers: Doomsday India में 17 December को release हो रही है. Sacnilk के मुताबिक 7 December की रात तक पहले दिन की advance booking ₹53.27 करोड़ gross (10.5 लाख से ज़्यादा tickets) पहुँच गई, जबकि booking खुलने के अगले दिन ये ₹16.50 करोड़ थी. India में Hollywood का opening day record Spider-Man: Brand New Day का है (₹72.50 करोड़ gross), Endgame ₹65 करोड़ पर था. Sacnilk के मुताबिक ₹100 करोड़ gross की opening अब नज़र में है. ये सारे आंकड़े trade tracker के estimates हैं और release तक बदलेंगे.\n\nSources:\nSacnilk, 19 Nov 2026 — https://www.sacnilk.com/news/avengers-doomsday-set-for-biggest-opening-day-in-india-for-hollywood-as-100-crore-gross-comes-into-sight\nSacnilk, 8 Dec 2026 — https://www.sacnilk.com/quicknews/Avengers_Doomsday_2026_First_Day_Advance_Booking_Report\nSacnilk, 30 Nov 2026 — https://www.sacnilk.com/news/avengers-doomsday-weekend-pre-sales-cross-75-crore-gross-in-india-with-17-days-still-to-go\nThe Week, 21 Nov 2026 — https://www.theweek.in/news/entertainment/2026/11/21/avengers-doomsday-advance-bookings-india.amp.html\n\nImages: Marvel Studios / Disney, Sony Pictures (via TMDB). Used for commentary.\n\nMovie Idiots.\n\n#MentalFacts #AvengersDoomsday #BoxOffice #Marvel #MCU #HindiShorts #MovieIdiots`,
  tags: ['mental facts', 'avengers doomsday', 'doomsday box office india', 'doomsday advance booking', 'doomsday opening day', 'spider-man brand new day', 'avengers endgame', 'marvel box office india', 'sacnilk', 'mcu', 'hindi shorts', 'movie idiots'],
  settings: {category: 'Film & Animation', language: 'Hindi', madeForKids: false, visibility: 'Private', alteredContent: 'No (stylised edit of credited images)', audience: 'Not made for kids'},
};

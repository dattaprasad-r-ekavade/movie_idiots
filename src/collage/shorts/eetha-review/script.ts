// Mental Facts #18 (review + projection Short). Eetha (dir. Laxman Utekar, Shraddha Kapoor, released 4 Dec 2026).
// Owner brief (6 Dec 2026): "eetha review and revenue projections", publish 7 Dec 19:00 IST.
// Facts: Sacnilk day 1/day 2 and the Eetha vs Maatrubhumi table (6 Dec); The Week (lowest opening in nine years);
// Free Press Journal (3 stars, budget "reportedly" 120-140 crore); Pinkvilla/Sacnilk (PVR Inox ₹90 crore advance deal).
// No named trade analyst has a lifetime forecast: the "projection" is arithmetic against the ₹90 crore deal, said as such.
// LOCKED 7 Dec 2026: Sacnilk final weekend 28.90 crore net (6.15 + 9.75 + 13.00); payoff says "करीब 29 करोड़";
// 90 / 28.9 = 3.1, so "तीन गुना से ज़्यादा" holds.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'eetha-review';
export const title = 'Mental Facts #18: Shraddha की Eetha ने Salman को पीछे छोड़ा';
export const format = 'fun-facts' as const;
export const topic = 'shraddha';
export const music = 'golden-hour';
export const honorific = true;
export const shape = 'statement' as const;
export const ending = 'ask' as const;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    source: 0,
    en: "Shraddha's Eetha has left Salman behind.",
    text: 'Shraddha की Eetha ने Salman को पीछे छोड़ा.',
    delivery: {emotion: 'impressed', cues: [{word: 'पीछे', tag: 'emphasis'}]},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [1, 2],
    en: 'Day one made only 6.15 crore, her lowest opening in nine years. Then Saturday jumped almost 60 percent.',
    text: 'पहले दिन सिर्फ़ 6.15 करोड़ आए, नौ साल की सबसे कम opening. फिर Saturday करीब 60% उछला.',
    say: 'पहले दिन सिर्फ़ सवा छह करोड़ आए, नौ साल की सबसे कम ओपनिंग. फिर सैटरडे करीब साठ परसेंट उछला.',
    delivery: {emotion: 'brisk', cues: [{word: 'फिर', tag: 'pause'}]},
  },
  {
    id: 'f2',
    role: 'tension',
    source: 3,
    en: 'Reviews are mixed: Free Press Journal gave three stars and questioned the dialogue.',
    text: 'Reviews mixed रहे: Free Press Journal ने तीन star दिए, dialogues पर सवाल उठाए.',
    delivery: {emotion: 'measured'},
  },
  {
    id: 'f3',
    role: 'tension',
    source: [3, 4],
    en: 'The budget is reportedly 120 to 140 crore, and PVR Inox paid 90 crore in advance.',
    text: 'Budget reportedly 120 से 140 करोड़ है, और PVR Inox ने 90 करोड़ advance दिए.',
    say: 'बजट रिपोर्टेडली एक सौ बीस से एक सौ चालीस करोड़ है, और पी वी आर आइनॉक्स ने नब्बे करोड़ एडवांस दिए.',
    delivery: {emotion: 'concerned', cues: [{word: '90', tag: 'emphasis'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [0, 5],
    en: 'The first weekend made about 29 crore. Just to reach the PVR deal, it needs over three times that.',
    text: 'पहले weekend में करीब 29 करोड़ आए. PVR deal तक पहुँचने के लिए भी तीन गुना से ज़्यादा चाहिए.',
    say: 'पहले वीकेंड में करीब उनतीस करोड़ आए. पी वी आर डील तक पहुँचने के लिए भी तीन गुना से ज़्यादा चाहिए.',
    delivery: {emotion: 'grave', cues: [{word: 'तीन', tag: 'emphasis'}]},
  },
  {
    id: 'take',
    role: 'take',
    approved: true,
    en: 'Beating Salman is a win, but on a 140 crore budget even this win is small.',
    text: 'Salman से आगे निकलना जीत है, पर 140 करोड़ के budget पर ये जीत छोटी है.',
    say: 'सलमान से आगे निकलना जीत है, पर एक सौ चालीस करोड़ के बजट पर ये जीत छोटी है.',
    delivery: {emotion: 'wry', cues: [{word: 'छोटी', tag: 'emphasis'}]},
  },
  {
    id: 'loop',
    role: 'loop',
    en: 'Our idiots: Eetha, hit or flop?',
    text: 'हमारे idiots, Eetha: hit या flop?',
    delivery: {emotion: 'teasing', music: 'swell'},
  },
];

// Owner picked take C on 6 Dec 2026.
// Take options for the owner (lens 3, the economics of movies; lens 2, the audience). Only one goes in the script.
export const takeOptions = [
  'A (lens 3): मुझे लगता है, असली problem 90 करोड़ का advance है. Film अच्छी चले, तब भी numbers बुरे दिखेंगे.',
  'B (lens 2): मुझे लगता है, हमारी audience अच्छी film को देर से पहचानती है. Saturday का jump वही है.',
  'C (lens 3): Salman से आगे निकलना जीत है, पर 140 करोड़ के budget पर ये जीत छोटी है.',
];

export const sources = [
  {
    url: 'https://www.sacnilk.com/news/eetha-vs-maatrubhumi-box-office-shraddha-kapoor-starrer-beats-salman-khans-war-drama-with-massive-jump-on-day-2',
    note: 'Sacnilk, 6 Dec 2026 10:49 AM IST: Eetha day 1 6.15, day 2 9.75, two days 15.90 crore India net (18.95 gross, worldwide 22.30); Maatrubhumi 6.75 + 7.00 = 13.75 crore net. "impressive jump of nearly 60%".',
  },
  {
    url: 'https://www.sacnilk.com/quicknews/Eetha_2026_Box_Office_Collection_Day_1',
    note: 'Sacnilk, 4 Dec 2026 10:10 PM IST: day 1 India net 6.15 crore, 8,727 shows, 16% occupancy (night 22.62%), worldwide gross 8.60 crore.',
  },
  {
    url: 'https://www.theweek.in/news/entertainment/2026/12/05/shraddha-kapoor-eetha-box-office-day-1.html',
    note: 'The Week, 5 Dec 2026: "Eetha marks her lowest opening-day collection in nine years, since Haseena Parkar in 2017." Stree 2 day 1: 51.80 crore excluding previews.',
  },
  {
    url: 'https://www.freepressjournal.in/entertainment/eetha-box-office-collection-day-1-shraddha-kapoors-big-budget-musical-biopic-takes-modest-start-collects-615-crore',
    note: 'Free Press Journal, 5 Dec 2026: "reportedly made on a budget of Rs 120-140 crore"; "The Free Press Journal reviewer gave 3 stars to Eetha"; Ajay-Atul music a highlight, dialogue delivery criticised; audience reaction mixed.',
  },
  {
    url: 'https://www.pinkvilla.com/entertainment/box-office/exclusive-shraddha-kapoors-eetha-fetches-whopping-rs-90-crore-from-pvr-inox-for-all-india-distribution-1406222',
    note: 'Pinkvilla exclusive, Nov 2026: "PVR Inox has bagged the domestic distribution rights of Eetha for a whopping amount of Rs. 90 crore", "on an advance basis". Sacnilk, 2 Nov 2026, citing Pinkvilla: https://www.sacnilk.com/news/shraddha-kapoors-eetha-reportedly-bags-90-crore-theatrical-deal-among-biggest-for-female-led-films',
  },
  {
    url: 'https://www.flickonclick.com/eetha-box-office-collection-day-3/',
    note: 'Flickonclick, 6 Dec 2026 (live): day 3 4.38 crore so far, three days 20.28 crore net; its own estimate: first weekend "around Rs 25 crore to Rs 27 crore net". Maatrubhumi three days 15.88. Locked 7 Dec with the Sacnilk final (next source).',
  },
  {
    url: 'https://www.sacnilk.com/quicknews/Eetha_2026_Box_Office_Collection_Day_3',
    note: 'Sacnilk, 7 Dec 2026 (final): day 3 (Sun 6 Dec) 13.00 crore net, up 33.3% from 9.75; India net total 28.90 crore; worldwide gross 39.90 crore. Payoff "करीब 29 करोड़"; 90 / 28.9 = 3.1.',
  },
];

export const lexicon: Record<string, string> = {
  shraddha: 'श्रद्धा',
  eetha: 'ईठा',
  salman: 'सलमान',
  maatrubhumi: 'मातृभूमि',
  opening: 'ओपनिंग',
  saturday: 'सैटरडे',
  reviews: 'रिव्यूज़',
  mixed: 'मिक्स्ड',
  free: 'फ़्री',
  press: 'प्रेस',
  journal: 'जर्नल',
  star: 'स्टार',
  music: 'म्यूज़िक',
  dialogues: 'डायलॉग्स',
  bill: 'बिल',
  budget: 'बजट',
  reportedly: 'रिपोर्टेडली',
  pvr: 'पी वी आर',
  inox: 'आइनॉक्स',
  advance: 'एडवांस',
  weekend: 'वीकेंड',
  deal: 'डील',
  problem: 'प्रॉब्लम',
  film: 'फ़िल्म',
  numbers: 'नंबर्स',
  idiots: 'इडियट्स',
  hit: 'हिट',
  flop: 'फ़्लॉप',
};

const DANCE = {src: 'shorts/eetha-review/stills/dance.jpg', film: 'Eetha', year: 2026, credit: 'Maddock Films (via Free Press Journal)', aspect: 1.78, focus: '50% 30%'};
const CROWD = {src: 'shorts/eetha-review/stills/crowd.jpg', film: 'Eetha', year: 2026, credit: 'Maddock Films (via The Week)', aspect: 1.78, focus: '78% 25%'};
const PALACE = {src: 'shorts/eetha-review/stills/palace.jpg', film: 'Eetha', year: 2026, credit: 'Maddock Films (via Free Press Journal)', aspect: 1.78, focus: '30% 30%'};
const STILL = {src: 'shorts/eetha-review/stills/still.webp', film: 'Eetha', year: 2026, credit: 'Maddock Films (via Pinkvilla)', aspect: 1.78, focus: '50% 30%'};
const WAR = {src: 'shorts/eetha-review/stills/war.jpg', film: 'Maatrubhumi', year: 2026, credit: 'Salman Khan Films (via Bollywood Hungama)', aspect: 3, focus: '50% 30%'};

export const plan: FunFactsPlan = {
  design: 'v2',
  palette: 'velvet',
  kicker: 'Mental Facts #18',
  hook: {
    lines: ['hook'],
    headline: 'Eetha ने Salman\nको पीछे छोड़ा',
    accent: ['Salman'],
    still: DANCE,
    cuts: [{...WAR, word: 'Salman'}],
  },
  facts: [
    {
      lines: ['f1'],
      headline: '₹6.15 से\n₹9.75 करोड़',
      accent: ['₹9.75'],
      layout: 'versus',
      versus: {top: {...PALACE}, bottom: {...CROWD, word: 'Saturday'}, middle: 'Day 1 → Day 2'},
    },
    {
      lines: ['f2'],
      headline: 'Reviews: 3★\nDialogues पर सवाल',
      accent: ['3★'],
      still: STILL,
      react: {word: 'dialogues', expression: 'shock', pose: 'point'},
    },
    {
      lines: ['f3'],
      headline: 'Advance: ₹90 करोड़',
      accent: ['₹90'],
      still: PALACE,
      layout: 'ticket',
      ticket: {word: '90', title: 'PVR INOX · ADVANCE', figure: '₹90 CR', sub: 'Pinkvilla (reported)'},
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'Weekend का\n3 गुना चाहिए',
    accent: ['3'],
    still: CROWD,
  },
  take: {
    lines: ['take'],
    headline: 'जीत है,\nपर छोटी',
    accent: ['छोटी'],
    still: DANCE,
  },
  loop: {lines: ['loop'], headline: 'Hit या flop?', accent: ['flop']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Mental Facts #18: Shraddha की Eetha ने Salman को पीछे छोड़ा',
  altTitles: [
    'Mental Facts #18: Eetha ने Maatrubhumi को हराया, फिर भी मुश्किल में?',
    'Mental Facts #18: Eetha review: ₹90 करोड़ का advance कैसे निकलेगा?',
    'Mental Facts #18: Eetha, hit या flop?',
  ],
  description: `Mental Facts from Movie Idiots #18. Shraddha Kapoor की Eetha (director Laxman Utekar) 4 December को release हुई. Sacnilk के मुताबिक पहले दिन India net 6.15 करोड़ (The Week: Shraddha की नौ साल में सबसे कम opening), फिर Saturday को 9.75 करोड़. दो दिन में Eetha 15.90 करोड़, Salman Khan की Maatrubhumi 13.75 करोड़. Free Press Journal ने 3 star दिए; music की तारीफ़, dialogue delivery पर सवाल. Budget reportedly 120-140 करोड़ (Free Press Journal), और Pinkvilla के मुताबिक PVR Inox ने all-India distribution के लिए 90 करोड़ advance दिए. पहला weekend 28.90 करोड़ net (Sunday 13 करोड़, Sacnilk), Maatrubhumi से आगे. ये सारे आंकड़े trade trackers के estimates हैं.\n\nSources:\nSacnilk, 6 Dec 2026 — https://www.sacnilk.com/news/eetha-vs-maatrubhumi-box-office-shraddha-kapoor-starrer-beats-salman-khans-war-drama-with-massive-jump-on-day-2\nSacnilk, 4 Dec 2026 — https://www.sacnilk.com/quicknews/Eetha_2026_Box_Office_Collection_Day_1\nThe Week, 5 Dec 2026 — https://www.theweek.in/news/entertainment/2026/12/05/shraddha-kapoor-eetha-box-office-day-1.html\nFree Press Journal, 5 Dec 2026 — https://www.freepressjournal.in/entertainment/eetha-box-office-collection-day-1-shraddha-kapoors-big-budget-musical-biopic-takes-modest-start-collects-615-crore\nPinkvilla — https://www.pinkvilla.com/entertainment/box-office/exclusive-shraddha-kapoors-eetha-fetches-whopping-rs-90-crore-from-pvr-inox-for-all-india-distribution-1406222\n\nPhotos: Eetha stills: Maddock Films (via Free Press Journal, The Week, Pinkvilla); Maatrubhumi: Salman Khan Films. Used for commentary.\n\nMovie Idiots.\n\n#MentalFacts #ShraddhaKapoor #Eetha #Bollywood #HindiShorts #MovieIdiots`,
  tags: ['mental facts', 'shraddha kapoor', 'eetha', 'eetha review', 'eetha box office', 'eetha box office collection', 'eetha vs maatrubhumi', 'laxman utekar', 'bollywood news', 'hindi shorts', 'movie idiots'],
  settings: {category: 'Film & Animation', language: 'Hindi', madeForKids: false, visibility: 'Private', alteredContent: 'No (stylised edit of credited images)', audience: 'Not made for kids'},
};

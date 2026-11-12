// "Did you know?" Short, design v2, shape `story`. Mythri reportedly bought the Telugu states theatrical rights of
// Rajamouli's Varanasi (release 7 April 2027) for ₹290-300 crore, a record, about five months before release.
// Facts: Sacnilk (10 Nov 2026, citing TrackTollywood, unconfirmed), 123Telugu (11 Nov 2026). Both figures hedged.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'varanasi-rights';
export const title = 'Rajamouli की Varanasi अभी आई भी नहीं, और ₹300 करोड़ में बिक गई #shorts';
export const format = 'fun-facts' as const;
export const topic = 'rajamouli';
export const music = 'neon-bhairav';
export const honorific = true;
// One buyer, one decision: each line causes the next.
export const shape = 'story' as const;
export const ending = 'echo' as const;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: 'Varanasi is not even out, and it sold for ₹300 crore.',
    text: 'Varanasi अभी आई भी नहीं, और ₹300 करोड़ में बिक गई.',
    say: 'वाराणसी अभी आई भी नहीं, और तीन सौ करोड़ में बिक गई।',
    delivery: {emotion: 'awed'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [0, 1],
    en: 'Mythri wanted the Andhra and Telangana rights of Rajamouli and Mahesh Babu’s film.',
    text: 'Mythri को Rajamouli और Mahesh Babu की इस film के Andhra-Telangana rights चाहिए थे.',
    say: 'मैत्री को राजामौली और महेश बाबू की इस फ़िल्म के आंध्रा-तेलंगाना राइट्स चाहिए थे।',
    delivery: {emotion: 'storytelling'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: 0,
    en: 'But Dil Raju and Naga Vamsi were in the race too.',
    text: 'पर Dil Raju और Naga Vamsi भी race में थे.',
    say: 'पर दिल राजू और नागा वम्सी भी रेस में थे।',
    delivery: {emotion: 'tense'},
  },
  {
    id: 'f3',
    role: 'tension',
    source: [0, 1],
    en: 'So Mythri reportedly paid ₹290 to ₹300 crore. A bigger record than RRR.',
    text: 'तो Mythri ने reportedly ₹290 से ₹300 करोड़ लगा दिए. RRR से भी बड़ा record.',
    say: 'तो मैत्री ने रिपोर्टेडली दो सौ नब्बे से तीन सौ करोड़ लगा दिए। आर आर आर से भी बड़ा रिकॉर्ड।',
    delivery: {emotion: 'excited', cues: [{word: 'RRR', tag: 'emphasis'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: 0,
    en: 'Now, to break even, it needs about ₹500 crore from these two states alone.',
    text: 'अब पैसा वापस लाने के लिए, सिर्फ़ इन दो states से करीब ₹500 करोड़ चाहिए.',
    say: 'अब पैसा वापस लाने के लिए, सिर्फ़ इन दो स्टेट्स से क़रीब पाँच सौ करोड़ चाहिए।',
    delivery: {emotion: 'serious'},
  },
  {
    id: 'take',
    role: 'take',
    approved: true,
    en: 'For me, a bet like this only makes sense on Rajamouli’s name.',
    text: 'मेरे हिसाब से ऐसा दाँव सिर्फ़ Rajamouli के नाम पर बनता है.',
    say: 'मेरे हिसाब से ऐसा दाँव सिर्फ़ राजामौली के नाम पर बनता है।',
    delivery: {emotion: 'warm'},
  },
  {
    id: 'loop',
    role: 'loop',
    en: '₹300 crore... and the film is not even out.',
    text: '₹300 करोड़... और film अभी आई भी नहीं.',
    say: 'तीन सौ करोड़... और फ़िल्म अभी आई भी नहीं।',
    delivery: {emotion: 'deadpan'},
  },
];

export const sources = [
  {
    url: 'https://www.sacnilk.com/news/mahesh-babus-varanasi-sets-all-time-telugu-states-theatrical-rights-record-at-290-crore',
    note: 'Sacnilk, 10 Nov 2026, "According to a report by TrackTollywood": Mythri Movie Makers acquires Andhra Pradesh and Telangana theatrical distribution rights "for a record 290 crore"; "is reportedly setting a new benchmark"; "an official confirmation from the parties involved is still awaited." Competition: Dil Raju, Naga Vamsi and Mythri; "Earlier trade discussions had reportedly seen offers exceeding 275 crore." "surpassing the benchmark of Rajamouli\'s previous blockbuster, RRR, by a big margin." Break-even "approximately 500 crore gross from Andhra Pradesh and Telangana alone." Release April 7, 2027.',
  },
  {
    url: 'https://www.123telugu.com/mnews/massive-trade-milestone-ss-rajamoulis-varanasi-locks-rs-300-cr-telugu-theatrical-deal-hk.html',
    note: '123Telugu, 11 Nov 2026: "Mythri Movie Distributors LLP has acquired the Telugu theatrical rights for a whopping Rs. 300 crore." Netflix digital rights "reportedly" (no price). Release April 7, 2027.',
  },
];

export const lexicon: Record<string, string> = {
  rajamouli: 'राजामौली',
  varanasi: 'वाराणसी',
  mythri: 'मैत्री',
  andhra: 'आंध्रा',
  telangana: 'तेलंगाना',
  theatre: 'थिएटर',
  rights: 'राइट्स',
  mahesh: 'महेश',
  babu: 'बाबू',
  dil: 'दिल',
  raju: 'राजू',
  naga: 'नागा',
  vamsi: 'वम्सी',
  race: 'रेस',
  offers: 'ऑफ़र्स',
  reportedly: 'रिपोर्टेडली',
  rrr: 'आर आर आर',
  record: 'रिकॉर्ड',
  states: 'स्टेट्स',
  director: 'डायरेक्टर',
};

const POSTER = {src: 'shorts/varanasi-rights/stills/poster.jpg', film: 'Varanasi', year: 2027, credit: 'Sri Durga Arts / Showing Business', aspect: 1365 / 2048, focus: '50% 30%'};
const RAJAMOULI = {src: 'shorts/varanasi-rights/stills/rajamouli.jpg', film: 'S. S. Rajamouli', year: 2022, credit: 'Bollywood Hungama / Wikimedia Commons (CC BY 3.0)', aspect: 585 / 878, focus: '50% 20%'};
const MAHESH = {src: 'shorts/varanasi-rights/stills/mahesh.jpg', film: 'Mahesh Babu', year: 2017, credit: 'princemahesh.com / Wikimedia Commons (CC BY-SA 4.0)', aspect: 675 / 901, focus: '50% 20%'};

export const plan: FunFactsPlan = {
  design: 'v2',
  palette: 'velvet',
  hook: {lines: ['hook'], headline: 'Varanasi बिक गई\n₹300 करोड़ में', accent: ['₹300'], still: POSTER, pop: {word: 'बिक', text: 'SOLD'}},
  facts: [
    {lines: ['f1'], headline: 'Mythri को चाहिए\nAndhra + Telangana', accent: ['Mythri'], still: MAHESH},
    {
      lines: ['f2'],
      headline: 'Race में\nतीन buyers',
      accent: ['तीन'],
      layout: 'ticket',
      ticket: {word: 'race', title: 'VARANASI', figure: '3 buyers', sub: 'Mythri · Dil Raju · Naga Vamsi'},
      still: POSTER,
    },
    {
      lines: ['f3'],
      headline: 'RRR का record\nभी पीछे',
      accent: ['RRR'],
      layout: 'number',
      number: {word: '₹290', value: 300, prefix: '₹', suffix: ' करोड़', label: 'Telugu theatre rights (reported)'},
      still: RAJAMOULI,
    },
  ],
  payoff: {lines: ['payoff'], headline: 'वापसी के लिए\n₹500 करोड़ चाहिए', accent: ['₹500'], still: POSTER, react: {word: '₹500', expression: 'shock'}},
  take: {lines: ['take'], headline: 'ये दाँव सिर्फ़\nRajamouli पर', accent: ['Rajamouli']},
  loop: {lines: ['loop']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Rajamouli की Varanasi अभी आई भी नहीं, और ₹300 करोड़ में बिक गई #shorts',
  altTitles: [
    'Varanasi के Telugu rights reportedly ₹300 करोड़ में: RRR का record पीछे #shorts',
    'Mahesh Babu की Varanasi: वापसी के लिए दो states से ₹500 करोड़ चाहिए #shorts',
  ],
  description: `S. S. Rajamouli की Varanasi (Mahesh Babu; release 7 April 2027). Sacnilk के मुताबिक (TrackTollywood report, अभी official confirmation नहीं) Mythri Movie Makers ने Andhra Pradesh और Telangana के theatrical rights ₹290 करोड़ में लिए, जो RRR का record पार करता है. 123Telugu ने ₹300 करोड़ बताया. Race में Dil Raju और Naga Vamsi भी थे, और पहले के offers reportedly ₹275 करोड़ पार कर चुके थे. Sacnilk के मुताबिक break-even के लिए इन दो states से करीब ₹500 करोड़ gross चाहिए.

Sources:
Mahesh Babu's Varanasi sets all-time Telugu states theatrical rights record at 290 crore, Sacnilk (10 November 2026) — https://www.sacnilk.com/news/mahesh-babus-varanasi-sets-all-time-telugu-states-theatrical-rights-record-at-290-crore
Massive trade milestone: SS Rajamouli's Varanasi locks Rs. 300 Cr Telugu theatrical deal, 123Telugu (11 November 2026) — https://www.123telugu.com/mnews/massive-trade-milestone-ss-rajamoulis-varanasi-locks-rs-300-cr-telugu-theatrical-deal-hk.html

Movie Idiots.

#Varanasi #Rajamouli #MaheshBabu #Mythri #Tollywood #HindiShorts #MovieIdiots`,
  tags: ['varanasi', 'varanasi movie', 'rajamouli', 'ss rajamouli', 'mahesh babu', 'varanasi rights', 'mythri movie makers', 'varanasi pre release business', 'rrr record', 'telugu box office', 'hindi shorts', 'movie idiots'],
  settings: {
    category: 'Film & Animation',
    language: 'Hindi',
    madeForKids: false,
    visibility: 'Private',
    alteredContent: 'No (stylised original animation, not realistic)',
    audience: 'Not made for kids',
  },
};

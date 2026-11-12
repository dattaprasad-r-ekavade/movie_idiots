// "Did you know?" Short, design v2. Hook: will Nagarjuna's 100th film clash with SRK's King?
// King100 releases 24 Dec 2026, the same day as King and Mohanlal's Athimanoharam (THR India).
// Tabu returns opposite Nagarjuna after 28 years; her caption "इस बार तो जंग होगी" (Navbharat Live, 3 Nov 2026).
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'king100-clash';
export const title = 'SRK की King से टकराएगी Nagarjuna की 100वीं film? #shorts';
export const format = 'fun-facts' as const;
export const topic = 'srk';
export const music = 'mass-entry';
export const honorific = true;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: 'Will Nagarjuna’s 100th film clash with SRK’s King?',
    text: 'SRK की King से टकराएगी Nagarjuna की 100वीं film?',
    say: 'एस आर के की किंग से टकराएगी नागार्जुन की सौवीं फ़िल्म?',
    delivery: {emotion: 'curious'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [0],
    en: 'Nagarjuna’s 100th film is called King100, and it comes on 24 December.',
    text: 'Nagarjuna की 100वीं film का नाम है King100, और ये 24 December को आएगी.',
    say: 'नागार्जुन की सौवीं फ़िल्म का नाम है किंग हंड्रेड, और ये चौबीस दिसंबर को आएगी।',
    delivery: {emotion: 'storytelling'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [0, 1],
    en: 'But SRK’s King also releases that same day, and so does Mohanlal’s Athimanoharam.',
    text: 'पर उसी दिन SRK की King भी release हो रही है, और Mohanlal की Athimanoharam भी.',
    say: 'पर उसी दिन एस आर के की किंग भी रिलीज़ हो रही है, और मोहनलाल की अथिमनोहरम भी।',
    delivery: {emotion: 'conspiratorial', cues: [{word: 'Mohanlal', tag: 'surprised'}]},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [0, 1],
    en: 'And in King100, Tabu returns with Nagarjuna after 28 years. Tabu wrote: this time, there will be war.',
    text: 'और King100 में Tabu, Nagarjuna के साथ 28 साल बाद लौट रही हैं. Tabu ने लिखा, इस बार तो जंग होगी.',
    say: 'और किंग हंड्रेड में तब्बू, नागार्जुन के साथ अट्ठाईस साल बाद लौट रही हैं। तब्बू ने लिखा, इस बार तो जंग होगी।',
    delivery: {emotion: 'storytelling', cues: [{word: 'जंग', tag: 'excited'}]},
  },
  {
    id: 'loop',
    role: 'loop',
    en: 'King versus King100... who wins?',
    text: 'King बनाम King100... कौन जीतेगा?',
    say: 'किंग बनाम किंग हंड्रेड... कौन जीतेगा?',
    delivery: {emotion: 'playful'},
  },
];

export const sources = [
  {
    url: 'https://www.hollywoodreporterindia.com/features/insight/nagarjunas-100th-film-king100-announced-set-to-clash-with-srks-king',
    note: 'The Hollywood Reporter India, Aug 2026: Nagarjuna\'s 100th film "Officially titled King100", release "December 24, 2026 — a release date clash with Shah Rukh Khan\'s long-awaited King"; Mohanlal\'s Athimanoharam "releasing on the same date"; directed by R.A. Karthik, Annapurna Studios; Tabu joined the cast; the duo "last shared screen space in the 1998 film Aavida Maa Aavide".',
  },
  {
    url: 'https://navbharatlive.com/entertainment/tabu-king-100-first-look-nagarjuna-reunion-55th-birthday-suj05',
    note: 'Navbharat Live, 3 Nov 2026: Tabu and Nagarjuna together on screen after about 28 years; Tabu\'s caption: "काफी समय बाद फिर से किंग के साथ... और इस बार तो जंग होगी"; King100 releases 24 Dec, the same day as SRK\'s King.',
  },
];

export const lexicon: Record<string, string> = {
  srk: 'एस आर के',
  king: 'किंग',
  nagarjuna: 'नागार्जुन',
  film: 'फ़िल्म',
  king100: 'किंग हंड्रेड',
  december: 'दिसंबर',
  release: 'रिलीज़',
  mohanlal: 'मोहनलाल',
  athimanoharam: 'अथिमनोहरम',
  tabu: 'तब्बू',
};

const DUO = {src: 'shorts/king100-clash/stills/tabu-nagarjuna.jpg', film: 'King100', year: 2026, credit: 'Annapurna Studios (via Navbharat Live)', aspect: 4 / 3, focus: '50% 30%'};
const GLIMPSE = {src: 'shorts/king100-clash/stills/glimpse.jpg', film: 'King100', year: 2026, credit: 'Annapurna Studios, first glimpse (via The Hollywood Reporter India)', aspect: 1, focus: '45% 40%'};
const KING = {src: 'shorts/king100-clash/stills/king.jpg', film: 'King', year: 2026, credit: 'Red Chillies Entertainment / Marflix (via Sacnilk)', aspect: 1, focus: '50% 35%'};

export const plan: FunFactsPlan = {
  kicker: 'Did you know?',
  design: 'v2',
  palette: 'marquee',
  hook: {
    lines: ['hook'],
    headline: 'King से टकराने आई\n100वीं film?',
    accent: ['100वीं'],
    still: DUO,
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'King100:\n24 December',
      accent: ['24'],
      layout: 'ticket',
      ticket: {word: 'December', title: 'KING100', figure: '24 DEC', sub: 'Nagarjuna की 100वीं film'},
      still: GLIMPSE,
    },
    {
      lines: ['f2'],
      headline: 'एक दिन,\nतीन बड़ी films',
      accent: ['तीन'],
      layout: 'versus',
      versus: {
        top: {...KING, word: 'King'},
        bottom: {...GLIMPSE, word: 'Mohanlal'},
        middle: 'KING vs KING100',
      },
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'Tabu: "इस बार\nतो जंग होगी"',
    accent: ['जंग'],
    still: DUO,
  },
  loop: {lines: ['loop']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'SRK की King से टकराएगी Nagarjuna की 100वीं film? #shorts',
  altTitles: [
    'King vs King100: 24 December को बड़ा clash? #shorts',
    'Tabu 28 साल बाद Nagarjuna के साथ, King से टक्कर? #shorts',
  ],
  description: `Nagarjuna की 100वीं film King100 (director R.A. Karthik, Annapurna Studios) 24 December 2026 को release होगी. उसी दिन Shah Rukh Khan की King और Mohanlal की Athimanoharam भी आ रही हैं (The Hollywood Reporter India). King100 में Tabu, Nagarjuna के साथ करीब 28 साल बाद दिखेंगी, और उन्होंने लिखा "इस बार तो जंग होगी" (Navbharat Live).

Sources:
Nagarjuna's 100th film King100 set to clash with SRK's King, The Hollywood Reporter India (August 2026) — https://www.hollywoodreporterindia.com/features/insight/nagarjunas-100th-film-king100-announced-set-to-clash-with-srks-king
Tabu King 100 first look, Navbharat Live (3 November 2026) — https://navbharatlive.com/entertainment/tabu-king-100-first-look-nagarjuna-reunion-55th-birthday-suj05

Movie Idiots.

#King100 #Nagarjuna #Tabu #King #ShahRukhKhan #HindiShorts #MovieIdiots`,
  tags: [
    'king100', 'nagarjuna', 'nagarjuna 100th film', 'tabu', 'king vs king100', 'shah rukh khan king',
    'king release date', 'athimanoharam', 'mohanlal', 'telugu cinema', 'hindi shorts', 'movie idiots',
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

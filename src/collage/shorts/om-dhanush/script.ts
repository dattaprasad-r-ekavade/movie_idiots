// "Did you know?" Short, design v2. Hook: was Dhanush's OM sold for ₹30 crore despite his flops?
// Tamil Nadu rights reportedly ₹30 cr (Sacnilk citing Valai Pechu: single trade source); Idli Kadai ~₹13 cr, Kuberaa ~₹9 cr TN share.
// Cast and release (Mammootty, Sai Pallavi, 20 Nov): Onmanorama, Sacnilk.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'om-dhanush';
export const title = 'Flop के बाद भी Dhanush की film ₹30 करोड़ में बिकी? #shorts';
export const format = 'fun-facts' as const;
export const topic = 'dhanush';
export const music = 'neon-bhairav';
export const honorific = true;

export const lines: ScriptLine[] = [
  {
    id: 'hook',
    role: 'hook',
    en: 'Was Dhanush’s film sold for ₹30 crore even after flops?',
    text: 'Flop के बाद भी Dhanush की film ₹30 करोड़ में बिकी?',
    say: 'फ़्लॉप के बाद भी धनुष की फ़िल्म तीस करोड़ में बिकी?',
    delivery: {emotion: 'curious'},
  },
  {
    id: 'f1',
    role: 'setup',
    source: [0, 1],
    en: 'Dhanush’s new film OM also has Mammootty and Sai Pallavi, from Amaran director Rajkumar Periasamy.',
    text: 'Dhanush की नई film OM में Mammootty और Sai Pallavi भी हैं, director हैं Amaran वाले Rajkumar Periasamy.',
    say: 'धनुष की नई फ़िल्म ओम में मम्मूटी और साई पल्लवी भी हैं, डायरेक्टर हैं अमरन वाले राजकुमार पेरियासामी।',
    delivery: {emotion: 'storytelling'},
  },
  {
    id: 'f2',
    role: 'tension',
    source: [0],
    en: 'But in Tamil Nadu, Idli Kadai’s share was about ₹13 crore, and Kuberaa’s about ₹9 crore.',
    text: 'पर Tamil Nadu में Idli Kadai का share करीब ₹13 करोड़ था, और Kuberaa का करीब ₹9 करोड़.',
    say: 'पर तमिलनाडु में इडली कडाई का शेयर क़रीब तेरह करोड़ था, और कुबेरा का क़रीब नौ करोड़।',
    delivery: {emotion: 'conspiratorial'},
  },
  {
    id: 'payoff',
    role: 'payoff',
    source: [0],
    en: 'Still, OM’s Tamil Nadu rights reportedly sold for ₹30 crore, on trust in the Amaran director.',
    text: 'फिर भी OM के Tamil Nadu rights reportedly ₹30 करोड़ में बिके. वजह, Amaran वाले director पर भरोसा.',
    say: 'फिर भी ओम के तमिलनाडु राइट्स रिपोर्टेडली तीस करोड़ में बिके। वजह, अमरन वाले डायरेक्टर पर भरोसा।',
    delivery: {emotion: 'storytelling', cues: [{word: '₹30', tag: 'surprised'}]},
  },
  {
    id: 'loop',
    role: 'loop',
    en: 'After flops, ₹30 crore?',
    text: 'Flop के बाद ₹30 करोड़?',
    say: 'फ़्लॉप के बाद तीस करोड़?',
    delivery: {emotion: 'playful'},
  },
];

export const sources = [
  {
    url: 'https://www.sacnilk.com/news/dhanushs-om-reportedly-fetches-30-crore-for-tamil-nadu-rights-despite-recent-box-office-setbacks',
    note: 'Sacnilk, 5 Nov 2026: OM "reportedly" fetched ₹30 cr for Tamil Nadu rights; per Valai Pechu, "Idli Kadai generated approximately ₹13 crore in Tamil Nadu theatrical share, while Kuberaa managed around ₹9 crore"; confidence from director Rajkumar Periasamy\'s Amaran (~₹78 cr TN share); "His reunion with Sai Pallavi after Amaran".',
  },
  {
    url: 'https://onmanorama.com/entertainment/entertainment-news/2026/11/04/mammootty-and-dhanush-om-set-for-grand-kerala-release-distribution-rights.html',
    note: 'Onmanorama, 4 Nov 2026: Tamil film Om starring Mammootty and Dhanush, directed by Rajkumar Periasamy, global release 20 November; Sai Pallavi in the cast; Kerala rights to Binu George Alexander Productions.',
  },
];

export const lexicon: Record<string, string> = {
  flop: 'फ़्लॉप',
  dhanush: 'धनुष',
  film: 'फ़िल्म',
  om: 'ओम',
  mammootty: 'मम्मूटी',
  sai: 'साई',
  pallavi: 'पल्लवी',
  director: 'डायरेक्टर',
  amaran: 'अमरन',
  rajkumar: 'राजकुमार',
  periasamy: 'पेरियासामी',
  tamil: 'तमिल',
  nadu: 'नाडु',
  idli: 'इडली',
  kadai: 'कडाई',
  share: 'शेयर',
  kuberaa: 'कुबेरा',
  rights: 'राइट्स',
  reportedly: 'रिपोर्टेडली',
};

const DHANUSH = {src: 'shorts/om-dhanush/stills/dhanush.jpg', film: 'OM', year: 2026, credit: 'OM makers, publicity still (via Sacnilk)', aspect: 1, focus: '40% 35%'};
const POSTERS = {src: 'shorts/om-dhanush/stills/posters.jpg', film: 'OM', year: 2026, credit: 'Rajkumar Periasamy Instagram (posters via Onmanorama)', aspect: 4 / 3, focus: '30% 50%'};

export const plan: FunFactsPlan = {
  kicker: 'Did you know?',
  design: 'v2',
  palette: 'velvet',
  hook: {
    lines: ['hook'],
    headline: 'Flop के बाद भी\n₹30 करोड़ में बिकी?',
    accent: ['₹30'],
    still: DHANUSH,
  },
  facts: [
    {
      lines: ['f1'],
      headline: 'Dhanush +\nMammootty',
      accent: ['Mammootty'],
      layout: 'print',
      still: POSTERS,
    },
    {
      lines: ['f2'],
      headline: 'पिछली films का\nहाल',
      accent: ['हाल'],
      layout: 'number',
      number: {word: '₹13', value: 13, prefix: '₹', suffix: ' करोड़', label: 'Idli Kadai · TN share (Kuberaa: ~₹9 cr)'},
      still: POSTERS,
    },
  ],
  payoff: {
    lines: ['payoff'],
    headline: 'Amaran वाले director\nपर ₹30 करोड़',
    accent: ['₹30'],
    still: DHANUSH,
  },
  loop: {lines: ['loop']},
};

export const component = funFacts(plan);

export const youtube = {
  title: 'Flop के बाद भी Dhanush की film ₹30 करोड़ में बिकी? #shorts',
  altTitles: [
    'Dhanush की OM के Tamil Nadu rights ₹30 करोड़ में? #shorts',
    'Amaran वाले director की वजह से Dhanush की film पर ₹30 करोड़? #shorts',
  ],
  description: `Dhanush की नई film OM (director Rajkumar Periasamy, Amaran वाले) में Mammootty और Sai Pallavi भी हैं, release 20 November 2026 (Onmanorama). Sacnilk (Valai Pechu के figures) के मुताबिक़ Tamil Nadu में Idli Kadai का theatrical share करीब ₹13 करोड़ और Kuberaa का करीब ₹9 करोड़ रहा, फिर भी OM के Tamil Nadu rights reportedly ₹30 करोड़ में बिके. ये figure अभी एक ही trade report से है.

Sources:
Dhanush's OM reportedly fetches ₹30 crore for Tamil Nadu rights, Sacnilk (5 November 2026) — https://www.sacnilk.com/news/dhanushs-om-reportedly-fetches-30-crore-for-tamil-nadu-rights-despite-recent-box-office-setbacks
Mammootty and Dhanush's Om set for grand Kerala release, Onmanorama (4 November 2026) — https://onmanorama.com/entertainment/entertainment-news/2026/11/04/mammootty-and-dhanush-om-set-for-grand-kerala-release-distribution-rights.html

Movie Idiots.

#OM #Dhanush #Mammootty #SaiPallavi #RajkumarPeriasamy #HindiShorts #MovieIdiots`,
  tags: [
    'om', 'om movie', 'dhanush', 'dhanush om', 'mammootty', 'sai pallavi', 'rajkumar periasamy', 'amaran director',
    'idli kadai', 'kuberaa', 'tamil cinema', 'hindi shorts', 'movie idiots',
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

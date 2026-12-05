import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';
import type {ScriptLine} from '../../timeline';

export const slug = 'kantara-iffi';
export const title = 'Mental Facts #16: Rishab Shetty को Kantara के लिए Silver Peacock';
export const format = 'fun-facts' as const;
export const topic = 'kantara';
export const honorific = true;
export const shape = 'versus' as const;
export const ending = 'twist' as const;
export const music = 'pahadi-winter';
export const tail = 0.45;

export const sources = [
  {url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2343227&lang=2&reg=48', note: 'Rishab Shetty won the Silver Peacock for Best Actor (Male) on 28 November 2026 for Kantara: A Legend – Chapter 1. This award comes with a certificate and ₹15 lakh.'},
  {url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2343308&lang=2&reg=48', note: 'Kantara: A Legend – Chapter 1 also received the jury’s Special Mention for technical achievement, music and storytelling. Tiago Guedes’s Aquí took best film.'},
  {url: 'https://cbfcindia.gov.in/cbfcAdmin/search-result.php?recid=Q0EwMjIyMDkyMDI1MDAwMzU%3D', note: 'The film’s credited director is Rishab Shetty, and its music director is B. Ajaneesh Loknath.'},
];

export const lexicon = {
  kantara: 'कांतारा', rishab: 'ऋषभ', shetty: 'शेट्टी', iffi: 'इफ़्फ़ी',
  silver: 'सिल्वर', peacock: 'पीकॉक', actor: 'ऐक्टर', award: 'अवॉर्ड',
  special: 'स्पेशल', mention: 'मेंशन', jury: 'जूरी', music: 'म्यूज़िक',
  acting: 'ऐक्टिंग', filmmaking: 'फ़िल्ममेकिंग', chapter: 'चैप्टर',
  best: 'बेस्ट', film: 'फ़िल्म', certificate: 'सर्टिफ़िकेट', goa: 'गोवा', trophy: 'ट्रॉफ़ी',
};

export const lines: ScriptLine[] = [
  {id: 'hook', role: 'hook', source: 1, text: 'Kantara को award मिला या Rishab Shetty को?', en: 'Did Kantara win the award, or did Rishab Shetty?', delivery: {emotion: 'curious'}},
  {id: 'setup', role: 'setup', source: 0, text: 'Goa वाले IFFI में उन्हें Best Actor का Silver Peacock मिला.', en: 'At IFFI in Goa he won the Silver Peacock for Best Actor.', delivery: {mood: 'neutral'}},
  {id: 'turn', role: 'tension', source: 1, text: 'पर Kantara Chapter 1 को भी jury ने अलग से Special Mention दिया.', en: 'But the jury gave Kantara Chapter 1 a separate Special Mention.', delivery: {emotion: 'intrigued', cues: [{word: 'अलग', tag: 'emphasis'}]}},
  {id: 'payoff', role: 'payoff', source: 1, text: 'जूरी ने उनकी acting को सराहा. फ़िल्म के music और कहानी कहने के अंदाज़ को भी सराहा.', en: 'The jury praised his acting. It also praised the film’s music and storytelling.', delivery: {mood: 'warm', pause: 0.12}},
  {id: 'take', role: 'take', approved: true, text: 'मुझे अच्छा लगा कि jury ने acting के साथ music को भी जगह दी.', en: 'I’m glad the jury made room for the music as well as the acting.', delivery: {emotion: 'warm'}},
  {id: 'loop', role: 'loop', source: 0, text: 'और Best Actor के साथ trophy, certificate और पंद्रह लाख रुपये भी मिलते हैं.', en: 'The Best Actor award includes a trophy, a certificate and fifteen lakh rupees.', delivery: {emotion: 'playful'}},
];

const A = {src: 'shorts/kantara-iffi/stills/award.jpg', width: 920, aspect: 1.6, focus: '50% 40%', film: 'IFFI', year: 2026};
const S = {src: 'shorts/kantara-iffi/stills/portrait.jpg', width: 915, aspect: 1.32, focus: '50% 34%'};
const K = {src: 'shorts/kantara-iffi/stills/kantara.jpg', width: 900, aspect: 0.7, focus: '0% 62%', film: 'Kantara Chapter 1', year: 2025};
const F = {src: 'shorts/kantara-iffi/stills/forest.jpg', width: 900, aspect: 1.25, focus: '50% 47%', film: 'Kantara Chapter 1', year: 2025};

export const plan: FunFactsPlan = {
  design: 'v2', palette: 'newsprint', kicker: 'Mental Facts #16',
  hook: {lines: ['hook'], headline: 'Kantara को क्या मिला?\nऔर Rishab को?', accent: ['Kantara'], still: S, cuts: [{...A, word: 'या', replace: true}]},
  facts: [
    {lines: ['setup'], headline: 'Goa · 57th IFFI', still: A, layout: 'print', transition: 'slide', cuts: [{...S, word: 'Peacock', replace: true}]},
    {lines: ['turn'], headline: 'फ़िल्म का अलग सम्मान', still: K, layout: 'stack', transition: 'cut', cuts: [{...F, word: 'अलग', replace: true}], pop: {word: 'Mention', text: 'Special Mention'}},
  ],
  payoff: {lines: ['payoff'], headline: 'Performance और कहानी', still: A, cuts: [{...K, word: 'फ़िल्म', replace: true}, {...F, word: 'music', replace: true}]},
  take: {lines: ['take'], headline: 'संगीत भी याद रहा', still: F, cuts: [{...K, word: 'music', replace: true}]},
  loop: {lines: ['loop'], headline: '₹15 लाख का पुरस्कार', accent: ['₹15 लाख'], cuts: [{...A, word: 'trophy', replace: true}, {...S, word: 'पंद्रह', replace: true}]},
};

export const component = funFacts(plan);
export const youtube = {
  title,
  description: '57वें IFFI में Rishab Shetty को Kantara: A Legend – Chapter 1 के लिए Best Actor (Male) का Silver Peacock मिला. Jury ने फ़िल्म को अलग से Special Mention दिया. Best Actor award में Silver Peacock, certificate और ₹15 लाख शामिल हैं.\n\nSources:\n' + sources.map(({url}, i) => `${['Press Information Bureau, Best Actor release, 28 Nov 2026', 'Press Information Bureau, IFFI awards, 28 Nov 2026', 'Central Board of Film Certification, Chapter 1 credits'][i]} — ${url}`).join('\n') + '\n\nRishab Shetty portrait by Rudhra Varma via Wikimedia Commons, CC BY-SA 4.0 (cropped for the frame).\nhttps://creativecommons.org/licenses/by-sa/4.0/\n\n#MentalFacts #Kantara #RishabShetty #IFFI #MovieIdiots',
  tags: ['mental facts', 'kantara chapter 1', 'rishab shetty', 'iffi 2026', 'silver peacock', 'kannada cinema', 'movie idiots'],
};

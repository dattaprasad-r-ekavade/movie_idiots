import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';
import type {ScriptLine} from '../../timeline';

export const slug = 'jailer2-reunion';
export const title = 'Mental Facts #15: Hrithik और Rajinikanth फिर साथ, 40 साल बाद';
export const format = 'fun-facts' as const;
export const topic = 'jailer2';
export const honorific = true;
export const shape = 'statement' as const;
export const ending = 'echo' as const;
export const music = 'neon-bhairav';
export const tail = 0.3;

export const sources = [
  {url: 'https://www.indiatoday.in/movies/regional-cinema/story/hrithik-roshan-rajinikanth-jailer-2-reunion-bts-photos-3051716-2026-12-02', note: 'Hrithik posted Jailer 2 set photos and recalled reuniting after forty years. He played Roddy.'},
  {url: 'https://x.com/iHrithik/status/2127940490574405846', note: 'Roshan’s original post identifies Roddy and thanks Rajinikanth and director Nelson.'},
  {url: 'https://www.indiatoday.in/movies/regional-cinema/story/hrithik-roshan-jailer-2-cameo-rajinikanth-bhagwaan-dada-reunion-2925125-2026-06-11', note: 'Matching archival still. The first shared screen credit was in Bhagwaan Dada (1986). Hrithik played the young son Rajinikanth’s character takes in.'},
  {url: 'https://likit.in/cinema/an-honour-teaser', note: 'In Bhagwaan Dada, Rakesh Roshan produced and acted and J. Om Prakash directed. Nelson directed Jailer 2.'},
];

export const lexicon = {
  hrithik: 'ऋतिक', roshan: 'रोशन', rajinikanth: 'रजनीकांत', jailer: 'जेलर',
  bhagwaan: 'भगवान', dada: 'दादा', roddy: 'रॉडी', nelson: 'नेल्सन',
  film: 'फ़िल्म', set: 'सेट', photo: 'फ़ोटो', photos: 'फ़ोटोज़', cameo: 'कैमियो',
  direct: 'डायरेक्ट',
};

export const lines: ScriptLine[] = [
  {id: 'hook', role: 'hook', source: 0, text: 'Hrithik और Rajinikanth चालीस साल बाद फिर साथ आए.', en: 'Hrithik and Rajinikanth worked together again after forty years.', delivery: {emotion: 'excited', cues: [{word: 'चालीस', tag: 'emphasis'}]}},
  {id: 'setup', role: 'setup', source: 2, text: '1986 की Bhagwaan Dada में Hrithik बच्चे थे. Rajinikanth के किरदार ने उन्हें गोद लिया था.', en: 'In Bhagwaan Dada (1986), Hrithik played a child adopted by Rajinikanth’s character.', delivery: {emotion: 'warm'}},
  {id: 'turn', role: 'tension', source: 0, text: 'फिर Jailer 2 में Hrithik, Roddy बनकर लौटे.', en: 'Then Hrithik returned as Roddy in Jailer 2.', delivery: {emotion: 'playful'}},
  {id: 'payoff', role: 'payoff', source: 1, text: 'अब set की photos डालकर उन्होंने Rajinikanth और director Nelson, दोनों को शुक्रिया कहा.', en: 'He has now shared set photos and thanked Rajinikanth and director Nelson.', delivery: {emotion: 'warm'}},
  {id: 'take', role: 'take', approved: true, text: 'अब तो मैं Bhagwaan Dada का वो पुराना सीन ढूँढूँगा.', en: 'Now I want to dig up that Bhagwaan Dada scene.', delivery: {mood: 'warm'}},
  {id: 'loop', role: 'loop', source: 2, text: 'ये जोड़ी पहली बार चालीस साल पहले साथ आई थी.', en: 'This duo first worked together forty years ago.', delivery: {mood: 'warm'}},
];

const B = {src: 'shorts/jailer2-reunion/stills/bhagwaan.webp', width: 930, aspect: 1.25, focus: '50% 0%', film: 'Bhagwaan Dada', year: 1986};
const H = {src: 'shorts/jailer2-reunion/stills/roddy.webp', width: 915, aspect: 1.6, focus: '50% 40%', film: 'Jailer 2', year: 2026};
const J = {src: 'shorts/jailer2-reunion/stills/jailer.jpg', width: 920, aspect: 1.65, focus: '50% 40%', film: 'Jailer 2', year: 2026};
const P = {src: 'shorts/jailer2-reunion/stills/poster.jpg', width: 895, aspect: 1.05, focus: '50% 32%'};

export const plan: FunFactsPlan = {
  design: 'v2', palette: 'marquee', kicker: 'Mental Facts #15',
  hook: {lines: ['hook'], headline: 'Hrithik और Rajinikanth\nफिर साथ आए', accent: ['फिर साथ आए'], still: J, cuts: [{...B, word: 'चालीस', replace: true}]},
  facts: [
    {lines: ['setup'], headline: '1986 में पहली बार साथ', still: B, layout: 'stack', transition: 'cut', cuts: [{...B, aspect: 1.5, focus: '50% 0%', word: 'बच्चे', replace: true}], pop: {word: 'गोद', text: 'बेटे का रोल'}},
    {lines: ['turn'], headline: 'Roddy की एंट्री', still: H, layout: 'print', cuts: [{...P, word: 'लौटे', replace: true}], transition: 'whip'},
  ],
  payoff: {lines: ['payoff'], headline: 'Jailer 2 सेट की तस्वीरें', still: J, cuts: [{...J, width: 980, aspect: 1.16, focus: '84% 20%', word: 'photos', replace: true}, {...J, word: 'Nelson', replace: true}]},
  take: {lines: ['take'], headline: '1986 का वो सीन', still: B, cuts: [{...B, width: 990, focus: '65% 0%', word: 'पुराना', replace: true}]},
  loop: {lines: ['loop'], cuts: [{...B, word: 'चालीस', replace: true}, {...J, word: 'साथ', replace: true}]},
};

export const component = funFacts(plan);
export const youtube = {
  title,
  description: 'Hrithik Roshan ने Jailer 2 के सेट की तस्वीरें साझा कीं और Rajinikanth के साथ 40 साल बाद काम करने की बात की. 1986 की Bhagwaan Dada में दोनों पहली बार साथ आए थे.\n\nSources:\n' + sources.map(({url}, i) => `${['India Today, 2 Dec 2026', 'Hrithik Roshan’s post, @iHrithik', 'India Today, 11 Jun 2026', 'Likit Cinema, 2 Dec 2026'][i]} — ${url}`).join('\n') + '\n\n#MentalFacts #Jailer2 #HrithikRoshan #Rajinikanth #MovieIdiots',
  tags: ['mental facts', 'jailer 2', 'hrithik roshan', 'rajinikanth', 'bhagwaan dada', 'roddy', 'movie idiots'],
};

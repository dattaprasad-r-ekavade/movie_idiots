import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';
import type {ScriptLine} from '../../timeline';

export const slug = 'dirty-picture-zeenat';
export const title = 'Mental Facts #14: The Dirty Picture 2 में Zeenat Aman की कहानी?';
export const format = 'fun-facts' as const;
export const topic = 'dirty-picture';
export const honorific = true;
export const shape = 'take' as const;
export const ending = 'ask' as const;
export const music = 'city-lights';
export const tail = 0.35;

export const sources = [
  {url: 'https://www.hindustantimes.com/htcity/cinema/the-dirty-picture-2-announced-inspired-by-the-life-of-zeenat-aman-check-out-the-announcement-video-101796203438499.html', note: 'Balaji’s announcement on 2 December 2026, the original’s 15th anniversary. Inspired by Zeenat Aman’s life. The announced material did not name the lead actor.'},
  {url: 'https://www.youtube.com/watch?v=VsFagohl1dM', note: 'Balaji Motion Pictures identifies the 2011 original as inspired by Silk Smitha and lists Vidya Balan first in its cast.'},
  {url: 'https://www.moneycontrol.com/news/trends/entertainment/zeenat-aman-interview-11455961.html', note: 'Aman recalled asking Chandra Barot for a part doing more than singing. He told her she’d be involved in the action and drama in Don (1978).'},
  {url: 'https://www.bseindia.com/xml-data/corpfiling/AttachLive/4bf486b7-9836-414c-b267-28ad6ccdb6a2.pdf', note: 'Balaji Telefilms’ 2 December release confirms the project and its focus on Zeenat Aman’s life and career choices.'},
];

export const lexicon = {
  zeenat: 'ज़ीनत', aman: 'अमान', dirty: 'डर्टी', picture: 'पिक्चर',
  vidya: 'विद्या', balan: 'बालन', silk: 'सिल्क', smitha: 'स्मिता', inspiration: 'इंस्पिरेशन',
  balaji: 'बालाजी', don: 'डॉन', action: 'एक्शन', role: 'रोल', cast: 'कास्ट',
  actress: 'ऐक्ट्रेस', film: 'फ़िल्म',
};

export const lines: ScriptLine[] = [
  {id: 'hook', role: 'hook', source: 0, text: 'Zeenat Aman पर बन रही है The Dirty Picture 2.', en: 'The Dirty Picture 2 is inspired by Zeenat Aman.', delivery: {emotion: 'curious'}},
  {id: 'take', role: 'take', approved: true, text: 'मुझे ज़्यादा दिलचस्पी इसमें है कि उन्होंने कौन-से रोल चुने.', en: 'What interests me most is the roles she chose.', delivery: {mood: 'warm'}},
  {id: 'setup', role: 'setup', source: 1, text: 'पहली film में Vidya Balan के किरदार की inspiration थीं Silk Smitha.', en: 'Vidya Balan’s character in the first film was inspired by Silk Smitha.', delivery: {mood: 'neutral'}},
  {id: 'turn', role: 'tension', source: 0, text: 'अब पंद्रह साल बाद Balaji ने Zeenat Aman की कहानी चुनी है.', en: 'Fifteen years later, Balaji chose Zeenat Aman’s story.', delivery: {emotion: 'intrigued'}},
  {id: 'payoff', role: 'payoff', source: 2, text: 'Don के लिए उन्होंने गाने से ज़्यादा माँगा. Director ने कहा, action भी मिलेगा.', en: 'For Don, she asked to do more than sing. The director said she would also be part of the action.', delivery: {mood: 'punch', pause: 0.15}},
  {id: 'loop', role: 'loop', source: 0, text: 'Cast का ऐलान अभी बाकी है. आप किस actress को चुनते?', en: 'The cast hasn’t been announced. Who would you pick?', delivery: {mood: 'curious'}},
];

const Z = {src: 'shorts/dirty-picture-zeenat/stills/portrait.jpg', aspect: 1.34, focus: '50% 0%', width: 920, film: 'Yaadon Ki Baaraat', year: 1973};
const A = {src: 'shorts/dirty-picture-zeenat/stills/announcement.jpg', aspect: 1.78, focus: '50% 45%', width: 900};
const D = {src: 'shorts/dirty-picture-zeenat/stills/dirty-picture.jpg', aspect: 1.06, focus: '50% 35%', width: 860, film: 'The Dirty Picture', year: 2011};
const R = {src: 'shorts/dirty-picture-zeenat/stills/zeenat.jpg', aspect: 1.2, focus: '50% 42%', width: 915, film: 'Don', year: 1978};

export const plan: FunFactsPlan = {
  design: 'v2', palette: 'velvet', kicker: 'Mental Facts #14',
  hook: {lines: ['hook'], headline: 'Zeenat Aman पर\nफ़िल्म बन रही है', accent: ['Zeenat Aman'], still: Z, cuts: [{...A, word: 'Picture', replace: true}]},
  take: {lines: ['take'], headline: 'उनके चुने हुए रोल', still: Z, after: 'hook', cuts: [{...R, word: 'दिलचस्पी', replace: true}]},
  facts: [
    {lines: ['setup'], headline: '2011 की पहली फ़िल्म', still: D, layout: 'print', transition: 'cut', pop: {word: 'Smitha', text: 'Silk Smitha'}},
    {lines: ['turn'], headline: 'पहली फ़िल्म के 15 साल बाद', still: A, layout: 'stack', transition: 'slide', cuts: [{...Z, word: 'Zeenat', replace: true}]},
  ],
  payoff: {lines: ['payoff'], headline: 'Roma in Don', still: R, cuts: [{...Z, word: 'गाने', replace: true}, {...R, word: 'action', replace: true}]},
  loop: {lines: ['loop'], headline: 'आपकी casting?', cuts: [{...A, word: 'Cast', replace: true}, {...Z, word: 'actress', replace: true}]},
};

export const component = funFacts(plan);
export const youtube = {
  title,
  description: 'Balaji ने The Dirty Picture की 15वीं सालगिरह पर Zeenat Aman से प्रेरित sequel का ऐलान किया. 2011 की फ़िल्म में Vidya Balan का किरदार Silk Smitha से प्रेरित था. Zeenat Aman ने Don में अपने रोल के बारे में Moneycontrol से बात की थी.\n\nSources:\n' + sources.map(({url}, i) => `${['Hindustan Times, 2 Dec 2026', 'Balaji Motion Pictures, The Dirty Picture (2011)', 'Zeenat Aman interview, Moneycontrol', 'Balaji Telefilms announcement filed with BSE, 2 Dec 2026'][i]} — ${url}`).join('\n') + '\n\n#MentalFacts #ZeenatAman #TheDirtyPicture2 #MovieIdiots',
  tags: ['mental facts', 'zeenat aman', 'the dirty picture 2', 'vidya balan', 'silk smitha', 'don 1978', 'movie idiots'],
};

// Starter for a "Did you know?" Short. Copy this folder to src/collage/shorts/<slug>/, replace
// every line and the plan, register it in ../index.ts, then:
//   npm run short -- variety          what the last ten Shorts did; pick a shape and an ending they did not
//   npm run short -- lint <slug>      structure, shape, take, channel voice, variety, pronunciation
//   npm run short -- say <slug>       Devanagari the voice will read + audio direction per line
//   npm run short -- still <slug> --url … --source … --credit … --label "Film (Year): …" --name f1
//   npm run short -- stills <slug>    contact sheets → render --draft → render
//
// Placeholder text below is layout filler, not facts. Do not publish it.
import type {ScriptLine} from '../../timeline';
import {funFacts, type FunFactsPlan} from '../../formats/FunFactsShort';

export const slug = 'fun-facts-template';
export const title = 'Template: Did you know? (layout filler)';
export const format = 'fun-facts' as const;
// The script's shape and its last line (src/collage/formats/shapes.ts). This starter is a `statement`
// Short that ends on a question to the viewer. Do not copy the shape: pick the one the story needs,
// and one the last two Shorts did not use.
export const shape = 'statement' as const;
export const ending = 'ask' as const;

// Voice: docs/channel-voice.md. An average movie fan who knows more than a fan should: plain words,
// then one insider detail. Captions show `text`; the voice reads Devanagari from toSpoken() or `say`.
// Each line must cause the next (but … therefore …), not just follow it.
// `delivery` adds audio direction on top of the role defaults (src/delivery.ts). Direct each line for
// what it says; the same emotion tags in the same order in every Short is what made them sound robotic.
export const lines: ScriptLine[] = [
  // Statement hook: the answer, said as a fact. The Short is then about how, and the catch.
  {
    id: 'hook',
    role: 'hook',
    en: "This film's villain was first someone else's role.",
    text: "इस film का villain... पहले किसी और का role था.",
  },
  // Setup: how. One line, and it makes the next line necessary.
  {
    id: 'f1',
    role: 'setup',
    source: 0,
    en: "The writers wrote the role with one actor in mind.",
    text: "Writers ने ये role एक ख़ास actor को सोचकर लिखा था.",
  },
  // Tension: the catch. Open on the obstacle itself; "पर" is not required.
  {
    id: 'f2',
    role: 'tension',
    source: 0,
    en: "That actor said no, with the shooting dates already fixed.",
    text: "उस actor ने मना कर दिया, जबकि shooting की dates तय हो चुकी थीं.",
  },
  {
    id: 'f2r',
    role: 'reveal',
    en: "And the replacement? Nobody had heard of him.",
    text: "और replacement? उसे कोई जानता तक नहीं था.",
    delivery: {sfx: [{word: "replacement?", sound: 'pop.wav', volume: 0.5}]},
  },
  // Payoff: what it means.
  {
    id: 'payoff',
    role: 'payoff',
    source: 0,
    en: "So the villain everyone remembers was plan B.",
    text: "यानी जिस villain को सब याद रखते हैं, वो plan B था.",
  },
  // Take: the owner's real opinion, first person, one sentence, no new fact. Offer two or three
  // options from docs/channel-voice.md section 6; the owner picks or rewrites one. Only then set
  // `approved: true`. ElevenLabs voicing is blocked until it is set.
  {
    id: 'take',
    role: 'take',
    approved: false,
    en: "I think plan B actors are hungrier. That is why we remember them.",
    text: "मुझे लगता है, plan B वाले actors ज़्यादा भूखे होते हैं. इसीलिए याद रह जाते हैं.",
  },
  // Last line. `ending`: echo (repeat the hook), ask (a question to the viewer), twist (one more
  // sourced fact), tease (a related Short). "साथी idiots" at most once in a video, never in the hook.
  {
    id: 'loop',
    role: 'loop',
    en: "Fellow idiots, who is your favourite plan B actor?",
    text: "साथी idiots, आपका favourite plan B actor कौन है?",
  },
];

export const sources = [{url: 'https://example.com/replace-me', note: 'Replace with the real source for each fact.'}];

// Per-short pronunciations for names and titles the shared lexicon does not know.
export const lexicon: Record<string, string> = {writers: 'राइटर्स', dates: 'डेट्स', replacement: 'रिप्लेसमेंट', plan: 'प्लान', b: 'बी', idiots: 'इडियट्स', favourite: 'फ़ेवरेट', actors: 'एक्टर्स'};

const STILL = {film: 'फिल्म', year: 1975};

export const plan: FunFactsPlan = {
  design: 'v2',
  palette: 'marquee',
  hook: {lines: ['hook'], headline: 'ये villain पहले\nकिसी और का था', accent: ['villain'], still: STILL, pop: {word: 'किसी', text: 'PLAN B'}},
  facts: [
    {lines: ['f1'], headline: 'Role किसके लिए\nलिखा गया?', accent: ['किसके'], still: STILL, pop: {word: 'ख़ास', text: 'WRITTEN FOR'}},
    {lines: ['f2', 'f2r'], headline: 'Actor ने\nमना किया', accent: ['मना'], still: STILL, layout: 'ticket', ticket: {word: 'dates', title: 'SHOOTING', figure: 'Dates fixed', sub: 'villain: missing'}, reveal: {line: 'f2r', headline: 'Replacement: अनजान', accent: ['अनजान']}},
  ],
  payoff: {lines: ['payoff'], headline: 'सबका favourite villain\nplan B था', accent: ['plan B']},
  // The opinion gets its own beat and a "My take" kicker, so the picture changes when the speaker does.
  take: {lines: ['take'], headline: 'Plan B वाले\nज़्यादा भूखे होते हैं', accent: ['भूखे']},
  // With an ending other than `echo`, the returning hook frame shows this headline, not the hook's.
  loop: {lines: ['loop'], headline: 'आपका favourite\nplan B कौन है?', accent: ['plan B']},
};

export const component = funFacts(plan);

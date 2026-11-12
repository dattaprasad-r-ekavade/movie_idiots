import {test} from 'node:test';
import assert from 'node:assert/strict';
import {lintFunFacts, lintPlan} from '../src/collage/formats/fun-facts';
import {fingerprint, lintShape, lintVariety, lintVoice, takeApproved} from '../src/collage/formats/shapes';
import type {FunFactsPlan} from '../src/collage/formats/FunFactsShort';
import type {ScriptLine} from '../src/collage/timeline';

const messages = (issues: {message: string}[]) => issues.map((i) => i.message).join('\n');

// A `statement` Short: the answer first, then how, the catch, what it means, the take, and a question to the viewer.
const statement: ScriptLine[] = [
  {id: 'hook', role: 'hook', en: 'x', text: 'SRK की King release से पहले ही ₹665 करोड़ कमा चुकी है.'},
  {id: 'f1', role: 'setup', source: 0, en: 'x', text: 'Theatre, overseas, Netflix और music के deals पहले ही हो चुके हैं.'},
  {id: 'f2', role: 'tension', source: 0, en: 'x', text: 'Budget भी ₹200 करोड़ से बढ़कर करीब ₹400 करोड़ हो गया.'},
  {id: 'payoff', role: 'payoff', source: 0, en: 'x', text: 'यानी ये deals हैं, profit नहीं.'},
  {id: 'take', role: 'take', approved: true, en: 'x', text: 'मुझे लगता है, असली test अब theatre में होगा.'},
  {id: 'loop', role: 'loop', en: 'x', text: 'साथी idiots, आप theatre जाओगे या wait करोगे?'},
];
const sources = [{url: 'https://example.com'}];
const lexicon = {srk: 'x', king: 'x', release: 'x', theatre: 'x', overseas: 'x', netflix: 'x', music: 'x', deals: 'x', budget: 'x', profit: 'x', test: 'x', idiots: 'x', wait: 'x'};

test('a shaped script with a take passes; the take does not break the story structure', () => {
  const issues = lintFunFacts(statement, sources, lexicon, {shape: 'statement', ending: 'ask'});
  assert.deepEqual(issues.filter((i) => i.level === 'error'), []);
  assert.doesNotMatch(messages(issues), /Tension line has no turn|Loop line shares no key word|No take line|not approved/);
});

test('the keyword turn rule and the echo rule still apply to scripts without a shape', () => {
  const legacy = statement.filter((l) => l.role !== 'take');
  const out = messages(lintFunFacts(legacy, sources, lexicon));
  assert.match(out, /Tension line has no turn/);
  assert.match(out, /Loop line shares no key word/);
});

test('shape lint: hook form, take rules and endings', () => {
  const asQuestion = statement.map((l) => (l.id === 'hook' ? {...l, text: 'SRK की King ने ₹665 करोड़ कमा लिए?'} : l));
  assert.match(messages(lintShape(asQuestion, 'statement', 'ask')), /opens on a statement/);
  assert.match(messages(lintShape(statement, 'question', 'ask')), /opens on a question/);
  assert.match(messages(lintShape(statement.filter((l) => l.role !== 'take'), 'statement', 'ask')), /No take line/);

  const take = (patch: Partial<ScriptLine>) => statement.map((l) => (l.role === 'take' ? {...l, ...patch} : l));
  assert.match(messages(lintShape(take({text: 'असली test अब theatre में होगा.'}), 'statement', 'ask')), /not in the first person/);
  assert.match(messages(lintShape(take({text: 'मुझे लगता है ये ₹900 करोड़ तक जाएगी.'}), 'statement', 'ask')), /adds a number no sourced line states \(900\)/);
  assert.match(messages(lintShape(take({approved: false}), 'statement', 'ask')), /not approved by the owner/);
  assert.equal(takeApproved(take({approved: false})), false);
  assert.equal(takeApproved(statement), true);
  assert.equal(takeApproved(statement.filter((l) => l.role !== 'take')), true);

  // The take is line 2 only in shape `take`.
  const early = [statement[0], statement[4], statement[1], statement[2], statement[3], statement[5]];
  assert.match(messages(lintShape(early, 'statement', 'ask')), /take comes after the payoff/);
  assert.doesNotMatch(messages(lintShape(early, 'take', 'ask')), /line 2|after the payoff/);
  assert.match(messages(lintShape(statement, 'take', 'ask')), /opinion is line 2/);

  const loop = (patch: Partial<ScriptLine>) => statement.map((l) => (l.role === 'loop' ? {...l, ...patch} : l));
  assert.match(messages(lintShape(loop({text: '₹665 करोड़... release से पहले?'}), 'statement', 'ask')), /question put to the viewer/);
  assert.match(messages(lintShape(statement, 'statement', 'twist')), /give the last line a source/);
  assert.match(messages(lintShape(statement, 'versus', 'ask')), /names both sides/);
  assert.match(messages(lintShape(statement, 'myth', 'ask')) + messages(lintShape(statement, 'story', 'ask')), /consequence after the turn/);
});

test('voice lint: emoji, cringe, off-limits words, hedges, the address and signature phrases', () => {
  const line = (id: string, text: string, role: ScriptLine['role'] = 'fact'): ScriptLine => ({id, role, text});
  assert.deepEqual(lintVoice(statement), []);
  const out = messages(lintVoice([
    line('hook', 'साथी idiots, आप यकीन नहीं करोगे 🔥', 'hook'),
    line('a', 'Reports के मुताबिक BJP नेताओं ने विरोध किया.'),
    line('b', 'ये reportedly ₹90 करोड़ में बिकी. Cool.'),
    line('c', 'कहा जाता है कि deal हो चुका है. सही है.'),
    line('d', 'तो idiots, बताओ.'),
  ], {title: 'King 👑'}));
  assert.match(out, /Emoji in the line/);
  assert.match(out, /Emoji in the title/);
  assert.match(out, /fake excitement/);
  assert.match(out, /"BJP": politics and religion are off limits/);
  assert.match(out, /3 lines hedge/);
  assert.match(out, /"idiots" address used more than once/);
  assert.match(out, /first words are the film/);
  assert.match(out, /More than one signature phrase \(cool, सही है\)/);
});

test('variety: a new script is compared with the Shorts made just before it', () => {
  const old = (slug: string): {slug: string; lines: ScriptLine[]} => ({
    slug,
    lines: [
      {id: 'hook', role: 'hook', text: 'Film ने ₹600 करोड़ पार किए?', delivery: {emotion: 'curious'}},
      {id: 'f1', role: 'setup', text: 'पहली film ने ₹605 करोड़ कमाए थे.', delivery: {emotion: 'storytelling'}},
      {id: 'f2', role: 'tension', text: 'पर कमाई गिर गई.', delivery: {emotion: 'conspiratorial'}},
      {id: 'payoff', role: 'payoff', text: 'हाँ! ₹609 करोड़.', delivery: {emotion: 'excited'}},
      {id: 'loop', role: 'loop', text: '₹600 करोड़ पार?', delivery: {emotion: 'playful'}},
    ],
  });
  const a = fingerprint(old('a')), b = fingerprint(old('b'));
  assert.deepEqual({shape: a.shape, hookForm: a.hookForm, hookWord: a.hookWord, turn: a.turn, payoffOpener: a.payoffOpener, ending: a.ending}, {shape: 'question', hookForm: 'question', hookWord: 'yes/no', turn: 'पर', payoffOpener: 'हाँ', ending: 'echo'});
  assert.equal(a.arc, 'curious > storytelling > conspiratorial > excited > playful');
  assert.equal(fingerprint({slug: 'x', lines: [{id: 'hook', role: 'hook', text: 'Hook?'}, {id: 'p', role: 'promise', text: 'x'}, {id: 'f', role: 'fact', text: 'x'}]}).shape, 'facts');

  // A third Short of the same mould repeats everything.
  const same = messages(lintVariety(fingerprint({...old('c'), shape: 'question'}), [b, a]));
  assert.match(same, /shape "question" was used in b and a/);
  assert.match(same, /opens with "पर" for the third Short in a row/);
  assert.match(same, /voice arc .* is the same as in b/);
  assert.match(same, /ending "echo" again/);
  assert.match(same, /payoff opens with "हाँ" like b/);
  assert.match(same, /third hook in a row built on "yes\/no"/);

  // The statement Short above repeats nothing.
  assert.deepEqual(lintVariety(fingerprint({slug: 'king', lines: statement, shape: 'statement', ending: 'ask'}), [b, a]), []);
  // Nothing to compare with: no warnings.
  assert.deepEqual(lintVariety(a, []), []);
});

test('plan lint knows the take beat', () => {
  const plan: FunFactsPlan = {
    design: 'v2',
    hook: {lines: ['hook'], headline: 'King ने ₹665 करोड़ कमा लिए', pop: {word: '₹665', text: 'DEALS'}},
    facts: [{lines: ['f1'], headline: 'Deals हो चुके हैं'}, {lines: ['f2'], headline: 'Budget बढ़ गया', layout: 'stack'}],
    payoff: {lines: ['payoff'], headline: 'Deals, profit नहीं'},
    loop: {lines: ['loop'], headline: 'आप जाओगे?'},
  };
  assert.match(messages(lintPlan(plan, statement, [])), /take line is in no beat of the plan/);
  const withTake = {...plan, take: {lines: ['take'], headline: 'असली test theatre में'}};
  assert.doesNotMatch(messages(lintPlan(withTake, statement, [])), /take line is in no beat/);
  assert.match(messages(lintPlan({...withTake, take: {lines: ['nope'], headline: 'x'}}, statement, [])), /Plan points at unknown line "nope"/);
});

import {test} from 'node:test';
import assert from 'node:assert/strict';
import {editReport, segments, shotStarts} from '../src/series/shots';
import type {Episode, Timing} from '../src/series/types';
import {sourceHash} from '../src/bundle';
import {lintPlan} from '../src/collage/formats/fun-facts';
import type {FunFactsPlan} from '../src/collage/formats/FunFactsShort';

const words = (text: string, start: number, each = 0.5) => text.split(' ').map((w, i) => ({text: w, start: start + i * each, end: start + (i + 1) * each}));

const episode: Episode = {
  slug: 'test', film: 'Test Film', year: 2000, title: 'Test', source: 'film.mp4', next: 'Next',
  clips: {quote: {from: '00:00:10.00', to: '00:00:14.00', line: 'A line.'}, city: {from: '00:01:00.00', to: '00:01:05.00', broll: true}},
  beats: [
    {clip: 'quote'},
    {say: 'one two three four five six seven eight', shots: [{broll: 'city'}, {image: 'poster', at: 'five'}]},
    {say: 'a long list of facts read over one card for a while', shots: [{card: 'title'}]},
    {hold: 20, shots: [{card: 'endscreen'}]},
  ],
};
const timing: Timing = {
  total: 54.5,
  beats: [
    {start: 0, duration: 4.5},
    {start: 4.5, duration: 4, words: words('one two three four five six seven eight', 0)},
    {start: 8.5, duration: 26},
    {start: 34.5, duration: 20},
  ],
};

test('anchored shots start on their narration word; the rest split evenly', () => {
  const starts = shotStarts([{broll: 'city'}, {image: 'poster', at: 'five'}], 120, words('one two three four five six seven eight', 0));
  assert.deepEqual(starts, [0, 57]); // "five" starts at 2.0 s = frame 60, less the 3-frame lead
  assert.deepEqual(shotStarts([{broll: 'a'}, {broll: 'b'}, {broll: 'c'}], 90), [0, 30, 60]);
  assert.throws(() => shotStarts([{broll: 'a'}, {broll: 'b', at: 'missing'}], 90, words('one two', 0)), /anchor "missing"/);
});

test('segments follow the real timing and name what is on screen', () => {
  const s = segments(episode, timing);
  assert.deepEqual(s.map((x) => `${x.picture}:${x.what}`), ['clip:quote', 'broll:city', 'image:poster', 'card:title', 'card:endscreen']);
  assert.equal(s[1].start, 4.5);
  assert.ok(Math.abs(s[1].duration - 1.9) < 1e-9);
  assert.ok(Math.abs(s[2].start - 6.4) < 1e-9);
});

test('the edit report measures footage share and flags slides, without the end page', () => {
  const r = editReport(episode, timing);
  assert.ok(Math.abs(r.total - 34.5) < 1e-9);
  assert.ok(Math.abs(r.seconds.clip - 4.5) < 1e-9);
  assert.ok(Math.abs(r.footageShare - 6.4 / 34.5) < 1e-9);
  assert.equal(r.titleAt, 8.5);
  assert.equal(r.firstNarrationAt, 4.5);
  assert.deepEqual(r.longHolds.map((h) => h.what), ['title']);
  const text = r.warnings.join('\n');
  assert.match(text, /Film footage fills 19%/);
  assert.match(text, /card "title" holds 26\.0 s/);
  // A clean edit: mostly footage, no long hold.
  const clean = editReport({...episode, beats: episode.beats.slice(0, 2)}, {total: 8.5, beats: timing.beats.slice(0, 2)});
  assert.deepEqual(clean.warnings, []);
  // A 5 s b-roll clip held for 9 s freezes on its last frame for 4 s.
  const frozen = editReport({...episode, beats: [{say: 'one two', shots: [{broll: 'city'}]}]}, {total: 9, beats: [{start: 0, duration: 9, words: words('one two', 0)}]});
  assert.match(frozen.warnings.join('\n'), /b-roll "city" is 5\.0 s but holds 9\.0 s; the last 4\.0 s is a frozen frame/);
});

test('the bundle cache key is stable for an unchanged src/', () => {
  assert.equal(sourceHash(), sourceHash());
  assert.match(sourceHash(), /^[0-9a-f]{12}$/);
});

test('plan lint checks hook cuts and warns on a long hook with one held still', () => {
  const lines = [
    {id: 'hook', role: 'hook' as const, text: 'क्या इस film ने सच में पहले ही दिन इतने करोड़ कमाए थे और फिर भी flop हुई?'},
    {id: 'f1', role: 'setup' as const, text: 'Setup.', source: 0},
    {id: 'payoff', role: 'payoff' as const, text: 'Payoff.', source: 0},
    {id: 'loop', role: 'loop' as const, text: 'Loop.'},
  ];
  const ledger = [{file: 'shorts/x/stills/a.jpg', label: 'A'}, {file: 'shorts/x/stills/b.jpg', label: 'B'}];
  const plan: FunFactsPlan = {
    design: 'v2',
    hook: {lines: ['hook'], headline: 'कितना कमाया था?', still: {src: 'shorts/x/stills/a.jpg'}},
    facts: [{lines: ['f1'], headline: 'f', still: {src: 'shorts/x/stills/b.jpg'}}],
    payoff: {lines: ['payoff'], headline: 'p'},
    loop: {lines: ['loop']},
  };
  const held = lintPlan(plan, lines, ledger).map((i) => i.message).join('\n');
  assert.match(held, /hook on one still/);
  const cut = lintPlan({...plan, hook: {...plan.hook, cuts: [{src: 'shorts/x/stills/b.jpg', word: 'करोड़'}]}}, lines, ledger).map((i) => i.message).join('\n');
  assert.doesNotMatch(cut, /hook on one still/);
  const bad = lintPlan({...plan, hook: {...plan.hook, cuts: [{src: 'shorts/x/stills/c.jpg', word: 'नहीं-है'}]}}, lines, ledger);
  assert.match(bad.map((i) => i.message).join('\n'), /hook cut word "नहीं-है" is not in line "hook"/);
  assert.match(bad.map((i) => i.message).join('\n'), /c\.jpg is not in stills\.json/);
});

// "Did you know?" Short: the script structure and its lint.
//
// Language: Hinglish as people talk, not textbook Hindi. English for film words, reactions and
// numbers people say in English (director, villain, box office, "seriously", years); Hindi for
// the glue. "इस film का villain actually किसी और का था" — not "इस चलचित्र के खलनायक की भूमिका…".
// Captions show the line as written; the voice still gets Devanagari via toSpoken().
//
// Story shape: Hook → Setup → Tension → Payoff (→ loop). One question, answered last.
//   hook     ≤ 3 s. ONE question or claim (famous name, number, year). Opens the loop the payoff closes.
//            No greeting, no channel name, no "आज हम बात करेंगे".
//   setup    One fact: just enough context to make the hook matter. Never contains the answer.
//   tension  1–2 facts that push toward the answer through a turn: पर / लेकिन / फिर भी / मना किया.
//            Every line moves toward the hook's answer; a side fact (box office, a trivia tangent) is cut.
//   fact     Legacy role (counts as a fact beat). `reveal` may follow any fact beat for the punch.
//   promise  Deprecated: in channel data it leaked the answer at ~3 s (Wasseypur, Mughal-e-Azam).
//   payoff   The answer to the exact hook question, in the last 3–5 s.
//   take     One first-person line of the owner's real opinion, after the payoff. Adds no fact, needs no source.
//   loop     The last line. It echoes the hook's words unless the script's `ending` says otherwise.
//   cta      Optional, very short, and only after the loop; prefer the pinned comment/description.
//
// Target 28–36 s. Visual change every 2–4 s, a new beat every 5–9 s.
//
// That order is one shape of six. A script that exports `shape` (./shapes.ts) is also checked for its
// shape, its take line, the channel voice, and (in `short lint`) against the Shorts made just before it.
import {estimateDuration, LEAD_IN, LINE_GAP, type LineRole, type ScriptLine} from '../timeline';
import {toSpoken} from '../../speech';
import {SOUNDS} from '../../delivery';
import type {FunFactsPlan, StillRef} from './FunFactsShort';
import {lintShape, lintVoice, type Ending, type ShapeId} from './shapes';

// Formal/textbook words that make a Short sound like a news bulletin, with what people say.
export const PURIST: Record<string, string> = {
  निर्देशक: 'director', निर्माता: 'producer', अभिनेता: 'actor', अभिनेत्री: 'actress', दर्शक: 'audience', दर्शकों: 'audience',
  चलचित्र: 'film', पटकथा: 'script', दृश्य: 'scene', संगीत: 'music', पुरस्कार: 'award', प्रसिद्ध: 'famous', लोकप्रिय: 'popular',
  सफलता: 'success', असफल: 'flop', सर्वश्रेष्ठ: 'best', सर्वाधिक: 'सबसे ज़्यादा', अत्यंत: 'बहुत', अत्यधिक: 'बहुत ज़्यादा', किंतु: 'लेकिन', परंतु: 'पर',
  तथा: 'और', एवं: 'और', अतः: 'तो', यद्यपि: 'हालाँकि', कदाचित: 'शायद', तत्पश्चात: 'उसके बाद', आरंभ: 'शुरू', प्रारंभ: 'शुरू', समाप्त: 'ख़त्म',
  प्रथम: 'पहला / first', द्वितीय: 'दूसरा', वर्ष: 'साल', विश्व: 'world / दुनिया', अद्भुत: 'कमाल', रोचक: 'interesting', तथ्य: 'fact', तथ्यों: 'facts',
  उपरांत: 'बाद', पश्चात: 'बाद', हेतु: 'के लिए', द्वारा: 'ने', संभवतः: 'शायद', वास्तव: 'actually', निश्चित: 'pakka', जानकारी: 'पता',
};

export type Issue ={level: 'error' | 'warn'; line?: string; message: string};

const words = (text: string) => text.split(/\s+/).filter(Boolean);
const stem = (w: string) => w.replace(/[^\p{L}\p{N}\p{M}]/gu, '').toLowerCase();
const DEVANAGARI = /[ऀ-ॿ]/;

// Finite verbs and auxiliaries. A fact line of 3+ Hindi words with none of these anywhere reads like a
// telegram ("Maratha Light Infantry के साथ तीन साल training.") instead of a spoken sentence.
const VERBS = new Set(`है हैं था थे थी थीं हो होता होती होते हुआ हुई हुए किया किए कीं ली लिया लिए दी दिया दिए गया गए गई गयी गईं
 रहा रहे रही सकता सकते सकी सका पाया पाए मिला मिली मिले बना बनी बने बनाई बनाया आया आई आए आएगा जाता जाती जाते करता करते करती करो
 लगा लगी लगे कहा बोला बोले पड़ा पड़ी चाहिए निकला निकली निकले पहुँचे पहुँचा पहुँची छोड़ा छोड़ी छोड़े चला चली चले जीता जीती जीते
 हारा हारी हारे देखा देखी देखे सुना सुनी लौटे लौटा भेजा भेजी उठा उठी गिरा गिरी मरा रखा रखी बदला बदली बिका बिकी चलेगा
 लिखा लिखी लिखे सकीं सकें सके बताया बताई माना मानी गाया गाई खेला खेली दिखा दिखाई दिखाया कमाया कमाए कमाई चुना चुनी बिताए बिताया`.split(/\s+/));

// Singular masculine verb forms. With `honorific`, a real person (an elder, a tribute subject) gets
// the respectful plural: "Kargil गए थे", not "Kargil गया था".
const SINGULAR: Record<string, string> = {
  गया: 'गए', था: 'थे', रहा: 'रहे', करता: 'करते', जाता: 'जाते', आया: 'आए', बोला: 'बोले', चला: 'चले', सकता: 'सकते', सका: 'सके',
  देता: 'देते', लेता: 'लेते', रहता: 'रहते', लौटा: 'लौटे', पहुँचा: 'पहुँचे', जीता: 'जीते', हारा: 'हारे', निकला: 'निकले',
};

/** Roles that make a fact beat (one picture, one claim, one source). */
export const FACT_ROLES: LineRole[] = ['setup', 'tension', 'fact'];

// Turn words that keep the question open: an obstacle, a refusal, a contradiction.
const TURN = /(^|[\s,.?!])(पर|लेकिन|मगर|फिर भी|बावजूद|फिर|तभी|अचानक|मना|नहीं|but|until|then)(?=[\s,.?!]|$)/iu;

// Names and numbers a payoff reveals. Seen before the tension line, they give the answer away.
const answerTokens = (text: string) => [
  ...(text.match(/\d[\d,.]*/g) ?? []).filter((n) => n.replace(/\D/g, '').length >= 2 && !/^(19|20)\d\d$/.test(n)),
  ...(text.match(/\b[A-Z][a-zA-Z-]{2,}\b/g) ?? []),
];

export type LintOptions = {
  /** The Short is about a real person who should be spoken of respectfully (plural verbs). */
  honorific?: boolean;
  /** A tribute or tragedy: no mascot cameos. */
  tribute?: boolean;
  /** The script's shape (./shapes.ts). Set: the shape, take and channel-voice checks run too. */
  shape?: ShapeId;
  /** How the last line ends the Short (default `echo`). */
  ending?: Ending;
  /** Other viewer-facing text checked for the channel voice: title, description. */
  text?: Record<string, string | undefined>;
};

/** Grammar checks for one line: verbless fact clauses, bare English verbs, and honorific agreement. */
export function lintGrammar(line: ScriptLine, options: LintOptions = {}): Issue[] {
  const issues: Issue[] = [];
  const warn = (message: string) => issues.push({level: 'warn', line: line.id, message});
  if (FACT_ROLES.includes(line.role!) || line.role === 'reveal' || line.role === 'promise') {
    // Line-level: one elliptical clause ("साढ़े तीन करोड़ का budget") is fine after a full sentence.
    const ws = words(line.text).map(stem);
    if (ws.filter((w) => DEVANAGARI.test(w)).length >= 3 && !ws.some((w) => VERBS.has(w)))
      warn(`No Hindi verb anywhere in the line. Say at least one clause as a full sentence ("… training ली", "… शुरू की"), not a telegram`);
  }
  // "खुद directed." — an English past tense with no Hindi helper. Hinglish puts the helper on the stem: "direct की".
  for (const m of line.text.matchAll(/\b([A-Za-z]+ed)\s*(?=[.?!,;]|$)/g))
    warn(`"${m[1]}" ends the clause as an English past tense; use the stem + Hindi helper ("${m[1].replace(/e?d$/, '')} की / किया")`);
  if (options.honorific) {
    // Clause by clause, skipping constructions where a singular verb is correct: ergative "ने"
    // (agrees with the object), passives ("दिया गया") and impersonal "कहा जाता" / "का कहना".
    const agreeing = /(^|\s)ने(\s|$)|दिया गया|किया गया|कहा जाता|का कहना/;
    const found = line.text.split(/[.?!;,]+/).filter((c) => !agreeing.test(c)).flatMap((c) => words(c).map(stem)).filter((w) => SINGULAR[w]);
    if (found.length) warn(`Honorific Short: ${found.map((w) => `${w} → ${SINGULAR[w]}`).join(', ')} (use plural for the person, unless the subject is a thing)`);
  }
  return issues;
}

export function lintFunFacts(all: ScriptLine[], sources: {url: string}[], lexicon: Record<string, string> = {}, options: LintOptions = {}): Issue[] {
  // The take is an opinion, not a story beat: the structure checks run without it.
  const lines = all.filter((l) => l.role !== 'take');
  const issues: Issue[] = [];
  const err = (message: string, line?: string) => issues.push({level: 'error', line, message});
  const warn = (message: string, line?: string) => issues.push({level: 'warn', line, message});
  const roles = lines.map((l) => l.role);
  const of = (role: LineRole) => lines.filter((l) => l.role === role);

  const missing = lines.filter((l) => !l.role);
  if (missing.length) err(`Every line needs a role (${missing.map((l) => l.id).join(', ')})`);
  if (roles[0] !== 'hook') err('First line must be the hook');
  const hook = lines[0];
  if (hook) {
    const secs = estimateDuration(hook.text);
    if (words(hook.text).length > 10 || secs > 4) warn(`Hook runs ~${secs.toFixed(1)} s; land it in about 3 s (≤ 10 words)`, hook.id);
    // Whole words only: "Hindi…" or "Highest…" is not a greeting.
    if (/^(?:नमस्ते|hello|hi|दोस्तों|आज हम|welcome)(?![\p{L}\p{M}])/iu.test(hook.text.trim())) err('Hook opens with a greeting/intro; open on the fact', hook.id);
    if (!options.shape && !/[?…]|\.\.\.|\d/.test(hook.text)) warn('Hook has no question, number or trailing tease; make it specific and open a loop', hook.id);
  }
  if (of('hook').length > 2) warn('More than two hook lines; the hook is one breath');
  for (const p of of('promise')) warn('Drop the promise line: in channel data it gave the answer away by ~3 s. Open with a setup fact instead', p.id);
  const facts = lines.filter((l) => FACT_ROLES.includes(l.role!));
  // Story-shaped scripts (setup → tension) need only two beats; padding them to three adds a side fact.
  const story = lines.some((l) => l.role === 'setup' || l.role === 'tension');
  const [minFacts, maxFacts] = story ? [2, 4] : [3, 5];
  if (facts.length < minFacts || facts.length > maxFacts) err(`Use ${minFacts}–${maxFacts} fact beats${story ? ' (setup + tension)' : ''} (found ${facts.length})`);
  const lastFact = Math.max(...FACT_ROLES.map((r) => roles.lastIndexOf(r)));
  if (!of('payoff').length) err('Add a payoff line that closes the hook');
  if (!of('loop').length) err('Add a loop line (the last line; it echoes the hook unless `ending` says otherwise)');
  if (roles.lastIndexOf('payoff') >= 0 && roles.lastIndexOf('payoff') < lastFact) err('Payoff must come after the last fact');
  const loopAt = roles.indexOf('loop');
  if (loopAt >= 0 && lines.slice(loopAt + 1).some((l) => l.role !== 'cta')) err('Only a cta may follow the loop');
  if (roles.slice(0, -1).includes('cta') && roles.lastIndexOf('cta') < lines.length - 1) err('cta belongs at the very end');
  for (const [i, l] of lines.entries()) if (l.role === 'reveal' && ![...FACT_ROLES, 'reveal'].includes(roles[i - 1] ?? 'cta')) warn('reveal should follow its fact', l.id);

  // Hook → Setup → Tension → Payoff. The best-retained Shorts (Sholay 57% stayed) ask one question and
  // put an obstacle in the middle; the weakest leaked the answer early or drifted off the question.
  if (of('setup').length || of('tension').length) {
    if (roles[1] !== 'setup') warn('The line after the hook should be the setup (one line of context)', lines[1]?.id);
    if (of('setup').length > 1) warn('One setup line; move the rest into tension or cut it');
    if (!of('tension').length) err('Add a tension line: the obstacle or turn that keeps the question open');
    // With a shape, the turn is judged in review (but / therefore), not by a keyword: the keyword rule gave 42 of 49 lines opening on "पर".
    if (!options.shape) for (const t of of('tension')) if (!TURN.test(t.text)) warn('Tension line has no turn (पर / लेकिन / फिर भी / मना / नहीं); make the obstacle explicit', t.id);
  } else if (!facts.slice(1).some((l) => TURN.test(l.text)))
    warn('No turn in the middle (पर / लेकिन / फिर भी / मना). Use roles setup → tension and put an obstacle before the payoff');
  const payoff = of('payoff')[0];
  if (payoff && hook) {
    const inHook = new Set(answerTokens(hook.text).map(stem));
    const firstTension = roles.findIndex((r) => r === 'tension');
    const early = lines.slice(1, firstTension > 0 ? firstTension : 2).filter((l) => l.role !== 'reveal');
    const leaked = answerTokens(payoff.text).filter((t) => !inHook.has(stem(t)) && early.some((l) => l.text.includes(t)));
    if (leaked.length) warn(`The answer leaks before the tension: ${[...new Set(leaked)].join(', ')} appears in the setup. Hold it for the payoff`, payoff.id);
  }

  const loop = of('loop')[0];
  if (hook && loop && (options.ending ?? 'echo') === 'echo') {
    const hookWords = new Set(words(hook.text).map(stem).filter((w) => [...w].length > 2));
    const shared = words(loop.text).map(stem).filter((w) => hookWords.has(w));
    if (!shared.length) warn('Loop line shares no key word with the hook; echo the hook so the restart lands', loop.id);
  }

  for (const l of lines.filter((x) => FACT_ROLES.includes(x.role!) || x.role === 'payoff')) {
    const refs = l.source === undefined ? [] : Array.isArray(l.source) ? l.source : [l.source];
    if (!refs.length) err('Fact needs a source index', l.id);
    for (const r of refs) if (!sources[r]) err(`Source ${r} does not exist`, l.id);
  }
  for (const l of all) {
    const secs = estimateDuration(l.text);
    if (secs > 9) warn(`~${secs.toFixed(1)} s in one line; split it so the picture can change`, l.id);
    const spoken = toSpoken(l.text, l.say, lexicon);
    if (spoken.unknown.length) warn(`Voice will guess at: ${spoken.unknown.join(', ')}. Add to LEXICON or set \`say\``, l.id);
  }
  for (const l of all) {
    if (l.text.includes('|') || l.say?.includes('|')) err('Use "." as the sentence mark, never "|"', l.id);
    if (l.text.includes('।')) warn('Use "." instead of "।" (shown as is, read as a full stop)', l.id);
    if (!l.en) warn('No English draft (en). Write the line in English first, then translate to Hinglish', l.id);
    issues.push(...lintGrammar(l, options));
    const formal = words(l.text).map(stem).filter((w) => PURIST[w]);
    if (formal.length) warn(`Sounds like textbook Hindi: ${formal.map((w) => `${w} → ${PURIST[w]}`).join(', ')}`, l.id);
    for (const c of l.delivery?.cues ?? []) if (!l.text.includes(c.word)) err(`audio cue word "${c.word}" is not in the line`, l.id);
    for (const s of l.delivery?.sfx ?? []) {
      if (!l.text.includes(s.word)) err(`sfx word "${s.word}" is not in the line`, l.id);
      if (!SOUNDS.includes(s.sound)) err(`Unknown sound ${s.sound}; use one of ${SOUNDS.join(', ')}`, l.id);
    }
  }
  const total = all.reduce((n, l) => n + estimateDuration(l.text) + LINE_GAP, LEAD_IN);
  // Channel data (Oct 2026): 28–32 s Shorts held 45–59% viewed; 42–47 s ones held 34–53%.
  if (total > 36) warn(`Estimated ${total.toFixed(0)} s; this channel's best Shorts run 28–32 s. Cut a side fact or tighten lines`);
  if (total < 20) warn(`Estimated ${total.toFixed(0)} s; too thin for 3+ facts`);
  if (options.shape) issues.push(...lintShape(all, options.shape, options.ending), ...lintVoice(all, options.text));
  return issues;
}

/** One entry of `public/shorts/SLUG/stills/stills.json`, written by `npm run short -- still`. */
export type LedgerEntry = {file: string; label: string; credit?: string; sourceUrl?: string; rights?: string};

/**
 * Design and provenance checks for a fun-facts plan: every still is in the ledger, on-screen year tags
 * agree with the ledger label, and no beat holds one picture with nothing else changing for too long.
 */
export function lintPlan(plan: FunFactsPlan, lines: ScriptLine[], ledger: LedgerEntry[], options: LintOptions = {}): Issue[] {
  const issues: Issue[] = [];
  const byId = new Map(lines.map((l) => [l.id, l]));
  const byFile = new Map(ledger.map((e) => [e.file, e]));
  const check = (still: StillRef | undefined, where: string) => {
    if (!still?.src) return;
    const entry = byFile.get(still.src);
    if (!entry) {
      issues.push({level: 'error', line: where, message: `${still.src} is not in stills.json; download it with \`npm run short -- still\` so source, credit and rights are recorded`});
      return;
    }
    if (still.year !== undefined) {
      const years: string[] = entry.label.match(/\b(1[89]\d\d|20\d\d)\b/g) ?? [];
      if (!years.includes(String(still.year)))
        issues.push({level: 'warn', line: where, message: `Tag says ${still.year} but the ledger label "${entry.label}" ${years.length ? `says ${years.join('/')}` : 'has no year'}; check the photo's own date (signage, source caption) or drop the year`});
    }
  };
  // Anchors are looked up with clock().word() at render time, which throws; catch them here instead.
  const anchor = (lineId: string | undefined, word: string | undefined, where: string, what: string) => {
    if (!lineId) return;
    const line = byId.get(lineId);
    if (!line) return issues.push({level: 'error', line: where, message: `${what} points at unknown line "${lineId}"`});
    if (word !== undefined && !line.text.split(/\s+/).some((w) => w.includes(word)))
      issues.push({level: 'error', line: where, message: `${what} word "${word}" is not in line "${lineId}"`});
  };
  const beats: {lines: string[]; pop?: {line?: string; word: string}}[] = [plan.hook, ...plan.facts, plan.payoff, ...(plan.take ? [plan.take] : []), plan.loop];
  const takeLine = lines.find((l) => l.role === 'take');
  if (takeLine && !beats.some((b) => b.lines.includes(takeLine.id)))
    issues.push({level: 'warn', line: takeLine.id, message: 'The take line is in no beat of the plan; add `take: {lines: [\'' + takeLine.id + '\'], headline: …}` so the picture changes when the opinion starts'});
  if (plan.take && plan.design !== 'v2') issues.push({level: 'warn', line: plan.take.lines[0], message: 'The `take` beat is drawn in design v2 only'});
  for (const b of beats) for (const id of b.lines) anchor(id, undefined, b.lines[0] ?? id, 'Plan');
  for (const b of beats) if (b.pop) anchor(b.pop.line ?? b.lines[0], b.pop.word, b.lines[0], 'pop');
  for (const fact of plan.facts) {
    for (const cut of fact.cuts ?? []) anchor(cut.line ?? fact.lines[0], cut.word, fact.lines[0], 'cut');
    if (fact.reveal) {
      anchor(fact.reveal.line, undefined, fact.lines[0], 'reveal');
      if (!fact.lines.includes(fact.reveal.line)) issues.push({level: 'error', line: fact.lines[0], message: `reveal line "${fact.reveal.line}" is not one of this beat's lines`});
    }
  }
  for (const cut of plan.loop.cuts ?? []) anchor(cut.line ?? plan.loop.lines[0], cut.word, plan.loop.lines[0], 'cut');
  // Every ledger entry is credited in the description; an unused one credits an image the video never shows.
  const used = new Set([plan.hook.still?.src, ...(plan.hook.cuts ?? []).map((c) => c.src), plan.payoff.still?.src, ...(plan.payoff.cuts ?? []).map((c) => c.src), plan.take?.still?.src, ...(plan.take?.cuts ?? []).map((c) => c.src), ...(plan.loop.cuts ?? []).map((c) => c.src), ...plan.facts.flatMap((f) => [f.still?.src, f.versus?.top.src, f.versus?.bottom.src, ...(f.cuts ?? []).map((c) => c.src)])].filter(Boolean));
  for (const e of ledger) if (!used.has(e.file)) issues.push({level: 'warn', message: `${e.file} is in stills.json but not used in the plan; remove it so the description does not credit it`});
  check(plan.hook.still, plan.hook.lines[0]);
  for (const cut of plan.hook.cuts ?? []) {
    anchor(cut.line ?? plan.hook.lines[0], cut.word, plan.hook.lines[0], 'hook cut');
    check(cut, plan.hook.lines[0]);
  }
  if (plan.hook.cuts?.length && plan.design !== 'v2') issues.push({level: 'warn', line: plan.hook.lines[0], message: 'Hook `cuts` are drawn in design v2 only; set `design: \'v2\'` or remove them'});
  // The same rule as the fact beats, for the seconds where the viewer decides to stay: one held picture is a slide.
  const hookSecs = plan.hook.lines.reduce((n, id) => n + estimateDuration(byId.get(id)?.text ?? ''), 0);
  if (plan.design === 'v2' && hookSecs > 3 && !plan.hook.cuts?.length && !plan.hook.pop && !plan.hook.react)
    issues.push({level: 'warn', line: plan.hook.lines[0], message: `~${hookSecs.toFixed(1)} s hook on one still with nothing else changing; add a hook \`cuts\` print or a \`pop\` on a spoken word`});
  check(plan.payoff.still, plan.payoff.lines[0]);
  for (const cut of plan.payoff.cuts ?? []) {
    anchor(cut.line ?? plan.payoff.lines[0], cut.word, plan.payoff.lines[0], 'payoff cut');
    check(cut, plan.payoff.lines[0]);
  }
  if (plan.take) {
    check(plan.take.still, plan.take.lines[0]);
    for (const cut of plan.take.cuts ?? []) {
      anchor(cut.line ?? plan.take.lines[0], cut.word, plan.take.lines[0], 'take cut');
      check(cut, plan.take.lines[0]);
    }
  }
  // On-screen grammar: the hook headline is the first thing a viewer reads, and a question without a
  // verb ("Mr. India / Amitabh की?") reads as broken Hindi. Labels and answers ("Danny / Denzongpa") are fine.
  const hasVerb = (t: string) => words(t.replace(/\n/g, ' ')).map(stem).some((w) => VERBS.has(w));
  const headlines: [string, string, boolean][] = [
    [plan.hook.headline, plan.hook.lines[0], true],
    ...plan.facts.flatMap((f) => [[f.headline, f.lines[0], false], ...(f.reveal ? [[f.reveal.headline, f.lines[0], false]] : [])] as [string, string, boolean][]),
    [plan.payoff.headline, plan.payoff.lines[0], false],
    ...(plan.take ? [[plan.take.headline, plan.take.lines[0], false] as [string, string, boolean]] : []),
  ];
  for (const [text, where, isHook] of headlines) {
    if (hasVerb(text)) continue;
    const flat = text.replace(/\n/g, ' / ');
    if (isHook) issues.push({level: 'warn', line: where, message: `Hook headline "${flat}" has no verb. Write it as a short spoken sentence ("Mr. India पहले Amitabh को मिली थी?"), not a label`});
    else if (text.trim().endsWith('?')) issues.push({level: 'warn', line: where, message: `Question headline "${flat}" has no verb; add one or make it a plain label`});
  }
  const reacts = [plan.hook, ...plan.facts, plan.payoff, ...(plan.take ? [plan.take] : [])].filter((b) => b.react);
  for (const b of reacts) anchor(b.react!.line ?? b.lines[0], b.react!.word, b.lines[0], 'react');
  if (plan.design === 'v2') {
    const cameos = reacts.length;
    if (cameos > 3) issues.push({level: 'warn', message: `${cameos} mascot cameos; keep it to 3 so the reactions still land`});
    if (cameos && options.tribute) issues.push({level: 'warn', message: 'Mascot cameos on a tribute Short; remove the `react` cues'});
    let prev: string | undefined;
    for (const f of plan.facts) {
      const where = f.lines[0];
      const layout = f.layout ?? (f.cuts?.length ? 'stack' : 'print');
      if (layout === prev) issues.push({level: 'warn', line: where, message: `Same layout (${layout}) as the previous beat; vary it so the Short doesn't feel templated`});
      prev = layout;
      if (layout === 'number' && !f.number) issues.push({level: 'error', line: where, message: 'layout "number" needs a `number` spec'});
      if (layout === 'versus' && !f.versus) issues.push({level: 'error', line: where, message: 'layout "versus" needs a `versus` spec'});
      if (layout === 'ticket' && !f.ticket) issues.push({level: 'error', line: where, message: 'layout "ticket" needs a `ticket` spec'});
      if (f.number) anchor(f.number.line ?? where, f.number.word, where, 'number');
      if (f.ticket) anchor(f.ticket.line ?? where, f.ticket.word, where, 'ticket');
      if (f.versus?.top.word) anchor(f.versus.top.line ?? where, f.versus.top.word, where, 'versus top');
      if (f.versus?.bottom.word) anchor(f.versus.bottom.line ?? where, f.versus.bottom.word, where, 'versus bottom');
      check(f.versus?.top, where);
      check(f.versus?.bottom, where);
    }
  }
  for (const fact of plan.facts) {
    const where = fact.lines[0];
    check(fact.still, where);
    for (const cut of fact.cuts ?? []) check(cut, where);
    const secs = fact.lines.reduce((n, id) => n + estimateDuration(byId.get(id)?.text ?? ''), 0);
    const changes = (fact.cuts?.length ?? 0) + (fact.pop ? 1 : 0) + (fact.reveal ? 1 : 0) + (fact.number || fact.versus || fact.ticket ? 1 : 0);
    if (secs > 6 && changes === 0)
      issues.push({level: 'warn', line: where, message: `~${secs.toFixed(0)} s on one still with no cut, pop or reveal; add a \`cuts\` print or a \`pop\` so the picture changes every 2–4 s`});
  }
  return issues;
}

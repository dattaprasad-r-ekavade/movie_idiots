// Script shapes, the take line, channel-voice checks and the variety check for the Shorts.
//
// Why: by Nov 2026 all 46 Shorts since 18 Oct used one line order (hook? → setup → "पर…" → payoff →
// echo), one voice arc and no first-person line. YouTube does not monetise channels whose videos look
// "made with a template" or "feel repetitive … after watching several videos in a row", and asks for
// "the creator's original, authentic insights or perspective" (channel monetization policies). A script
// that exports `shape` opts in to these checks; older scripts are left as they are.
//
// The checks look at form only. Whether each line causes the next (but / therefore) and whether the
// take is worth saying is judged in /review-short against docs/channel-voice.md.
import {estimateDuration, type ScriptLine} from '../timeline';
import type {Issue} from './fun-facts';

export type ShapeId = 'question' | 'statement' | 'versus' | 'story' | 'myth' | 'take';
/** How the last line ends the Short. `echo` repeats the hook (the only ending before Nov 2026). */
export type Ending = 'echo' | 'ask' | 'twist' | 'tease';

export const SHAPES: Record<ShapeId, {hook: 'question' | 'statement' | 'either'; lines: string; use: string}> = {
  question: {
    hook: 'question',
    lines: 'hook (a question the viewer cannot answer) → setup → tension → payoff → take → last line',
    use: 'A real open question. Not for a yes/no question whose answer is "yes".',
  },
  statement: {
    hook: 'statement',
    lines: 'hook (the answer, said as a fact) → setup (how) → tension (the catch) → payoff (what it means) → take → last line',
    use: 'The answer is "yes" or one big number. Say it first; the Short is about how, and the catch.',
  },
  versus: {
    hook: 'either',
    lines: 'hook (A against B) → setup (A) → tension (B) → payoff (what decides it) → take → last line',
    use: 'Clashes, comparisons, before and after.',
  },
  story: {
    hook: 'either',
    lines: 'hook → setup (who wants what) → tension (but …) → tension (so …) → payoff (how it ended) → take → last line',
    use: 'One person and one decision. Each line causes the next.',
  },
  myth: {
    hook: 'statement',
    lines: 'hook (what everyone believes) → setup (why) → tension (what is wrong with it) → payoff (the real version) → take → last line',
    use: 'A well-known "fact" that is wrong or half true.',
  },
  take: {
    hook: 'either',
    lines: 'hook → take (the opinion, as line 2) → setup → tension (the best argument against it) → payoff (why the take stands) → last line (ask)',
    use: 'The opinion is the Short. The facts are its evidence.',
  },
};

export const ENDINGS: Record<Ending, string> = {
  echo: 'Repeats the hook so the restart feels continuous.',
  ask: 'A question to the viewer that the comments can answer.',
  twist: 'One more sourced fact that changes how the payoff reads.',
  tease: 'Points at a related Short or the next part.',
};

const words = (text: string) => text.split(/\s+/).filter(Boolean);
const firstWord = (text: string) => text.trim().split(/[\s,.!?…]+/)[0] ?? '';
const isQuestion = (text: string) => text.trim().endsWith('?');

const FIRST_PERSON = /(^|[\s,.'"“])(मैं|मैंने|मुझे|मेरा|मेरी|मेरे|I|I'm|my|My)(?=[\s,.?!'"”]|$)/u;
const ADDRESS = /(^|[\s,.'"“])(आप|आपको|आपका|आपकी|तुम|तुम्हें|बताओ|बताइए|बोलो|idiots|comment|comments)(?=[\s,.?!'"”]|$)/iu;
const VERSUS = /(^|\s)(vs\.?|बनाम|टक्कर|टकराएगी|टकराएगा|भिड़|या|against)(?=[\s,.?!]|$)/iu;
const THEREFORE = /(^|[\s,.])(इसलिए|तो|आख़िर|आखिर|नतीजा|so|therefore)(?=[\s,.?!]|$)/iu;
const CORRECTION = /(^|[\s,.])(नहीं|गलत|ग़लत|असल|सच|actually)(?=[\s,.?!]|$)/iu;

/** Shape, take and ending checks for a script that exports `shape`. `lines` is the full script. */
export function lintShape(lines: ScriptLine[], shape: ShapeId, ending: Ending = 'echo'): Issue[] {
  const issues: Issue[] = [];
  const err = (message: string, line?: string) => issues.push({level: 'error', line, message});
  const warn = (message: string, line?: string) => issues.push({level: 'warn', line, message});
  const spec = SHAPES[shape];
  if (!spec) return [{level: 'error', message: `Unknown shape "${shape}"; use one of ${Object.keys(SHAPES).join(', ')}`}];
  const hook = lines[0];
  const body = lines.filter((l) => l.role !== 'hook' && l.role !== 'take');

  if (hook) {
    if (spec.hook === 'question' && !isQuestion(hook.text)) warn(`Shape "${shape}" opens on a question; this hook is a statement`, hook.id);
    if (spec.hook === 'statement' && isQuestion(hook.text)) warn(`Shape "${shape}" opens on a statement: say it as a fact, without the "?"`, hook.id);
    if (shape === 'versus' && !VERSUS.test(hook.text)) warn('A versus hook names both sides (A vs B, "या", "बनाम", "टक्कर")', hook.id);
  }
  if (shape === 'story' && !body.some((l) => THEREFORE.test(l.text))) warn('A story needs a consequence after the turn ("इसलिए", "तो", "आख़िर में"): but … therefore …, not and then');
  if (shape === 'myth' && !body.some((l) => CORRECTION.test(l.text))) warn('A myth Short must say what is wrong with the belief ("नहीं", "असल में", "सच ये है")');

  // The take: one first-person line of the owner's real opinion. It adds no fact.
  const takes = lines.filter((l) => l.role === 'take');
  if (!takes.length) warn('No take line. Add one first-person sentence of the owner\'s opinion (role "take"); offer options, never invent it (docs/channel-voice.md)');
  if (takes.length > 1) err('One take line only', takes[1].id);
  const take = takes[0];
  if (take) {
    const at = lines.indexOf(take);
    const payoffAt = lines.findIndex((l) => l.role === 'payoff');
    if (shape === 'take' ? at !== 1 : payoffAt >= 0 && at < payoffAt)
      warn(shape === 'take' ? 'In shape "take" the opinion is line 2, right after the hook' : 'The take comes after the payoff (only shape "take" puts it early)', take.id);
    if (!FIRST_PERSON.test(take.text)) warn('The take is not in the first person ("मुझे लगता है", "मेरे हिसाब से"); an opinion needs a speaker', take.id);
    const stated = lines.filter((l) => l !== take).map((l) => l.text).join(' ');
    const added = (take.text.match(/\d[\d,.]*/g) ?? []).filter((n) => n.replace(/\D/g, '').length >= 2 && !stated.includes(n));
    if (added.length) warn(`The take adds a number no sourced line states (${added.join(', ')}); a take is an opinion, facts stay in the sourced lines`, take.id);
    if (estimateDuration(take.text) > 6) warn('Take runs long; one sentence and one reason', take.id);
    if (!take.approved) warn('Take is not approved by the owner yet (set `approved: true` on the line after they pick or edit it). ElevenLabs voicing is blocked until then', take.id);
  }

  const last = lines.filter((l) => l.role === 'loop')[0];
  if (last) {
    if (ending === 'ask' && (!isQuestion(last.text) || !ADDRESS.test(last.text))) warn('Ending "ask" is a question put to the viewer ("आप बताओ …?", "साथी idiots, …?")', last.id);
    if (ending === 'twist' && last.source === undefined) err('Ending "twist" states one more fact; give the last line a source index', last.id);
    if (shape === 'take' && ending === 'echo') warn('Shape "take" ends better on `ending: \'ask\'`: the viewer answers the opinion', last.id);
  }
  return issues;
}

/** True when the script has no take, or its take is approved. Paid voicing checks this. */
export const takeApproved = (lines: ScriptLine[]) => lines.filter((l) => l.role === 'take').every((l) => l.approved === true);

// ---------- channel voice (docs/channel-voice.md) ----------

const CRINGE: [RegExp, string][] = [
  [/यकीन नहीं/u, 'fake excitement ("यकीन नहीं करोगे")'],
  [/होश उड़/u, 'fake excitement ("होश उड़ जाएँगे")'],
  [/दिल थाम/u, 'fake excitement ("दिल थाम के")'],
  [/खुलासा/u, 'tabloid word ("खुलासा")'],
  [/shocking|you won'?t believe|mind[- ]?blow/i, 'clickbait English'],
  [/दोस्तों/u, '"दोस्तों"; the channel says "साथी idiots", once'],
  [/like.{0,20}share.{0,20}subscribe/i, 'asking for likes'],
];
const HEDGE = /reportedly|के मुताबिक़?|कहा जाता|(^|\s)reports?(\s|$)/iu;
const OFF_LIMITS = /(^|[\s,.])(BJP|Congress|कांग्रेस|भाजपा|सरकार|मंत्री|चुनाव|election|Hindu|Muslim|हिंदू|मुस्लिम|धर्म|मज़हब|secular)(?=[\s,.?!]|$)/iu;
/** The owner's own phrases. Seasoning: one in a Short, and not in two Shorts in a row. */
export const SIGNATURE: [string, RegExp][] = [['cool', /(^|[\s,.])cool(?=[\s,.?!]|$)/i], ['सही है', /सही है/u], ['ये चलेगा', /(ये|यह) चलेगा/u]];
const EMOJI = /\p{Extended_Pictographic}/u;
const signaturesIn = (lines: ScriptLine[]) => SIGNATURE.filter(([, re]) => lines.some((l) => re.test(l.text))).map(([name]) => name);

/** Voice checks from docs/channel-voice.md. `extra` is other viewer-facing text (title, description). */
export function lintVoice(lines: ScriptLine[], extra: Record<string, string | undefined> = {}): Issue[] {
  const issues: Issue[] = [];
  const warn = (message: string, line?: string) => issues.push({level: 'warn', line, message});
  for (const l of lines) {
    if (EMOJI.test(l.text)) warn('Emoji in the line; the channel uses none', l.id);
    for (const [re, what] of CRINGE) if (re.test(l.text) && !(l.role === 'cta' && /subscribe/i.test(what))) warn(`Cringe: ${what}`, l.id);
    const off = l.text.match(OFF_LIMITS);
    if (off) warn(`"${off[2]}": politics and religion are off limits for the channel. Keep it only if this is a plain film fact`, l.id);
  }
  for (const [where, text] of Object.entries(extra)) if (text && EMOJI.test(text)) warn(`Emoji in the ${where}; the channel uses none`);
  const hedged = lines.filter((l) => HEDGE.test(l.text));
  if (hedged.length > 2) warn(`${hedged.length} lines hedge ("reportedly", "के मुताबिक"); it reads like a wire report. Name who reported it once, and hedge again only where a different claim needs it`, hedged[2].id);
  const idiots = lines.filter((l) => /idiots/i.test(l.text));
  if (idiots.length > 1) warn('"idiots" address used more than once; once per video', idiots[1].id);
  if (lines[0] && /idiots/i.test(lines[0].text)) warn('The first words are the film, the star or the number; move "साथी idiots" to the take or the last line', lines[0].id);
  const sig = signaturesIn(lines);
  if (sig.length > 1) warn(`More than one signature phrase (${sig.join(', ')}); one in a Short, or they become a formula`);
  return issues;
}

// ---------- variety across Shorts ----------

export type Fingerprint = {
  slug: string;
  /** `facts` is the pre-18 Oct list shape (promise + facts). */
  shape: ShapeId | 'facts';
  hookForm: 'question' | 'statement';
  /** The hook's question word, or "yes/no" for a question without one. */
  hookWord: string;
  /** First word of the first tension line ("पर" in 42 of 49 by Nov 2026). */
  turn: string;
  payoffOpener: string;
  ending: Ending;
  /** Voice tags in line order. */
  arc: string;
  signature: string[];
};

const QUESTION_WORDS = ['क्यों', 'कैसे', 'कितन', 'कौन', 'किस', 'कहाँ', 'कब', 'क्या'];

export function fingerprint(s: {slug: string; lines: ScriptLine[]; shape?: ShapeId; ending?: Ending}): Fingerprint {
  const of = (role: string) => s.lines.find((l) => l.role === role)?.text ?? '';
  const hook = s.lines[0]?.text ?? '';
  const question = isQuestion(hook);
  return {
    slug: s.slug,
    shape: s.shape ?? (s.lines.some((l) => l.role === 'setup' || l.role === 'tension') ? 'question' : 'facts'),
    hookForm: question ? 'question' : 'statement',
    hookWord: question ? QUESTION_WORDS.find((w) => hook.includes(w)) ?? 'yes/no' : '',
    turn: firstWord(of('tension')),
    payoffOpener: firstWord(of('payoff')),
    ending: s.ending ?? 'echo',
    arc: s.lines.map((l) => l.delivery?.emotion ?? l.delivery?.mood ?? '').filter(Boolean).join(' > '),
    signature: signaturesIn(s.lines),
  };
}

/** Compares a new script with the Shorts made just before it (`recent`, newest first). */
export function lintVariety(current: Fingerprint, recent: Fingerprint[]): Issue[] {
  const issues: Issue[] = [];
  const warn = (message: string) => issues.push({level: 'warn', message: `Variety: ${message}`});
  const [prev, prev2] = recent;
  if (!prev) return issues;
  const lastTwo = [prev, prev2].filter(Boolean);
  const sameShape = lastTwo.filter((f) => f.shape === current.shape);
  if (sameShape.length) warn(`shape "${current.shape}" was used in ${sameShape.map((f) => f.slug).join(' and ')}; use a shape for at most one Short in three (${Object.keys(SHAPES).filter((k) => !lastTwo.some((f) => f.shape === k)).join(', ')} are free)`);
  if (current.turn && lastTwo.length === 2 && lastTwo.every((f) => f.turn === current.turn)) warn(`the tension line opens with "${current.turn}" for the third Short in a row; open on the obstacle itself, or use another turn`);
  if (current.arc && lastTwo.some((f) => f.arc === current.arc)) warn(`the voice arc (${current.arc}) is the same as in ${lastTwo.find((f) => f.arc === current.arc)!.slug}; direct each line for what it says, not for its role`);
  if (current.ending === prev.ending) warn(`ending "${current.ending}" again (${prev.slug}); rotate between ${Object.keys(ENDINGS).join(', ')}`);
  if (current.payoffOpener && current.payoffOpener === prev.payoffOpener) warn(`the payoff opens with "${current.payoffOpener}" like ${prev.slug}`);
  if (current.hookWord && lastTwo.length === 2 && lastTwo.every((f) => f.hookWord === current.hookWord)) warn(`third hook in a row built on "${current.hookWord}"`);
  const repeated = current.signature.filter((p) => prev.signature.includes(p));
  if (repeated.length) warn(`"${repeated.join('", "')}" was also in ${prev.slug}; not in two Shorts in a row`);
  return issues;
}

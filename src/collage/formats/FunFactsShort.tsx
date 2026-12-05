// Data-driven "Did you know?" Short. A plan maps script lines to beats; the edit is built
// from clean primitives, film stills and word anchors. Layout (1080×1920):
//   y≈170  kicker / fact badge     y≈260  headline (≤ 2 lines)
//   y≈700  still                   y≈1080 word-stamp (exits)    y≈1400 captions (Shorts UI ≈1540)
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {C} from '../theme';
import {Sfx, clamp} from '../primitives';
import {Backdrop, Callout, FactBadge, FilmStill, Headline, Kicker} from '../clean';
import {Presenter} from '../characters';
import {ShortShell, local, type BeatProps, type ShortProps} from '../shell';
import {funFactsV2, type Layout, type NumberSpec, type Palette, type React_, type Texture, type TicketSpec, type Transition, type VersusSpec} from './v2';

/** A still from `npm run short -- still`, shown as a mounted print. */
export type StillRef = {src?: string; film?: string; year?: number | string; credit?: string; focus?: string; aspect?: number; width?: number; push?: [number, number]};
/** Text that lands on a spoken word: `{line, word, text}` shows `text` when `word` is said. */
export type Pop = {line?: string; word: string; text: string};
/** Another print that drops onto the beat when `word` (in `line`, default the beat's first line) is said. `offset` moves it from centre, in px; `replace` takes the previous print away as it lands. */
export type Cut = StillRef & {line?: string; word: string; offset?: [number, number]; tilt?: number; replace?: boolean};

export type FactBeat = {
  /** Script line IDs in this beat; the first one starts it. */
  lines: string[];
  /** On-screen headline: adds a label, name or number; never repeats the caption. "\n" breaks lines. */
  headline: string;
  accent?: string[];
  still?: StillRef;
  pop?: Pop;
  /** Extra prints stacked on top of `still` on spoken words, so a long beat keeps changing. */
  cuts?: Cut[];
  /** Second headline for the punch line (`reveal` role); swaps in when that line starts. */
  reveal?: {line: string; headline: string; accent?: string[]};
  /** v2: composition for this beat (default `print`, or `stack` when it has `cuts`). */
  layout?: Layout;
  /** v2 `number` layout: big figure that counts up on its word. */
  number?: NumberSpec;
  /** v2 `versus` layout: two prints and a middle label. */
  versus?: VersusSpec;
  /** v2 `ticket` layout: cinema-ticket card. */
  ticket?: TicketSpec;
  /** v2: how the beat enters (default rotates whip, static, slide, cut). */
  transition?: Transition;
  /** v2: mascot cameo reacting on a word (max 3 per Short; none on tributes). */
  react?: React_;
};

export type FunFactsPlan = {
  kicker?: string;
  /** Hook still is sharp from the first frame (channel rule). `blur` > 0 hides it until the payoff; avoid. */
  hook: {lines: string[]; headline: string; accent?: string[]; still?: StillRef; pop?: Pop; blur?: number; react?: React_; /** v2: prints that replace the hook still on spoken words, so the opening is not one held picture. The loop shows `still` again. */ cuts?: Cut[]};
  facts: FactBeat[];
  /** Closes the hook's loop. Reuses the hook still, now sharp, unless it brings its own. */
  payoff: {lines: string[]; headline: string; accent?: string[]; still?: StillRef; pop?: Pop; react?: React_; /** v2: prints that replace the payoff still on spoken words. */ cuts?: Cut[]};
  /**
   * v2: the owner's opinion (script role `take`), on its own beat with a "My take" kicker. It reuses the payoff
   * still unless it brings its own. `after: 'hook'` puts it second (script shape `take`); default is after the payoff.
   */
  take?: {lines: string[]; headline: string; accent?: string[]; still?: StillRef; pop?: Pop; react?: React_; cuts?: Cut[]; kicker?: string; after?: 'hook' | 'payoff'};
  /** The last line(s): the hook frame returns so the restart feels continuous. v2: `headline` replaces the hook headline there (endings other than an echo). */
  loop: {lines: string[]; headline?: string; accent?: string[]; /** v2: prints that replace the hook still on spoken words; end on the hook still so the restart reads as one shot. */ cuts?: Cut[]};
  /** Mascot cameo on the hook and the payoff. */
  mascot?: boolean;
  /** Show "2/4" on fact beats (v1 only; v2 has no counters). */
  numbered?: boolean;
  /** `v2`: layouts per beat, palette, varied transitions, mascot cameos (docs/shorts-redesign.md). */
  design?: 'v1' | 'v2';
  /** v2 palette: a house name (marquee, velvet, newsprint, lagoon) or custom colours. */
  palette?: string | Palette;
  /** v2 backdrop texture; defaults to the palette's. */
  texture?: Texture;
};

const DEFAULT_KICKER = 'Did you know?';

function Top({children}: {children: React.ReactNode}) {
  return <div style={{position: 'absolute', left: 70, right: 70, top: 150, display: 'flex', justifyContent: 'center'}}>{children}</div>;
}
function Title({children}: {children: React.ReactNode}) {
  return <div style={{position: 'absolute', left: 60, right: 60, top: 250, display: 'flex', justifyContent: 'center'}}>{children}</div>;
}
function Stage({children, top = 700}: {children: React.ReactNode; top?: number}) {
  return <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>{children}</div>;
}

function PopAt({pop, c, from, fallbackLine, top}: {pop?: Pop; c: BeatProps['c']; from: number; fallbackLine: string; top: number}) {
  if (!pop) return null;
  const at = local(from)(c.word(pop.line ?? fallbackLine, pop.word));
  // Stamp on the lower third of the still, then leave so it does not sit on later captions or the reveal.
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center', zIndex: 25}}>
        <Callout text={pop.text} at={at} exit={at + 20} size={pop.text.length > 8 ? 90 : 140} bg={C.marigold} color={C.ink} />
      </div>
      <Sfx at={at} src="pop.wav" volume={0.5} />
    </>
  );
}

function HookFrame({plan, c, from, still, settle = false}: BeatProps & {plan: FunFactsPlan; still?: StillRef; settle?: boolean}) {
  const L = local(from);
  const {hook} = plan;
  // On the loop the frame is already "there": no entrance, so the restart reads as one shot.
  // The hook headline is already on the very first frame (it is what stops the scroll).
  const at = settle ? -30 : -20;
  const blur = hook.blur ?? 0;
  // Leave with the hook's last sentence so old text never sits over the next beat. The loop keeps it.
  const out = settle ? undefined : L(c.end(hook.lines[hook.lines.length - 1]));
  return (
    <AbsoluteFill>
      <Top><Kicker text={plan.kicker ?? DEFAULT_KICKER} at={at} exit={out} /></Top>
      <Title><Headline text={hook.headline} accent={hook.accent} at={at + 3} size={100} exit={out} /></Title>
      <Stage>
        {still ? <FilmStill {...still} at={settle ? at : 2} exit={out} blur={blur} tilt={-1.5} credit={undefined} film={undefined} year={undefined} /> : null}
      </Stage>
      <PopAt pop={hook.pop} c={c} from={from} fallbackLine={hook.lines[0]} top={1080} />
      {plan.mascot && !settle && <Presenter at="bottom-right" width={230} enter={L(c.end(hook.lines[0], -0.3))} talk={false} cues={[{at: 0, pose: 'shrug', expression: 'shock'}]} />}
      {!settle && <Sfx at={0} src="riser.wav" volume={0.35} />}
      {!settle && still && <Sfx at={6} src="shutter.wav" volume={0.4} />}
    </AbsoluteFill>
  );
}

function Fact({fact, index, count, numbered, c, from, to}: BeatProps & {fact: FactBeat; index: number; count: number; numbered?: boolean}) {
  const L = local(from);
  const swap = fact.reveal ? L(c.line(fact.reveal.line)) - 4 : undefined;
  const length = to - from;
  // Each on-screen element leaves when its sentence ends, so the previous text never lingers.
  const end = L(c.end(fact.lines[fact.lines.length - 1]));
  const revealEnd = fact.reveal ? L(c.end(fact.reveal.line)) : undefined;
  const cutAt = (fact.cuts ?? []).map((cut) => L(c.word(cut.line ?? fact.lines[0], cut.word)));
  // A print leaves when a later `replace` cut lands (a few frames after, so the cut covers it); otherwise it holds to the beat's end.
  const exitAfter = (i: number) => {
    const next = (fact.cuts ?? []).findIndex((cut, j) => j > i && cut.replace);
    return next < 0 ? length : cutAt[next] + 4;
  };
  return (
    <AbsoluteFill>
      <Top>{numbered ? <FactBadge n={index + 1} of={count} at={0} exit={end} /> : <Kicker text={DEFAULT_KICKER} at={0} exit={end} />}</Top>
      <Title>
        <Headline text={fact.headline} accent={fact.accent} at={0} exit={swap ?? end} />
      </Title>
      {fact.reveal && (
        <Title>
          <Headline text={fact.reveal.headline} accent={fact.reveal.accent} at={(swap ?? 0) + 8} exit={revealEnd} />
        </Title>
      )}
      <Stage>
        {/* Prints hold to the end of the beat, so a pause before the next beat never shows an empty frame. */}
        <FilmStill {...fact.still} at={2} exit={exitAfter(-1)} tilt={index % 2 ? 2 : -2} duration={length} />
        {fact.cuts?.map((cut, i) => {
          const at = cutAt[i];
          const [x, y] = cut.offset ?? [0, 0];
          return (
            <div key={i} style={{position: 'absolute', top: y, left: '50%', transform: `translateX(calc(-50% + ${x}px))`}}>
              <FilmStill {...cut} at={at} exit={exitAfter(i)} tilt={cut.tilt ?? (i % 2 ? -2.5 : 2.5)} duration={length - at} />
              <Sfx at={at} src="shutter.wav" volume={0.35} />
            </div>
          );
        })}
      </Stage>
      <PopAt pop={fact.pop} c={c} from={from} fallbackLine={fact.lines[0]} top={1080} />
      <Sfx at={0} src="whoosh.wav" volume={0.35} />
      <Sfx at={2} src="shutter.wav" volume={0.35} />
      {swap !== undefined && <Sfx at={swap + 8} src="pop.wav" volume={0.4} />}
    </AbsoluteFill>
  );
}

function Payoff({plan, c, from, to}: BeatProps & {plan: FunFactsPlan}) {
  const frame = useCurrentFrame();
  const L = local(from);
  const {payoff} = plan;
  const still = payoff.still ?? plan.hook.still;
  // The hook's blurred still comes into focus: the loop closes on screen.
  const focus = interpolate(frame, [6, 26], [16, 0], clamp);
  const end = L(c.end(payoff.lines[0]));
  return (
    <AbsoluteFill>
      <Top><Kicker text="Answer" at={0} exit={end} /></Top>
      <Title><Headline text={payoff.headline} accent={payoff.accent} at={0} exit={end} /></Title>
      <Stage>{still && <FilmStill {...still} at={-20} exit={end} blur={focus} tilt={-1.5} duration={to - from} />}</Stage>
      <PopAt pop={payoff.pop} c={c} from={from} fallbackLine={payoff.lines[0]} top={1080} />
      {plan.mascot && <Presenter at={{x: 980, y: 1475}} width={140} enter={L(c.line(payoff.lines[0])) + 10} talk={false} cues={[{at: 0, pose: 'point', expression: 'happy'}]} />}
      <Sfx at={6} src="whoosh.wav" volume={0.35} />
    </AbsoluteFill>
  );
}

/** Build a Short component from a plan. The shell supplies captions, voice, music and grain. */
export function funFacts(plan: FunFactsPlan): React.FC<ShortProps> {
  if (plan.design === 'v2') return funFactsV2(plan);
  const FunFacts = (props: ShortProps) => (
    <ShortShell
      {...props}
      background="#0c0e17"
      captionStyle="clean"
      grain={0.07}
      lead={3}
      beats={[
        {first: plan.hook.lines[0], render: (p) => <><Backdrop /><HookFrame {...p} plan={plan} still={plan.hook.still} /></>},
        ...plan.facts.map((fact, i) => ({
          first: fact.lines[0],
          render: (p: BeatProps) => <><Backdrop /><Fact {...p} fact={fact} index={i} count={plan.facts.length} numbered={plan.numbered} /></>,
        })),
        {first: plan.payoff.lines[0], render: (p) => <><Backdrop /><Payoff {...p} plan={plan} /></>},
        {first: plan.loop.lines[0], render: (p) => <><Backdrop /><HookFrame {...p} plan={plan} still={plan.hook.still} settle /></>},
      ]}
    />
  );
  return FunFacts;
}

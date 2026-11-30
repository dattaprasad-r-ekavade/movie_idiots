// Evidence look (sample, 16 Nov 2026): film footage fills the frame and never stops moving; dark cards come in
// over it, and the footage blurs and dims while a card is up. Five cards share one design (kit.ts):
// source (an article excerpt with a highlighter), quote, person, web page, and claim (a sentence + a diagram).
// Measured reference: a card about every 20 s, on screen about 9 s, footage alone about 8 s between cards.
// Frame-driven only (no CSS animation). Text on source and quote cards is copied exactly from the source.
import React from 'react';
import {AbsoluteFill, Img, interpolate, Loop, OffthreadVideo, Sequence, useCurrentFrame} from 'remotion';
import type {Evidence, Mark} from './types';
import {FPS, type Words} from './shots';
import {clamp, ease, K, KF, kitImage, useAppear, wordFrame} from './kit';
import {DiagramView} from './diagrams';

/** A clip that is already running: where it is, how long it is, and how many frames of it have played. */
export type Running = {src: string; seconds: number; offset: number};

/**
 * Film footage across the full width (cinema bars above and below). It loops while it is held, so a card never
 * sits on a frozen frame. `cover` (0 to 1) pushes it back behind a card: blurred, darker, a little larger.
 */
export function Footage({src, seconds, offset, cover = 0}: Running & {cover?: number}) {
  const length = Math.max(2, Math.floor(seconds * FPS) - 1);
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <AbsoluteFill style={{filter: cover > 0.01 ? `blur(${cover * 18}px) brightness(${1 - cover * 0.5}) saturate(${1 - cover * 0.3})` : undefined, transform: `scale(${1 + cover * 0.06})`}}>
        <Sequence from={-(offset % length)} layout="none">
          <Loop durationInFrames={length} layout="none">
            <OffthreadVideo src={src} muted style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, objectFit: 'contain'}} />
          </Loop>
        </Sequence>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

// ---------- pieces ----------

/** The card itself. Cards stay above the caption line at the bottom of the frame. */
function Panel({children, width, pad = '52px 62px'}: {children: React.ReactNode; width: number; pad?: string}) {
  return (
    <div style={{width, padding: pad, boxSizing: 'border-box', background: `${K.panel}f4`, borderRadius: 10, boxShadow: '0 50px 130px #000000d0, 0 0 0 1px #ffffff14'}}>
      {children}
    </div>
  );
}

function Picture({src, style}: {src: string; style: React.CSSProperties}) {
  return (
    <div style={{position: 'relative', flexShrink: 0, overflow: 'hidden', borderRadius: 8, background: K.panel2, ...style}}>
      <Img src={src} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 22%'}} />
    </div>
  );
}

/**
 * Running text with a highlighter. Each mark is an exact piece of `text`, in reading order; the highlight sweeps
 * it word by word, starting on the mark's `at` narration word (or shortly after the mark before it).
 */
function Marked({text, mark, words, style}: {text: string; mark?: Mark | Mark[]; words?: Words; style: React.CSSProperties}) {
  const frame = useCurrentFrame();
  const marks = (mark === undefined ? [] : Array.isArray(mark) ? mark : [mark]).map((m) => (typeof m === 'string' ? {text: m} : m));
  const parts: {text: string; start?: number; sweep?: number}[] = [];
  let rest = text;
  let after = 22;
  for (const m of marks) {
    const k = rest.indexOf(m.text);
    if (k < 0) throw new Error(`Mark "${m.text}" is not in the card text (marks are exact and in reading order)`);
    if (k > 0) parts.push({text: rest.slice(0, k)});
    const start = wordFrame(words, m.at, after);
    const sweep = Math.max(14, Math.min(54, m.text.split(/\s+/).length * 2.4));
    parts.push({text: m.text, start, sweep});
    after = start + sweep + 10;
    rest = rest.slice(k + m.text.length);
  }
  if (rest) parts.push({text: rest});
  return (
    <div style={style}>
      {parts.map((part, i) => {
        if (part.start === undefined) return <span key={i}>{part.text}</span>;
        const tokens = part.text.split(/(\s+)/);
        const count = tokens.filter((t) => t.trim()).length;
        let seen = 0;
        return tokens.map((token, j) => {
          const index = token.trim() ? seen++ : seen; // a space lights up with the word after it
          const lit = frame >= part.start! + (index / count) * part.sweep!;
          return <span key={`${i}-${j}`} style={lit ? {background: K.gold, color: K.dark, padding: '3px 0', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'} : undefined}>{token}</span>;
        });
      })}
    </div>
  );
}

const meta: React.CSSProperties = {fontFamily: KF.title, fontSize: 22, letterSpacing: 4, color: K.dim, textTransform: 'uppercase'};

// ---------- the cards ----------

function SourceCard({ev, slug, words}: {ev: Extract<Evidence, {kind: 'source'}>; slug: string; words?: Words}) {
  const top = ev.imageAt === 'top';
  const byline = [ev.by, ev.date, ev.site].filter(Boolean);
  return (
    <Panel width={ev.image && !top ? 1560 : 1460} pad={ev.image ? '0' : undefined}>
      <div style={{display: 'flex', flexDirection: top ? 'column' : 'row'}}>
        {ev.image && <Picture src={kitImage(slug, ev.image)} style={top ? {height: 250, borderRadius: '10px 10px 0 0'} : {width: 430, minHeight: 360, borderRadius: '10px 0 0 10px'}} />}
        <div style={{flex: 1, padding: ev.image ? '46px 56px 50px' : 0}}>
          <div style={{...meta, display: 'flex', alignItems: 'center', gap: 14}}>
            <span style={{width: 10, height: 10, borderRadius: 9, background: K.gold, flexShrink: 0}} />
            {byline.map((b, i) => <React.Fragment key={i}>{i > 0 && <span style={{color: K.line}}>/</span>}<span>{b}</span></React.Fragment>)}
          </div>
          <div style={{marginTop: 18, fontFamily: KF.title, fontSize: ev.headline.length > 44 ? 44 : 56, lineHeight: 1.08, color: K.ink, textTransform: 'uppercase'}}>{ev.headline}</div>
          <div style={{margin: '26px 0', height: 2, background: K.line}} />
          <Marked text={ev.text} mark={ev.mark} words={words} style={{fontFamily: KF.body, fontWeight: 500, fontSize: ev.text.length > 300 ? 30 : 34, lineHeight: 1.5, color: K.ink}} />
        </div>
      </div>
    </Panel>
  );
}

function QuoteCard({ev, slug, words}: {ev: Extract<Evidence, {kind: 'quote'}>; slug: string; words?: Words}) {
  const rule = useAppear(6, 14);
  return (
    <Panel width={1360}>
      <div style={{height: 6, width: `${rule * 100}%`, background: K.gold, borderRadius: 3}} />
      <Marked text={`“${ev.text}”`} mark={ev.mark} words={words} style={{marginTop: 34, fontFamily: KF.body, fontWeight: 800, fontSize: ev.text.length > 180 ? 40 : 48, lineHeight: 1.32, color: K.ink}} />
      <div style={{marginTop: 34, display: 'flex', alignItems: 'center', gap: 24}}>
        {ev.image && <Picture src={kitImage(slug, ev.image)} style={{width: 96, height: 96, borderRadius: 99}} />}
        <div>
          <div style={{fontFamily: KF.title, fontSize: 30, color: K.gold, textTransform: 'uppercase'}}>{ev.who}</div>
          {ev.role && <div style={{fontFamily: KF.body, fontWeight: 500, fontSize: 28, color: K.dim}}>{ev.role}</div>}
        </div>
        {ev.source && <div style={{...meta, marginLeft: 'auto', textAlign: 'right'}}>{ev.source}</div>}
      </div>
    </Panel>
  );
}

function PersonCard({ev, slug}: {ev: Extract<Evidence, {kind: 'person'}>; slug: string}) {
  const rule = useAppear(10, 14);
  return (
    <Panel width={1240} pad="0">
      <div style={{display: 'flex'}}>
        <Picture src={kitImage(slug, ev.image)} style={{width: 420, height: 500, borderRadius: '10px 0 0 10px'}} />
        <div style={{flex: 1, padding: '0 60px', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
          <div style={{...meta, color: K.gold}}>{ev.role}</div>
          <div style={{marginTop: 14, fontFamily: KF.title, fontSize: ev.name.length > 16 ? 68 : 88, lineHeight: 1.0, color: K.ink, textTransform: 'uppercase'}}>{ev.name}</div>
          <div style={{marginTop: 26, height: 8, width: 140 * rule, background: K.gold, borderRadius: 4}} />
          {ev.note && <div style={{marginTop: 26, fontFamily: KF.body, fontWeight: 500, fontSize: 34, lineHeight: 1.35, color: K.dim}}>{ev.note}</div>}
        </div>
      </div>
    </Panel>
  );
}

function WebCard({ev, slug}: {ev: Extract<Evidence, {kind: 'web'}>; slug: string}) {
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
      <Img src={kitImage(slug, ev.image)} style={{maxWidth: 1360, maxHeight: 700, objectFit: 'contain', borderRadius: 10, boxShadow: '0 50px 130px #000000d0, 0 0 0 1px #ffffff22'}} />
      {ev.site && <div style={{...meta, padding: '8px 18px', background: `${K.panel}f4`, borderRadius: 6}}>{ev.site}</div>}
    </div>
  );
}

function ClaimCard({ev, slug, words, duration}: {ev: Extract<Evidence, {kind: 'claim'}>; slug: string; words?: Words; duration: number}) {
  return (
    <Panel width={1580} pad="44px 54px 48px">
      <div style={{fontFamily: KF.title, fontSize: ev.title.length > 46 ? 42 : 50, lineHeight: 1.1, color: K.gold, textTransform: 'uppercase', textAlign: 'center'}}>{ev.title}</div>
      <div style={{marginTop: 36}}><DiagramView diagram={ev.diagram} slug={slug} words={words} duration={duration} /></div>
      {ev.note && <div style={{marginTop: 28, fontFamily: KF.body, fontWeight: 500, fontSize: 30, color: K.dim, textAlign: 'center'}}>{ev.note}</div>}
    </Panel>
  );
}

function Card({ev, slug, words, duration}: {ev: Evidence; slug: string; words?: Words; duration: number}) {
  switch (ev.kind) {
    case 'source': return <SourceCard ev={ev} slug={slug} words={words} />;
    case 'quote': return <QuoteCard ev={ev} slug={slug} words={words} />;
    case 'person': return <PersonCard ev={ev} slug={slug} />;
    case 'web': return <WebCard ev={ev} slug={slug} />;
    case 'claim': return <ClaimCard ev={ev} slug={slug} words={words} duration={duration} />;
  }
}

/**
 * One evidence shot: the card over the running footage. `enter` / `exit` say whether the footage goes back
 * (or comes forward) with this card; between two cards over the same footage it stays back.
 */
export function EvidenceShot({evidence, slug, words, duration, running, enter, exit}: {evidence: Evidence; slug: string; words?: Words; duration: number; running?: Running; enter: boolean; exit: boolean}) {
  const frame = useCurrentFrame();
  const back = Math.min(enter ? interpolate(frame, [0, 9], [0, 1], {...clamp, easing: ease}) : 1, exit ? interpolate(frame, [duration - 9, duration], [1, 0], clamp) : 1);
  const show = Math.min(interpolate(frame, [2, 12], [0, 1], {...clamp, easing: ease}), interpolate(frame, [duration - 7, duration - 1], [1, 0], clamp));
  return (
    <AbsoluteFill style={{background: K.dark}}>
      {running ? <Footage {...running} cover={back} /> : <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, ${K.panel2} 0%, ${K.dark} 70%)`}} />}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingTop: 30, paddingBottom: 170, opacity: show, transform: `translateY(${(1 - show) * 26}px)`}}>
        <Card ev={evidence} slug={slug} words={words} duration={duration} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

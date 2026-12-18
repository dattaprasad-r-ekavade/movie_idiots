// Road to Doomsday episode. With `screen: 'theatre'` (default, episodes up to Eternals) every film shot plays on a
// cinema screen inside an animated auditorium (curtains, seats, projector beam, changing camera framing). With
// `screen: 'full'` film clips and b-roll fill the frame; the theatre stays for the cold open, "My take" and the host.
// Credited stills fill the frame with a slow push; the TV-head mascot steps in front of the seats to talk some lines.
// Nothing on screen dates the video: no countdowns, release dates or episode numbers.
// Frame-driven only (no CSS animation).
import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, OffthreadVideo, random, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {TVHead, usePose} from '../collage/characters';
import {EPISODES} from './episodes';
import {seconds, type Card, type Episode, type Shot, type Timing} from './types';
import {EvidenceShot, Footage} from './evidence';
import {EndCTA, EndScreen, SubscribeCTA} from './cta';
import {FPS, norm, shotStarts, type Words} from './shots';
import './fonts';

export {FPS, shotStarts};
export type EpisodeProps = {slug: string; timing: Timing};
type MascotSpec = Extract<Shot, {mascot: unknown}>['mascot'];

const C = {bg: '#07070a', steel: '#c9d2da', ink: '#f5f1e7', gold: '#f2ba4b', green: '#3cff6a', red: '#e0413a', velvet: '#7a1018'};
const F = {title: '"Arial Black", "Mukta", sans-serif', body: '"Mukta", sans-serif'};
const asset = (name: string) => staticFile(`series/assets/${name}.png`);
const clipSrc = (slug: string, id: string) => staticFile(`series/${slug}/clips/${id}.mp4`);
/** Image keys in the script are file stems in public/series/SLUG/images (an exact file name also works). */
const imageSrc = (slug: string, key: string) => staticFile(`series/${slug}/images/${/\.(jpe?g|png|webp)$/i.test(key) ? key : `${key}.jpg`}`);
const f = (s: number) => Math.round(s * FPS);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const useIn = (delay = 0, frames = 12) => {
  const frame = useCurrentFrame();
  return interpolate(frame - delay, [0, frames], [0, 1], {...clamp, easing: (t) => 1 - Math.pow(1 - t, 3)});
};

// ---------- the theatre ----------

const SCREEN = {x: 270, y: 120, w: 1380, h: 575};

function Curtain({side}: {side: 'left' | 'right'}) {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame / 40 + (side === 'left' ? 0 : 1.7)) * 6;
  return (
    <div style={{position: 'absolute', top: 0, bottom: 0, [side]: 0, width: 300, background: `repeating-linear-gradient(90deg, #3d060b ${sway}px, #8e1620 ${22 + sway}px, #5a0b10 ${38 + sway}px, #3d060b ${54 + sway}px)`, boxShadow: side === 'left' ? 'inset -60px 0 80px #000000cc' : 'inset 60px 0 80px #000000cc'}}>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #00000066 0%, transparent 30%, transparent 70%, #000000aa 100%)'}} />
      <div style={{position: 'absolute', top: 360, [side === 'left' ? 'right' : 'left']: 40, width: 26, height: 26, borderRadius: 99, background: '#ffcf8a', boxShadow: '0 0 60px 30px #ff9d3a55'}} />
    </div>
  );
}

function Seats() {
  const row = (y: number, w: number, h: number, count: number, offset: number, shade: string, heads: number[]) => (
    <div style={{position: 'absolute', top: y, left: 0, width: 1920, height: h + 40}}>
      {Array.from({length: count}, (_, i) => {
        const x = offset + i * w;
        return (
          <React.Fragment key={i}>
            {heads.includes(i) && <div style={{position: 'absolute', left: x + w * 0.3, top: -h * 0.42, width: w * 0.4, height: w * 0.46, borderRadius: '45% 45% 40% 40%', background: '#0a0708'}} />}
            <div style={{position: 'absolute', left: x + 6, top: 0, width: w - 12, height: h, borderRadius: `${w * 0.3}px ${w * 0.3}px 10px 10px`, background: `linear-gradient(180deg, ${shade} 0%, #120709 45%, #070405 100%)`, borderTop: '3px solid #ffffff14'}} />
          </React.Fragment>
        );
      })}
    </div>
  );
  return (
    <>
      {row(808, 170, 150, 13, -145, '#3a1a20', [2, 9])}
      {row(900, 236, 210, 9, -158, '#4a2027', [6])}
    </>
  );
}

/** Light cone from the booth behind the audience to the screen, with drifting dust. */
function Beam() {
  const frame = useCurrentFrame();
  const flicker = 0.85 + random(`beam-${Math.floor(frame / 3)}`) * 0.15;
  const {x, y, w, h} = SCREEN;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', inset: 0, clipPath: `polygon(900px 1080px, 1020px 1080px, ${x + w}px ${y + h}px, ${x + w}px ${y}px, ${x}px ${y}px, ${x}px ${y + h}px)`, background: 'linear-gradient(0deg, #fff6e033 0%, #fff6e00a 70%, transparent 100%)', opacity: 0.55 * flicker, mixBlendMode: 'screen'}} />
      {Array.from({length: 26}, (_, i) => {
        const dx = 600 + random(`dx${i}`) * 720 + Math.sin(frame / (30 + i) + i) * 30;
        const dy = 300 + (((random(`dy${i}`) * 700 - frame * (0.3 + random(`ds${i}`) * 0.4)) % 700) + 700) % 700;
        return <div key={i} style={{position: 'absolute', left: dx, top: dy, width: 3, height: 3, borderRadius: 9, background: '#fff8e6', opacity: 0.25 + random(`do${i}`) * 0.35}} />;
      })}
    </AbsoluteFill>
  );
}

type Framing = 'wide' | 'close' | 'low';
const FRAMINGS: Framing[] = ['close', 'wide', 'low'];

/** The auditorium around a screen. `framing` picks the camera; `front` draws in front of the seats (the host). */
function Theatre({children, framing = 'wide', dim = 0, front}: {children: React.ReactNode; framing?: Framing; dim?: number; front?: React.ReactNode}) {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const push = interpolate(frame, [0, durationInFrames], [0, 1], clamp);
  const cam = {wide: {s: 1 + push * 0.03, x: 0, y: 0}, close: {s: 1.28 + push * 0.04, x: 0, y: 70}, low: {s: 1.12 + push * 0.03, x: -60 + push * 120, y: -40}}[framing];
  const {x, y, w, h} = SCREEN;
  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.s})`, transformOrigin: `${x + w / 2}px ${y + h / 2}px`}}>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 35%, #2a1414 0%, #0a0607 55%, #040304 100%)'}} />
        <div style={{position: 'absolute', left: x - 60, top: y - 50, width: w + 120, height: h + 100, background: 'radial-gradient(ellipse at center, #ffffff22 0%, transparent 70%)', filter: 'blur(30px)'}} />
        <div style={{position: 'absolute', left: x - 14, top: y - 14, width: w + 28, height: h + 28, background: '#050505', borderRadius: 6, boxShadow: '0 0 0 3px #1a1a1a'}} />
        <div style={{position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', background: '#000', boxShadow: '0 0 80px #ffffff18'}}>
          {children}
          <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 60%, #00000088 100%)'}} />
          <div style={{position: 'absolute', inset: 0, background: '#000', opacity: dim}} />
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: y + h + 14, height: 140, background: 'linear-gradient(180deg, #ffffff10, transparent)'}} />
        <Beam />
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 70, background: 'repeating-linear-gradient(90deg, #4a080d 0, #8e1620 30px, #4a080d 60px)', boxShadow: '0 10px 30px #000'}} />
        <Curtain side="left" />
        <Curtain side="right" />
        <Seats />
        {front}
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

// ---------- shots ----------

function ScreenVideo({src, muted}: {src: string; muted?: boolean}) {
  return <OffthreadVideo src={src} muted={muted} style={{width: SCREEN.w, height: SCREEN.h, objectFit: 'cover'}} />;
}

/** A film shot across the whole frame with a slow push (alternating zoom in / out so cuts do not feel repeated). */
function FullVideo({src, muted, index = 0}: {src: string; muted?: boolean; index?: number}) {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const p = interpolate(frame, [0, durationInFrames], [0, 1], clamp);
  const s = index % 2 ? 1.06 - p * 0.04 : 1.02 + p * 0.04;
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <OffthreadVideo src={src} muted={muted} style={{width: 1920, height: 1080, objectFit: 'cover', transform: `scale(${s})`}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 65%, #00000066 100%)'}} />
    </AbsoluteFill>
  );
}

function Still({slug, file, caption}: {slug: string; file: string; caption?: string}) {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const p = interpolate(frame, [0, durationInFrames], [0, 1], clamp);
  const cap = useIn(6);
  const src = imageSrc(slug, file);
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <Img src={src} style={{position: 'absolute', left: -60, top: -60, width: 2040, height: 1200, objectFit: 'cover', filter: 'blur(40px) brightness(0.45)'}} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <Img src={src} style={{maxWidth: 1500, maxHeight: 820, objectFit: 'contain', transform: `scale(${1.02 + p * 0.06}) translateY(${(0.5 - p) * 16}px)`, boxShadow: '0 30px 80px #000000cc', borderRadius: 8}} />
      </AbsoluteFill>
      {caption && <div style={{position: 'absolute', left: 60, bottom: 190, padding: '8px 22px', background: C.gold, color: C.bg, fontFamily: F.title, fontSize: 30, opacity: cap}}>{caption.toUpperCase()}</div>}
    </AbsoluteFill>
  );
}

/** The official Doomsday teaser poster (images/doom-teaser-poster.jpg) rising in with a green glow and a slow push. */
function DoomPoster({slug, image = 'doom-teaser-poster'}: {slug: string; image?: string}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 16, stiffness: 90}});
  const glow = 0.55 + 0.25 * Math.sin(frame / 12);
  return (
    <div style={{flexShrink: 0, width: 480, height: 720, overflow: 'hidden', borderRadius: 10, opacity: enter, transform: `translateY(${(1 - enter) * 80}px)`, boxShadow: `0 0 ${90 * glow}px ${C.green}${Math.round(glow * 140).toString(16).padStart(2, '0')}, 0 40px 90px #000`}}>
      <Img src={imageSrc(slug, image)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.04 + frame * 0.0006})`}} />
    </div>
  );
}

function Host({spec, words}: {spec: MascotSpec; words?: Words}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pose = usePose([{at: 0, pose: 'idle'}, {at: 6, pose: spec.pose}]);
  // Animate on twos and open the mouth once per word (a soft arc over the word), so it reads as speech, not flicker.
  const t = (frame - (frame % 2)) / fps;
  const word = (words ?? []).find((w) => t >= w.start - 0.03 && t < w.end + 0.03);
  const mouth = word ? 0.25 + 0.6 * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - word.start + 0.03) / Math.max(0.12, word.end - word.start + 0.06)))) : 0;
  const enter = spring({frame, fps, config: {damping: 14, stiffness: 110}});
  const bubble = interpolate(frame - 10, [0, 8], [0, 1], clamp);
  return (
    <>
      <div style={{position: 'absolute', left: 170, top: 250 + (1 - enter) * 700, transform: `rotate(${(1 - enter) * -8}deg)`}}>
        <TVHead width={560} expression={spec.expression ?? 'neutral'} pose={pose} mouth={mouth} />
      </div>
      {spec.bubble && (
        <div style={{position: 'absolute', left: 640, top: 250, padding: '24px 40px', borderRadius: 40, background: '#fff', color: '#111', fontFamily: F.title, fontSize: 64, whiteSpace: 'nowrap', transform: `scale(${bubble})`, transformOrigin: 'left bottom', boxShadow: '0 20px 50px #000000aa'}}>
          {spec.bubble}
          <div style={{position: 'absolute', left: -30, bottom: 26, width: 0, height: 0, borderTop: '22px solid transparent', borderBottom: '22px solid transparent', borderRight: '34px solid #fff'}} />
        </div>
      )}
    </>
  );
}

// ---------- cards ----------

function Backdrop({tint = C.velvet}: {tint?: string}) {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, ${tint}44 0%, ${C.bg} 65%)`}}>
      <AbsoluteFill style={{opacity: 0.08, backgroundImage: 'repeating-linear-gradient(90deg, #ffffff 0 1px, transparent 1px 120px)', backgroundPosition: `${(frame * 0.4) % 120}px 0`}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 55%, #000000dd 100%)'}} />
    </AbsoluteFill>
  );
}

function Title({children, size = 120, color = C.ink, delay = 0, style}: {children: React.ReactNode; size?: number; color?: string; delay?: number; style?: React.CSSProperties}) {
  const p = useIn(delay, 14);
  return <div style={{fontFamily: F.title, fontSize: size, lineHeight: 1.04, color, letterSpacing: 1, textTransform: 'uppercase', textAlign: 'center', opacity: p, transform: `translateY(${(1 - p) * 30}px)`, textShadow: '0 10px 30px #000000aa', ...style}}>{children}</div>;
}

function Pop({src, width, delay = 0, glow}: {src: string; width: number; delay?: number; glow?: string}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - delay, fps, config: {damping: 12, stiffness: 120}});
  const pulse = glow ? 0.6 + 0.4 * Math.sin(frame / 9) : 0;
  return <Img src={src} style={{width, transform: `scale(${s})`, filter: glow ? `drop-shadow(0 0 ${30 * pulse}px ${glow})` : undefined}} />;
}

function Stagger({i, n, duration, children, from = 'left'}: {i: number; n: number; duration: number; children: React.ReactNode; from?: 'left' | 'below'}) {
  const frame = useCurrentFrame();
  const p = interpolate(frame - 8 - i * Math.max(12, duration / (n + 1)), [0, 12], [0, 1], clamp);
  return <div style={{opacity: p, transform: from === 'left' ? `translateX(${(1 - p) * -60}px)` : `translateY(${(1 - p) * 40}px)`}}>{children}</div>;
}

/** Frame (shot-local) of the first spoken word starting with `prefix`, or the fallback. */
const wordFrame = (words: Words | undefined, prefix: string, fallback: number, exact = false) => {
  const w = words?.find((x) => x.start >= 0 && (exact ? norm(x.text) === prefix : norm(x.text).startsWith(prefix)));
  return w ? f(w.start) : fallback;
};

function CardView({card, e, duration, words}: {card: Card; e: Episode; duration: number; words?: Words}) {
  const frame = useCurrentFrame();
  const center: React.CSSProperties = {alignItems: 'center', justifyContent: 'center', flexDirection: 'column', display: 'flex', gap: 24};
  const line = useIn(8, 16);
  switch (card.card) {
    case 'title':
      return (
        <AbsoluteFill style={center}>
          <Backdrop />
          <Title size={40} color={C.gold}>{e.standalone?.kicker ?? 'A Movie Idiots revisit'}</Title>
          <Title size={e.film.length > 40 ? 120 : 190} color={C.ink} delay={6}>{e.film}</Title>
          <Title size={60} color={C.steel} delay={12}>{e.year}</Title>
          {!e.standalone && <div style={{marginTop: 20, opacity: 0.85}}><Pop src={asset('logo')} width={520} delay={18} /></div>}
        </AbsoluteFill>
      );
    case 'doom':
      return (
        <AbsoluteFill style={{...center, flexDirection: 'row', gap: 70, paddingBottom: 110}}>
          <Backdrop tint={C.green} />
          <DoomPoster slug={e.slug} image={card.poster} />
          {(() => {
            const [a, b, big, sub] = card.lines ?? ['Robert Downey Jr.', 'returns as', 'Doctor Doom', 'in Avengers: Doomsday'];
            return (
              <div style={{display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start', maxWidth: 1100}}>
                <Title size={56} color={C.steel} delay={6} style={{textAlign: 'left'}}>{a}</Title>
                <Title size={56} color={C.steel} delay={12} style={{textAlign: 'left'}}>{b}</Title>
                <Title size={big.length > 14 ? Math.min(96, Math.floor(1700 / big.length)) : 130} color={C.green} delay={18} style={{textAlign: 'left', whiteSpace: 'nowrap', textShadow: `0 0 40px ${C.green}88`}}>{big}</Title>
                {sub && <Title size={42} color={C.gold} delay={26} style={{textAlign: 'left'}}>{sub}</Title>}
              </div>
            );
          })()}
        </AbsoluteFill>
      );
    case 'chapter':
      return (
        <AbsoluteFill style={center}>
          <Backdrop />
          {card.kicker && <Title size={40} color={C.gold}>{card.kicker}</Title>}
          <Title size={140} color={C.ink} delay={4}>{card.text}</Title>
          <div style={{width: 600 * line, height: 10, background: C.gold, borderRadius: 5}} />
        </AbsoluteFill>
      );
    case 'list':
      return (
        <AbsoluteFill style={center}>
          <Backdrop />
          <Title size={64} color={C.gold}>{card.title}</Title>
          <div style={{display: 'flex', flexDirection: 'column', gap: card.items.length > 4 ? 14 : 26, marginTop: 20, marginBottom: card.items.length > 4 ? 120 : 0}}>
            {card.items.map((item, i) => (
              <Stagger key={i} i={i} n={card.items.length} duration={duration}>
                <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
                  <div style={{width: card.items.length > 4 ? 50 : 62, height: card.items.length > 4 ? 50 : 62, borderRadius: 12, background: card.mark === 'check' ? '#2f8f4e' : card.mark === 'number' ? C.gold : C.red, color: card.mark === 'number' ? C.bg : C.ink, fontFamily: F.title, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{card.mark === 'check' ? '✓' : card.mark === 'number' ? i + 1 : '✕'}</div>
                  <div style={{fontFamily: F.title, fontSize: card.items.length > 4 ? 54 : 70, color: C.ink, textTransform: 'uppercase'}}>{item}</div>
                </div>
              </Stagger>
            ))}
          </div>
        </AbsoluteFill>
      );
    case 'steps':
      return (
        <AbsoluteFill style={center}>
          <Backdrop />
          <Title size={64} color={C.gold}>{card.title}</Title>
          <div style={{display: 'flex', gap: 30, marginTop: 60, alignItems: 'flex-start'}}>
            {card.items.map((s, i) => {
              const last = i === card.items.length - 1;
              return (
                <Stagger key={i} i={i} n={card.items.length} duration={duration} from="below">
                  <div style={{width: 330, textAlign: 'center'}}>
                    <div style={{fontFamily: F.title, fontSize: 84, color: last ? C.green : C.ink}}>{s.year}</div>
                    <div style={{marginTop: 10, padding: '14px 10px', borderRadius: 14, border: `4px solid ${last ? C.green : C.steel}`, fontFamily: F.title, fontSize: 40, color: last ? C.green : C.steel, textTransform: 'uppercase'}}>{s.text}</div>
                  </div>
                </Stagger>
              );
            })}
          </div>
        </AbsoluteFill>
      );
    case 'numbers':
      return (
        <AbsoluteFill style={{...center, flexDirection: 'row', gap: 160}}>
          <Backdrop tint={C.gold} />
          {card.items.map((n, i) => {
            const p = interpolate(frame - i * 30, [0, 14], [0, 1], clamp);
            return (
              <div key={i} style={{textAlign: 'center', opacity: p, transform: `scale(${0.7 + p * 0.3})`}}>
                <div style={{fontFamily: F.title, fontSize: 150, color: i === card.items.length - 1 ? C.green : C.ink, textShadow: '0 12px 40px #000'}}>{n.value}</div>
                <div style={{fontFamily: F.title, fontSize: 48, color: C.gold, textTransform: 'uppercase'}}>{n.label}</div>
              </div>
            );
          })}
        </AbsoluteFill>
      );
    case 'love':
      return (
        <AbsoluteFill style={center}>
          <Backdrop tint={C.red} />
          <Title size={44} color={C.gold}>What we love</Title>
          <div style={{display: 'flex', alignItems: 'center', gap: 40}}>
            <Title size={240} color={C.red} delay={2} style={{textShadow: `0 0 50px ${C.red}66`}}>{card.n}</Title>
            <Title size={120} color={C.ink} delay={8} style={{textAlign: 'left'}}>{card.text}</Title>
          </div>
        </AbsoluteFill>
      );
    case 'score':
      return (
        <AbsoluteFill style={{...center, flexDirection: 'row', gap: 110}}>
          <Backdrop tint={C.gold} />
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <Title size={44} color={C.gold}>My take</Title>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 10}}>
              <Title size={300} color={C.ink} delay={4} style={{textShadow: `0 0 60px ${C.gold}55`}}>{card.score}</Title>
              <Title size={90} color={C.steel} delay={10}>/10</Title>
            </div>
          </div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 30}}>
            {[...card.reasons.map((r) => ({r, con: false})), ...(card.cons ?? []).map((r) => ({r, con: true}))].map(({r, con}, i, all) => (
              <Stagger key={r} i={i} n={all.length} duration={duration}>
                <div style={{display: 'flex', alignItems: 'center', gap: 22, fontFamily: F.title, fontSize: 52, color: C.ink, textTransform: 'uppercase'}}>
                  <span style={{color: con ? C.red : C.gold}}>{con ? '✗' : '✓'}</span>{r}
                </div>
              </Stagger>
            ))}
          </div>
        </AbsoluteFill>
      );
    case 'subscribe':
      return <SubscribeCTA duration={duration} clickAt={wordFrame(words, 'subscri', 50)} />;
    case 'outro':
      return <EndCTA duration={duration} clicks={{like: wordFrame(words, 'like', 40, true), share: wordFrame(words, 'share', 80), sub: wordFrame(words, 'subscri', 120)}} />;
    case 'endscreen':
      return <EndScreen logo={e.standalone ? undefined : asset('logo')} next={e.next} duration={duration} tagline={e.standalone?.tagline} nextLabel={e.standalone?.nextLabel} accent={e.standalone?.accent} glow={e.standalone?.glow} />;
    case 'next':
      return (
        <AbsoluteFill style={center}>
          <Backdrop />
          <Title size={50} color={C.gold}>{e.standalone?.nextLabel ?? 'Next on the road'}</Title>
          <Title size={e.next.length > 20 ? 100 : 120} color={C.ink} delay={8}>{e.next}</Title>
          {!e.standalone && <div style={{marginTop: 30, opacity: interpolate(frame, [duration - 20, duration], [1, 0], clamp)}}><Pop src={asset('logo')} width={600} delay={20} /></div>}
        </AbsoluteFill>
      );
  }
}

// ---------- beats ----------

function Fade({children}: {children: React.ReactNode}) {
  return <AbsoluteFill style={{opacity: useIn(0, 6)}}>{children}</AbsoluteFill>;
}

function ShotView({e, shot, index, duration, words, full}: {e: Episode; shot: Shot; index: number; duration: number; words?: Words; full?: boolean}) {
  if ('footage' in shot || 'evidence' in shot) return null; // drawn by Narrated, which knows the footage that is running
  if ('broll' in shot && full) return <FullVideo src={clipSrc(e.slug, shot.broll)} muted index={index} />;
  if ('broll' in shot) return <Theatre framing={FRAMINGS[index % 3]}><ScreenVideo src={clipSrc(e.slug, shot.broll)} muted /></Theatre>;
  if ('image' in shot) return <Still slug={e.slug} file={shot.image} caption={shot.caption} />;
  if ('mascot' in shot) {
    return (
      <Theatre framing="wide" dim={0.4} front={<Host spec={shot.mascot} words={words} />}>
        <Img src={imageSrc(e.slug, shot.mascot.screen ?? 'poster-theatrical')} style={{width: SCREEN.w, height: SCREEN.h, objectFit: 'cover'}} />
      </Theatre>
    );
  }
  return <CardView card={shot} e={e} duration={duration} words={words} />;
}

function Narrated({e, shots, frames, beatIndex, words, full}: {e: Episode; shots: Shot[]; frames: number; beatIndex: number; words?: Words; full?: boolean}) {
  const starts = shotStarts(shots, frames, words);
  // Evidence look: the clip behind each shot, and how long it has already been running, so a card never restarts the footage.
  const media = e.assets ?? e.slug;
  let run: {id: string; from: number} | undefined;
  const behind = shots.map((shot, i) => {
    const id = 'footage' in shot ? shot.footage : 'evidence' in shot ? shot.over ?? run?.id : undefined;
    if (!id) return (run = undefined);
    if (run?.id !== id) run = {id, from: starts[i]};
    const c = e.clips[id];
    if (!c) throw new Error(`Unknown clip "${id}" behind an evidence shot`);
    return {id, running: {src: clipSrc(media, id), seconds: seconds(c.to) - seconds(c.from), offset: starts[i] - run.from}};
  });
  const cardOver = (k: number, id?: string) => shots[k] !== undefined && 'evidence' in shots[k] && behind[k]?.id === id;
  return (
    <>
      {shots.map((shot, i) => {
        const from = starts[i];
        const length = (i === shots.length - 1 ? frames : starts[i + 1]) - from;
        const local = words?.map((w) => ({...w, start: w.start - from / FPS, end: w.end - from / FPS}));
        if ('footage' in shot || 'evidence' in shot) {
          const b = behind[i];
          return (
            <Sequence key={i} from={from} durationInFrames={Math.max(1, length)}>
              {'footage' in shot ? <Footage {...b!.running} /> : <EvidenceShot evidence={shot.evidence} slug={media} words={local} duration={length} running={b?.running} enter={!cardOver(i - 1, b?.id)} exit={!cardOver(i + 1, b?.id)} />}
            </Sequence>
          );
        }
        return (
          <Sequence key={i} from={from} durationInFrames={Math.max(1, length)}>
            {/* Full-frame film cuts hard: a fade from black flickers at every cut. Cards, stills and the theatre keep it. */}
            {full && 'broll' in shot ? <ShotView e={e} shot={shot} index={beatIndex + i} duration={length} words={local} full /> : <Fade><ShotView e={e} shot={shot} index={beatIndex + i} duration={length} words={local} full={full} /></Fade>}
          </Sequence>
        );
      })}
    </>
  );
}

/** Film clip with its own audio, on the theatre screen (or full frame), dialogue subtitle under it. */
function FilmClip({e, id, frames, index, full}: {e: Episode; id: string; frames: number; index: number; full?: boolean}) {
  const pad = f(0.25);
  const c = e.clips[id];
  return (
    <AbsoluteFill style={{background: C.bg}}>
      {full ? (
        <Sequence from={pad} durationInFrames={frames - pad * 2}>
          <FullVideo src={clipSrc(e.slug, id)} index={index} />
        </Sequence>
      ) : (
        <Theatre framing={index % 2 ? 'close' : 'wide'}>
          <Sequence from={pad} durationInFrames={frames - pad * 2}>
            <ScreenVideo src={clipSrc(e.slug, id)} />
          </Sequence>
        </Theatre>
      )}
      {c.line && (
        <div style={{position: 'absolute', bottom: 70, width: '100%', display: 'flex', justifyContent: 'center'}}>
          <div style={{maxWidth: 1500, padding: '12px 34px', borderRadius: 16, background: '#000000bb', fontFamily: F.body, fontWeight: 500, fontStyle: 'italic', fontSize: 46, color: '#fff', textAlign: 'center'}}>“{c.line}”</div>
        </div>
      )}
    </AbsoluteFill>
  );
}

/** Word-timed captions: the current line of about 7 words, the spoken word in gold. */
function Captions({words, fix}: {words: Words; fix?: Record<string, string>}) {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const lines: Words[] = [];
  for (const w of words) {
    const cur = lines[lines.length - 1];
    if (!cur || cur.length >= 7 || /[.?!,]$/.test(cur[cur.length - 1].text)) lines.push([w]);
    else cur.push(w);
  }
  const line = lines.find((l) => t < l[l.length - 1].end + 0.15) ?? lines[lines.length - 1];
  if (!line || t < line[0].start - 0.1) return null;
  return (
    <div style={{position: 'absolute', bottom: 70, width: '100%', display: 'flex', justifyContent: 'center'}}>
      <div style={{padding: '12px 34px', borderRadius: 16, background: '#07070acc', fontFamily: F.body, fontWeight: 800, fontSize: 54, color: C.ink, display: 'flex', gap: 16}}>
        {line.map((w, i) => <span key={i} style={{color: t >= w.start && t < w.end + 0.05 ? C.gold : C.ink}}>{Object.entries(fix ?? {}).reduce((x, [a, b]) => x.split(a).join(b), w.text)}</span>)}
      </div>
    </div>
  );
}

function Bug({chapter}: {chapter?: string}) {
  const p = useIn(0, 10);
  return (
    <>
      <div style={{position: 'absolute', top: 36, left: 50, display: 'flex', alignItems: 'center', gap: 14, fontFamily: F.title, fontSize: 24, color: C.steel, letterSpacing: 2, opacity: 0.85}}>
        <Img src={asset('doom-mask')} style={{width: 30}} />MOVIE IDIOTS
      </div>
      {chapter && (
        <div style={{position: 'absolute', top: 84, left: 50, padding: '6px 18px', background: C.gold, color: C.bg, fontFamily: F.title, fontSize: 26, opacity: p, transform: `translateX(${(1 - p) * -40}px)`}}>{chapter.toUpperCase()}</div>
      )}
    </>
  );
}

/** Music bed ducked under narration and pulled down for film clips. */
function Music({e, timing}: {e: Episode; timing: Timing}) {
  return (
    <Audio src={staticFile(`series/${e.slug}/music.wav`)} loop volume={(frame) => {
      const t = frame / FPS;
      const i = timing.beats.findIndex((b) => t >= b.start && t < b.start + b.duration);
      const beat = e.beats[i];
      const end = interpolate(t, [timing.total - 3, timing.total], [1, 0], clamp);
      if (!beat) return 0.22 * end;
      // End page: the music comes up over two seconds and carries the close.
      if ('hold' in beat) return interpolate(t - timing.beats[i].start, [0, 2], [0.1, 0.5], clamp) * end;
      return ('clip' in beat ? 0.04 : 0.1) * end;
    }} />
  );
}

/** Which beats show film full-frame: all of them in a `screen: 'full'` episode, except the cold open (before the
 * title card) and the "My take" chapter, which keep the theatre. */
function fullBeats(e: Episode): boolean[] {
  if (e.screen !== 'full') return e.beats.map(() => false);
  const title = e.beats.findIndex((b) => 'shots' in b && b.shots.some((s) => 'card' in s && s.card === 'title'));
  let chapter = '';
  return e.beats.map((b, i) => {
    if (b.chapter) chapter = b.chapter;
    return i > title && !/my take/i.test(chapter);
  });
}

export function EpisodeVideo({slug, timing}: EpisodeProps) {
  const e = EPISODES.find((x) => x.slug === slug)!;
  const full = fullBeats(e);
  return (
    <AbsoluteFill style={{background: C.bg}}>
      {e.beats.map((beat, i) => {
        const b = timing.beats[i];
        if (!b) return null;
        const from = f(b.start), frames = f(b.start + b.duration) - from;
        const words = 'say' in beat ? b.words : undefined;
        return (
          <Sequence key={i} from={from} durationInFrames={frames}>
            {'clip' in beat ? <FilmClip e={e} id={beat.clip} frames={frames} index={i} full={full[i]} /> : <Narrated e={e} shots={beat.shots} frames={frames} beatIndex={i} words={words} full={full[i]} />}
            {'say' in beat && b.voice && <Audio src={staticFile(b.voice)} />}
            {words && <Captions words={words} fix={e.captionText} />}
            {e.legacyBug && <Bug chapter={beat.chapter} />}
          </Sequence>
        );
      })}
      {timing.music !== false && <Music e={e} timing={timing} />}
    </AbsoluteFill>
  );
}

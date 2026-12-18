// Reusable channel calls to action, independent of any episode.
//   <SubscribeCTA/>  mid-video: a YouTube-style channel panel, a cursor clicks Subscribe, the bell rings.
//   <EndCTA/>        closing: Like, Share and Subscribe buttons clicked in turn, the mascot waves.
// Original vectors only (no YouTube logo). Frame-driven only. Preview: compositions "cta-subscribe" and "cta-outro".
import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {TVHead, usePose} from '../collage/characters';
import './fonts';

export const CHANNEL = {name: 'Movie Idiots', handle: '@movieidiots5542', blurb: 'Film revisits, stories and honest takes'};
export const SUBSCRIBE_FRAMES = 150;
export const OUTRO_FRAMES = 240;
export const ENDSCREEN_FRAMES = 870;

const C = {bg: '#07070a', panel: '#0f0f0f', line: '#272727', ink: '#f1f1f1', dim: '#aaaaaa', red: '#ff0033', grey: '#3a3a3a', gold: '#f2ba4b', blue: '#3ea6ff'};
const F = {title: '"Arial Black", "Mukta", sans-serif', ui: '"Roboto", "Mukta", "Segoe UI", sans-serif'};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

function Backdrop() {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 60% 45%, #7a101855 0%, ${C.bg} 65%)`}}>
      <AbsoluteFill style={{opacity: 0.07, backgroundImage: 'repeating-linear-gradient(90deg, #fff 0 1px, transparent 1px 120px)', backgroundPosition: `${(frame * 0.4) % 120}px 0`}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 55%, #000000dd 100%)'}} />
    </AbsoluteFill>
  );
}

/** The channel avatar: the TV-head mascot in a circle. */
function Avatar({size}: {size: number}) {
  return (
    <div style={{width: size, height: size, borderRadius: '50%', overflow: 'hidden', background: 'radial-gradient(circle at 50% 35%, #f2ba4b, #b5651d)', flexShrink: 0, position: 'relative', boxShadow: '0 0 0 4px #ffffff22'}}>
      <div style={{position: 'absolute', left: -size * 0.265, top: -size * 0.1}}>
        <TVHead width={size * 1.5} expression="happy" pose={usePose([{at: 0, pose: 'idle'}])} mouth={0} />
      </div>
    </div>
  );
}

function Bell({size, ring = 0, filled}: {size: number; ring?: number; filled?: boolean}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{transform: `rotate(${ring}deg)`, transformOrigin: '50% 10%'}}>
      <path d="M12 2.5c-.8 0-1.4.6-1.4 1.4v.6C7.9 5.2 6 7.6 6 10.5v5l-2 2v1h16v-1l-2-2v-5c0-2.9-1.9-5.3-4.6-6v-.6c0-.8-.6-1.4-1.4-1.4z" fill={filled ? C.ink : 'none'} stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round" />
      <path d="M9.8 20.2a2.3 2.3 0 0 0 4.4 0" fill="none" stroke={C.ink} strokeWidth={1.6} strokeLinecap="round" />
    </svg>
  );
}

function Thumb({size, filled}: {size: number; filled?: boolean}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M2.5 10h4v11h-4zM8.5 21h9.2c.9 0 1.7-.6 1.9-1.5l1.6-6.6c.3-1.2-.6-2.4-1.9-2.4h-5.6l.9-4.3c.2-1-.5-2.2-1.6-2.2L8.5 10z" fill={filled ? C.ink : 'none'} stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round" />
    </svg>
  );
}

function ShareIcon({size}: {size: number}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M14 4l7 7.5-7 7.5v-4.5c-5 0-8.5 1.5-11 5 1-5 4-10 11-11z" fill="none" stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round" />
    </svg>
  );
}

/** A mouse pointer that glides along `path` (frame → [x, y]) and dips on each click frame. */
function Cursor({points, clicks}: {points: {at: number; x: number; y: number}[]; clicks: number[]}) {
  const frame = useCurrentFrame();
  // Keep the keyframes strictly increasing even when spoken-word clicks land close together.
  const ats = points.reduce<number[]>((acc, p) => [...acc, Math.max(p.at, (acc[acc.length - 1] ?? -1) + 1)], []);
  const opts = {...clamp, easing: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)};
  const x = interpolate(frame, ats, points.map((p) => p.x), opts);
  const y = interpolate(frame, ats, points.map((p) => p.y), opts);
  const press = clicks.reduce((m, c) => Math.max(m, interpolate(frame, [c - 3, c, c + 5], [0, 1, 0], clamp)), 0);
  const ripple = clicks.map((c) => frame - c).find((d) => d >= 0 && d < 16);
  return (
    <div style={{position: 'absolute', left: x, top: y, pointerEvents: 'none'}}>
      {ripple !== undefined && <div style={{position: 'absolute', left: -40, top: -40, width: 80, height: 80, borderRadius: '50%', border: '4px solid #ffffffcc', transform: `scale(${0.3 + ripple / 10})`, opacity: 1 - ripple / 16}} />}
      <svg width={64} height={64} viewBox="0 0 24 24" style={{transform: `scale(${1 - press * 0.18})`, transformOrigin: '0 0', filter: 'drop-shadow(0 6px 10px #000000aa)'}}>
        <path d="M3 2l15 11.5-6.6.9 3.8 7.4-3 1.5-3.8-7.4L3 20.5z" fill="#fff" stroke="#111" strokeWidth={1.2} strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function Pill({children, bg, scale = 1, width}: {children: React.ReactNode; bg: string; scale?: number; width?: number}) {
  return (
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, height: 96, width, padding: '0 44px', borderRadius: 48, background: bg, color: bg === C.ink ? '#0f0f0f' : C.ink, fontFamily: F.ui, fontWeight: 700, fontSize: 40, transform: `scale(${scale})`, whiteSpace: 'nowrap'}}>
      {children}
    </div>
  );
}

function Headline({children, delay = 0}: {children: React.ReactNode; delay?: number}) {
  const p = ease(interpolate(useCurrentFrame() - delay, [0, 14], [0, 1], clamp));
  return <div style={{fontFamily: F.title, fontSize: 84, color: C.ink, textTransform: 'uppercase', letterSpacing: 1, opacity: p, transform: `translateY(${(1 - p) * 30}px)`, textShadow: '0 10px 30px #000000aa', textAlign: 'center'}}>{children}</div>;
}

const ringAt = (frame: number, from: number) => (frame >= from && frame < from + 24 ? 22 * Math.sin((frame - from) * 1.3) * (1 - (frame - from) / 24) : 0);

/** Mid-video subscribe card. `clickAt` is the frame where the cursor presses Subscribe (sync it to the spoken word). */
export function SubscribeCTA({clickAt = 50, headline = 'Enjoying the ride?', duration}: {clickAt?: number; headline?: string; duration?: number}) {
  const frame = useCurrentFrame();
  const {fps, durationInFrames: comp} = useVideoConfig();
  const durationInFrames = duration ?? comp;
  const panel = spring({frame: frame - 4, fps, config: {damping: 15, stiffness: 120}});
  const subscribed = frame >= clickAt;
  const pop = subscribed ? spring({frame: frame - clickAt, fps, config: {damping: 9, stiffness: 220}, from: 0.86, to: 1}) : 1;
  const bellClick = clickAt + 22;
  const out = interpolate(frame, [durationInFrames - 10, durationInFrames], [1, 0], clamp);
  const host = spring({frame: frame - 10, fps, config: {damping: 14, stiffness: 110}});
  const pose = usePose([{at: 0, pose: 'idle'}, {at: 14, pose: 'point'}, {at: clickAt + 6, pose: 'thumbsUp'}]);
  // Panel geometry, for the cursor targets.
  const P = {x: 560, y: 420, w: 1180};
  const button = {x: P.x + P.w - 330, y: P.y + 150};
  const bell = {x: P.x + P.w - 110, y: P.y + 150};
  return (
    <AbsoluteFill style={{opacity: out}}>
      <Backdrop />
      <div style={{position: 'absolute', left: 0, right: 0, top: 150}}><Headline>{headline}</Headline></div>
      <div style={{position: 'absolute', left: 90, top: 330 + (1 - host) * 700}}>
        <TVHead width={470} expression={subscribed ? 'happy' : 'wink'} pose={pose} mouth={0} />
      </div>
      <div style={{position: 'absolute', left: P.x, top: P.y, width: P.w, padding: 44, boxSizing: 'border-box', borderRadius: 32, background: C.panel, border: `2px solid ${C.line}`, boxShadow: '0 40px 90px #000000cc', display: 'flex', alignItems: 'center', gap: 36, transform: `translateY(${(1 - panel) * 80}px) scale(${0.92 + 0.08 * panel})`, opacity: panel}}>
        <Avatar size={220} />
        <div style={{flex: 1, minWidth: 0, fontFamily: F.ui}}>
          <div style={{fontSize: 54, fontWeight: 700, color: C.ink, display: 'flex', alignItems: 'center', gap: 14}}>{CHANNEL.name}</div>
          <div style={{fontSize: 32, color: C.dim, marginTop: 6}}>{CHANNEL.handle}</div>
          <div style={{fontSize: 30, color: C.dim, marginTop: 10}}>{CHANNEL.blurb}</div>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <Pill bg={subscribed ? C.grey : C.red} scale={pop} width={300}>
            {subscribed ? <><Bell size={40} ring={ringAt(frame, bellClick)} filled={frame >= bellClick} /> Subscribed</> : 'Subscribe'}
          </Pill>
        </div>
      </div>
      {frame >= bellClick && (
        <div style={{position: 'absolute', left: button.x - 30, top: P.y + 290, fontFamily: F.ui, fontSize: 34, color: C.gold, fontWeight: 700, opacity: interpolate(frame - bellClick, [0, 8], [0, 1], clamp)}}>
          🔔 All notifications on
        </div>
      )}
      <Cursor points={[{at: 0, x: 1900, y: 1150}, {at: 18, x: 1900, y: 1150}, {at: clickAt - 4, x: button.x, y: button.y}, {at: bellClick - 12, x: button.x, y: button.y}, {at: bellClick - 2, x: bell.x - 150, y: bell.y}, {at: bellClick + 30, x: bell.x - 150, y: bell.y}, {at: bellClick + 60, x: 1950, y: 1150}]} clicks={[clickAt, bellClick]} />
    </AbsoluteFill>
  );
}

/** Closing card: Like, Share and Subscribe, each clicked in turn. */
export function EndCTA({headline = 'Thanks for watching', duration, clicks: at}: {headline?: string; duration?: number; clicks?: {like: number; share: number; sub: number}}) {
  const frame = useCurrentFrame();
  const {fps, durationInFrames: comp} = useVideoConfig();
  const durationInFrames = duration ?? comp;
  const host = spring({frame: frame - 6, fps, config: {damping: 14, stiffness: 110}});
  const pose = usePose([{at: 0, pose: 'idle'}, {at: 10, pose: 'wave'}, {at: (at?.sub ?? 150), pose: 'thumbsUp'}]);
  const clicks = at ?? {like: 60, share: 105, sub: 150};
  const press = (at: number) => (frame >= at ? spring({frame: frame - at, fps, config: {damping: 9, stiffness: 220}, from: 0.86, to: 1}) : 1);
  const enter = (i: number) => ease(interpolate(frame - 16 - i * 7, [0, 14], [0, 1], clamp));
  const out = interpolate(frame, [durationInFrames - 12, durationInFrames], [1, 0], clamp);
  const likes = Math.round(interpolate(frame, [clicks.like, clicks.like + 30], [0, 1], clamp) * 1);
  const row = {y: 560, like: 760, share: 1150, sub: 1520};
  const items: {key: keyof typeof clicks; x: number; el: React.ReactNode}[] = [
    {key: 'like', x: row.like, el: <Pill bg={frame >= clicks.like ? C.blue : C.grey} scale={press(clicks.like)} width={320}><Thumb size={48} filled={frame >= clicks.like} /> {likes ? 'Liked' : 'Like'}</Pill>},
    {key: 'share', x: row.share, el: <Pill bg={C.grey} scale={press(clicks.share)} width={320}><ShareIcon size={48} /> Share</Pill>},
    {key: 'sub', x: row.sub, el: <Pill bg={frame >= clicks.sub ? C.grey : C.red} scale={press(clicks.sub)} width={360}>{frame >= clicks.sub ? <><Bell size={44} ring={ringAt(frame, clicks.sub + 4)} filled /> Subscribed</> : 'Subscribe'}</Pill>},
  ];
  return (
    <AbsoluteFill style={{opacity: out}}>
      <Backdrop />
      <div style={{position: 'absolute', left: 0, right: 0, top: 170}}><Headline>{headline}</Headline></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 290, textAlign: 'center', fontFamily: F.ui, fontSize: 40, color: C.gold, fontWeight: 700, opacity: enter(0)}}>Like · Share · Subscribe</div>
      <div style={{position: 'absolute', left: 60, top: 360 + (1 - host) * 700}}>
        <TVHead width={500} expression="happy" pose={pose} mouth={0} />
      </div>
      {items.map((it, i) => (
        <div key={it.key} style={{position: 'absolute', left: it.x, top: row.y, transform: `translate(-50%, -50%) translateY(${(1 - enter(i)) * 60}px)`, opacity: enter(i)}}>{it.el}</div>
      ))}
      {frame >= clicks.share && frame < clicks.share + 40 && (
        <div style={{position: 'absolute', left: row.share, top: row.y + 110, transform: 'translateX(-50%)', padding: '14px 30px', borderRadius: 14, background: C.ink, color: '#0f0f0f', fontFamily: F.ui, fontWeight: 700, fontSize: 32, whiteSpace: 'nowrap', opacity: interpolate(frame - clicks.share, [0, 6, 32, 40], [0, 1, 1, 0], clamp)}}>
          Link copied!
        </div>
      )}
      <div style={{position: 'absolute', left: 0, right: 0, top: 760, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 30, opacity: ease(interpolate(frame - 30, [0, 14], [0, 1], clamp))}}>
        <Avatar size={110} />
        <div style={{fontFamily: F.ui}}>
          <div style={{fontSize: 44, fontWeight: 700, color: C.ink}}>{CHANNEL.name}</div>
          <div style={{fontSize: 30, color: C.dim}}>{CHANNEL.handle}</div>
        </div>
      </div>
      <Cursor points={[{at: 0, x: 1950, y: 1150}, {at: 24, x: 1950, y: 1150}, {at: clicks.like - 4, x: row.like, y: row.y + 10}, {at: clicks.like + 14, x: row.like, y: row.y + 10}, {at: clicks.share - 4, x: row.share, y: row.y + 10}, {at: clicks.share + 14, x: row.share, y: row.y + 10}, {at: clicks.sub - 4, x: row.sub, y: row.y + 10}, {at: clicks.sub + 30, x: row.sub, y: row.y + 10}, {at: clicks.sub + 60, x: 1950, y: 1150}]} clicks={[clicks.like, clicks.share, clicks.sub]} />
    </AbsoluteFill>
  );
}

/**
 * End page (reusable): music up, series logo reveal, drifting embers, the mascot bobbing on the beat, and framed
 * spaces for YouTube end-screen elements (two videos and the subscribe button; add them in YouTube Studio, last 5-20 s).
 * Frames: video boxes at x 200 / 1040, y 300, 680x383; subscribe circle centred at (960, 850), 220 px.
 */
export function EndScreen({logo, next, duration, bpm = 92, tagline = 'One Marvel movie at a time', nextLabel = 'Next on the road', accent = '#3cff6a', glow = '#1d7a3a'}: {logo?: string; next: string; duration?: number; bpm?: number; tagline?: string; nextLabel?: string; accent?: string; glow?: string}) {
  const frame = useCurrentFrame();
  const {fps, durationInFrames: comp} = useVideoConfig();
  const total = duration ?? comp;
  const logoIn = spring({frame: frame - 6, fps, config: {damping: 12, stiffness: 90}});
  // Logo starts big in the centre, then moves up to make room for the end-screen frames.
  const settle = ease(interpolate(frame, [fps * 3.2, fps * 4.4], [0, 1], clamp));
  const frames = ease(interpolate(frame, [fps * 4.2, fps * 5.2], [0, 1], clamp));
  const out = interpolate(frame, [total - fps * 1.5, total], [1, 0], clamp);
  const beat = (frame * bpm) / (60 * fps);
  const bob = Math.pow(Math.abs(Math.sin(Math.PI * beat)), 3);
  const embers = Array.from({length: 46}, (_, i) => {
    const seed = Math.sin(i * 91.7) * 10000;
    const r = seed - Math.floor(seed);
    const speed = 0.6 + ((i * 37) % 10) / 8;
    const y = 1100 - ((frame * speed + i * 53) % 1200);
    const x = (r * 1920 + Math.sin((frame + i * 40) / 50) * 30) % 1920;
    return {x, y, s: 3 + (i % 4) * 2, o: 0.25 + (i % 5) * 0.12, gold: i % 3 === 0};
  });
  const Box = ({x, label, title, delay}: {x: number; label: string; title?: string; delay: number}) => {
    const p = ease(interpolate(frame - fps * 4.2 - delay, [0, 18], [0, 1], clamp));
    const glow = 0.5 + 0.5 * Math.sin(frame / 12 + x);
    return (
      <div style={{position: 'absolute', left: x, top: 300, width: 680, height: 383, opacity: p, transform: `translateY(${(1 - p) * 40}px)`}}>
        <div style={{position: 'absolute', left: 0, top: -64, fontFamily: F.title, fontSize: 34, color: C.gold, textTransform: 'uppercase', letterSpacing: 2}}>{label}</div>
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, border: `3px solid rgba(242,186,75,${0.45 + 0.4 * glow})`, background: '#ffffff08', boxShadow: `0 0 ${20 + 30 * glow}px #f2ba4b44, inset 0 0 60px #00000088`}} />
        {title && <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 40, fontFamily: F.title, fontSize: 54, color: '#ffffff55', textTransform: 'uppercase'}}>{title}</div>}
      </div>
    );
  };
  return (
    <AbsoluteFill style={{opacity: out, background: C.bg}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at ${50 + 10 * Math.sin(frame / 90)}% ${45 + 6 * Math.cos(frame / 70)}%, ${glow}44 0%, #7a101833 35%, ${C.bg} 70%)`}} />
      {/* Light rays behind the logo. */}
      <AbsoluteFill style={{opacity: 0.18 * (1 - settle) * logoIn, background: `repeating-conic-gradient(from ${frame * 0.4}deg at 50% 45%, ${accent} 0deg 4deg, transparent 4deg 18deg)`}} />
      {embers.map((m, i) => (
        <div key={i} style={{position: 'absolute', left: m.x, top: m.y, width: m.s, height: m.s, borderRadius: '50%', background: m.gold ? C.gold : accent, opacity: m.o, boxShadow: `0 0 ${m.s * 3}px ${m.gold ? C.gold : accent}`}} />
      ))}
      <div style={{position: 'absolute', left: '50%', top: interpolate(settle, [0, 1], [470, 120]), transform: `translate(-50%, -50%) scale(${logoIn * interpolate(settle, [0, 1], [1, 0.42]) * (1 + 0.015 * bob)})`, filter: `drop-shadow(0 0 ${30 + 20 * bob}px ${accent}88)`}}>
        {logo ? <Img src={logo} style={{width: 900}} /> : <div style={{fontFamily: F.title, fontSize: 190, lineHeight: 1, color: C.gold, textTransform: 'uppercase', letterSpacing: 6, whiteSpace: 'nowrap'}}>Movie Idiots</div>}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', fontFamily: F.title, fontSize: 44, color: C.ink, textTransform: 'uppercase', letterSpacing: 2, opacity: interpolate(frame, [fps * 1.4, fps * 2], [0, 1], clamp) * (1 - frames)}}>
        {tagline}
      </div>
      <Box x={200} label={nextLabel} title={next} delay={0} />
      <Box x={1040} label="Watch next" delay={6} />
      {/* Subscribe button space (YouTube draws the channel icon here). */}
      <div style={{position: 'absolute', left: 960 - 110, top: 850 - 110, width: 220, height: 220, borderRadius: '50%', border: `4px solid ${C.red}`, boxShadow: `0 0 ${24 + 24 * bob}px ${C.red}88`, opacity: frames, transform: `scale(${0.9 + 0.1 * frames + 0.03 * bob})`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 985, textAlign: 'center', fontFamily: F.ui, fontWeight: 700, fontSize: 34, color: C.ink, opacity: frames}}>Subscribe</div>
      <div style={{position: 'absolute', left: 24, top: 720 - 22 * bob, opacity: frames}}>
        <TVHead width={280} expression="happy" pose={usePose([{at: 0, pose: 'wave'}])} mouth={0} />
      </div>
    </AbsoluteFill>
  );
}

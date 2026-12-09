// Face-on-clip gag test: the mascot head (or a label) rides a tracked head in a film clip.
// Tracks come from projects/mascot/facetest/track.py (numpy NCC tracker, or hand keyframes for push-ins), in
// source pixels (640x352).
//
// Style, learned from Indian meme edits (Tiwariji Editz "Indian Meme Legends", Kinemaster face-swap tutorials):
// - the head replaces the actor's head at roughly real head size and sits on the neck; it is not a floating sticker;
// - it is there from the first frame of the shot to the last: no pop-in, no freeze, no zoom;
// - the overlay matches the footage (softened to the plate's resolution, same light), so it reads as part of the shot;
// - labels are plain white text, no box, no rotation, no animation; a thin black edge only where white is unreadable.
import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {TVHead} from './TVHead';
import type {Face2} from './ScreenFace';
import track from '../../../public/mascot-test/track.json';

type Key = {t: number; x: number; y: number; w: number};
type Shot = {start: number; end: number; keys: Key[]};
const T = track as unknown as Record<'boss' | 'wife' | 'aadi', Shot>;

const SRC_W = 640;
const SCALE = 1920 / SRC_W; // 3x: the 640x352 source fills the width (its own letterbox stays)
const Y_OFF = (1080 - 352 * SCALE) / 2;
/** Softening that matches a 3x-upscaled 352p plate. A 1080p source would use about 0.4 px. */
const PLATE_BLUR = 1.6;

/** Moving-average smoothing so the overlay does not jitter with the tracker. */
function at(keys: Key[], t: number, win = 2): Key {
  const i = Math.max(0, Math.min(keys.length - 1, Math.round(t * 25)));
  const span = keys.slice(Math.max(0, i - win), Math.min(keys.length, i + win + 1));
  const avg = (f: (k: Key) => number) => span.reduce((a, k) => a + f(k), 0) / span.length;
  return {t, x: avg((k) => k.x), y: avg((k) => k.y), w: avg((k) => k.w)};
}

/** The TV head sits where the actor's head is: screen over the face, case about 1.3x the head width. */
function HeadOn({k, face, size}: {k: Key; face: Face2; size: number}) {
  const W = k.w * SCALE * size;
  const H = (W * 400) / 360;
  return (
    <div
      style={{
        position: 'absolute', left: k.x * SCALE - W * 0.5, top: Y_OFF + k.y * SCALE - H * 0.6, width: W,
        filter: `blur(${PLATE_BLUR}px) saturate(0.85) contrast(0.92) drop-shadow(0 ${W * 0.03}px ${W * 0.05}px rgba(0,0,0,.45))`,
      }}
    >
      <TVHead width={W} headOnly face2={face} idle={false} />
    </div>
  );
}

/** dx/dy in head widths from the head centre. Names sit beside or just below the face, never at the bottom of the
 * frame (that space is for captions of actions and events). `follow` keeps the name beside a head that moves or grows
 * (push-ins); otherwise it stays where it starts, as in meme edits. */
type LabelPos = {dx: number; dy: number; align?: 'left' | 'center' | 'right'; follow?: boolean};

/** Plain white caption near the person. `edge` adds a thin black outline where white would not read. */
function Label({k, text, pos, edge = false}: {k: Key; text: string; pos: LabelPos; edge?: boolean}) {
  const align = pos.align ?? 'center';
  const shift = align === 'center' ? '-50%' : align === 'right' ? '-100%' : '0%';
  return (
    <div
      style={{
        position: 'absolute', left: (k.x + k.w * pos.dx) * SCALE, top: Y_OFF + (k.y + k.w * pos.dy) * SCALE,
        transform: `translate(${shift}, -50%)`, whiteSpace: 'pre',
        fontFamily: 'Arial, Helvetica, sans-serif', fontWeight: 700, fontSize: 58, color: '#fff', lineHeight: 1.1, textAlign: align,
        WebkitTextStroke: edge ? '2px #000' : undefined, paintOrder: 'stroke fill',
        textShadow: edge ? undefined : '0 2px 6px rgba(0,0,0,.35)',
      }}
    >
      {text}
    </div>
  );
}


/** One tracked shot: the film plays straight through; the head and the label follow the person. */
function TrackedShot({shot, face, headSize = 1.4, label, pos, edge}: {shot: Shot; face?: Face2; headSize?: number; label?: string; pos?: LabelPos; edge?: boolean}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const k = at(shot.keys, frame / fps);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <div style={{position: 'absolute', left: 0, top: Y_OFF, width: 1920, height: 352 * SCALE}}>
        <OffthreadVideo src={staticFile('mascot-test/heli.mp4')} startFrom={Math.round(shot.start * fps)} style={{width: '100%', height: '100%'}} />
      </div>
      {face && <HeadOn k={k} face={face} size={headSize} />}
      {/* labels stay where they start (meme style), only the head tracks */}
      {label && pos && <Label k={pos.follow ? k : at(shot.keys, 0)} text={label} pos={pos} edge={edge} />}
    </AbsoluteFill>
  );
}

const len = (s: Shot) => Math.round((s.end - s.start) * 25);
export const FACEGAG_SHOTS = [
  {id: 'boss', frames: len(T.boss)},
  {id: 'wife', frames: len(T.wife)},
  {id: 'aadi', frames: len(T.aadi)},
];
export const FACEGAG_FRAMES = FACEGAG_SHOTS.reduce((a, s) => a + s.frames, 0);

/** Cold-open test: the Boss arrives as the Movie Idiot, the subscribers stare, the first roast target is named. */
export function FaceGagTest() {
  let from = 0;
  const seq = (id: string, frames: number, el: React.ReactNode) => {
    const s = <Sequence key={id} from={from} durationInFrames={frames}>{el}</Sequence>;
    from += frames;
    return s;
  };
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {seq('boss', FACEGAG_SHOTS[0].frames, <TrackedShot shot={T.boss} face="masterpiece" headSize={1.45} label="Movie Idiot" pos={{dx: 0, dy: 1.1}} />)}
      {seq('wife', FACEGAG_SHOTS[1].frames, <TrackedShot shot={T.wife} face="love" headSize={1.45} label={'Movie Idiots\nsubscribers'} pos={{dx: 0.85, dy: -0.05, align: 'left', follow: true}} edge />)}
      {seq('aadi', FACEGAG_SHOTS[2].frames, <TrackedShot shot={T.aadi} label="KRK" pos={{dx: 0.75, dy: -0.1, align: 'left'}} />)}
    </AbsoluteFill>
  );
}

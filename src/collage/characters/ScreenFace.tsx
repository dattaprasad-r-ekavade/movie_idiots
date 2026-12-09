// Mascot v2 faces: bigger, roast-ready expressions drawn on the TV screen, each with its own screen effect.
// Screen box in TVHead's viewBox: x 172..392, y 150..346 (centre 282, 248). Everything is deterministic per frame.
import React from 'react';
import {random} from 'remotion';

export const FACES2 = [
  'talk', 'masterpiece', 'disbelief', 'facepalm', 'cringe', 'deadInside', 'mindBlown', 'buffering', 'laugh',
  'rage', 'crying', 'suspicious', 'bored', 'shock', 'judging', 'love', 'win', 'sin',
] as const;
export type Face2 = (typeof FACES2)[number];

export const GLOW2 = '#86f3ff';
/** Screen colour per face: glow (lines) and tint (screen background). */
export function facePalette(face: Face2): {glow: string; tint: string} {
  switch (face) {
    case 'rage': case 'sin': return {glow: '#ff6a5c', tint: '#2a0d0d'};
    case 'love': return {glow: '#ff9ad5', tint: '#2a0d20'};
    case 'win': case 'masterpiece': return {glow: '#ffd75e', tint: '#221a06'};
    case 'deadInside': return {glow: '#7dff9a', tint: '#06180c'};
    case 'shock': return {glow: GLOW2, tint: '#1d3a44'};
    default: return {glow: GLOW2, tint: '#0d1a1f'};
  }
}

const CX = 282;
const EY = 228; // eye line
const MY = 300; // mouth line
const EL = CX - 50; // left eye x
const ER = CX + 50; // right eye x

function star(cx: number, cy: number, r: number) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.45 : r;
    pts.push(`${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr}`);
  }
  return pts.join(' ');
}
const heart = (cx: number, cy: number, s: number) =>
  `M${cx},${cy + s * 0.9} C${cx - s * 1.6},${cy - s * 0.2} ${cx - s * 0.7},${cy - s * 1.3} ${cx},${cy - s * 0.4} C${cx + s * 0.7},${cy - s * 1.3} ${cx + s * 1.6},${cy - s * 0.2} ${cx},${cy + s * 0.9}Z`;

/** Talking mouth: an open rounded slot whose height follows `open` (0..1). */
function TalkMouth({open, glow, y = MY, w = 64}: {open: number; glow: string; y?: number; w?: number}) {
  const h = 10 + open * 44;
  return <rect x={CX - w / 2} y={y - h / 2} width={w} height={h} rx={Math.min(w / 2, h / 2)} fill={glow} />;
}

export function ScreenFace({face, frame, open = 0, count = 0, blink = false}: {face: Face2; frame: number; open?: number; count?: number; blink?: boolean}) {
  const {glow} = facePalette(face);
  const s = {stroke: glow, strokeWidth: 12, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none'};
  const pill = (x: number, y = EY, w = 36, h = 60) => <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={w / 2} fill={glow} />;
  const closed = (x: number) => <path d={`M${x - 26},${EY} Q${x},${EY + 12} ${x + 26},${EY}`} {...s} />;
  const talking = open > 0.08;

  switch (face) {
    case 'talk':
      return <>{blink ? <>{closed(EL)}{closed(ER)}</> : <>{pill(EL)}{pill(ER)}</>}{talking ? <TalkMouth open={open} glow={glow} /> : <path d={`M${CX - 36},${MY - 6} Q${CX},${MY + 18} ${CX + 36},${MY - 6}`} {...s} />}</>;

    case 'masterpiece': {
      const tw = 1 + Math.sin(frame / 4) * 0.12;
      return (
        <>
          <polygon points={star(EL, EY, 34 * tw)} fill={glow} />
          <polygon points={star(ER, EY, 34 * tw)} fill={glow} />
          {talking ? <TalkMouth open={open} glow={glow} w={84} /> : <path d={`M${CX - 56},${MY - 14} Q${CX},${MY + 40} ${CX + 56},${MY - 14}Z`} fill={glow} />}
          <polygon points={star(CX + 92, 178, 9)} fill={glow} opacity={0.5 + 0.5 * Math.sin(frame / 3)} />
          <polygon points={star(CX - 96, 184, 7)} fill={glow} opacity={0.5 + 0.5 * Math.cos(frame / 3)} />
        </>
      );
    }

    case 'disbelief': {
      // Picture roll: the face slides down and wraps, with a dark band, like a de-tuned CRT.
      const roll = ((frame * 9) % 196);
      const faceG = (
        <>
          {pill(EL, EY, 44, 44)}
          {pill(ER, EY - 6, 28, 70)}
          <path d={`M${CX - 30},${MY + 6} L${CX + 30},${MY + 6}`} {...s} />
        </>
      );
      return (
        <>
          <g transform={`translate(0 ${roll})`}>{faceG}</g>
          <g transform={`translate(0 ${roll - 196})`}>{faceG}</g>
          <rect x={172} y={150 + roll - 8} width={220} height={16} fill="#000" opacity={0.7} />
        </>
      );
    }

    case 'facepalm':
      return (
        <>
          <g opacity={0.45}>{closed(EL)}{closed(ER)}<path d={`M${CX - 30},${MY + 8} L${CX + 30},${MY + 8}`} {...s} /></g>
        </>
      );

    case 'cringe': {
      const sh = Math.sin(frame * 1.7) * 3;
      return (
        <g transform={`translate(${sh} 0)`}>
          <path d={`M${EL - 26},${EY - 22} L${EL + 22},${EY} L${EL - 26},${EY + 22}`} {...s} />
          <path d={`M${ER + 26},${EY - 22} L${ER - 22},${EY} L${ER + 26},${EY + 22}`} {...s} />
          <path d={`M${CX - 58},${MY} l14,-12 l14,12 l14,-12 l14,12 l14,-12 l14,12 l14,-12 l14,12`} {...s} strokeWidth={10} />
          {[0, 1, 2].map((i) => <path key={i} d={`M${190 + i * 8},${170 + i * 30} l-14,6`} {...s} strokeWidth={5} opacity={0.6} />)}
        </g>
      );
    }

    case 'deadInside': {
      // Heart-monitor flatline with one weak blip scrolling past.
      const x0 = 172 + ((frame * 6) % 260) - 20;
      return (
        <>
          <path d={`M${EL - 24},${EY - 10} L${EL + 24},${EY - 10}`} {...s} />
          <path d={`M${ER - 24},${EY - 10} L${ER + 24},${EY - 10}`} {...s} />
          <path d={`M172,${MY} L${x0},${MY} l10,-26 l10,40 l10,-14 L392,${MY}`} {...s} strokeWidth={8} />
        </>
      );
    }

    case 'mindBlown':
      return (
        <>
          {Array.from({length: 154}, (_, i) => {
            const r = random(`mb-${Math.floor(frame / 2)}-${i}`);
            return <rect key={i} x={172 + (i % 14) * 16} y={150 + Math.floor(i / 14) * 18} width={16} height={18} fill={`rgb(${r * 255},${r * 255},${r * 255})`} />;
          })}
          {frame % 24 < 16 && (
            <>
              <rect x={196} y={226} width={172} height={46} fill="#0033cc" />
              <text x={CX} y={259} textAnchor="middle" fontFamily="Impact, Arial Black, sans-serif" fontSize={30} fill="#fff">NO SIGNAL</text>
            </>
          )}
        </>
      );

    case 'buffering': {
      const k = Math.floor(frame / 3) % 8;
      return (
        <>
          {pill(EL, EY - 20, 28, 28)}{pill(ER, EY - 20, 28, 28)}
          {Array.from({length: 8}, (_, i) => {
            const a = (i / 8) * Math.PI * 2;
            const on = (i - k + 8) % 8;
            return <circle key={i} cx={CX + Math.cos(a) * 30} cy={MY - 8 + Math.sin(a) * 30} r={7} fill={glow} opacity={0.15 + (on / 8) * 0.85} />;
          })}
        </>
      );
    }

    case 'laugh': {
      const b = Math.abs(Math.sin(frame / 2.5)) * 6;
      return (
        <g transform={`translate(0 ${-b})`}>
          <path d={`M${EL - 28},${EY + 8} Q${EL},${EY - 28} ${EL + 28},${EY + 8}`} {...s} />
          <path d={`M${ER - 28},${EY + 8} Q${ER},${EY - 28} ${ER + 28},${EY + 8}`} {...s} />
          <path d={`M${CX - 62},${MY - 20} Q${CX},${MY + 58} ${CX + 62},${MY - 20}Z`} fill={glow} />
          <ellipse cx={EL - 34} cy={EY + 30} rx={6} ry={10} fill={glow} opacity={0.7} />
          <ellipse cx={ER + 34} cy={EY + 30} rx={6} ry={10} fill={glow} opacity={0.7} />
        </g>
      );
    }

    case 'rage': {
      const j = (random(`rg-${frame}`) - 0.5) * 4;
      return (
        <g transform={`translate(${j} ${j})`}>
          <path d={`M${EL - 32},${EY - 38} L${EL + 26},${EY - 14}`} {...s} />
          <path d={`M${ER + 32},${EY - 38} L${ER - 26},${EY - 14}`} {...s} />
          {pill(EL, EY + 8, 30, 34)}{pill(ER, EY + 8, 30, 34)}
          <rect x={CX - 48} y={MY - 18} width={96} height={38} rx={8} fill={glow} />
          {[-24, 0, 24].map((x) => <line key={x} x1={CX + x} y1={MY - 18} x2={CX + x} y2={MY + 20} stroke="#2a0d0d" strokeWidth={5} />)}
          <line x1={CX - 48} y1={MY + 1} x2={CX + 48} y2={MY + 1} stroke="#2a0d0d" strokeWidth={5} />
        </g>
      );
    }

    case 'crying': {
      const t = (frame * 5) % 60;
      return (
        <>
          <path d={`M${EL - 30},${EY - 30} L${EL + 22},${EY - 40}`} {...s} strokeWidth={9} />
          <path d={`M${ER + 30},${EY - 30} L${ER - 22},${EY - 40}`} {...s} strokeWidth={9} />
          {pill(EL, EY, 34, 34)}{pill(ER, EY, 34, 34)}
          {[EL, ER].map((x) => [0, 30].map((o) => <rect key={`${x}-${o}`} x={x - 6} y={EY + 22 + ((t + o) % 60) * 1.3} width={12} height={22} rx={6} fill={glow} opacity={0.8} />))}
          <path d={`M${CX - 34},${MY + 16} Q${CX},${MY - 14} ${CX + 34},${MY + 16}`} {...s} />
        </>
      );
    }

    case 'suspicious': {
      const look = Math.sin(frame / 12) * 10;
      return (
        <>
          <rect x={EL - 30 + look} y={EY - 6} width={52} height={16} rx={8} fill={glow} />
          <rect x={ER - 22 + look} y={EY - 6} width={52} height={16} rx={8} fill={glow} />
          <path d={`M${EL - 32},${EY - 26} L${EL + 28},${EY - 20}`} {...s} strokeWidth={9} />
          <path d={`M${ER - 28},${EY - 20} L${ER + 32},${EY - 26}`} {...s} strokeWidth={9} />
          <path d={`M${CX - 10},${MY + 4} L${CX + 34},${MY}`} {...s} />
        </>
      );
    }

    case 'bored': {
      const z = (frame % 60) / 60;
      return (
        <>
          <path d={`M${EL - 26},${EY - 4} L${EL + 26},${EY - 4}`} {...s} />
          <path d={`M${EL - 22},${EY - 4} Q${EL},${EY + 26} ${EL + 22},${EY - 4}Z`} fill={glow} />
          <path d={`M${ER - 26},${EY - 4} L${ER + 26},${EY - 4}`} {...s} />
          <path d={`M${ER - 22},${EY - 4} Q${ER},${EY + 26} ${ER + 22},${EY - 4}Z`} fill={glow} />
          <ellipse cx={CX} cy={MY + 4} rx={14} ry={10} fill={glow} />
          <text x={CX + 60 + z * 20} y={196 - z * 30} fontFamily="Impact, Arial Black, sans-serif" fontSize={30} fill={glow} opacity={1 - z}>Z</text>
          <text x={CX + 80 + z * 16} y={176 - z * 24} fontFamily="Impact, Arial Black, sans-serif" fontSize={20} fill={glow} opacity={1 - z}>z</text>
        </>
      );
    }

    case 'shock':
      return (
        <>
          <circle cx={EL} cy={EY - 4} r={32} {...s} />
          <circle cx={ER} cy={EY - 4} r={32} {...s} />
          <circle cx={EL} cy={EY - 4} r={8} fill={glow} />
          <circle cx={ER} cy={EY - 4} r={8} fill={glow} />
          <ellipse cx={CX} cy={MY + 6} rx={18} ry={26} {...s} />
        </>
      );

    case 'judging':
      return (
        <>
          <path d={`M${EL - 28},${EY - 30} L${EL + 24},${EY - 26}`} {...s} strokeWidth={9} />
          <path d={`M${ER - 26},${EY - 52} Q${ER},${EY - 70} ${ER + 28},${EY - 50}`} {...s} strokeWidth={9} />
          <rect x={EL - 4} y={EY - 14} width={30} height={22} rx={11} fill={glow} />
          <rect x={ER + 4} y={EY - 30} width={30} height={50} rx={15} fill={glow} />
          <path d={`M${CX - 34},${MY + 2} L${CX + 30},${MY + 2}`} {...s} />
        </>
      );

    case 'love': {
      const p = 1 + Math.sin(frame / 3) * 0.1;
      return (
        <>
          <path d={heart(EL, EY, 26 * p)} fill={glow} />
          <path d={heart(ER, EY, 26 * p)} fill={glow} />
          {talking ? <TalkMouth open={open} glow={glow} /> : <path d={`M${CX - 40},${MY - 8} Q${CX},${MY + 26} ${CX + 40},${MY - 8}`} {...s} />}
        </>
      );
    }

    case 'win':
    case 'sin': {
      const label = face === 'win' ? 'WIN' : 'SIN';
      return (
        <>
          <text x={CX} y={196} textAnchor="middle" fontFamily="Impact, Arial Black, sans-serif" fontSize={34} letterSpacing={6} fill={glow}>{label}</text>
          <text x={CX} y={318} textAnchor="middle" fontFamily="Impact, Arial Black, sans-serif" fontSize={120} fill={glow}>{String(count).padStart(2, '0')}</text>
        </>
      );
    }
  }
}

/** Effects drawn outside the screen (on the TV case), e.g. steam for rage. viewBox coords. */
export function CaseFx({face, frame}: {face: Face2; frame: number}) {
  if (face === 'facepalm') return (
    <>
      {/* white glove pressed over the screen */}
          <g transform={`translate(${CX + 6} ${EY + 4}) rotate(-18)`}>
            <ellipse cx={0} cy={0} rx={70} ry={58} fill="#f4efe6" stroke="#cfc6b5" strokeWidth={4} />
            {[-42, -14, 14, 42].map((x) => <rect key={x} x={x - 13} y={-96} width={26} height={62} rx={13} fill="#f4efe6" stroke="#cfc6b5" strokeWidth={4} />)}
            <rect x={-96} y={-18} width={30} height={56} rx={15} fill="#f4efe6" stroke="#cfc6b5" strokeWidth={4} transform="rotate(-40 -81 10)" />
          </g>
    </>
  );
  if (face !== 'rage') return null;
  return (
    <>
      {[0, 1, 2].map((i) => {
        const t = ((frame + i * 10) % 30) / 30;
        return <circle key={i} cx={[170, 300, 430][i] + Math.sin(t * 6) * 8} cy={118 - t * 80} r={14 + t * 22} fill="#e9eef2" opacity={(1 - t) * 0.8} />;
      })}
    </>
  );
}

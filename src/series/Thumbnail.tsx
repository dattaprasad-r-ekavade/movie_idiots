// Episode thumbnail (1280x720 still): a credited film still, a huge outlined two-line hook, a small kicker and the
// series badge. Optional `background` (e.g. a generated smoke/sparks plate) sits behind a masked still.
// No dates or episode numbers. Render: npx remotion still src/series/index.tsx thumb OUT --props=projects/series/SLUG/thumb.json
import React from 'react';
import {AbsoluteFill, continueRender, delayRender, Img, staticFile} from 'remotion';
import './fonts';

export type ThumbProps = {slug: string; image: string; kicker: string; lines: string[]; position?: string; background?: string};

// Anton (SIL OFL, public/fonts/anton) for the hook text.
if (typeof document !== 'undefined' && !(globalThis as {antonLoading?: boolean}).antonLoading) {
  (globalThis as {antonLoading?: boolean}).antonLoading = true;
  const handle = delayRender('Loading Anton');
  const face = new FontFace('Anton', `url(${staticFile('fonts/anton/Anton-Regular.ttf')})`);
  face.load().then((f) => { document.fonts.add(f); continueRender(handle); }).catch(() => continueRender(handle));
}

const file = (slug: string, key: string) => staticFile(`series/${slug}/images/${/\.(jpe?g|png|webp)$/i.test(key) ? key : `${key}.jpg`}`);
const outline = (px: number) => `${px}px #000`;

export function Thumbnail({slug, image, kicker, lines, position = '60% 30%', background}: ThumbProps) {
  return (
    <AbsoluteFill style={{background: '#05060a', overflow: 'hidden'}}>
      {background && <Img src={file(slug, background)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />}
      <Img src={file(slug, image)} style={{position: 'absolute', right: -30, top: 0, width: 860, height: 720, objectFit: 'cover', objectPosition: position,
        WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, #000 32%)', maskImage: 'linear-gradient(90deg, transparent 0%, #000 32%)', filter: 'contrast(1.15) saturate(1.2)'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 18% 55%, #000000cc 0%, transparent 55%)'}} />
      <div style={{position: 'absolute', left: 48, top: 60, width: 720, display: 'flex', flexDirection: 'column'}}>
        <div style={{alignSelf: 'flex-start', fontFamily: 'Anton, "Arial Black", sans-serif', fontSize: 52, color: '#ffd400', letterSpacing: 1, textTransform: 'uppercase', WebkitTextStroke: outline(8), paintOrder: 'stroke fill', transform: 'rotate(-2deg)', marginBottom: 6}}>{kicker}</div>
        {lines.map((l, i) => (
          <div key={l} style={{fontFamily: 'Anton, "Arial Black", sans-serif', fontSize: lines.length > 2 ? 150 : 178, lineHeight: 0.98, color: i === lines.length - 1 ? '#ff2d2d' : '#ffffff', textTransform: 'uppercase',
            WebkitTextStroke: outline(16), paintOrder: 'stroke fill', textShadow: '0 10px 0 #000, 0 0 40px #000c'}}>{l}</div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 48, bottom: 44, padding: '10px 22px', background: '#3cff6a', color: '#05060a', fontFamily: 'Anton, "Arial Black", sans-serif', fontSize: 34, letterSpacing: 2, borderRadius: 12, border: '4px solid #000', boxShadow: '0 0 34px #3cff6a88'}}>ROAD TO DOOMSDAY</div>
    </AbsoluteFill>
  );
}

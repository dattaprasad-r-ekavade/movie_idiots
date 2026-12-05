"""Builds the TV-head mascot as an AniCraft rig and a lip-sync test.

    python scripts/anicraft/build_tvhead.py [VOICE.mp3]

Geometry is copied from src/collage/characters/TVHead.tsx (viewBox 600x1000, feet at y≈960), so the AniCraft
mascot and the Remotion mascot match. Output in projects/mascot/:
  parts/*.svg            one SVG per body part, full 600x1000 canvas (placing a symbol at 300,500 keeps positions)
  tvhead-rig.anicraft    the rig: layers legs, arm L, torso, head, eyes, mouth, glass, arm R (parented)
  tvhead-test.anicraft   the rig + a 20 s test: poses, expressions, blinks and auto lip-sync on the voice
  tvhead-test.mp4        the test render (dark stage, with sound)

Rig rules:
  - Eyes and Mouth are multi-frame graphic symbols; an instance shows one frame (single_frame + first_frame).
  - Mouth frames 0-4 are the AniCraft lip-sync chart: rest, open, wide, round, closed. Expression mouths follow.
  - Arm angles follow TVHead's POSES: 0 = hanging down, positive swings the arm away from the body.
"""
import json, os, subprocess, sys

sys.path.insert(0, os.path.dirname(__file__))
from ani import Ani, CLI

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'projects', 'mascot')
PARTS = os.path.join(OUT, 'parts')
os.makedirs(PARTS, exist_ok=True)

SUIT, SUIT_DARK, CASE, CASE_LIGHT, SCREEN, GLOW = '#23283b', '#171a28', '#3a3f4b', '#555b6a', '#0d1a1f', '#86f3ff'
WHITE, RED, MARIGOLD, GLOVE_LINE = '#fffaf0', '#e0413a', '#f2a33a', '#cfc6b5'

POSES = {  # from TVHead.tsx
    'idle': ((10, -10), (10, -10)),
    'wave': ((10, -10), (140, 35)),
    'point': ((10, -10), (112, 6)),
    'shrug': ((34, 108), (34, 108)),
    'present': ((10, -10), (62, -48)),
    'facepalm': ((10, -10), (-152, -66)),
    'thumbsUp': ((10, -10), (28, 128)),
    'think': ((-12, -100), (-24, -138)),
}
EXPRESSIONS = ['neutral', 'happy', 'shock', 'skeptic', 'wink', 'sad', 'angry', 'blink']
MOUTHS = ['rest', 'open', 'wide', 'round', 'closed', 'happy', 'shock', 'sad', 'angry', 'skeptic']
SHOULDER = {'L': (190, 430), 'R': (410, 430)}
ELBOW = {'L': (190, 542), 'R': (410, 542)}


def svg(name, body):
    path = os.path.join(PARTS, f'{name}.svg')
    with open(path, 'w', encoding='utf-8') as f:
        f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 1000" width="600" height="1000">{body}</svg>')
    return path


def stroke(d, w=9, color=GLOW):
    """A glowing line: a wide faint halo under the line itself (AniCraft filters only work on movie clips)."""
    return (f'<path d="{d}" fill="none" stroke="{color}" stroke-opacity="0.22" stroke-width="{w + 12}" stroke-linecap="round"/>'
            f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{w}" stroke-linecap="round"/>')


def blob(shape):
    """A filled glowing shape (shape is an SVG element string with a {fill} placeholder)."""
    return shape.format(fill=f'fill="{GLOW}" fill-opacity="0.22" stroke="{GLOW}" stroke-opacity="0.22" stroke-width="12"') + shape.format(fill=f'fill="{GLOW}"')


def eye(x, y, kind, side):
    if kind == 'blink' or (kind == 'wink' and side == 'r'):
        return stroke(f'M{x-20},{y} Q{x},{y+8} {x+20},{y}')
    if kind == 'happy':
        return stroke(f'M{x-20},{y+6} Q{x},{y-22} {x+20},{y+6}')
    if kind == 'shock':
        return (f'<circle cx="{x}" cy="{y}" r="24" fill="none" stroke="{GLOW}" stroke-opacity="0.22" stroke-width="21"/>'
                f'<circle cx="{x}" cy="{y}" r="24" fill="none" stroke="{GLOW}" stroke-width="9"/>')
    if kind == 'sad':
        brow = f'M{x-24},{y-30} L{x+16},{y-40}' if side == 'l' else f'M{x-16},{y-40} L{x+24},{y-30}'
        return blob(f'<rect x="{x-13}" y="{y-16}" width="26" height="34" rx="13" {{fill}}/>') + stroke(brow, 7)
    if kind == 'angry':
        brow = f'M{x-24},{y-36} L{x+18},{y-22}' if side == 'l' else f'M{x-18},{y-22} L{x+24},{y-36}'
        return blob(f'<rect x="{x-13}" y="{y-12}" width="26" height="30" rx="10" {{fill}}/>') + stroke(brow, 7)
    if kind == 'skeptic' and side == 'l':
        return blob(f'<rect x="{x-16}" y="{y-4}" width="32" height="14" rx="7" {{fill}}/>') + stroke(f'M{x-22},{y-22} L{x+20},{y-16}', 7)
    if kind == 'skeptic':
        return blob(f'<rect x="{x-14}" y="{y-22}" width="28" height="40" rx="14" {{fill}}/>') + stroke(f'M{x-20},{y-44} Q{x},{y-56} {x+22},{y-42}', 7)
    return blob(f'<rect x="{x-14}" y="{y-22}" width="28" height="44" rx="14" {{fill}}/>')


def mouth(kind, x=282, y=296):
    return {
        'rest': stroke(f'M{x-26},{y} Q{x},{y+10} {x+26},{y}'),
        'closed': stroke(f'M{x-24},{y+2} L{x+24},{y+2}'),
        'open': blob(f'<rect x="{x-24}" y="{y-12}" width="48" height="26" rx="13" {{fill}}/>'),
        'wide': blob(f'<rect x="{x-32}" y="{y-17}" width="64" height="36" rx="18" {{fill}}/>'),
        'round': blob(f'<ellipse cx="{x}" cy="{y+2}" rx="13" ry="18" {{fill}}/>'),
        'happy': stroke(f'M{x-34},{y-8} Q{x},{y+30} {x+34},{y-8}'),
        'shock': (f'<ellipse cx="{x}" cy="{y+4}" rx="16" ry="22" fill="none" stroke="{GLOW}" stroke-opacity="0.22" stroke-width="21"/>'
                  f'<ellipse cx="{x}" cy="{y+4}" rx="16" ry="22" fill="none" stroke="{GLOW}" stroke-width="9"/>'),
        'sad': stroke(f'M{x-28},{y+12} Q{x},{y-12} {x+28},{y+12}'),
        'angry': stroke(f'M{x-30},{y+6} L{x+30},{y+6}'),
        'skeptic': stroke(f'M{x-26},{y+4} L{x+26},{y-6}'),
    }[kind]


def arm_parts(side):
    """Upper arm and forearm+glove at rest (hanging down), in stage space. The right arm mirrors the left about x=300."""
    m = (lambda x: 600 - x) if side == 'R' else (lambda x: x)
    rx = lambda x, w: m(x) - (w if side == 'R' else 0)  # left edge of a rect after mirroring
    upper = f'<rect x="{rx(165, 50)}" y="416" width="50" height="136" rx="25" fill="{SUIT}"/>'
    thumb_x, rot = m(166), (-25 if side == 'L' else 25)
    fore = (f'<rect x="{rx(168, 44)}" y="528" width="44" height="118" rx="22" fill="{SUIT}"/>'
            f'<rect x="{rx(169, 42)}" y="634" width="42" height="18" rx="6" fill="{WHITE}"/>'
            f'<circle cx="{m(190)}" cy="674" r="29" fill="{WHITE}" stroke="{GLOVE_LINE}" stroke-width="3"/>'
            f'<ellipse cx="{thumb_x}" cy="666" rx="10" ry="15" fill="{WHITE}" stroke="{GLOVE_LINE}" stroke-width="3" transform="rotate({rot} {thumb_x} 666)"/>')
    return upper, fore


def write_parts():
    p = {}
    p['legs'] = svg('legs', f'<path d="M232,640 L292,640 L288,930 L240,930Z" fill="{SUIT_DARK}"/><path d="M308,640 L368,640 L360,930 L312,930Z" fill="{SUIT_DARK}"/>'
                    '<path d="M222,925 Q226,905 262,905 L292,908 L294,955 L214,955 Q206,940 222,925Z" fill="#111"/><path d="M306,908 L338,905 Q374,905 378,925 Q394,940 386,955 L306,955Z" fill="#111"/>')
    p['torso'] = svg('torso', f'<rect x="270" y="372" width="60" height="34" rx="8" fill="#2a2d36"/><path d="M178,412 Q300,388 422,412 L398,668 L202,668Z" fill="{SUIT}"/>'
                     f'<path d="M262,402 L338,402 L300,540Z" fill="{WHITE}"/><path d="M262,402 L300,540 L240,470 L222,420Z" fill="{SUIT_DARK}"/><path d="M338,402 L300,540 L360,470 L378,420Z" fill="{SUIT_DARK}"/>'
                     f'<path d="M290,412 L310,412 L306,428 L294,428Z" fill="{RED}"/><path d="M294,426 L306,426 L318,508 L300,534 L282,508Z" fill="{RED}"/>'
                     f'<circle cx="300" cy="580" r="7" fill="#0d0f18"/><circle cx="300" cy="622" r="7" fill="#0d0f18"/><path d="M352,470 L392,466 L390,478 L352,482Z" fill="{WHITE}" fill-opacity="0.9"/>')
    speaker = ''.join(f'<line x1="414" y1="{y}" x2="440" y2="{y}" stroke="#22252d" stroke-width="5" stroke-linecap="round"/>' for y in (290, 304, 318, 332))
    p['head'] = svg('head', f'<line x1="300" y1="128" x2="212" y2="30" stroke="#9aa0ad" stroke-width="7" stroke-linecap="round"/><circle cx="212" cy="30" r="12" fill="{RED}"/>'
                    f'<line x1="300" y1="128" x2="398" y2="18" stroke="#9aa0ad" stroke-width="7" stroke-linecap="round"/><circle cx="398" cy="18" r="12" fill="{RED}"/>'
                    f'<ellipse cx="300" cy="130" rx="30" ry="12" fill="#2a2d36"/><rect x="148" y="124" width="304" height="256" rx="34" fill="{CASE}"/>'
                    f'<rect x="148" y="124" width="304" height="30" rx="15" fill="{CASE_LIGHT}" fill-opacity="0.6"/><rect x="160" y="138" width="244" height="220" rx="46" fill="#22252d"/>'
                    f'<rect x="172" y="150" width="220" height="196" rx="40" fill="{SCREEN}"/>'
                    f'<circle cx="426" cy="196" r="14" fill="#1c1e24"/><line x1="426" y1="196" x2="426" y2="184" stroke="{MARIGOLD}" stroke-width="4"/><circle cx="426" cy="246" r="14" fill="#1c1e24"/>'
                    f'{speaker}<circle cx="418" cy="360" r="5" fill="#ff4d4d"/>')
    scan = ''.join(f'<rect x="176" y="{y}" width="212" height="2" fill="#000" fill-opacity="0.3"/>' for y in range(156, 342, 6))
    p['glass'] = svg('glass', f'{scan}<ellipse cx="230" cy="180" rx="60" ry="22" fill="#fff" fill-opacity="0.06" transform="rotate(-18 230 180)"/>')
    for e in EXPRESSIONS:
        p[f'eyes-{e}'] = svg(f'eyes-{e}', eye(238, 232, e, 'l') + eye(326, 232, e, 'r'))
    for k in MOUTHS:
        p[f'mouth-{k}'] = svg(f'mouth-{k}', mouth(k))
    for s in 'LR':
        up, fore = arm_parts(s)
        p[f'upper{s}'] = svg(f'upper{s}', up)
        p[f'fore{s}'] = svg(f'fore{s}', fore)
    return p


def multi_frame_symbol(a, name, files, labels):
    """A graphic symbol with one keyframe per file (labelled), placed on the active layer at 300,500."""
    first = a('file.import_to_library', path=files[0], name=name)
    sym = first['symbol']
    a('symbol.edit', symbol=sym)
    info = a('doc.info')
    layer = info['layer']
    a('timeline.set_label', label=labels[0], layer=layer, frame=0)
    for i, (f, lab) in enumerate(zip(files[1:], labels[1:]), start=1):
        a('timeline.insert_blank_keyframe', layer=layer, frame=i)
        a('timeline.goto', frame=i)
        a('file.import', path=f, x=-300, y=-500, layer='active')  # symbol space is centred on the 600x1000 canvas
        a('timeline.set_label', label=lab, layer=layer, frame=i)
    a('symbol.exit', all=True)
    return sym


def build_rig(a, p):
    """Layers bottom to top. Returns {name: (layer id, element id)}."""
    a('doc.set_stage', width=600, height=1000, fps=30, background='#07070a')
    rig = {}
    base = a('doc.info')['layer']  # "Layer 1", used for the legs

    def part(name, file=None, symbol=None, layer=None):
        if layer is None:
            layer = a('layer.new', name=name)['layer']
        else:
            a('layer.rename', layer=layer, name=name)
        a('layer.select', layer=layer)
        if symbol is None:
            symbol = a('file.import_to_library', path=file, name=name)['symbol']
        el = a('library.place', symbol=symbol, x=300, y=500)['element']
        rig[name] = (layer, el)
        return layer, el

    part('legs', p['legs'], layer=base)
    part('upperL', p['upperL'])
    part('foreL', p['foreL'])
    part('torso', p['torso'])
    part('head', p['head'])
    lay = a('layer.new', name='eyes')['layer']
    eyes = multi_frame_symbol(a, 'Eyes', [p[f'eyes-{e}'] for e in EXPRESSIONS], EXPRESSIONS)
    part('eyes', symbol=eyes, layer=lay)
    lay = a('layer.new', name='mouth')['layer']
    mouth_sym = multi_frame_symbol(a, 'Mouth', [p[f'mouth-{k}'] for k in MOUTHS], MOUTHS)
    part('mouth', symbol=mouth_sym, layer=lay)
    part('glass', p['glass'])
    part('upperR', p['upperR'])
    part('foreR', p['foreR'])
    for name in ('eyes', 'mouth'):
        lay, el = rig[name]
        a('element.select', ids=[el])
        a('element.set_loop', loop='single_frame', first_frame=0)
    # Pivots: shoulders and elbows.
    for s in 'LR':
        a('element.select', ids=[rig[f'upper{s}'][1]])
        a('modify.transformation_point', x=SHOULDER[s][0], y=SHOULDER[s][1])
        a('element.select', ids=[rig[f'fore{s}'][1]])
        a('modify.transformation_point', x=ELBOW[s][0], y=ELBOW[s][1])
    # Parenting: forearm follows upper arm; arms and head follow the torso; face and glass follow the head.
    for child, parent in (('foreL', 'upperL'), ('foreR', 'upperR'), ('upperL', 'torso'), ('upperR', 'torso'), ('head', 'torso'),
                          ('eyes', 'head'), ('mouth', 'head'), ('glass', 'head')):
        a('layer.set_parent', layer=rig[child][0], parent=rig[parent][0])
    return rig


def set_on(a, rig, name, frame, **transform):
    lay, _ = rig[name]
    a('timeline.goto', frame=frame)
    a('layer.select', layer=lay, select=True)
    a('element.set_transform', **transform)


def key(a, rig, name, frame):
    a('timeline.insert_keyframe', layer=rig[name][0], frame=frame)


def pose_arms(a, rig, frame, pose):
    (ls, le), (rs, re) = POSES[pose]
    # Left arm is drawn unmirrored: positive = clockwise on screen. The right arm mirrors it.
    set_on(a, rig, 'upperL', frame, rotation=ls)
    # set_transform works in stage space, so the forearm gets the shoulder angle plus the elbow angle.
    set_on(a, rig, 'foreL', frame, rotation=ls + le)
    set_on(a, rig, 'upperR', frame, rotation=-rs)
    set_on(a, rig, 'foreR', frame, rotation=-(rs + re))


def face(a, rig, frame, part_name, index):
    lay, _ = rig[part_name]
    a('timeline.goto', frame=frame)
    a('layer.select', layer=lay, select=True)
    a('element.set_loop', loop='single_frame', first_frame=index)


def test_timeline(a, rig, voice, total):
    """Poses and expressions every ~2.5 s, a blink every ~3.3 s, idle breathing, then auto lip-sync on the voice."""
    for name, (lay, _) in rig.items():
        a('timeline.insert_frame', layer=lay, frame=total - 1)
    script = [('idle', 'neutral'), ('point', 'happy'), ('shrug', 'skeptic'), ('facepalm', 'sad'), ('think', 'skeptic'),
              ('thumbsUp', 'happy'), ('present', 'neutral'), ('wave', 'wink'), ('idle', 'angry')]
    step = total // len(script)
    T = 7  # frames for a pose change
    arm_layers = ['upperL', 'foreL', 'upperR', 'foreR']
    for i, (pose, expr) in enumerate(script):
        f = i * step
        if i == 0:
            pose_arms(a, rig, 0, pose)
        else:
            for n in arm_layers:
                key(a, rig, n, f)
                key(a, rig, n, f + T)
            pose_arms(a, rig, f + T, pose)
            for n in arm_layers:
                a('timeline.create_tween', layer=rig[n][0], frame=f, easing='CubicOut')
        if i:
            key(a, rig, 'eyes', f)
        face(a, rig, f, 'eyes', EXPRESSIONS.index(expr))
    # Blinks (4 frames) unless shocked.
    for b in range(70, total - 6, 100):
        i = min(len(script) - 1, b // step)
        if script[i][1] == 'shock':
            continue
        key(a, rig, 'eyes', b)
        key(a, rig, 'eyes', b + 4)
        face(a, rig, b, 'eyes', EXPRESSIONS.index('blink'))
        face(a, rig, b + 4, 'eyes', EXPRESSIONS.index(script[i][1]))
    # Breathing: the torso bobs 4 px on a 36-frame cycle (head and arms follow through parenting).
    for f in range(0, total - 18, 36):
        key(a, rig, 'torso', f)
        key(a, rig, 'torso', f + 18)
        set_on(a, rig, 'torso', f + 18, y=504)
        a('timeline.create_tween', layer=rig['torso'][0], frame=f, easing='SineInOut')
        if f + 36 < total:
            key(a, rig, 'torso', f + 36)
            set_on(a, rig, 'torso', f + 36, y=500)
            a('timeline.create_tween', layer=rig['torso'][0], frame=f + 18, easing='SineInOut')
    # Voice + auto lip-sync.
    a('timeline.goto', frame=0)
    snd = a('file.import', path=voice)
    sl = a('doc.info')['layer']
    a('timeline.insert_frame', layer=sl, frame=total - 1)
    a('layer.select', layer=rig['mouth'][0])
    a('element.select', ids=[rig['mouth'][1]])
    return a('sound.lip_sync', layer=rig['mouth'][0], element=rig['mouth'][1], sound_layer=sl, sound_frame=0,
             mouths={'rest': 'rest', 'open': 'open', 'wide': 'wide', 'round': 'round', 'closed': 'closed'})


def fresh(path):
    if os.path.exists(path):
        os.remove(path)
    subprocess.run([CLI, 'new', '--out', path, '--width', '600', '--height', '1000', '--fps', '30'], check=True, capture_output=True)


def main():
    voice = sys.argv[1] if len(sys.argv) > 1 else os.path.join(OUT, 'test-voice.mp3')
    p = write_parts()
    rig_file = os.path.join(OUT, 'tvhead-rig.anicraft')
    fresh(rig_file)
    a = Ani(rig_file, OUT if voice.startswith(OUT) else ROOT)
    rig = build_rig(a, p)
    a('file.save_as', path=rig_file, confirm=True)
    a('file.export_png', path=os.path.join(OUT, 'rig.png'), confirm=True)
    total = int(float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', voice])) * 30) + 15
    lip = test_timeline(a, rig, voice, total)
    print('lip-sync:', json.dumps({k: lip[k] for k in ('keys', 'from', 'to', 'counts') if k in lip}))
    a('file.save_as', path=os.path.join(OUT, 'tvhead-test.anicraft'), confirm=True)
    a('file.export_video', path=os.path.join(OUT, 'tvhead-test.mp4'), confirm=True)
    a.close()
    print('ok', total, 'frames')


if __name__ == '__main__':
    main()

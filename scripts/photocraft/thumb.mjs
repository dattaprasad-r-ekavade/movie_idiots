// Build a Road to Doomsday thumbnail in PhotoCraft (headless `photocraft-cli run`): a background plate (Codex or a
// film still), grade, darkening for the text side, Impact hook text with stroke/glow, a kicker and the series badge.
// Writes a layered .pcraft (editable in PhotoCraft) and a 1280x720 JPG.
//   node scripts/photocraft/thumb.mjs projects/series/SLUG/thumb.photocraft.json
// The JSON: {plate, out, steps:[{cmd, params}...]} where `steps` is a list of PhotoCraft engine commands, or the
// shorthand layout below (kicker, lines, colours, badge) expanded by layout().
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {resolve, dirname, basename} from 'node:path';

const CLI = process.env.PHOTOCRAFT_CLI || 'C:\\Program Files\\ArtCraft\\PhotoCraft\\photocraft-cli.exe';

/** Expand the shorthand thumbnail layout into engine commands. */
export function layout(s) {
  const W = 1280, H = 720, font = s.font || 'Impact';
  const steps = [{cmd: 'image.imageSize', params: {width: W, height: H}}];
  if (s.flip) steps.push({cmd: 'image.imageRotation.flipCanvasHorizontal', params: {}});
  if (s.blur) steps.push({cmd: 'filter.blur.gaussianBlur', params: {radius: s.blur}});
  if (s.flare) steps.push({cmd: 'filter.render.lensFlare', params: {brightness: s.flare.brightness ?? 90, centerX: s.flare.x, centerY: s.flare.y, lens: 'moviePrime'}});
  steps.push({cmd: 'layer.newAdjustmentLayer.curves', params: {points: [[0, 0], [60, 45], [190, 210], [255, 255]]}});
  steps.push({cmd: 'layer.newAdjustmentLayer.vibrance', params: {vibrance: s.vibrance ?? 25, saturation: 5}});
  // Darken the text side so the hook reads at phone size.
  steps.push({cmd: 'shape.create', params: {kind: 'rect', rect: [0, 0, W, H], name: 'text shade',
    fill: {gradient: {stops: [[0, [0, 0, 0, 1]], [1, [0, 0, 0, 1]]], opacityStops: [[0, s.shade ?? 0.85], [0.6, 0]], angle: 0, style: 'linear'}}}});
  // Optional bottom shade for a title along the bottom edge ("shadeBottom": opacity at the bottom).
  if (s.shadeBottom) steps.push({cmd: 'shape.create', params: {kind: 'rect', rect: [0, 0, W, H], name: 'bottom shade',
    fill: {gradient: {stops: [[0, [0, 0, 0, 1]], [1, [0, 0, 0, 1]]], opacityStops: [[0, 0], [0.55, 0], [1, s.shadeBottom]], angle: s.shadeBottomAngle ?? 90, style: 'linear'}}}});
  // Hero: a cutout PNG (rembg) placed over the plate, with a rim glow to separate it from the background.
  for (const h of [].concat(s.hero || [])) {
    steps.push({cmd: 'file.placeEmbedded', params: {path: resolve(h.path), scale: h.scale ?? 100, fit: false, center: h.center ?? [900, 380]}});
    if (h.rim !== false) steps.push({cmd: 'layer.layerStyle.outerGlow', params: {color: h.rim || '#ffffff', opacity: 55, size: 18, spread: 4}});
    steps.push({cmd: 'layer.layerStyle.dropShadow', params: {color: '#000000', opacity: 70, angle: 120, distance: 14, size: 30, add: true}});
  }
  let y = s.top ?? 120;
  if (s.kicker) {
    steps.push({cmd: 'type.create', params: {x: s.left ?? 46, y, text: s.kicker, name: 'kicker', font, size: s.kickerSize ?? 52, color: s.kickerColor || '#ffd400'}});
    steps.push({cmd: 'layer.layerStyle.stroke', params: {size: 7, position: 'outside', color: '#000000'}});
    y += s.gap ?? 20;
  }
  s.lines.forEach((l, i) => {
    const size = l.size ?? 160;
    y += size * 0.9;
    const centred = s.align === 'center';
    steps.push({cmd: 'type.create', params: {x: centred ? W / 2 : s.left ?? 40, y, text: l.text, name: `line ${i + 1}`, font, size, color: l.color || '#ffffff', ...(centred ? {align: 'center'} : {})}});
    steps.push({cmd: 'layer.layerStyle.stroke', params: {size: l.stroke ?? 14, position: 'outside', color: '#000000'}});
    if (l.gradient) steps.push({cmd: 'layer.layerStyle.gradientOverlay', params: {from: l.gradient[0], to: l.gradient[1], angle: 90, add: true}});
    if (l.glow) steps.push({cmd: 'layer.layerStyle.outerGlow', params: {color: l.glow, opacity: 85, size: 34, spread: 10, add: true}});
    steps.push({cmd: 'layer.layerStyle.dropShadow', params: {color: '#000000', opacity: 80, angle: 90, distance: 10, size: 18, add: true}});
  });
  if (s.mark) {
    // Small, consistent series mark (instead of the big badge) so the hero and the words stay the only elements.
    steps.push({cmd: 'file.placeEmbedded', params: {path: resolve(s.mark.path || 'public/series/assets/logo.png'), scale: s.mark.scale ?? 20, fit: false, center: s.mark.center ?? [120, 660]}});
  }
  if (s.badge === true || (s.badge !== false && !s.mark)) {
    const bx = s.left ?? 44, by = H - 92, bw = 344, bh = 60;
    steps.push({cmd: 'shape.create', params: {kind: 'roundedRect', rect: [bx, by, bw, bh], radii: 12, name: 'badge', fill: '#3cff6a', stroke: {width: 4, color: '#000000', align: 'inside'}}});
    steps.push({cmd: 'layer.layerStyle.outerGlow', params: {color: '#3cff6a', opacity: 55, size: 24}});
    steps.push({cmd: 'type.create', params: {x: bx + bw / 2, y: by + 45, text: 'ROAD TO DOOMSDAY', name: 'badge text', align: 'center', font, size: 36, color: '#05060a', tracking: 60}});
  }
  return steps;
}

const specPath = process.argv[2];
if (specPath) {
  const spec = JSON.parse(readFileSync(specPath, 'utf8'));
  const root = resolve(dirname(specPath));
  const steps = spec.steps || layout(spec);
  const out = resolve(root, spec.out || 'thumbnail');
  const args = ['run', resolve(root, spec.plate)];
  for (const s of steps) args.push('--cmd', s.cmd, '--params', JSON.stringify(s.params || {}));
  execFileSync(CLI, [...args, '--out', `${out}.pcraft`], {stdio: ['ignore', 'ignore', 'inherit']});
  execFileSync(CLI, ['convert', `${out}.pcraft`, `${out}.jpg`], {stdio: 'inherit'});
  console.log(`Wrote ${out}.pcraft and ${basename(out)}.jpg`);
}

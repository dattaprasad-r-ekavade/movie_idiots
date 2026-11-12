// EffectCraft (After Effects-style JSX): transparent 2.5 s energy hit for the Road to Doomsday title card,
// overlaid in FilmCraft on the title beat (the Remotion card already draws the logo and episode name).
//   effectcraft-cli --empty script scripts/effectcraft/doomsday-opener.jsx --save-as projects/series/fx/opener.ecproj
//   effectcraft-cli --project projects/series/fx/opener.ecproj render --comp opener --out projects/series/fx/opener.mov --format prores --prores 4444 --channels rgba --audio off
var W = 1920, H = 1080, DUR = 2.5, FPS = 30;
var CENTER = [960, 470]; // the film title on the title card
var green = [0.24, 1, 0.42], gold = [0.95, 0.73, 0.29], white = [1, 1, 1];
var comp = app.project.items.addComp("opener", W, H, 1, DUR, FPS);

function ring(name, delay, width, endScale, color) {
  var layer = comp.layers.addShape();
  layer.name = name;
  var group = layer.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
  var items = group.property("ADBE Vectors Group");
  items.addProperty("ADBE Vector Shape - Ellipse").property("ADBE Vector Ellipse Size").setValue([500, 500]);
  var stroke = items.addProperty("ADBE Vector Graphic - Stroke");
  stroke.property("ADBE Vector Stroke Color").setValue(color);
  stroke.property("ADBE Vector Stroke Width").setValue(width);
  layer.transform.position.setValue(CENTER);
  layer.transform.scale.setValuesAtTimes([0.05 + delay, 0.9 + delay], [[10, 10], [endScale, endScale * 0.42]]);
  layer.transform.opacity.setValuesAtTimes([0.05 + delay, 0.15 + delay, 0.9 + delay], [0, 100, 0]);
  var glow = layer.Effects.addProperty("ADBE Glo2");
  glow.property("ADBE Glo2-0003").setValue(50);
  return layer;
}

// Flattened shockwaves read as a ring on the road's horizon.
ring("shockwave", 0, 26, 420, green);
ring("shockwave 2", 0.12, 10, 520, gold);
ring("shockwave 3", 0.3, 6, 640, green);

// Core flash.
var flash = comp.layers.addShape();
flash.name = "flash";
var fg = flash.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
fg.addProperty("ADBE Vector Shape - Ellipse").property("ADBE Vector Ellipse Size").setValue([260, 260]);
fg.addProperty("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(white);
flash.transform.position.setValue(CENTER);
flash.transform.scale.setValuesAtTimes([0, 0.08, 0.5], [[20, 20], [140, 60], [300, 20]]);
flash.transform.opacity.setValuesAtTimes([0, 0.06, 0.5], [0, 90, 0]);
var fglow = flash.Effects.addProperty("ADBE Glo2");
fglow.property("ADBE Glo2-0003").setValue(120);
fglow.property("ADBE Glo2-0004").setValue(2);

// Horizontal light sweep across the wordmark.
var sweep = comp.layers.addShape();
sweep.name = "sweep";
var sg = sweep.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
sg.addProperty("ADBE Vector Shape - Rect").property("ADBE Vector Rect Size").setValue([90, 420]);
sg.addProperty("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(white);
sweep.transform.rotation.setValue(18);
sweep.transform.position.setValuesAtTimes([0.55, 1.35], [[380, 470], [1540, 470]]);
sweep.transform.opacity.setValuesAtTimes([0.55, 0.7, 1.2, 1.35], [0, 35, 35, 0]);
var sblur = sweep.Effects.addProperty("ADBE Gaussian Blur 2");
sblur.property("ADBE Gaussian Blur 2-0001").setValue(60);

"opener: " + comp.numLayers + " layers, " + DUR + " s";

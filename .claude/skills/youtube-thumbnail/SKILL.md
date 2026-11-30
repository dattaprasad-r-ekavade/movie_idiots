---
name: youtube-thumbnail
description: Plan, build, score and swap YouTube thumbnails for Movie Idiots (Road to Doomsday long-form and other 16:9 uploads) with a 10-point rubric, 4 concepts per video, rembg hero cutouts, Codex background plates and PhotoCraft finishing. Use when the user asks for a thumbnail, says a thumbnail is weak, or before uploading an episode.
---

# YouTube thumbnails (target: 7/10 or better)

Owner feedback: the Remotion stills were 2/10, the first Codex + PhotoCraft versions 4/10. Do not show the owner anything that scores under 7 on the rubric below.

## What the research says (Nov 2026)

- **A face wins.** vidIQ's study of 500 breakout videos (June 2026): a face in 69% of them, 80% of the top 50; a face or high contrast in 89%. Genuine, readable emotion beats staged shock (exaggerated faces only 1 in 20). The face fills a quarter to a third of the frame. ([vidIQ](https://vidiq.com/blog/post/youtube-thumbnail-design-tips/))
- **Emotion plus context.** A reaction alone is scrolled past; pair the face with one object from the story so the viewer knows what caused it. ([vidIQ thumbnail types](https://vidiq.com/blog/post/types-youtube-thumbnails/))
- **Few words.** 3-5 words maximum (median 5 in breakouts); heavy blocky sans with stroke or shadow. The text must **complement the title, never repeat it**. ([vidIQ](https://vidiq.com/blog/post/youtube-thumbnail-design-tips/), [aabrole skill](https://github.com/aabrole/claude-video-thumbnail-skill))
- **Three elements at most**, one clear focal point, at most one arrow or circle. Background is a darkened real scene, never a flat black void. ([aabrole skill](https://github.com/aabrole/claude-video-thumbnail-skill))
- **Postage-stamp test.** Thumbnails show as small as 168x94; design for one second at that size. ([frameos](https://frameos.studio/blog/youtube-thumbnail-best-practices))
- **Colour.** High contrast; one accent colour; oranges, teals, yellows and purples separate from YouTube's own red, white and black UI. Keep the bottom-right corner clear (timestamp). ([vidIQ](https://vidiq.com/blog/post/youtube-thumbnail-design-tips/))
- **Psychology over polish.** Thumbnails are mostly a curiosity gap: show a question the video answers (Paddy Galloway, paraphrased in secondhand sources; treat as a principle, not data).
- **Policy.** Never use a celebrity who is not in the video (YouTube deceptive-practices policy). Never pass off an AI redraw of a real actor as real.
- **Testing.** YouTube's A/B test compares up to 3 thumbnails and picks by watch time; it needs advanced features, which this channel does not have yet ([YouTube Help](https://support.google.com/youtube/answer/16391400)). Until then, compare CTR in Studio over the first 48 h and swap with `series.ts thumbnail`.

## What this channel's own data says (export 21 Nov 2026)

| Thumbnail | CTR | Shape |
|---|---|---|
| Hulk "THEY REPLACED HIM" | 3.08% | one huge screaming face, 3-word statement about a person |
| Homecoming "NO HELP." | 1.56% (1 day) | one character, 2 words |
| Iron Man "NOBODY WANTED HIM" | 1.24% | one big face, 3-word statement about a person |
| Civil War "AVENGERS 2.5?" | 0.63% | two suits, label/question |
| Avengers "RISE OF THE ENSEMBLE SUPERHERO MOVIES" | 0.53% | group shot, 6 words |
| Guardians "GUNN'S BEST MOVIE" + "OUTCASTS" | 0.29% | five small figures, two text blocks |

Winners: **one face filling a third of the frame + a 2-3 word claim about that person** (a secret or a rejection). Losers: groups of small figures, opinions or labels ("best movie", "rise of"), several text blocks. A multi-character comic layout breaks this pattern; build a single-face variant beside it and let the data decide (swap after 48 h, or Test & Compare once Advanced features are on).

## Rubric (score each 0-2; total out of 10)

| # | Criterion | 2 = | 0 = |
|---|---|---|---|
| 1 | **Hero** | One recognisable face or iconic character fills at least 1/3 of the frame, sharp (cut from a 1500 px+ still, never a 360p film frame) | No face, or small/soft faces |
| 2 | **Emotion + story** | The face shows a clear feeling tied to the angle, plus one story object (hammer, shield) | Neutral face, or an object with no person |
| 3 | **Words** | 1-3 words (4 max), not in the title, readable at 168x94 | 5+ words, a repeat of the title, or a kicker plus a headline plus a badge |
| 4 | **Contrast** | Hero separates from the background (rim light, darker or blurred plate); reads in greyscale; one accent colour | Muddy mid-tones, hero blends into the background |
| 5 | **Curiosity + simplicity** | Three elements or fewer; instantly poses a question the video answers | Clutter, or nothing to wonder about |

Gates (any failure means do not ship): unrelated celebrity; AI-altered real face; image not in the episode's ledger (`public/series/SLUG/images/images.json`); text or face in the bottom-right corner.

## Workflow

1. **Angle.** From the script, pick the single most surprising true fact or tension (e.g. "Hiddleston auditioned for Thor", "Evans said no"). Write the curiosity gap in one sentence. The title says the topic; the thumbnail says the twist.
2. **Four concepts (A-D)**, each deliberately different (face + object; before/after split; reaction to a reveal; iconic object close-up). For each: hero still (from the ledger), expression, object, 1-3 words, accent colour, layout. Show them to the owner (AskUserQuestion with previews) unless they have already picked a direction.
3. **Hero cutout.** Use a high-resolution TMDB still or Commons portrait from the ledger, never a 360p film frame:
   `rembg i -m isnet-general-use public/series/SLUG/images/still-x.jpg projects/series/SLUG/thumbs/hero-x.png`
   (rembg is installed in the project `.venv`; PhotoCraft's own Remove Background is unreliable on film stills.) Check the cutout on a flat colour before using it.
4. **Background plate.** Either a Codex painting of the scene with no people and a darker side for text (`codex exec -m gpt-5.6-sol -C D:/Projects/video-editor -s workspace-write --skip-git-repo-check - < prompt.txt`; Codex refuses some Marvel imagery and real faces), or the film's own wide still, blurred (`"blur": 6`) and darkened.
5. **Compose in PhotoCraft** with a spec `projects/series/SLUG/thumb-x.photocraft.json` and `node scripts/photocraft/thumb.mjs projects/series/SLUG/thumb-x.photocraft.json` (layered `.pcraft` + `.jpg`). Layout keys: `plate`, `out`, `flip`, `blur`, `shade`, `hero: [{path, scale, center, rim}]`, `kicker` (avoid), `lines: [{text, size, color, gradient, glow}]`, `mark` (small series logo) or `badge`. Default house layout: hero on the right at about 40% width, 1-3 words on the left, small series mark, bottom-right empty. Fonts: PhotoCraft sees system fonts only (Impact for headlines; Anton is not installed). Speech bubbles and quotes: Roboto Bold (`public/fonts/roboto/Roboto-Bold.ttf`, drawn with Pillow), the exact film subtitle line, never a paraphrase. Emoji: Google Noto Color Emoji PNGs (`public/emoji/noto/noto-<codepoint>.png`, from `https://fonts.gstatic.com/s/e/notoemoji/latest/<codepoint>/512.png`), the owner's pick over Windows emoji because it looks like WhatsApp's.
6. **Preview and score.** `node scripts/photocraft/preview.mjs projects/series/SLUG/thumbs/sheet.jpg A.jpg B.jpg C.jpg D.jpg`, read the sheet, judge at 168x94 first, score each on the rubric and write the scores down. Rework anything under 7 (bigger face, fewer words, more contrast) before showing the owner.
7. **Ship.** Copy the winner to `projects/series/SLUG/thumbnail.jpg`. Before upload it goes up with `series.ts upload`; after upload: `npx tsx --env-file=.env scripts/series.ts thumbnail SLUG [--file F] --confirm`.
8. **Learn.** After 48 h, read impressions CTR in Studio (or `docs/analytics`), note it next to the thumbnail in `docs/uploads.csv` notes, and keep what wins.

## Series consistency (Road to Doomsday)

Same layout every episode so the series is recognisable in a feed: hero right, words left, the small Road to Doomsday mark bottom-left, a film-specific accent colour (Thor: electric blue, Cap: red-white-blue with a star, Hulk: gamma green, Iron Man: red-gold).

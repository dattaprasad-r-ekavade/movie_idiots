# Road to Doomsday (English long-form series)

A daily English series, one MCU film per episode, ending on the eve of Avengers: Doomsday (India release 17 Dec 2026). Plan: the "Road to Doomsday — Series Plan" doc. Pilot: `iron-man` (Episode 1).

## Owner decisions (1 Nov 2026)

- Episodes are **English** (no Hinglish), for a wider audience.
- Short **film clips** from the owner's copy of each film are used as commentary: **6 s or less per clip** (`MAX_CLIP_SECONDS`, enforced by `series clips`). Clips with dialogue play with their own audio and a subtitle; b-roll plays muted under narration.
- Content ID can still claim clips regardless of length; the claim usually takes the ad revenue, not the channel. Keep clips short, keep commentary over most of the runtime, and check Studio for claims after upload.

## Pipeline

```
node scripts/vectorcraft/doomsday-assets.mjs                    # series art (VectorCraft) → public/series/assets/*.png
npx tsx scripts/series.ts clips SLUG                            # cut clips (ffmpeg) → public/series/SLUG/clips/
npx tsx scripts/series.ts voice SLUG [--voice ID] [--lang en|hi|none]  # ElevenLabs English narration + timing.json
node scripts/soundcraft/indian-samples.mjs                      # once: synthesised Indian instrument samples
node scripts/soundcraft/doomsday-bed.mjs SLUG --seconds N       # original Indian cinematic bed (SoundCraft) → public/series/SLUG/music.wav
npx tsx scripts/series.ts check SLUG                            # beat table + edit statistics: footage share, long holds, runs with no footage
npx tsx scripts/series.ts render SLUG [--draft]                 # Remotion → projects/series/SLUG/episode.mp4 (+ cues.json, chapters.txt)
npx tsx scripts/series.ts render SLUG --draft --beats A-B       # only beats A to B (numbers from `check`) → draft-beatsA-B.mp4
npx tsx scripts/series.ts sheet SLUG [--every 5]                # contact sheets for review
# EffectCraft opener (once): see the header of scripts/effectcraft/doomsday-opener.jsx → projects/series/fx/opener.mov
node scripts/filmcraft/finish-episode.mjs SLUG                  # FilmCraft finish → episode-filmcraft.mp4 (-14 LUFS)
npx tsx scripts/series.ts package SLUG                          # youtube.txt from the episode's `youtube`, `sources`, chapters and image ledger
npx remotion still src/series/index.tsx thumb projects/series/SLUG/thumbnail.png --props=projects/series/SLUG/thumb.json  # then convert to thumbnail.jpg
npx tsx scripts/series.ts upload SLUG --at "YYYY-MM-DD HH:mm" [--confirm]  # scheduled private upload + thumbnail (India time)
npx tsx scripts/series.ts localize SLUG [--confirm]    # add the Hindi title/description (youtube.hi) to the uploaded video; upload sends it too
```

- Episode script: `src/series/episodes/SLUG.ts` (clips by source timecode, beats in order: a film clip, or narration over shots). Register it in `src/series/episodes/index.ts`.
- Pick clips from the film's `.srt` (dialogue and timings), then confirm every shot with exact frame grabs (`ffmpeg -ss T -frames:v 1`); keyframe contact sheets drift by several seconds.
- Default narrator: the owner's cloned English voice (`NARRATOR` in `scripts/series.ts`). Narration is ElevenLabs, so it is paid.
- Composition: `src/series/Episode.tsx` (theatre, stills, mascot host; cards: title, chapter, list, steps, numbers, love, doom, next).
- Film files, clips and voice stay out of git (`public/series/*/clips/`, `public/series/*/voice/`, `projects/`).

## Format rules (owner feedback, 1 Nov 2026)

- **Theatre screen:** every film clip and b-roll plays on a cinema screen inside an animated auditorium (curtains, seats, projector beam, changing camera framing), never full-frame. This avoids 1:1 matches and reads as commentary.
- **Mascot:** the TV-head host (`src/collage/characters`) steps in front of the seats on some beats, talks the line (mouth on the word cues) and gets a short speech bubble.
- **Assets:** use credited online images freely (TMDB posters and stills, Commons portraits and prop photos), ledgered in `public/series/SLUG/images/images.json`; credits go in the description, not on screen.
- **Timeless:** no countdowns, release dates, "this December" or episode numbers in the picture or narration.
- **Structure:** cold open → hook → title → history and the long road to the screen → casting → the story (summary only, no deep meaning) → making-of → what we love (plus one honest weak spot) → what happened next (box office, post-credits, the Doomsday link) → next film. No "essential / must-watch" verdict. After "what we love", a short **My take** chapter gives the owner's own review and score out of 10 (`score` card), in the owner's words.
- **From Guardians of the Galaxy on (proposed 12 Nov 2026, owner to confirm on that script):** the episode argues one thesis, the owner's verdict, stated in the first 30 s. Each chapter is evidence for it, the middle chapters are ordered by interest, the recap carries opinion, and the stock sentences are written new each time. See `.claude/skills/youtube-script-writer/SKILL.md` section 3b and `docs/channel-voice.md`. Reason: nine episodes with one chapter order and 9-18 % opinion; viewers leave in the first minute.
- **Review:** an independent agent reviews each script for the audience and checks every claim against `SOURCES` before voicing.

## Pilot notes

- Iron Man v2 (about 1,000 words of narration) runs about 7 min. YouTube mid-roll ads need 8 min or more, so aim for 1,150-1,300 words.

## Owner feedback on v2 (1 Nov 2026)

- **Sound:** not too western. The bed is an Indian cinematic score (raga Kirwani on D, tanpura, sitar, bansuri, tabla in keherwa) from samples synthesised by `scripts/soundcraft/indian-samples.mjs`. The narrator accent is chosen with `series voice --lang` (`en`, `hi` or `none`); samples are in `projects/series/iron-man/voice-test/`.
- **Mascot mouth:** one open-close arc per word, animated on twos (no fast sine flicker).
- **Picture sync:** a still must be on screen while its line names it. Give each shot after the first an `at` word (the narration word that starts it); `shotStarts()` in `Episode.tsx` throws if an anchor is not in the word cues.
- **Doom:** use the official Avengers: Doomsday teaser poster (`doom-teaser-poster`, textless-date version), not drawn art. Fan-made TMDB uploads are not used.
- **Voice and music level (owner choice):** narrate with `--lang none` (option C, the clone's own accent). The owner rejected the synthesised Indian bed ("feels like bees"); Iron Man uses "Sandhya" from the music-maker library (`D:/cash-grabs/music-maker/out/sandhya.mp3`), looped with a crossfade into `music.wav`, credited in the description. Keep music very low: 0.10 under narration, 0.04 under film clips, 0.22 in gaps (`Music` in `Episode.tsx`).

## Calls to action (owner request, 1 Nov 2026)

- Reusable components in `src/series/cta.tsx` (preview compositions `cta-subscribe`, `cta-outro`): a mid-video channel panel where a cursor clicks Subscribe and the bell, and a closing Like / Share / Subscribe card. In an episode use `{card: 'subscribe'}` around the midpoint and `{card: 'outro'}` as the last beat; the clicks land on the spoken words "subscribe", "like" and "share".
- **End page:** the last beat is `{hold: N, shots: [{card: 'endscreen'}]}` (no narration; the music comes up to 0.5). It shows the series logo, then framed spaces for YouTube end-screen elements: two videos (x 200 and 1040, y 300, 680x383) and the subscribe button (circle at 960, 850). Add the elements in YouTube Studio for the last 20 s; the API cannot set end screens. Size `hold` so the episode passes 8:00 (mid-roll ads), and end-align the music so the track's own ending lands on the last frame.

## Episode checklist (from episode 2)

- Source films: the owner's Phase 1 folder (`C:/Users/ekava/Downloads/MCU P01 Marvel Cinematic Universe Phase 1 (2008-2012)`), 640x272 with English subtitles embedded (`ffmpeg -i FILM -map 0:s:0 out.srt`).
- Ask the owner for the **My take** score and reasons before voicing; write it in their words. Negatives go in the score card's `cons` (red ✗).
- Run the independent script review and apply its must/should fixes before voicing.
- Voice files are keyed by line text, so inserting beats later does not re-voice (paid) lines.
- Size the end-page `hold` after voicing so the total lands at about 8:05; build `music.wav` from Sandhya end-aligned (the song's last notes about 1.5 s before the end).
- Schedule long-form at 17:00 IST, one a day, clear of the Shorts at 12:00 and 19:00.

## Thumbnails (owner feedback, 5 Nov 2026)

- The owner found the Remotion `thumb` stills "too primitive". From Thor on: a Codex-painted background plate (`codex exec -m gpt-5.6-sol`, prompt via stdin, no text, no real faces, a dark side kept for text), then PhotoCraft (`C:/Program Files/ArtCraft/PhotoCraft/photocraft-cli.exe`) for grade, Impact hook text with stroke/glow, kicker and the green badge: `node scripts/photocraft/thumb.mjs projects/series/SLUG/thumb-x.photocraft.json` → layered `.pcraft` + `.jpg`. Copy the chosen one to `projects/series/SLUG/thumbnail.jpg`.
- Codex will not draw real actors. When the owner wants a real scene, use a film frame as a feathered panel in the painting (PhotoCraft background removal fails on the dark 360p frames).
- Offer the owner two or three detailed concepts per episode before building.
- `series clips` recuts a clip when its timecodes change (`.range` sidecar next to each clip).

## Edit checks and render speed (11 Nov 2026)

- `series check SLUG` reads `timing.json` and prints each beat with its pictures and lengths. It warns when film footage (clips + b-roll) is under 40 % of the runtime, when a b-roll shot holds longer than its clip (the last frame freezes), when a still holds more than 8 s (a text card: 12 s), when 45 s pass with no footage, and when the title card comes after 0:30. Limits: `EDIT_LIMITS` in `src/series/shots.ts`. Run it after `voice` and before `render`.
- `series clips SLUG` warns when a clip has a shot change within 0.6 s of its start or end. That is a flash of the neighbouring shot; move `from` or `to` by the time it prints.
- `render --beats A-B` renders only those beats for a quick look at a change. It does not touch `episode.mp4`, `cues.json` or `chapters.txt`.
- The Remotion bundle is cached in `.cache/remotion/` and reused while `src/` is unchanged (`src/bundle.ts`). `public/` is linked into it, not copied. Set `REMOTION_BUNDLE_CACHE=0` to force a new bundle.
- Chrome renders with the GPU on Windows (`gl: 'angle'`, 8 tabs). Measured on the production machine: 14.8 fps against 5.7 fps on theatre shots, 27.4 against 14.6 on stills. `RENDER_GL=software` goes back to the software renderer (4 tabs, bit-identical frames between runs). `RENDER_CONCURRENCY` sets the number of tabs (a number or a percentage). The table is in `src/bundle.ts`.

## Full-frame film, tighter voice, colour range (owner decision, 30 Nov 2026)

From the episode after Eternals (first: Loki and What If...?):
- Set `screen: 'full'` in the episode file. Dialogue clips and b-roll fill the 1920x1080 frame with a slow push. The theatre stays for the cold open (beats before the title card), the "My take" chapter and the mascot host. Episodes up to Eternals keep the theatre (default `screen: 'theatre'`).
- `series voice` keeps the paid take in `voice/` and plays a tightened copy from `voice/tight/`: pauses over 0.5 s are cut to 0.3 s, and the tail ends 0.15 s after the last word. Breath after a beat is 0.18 s, or 0.4 s before a new chapter (was 0.35 s everywhere). On Eternals this saved about 5 s, so check that the episode still runs 8:00 or more.
- `series render` converts the Remotion output (full-range, untagged) to limited-range BT.709 yuv420p before FilmCraft, as the Shorts do.
- Tested 30 Nov on Eternals beats 0-13 (`draft-beats0-13.mp4`); not used for the uploaded Eternals.

- From No Way Home (2 Dec): full-frame b-roll cuts hard (the old fade from black gave one black frame at every cut), and `Clip.gamma` lifts dark shots. `projects/series/spider-man-no-way-home/build.py` builds the episode file from `picks.json`, `head.ts.txt` and `beats.ts.txt`; `gamma.json` holds the measured lifts.

## TV-show and bonus episodes (owner decision, 25 Nov 2026)

- For the Disney+ series (WandaVision, The Falcon and the Winter Soldier, Hawkeye, Moon Knight, Ms. Marvel, She-Hulk, Loki, What If…?), do not download full episodes. Use the **official trailers and teasers** (Marvel Entertainment / Disney+ uploads) as the footage source, in clips of 6 s or less, the same as film clips. They live in `D:/Movies/MCU/Trailers/<Show>/` with a `sources.json` (title, URL, channel, upload date).
- Add **comic-book panels and covers** as b-roll for these episodes: credit writer, artist, issue and publisher in the image ledger (`public/series/SLUG/images/images.json`) and the description, used as commentary.
- The "shows you skipped" bonus now includes She-Hulk. Its controversy section follows the politics rule: neutral, sourced, both sides, and the owner approves every line.

## Interview snippets (owner decision, 25 Nov 2026)

- Use **interview and press-junket footage as video-only b-roll** (audio muted, narration on top), in clips of 6 s or less: cast and crew press junkets, official featurettes, talk-show and trade (Variety, THR, Empire, IGN, Fandango) interviews. Put a snippet on the line that names or quotes that person (e.g. the Russos' quote over a Russo interview shot).
- Never imply the muted clip is the moment the quote was said unless it is; a lower-third names the person, not the quote's source.
- Files live in `D:/Movies/MCU/Interviews/<Film or Show>/` with a `sources.json` (title, URL, channel, upload date). Credit the channel in the description.

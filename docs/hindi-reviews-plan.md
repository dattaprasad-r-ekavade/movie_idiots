# Hindi movie reviews and roasts: plan (draft, 30 Nov 2026)

Owner direction (30 Nov 2026): after Road to Doomsday, the main long-form is Hindi movie reviews and roasts. The
owner writes every script. Claude edits it here, builds the picture with an AniCraft mascot, and voices it in Hindi.
These are meant to be the channel's hard-hitting videos.

Status: plan only. Nothing below is built yet. Owner decisions are in section 6.

## 1. Who does what

| Step | Owner | Claude (this repo) |
|---|---|---|
| Script | Writes it: opinions, jokes, roast lines, score | Edits for the ear (short sentences, Devanagari for the voice, pronunciation), checks facts and flags them. Never changes an opinion or adds a joke without approval |
| Facts | Approves any correction | Finds a source for every number, date, credit and quote; marks the rest |
| Mascot | Approves the look and the poses once | Builds and animates it in AniCraft, places it on the script's cues |
| Picture | Approves the first cut | Edits stills, clips (if allowed, see 6), cards and mascot against the voice |
| Voice | Approves the voice (clone or own recording) | ElevenLabs Hindi, or imports the owner's recording and measures it |
| Upload | Says "go" | Thumbnail, Hindi title and description, schedule |

## 2. Script format

The owner writes in any editor. The script is easiest to edit when it uses this simple layout:

```
# फिल्म का नाम (साल) — score/10
## Hook
पहली लाइन...
## [chapter name]
लाइन... (mascot: facepalm)
लाइन... [still: poster] [clip: interval scene]
## मेरा फैसला
...
```

- Mascot cues in brackets (`mascot: shocked`), or Claude proposes them for approval.
- Claude converts it into a beat file (`src/reviews/episodes/SLUG.ts`, same shape as the series beats) and keeps
  the owner's words unchanged except for the voice spelling (`say`) and marked edits.
- The voice rules from `docs/channel-voice.md` apply: "साथी idiots", full roast, no religion, politics only as
  neutral sourced reporting with owner approval, no emojis.

## 3. The AniCraft mascot

AniCraft 0.2.1 (early alpha) is installed at `C:\Program Files\ArtCraft\AniCraft`. It has a CLI and an MCP server
(`anicraft-cli mcp`), scripted drawing, eased tweens, symbols, Devanagari text, and transparent export (APNG,
WebP, PNG sequence). The Endgame "time heist" pilot proved it can be scripted
(`projects/series/avengers-endgame/anicraft/`).

**Rig.** One `.anicraft` file holds the mascot as nested symbols: head, screen face, two arms, body, legs.
- Poses (about 8): idle, point, shrug, facepalm, think, laugh, shocked, score reveal.
- Faces on the TV screen: neutral, happy, angry, skeptic, sad, wink, shock.
- Mouths (5): closed, small, open, wide, "o".
- Pose changes are tweens on symbol transforms. The pilot showed that shape tweens are reliable and scale tweens drift.

**Performance track (recommended).** For each mascot shot, a script writes an AniCraft command file:
- the pose and face keyframes from the beat;
- a mouth keyframe on every word, from the ElevenLabs word timings (the same cues the captions use).

`anicraft-cli render-seq` writes transparent PNGs, and Remotion lays them over the picture. Lip-sync then follows the real voice, not a loop.

**Alternative.** A fixed library of looping clips (one per pose) that Remotion triggers by a mood tag. This is faster to build, but the mouth does not match the words. Use it only if the performance track is too slow or unstable in the alpha.

**Fallback.** The existing Remotion `TVHead` (`src/collage/characters`) already lip-syncs to word cues. If AniCraft
fails, the videos still ship.

## 4. Pipeline (new `scripts/review.ts`, reusing the series code)

1. `review import SLUG script.md`: script to beat file, with a list of facts to check and words to respell.
2. `review voice SLUG`: ElevenLabs Hindi (`eleven_v4`, language `hi`, Devanagari through `src/speech.ts`), with the
   same cache-by-line, pause tightening and short breaths as `series voice`. Or `--recorded DIR` to import the owner's takes.
3. `review mascot SLUG`: AniCraft performance tracks for every mascot shot.
4. `review render SLUG`: Remotion 1920x1080, full-frame picture, Hindi captions (Mukta), colour-range pass.
5. FilmCraft finish (grade, chapter flashes), thumbnail (owner concept, `youtube-thumbnail` skill), Hindi package
   (title, description, chapters, sources), upload.

## 4b. Rig status (30 Nov 2026)

`python scripts/anicraft/build_tvhead.py [VOICE.mp3]` (driver `scripts/anicraft/ani.py`, AniCraft 0.3.0 `serve`)
builds `projects/mascot/tvhead-rig.anicraft` and a test `tvhead-test.anicraft` / `.mp4` from parts drawn from
`TVHead.tsx`. Works: 8 poses (parented arms, eased 7-frame changes), 8 eye sets incl. blink, 10 mouths, breathing,
auto lip-sync on the owner's Hindi clone (`sound.lip_sync`, 5 chart mouths, 238 keys on 36 s).
Lessons: imports inside a symbol are placed at x -300, y -500 (centred symbol space); `element.set_transform`
rotation is in stage space, so a forearm takes shoulder + elbow. To do: facepalm hand over the screen, antenna
wiggle, transparent export into Remotion, mouth timing check by ear.

## 5. Milestones

| # | What | Done when |
|---|---|---|
| 1 | Owner decisions (section 6) | Answers recorded here |
| 2 | Mascot design sheet: 3 looks in AniCraft (or the TV-head redrawn) | Owner picks one |
| 3 | Rig + 8 poses + 5 mouths, 20 s lip-sync test on a Hindi line | Owner approves the motion |
| 4 | `review.ts` import/voice/render with the mascot track | 2-minute test edit renders cleanly |
| 5 | Pilot: first owner script, full edit | Owner says "go"; upload |

Steps 2 and 3 can start while Road to Doomsday is still running; they do not touch the series.

## 6. Owner decisions (30 Nov 2026)

1. **Mascot:** keep the TV-head host.
2. **Film footage:** clips of 8 s or less from the owner's copy, so a full dialogue fits. Mute film songs. Upload
   Unlisted first and wait for Content ID (aggregators such as Goldmines and Shemaroo) before scheduling.
3. **Voice:** the owner's ElevenLabs clone, in Hindi.
4. **Length and cadence:** 8 minutes or more (8-12), once a week (Sunday).
5. **Series name:** "Idiot Movies". **Thumbnail:** the film's normal poster with the TV-head in the middle, or the
   TV-head's face in place of one face on the poster. Titles and thumbnails sell the absurd premise, not just the
   obscure film's name.
6. **Subjects:** obscure 80s/90s or low-budget Hindi films. English subtitles (YouTube captions file) for NRI viewers.

## 7. Weekly plan after Road to Doomsday (owner draft, 30 Nov 2026)

| Day | Upload |
|---|---|
| Mon-Tue | Mental Facts Shorts (35-40 s, a visual change every 3-4 s, charts for numbers) |
| Wed | Bridge Short: a 35 s teaser of the funniest moment of that week's Idiot Movies episode, Related Video = the episode |
| Thu-Fri | This week's releases (Hindi + English), "Watch / Wait for OTT / Skip" in the first 3 s |
| Sat-Sun | Public reviews of the weekend releases: audience vs critics, plus the owner's verdict through the mascot |
| Sun | Idiot Movies long-form |

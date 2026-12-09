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
4. **Length and cadence:** 8-9 minutes (owner, 6 Dec 2026: no mid-roll ads before monetisation), 1-2 videos a week.
5. **Series name:** "Idiot Movies". **Thumbnail:** the film's normal poster with the TV-head in the middle, or the
   TV-head's face in place of one face on the poster. Titles and thumbnails sell the absurd premise, not just the
   obscure film's name.
6. **Subjects:** obscure 80s/90s or low-budget Hindi films. English subtitles (YouTube captions file) for NRI viewers.
   *Revised 6 Dec 2026 (proposal, section 8):* lead with famous films; keep obscure films for compilations.
7. **Workflow (6 Dec 2026):** the owner writes the script and a rough cut (the script plus clip timestamps such as
   `[clip 1:12:30-1:12:36]`). Claude builds v1, both watch and improve it, then Claude builds the final.
8. **"Contrarian" (6 Dec 2026)** means absurd or out-of-the-box takes, not controversy: "Deshdrohi is a
   masterpiece", "90s films were secretly ads", "Bollywood businessmen have never seen a balance sheet".
9. **The mascot and its expressions are vital to the channel** (6 Dec 2026). See section 9.

## 8. Research and formats (6 Dec 2026)

Titles and view counts of the latest 30-40 videos of each reference channel (read on 6 Dec 2026; the videos were not
watched).

| Channel | Title template | Best recent views | Lesson |
|---|---|---|---|
| Only Desi | "X : The Revisit" + "X : Revisit Extras" | Andaaz 5.2M, Raja Ki Aayegi Baraat 5.2M, Indra 4.4M | Famous 90s-2010s films seen with a new lens; Extras give a cheap second video (0.5-1.5M) |
| Shan Prasher | ALL-CAPS emotional titles, 3 a week | Anjali Arora Ramayan 1.8M, Adipurush 1.6M | Speed on new releases |
| Yogi Baba | "in a Nutshell" / "Review & Rant" | Cocktail 2 1M, Baaghi 4 914K | Nutshells of known films beat rants on new ones |
| YBP | "X : REWIND" | "Adipurush Is A MasterPiece" 949K vs 130-270K for a plain Rewind | Ironic praise gets about 4x; already did Badass Ravikumar |
| Hadd BC | "TITLE \| ABSOLUTE CINEMA" | Adipurush > Ramayana 544K, Sooryavansham 415K, Deshdrohi 310K | Ironic praise as a whole series; already did Deshdrohi |
| Filmy Jhingalala | "X Movie Roast in a Nutshell \| pun wala" | Mohra 262K; obscure films 30-100K | Obscure films reach a small audience |
| High Boi (US) | "X explained by an idiot" | Zootopia 10.1M, Iron Man 4.9M; most 0.8-1.7M | Full recap of a famous film by a self-declared idiot; fits the channel name |
| CinemaWins (US) | "Everything GREAT About X!" | Project Hail Mary 1.6M, Battle Los Angeles 1.0M | Contrarian by design; long films split into Part 1/2 |
| CinemaSins (US) | "Everything Wrong With X In N Minutes Or Less" | Spider-Man BND 977K, most 100-300K | The ding counter; comparison-joke titles ("Buddy Is Basically Barney With Murder") |
| Blissful Studios (US) | "Explaining PIXAR Movies BADLY" | Pixar 1.29M | One silly line per film; each segment is a ready Short |

No reference channel makes trope essays (one absurd claim proved across many films). That is the open lane.

The owner's idea list for after Road to Doomsday is in `docs/post-doomsday-ideas.md` (started 7 Dec 2026).

**Formats (proposal):**

| Format | Example | Title template |
|---|---|---|
| A. Ironic masterpiece, with a "win" counter (ding + total = score) | A famous bad film not yet done by YBP or Hadd BC | "X: An Absolute Masterpiece \| Idiot Movies" |
| B. Trope essay / compilation | Degree-holding heroines who become housewives; 90s brand placements; movie businessmen; 80s poor boy, rich girl | "Explaining [group] BADLY"-style |
| C. Recap by a movie idiot | Krrish, Koi Mil Gaya, Ra.One, Dhoom 3 | "X Explained By A Movie Idiot" |
| D. Extras | Leftovers from A-C, 5-8 min | "X : Extras" |

Rules: famous films first; one fixed title suffix; Latin-script Hinglish titles with one or two words in caps; check each
pick against the reference channels for overlap; prove the claim in the first 30 s. Risks: keep film clips short (manual
claims follow negative reviews); roast films and decisions, never people's private lives or unsourced claims; keep
political films out of the contrarian takes.

## 9. Mascot v2 (6 Dec 2026, in progress)

The v1 rig (`src/collage/characters/TVHead.tsx`) is too quiet for a roast: small faces, stiff body, a facepalm that
misses, and the screen used only for a face or static. v2 makes the screen the joke.

- **16 expressions,** each with a screen effect: smug/masterpiece (star eyes), disbelief (picture roll), facepalm (hand
  on the screen, dim), cringe, dead inside (flatline), mind blown (static, NO SIGNAL), buffering, laughing, rage (red
  tint, steam), crying (falling scanlines), suspicious, bored (Zzz, test pattern), shock (flash), judging, love (hearts),
  neutral talking.
- **Counter reactions:** "win" (proud nod + ding) and "sin" (facepalm + ding); a counter graphic on the screen.
- **Body:** head tilt, lean, bounce on strong words, squash and stretch, slow clap, chef's kiss.
- **Props:** popcorn, remote, score card, trophy.
- **Uses:** full-screen host for the hook and verdict, corner reactions over clips, 1 s reaction cutaways.
- **Tool:** Remotion (same pipeline, deterministic, lip-sync done). AniCraft stays optional.
- **Face-on-clip gags** (cold opens): track a head in a film clip and place the mascot head or a label on it. Test:
  Sivaji (2007) helicopter scene. Status in section 10 once tested.

## 7. Weekly plan after Road to Doomsday (owner draft, 30 Nov 2026)

| Day | Upload |
|---|---|
| Mon-Tue | Mental Facts Shorts (35-40 s, a visual change every 3-4 s, charts for numbers) |
| Wed | Bridge Short: a 35 s teaser of the funniest moment of that week's Idiot Movies episode, Related Video = the episode |
| Thu-Fri | This week's releases (Hindi + English), "Watch / Wait for OTT / Skip" in the first 3 s |
| Sat-Sun | Public reviews of the weekend releases: audience vs critics, plus the owner's verdict through the mascot |
| Sun | Idiot Movies long-form |

## 10. Face-on-clip gags: test result (6 Dec 2026)

Test: Sivaji (2007) helicopter entry, Hindi dub clip from YouTube (640x352), three shots, about 6 s.
`projects/mascot/facetest/track.py` (numpy template tracker, no extra installs; the head is marked once by hand per
shot; hand keyframes for push-ins) follows the head at 25 fps. `src/collage/characters/FaceGag.tsx` (composition
`facegag-test`, output `projects/mascot/facetest/facegag-test-v2.mp4`) plays the clip and places the v2 mascot head
(`TVHead headOnly face2=...`) on the track with smoothing.

Owner feedback: v1 scored 5/10. v2 follows the Indian meme-edit style (Tiwariji Editz "Indian Meme Legends"):

- the head sits on the neck at real head size, softened to the plate, for the whole shot: no pop-in, freeze or zoom;
- names are plain white text (black edge only where white is unreadable), no box, no tilt, no animation;
- one name per person, no explainer line ("entry ho gayi" was redundant);
- names sit beside or just below the face, for swapped and normal characters; the bottom of the frame is only for
  captions of actions or events. The KRK tag (beside his head) is the reference.

Limits: fast pans or occlusion need a re-mark per shot; the TV head always faces the camera; the 640x352 source is soft.

## 11. Resume here (parked 6 Dec 2026, owner: focus on Road to Doomsday first)

1. Owner review of `projects/mascot/facetest/facegag-test-v2.mp4` (score or notes).
2. Open questions for the owner:
   - a 1080p source for the Sivaji scene (Goldmines full movie on YouTube, NenlQz-FkLY);
   - what the characters "say" in place of the original dub audio, if anything;
   - KRK: name label only, a cartoon sticker, or a photo sticker (legal risk).
3. Expression sheet `projects/mascot/v2/sheet-v2.png`: owner feedback; make bored, suspicious and judging different at
   phone size.
4. Mascot next steps: body acting, props, a 20 s motion test with the cloned voice, script cue syntax
   `(mascot: facepalm)`.
5. First roast: KRK (format A, ironic masterpiece with a win counter; see section 8).

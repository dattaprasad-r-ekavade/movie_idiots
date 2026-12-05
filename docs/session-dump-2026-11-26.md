# Session dump (22–26 Nov 2026)

Summary of the work in this Claude Code session. Status as of 26 Nov 2026, 15:24 IST.

## 1. Uploads and channel fixes

| What | Result |
|---|---|
| Black Panther duplicates | 3 copies online. Kept `gl7g-wKV36M`; deleted `XWL_a86CchU` and `IiQH94ZoxSk` (old multipart retries). |
| Infinity War duplicates | Kept `6IayuNL-HLo`; deleted `oc5Tf5XT054` and `VdIMFcXxgXE`. |
| YouTube token | Expired; renewed with `scripts/short.ts youtube-login`. |
| Ant-Man and the Wasp | Uploaded, public 24 Nov 20:00 IST: https://youtu.be/yuYu7YjE-dg |
| Captain Marvel | Uploaded, public 25 Nov 17:00 IST: https://youtu.be/Rmu4CreMh0g |
| Mental Facts #6 (Doomsday trailer) | Uploaded, public 25 Nov 19:00 IST: https://youtu.be/0WRY0FGt3qo |
| Mental Facts #7 (Doomsday booking) | Uploaded, public 26 Nov 19:00 IST: https://youtu.be/0mWP_B-eqa4 |
| **Avengers: Endgame** | Uploaded, public 26 Nov 17:00 IST: https://youtu.be/N8iIgY9FWyE |

After every upload: checked the channel for duplicates (one copy each), updated `docs/uploads.csv` and `docs/road-to-doomsday-schedule.xlsx`.

## 2. Road to Doomsday episodes

### Ant-Man and the Wasp (2018)
- Episode `src/series/episodes/ant-man-and-the-wasp.ts`, 8:18. Owner score 6.5.
- Thumbnail: "gamers reaction" meme. Bored side: titled poster. Excited side: mid-credits helmet frame with "END CREDIT SCENE". Title: "FILLER GAP BEFORE ENDGAME?".
- Render problems fixed: re-encoded a clip at constant frame rate, added the missing `poster-theatrical.jpg`, rendered in 6 parts with retries.

### Captain Marvel (2019)
- Episode `src/series/episodes/captain-marvel.ts`, 10:31. Owner score 5.5.
- Thumbnail: Captain Marvel left, Korath ("WHO?") right, title "CAPTAIN MARVEL, TOO WOKE?".
- New chapter "Too woke?" (owner-approved, neutral numbers only): Fandango 28% "Want to See", Rotten Tomatoes audience count change, CinemaScore A, $1.13B.
- `scripts/series.ts` changed: partial renders (`--beats`) now write `cues.json` (FilmCraft needs it).

### Avengers: Endgame (2019): ready to upload
- Episode `src/series/episodes/avengers-endgame.ts`, 15:37 (15:17 + 20 s end screen). Owner score 9.5.
- Research: `projects/series/avengers-endgame/research/` (Wikipedia, Box Office Mojo, Rotten Tomatoes, TIME, A.V. Club, PTI India figures, reception debates, Doomsday links).
- Hook: Endgame is the highest-grossing film of all time *again* (Avatar 2021, then the 2026 Encore re-release, $2.942B).
- Script: Codex draft, then a Sonnet fact-check (11 MUST, 24 SHOULD fixes, all applied). Verdict in first person.
- Culture lines (owner decisions): Joe Russo cameo line dropped; the female-heroes (A-Force) line kept, with TheWrap's "might foreshadow the cinematic rise of the A-Force" (only a theory).
- Edit: 78 b-roll and 12 dialogue clips from the owner's copy; 6 muted interview snippets (Russos ×3, writers, Downey, Feige). Shots re-timed from the word timings: footage 47%.
- Music: Golden Hour (music-maker library), looped 4×.
- Thumbnail (owner's design, version A): "bar goes wild" pub meme with Cap and Mjolnir on the screen, title "ABSOLUTE CINEMA!". Spare: B (portals).
- Files:
  - Video: `projects/series/avengers-endgame/episode-filmcraft.mp4`
  - Thumbnail: `projects/series/avengers-endgame/thumbnail.jpg`
  - Description: `projects/series/avengers-endgame/youtube.txt` (9 chapters, 15 sources, meme and interview credits)
- Upload dry run passed for 26 Nov 17:00 IST.
- Command: `npx tsx --env-file=.env scripts/series.ts upload avengers-endgame --at "2026-11-26 17:00" --confirm`

## 3. Shorts (Mental Facts)

| # | Slug | Title | Take (owner-approved) |
|---|---|---|---|
| 6 | `doomsday-trailer` | Mental Facts #6: Doomsday trailer में Steve Rogers का बेटा? | "मुझे लगता है, Marvel का पैसा अब नए heroes पर नहीं, पुरानी यादों पर लग रहा है." |
| 7 | `doomsday-booking` | Mental Facts #7: Doomsday की booking Ramayana से भी तेज़? | "मुझे लगता है, advance में करोड़ों बिक जाएं, तो film की quality matter ही नहीं करती." |

- #7 shape: versus, ending: twist. Numbers: Sacnilk ₹57.71 cr (ETV Bharat, 24 Nov), Pushpa 2 ~₹91 cr opening-day record, Endgame 2.5M advance tickets (BookMyShow, 2019).
- Both finals: owner's ElevenLabs clone, 15% faster copy.
- ElevenLabs credits at last check: 19,989 of 121,022 used (before the Endgame voice).

## 4. Owner decisions recorded

- **Politics rule:** culture and politics go in scripts only when they affected earnings or ratings; report neutrally, both sides; the owner approves every line. No religion. (`docs/channel-voice.md`, `CLAUDE.md`, memory.)
- **`/final-short` flag removed:** the skill can now run without a separate permission step (owner, 24 Nov).
- **One Endgame episode, not two parts.** Our data: average view is 11–74 s on both 8- and 11-minute episodes, so most viewers leave in the first minute; a part 2 would start with almost no audience.
- **She-Hulk added** to the 28 Nov bonus: "The shows you skipped: WandaVision, Falcon & Winter Soldier, Hawkeye, Moon Knight, Ms. Marvel, She-Hulk".
- **TV-show episodes:** official trailers and spots instead of full episodes, plus comic panels and covers as b-roll.
- **Interview snippets:** muted interview and junket clips as b-roll over the line that quotes that person.

These are in `docs/road-to-doomsday.md` and in the memory files.

## 5. Assets collected

| Asset | Where |
|---|---|
| Endgame interviews (15 videos, 1080p, short-name copies) | `D:/Movies/MCU/Interviews/Avengers Endgame/` + `sources.json` |
| Show trailers and spots (29 videos, Marvel Entertainment) | `D:/Movies/MCU/Trailers/<Show>/` + `sources.json` (WandaVision, Falcon and Winter Soldier, Hawkeye, Moon Knight, Ms. Marvel, She-Hulk, Loki, What If) |
| Endgame transcript | `projects/series/_transcripts/avengers-endgame.srt` |
| Endgame image ledger (25 images, 11 CC portraits) | `public/series/avengers-endgame/images/` |

## 6. AniCraft (tested)

- Installed at `C:\Program Files\ArtCraft\AniCraft`, version 0.2.1 (early alpha). A 2D vector animation editor (like Adobe Animate) that can be driven from the command line.
- Works: scripted drawing, eased tweens, Hindi text (with the `Nirmala UI` font), MP4/WebM and transparent Lottie export.
- Pilot: animated "time heist" timeline (1970 → 2012 → 2013 → 2014 → now, with Infinity Stones), 10 s, series colours.
  - `projects/series/avengers-endgame/anicraft/time-heist.mp4`
  - Editable `.anicraft`, Lottie JSON and the build script `build_time_heist.py` in the same folder.
- Lessons: extend every layer to the end of the timeline; use shape tweens, not scale tweens (scale drifts).
- Not used in the Endgame edit yet. Possible next uses: diagrams, a rigged mascot, doodle overlays for Shorts.

## 7. Release calendar (Road to Doomsday)

| Date | Episode | Status |
|---|---|---|
| Thu 26 Nov | Avengers: Endgame | Scheduled 17:00 IST: https://youtu.be/N8iIgY9FWyE |
| Fri 27 Nov | Spider-Man: Far From Home | To make |
| Sat 28 Nov | Bonus: the shows you skipped (+ She-Hulk) | To make (trailers downloaded) |
| Sun 29 Nov | Black Widow | To make |
| Mon 30 Nov | Shang-Chi | To make |
| Tue 1 Dec | Eternals | To make |
| Wed 2 Dec | Bonus: Loki and What If…? | To make (trailers downloaded) |
| Thu 3 Dec | Spider-Man: No Way Home | To make |
| Fri 4 Dec | Doctor Strange in the Multiverse of Madness | To make |
| Sat 5 Dec | Thor: Love and Thunder + Wakanda Forever | To make |
| Sun 6 Dec | Quantumania + The Marvels | To make |
| Mon 7 Dec | Guardians of the Galaxy Vol. 3 | To make |
| Tue 8 Dec | Bonus: the Fox X-Men primer | To make |
| Wed 9 Dec | Deadpool & Wolverine | To make |
| Thu 10 Dec | Captain America: Brave New World | To make |
| Fri 11 Dec | Thunderbolts* | To make |
| Sat 12 Dec | The Fantastic Four: First Steps | To make |
| Sun 13 Dec | Bonus: Who is Doctor Doom? | To make |
| Mon 14 Dec | Spider-Man: Brand New Day | To make |
| Tue 15 Dec | Bonus: Doomsday predictions and theories | To make |
| Wed 16 Dec | Finale: everything you need in 15 minutes | To make |
| Thu 17 Dec | **Avengers: Doomsday opens in India** (US: 18 Dec) | |

No Shorts are planned after 26 Nov.

## 8. Next steps

1. **Upload Endgame** (owner go-ahead needed). The 933 MB file takes time to upload, so start before 17:00.
2. After the upload: check for duplicates, update the workbook row and `uploads.csv`.
3. **Start Far From Home** (due 27 Nov): research, script draft, owner's thumbnail idea, clips, interviews, render.
4. Plan the next Mental Facts Shorts (fresh news topics, owner approves titles and takes).
5. Prepare the 28 Nov bonus: She-Hulk controversy lines need owner approval; collect comic panels.

## 9. Pipeline notes and lessons

- **Agents:** Haiku for research, downloads and image ledgers; Codex for script drafts, clip picks and fixes; Sonnet for the fact-check; Claude for briefs, takes, checks, render, thumbnail and upload. Always verify Haiku output. Codex and Haiku both hit usage limits on 25 Nov.
- **Render:** long episodes render in parts (`--beats A-B`, `RENDER_CONCURRENCY=4`, up to 3 retries), then join with the ffmpeg concat demuxer.
- **Shot timing:** Codex anchors shots too early, so b-roll flashes for under a second. Re-time the shots from `timing.json` (script `reshot.mts` in the session scratchpad): b-roll gets its full clip length, mascots drop out first in crowded beats, cards stay at least 2.5 s.
- **Music:** the real Golden Hour track (271.6 s) is in `D:/cash-grabs/music-maker/out/`. `public/music/golden-hour.mp3` is a 70 s placeholder.
- **Thumbnail lesson:** the owner's copy of Endgame is 720 px wide, so film frames are soft on small screens.
- ffmpeg drawtext needs `fontfile='C\:/Windows/Fonts/arial.ttf'` on this machine.
- Never put an `at:` anchor on the first word of a say line.

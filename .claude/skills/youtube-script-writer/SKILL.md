---
name: youtube-script-writer
description: Write or tighten the narration for a Road to Doomsday long-form episode (src/series/episodes/SLUG.ts beats) for viewer retention - hook in the first 15 s, a plan line, pull lines between chapters, a re-hook every 60-90 s, a short close to one next video - inside the series' house structure. Use when drafting a new episode script, when the user says a script drags or the hook is weak, or before voicing.
argument-hint: <slug>
---

Write or revise the beats in `src/series/episodes/$ARGUMENTS.ts`. Retention rules adapted from the freakyjolly.com `youtube-script-writer` skill (https://freakyjolly.com/youtube-script-writer-claude-skill/), fitted to this channel. The format and asset rules in `docs/road-to-doomsday.md` always win over this file. The voice, limits and the owner's views are in `docs/channel-voice.md`. Shorts use the fun-facts format and `/review-short` instead.

## 1. Inputs (ask only for what is missing)
- Film, the owner's source file, and the owner's **score and reasons in their own words** (the My take chapter). Never invent the owner's opinion or a weak spot they did not give.
- Research notes with URLs for `SOURCES`. Every fact in a `say` line must trace to a source note.

## 2. Length
- English narration runs about 150 words a minute. Target 1,150-1,300 words (8 min or more, for mid-roll ads). Count the words in all `say` lines and report the count and the estimated length.

## 3. Retention structure inside the house order
1. **Cold open + hook (0:00-0:15).** Start on a film clip or a sharp line, no greeting. Use one hook pattern: stakes ("if this failed, the whole plan died"), contrast, a surprising fact, or a question the episode answers. The thumbnail promise must be paid off in the episode.
2. **Plan line (by about 0:45).** One sentence that says what is ahead (the long road, the casting fight, the making-of, my take), so viewers know why to stay.
3. **One idea per beat.** Each chapter opens with a mini-promise ("Marvel's rules for the script were strange") and ends with a pull line into the next ("But first they needed a Hulk").
4. **Re-hook every 60-90 s.** Change the pattern: a dialogue clip, a mascot bubble, a number card, a question, a reveal. No more than about 90 s of narration over stills without a clip or card change.
5. **Payoff.** What we love + My take answers the hook.
6. **Close under 20 s.** Point to one next video (the next film on the road), then the end-screen hold. No long goodbyes.

## 3b. One argument, not nine chapters (from Guardians of the Galaxy on)

The first nine episodes share one chapter order and the same stock sentences ("Here's my honest take", "Quick one", the outro), and the owner's opinion is 9-18 % of the words. The rest is production history and a recap in "and then" order. Viewers leave in the first minute.

- **Thesis first.** Ask the owner for the verdict and the reason before writing. State it in the first 30 s as a claim the episode will prove ("This is the film where Marvel stopped being careful, and it shows"). Never invent it.
- **Every chapter is evidence.** History, casting, making-of and the recap each open by saying what they prove about the thesis. A section that proves nothing is cut or shortened, even if it is in the usual order.
- **Order by interest, not by habit.** Lead with the most surprising section for this film. Keep the cold open, the title, My take with the score, and the next-film close; the middle can move.
- **Opinion inside the recap.** The audience has seen the film. Recap only the scenes the argument needs, and say what each one does well or badly. Aim for first-person judgement in every chapter, about a third of the words.
- **But / therefore.** Between two sentences, "but" or "therefore" should fit. Count sentences that start with "And" or "Then"; more than a few means the script is listing events.
- **No stock sentences.** Write the plan line, the subscribe ask, the take intro and the outro new for each film, or drop them. Same intro and outro pictures are fine; the same words in the body are not.
- **Voice.** An average fan with insider knowledge. "Fellow idiots" at most once. Roast the film and the decisions; no politics, no religion, nothing vulgar.

## 4. Writing for the ear (ElevenLabs voice)
- Short sentences and contractions. One clause carries one fact.
- Spell out numbers and money in `say` ("one point five billion dollars"); cards carry the digits.
- No symbols, abbreviations or brackets in `say`. Spell out names the voice may misread.
- Hedge reported figures ("reportedly") when the source does.
- Timeless: no dates of upload, countdowns or episode numbers.

## 5. Output and checks
- Edit the `.ts` beats directly. Do not write a separate table.
- Before you report, run the `humanizer` skill's checks on every `say` line, with `docs/channel-voice.md` as the voice sample. Remove fake contrasts, one-line closers, forced triads, quotable sayings, hype words and stock rehooks ("But here's where it gets interesting"). Keep every claim.
- After the edit, list every claim to verify, marked `[verify]`, with the source it should match. Send the script to an independent review agent (claims against `SOURCES`, audience fit) before voicing.
- Report: word count, estimated length, the thesis in one sentence, the share of first-person opinion, the hook pattern used, and where each re-hook falls.

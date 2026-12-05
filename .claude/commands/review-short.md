---
description: Review and fix a Short's Hinglish script (grammar, tone) and its visual design before voicing or rendering
argument-hint: <slug> [notes]
---

Review the Short `$ARGUMENTS` in `src/collage/shorts/<slug>/script.ts`, fix what fails, and report what changed. Follow CLAUDE.md, `docs/channel-voice.md` and `docs/collage-shorts.md` ("Shapes, the take line and variety", "Script and design review").

## 1. Automated checks

```bash
npm run short -- lint <slug>     # structure, sources, grammar, honorific, stills ledger, static beats
npm run short -- say <slug>      # Devanagari the voice will read; fix every [guessing: …]
npm run short -- variety <slug>  # what this script repeats from the Shorts before it
```

Treat every warning as a question to answer, not noise. Errors block `render`.

## 2. Read the script aloud (grammar and tone)

Read each line's `text` out loud as a friend would say it, then check:

- **Full spoken sentences.** Each fact needs a Hindi verb: "खुद direct की, और तीन साल training ली", not "खुद directed. तीन साल training." Year-first openers ("1991, Prahaar.") are fine when a full sentence follows.
- **English verbs take a Hindi helper on the stem:** "direct की", "launch किया", "inspired थी". Never a bare "directed" or "launched".
- **Collocations that make sense in Hindi.** "सूखे से परेशान farmers", not "सूखे farmers" (dry farmers). If a word-for-word translation of the `en` line sounds odd, rewrite the idea.
- **Respect.** Speak of real people, especially elders and anyone recently deceased, in the plural: "गए थे", "करते थे", "उन्होंने". Set `export const honorific = true` in the script so lint enforces it.
- **Hinglish, not textbook Hindi.** Lint flags formal words; also avoid translated phrases ("मेरी कसौटी").
- **Unambiguous.** "पहले film के लिए…" can read as "first film". Reorder until there is one reading.
- **Claims still match `sources`.** Rewording must not add a number, quote or detail the source does not say.
- **Hook ≤ 10 words.** The last line follows the script's `ending`; with `echo` it flows into the hook on replay.
- **But / therefore.** Say "but" or "therefore" between each pair of lines. If only "and then" fits, the second line is a side fact: cut it or find the line that the first one causes. A tension line whose "पर" hides the answer or a side fact fails.
- **Does it sound like one person?** Read it against `docs/channel-voice.md`: an average fan with insider knowledge, plain words, then one detail a fan would not know. A script where every line could be a news-wire sentence fails, even when lint is clean.
- **The take.** One first-person line of the owner's own opinion, no new fact. If it is not `approved: true`, offer two or three options from the owner's views and stop for their choice. Never write the opinion for them.
- **Limits.** No politics, no religion, no emojis, nothing vulgar or cheap. Roast the film, the numbers and the decision; never a person's body, family or private life, and never with a fact the sources do not state.
- **Not the last Short again.** Different shape from the last two Shorts, a different ending from the last one, and voice directions written for these lines.
- **A name everyone knows, in the first second.** The hook line, the headline and the first image all show a famous film, star or character (Gabbar, Nana Patekar, Wasseypur, Coolie). Hooks that open on something unnamed or obscure ("1930s की star", "पहली talking film", "Cannes hit", "Masterpiece") stalled at 30–250 views on this channel. If the subject is obscure, anchor it to a famous one ("Sholay से 40 साल पहले…").
- **Short.** 28–36 s total. No promise line.
- **No AI tells.** Run the `humanizer` skill's checks on the `text` and `en` lines, with `docs/channel-voice.md` as the voice sample. Fix fake contrasts ("X नहीं, Y है"), one-line closers that only repeat the point, forced groups of three, lines that sound like quotes or sayings, hype words, and a staged run-up before the fact. Keep every fact, number and name.

Update the `en` line too when the meaning changes.

## 3. Look at the picture (design)

```bash
npm run short -- stills <slug>   # contact sheets → projects/shorts/<slug>/sheet-*.jpg (0.5 s apart)
```

Open every sheet and fail the draft if:

- **One picture with nothing changing for more than ~3 s.** Add a `cuts` print on a spoken word (`replace: true` swaps it), a `pop` stamp, or a `reveal` headline.
- **Small print with empty space around it.** Prints should be ~860–980 px wide; set `width`/`aspect` on the still.
- **The hook image is blurred or unreadable.** The first image is always sharp (channel rule); never set `hook.blur`.
- **The tag's film/year doesn't match the photo.** Look at signage, captions and the ledger label. Drop the year if unsure.
- **Headlines repeat the caption** instead of adding a label, name or number.
- **Something overlaps** (mascot over a print, a print over captions, text in the bottom ~380 px or the right-edge Shorts UI).
- **Tone mismatch.** No cartoon mascot reaction on a tribute or tragedy (`tribute = true`).
- **v2 Shorts:** the layout changes from beat to beat, at most 3 mascot cameos, a different palette from the last upload, and big numbers/tickets land early enough to read.
- **A still is not in `stills.json`.** Download it with `npm run short -- still` so source, credit and rights are recorded.

Contact sheets can drop or duplicate a frame when tiled. Before calling a frame empty, check the matching `projects/shorts/<slug>/stills/element-NN.jpeg`.

## 4. Re-voice and verify

When `text` changed, re-voice with the provider the Short already uses, or the one the user names. Do not use paid voices unless asked. Then run `npm run short -- render <slug> --draft`, spot-check frames at the word-anchored cuts, and run `npm run typecheck` and `npm test` if code changed.

Report a before/after table of changed lines, the design changes, and anything left for the user to decide.

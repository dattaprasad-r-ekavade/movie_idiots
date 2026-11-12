---
name: new-short
description: Scaffold a new v2 fun-facts YouTube Short from an idea in docs/shorts-ideas.md (script.ts, registration, sourced stills, lint, Edge draft voice, draft render, contact-sheet review). Use when the user asks to make, build or start the next Short.
argument-hint: <slug> [notes]
---

Build the Short `$ARGUMENTS` end to end as a **draft**. Read first: CLAUDE.md, `docs/channel-voice.md` (who is speaking, limits, the take), `docs/collage-shorts.md` ("Fun-facts format", "Shapes, the take line and variety", "Design v2", "Script and design review"), the idea's section in `docs/shorts-ideas.md` (facts, sources, **Lock before use**), and the reference Short `src/collage/shorts/archive/mr-india/script.ts` (v2 plan, honorific, emotion directions).

## 1. Facts
- Re-open every source URL in the idea (WebFetch, or the `agent-reach` skill). Anything under "Lock before use" needs a second source or must be softened ("कहा जाता है", "reportedly") or dropped.
- Record each URL with a one-line note in `sources`. No invented numbers, quotes or credits.

## 2. Script (`src/collage/shorts/<slug>/script.ts`)
- **Pick the shape first.** Run `npm run short -- variety`: it prints what the last ten Shorts did and lists the six shapes (`question`, `statement`, `versus`, `story`, `myth`, `take`). Choose the shape the story needs and one the last two Shorts did not use; a yes/no question whose answer is "yes" is a `statement`. Choose an `ending` (`echo`, `ask`, `twist`, `tease`) the last Short did not use. Export both: `export const shape = '…' as const; export const ending = '…' as const;`.
- **Lines.** Hook ≤ 10 words, opening on a famous film/star/character. One `setup`, 1–2 `tension`, a `payoff`, one `take`, the last line (`loop`). Each line must cause the next: "but" or "therefore" has to be true between them. Do not open the tension on "पर" by habit; open on the obstacle. No promise line, no side facts. Target 28–36 s. See `src/collage/shorts/fun-facts-template/script.ts`.
- **The take.** Never invent the owner's opinion. Write two or three first-person options from the owner's views in `docs/channel-voice.md` section 6, put the best one in the script with `approved: false`, and list all options in the report. The owner picks or rewrites one; only then set `approved: true`.
- **Voice.** Plain words, then one insider detail. "साथी idiots" at most once, never in the hook. No emojis, no cringe phrases, no politics or religion. Hedge once, where the source hedges.
- Natural Hinglish, full sentences with Hindi verbs; `en` line for every line; `honorific = true` for real people, `tribute = true` for tributes.
- Hook headline must be a sentence with a verb ("Mr. India पहले Amitabh को मिली थी?").
- `delivery.emotion` per line and `delivery.cues` for in-line turns (ElevenLabs v4 tags). Direct each line for what it says. Do not reuse curious → storytelling → conspiratorial → … → playful; lint warns when the arc matches either of the last two Shorts.
- Plan: a `take` beat (`take: {lines: ['take'], headline: …}`) and, for an ending other than `echo`, `loop.headline`. `design: 'v2'`, a palette different from the last upload (see `docs/uploads.csv`), a layout per beat (no repeats in a row), ≤ 3 `react` cameos (none on tributes), sharp hook still.
- Register the module in `src/collage/shorts/index.ts`.

## 3. Stills
`npm run short -- still <slug> --url IMG --source PAGE --credit WHO --label "Film (Year): what it shows" --name <basename-without-extension> [--rights "CC BY-SA 4.0 …"]`. Prefer Creative Commons/public-domain portraits; copyrighted posters/frames only as credited commentary.

## 4. Check, voice, render
```bash
npm run short -- lint <slug>      # must have no errors (the PostToolUse hook also runs this on save)
npm run short -- say <slug>       # fix every [guessing: …] with the lexicon or `say` (Devanagari only)
npm run short -- voice <slug> --edge
npm run short -- stills <slug>    # read every sheet against /review-short's design checklist
npm run short -- render <slug> --draft
```
Add a row to the status table in `docs/shorts-ideas.md`. Report the draft path, length, shape and ending (and why), script table, the take options for the owner to choose from, sources, and anything left to lock. Do not run ElevenLabs; that is `/final-short`.

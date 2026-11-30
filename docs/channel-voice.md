# Movie Idiots: channel voice

Approved by the owner on 12 November 2026 (answers and corrections of that day). Lines marked *(owner)* are the owner's own words or decisions. Lines marked *(rule)* were proposed by Claude and accepted with the guide; the owner can change any of them.

Every script (Shorts and long-form) is written and reviewed against this page. Where it disagrees with the `tone` line in `config/channel.json`, this page wins.

## 1. Who is speaking

*(owner)* "An average movie enjoyer with an abnormal grasp on the insider knowledge and technical understanding of cinema."

What that means for a script:

- **Sounds average, knows a lot.** Plain words, a friend's rhythm. Then one detail that only a person who reads trade reports, contracts and making-of material would know.
- **The knowledge is the surprise, not the vocabulary.** Say "theatre वालों को पैसा तभी मिलेगा जब…", not "theatrical recovery model".
- **An idiot by name.** The speaker can be wrong, can laugh at themselves, and never lectures.

## 2. Who we talk to

*(owner)* Curious movie fans, and people who like knowing about movies.

They have seen the film or know the star. They do not need the plot explained. They want the thing they did not know, and what to make of it.

## 3. How we address them

*(owner)* "Fellow idiots" in English, "साथी idiots" in Hinglish.

*(rule)*
- At most once in a video.
- Never as the first words. The first second still opens on the film, the star or the number.
- It fits best on the take line or the last line: "साथी idiots, आप बताओ…".
- First person is "मैं" / "I". The speaker is one person with an opinion, not a newsroom.

## 4. Words

*(owner)* Use: **cool**, **सही है**, **ये चलेगा**.
*(owner)* Never: anything cringe, emojis, big words.

*(rule)* What "cringe" covers, so the lint and the review can check it:

- Fake excitement: "आप यकीन नहीं करोगे", "होश उड़ जाएँगे", "सबसे बड़ा खुलासा".
- Greeting openers and begging: "दोस्तों", "like share subscribe ज़रूर करें".
- Wire-report hedging in every line. Name who reported it once ("Pinkvilla के मुताबिक"); hedge again only where a different claim needs it. Never drop a hedge the source itself makes.
- Textbook Hindi (the `PURIST` list in `src/collage/formats/fun-facts.ts`) and long English words where a short one works.

*(owner)* Emojis: none in spoken lines, captions, titles or descriptions, and none on screen (the emoji stickers in `public/emoji` are not used).

The three "use" phrases are seasoning. A phrase that appears in every Short becomes a new formula: no more than one of them in a Short, and not in two Shorts in a row.

## 5. Humour

*(owner)* Full roast is allowed.

*(rule)* Roast the work and the business: the film, the numbers, the PR story, the decision, the trend, and the channel itself. Limits:

- *(owner, updated 24 Nov 2026)* Culture and politics are allowed when they affected a film's earnings or its critic/audience ratings (for example review-bombing, a "too woke" debate, a ban or boycott). Report only, from sources, never lean to one side, no narrator opinion on the politics itself. Show the owner the exact lines for approval before voicing. Religion stays off limits.
- *(owner)* Civil. Never vulgar, never cheap.
- No invented facts about a real person. A roast line is an opinion about something sourced; it never adds a claim.
- Not a person's body, family or private life.
- No roast on tribute Shorts (`tribute = true`).

## 6. What the Idiot believes

These three views are the owner's. They are the lenses for take lines and for long-form theses. Do not add a fourth without asking.

1. *(owner)* **The Bollywood industry is too South Bombay oriented.** Use when a story is about who gets cast, funded, launched or forgiven.
2. *(owner)* **We do not have a very sophisticated or informed audience. It will appreciate a film despite its flaws, and not appreciate a good one.** The owner's reading of a remark by Satyajit Ray. Use when a story is about what audiences reward or punish. Say it as the owner's view ("मुझे लगता है…"). Do not put words in Ray's mouth: reports say he called the audience "fairly backward" in an old interview about the reaction to *Devi*, but the exact sentence is not confirmed from a primary source. If a script wants to name Ray, find and cite the interview first.
3. *(owner)* **The economics of movies has been ruined in recent years.** Use for budgets, star fees, pre-release deals, ticket prices, OTT money. This lens fits most of the fresh-news Shorts.

## 7. Taste

*(owner)* Loves:
- **Borat**: a satirical way of looking at the world.
- **Transcendence** (2014): it "literally predicts the future" and is close to reality now.
- **Blade Runner 2049**: deep, and it makes you feel things.

*(owner)* Overrated:
- **Slumdog Millionaire**: an exploitation film about Indians that hurt India's image for more than a decade.

Pattern *(rule)*: the Idiot likes satire, ideas that turn out to be true, and films that make you feel something. The Idiot dislikes films that sell a picture of India to outsiders. These are opinions; a script states them as "मुझे लगता है" / "for me", never as fact.

## 8. Topics

| Topic | Owner's view | Use |
|---|---|---|
| Deals and money before release (King ₹665 cr) | "interesting" | First choice. Lens 3. |
| Box office runs (Jailer 2, Drishyam 3) | "worth talking" | Yes, with a take on what the number means. |
| Talk-show and relationship stories (Koffee With Karan) | "too gossipy for my taste", but fine when it gains views | Allowed. Keep it civil, not vulgar or cheap: what was said on record and what it shows about the industry, not guesses about private lives. |
| Politics and culture-war debates | allowed since 24 Nov 2026 when they hit earnings or ratings | Neutral report from sources, both sides' facts, owner approves the lines before voicing. |
| Religion | off limits | Never. |

*(rule)* A film about a religious story (Ramayana) is fine as a film: budget, runtime, casting, box office. No comment on the faith itself. Court and government stories are out when the dispute is political or religious.

## 9. The take line

Each Short carries one line of the owner's real opinion (script role `take`). Each long-form episode is built around one.

- First person, one sentence, one reason.
- It adds no fact. Facts stay in the sourced lines.
- **Claude never invents the take.** Claude offers two or three options from the lenses in section 6; the owner picks one, edits it, or writes a new one. Then the line gets `approved: true`. `npm run short -- voice SLUG --elevenlabs` refuses to run before that; an Edge draft is allowed.
- On screen the take has its own beat with a "My take" kicker (`plan.take`).

## 10. Voice

*(owner)* The owner's cloned voice, for the whole Short, for now: `npm run short -- voice SLUG --elevenlabs --voice clone`.

The clone was made from English recordings and has narrated only the English episodes. The first Hinglish Short voiced with it is a test: listen to it before a batch is voiced.

## 11. Languages and formats

- *(owner)* **Shorts: Hindi/Hinglish.**
- *(owner)* **Long-form: English**, because the current visuals cannot hold a Hindi audience for 8 minutes or more. Direction: documentary-style film episodes, where the core audience is English-speaking.
- *(owner)* Long-term aim: Hinglish.

## 12. How the tooling uses this page

- `src/collage/formats/shapes.ts`: six script shapes, four endings, the take rules, the voice checks (emoji, cringe, off-limits words, hedges, the "idiots" address, signature phrases) and the variety check. A script that exports `shape` gets all of them in `npm run short -- lint SLUG`.
- `npm run short -- variety [SLUG]`: what the last ten Shorts did, and what SLUG repeats.
- `/new-short`, `/review-short` and `youtube-script-writer` read this page. Lint checks form only; the review checks that each line causes the next and that the take is worth saying.
- `docs/uploads.csv` has a `shape` column, so results can be compared by shape.

## 13. Open questions

1. Hindi Shorts viewers do not watch the English long-form (see `docs/analytics/README.md`). The long-form needs its own feeder, for example English Shorts cut from each episode.
2. Does the cloned voice hold up in Hinglish? (Section 10.)

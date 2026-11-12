---
name: youtube-seo
description: Write or review the YouTube title, description, hashtags, tags and thumbnail text for a Movie Idiots upload (Shorts or Road to Doomsday long-form), using YouTube's own guidance and the channel's analytics. Use before packaging or uploading, or when the user asks about titles, tags or SEO.
argument-hint: <slug> [short|series]
---

Package `$ARGUMENTS` for search and suggested views. Rules come from YouTube Help (title, thumbnail and description are the main discovery metadata; tags mostly help with misspellings) and from community YouTube-SEO skills (kostja94/marketing-skills `youtube-seo`), filtered to what fits this channel. Unsourced "X% more views" claims from those skills are not used.

## 1. Find the search phrase
- Pick the **primary phrase** people type: film name + year for revisits (`Iron Man (2008)`), film + news hook for Shorts (`Jailer 2 ₹600 करोड़`).
- Pick 2-3 **secondary phrases** (actor, director, `MCU`, `making of`, `review`, the series name).
- Check what is already ranking: YouTube search autocomplete for the primary phrase (`agent-reach` skill or a web search). Note the words that repeat in the top results, but do not copy titles.

## 2. Title (the user approves Shorts titles before upload)
- Primary phrase in the **first 40 characters**; keep the full title **under about 60-70 characters** so mobile does not cut the hook. Hard limit 100. No `<` or `>`.
- Structure: `Primary phrase: hook | Series` for long-form; one curiosity question in Hinglish for Shorts (house style, `#shorts` at the end).
- The hook must be true and supported by the sources. No clickbait that the video does not pay off.
- The title and the thumbnail text **complement** each other: do not repeat the same words in both.
- Offer 2-3 alternatives (`altTitles` for Shorts) so the user can pick.

## 3. Description
- **First 150 characters**: the primary phrase and one secondary phrase in a natural sentence. This is the search snippet.
- Then 2-4 sentences about what the video covers (match the chapters). Mention the owner's score if the video has one.
- Long-form: chapters (`0:00` first, 3+ chapters, 10 s+ each) from `chapters.txt`; sources by site name; image credits from the ledger; fair-use note.
- **Links:** the channel has no advanced features yet, so uploads strip URLs (`YOUTUBE_DESCRIPTION_LINKS=1` turns them on). Write each source as `Site name: URL` so the name survives.
- **Hashtags:** 3, on their own line (the first three show above the title). Film, franchise or topic, series. Shorts keep `#shorts`.
- 5,000 bytes max.

## 4. Tags
- 10-20 tags, 500 characters max. Order: exact primary phrase, common misspellings or joined forms (`ironman`), film + `review`/`explained`/`rewatch`, cast and director, franchise, series name.
- No unrelated trending tags, no competitor channel names.

## 5. Thumbnail (long-form)
- 1280x720, under 2 MB, JPG. Composition `thumb` in `src/series/index.tsx`; `npx remotion still src/series/index.tsx thumb projects/series/SLUG/thumbnail.png --props=…`, then convert to JPG.
- One face or one strong object, 2-4 words of text, high contrast, readable at phone size. The series badge stays. No dates or episode numbers.
- Use a credited still from the episode ledger.

## 6. Learn from the channel
- Compare with `docs/uploads.csv` and the newest `docs/analytics/*` export: which titles had the best first-4-hour rank, CTR and average view percentage. Prefer the patterns that won and note them in `docs/analytics/README.md`.

## Output
Write the result into the slug's `youtube.txt` (long-form) or the Short's `youtube` metadata, then show the user: title + alternatives, the first 150 characters, hashtags, tags and the thumbnail text.

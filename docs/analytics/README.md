# Channel analytics

Studio exports go here (Analytics → Advanced mode → Export → CSV), named `studio-<tab>-<from>_<to>.csv`. Per-video numbers are merged into [../uploads.csv](../uploads.csv).

## 2026-10-15: content export, 17 Sep – 15 Oct

[studio-content-2026-09-17_2026-10-15.csv](studio-content-2026-09-17_2026-10-15.csv). 9,039 views, 23.4 watch hours, +4 subscribers, average view 18 s.

- **A ceiling at ~1.2k views.** The six best Shorts all stopped at 1,167–1,315 views (Nana Patekar, Sholay, Secret remakes, Wasseypur, Interval, Mr. India). That looks like the first distribution wave ending; none broke out of it.
- **Retention decides the next wave, and it is the gap.** Average percentage viewed peaked at 59% (Sholay, Mr. India). The rest are 38–53%. Shorts usually need much higher retention (and loops) to be pushed past the first wave.
- **Shorter keeps more.** 28–32 s Shorts held 45–59%; 42–47 s held 34–53%. Secret remakes (42 s) held 38%.
- **Famous beats obscure, again.** All six at the ceiling open on a famous film or star. Obscure subjects got 2–245 views (Lunchbox 2, Alam Ara 187, Fearless Nadia 203, Cult flops 245).
- **v2 design holds up.** Mr. India, the first v2 Short, reached 1,167 views in about two days with 59% viewed, tied for the best retention.
- **Mughal-e-Azam: watched but not shown.** 62% viewed (the best) but only 39 views in a day. People who saw it stayed; the feed did not show it widely. That points at the first second (title/hook/topic), not the body.
- **Subscribers barely move.** About 6 from 9k views. Nothing in the Shorts asks viewers to follow or signals a series.
- **Average view duration is rising:** 14–15 s on 10–11 Oct, 19–21 s on 12–14 Oct.
- Thumbnail impressions and CTR in this export come from browse and search, not the Shorts feed, so they say little about Shorts.

Not in this export (export these tabs next): "Viewed vs swiped away" (Shorts), traffic source, daily views per video, audience retention curves, geography, age and gender.

## 2026-10-15: audience export (unique viewers, stayed to watch)

[studio-audience-2026-09-17_2026-10-15.csv](studio-audience-2026-09-17_2026-10-15.csv), daily: [studio-audience-daily-2026-09-17_2026-10-15.csv](studio-audience-daily-2026-09-17_2026-10-15.csv). 3,718 unique viewers (3,215 new), 47.8% stayed to watch, 9,036 views.

- **The ~1.2k "views" ceiling is ~500–650 people watching about twice each.** Views per unique viewer: Sholay 1.9, Nana 2.1, Secret remakes 2.2, Mr. India 2.4, Wasseypur 2.6, Coolie 3.2. Loops and replays already work.
- **Each Short lives for about one day.** Interval: 524 viewers on day 1, 82 on day 2, then ~0. Sholay: 640, then 2. Mr. India: 494 on its first day. A daily upload keeps the channel in the feed; a gap day is a near-zero day (11–12 Oct: 178 and 71 viewers).
- **About half swipe away in the first second.** Stayed to watch: Fearless Nadia 56.9%, Sholay 56.7%, Interval 54.9%, Nana 53.0%, Secret remakes 48.9%, Mr. India 47.6%, Wasseypur 38.5%, Mughal-e-Azam 37.8%, Coolie 32.1%. The first frame and first words are the lever.
- **Topic sets reach; the hook sets the swipe.** Fearless Nadia kept 57% but reached only 109 people (obscure topic); Coolie reached 240 but kept 32%; Mughal-e-Azam kept 38% (its hook does not name the film).
- **Almost everyone is new** (3,215 of 3,718). There is no returning audience yet.
- **Studio data for the last ~2 days is incomplete** (14 Oct shows 0 viewers channel-wide; Mughal-e-Azam 0 unique viewers despite 39 views; Mr. India only its first day). Re-export after 48 hours before judging Mughal-e-Azam and DDLJ.
- The voice started 0.4 s into every Short: silent lead-in during the swipe decision. From 17 Oct it starts at 0.1 s (`LEAD_IN` in `src/collage/timeline.ts`); Shorts rendered before that keep the old lead-in.

## 2026-10-19: content export, 21 Sep – 19 Oct (morning of 19 Oct)

[studio-content-2026-09-21_2026-10-19.csv](studio-content-2026-09-21_2026-10-19.csv), daily per video (top 5 only): [studio-content-daily-…](studio-content-daily-2026-09-21_2026-10-19.csv), channel daily: [studio-totals-daily-…](studio-totals-daily-2026-09-21_2026-10-19.csv). 15,601 views, 45.6 watch hours, +9 subscribers.

- **Two a day works.** 18 Oct (The Lady Killer + 12th Fail) was the best day yet: 3,140 views. Both Shorts got a full first wave (1,526 and 1,162); neither took the other's audience.
- **The Lady Killer is the top Short so far (1,526),** the first above the ~1,200–1,300 ceiling. It is the first one rebuilt in hook → setup → tension → payoff, 29 s, voice from 0.1 s, tight end. One data point, not proof.
- **The ceiling otherwise holds.** Every famous-topic Short sits at 1,160–1,320 (Guide 1,239, DDLJ 1,201, Om Shanti Om 1,200, Mr. India 1,212). Obscure topics stay at 100–250.
- **Still one-day lives.** Guide: 1,227 on day 1, then 6 and 6.
- **This export has no retention data** (no average % viewed or stayed-to-watch), so it cannot say whether the new structure holds viewers longer. `watch_s_per_view` in uploads.csv is watch hours ÷ views; it reads lower than Studio's own average view duration (Sholay 11.5 s vs 19 s in the 15 Oct export), so compare it only with itself.
- Kantara (song) had 46 views at export time: published that morning, so incomplete. Adipurush budget (19 Oct) and Saiyaara / Kantara ROI (20 Oct) are not in this export.

## 2026-10-26: content export, 28 Sep – 26 Oct (morning of 26 Oct)

Files: [2026-10-26/](2026-10-26/) (`Table data.csv`, `Chart data.csv` top 5 daily, `Totals.csv`). 31,038 views, 78.4 watch hours, +19 subscribers. Batch 4 video IDs and stats are now in uploads.csv.

- **The ~1,200 ceiling holds for batch 4.** Kannada/KGF 1,337, Hera Pheri 1,212, Drishyam 1,202, Dangal 1,201, Kaho Naa 1,187, Baahubali 1,133, Naatu Naatu 1,037. The Lady Killer (2,320) is still the only Short past it.
- **Stalls:** Lagaan 24 views after two days, Pushpa 96 after one, 3 Idiots 54 on its first morning. flop-fee also sat at 60 for a day before its 1,183 wave, so these may still get one.
- **Daily views dropped with two a day in the last three days** (24 Oct 1,381; 25 Oct 1,147): only one of the two Shorts got its wave each day. On 18–23 Oct both usually did.
- **Retention proxy (watch hours ÷ views):** 6–10 s per view for 25–30 s Shorts, 20–34 % of the length. Best: Dangal 34 %, Kannada 32 %, Lady Killer 31 %. Worst: Lagaan 17 %, Baahubali 20 %, Kaho Naa 22 %. This proxy reads lower than Studio's own average view duration, so compare it only with itself.
- **Action for batch 5:** shorter scripts (hook, one setup, one tension, payoff, loop; about 20–24 s after the 15 % speed-up) so the payoff comes before most viewers leave.

## 2026-10-31: content export, 3 Oct – 31 Oct (morning of 31 Oct)

Files: [2026-10-31/](2026-10-31/) (`Table data.csv`, `Chart data.csv` top 5 daily, `Totals.csv`). 35,036 views, 86.1 watch hours, +22 subscribers.

- **Each Short still gets one wave of ~1,100–1,340 views on one day, then stops.** The top-5 daily chart shows it clearly (Guide 1,226 on day 1, then single digits). Lady Killer (2,320) is still the only one to get a second day.
- **Batch 5 (fresh news), 1–4 days old:** Ramayana 1,198 (full wave), Suryaa 877, Dhaakad 613, Drishyam 3 404, Kiran 329, Ganguly 287, Jailer 2 98 (stalled), Gadar 2 76 (hours old), CBFC 8 (stalled). Earlier Shorts sometimes got their wave a day late, so the 300–900 group can still move.
- **Jailer 2 stalled because the hook was old trivia** (Rajini the bus conductor is well known), not the news. CBFC stalled with a process story and no star.
- **Money in the hook keeps winning:** Lady Killer ₹38,000, Kannada ₹1,200 cr, Ramayana ₹2,770, Dhaakad ₹4,420 (best batch 5 retention). Court/legal/letter stories (Kiran, Ganguly, CBFC, IMA) are the weakest group.
- **Retention proxy with the 5-line format:** 22–33 % of a 21–26 s length (Dhaakad 33 %, Ramayana 31 %, Suryaa 28 %, Ganguly/Kiran 24 %, Drishyam 3 23 %, Jailer 2 22 %). The percentage is about the same as batch 4, so the shorter script did not raise it by itself.
- **Daily views 27–30 Oct: 557–1,372**, against 2,400–3,700 on 18–23 Oct. Part of this is batch 5 waves that have not come yet. Recheck before changing the two-a-day schedule.
- **Stalls that never recovered:** Lagaan 24, 3 Idiots 72, Pushpa 115. About one Short in four stalls.
- **Action for batch 6:** fresh news only when the hook has a big name and a surprising number (₹, minutes, days). Drop court/procedure angles. Keep the 5-line shape.

## 2026-11-05: content export, 8 Oct – 5 Nov (evening of 5 Nov)

Files: [2026-11-05/](2026-11-05/) (`Table data.csv`, `Chart data.csv` top 5 daily, `Totals.csv`). 38,450 views, 91.7 watch hours, +24 subscribers, 13,980 thumbnail impressions (CTR 1.42%).

- **Daily views fell.** 18–23 Oct averaged ~2,800 a day; 1–4 Nov were 379, 370, 1,540 and 401. 1 Nov had no Short (the batch started 2 Nov), and it shows.
- **Fewer Shorts get their wave.** Of the 8 Shorts from 2–5 Nov, only Janhvi/Peddi (1,145) got the full ~1,100–1,200 wave. The rest: Mirzapur 338, Ramayana runtime 310, Ramayana roles 223, Ayushmann 70, Drishyam 3 ₹580 cr 57, Mookuthi/Diwali 18 (hours old). In batch 5, 3 of 10 reached a wave (Ramayana ticket 1,196, Gadar 2 auction 1,177, Suryaa 898).
- **Topic fatigue: Ramayana four times.** Ticket price 1,196 → runtime 310 → Ranbir's two roles 223 → Diwali clash 18. Drishyam 3 twice: 404, then 57. Repeating a film inside a week loses the audience; one Short per film per batch.
- **Retention proxy is flat** at 21–33% of length (watch hours ÷ views), so the 20–24 s scripts did not lift it. Best: Kangana ₹4,420 33%, Ramayana ticket and runtime 31%.
- **Long-form is weak so far.** Iron Man (Road to Doomsday, 8:06): 164 views, 1,042 impressions, **CTR 0.96%** (half the channel's 1.42%), about 16 s watched per view (3%). Most viewers leave in the cold open. The channel audience is Hindi Shorts viewers, and the English long-form is shown to them first. Hulk (5 Nov) is not in this export.
- **Actions:** new thumbnails from Thor on (the youtube-thumbnail skill); export Iron Man's audience-retention curve from Studio to see where people leave; a stronger first 30 s (the twist up front, a clip within 5 s); and for Shorts, one Short per film per batch, big names, surprising numbers, no repeats.

## 2026-11-10: content export, 12 Aug – 10 Nov (evening of 10 Nov)

Files: [2026-11-10/](2026-11-10/) (`Table data.csv`, `Chart data.csv` top 5 daily, `Totals.csv`). 43,952 views, 108.7 watch hours, +27 subscribers, 40,089 thumbnail impressions (CTR 1.21%). Per-video views, watch hours and subscribers are merged into uploads.csv (`views_as_of` 2026-11-10). Totals stop at 9 Nov; The Avengers (10 Nov) is not in this export.

- **Weekly views peaked and fell back.** Weeks from 5 Oct: 7,519 → 8,059 → 15,415 (19 Oct, two a day, classic famous-film trivia) → 5,511 → 6,458.
- **Wave rate by topic type.** Film trivia (8–26 Oct): 23 of 31 Shorts got the ~1,200 wave; most misses were obscure films (Cannes, Perth star, Alam Ara, black-and-white) plus Lagaan, Pushpa and 3 Idiots. Fresh news (27 Oct – 9 Nov): 5 of 24 got the full wave (Ramayana ticket, Sunny Deol auction, Janhvi, Jailer 2 ₹600 cr, King ₹665 cr), and 2 more reached 750–900 (Suryaa doctors, ₹2 cr → ₹113 cr). The ceiling did not move; only the chance of reaching it fell.
- **Jailer 2 ₹600 cr has the best retention proxy yet (48% of 23 s).** Big star + big box-office number + fresh. King ₹665 cr also got its wave. This is the fresh-news shape that works.
- **Long-form is not finding an audience.** Iron Man 299 views (CTR 1.03%, ~4% watched), Hulk 174 (CTR 1.88%, ~9%), Iron Man 2 157 (0.92%, ~8%), Thor 64 (0.69%, ~10%), Captain America 56 (0.34%, ~3%, 2 days old). Each gets 3–5k impressions, then few clicks and short watches. Views per episode are falling.
- **Subscribers: 27 from 44k views (0.06%).** No Short gained more than 4.
- **Actions:** Shorts only on fresh news with a big star and a ₹ number (Jailer 2 / King shape); test one classic-trivia Short per batch as a control; export the Hulk audience-retention curve and the traffic-source tab for the long-form episodes.
- **11 Nov: Hindi titles and descriptions added** (`series localize`) to all 8 long-form videos; auto-dubbing is on. Compare long-form CTR and views by audio track (Studio → Advanced → Audio track) before and after this date.

## 2026-11-14: content export, 17 Oct – 14 Nov (evening of 14 Nov)

[studio-content-2026-10-17_2026-11-14.csv](studio-content-2026-10-17_2026-11-14.csv), daily per video (top 5 only): [studio-content-daily-…](studio-content-daily-2026-10-17_2026-11-14.csv), channel daily (to 13 Nov): [studio-totals-daily-…](studio-totals-daily-2026-10-17_2026-11-14.csv). 37,179 views, 91.3 watch hours, +26 subscribers, 74,330 impressions, CTR 0.96%.

- **Daily views fell.** 17–30 Oct: 23,413. 31 Oct–13 Nov: 13,766 (−41%). Late-October Shorts hit the ~1.2k first wave reliably; early-November ones often did not (Ayushmann 125, Diljit 245, Peddi 210, Ranbir two roles 247, Dhanush 108).
- **Shorts that worked recently:** Rashmika 100 proposals 1,380 on day one (13 Nov), Eetha 1,264, King ₹665 cr 1,232, SRK record 1,230, Jailer 2 ₹600 cr 1,198 (best retention, 11 s of 23 s, 48%). Big star + big number still wins.
- **Road to Doomsday: CTR and the first minute are the problem.** CTR 0.46–2.37% (Avengers 0.51% on 25,926 impressions: YouTube tested it widely and few clicked). Average view 16–75 s of 8–11 min (3–12%). Most viewers leave in the first minute. Subscribers from long-form: 3.
- **The new thumbnails (Guardians onward) have no data yet.** Compare their CTR against 0.5–1% on 17–19 Nov.
- **James Gunn Short:** the export shows 71 views (Studio lags about a day); the owner reports ~1.2k views in its first day. The first Hollywood Short reached the same first wave as the best Bollywood ones, so the 12:00 Hollywood slot works.

## 2026-11-21: content export, 24 Oct – 21 Nov (midnight 21/22 Nov)

Files: [2026-11-21/](2026-11-21/) (`Table data.csv`, `Chart data.csv` top 5 daily, `Totals.csv` to 20 Nov). 30,188 views, 86.7 watch hours, +25 subscribers, 110,122 impressions, CTR 0.93%. 20 Nov (468) is incomplete (Studio lag); Ragnarok and the 21 Nov reels are not in it.

- **Views are climbing back.** Weeks: 24–30 Oct 6,549 → 31 Oct–6 Nov 5,351 → 7–13 Nov 8,399 → 14–20 Nov ~9,900 (best week since 19 Oct, with 20 Nov still partial). Best day 14 Nov, 2,499.
- **Shorts: the wave rate recovered.** 8 of 12 Shorts from 9–18 Nov reached the ~1,100–1,400 wave (Rashmika 1,408, Nagarjuna/King 1,353, Eetha 1,272, SRK record 1,235, Chiranjeevi 1,232, Gunn 1,186, Pattinson Bond 1,178, Ramayana vs KGF 1,164). In early November it was about 1 in 4. Fresh news + big star + number is working.
- **Hollywood Shorts get the same wave** (Gunn 1,186, Pattinson 1,178). Mental Facts #1 (Nayanthara, 39 s) got 1,169 with 31% watched, so the new name and longer format did not cost reach.
- **The ceiling has not moved.** No Short above ~1,400. Retention proxy stays 23–36% (Jailer 2 still the best at 48%).
- **Road to Doomsday: 15 episodes, 2,511 views total, 5 subscribers.** 91k impressions, so YouTube does show them; few click. CTR: Hulk 3.08% (best), Iron Man 1.24%, Homecoming 1.56% (1 day), the rest 0.3–1.0%. Guardians 0.29% on 10,338 impressions.
- **The new thumbnails have not lifted CTR yet.** Guardians 0.29, Civil War 0.63, Doctor Strange 0.59, Vol. 2 0.59, Ant-Man 0.83 (363 impressions), against 0.5–1.0% for the old ones. Homecoming (1.56%) and Ragnarok are too new to judge.
- **Watch time per view is the other gap.** 11–74 s of 8–11 min (2–15%). Homecoming 74 s (15%) is the best so far, Vol. 2 60 s, Iron Man 3 51 s.
- **Shorts carry the channel:** 27,588 views and 22 of 25 subscribers. Long-form: 2,511 views, 24.6 watch hours (28% of all watch time from 8% of views).

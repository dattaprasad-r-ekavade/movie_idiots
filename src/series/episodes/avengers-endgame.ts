// Road to Doomsday: Avengers: Endgame (2019). English long-form revisit, 1920x1080.
// Thesis episode: the confirmed 9.5/10 verdict is stated near the start and revisited in My take.
// Dialogue and b-roll timecodes were selected against the owner's English copy.
import type {Episode} from '../types';

const ENDGAME = 'D:/Movies/MCU/Avengers - Endgame (2019).mkv';

export const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Endgame', note: 'Film credits, MCU position, plot, production, character endings, marketing, box office, reception, the 2026 Encore re-release and its Doomsday bridge.'},
  {url: 'https://www.boxofficemojo.com/title/tt4154796/', note: 'Domestic opening, budget, original-release total, 2026 re-release total and all-releases worldwide total.'},
  {url: 'https://www.rottentomatoes.com/m/avengers_endgame', note: 'Current Tomatometer, review count, Popcornmeter and critics consensus.'},
  {url: 'https://en.wikipedia.org/wiki/List_of_highest-grossing_films', note: 'Endgame and Avatar trading the unadjusted worldwide box-office record in 2019, 2021 and 2026.'},
  {url: 'https://time.com/5576817/avengers-endgame-review/', note: 'Stephanie Zacharek review for TIME.'},
  {url: 'https://www.avclub.com/marvels-grand-avengers-experiment-reaches-its-fun-unev-1834261462', note: 'A. A. Dowd review and B-minus grade for The A.V. Club.'},
  {url: 'https://www.theweek.in/news/entertainment/2019/04/29/Avengers-Endgame-mints-Rs-157-crore-in-opening-weekend.html', note: 'PTI report of the India opening weekend nett total and Hollywood-film record.'},
  {url: 'https://www.out.com/film/2019/4/29/avengers-endgame-had-fat-joke-problem', note: 'Mathew Rodriguez criticism of the treatment of Thor.'},
  {url: 'https://www.slashfilm.com/566211/avengers-endgame-fat-shaming-thor-is-not-a-thing/', note: 'Ethan Anderton defence of the treatment of Thor.'},
  {url: 'https://screenrant.com/avengers-endgame-black-widow-funeral-why/', note: 'Christopher Markus and Joe Russo on Natasha Romanoff not receiving an on-screen funeral.'},
  {url: 'https://comicbook.com/2019/05/04/avengers-endgame-writer-director-disagree-time-travel-rules', note: 'Joe Russo and Christopher Markus on the film\'s alternate-reality rules.'},
  {url: 'https://www.yahoo.com/entertainment/avengers-endgame-producer-admits-studio-210036154.html', note: 'IndieWire reporting on the female-heroes group shot; owner approved for narration on 25 Nov 2026.'},
  {url: 'https://www.cbr.com/avengers-endgame-why-female-avengers-moment-works/', note: 'Markus and McFeely defence of the female-heroes group shot (owner approved 25 Nov 2026).'},
  {url: 'https://www.thewrap.com/avengers-endgame-girl-power-moment-captain-marvel-peter-parker/', note: 'Beatrice Verhoeven, 29 Apr 2019: the moment "might foreshadow the cinematic rise of the A-Force", framed as "only a theory".'},
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Doomsday', note: 'Downey as Doctor Doom, Evans returning as Steve Rogers, and Ruffalo footage attached to Endgame: Encore.'},
];

export const episode: Episode = {
  slug: 'avengers-endgame',
  film: 'Avengers: Endgame',
  year: 2019,
  title: 'Avengers: Endgame (2019): The End of the Infinity Saga | Road to Doomsday',
  source: ENDGAME,
  next: 'Spider-Man: Far From Home',
  sources: SOURCES,
  musicCredit: '"Golden Hour", original music made for Movie Idiots. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0). Orchestral samples: VSCO 2 Community Edition by Versilian Studios and Simon Dalzell.',
  youtube: {
    description: "Avengers: Endgame closed the Infinity Saga, held the worldwide box-office record until Avatar took it back in 2021, and reclaimed it after the 2026 Encore re-release. This episode follows the five-year jump, the writing of the ending, the time-heist rules, the farewells, the debates, and the film's bridge to Avengers: Doomsday. My score is 9.5/10: for me, it's the perfect ending to the story of the Infinity Saga. It's a nostalgic trip, and it is truly the experience to have.",
    hashtags: ['AvengersEndgame', 'AvengersDoomsday', 'RoadToDoomsday'],
    tags: ['avengers endgame', 'avengers endgame review', 'endgame highest grossing film', 'endgame encore 2026', 'endgame doomsday bridge', 'avengers doomsday', 'endgame time travel explained', 'endgame alternate timelines', 'tony stark ending', 'black widow funeral', 'fat thor debate', 'endgame box office', 'endgame india box office', 'robert downey jr doctor doom', 'chris evans doomsday', 'road to doomsday', 'mcu in order', 'spider man far from home'],
  },
  clips: {
    // Thanos walks into the sunrise after the opening-act confrontation; the source has no Encore marquee footage.
    encoreMarqueeSubstitute: {from: '00:19:41.40', to: '00:19:46.60', broll: true},
    // The Avengers' spacecraft crosses the Garden planet; this substitutes for external box-office graphics.
    recordTradeSubstitute: {from: '00:08:27.40', to: '00:08:32.60', broll: true},
    // Captain America whispers the final word of his rally with Mjolnir raised.
    capAssemble: {from: '02:18:27.96', to: '02:18:29.54', line: 'Assemble.'},
    // The portals open and the armies arrive (wide).
    portalsWide: {from: '02:18:06.00', to: '02:18:11.20', broll: true},
    // A glowing portal opens behind Captain America and reveals returning allies.
    portalsBehindCap: {from: '02:16:42.40', to: '02:16:47.60', broll: true},
    // The original Avengers stand with the larger team around the time platform as Steve briefs them.
    originalAvengersBriefing: {from: '01:05:32.45', to: '01:05:37.65', broll: true},
    // The deserted New York skyline establishes the five-year jump; the source has no Endgame title here.
    fiveYearsTransitionSubstitute: {from: '00:20:09.40', to: '00:20:14.60', broll: true},
    // Clint coaches Lila at the family picnic moments before the Snap reaches them.
    bartonPicnic: {from: '00:00:22.40', to: '00:00:27.60', broll: true},
    // An empty Citi Field and abandoned seats show the post-Snap world.
    abandonedCitiField: {from: '00:20:21.40', to: '00:20:26.60', broll: true},
    // Steve Rogers addresses the support-group circle.
    supportMoveOn: {from: '00:21:42.88', to: '00:21:45.56', line: 'You gotta move on.'},
    // Steve listens to survivors seated in the support-group circle.
    supportCircle: {from: '00:21:07.40', to: '00:21:12.60', broll: true},
    // Natasha coordinates the remaining teams through holographic calls at Avengers headquarters.
    natashaCoordinates: {from: '00:29:27.40', to: '00:29:32.60', broll: true},
    // Scott emerges from the storage facility into the changed city.
    scottStorage: {from: '00:23:27.40', to: '00:23:32.60', broll: true},
    // Scott searches the engraved names on the vanished memorial.
    scottMemorial: {from: '00:24:32.40', to: '00:24:37.60', broll: true},
    // Scott explains the key difference in how time works in the Quantum Realm.
    quantumProposal: {from: '00:32:01.42', to: '00:32:06.91', line: 'What I\'m saying is... / time works differently in the Quantum Realm.'},
    // Scott, Steve, and Natasha sit with Tony at his lakeside home to pitch the plan.
    tonyHomePitch: {from: '00:34:32.10', to: '00:34:37.30', broll: true},
    // The team runs Scott through the first time-travel platform test.
    scottTimeTest: {from: '00:43:22.40', to: '00:43:27.60', broll: true},
    // The team studies the holographic map of the Stones around the briefing table.
    stonesMap: {from: '01:05:09.40', to: '01:05:14.60', broll: true},
    // The ruined streets of 2012 New York follow the destination card, avoiding burnt-in text.
    newYorkCardSubstitute: {from: '01:07:37.40', to: '01:07:42.60', broll: true},
    // The Avengers vanish from the platform in their white quantum suits.
    timeSuitDeparture: {from: '01:06:40.60', to: '01:06:45.80', broll: true},
    // Steve delivers the time-heist promise and the team echoes it.
    whateverItTakes: {from: '01:06:17.54', to: '01:06:19.35', line: 'Whatever it takes.'},
    // Interview: Christopher Markus and Stephen McFeely with Collider at SDCC 2019 (muted)
    writersPressSubstitute: {from: '00:15:30.00', to: '00:15:35.50', broll: true, source: 'D:/Movies/MCU/Interviews/Avengers Endgame/writers-collider.mp4'},
    // Interview: Anthony and Joe Russo with Collider, April 2019 (muted)
    russosSetSubstitute: {from: '00:02:00.00', to: '00:02:05.50', broll: true, source: 'D:/Movies/MCU/Interviews/Avengers Endgame/russos-collider.mp4'},
    // Tony embraces Howard during the 1970 detour; this substitutes for a paired-production clapboard.
    pairedProductionSubstitute: {from: '01:45:32.45', to: '01:45:37.65', broll: true},
    // Interview: Kevin Feige at the Endgame premiere, Marvel Entertainment (muted)
    pinewoodStageSubstitute: {from: '00:00:52.00', to: '00:00:57.50', broll: true, source: 'D:/Movies/MCU/Interviews/Avengers Endgame/feige-marvel-premiere.mp4'},
    // The Avengers spacecraft approaches the Garden planet in an effects-heavy wide shot; no camera gear appears in the film.
    imaxCameraSubstitute: {from: '00:15:32.50', to: '00:15:37.70', broll: true},
    // Interview: Robert Downey Jr. at the Endgame premiere, ScreenSlam (muted)
    downeyRehearsalSubstitute: {from: '00:00:20.00', to: '00:00:25.50', broll: true, source: 'D:/Movies/MCU/Interviews/Avengers Endgame/downey-screenslam.mp4'},
    // Interview: the Russos gesture while answering, Collider 2019 (muted)
    spoilerPressSubstitute: {from: '00:06:30.00', to: '00:06:35.50', broll: true, source: 'D:/Movies/MCU/Interviews/Avengers Endgame/russos-collider.mp4'},
    // Tony shares a quiet moment with Pepper and Morgan at their lakeside home.
    tonyFamily: {from: '00:33:29.50', to: '00:33:34.70', broll: true},
    // Tony returns Steve's shield as they reconcile at the compound.
    tonySteveReconcile: {from: '01:02:07.40', to: '01:02:12.60', broll: true},
    // Tony's solved time-space GPS model rotates above his home-office table.
    tonyGps: {from: '00:41:47.30', to: '00:41:52.50', broll: true},
    // The Avengers gather around the table for the time-heist briefing.
    teamBriefing: {from: '01:04:45.40', to: '01:04:50.60', broll: true},
    // The quantum tunnel glows as the time-heist teams depart.
    quantumTunnelActivation: {from: '01:06:46.10', to: '01:06:51.30', broll: true},
    // Banner explains the time-travel rules at the headquarters test area, not at the earlier diner.
    bannerDinerRulesSubstitute: {from: '00:59:31.00', to: '00:59:36.20', broll: true},
    // Banner states the film's central time-travel rule beside the test platform.
    bannerPastFuture: {from: '00:58:58.24', to: '00:59:02.00', line: `Changing the past doesn't change the future.`},
    // The Ancient One projects Banner from Hulk and traces the branching timeline.
    ancientOneTimeline: {from: '01:24:33.40', to: '01:24:38.60', broll: true},
    // Interview: Anthony and Joe Russo, Collider 2019 (muted)
    timelineComparisonSubstitute: {from: '00:05:30.00', to: '00:05:35.50', broll: true, source: 'D:/Movies/MCU/Interviews/Avengers Endgame/russos-collider.mp4'},
    // Elderly Steve waits alone beside the lake before Sam approaches.
    oldSteveLake: {from: '02:45:22.40', to: '02:45:27.60', broll: true},
    // The 2012 team moves through the wreckage after the Battle of New York.
    newYorkAftermath: {from: '01:07:17.40', to: '01:07:22.60', broll: true},
    // The Space Stone case slides to Loki during the failed 2012 attempt.
    lokiEscapes: {from: '01:21:00.35', to: '01:21:05.55', broll: true},
    // Natasha and Clint arrive on the purple cliffs of Vormir.
    vormirArrival: {from: '01:48:27.40', to: '01:48:32.60', broll: true},
    // Red Skull faces Natasha and Clint while explaining the Soul Stone's price.
    redSkullPrice: {from: '01:50:17.40', to: '01:50:22.60', broll: true},
    // Natasha and Clint quietly face the Vormir choice; a calm shot replaces the requested race toward the cliff.
    vormirRace: {from: '01:51:42.40', to: '01:51:47.60', broll: true},
    // Clint tries to take the sacrifice from Natasha and tells her to address his family herself.
    vormirFamily: {from: '01:52:23.22', to: '01:52:24.71', line: `Tell my family I love 'em.`},
    // Clint materializes alone on the platform holding the Soul Stone.
    clintReturns: {from: '01:55:01.75', to: '01:55:06.95', broll: true},
    // Banner braces beneath the completed gauntlet and restores the vanished.
    hulkGauntlet: {from: '02:01:07.40', to: '02:01:12.60', broll: true},
    // Thanos's warship bombardment tears the Avengers compound apart.
    compoundDestroyed: {from: '02:02:54.10', to: '02:02:59.30', broll: true},
    // Clint answers Laura's restored phone call amid the compound debris.
    clintPhone: {from: '02:02:28.62', to: '02:02:32.80', line: 'Honey. / Honey.'},
    // Steve wields Mjolnir and drives lightning into Thanos.
    capMjolnirFight: {from: '02:12:02.40', to: '02:12:07.60', broll: true},
    // The restored armies fill the battlefield through the portals.
    portalsArmies: {from: '02:17:19.95', to: '02:17:25.15', broll: true},
    // Sam Wilson's voice reaches Steve just before the portals open.
    samOnYourLeft: {from: '02:16:23.64', to: '02:16:25.62', line: 'On your left.'},
    // Tony pulls the Stones into his own gauntlet before confronting Thanos.
    tonyStonesSnap: {from: '02:30:09.40', to: '02:30:14.60', broll: true},
    // Tony gives the final identification before snapping his fingers.
    tonyIronMan: {from: '02:30:30.04', to: '02:30:32.57', line: 'Iron Man.'},
    // The gathered heroes stand quietly beside the lake at Tony's funeral.
    funeralLake: {from: '02:37:42.40', to: '02:37:47.60', broll: true},
    // Tony's arc-reactor wreath floats across the lake in a calm shot.
    reactorWreath: {from: '02:37:17.40', to: '02:37:22.60', broll: true},
    // Elderly Steve invites Sam to take the shield.
    oldSteveShield: {from: '02:46:49.33', to: '02:46:51.35', line: 'Try it on.'},
    // Steve and Peggy finally share their dance in the quiet closing scene.
    stevePeggyDance: {from: '02:48:41.75', to: '02:48:46.95', broll: true},
    // Sam holds the shield while Bucky watches from beside the lake.
    samShield: {from: '02:47:14.40', to: '02:47:19.60', broll: true},
    // Natasha's place is empty as the returned team absorbs what happened on Vormir.
    natashaEmptyChair: {from: '01:55:47.40', to: '01:55:52.60', broll: true},
    // Clint stands quietly with the Avengers by the lake as they mourn Natasha.
    natashaLakeMourning: {from: '01:56:36.85', to: '01:56:42.05', broll: true},
    // Thor sits withdrawn and alone in his dark New Asgard home.
    thorAlone: {from: '00:51:27.40', to: '00:51:32.60', broll: true},
    // Thor summons Mjolnir and realizes he remains worthy.
    thorWorthy: {from: '01:32:07.40', to: '01:32:12.60', broll: true},
    // Thor speaks quietly with Frigga in an Asgard chamber.
    thorFrigga: {from: '01:30:22.40', to: '01:30:27.60', broll: true},
    // Thor advances in the final battle while retaining his changed body.
    thorBattleBody: {from: '02:18:42.40', to: '02:18:47.60', broll: true},
    // Frigga tells Thor that everyone fails at who they are supposed to be.
    friggaFailure: {from: '01:30:44.68', to: '01:30:48.83', line: `Everyone fails at who they're supposed to be, Thor.`},
    // The female heroes assemble around Captain Marvel on the battlefield.
    femaleHeroes: {from: '02:27:09.40', to: '02:27:14.60', broll: true},
    // The 2012 elevator fills with familiar Avengers-era faces; this substitutes for external advertising footage.
    marketingSubstitute: {from: '01:16:06.45', to: '01:16:11.65', broll: true},
    // Funeral attendees move in a long line through the woods; this substitutes for opening-weekend queues.
    fanQueueSubstitute: {from: '02:38:07.40', to: '02:38:12.60', broll: true},
    // Natasha's holographic call wall supplies an in-film screen montage in place of a trailer view counter.
    trailerViewsSubstitute: {from: '00:27:27.40', to: '00:27:32.60', broll: true},
    // Scott walks past the vanished memorial; this substitutes for ticketing and sold-out signage.
    ticketingSubstitute: {from: '00:24:07.40', to: '00:24:12.60', broll: true},
    // The assembled armies fill a wide battlefield frame; this substitutes for a packed multiplex exterior.
    multiplexSubstitute: {from: '02:17:32.40', to: '02:17:37.60', broll: true},
    // Natasha's global holographic network substitutes for an external box-office world map.
    worldMapSubstitute: {from: '00:27:07.40', to: '00:27:12.60', broll: true},
    // Tony arrives at the Avengers facility with the solved plan; this substitutes for a two-billion graphic.
    twoBillionSubstitute: {from: '00:45:46.90', to: '00:45:52.10', broll: true},
    // Civilians and the team move through 2012 New York; this substitutes for Indian theatre crowds.
    indiaCrowdsSubstitute: {from: '01:08:02.40', to: '01:08:07.60', broll: true},
    // Diner patrons gather around Smart Hulk; this substitutes for an Indian multiplex ticket counter.
    indiaTicketCounterSubstitute: {from: '00:37:17.45', to: '00:37:22.65', broll: true},
    // The restored heroes surge forward after Steve's command.
    finalBattleCharge: {from: '02:18:33.40', to: '02:18:38.60', broll: true},
    // Elderly Steve sits peacefully by the lake in the coda.
    quietCoda: {from: '02:46:17.40', to: '02:46:22.60', broll: true},
    // The portal panorama supplies a triumphant in-film substitute for review-page graphics.
    rtSubstitute: {from: '02:18:09.40', to: '02:18:14.60', broll: true},
    // Captain Marvel tears through Thanos's warship in an effects showcase.
    vfxNominationSubstitute: {from: '02:28:42.40', to: '02:28:47.60', broll: true},
    // Tony drifts in the Benatar in a character-focused first-hour shot; no review headlines appear in the film.
    reviewsSubstitute: {from: '00:06:37.40', to: '00:06:42.60', broll: true},
    // Scott and Cassie reunite in a quiet first-hour character moment.
    characterVsBattle: {from: '00:25:37.40', to: '00:25:42.60', broll: true},
    // The Nano Gauntlet changes hands in the battle, substituting for the Endgame-Avatar record exchange.
    avatarRecordSubstitute: {from: '02:29:11.70', to: '02:29:16.90', broll: true},
    // Steve steps onto the time platform for his final mission; the source has no Encore branding.
    encoreBrandSubstitute: {from: '02:44:22.40', to: '02:44:27.60', broll: true},
    // Smart Hulk greets diners; this is the closest source shot to new Encore material featuring Banner.
    encoreBannerSubstitute: {from: '00:37:47.70', to: '00:37:52.90', broll: true},
    // Thanos surveys the devastated future compound; this substitutes for a Doomsday teaser transition.
    doomsdayTransitionSubstitute: {from: '02:05:02.40', to: '02:05:07.60', broll: true},
    // Banner prepares the time platform beside Steve; no Encore mid-credits material exists in this source.
    encoreMidCreditsBannerSubstitute: {from: '02:44:09.40', to: '02:44:14.60', broll: true},
    // Tony fights in his nanotech armor; this substitutes for Downey's Doctor Doom reveal.
    downeyDoomSubstitute: {from: '02:21:22.40', to: '02:21:27.60', broll: true},
    // Steve stands alone with his broken shield before the portals; this substitutes for Doomsday promotional footage.
    evansPromoSubstitute: {from: '02:16:03.15', to: '02:16:08.35', broll: true},
    // Peter Parker emerges through a portal; this substitutes for the Far From Home trailer attachment.
    farFromHomeTrailerSubstitute: {from: '02:17:02.40', to: '02:17:07.60', broll: true},
    // Peter Parker walks through his school hallway in Endgame's own coda.
    peterSchool: {from: '02:35:07.40', to: '02:35:12.60', broll: true},
  },
  beats: [
    // IMAGE-SLOT: Box Office Mojo all-releases total beside the 2026 Encore poster.
    {chapter: 'Cold open', say: "Avengers: Endgame is the highest-grossing film of all time again. It first passed Avatar in twenty nineteen. Avatar took the record back after a twenty twenty-one re-release. Then Endgame: Encore arrived in twenty twenty-six with two new minutes and a bridge to Avengers: Doomsday. Box Office Mojo now lists two point nine four two billion dollars across all releases.", shots: [{"broll":"encoreMarqueeSubstitute"},{"broll":"recordTradeSubstitute","at":"passed"},{"card":"numbers","items":[{"value":"#1 AGAIN","label":"worldwide, unadjusted"}],"at":"re-release"},{"card":"steps","title":"The record","items":[{"year":"2019","text":"Endgame takes it"},{"year":"2021","text":"Avatar retakes it"},{"year":"2026","text":"Encore takes it back"}],"at":"twenty-six"},{"mascot":{"pose":"point","expression":"shock","bubble":"Again"},"at":"Box"},{"card":"numbers","items":[{"value":"$2.942B","label":"Box Office Mojo"}],"at":"nine"}]},

    {clip: 'capAssemble'},
    {say: "That record is the latest chapter in a film built around endings. My verdict: nine point five out of ten. For me, it's the perfect ending to the story of the Infinity Saga. It's a nostalgic trip, and it is truly the experience to have.", shots: [{"broll":"finalBattleCharge"},{"broll":"portalsWide","at":"verdict"},{"broll":"quietCoda","at":"perfect"},{"card":"score","score":"9.5","reasons":["Perfect ending","Nostalgic trip","The experience"],"at":"truly"}]},

    {say: "This is Avengers: Endgame, released in twenty nineteen. It is the twenty-second film in the Marvel Cinematic Universe. Anthony and Joe Russo directed it. Christopher Markus and Stephen McFeely wrote it. The plan is to start with the five-year wound, enter the writers' room, follow the time heist, hear both sides of the fan debates, and finish where Encore points toward Doomsday.", shots: [{"broll":"originalAvengersBriefing"},{"broll":"fiveYearsTransitionSubstitute","at":"film"},{"card":"title","at":"Christopher"},{"card":"numbers","items":[{"value":"22","label":"MCU film"}],"at":"The"},{"card":"steps","title":"The route","items":[{"year":"Loss","text":"Five years later"},{"year":"Writing","text":"Build the ending"},{"year":"Debates","text":"Report both sides"},{"year":"Encore","text":"Road to Doom"}],"at":"room"},{"mascot":{"pose":"point","expression":"neutral","bubble":"To Doomsday"},"at":"finish"}]},

    // IMAGE-SLOT: A clean five-year timeline from the Snap to Scott Lang's return.
    {chapter: 'Five years later', say: "Endgame's cold open shows Clint Barton's family disappear at the Snap. The main story picks up twenty-three days later, when Carol Danvers brings Tony Stark and Nebula back from deep space. The surviving Avengers find Thanos and learn that he destroyed the Infinity Stones. Executive producer Trinh Tran had suggested killing Thanos in the first act. Thor kills him, and the story then cuts forward five years.", shots: [{"broll":"bartonPicnic"},{"broll":"abandonedCitiField","at":"main"},{"card":"steps","title":"After Snap","items":[{"year":"The Snap","text":"Bartons disappear"},{"year":"Day 23","text":"Tony returns"},{"year":"Thanos","text":"Stones destroyed"},{"year":"+5 years","text":"The loss remains"}],"at":"Nebula"},{"mascot":{"pose":"present","expression":"shock","bubble":"First act"},"at":"that"},{"card":"numbers","items":[{"value":"5 YEARS","label":"the jump"}],"at":"producer"},{"mascot":{"pose":"think","expression":"sad","bubble":"Still gone"},"at":"him"}]},

    {clip: 'supportMoveOn'},
    {say: "Five years after the Snap, Natasha Romanoff keeps teams connected from Avengers headquarters. Tony has married Pepper, and they have a daughter, Morgan. Thor has withdrawn in New Asgard after the failure to stop Thanos. The surviving Avengers have built different lives around the same loss.", shots: [{"broll":"supportCircle"},{"broll":"natashaCoordinates","at":"headquarters"},{"mascot":{"pose":"present","expression":"sad","bubble":"Five years"},"at":"Thor"},{"card":"list","title":"The survivors","items":["Natasha coordinates","Tony has a family","Thor withdraws"],"at":"to"},{"card":"steps","title":"Daily life","items":[{"year":"Natasha","text":"Avengers network"},{"year":"Tony","text":"Pepper and Morgan"},{"year":"Thor","text":"New Asgard"}],"at":"built"}]},

    {say: "Scott Lang breaks that routine when he escapes from the Quantum Realm. For Scott, only five hours have passed. For everyone else, five years have passed. He reaches the compound with a possibility: the Quantum Realm may allow them to visit earlier points in time and collect the Stones before Thanos destroys them.", shots: [{"broll":"scottStorage"},{"broll":"scottMemorial","at":"only"},{"card":"numbers","items":[{"value":"5 HOURS","label":"for Scott"},{"value":"5 YEARS","label":"for everyone else"}],"at":"He"},{"mascot":{"pose":"present","expression":"shock","bubble":"Five years"},"at":"Quantum"},{"card":"steps","title":"The idea","items":[{"year":"Quantum","text":"Scott returns"},{"year":"Past","text":"Find the Stones"},{"year":"Present","text":"Undo the Snap"}],"at":"earlier"},{"mascot":{"pose":"point","expression":"neutral","bubble":"Before Thanos"},"at":"before"}]},

    {clip: 'quantumProposal'},
    {say: "Steve and Natasha ask a reluctant Tony to help retrieve the Stones from the past. Tony later joins Rocket and Banner in building the time machine. Their goal is to collect the Stones before Thanos destroys them and use them to reverse his actions in the present.", shots: [{"broll":"tonyHomePitch"},{"mascot":{"pose":"shrug","expression":"neutral","bubble":"Tony says no"},"at":"past"},{"card":"list","title":"The builders","items":["Tony","Rocket","Banner"],"at":"the"},{"card":"steps","title":"The goal","items":[{"year":"Past","text":"Collect the Stones"},{"year":"Present","text":"Reverse the Snap"}],"at":"Stones"},{"mascot":{"pose":"think","expression":"neutral","bubble":"Past to present"},"at":"to"}]},

    {say: "Stark, Rocket, and Banner build the machine. The team maps the Stones across New York in twenty twelve, Asgard in twenty thirteen, and Morag and Vormir in twenty fourteen. Banner, Lang, Rogers, and Stark take the New York route. Rocket and Thor take Asgard. Barton, Romanoff, Nebula, and Rhodes split across the two twenty fourteen destinations.", shots: [{"broll":"scottTimeTest"},{"broll":"stonesMap","at":"New"},{"card":"steps","title":"Time heist","items":[{"year":"2012","text":"New York"},{"year":"2013","text":"Asgard"},{"year":"2014","text":"Morag and Vormir"}],"at":"fourteen"},{"mascot":{"pose":"point","expression":"neutral","bubble":"Three years"},"at":"take"},{"card":"list","title":"The teams","items":["New York","Asgard","Morag","Vormir"],"at":"Asgard"},{"mascot":{"pose":"think","expression":"neutral","bubble":"Four routes"},"at":"across"}]},

    {clip: 'whateverItTakes'},
    {say: "The plot revisits moments, actors, and settings from earlier films. Banner meets the Ancient One in twenty twelve. On Asgard in twenty thirteen, Rocket extracts the Reality Stone from Jane Foster while Thor speaks with Frigga and retrieves Mjolnir. In twenty fourteen, Nebula and Rhodes steal the Power Stone on Morag. Nebula's cybernetic implants then connect her to her earlier self, allowing that year's Thanos to discover the Avengers' plan.", shots: [{"broll":"newYorkCardSubstitute"},{"broll":"timeSuitDeparture","at":"Banner"},{"card":"list","title":"Past meets present","items":["Banner meets the Ancient One","Thor meets Frigga","Nebula links to Nebula"],"at":"extracts"},{"mascot":{"pose":"present","expression":"shock","bubble":"Past returns"},"at":"In"},{"card":"steps","title":"Collisions","items":[{"year":"2012","text":"Banner and Ancient One"},{"year":"2013","text":"Thor and Frigga"},{"year":"2014","text":"Thanos learns"}],"at":"Stone"},{"mascot":{"pose":"point","expression":"neutral","bubble":"Plan exposed"},"at":"allowing"}]},

    // IMAGE-SLOT: Markus and McFeely beside a simple Infinity War and Endgame production timeline.
    {chapter: 'Writing the ending', say: "Marvel announced a two-part Infinity War plan in October twenty fourteen. Anthony and Joe Russo were hired in April twenty fifteen. Markus and McFeely signed on the next month. Kevin Feige said the films were two distinct projects with shared elements, not one story cut in half. The Russos renamed the films in May twenty sixteen, and Marvel left the second film untitled that July.", shots: [{"broll":"writersPressSubstitute"},{"broll":"russosSetSubstitute","at":"and"},{"broll":"pairedProductionSubstitute","at":"on"},{"card":"steps","title":"The plan","items":[{"year":"Oct 2014","text":"Two parts announced"},{"year":"Apr 2015","text":"Russos hired"},{"year":"May 2015","text":"Writers sign"},{"year":"2016","text":"Part 2 title dropped"}],"at":"elements"},{"mascot":{"pose":"present","expression":"neutral","bubble":"Two films"},"at":"Russos"},{"card":"list","title":"Feige said","items":["Distinct projects","Shared elements","Not one film split"],"at":"and"}]},

    {say: "Principal photography on Endgame began in August twenty seventeen at Pinewood Atlanta Studios. It was shot back-to-back with Infinity War and wrapped in January twenty eighteen. Additional filming followed in June, with reshoots in September and October and again in January twenty nineteen. The two films used ARRI Alexa IMAX two-dimensional cameras. Kevin Feige said the back-to-back schedule let the production focus on one film and then the other.", shots: [{"broll":"pinewoodStageSubstitute"},{"broll":"imaxCameraSubstitute","at":"Studios"},{"card":"steps","title":"The shoot","items":[{"year":"Aug 2017","text":"Endgame begins"},{"year":"Jan 2018","text":"Main shoot wraps"},{"year":"Later","text":"More filming"}],"at":"eighteen"},{"mascot":{"pose":"point","expression":"neutral","bubble":"Back to back"},"at":"again"},{"card":"list","title":"Shared scale","items":["Large ensemble","Back-to-back shoot","IMAX cameras"],"at":"ARRI"},{"mascot":{"pose":"present","expression":"neutral","bubble":"One then one"},"at":"let"}]},

    {say: "The production limited who could see the complete plan. According to the Russos, Robert Downey Junior was the only actor who received the entire screenplay. The official Endgame title was not revealed until the first trailer in December twenty eighteen. Kevin Feige and the Russos said the title had been withheld to avoid giving away plot details.", shots: [{"broll":"downeyRehearsalSubstitute"},{"broll":"spoilerPressSubstitute","at":"Junior"},{"mascot":{"pose":"think","expression":"neutral","bubble":"One full script"},"at":"title"},{"card":"numbers","items":[{"value":"1","label":"actor with full screenplay"}],"at":"in"},{"card":"steps","title":"Kept secret","items":[{"year":"Script","text":"Limited access"},{"year":"Title","text":"Held until trailer"},{"year":"Reason","text":"Avoid plot details"}],"at":"the"},{"mascot":{"pose":"facepalm","expression":"neutral","bubble":"No spoilers"},"at":"avoid"}]},

    {say: "The film contains two hundred de-aging and aging shots. Robert Downey Junior, Chris Evans, Mark Ruffalo, Chris Hemsworth, Scarlett Johansson, and Jeremy Renner were de-aged for the recreated twenty twelve scenes. Michael Douglas, John Slattery, and Stan Lee were de-aged for nineteen seventy. Lola V F X aged Evans for the final scene with makeup and a stand-in.", shots: [{"card":"numbers","items":[{"value":"200","label":"aging and de-aging shots"}]},{"card":"list","title":"2012 faces","items":["Downey","Evans","Ruffalo","Hemsworth","Johansson","Renner"],"at":"Mark"},{"card":"list","title":"1970 faces","items":["Michael Douglas","John Slattery","Stan Lee"],"at":"twelve"},{"mascot":{"pose":"present","expression":"neutral","bubble":"Old Steve"},"at":"V"}]},

    {say: "The film first gives Stark the retirement life the writers described: he and Pepper are married, and they have a child. Tony returns to the Avengers' mission and uses the Stones against Thanos and his army.", shots: [{"broll":"tonyFamily"},{"broll":"tonySteveReconcile","at":"are"},{"card":"steps","title":"Tony arc","items":[{"year":"Home","text":"Pepper and Morgan"},{"year":"Mission","text":"Returns to help"},{"year":"Finale","text":"Uses the Stones"}],"at":"Stones"}]},

    {say: "McFeely knew Steve would finally get the dance he had promised Peggy Carter. McFeely first planned to end Steve's arc by killing him. He then chose to have Steve give his shield to Sam. The finale will show that final version in full.", shots: [{"card":"steps","title":"Steve plan","items":[{"year":"Promise","text":"Dance with Peggy"},{"year":"First plan","text":"End Steve's arc"},{"year":"Final plan","text":"Shield to Sam"}]},{"mascot":{"pose":"present","expression":"happy","bubble":"The dance"},"at":"McFeely"},{"card":"list","title":"McFeely changed course","items":["First: Steve dies","Then: Sam gets the shield"],"at":"him"},{"mascot":{"pose":"think","expression":"neutral","bubble":"Finale ahead"},"at":"finale"}]},

    {say: "If this road through Endgame is useful, subscribe and tap the bell. Still ahead are the rules of the time heist, the writer-versus-director disagreement, the choice on Vormir, the final battle, the fan debates, the record run, and Encore's bridge to Doomsday.", shots: [{"broll":"tonyGps"},{"broll":"teamBriefing","at":"rules"},{"card":"subscribe","at":"Vormir"},{"card":"steps","title":"Still ahead","items":[{"year":"Rules","text":"Writer versus director"},{"year":"Vormir","text":"Natasha and Clint"},{"year":"Records","text":"Encore and Doomsday"}],"at":"run"}]},

    // IMAGE-SLOT: A split diagram showing the film's branch rule and the disputed Steve outcome.
    {chapter: 'The time heist', say: "The film states one rule through Bruce Banner: changing the past does not rewrite the present. It creates alternate realities. The Ancient One gives Banner the Time Stone after he promises to return the Stones to their proper points. That rule explains why the Avengers can revisit earlier events without erasing the present they left.", shots: [{"broll":"quantumTunnelActivation"},{"broll":"bannerDinerRulesSubstitute","at":"rewrite"},{"card":"steps","title":"Film rule","items":[{"year":"Change","text":"Past event"},{"year":"Branch","text":"New reality"},{"year":"Return","text":"Replace the Stones"}],"at":"Stone"},{"mascot":{"pose":"point","expression":"neutral","bubble":"Past branches"},"at":"their"},{"card":"list","title":"Ancient One","items":["Time Stone given","Stones promised back","Present remains"],"at":"why"},{"mascot":{"pose":"think","expression":"neutral","bubble":"Present remains"},"at":"without"}]},

    {clip: 'bannerPastFuture'},
    {say: "In a Q and A on Tencent Q Q, Joe Russo said, quote, the time travel in this movie created an alternate reality, end quote. In a Fandango interview, Christopher Markus said, quote, so Steve going back and just being there would not create a new timeline. So I reject the Steve is in an alternate reality theory, end quote. ComicBook dot com presented those two answers as opposing views.", shots: [{"broll":"ancientOneTimeline"},{"broll":"timelineComparisonSubstitute","at":"time"},{"broll":"oldSteveLake","at":"interview"},{"card":"chapter","text":"Writer versus director","kicker":"Time travel","at":"there"},{"mascot":{"pose":"present","expression":"neutral","bubble":"Joe Russo"},"at":"I"},{"card":"list","title":"Russo view","items":["Time travel creates an alternate reality"],"at":"theory"},{"card":"list","title":"Markus view","items":["No new timeline","Alternate-reality theory rejected"],"at":"those"}]},

    {say: "The first Space Stone attempt fails when Loki escapes with the Space Stone. Tony and Steve travel to nineteen seventy. Tony takes an earlier version of the Stone and meets Howard. Steve takes Pym Particles from Hank Pym and sees Peggy. The detour secures the Stone and the particles they need to return to the present.", shots: [{"broll":"newYorkAftermath"},{"broll":"lokiEscapes","at":"Steve"},{"card":"steps","title":"Space Stone","items":[{"year":"2012","text":"Loki escapes"},{"year":"1970","text":"Tony finds Howard"},{"year":"1970","text":"Steve sees Peggy"},{"year":"Return","text":"Stone secured"}],"at":"Howard"},{"mascot":{"pose":"present","expression":"shock","bubble":"Plan fails"},"at":"sees"},{"card":"list","title":"The detour","items":["One Stone","Pym Particles","Two past encounters"],"at":"and"}]},

    {chapter: 'Saying goodbye', say: "On Vormir, Natasha Romanoff and Clint Barton learn that the Soul Stone requires the sacrifice of someone they love. Natasha sacrifices herself so Clint can take the Soul Stone. Clint returns with it.", shots: [{"broll":"vormirArrival"},{"broll":"redSkullPrice","at":"that"},{"broll":"vormirRace","at":"Natasha"},{"card":"steps","title":"Vormir","items":[{"year":"Price","text":"A loved one"},{"year":"Natasha","text":"Makes the sacrifice"},{"year":"Clint","text":"Returns with Stone"}],"at":"returns"}]},

    {clip: 'vormirFamily'},
    {say: "Joe Russo said Natasha's decision belonged to a larger theme of sacrifice and protection. McFeely said her journey ended when she could get the Avengers back. His explanation connects Vormir to the family she found after a life shaped by abuse and mind control. Those are the filmmakers' reasons for choosing Natasha at this point in the story.", shots: [{"mascot":{"pose":"present","expression":"neutral","bubble":"Their reason"}},{"card":"list","title":"Joe Russo","items":["Sacrifice","Protection","Bring people back"],"at":"larger"},{"broll":"clintReturns","at":"when"},{"card":"list","title":"McFeely","items":["Her Avengers family","A completed journey","The chance to restore them"],"at":"after"},{"mascot":{"pose":"think","expression":"sad","bubble":"Their account"},"at":"reasons"}]},

    {clip: 'clintPhone'},
    {say: "Banner uses the completed gauntlet to restore the vanished. But Nebula from twenty fourteen, impersonating her future self, has opened the time platform for Thanos and his warship. Thanos destroys the compound. Steve, Tony, and Thor fight him before the restored heroes arrive through portals and join the battle.", shots: [{"broll":"hulkGauntlet"},{"broll":"compoundDestroyed","at":"fourteen"},{"card":"steps","title":"The return","items":[{"year":"Banner","text":"Restores the vanished"},{"year":"Nebula","text":"Impersonates future self"},{"year":"Thanos","text":"Warship arrives"},{"year":"Portals","text":"Heroes return"}],"at":"his"},{"mascot":{"pose":"present","expression":"shock","bubble":"Thanos follows"},"at":"compound"},{"card":"list","title":"Final battle","items":["Steve","Tony","Thor","Everyone returns"],"at":"fight"},{"mascot":{"pose":"point","expression":"neutral","bubble":"Heroes return"},"at":"portals"}]},

    {clip: 'samOnYourLeft'},
    {say: "The final battle returns objects and characters from earlier films. Steve wields Mjolnir. Stephen Strange arrives with other sorcerers, the restored Avengers, the Guardians, the Ravagers, and the armies of Wakanda and Asgard. Carol Danvers also arrives and destroys Thanos's warship before the fight returns to the Stones.", shots: [{"broll":"capMjolnirFight"},{"broll":"portalsArmies","at":"Mjolnir"},{"card":"list","title":"The return","items":["Mjolnir","Sorcerers","Restored heroes","Allied armies"],"at":"Guardians"},{"mascot":{"pose":"present","expression":"shock","bubble":"Mjolnir"},"at":"of"},{"card":"steps","title":"Assemble","items":[{"year":"Strange","text":"Sorcerers arrive"},{"year":"Allies","text":"Armies return"},{"year":"Carol","text":"Warship destroyed"}],"at":"also"},{"mascot":{"pose":"point","expression":"happy","bubble":"All return"},"at":"before"}]},

    {clip: 'tonyIronMan'},
    {say: "Tony takes the Stones from Thanos and uses them to erase Thanos and his army. The act kills him. Markus and McFeely described the death as the end of the chapter Tony began and a move to selflessness. Joe Russo said Tony could never accept failing to protect the universe.", shots: [{"broll":"tonyStonesSnap"},{"card":"steps","title":"Tony finale","items":[{"year":"Stones","text":"Taken from Thanos"},{"year":"Snap","text":"Army erased"},{"year":"Cost","text":"Tony dies"}],"at":"act"},{"mascot":{"pose":"think","expression":"sad","bubble":"The final cost"},"at":"death"},{"card":"list","title":"Filmmakers said","items":["Chapter completed","Move to selflessness","Protect the universe"],"at":"move"},{"mascot":{"pose":"present","expression":"sad","bubble":"Protect all"},"at":"accept"}]},

    {say: "Tony receives an on-screen funeral. Afterward, Thor names Valkyrie the leader of New Asgard and joins the Guardians.", shots: [{"broll":"funeralLake"},{"broll":"reactorWreath","at":"Thor"},{"card":"list","title":"After the battle","items":["Tony remembered","Valkyrie leads","Thor joins the Guardians"],"at":"joins"}]},

    {clip: 'oldSteveShield'},
    {say: "Steve returns the Stones and Mjolnir to their proper timelines, then remains in the past to live with Peggy Carter. In the present, an elderly Steve passes his shield to Sam Wilson. The film also gives Steve the dance with Peggy that McFeely said he had promised her in Captain America: The First Avenger.", shots: [{"broll":"stevePeggyDance"},{"broll":"samShield","at":"live"},{"card":"steps","title":"Steve finale","items":[{"year":"Return","text":"Stones replaced"},{"year":"Past","text":"Life with Peggy"},{"year":"Shield","text":"Sam receives it"},{"year":"Dance","text":"Peggy and Steve"}],"at":"to"},{"mascot":{"pose":"present","expression":"shock","bubble":"Old Steve"},"at":"dance"},{"card":"list","title":"The promise","items":["Return the Stones","Pass the shield","Take the dance"],"at":"her"}]},

    // IMAGE-SLOT: Side-by-side editorial stills of Tony's funeral and the Avengers mourning Natasha.
    {chapter: 'Fans argued', say: "The farewells did not land equally for every viewer. Christopher Markus told the New York Times, quote, Tony gets a funeral. Natasha doesn't, end quote. He argued that Tony was a massive public figure while Natasha had been a cipher, and that a funeral was not necessarily honest to her character. In a Tencent Q Q question and answer, Joe Russo offered a shorter answer: maybe her funeral happened off screen.", shots: [{"broll":"natashaEmptyChair"},{"broll":"natashaLakeMourning","at":"York"},{"card":"list","title":"Markus said","items":["Tony gets a funeral","Natasha does not","Different public lives"],"at":"end"},{"mascot":{"pose":"think","expression":"sad","bubble":"Missing funeral"},"at":"cipher"},{"card":"list","title":"Joe Russo","items":["Maybe it happened off screen"],"at":"character"},{"mascot":{"pose":"shrug","expression":"neutral","bubble":"Two answers"},"at":"shorter"}]},

    {say: "Thor's transformation produced another argument. Mathew Rodriguez wrote in Out that the film played anti-fatness for laughs and treated Thor's body and post-traumatic stress as a joke. Ethan Anderton wrote in SlashFilm that the insults matched how these heroes speak to one another, were not mean-spirited, and did not stop Thor from being worthy of Mjolnir.", shots: [{"broll":"thorAlone"},{"broll":"thorWorthy","at":"that"},{"card":"chapter","text":"Thor debate","kicker":"Two readings","at":"stress"},{"card":"list","title":"Out","items":["Body used for laughs","Trauma becomes a joke"],"at":"wrote"},{"card":"list","title":"SlashFilm","items":["Team insults are normal","Not mean-spirited","Still worthy"],"at":"speak"},{"mascot":{"pose":"shrug","expression":"neutral","bubble":"Both reported"},"at":"Thor"}]},

    {clip: 'friggaFailure'},
    {say: "The production described a different intention. Anthony Russo said Thor's physical condition was not a gag, but a manifestation of his depression and pain. Hemsworth called himself Lebowski Thor on set. The script originally returned him to his old physique in the middle of the film, but Hemsworth wanted to retain the new physique for the rest of the film.", shots: [{"broll":"thorFrigga"},{"broll":"thorBattleBody","at":"condition"},{"card":"list","title":"Production view","items":["Not intended as a gag","Depression and pain","Physique retained"],"at":"Hemsworth"},{"mascot":{"pose":"think","expression":"neutral","bubble":"Their intent"},"at":"The"},{"card":"steps","title":"Thor design","items":[{"year":"Script","text":"Old body returns mid-film"},{"year":"Hemsworth","text":"Asked to retain it"},{"year":"Rest","text":"New body remains"}],"at":"physique"},{"mascot":{"pose":"thumbsUp","expression":"neutral","bubble":"Still worthy"},"at":"retain"}]},

    // Owner approved 25 Nov 2026
    {say: "For the female-heroes group shot, IndieWire quoted producer Trinh Tran saying test screenings raised the question, quote, does it come off as pandering, end quote. CBR quoted Markus saying one test-screening comment was, quote, it's pandering. Don't you dare cut it, end quote. Some saw a hint of what comes next: TheWrap's Beatrice Verhoeven wrote that the moment might foreshadow the cinematic rise of the A-Force, the all-female team from the comics, and called it only a theory.", shots: [{"broll":"femaleHeroes"},{"card":"list","title":"The group shot","items":["Tran: concern in testing","Test viewer: do not cut it","TheWrap: A-Force theory"],"at":"test"},{"mascot":{"pose":"shrug","expression":"neutral","bubble":"Two reactions"},"at":"it's"},{"card":"chapter","text":"A-Force?","kicker":"Only a theory","at":"might"}]},

    // IMAGE-SLOT: Marketing-spend figure beside the first-trailer view count.
    {chapter: 'The biggest opening ever', say: "Long before the opening weekend, Marvel built its largest film campaign. The Endgame marketing campaign cost more than two hundred million dollars, the most for a Marvel Studios film. The first trailer drew two hundred eighty-nine million views in its first twenty-four hours, making it the most-viewed trailer in its first day, ahead of Infinity War's two hundred thirty million.", shots: [{"broll":"marketingSubstitute"},{"broll":"fanQueueSubstitute","at":"Endgame"},{"broll":"trailerViewsSubstitute","at":"Studios"},{"card":"numbers","items":[{"value":"$200M+","label":"marketing campaign"}],"at":"twenty-four"},{"card":"numbers","items":[{"value":"289M","label":"trailer views in 24 hours"}],"at":"day"}]},

    {say: "The film played in four thousand six hundred sixty-two domestic theaters, then the widest release ever, beating Despicable Me Three's four thousand five hundred twenty-nine. It earned three hundred fifty-seven point one million dollars in its domestic opening weekend, almost one hundred million above Infinity War. Its weekend also beat the old record for the biggest weekend of all films combined, three hundred fourteen million dollars.", shots: [{"broll":"ticketingSubstitute"},{"broll":"multiplexSubstitute","at":"release"},{"card":"numbers","items":[{"value":"4,662","label":"domestic theaters"}],"at":"It"},{"mascot":{"pose":"point","expression":"neutral","bubble":"Widest release"},"at":"weekend"},{"card":"numbers","items":[{"value":"$357.1M","label":"domestic opening"}],"at":"Infinity"},{"card":"numbers","items":[{"value":"$314M","label":"old all-films weekend record"}],"at":"of"}]},

    {say: "Worldwide, Endgame opened to one point two billion dollars. It became the fastest film to reach one billion in five days and one point five billion in eight. It reached two billion in eleven days. Avatar had taken forty-seven days to reach that mark. Endgame passed the entire Infinity War theatrical run on its eleventh day.", shots: [{"broll":"worldMapSubstitute"},{"broll":"twoBillionSubstitute","at":"fastest"},{"card":"numbers","items":[{"value":"$1.2B","label":"worldwide opening"}],"at":"eight"},{"card":"steps","title":"Record pace","items":[{"year":"5 days","text":"One billion"},{"year":"8 days","text":"One point five"},{"year":"11 days","text":"Two billion"}],"at":"Avatar"},{"mascot":{"pose":"present","expression":"shock","bubble":"Eleven days"},"at":"mark"},{"card":"numbers","items":[{"value":"47 DAYS","label":"Avatar to two billion"}],"at":"War"}]},

    // IMAGE-SLOT: The Week PTI headline with nett clearly labelled.
    {say: "India set its own opening record. A Press Trust of India report carried by The Week said Endgame earned one hundred fifty-seven point two crore rupees in three days, a nett figure per trade analyst Taran Adarsh. The report called it the highest opening weekend for a Hollywood film in India. It put Infinity War's previous record at about ninety-four crore rupees. BookMyShow also reported more than two point five million advance tickets sold, a Hollywood-film record in India.", shots: [{"broll":"indiaCrowdsSubstitute"},{"broll":"indiaTicketCounterSubstitute","at":"said"},{"card":"numbers","items":[{"value":"₹157.2 CR","label":"three-day nett, Taran Adarsh"}],"at":"a"},{"mascot":{"pose":"present","expression":"neutral","bubble":"PTI report"},"at":"weekend"},{"card":"list","title":"India record","items":["Three days","Nett figure","Hollywood-film record"],"at":"War's"},{"card":"numbers","items":[{"value":"~₹94 CR","label":"previous record"}],"at":"than"}]},

    {say: "Box Office Mojo lists a three hundred fifty-six million dollar budget, a two point seven nine nine billion original release, a one hundred forty-three point three million re-release, and two point nine four two billion dollars across all releases.", shots: [{"card":"numbers","items":[{"value":"$356M","label":"listed budget"}]},{"card":"numbers","items":[{"value":"$2.799B","label":"original release"}],"at":"budget"},{"card":"numbers","items":[{"value":"$143.3M","label":"2026 re-release"}],"at":"one"},{"card":"numbers","items":[{"value":"$2.942B","label":"all releases"}],"at":"nine"}]},

    {chapter: 'My take', say: "My verdict: nine point five out of ten. For me, it's the perfect ending to the story of the Infinity Saga. It's a nostalgic trip, and it is truly the experience to have.", shots: [{broll: 'finalBattleCharge'}, {broll: 'quietCoda', at: 'nine'}, {card: 'score', score: '9.5', at: 'point', reasons: ['Perfect ending', 'Nostalgic trip', 'The experience']}, {mascot: {pose: 'thumbsUp', expression: 'happy', bubble: 'Perfect ending'}, at: 'perfect'}, {card: 'list', title: 'Why it works for me', items: ['Perfect ending', 'Nostalgic trip', 'The experience'], at: 'nostalgic'}, {mascot: {pose: 'present', expression: 'happy', bubble: 'My take'}, at: 'experience'}]},

    // IMAGE-SLOT: Rotten Tomatoes page showing 94 percent from 553 reviews.
    {chapter: 'What happened next', say: "Rotten Tomatoes currently lists a ninety-four percent Tomatometer from five hundred fifty-three reviews. Its consensus calls the film exciting, entertaining, and emotionally impactful, and says it delivers a satisfying finale to the Infinity Saga. Endgame later received an Academy Award nomination for Best Visual Effects.", shots: [{"broll":"rtSubstitute"},{"broll":"vfxNominationSubstitute","at":"fifty-three"},{"card":"numbers","items":[{"value":"94%","label":"Tomatometer"},{"value":"553","label":"critic reviews"}],"at":"emotionally"},{"mascot":{"pose":"present","expression":"neutral","bubble":"Critics score"},"at":"satisfying"},{"card":"list","title":"RT consensus","items":["Exciting","Entertaining","Emotionally impactful"],"at":"Saga"},{"card":"numbers","items":[{"value":"1","label":"Oscar nomination, VFX"}],"at":"nomination"}]},

    {say: "Stephanie Zacharek wrote in Time that the film was good, and sometimes great, as an end to Marvel's first decade. She called it meticulously crafted for people who care deeply about these characters, while also bold in the safest possible way. A. A. Dowd gave it a B minus in The A.V. Club and called it fun and uneven. He called the middle hour grand fun and said the film offered fan service in spades.", shots: [{"broll":"reviewsSubstitute"},{"broll":"characterVsBattle","at":"end"},{"card":"list","title":"TIME","items":["Stephanie Zacharek","Good","Sometimes great"],"at":"deeply"},{"mascot":{"pose":"present","expression":"neutral","bubble":"Her review"},"at":"way"},{"card":"list","title":"A.V. Club","items":["A. A. Dowd","B minus","Fun and uneven"],"at":"and"},{"mascot":{"pose":"think","expression":"neutral","bubble":"B minus"},"at":"film"}]},

    // IMAGE-SLOT: Record timeline with 2019, 2021 and 2026 totals.
    {say: "Endgame passed Avatar for the worldwide record in twenty nineteen and held the position until Avatar reclaimed it after a twenty twenty-one re-release. Encore put Endgame back on top in twenty twenty-six.", shots: [{"broll":"avatarRecordSubstitute"},{"broll":"encoreBrandSubstitute","at":"until"},{"card":"steps","title":"Top spot","items":[{"year":"2019","text":"Endgame passes Avatar"},{"year":"2021","text":"Avatar reclaims it"},{"year":"2026","text":"Encore restores Endgame"}],"at":"Endgame"}]},

    // IMAGE-SLOT: Endgame: Encore and Avengers: Doomsday key art side by side.
    {say: "Encore also carried story material. It added at least two minutes of new footage described as a narrative bridge to Avengers: Doomsday. Mark Ruffalo filmed Bruce Banner scenes that were attached to Encore as mid-credits footage. The Russos did not confirm Ruffalo's appearance in Doomsday, but said Banner was involved in the story around Doom.", shots: [{"broll":"encoreBannerSubstitute"},{"broll":"doomsdayTransitionSubstitute","at":"described"},{"broll":"encoreMidCreditsBannerSubstitute","at":"Banner"},{"card":"numbers","items":[{"value":"+2 MIN","label":"new Encore footage"}],"at":"confirm"},{"card":"steps","title":"Banner link","items":[{"year":"Filmed","text":"Ruffalo as Banner"},{"year":"Encore","text":"Attached mid-credits"},{"year":"Doom","text":"Banner involved"}],"at":"Banner"}]},

    // IMAGE-SLOT: Doctor Doom reveal and Steve Rogers return announcement.
    {say: "Robert Downey Junior returns in Doomsday as Victor von Doom, Doctor Doom. Kevin Feige said Doom is not an alternate-universe variant of Tony Stark. Chris Evans returns as Steve Rogers after the definitive ending described for him in Endgame.", shots: [{"broll":"downeyDoomSubstitute"},{"broll":"evansPromoSubstitute","at":"Kevin"},{"card":"doom","lines":["Downey is Doctor Doom","Evans is Steve Rogers","Endgame leads to Doomsday"],"at":"Evans"},{"card":"list","title":"Returns","items":["Robert Downey Jr. as Doom","Chris Evans as Steve"],"at":"ending"}]},

    {say: "The next film on this road is Spider-Man: Far From Home. Its second trailer was attached to Endgame screenings, introduced by Tom Holland. Like the video, share it with another Marvel fan, and continue there.", shots: [{"broll":"farFromHomeTrailerSubstitute"},{"broll":"peterSchool","at":"trailer"},{"card":"next","at":"Like"},{"card":"outro","at":"fan"}]},
    {hold: 20, shots: [{card: 'endscreen'}]},
  ],
};

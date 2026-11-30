// Road to Doomsday: Black Widow (2021). English long-form revisit, 1920x1080.
// Owner verdict (Reviews row 25): 6/10, "another filler movie, only good is red guardian and the rest is pretty generic".
// Owner brief (29 Nov 2026): title "Gets her own movie after a long time"; the script must say the film was conceived
// long ago and postponed for a long time. Thumbnail (owner concept): Black Widow posing, Deadpool on the other side
// saying "SUPERHERO LANDING!" — paid off by the "poser" clip, the Pugh/Pearson story and the Deadpool quote.
// Dialogue times: faster-whisper word timings on the English track (projects/series/_transcripts/black-widow.srt, win.py).
// B-roll: shot-change detection (projects/series/black-widow/cuts.txt) + frame checks (clip-check1/2.jpg).
import type {Episode} from '../types';

const BW = 'D:/Movies/MCU/Black Widow (2021).mkv';

export const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/Black_Widow_(2021_film)', note: 'Lionsgate rights Feb 2004, Hayter Apr 2004 with Avi Arad, dropped by June 2006 and rights back to Marvel; Hayter "willing to take the movie, and the character, seriously"; Emily Blunt talks Jan 2009 (Gulliver\'s Travels), Johansson signed Mar 2009; Feige 2016 "creatively and emotionally" committed, four or five years away; Schaeffer hired by end of 2017; Shortland July 2018; COVID delays (6 Nov 2020, 7 May 2021, 9 Jul 2021); set between Civil War and its final scene; cast; filming; RT/Metacritic; final gross $379.8M; post-credits scene.'},
  {url: 'https://www.sliceofscifi.com/2006/06/05/bye-bye-black-widow/', note: 'June 2006, relaying IGN: Lionsgate cited "less than stellar box office results for other recent female-driven action films".'},
  {url: 'https://www.hollywoodreporter.com/business/business-news/black-widow-theater-owners-blast-disney-1234984300/', note: 'NATO statement: "stunning second weekend collapse in theatrical revenues".'},
  {url: 'https://www.nbcnewyork.com/news/business/money-report/movie-theater-group-blasts-disney-for-releasing-black-widow-in-theaters-and-streaming-at-same-time/3162530/', note: 'F9, a theatres-only release, also fell 67% in its second weekend.'},
  {url: 'https://comicbook.com/movies/news/what-time-black-widow-premiere-disney-plus-release-date-price', note: 'Premier Access price $29.99.'},
  {url: 'https://en.wikipedia.org/wiki/Hawkeye_(2021_TV_series)', note: 'Yelena appears in Hawkeye, following the Black Widow post-credits scene.'},
  {url: 'https://www.denofgeek.com/movies/marvels-kevin-feige-black-widow-movie-with-scarlett-johansson-planned/', note: 'Feige 2010: "We\'ve already started discussions with Scarlett about the idea of a solo movie ... but \'The Avengers\' comes first."'},
  {url: 'https://gizmodo.com/black-widow-absent-from-a-toy-based-on-one-of-her-coole-1703705181', note: 'Age of Ultron Quinjet toy put Captain America on the motorcycle in Black Widow\'s place.'},
  {url: 'https://www.pajiba.com/marvel_movies/wheresnatasha-clark-gregg-echoes-the-call-for-black-widow-merchandise.php', note: 'Clark Gregg joined the #WheresNatasha call for Black Widow merchandise.'},
  {url: 'https://variety.com/2018/film/news/black-widow-director-cate-shortland-1202872088', note: 'Cate Shortland hired July 2018; first woman to solo-direct a Marvel Studios film.'},
  {url: 'https://marvel.com/articles/movies/sdcc-2019-marvel-studios-black-widow-starring-scarlett-johansson-announced', note: 'Announced at SDCC Hall H, 20 July 2019, for 1 May 2020.'},
  {url: 'https://www.hollywoodreporter.com/heat-vision/black-widow-to-hit-disney-premier-access-and-theaters-simultaneously', note: '23 March 2021: moved to 9 July 2021, theatres and Disney+ Premier Access the same day.'},
  {url: 'https://press.disneyplus.com/news/black-widow-surpasses-215m-between-box-office-and-disney-plus-premier-access', note: 'Disney, 11 July 2021: ~$80M domestic, $78M international, over $60M Premier Access; "largest domestic box office opening since the COVID-19 pandemic began". Premier Access $29.99.'},
  {url: 'https://www.slashfilm.com/582575/black-widow-box-office-collapse/', note: 'Second weekend down 67% to $26.3M (Comscore).'},
  {url: 'https://www.foxbusiness.com/entertainment/theater-owners-black-widow-box-office-drop-hybrid-streaming', note: 'NATO, 18 July 2021: "stunning second weekend collapse in theatrical revenues", blamed same-day Disney+; F9 (theatres only) also fell 67%.'},
  {url: 'https://www.pbs.org/newshour/arts/scarlett-johansson-sues-disney-over-black-widow-streaming-release', note: 'Lawsuit filed 29 July 2021: contract guaranteed an exclusive theatrical release.'},
  {url: 'https://www.thedailybeast.com/disney-blasts-scarlett-johansson-in-response-to-black-widow-lawsuit', note: 'Disney: "There is no merit whatsoever to this filing."'},
  {url: 'https://www.cbsnews.com/news/scarlett-johansson-disney-settle-lawsuit-black-widow-release', note: 'Settled 30 Sept 2021, terms undisclosed; Johansson "happy to have resolved our differences with Disney".'},
  {url: 'https://www.rottentomatoes.com/m/black_widow_2021', note: '79% Tomatometer; consensus: "deeper themes are drowned out in all the action".'},
  {url: 'https://www.looper.com/455776/the-real-story-behind-black-widows-funniest-line', note: 'The "poser" joke began with Florence Pugh teasing Johansson on set; Eric Pearson: "Yep, that\'s going in the script!"'},
  {url: 'https://comicbook.com/marvel/news/black-widow-david-harbour-got-stuck-in-red-guardian-suit', note: 'Feige: "there was one take where he actually got stuck inside the suit and had to call for help to get out."'},
  {url: 'https://en.wikiquote.org/wiki/Deadpool_(film)', note: 'Deadpool (2016): "Superhero landing! ... That\'s really hard on your knees. Totally impractical, they all do it."'},
  {url: 'https://en.wikipedia.org/wiki/Thunderbolts*', note: 'Yelena and Alexei; team presented as the New Avengers; worldwide $382.4M.'},
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Doomsday', note: 'Florence Pugh (Yelena) and David Harbour (Red Guardian) in the cast, as members of the New Avengers.'},
];

export const episode: Episode = {
  slug: 'black-widow',
  film: 'Black Widow',
  year: 2021,
  title: 'Black Widow (2021): She Gets Her Own Movie After a Long Time | Road to Doomsday',
  source: BW,
  next: 'Shang-Chi and the Legend of the Ten Rings',
  sources: SOURCES,
  youtube: {
    description: "Black Widow finally got her own movie in 2021, after a 17-year road that started with a cancelled Lionsgate film in 2004, years of \"The Avengers comes first\", and three pandemic delays, two years after Natasha died in Endgame. This episode covers that long road, what the film actually is, the Red Guardian, the \"poser\" joke (and Deadpool's superhero landing), the same-day Disney+ release, the lawsuit, and how Yelena and Red Guardian carry on to Thunderbolts* and Avengers: Doomsday. My score is 6/10: another filler movie. The only really good thing is the Red Guardian; the rest is pretty generic.",
    hashtags: ['BlackWidow', 'RedGuardian', 'RoadToDoomsday'],
    tags: ['black widow', 'black widow 2021', 'black widow review', 'black widow movie', 'red guardian', 'david harbour red guardian', 'yelena belova', 'florence pugh', 'scarlett johansson', 'black widow poser scene', 'superhero landing', 'black widow lionsgate', 'black widow delay', 'scarlett johansson disney lawsuit', 'thunderbolts', 'avengers doomsday', 'road to doomsday'],
    hi: {
      title: 'Black Widow (2021): आखिरकार अपनी Movie, बहुत लंबे इंतज़ार के बाद | Road to Doomsday',
      description: 'Black Widow को अपनी movie 2021 में मिली, 2004 की cancel हुई Lionsgate film से 17 साल बाद, और Endgame में Natasha की मौत के दो साल बाद. इस episode में: वो लंबा रास्ता, film असल में क्या है, Red Guardian, "poser" वाला joke, Disney+ release, lawsuit, और Thunderbolts* से Avengers: Doomsday तक. मेरा score: 6/10.',
    },
  },
  musicCredit: '"Golden Hour", original music made for Movie Idiots. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0). Orchestral samples: VSCO 2 Community Edition by Versilian Studios and Simon Dalzell.',
  clips: {
    // Dialogue (word timings from faster-whisper on the English track).
    poserClip: {from: '00:46:14.70', to: '00:46:19.10', line: "It's a fighting pose. / You're a total poser. / You're a poser."},
    vestClip: {from: '00:51:09.70', to: '00:51:15.40', line: 'Is that like an army surplus or...? / Okay, it has a lot of pockets.'},
    redGuardianClip: {from: '00:53:39.40', to: '00:53:45.30', line: "Finally, the Red Guardian's time has come!"},
    // B-roll (snapped to shot changes, frame-checked).
    ohioKids: {from: '00:00:59.970', to: '00:01:03.500', broll: true},
    ohioDinner: {from: '00:04:24.758', to: '00:04:30.118', broll: true},
    cubaBase: {from: '00:10:23.733', to: '00:10:25.500', broll: true},
    creditsMontage: {from: '00:15:53.623', to: '00:15:56.973', broll: true},
    natashaOnRun: {from: '00:16:44.956', to: '00:16:46.806', broll: true},
    yelenaMorocco: {from: '00:20:15.249', to: '00:20:19.649', broll: true},
    taskmasterMask: {from: '00:21:14.058', to: '00:21:16.408', broll: true},
    norwayDrive: {from: '00:22:04.000', to: '00:22:05.880', broll: true},
    bridgeFire: {from: '00:27:35.230', to: '00:27:40.730', broll: true},
    budapestTram: {from: '00:30:24.224', to: '00:30:28.234', broll: true},
    sistersFight: {from: '00:32:43.402', to: '00:32:46.942', broll: true},
    sistersFloor: {from: '00:33:35.465', to: '00:33:38.485', broll: true},
    motorbikeChase: {from: '00:39:43.458', to: '00:39:47.068', broll: true},
    suvChase: {from: '00:40:14.731', to: '00:40:18.351', broll: true},
    poolDanube: {from: '00:40:22.246', to: '00:40:25.686', broll: true},
    poolBudapestRiver: {from: '00:40:35.384', to: '00:40:37.614', broll: true},
    taskmasterTank: {from: '00:41:13.037', to: '00:41:14.617', broll: true},
    explosion: {from: '00:41:45.204', to: '00:41:47.894', broll: true},
    taskmasterSubway: {from: '00:42:43.919', to: '00:42:48.419', broll: true},
    rooftopDrinks: {from: '00:48:22.500', to: '00:48:28.000', broll: true},
    sistersTalk: {from: '00:50:12.500', to: '00:50:18.000', broll: true},
    helicopterField: {from: '00:52:04.240', to: '00:52:06.050', broll: true},
    yelenaVest: {from: '00:52:24.176', to: '00:52:27.486', broll: true},
    alexeiPrison: {from: '00:53:32.703', to: '00:53:34.473', broll: true},
    alexeiArmWrestle: {from: '00:54:35.349', to: '00:54:37.539', broll: true},
    redGuardianToy: {from: '00:55:42.500', to: '00:55:47.650', broll: true},
    prisonBreak: {from: '00:57:40.200', to: '00:57:44.200', broll: true},
    avalanche: {from: '01:00:42.424', to: '01:00:45.274', broll: true},
    heliEscape: {from: '01:01:03.528', to: '01:01:05.378', broll: true},
    heliInterior: {from: '01:02:03.413', to: '01:02:07.913', broll: true},
    familyReunion: {from: '01:05:32.500', to: '01:05:36.110', broll: true},
    alexeiHug: {from: '01:07:23.866', to: '01:07:25.556', broll: true},
    pigsFarm: {from: '01:08:22.633', to: '01:08:24.483', broll: true},
    melinaFarm: {from: '01:08:31.267', to: '01:08:34.747', broll: true},
    suitDinner: {from: '01:11:41.540', to: '01:11:45.350', broll: true},
    alexeiSuit: {from: '01:12:03.396', to: '01:12:06.626', broll: true},
    familyTable: {from: '01:14:14.235', to: '01:14:16.005', broll: true},
    alexeiYelenaBed: {from: '01:22:42.500', to: '01:22:48.000', broll: true},
    redGuardianHelmet: {from: '01:24:46.066', to: '01:24:48.496', broll: true},
    redRoomSky: {from: '01:27:12.500', to: '01:27:16.500', broll: true},
    widowsCorridor: {from: '01:27:22.500', to: '01:27:28.000', broll: true},
    dreykov: {from: '01:28:15.275', to: '01:28:17.935', broll: true},
    redGuardianCell: {from: '01:31:02.500', to: '01:31:04.800', broll: true},
    taskmasterUnmask: {from: '01:35:14.035', to: '01:35:15.725', broll: true},
    // Yelena strikes the three-point pose in the Red Room corridor.
    landingPose: {from: '01:38:24.850', to: '01:38:28.080', broll: true},
    crouchPose: {from: '01:40:23.094', to: '01:40:25.654', broll: true},
    redRoomEngines: {from: '01:45:34.186', to: '01:45:38.686', broll: true},
    redRoomExplode: {from: '01:48:33.240', to: '01:48:36.570', broll: true},
    redGuardianRun: {from: '01:50:22.500', to: '01:50:27.880', broll: true},
    redRoomFalling: {from: '01:51:12.743', to: '01:51:14.383', broll: true},
    skyFall: {from: '01:54:22.265', to: '01:54:27.765', broll: true},
    sistersSky: {from: '01:55:03.505', to: '01:55:08.005', broll: true},
    sistersHug: {from: '01:56:34.939', to: '01:56:40.439', broll: true},
    familyAfter: {from: '01:58:42.817', to: '01:58:44.667', broll: true},
    blondeEpilogue: {from: '02:02:22.500', to: '02:02:25.680', broll: true},
    quinjet: {from: '02:02:52.316', to: '02:02:57.816', broll: true},
    graveSister: {from: '02:11:34.630', to: '02:11:40.130', broll: true},
    graveYelena: {from: '02:11:42.500', to: '02:11:46.490', broll: true},
    valentina: {from: '02:12:31.854', to: '02:12:37.354', broll: true},
    clintTablet: {from: '02:13:33.532', to: '02:13:35.300', broll: true},
    poolNorway: {from: '00:21:51.387', to: '00:21:54.387', broll: true},
    // Continuation shots (the footage right after the base clip), added by the re-timing pass.
    crouchPose2: {from: '01:40:25.704', to: '01:40:28.477', broll: true},
    norwayDrive2: {from: '00:22:05.930', to: '00:22:08.150', broll: true},
    ohioKids2: {from: '00:01:03.550', to: '00:01:05.353', broll: true},
    creditsMontage2: {from: '00:15:57.023', to: '00:15:59.006', broll: true},
    poolBudapestRiver2: {from: '00:40:37.664', to: '00:40:40.867', broll: true},
    poolNorway2: {from: '00:21:54.437', to: '00:21:57.804', broll: true},
    natashaOnRun2: {from: '00:16:46.856', to: '00:16:48.773', broll: true},
    motorbikeChase2: {from: '00:39:47.118', to: '00:39:48.841', broll: true},
    suvChase2: {from: '00:40:18.401', to: '00:40:21.214', broll: true},
    taskmasterMask2: {from: '00:21:16.458', to: '00:21:19.775', broll: true},
    graveYelena2: {from: '02:11:46.540', to: '02:11:47.317', broll: true},
    cubaBase2: {from: '00:10:25.550', to: '00:10:28.616', broll: true},
    dreykov2: {from: '01:28:17.985', to: '01:28:19.792', broll: true},
    alexeiHug2: {from: '01:07:25.606', to: '01:07:26.449', broll: true},
    redRoomFalling2: {from: '01:51:14.433', to: '01:51:15.560', broll: true},
    taskmasterUnmask2: {from: '01:35:15.775', to: '01:35:19.885', broll: true},
    alexeiPrison2: {from: '00:53:34.523', to: '00:53:36.320', broll: true},
    alexeiArmWrestle2: {from: '00:54:37.589', to: '00:54:41.866', broll: true},
    suitDinner2: {from: '01:11:45.400', to: '01:11:46.690', broll: true},
    familyTable2: {from: '01:14:16.055', to: '01:14:17.452', broll: true},
    landingPose2: {from: '01:38:28.130', to: '01:38:29.200', broll: true},
    sistersSky2: {from: '01:55:08.055', to: '01:55:10.322', broll: true},
    heliEscape2: {from: '01:01:05.428', to: '01:01:10.928', broll: true},
    redRoomEngines2: {from: '01:45:38.736', to: '01:45:41.436', broll: true},
    blondeEpilogue2: {from: '02:02:25.730', to: '02:02:27.583', broll: true},
    clintTablet2: {from: '02:13:35.350', to: '02:13:37.215', broll: true},
  },
  beats: [
    {chapter: 'Cold open', say: "Natasha Romanoff joined the Marvel Cinematic Universe in twenty ten. She had to die in Endgame before she got a movie of her own. And even then, her own sister made fun of her favourite move.", shots: [{broll: 'crouchPose'}, {broll: 'crouchPose2', at: "twenty"}, {broll: 'graveSister', at: 'die'}, {broll: 'sistersTalk', at: 'even'}]},

    {clip: 'poserClip'},

    {say: "That pose has a history. Deadpool was already roasting the superhero landing back in twenty sixteen. And Black Widow had to wait a very long time to land in her own film.", shots: [{broll: 'landingPose'}, {image: 'still-deadpool', at: 'Deadpool'}, {broll: 'natashaOnRun', at: 'Black'}, {broll: 'norwayDrive', at: 'wait'}, {broll: 'norwayDrive2', at: "her"}]},

    {say: "This is Black Widow, from twenty twenty-one, the twenty-fourth film in the Marvel Cinematic Universe.", shots: [{card: 'title'}, {card: 'numbers', items: [{value: '24', label: 'MCU film'}], at: 'twenty-fourth'}]},

    {say: "My verdict is six out of ten. For me, this is another filler movie. The only really good thing in it is the Red Guardian, and the rest is pretty generic. But the story of how it got made is not generic at all. This movie was planned a very long time ago, and then postponed again and again.", shots: [{card: 'score', score: '6', reasons: ['The Red Guardian'], cons: ['Another filler', 'Pretty generic']}, {broll: 'redGuardianHelmet', at: 'Red'}, {broll: 'bridgeFire', at: 'rest'}, {broll: 'ohioKids', at: 'story'}, {broll: 'ohioKids2', at: "This"}, {broll: 'creditsMontage', at: 'planned'}, {broll: 'creditsMontage2', at: 'postponed'}]},

    {say: "So here is the route. The long road, from a cancelled film in two thousand four to a pandemic release. What we actually got. The one thing that actually works. And what came next, from a lawsuit all the way to Doomsday.", shots: [{broll: 'poolDanube'}, {card: 'steps', title: 'The route', items: [{year: '2004', text: 'The first attempt'}, {year: '2021', text: 'The release'}, {year: 'Alexei', text: 'The one good thing'}, {year: 'Next', text: 'Lawsuit to Doomsday'}], at: 'route'}, {broll: 'poolBudapestRiver', at: 'actually'}, {broll: 'poolBudapestRiver2', at: "actually"}, {mascot: {pose: 'point', expression: 'skeptic', bubble: 'A lawsuit?'}, at: 'lawsuit'}]},

    {chapter: 'The long road', say: "The first Black Widow movie was not a Marvel Studios film. It was a Lionsgate film. In February two thousand four, Lionsgate got the film rights. Two months later, David Hayter was announced as writer and director, with Marvel's Avi Arad producing.", shots: [{broll: 'poolNorway'}, {broll: 'poolNorway2', at: "film"}, {card: 'steps', title: 'Attempt one', items: [{year: 'Feb 2004', text: 'Lionsgate gets the rights'}, {year: 'Apr 2004', text: 'David Hayter to write and direct'}], at: 'February'}, {image: 'portrait-david-hayter', at: 'Hayter'}]},

    {say: "It fell apart. In two thousand six, IGN reported that Lionsgate pointed to the weak box office of other female-led action films. Hayter later said nobody was found who was willing to take the movie, and the character, seriously. By June two thousand six, the rights were back with Marvel.", shots: [{broll: 'yelenaMorocco'}, {card: 'list', title: 'Why it died', items: ['Weak box office for female-led action', 'Nobody took it seriously'], at: 'IGN'}, {evidence: {kind: 'quote', text: 'willing to take the movie, and the character, seriously', who: 'David Hayter', role: 'Writer-director, 2004'}, at: 'willing'}, {card: 'numbers', items: [{value: 'June 2006', label: 'rights back to Marvel'}], at: 'June'}]},

    {say: "Then Marvel Studios cast her for Iron Man 2. Emily Blunt was in talks first, but she was committed to Gulliver's Travels. Scarlett Johansson signed in March two thousand nine.", shots: [{broll: 'rooftopDrinks'}, {card: 'list', title: 'Casting', items: ['Emily Blunt: in talks', "Busy with Gulliver's Travels", 'Scarlett Johansson: signed, 2009'], at: 'Emily'}, {image: 'portrait-scarlett-johansson', at: 'Scarlett'}]},

    {say: "And this is where the waiting begins. In twenty ten, Kevin Feige said they had already started discussions with Scarlett about a solo movie, but The Avengers comes first. By twenty sixteen, Marvel said it was creatively and emotionally committed, but the film was four or five years away. That turned out to be exactly right.", shots: [{broll: 'natashaOnRun'}, {broll: 'natashaOnRun2', at: "twenty"}, {evidence: {kind: 'quote', text: "We've already started discussions with Scarlett about the idea of a solo movie ... but 'The Avengers' comes first.", who: 'Kevin Feige', role: 'Marvel Studios, 2010'}, at: 'Feige'}, {card: 'numbers', items: [{value: '4-5 years', label: 'away, said Marvel in 2016'}], at: 'sixteen'}, {broll: 'sistersFloor', at: 'That'}]},

    {say: "Fans noticed. Around Age of Ultron, her merchandise was so thin that the hashtag Where's Natasha took off, and even Clark Gregg joined in. One Quinjet toy reportedly put Captain America on the motorcycle in her own big scene.", shots: [{broll: 'motorbikeChase'}, {broll: 'motorbikeChase2', at: "was"}, {card: 'list', title: '#WheresNatasha', items: ['Missing from the toys', 'Clark Gregg joined in', 'Cap took her bike'], at: 'hashtag'}, {broll: 'suvChase', at: 'One'}, {broll: 'suvChase2', at: "her"}]},

    {say: "The real film only started moving in late twenty seventeen, when Jac Schaeffer was hired to write it. In July twenty eighteen, Cate Shortland signed on, the first woman to direct a Marvel Studios film on her own. Marvel announced it at Comic-Con in July twenty nineteen, for May twenty twenty.", shots: [{broll: 'budapestTram'}, {card: 'steps', title: 'Finally moving', items: [{year: '2017', text: 'Jac Schaeffer writes'}, {year: '2018', text: 'Cate Shortland directs'}, {year: '2019', text: 'Announced at Comic-Con'}], at: 'Schaeffer'}, {image: 'portrait-cate-shortland', at: 'Cate'}, {broll: 'taskmasterMask', at: 'announced'}, {broll: 'taskmasterMask2', at: "nineteen"}]},

    {say: "Then the pandemic hit. The film moved to November twenty twenty, then May twenty twenty-one, and finally to the ninth of July, twenty twenty-one. By then, Natasha had already died in Endgame, two years earlier. So her first solo movie arrived as a flashback, set right after Civil War, before Infinity War. Seventeen years after the first attempt, she finally had her own movie.", shots: [{card: 'steps', title: 'The delays', items: [{year: 'May 2020', text: 'Pulled'}, {year: 'Nov 2020', text: 'Moved'}, {year: 'May 2021', text: 'Moved again'}, {year: 'Jul 2021', text: 'Released'}]}, {broll: 'graveYelena', at: 'Endgame'}, {broll: 'ohioDinner', at: 'flashback'}, {card: 'numbers', items: [{value: '17 years', label: 'from the first attempt'}], at: 'Seventeen'}, {broll: 'sistersHug', at: 'finally'}]},

    {say: "If you also waited all those years for this one, subscribe and hit the bell. The road to Doomsday has a lot more waiting on it.", shots: [{card: 'subscribe'}, {mascot: {pose: 'thumbsUp', expression: 'wink', bubble: 'More waiting'}, at: 'road'}]},

    {chapter: 'What we got', say: "So what did we get? It opens in Ohio, in nineteen ninety-five, with a fake American family of Russian spies: Alexei, Melina, and two girls, Natasha and Yelena. Then it jumps to Natasha on the run after Civil War.", shots: [{broll: 'ohioKids'}, {broll: 'ohioKids2', at: "ninety-five"}, {broll: 'ohioDinner', at: 'fake'}, {broll: 'cubaBase', at: 'Alexei'}, {broll: 'cubaBase2', at: "girls"}, {broll: 'natashaOnRun', at: 'jumps'}, {broll: 'natashaOnRun2', at: "Civil"}]},

    {say: "A package from Yelena pulls her back to the Red Room, the program that trained the Widows. Its boss, Dray-kov, is supposed to be dead. He isn't. And the two sisters have to get their fake family back together to stop him.", shots: [{broll: 'yelenaMorocco'}, {broll: 'widowsCorridor', at: 'Red'}, {broll: 'dreykov', at: 'boss'}, {broll: 'dreykov2', at: "isn't"}, {broll: 'familyReunion', at: 'sisters'}, {broll: 'alexeiHug', at: 'together'}]},

    {clip: 'vestClip'},

    {say: "Here is my problem with it. The rest is pretty generic. A car chase through Budapest. A prison break in the snow. A flying base that falls out of the sky. It all feels like something we have already seen in other Marvel films, right up to a big computer-generated crash at the end.", shots: [{broll: 'bridgeFire'}, {broll: 'suvChase', at: 'car'}, {broll: 'explosion', at: 'Budapest'}, {broll: 'prisonBreak', at: 'prison'}, {broll: 'avalanche', at: 'snow'}, {broll: 'redRoomExplode', at: 'flying'}, {broll: 'redRoomFalling', at: 'feels'}, {broll: 'redRoomFalling2', at: "seen"}, {broll: 'skyFall', at: 'Marvel'}]},

    {say: "Critics were kinder than me. It sits at seventy-nine percent on Rotten Tomatoes. But even its consensus says the film's deeper themes are drowned out in all the action, though it calls the film solidly entertaining. Here, Taskmaster is Antonia, Dray-kov's own daughter, a masked fighter under his control.", shots: [{card: 'numbers', items: [{value: '79%', label: 'Rotten Tomatoes'}, {value: '68', label: 'Metacritic'}]}, {evidence: {kind: 'quote', text: "Black Widow's deeper themes are drowned out in all the action", who: 'Critics consensus', source: 'Rotten Tomatoes'}, at: 'consensus'}, {broll: 'taskmasterSubway', at: 'Taskmaster'}, {broll: 'taskmasterUnmask', at: 'Antonia'}, {broll: 'taskmasterUnmask2', at: "daughter"}]},

    {chapter: 'The Red Guardian', say: "And then there is the one part that works for me.", shots: [{broll: 'alexeiPrison'}, {broll: 'alexeiPrison2', at: "works"}]},

    {clip: 'redGuardianClip'},

    {say: "This is Alexei. For me, the Red Guardian is the only really good thing in this movie. David Harbour plays a washed-up Soviet super soldier who tells his prison mates he once fought Captain America, and still acts like a legend.", shots: [{broll: 'alexeiArmWrestle'}, {broll: 'alexeiArmWrestle2', at: "the"}, {image: 'portrait-david-harbour', at: 'David'}, {broll: 'redGuardianToy', at: 'prison'}]},

    {say: "His big running joke is the suit. After all those years in prison, it does not fit any more. Kevin Feige even said there was one take where Harbour actually got stuck inside the suit, and had to call for help to get out.", shots: [{broll: 'suitDinner'}, {broll: 'suitDinner2', at: "does"}, {broll: 'alexeiSuit', at: 'fit'}, {evidence: {kind: 'quote', text: 'there was one take where he actually got stuck inside the suit and had to call for help to get out', who: 'Kevin Feige', role: 'Marvel Studios'}, at: 'Feige'}, {broll: 'redGuardianCell', at: 'call'}]},

    {say: "He is also the heart of the family dinner, and a quiet talk with Yelena in her old bedroom. Every time he is on screen, this is the only part that works for me.", shots: [{broll: 'familyTable'}, {broll: 'familyTable2', at: "dinner"}, {broll: 'alexeiYelenaBed', at: 'quiet'}, {broll: 'redGuardianRun', at: 'Every'}]},

    {say: "Even the film's most famous joke is about posing. Florence Pew says it started on set, when she teased Johansson about the pose, and writer Eric Pearson said, that's going in the script. And by the finale, Yelena strikes the same pose herself.", shots: [{image: 'portrait-florence-pugh'}, {broll: 'rooftopDrinks', at: 'teased'}, {evidence: {kind: 'quote', text: "Yep, that's going in the script!", who: 'Eric Pearson', role: 'Screenwriter', source: 'as told by Florence Pugh'}, at: 'Pearson'}, {broll: 'landingPose', at: 'finale'}]},

    {say: "Deadpool said it best, back in twenty sixteen. Superhero landing. That's really hard on your knees. Totally impractical. They all do it.", shots: [{image: 'still-deadpool'}, {evidence: {kind: 'quote', text: "Superhero landing! ... That's really hard on your knees. Totally impractical, they all do it.", who: 'Deadpool', source: 'Deadpool (2016)'}, at: 'Superhero'}, {mascot: {pose: 'shrug', expression: 'wink', bubble: 'They all do it'}, at: 'They'}]},

    {chapter: 'My take', say: "So, my take. Six out of ten. For me, Black Widow is another filler movie. The only really good thing is the Red Guardian, and the rest is pretty generic. She waited seventeen years for her own movie, and it arrived after her story was already over.", shots: [{card: 'score', score: '6', reasons: ['The Red Guardian'], cons: ['Another filler', 'Pretty generic']}, {broll: 'redGuardianRun', at: 'Red'}, {broll: 'sistersSky', at: 'waited'}, {broll: 'sistersSky2', at: "was"}]},

    {chapter: 'What happened next', say: "The release became a story of its own. On the ninth of July, twenty twenty-one, it opened in theatres and on Disney Plus Premier Access, for twenty-nine ninety-nine, on the same day. Disney said it made about eighty million dollars in North America, seventy-eight million overseas, and more than sixty million on Disney Plus, in its first weekend. Disney called it the biggest North American opening since the pandemic began.", shots: [{broll: 'heliEscape'}, {broll: 'heliEscape2', at: "own"}, {card: 'numbers', items: [{value: '$29.99', label: 'Premier Access'}], at: 'Premier'}, {card: 'numbers', items: [{value: '$80M', label: 'North America'}, {value: '$78M', label: 'overseas'}, {value: '$60M+', label: 'Disney+'}], at: 'eighty'}, {broll: 'redRoomSky', at: 'biggest'}]},

    {say: "Then it fell sixty-seven percent in its second weekend. The theatre owners' association called it a stunning second weekend collapse, and blamed the same-day streaming. In fairness, F nine, which was only in theatres, also fell sixty-seven percent in its second weekend. Black Widow finished at about three hundred seventy-nine point eight million dollars worldwide.", shots: [{card: 'numbers', items: [{value: '-67%', label: 'second weekend'}]}, {evidence: {kind: 'quote', text: 'stunning second weekend collapse in theatrical revenues', who: 'NATO', role: 'US theatre owners'}, at: 'association'}, {broll: 'redRoomEngines', at: 'fairness'}, {broll: 'redRoomEngines2', at: "percent"}, {card: 'numbers', items: [{value: '$379.8M', label: 'worldwide'}], at: 'finished'}]},

    {say: "Then Scarlett Johansson sued Disney. Her lawsuit said her contract promised an exclusive theatrical release. Disney said there was no merit whatsoever to the filing. Two months later, on the thirtieth of September, they settled. Johansson said she was happy to have resolved their differences, and the terms were not disclosed.", shots: [{image: 'portrait-scarlett-johansson'}, {card: 'steps', title: 'The lawsuit', items: [{year: 'Jul 29', text: 'Johansson sues'}, {year: 'Sep 30', text: 'Settled'}], at: 'lawsuit'}, {broll: 'blondeEpilogue', at: 'settled'}, {broll: 'blondeEpilogue2', at: "their"}, {broll: 'quinjet', at: 'terms'}]},

    {say: "The film's real legacy is Yelena. The post-credits scene puts her at Natasha's grave, and Valentina sends her after Clint Barton, which leads straight into Hawkeye. In Thunderbolts, she and Alexei are part of a new team that ends up called the New Avengers, and that film made about three hundred eighty-two million, a little more than Black Widow. And Florence Pew and David Harbour are both in the Avengers: Doomsday cast. Natasha's movie came late. Her sister and her dad are going all the way to Doomsday.", shots: [{broll: 'graveSister'}, {broll: 'valentina', at: 'Valentina'}, {broll: 'clintTablet', at: 'Clint'}, {broll: 'clintTablet2', at: "into"}, {card: 'numbers', items: [{value: '$382.4M', label: 'Thunderbolts*'}], at: 'Thunderbolts'}, {image: 'doom-teaser-poster', at: 'Florence'}, {card: 'doom', lines: ['Black Widow: Yelena takes over', 'Thunderbolts*: the New Avengers', 'Doomsday: Yelena and Red Guardian'], at: 'came'}]},

    {say: "Next on the road, Shang-Chi and the Legend of the Ten Rings. Like this one if you also do the fighting pose, share it with your favourite poser, and I will see you there.", shots: [{card: 'next'}, {card: 'outro', at: 'Like'}]},
    {hold: 20, shots: [{card: 'endscreen'}]},
  ],
};

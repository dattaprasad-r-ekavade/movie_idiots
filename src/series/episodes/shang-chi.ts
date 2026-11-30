// Road to Doomsday: Shang-Chi and the Legend of the Ten Rings (2021). English long-form revisit, 1920x1080.
// Owner verdict (29 Nov 2026): 8/10, "This is a better origin movie in MCU in recent times, loved the action and the
// plot and stakes do drive things properly". No weak spot given: none invented.
// Thumbnail (owner pick D): Shang-Chi + Simu Liu's real 3 Dec 2018 tweet in a bubble, paid off in the cold open and
// "The tweet" chapter (Feige: the tweet did not get him cast). China release left out (political; owner rule).
// Dialogue times: faster-whisper on the English track (projects/series/_transcripts/shang-chi.srt, win.py).
// B-roll: shot-change detection (projects/series/shang-chi/cuts.txt) + frame checks (clip-check1/2.jpg). The source
// file carries a site watermark near 0:30:15, 1:00:05 and 1:58:05: no clips there.
import type {Episode} from '../types';

const SC = 'D:/Movies/MCU/Shang-Chi and the Legend of the Ten Rings (2021).mkv';

const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/Shang-Chi', note: "Created by Steve Englehart and Jim Starlin; first appeared in Special Marvel Edition #15 (Dec 1973), renamed Master of Kung Fu; Marvel had hoped to license the TV series Kung Fu but the rights were unavailable; introduced as a son of Fu Manchu, downplayed after Marvel's license to the Rohmer estate lapsed; father renamed Zheng Zu."},
  {url: 'https://en.wikipedia.org/wiki/Shang-Chi_and_the_Legend_of_the_Ten_Rings', note: "Wenwu replaces the comics father Fu Manchu; 2001 Norrington 'The Hands of Shang-Chi'; Callaham hired Dec 2018; filming in Sydney from Feb 2020, halted March, wrapped 24 Oct 2020; bus fight part of Cretton's initial pitch; Macau scaffolding fight shot against bluescreen; Leung's first Hollywood film; dedicated to Brad Allan (died Aug 2021); $94.67M four-day Labor Day opening, the largest ever; CinemaScore A; sequel in development by Dec 2021 with Cretton; Cretton to Brand New Day (Sep 2024); post-credits: Xialing leads the Ten Rings."},
  {url: 'https://www.slashfilm.com/562725/shang-chi-movie', note: '3 Dec 2018: Marvel reportedly developing the film with Dave Callaham writing; it "will modernize the hero to avoid stereotypes".'},
  {url: 'https://www.thewrap.com/destin-daniel-cretton-to-direct-asian-american-super-hero-shang-chi-for-marvel-studios/', note: 'March 2019: Marvel hires Destin Daniel Cretton to direct.'},
  {url: 'https://slashfilm.com/shang-chi-will-be-played-by-simu-liu-in-shang-chi-and-the-legend-of-the-10-rings-which-will-introduce-the-real-mandarincomic-con-2019', note: 'SDCC 20 Jul 2019: Simu Liu cast; Liu: "I was cast on Tuesday, I screen-tested Sunday in New York and this is just the craziest dream"; Tony Leung as the Mandarin.'},
  {url: 'https://www.slashfilm.com/583620/did-kevin-feige-see-simu-lius-famous-shang-chi-tweet/', note: 'Tweets: 17 Jul 2014 "Hey @Marvel, great job with Cpt America and Thor. Now how about an Asian American hero?"; 3 Dec 2018 "OK @Marvel, are we gonna talk or what #ShangChi". Feige: "I did not see that. Unfortunately, Simu, it was not your tweeting, it was your acting ability".'},
  {url: 'https://comicbook.com/marvel/news/shang-chi-marvel-studios-simu-liu-tweet-after-he-was-cast', note: 'Feige at the premiere: "He tweeted, which we found out after he was cast; but he had an amazing audition".'},
  {url: 'https://looper.com/588648/simu-liu-opens-up-about-the-moment-he-learned-hed-been-cast-as-shang-chi', note: 'Liu (via THR): the call came July 16th, 2019; "I had just woken up from a nap, and I was in my underwear, eating shrimp crackers."'},
  {url: 'https://en.wikipedia.org/wiki/Simu_Liu', note: "Laid off from Deloitte in April 2012; in 2014 paid $100 to model for stock photos (other outlets: $120); first main role as Jung in Kim's Convenience (2016)."},
  {url: 'https://cinemablend.com/news/2569781/why-marvels-kevin-feige-iron-man-3s-controversial-mandarin-twist-shang-chi', note: 'Feige: "Just because that version wasn\'t real didn\'t mean there\'s not a leader of the Ten Rings organization."'},
  {url: 'https://en.wikipedia.org/wiki/All_Hail_the_King', note: 'One-Shot released Feb 2014; Trevor is broken out of prison to meet the actual leader of the Ten Rings.'},
  {url: 'https://time.com/6096400/tony-leung-shang-chi/', note: 'Tony Leung: the film "marks the 59-year-old actor\'s Hollywood debut".'},
  {url: 'https://www.thewrap.com/brad-allan-stuntman-and-jackie-chan-protege-dies-at-48/', note: 'Brad Allan died at 48 (Aug 2021); 12-year run on the Jackie Chan Stunt Team.'},
  {url: 'https://www.slashfilm.com/583461/simu-liu-blasts-disney-ceos-comments-on-shang-chi-release-we-are-not-an-experiment', note: 'Chapek, Aug 2021: "On Shang-Chi, we think it\'s going to be an interesting experiment." Liu: "We are not an experiment. We are the underdog; the underestimated."'},
  {url: 'https://www.boxofficemojo.com/title/tt9376612/', note: 'Domestic opening $75,388,688 (3 Sep 2021); worldwide $432,243,292.'},
  {url: 'https://www.rottentomatoes.com/m/shang_chi_and_the_legend_of_the_ten_rings', note: '92% from 344 reviews; consensus: "isn\'t entirely free of Marvel\'s familiar formula, but this exciting origin story expands the MCU in more ways than one."'},
  {url: 'https://www.slashfilm.com/595138/shangi-chi-credits-scenes-explained-what-does-this-mean-for-the-future-of-the-mcu', note: "Mid-credits: Wong, Banner and Carol Danvers study the rings; Carol says they aren't like any alien technology she has seen; an intermittent hum comes from them as some kind of message."},
  {url: 'https://screenrant.com/avengers-doomsday-box-office-nrg-opening-weekend-projections-record/', note: 'Spider-Man: Brand New Day made $360.1M, the biggest domestic debut of all time.'},
  {url: 'https://au.variety.com/2025/film/news/avengers-doomsday-cast-21217', note: 'Avengers: Doomsday cast revealed in a livestream (26 Mar 2025), Simu Liu among them.'},
];

export const episode: Episode = {
  slug: 'shang-chi',
  film: 'Shang-Chi and the Legend of the Ten Rings',
  year: 2021,
  title: 'Shang-Chi (2021): A Better Origin Than the MCU Had in Years | Road to Doomsday',
  source: SC,
  next: 'Eternals',
  sources: SOURCES,
  youtube: {
    description: "Shang-Chi and the Legend of the Ten Rings is, for me, a better origin movie than the MCU had made in years. This episode covers a 1973 hero Marvel had to rebuild from scratch, Simu Liu's famous tweets (and what Kevin Feige says about them), the real Mandarin after Iron Man 3's fake one, Brad Allan's action and the bus fight, the \"interesting experiment\" release, the Labor Day record, and the road to Avengers: Doomsday. My score is 8/10: I loved the action, and the plot and the stakes actually drive things properly.",
    hashtags: ['ShangChi', 'TenRings', 'RoadToDoomsday'],
    tags: ['shang-chi', 'shang-chi and the legend of the ten rings', 'shang-chi review', 'simu liu', 'simu liu tweet', 'tony leung wenwu', 'the real mandarin', 'trevor slattery', 'shang-chi bus fight', 'brad allan', 'awkwafina', 'michelle yeoh', 'destin daniel cretton', 'shang-chi 2', 'avengers doomsday', 'road to doomsday'],
    hi: {
      title: 'Shang-Chi (2021): सालों बाद MCU की इससे बेहतर Origin Story | Road to Doomsday',
      description: 'मेरे लिए Shang-Chi, MCU की हाल की origin movies से बेहतर है. इस episode में: 1973 का hero जिसे Marvel को नए सिरे से बनाना पड़ा, Simu Liu के मशहूर tweets, Iron Man 3 के नकली Mandarin के बाद असली Mandarin, Brad Allan का action और bus fight, "interesting experiment" वाली release, Labor Day record, और Avengers: Doomsday तक का रास्ता. मेरा score: 8/10.',
    },
  },
  musicCredit: '"Golden Hour", original music made for Movie Idiots. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0). Orchestral samples: VSCO 2 Community Edition by Versilian Studios and Simon Dalzell.',
  clips: {
    // Dialogue (faster-whisper segment timings on the English track).
    busClip: {from: '00:23:14.12', to: '00:23:20.12', line: 'A guy with a freaking machete for an arm just chopped our bus in half, Shaun. / Who the hell are you?'},
    mandarinClip: {from: '00:48:04.75', to: '00:48:10.05', line: 'The Mandarin. / He gave his figurehead the name of a chicken dish.'},
    trevorClip: {from: '00:57:49.35', to: '00:57:53.85', line: 'The producer got blown up by Iron Man, / and I served time in federal prison.'},
    // B-roll (snapped to shot changes, frame-checked).
    legendArmy: {from: '00:00:52.500', to: '00:00:58.000', broll: true},
    wenwuArmor: {from: '00:01:22.500', to: '00:01:27.243', broll: true},
    wenwuBattle: {from: '00:01:54.585', to: '00:02:00.085', broll: true},
    wenwuThrone: {from: '00:02:23.698', to: '00:02:29.198', broll: true},
    ringsTraining: {from: '00:02:32.500', to: '00:02:38.000', broll: true},
    bambooForest: {from: '00:04:12.848', to: '00:04:15.448', broll: true},
    wenwuMeetsLi: {from: '00:05:12.500', to: '00:05:15.262', broll: true},
    liFight: {from: '00:06:22.500', to: '00:06:27.334', broll: true},
    liFight2: {from: '00:06:42.500', to: '00:06:48.000', broll: true},
    liSmile: {from: '00:06:53.467', to: '00:06:55.779', broll: true},
    babyShang: {from: '00:08:15.424', to: '00:08:17.924', broll: true},
    valetStand: {from: '00:10:42.500', to: '00:10:48.000', broll: true},
    valetWindow: {from: '00:11:01.674', to: '00:11:04.611', broll: true},
    burnout: {from: '00:11:33.539', to: '00:11:37.269', broll: true},
    barTalk: {from: '00:11:52.500', to: '00:11:58.000', broll: true},
    karaoke: {from: '00:13:42.500', to: '00:13:45.689', broll: true},
    grandma: {from: '00:15:15.136', to: '00:15:16.821', broll: true},
    busStare: {from: '00:16:43.974', to: '00:16:48.288', broll: true},
    busKick: {from: '00:17:14.963', to: '00:17:16.524', broll: true},
    busRazor: {from: '00:18:24.366', to: '00:18:26.135', broll: true},
    busCrash: {from: '00:19:33.935', to: '00:19:39.125', broll: true},
    busWindow: {from: '00:20:01.004', to: '00:20:06.504', broll: true},
    razorFist: {from: '00:21:24.004', to: '00:21:25.773', broll: true},
    busTruck: {from: '00:22:04.044', to: '00:22:05.730', broll: true},
    busWreck: {from: '00:22:34.991', to: '00:22:40.491', broll: true},
    youngTraining: {from: '00:24:54.589', to: '00:24:56.192', broll: true},
    macauNight: {from: '00:28:02.485', to: '00:28:07.508', broll: true},
    fightClubRing: {from: '00:30:32.500', to: '00:30:38.000', broll: true},
    wongAbom: {from: '00:30:42.500', to: '00:30:48.000', broll: true},
    cageShirtless: {from: '00:32:12.500', to: '00:32:18.000', broll: true},
    cageFight: {from: '00:32:52.500', to: '00:32:55.170', broll: true},
    xialingBoss: {from: '00:33:42.116', to: '00:33:45.304', broll: true},
    scaffold1: {from: '00:38:52.500', to: '00:38:58.000', broll: true},
    scaffold2: {from: '00:39:02.500', to: '00:39:08.000', broll: true},
    scaffold3: {from: '00:39:42.500', to: '00:39:48.000', broll: true},
    scaffold4: {from: '00:40:12.500', to: '00:40:18.000', broll: true},
    scaffold5: {from: '00:40:42.500', to: '00:40:48.000', broll: true},
    scaffold6: {from: '00:41:12.500', to: '00:41:18.000', broll: true},
    heliArrive: {from: '00:44:01.360', to: '00:44:05.674', broll: true},
    wenwuDinner: {from: '00:47:02.500', to: '00:47:08.000', broll: true},
    wenwuDinner2: {from: '00:48:02.500', to: '00:48:08.000', broll: true},
    flashbackForest: {from: '00:49:02.827', to: '00:49:06.641', broll: true},
    wedding: {from: '00:49:24.000', to: '00:49:25.284', broll: true},
    wenwuStudy: {from: '00:50:52.500', to: '00:50:58.000', broll: true},
    dragonWall: {from: '00:52:32.500', to: '00:52:37.000', broll: true},
    trevorEnter: {from: '00:57:12.500', to: '00:57:18.000', broll: true},
    trevorTalk: {from: '00:57:32.500', to: '00:57:38.000', broll: true},
    trevorHands: {from: '00:58:12.500', to: '00:58:18.000', broll: true},
    morris: {from: '00:59:32.500', to: '00:59:38.000', broll: true},
    taLoEnter: {from: '01:07:15.169', to: '01:07:20.669', broll: true},
    taLoCreature: {from: '01:07:55.334', to: '01:07:57.980', broll: true},
    taLoVillage: {from: '01:09:02.025', to: '01:09:07.525', broll: true},
    yingNanHug: {from: '01:10:04.171', to: '01:10:06.482', broll: true},
    yingNan: {from: '01:10:52.500', to: '01:10:54.823', broll: true},
    taLoMural: {from: '01:11:55.657', to: '01:12:01.157', broll: true},
    trainingYingNan: {from: '01:16:43.486', to: '01:16:48.986', broll: true},
    trainingSpar: {from: '01:18:24.170', to: '01:18:28.610', broll: true},
    trainingSpar2: {from: '01:18:42.500', to: '01:18:48.000', broll: true},
    childhoodHotel: {from: '01:25:02.500', to: '01:25:08.000', broll: true},
    taLoArmy: {from: '01:31:15.191', to: '01:31:16.751', broll: true},
    taLoWenwu: {from: '01:31:32.416', to: '01:31:34.520', broll: true},
    battleStart: {from: '01:32:32.768', to: '01:32:38.268', broll: true},
    battleMelee: {from: '01:32:51.161', to: '01:32:56.661', broll: true},
    fatherSon: {from: '01:34:42.500', to: '01:34:48.000', broll: true},
    staffFight: {from: '01:35:52.500', to: '01:35:55.947', broll: true},
    wenwuWater: {from: '01:36:24.625', to: '01:36:27.979', broll: true},
    dwellerWall: {from: '01:36:52.500', to: '01:36:58.000', broll: true},
    soulEater: {from: '01:38:22.500', to: '01:38:28.000', broll: true},
    greatProtector: {from: '01:41:42.500', to: '01:41:48.000', broll: true},
    xialingFight: {from: '01:44:02.500', to: '01:44:08.000', broll: true},
    shangRingsFire: {from: '01:45:33.673', to: '01:45:35.693', broll: true},
    ringsGlow: {from: '01:46:52.500', to: '01:46:57.150', broll: true},
    wenwuFinal: {from: '01:48:52.500', to: '01:48:58.000', broll: true},
    dragonRide: {from: '01:50:12.500', to: '01:50:18.000', broll: true},
    dragonBattle: {from: '01:51:12.500', to: '01:51:18.000', broll: true},
    skyChase: {from: '01:52:34.594', to: '01:52:37.114', broll: true},
    jumpRings: {from: '01:54:02.500', to: '01:54:08.000', broll: true},
    lanterns: {from: '01:56:42.500', to: '01:56:48.000', broll: true},
    barAfter: {from: '01:57:42.500', to: '01:57:48.000', broll: true},
    wongPortal: {from: '01:59:22.500', to: '01:59:28.000', broll: true},
    ringsAnalysis: {from: '02:01:52.500', to: '02:01:58.000', broll: true},
    bannerHologram: {from: '02:02:12.500', to: '02:02:18.000', broll: true},
    postCreditsTrio: {from: '02:03:22.500', to: '02:03:28.000', broll: true},
    xialingBoss2: {from: '02:11:22.500', to: '02:11:28.000', broll: true},
    wongKaraoke: {from: '02:04:02.281', to: '02:04:06.900', broll: true},
    tenRingsNew: {from: '02:11:42.500', to: '02:11:48.000', broll: true},
    // Continuation shots (the footage right after the base clip), added by the re-timing pass.
    wenwuBattle2: {from: '00:02:00.135', to: '00:02:01.935', broll: true},
    youngTraining2: {from: '00:24:56.242', to: '00:24:57.572', broll: true},
    bambooForest2: {from: '00:04:15.498', to: '00:04:20.998', broll: true},
    valetWindow2: {from: '00:11:04.661', to: '00:11:06.591', broll: true},
    barTalk2: {from: '00:11:58.050', to: '00:11:59.650', broll: true},
    flashbackForest2: {from: '00:49:06.691', to: '00:49:09.444', broll: true},
    dragonWall2: {from: '00:52:35.550', to: '00:52:37.350', broll: true},
    taLoWenwu2: {from: '01:31:34.570', to: '01:31:35.733', broll: true},
    busKick2: {from: '00:17:16.574', to: '00:17:17.446', broll: true},
    morris2: {from: '00:59:38.050', to: '00:59:40.450', broll: true},
    karaoke2: {from: '00:13:45.739', to: '00:13:46.917', broll: true},
    skyChase2: {from: '01:52:37.164', to: '01:52:38.344', broll: true},
    scaffold2b: {from: '00:39:08.050', to: '00:39:13.550', broll: true},
    scaffold2c: {from: '00:39:13.600', to: '00:39:15.633', broll: true},
  },
  beats: [
    {chapter: 'Cold open', say: "In twenty fourteen, a Canadian actor tweeted at Marvel. Now how about an Asian American hero? In twenty eighteen, he tweeted again. OK Marvel, are we gonna talk or what? Seven months later, he was Shang-Chi.", shots: [{broll: 'busStare'}, {evidence: {kind: 'quote', text: 'Hey @Marvel, great job with Cpt America and Thor. Now how about an Asian American hero?', who: 'Simu Liu', role: 'Twitter, July 2014'}, at: 'Now'}, {broll: 'valetStand', at: 'eighteen'}, {evidence: {kind: 'quote', text: 'OK @Marvel, are we gonna talk or what #ShangChi', who: 'Simu Liu', role: 'Twitter, December 2018'}, at: 'OK'}, {image: 'portrait-simu-liu', at: 'Seven'}, {broll: 'busKick', at: 'was'}]},

    {clip: 'busClip'},

    {say: "Did the tweet get him the job? We will get to that.", shots: [{broll: 'busWindow'}, {mascot: {pose: 'point', expression: 'skeptic', bubble: 'Did it work?'}, at: 'tweet'}]},

    {say: "This is Shang-Chi and the Legend of the Ten Rings, from twenty twenty-one, the twenty-fifth film in the Marvel Cinematic Universe.", shots: [{card: 'title'}, {card: 'numbers', items: [{value: '25', label: 'MCU film'}], at: 'twenty-fifth'}]},

    {say: "My verdict is eight out of ten. For me, this is a better origin movie than the MCU had made in recent times. I loved the action. And the plot and the stakes actually drive things properly.", shots: [{card: 'score', score: '8', reasons: ['Better origin than in years', 'The action', 'Plot and stakes drive it'], cons: []}, {broll: 'scaffold5', at: 'action'}, {broll: 'wenwuFinal', at: 'stakes'}]},

    {say: "So here is the route. A nineteen seventies hero with a lot of baggage. The tweet, and what Kevin Feige says about it. The real Mandarin, finally. The action, and the man behind it. And what came next, from an interesting experiment all the way to Doomsday.", shots: [{broll: 'legendArmy'}, {card: 'steps', title: 'The route', items: [{year: '1973', text: 'A hero with baggage'}, {year: '2018', text: 'The tweet'}, {year: 'Wenwu', text: 'The real Mandarin'}, {year: 'Next', text: 'Experiment to Doomsday'}], at: 'route'}, {broll: 'wenwuBattle', at: 'Mandarin'}, {broll: 'wenwuBattle2', at: "next"}, {mascot: {pose: 'shrug', expression: 'skeptic', bubble: 'An experiment?'}, at: 'experiment'}]},

    {chapter: 'A hero with baggage', say: "Shang-Chi was created in nineteen seventy-three by Steve Englehart and Jim Starlin, at the height of the kung fu craze. Marvel had first hoped to license the TV show Kung Fu, but the rights were not available. So they made their own master of kung fu.", shots: [{broll: 'ringsTraining'}, {card: 'steps', title: 'The comics', items: [{year: '1973', text: 'Englehart and Starlin'}, {year: 'Plan A', text: 'License the TV show Kung Fu'}, {year: 'Plan B', text: 'Master of Kung Fu'}], at: 'created'}, {broll: 'liFight2', at: 'license'}, {broll: 'liSmile', at: 'master'}]},

    {say: "The problem was his father. In the comics, Shang-Chi was the son of Fu Manchu, an old pulp villain Marvel only had a license for. When that license lapsed, the father was renamed. For a film in twenty twenty-one, Marvel needed a brand new dad.", shots: [{broll: 'wenwuThrone'}, {card: 'list', title: 'The baggage', items: ['Father: Fu Manchu', 'Only licensed', 'Renamed later'], at: 'Fu'}, {broll: 'wenwuArmor', at: 'brand'}]},

    {say: "There was an attempt in two thousand one, The Hands of Shang-Chi, with Stephen Norrington. It went nowhere. The real start came in December twenty eighteen, when Marvel hired Dave Callaham to write it, to modernize the hero and avoid the old stereotypes. In March twenty nineteen, Destin Daniel Cretton signed on to direct.", shots: [{broll: 'bambooForest'}, {broll: 'bambooForest2', at: "Hands"}, {card: 'steps', title: 'Finally moving', items: [{year: '2001', text: 'The Hands of Shang-Chi'}, {year: 'Dec 2018', text: 'Dave Callaham writes'}, {year: 'Mar 2019', text: 'Destin Daniel Cretton directs'}], at: 'December'}, {evidence: {kind: 'quote', text: 'will modernize the hero to avoid stereotypes', who: 'Report on the hire', source: '/Film, December 2018'}, at: 'modernize'}, {image: 'portrait-destin-daniel-cretton', at: 'Destin'}]},

    {chapter: 'The tweet', say: "So, the tweet. Simu Liu was not an overnight success. He was laid off from an accounting job in twenty twelve. In twenty fourteen, he was paid a hundred dollars to model for stock photos. Then he got his first main role, as Jung in Kim's Convenience.", shots: [{image: 'portrait-simu-liu-2'}, {card: 'steps', title: 'Simu Liu', items: [{year: '2012', text: 'Laid off'}, {year: '2014', text: 'Stock photos, $100'}, {year: '2016', text: "Kim's Convenience"}], at: 'laid'}, {broll: 'valetWindow', at: 'Then'}, {broll: 'valetWindow2', at: "Kim's"}]},

    {say: "The call came on the sixteenth of July, twenty nineteen. He says he had just woken up from a nap, and was in his underwear, eating shrimp crackers. Four days later, at Comic-Con, he said, I was cast on Tuesday. This is just the craziest dream.", shots: [{broll: 'barTalk'}, {broll: 'barTalk2', at: "nap"}, {evidence: {kind: 'quote', text: 'I was in my underwear, eating shrimp crackers.', who: 'Simu Liu', role: 'on the casting call'}, at: 'underwear'}, {image: 'portrait-simu-liu', at: 'Comic-Con'}, {evidence: {kind: 'quote', text: 'I was cast on Tuesday ... this is just the craziest dream.', who: 'Simu Liu', role: 'Comic-Con, July 2019'}, at: 'Tuesday'}]},

    {say: "So did the tweet work? Kevin Feige says no. He said, I did not see that. Unfortunately, Simu, it was not your tweeting, it was your acting ability. At the premiere he said they only found out about the tweet after he was cast. He had an amazing audition.", shots: [{image: 'portrait-kevin-feige'}, {evidence: {kind: 'quote', text: 'I did not see that. Unfortunately, Simu, it was not your tweeting, it was your acting ability ...', who: 'Kevin Feige', role: 'Marvel Studios'}, at: 'did'}, {evidence: {kind: 'quote', text: 'He tweeted, which we found out after he was cast; but he had an amazing audition', who: 'Kevin Feige', role: 'at the premiere'}, at: 'premiere'}, {mascot: {pose: 'shrug', expression: 'wink', bubble: 'Acting it is'}, at: 'amazing'}]},

    {chapter: 'The real Mandarin', say: "Now, the villain. Remember Iron Man 3? The Mandarin turned out to be an actor, Trevor Slattery. Marvel followed up with a short film in twenty fourteen, All Hail the King, which said the real leader of the Ten Rings was still out there.", shots: [{broll: 'trevorEnter'}, {broll: 'trevorTalk', at: 'actor'}, {card: 'numbers', items: [{value: '2014', label: 'All Hail the King'}], at: 'short'}, {broll: 'legendArmy', at: 'real'}]},

    {say: "Kevin Feige put it simply. Just because that version wasn't real, didn't mean there's not a leader of the Ten Rings organization. Seven years later, we meet him. Wen-woo, played by Tony Leung, in his Hollywood debut. And he does not like that name at all.", shots: [{evidence: {kind: 'quote', text: "Just because that version wasn't real didn't mean there's not a leader of the Ten Rings organization.", who: 'Kevin Feige', role: 'Marvel Studios'}}, {broll: 'wenwuArmor', at: 'Seven'}, {image: 'portrait-tony-leung', at: 'Tony'}, {broll: 'wenwuDinner', at: 'does'}]},

    {clip: 'mandarinClip'},

    {say: "And Trevor is back too, kept as a prisoner by Wen-woo, with a faceless creature called Morris. Even Trevor has made peace with it.", shots: [{broll: 'trevorHands'}, {broll: 'morris', at: 'Morris'}]},

    {clip: 'trevorClip'},

    {say: "This is where the plot and the stakes come from. Wen-woo is not a villain who wants to rule the world. He lost his wife, and a voice behind a sealed gate tells him she is still alive. He will burn down her home village to get her back. His kids were trained to kill, and now they have to stop him. That is what drives the plot and the stakes.", shots: [{broll: 'flashbackForest'}, {broll: 'flashbackForest2', at: "villain"}, {broll: 'wedding', at: 'lost'}, {broll: 'dragonWall', at: 'voice'}, {broll: 'taLoWenwu', at: 'burn'}, {broll: 'taLoWenwu2', at: "back"}, {broll: 'youngTraining', at: 'kids'}, {broll: 'youngTraining2', at: "and"}, {broll: 'fatherSon', at: 'stop'}, {broll: 'staffFight', at: 'drives'}]},

    {say: "If you were also waiting for a real Mandarin since Iron Man 3, subscribe and hit the bell. The road to Doomsday is full of second chances.", shots: [{card: 'subscribe'}, {mascot: {pose: 'thumbsUp', expression: 'wink', bubble: 'The real one'}, at: 'road'}]},

    {chapter: 'The action', say: "Now the part I loved, the action. The bus fight was part of Cretton's first pitch for the film. A valet in San Francisco, a city bus, and a man with a machete for an arm.", shots: [{broll: 'valetStand'}, {broll: 'busKick', at: 'bus'}, {broll: 'busRazor', at: 'pitch'}, {broll: 'busCrash', at: 'valet'}, {broll: 'razorFist', at: 'machete'}]},

    {say: "The stunt work was led by Brad Allan, a member of Jackie Chan's stunt team for twelve years. The scaffolding fight in Macau was shot against blue screen.", shots: [{broll: 'busWindow'}, {card: 'numbers', items: [{value: '12 years', label: "Jackie Chan's stunt team"}], at: 'Jackie'}, {broll: 'scaffold1', at: 'scaffolding'}, {broll: 'scaffold4', at: 'blue'}, {broll: 'scaffold6', at: 'screen'}]},

    {say: "Brad Allan died in August twenty twenty-one, at forty-eight, just weeks before the film came out. The credits list him as second unit director and supervising stunt coordinator, and Shang-Chi is dedicated to him.", shots: [{broll: 'scaffold2'}, {broll: 'scaffold2b', at: "film"}, {broll: 'scaffold2c', at: "Shang-Chi"}, {card: 'list', title: 'In loving memory', items: ['Brad Allan', 'Stunt work, Shang-Chi'], at: 'dedicated'}]},

    {say: "It was not an easy shoot. Filming started in Sydney in February twenty twenty, and stopped a month later for the pandemic. It wrapped in October.", shots: [{broll: 'macauNight'}, {card: 'steps', title: 'The shoot', items: [{year: 'Feb 2020', text: 'Filming starts, Sydney'}, {year: 'Mar 2020', text: 'Pandemic stop'}, {year: 'Oct 2020', text: 'Wrapped'}], at: 'Filming'}]},

    {chapter: 'What we got', say: "So what did we get? Shaun is a valet in San Francisco, with his best friend Katy. After the bus, he flies to Macau to find his sister, Shee-ah-ling, who runs an underground fight club. Their father finds them both.", shots: [{broll: 'valetWindow'}, {broll: 'valetWindow2', at: "San"}, {broll: 'burnout', at: 'best'}, {broll: 'macauNight', at: 'Macau'}, {broll: 'xialingBoss', at: 'sister'}, {broll: 'cageShirtless', at: 'fight'}, {broll: 'heliArrive', at: 'father'}]},

    {say: "Then the film goes somewhere new for Marvel. Ta Lo, a hidden village full of creatures from Chinese myth, where their aunt, played by Michelle Yeoh, trains Shaun to fight like his mother. The finale is a battle at that village, a giant dragon, and a father and son with the ten rings between them.", shots: [{broll: 'taLoEnter'}, {broll: 'taLoCreature', at: 'creatures'}, {broll: 'yingNan', at: 'aunt'}, {broll: 'trainingYingNan', at: 'trains'}, {broll: 'battleMelee', at: 'finale'}, {broll: 'greatProtector', at: 'dragon'}, {broll: 'shangRingsFire', at: 'rings'}]},

    {say: "Two small details. Morris, the faceless creature, was inspired by Cretton's own family dog, a fifteen-year-old dachshund. And the karaoke song is Hotel California, and it comes back at the end of the credits scene.", shots: [{broll: 'morris'}, {broll: 'morris2', at: "family"}, {broll: 'taLoVillage', at: 'dachshund'}, {broll: 'karaoke', at: 'karaoke'}, {broll: 'karaoke2', at: "back"}, {broll: 'wongKaraoke', at: 'credits'}]},

    {say: "Critics liked it too. Ninety-two percent on Rotten Tomatoes, and an A CinemaScore. Even the consensus says it isn't entirely free of Marvel's familiar formula, but this exciting origin story expands the MCU in more ways than one.", shots: [{card: 'numbers', items: [{value: '92%', label: 'Rotten Tomatoes'}, {value: 'A', label: 'CinemaScore'}]}, {evidence: {kind: 'quote', text: "isn't entirely free of Marvel's familiar formula, but this exciting origin story expands the MCU in more ways than one", who: 'Critics consensus', source: 'Rotten Tomatoes'}, at: 'consensus'}, {broll: 'dragonRide', at: 'expands'}]},

    {chapter: 'My take', say: "So, my take. Eight out of ten. For me, Shang-Chi is a better origin movie than the MCU had made in recent times. I loved the action. And the plot and the stakes drive the whole thing properly.", shots: [{card: 'score', score: '8', reasons: ['Better origin than in years', 'The action', 'Plot and stakes drive it'], cons: []}, {broll: 'ringsGlow', at: 'action'}, {broll: 'jumpRings', at: 'stakes'}, {broll: 'wenwuFinal', at: 'properly'}]},

    {chapter: 'What happened next', say: "The release had its own drama. Disney CEO Bob Chapek called its forty-five day cinema-only window an interesting experiment. Simu Liu answered, we are not an experiment. We are the underdog, the underestimated.", shots: [{image: 'portrait-bob-chapek'}, {evidence: {kind: 'quote', text: "On Shang-Chi, we think it's going to be an interesting experiment.", who: 'Bob Chapek', role: 'Disney CEO, August 2021'}, at: 'interesting'}, {evidence: {kind: 'quote', text: 'We are not an experiment. We are the underdog; the underestimated.', who: 'Simu Liu', role: 'Twitter, August 2021'}, at: 'answered'}]},

    {say: "The underdog won. On the third of September, twenty twenty-one, it opened to seventy-five million dollars in three days, and about ninety-four point seven million over the four-day Labor Day weekend, the biggest Labor Day opening ever. It finished at about four hundred thirty-two million worldwide, in the middle of the pandemic.", shots: [{broll: 'lanterns'}, {card: 'numbers', items: [{value: '$75.4M', label: '3-day opening'}, {value: '$94.7M', label: 'Labor Day 4-day record'}], at: 'seventy-five'}, {card: 'numbers', items: [{value: '$432M', label: 'worldwide'}], at: 'finished'}]},

    {say: "The credits set up the future. Wong brings Shaun and Katy to study the rings with Bruce Banner and Carol Danvers, and the rings are sending out some kind of signal. In the last scene, Shee-ah-ling takes over the Ten Rings.", shots: [{broll: 'wongPortal'}, {broll: 'ringsAnalysis', at: 'study'}, {broll: 'bannerHologram', at: 'Bruce'}, {broll: 'xialingBoss2', at: 'last'}, {broll: 'tenRingsNew', at: 'takes'}]},

    {say: "By December twenty twenty-one, a sequel was in the works, with Cretton returning. Then Marvel moved Cretton to Spider-Man: Brand New Day, which went on to the biggest domestic opening of all time. The Shang-Chi sequel is still in development, with no date. But Simu Liu is in the Avengers: Doomsday cast. The underdog made it all the way to Doomsday.", shots: [{broll: 'barAfter'}, {card: 'steps', title: 'After', items: [{year: 'Dec 2021', text: 'Sequel in the works'}, {year: '2024', text: 'Cretton to Brand New Day'}, {year: 'Now', text: 'Sequel in development'}], at: 'works'}, {broll: 'skyChase', at: 'development'}, {broll: 'skyChase2', at: "Liu"}, {image: 'doom-teaser-poster', at: 'Avengers'}, {card: 'doom', lines: ['Shang-Chi: the real Mandarin', 'Rings: some kind of signal', 'Doomsday: Simu Liu in the cast'], at: 'underdog'}]},

    {say: "Next on the road, Eternals. Like this one if you would also tweet at Marvel for your dream role, share it with a friend who still misses the fake Mandarin, and I will see you there.", shots: [{card: 'next'}, {card: 'outro', at: 'Like'}]},
    {hold: 22, shots: [{card: 'endscreen'}]},
  ],
};

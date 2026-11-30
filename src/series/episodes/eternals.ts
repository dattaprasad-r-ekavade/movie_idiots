// Road to Doomsday: Eternals (2021). English long-form revisit, 1920x1080.
// Owner verdict (29 Nov 2026): 6/10. "This was an attempt to bootstrap one more team like Avengers, but without setup,
// and famous characters. This should have been a TV show, then it would have had breathing room for characters."
// Workbook note: "too long for a movie ... characters feel too dragged down and are too hard to follow at times".
// "Unaddressed in MCU for a long time, only in Captain America 4 it got referenced. Blade and Black Knight cameo was
// wasted fully." Title (owner): "The Boring Avengers". Thumbnail (owner): the team posing, fans asleep on the left,
// words "BOOTLEG AVENGERS": paid off by the Avengers dinner clip and the Superman clip.
// Dialogue times: the film's English subtitle track (projects/series/_transcripts/eternals.clean.srt), checked by Whisper.
// B-roll: shot-change detection (projects/series/eternals/cuts.txt) + frame checks (clip-check1/2.jpg).
import type {Episode} from '../types';

const ET = 'D:/Movies/MCU/Eternals (2021).mkv';

const SOURCES = [
  {url: "https://en.wikipedia.org/wiki/Eternals_(comics)", note: "Created by Jack Kirby; first appearance in The Eternals #1 (July 1976)."},
  {url: "https://en.wikipedia.org/wiki/Eternals_(film)", note: "Feige announced development April 2018; Zhao hired as director in September (2018); cast incl. Gemma Chan (Sersi; \"Chan previously portrayed Minn-Erva in Captain Marvel\"), Richard Madden, Kumail Nanjiani (Kingo), Brian Tyree Henry (Phastos, first superhero depicted as gay in an MCU film), Lauren Ridloff (Makkari, \"the first deaf superhero in the MCU\"), Barry Keoghan, Don Lee, Salma Hayek (Ajak), Angelina Jolie (Thena), Kit Harington (Dane Whitman); principal photography July 2019 to February 2020, from Pinewood Studios, plus the Canary Islands; crew evacuated from a Fuerteventura location after an explosive device was found; 156 min; released 5 Nov 2021; RT 48% of 416 reviews, first MCU film rated rotten; CinemaScore B, the lowest for an MCU film; mid-credits Eros (Harry Styles) and Pip; post-credits Mahershala Ali uncredited as Blade asks Whitman about the Ebony Blade."},
  {url: "https://www.syfy.com/syfy-wire/eternals-kevin-feige-gemma-chan", note: "29 Apr 2021, citing Variety: Feige on the film: \"a very bold and very ambitious sprawling 7,000-year story of humanity and our place in the cosmos.\""},
  {url: "https://comicbookmovie.com/eternals/eternals-director-chlo-zhao-explains-why-movie-simply-wasnt-high-on-marvels-priority-list-a226158", note: "30 Jan 2026, Zhao: \"Eternals was not high on their priority list... it [was] only on their list of potential players.\""},
  {url: "https://www.slashfilm.com/1485217/john-ridley-scrapped-marvel-project-the-eternals", note: "5 Jan 2024: John Ridley's Eternals series for Marvel Television was shelved; Ridley: \"My version was the good version.\""},
  {url: "https://www.geo.tv/latest/380588-kumail-nanjiani-says-it-took-his-4-months-to-perfect-eternals-bollywood-scene", note: "Nanjiani: four months to perfect the Bollywood scene; Zhao talked him into the dance number."},
  {url: "https://www.npr.org/sections/live-updates-oscars-2021/2021/04/25/988816124/chloe-zhao-is-the-first-woman-of-color-to-win-oscar-for-best-director", note: "25 Apr 2021: Zhao wins Best Director for Nomadland."},
  {url: "https://theweek.com/news/1006708/eternals-earns-the-mcus-lowest-rotten-tomatoes-score-ever", note: "Nov 2021: Eternals earns the MCU's lowest Rotten Tomatoes score ever."},
  {url: "https://www.boxofficemojo.com/title/tt9032400/", note: "Domestic opening $71,297,219; worldwide $402,064,899."},
  {url: "https://www.denofgeek.com/movies/eternals-box-office-marvel-lowest-opening-since-ant-man", note: "7 Nov 2021: \"the lowest debut for a Marvel movie since Ant-Man earned $57.2 million in 2015.\""},
  {url: "https://www.cinemablend.com/superheroes/marvel-cinematic-universe/shattered-kumail-nanjiani-candid-needing-therapy-eternals", note: "14 Aug 2025, Nanjiani on the reaction: \"It, like, shattered me too much.\""},
  {url: "https://filmstories.co.uk/features/blade-a-brief-history-of-marvels-troubled-reboot/", note: "Ali announced as Blade at SDCC July 2019; directors Bassam Tariq and Yann Demange left."},
  {url: "https://hypebeast.com/2024/10/marvel-blade-removed-from-release-calendar-news", note: "Oct 2024: Blade removed from Marvel's release calendar."},
  {url: "https://www.thewrap.com/creative-content/movies/mahershala-ali-blade-not-happening-marvel-reaction/", note: "Jul 2026 (GQ): Ali, asked if Blade is closer: \"Not with me.\""},
  {url: "https://comicbookmovie.com/eternals/kit-harington-confirms-marvels-plans-for-black-knight-never-materialised-in-the-end-it-didnt-a230003", note: "Sep 2026: Kit Harington confirms Marvel's plans for Black Knight never materialised: \"In the end it didn't.\""},
  {url: "https://www.justjared.com/2022/07/25/marvel-boss-kevin-feige-teases-harry-styles-exciting-future-in-the-mcu/", note: "Jul 2022, Feige (MTV): \"The adventures of Eros and Pip is something that is very exciting for us.\""},
  {url: "https://www.inverse.com/entertainment/kevin-feige-eternals-2-update", note: "22 Jul 2024, Feige: \"There are no immediate plans for Eternals 2.\""},
  {url: "https://en.wikipedia.org/wiki/Captain_America:_Brave_New_World", note: "Adamantium discovered on Celestial Island, formed when the Celestial Tiamut emerged in the Indian Ocean; original climax on Tiamut's remains was reworked; \"the Emergence had largely been ignored in MCU projects since Eternals.\""},
  {url: "https://thepopverse.com/movies-avengers-doomsday-eternals-missing-characters", note: "No Eternals characters in the announced Avengers: Doomsday cast."},
];

export const episode: Episode = {
  slug: 'eternals',
  film: 'Eternals',
  year: 2021,
  title: 'Eternals (2021): The Boring Avengers | Road to Doomsday',
  source: ET,
  next: 'Loki and What If...?',
  sources: SOURCES,
  captionText: {Jow: 'Zhao', 'Tee-ah-mutt': 'Tiamut'},
  youtube: {
    description: "Eternals tried to launch a whole second Avengers team in one film, with no setup and no famous characters. For me, it should have been a TV show. This episode covers Jack Kirby's 1976 heroes, ten characters in one film, the Bollywood number, the Oscar-winning director and the worst reviews Marvel had seen, the Blade and Black Knight cameos that went nowhere, and how the MCU finally remembered the film in Captain America: Brave New World. My score is 6/10.",
    hashtags: ['Eternals', 'MCU', 'RoadToDoomsday'],
    tags: ['eternals', 'eternals review', 'eternals 2021', 'chloe zhao', 'kumail nanjiani', 'kingo bollywood', 'gemma chan', 'richard madden', 'angelina jolie', 'eternals blade', 'black knight', 'harry styles eros', 'tiamut', 'celestial island', 'brave new world', 'avengers doomsday', 'road to doomsday'],
    hi: {
      title: 'Eternals (2021): Boring Avengers | Road to Doomsday',
      description: 'Eternals ने एक ही film में Avengers जैसी दूसरी team launch करने की कोशिश की, बिना setup और बिना famous characters के. मेरे लिए ये TV show होना चाहिए था. इस episode में: Jack Kirby के 1976 के heroes, एक film में दस characters, Bollywood dance, Oscar जीतने वाली director और Marvel के अब तक के सबसे खराब reviews, Blade और Black Knight के cameos जो कहीं नहीं गए, और Captain America: Brave New World में Eternals की याद. मेरा score: 6/10.',
    },
  },
  musicCredit: '"Golden Hour", original music made for Movie Idiots. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0). Orchestral samples: VSCO 2 Community Edition by Versilian Studios and Simon Dalzell.',
  clips: {
    // Dialogue (subtitle timings, checked by Whisper).
    thanosClip: {from: '00:17:41.00', to: '00:17:46.65', line: "Why didn't you guys help fight Thanos? / Or any war? / Or all the other terrible things throughout history?"},
    avengersClip: {from: '00:54:10.50', to: '00:54:15.40', line: 'So, now that Captain Rogers and Iron Man are both gone, / who do you think is gonna lead the Avengers?'},
    supermanClip: {from: '01:26:17.35', to: '01:26:23.30', line: "Dad, that's Superman! / Dad, that's Superman! / That's really funny, Jack. / That is definitely not Superman."},
    bollywoodClip: {from: '00:48:36.10', to: '00:48:40.70', line: "I'm part of the greatest dynasty / in the history of Bollywood. / Pretty impressive, right?"},
    bladeClip: {from: '02:35:32.20', to: '02:35:36.20', line: "Sure you're ready for that, Mr. Whitman?"},
    // B-roll (snapped to shot changes, frame-checked).
    sunShip: {from: '00:01:22.500', to: '00:01:28.000', broll: true},
    arishemOpen: {from: '00:01:31.165', to: '00:01:36.665', broll: true},
    mesopotamia: {from: '00:02:42.695', to: '00:02:48.195', broll: true},
    deviantAttack: {from: '00:03:55.226', to: '00:04:00.726', broll: true},
    domoArrive: {from: '00:05:00.833', to: '00:05:06.333', broll: true},
    teamClose: {from: '00:05:52.500', to: '00:05:58.000', broll: true},
    teamLine: {from: '00:06:02.500', to: '00:06:08.000', broll: true},
    londonDawn: {from: '00:07:15.468', to: '00:07:18.614', broll: true},
    babylonAerial: {from: '00:21:42.000', to: '00:21:47.500', broll: true},
    hangingGardens: {from: '00:21:52.093', to: '00:21:55.240', broll: true},
    ajakArishem: {from: '00:22:12.500', to: '00:22:18.000', broll: true},
    arishemRed: {from: '00:22:22.500', to: '00:22:28.000', broll: true},
    phastosEngine: {from: '00:24:02.015', to: '00:24:05.703', broll: true},
    thenaMahd: {from: '00:37:32.500', to: '00:37:38.000', broll: true},
    ajakFuneral: {from: '00:38:32.500', to: '00:38:38.000', broll: true},
    druigFace: {from: '00:39:52.500', to: '00:39:58.000', broll: true},
    gilgamesh: {from: '00:41:42.500', to: '00:41:48.000', broll: true},
    bollywoodOpen: {from: '00:43:02.500', to: '00:43:08.000', broll: true},
    bollywoodLine: {from: '00:43:22.500', to: '00:43:26.780', broll: true},
    bollywoodDance: {from: '00:43:32.017', to: '00:43:37.517', broll: true},
    bollywoodSpin: {from: '00:43:42.500', to: '00:43:48.000', broll: true},
    bollywoodDuet: {from: '00:44:22.500', to: '00:44:28.000', broll: true},
    kingoMirror: {from: '00:45:32.500', to: '00:45:38.000', broll: true},
    gilgaDoor: {from: '00:50:22.500', to: '00:50:25.490', broll: true},
    dinnerKingo: {from: '00:53:22.500', to: '00:53:28.000', broll: true},
    dinnerIkaris: {from: '00:54:21.749', to: '00:54:27.249', broll: true},
    earthBurn: {from: '00:57:52.500', to: '00:57:58.000', broll: true},
    forge: {from: '01:00:54.684', to: '01:00:56.912', broll: true},
    arishemHand: {from: '01:02:12.500', to: '01:02:18.000', broll: true},
    gilgaDeath: {from: '01:22:02.500', to: '01:22:08.000', broll: true},
    phastosPair: {from: '01:26:12.500', to: '01:26:18.000', broll: true},
    phastosKiss: {from: '01:29:42.500', to: '01:29:48.000', broll: true},
    uniMind: {from: '01:33:52.618', to: '01:33:58.118', broll: true},
    canyon: {from: '01:43:02.751', to: '01:43:05.021', broll: true},
    ikarisEyes: {from: '01:56:32.500', to: '01:56:36.749', broll: true},
    threeHeroes: {from: '01:57:52.500', to: '01:57:58.000', broll: true},
    eruption: {from: '01:58:22.295', to: '01:58:25.190', broll: true},
    tiamutIsland: {from: '02:07:23.377', to: '02:07:27.315', broll: true},
    tiamutRise: {from: '02:08:01.582', to: '02:08:05.228', broll: true},
    tiamutHand: {from: '02:11:15.692', to: '02:11:19.839', broll: true},
    sersiGold: {from: '02:11:24.910', to: '02:11:26.721', broll: true},
    tiamutFrozen: {from: '02:11:32.500', to: '02:11:36.022', broll: true},
    beachTiamut: {from: '02:15:24.149', to: '02:15:25.960', broll: true},
    domoLeaves: {from: '02:18:12.500', to: '02:18:14.420', broll: true},
    kirbyCredit: {from: '02:23:42.500', to: '02:23:48.000', broll: true},
    pip: {from: '02:26:52.500', to: '02:26:58.000', broll: true},
    eros: {from: '02:27:12.500', to: '02:27:18.000', broll: true},
    daneStudy: {from: '02:34:32.500', to: '02:34:38.000', broll: true},
    ebonyBox: {from: '02:35:02.500', to: '02:35:08.000', broll: true},
    ebonyBlade: {from: '02:35:22.500', to: '02:35:28.000', broll: true},
    daneLook: {from: '02:35:32.500', to: '02:35:36.044', broll: true},
    thenaParty: {from: '00:25:52.500', to: '00:25:58.000', broll: true},
    ikarisIntro: {from: '00:02:32.500', to: '00:02:38.000', broll: true},
    daneClass: {from: '00:08:12.500', to: '00:08:18.000', broll: true},
    sersiClass: {from: '00:08:32.500', to: '00:08:38.000', broll: true},
    phastosHome: {from: '01:26:02.190', to: '01:26:06.545', broll: true},
    phastosHusband: {from: '01:29:02.500', to: '01:29:08.000', broll: true},
    makkari: {from: '01:32:12.500', to: '01:32:18.000', broll: true},
    volcanoIsland: {from: '01:54:51.417', to: '01:54:55.106', broll: true},
    ikarisCliff: {from: '01:55:03.596', to: '01:55:08.869', broll: true},
    erosSmile: {from: '02:27:52.500', to: '02:27:58.000', broll: true},
    ikarisLaser: {from: '01:55:50.977', to: '01:55:54.457', broll: true},
    ikarisSun: {from: '02:13:42.422', to: '02:13:45.401', broll: true},
    daneSersiPark: {from: '02:20:14.230', to: '02:20:19.730', broll: true},
    daneFall: {from: '02:21:50.827', to: '02:21:56.327', broll: true},
    storm: {from: '02:21:42.500', to: '02:21:48.000', broll: true},
    // Continuation shots (the footage right after the base clip), added by the re-timing pass.
    domoArrive2: {from: '00:05:06.383', to: '00:05:07.450', broll: true},
    tiamutFrozen2: {from: '02:11:36.072', to: '02:11:37.883', broll: true},
    ikarisLaser2: {from: '01:55:54.507', to: '01:55:57.094', broll: true},
    forge2: {from: '01:00:56.962', to: '01:01:00.367', broll: true},
    phastosHome2: {from: '01:26:06.595', to: '01:26:07.187', broll: true},
    sersiGold2: {from: '02:11:26.931', to: '02:11:27.927', broll: true},
    tiamutIsland2: {from: '02:07:27.365', to: '02:07:29.594', broll: true},
    canyon2: {from: '01:43:05.071', to: '01:43:10.001', broll: true},
    teamClose2: {from: '00:05:58.050', to: '00:06:01.083', broll: true},
    beachTiamut2: {from: '02:15:26.010', to: '02:15:28.599', broll: true},
    domoLeaves2: {from: '02:18:14.470', to: '02:18:16.550', broll: true},
    eros2: {from: '02:27:18.050', to: '02:27:19.117', broll: true},
    tiamutRise2: {from: '02:08:05.278', to: '02:08:05.869', broll: true},
  },
  beats: [
    {clip: 'thanosClip'},

    {chapter: 'Cold open', say: "Fair question. Ten immortal heroes lived on Earth for seven thousand years. Twenty-five films came before this one, and none of them showed these ten heroes. Then Marvel asked us to care about all ten, in one movie.", shots: [{broll: 'teamLine'}, {broll: 'mesopotamia', at: 'seven'}, {broll: 'domoArrive', at: 'Twenty-five'}, {broll: 'domoArrive2', at: "asked"}, {broll: 'teamClose', at: 'care'}]},

    {say: "This is Eternals, from twenty twenty-one, the twenty-sixth film in the Marvel Cinematic Universe.", shots: [{card: 'title'}, {card: 'numbers', items: [{value: '26', label: 'MCU film'}], at: 'twenty-sixth'}]},

    {say: "My verdict is six out of ten. For me, this was Marvel's attempt to start one more team like the Avengers, with no setup and no famous characters. And it should have been a TV show. I will show you why.", shots: [{card: 'score', score: '6', reasons: [], cons: ['No setup', 'No famous characters', 'Should have been a TV show']}, {broll: 'threeHeroes', at: 'team'}, {mascot: {pose: 'shrug', expression: 'skeptic', bubble: 'A TV show?'}, at: 'TV'}]},

    {say: "So here is the case. A team with no setup. Ten heroes with no room to breathe. What the critics said. And how the MCU went quiet about this film, until a Captain America movie.", shots: [{broll: 'sunShip'}, {card: 'steps', title: 'The case', items: [{year: '1', text: 'No setup'}, {year: '10', text: 'No room to breathe'}, {year: '48%', text: 'The critics'}, {year: 'Cap 4', text: 'The silence'}], at: 'case'}, {broll: 'tiamutFrozen', at: 'quiet'}]},

    {chapter: 'No setup', say: "The Avengers had a run-up. Iron Man, The Incredible Hulk, Iron Man 2, Thor and Captain America. Five films in four years before the team met. Eternals had none of that. Jack Kirby created them in nineteen seventy-six, but they were never household names like the Avengers.", shots: [{broll: 'teamLine'}, {card: 'steps', title: 'The Avengers run-up', items: [{year: '2008', text: 'Iron Man, The Incredible Hulk'}, {year: '2010', text: 'Iron Man 2'}, {year: '2011', text: 'Thor, Captain America'}, {year: '2012', text: 'The Avengers'}], at: 'Iron'}, {image: 'comic-eternals-1-1976', at: 'Kirby'}, {broll: 'kirbyCredit', at: 'household'}]},

    {say: "Kevin Feige announced the film in April twenty eighteen, and that September, Marvel hired Chloe Jow to direct. Feige described the film as a very bold and very ambitious sprawling seven thousand year story of humanity and our place in the cosmos. Seven thousand years. Hold on to that number. Years later, Jow said the film was not high on Marvel's priority list. It was only on their list of potential players.", shots: [{image: 'portrait-kevin-feige'}, {image: 'portrait-chloe-zhao', at: 'September'}, {evidence: {kind: 'quote', text: 'a very bold and very ambitious sprawling 7,000-year story of humanity and our place in the cosmos', who: 'Kevin Feige', role: 'on the film', source: 'Variety, 2021'}, at: 'bold'}, {broll: 'arishemOpen', at: 'Hold'}, {evidence: {kind: 'quote', text: 'Eternals was not high on their priority list ... it [was] only on their list of potential players.', who: 'Chloé Zhao', role: 'January 2026'}, at: 'Years'}]},

    {say: "The cast had stars. Angelina Jolie, Salma Hayek, Richard Madden, Kit Harington, and Gemma Chan, who had already played Minn-Erva in Captain Marvel. Famous actors, yes. Famous characters, no.", shots: [{image: 'portrait-angelina-jolie'}, {broll: 'thenaParty', at: 'Salma'}, {broll: 'ikarisIntro', at: 'Richard'}, {broll: 'daneClass', at: 'Kit'}, {broll: 'sersiClass', at: 'Gemma'}, {card: 'list', title: 'Famous?', items: ['Actors: yes', 'Characters: no'], at: 'Famous'}]},

    {say: "So this film had to do in two and a half hours what the Avengers did in five films. Even the Eternals know which team is the real one.", shots: [{broll: 'dinnerKingo'}, {broll: 'dinnerIkaris', at: 'Even'}]},

    {clip: 'avengersClip'},

    {say: "They talk about the Avengers over dinner. Ikaris is the real problem. He flies, he shoots beams from his eyes, and he is the strongest of the group. Sound familiar? When a kid sees him, he does not even think of Marvel.", shots: [{broll: 'gilgaDoor'}, {broll: 'ikarisLaser', at: 'Ikaris'}, {broll: 'ikarisLaser2', at: "beams"}, {broll: 'ikarisSun', at: 'strongest'}, {mascot: {pose: 'point', expression: 'wink', bubble: 'Bootleg Avengers'}, at: 'Sound'}]},

    {clip: 'supermanClip'},

    {chapter: 'No room to breathe', say: "Now the bigger problem. The film runs two hours and thirty-six minutes, across seven thousand years, from Mesopotamia and Babylon to present-day London. Ten heroes, each with a power, a past and a secret. For me, that is too much for one movie. The characters feel dragged down, and at times they are too hard to follow.", shots: [{broll: 'babylonAerial'}, {card: 'numbers', items: [{value: '156 min', label: 'Runtime'}, {value: '7,000', label: 'Years of story'}, {value: '10', label: 'Heroes'}], at: 'two'}, {broll: 'hangingGardens', at: 'Babylon'}, {broll: 'londonDawn', at: 'London'}, {broll: 'phastosEngine', at: 'power'}, {broll: 'thenaMahd', at: 'secret'}, {broll: 'druigFace', at: 'dragged'}]},

    {say: "Look at Ajak, the leader. Her body turns up about half an hour in. Gilgamesh gets a few scenes, and then he is gone too. Phastos has a husband, a son and a whole history of guilt, in a few minutes. That is a full season of stories, squeezed into one film. Only one of them gets real room.", shots: [{broll: 'ajakArishem'}, {broll: 'ajakFuneral', at: 'body'}, {broll: 'gilgamesh', at: 'Gilgamesh'}, {broll: 'gilgaDeath', at: 'gone'}, {broll: 'phastosPair', at: 'Phastos'}, {broll: 'phastosKiss', at: 'son'}, {broll: 'uniMind', at: 'season'}]},

    {say: "Kingo is the one hero who gets room for a big scene. He is a Bollywood star, and the film gives him a whole dance number.", shots: [{broll: 'bollywoodOpen'}, {broll: 'bollywoodLine', at: 'Bollywood'}, {broll: 'bollywoodDance', at: 'dance'}]},

    {clip: 'bollywoodClip'},

    {say: "Kumail Nanjiani says he was not a dancer, and that Jow talked him into the scene. Then he trained for months to get it right.", shots: [{broll: 'bollywoodSpin'}, {image: 'portrait-kumail-nanjiani', at: 'Jow'}, {broll: 'bollywoodDuet', at: 'trained'}]},

    {say: "But a TV show was never a crazy idea. Before the film, Oscar-winning writer John Ridley was developing an Eternals series for Marvel Television. It was shelved. Ridley later said, my version was the good version.", shots: [{broll: 'forge'}, {broll: 'forge2', at: "idea"}, {card: 'list', title: 'The road not taken', items: ['Eternals TV series', 'John Ridley', 'Shelved'], at: 'Ridley'}, {evidence: {kind: 'quote', text: 'My version was the good version.', who: 'John Ridley', role: 'on his Eternals series'}, at: 'later'}]},

    {say: "Even the firsts get only a few minutes each. Phastos is the first openly gay superhero in an MCU film, and Makkari, played by Lauren Ridloff, is the MCU's first deaf superhero. The shoot also left the studio. Filming ran from July twenty nineteen to February twenty twenty, from Pinewood Studios to the Canary Islands, where the crew was reportedly evacuated after an old explosive device turned up near the set.", shots: [{broll: 'phastosHome'}, {broll: 'phastosHome2', at: "openly"}, {broll: 'phastosHusband', at: 'gay'}, {broll: 'makkari', at: 'Makkari'}, {broll: 'volcanoIsland', at: 'shoot'}, {card: 'steps', title: 'The shoot', items: [{year: 'Jul 2019', text: 'Pinewood Studios'}, {year: 'Canary Islands', text: 'Real locations'}, {year: 'Feb 2020', text: 'Wrapped'}], at: 'Filming'}, {broll: 'ikarisCliff', at: 'evacuated'}]},

    {chapter: 'The story', say: "The story, in short. The Celestial Arishem sent the Eternals to protect humans from the Deviants. The twist is that Earth is an egg. A Celestial called Tee-ah-mutt is growing inside it, and when it hatches, everyone dies. Ikaris already knew the truth. Meanwhile, Sersi's human boyfriend, Dane Whitman, mostly waits in London. Sersi stops it by turning Tee-ah-mutt to stone, a frozen Celestial rising out of the Indian Ocean. Remember that statue. It comes back, years later. But first, the critics.", shots: [{broll: 'arishemRed'}, {broll: 'deviantAttack', at: 'Deviants'}, {broll: 'earthBurn', at: 'egg'}, {broll: 'arishemHand', at: 'Tee-ah-mutt'}, {broll: 'eruption', at: 'hatches'}, {broll: 'ikarisEyes', at: 'Ikaris'}, {broll: 'daneSersiPark', at: 'boyfriend'}, {broll: 'sersiGold', at: 'stops'}, {broll: 'sersiGold2', at: "stone"}, {broll: 'tiamutHand', at: 'frozen'}, {broll: 'tiamutIsland', at: 'Remember'}, {broll: 'tiamutIsland2', at: "the"}]},

    {say: "If you also had to pause this film to remember who is who, you are in the right place. Subscribe, and I will keep the names straight all the way to Doomsday.", shots: [{card: 'subscribe'}, {mascot: {pose: 'thumbsUp', expression: 'wink', bubble: 'Who is who?'}, at: 'Subscribe'}]},

    {chapter: 'The critics', say: "Here is the strange part. In April twenty twenty-one, Chloe Jow won the Oscar for Best Director, for Nomadland. Six months later, Eternals came out, and became the first MCU film rated rotten on Rotten Tomatoes.", shots: [{image: 'portrait-chloe-zhao'}, {card: 'steps', title: 'Same director', items: [{year: 'Apr 2021', text: 'Oscar, Best Director'}, {year: 'Nov 2021', text: 'Eternals'}], at: 'Oscar'}, {broll: 'canyon', at: 'Six'}, {broll: 'canyon2', at: "and"}]},

    {say: "Forty-eight percent from critics, and a B grade from CinemaScore audiences, the lowest for any MCU film at that point. It opened to seventy-one million dollars, the lowest Marvel opening since Ant-Man in twenty fifteen, and finished at about four hundred and two million worldwide. Kumail Nanjiani later talked about the reaction on a podcast. He said, it, like, shattered me too much. The film was out. The question was what the MCU would do with ten new heroes.", shots: [{card: 'numbers', items: [{value: '48%', label: 'Rotten Tomatoes'}, {value: 'B', label: 'CinemaScore'}]}, {card: 'numbers', items: [{value: '$71.3M', label: 'Opening weekend'}, {value: '$402M', label: 'Worldwide'}], at: 'opened'}, {broll: 'kingoMirror', at: 'Kumail'}, {evidence: {kind: 'quote', text: 'It, like, shattered me too much.', who: 'Kumail Nanjiani', role: 'on the reaction, 2025'}, at: 'shattered'}]},

    {chapter: 'My take', say: "So, my take. Six out of ten. This was Marvel trying to bootstrap one more team like the Avengers, without setup and without famous characters. It was too long for a movie. As a TV show, these characters would have had breathing room. Here, they feel dragged down, and they are too hard to follow at times.", shots: [{card: 'score', score: '6', reasons: [], cons: ['No setup, no famous characters', 'Too long for a movie', 'Too hard to follow at times']}, {broll: 'teamClose', at: 'bootstrap'}, {broll: 'teamClose2', at: "was"}, {broll: 'beachTiamut', at: 'TV'}, {broll: 'beachTiamut2', at: "had"}, {broll: 'domoLeaves', at: 'dragged'}, {broll: 'domoLeaves2', at: "follow"}]},

    {chapter: 'What happened next', say: "The film ends on two big promises. Harry Styles shows up as Eros, the brother of Thanos, with Pip the troll. And Dane Whitman opens a box holding the Ebony Blade, while a voice asks if he is ready. That voice is Mahershala Ali, as Blade.", shots: [{broll: 'eros'}, {broll: 'pip', at: 'Pip'}, {broll: 'daneStudy', at: 'Dane'}, {broll: 'ebonyBox', at: 'Ebony'}, {image: 'portrait-mahershala-ali', at: 'Mahershala'}]},

    {clip: 'bladeClip'},

    {say: "For me, both cameos were wasted. Mahershala Ali was announced as Blade back in July twenty nineteen. Two directors left, and in October twenty twenty-four the film lost its release date. In twenty twenty-six, Ali was asked if Blade was any closer. His answer: not with me. Kit Harington has said Marvel's plans for the Black Knight never happened. As far as I can tell, Eros has not come back either. In twenty twenty-two, Feige said the adventures of Eros and Pip were very exciting for Marvel. We are still waiting. In July twenty twenty-four, Kevin Feige said there are no immediate plans for a sequel to Eternals.", shots: [{broll: 'daneLook'}, {card: 'steps', title: 'Blade', items: [{year: 'Jul 2019', text: 'Ali announced'}, {year: 'Oct 2024', text: 'Release date pulled'}, {year: '2026', text: '"Not with me"'}], at: 'Mahershala'}, {broll: 'daneFall', at: 'directors'}, {broll: 'storm', at: 'release'}, {evidence: {kind: 'quote', text: 'Not with me.', who: 'Mahershala Ali', role: 'asked about Blade, July 2026'}, at: 'answer'}, {broll: 'ebonyBlade', at: 'Kit'}, {broll: 'erosSmile', at: 'Eros'}, {evidence: {kind: 'quote', text: 'The adventures of Eros and Pip is something that is very exciting for us.', who: 'Kevin Feige', role: 'Comic-Con, July 2022'}, at: 'Feige'}, {broll: 'pip', at: 'waiting'}, {evidence: {kind: 'quote', text: 'There are no immediate plans for Eternals 2.', who: 'Kevin Feige', role: 'Inverse, July 2024'}, at: 'Kevin'}]},

    {say: "For years, the MCU largely ignored this film. That changed in Captain America: Brave New World, in twenty twenty-five. Remember the frozen Celestial? It is now Celestial Island, and it holds a new metal, adamantium. Brave New World's final fight was first planned on Tee-ah-mutt's remains, but that was reworked. So that is how the MCU finally talked about Eternals. As a rock with a mine on it.", shots: [{broll: 'tiamutFrozen'}, {broll: 'tiamutFrozen2', at: "That"}, {image: 'poster-brave-new-world', at: 'Captain'}, {broll: 'tiamutRise', at: 'Celestial'}, {broll: 'tiamutRise2', at: "new"}, {card: 'numbers', items: [{value: 'Adamantium', label: 'Found on Celestial Island'}], at: 'adamantium'}, {mascot: {pose: 'shrug', expression: 'skeptic', bubble: 'Just a rock?'}, at: 'rock'}]},

    {say: "And on the road to Doomsday, there is no Eternal in the announced cast. Ten heroes came, and the road went around them.", shots: [{image: 'doom-teaser-poster'}, {card: 'doom', lines: ['Eternals: ten heroes, no setup', 'Tiamut: now Celestial Island', 'Doomsday: no Eternals in the cast'], at: 'Ten'}]},

    {say: "Next on the road, Loki, What If, and the multiverse rulebook. Like this one if you also forgot half of these names, share it with a friend who is still waiting for Eros, and I will see you there.", shots: [{card: 'next'}, {card: 'outro', at: 'Like'}]},
    {hold: 22, shots: [{card: 'endscreen'}]},
  ],
};

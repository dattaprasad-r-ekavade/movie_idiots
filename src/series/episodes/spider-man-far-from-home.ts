// Road to Doomsday: Spider-Man: Far From Home (2019). English long-form revisit, 1920x1080.
// Thesis episode: the owner's 9/10 verdict (26 Nov 2026, Reviews row 23) is stated near the start and revisited in My take.
// Thumbnail promise: "SPIDEY: A ROM-COM? ft. MYSTERIO". The cold open and the Eurotrip chapter pay it off.
// DRAFT 1 (narration only). Dialogue clip times come from the Whisper transcript
// (projects/series/_transcripts/spider-man-far-from-home.srt) and must be confirmed with frame grabs.
// B-roll ids in `shots` are placeholders for the clip pass: each needs an entry in `clips` (6 s or less).
// Image keys need the ledger in public/series/spider-man-far-from-home/images/images.json.
import type {Episode} from '../types';

const FFH = 'D:/Movies/MCU/Spider-Man - Far From Home (2019).mkv';

export const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/Spider-Man:_Far_From_Home', note: 'Credits, MCU position, Watts "con man movie", Mysterio choice and design, filming places and working title, title reveal, Illusion Battle and Tower Bridge VFX, Elementals, plot, credits scenes, Jameson, first billion-dollar Spider-Man film, Skyfall record, CinemaScore.'},
  {url: 'https://www.boxofficemojo.com/title/tt6320628/', note: 'Domestic opening, budget, original-release and all-releases worldwide totals.'},
  {url: 'https://www.rottentomatoes.com/m/spider_man_far_from_home', note: 'Tomatometer 91% and the critics consensus ("teen romance and superhero action").'},
  {url: 'https://www.bollywoodhungama.com/movie/spider-man-far-from-home-english/box-office/', note: 'India release 4 July 2019, opening weekend 46.66 cr and lifetime 86.11 cr (approximate).'},
  {url: 'https://www.bfi.org.uk/sight-and-sound/reviews/spider-man-far-from-home-review-insider-japery-daffy-humour', note: 'Kim Newman review: Holland as "the nicest guy in the Marvel Universe".'},
  {url: 'https://www.theringer.com/movies/2019/6/28/19102822/spider-man-far-from-home-review-tom-holland-marvel', note: 'Adam Nayman review: the Holland films as "swift and streamlined models with their own buoyancy".'},
  {url: 'https://fortune.com/2019/08/21/spider-man-mcu-sony-disney-deal-collapse/', note: 'August 2019 deal collapse: Disney asked for 50/50 co-financing, Sony offered the existing terms, Disney refused.'},
  {url: 'https://fortune.com/2019/09/27/spider-man-officially-back-marvel-cinematic-universe/', note: 'New deal on 27 Sep 2019 and the Feige quote.'},
  {url: 'https://en.wikipedia.org/wiki/Spider-Man_in_film', note: 'No Way Home plot set-up and its worldwide total.'},
  {url: 'https://en.wikipedia.org/wiki/Spider-Man:_Brand_New_Day', note: 'Brand New Day: a world that has forgotten Peter Parker; set before Doomsday.'},
];

export const episode: Episode = {
  slug: 'spider-man-far-from-home',
  film: 'Spider-Man: Far From Home',
  year: 2019,
  title: "Spider-Man: Far From Home (2019): Mysterio's Big Con | Road to Doomsday",
  source: FFH,
  next: 'The Shows You Skipped',
  sources: SOURCES,
  youtube: {
    description: "Spider-Man: Far From Home looks like a teen rom-com on a school trip to Europe. Underneath, it is a con-man movie, and Mysterio is the con. This episode covers how Marvel built a villain whose real power is lying, the illusion fight, the Eurotrip as the rom-com cover, the two end scenes that expose Peter and swap Nick Fury for Talos, the Sony-Disney split, and the road to No Way Home, Brand New Day and Avengers: Doomsday. My score is 9/10: a lovely Eurotrip movie, engaging and brilliant, and this form of Mysterio works perfectly in the MCU and raises the stakes at the end. My one weak spot: the Talos twist changes the whole Nick Fury thing.",
    hashtags: ['SpiderMan', 'FarFromHome', 'RoadToDoomsday'],
    tags: ['spider-man far from home', 'far from home review', 'spider-man far from home 2019', 'mysterio', 'jake gyllenhaal mysterio', 'mysterio illusion scene', 'far from home ending explained', 'far from home post credits', 'talos nick fury twist', 'j jonah jameson far from home', 'peter parker identity reveal', 'sony disney spider-man deal', 'spider-man no way home', 'spider-man brand new day', 'avengers doomsday', 'road to doomsday', 'mcu in order'],
    hi: {
      title: 'Spider-Man: Far From Home (2019): Mysterio का बड़ा धोखा | Road to Doomsday',
      description: 'Spider-Man: Far From Home ऊपर से एक teen rom-com लगती है, Europe का school trip. पर असल में ये एक con-man movie है, और Mysterio ही वो con है. इस episode में: Mysterio कैसे बना, illusion fight, दोनों end scenes, Sony-Disney की लड़ाई, और No Way Home, Brand New Day और Avengers: Doomsday तक का रास्ता. मेरा score: 9/10.',
    },
  },
  musicCredit: '"Golden Hour", original music made for Movie Idiots. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0). Orchestral samples: VSCO 2 Community Edition by Versilian Studios and Simon Dalzell.',
  clips: {
    // Dialogue times from the film's embedded English subtitles.
    // Peter tells Ned his plan (the film's own audio confirms the line).
    dahliaPlan: {from: '00:04:24.95', to: '00:04:29.00', line: "So I'm gonna buy her a black dahlia necklace"},
    needVacation: {from: '00:10:08.28', to: '00:10:10.40', line: 'No, I just really need this vacation.'},
    nextIronMan: {from: '00:59:31.19', to: '00:59:34.40', line: 'Right, so the world needs the next Iron Man.'},
    illusionTech: {from: '01:03:05.61', to: '01:03:08.00', line: 'Powerful illusions, real damage, worked like a charm.'},
    elementalsFake: {from: '01:09:37.84', to: '01:09:41.10', line: 'Wait, does that mean that...? / The Elementals are fake?'},
    realName: {from: '01:59:18.19', to: '01:59:21.20', line: "Spider-Man's name is Peter Parker."},
    // B-roll: picked from shot-change detection and frame grabs (projects/series/spider-man-far-from-home/clip-check.jpg).
    // A water taxi carries the class across the Venice lagoon.
    busTripEurope: {from: '00:16:16.76', to: '00:16:22.26', broll: true},
    // Peter lays out his Europe plan to Ned at school.
    necklacePlan: {from: '00:05:04.46', to: '00:05:09.96', broll: true},
    // MJ at the Prague opera.
    mjNotices: {from: '00:48:18.00', to: '00:48:23.00', broll: true},
    // Mysterio flies over Venice in his fishbowl helmet.
    mysterioArrives: {from: '00:22:20.64', to: '00:22:23.75', broll: true},
    // A Venice canal seen from the water.
    veniceCanal: {from: '00:17:44.16', to: '00:17:49.66', broll: true},
    // Mysterio emerges from green smoke in Venice.
    mysterioHover: {from: '00:24:46.00', to: '00:24:51.00', broll: true},
    // Peter on the Venice waterfront.
    peterOnBridge: {from: '00:18:48.10', to: '00:18:53.60', broll: true},
    // Fury's briefing room: holograms of the Elementals.
    furyBriefing: {from: '00:31:57.50', to: '00:32:03.00', broll: true},
    // Beck in Fury's base.
    beckSmiles: {from: '00:31:17.50', to: '00:31:23.00', broll: true},
    // The school "In Memoriam" tribute shows Tony Stark.
    peterTonyMural: {from: '00:02:31.00', to: '00:02:36.00', broll: true},
    // Beck and Peter talk at the Prague bar.
    beckAndPeterBar: {from: '00:57:27.50', to: '00:57:33.00', broll: true},
    // Beck rallies his team: Mysterio will be the greatest hero.
    beckCapeFlourish: {from: '01:04:05.00', to: '01:04:11.00', broll: true},
    // Beck's team at the bar after Peter leaves.
    beckTeamBar: {from: '01:01:07.50', to: '01:01:13.00', broll: true},
    // Beck in the Mysterio suit at the Prague briefing.
    mysterioSuitClose: {from: '00:43:57.50', to: '00:43:59.80', broll: true},
    // Mysterio's fishbowl helmet at the carnival.
    mysterioHelmetOn: {from: '00:54:42.42', to: '00:54:46.56', broll: true},
    // The illusion begins: green smoke around Spider-Man.
    illusionStart: {from: '01:18:17.50', to: '01:18:23.00', broll: true},
    // The illusion: Spider-Man inside a blue digital storm.
    illusionGraves: {from: '01:19:19.50', to: '01:19:25.00', broll: true},
    // Spider-Man faces an illusion figure.
    illusionGiantMysterio: {from: '01:19:47.50', to: '01:19:53.00', broll: true},
    // Spider-Man falls inside a snow globe illusion.
    illusionFalling: {from: '01:20:37.33', to: '01:20:42.83', broll: true},
    // Beck directs his drones: the man running the illusion.
    illusionTrainHit: {from: '01:21:50.35', to: '01:21:54.85', broll: true},
    // A boat passes Santa Maria della Salute in Venice.
    veniceArrival: {from: '00:16:27.50', to: '00:16:33.00', broll: true},
    // MJ smiles beside Peter in Venice.
    peterMjVenice: {from: '00:19:21.09', to: '00:19:26.40', broll: true},
    // Fury's bus waits for the class in Venice.
    furyHijacks: {from: '00:35:05.14', to: '00:35:10.64', broll: true},
    // The Water Elemental bursts out of a canal.
    waterElemental: {from: '00:20:05.28', to: '00:20:10.78', broll: true},
    // The Fire Elemental at the Prague carnival.
    fireElementalPrague: {from: '00:50:58.36', to: '00:51:03.86', broll: true},
    // MJ holds the drone projector.
    mjProjector: {from: '01:09:00.06', to: '01:09:04.50', broll: true},
    // Beck's drone fleet, the source of the illusions.
    projectorReveal: {from: '01:11:07.50', to: '01:11:13.00', broll: true},
    // Peter and MJ at the London airport.
    peterSmilesMj: {from: '01:52:18.33', to: '01:52:23.83', broll: true},
    // An explosion on Tower Bridge.
    towerBridgeFight: {from: '01:42:46.13', to: '01:42:51.53', broll: true},
    // MJ hugs Peter after the Tower Bridge fight.
    peterMjTowerBridge: {from: '01:49:13.00', to: '01:49:18.50', broll: true},
    // J. Jonah Jameson on the Daily Bugle screen.
    jamesonScreen: {from: '01:58:46.38', to: '01:58:50.82', broll: true},
    // Beck's doctored video on a Times Square screen.
    jamesonBroadcast: {from: '01:58:20.15', to: '01:58:25.00', broll: true},
    // MJ and the crowd watch the broadcast.
    peterShocked: {from: '01:58:37.50', to: '01:58:43.00', broll: true},
    // Beck lies dying on Tower Bridge.
    beckDies: {from: '01:48:08.79', to: '01:48:12.64', broll: true},
    // "Fury" and "Hill" drive in the post-credits scene.
    furyHillCar: {from: '02:07:25.27', to: '02:07:30.77', broll: true},
    // Talos revealed behind the wheel.
    talosReveal: {from: '02:08:00.00', to: '02:08:05.50', broll: true},
    // The real Fury on a Skrull spaceship.
    furySpaceship: {from: '02:08:37.50', to: '02:08:43.00', broll: true},
    // Spider-Man on Tower Bridge with the London skyline.
    webSwingLondon: {from: '01:42:58.02', to: '01:43:03.52', broll: true},
    // Filler b-roll for long cards (picked from shot-change detection).
    poolBridgeDrones: {from: '01:39:02.49', to: '01:39:05.93', broll: true},
    poolLondonCrowd: {from: '01:40:21.23', to: '01:40:26.73', broll: true},
    poolTowerBridgeView: {from: '01:51:24.40', to: '01:51:29.90', broll: true},
    poolPragueNight: {from: '00:41:57.94', to: '00:42:03.44', broll: true},
    poolStealthSuit: {from: '01:15:48.97', to: '01:15:52.20', broll: true},
    poolBerlinOffice: {from: '01:16:59.46', to: '01:17:04.96', broll: true},
    poolNYCSkyline: {from: '01:54:15.57', to: '01:54:21.07', broll: true},
    poolSwingNYC: {from: '01:55:17.96', to: '01:55:23.46', broll: true},
    poolCarnival: {from: '00:50:19.15', to: '00:50:24.65', broll: true},
    // Continuation shots added by the re-timing pass (the shot after the base clip).
    beckAndPeterBar2: {from: '00:57:33.05', to: '00:57:38.55', broll: true},
    beckCapeFlourish2: {from: '01:04:11.05', to: '01:04:16.55', broll: true},
    illusionFalling2: {from: '01:20:42.88', to: '01:20:48.38', broll: true},
    jamesonBroadcast2: {from: '01:58:25.05', to: '01:58:30.55', broll: true},
    mjProjector2: {from: '01:09:04.55', to: '01:09:10.05', broll: true},
    mysterioHelmetOn2: {from: '00:54:46.61', to: '00:54:52.11', broll: true},
    mysterioHover2: {from: '00:24:51.05', to: '00:24:56.55', broll: true},
    peterMjVenice2: {from: '00:19:26.45', to: '00:19:31.95', broll: true},
    poolBridgeDrones2: {from: '01:39:05.98', to: '01:39:11.48', broll: true},
    poolBridgeDrones3: {from: '01:39:11.53', to: '01:39:17.03', broll: true},
    poolLondonCrowd2: {from: '01:40:26.78', to: '01:40:32.28', broll: true},
    poolTowerBridgeView2: {from: '01:51:29.95', to: '01:51:35.45', broll: true},
    poolTowerBridgeView3: {from: '01:51:35.50', to: '01:51:41.00', broll: true},
    talosReveal2: {from: '02:08:05.55', to: '02:08:11.05', broll: true},
  },
  beats: [
    {chapter: 'Cold open', say: "Spider-Man: Far From Home looks like a rom-com. A school trip to Europe. A boy with a plan for a girl.", shots: [{broll: 'busTripEurope'}, {broll: 'necklacePlan', at: 'boy'}]},

    {clip: 'dahliaPlan'},

    {say: "But the most dangerous man in this rom-com is the one who helps Peter. He wears a fishbowl on his head, and he turns the love story into a cover story.", shots: [{broll: 'mjNotices'}, {broll: 'mysterioArrives', at: 'helps'}, {mascot: {pose: 'shrug', expression: 'wink', bubble: 'A rom-com?'}, at: 'love'}]},

    {say: "This is Spider-Man: Far From Home, the twenty nineteen sequel to Homecoming, and the twenty-third film in the Marvel Cinematic Universe.", shots: [{card: 'title'}, {card: 'numbers', items: [{value: '23', label: 'MCU film'}], at: 'twenty-third'}]},

    {say: "My verdict is nine out of ten. For me, it is a lovely Eurotrip movie, and it feels engaging and brilliant. Mysterio is a big part of why it works. This form of Mysterio fits the Marvel universe perfectly, and he raises the stakes at the end. So here is my case: the romance is the disguise, and the con is the movie.", shots: [{"card":"score","score":"9","reasons":["Lovely Eurotrip","Mysterio fits the MCU","Stakes at the end"],"cons":["The Fury twist"]},{"broll":"veniceCanal","at":"Eurotrip"},{"broll":"mysterioHover","at":"Mysterio"},{"broll":"mysterioHover2","at":"perfectly"},{"card":"list","title":"The case","items":["Romance is the disguise","The con is the movie"],"at":"here"}]},

    {say: "I will prove it in four moves. How Marvel built a villain whose real power is lying. The fight that turns into a cartoon. The Europe trip, which is the rom-com disguise. And the two end scenes, which take away everything Peter has, plus my one weak spot.", shots: [{"broll":"peterOnBridge"},{"card":"steps","title":"The route","items":[{"year":"Beck","text":"A villain who lies"},{"year":"Illusion","text":"The cartoon fight"},{"year":"Europe","text":"The rom-com cover"},{"year":"Credits","text":"The stakes"}],"at":"How"},{"broll":"poolBridgeDrones","at":"a"},{"broll":"poolBridgeDrones2","at":"that"},{"broll":"poolBridgeDrones3","at":"end"},{"mascot":{"pose":"point","expression":"skeptic","bubble":"One weak spot"},"at":"plus"}]},

    {chapter: 'A con-man movie', say: "Director Jon Watts did not pitch this as a romance. He called it a con man movie, with, in his words, so many layers of deception. That changes how you watch the first hour. Every scene where someone helps Peter is a scene where someone might be lying to him.", shots: [{image: 'portrait-jon-watts'}, {evidence: {kind: 'quote', text: 'so many layers of deception', who: 'Jon Watts', role: 'Director'}, at: 'con'}, {broll: 'furyBriefing', at: 'That'}, {broll: 'beckSmiles', at: 'Every'}]},

    {say: "Mysterio was picked for good reasons. He had never been in a film. In the comics, deception is his whole history. A Spider-Man who is still mourning Tony Stark is the perfect mark. The writers also saw a way to talk about fake news. One early idea even made Mysterio a Skrull in disguise.", shots: [{image: 'comic-mysterio-cover.png'}, {card: 'list', title: 'Why Mysterio', items: ['Never on film', 'Deception in the comics', 'A grieving Peter', 'Fake news'], at: 'never'}, {broll: 'peterTonyMural', at: 'mourning'}, {mascot: {pose: 'think', expression: 'skeptic', bubble: 'A Skrull Mysterio?'}, at: 'early'}]},

    {say: "Jake Jillenhall plays Quentin Beck. Watts wanted him to feel almost like the cool uncle, after Tony was the mentor. Jillenhall said Beck is manipulating everyone's love of superheroes, and that need for heroes. That is the trick. After Endgame, the world wants a new Iron Man, and Beck simply auditions for the job.", shots: [{"broll":"beckAndPeterBar"},{"broll":"beckAndPeterBar2","at":"after"},{"evidence":{"kind":"quote","text":"manipulating everyone's love of superheroes and that need for heroes","who":"Jake Gyllenhaal","role":"Quentin Beck"},"at":"manipulating"},{"broll":"beckCapeFlourish","at":"That"},{"broll":"beckCapeFlourish2","at":"and"}]},

    {clip: 'nextIronMan'},

    {say: "Look at who he really is. Beck is a former Stark Industries employee, a holographic illusions specialist fired for his unstable nature. So the villain grows out of Tony's world. Like the Vulture in Homecoming, he is a man Stark left behind. Even the costume is part of the con. Ryan Mine-erding designed it as a mix of Marvel heroes, such as Thor and Doctor Strange, with the fishbowl helmet straight from the comics. He looks like an Avenger because he is selling himself as one.", shots: [{"broll":"beckTeamBar"},{"card":"list","title":"Quentin Beck","items":["Ex Stark Industries","Illusion specialist","Fired: unstable"],"at":"former"},{"broll":"poolLondonCrowd","at":"his"},{"broll":"poolLondonCrowd2","at":"he"},{"broll":"mysterioSuitClose","at":"Even"},{"card":"list","title":"The costume","items":["A mix of heroes","Thor, Doctor Strange","Comic fishbowl"],"at":"Mine-erding"},{"broll":"mysterioHelmetOn","at":"He"},{"broll":"mysterioHelmetOn2","at":"straight"}]},

    {clip: 'illusionTech'},

    {chapter: 'The illusion fight', say: "The proof that this villain belongs on screen is the illusion fight. Framestore built it, and Marvel kept extending it until it ran to about one hundred fifty shots. Visual effects supervisor Janek Sirs compared it to an elaborate Broadway production with an unlimited budget. Among the influences were the Looney Tunes short Duck Amuck, A Nightmare on Elm Street, and the Pink Elephants scene in Dumbo.", shots: [{broll: 'illusionStart'}, {card: 'numbers', items: [{value: '~150', label: 'illusion shots'}], at: 'extending'}, {broll: 'illusionGraves', at: 'Sirs'}, {card: 'list', title: 'Influences', items: ['Duck Amuck (1953)', 'A Nightmare on Elm Street (1984)', 'Dumbo (1941): Pink Elephants'], at: 'influences'}, {broll: 'illusionGiantMysterio', at: 'Dumbo.'}]},

    {say: "For me, this is the best sequence in the film. A Spider-Man movie suddenly gets to be scary and silly at the same time. Sirs called Mysterio a larger-than-life showman at heart, and almost a superhero version of Liberace. In this scene, you watch the showman run his own stage.", shots: [{"broll":"illusionFalling"},{"broll":"illusionFalling2","at":"and"},{"evidence":{"kind":"quote","text":"larger-than-life showman at heart","who":"Janek Sirrs","role":"VFX supervisor"},"at":"Sirs"},{"broll":"illusionTrainHit","at":"In"}]},

    {say: "If a villain who wins the argument before he loses the fight is your kind of villain, subscribe and hit the bell. The road to Doomsday has more liars on it.", shots: [{card: 'subscribe'}, {mascot: {pose: 'thumbsUp', expression: 'wink', bubble: 'More liars'}, at: 'road'}]},

    {chapter: 'The Eurotrip cover', say: "Now the rom-com part, because it is not filler. The film shot in Venice, Prague, Liberets, London and New York, under the working title Fall of George. Marvel even revealed the real title early. Tom Holland announced it at the end of June twenty eighteen, because Kevin Feige expected it to leak once filming began.", shots: [{broll: 'veniceArrival'}, {card: 'list', title: 'Shot in', items: ['Venice', 'Prague and Liberec', 'London', 'New York'], at: 'Venice'}, {card: 'numbers', items: [{value: 'Fall of George', label: 'working title'}], at: 'working'}, {image: 'photo-holland-2018', at: 'Tom'}]},

    {clip: 'needVacation'},

    {say: "Every stop gives the romance a set piece and the con a stage. Peter wants a quiet moment with Em Jay. Fury keeps hijacking his vacation. And the Elementals keep crashing the trip. They borrow from Hydro-Man, Molten Man, Sandman and Cyclone, though the film never uses those names.", shots: [{"broll":"peterMjVenice"},{"broll":"peterMjVenice2","at":"wants"},{"broll":"furyHijacks","at":"Fury"},{"broll":"waterElemental","at":"Elementals"},{"card":"list","title":"The Elementals","items":["Hydro-Man","Molten Man","Sandman","Cyclone"],"at":"borrow"},{"broll":"fireElementalPrague","at":"though"}]},

    {say: "And here is my favourite choice. Em Jay is not just the love interest. She finds the projector in the wreckage after Prague, and she and Peter work out that Beck is faking everything. The romance plot is how the con gets caught.", shots: [{"broll":"mjProjector"},{"broll":"mjProjector2","at":"She"},{"broll":"projectorReveal","at":"Peter"},{"mascot":{"pose":"present","expression":"happy","bubble":"Rom-com detective"},"at":"romance"}]},

    {clip: 'elementalsFake'},

    {say: "Holland's Peter keeps it light. Kim Newman of Sight and Sound called him the nicest guy in the Marvel Universe. Even the finale on Tower Bridge needed more than three hundred effects shots, with about eighty percent of the bridge built in full detail. And just when the holiday seems over, the film plays its last trick.", shots: [{broll: 'peterSmilesMj'}, {evidence: {kind: 'quote', text: 'the nicest guy in the Marvel Universe', who: 'Kim Newman', source: 'Sight and Sound'}, at: 'Newman'}, {broll: 'towerBridgeFight', at: 'Even'}, {card: 'numbers', items: [{value: '300+', label: 'VFX shots'}, {value: '~80%', label: 'bridge in detail'}], at: 'three'}, {broll: 'peterMjTowerBridge', at: 'just'}]},

    {chapter: 'The stakes at the end', say: "In the mid-credits scene, Jay Kay Simmons returns as Jay Jonah Jameson. Wikipedia lists it as the first time an actor reprised a non-Marvel-Studios role in a Marvel Studios film. Watts said this Jameson is brand new, not the old Ray-mee version. And Jameson broadcasts Beck's doctored footage, and exposes Peter's identity to the world.", shots: [{"broll":"jamesonScreen"},{"card":"numbers","items":[{"value":"1st","label":"non-MCU role reprised"}],"at":"first"},{"broll":"jamesonBroadcast","at":"Watts"},{"broll":"jamesonBroadcast2","at":"And"}]},

    {clip: 'realName'},

    {say: "This is what I mean by raising the stakes. Homecoming was about a kid keeping a secret. Now the secret is gone, and a dead villain wins the last round. Beck dies in London, but his lie keeps running.", shots: [{broll: 'peterShocked'}, {card: 'steps', title: 'Peter loses', items: [{year: 'Tony', text: 'Gone'}, {year: 'Secret', text: 'Exposed'}, {year: 'Beck', text: 'Wins from the grave'}], at: 'Now'}, {broll: 'beckDies', at: 'Beck'}]},

    {say: "Then the post-credits scene pulls one more rug. The Nick Fury and Maria Hill of this film were the Skrulls Talos and Soren. Watts called it one last twist, and on theme. Footage of Fury and Hill that was meant for the opening scene was reused for the reveal. Cobie Smulders learned about it from Kevin Feige shortly before release.", shots: [{broll: 'furyHillCar'}, {broll: 'talosReveal', at: 'Skrulls'}, {card: 'list', title: 'The swap', items: ['Fury: really Talos', 'Hill: really Soren'], at: 'Watts'}, {broll: 'furySpaceship', at: 'Cobie'}]},

    {chapter: 'My take', say: "So, my take. Nine out of ten. It is a lovely Eurotrip movie, and it feels engaging and brilliant. This form of Mysterio works perfectly in the Marvel universe, and he raises the stakes at the end. My one weak spot is that last twist. It changes the whole Nick Fury thing. The Fury we followed through this film was not really Fury, and if you watched Secret Invasion, you will see why that matters. Still, a nine.", shots: [{"card":"score","score":"9","reasons":["Lovely Eurotrip","Mysterio fits the MCU","Stakes at the end"],"cons":["The Fury twist"]},{"broll":"peterMjTowerBridge","at":"This"},{"broll":"talosReveal","at":"weak"},{"broll":"talosReveal2","at":"through"},{"mascot":{"pose":"shrug","expression":"skeptic","bubble":"Fury?"},"at":"Secret"}]},

    {chapter: 'What happened next', say: "Then came a real-world plot twist. In August twenty nineteen, Deadline reported that Disney asked Sony for a fifty-fifty co-financing deal on future films. Sony offered the old terms, and Disney reportedly refused. Sony said the reports mischaracterized the talks. For about five weeks, it looked like Spider-Man was leaving the Marvel universe. On the twenty-seventh of September, the studios agreed a new deal, and Kevin Feige said he was thrilled that Spidey's journey in the MCU will continue.", shots: [{"mascot":{"pose":"facepalm","expression":"shock","bubble":"Spidey out?"}},{"card":"steps","title":"The breakup","items":[{"year":"Aug 2019","text":"Talks collapse"},{"year":"Sep 27","text":"New deal"}],"at":"Sony"},{"broll":"poolTowerBridgeView","at":"old"},{"broll":"poolTowerBridgeView2","at":"talks"},{"broll":"poolTowerBridgeView3","at":"On"},{"evidence":{"kind":"quote","text":"I am thrilled that Spidey's journey in the MCU will continue.","who":"Kevin Feige","role":"Marvel Studios"},"at":"Kevin"}]},

    {say: "Sony had good reason to fight for him. Box Office Mojo lists a domestic opening of ninety-two point six million dollars, on a budget of one hundred sixty million. The original release reached about one point one three billion worldwide. It was the first Spider-Man film to pass one billion, and in August twenty nineteen it passed Skyfall to become Sony Pictures' highest-grossing film at the time.", shots: [{"card":"numbers","items":[{"value":"$92.6M","label":"domestic opening"},{"value":"$160M","label":"budget"}],"at":"Box"},{"broll":"poolPragueNight","at":"opening"},{"card":"numbers","items":[{"value":"$1.13B","label":"worldwide"}],"at":"original"},{"broll":"webSwingLondon","at":"first"},{"card":"list","title":"Records","items":["First $1B Spider-Man","Passed Skyfall at Sony"],"at":"Skyfall"}]},

    {say: "In India, it opened on the fourth of July. Bollywood Hungama lists about eighty-six crore for its lifetime here. Critics liked it too: ninety-one percent on Rotten Tomatoes, and an A grade from CinemaScore audiences. The Rotten Tomatoes consensus even calls it a blend of teen romance and superhero action.", shots: [{card: 'numbers', items: [{value: '₹86.1 cr', label: 'India lifetime (approx.)'}]}, {card: 'numbers', items: [{value: '91%', label: 'Rotten Tomatoes'}, {value: 'A', label: 'CinemaScore'}], at: 'Critics'}, {evidence: {kind: 'quote', text: 'A breezily unpredictable blend of teen romance and superhero action', who: 'Critics consensus', source: 'Rotten Tomatoes'}, at: 'consensus'}]},

    {say: "And the new deal is why the story kept going. No Way Home picks up the exposed identity, with Peter asking Doctor Strange for a spell, and it reached about one point nine one billion dollars. Brand New Day then shows a world that has forgotten Peter Parker, set before Doomsday. Far From Home is where that identity story starts.", shots: [{"image":"poster-no-way-home"},{"broll":"poolStealthSuit","at":"exposed"},{"card":"numbers","items":[{"value":"$1.91B","label":"No Way Home"}],"at":"reached"},{"image":"poster-brand-new-day","at":"Brand"},{"card":"doom","lines":["Far From Home: identity exposed","No Way Home: the spell","Brand New Day: set before Doomsday"],"at":"Far"}]},

    {say: "Next on the road, the Disney Plus shows you skipped, from WandaVision to She-Hulk. Like this one if Mysterio fooled you too, share it with the friend who still trusts Fury, and I will see you there.", shots: [{card: 'next'}, {card: 'outro', at: 'Like'}]},
    {hold: 20, shots: [{card: 'endscreen'}]},
  ],
};

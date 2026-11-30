// Road to Doomsday: Captain Marvel (2019). English long-form revisit, 1920x1080.
// Thesis episode: the owner's 5.5/10 verdict is stated near the start and revisited in My take.
// Dialogue and b-roll timecodes were selected against the owner's English film copy.
import type {Episode} from '../types';

const CAPTAIN_MARVEL = 'D:/Movies/MCU/Captain Marvel (2019).mkv';

export const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Infinity_War', note: 'Nick Fury sends an emergency signal on a modified pager before disintegrating.'},
  {url: 'https://en.wikipedia.org/wiki/Captain_Marvel_(film)', note: 'Film credits, MCU position, 1995 setting, development, casting, Air Force preparation, plot, de-aging, Goose, Mar-Vell, Stan Lee tribute, credits scenes and the billion-dollar milestone.'},
  {url: 'https://en.wikipedia.org/wiki/Kree%E2%80%93Skrull_War', note: 'The 1971 Kree-Skrull War comics arc and the film\'s one-sided version of the conflict.'},
  {url: 'https://en.wikipedia.org/wiki/Talos_the_Untamed', note: 'Comics Talos cannot shapeshift; the MCU version can and leads Skrull refugees.'},
  {url: 'https://variety.com/2019/film/reviews/captain-marvel-review-brie-larson-samuel-l-jackson-1203154542', note: 'Owen Gleiberman review: Marvel house style, enough layers to hold attention, and nothing revolutionary.'},
  {url: 'https://time.com/5543991/captain-marvel-review/', note: 'Stephanie Zacharek review: acceptably entertaining, not terrible, with Larson strongest in quieter scenes.'},
  {url: 'https://www.boxofficemojo.com/title/tt4154664/', note: 'Domestic opening, budget, domestic total, international total and worldwide total.'},
  {url: 'https://www.rottentomatoes.com/m/captain_marvel', note: 'Tomatometer 79% from 544 reviews and the critics consensus.'},
  {url: 'https://www.thewrap.com/captain-marvel-mid-credits-scene-explained-avengers-endgame/', note: 'The mid-credits scene is from Avengers: Endgame: the surviving Avengers monitor Fury\'s pager before Carol appears.'},
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Doomsday', note: 'Current Doomsday overview and cast list; it does not name Brie Larson or Captain Marvel, so this episode makes no return claim.'},
];

export const episode: Episode = {
  slug: 'captain-marvel',
  film: 'Captain Marvel',
  year: 2019,
  title: 'Captain Marvel (2019): The Hero Before Endgame | Road to Doomsday',
  source: CAPTAIN_MARVEL,
  next: 'Avengers: Endgame',
  sources: SOURCES,
  musicCredit: '"Golden Hour", original music made for Movie Idiots. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0). Orchestral samples: VSCO 2 Community Edition by Versilian Studios and Simon Dalzell.',
  youtube: {
    description: "Nick Fury's last move in Infinity War was an emergency signal on a modified pager. Captain Marvel explains who was at the other end, turns the Kree-Skrull conflict around, and places Carol Danvers beside the surviving Avengers before Endgame. My score is 5.5/10: the film feels bottled up, Carol can get obnoxious, and its Kree-Skrull changes mix up the comics conflict.",
    hashtags: ['CaptainMarvel', 'AvengersEndgame', 'RoadToDoomsday'],
    tags: ['captain marvel 2019', 'captain marvel review', 'captain marvel endgame setup', 'nick fury pager', 'captain marvel mid credits', 'carol danvers origin', 'brie larson captain marvel', 'young nick fury', 'captain marvel de aging', 'goose the cat', 'kree skrull war', 'talos skrull', 'mar vell annette bening', 'stan lee captain marvel cameo', 'captain marvel box office', 'avengers endgame', 'road to doomsday', 'mcu in order'],
  },
  clips: {
    // Natasha, Steve and Bruce stand in the Avengers compound after the Snap; this is the closest in-film aftermath image.
    postSnapCompoundSubstitute: {from: '01:55:20.00', to: '01:55:25.00', broll: true},
    // Carol handles Fury's pager in the Louisiana kitchen before upgrading it.
    pagerHandoffClose: {from: '01:48:40.00', to: '01:48:46.00', broll: true},
    // Carol walks with Starforce while Yon-Rogg keeps pace beside her.
    starforceWithYonRogg: {from: '00:06:53.05', to: '00:06:59.05', broll: true},
    // Carol tears free of the Kree restraints as energy surges through the ship.
    kreeShipPower: {from: '00:21:06.20', to: '00:21:11.29', broll: true},
    // Carol and Yon-Rogg face one another in the desert before their final exchange.
    yonRoggStandoff: {from: '01:44:24.20', to: '01:44:30.08', broll: true},
    // Carol's escape pod smashes through the roof of the Blockbuster store.
    blockbusterCrash: {from: '00:22:57.00', to: '00:23:03.00', broll: true},
    // Carol investigates a period bar; this single in-film shot substitutes for the requested editorial montage.
    routeOverviewSubstitute: {from: '00:39:10.00', to: '00:39:16.00', broll: true},
    // Fury studies the modified pager while Carol explains its range.
    furyStudiesPager: {from: '01:48:47.00', to: '01:48:53.00', broll: true},
    // Carol flies into space to help the Skrull refugees find a home.
    carolDeparts: {from: '01:50:40.00', to: '01:50:46.00', broll: true},
    // Fury notices the Avenger call sign on Carol's old Air Force photograph.
    avengerPhoto: {from: '01:52:29.20', to: '01:52:35.20', broll: true},
    // Natasha, Steve, Bruce and Rhodey monitor Fury's pager in the compound.
    avengersMonitorPager: {from: '01:55:26.00', to: '01:55:32.00', broll: true},
    // The Avengers turn as Carol appears behind them after the pager goes dark.
    carolAppearsTag: {from: '01:55:51.00', to: '01:55:56.80', broll: true},
    // Carol faces Natasha in the compound and asks about Fury.
    whereFury: {from: '01:55:56.85', to: '01:55:58.32', line: "Where's Fury?"},
    // Carol rises from the Blockbuster wreckage and surveys Los Angeles.
    blockbusterRise: {from: '00:23:25.00', to: '00:23:31.00', broll: true},
    // The Los Angeles commuter train races along the elevated track during Carol's pursuit.
    trainChase: {from: '00:29:40.42', to: '00:29:46.22', broll: true},
    // Carol speaks first and Fury answers during their early investigation.
    threeNames: {from: '00:42:28.11', to: '00:42:32.56', line: 'You have three names. / Everybody calls me Fury.'},
    // Carol and Fury travel together in daylight; the film has no matching night drive with both visible.
    dayDriveSubstitute: {from: '00:41:16.36', to: '00:41:22.36', broll: true},
    // Carol works at a slow public computer terminal in the internet cafe.
    periodComputers: {from: '00:35:15.20', to: '00:35:20.50', broll: true},
    // Carol, Fury and Talos escape the records facility in the prototype aircraft.
    prototypeJetEscape: {from: '00:54:24.00', to: '00:54:30.00', broll: true},
    // Starforce advances across Torfa believing the Kree account of the mission.
    starforceMission: {from: '00:08:45.20', to: '00:08:51.20', broll: true},
    // Talos and the Skrulls search Carol's memories aboard their ship.
    talosMemoryProbe: {from: '00:18:28.00', to: '00:18:34.00', broll: true},
    // Talos explains the Skrulls' displacement from Torfa.
    skrullRefugees: {from: '01:12:03.10', to: '01:12:08.00', line: 'My people lived as refugees on Torfa.'},
    // Talos reaches his wife and child in Mar-Vell's hidden laboratory.
    skrullReunion: {from: '01:23:44.00', to: '01:23:50.00', broll: true},
    // Carol and Maria listen to the recovered black-box recording at Maria's table.
    blackBoxListening: {from: '01:06:07.45', to: '01:06:13.45', broll: true},
    // Yon-Rogg and the Kree troops enter Mar-Vell's laboratory.
    kreeApproachesLab: {from: '01:25:49.00', to: '01:25:55.00', broll: true},
    // Fury discovers the dead Skrull's natural face after its human disguise drops off-screen.
    talosShapeshiftSubstitute: {from: '00:34:20.00', to: '00:34:25.10', broll: true},
    // Talos stands with his family and the gathered Skrull refugees.
    skrullFamilyGroup: {from: '01:24:30.00', to: '01:24:36.00', broll: true},
    // Carol attacks the Kree fleet above Earth.
    carolAttacksFleet: {from: '01:41:34.30', to: '01:41:40.30', broll: true},
    // Carol rejects the Kree story while Yon-Rogg listens over the comms.
    kreeLies: {from: '01:28:51.80', to: '01:28:56.20', line: 'But the Skrulls are just fighting for a home.'},
    // Carol walks through the Kree hangar with Yon-Rogg and Starforce.
    kreeHangarWalk: {from: '00:07:00.95', to: '00:07:06.95', broll: true},
    // Carol cycles the suit palette until the red-and-blue design appears.
    suitColors: {from: '01:17:18.00', to: '01:17:24.00', broll: true},
    // Carol and Yon-Rogg spar hand to hand in a complete training shot.
    yonRoggTraining: {from: '00:02:35.38', to: '00:02:41.22', broll: true},
    // Carol and Maria share the cockpit as Maria pilots the flight toward orbit.
    mariaFlightPrep: {from: '01:19:57.50', to: '01:20:03.50', broll: true},
    // Maria tells Carol who she really is.
    mariaIdentity: {from: '01:13:33.43', to: '01:13:38.44', line: 'You are Carol Danvers.'},
    // Young Fury works at his S.H.I.E.L.D. desk without an eye patch.
    youngFuryDesk: {from: '01:51:10.60', to: '01:51:16.60', broll: true},
    // Fury pursues Carol's commuter train in his period sedan.
    furyCarPursuit: {from: '00:32:34.00', to: '00:32:40.00', broll: true},
    // Fury watches Carol fire a photon blast during their first confrontation.
    furyExaminesPower: {from: '00:40:51.35', to: '00:40:57.35', broll: true},
    // A finished close-up shows Fury's de-aged face.
    furyCloseup: {from: '00:40:24.23', to: '00:40:29.32', broll: true},
    // Fury runs and fights through the records facility.
    furyRunsFights: {from: '00:52:06.00', to: '00:52:12.00', broll: true},
    // Fury explains to Coulson why S.H.I.E.L.D. needs help beyond its own ranks.
    shieldNeedsHeroes: {from: '01:51:57.55', to: '01:52:00.00', line: "S.H.I.E.L.D. alone can't protect us."},
    // Goose sits between Carol and Fury in the prototype-jet cockpit; the requested road-trip setup is not in the film.
    gooseRoadTripSubstitute: {from: '00:55:02.00', to: '00:55:08.00', broll: true},
    // Goose's Flerken tentacles lash out at the Kree troops.
    gooseTentacles: {from: '01:36:47.00', to: '01:36:53.00', broll: true},
    // Fury reassures Maria immediately after Goose scratches his eye.
    gooseScratch: {from: '01:46:17.75', to: '01:46:19.65', line: "Yeah. / It's just a scratch."},
    // Goose sits beside Carol in the cockpit; the final film does not identify this as the production puppet.
    goosePuppetSubstitute: {from: '00:54:50.50', to: '00:54:56.20', broll: true},
    // Goose crosses Mar-Vell's laboratory while Carol keeps her distance after the Tesseract reveal.
    gooseLab: {from: '01:32:59.00', to: '01:33:04.00', broll: true},
    // Wendy Lawson and Carol fly the experimental aircraft before the attack.
    testFlight: {from: '01:06:24.00', to: '01:06:30.00', broll: true},
    // Lawson's experimental aircraft crashes into the desert.
    aircraftCrash: {from: '01:07:34.70', to: '01:07:40.70', broll: true},
    // Carol approaches Mar-Vell's cloaked laboratory above Earth.
    labApproach: {from: '01:21:52.00', to: '01:21:58.00', broll: true},
    // Carol destroys the light-speed engine and absorbs its energy.
    engineExplosion: {from: '01:09:54.30', to: '01:10:00.00', broll: true},
    // Goose extends its tentacles and swallows the Tesseract.
    gooseSwallowsCube: {from: '01:32:53.50', to: '01:32:58.90', broll: true},
    // Carol looks down at Yon-Rogg and refuses his demand for another fight.
    proveNothing: {from: '01:45:12.45', to: '01:45:17.25', line: 'I have nothing to prove to you.'},
    // The Marvel Studios logo cycles through calm images of Stan Lee's cameos.
    stanLogo: {from: '00:00:12.00', to: '00:00:18.00', broll: true},
    // The opening fades from the tribute logo to the black Thank You Stan card.
    thankStan: {from: '00:00:34.30', to: '00:00:39.30', broll: true},
    // A wide 1990s strip-mall exterior establishes Carol's Los Angeles arrival without repeating the Blockbuster crash.
    laStripExterior: {from: '00:24:07.00', to: '00:24:13.00', broll: true},
    // Police cars arrive outside the damaged store in a clean, uninterrupted daylight shot.
    policeArrival: {from: '00:27:29.50', to: '00:27:35.50', broll: true},
    // Carol searches the train carriage before the chase turns into a fight.
    trainCloseup: {from: '00:31:04.35', to: '00:31:09.35', broll: true},
    // Carol and Fury ride together in his sedan during their early investigation.
    carConversation: {from: '00:43:17.00', to: '00:43:23.00', broll: true},
    // Maria's family sorts through photographs of Carol's life on Earth.
    childhoodPhoto: {from: '01:01:27.00', to: '01:01:33.00', broll: true},
    // Carol listens as Maria helps reconnect her with her human identity.
    mariaReassures: {from: '01:14:28.40', to: '01:14:34.40', broll: true},
    // Carol stands in her Air Force uniform inside a recovered memory.
    memoryUniform: {from: '01:30:25.40', to: '01:30:31.40', broll: true},
    // The Supreme Intelligence faces Carol in a bright, uncluttered close-up.
    supremeIntel: {from: '00:05:31.05', to: '00:05:36.30', broll: true},
    // The Blockbuster security guard studies the strange arrival on the beach.
    securityGuard: {from: '00:25:26.00', to: '00:25:32.00', broll: true},
    // Young Coulson reports from the investigation in a sustained daylight shot.
    coulsonPhone: {from: '00:32:54.70', to: '00:33:00.70', broll: true},
    // Carol searches the Pegasus records room without any subtitle or screen overlay.
    recordsCarol: {from: '00:48:32.00', to: '00:48:37.30', broll: true},
    // Talos speaks with Carol and Maria inside the Rambeau home.
    talosHouse: {from: '01:03:32.60', to: '01:03:38.00', broll: true},
    // Talos meets Carol outside the Rambeau home in a clear daylight reverse shot.
    talosGarden: {from: '01:12:27.45', to: '01:12:32.75', broll: true},
    // Carol flies through an explosion after unlocking the full force of her powers.
    binaryFlight: {from: '01:39:25.00', to: '01:39:31.00', broll: true},
    // Fury and Maria listen while Carol explains the modified pager at the kitchen table.
    kitchenTalk: {from: '01:47:27.00', to: '01:47:33.00', broll: true},
    // Carol turns aboard the Skrull ship before leaving Earth to help the refugees.
    departureShip: {from: '01:50:27.00', to: '01:50:33.00', broll: true},
  },
  beats: [
    {chapter: 'Cold open', say: "Thanos snaps his fingers. Nick Fury starts to disappear. His final move is an emergency signal on a modified pager. Who was he calling? Captain Marvel answers that question, then puts the person at the other end directly on the road to Endgame.", shots: [{broll:"postSnapCompoundSubstitute"},{broll:"pagerHandoffClose",at:"final"},{card:"numbers",items:[{value:"1",label:"last signal"}],at:"Who"},{mascot:{pose:"point",expression:"neutral",bubble:"Road to Endgame"},at:"then"}]},

    {say: "My verdict is five point five out of ten. It gives me the same kind of vibe as the Ant-Man movies. It feels bottled up and does not feel exciting. Carol can get obnoxious at times. And the way it changes the Kree-Skrull War gets mixed up from the comics.", shots: [{broll:"starforceWithYonRogg"},{card:"score",score:"5.5",reasons:[],cons:["Bottled up","Carol can grate","Kree-Skrull changes"],at:"kind"},{broll:"kreeShipPower",at:"not"},{card:"list",title:"The case",items:["Carol","Kree and Skrulls","Endgame setup"],at:"it"}]},

    {say: "This is Captain Marvel, released in twenty nineteen and the twenty-first film in the Marvel Cinematic Universe.", shots: [{card:"title"},{broll:"blockbusterCrash",at:"nineteen"},{card:"numbers",items:[{value:"21",label:"MCU film"}],at:"Marvel"}]},

    {say: "First, we will identify Fury's contact. Then we will go back to nineteen ninety-five, follow the Skrull reversal, build Carol, look at young Fury and Goose, and connect Mar-Vell and the Tesseract. After the Stan Lee tribute, we will ask whether it was too woke. Then my take, and the pager will lead us into Endgame.", shots: [{broll:"securityGuard"},{card:"steps",title:"The route",items:[{year:"Pager",text:"Who Fury called"},{year:"1995",text:"Carol returns"},{year:"Skrulls",text:"The war turns"},{year:"Endgame",text:"The signal lands"}],at:"follow"},{image:"still-blockbuster-video",at:"connect"},{image:"still-skrulls-beach",at:"too"}]},

    {chapter: 'Who Fury paged', say: "At the end of this film, Carol leaves Fury a modified pager for emergencies. Fury has just learned that powered people and threats exist beyond Earth. He also names his new hero initiative after Carol's Air Force call sign, Avenger. Fury now has both the pager and his new initiative.", shots: [{broll:"furyStudiesPager"},{card:"list",title:"Fury keeps",items:["One pager","One call sign","One new plan"],at:"has"},{broll:"carolDeparts",at:"He"},{broll:"avengerPhoto",at:"Avenger"}]},

    {clip: 'whereFury'},
    {say: "The mid-credits scene shows who answers the signal. Steve Rogers, Natasha Romanoff, Bruce Banner and James Rhodes are monitoring Fury's pager after the Snap. It shuts down. Carol appears behind them and asks where Fury is. The scene was directed by Anthony and Joe Russo as a lead-in to Avengers: Endgame.", shots: [{broll:"avengersMonitorPager"},{card:"steps",title:"Signal path",items:[{year:"Fury",text:"Signal sent"},{year:"Avengers",text:"Pager powered"},{year:"Carol",text:"Signal answered"}],at:"Natasha"},{broll:"carolAppearsTag",at:"Fury's"},{image:"still-carol-glowing-eyes",at:"behind"},{broll:"recordsCarol",at:"Anthony"}]},

    {clip: 'threeNames'},
    {chapter: 'A 1990s prequel', say: "The story itself begins in nineteen ninety-five. Carol crash-lands in Los Angeles, in a period where Blockbuster and RadioShack outlets dot the landscape. Nick Fury is still a lower-level Shield agent, Phil Coulson is a rookie, and the Avengers do not exist yet. The prequel shows Fury before he runs Shield.", shots: [{broll:"blockbusterRise"},{card:"numbers",items:[{value:"1995",label:"Earth setting"}],at:"crash-lands"},{broll:"trainChase",at:"outlets"},{image:"still-carol-train",at:"agent"},{card:"steps",title:"Before heroes",items:[{year:"Fury",text:"Lower-level agent"},{year:"Coulson",text:"Rookie agent"},{year:"Avengers",text:"Not formed"}],at:"yet"}]},

    {say: "Cinematographer Ben Davis found that adding a period look in post-production only softened the image. Vintage lenses would not fit the large-format cameras, so Panavision made new lenses for the period scenes. Davis used those lenses for the nineteen ninety-five material and some close-ups set in space.", shots: [{broll:"dayDriveSubstitute"},{broll:"periodComputers",at:"softened"},{card:"steps",title:"Period look",items:[{year:"Post",text:"Image softened"},{year:"Vintage",text:"Lenses did not fit"},{year:"New glass",text:"Panavision solution"}],at:"so"},{broll:"prototypeJetEscape",at:"nineteen"}]},

    {chapter: 'The Skrull twist', say: "The film first presents Carol as the Kree soldier Vers. Starforce treats the Skrulls as enemy infiltrators, and Talos can copy another person's appearance. Carol is captured, her memories are searched, and that trail brings both sides to Earth. The later refugee reveal changes those apparent battle lines.", shots: [{broll:"starforceMission"},{card:"list",title:"First account",items:["Kree soldiers","Skrull infiltrators","Carol is Vers"],at:"Skrulls"},{broll:"talosMemoryProbe",at:"appearance"},{image:"still-starforce-ship",at:"Earth"}]},

    {clip: 'skrullRefugees'},
    {say: "Talos then says his people are refugees searching for a home beyond the Kree's war. Mar-Vell was helping them escape. The film depicts the conflict as one-sided, with the Skrulls as victims of a genocidal Kree campaign. Carol learns that the Kree brainwashed her and used her against the Skrulls.", shots: [{broll:"skrullReunion"},{card:"list",title:"Second account",items:["Skrulls seek a home","Mar-Vell helps","Kree pursue them"],at:"war"},{broll:"blackBoxListening",at:"one-sided"},{broll:"kreeApproachesLab",at:"Carol"}]},

    {clip: 'kreeLies'},
    {say: "The film version differs from the comics in specific ways. Roy Thomas wrote the Kree-Skrull War across Avengers issues eighty-nine through ninety-seven. Comics Talos cannot shapeshift. The film's Talos can, has a family, and leads a faction of refugees. The film retains the names and changes those roles.", shots: [{broll:"talosShapeshiftSubstitute"},{card:"steps",title:"Comics arc",items:[{year:"1971",text:"Issue 89 begins"},{year:"1972",text:"Issue 97 ends"}],at:"Thomas"},{card:"list",title:"Talos changed",items:["Comics: cannot shift","Film: can shift","Film: refugee leader"],at:"ninety-seven"},{broll:"skrullFamilyGroup",at:"film's"},{broll:"carolAttacksFleet",at:"The"}]},

    {say: "If this route from Fury's pager into Marvel history is useful, subscribe and tap the bell. Next, the people who built Carol, young Fury, and the cat that required four cats and a puppet.", shots: [{card:"subscribe"},{mascot:{pose:"point",expression:"neutral",bubble:"Four cats"},at:"subscribe"},{image:"still-goose-cat-carol",at:"young"}]},

    {chapter: 'Making Carol', say: "Marvel announced Captain Marvel in October twenty fourteen as its first female-led film. Brie Larson was confirmed as Carol Danvers at San Diego Comic-Con in twenty sixteen. Anna Boden and Ryan Fleck were hired to direct in April twenty seventeen, and they co-wrote the screenplay with Geneva Robertson-Dworet.", shots: [{broll:"kreeHangarWalk"},{card:"steps",title:"Making Carol",items:[{year:"Oct 2014",text:"Film announced"},{year:"2016",text:"Larson confirmed"},{year:"Apr 2017",text:"Directors hired"}],at:"film"},{broll:"suitColors",at:"in"},{card:"list",title:"Screenplay",items:["Anna Boden","Ryan Fleck","Geneva Robertson-Dworet"],at:"seventeen"}]},

    {say: "Larson trained for nine months, learning judo, boxing and wrestling. She also visited Nellis Air Force Base and met active-duty airmen, including Brigadier General Jeannie Leavitt and Thunderbirds pilot Major Stephen Del Bagno. The preparation covered both Carol's fighting and her life as an Air Force pilot.", shots: [{broll:"yonRoggTraining"},{card:"numbers",items:[{value:"9",label:"months training"}],at:"wrestling"},{card:"list",title:"Physical work",items:["Judo","Boxing","Wrestling"],at:"airmen"},{image:"still-jets-sunset",at:"pilot"},{broll:"mariaFlightPrep",at:"both"}]},

    {clip: 'mariaIdentity'},
    {say: "Owen Gleiberman of Variety wrote that Boden and Fleck embraced the Marvel house style while finding enough tricks, moods and layers to keep him absorbed, and called the result exciting. He also said the film does not do anything revolutionary. In Gleiberman's account, the familiar machinery places Carol at the front of the series.", shots: [{image:"key-art-carol-portrait-gold"},{card:"list",title:"Gleiberman",items:["Marvel house style","Enough layers","Not revolutionary"],at:"finding"},{mascot:{pose:"think",expression:"neutral",bubble:"His view"},at:"exciting"},{image:"key-art-carol-face-fire",at:"Gleiberman's"}]},

    {chapter: 'Young Fury', say: "Samuel L. Jackson plays Fury before the eye patch and before he becomes director of Shield. Marvel digitally de-aged him by about twenty-five years for the entire film. Clark Gregg received the same treatment for the younger Phil Coulson.", shots: [{broll:"youngFuryDesk"},{card:"numbers",items:[{value:"~25",label:"years removed"}],at:"he"},{broll:"furyCarPursuit",at:"him"},{broll:"furyExaminesPower",at:"Gregg"}]},

    {clip: 'shieldNeedsHeroes'},
    {say: "Lola Visual Effects built about five hundred de-aging shots, and three hundred eighty-five reached the final cut. Jackson went from seventy at filming to roughly forty-five for the nineteen ninety-five setting. It was Lola's first de-aging job completed without using a body double.", shots: [{broll:"furyCloseup"},{card:"numbers",items:[{value:"~500",label:"VFX shots built"},{value:"385",label:"in final cut"}],at:"three"},{card:"steps",title:"Fury age",items:[{year:"Filming",text:"Age 70"},{year:"On screen",text:"About 45"}],at:"filming"},{broll:"furyRunsFights",at:"Lola's"}]},

    {clip: 'gooseScratch'},
    {say: "Goose began in the comics as Carol's cat Chewie. The film renamed the cat after the Top Gun pilot Nick Goose Bradshaw. Four cats played Goose: Reggie, Archie, Rizzo and Gonzo. On screen, Goose is a Flerken who swallows the Tesseract and scratches Fury's left eye.", shots: [{broll:"gooseRoadTripSubstitute"},{card:"list",title:"Four Gooses",items:["Reggie","Archie","Rizzo","Gonzo"],at:"after"},{broll:"gooseTentacles",at:"Reggie"},{image:"still-goose-cockpit",at:"Goose"}]},

    {say: "The production added another Goose. Brie Larson is allergic to cats, so the production used a realistic cat puppet on set. Visual effects handled Goose's impossible movements and alien features. Goose therefore needed live cats, a puppet and digital work.", shots: [{broll:"goosePuppetSubstitute"},{card:"steps",title:"Building Goose",items:[{year:"Cats",text:"Four live performers"},{year:"Puppet",text:"Used with Larson"},{year:"VFX",text:"Flerken movement"}],at:"cats"},{broll:"gooseLab",at:"effects"},{image:"key-art-carol-star-jets",at:"therefore"}]},

    {chapter: 'Mar-Vell and the Tesseract', say: "Annette Bening plays both the Supreme Intelligence seen by Carol and Doctor Wendy Lawson, who is really Mar-Vell. The character had first been written as a male love interest, as in the comics. Anna Boden suggested casting a woman, and Kevin Feige said the change gave Carol a female mentor.", shots: [{broll:"testFlight"},{card:"list",title:"Two roles",items:["Supreme Intelligence","Wendy Lawson","Mar-Vell"],at:"and"},{broll:"aircraftCrash",at:"character"},{broll:"labApproach",at:"comics"},{card:"steps",title:"Mar-Vell",items:[{year:"Draft",text:"Male love interest"},{year:"Film",text:"Female mentor"}],at:"Feige"}]},

    {say: "Mar-Vell used the Tesseract to power an experimental light-speed engine for the Skrull escape. Yon-Rogg killed her to stop her destroying the engine before the Kree could recover it. Carol destroyed the engine, absorbed its energy, gained her powers and lost her memory. The Tesseract later ends up inside Goose.", shots: [{broll:"engineExplosion"},{card:"steps",title:"Power chain",items:[{year:"Cube",text:"Powers the engine"},{year:"Blast",text:"Energy enters Carol"},{year:"Goose",text:"Swallows the cube"}],at:"escape"},{image:"key-art-carol-face-fire",at:"it"},{broll:"gooseSwallowsCube",at:"and"}]},

    {clip: 'proveNothing'},
    {say: "Stephanie Zacharek of Time called the film acceptably entertaining and said it was not terrible. She wrote that Larson was strongest in quieter scenes, especially those with Lashana Lynch. She described the quieter scenes as the ones where Larson watches and listens to the performers around her.", shots: [{image:"key-art-carol-hangar-door"},{card:"list",title:"Zacharek",items:["Acceptably entertaining","Not terrible","Quieter scenes work"],at:"it"},{image:"key-art-carol-portrait-gold",at:"scenes"},{mascot:{pose:"think",expression:"neutral",bubble:"Her view"},at:"as"}]},

    {chapter: 'Stan Lee', say: "The film opens with a changed Marvel Studios logo. Images of Stan Lee's cameos replace the usual heroes, followed by a black screen that says Thank You Stan. Lee had died in November twenty eighteen, and Kevin Feige described the opening as a celebration of his legacy.", shots: [{broll:"stanLogo"},{card:"list",title:"Opening tribute",items:["Stan Lee cameos","Thank You Stan","A legacy celebration"],at:"Lee's"},{image:"poster-theatrical",at:"says"},{broll:"thankStan",at:"Kevin"}]},

    {say: "Lee also appears as himself, memorizing lines for his cameo in the nineteen ninety-five film Mallrats. The Captain Marvel cameo therefore refers to another film released in the same year as the story's Earth setting.", shots: [{mascot:{pose:"present",expression:"neutral",bubble:"Stan Lee"}},{card:"numbers",items:[{value:"1995",label:"Mallrats"}],at:"ninety-five"},{mascot:{pose:"present",expression:"neutral",bubble:"One more cameo"},at:"to"}]},

    {chapter: 'Too woke?', say: "So, was Captain Marvel too woke? The debate started before release. On her press tour, Larson said she would be pushing for representation across the board: her interviews, magazine covers and the clothes she wore. Then the film's Want to See score on Rotten Tomatoes fell to twenty-eight percent. Reports described it as an effort to review-bomb the page, with comments attacking the film and Larson for their perceived feminism.", shots: [{broll:"laStripExterior"},{broll:"policeArrival",at:"On"},{card:"numbers",items:[{value:"28%",label:"Want to See score"}],at:"interviews"},{broll:"trainCloseup",at:"Rotten"},{broll:"memoryUniform",at:"the"}]},
    {say: "On opening morning, the audience score was thirty-three percent from more than fifty-eight thousand reviews. Analysts blamed online trolling. Rotten Tomatoes later said a bug caused the high count. Exit polls of ticket buyers gave a different reading. CinemaScore gave it an A, and PostTrak found that sixty-one percent of the first audience was male. And the box office crossed one point one billion dollars, the first female-led superhero film to pass a billion.", shots: [{card:"numbers",items:[{value:"33%",label:"opening-day audience score"},{value:"58,000+",label:"reviews counted"}]},{broll:"carConversation",at:"thousand"},{card:"list",title:"Rotten Tomatoes",items:["Bug in the count"],at:"later"},{broll:"childhoodPhoto",at:"reading"},{card:"numbers",items:[{value:"A",label:"CinemaScore"},{value:"61%",label:"male audience"}],at:"of"},{card:"numbers",items:[{value:"$1.13B",label:"worldwide"}],at:"dollars"}]},
    {chapter: 'My take', say: "My take stays at five point five out of ten. It is kind of the same vibe as the Ant-Man movies: bottled up, and it does not feel exciting. The main character can get obnoxious at times. And changing the Kree-Skrull War into this version gets mixed up from the comics. That is my take before the pager leads us into Endgame.", shots: [{card:"score",score:"5.5",reasons:[],cons:["Bottled up","Carol can grate","Kree-Skrull changes"]},{image:"key-art-carol-suit-star",at:"movies"},{image:"key-art-starforce-team",at:"get"},{broll:"talosGarden",at:"up"}]},

    {chapter: 'What happened next', say: "Box Office Mojo lists about one hundred fifty-three point four million dollars for the domestic opening. The domestic total was about four hundred twenty-six point eight million. International markets added about seven hundred four point six million, bringing the all-releases worldwide total to about one point one three billion.", shots: [{card:"numbers",items:[{value:"$153.4M",label:"domestic opening"},{value:"$426.8M",label:"domestic total"}]},{card:"numbers",items:[{value:"$704.6M",label:"international"},{value:"$1.131B",label:"worldwide"}],at:"total"},{broll:"mariaReassures",at:"six"}]},

    {say: "Box Office Mojo also lists a budget of one hundred sixty million dollars. Rotten Tomatoes lists a seventy-nine percent Tomatometer from five hundred forty-four reviews. Its critics consensus says the film is packed with action, humor and visual thrills, and makes effective use of the franchise's signature formula.", shots: [{card:"numbers",items:[{value:"$160M",label:"listed budget"}]},{card:"numbers",items:[{value:"79%",label:"Tomatometer"},{value:"544",label:"critic reviews"}],at:"Rotten"},{broll:"kitchenTalk",at:"reviews"},{broll:"departureShip",at:"visual"}]},

    {say: "Captain Marvel crossed one billion dollars worldwide, becoming the first female-led superhero film to reach that mark. Its mid-credits scene placed Carol with the surviving Avengers. The Wrap reported that this scene was actually from Avengers: Endgame. That is the next film on this road.", shots: [{card:"numbers",items:[{value:"$1B+",label:"worldwide milestone"}]},{card:"steps",title:"The handoff",items:[{year:"Pager",text:"Fury sends it"},{year:"Carol",text:"Signal answered"},{year:"Endgame",text:"Road continues"}],at:"female-led"},{image:"still-carol-glowing-eyes",at:"Carol"},{broll:"binaryFlight",at:"from"}]},

    {say: "Next, the road reaches Avengers: Endgame. Like the video, share it with another Marvel fan, and meet me there.", shots: [{card:"next"},{card:"outro",at:"video"}]},
    {hold: 20, shots: [{card: 'endscreen'}]},
  ],
};

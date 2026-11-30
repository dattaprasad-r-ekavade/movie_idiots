// Road to Doomsday: Avengers: Infinity War (2018). English long-form revisit, 1920x1080.
// Thesis episode (docs/road-to-doomsday.md): the owner's verdict, 9.5/10, "The best culminations of
// the past movies all combined into one action packed movie, and thanos just became the greatest
// villain of all times", stated in the first 30 s. Factual sections remain neutral and sourced.
// Short film clips (6 s or less) from the owner's copy play as transformative commentary in the theatre frame.
// Facts: SOURCES below. Dialogue and b-roll timecodes were selected against the owner's film copy.
import type {Episode} from '../types';

const INFINITY_WAR = 'D:/Movies/MCU/Avengers - Infinity War (2018).mkv';

export const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Infinity_War', note: 'Film credits; MCU position; development from a two-part announcement; Russo brothers, Christopher Markus and Stephen McFeely; comic and heist influences; Thanos as the protagonist; Josh Brolin performance capture; visual-effects vendors; back-to-back production, IMAX cameras, locations and press-screening secrecy; plot, ending, post-credits, reception, records and Endgame.'},
  {url: 'https://www.boxofficemojo.com/title/tt4154756/', note: 'Domestic opening $257,698,183; original-release worldwide total $2,048,359,754; all-releases worldwide total $2,052,415,039 including the 2020 re-release; listed budget $350,000,000.'},
  {url: 'https://www.rottentomatoes.com/m/avengers_infinity_war', note: 'Tomatometer 85% from 486 reviews; critics average 7.70; Popcornmeter 92%.'},
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Doomsday', note: 'Anthony and Joe Russo directing; Robert Downey Jr. as Victor von Doom / Doctor Doom; Chris Hemsworth as Thor; Tom Hiddleston as Loki; United States release scheduled for December 18, 2026.'},
  {url: 'https://en.wikipedia.org/wiki/Ant-Man_and_the_Wasp', note: 'Next film on the road: Ant-Man and the Wasp (2018), the twentieth MCU film, directed by Peyton Reed.'},
];

export const episode: Episode = {
  slug: 'avengers-infinity-war',
  film: 'Avengers: Infinity War',
  year: 2018,
  title: 'Avengers: Infinity War (2018): The Day Thanos Won | Road to Doomsday',
  source: INFINITY_WAR,
  next: 'Ant-Man and the Wasp',
  sources: SOURCES,
  musicCredit: '"Golden Hour", original music made for Movie Idiots. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0). Orchestral samples: VSCO 2 Community Edition by Versilian Studios and Simon Dalzell.',
  youtube: {
    description: "Ten years and eighteen earlier MCU films led to Avengers: Infinity War. Anthony and Joe Russo, Christopher Markus and Stephen McFeely, Josh Brolin and ten visual-effects teams built a crossover around the one character who reaches his goal: Thanos. My verdict is nine point five out of ten. It is the best culmination of the past films, combined into one action-packed movie, and Thanos became the greatest villain of all time.",
    hashtags: ['AvengersInfinityWar', 'Marvel', 'RoadToDoomsday'],
    tags: ['avengers infinity war', 'infinity war review', 'infinity war behind the scenes', 'thanos wins', 'josh brolin thanos', 'russos infinity war', 'infinity stones', 'infinity war ending', 'infinity war snap', 'spider man dusting', 'vormir gamora', 'infinity war box office', 'avengers endgame setup', 'avengers doomsday', 'road to doomsday', 'mcu in order', 'marvel history'],
  },
  clips: {
    // Dialogue: Thanos addresses the surviving Asgardians aboard the burning Statesman.
    dreadDestiny: {from: '00:02:35.56', to: '00:02:41.56', line: 'Dread it, run from it... / Destiny arrives all the same.'},
    // Dialogue: Loki reassures Thor while Thanos stands over them on the Statesman.
    sunShine: {from: '00:03:58.98', to: '00:04:02.40', line: 'I assure you, brother... / The sun will shine on us again.'},
    // Dialogue: Loki faces Thanos and reveals his last line of defence.
    weHaveAHulk: {from: '00:04:13.00', to: '00:04:16.50', line: 'We have a Hulk.'},
    // Dialogue: Thanos speaks after killing Loki as Thor watches helplessly.
    noResurrections: {from: '00:09:30.10', to: '00:09:34.60', line: 'No resurrections this time.'},
    // Dialogue: Drax compares Star-Lord unfavourably with the unconscious Thor.
    sandwichAway: {from: '00:29:46.24', to: '00:29:49.16', line: "But who are you kidding, Quill? / You're one sandwich away from fat."},
    // Dialogue: Thanos teaches young Gamora while balancing a knife on one finger.
    perfectlyBalanced: {from: '00:43:46.75', to: '00:43:51.60', line: 'Perfectly balanced, as all things should be.'},
    // Dialogue: Steve Rogers answers Vision at the Avengers compound.
    tradeLives: {from: '00:57:47.05', to: '00:57:49.45', line: "We don't trade lives, Vision."},
    // Dialogue: Thanos defends the slaughter of half of Gamora's home world.
    smallPrice: {from: '01:06:59.10', to: '01:07:02.43', line: 'A small price to pay for salvation.'},
    // Dialogue: T'Challa rallies the Wakandan army before the charge.
    wakandaForever: {from: '01:41:05.77', to: '01:41:08.22', line: 'Wakanda forever!'},
    // Dialogue: Eitri warns Thor about restarting the forge; Thor and Rocket answer.
    onlyIfIDie: {from: '01:42:11.25', to: '01:42:16.99', line: "It'll kill you. / Only if I die. / Yes."},
    // Dialogue: Thor lands in Wakanda with Stormbreaker and calls out his target.
    bringMeThanos: {from: '01:45:45.88', to: '01:45:48.34', line: 'Bring me Thanos!'},
    // Dialogue: Thanos explains the resolve behind his plan to Doctor Strange on Titan.
    hardestChoices: {from: '01:47:59.89', to: '01:48:03.78', line: 'The hardest choices require the strongest wills.'},
    // Dialogue: Doctor Strange answers Tony after surrendering the Time Stone.
    endgameNow: {from: '02:03:54.30', to: '02:03:57.01', line: "We're in the endgame now."},
    // Dialogue: Thanos warns Thor immediately before the snap.
    goneForHead: {from: '02:11:04.90', to: '02:11:08.60', line: 'You should have gone for the head.'},
    // Dialogue: Thanos answers young Gamora in the orange Soul World.
    everything: {from: '02:12:11.34', to: '02:12:13.29', line: 'Everything.'},
    // Dialogue: Peter Parker speaks to Tony as the snap begins to take him.
    feelSoGood: {from: '02:15:14.07', to: '02:15:16.22', line: "I don't feel so good."},

    // The damaged Statesman drifts through a blue-black field of wreckage.
    statesmanWreck: {from: '00:00:57.30', to: '00:01:03.30', broll: true},
    // A figure moves through the firelit wreckage inside the Asgardian ship.
    asgardianShipFlames: {from: '00:02:31.54', to: '00:02:37.54', broll: true},
    // Loki raises the glowing blue Tesseract in his palm.
    lokiTesseract: {from: '00:04:04.72', to: '00:04:10.72', broll: true},
    // Thanos stands in heavy gold armour amid the ruined ship.
    thanosArmored: {from: '00:05:40.01', to: '00:05:46.01', broll: true},
    // Blue Space Stone energy burns across the Infinity Gauntlet.
    spaceStoneGauntlet: {from: '00:07:14.84', to: '00:07:20.84', broll: true},
    // A wounded Heimdall lies among the bodies and wreckage.
    heimdallLastStand: {from: '00:08:48.48', to: '00:08:54.48', broll: true},
    // The Statesman erupts in a bright explosion against space.
    statesmanExplosion: {from: '00:10:21.26', to: '00:10:27.26', broll: true},
    // Tony and Pepper talk face-to-face in a sunlit New York park.
    tonyPepperPark: {from: '00:11:56.95', to: '00:12:02.95', broll: true},
    // Wong projects a glowing diagram of the Infinity Stones in the Sanctum.
    infinityStoneDiagram: {from: '00:13:31.18', to: '00:13:37.18', broll: true},
    // Doctor Strange confronts Tony inside the dim Sanctum.
    strangeMeetsTony: {from: '00:15:05.42', to: '00:15:11.42', broll: true},
    // Tony turns as the warning from space reaches the Sanctum group.
    sanctumWarning: {from: '00:16:39.65', to: '00:16:45.65', broll: true},
    // Doctor Strange forms two orange shields on a damaged New York street.
    strangeStreetMagic: {from: '00:17:57.30', to: '00:18:03.30', broll: true},
    // Ebony Maw stands calmly in the dusty street between tall buildings.
    ebonyMawStreet: {from: '00:19:47.72', to: '00:19:53.72', broll: true},
    // Cull Obsidian swings his huge weapon beside wrecked cars.
    cullObsidianAttack: {from: '00:21:22.46', to: '00:21:28.46', broll: true},
    // Ebony Maw gestures through smoke and flying street debris.
    mawInSmoke: {from: '00:22:57.09', to: '00:23:03.09', broll: true},
    // Iron Man clashes with Cull Obsidian above the torn-up street.
    ironManStreetFight: {from: '00:24:30.73', to: '00:24:36.73', broll: true},
    // Tony's red armour catches the hard light inside the Q-ship.
    ironManQShip: {from: '00:26:05.07', to: '00:26:11.07', broll: true},
    // Star-Lord works at the Benatar's controls under red cockpit light.
    guardiansCockpit: {from: '00:27:50.30', to: '00:27:56.30', broll: true},
    // Coloured displays and a red flare fill the Benatar cockpit.
    benatarControls: {from: '00:29:13.54', to: '00:29:19.54', broll: true},
    // Thor wakes aboard the Benatar with the Guardians around him.
    thorOnBenatar: {from: '00:30:47.97', to: '00:30:53.97', broll: true},
    // The Guardians cluster around Thor inside their ship.
    guardiansGather: {from: '00:32:22.01', to: '00:32:28.01', broll: true},
    // Gamora explains Thanos's goal to the group in the cockpit.
    gamoraBriefing: {from: '00:33:56.24', to: '00:34:02.24', broll: true},
    // Thor and the Guardians argue over their next move aboard the Benatar.
    guardiansDebate: {from: '00:35:30.48', to: '00:35:36.48', broll: true},
    // Wanda and the human-looking Vision talk closely in Edinburgh.
    wandaVisionEdinburgh: {from: '00:37:05.16', to: '00:37:11.16', broll: true},
    // Vision appears in human form before the Scotland ambush.
    visionHumanForm: {from: '00:38:38.95', to: '00:38:44.95', broll: true},
    // Wanda crosses the dark station concourse during the Black Order attack.
    edinburghStation: {from: '00:40:22.50', to: '00:40:28.50', broll: true},
    // Steve and his fugitive team arrive to rescue Wanda and Vision.
    secretAvengersRescue: {from: '00:41:47.42', to: '00:41:53.42', broll: true},
    // Armoured Thanos towers over young Gamora in her childhood memory.
    youngGamoraMemory: {from: '00:43:22.00', to: '00:43:28.00', broll: true},
    // Drax attempts to stand perfectly still in the Guardians' ship.
    draxInvisible: {from: '00:44:55.89', to: '00:45:01.89', broll: true},
    // Star-Lord faces Gamora under purple and green cabin light.
    quillGamoraPromise: {from: '00:46:30.12', to: '00:46:36.12', broll: true},
    // Gamora advances cautiously through the dark halls of Knowhere.
    gamoraKnowhere: {from: '00:48:04.36', to: '00:48:10.36', broll: true},
    // Thanos looms over the Collector in his chamber.
    thanosCollector: {from: '00:49:39.34', to: '00:49:45.34', broll: true},
    // Fire and wreckage consume the Collector's Knowhere rooms.
    knowhereBurns: {from: '00:51:12.83', to: '00:51:18.83', broll: true},
    // Thanos looks down after revealing the Reality Stone illusion.
    thanosRealityStone: {from: '00:52:47.07', to: '00:52:53.07', broll: true},
    // Rhodey stands alone in the bright Avengers compound.
    rhodeyAtCompound: {from: '00:54:21.95', to: '00:54:27.95', broll: true},
    // Wanda, Vision, Steve, Natasha and Sam regroup at the compound.
    avengersReunite: {from: '00:55:55.59', to: '00:56:01.59', broll: true},
    // Vision discusses the Mind Stone with Wanda beside him.
    visionAtCompound: {from: '00:57:29.77', to: '00:57:35.77', broll: true},
    // A wide pasture and lone tree provide a quiet transition between teams.
    pastureWide: {from: '00:59:04.01', to: '00:59:10.01', broll: true},
    // Iron Man searches the dim interior of the moving Q-ship.
    ironManOnQShip: {from: '01:00:38.24', to: '01:00:44.24', broll: true},
    // Ebony Maw restrains Doctor Strange in the shadowy ship.
    mawTorturesStrange: {from: '01:02:12.48', to: '01:02:18.48', broll: true},
    // Tony moves in armour during the Q-ship rescue attempt.
    qShipRescue: {from: '01:03:46.71', to: '01:03:52.71', broll: true},
    // Thanos sits opposite Gamora in the reconstructed home-world room.
    thanosGamoraMeal: {from: '01:05:29.30', to: '01:05:35.30', broll: true},
    // Gamora looks across Thanos's dark chamber aboard Sanctuary II.
    gamoraOnSanctuary: {from: '01:06:55.18', to: '01:07:01.18', broll: true},
    // Gamora stands alone under narrow red light while held captive.
    gamoraCaptive: {from: '01:08:29.42', to: '01:08:35.42', broll: true},
    // Thanos closes in during the interrogation over the Soul Stone.
    thanosInterrogation: {from: '01:10:03.65', to: '01:10:09.65', broll: true},
    // Rocket studies glowing circular star-map displays with Thor.
    rocketStarMap: {from: '01:11:38.04', to: '01:11:44.04', broll: true},
    // Rocket watches the controls from the pod's blue-lit cockpit.
    rocketCockpit: {from: '01:13:11.82', to: '01:13:17.82', broll: true},
    // A tiny orange light marks the dormant forge in deep space.
    nidavellirDistant: {from: '01:14:46.36', to: '01:14:52.36', broll: true},
    // Thor enters the immense, dark machinery of Nidavellir.
    nidavellirForge: {from: '01:16:20.59', to: '01:16:26.59', broll: true},
    // Blue forge light silhouettes Eitri inside his ruined workshop.
    eitriWorkshop: {from: '01:17:54.83', to: '01:18:00.83', broll: true},
    // Iron Man drops into the orange wreckage on Titan.
    ironManTitanLanding: {from: '01:19:29.06', to: '01:19:35.06', broll: true},
    // Silhouetted figures move through Titan's shattered city.
    titanWreckage: {from: '01:21:03.30', to: '01:21:09.30', broll: true},
    // Tony and Peter confer in the orange light on Titan.
    tonyPeterTitan: {from: '01:22:37.84', to: '01:22:43.84', broll: true},
    // Doctor Strange studies the ruined Titan landscape.
    strangeOnTitan: {from: '01:24:11.57', to: '01:24:17.57', broll: true},
    // Thanos and Gamora climb the stone path on Vormir.
    vormirClimb: {from: '01:25:46.01', to: '01:25:52.01', broll: true},
    // Gamora stands in the cold blue haze above Vormir's cliff.
    gamoraOnVormir: {from: '01:27:20.24', to: '01:27:26.24', broll: true},
    // Thanos faces Gamora at the edge of the Vormir sacrifice site.
    thanosGamoraVormir: {from: '01:28:54.48', to: '01:29:00.48', broll: true},
    // Thanos wakes alone on the flooded blue surface with the Soul Stone.
    soulStoneAftermath: {from: '01:30:12.30', to: '01:30:18.30', broll: true},
    // T'Challa and the Dora Milaje formally greet the arriving Avengers.
    wakandaWelcome: {from: '01:32:02.95', to: '01:32:08.95', broll: true},
    // The Avengers' craft flies over Wakanda toward the city.
    wakandaJetArrival: {from: '01:33:36.88', to: '01:33:42.88', broll: true},
    // Rocket's pod approaches Nidavellir's enormous ring structure.
    nidavellirApproach: {from: '01:35:22.30', to: '01:35:28.30', broll: true},
    // Blue light runs across Wakanda's vast protective barrier.
    wakandaShield: {from: '01:36:45.35', to: '01:36:51.35', broll: true},
    // T'Challa and Steve stand together before the Wakandan line.
    tchallaAndSteve: {from: '01:38:20.44', to: '01:38:26.44', broll: true},
    // Bucky fires across the field while Rocket rides beside him.
    buckyAndRocket: {from: '01:39:52.27', to: '01:39:58.27', broll: true},
    // Wakandan fighters meet the Outriders in a fast open-field clash.
    wakandaMelee: {from: '01:41:28.16', to: '01:41:34.16', broll: true},
    // Doctor Strange watches possible futures with blue magic around him.
    strangeSeesFutures: {from: '01:43:00.39', to: '01:43:06.39', broll: true},
    // A Wakandan soldier fires a rifle through smoke on the battlefield.
    wakandanGunLine: {from: '01:44:34.18', to: '01:44:40.18', broll: true},
    // The Titan team attacks through the planet's orange ruins.
    titanRuinsBattle: {from: '01:46:11.06', to: '01:46:17.06', broll: true},
    // Thanos raises his hand while explaining what the completed gauntlet can do.
    thanosExplainsPlan: {from: '01:47:45.30', to: '01:47:51.30', broll: true},
    // Mantis clings to Thanos as the others struggle to hold him.
    mantisSubduesThanos: {from: '01:49:20.19', to: '01:49:26.19', broll: true},
    // Iron Man and Spider-Man fight side by side amid Titan's wreckage.
    ironManSpiderManTitan: {from: '01:50:52.02', to: '01:50:58.02', broll: true},
    // The Titan team launches another coordinated attack on Thanos.
    titanTeamAttack: {from: '01:52:26.21', to: '01:52:32.21', broll: true},
    // The Wakandan laboratory exterior rises above the battlefield.
    wakandaLab: {from: '01:54:02.24', to: '01:54:08.24', broll: true},
    // Falcon dives low over the Wakandan grass in red-winged armour.
    falconBattle: {from: '01:55:35.73', to: '01:55:41.73', broll: true},
    // Two fighters collide among the trees at the edge of the Wakandan battle.
    wakandaForestClash: {from: '01:57:04.11', to: '01:57:10.11', broll: true},
    // A broad green battlefield and the Wakandan skyline fill the frame.
    wakandaBattlefieldWide: {from: '01:58:44.95', to: '01:58:50.95', broll: true},
    // Thanos steps through the trees onto the Wakandan battlefield.
    thanosArrives: {from: '02:00:19.38', to: '02:00:25.38', broll: true},
    // Thanos advances through smoke as the Avengers close around him.
    thanosAdvances: {from: '02:01:54.07', to: '02:02:00.07', broll: true},
    // Blue and orange energy collide during the last exchange on Titan.
    titanFinalExchange: {from: '02:03:25.15', to: '02:03:31.15', broll: true},
    // Thanos stands inside blue Space Stone energy as he leaves Titan.
    thanosSpaceStone: {from: '02:05:01.89', to: '02:05:07.89', broll: true},
    // Wanda faces Thanos in the forest while protecting Vision.
    wandaFacesThanos: {from: '02:06:36.12', to: '02:06:42.12', broll: true},
    // Vision's face glows red as Wanda destroys the Mind Stone.
    visionStoneShatters: {from: '02:08:09.31', to: '02:08:15.31', broll: true},
    // Thanos grips Vision after reversing the stone's destruction.
    thanosRewindsTime: {from: '02:09:45.74', to: '02:09:51.74', broll: true},
    // Thanos stands in profile against the orange Soul World horizon.
    soulWorld: {from: '02:11:18.83', to: '02:11:24.83', broll: true},
    // The Wakandan forest falls quiet immediately after the snap.
    wakandaAfterSnap: {from: '02:12:53.06', to: '02:12:59.06', broll: true},
    // Tony stands alone in Titan's orange light as his allies disappear.
    titanAfterSnap: {from: '02:14:27.30', to: '02:14:33.30', broll: true},
    // Thanos walks through the green landscape beside his distant hut.
    thanosGarden: {from: '02:16:07.30', to: '02:16:13.30', broll: true},
    // An empty city street appears through Fury and Hill's windshield after the impact.
    furyHillCar: {from: '02:27:47.30', to: '02:27:53.30', broll: true},
    // An abandoned car and empty street reveal the spreading post-credit chaos.
    postCreditStreet: {from: '02:28:12.30', to: '02:28:18.30', broll: true},
    // Nick Fury reaches for the pager as people vanish around him.
    furyPager: {from: '02:28:37.30', to: '02:28:43.30', broll: true},
  },
  beats: [
    // Cold open: Thanos speaks first, followed by the owner's verdict inside the first 30 seconds.
    {chapter: 'Cold open', clip: 'dreadDestiny'},
    {say: "My verdict is simple. This is the best culmination of the past movies, all combined into one action-packed film. Thanos became the greatest villain of all time. Nine point five out of ten. Avengers: Infinity War is the day Thanos won.", shots: [{broll: 'statesmanWreck'}, {image: 'still-thanos-standing-rocky-ground'}, {broll: 'asgardianShipFlames'}, {card: 'title'}]},
    {say: "We will trace ten years of setup, and the choice to make Thanos the lead. Then two giant productions, heroes meeting for the first time, the choice on Vormir, and the snap.", shots: [{broll: 'infinityStoneDiagram'}, {image: 'portrait-josh-brolin', caption: 'Josh Brolin', at: 'Thanos'}, {image: 'key-art-heroes-lineup', at: 'heroes'}, {broll: 'wakandaAfterSnap', at: 'snap'}]},

    // The film cashes in the MCU's first decade and reorganises its earlier objects around one pursuit.
    {chapter: 'Ten years of setup', say: "Infinity War was the nineteenth film in the Marvel Cinematic Universe. It followed both Avengers films. At D23 Expo in twenty seventeen, Marvel showed a clip highlighting ten years of MCU films. The crossover was collecting a decade of characters and unfinished business.", shots: [{broll: 'ironManOnQShip'}, {broll: 'sanctumWarning'}, {image: 'key-art-group-stones'}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'Ten years'}}]},
    {say: "Marvel later released a compilation of earlier trailers paired with fan reaction videos. The first teaser debuted on Good Morning America on November twenty-ninth, twenty seventeen. It reached two hundred thirty million views in its first twenty-four hours, then the most for a trailer in that period.", shots: [{card: 'list', title: 'A decade in trailers', items: ['Earlier MCU trailers', 'Fan reaction videos']}, {card: 'steps', at: 'Good', title: 'First teaser', items: [{year: 'Nov 29, 2017', text: 'Debut'}, {year: '24 hours', text: 'Record views'}]}, {card: 'numbers', at: 'two', items: [{value: '230M', label: 'views in 24 hours'}]}, {mascot: {pose: 'point', expression: 'neutral', bubble: 'Trailer record'}, at: 'then'}]},
    {say: "Marvel announced the project in October twenty fourteen as Avengers: Infinity War, Part One. Anthony and Joe Russo were hired to direct in April twenty fifteen. One month later, Christopher Markus and Stephen McFeely signed on to write both films. Marvel shortened the first title to Avengers: Infinity War in July twenty sixteen.", shots: [{image: 'portrait-russo-brothers', caption: 'Anthony and Joe Russo'}, {card: 'steps', title: 'Building Infinity War', items: [{year: '2014', text: 'Two-part project announced'}, {year: '2015', text: 'Russos, Markus and McFeely join'}, {year: '2016', text: 'First film retitled'}]}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'Both films'}, at: 'month'}, {mascot: {pose: 'point', expression: 'neutral', bubble: 'One title'}, at: 'shortened'}]},
    {say: "The screenplay drew from Jim Starlin's Infinity Gauntlet comic and Jonathan Hickman's Infinity. Anthony Russo described a nineteen nineties heist influence, with Thanos making a smash-and-grab run at the Stones.", shots: [{broll: 'thanosRealityStone'}, {broll: 'statesmanExplosion', at: 'Jonathan'}, {mascot: {pose: 'think', expression: 'neutral', bubble: 'Heist structure'}, at: 'making'}]},
    {say: "Kevin Feige said the two films were distinct projects with shared elements, not one story cut in half.", shots: [{card: 'list', title: 'The plan', items: ['Two distinct films', 'Shared elements', 'Not one film split in half']}, {mascot: {pose: 'think', expression: 'neutral', bubble: 'Heist structure'}, at: 'shared'}]},
    {say: "Inside the film, each Stone carries a different route. The Space Stone begins in the Tesseract. The Mind Stone is in Vision. The Reality Stone is held on Knowhere. Doctor Strange guards the Time Stone. The Soul Stone is hidden on Vormir. Thanos already has the Power Stone when the story begins.", shots: [{broll: 'lokiTesseract'}, {broll: 'visionAtCompound'}, {broll: 'gamoraKnowhere'}, {broll: 'strangeOnTitan'}, {mascot: {pose: 'point', expression: 'neutral', bubble: 'Six routes'}}]},
    {say: "That opening skips the conquest of Xandar and starts after the Power Stone has fallen. Thanos takes the Space Stone from the Tesseract, defeats Hulk, kills Loki, and destroys the Asgardian ship. The film opens with the chase already under way. Next, why Thanos is the lead.", shots: [{broll: 'spaceStoneGauntlet'}, {mascot: {pose: 'point', expression: 'neutral', bubble: 'Power Stone'}, at: 'Thanos'}, {broll: 'heimdallLastStand', at: 'destroys'}, {mascot: {pose: 'facepalm', expression: 'sad', bubble: 'Already moving'}, at: 'film'}]},
    {clip: 'noResurrections'},

    // Thanos is not merely the threat; the writers describe the film as his journey.
    {chapter: 'Thanos is the lead', say: "Kevin Feige said Thanos could almost be called the film's main character. Stephen McFeely went further. He called this Thanos's hero journey and described him as the protagonist. Six Stones. One goal. McFeely's view is that the film follows Thanos.", shots: [{broll: 'thanosCollector'}, {image: 'still-thanos-close-up-firelight', at: 'McFeely'}, {mascot: {pose: 'think', expression: 'neutral', bubble: 'His journey'}, at: 'protagonist'}, {broll: 'thanosExplainsPlan', at: 'Six'}, {image: 'still-thanos-close-up-sharp', at: 'follows'}]},
    {say: "Josh Brolin supplied Thanos's voice and performed motion capture on set. McFeely said the story had to show that the things most important to Thanos were not only power or an idea, but people. So Gamora sits inside his story.", shots: [{image: 'portrait-josh-brolin', caption: 'Josh Brolin'}, {image: 'still-thanos-standing-rocky-ground', at: 'motion'}, {mascot: {pose: 'think', expression: 'neutral', bubble: 'People'}, at: 'important'}, {broll: 'gamoraOnSanctuary', at: 'people'}, {broll: 'youngGamoraMemory', at: 'Gamora'}, {image: 'still-thanos-close-up-firelight', at: 'story'}]},
    {say: "The opening shows the armour as Thanos attacks the Asgardian ship. For most of the film, he does not wear it. That symbolises his growing power as he collects the Stones.", shots: [{broll: 'thanosArmored'}, {image: 'still-thanos-gauntlet-planet', at: 'For'}]},
    {say: "That performance passed through a large effects pipeline. Industrial Light and Magic, Framestore, Method Studios, Weta Digital and D-neg created visual effects for the film.", shots: [{broll: 'ebonyMawStreet'}, {broll: 'mawInSmoke'}]},
    {say: "Cinesite, Digital Domain, Rise, Lola V F X and Perception also created visual effects.", shots: [{broll: 'ironManStreetFight'}, {broll: 'guardiansCockpit', at: 'Lola'}]},
    {say: "Joe Russo described Thor as the film's driving hero arc, standing directly against Thanos's argument. He said Thor would have been the main protagonist if he had killed Thanos. Next, how the production handled that scale.", shots: [{broll: 'rocketCockpit'}, {image: 'portrait-chris-hemsworth', caption: 'Chris Hemsworth', at: 'Thanos'}, {broll: 'nidavellirDistant', at: 'main'}]},
    {clip: 'perfectlyBalanced'},

    // Re-hook one: the scale behind the finished crossover.
    {chapter: 'Shooting two films at once', say: "The production was huge. Principal photography began on January twenty-third, twenty seventeen, at Pinewood Atlanta Studios under the working title Mary Lou. Infinity War and Endgame were shot back-to-back. Filming continued until July, with a large cast mostly reprising roles from earlier Marvel films.", shots: [{broll: 'nidavellirForge'}, {broll: 'wakandaJetArrival'}, {broll: 'tonyPepperPark'}, {broll: 'avengersReunite'}]},
    {say: "In early February, Marvel confirmed Robert Downey Junior as Tony Stark, Chris Pratt as Peter Quill, and Tom Holland as Peter Parker. The estimated production budget ranged from three hundred twenty-five million to four hundred million dollars, making it one of the most expensive films ever made.", shots: [{card: 'list', title: 'Cast confirmed', items: ['Robert Downey Jr. as Tony Stark', 'Chris Pratt as Peter Quill', 'Tom Holland as Peter Parker']}, {card: 'numbers', at: 'estimated', items: [{value: '$325M–$400M', label: 'estimated budget range'}]}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'Huge production'}, at: 'expensive'}]},
    {say: "Both films used Arri Alexa IMAX two-dimensional cameras. Infinity War was the first Hollywood feature shot entirely with IMAX digital cameras. One camera system covered the whole shoot.", shots: [{broll: 'cullObsidianAttack'}, {broll: 'ironManQShip'}, {broll: 'wakandaShield'}]},
    {say: "Filming expanded beyond the Atlanta stages. The production shot in Edinburgh, Glasgow and the Scottish Highlands, then in downtown Atlanta, Atlanta's Central Park and Queens. Principal photography concluded on July fourteenth, twenty seventeen. The final Thanos garden scene used footage of the Banaue Rice Terraces in the Philippines.", shots: [{broll: 'edinburghStation'}, {broll: 'ironManTitanLanding'}, {card: 'steps', title: 'Production route', items: [{year: 'UK', text: 'Edinburgh, Glasgow, Highlands'}, {year: 'USA', text: 'Atlanta and Queens'}]}, {card: 'list', title: 'Final scene', items: ['Banaue Rice Terraces', 'Ifugao, Philippines']}]},
    {say: "Secrecy continued into the press tour. In early April, the Russos showed only a limited amount of footage at press screenings to reduce the chance of spoilers leaking. Collider's Adam Chitwood called that highly unusual. Most Marvel films were normally shown to press in full about a month before release.", shots: [{broll: 'strangeStreetMagic'}, {mascot: {pose: 'facepalm', expression: 'neutral', bubble: 'No spoilers'}}, {broll: 'gamoraBriefing'}, {card: 'numbers', items: [{value: 'April 2018', label: 'limited press footage'}, {value: 'Full film', label: 'normally shown a month earlier'}]}]},

    // Subscribe card appears once, at roughly forty percent of the narrated script.
    {say: "If this production story is useful, subscribe and tap the bell. Next, heroes from different corners of the universe meet for the first time.", shots: [{card: 'subscribe'}, {mascot: {pose: 'point', expression: 'neutral', bubble: 'Heroes meet'}, at: 'Next'}]},

    // The crossover is organised as separate teams, not one permanent crowd.
    {chapter: 'Teams that never met', say: "Thor's route begins with the Guardians answering the Asgardian ship's distress call. They rescue him, then split. Thor takes Rocket and Groot toward Nidavellir to find Eitri and build Stormbreaker. Quill, Gamora, Drax and Mantis go to Knowhere, where Thanos already has the Reality Stone.", shots: [{broll: 'thorOnBenatar'}, {broll: 'guardiansDebate'}, {broll: 'rocketStarMap'}, {broll: 'knowhereBurns'}]},
    {clip: 'sandwichAway'},
    {say: "On Earth, Bruce Banner warns Doctor Strange and Wong about Thanos. They bring in Tony Stark. Ebony Maw captures Strange. Tony and Peter Parker sneak aboard Maw's ship while Wong stays behind to guard the Sanctum. On Titan, they meet Quill, Drax and Mantis.", shots: [{broll: 'strangeMeetsTony'}, {broll: 'mawTorturesStrange'}, {broll: 'qShipRescue'}, {broll: 'tonyPeterTitan'}]},
    {say: "A third group forms around Vision. Proxima Midnight and Corvus Glaive attack Wanda and Vision in Edinburgh for the Mind Stone. Steve Rogers, Natasha Romanoff and Sam Wilson rescue them. The group eventually reaches Wakanda, where Shuri tries to remove the Stone without killing Vision.", shots: [{broll: 'wandaVisionEdinburgh'}, {broll: 'secretAvengersRescue'}, {broll: 'wakandaLab'}]},
    {clip: 'tradeLives'},
    {say: "The Wakanda battle joins another set of films. T'Challa and the Wakandan forces defend the city with the Avengers.", shots: [{broll: 'wakandaWelcome'}, {broll: 'tchallaAndSteve'}]},
    {say: "The actors playing Wakandans improvised their war chants on set. Black Panther was filming at the same time. The Russos had not seen its footage yet, and called the moment incredibly cool.", shots: [{broll: 'wakandaMelee'}, {broll: 'wakandanGunLine'}, {broll: 'falconBattle'}]},
    {clip: 'wakandaForever'},
    {say: "These strands remain separate for most of the runtime. Tony stays with the Titan group while Steve stays with the Wakanda group. Thor meets the Guardians and later reaches Wakanda. Strange and Peter fight beside Tony on Titan. The two main battlefields finally move toward the same loss. Next, the choice on Vormir.", shots: [{broll: 'pastureWide'}, {broll: 'guardiansGather'}, {broll: 'ironManSpiderManTitan'}, {broll: 'wakandaBattlefieldWide'}]},

    // Mid-roll style re-hook two: the story makes Thanos pay for a Stone.
    {chapter: 'Vormir and the choice', say: "The Soul Stone forces the film to slow down. Thanos captures Gamora after the Guardians reach Knowhere. She reveals Vormir's location to save Nebula from torture. On Vormir, Red Skull explains that the Stone requires its seeker to sacrifice someone he loves.", shots: [{broll: 'thanosGamoraMeal'}, {broll: 'gamoraCaptive'}, {broll: 'thanosInterrogation'}, {broll: 'vormirClimb'}]},
    {clip: 'smallPrice'},
    {say: "Thanos sacrifices Gamora and wakes with the Soul Stone. McFeely said the film had to show what meant most to him. It was not just power or an ideal; it was people. On Vormir, that means Gamora.", shots: [{broll: 'gamoraOnVormir'}, {broll: 'thanosGamoraVormir'}, {broll: 'soulStoneAftermath'}]},
    {say: "The scene does not end his mission. It sends him to Titan with four Stones and two still to take. The heroes there nearly remove the gauntlet, but Nebula realises Gamora is dead. Quill attacks Thanos in anger, and Thanos breaks their hold. Next, all six routes close around one completed snap.", shots: [{broll: 'titanRuinsBattle'}, {broll: 'mantisSubduesThanos'}, {broll: 'titanTeamAttack'}, {broll: 'titanFinalExchange'}]},
    {clip: 'hardestChoices'},

    // The ending lets the antagonist complete the goal the structure has tracked from the opening.
    {chapter: 'The snap', say: "Doctor Strange looks through millions of possible futures and sees only one in which the Avengers win. After Thanos wounds Tony, Strange gives up the Time Stone in exchange for Tony's life. When Tony asks why, Strange says they are in the endgame.", shots: [{broll: 'strangeSeesFutures'}, {mascot: {pose: 'think', expression: 'neutral', bubble: 'One future'}}, {image: 'still-new-york-strange-stark-wong-banner', at: 'exchange'}]},
    {clip: 'endgameNow'},
    {say: "In Wakanda, Shuri cannot finish separating the Mind Stone from Vision before Thanos arrives. Wanda destroys Vision and the Stone. Thanos uses the Time Stone to reverse that act, takes the Mind Stone from Vision, and completes the gauntlet. Every route established earlier has now closed around one hand.", shots: [{broll: 'thanosArrives'}, {broll: 'wandaFacesThanos'}, {broll: 'visionStoneShatters'}, {broll: 'thanosRewindsTime'}]},
    {say: "Thor's parallel mission reaches the battlefield too. After Eitri helps create Stormbreaker, he, Rocket and Groot arrive in Wakanda. Thor strikes Thanos with it and severely wounds him. The attack lands, but it does not prevent the completed gauntlet from being used.", shots: [{broll: 'eitriWorkshop'}, {broll: 'nidavellirApproach', at: 'Stormbreaker'}, {broll: 'buckyAndRocket', at: 'Wakanda'}, {broll: 'thanosAdvances', at: 'attack'}]},
    {clip: 'onlyIfIDie'},
    {clip: 'bringMeThanos'},
    {say: "The final exchange gives Thor a hit and Thanos the last word.", shots: [{broll: 'wakandaForestClash'}]},
    {clip: 'goneForHead'},
    {say: "Thanos snaps. Half of all life begins to disintegrate. Bucky, T'Challa, Groot, Wanda, Sam, Mantis, Drax, Quill, Strange and Peter are among those who vanish. Tony and Nebula remain on Titan. Banner, Steve, Natasha, Rhodey, Rocket, Thor, Okoye and M'Baku remain in Wakanda.", shots: [{broll: 'soulWorld'}, {image: 'key-art-thanos-heroes-colour', at: 'Bucky'}, {image: 'character-poster-scarlet-witch', at: 'Wanda'}, {broll: 'draxInvisible', at: 'Drax'}, {broll: 'titanWreckage', at: 'Strange'}, {image: 'portrait-tom-holland', at: 'Peter'}, {broll: 'titanAfterSnap', at: 'Titan'}, {image: 'still-captain-america-bearded', at: 'Steve'}, {image: 'still-wakanda-hulkbuster', at: 'Okoye'}]},
    {say: "Peter Parker's death scene was not as drawn out in the script. Robert Downey Junior helped coach Tom Holland through it.", shots: [{image: 'portrait-tom-holland', caption: 'Tom Holland'}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'Coached'}}]},
    {clip: 'feelSoGood'},
    {say: "The last image belongs to Thanos. He watches a sunrise on a remote planet after completing the objective. In the orange Soul World, young Gamora asks what it cost. The film gives him the answer alone. Then, my take.", shots: [{image: 'still-thanos-close-up-sharp'}, {broll: 'thanosGarden', at: 'sunrise'}, {mascot: {pose: 'think', expression: 'sad', bubble: 'What cost?'}, at: 'cost'}]},
    {clip: 'everything'},

    // Owner's take only; no cons were supplied, so the score card has no cons field.
    {chapter: 'My take', say: "My take is nine point five out of ten. For me, this is the best culmination of the past movies, all combined into one action-packed film. And Thanos became the greatest villain of all time. That is my take. Now, what happened next.", shots: [{card: 'score', score: '9.5', reasons: ['Past films culminate in one story', 'Action-packed crossover', 'Thanos became the greatest villain']}, {image: 'poster-hindi-title'}, {image: 'key-art-thanos-heroes-colour', at: 'culmination'}, {image: 'still-thanos-gauntlet-planet', at: 'Thanos'}]},

    // Results, Endgame, post-credits and the sourced Doomsday link.
    {chapter: 'What happened next', say: "Box Office Mojo lists a domestic opening of about two hundred fifty-seven point seven million dollars. Its original worldwide release reached about two point zero four eight billion. The all-releases total is about two point zero five two billion, including the twenty twenty re-release. The site lists a three hundred fifty million dollar budget.", shots: [{image: 'poster-turkish-title'}, {card: 'numbers', items: [{value: '$257.7M', label: 'domestic opening'}, {value: '$2.048B', label: 'original release worldwide'}]}, {card: 'numbers', items: [{value: '$2.052B', label: 'all releases worldwide'}, {value: '$350M', label: 'listed budget'}]}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'Listed budget'}}]},
    {say: "The film became the fastest to reach one billion dollars worldwide, doing it in eleven days. It crossed two billion in forty-eight days and was the fourth film to pass that mark. Its worldwide opening weekend was about six hundred forty point five million dollars, then the largest ever.", shots: [{image: 'key-art-group-stones'}, {broll: 'benatarControls', at: 'crossed'}, {mascot: {pose: 'point', expression: 'neutral', bubble: 'Record pace'}, at: 'opening'}, {card: 'numbers', items: [{value: '11 days', label: 'to $1B worldwide'}, {value: '48 days', label: 'to $2B worldwide'}]}, {card: 'numbers', items: [{value: '$640.5M', label: 'worldwide opening weekend'}]}]},
    {say: "In India, the film opened on nearly two thousand screens in four languages, the biggest release there for a Hollywood film. IMAX brought in one hundred forty million dollars worldwide, the largest total for a Marvel film in that format. Fandango said its first twenty-four hours set a superhero pre-sales record.", shots: [{card: 'numbers', items: [{value: 'Nearly 2,000', label: 'screens in India'}, {value: '4', label: 'languages'}]}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'Four languages'}}, {card: 'numbers', items: [{value: '$140M', label: 'worldwide IMAX'}]}, {card: 'numbers', items: [{value: '24 hours', label: 'superhero pre-sales record'}]}]},
    {say: "Rotten Tomatoes lists an eighty-five percent Tomatometer from four hundred eighty-six reviews, with a critics average of seven point seven out of ten. The audience score is ninety-two percent. The film later received an Academy Award nomination for Best Visual Effects.", shots: [{image: 'poster-hindi-title'}, {card: 'numbers', items: [{value: '85%', label: 'Tomatometer'}, {value: '486', label: 'critic reviews'}]}, {card: 'numbers', items: [{value: '92%', label: 'audience score'}, {value: '7.7/10', label: 'critics average'}]}, {mascot: {pose: 'point', expression: 'neutral', bubble: 'The credits'}}]},
    {say: "Metacritic gave the film sixty-eight out of one hundred from fifty-four critics. CinemaScore audiences gave it an A. PostTrak reported eighty-seven percent overall positive, with a sixty-eight percent definite recommend.", shots: [{broll: 'quillGamoraPromise'}, {card: 'numbers', items: [{value: '68/100', label: 'Metacritic'}, {value: '54', label: 'critics'}]}, {card: 'numbers', items: [{value: 'A', label: 'CinemaScore'}, {value: '87%', label: 'PostTrak positive'}]}, {mascot: {pose: 'present', expression: 'neutral', bubble: '68% recommend'}}]},
    {say: "Avengers: Endgame came in twenty nineteen. It was shot back-to-back with Infinity War, as a direct sequel.", shots: [{image: 'key-art-heroes-lineup'}, {image: 'portrait-russo-brothers', caption: 'Anthony and Joe Russo', at: 'shot'}]},
    {say: "One more thing about the credits. The post-credit scene shows the snap reaching Nick Fury and Maria Hill. Both are uncredited cameos. Before Fury disintegrates, he sends an emergency signal on a modified pager.", shots: [{broll: 'furyHillCar'}, {broll: 'postCreditStreet'}, {broll: 'furyPager'}]},
    {say: "The road now also circles toward Avengers: Doomsday. Anthony and Joe Russo are directing it. Robert Downey Junior plays Victor von Doom, Doctor Doom. Chris Hemsworth is listed as Thor, and Tom Hiddleston as Loki. Its United States release is scheduled for December eighteenth, twenty twenty-six.", shots: [{image: 'doom-teaser-poster'}, {mascot: {pose: 'point', expression: 'neutral', bubble: 'Russos direct'}, at: 'Anthony'}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'Doctor Doom'}, at: 'Robert'}, {image: 'portrait-chris-hemsworth', caption: 'Chris Hemsworth', at: 'Chris'}, {image: 'portrait-tom-hiddleston', caption: 'Tom Hiddleston', at: 'Tom'}, {card: 'doom', at: 'United', lines: ['Russos direct', 'Downey is Doctor Doom', 'Thor and Loki in the cast', 'US: Dec 18, 2026']}]},
    {say: "Next on the road: Ant-Man and the Wasp, the twentieth film in the Marvel Cinematic Universe. Peyton Reed directs. Like, share, and see you there.", shots: [{card: 'next'}, {card: 'outro'}]},
    {hold: 20, shots: [{card: 'endscreen'}]},
  ],
};

// Road to Doomsday: Ant-Man and the Wasp (2018). English long-form revisit, 1920x1080.
// Thesis episode: the owner's 6.5/10 verdict is stated at the start and revisited in My take.
// Factual sections remain neutral and sourced. Short film clips (6 s or less) from the owner's
// English track play as transformative commentary in the theatre frame.
import type {Episode} from '../types';

const AMATW = 'D:/Movies/MCU/Ant-Man and the Wasp (2018).mkv';

export const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/Ant-Man_and_the_Wasp', note: 'Film credits, MCU position, Civil War and house-arrest setup, development, Peyton Reed returning, Paul Rudd co-writing, Hope van Dyne and the title, cast, Ghost and the Steven Spielberg recommendation, Janet van Dyne, de-aging, plot, scale gags, production, mid-credits scene and reception.'},
  {url: 'https://www.boxofficemojo.com/title/tt5095030/', note: 'Domestic opening of $75,812,205; domestic total of $216,648,740; international total of $406,025,399; worldwide total of $622,674,139.'},
  {url: 'https://www.rottentomatoes.com/m/ant_man_and_the_wasp', note: 'Tomatometer 87% from 445 reviews, Popcornmeter 78%, and the critics consensus calling the film a lighter, brighter MCU palate cleanser.'},
  {url: 'https://www.rogerebert.com/reviews/ant-man-and-the-wasp-2018', note: 'Simon Abrams review: a "messy, but satisfying super-sequel"; the car chases, fight scenes and comedic routines are where the film takes off.'},
  {url: 'https://time.com/5327169/ant-man-and-the-wasp-review/', note: 'Stephanie Zacharek review: small stakes, cute gags, Wasp as a second banana, and the film being "hard to actively dislike".'},
  {url: 'https://comicbook.com/2018/07/16/ant-man-and-the-wasp-mid-credits-scene-peyton-reed-avengers-infinity-war/', note: 'Peyton Reed on wrapping the main film in a "neat bow" before using the mid-credits scene to "punch the audience in the gut".'},
  {url: 'https://comicbook.com/marvel/2019/05/23/how-avengers-endgame-changed-quantum-realm/', note: 'Endgame used the Quantum Realm for the time heist; its quantum tunnel references the van tunnel from Ant-Man and the Wasp, and a time GPS guides the different paths.'},
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Doomsday', note: 'Paul Rudd returns as Scott Lang / Ant-Man in Avengers: Doomsday.'},
  {url: 'https://en.wikipedia.org/wiki/Captain_Marvel_(film)', note: 'Next film on the road: Captain Marvel.'},
];

export const episode: Episode = {
  slug: 'ant-man-and-the-wasp',
  film: 'Ant-Man and the Wasp',
  year: 2018,
  title: 'Ant-Man and the Wasp (2018): The Filler Before Endgame? | Road to Doomsday',
  source: AMATW,
  next: 'Captain Marvel',
  sources: SOURCES,
  musicCredit: '"Golden Hour", original music made for Movie Idiots. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0). Orchestral samples: VSCO 2 Community Edition by Versilian Studios and Simon Dalzell.',
  youtube: {
    description: "Is Ant-Man and the Wasp just filler between Infinity War and Endgame? Peyton Reed's sequel gives Hope van Dyne the Wasp name in the title and sends Hank Pym after Janet in the Quantum Realm. Then its mid-credits scene points toward Endgame. My score is 6.5/10: a palate cleanser with one or two comedic moments, not much impact, and an end-credits scene that matters.",
    hashtags: ['AntManAndTheWasp', 'Marvel', 'RoadToDoomsday'],
    tags: ['ant man and the wasp 2018', 'ant man and the wasp review', 'ant man and the wasp filler', 'ant man and the wasp ending', 'ant man quantum realm', 'ant man endgame setup', 'wasp evangeline lilly', 'michelle pfeiffer janet van dyne', 'ghost hannah john kamen', 'peyton reed ant man', 'ant man car chase', 'ant man box office', 'avengers endgame quantum realm', 'avengers doomsday ant man', 'road to doomsday', 'mcu in order'],
  },
  clips: {
    // Dialogue: Scott calls for the vanished Pym family from inside the Quantum Realm.
    hankHopeJanet: {from: '01:50:46.06', to: '01:50:51.25', line: 'Hank? / Hope? / Janet?'},
    // Dialogue: Cassie explains the trophy she gave Scott while they play at home.
    greatestGrandma: {from: '00:05:34.35', to: '00:05:40.10', line: "This is the best birthday present you ever got me. / I'm so touched you think I'm the world's greatest grandma."},
    // Dialogue: Scott reacts to Hope using the completed Wasp suit.
    gaveHerWings: {from: '00:24:57.80', to: '00:25:01.51', line: 'Hold on, you gave her wings?'},
    // Dialogue: Kurt gives the phasing intruder a folkloric name.
    babaYaga: {from: '00:30:15.90', to: '00:30:21.20', line: 'Like Baba Yaga. / Baba Yaga, the witch.'},
    // Dialogue: Ava explains what SHIELD made of her condition.
    weaponizedMe: {from: '00:47:24.70', to: '00:47:27.30', line: 'They weaponized me.'},
    // Dialogue: Luis recognises the interrogation drug immediately.
    truthSerum: {from: '00:53:41.65', to: '00:53:47.45', line: "Oh, is that truth serum? / There's no such thing as truth serum. That's just nonsense from TV."},
    // Dialogue: Janet briefly speaks through Scott to Hank and Hope.
    hiHoney: {from: '01:00:23.90', to: '01:00:29.75', line: 'Janet? / Hi, honey.'},
    // Dialogue: Scott misunderstands Jimmy Woo's warning as a social invitation.
    partyOrDinner: {from: '01:44:48.69', to: '01:44:53.94', line: 'I thought you were inviting me somewhere. / Why would I do that?'},
    // Dialogue: Hope warns Scott before his mid-credits trip into the Quantum Realm.
    timeVortex: {from: '01:49:42.90', to: '01:49:47.00', line: "And don't get sucked into a time vortex. / We won't be able to save you."},

    // B-roll: Janet and Hank prepare for the missile mission in the opening flashback.
    janetMission: {from: '00:00:34.80', to: '00:00:40.20', broll: true},
    // Janet shrinks between the missile's panels and disappears into the Quantum Realm.
    janetShrinks: {from: '00:01:14.60', to: '00:01:20.10', broll: true},
    // Scott crosses his home while serving house arrest.
    scottAtHome: {from: '00:04:04.70', to: '00:04:09.85', broll: true},
    // Scott and Cassie crawl through their cardboard Ant-Man adventure.
    cassieMaze: {from: '00:04:34.70', to: '00:04:40.10', broll: true},
    // Jimmy Woo reviews the terms of Scott's house arrest.
    ankleMonitor: {from: '00:07:45.10', to: '00:07:50.45', broll: true},
    // Jimmy Woo and the FBI inspect Scott's house.
    wooInspection: {from: '00:08:19.70', to: '00:08:25.23', broll: true},
    // Scott reviews the X-Con Security proposal while confined to the house.
    securityProposal: {from: '00:10:54.70', to: '00:11:00.10', broll: true},
    // Scott secretly calls Hank about the dream.
    scottCallsHank: {from: '00:12:34.70', to: '00:12:40.10', broll: true},
    // Hope drives Scott away after taking him from his house.
    hopeTakesScott: {from: '00:14:39.70', to: '00:14:44.55', broll: true},
    // Hank reveals the building-sized laboratory reduced to luggage.
    mobileLab: {from: '00:16:59.70', to: '00:17:05.10', broll: true},
    // The circular quantum tunnel powers up inside the laboratory.
    quantumTunnel: {from: '00:18:09.70', to: '00:18:15.10', broll: true},
    // Hope meets Sonny Burch at the restaurant.
    hopeMeetsBurch: {from: '00:22:39.70', to: '00:22:45.10', broll: true},
    // The Wasp fights Burch's men across the restaurant kitchen.
    waspKitchenFight: {from: '00:25:14.70', to: '00:25:19.80', broll: true},
    // The Wasp faces Ghost during the restaurant escape.
    waspFacesGhost: {from: '00:27:10.50', to: '00:27:15.90', broll: true},
    // Ghost phases through Scott during their first fight.
    ghostPhases: {from: '00:28:17.72', to: '00:28:22.70', broll: true},
    // Scott regains his footing after the first fight with Ghost.
    antManAfterFight: {from: '00:28:44.70', to: '00:28:50.10', broll: true},
    // Bill Foster faces Hank, Hope and Scott at the university.
    billFoster: {from: '00:34:32.00', to: '00:34:37.40', broll: true},
    // Child-sized Scott runs through the school corridor.
    childSizeScott: {from: '00:40:19.77', to: '00:40:25.10', broll: true},
    // Ghost rests inside the stabilising chamber in her hideout.
    ghostChamber: {from: '00:42:42.00', to: '00:42:47.40', broll: true},
    // Young Ava watches her father's quantum experiment fail.
    avaBackstory: {from: '00:45:29.70', to: '00:45:35.10', broll: true},
    // Ava walks through the hideout after describing her containment suit.
    ghostSuit: {from: '00:47:23.06', to: '00:47:28.10', broll: true},
    // Hank and Hope work around the quantum tunnel controls.
    tunnelControls: {from: '00:49:19.70', to: '00:49:25.10', broll: true},
    // Bill explains the plan to use Janet's energy to stabilise Ava.
    ghostNeedsEnergy: {from: '00:51:09.70', to: '00:51:15.10', broll: true},
    // Burch's men surround Luis at X-Con Security.
    luisCaptured: {from: '00:53:24.70', to: '00:53:30.10', broll: true},
    // Luis launches into his fast account under the interrogation drug.
    luisStory: {from: '00:56:09.70', to: '00:56:15.10', broll: true},
    // Janet's signal moves through Scott inside the lab.
    janetSignal: {from: '00:59:44.70', to: '00:59:50.10', broll: true},
    // Scott races back toward home before Woo can catch him outside.
    scottRunsHome: {from: '01:05:12.00', to: '01:05:17.40', broll: true},
    // Cassie visits Scott while he is back under house arrest.
    cassieVisit: {from: '01:07:14.70', to: '01:07:20.10', broll: true},
    // Hank's pod is prepared for the rescue trip into the Quantum Realm.
    rescuePod: {from: '01:16:44.00', to: '01:16:49.40', broll: true},
    // Hank's pod begins its descent into the Quantum Realm.
    hankQuantumEntry: {from: '01:16:54.70', to: '01:16:59.67', broll: true},
    // The pod travels through the shifting layers of the Quantum Realm.
    quantumLayers: {from: '01:24:59.70', to: '01:25:05.10', broll: true},
    // Hank pilots the pod through the Quantum Realm.
    hankInQuantumPod: {from: '01:21:19.70', to: '01:21:25.32', broll: true},
    // Luis drives the van through San Francisco with the lab aboard.
    vanChase: {from: '01:23:09.70', to: '01:23:14.58', broll: true},
    // Cars change size in the middle of the San Francisco pursuit.
    chaseScaleGag: {from: '01:21:59.21', to: '01:22:04.80', broll: true},
    // A giant Hello Kitty Pez dispenser flies toward Burch's vehicle.
    giantPez: {from: '01:22:16.70', to: '01:22:22.10', broll: true},
    // Giant-Man rises from the bay beside the ferry.
    giantManBay: {from: '01:28:16.70', to: '01:28:21.68', broll: true},
    // The pursuit reaches the San Francisco waterfront.
    waterfrontChase: {from: '01:27:59.70', to: '01:28:05.10', broll: true},
    // Luis takes the wheel of an enlarged vintage toy car.
    luisHotWheels: {from: '01:26:13.43', to: '01:26:18.10', broll: true},
    // Hank finds Janet alive inside the Quantum Realm.
    hankFindsJanet: {from: '01:32:37.70', to: '01:32:43.10', broll: true},
    // Hank and Janet race back through the Quantum Realm.
    quantumEscape: {from: '01:32:17.70', to: '01:32:23.35', broll: true},
    // Janet places her hands on Ava and temporarily stabilises her.
    janetHealsAva: {from: '01:40:32.57', to: '01:40:38.10', broll: true},
    // Hank, Janet and Hope stand together after the rescue.
    familyReunion: {from: '01:39:10.37', to: '01:39:15.10', broll: true},
    // The Pym family prepares the miniature quantum tunnel on the rooftop.
    // Scott in the Ant-Man helmet in the quantum realm, early dream/flash
    helmetEarly: {from: '00:02:10.70', to: '00:02:16.10', broll: true},
    // Hank at the lab control panel
    labPanel: {from: '00:20:20.70', to: '00:20:26.10', broll: true},
    // Scott, head down, thinking
    scottThinks: {from: '00:31:31.80', to: '00:31:37.20', broll: true},
    // Hank, Scott and Hope in the lab
    labTrio: {from: '00:36:36.43', to: '00:36:41.84', broll: true},
    // Hope and Hank talking at a table
    hopeHank: {from: '01:02:20.70', to: '01:02:26.10', broll: true},
    // Scott in the suit talking to Hope in the car
    carScottHope: {from: '01:10:30.70', to: '01:10:36.10', broll: true},
    // Hank and Janet together in the quantum pod
    hankJanetPod: {from: '01:30:57.53', to: '01:31:02.93', broll: true},
    // Ava in the Ghost suit walking through the lab
    avaWalks: {from: '01:34:41.00', to: '01:34:46.40', broll: true},
    // Scott at the front door of house 840
    scottDoor: {from: '01:45:15.51', to: '01:45:20.91', broll: true},
    rooftopPrep: {from: '01:49:29.70', to: '01:49:35.10', broll: true},
    // Scott crosses into the Quantum Realm to collect healing particles.
    scottQuantumEntry: {from: '01:50:18.70', to: '01:50:23.42', broll: true},
    // Hank, Hope and Janet monitor Scott on the rooftop before the snap reaches them.
    rooftopCountdown: {from: '01:50:06.70', to: '01:50:12.08', broll: true},
  },
  beats: [
    {chapter: 'Cold open', clip: 'hankHopeJanet'},
    {say: "Is this film just filler between Infinity War and Endgame? For me, most of it is a light, low-stakes palate cleanser. It is not too exciting. It has one or two comedic moments, but not much impact. Six point five out of ten. Then the mid-credits scene points toward Endgame.", shots: [{broll: 'labTrio'}, {image: 'key-art-scott-hope-faces', at: 'light'}, {card: 'score', at: 'Six', score: '6.5', reasons: ['A light palate cleanser', 'One or two comedic moments'], cons: ['Not much impact']}, {image: 'frame-scott-helmet-quantum-realm', at: 'mid-credits'}]},
    {say: "This is Ant-Man and the Wasp, the twentieth film in the Marvel Cinematic Universe.", shots: [{card: 'title'}, {card: 'numbers', at: 'twentieth', items: [{value: '20', label: 'MCU film'}]}]},
    {say: "We will follow Scott from Civil War to house arrest, give Hope her place in the title, find Janet, meet two different obstacles, and reach the rooftop scene that points toward Endgame. Then I will return to the filler question.", shots: [{broll: 'ankleMonitor'}, {image: 'still-wasp-suit-classroom', at: 'Hope'}, {image: 'key-art-janet-portrait', at: 'Janet'}, {image: 'key-art-ghost-portrait', at: 'obstacles'}, {image: 'key-art-scott-hope-side', at: 'rooftop'}]},

    {chapter: 'Why a sequel after Civil War', say: "The sequel begins with a consequence. Scott helped Captain America in Civil War. Now he is under house arrest, separated from Hank and Hope, and trying to keep his security company alive. Rudd wanted Scott to be a regular person, driven by his desire to be a responsible parent.", shots: [{broll: 'wooInspection'}, {broll: 'scottAtHome', at: 'Now'}, {broll: 'scottRunsHome', at: 'trying'}, {broll: 'childSizeScott', at: 'Rudd'}, {broll: 'cassieVisit', at: 'responsible'}]},
    {clip: 'greatestGrandma'},
    {say: "Talks about a sequel began soon after the first Ant-Man. Marvel announced it in October twenty fifteen. Peyton Reed returned after joining the first film late in production. This time, he could build the sequel from the beginning. Paul Rudd also received a screenplay credit with Andrew Barrer, Gabriel Ferrari, Chris McKenna and Erik Sommers.", shots: [{broll: 'scottCallsHank'}, {card: 'steps', at: 'October', title: 'Sequel path', items: [{year: 'Oct 2015', text: 'Film announced'}, {year: 'Nov 2015', text: 'Reed returns'}]}, {card: 'list', at: 'Paul', title: 'Screenplay', items: ['Chris McKenna', 'Erik Sommers', 'Paul Rudd', 'Andrew Barrer', 'Gabriel Ferrari']}]},
    {say: "That setup keeps the scale domestic. Scott broke the rules, so Hank and Hope shut him out. But Scott's trip into the Quantum Realm left him linked to Janet. A message from Janet pulls all three back together. The sequel exists because the first film left one rescue unfinished.", shots: [{broll: 'securityProposal'}, {broll: 'hopeTakesScott', at: 'Hank'}, {broll: 'janetSignal', at: 'linked'}, {broll: 'hopeHank', at: 'pulls'}, {broll: 'rescuePod', at: 'first'}, {image: 'art-quantum-realm-team', at: 'rescue'}]},

    {chapter: 'The Wasp gets her name', say: "The title adds the Wasp. Hope van Dyne is not waiting beside Ant-Man. She is the Wasp, and Reed insisted that Hope and Scott be treated as equals. This was the first Marvel Cinematic Universe film with a female character named in the title.", shots: [{broll: 'waspKitchenFight'}, {image: 'key-art-hope-portrait', at: 'Hope'}, {card: 'list', at: 'equals', title: 'Hero partnership', items: ['Ant-Man', 'The Wasp']}, {image: 'art-antman-wasp-flying-quantum', at: 'first'}]},
    {clip: 'gaveHerWings'},
    {say: "Evangeline Lilly worked with the writers on how Hope moved and fought. She wanted elegance, grace and femininity instead of simply copying a masculine fighting style.", shots: [{broll: 'waspFacesGhost'}, {image: 'still-flying-ant-wasp', at: 'moved'}, {broll: 'chaseScaleGag', at: 'elegance'}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'Hope leads'}, at: 'masculine'}]},
    {say: "Stephanie Zacharek called Lilly's Wasp a fairly captivating second banana. She also wrote that the script lets Wasp save Ant-Man more than once. The central mission still belongs to Hope's parents.", shots: [{image: 'key-art-hope-portrait', at: 'Stephanie'}, {mascot: {pose: 'think', expression: 'neutral', bubble: 'Her view'}, at: 'second'}, {broll: 'mobileLab', at: 'central'}]},

    {chapter: 'Janet and the Quantum Realm', say: "That mission is finding Janet van Dyne. Michelle Pfeiffer plays Hope's mother and the original Wasp. Reed had wanted Pfeiffer for the role while making the first film. Michael Douglas returns as Hank Pym, the man building a tunnel into the place where Janet disappeared.", shots: [{broll: 'janetMission'}, {image: 'key-art-janet-portrait', at: 'Michelle'}, {image: 'key-art-cast-wasp-helmet', at: 'Michael'}, {broll: 'quantumTunnel', at: 'tunnel'}]},
    {say: "The opening shows a younger Janet and Hank. Lola Visual Effects worked on the de-aging for Pfeiffer, Douglas and Laurence Fishburne. For Pfeiffer, the team referenced films from the nineteen eighties. For Douglas, it referenced his appearance in Wall Street.", shots: [{broll: 'janetShrinks'}, {broll: 'labPanel', at: 'Lola'}, {broll: 'billFoster', at: 'Laurence'}, {card: 'list', at: 'Pfeiffer', title: 'De-aging refs', items: ['Pfeiffer: 1980s films', 'Douglas: Wall Street']}]},
    {say: "Inside the story, Scott becomes Janet's temporary connection to the lab. That gives Hank and Hope a location, and it gives the film its family objective. The Quantum Realm is not yet a time machine here. It is the dangerous place Hank has to cross to bring Janet home.", shots: [{broll: 'tunnelControls'}, {broll: 'quantumLayers', at: 'location'}, {image: 'still-hope-scott-van', at: 'Quantum'}, {image: 'frame-scott-helmet-quantum-realm', at: 'dangerous'}, {broll: 'hankQuantumEntry', at: 'cross'}]},
    {clip: 'hiHoney'},

    {chapter: "A villain who isn't a villain", say: "The person called Ghost is Ava Starr, played by Hannah John-Kamen. She is a villain only because her attempts to survive clash with the heroes' goals. Her molecular instability leaves her in constant pain. Taking energy from Janet may keep her alive, but it could endanger the rescue.", shots: [{broll: 'ghostPhases'}, {image: 'key-art-ghost-portrait', at: 'Hannah'}, {broll: 'ghostChamber', at: 'instability'}, {broll: 'ghostNeedsEnergy', at: 'energy'}]},
    {clip: 'weaponizedMe'},
    {say: "Reed chose John-Kamen after Steven Spielberg sent a letter praising her work in Ready Player One. The role also changed Ghost from the male character in the comics to Ava. Her goal clashes with Hank's goal, but survival is the reason for that clash.", shots: [{broll: 'avaBackstory'}, {broll: 'ghostSuit', at: 'role'}, {broll: 'avaWalks', at: 'clashes'}, {mascot: {pose: 'think', expression: 'neutral', bubble: 'Survival first'}, at: 'survival'}]},
    {clip: 'babaYaga'},
    {say: "Sonny Burch is the other obstacle. Walton Goggins plays a black-market dealer who wants Pym's technology to sell. Burch wants the portable lab. Ava needs Janet's energy. Zacharek describes a glass building shrunk to rolling-suitcase size.", shots: [{broll: 'hopeMeetsBurch'}, {broll: 'luisCaptured', at: 'black-market'}, {image: 'still-antman-wasp-suits-lab', at: 'portable'}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'One lab'}, at: 'building'}]},

    // One subscribe card, after roughly forty percent of the narration.
    {say: "If this road through the smaller corners of Marvel is useful, subscribe and tap the bell. Next, the scale gags.", shots: [{card: 'subscribe'}, {image: 'art-suits-coin', at: 'small'}, {mascot: {pose: 'point', expression: 'neutral', bubble: 'Scale it up'}, at: 'scale'}]},

    {chapter: 'Small stakes, big gags', say: "The last act moves the lab through San Francisco. According to Zacharek, cars shrink, a toy car becomes a real escape vehicle, a Pez dispenser becomes huge, and Scott grows beside the bay. These are scale changes built into a pursuit, not a battle over the planet.", shots: [{broll: 'vanChase'}, {broll: 'carScottHope', at: 'cars'}, {broll: 'luisHotWheels', at: 'toy'}, {broll: 'giantPez', at: 'Pez'}, {broll: 'giantManBay', at: 'Scott'}, {image: 'still-giant-man-bay-ferry', at: 'scale'}]},
    {say: "Michael Pena returns with Dave and Kurt as the X-Con Security team. The filmmakers wanted another fast Luis story without simply repeating the first film, so they gave him truth serum in one scene.", shots: [{broll: 'luisStory'}, {card: 'list', at: 'Dave', title: 'X-Con team', items: ['Luis', 'Dave', 'Kurt']}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'Truth serum'}, at: 'truth'}]},
    {clip: 'truthSerum'},
    {say: "Simon Abrams wrote that the film takes off when it reaches the car chases, fights and comedy. He still called the sequel messy but satisfying. Zacharek found cute gags and small stakes, and said it was hard to actively dislike.", shots: [{broll: 'waterfrontChase'}, {broll: 'antManAfterFight', at: 'chases'}, {image: 'still-antman-wasp-giant-pez', at: 'still'}, {card: 'list', at: 'hard', title: 'Critics said', items: ['Abrams: messy but satisfying', 'Zacharek: hard to actively dislike']}]},

    {chapter: 'The scene that matters', say: "Then the main story closes its doors. Hank finds Janet alive. Hank and Janet return safely, and Janet gives Ava some of her energy to stabilise her for now. Scott finishes his house arrest.", shots: [{broll: 'hankFindsJanet'}, {broll: 'quantumEscape', at: 'return'}, {broll: 'janetHealsAva', at: 'stabilise'}, {broll: 'familyReunion', at: 'finishes'}]},
    {clip: 'partyOrDinner'},
    {say: "Peyton Reed said the team deliberately wrapped the ending in a neat bow. He wanted the mid-credits scene to punch the audience in the gut.", shots: [{image: 'still-hope-scott-van', at: 'Peyton'}, {broll: 'rooftopPrep', at: 'mid-credits'}, {card: 'list', at: 'punch', title: 'The turn', items: ['Main story: neat bow', 'Credits: gut punch']}]},
    {clip: 'timeVortex'},
    {say: "Scott enters the Quantum Realm to collect healing particles for Ava. Before they can retrieve him, Hank, Hope and Janet turn to dust on the rooftop. That is the effect of Thanos's snap in Infinity War. Scott is left calling into silence.", shots: [{broll: 'scottQuantumEntry'}, {broll: 'rooftopCountdown', at: 'Before'}, {image: 'frame-rooftop-dust-snap', at: 'dust'}, {image: 'art-quantum-realm-team', at: 'Scott'}, {mascot: {pose: 'think', expression: 'sad', bubble: 'No answer'}, at: 'silence'}]},
    {say: "Endgame later uses the Quantum Realm for the time heist. Russell Earl, a visual effects supervisor at Industrial Light and Magic, said the quantum tunnel in Endgame references the tunnel from the van in this film. He also described a time GPS guiding the characters on different paths.", shots: [{broll: 'helmetEarly'}, {card: 'steps', at: 'Russell', title: 'Endgame route', items: [{year: 'Tunnel', text: 'Refs the van'}, {year: 'Earl', text: 'Time GPS'}]}, {image: 'art-antman-wasp-flying-quantum', at: 'GPS'}]},

    // Owner's opinion only.
    {chapter: 'My take', say: "My take is six point five out of ten. This one is sort of a palate cleanser. It is not too exciting. It has one or two comedic moments, but it does not have much impact. The end-credits scene is the only thing to watch for. So, is it filler before Endgame? For me, mostly yes, until that final scene gives the Quantum Realm a future.", shots: [{card: 'score', score: '6.5', reasons: ['A light palate cleanser', 'One or two comedic moments', 'The credits scene matters'], cons: ['Not much impact']}, {broll: 'scottDoor', at: 'palate'}, {image: 'key-art-poster-no-title', at: 'comedic'}, {broll: 'hankJanetPod', at: 'end-credits'}, {mascot: {pose: 'think', expression: 'neutral', bubble: 'Filler?'}, at: 'filler'}, {image: 'still-antman-riding-ant-bay', at: 'final'}]},

    {chapter: 'What happened next', say: "Box Office Mojo lists a domestic opening of about seventy-five point eight million dollars. The domestic total was about two hundred sixteen point six million. International markets added about four hundred six million, for about six hundred twenty-two point seven million worldwide.", shots: [{broll: 'cassieMaze'}, {card: 'numbers', at: 'seventy-five', items: [{value: '$75.8M', label: 'domestic opening'}, {value: '$216.6M', label: 'domestic total'}]}, {card: 'numbers', at: 'International', items: [{value: '$406.0M', label: 'international'}, {value: '$622.7M', label: 'worldwide'}]}]},
    {say: "Rotten Tomatoes lists an eighty-seven percent Tomatometer from four hundred forty-five reviews. Its audience score is seventy-eight percent. The site called the film lighter and brighter, powered by Paul Rudd and Evangeline Lilly, and a much-needed palate cleanser for the Marvel Cinematic Universe.", shots: [{broll: 'scottThinks'}, {card: 'numbers', at: 'eighty-seven', items: [{value: '87%', label: 'Tomatometer'}, {value: '445', label: 'critic reviews'}]}, {card: 'numbers', at: 'seventy-eight', items: [{value: '78%', label: 'audience score'}]}]},
    {say: "A sequel, Ant-Man and the Wasp: Quantumania, was released in February twenty twenty-three. Farther down the road, Avengers: Doomsday brings Paul Rudd back as Scott Lang, Ant-Man.", shots: [{image: 'still-antman-wasp-suits-lab'}, {image: 'art-suits-coin', at: 'Avengers'}, {card: 'doom', at: 'Paul', lines: ['Paul Rudd returns', 'Scott Lang', 'Ant-Man']}]},
    {say: "Next on the road is Captain Marvel. Like, share, and see you there.", shots: [{card: 'next'}, {card: 'outro', at: 'Like'}]},
    {hold: 20, shots: [{card: 'endscreen'}]},
  ],
};

// Road to Doomsday: Ant-Man (2015). English long-form revisit, 1920x1080.
// Thesis episode (docs/road-to-doomsday.md, "From Guardians of the Galaxy on"): the owner's verdict, 7/10, "it's fine,
// funny and acts more like a palate cleanser after Age of Ultron", stated in the first 30 s; each chapter is evidence
// for it. The one weak spot comes from a named critic (Christopher Orr, The Atlantic). Short film clips (6 s or less)
// from the owner's copy on a theatre screen as commentary. No countdowns or numbering. Facts: SOURCES below.
// Dialogue timecodes come from projects/series/_transcripts/ant-man.srt (faster-whisper); confirm with frame grabs.
import type {Episode} from '../types';

const WEB = 'D:/Projects/video-editor/projects/series/ant-man/web';
const ANTMAN = 'D:/Movies/MCU/Ant-Man (2015).mkv';

export const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/Ant-Man_(film)', note: 'Stan Lee pitched an Ant-Man film to New World Pictures in the late 1980s; 2003, Edgar Wright and Joe Cornish wrote a treatment for Artisan; April 2006, Marvel Studios hired Wright to direct and co-write with Cornish; Wright tweeted a photograph from the production of the June 2012 test reel; Feige stated that Ant-Man would be a "heist movie"; August 2013, after Whedon said Pym would not be Ultron\'s creator, Wright said Ultron was never part of the Ant-Man story; 23 May 2014, Marvel and Wright jointly announced he was leaving due to "differences in their vision of the film"; Wright: "I wanted to make a Marvel movie but I don\'t think they really wanted to make an Edgar Wright movie"; Adam McKay entered negotiations 30 May, withdrew the next day; 7 June 2014, Peyton Reed announced as director, McKay contributing to the script; McKay and Paul Rudd rewrote the script: "the two of us holed up in hotel rooms on the east and west coast, and I think it was like six to eight weeks"; Rudd: "the idea is all theirs" (Wright and Cornish); credits: screenplay and story Wright and Cornish, screenplay also McKay and Rudd; Rudd worked with trainers and cut alcohol, fried foods and carbohydrates out of his diet; Rudd: "I took the Chris Pratt approach to training for an action movie. Eliminate anything fun for a year and then you can play a hero"; Michael Douglas cast as Hank Pym in January 2014; Evangeline Lilly originally cast by Wright, reluctant after his exit until she read the revised script; Corey Stoll (Darren Cross / Yellowjacket) wore a motion-capture suit on set; Michael Peña (Luis), Lang\'s former cellmate, signed a three-film Marvel contract and modeled Luis\'s vocal style "on a friend of a friend"; Luis\'s "tip montages" were written by production writers Gabriel Ferrari and Andrew Barrer; Anthony Mackie as Sam Wilson / Falcon, "not a marquee character like Iron Man or Thor, but the right level of hero"; Rudd and McKay decided to include Falcon after watching The Winter Soldier; for the 1989 flashbacks Douglas was de-aged via CGI by Lola VFX, with body double Dax Griffin as reference; principal photography began 18 August 2014 in San Francisco under the working title Bigfoot; late September 2014 moved to Pinewood Atlanta Studios, Georgia; the State Archives building in downtown Atlanta doubled as Pym Technologies; cinematographer Russell Carpenter; Rebecca Baehler director of macro photography; Carpenter: vibration became "a tremendous problem" because "one inch off the ground is like fifteen feet in the air"; five-camera Centroid facial capture recorded Rudd at 48 frames per second; VFX by ILM, Lola, Double Negative, Luma and Method; Double Negative did the shrunken-character scenes and the shrinking effect, Method the ants, Luma many Pym Tech scenes, ILM the Falcon fight and the Quantum Realm; Reed: the Quantum Realm is the MCU\'s version of the Microverse; Feige, asked whether its place between Age of Ultron and Civil War made it feel like an afterthought: "It\'s not", it "picks up the thread of Age of Ultron in terms of heroes, major heroes, Avengers, coming from unexpected places"; final film of Phase Two; budget $130-169.3 million; opening day $23.4 million, the second-lowest opening day for a Marvel film, only ahead of The Incredible Hulk; US/Canada opening weekend $57.2 million, Marvel\'s twelfth consecutive number-one opening; $519.3 million worldwide; critics "generally welcomed the film\'s smaller stakes than other MCU films, as well as its cast"; Rotten Tomatoes 83% (338 reviews), consensus: "Led by a charming performance from Paul Rudd, Ant-Man offers Marvel thrills on an appropriately smaller scale, albeit not as smoothly as its most successful predecessors"; CinemaScore "A"; Kim Newman (Empire): "Extremely likable, with a few moments of proper wonder"; Richard Brody (The New Yorker): "a bracing, giddy delight"; Christopher Orr (The Atlantic): "It\'s difficult to shake the sense that the film was assembled hurriedly and somewhat haphazardly. Which, from all available evidence, is exactly what happened." Plot: in 1989 Pym resigns from S.H.I.E.L.D. after discovering their attempt to replicate his shrinking technology; in the present Hope van Dyne and Darren Cross have forced Pym out of Pym Technologies; Cross is close to perfecting his own shrinking suit, the Yellowjacket; Scott Lang, released from prison, moves in with his old cellmate Luis, cannot hold down a job because of his criminal record, joins Luis\'s crew for a burglary, cracks a safe and finds what he believes is an old motorcycle suit; he shrinks to the size of an insect, returns the suit and is arrested; Pym, who manipulated him into stealing the suit as a test, smuggles the suit into his cell to help him break out; Hope and Pym train Lang to fight and to control ants; Janet, the Wasp, disappeared into a subatomic Quantum Realm in 1987; Lang steals a device from the Avengers\' headquarters and briefly fights Sam Wilson; Lang, his crew and a swarm of flying ants infiltrate Pym Technologies, sabotage the servers and plant explosives, Cross plans to sell the suits to Hydra, the building implodes; Cross takes Cassie hostage; Lang shrinks to subatomic size, sabotages the Yellowjacket, disappears into the Quantum Realm and returns; mid-credits: Pym shows Hope a new Wasp prototype suit; post-credits: Steve Rogers and Wilson hold Bucky Barnes, cannot contact Tony Stark because of the Accords, Wilson says he knows a guy; the post-credits footage was shot for Captain America: Civil War by the Russo brothers; sequels Ant-Man and the Wasp (2018) and Quantumania (2023).'},
  {url: 'https://www.boxofficemojo.com/title/tt0478970/', note: 'Domestic opening $57,225,526; worldwide $519,311,965; budget $130,000,000.'},
  {url: 'https://www.rottentomatoes.com/m/ant_man', note: 'Critics Consensus: "Led by a charming performance from Paul Rudd, Ant-Man offers Marvel thrills on an appropriately smaller scale". Tomatometer 83%.'},
  {url: 'https://en.wikiquote.org/wiki/Ant-Man_(film)', note: 'Dialogue wording cross-check: Hank "As long as I am alive, nobody will ever get that formula."; Scott on calling the Avengers; Hope on learning to punch; Sam "I can see you."; Hope "It\'s about damn time."; Wilson "I know a guy."'},
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Endgame', note: 'Scott Lang escapes the Quantum Realm five years after the Snap, having "experienced only five hours while trapped"; the Avengers theorize "the Quantum Realm allows time travel" and retrieve the Stones from the past.'},
  {url: 'https://en.wikipedia.org/wiki/Ant-Man_and_the_Wasp:_Quantumania', note: 'Scott, Hope and family are pulled into the Quantum Realm and "face off against Kang the Conqueror"; "a box-office disappointment".'},
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Doomsday', note: 'Story "amidst the collapse of the multiverse"; Robert Downey Jr. as Doctor Doom; cast includes Paul Rudd as Scott Lang / Ant-Man and Kathryn Newton as Cassie Lang; "By February 2024, both Avengers 5 and Secret Wars were being rewritten to minimize Kang\'s role or remove him entirely"; Avengers 5 retitled Avengers: Doomsday. No Quantum Realm plot detail is stated.'},
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Age_of_Ultron', note: 'Hank Pym was not involved in Ultron\'s creation because Edgar Wright had rights to the character through Ant-Man.'},
  {url: 'https://www.youtube.com/watch?v=8PNUiv-JLTI', note: 'Footage: Marvel Entertainment, "Exploring the Macroverse" featurette (macro photography rig, Peyton Reed interview).'},
  {url: 'https://www.youtube.com/watch?v=kGENtWbwlEI', note: 'Footage: Marvel Entertainment, "Yellowjacket Featurette" (the Bigfoot slate, Corey Stoll in a motion-capture suit on set).'},
  {url: 'https://www.youtube.com/watch?v=3NkyLvJRe4E', note: 'Footage: Marvel Entertainment, "To Train a Thief" featurette (night shoot on location).'},
  {url: 'https://www.youtube.com/watch?v=X1aFkAkFASk', note: 'Footage: Marvel Entertainment, Avengers: Doomsday special look.'},
];

export const episode: Episode = {
  slug: 'ant-man',
  film: 'Ant-Man',
  year: 2015,
  title: 'Ant-Man (2015): The Palate Cleanser After Age of Ultron | Road to Doomsday',
  source: ANTMAN,
  next: 'Captain America: Civil War',
  sources: SOURCES,
  youtube: {
    hi: {title: 'Ant-Man (2015): Age of Ultron के बाद का palate cleanser | Road to Doomsday', description: 'Age of Ultron के शोर के बाद Marvel की अगली film एक heist थी: एक चोर, एक बूढ़ा scientist और चींटियाँ। मेरे हिसाब से Ant-Man एक great Marvel film नहीं है, पर ये ठीक है, funny है, और Age of Ultron के बाद palate cleanser का काम करती है। इस video में: Edgar Wright की आठ साल की film जो उन्होंने कभी नहीं बनाई, Paul Rudd का rewrite, वो cast जो इसे funny बनाती है, कुछ minute में पूरी कहानी, छोटी दुनिया को shoot करने का तरीका, मेरा honest review (7/10), और Quantum Realm से Endgame तक, फिर आगे Doomsday का रास्ता।'},
    description: "After the noise of Age of Ultron, Marvel's next movie was a heist with a thief, a retired scientist and a lot of ants. My verdict: seven out of ten. It's fine, it's funny, and it works like a palate cleanser after Age of Ultron. This revisit makes the case: the Edgar Wright version that never happened, the rewrite Paul Rudd did with Adam McKay, the cast that makes it funny, the whole story in a few minutes, how they shot a world one inch tall, my honest review (7/10), and how the Quantum Realm leads to Endgame, and the road on to Doomsday.",
    hashtags: ['AntMan', 'Marvel', 'RoadToDoomsday'],
    tags: ['ant-man', 'ant-man review', 'ant-man 2015', 'paul rudd', 'scott lang', 'michael douglas hank pym', 'evangeline lilly', 'michael pena luis', 'yellowjacket', 'edgar wright ant-man', 'peyton reed', 'quantum realm', 'mcu phase 2', 'ant-man behind the scenes', 'mcu in order', 'mcu rewatch before doomsday', 'road to doomsday', 'avengers doomsday', 'paul rudd doomsday', 'marvel history'],
  },
  clips: {
    // Dialogue (timecodes from projects/series/_transcripts/ant-man.srt; windows re-transcribed and checked)
    formula: {from: '00:01:31.10', to: '00:01:36.75', line: 'As long as I am alive, nobody will ever get that formula.'}, // word timings 91.24-96.80 s (faster-whisper); cuts at 90.78 and 97.37 s
    callAvengers: {from: '00:46:13.10', to: '00:46:17.40', line: 'I think our first move should be calling the Avengers.'},
    stark: {from: '00:46:18.60', to: '00:46:23.70', line: 'I spent half my life trying to keep this technology out of the hands of a Stark.'},
    punch: {from: '00:50:20.41', to: '00:50:23.90', line: "That's how you punch."},
    seeYou: {from: '01:03:07.13', to: '01:03:11.02', line: "It's okay, you can't see me. / I can see you. / He can see me."},
    damnTime: {from: '01:50:12.35', to: '01:50:18.35', line: "It's about damn time."},
    knowGuy: {from: '01:56:46.50', to: '01:56:51.90', line: 'Maybe not. / I know a guy.'},
    // B-roll (film; windows checked with shot-change detection, no cut within 0.6 s of either end)
    shield: {from: '00:01:45.00', to: '00:01:51.00', broll: true},
    release: {from: '00:03:46.10', to: '00:03:51.40', broll: true},
    baskin: {from: '00:06:16.60', to: '00:06:21.60', broll: true},
    bayBridge: {from: '00:08:45.40', to: '00:08:49.60', broll: true},
    cross: {from: '00:10:48.30', to: '00:10:54.30', broll: true},
    yjHologram: {from: '00:13:14.10', to: '00:13:20.10', broll: true},
    yjArmy: {from: '00:13:46.00', to: '00:13:52.00', broll: true},
    luis: {from: '00:21:45.00', to: '00:21:50.20', broll: true},
    crew: {from: '00:22:45.00', to: '00:22:51.00', broll: true},
    safe: {from: '00:26:45.00', to: '00:26:51.00', broll: true},
    suitOn: {from: '00:30:16.70', to: '00:30:22.70', broll: true},
    shrinkFirst: {from: '00:31:17.30', to: '00:31:23.30', broll: true},
    jail: {from: '00:33:45.00', to: '00:33:51.00', broll: true},
    antRide: {from: '00:37:12.00', to: '00:37:17.80', broll: true},
    hope: {from: '00:39:16.30', to: '00:39:22.30', broll: true},
    ants: {from: '00:40:15.00', to: '00:40:21.00', broll: true},
    pymLab: {from: '00:43:46.00', to: '00:43:52.00', broll: true},
    crossCube: {from: '00:45:46.40', to: '00:45:49.75', broll: true},
    training: {from: '00:50:45.00', to: '00:50:51.00', broll: true},
    lawn: {from: '00:53:45.60', to: '00:53:51.60', broll: true},
    janet: {from: '00:58:44.00', to: '00:58:49.00', broll: true},
    facility: {from: '01:03:16.00', to: '01:03:21.50', broll: true},
    falconFight: {from: '01:05:16.70', to: '01:05:22.70', broll: true},
    luisStory: {from: '01:10:46.70', to: '01:10:50.60', broll: true},
    pymTech: {from: '01:13:45.60', to: '01:13:51.60', broll: true},
    servers: {from: '01:15:15.00', to: '01:15:21.00', broll: true},
    implode: {from: '01:28:14.60', to: '01:28:20.60', broll: true},
    helicopter: {from: '01:30:45.00', to: '01:30:51.00', broll: true},
    briefcase: {from: '01:32:45.00', to: '01:32:51.00', broll: true},
    zapper: {from: '01:34:15.00', to: '01:34:20.10', broll: true},
    toyTrain: {from: '01:36:15.00', to: '01:36:20.70', broll: true},
    thomas: {from: '01:37:44.30', to: '01:37:50.30', broll: true},
    giantAnt: {from: '01:38:12.00', to: '01:38:15.50', broll: true},
    quantum: {from: '01:41:15.00', to: '01:41:21.00', broll: true},
    reunion: {from: '01:43:43.40', to: '01:43:49.40', broll: true},
    partyStory: {from: '01:46:15.00', to: '01:46:20.20', broll: true},
    waspSuit: {from: '01:49:47.20', to: '01:49:52.30', broll: true},
    capBucky: {from: '01:56:38.00', to: '01:56:44.00', broll: true},
    // B-roll (official Marvel videos)
    macroRig: {from: '00:00:14.00', to: '00:00:18.40', broll: true, source: `${WEB}/8PNUiv-JLTI.mp4`},
    reedTalk: {from: '00:00:33.20', to: '00:00:37.40', broll: true, source: `${WEB}/8PNUiv-JLTI.mp4`},
    macroBowl: {from: '00:00:42.40', to: '00:00:48.40', broll: true, source: `${WEB}/8PNUiv-JLTI.mp4`},
    bigfootSlate: {from: '00:00:25.60', to: '00:00:29.80', broll: true, source: `${WEB}/kGENtWbwlEI.mp4`},
    onSetNight: {from: '00:00:30.20', to: '00:00:36.15', broll: true, source: `${WEB}/3NkyLvJRe4E.mp4`},
    doomReveal: {from: '00:01:37.00', to: '00:01:41.40', broll: true, source: 'D:/Projects/video-editor/projects/series/avengers-age-of-ultron/web/X1aFkAkFASk.mp4'},
  },
  beats: [
    // Cold open
    {chapter: 'Cold open', say: "A thief walks out of prison. One burglary later, he has a suit that can shrink him to the size of an insect. So what's his big plan?", shots: [{broll: 'release'}, {broll: 'safe', at: 'One'}, {broll: 'suitOn', at: 'suit'}]},
    {clip: 'callAvengers'},
    {say: "Nope. After the noise of Age of Ultron, Marvel's next movie is a small heist.", shots: [{broll: 'crew'}, {broll: 'pymTech', at: 'small'}]},
    {say: "My verdict, up front: seven out of ten. It's fine, it's funny, and after Age of Ultron, it works like a palate cleanser. Ant-Man.", shots: [{image: 'poster-theatrical'}, {mascot: {pose: 'point', expression: 'happy', bubble: 'A palate cleanser!'}, at: 'fine'}, {card: 'title', at: 'Ant-Man'}]},

    // Evidence 1: the movie Marvel didn't make
    {chapter: 'The movie Marvel did not make', say: "First, the backstory. This was somebody else's movie for a very long time. Edgar Wright and Joe Cornish wrote their first take on Ant-Man twelve years before it came out.", shots: [{broll: 'shield'}, {image: 'portrait-edgar-wright', caption: 'Edgar Wright', at: 'Edgar'}]},
    {say: "Marvel hired Wright to direct it nine years before release. He shot a test reel. Because Wright had the character, Hank Pym didn't get to build Ultron. Then, a few months before filming, he left, over what both sides called differences in their vision of the film.", shots: [{image: 'am-sdcc-2012-wright'}, {broll: 'yjHologram', at: 'Because'}, {mascot: {pose: 'facepalm', expression: 'shock', bubble: 'He left?!'}, at: 'Then'}]},
    {say: "Wright's version of the split is better. He said he wanted to make a Marvel movie, but Marvel didn't really want to make an Edgar Wright movie.", shots: [{image: 'portrait-edgar-wright', caption: 'Edgar Wright'}, {broll: 'cross', at: 'Marvel'}]},
    {say: "Adam McKay nearly took over, and backed out the next day. Peyton Reed got the job. Then McKay and Paul Rudd himself holed up in hotel rooms for six to eight weeks and rewrote the script.", shots: [{broll: 'reedTalk'}, {image: 'portrait-peyton-reed', caption: 'Peyton Reed', at: 'Peyton'}, {image: 'portrait-paul-rudd', caption: 'Paul Rudd', at: 'Paul'}]},
    {say: "Even so, Rudd says the idea is all theirs, Wright's and Cornish's. Both teams share the writing credit. Keep that rushed handover in mind.", shots: [{broll: 'crossCube'}, {image: 'am-sdcc-2014-panel', at: 'says'}, {mascot: {pose: 'shrug', expression: 'skeptic'}, at: 'Keep'}]},

    // Evidence 2: the cast is the comedy
    {chapter: 'Why it is funny', say: "Now, the funny part. That's the cast. Paul Rudd plays Scott Lang, a well-meaning thief with a young daughter. To get in shape, he cut alcohol, fried food and carbs. In his words, he took the Chris Pratt approach: eliminate anything fun for a year.", shots: [{image: 'am-still-scott-helmet'}, {broll: 'baskin', at: 'well-meaning'}, {broll: 'training', at: 'shape'}, {mascot: {pose: 'thumbsUp', expression: 'wink', bubble: 'No fun for a year'}, at: 'eliminate'}]},
    {say: "Michael Douglas plays Hank Pym, and for the opening flashback, the effects house Lola made him decades younger. Evangeline Lilly plays his daughter Hope. Wright cast her, and after he left, she wasn't sure she'd stay, until she read the new script.", shots: [{image: 'portrait-michael-douglas', caption: 'Michael Douglas'}, {broll: 'shield', at: 'opening'}, {image: 'portrait-evangeline-lilly', caption: 'Evangeline Lilly', at: 'Evangeline'}, {broll: 'hope', at: 'Wright'}]},
    {say: "Corey Stoll is the villain, Darren Cross, and on set he wore a motion-capture suit to play Yellowjacket.", shots: [{image: 'portrait-corey-stoll', caption: 'Corey Stoll'}, {broll: 'bigfootSlate', at: 'motion'}]},
    {say: "But the secret weapon is Michael Peña as Luis, Scott's old cellmate. His rambling tip stories were written by two production writers, and he based Luis's voice on a friend of a friend.", shots: [{image: 'portrait-michael-pena', caption: 'Michael Peña'}, {broll: 'luisStory', at: 'rambling'}, {broll: 'partyStory', at: 'based'}]},

    // Evidence 3: the story is small on purpose
    {chapter: 'The story in two minutes', say: "The story is where the palate cleanser really shows. The stakes are one suit, one company and one kid. It starts with Hank Pym quitting S.H.I.E.L.D. when he finds out they tried to copy his shrinking tech.", shots: [{broll: 'bayBridge'}, {broll: 'pymLab', at: 'stakes'}, {broll: 'shield', at: 'starts'}]},
    {clip: 'formula'},
    {say: "Years later, Darren Cross has pushed him out of his own company, and is close to a shrinking suit of his own, the Yellowjacket.", shots: [{broll: 'cross'}, {broll: 'yjArmy', at: 'Yellowjacket'}]},
    {say: "Scott gets out of prison, can't hold down a job, and joins Luis's crew for a burglary. In the safe, he finds what looks like an old motorcycle suit. He tries it on, and shrinks.", shots: [{broll: 'baskin'}, {broll: 'luis', at: 'joins'}, {broll: 'safe', at: 'safe'}, {broll: 'shrinkFirst', at: 'tries'}]},
    {say: "Turns out Pym set the whole thing up as a test. He breaks Scott out of jail, and Hope and Pym train him to fight, and to control ants.", shots: [{broll: 'jail'}, {broll: 'antRide', at: 'breaks'}, {broll: 'ants', at: 'control'}]},
    {clip: 'punch'},
    {say: "Pym also explains why Hope is so angry. Her mother Janet, the original Wasp, shrank into something called the Quantum Realm, and never came back. Keep that name in mind.", shots: [{broll: 'lawn'}, {broll: 'janet', at: 'Janet'}, {broll: 'quantum', at: 'Quantum'}]},
    {say: "And Pym will not call the Avengers. He has his reasons.", shots: [{image: 'am-still-pym-cross'}]},
    {clip: 'stark'},
    {say: "So he sends Scott to rob them instead, for a gadget the heist needs. Which puts him in a fight with the Falcon.", shots: [{broll: 'facility'}, {broll: 'falconFight', at: 'Which'}]},
    {clip: 'seeYou'},
    {say: "Then the big job. Scott, Luis's crew and a swarm of flying ants break into Pym Technologies, wreck the servers, and bring the whole building down.", shots: [{broll: 'pymTech'}, {broll: 'servers', at: 'swarm'}, {broll: 'implode', at: 'bring'}]},
    {say: "And the final fight is not over a city. It's over one little girl, Cassie, after Cross takes her hostage. To stop him, Scott shrinks past the limit, into the Quantum Realm, and somehow finds his way back.", shots: [{broll: 'toyTrain'}, {broll: 'thomas', at: 'Cassie'}, {broll: 'quantum', at: 'shrinks'}, {broll: 'reunion', at: 'somehow'}]},

    // Mid-roll CTA
    {say: "Small favour before we go on set. If this detour is working for you, subscribe and tap the bell. There are a lot more stops on the road to Doomsday.", shots: [{card: 'subscribe'}]},

    // Making of
    {chapter: 'Shooting a world one inch tall', say: "Small stakes, but nothing small about the craft. Filming started in San Francisco under a fake title, Bigfoot, then moved to Pinewood Atlanta Studios in Georgia. In downtown Atlanta, the State Archives building played Pym Technologies.", shots: [{broll: 'onSetNight'}, {broll: 'bigfootSlate', at: 'Bigfoot'}, {image: 'am-still-pymtech', at: 'Pinewood'}, {broll: 'pymTech', at: 'Archives'}]},
    {say: "For the tiny world, there was a whole director of macro photography, Rebecca Baehler. The cinematographer, Russell Carpenter, said camera shake became a tremendous problem, because one inch off the ground is like fifteen feet in the air.", shots: [{broll: 'macroRig'}, {broll: 'macroBowl', at: 'Rebecca'}, {image: 'am-still-leaf', at: 'inch'}]},
    {say: "Rudd's face was captured by five cameras at forty-eight frames a second. Five effects houses split the rest. Double Negative did the shrinking, Method built the ants, and ILM did the Falcon fight and the Quantum Realm.", shots: [{image: 'am-still-bathtub'}, {card: 'numbers', at: 'Five', items: [{value: '5', label: 'face cameras at 48 fps'}, {value: '5', label: 'VFX houses'}]}, {broll: 'ants', at: 'Method'}, {broll: 'falconFight', at: 'ILM'}]},

    // What we love and the weak spot
    {chapter: 'What critics liked', say: "Critics mostly welcomed the smaller stakes, and the cast. Empire's Kim Newman called it extremely likable, with a few moments of proper wonder. Richard Brody of The New Yorker called it a bracing, giddy delight.", shots: [{broll: 'thomas'}, {image: 'am-art-ant-ride', at: 'Empire'}, {broll: 'giantAnt', at: 'Richard'}]},
    {chapter: 'The weak spot', say: "But here's the honest weak spot. Christopher Orr of The Atlantic said it's hard to shake the sense that the film was assembled hurriedly and somewhat haphazardly. Which, he added, is exactly what happened. Eight years with one director, then a rewrite in six to eight weeks.", shots: [{broll: 'briefcase'}, {broll: 'cross', at: 'Christopher'}, {image: 'am-still-pym-cross', at: 'hurriedly'}, {broll: 'reedTalk', at: 'Eight'}, {broll: 'zapper', at: 'rewrite'}]},

    // My take
    {chapter: 'My take', say: "So, fellow idiots, my take. Ant-Man is fine. It's funny. And it acts more like a palate cleanser after Age of Ultron. My score: seven out of ten.", shots: [{image: 'am-still-garden'}, {mascot: {pose: 'thumbsUp', expression: 'happy', bubble: 'Fine. Funny.'}, at: 'funny'}, {card: 'score', at: 'score', score: '7', reasons: ["It's fine", "It's funny", 'A palate cleanser after Age of Ultron'], cons: []}]},

    // What happened next and Doomsday
    {chapter: 'What happened next', say: "Even the box office treated it like a small movie. Its opening day was the second-lowest for a Marvel film, ahead of only The Incredible Hulk. But the weekend still reached fifty-seven million dollars in North America, Marvel's twelfth number-one opening in a row.", shots: [{broll: 'helicopter'}, {broll: 'thomas', at: 'ahead'}, {card: 'numbers', at: 'weekend', items: [{value: '$57.2M', label: 'US opening weekend'}, {value: '12', label: 'Marvel #1 openings in a row'}]}]},
    {say: "Worldwide, it made about five hundred and nineteen million dollars. Critics gave it eighty-three percent on Rotten Tomatoes, and audiences gave it an A.", shots: [{card: 'numbers', items: [{value: '$519M', label: 'worldwide'}]}, {card: 'numbers', at: 'Critics', items: [{value: '83%', label: 'Rotten Tomatoes'}, {value: 'A', label: 'CinemaScore'}]}]},
    {say: "Kevin Feige had to defend its place. When a reporter asked if it felt like an afterthought between Age of Ultron and Civil War, he said it's not, and that it picks up the thread of heroes coming from unexpected places.", shots: [{image: 'portrait-kevin-feige', caption: 'Kevin Feige'}, {broll: 'crew', at: 'afterthought'}, {broll: 'lawn', at: 'picks'}]},
    {say: "The two end scenes point forward. In the first, Pym finally shows Hope a new Wasp suit.", shots: [{image: 'am-still-hope'}, {broll: 'waspSuit', at: 'Pym'}]},
    {clip: 'damnTime'},
    {say: "In the second, Steve Rogers and Sam Wilson have Bucky, but can't call Tony Stark. That scene was shot by the Russo brothers, for Civil War.", shots: [{broll: 'capBucky'}, {image: 'poster-theatrical', at: 'That'}]},
    {clip: 'knowGuy'},
    {say: "The bigger payoff is that strange name, the Quantum Realm. In Endgame, Scott escapes it after five years, which felt like five hours to him, and the Avengers use it to travel through time.", shots: [{broll: 'quantum'}, {broll: 'reunion', at: 'Endgame'}, {image: 'am-still-leaf', at: 'Avengers'}]},
    {say: "Quantumania later put Kang the Conqueror down there, and it was a box-office disappointment. Later, Marvel rewrote its next Avengers films to shrink Kang's role, or cut him.", shots: [{image: 'am-art-yellowjacket-fight'}, {mascot: {pose: 'shrug', expression: 'skeptic', bubble: 'Bye, Kang'}, at: 'rewrote'}]},
    {say: "Which brings us to Doomsday, with Robert Downey Junior as Doctor Doom and the multiverse collapsing. Paul Rudd is in the cast, back as Scott Lang, with Kathryn Newton as Cassie.", shots: [{broll: 'doomReveal'}, {card: 'doom', at: 'multiverse', lines: ['Downey returns as Doom', 'Paul Rudd is back', 'as Scott Lang', 'Kathryn Newton as Cassie']}]},
    {say: "Next up, Captain America: Civil War. Sam knows a guy. Guess who.", shots: [{mascot: {pose: 'wave', expression: 'happy'}}, {card: 'next', at: 'Captain'}]},
    {say: "If Ant-Man was your palate cleanser too, hit like, share this with the friend who skipped it, and subscribe. See you down the road.", shots: [{card: 'outro'}]},
    {hold: 20, shots: [{card: 'endscreen'}]},
  ],
};

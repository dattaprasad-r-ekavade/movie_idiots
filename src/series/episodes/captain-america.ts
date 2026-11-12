// Road to Doomsday: Captain America: The First Avenger (2011). English long-form revisit, 1920x1080.
// Short film clips (6 s or less) from the owner's copy on a theatre screen as commentary; history, story summary,
// making-of, what we love, the owner's own take. No countdowns or numbering. Facts: SOURCES below.
import type {Episode} from '../types';

export const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/Captain_America_(1990_film)', note: 'Albert Pyun, $3 million, shot in Yugoslavia; went straight to video and cable in the US (1992).'},
  {url: 'https://en.wikipedia.org/wiki/Captain_America', note: 'Created by Joe Simon and Jack Kirby; first appeared in Captain America Comics #1 (cover-dated March 1941), whose cover shows him punching Hitler.'},
  {url: 'https://en.wikipedia.org/wiki/Captain_America:_The_First_Avenger', note: 'Joe Simon lawsuit stalled the film until a September 2003 settlement; 2005 Merrill Lynch financing let Marvel self-produce; Favreau once suggested a comedy version; Joe Johnston signed Nov 2008 (The Rocketeer, October Sky, Star Wars trilogy work; Raiders of the Lost Ark shaped the tone); Markus and McFeely rewrote; candidates Krasinski, Tatum, Pratt, Ackles; Sebastian Stan tried out for Steve, cast as Bucky; Evans turned it down three times, signed a six-picture deal, decisions "fear-based"; Atwell as Peggy; Weaving as Red Skull, accent based on Werner Herzog; Tucci as Erskine; Tommy Lee Jones as Col. Phillips; Dominic Cooper as young Howard Stark; Stan Lee cameo as a general; working title FrostBite; Manchester and Liverpool stood in for 1940s New York; Shepperton, nine stages; nearly 1,600 VFX shots from 13 companies; Lola VFX shrank Evans for skinny Steve, each scene shot several times; four shields (metal, fibreglass, rubber, CG); Weaving latex mask, nose removed digitally; "Star Spangled Man" music by Alan Menken, lyrics David Zippel; score Alan Silvestri; gross $370.6M; CinemaScore A-; released as The First Avenger in Russia, South Korea and Ukraine; post-credits Avengers teaser; Joss Whedon uncredited rewrite as part of his Avengers deal; Johnston called his one-day 3D test "a nightmare", still released in 3D; reshoots April 2011, Times Square scene shot 23 April 2011; opening weekend $65.1M, just behind Thor ($65.7M); Erskine reveals Schmidt received an early serum (plot).'},
  {url: 'https://collider.com/how-captain-america-the-first-avenger-was-made-why-chris-evans-turned-down-role/', note: 'Standard nine-film options, Evans got it to six; a phone call from Robert Downey Jr. changed his mind.'},
  {url: 'https://www.mentalfloss.com/entertainment/movies/chris-evans-turned-down-captain-america-several-times', note: 'Evans (Jimmy Kimmel, 2016): "I was scared"; "I was saying no out of fear, really."'},
  {url: 'https://www.slashfilm.com/1571710/marvel-captain-america-the-first-avenger-skinny-steve-vfx', note: 'Leander Deeny was the body double for skinny Steve; Lola VFX shrank Evans.'},
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Doomsday', note: 'Dec 2025 teaser confirmed Chris Evans as Steve Rogers; written by Stephen McFeely and Michael Waldron.'},
  {url: 'https://www.deseret.com/entertainment/2025/12/18/avengers-doomsday-teaser-chris-evans-returns-as-steve-rogers', note: 'Teaser end card: "Steve Rogers will return in Avengers: Doomsday".'},
];

export const episode: Episode = {
  slug: 'captain-america',
  film: 'Captain America: The First Avenger',
  year: 2011,
  title: 'Captain America: The First Avenger (2011): The Kid Who Became Cap | Road to Doomsday',
  source: 'C:/Users/ekava/Downloads/MCU P01 Marvel Cinematic Universe Phase 1 (2008-2012)/MCU P01M05a Captain America The First Avenger (2011 360p re-blurip).mp4',
  next: 'The Avengers (2012)',
  sources: SOURCES,
  legacyBug: true,
  youtube: {
    hi: {title: "Captain America: The First Avenger (2011): दुबला लड़का कैसे बना Cap | Road to Doomsday", description: "Captain America: The First Avenger (2011) Steve Rogers की origin story है: Brooklyn का दुबला-पतला लड़का जो Captain America बना। इस video में: 1990 की एक नाकाम film, rights पर मुक़दमा, The Rocketeer वाले Joe Johnston के हाथ में कमान, Chris Evans का एक से ज़्यादा बार मना करना, और वो digital trick जिसने उन्हें दुबला Steve बना दिया। साथ में दो minute में पूरी कहानी, film में क्या अच्छा लगा, मेरा honest review (8.5/10), और Avengers: Doomsday तक का रास्ता, जहाँ Steve Rogers लौट रहे हैं।"},
    description: "Captain America: The First Avenger (2011) is the origin story of Steve Rogers, the skinny kid from Brooklyn who became Captain America. This is how it got made: a failed 1990 movie, a lawsuit over the rights, Joe Johnston of The Rocketeer in charge, Chris Evans saying no more than once, and the digital trick that shrank him into skinny Steve. Plus the story in two minutes, what we love about it, my honest review (8.5/10), and the road to Avengers: Doomsday, where Steve Rogers returns.",
    hashtags: ['CaptainAmerica', 'MCU', 'RoadToDoomsday'],
    tags: ['captain america the first avenger', 'captain america 2011', 'first avenger', 'captain america review', 'captain america rewatch', 'making of captain america', 'chris evans', 'steve rogers', 'skinny steve', 'stanley tucci erskine', 'hayley atwell peggy carter', 'hugo weaving red skull', 'sebastian stan bucky', 'mcu', 'marvel', 'road to doomsday', 'avengers doomsday', 'marvel history'],
  },
  clips: {
    nightTalk: {from: '00:27:12.00', to: '00:27:17.00', broll: true},
    room: {from: '01:52:03.00', to: '01:52:08.00', broll: true},
    grenade: {from: '00:23:47.50', to: '00:23:52.50', broll: true},
    allDay: {from: '00:10:09.30', to: '00:10:13.80', line: "You just don't know when to give up, do you? / I can do this all day."},
    bullies: {from: '00:16:33.70', to: '00:16:39.50', line: "I don't want to kill anyone. I don't like bullies. I don't care where they're from."},
    goodMan: {from: '00:27:27.50', to: '00:27:33.50', line: 'Not a perfect soldier, but a good man.'},
    canDoThis: {from: '00:36:23.50', to: '00:36:26.30', line: "Don't! I can do this!"},
    starSpangled: {from: '00:48:53.20', to: '00:48:59.20', line: 'The star-spangled man with a plan'},
    smaller: {from: '01:04:24.60', to: '01:04:28.30', line: 'I thought you were dead. / I thought you were smaller.'},
    rainCheck: {from: '01:47:01.20', to: '01:47:04.20', line: "I'm gonna need a rain check on that dance."},
    seventy: {from: '01:53:17.10', to: '01:53:21.40', line: "You've been asleep, Cap. For almost 70 years."},
    aDate: {from: '01:53:43.00', to: '01:53:46.20', line: 'I had a date.'},
    ice: {from: '00:02:24.00', to: '00:02:29.00', broll: true},
    schmidt: {from: '00:07:28.00', to: '00:07:33.00', broll: true},
    brooklyn: {from: '00:08:11.50', to: '00:08:15.50', broll: true},
    rejected: {from: '00:09:00.00', to: '00:09:05.00', broll: true},
    expo: {from: '00:12:28.00', to: '00:12:33.00', broll: true},
    erskine: {from: '00:16:28.00', to: '00:16:33.00', broll: true},
    training: {from: '00:21:30.00', to: '00:21:35.00', broll: true},
    chamber: {from: '00:36:28.00', to: '00:36:33.00', broll: true},
    reveal: {from: '00:37:00.00', to: '00:37:05.00', broll: true},
    uso: {from: '00:48:28.00', to: '00:48:33.00', broll: true},
    rescue: {from: '01:10:28.00', to: '01:10:33.00', broll: true},
    shield: {from: '01:19:00.00', to: '01:19:05.00', broll: true},
    redSkull: {from: '01:21:12.50', to: '01:21:17.50', broll: true},
    zipline: {from: '01:22:30.00', to: '01:22:35.00', broll: true},
    bike: {from: '01:32:00.00', to: '01:32:05.00', broll: true},
    cockpit: {from: '01:44:28.00', to: '01:44:33.00', broll: true},
    frozen: {from: '01:49:08.50', to: '01:49:13.50', broll: true},
    timesSquare: {from: '01:52:41.00', to: '01:52:46.00', broll: true},
  },
  beats: [
    // Cold open
    {chapter: 'Cold open', clip: 'allDay'},
    {say: "A skinny kid from Brooklyn who never knows when to quit. Before the shield, before the Avengers, Steve Rogers was just a guy who didn't like bullies.", shots: [{image: 'still-skinny-steve'}]},
    {say: 'Think about it. A hero in a flag costume. A war story set in the nineteen forties. And a lead actor who kept saying no.', shots: [{card: 'list', title: 'The odds', items: ['A hero in a flag costume', 'A 1940s war story', 'A star who said no']}]},
    {say: "So how did Marvel make its most old-fashioned hero work? Grab your popcorn. We are going back.", shots: [{mascot: {pose: 'wave', expression: 'happy'}}]},
    {say: 'Captain America: The First Avenger.', shots: [{card: 'title'}]},

    // History
    {chapter: 'The long road to the shield', say: 'Captain America first appeared in comics in 1941, created by Joe Simon and Jack Kirby. On his very first cover, he punches Hitler in the face.', shots: [{image: 'portrait-joe-simon', caption: 'Joe Simon'}, {image: 'portrait-jack-kirby', caption: 'Jack Kirby', at: 'Jack'}]},
    {say: 'His first big-screen movie in decades, in 1990, did not go well. It was shot in Yugoslavia for three million dollars, and in America it went straight to video.', shots: [{mascot: {pose: 'facepalm', expression: 'shock', bubble: 'Straight to video!'}}]},
    {say: 'Then Joe Simon sued Marvel over the rights, and everything stalled until a settlement in 2003. A couple of years later, Marvel raised the money to make its own movies, and Cap was on the list.', shots: [{image: 'portrait-joe-simon', caption: 'Joe Simon'}, {image: 'poster-teaser', at: 'couple'}]},
    {say: 'Jon Favreau once suggested a comedy version. Instead, he made Iron Man. Then Marvel hired Joe Johnston, the director of The Rocketeer, who had also worked on the original Star Wars films.', shots: [{mascot: {pose: 'think', expression: 'wink', bubble: 'A comedy?!'}}, {image: 'portrait-joe-johnston', caption: 'Joe Johnston', at: 'Joe'}]},
    {say: 'Writers Christopher Markus and Stephen McFeely rewrote the script, and Raiders of the Lost Ark shaped the tone. Joss Whedon also did an uncredited rewrite, as part of his deal to direct The Avengers.', shots: [{image: 'still-johnston-directing'}]},

    // Casting
    {chapter: 'Finding Steve Rogers', say: 'Marvel looked at John Krasinski, Channing Tatum, Chris Pratt, and more. Sebastian Stan tried out for Steve too, and ended up as his best friend, Bucky.', shots: [{image: 'poster-theatrical'}, {image: 'portrait-sebastian-stan', caption: 'Sebastian Stan', at: 'Sebastian'}]},
    {say: 'Their pick was Chris Evans. And he said no. More than once.', shots: [{image: 'portrait-chris-evans', caption: 'Chris Evans'}]},
    {say: "Marvel's standard deal had options for nine films, and Evans was scared. Later, he admitted, I was saying no out of fear, really.", shots: [{mascot: {pose: 'think', expression: 'sad', bubble: 'Nine movies?!'}}]},
    {say: 'Then Robert Downey Junior called him, and helped change his mind. Evans got the deal down to six films, and signed.', shots: [{image: 'portrait-robert-downey-jr', caption: 'Robert Downey Jr.'}, {image: 'portrait-chris-evans', caption: 'Chris Evans', at: 'Evans'}]},
    {say: 'Hayley Atwell became Peggy Carter. Hugo Weaving became the Red Skull, with an accent inspired by the director Werner Herzog. Stanley Tucci became Doctor Abraham Erskine. And Tommy Lee Jones played the tough Colonel Phillips.', shots: [{image: 'portrait-hayley-atwell', caption: 'Hayley Atwell'}, {image: 'portrait-hugo-weaving', caption: 'Hugo Weaving', at: 'Hugo'}, {image: 'portrait-stanley-tucci', caption: 'Stanley Tucci', at: 'Stanley'}, {image: 'portrait-tommy-lee-jones', caption: 'Tommy Lee Jones', at: 'Tommy'}]},
    {say: "And Dominic Cooper played a young Howard Stark, Tony's father.", shots: [{image: 'portrait-dominic-cooper', caption: 'Dominic Cooper'}]},

    // Story
    {chapter: 'The story in two minutes', say: 'Here is the story, fast. During the Second World War, Steve Rogers is too small and too sick for the army. But he keeps trying.', shots: [{broll: 'brooklyn'}, {broll: 'rejected', at: 'small'}]},
    {say: "At the Stark Expo, a world's fair in New York, he tries to enlist again, and a scientist named Abraham Erskine asks him why he wants to fight.", shots: [{broll: 'expo'}, {broll: 'erskine', at: 'scientist'}]},
    {clip: 'bullies'},
    {say: 'Erskine gets him into a secret program. At training camp, Steve is the weakest recruit. But when a grenade lands among them, he is the only one who jumps on it. It was a dummy, and a test.', shots: [{broll: 'training'}, {broll: 'grenade', at: 'grenade'}]},
    {say: "The night before the procedure, Erskine explains that an early version of his serum was used on Johann Schmidt, the head of Hydra, the Nazis' science division. It made him stronger, and it turned him into the Red Skull. Then he tells Steve why he was chosen. The serum makes everything inside you stronger. Good becomes great. Bad becomes worse.", shots: [{broll: 'nightTalk'}, {broll: 'schmidt', at: 'Johann'}, {broll: 'nightTalk', at: 'Then'}]},
    {clip: 'goodMan'},
    {say: 'The next day, in a secret lab under a Brooklyn shop, Steve steps into the machine.', shots: [{broll: 'chamber'}]},
    {clip: 'canDoThis'},
    {say: 'He comes out tall and strong. But a Hydra spy shoots Erskine, and the secret of the serum dies with him.', shots: [{broll: 'reveal'}, {image: 'still-vita-ray', at: 'tall'}, {image: 'still-erskine', at: 'spy'}]},
    {say: 'So instead of a soldier, Steve becomes a mascot, selling war bonds on stage in a star-spangled costume.', shots: [{broll: 'uso'}]},
    {clip: 'starSpangled'},
    {say: "Then he hears that his best friend Bucky's unit has been captured. Steve goes in alone, behind enemy lines, and finds him.", shots: [{broll: 'rescue'}]},
    {clip: 'smaller'},
    {say: 'He brings the prisoners home, and finally becomes Captain America, with a new round shield from Howard Stark.', shots: [{image: 'still-howling-commandos'}, {broll: 'shield', at: 'round'}]},
    {say: 'With his team, the Howling Commandos, he hunts Hydra and its leader, the Red Skull. On a mission to a speeding train, Bucky falls. Steve believes he is dead.', shots: [{broll: 'zipline'}, {broll: 'redSkull', at: 'Red'}, {image: 'still-bucky-train', at: 'train'}]},
    {say: "Finally, Steve takes over the Red Skull's giant bomber, headed for America. There is no safe way to land it. On the radio, he makes a date with Peggy.", shots: [{broll: 'cockpit'}, {image: 'still-valkyrie-plane', at: 'radio'}]},
    {clip: 'rainCheck'},
    {say: 'Then he flies it into the Arctic ice.', shots: [{broll: 'frozen'}]},
    {say: 'He wakes up in an old-fashioned room. But the baseball game on the radio is one he has already seen. He runs outside, into modern Times Square.', shots: [{broll: 'room'}, {broll: 'timesSquare', at: 'runs'}]},
    {clip: 'seventy'},
    {clip: 'aDate'},

    // Making of
    {say: "That ending still hurts. Quick one. If you're enjoying the ride, hit subscribe and the bell, so you don't miss the next stop on the road to Doomsday.", shots: [{card: 'subscribe'}]},
    {chapter: 'Shrinking a superhero', say: 'So how did they make Chris Evans look so small? With a mix of tricks. Lola Visual Effects shrank him digitally, and for some shots they put his head on the body of a slimmer actor, Leander Deeny. Each skinny Steve scene was shot several times.', shots: [{image: 'still-skinny-steve'}]},
    {say: 'It was filmed in Britain. Manchester and Liverpool stood in for nineteen forties New York, and the studio work filled nine stages at Shepperton. That Times Square ending came from reshoots, just three months before release. And the secret working title? Frostbite.', shots: [{image: 'still-johnston-directing'}, {mascot: {pose: 'think', expression: 'wink', bubble: 'Frostbite...'}, at: 'secret'}]},
    {say: 'There were almost sixteen hundred effects shots, from thirteen companies. They made four shields: metal, fibreglass, rubber, and a digital one. Johnston called his one-day three D test a nightmare, but the film still came out in three D. And Hugo Weaving wore a latex mask, with his nose removed digitally.', shots: [{broll: 'zipline'}, {image: 'still-shield', at: 'four'}, {image: 'still-red-skull', at: 'Hugo'}]},
    {say: 'The stage song, Star Spangled Man, has music by Alan Menken, the composer behind Aladdin and Beauty and the Beast. And Stan Lee has a cameo, as a general.', shots: [{image: 'portrait-alan-menken', caption: 'Alan Menken'}, {image: 'portrait-stan-lee', caption: 'Stan Lee', at: 'Stan'}]},

    // What we love
    {chapter: 'What we love', say: 'So, what do we love about The First Avenger? First, Steve before the serum. The film makes you love the skinny kid first, so the hero means something.', shots: [{card: 'love', n: 1, text: 'Skinny Steve'}, {image: 'still-skinny-steve', at: 'Steve'}]},
    {say: 'Second, Peggy Carter. Hayley Atwell makes her tough, funny, and never just the girlfriend.', shots: [{card: 'love', n: 2, text: 'Peggy Carter'}, {image: 'still-peggy', at: 'Hayley'}]},
    {say: 'Third, the old-school adventure. Johnston makes it feel like a classic war serial, with motorbikes, trains, and a giant bomber.', shots: [{card: 'love', n: 3, text: 'Old-school adventure'}, {broll: 'bike', at: 'Johnston'}]},
    // The owner's own review (owner's words, 5 Nov 2026).
    {chapter: 'My take', say: "Here's my honest take. This is a solid origin story, and a brilliant opening for Cap. Even the supporting cast is really pulling its weight. And the ending is really brilliant. My score: eight point five out of ten.", shots: [{card: 'score', score: '8.5', reasons: ['A solid origin story', 'A brilliant start for Cap', 'A strong supporting cast', 'A brilliant ending']}]},

    // Result
    {chapter: 'What happened next', say: 'Its opening weekend, about sixty five million dollars, landed just behind Thor. In the end, The First Avenger made more than three hundred and seventy million dollars worldwide, and audiences gave it an A minus CinemaScore.', shots: [{card: 'numbers', items: [{value: '$370M+', label: 'worldwide'}, {value: 'A-', label: 'CinemaScore'}]}]},
    {say: 'In Russia, South Korea and Ukraine, it was released simply as The First Avenger.', shots: [{mascot: {pose: 'shrug', expression: 'happy', bubble: 'Just The First Avenger'}}]},
    {say: 'And after the credits, Nick Fury finds Steve in a gym, and we get a first teaser for The Avengers.', shots: [{card: 'chapter', text: 'After the credits'}]},
    {say: 'That road leads all the way to Avengers: Doomsday. Chris Evans is back. A teaser ended with a simple promise. Steve Rogers will return in Avengers: Doomsday. And the film is co-written by Stephen McFeely, who also co-wrote this one.', shots: [{card: 'doom', lines: ['Captain America', 'is on the road to', 'Doomsday', 'Chris Evans returns']}]},
    {say: 'Next up, The Avengers. Iron Man, Thor, Hulk, Black Widow, Hawkeye, and Cap, finally together.', shots: [{mascot: {pose: 'wave', expression: 'happy'}}, {card: 'next', at: 'Avengers'}]},
    {say: 'If you liked this one, hit like, share it with the friend who can do this all day, and subscribe. See you on the next stop.', shots: [{card: 'outro'}]},
    {hold: 20, shots: [{card: 'endscreen'}]},
  ],
};

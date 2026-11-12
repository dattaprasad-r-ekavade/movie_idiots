// Road to Doomsday: The Avengers (2012). English long-form revisit, 1920x1080.
// Short film clips (6 s or less) from the owner's copy on a theatre screen as commentary; history, story summary,
// making-of, what we love, the owner's own take (9.5/10, 7 Nov 2026). No countdowns or numbering. Facts: SOURCES below.
import type {Episode} from '../types';

export const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/The_Avengers_(2012_film)', note: 'Ideas from 2003; Avi Arad announced plans April 2005 after the Merrill Lynch deal, solo films first then a crossover; Zak Penn hired June 2007; release first set for July 2011, moved to 4 May 2012; Whedon told Feige of Penn\'s draft "pretend this draft never happened"; Marvel\'s conditions (Avengers vs Loki, a fight among the heroes in the middle, a battle at the end, done for May 2012); Whedon wrote pages with the Wasp when Johansson was uncertain, and a draft with Ezekiel Stane; Whedon announced July 2010; Marvel declined to bring back Norton, Ruffalo replaced him ("my generation\'s Hamlet"); first time the Banner actor also plays the Hulk (motion capture, face based on Ruffalo, voice mixed with Lou Ferrigno, "Puny god" is Ruffalo); Paltrow cast at Downey\'s insistence; Downey earned $50 million with bonuses, several co-stars $2-3 million; Disney paid Paramount at least $115 million for distribution of Iron Man 3 and The Avengers; filming began 25 April 2011 in Albuquerque, working title Group Hug; Cleveland\'s East 9th Street stood in for 42nd Street, Public Square for Stuttgart, NASA Plum Brook Station for the S.H.I.E.L.D. facility; 1.85:1 frame for the heroes\' heights; 2,200+ VFX shots from 14 companies, ILM lead; first rated R over Coulson\'s death, edited to PG-13; Thanos was Whedon\'s choice (played by Damion Poitier); shawarma scene shot 12 April 2012, the day after the premiere, Evans in a prosthetic jaw to hide his beard; shawarma sales rose; Alan Silvestri score, London Symphony Orchestra at Abbey Road; Indian band Agnee\'s "Hello Andheron" theme for the Indian release; UK title Avengers Assemble; $1.519 billion worldwide, third-highest-grossing film of all time at release; $207.4 million US opening weekend record; budget about $220 million; CinemaScore A+; Oscar nomination for visual effects; plot (Natasha finds Banner in Kolkata; Coulson\'s death; the portal over Stark Tower; the nuke through the wormhole; the mid-credits scene).'},
  {url: 'https://en.wikipedia.org/wiki/Marvel_Cinematic_Universe:_Phase_One', note: 'Phase One: Iron Man (May 2008), The Incredible Hulk, Iron Man 2, Thor, Captain America: The First Avenger, then The Avengers (2012); Nick Fury appears in the Iron Man post-credits scene; Jeremy Renner first appears as Clint Barton in Thor.'},
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Doomsday', note: 'Directed by Anthony and Joe Russo; Robert Downey Jr. as Doctor Doom; Chris Evans returns as Steve Rogers, Chris Hemsworth as Thor.'},
];

export const episode: Episode = {
  slug: 'avengers',
  film: 'The Avengers',
  year: 2012,
  title: 'The Avengers (2012): The Team-Up Nobody Thought Would Work | Road to Doomsday',
  source: 'C:/Users/ekava/Downloads/MCU P01 Marvel Cinematic Universe Phase 1 (2008-2012)/MCU P01M06a The Avengers (2012 360p re-blurip).mp4',
  next: 'Iron Man 3 and Thor: The Dark World',
  sources: SOURCES,
  legacyBug: true,
  youtube: {
    hi: {title: "The Avengers (2012): वो team-up जिस पर किसी को भरोसा नहीं था | Road to Doomsday", description: "The Avengers (2012) वो film है जिसमें Marvel Cinematic Universe सच में एक universe बना: Iron Man, Captain America, Thor, Hulk, Black Widow और Hawkeye, आख़िरकार एक team में। इस video में: पहली script जिसे director फेंक देना चाहते थे, Hulk का recast, एक secret working title, New York बना Cleveland, और premiere के अगले दिन shoot हुआ shawarma scene। साथ में दो minute में पूरी कहानी, film में क्या अच्छा लगा, मेरा honest review (9.5/10), और Avengers: Doomsday तक का रास्ता।"},
    description: "The Avengers (2012) is the movie where the Marvel Cinematic Universe became a real universe: Iron Man, Captain America, Thor, Hulk, Black Widow and Hawkeye, finally on one team. This is how it got made: a first script the director wanted to throw away, a Hulk recast, a secret working title, Cleveland pretending to be New York, and a shawarma scene shot the day after the premiere. Plus the story in two minutes, what we love about it, my honest review (9.5/10), and the road to Avengers: Doomsday.",
    hashtags: ['Avengers', 'MCU', 'RoadToDoomsday'],
    tags: ['the avengers', 'avengers 2012', 'the avengers review', 'avengers rewatch', 'making of the avengers', 'avengers assemble', 'joss whedon', 'robert downey jr', 'chris evans', 'mark ruffalo hulk', 'chris hemsworth', 'scarlett johansson', 'jeremy renner', 'tom hiddleston loki', 'avengers shawarma', 'mcu in order', 'mcu rewatch before doomsday', 'road to doomsday', 'avengers doomsday', 'marvel history'],
  },
  clips: {
    burdened: {from: '00:06:49.40', to: '00:06:55.35', line: 'I am Loki, of Asgard, and I am burdened with glorious purpose.'},
    calcutta: {from: '01:07:56.20', to: '01:07:58.50', line: 'I was in Calcutta. I was pretty well removed.'},
    oneGod: {from: '00:44:37.40', to: '00:44:41.40', line: "There's only one God, ma'am. And I'm pretty sure he doesn't dress like that."},
    drapes: {from: '00:47:24.90', to: '00:47:30.60', line: 'Shakespeare in the Park? / Doth Mother know you wear-eth her drapes?'},
    adopted: {from: '00:53:47.20', to: '00:53:51.10', line: "He killed 80 people in two days. / He's adopted."},
    genius: {from: '01:10:15.60', to: '01:10:19.70', line: 'Take that off, what are you? / Genius, billionaire, playboy, philanthropist.'},
    conviction: {from: '01:26:21.90', to: '01:26:26.40', line: 'Where is my disadvantage? / You lack conviction.'},
    haveHulk: {from: '01:40:48.50', to: '01:40:51.00', line: 'I have an army. / We have a Hulk.'},
    angry: {from: '01:51:37.10', to: '01:51:42.80', line: "That's my secret, Captain. / I'm always angry."},
    puny: {from: '02:00:29.00', to: '02:00:32.50', line: 'Puny god.'},
    shawarma: {from: '02:08:52.45', to: '02:08:56.90', line: "Have you ever tried shawarma? / There's a shawarma joint about two blocks from here."},
    lokiArrive: {from: '00:05:28.00', to: '00:05:33.00', broll: true},
    tesseract: {from: '00:06:23.00', to: '00:06:28.00', broll: true},
    kolkataStreet: {from: '00:15:28.00', to: '00:15:33.00', broll: true},
    kolkata: {from: '00:16:28.00', to: '00:16:33.00', broll: true},
    capGym: {from: '00:22:58.00', to: '00:23:03.00', broll: true},
    helicarrier: {from: '00:34:58.00', to: '00:35:03.00', broll: true},
    stuttgart: {from: '00:39:58.00', to: '00:40:03.00', broll: true},
    kneel: {from: '00:40:58.00', to: '00:41:03.00', broll: true},
    ironManArrives: {from: '00:42:28.00', to: '00:42:33.00', broll: true},
    forest: {from: '00:48:28.00', to: '00:48:33.00', broll: true},
    labArgument: {from: '01:08:58.00', to: '01:09:03.00', broll: true},
    hulkOut: {from: '01:17:38.00', to: '01:17:43.00', broll: true},
    coulson: {from: '01:28:18.00', to: '01:28:23.00', broll: true},
    portal: {from: '01:42:58.00', to: '01:43:03.00', broll: true},
    thorCar: {from: '01:50:28.00', to: '01:50:33.00', broll: true},
    circle: {from: '01:52:18.00', to: '01:52:23.00', broll: true},
    hulkLoki: {from: '02:00:23.00', to: '02:00:28.00', broll: true},
    tonyNuke: {from: '02:05:18.00', to: '02:05:23.00', broll: true},
    nuke: {from: '02:05:48.00', to: '02:05:53.00', broll: true},
    tonyFall: {from: '02:06:28.00', to: '02:06:33.00', broll: true},
    thanos: {from: '02:15:50.00', to: '02:15:55.50', broll: true},
    shawarmaEnd: {from: '02:22:18.00', to: '02:22:23.00', broll: true},
  },
  beats: [
    // Cold open
    {chapter: 'Cold open', clip: 'burdened'},
    {say: "A god from another world. A man in a metal suit. A soldier out of time. A scientist who turns into a monster. Put them in one room, and they would rather fight each other than the bad guy.", shots: [{broll: 'lokiArrive'}, {image: 'still-helicarrier-lab', at: 'Put'}]},
    {say: "For four years, Marvel had been dropping hints. A line here, a shield there, a man in an eye patch after the credits. Now it had to pay off, or the whole plan would fall apart.", shots: [{card: 'list', title: 'The bet', items: ['Five solo films', 'Six heroes, one movie', 'No second chance']}]},
    {say: "So how do you make a team-up that nobody thought would work? Grab your popcorn. We are going back.", shots: [{mascot: {pose: 'wave', expression: 'happy'}}]},
    {say: 'The Avengers.', shots: [{card: 'title'}]},

    // History
    {chapter: 'The long road to the team', say: "The idea goes back to two thousand and three. In two thousand and five, Marvel borrowed money from Merrill Lynch to make its own films, and the plan was simple. Give each hero a solo movie first. Then put them all together.", shots: [{image: 'poster-teaser'}]},
    {say: "After Iron Man was a hit, Marvel set a date for The Avengers in the summer of two thousand and eleven. Then it moved the film back by almost a full year, to May two thousand and twelve.", shots: [{image: 'portrait-kevin-feige', caption: 'Kevin Feige'}]},
    {say: "Writer Zak Penn wrote the first script. When Joss Whedon read it, he told Kevin Feige they did not have anything, and to pretend that draft never happened.", shots: [{image: 'portrait-joss-whedon', caption: 'Joss Whedon'}, {mascot: {pose: 'facepalm', expression: 'shock', bubble: 'Start again!'}, at: 'pretend'}]},
    {say: "Marvel gave Whedon just a few rules. The Avengers against Loki. A fight between the heroes in the middle. A big battle at the end. And finish it in time for May.", shots: [{card: 'list', title: "Marvel's rules", items: ['The Avengers vs Loki', 'Heroes fight each other', 'A big final battle']}]},
    {say: "At one point, it was not certain that Scarlett Johansson would be in it, so Whedon wrote pages for a different hero, the Wasp. He even wrote a draft with Obadiah Stane's son as a second villain.", shots: [{image: 'portrait-scarlett-johansson', caption: 'Scarlett Johansson'}, {mascot: {pose: 'think', expression: 'skeptic', bubble: 'The Wasp?!'}, at: 'Whedon'}]},

    // Casting
    {chapter: 'Assembling the cast', say: "Most of the team was already in place. Robert Downey Junior, Chris Evans, Chris Hemsworth, Scarlett Johansson, and Samuel L. Jackson as Nick Fury. And Jeremy Renner, first glimpsed in Thor, stepped up as Hawkeye.", shots: [{image: 'key-art-team'}, {image: 'portrait-jeremy-renner', caption: 'Jeremy Renner', at: 'Jeremy'}]},
    {say: "But the Hulk changed again. Marvel decided not to bring back Edward Norton, and Mark Ruffalo took the part. Ruffalo called it his generation's Hamlet.", shots: [{image: 'portrait-edward-norton', caption: 'Edward Norton'}, {image: 'portrait-mark-ruffalo', caption: 'Mark Ruffalo', at: 'Mark'}]},
    {say: "And for the first time, the actor who played Bruce Banner also played the Hulk. Ruffalo wore a motion capture suit on set, and the Hulk's face was built from his.", shots: [{image: 'still-hulk-shield'}]},
    {say: "Tom Hiddleston came back as Loki, and Clark Gregg's Agent Coulson got his biggest role yet. Gwyneth Paltrow joined because Downey insisted. Downey reportedly earned about fifty million dollars with bonuses. Several of his co-stars got two to three million.", shots: [{image: 'portrait-tom-hiddleston', caption: 'Tom Hiddleston'}, {image: 'portrait-clark-gregg', caption: 'Clark Gregg', at: 'Clark'}, {image: 'portrait-robert-downey-jr', caption: 'Robert Downey Jr.', at: 'Downey'}]},

    // Story
    {chapter: 'The story in two minutes', say: "Here is the story, fast. Loki, Thor's adopted brother, comes to Earth through a portal and steals the Tesseract, a cube of endless power. He takes control of Hawkeye and the scientist Erik Selvig.", shots: [{broll: 'lokiArrive'}, {broll: 'tesseract', at: 'Hawkeye'}]},
    {say: "In exchange for the cube, an alien army, the Chitauri, will help him conquer Earth. So Nick Fury restarts the Avengers Initiative. Black Widow goes to Kolkata, once Calcutta, to find Bruce Banner.", shots: [{image: 'still-fury-coulson'}, {broll: 'kolkataStreet', at: 'Black'}, {broll: 'kolkata', at: 'Bruce'}]},
    {clip: 'calcutta'},
    {say: "Fury finds Steve Rogers taking out his anger on a punching bag, and Coulson brings the files to Tony Stark. In Stuttgart, Loki makes a crowd kneel, and Cap and Iron Man stop him.", shots: [{broll: 'capGym'}, {broll: 'stuttgart', at: 'Stuttgart'}, {broll: 'kneel', at: 'kneel'}, {broll: 'ironManArrives', at: 'Iron'}]},
    {clip: 'oneGod'},
    {say: "Then Thor arrives, to take his brother home, and the heroes start fighting each other in a forest.", shots: [{broll: 'forest'}]},
    {clip: 'drapes'},
    {say: "On S.H.I.E.L.D.'s flying aircraft carrier, the Helicarrier, Loki sits in a glass cell, and the team argues.", shots: [{broll: 'helicarrier'}, {broll: 'labArgument', at: 'team'}]},
    {clip: 'adopted'},
    {clip: 'genius'},
    {say: "Then Loki's men attack. Banner turns into the Hulk and tears through the ship. Loki escapes, but not before stabbing Agent Coulson. Coulson still gets the last word.", shots: [{broll: 'hulkOut'}, {broll: 'coulson', at: 'Coulson'}]},
    {clip: 'conviction'},
    {say: "Fury uses that loss to bring the team together. Loki takes the Tesseract to Stark Tower in New York, and Tony goes to meet him.", shots: [{image: 'still-fury-coulson'}, {image: 'still-iron-man', at: 'Loki'}]},
    {clip: 'haveHulk'},
    {say: "Then the portal opens, and the Chitauri pour through.", shots: [{broll: 'portal'}]},
    {say: "Banner arrives on a motorbike. And this time, he is ready.", shots: [{image: 'still-team-walk'}]},
    {clip: 'angry'},
    {say: "Then comes the shot everyone remembers. The camera circles all six of them, back to back, as one team.", shots: [{broll: 'circle'}]},
    {say: "They fight across the city. And the Hulk deals with Loki.", shots: [{broll: 'thorCar'}, {broll: 'hulkLoki', at: 'Hulk'}]},
    {clip: 'puny'},
    {say: "Fury's bosses fire a nuclear missile at Manhattan. Tony grabs it, flies it through the portal into the alien fleet, and falls back to Earth just before Black Widow closes the door. The Hulk catches him.", shots: [{broll: 'nuke'}, {broll: 'tonyNuke', at: 'Tony'}, {broll: 'tonyFall', at: 'falls'}]},
    {clip: 'shawarma'},

    // Making of
    {say: "Quick one before we go behind the scenes. If you're enjoying the ride, hit subscribe and the bell, so you don't miss the next stop on the road to Doomsday.", shots: [{card: 'subscribe'}]},
    {chapter: 'Making the impossible movie', say: "Filming started in Albuquerque, under a fake working title, Group Hug. Cleveland stood in for New York, and its East Ninth Street became Forty-Second Street for the final battle. Another Cleveland square became Stuttgart.", shots: [{image: 'still-team-battle'}, {mascot: {pose: 'shrug', expression: 'wink', bubble: 'Group Hug!'}, at: 'Group'}, {image: 'still-thor-cap', at: 'Cleveland'}]},
    {say: "Cinematographer Seamus McGarvey chose a taller frame than most blockbusters use, so a giant Hulk and a much smaller Black Widow could share the same shot. And there were more than twenty-two hundred effects shots, from fourteen companies.", shots: [{image: 'still-hulk-shield'}, {image: 'still-battle', at: 'twenty-two'}]},
    {say: "Coulson's death scene first earned the film an R rating. It was trimmed to get a PG-13.", shots: [{image: 'portrait-clark-gregg', caption: 'Clark Gregg'}]},
    {say: "And that famous shawarma scene? It was filmed the day after the world premiere. Chris Evans had grown a beard, so he wore a fake jaw to hide it. After the film came out, shawarma sales reportedly jumped in several American cities.", shots: [{image: 'still-shawarma'}, {mascot: {pose: 'point', expression: 'happy', bubble: 'Shawarma!'}, at: 'shawarma'}]},
    {say: "Alan Silvestri recorded the score with the London Symphony Orchestra at Abbey Road. And for the Indian release, the rock band Agnee made a theme song, Hello Andheron. In Britain, it was called Avengers Assemble, to avoid a mix-up with an old British TV series, also called The Avengers.", shots: [{image: 'portrait-alan-silvestri', caption: 'Alan Silvestri'}, {image: 'poster-theatrical', at: 'Indian'}]},

    // What we love
    {chapter: 'What we love', say: "So, what do we love about The Avengers? First, the clashes. Tony versus Cap, Thor versus Iron Man, everyone versus Loki. The jokes come from who these people are.", shots: [{card: 'love', n: 1, text: 'The clashes'}, {image: 'still-helicarrier-lab', at: 'Tony'}]},
    {say: "Second, this Hulk. Ruffalo plays Banner as a calm man holding back a storm, and when the Hulk finally gets loose, it is pure joy.", shots: [{card: 'love', n: 2, text: 'The Hulk, finally'}, {image: 'still-hulk-shield', at: 'Ruffalo'}]},
    {say: "Third, the battle of New York. Every hero gets a moment, and the camera keeps passing the action from one to the next.", shots: [{card: 'love', n: 3, text: 'The battle of New York'}, {image: 'key-art-city', at: 'Every'}]},
    // The owner's own review (owner's words, 7 Nov 2026).
    {chapter: 'My take', say: "Here's my honest take. This is the first movie that felt like a proper universe. The characters worked together, the story was engaging, and it has some really cool set pieces. It was just the cinematic experience to have. My score: nine point five out of ten.", shots: [{card: 'score', score: '9.5', reasons: ['The first proper universe', 'The characters work together', 'Engaging story, cool set pieces']}]},

    // Result
    {chapter: 'What happened next', say: "It opened to more than two hundred and seven million dollars in North America, a new opening weekend record. In the end, The Avengers made more than one point five billion dollars worldwide, the third-biggest film of all time back then. Audiences gave it a rare A plus CinemaScore, and it got an Oscar nomination for its visual effects.", shots: [{card: 'numbers', items: [{value: '$1.5B+', label: 'worldwide'}, {value: '$207M', label: 'North America opening'}, {value: 'A+', label: 'CinemaScore'}]}]},
    {say: "And in the middle of the credits, the alien who sent Loki reports to his master. That smile belongs to Thanos. It was Whedon's idea to put him there.", shots: [{broll: 'thanos'}]},
    {say: "That road leads all the way to Avengers: Doomsday. Robert Downey Junior, who started it all as Tony Stark, is back as Doctor Doom. Chris Evans and Chris Hemsworth return too. The team that first assembled here is being called again.", shots: [{card: 'doom', lines: ['The Avengers', 'are on the road to', 'Doomsday', 'Downey returns as Doom']}]},
    {say: "Next up, a double bill. Iron Man 3, and Thor: The Dark World. What happens to the heroes after New York.", shots: [{mascot: {pose: 'wave', expression: 'happy'}}, {card: 'next', at: 'Iron'}]},
    {say: "If you liked this one, hit like, share it with the friend who still wants that shawarma, and subscribe. See you on the next stop.", shots: [{card: 'outro'}]},
    {hold: 20, shots: [{card: 'endscreen'}]},
  ],
};

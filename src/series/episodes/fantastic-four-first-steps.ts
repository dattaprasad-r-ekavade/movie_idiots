// Road to Doomsday: The Fantastic Four: First Steps (2025). English long-form, 1920x1080, full-frame footage.
// Script: written in-session 9 Dec 2026 from projects/series/fantastic-four-first-steps/research/facts.md, clip windows
// from the film's subtitles (ff.srt, lines.txt).
// Owner (8-9 Dec 2026): 7.5/10 "a good outing, standard story"; "this was rebooted 2 times and now the cast did land
// okay enough"; weak spot "too generic, and Galactus was a big villain, ended so quickly"; title "Third Time's the
// Charm?" (option 1); thumbnail A: two memes, "Pedro Pascal everywhere" (Toy Story) and Drake no to the 2007 cloud
// Galactus, yes to the 2025 Galactus.
// Footage: the owner's copy of the film (720x300 source; picks: projects/series/fantastic-four-first-steps/picks.json,
// snap.py), dialogue clips 6 s or less.
import type {Clip, Episode} from '../types';

const SRC: Record<string, {file: string}> = {
  ff: {file: 'D:/Movies/MCU/The Fantastic Four - First Steps (2025).mkv'},
};
const tc = (s: number) => new Date(Math.round(s * 1000)).toISOString().slice(11, 23);
/** Dark shots are lifted. */
const GAMMA: Record<string, number> = {cityNight: 1.2, nyNight: 1.25, surfer3: 1.3, teamSpace: 1.3, galEyes: 1.35, galEyes2: 1.35, galSpace: 1.3, surferFace: 1.3, sueHelmet: 1.2, surferChase: 1.15, doomRoom: 1.1, herald: 1.2, child: 1.3};
const lifted = (clips: Record<string, Clip>) => Object.fromEntries(Object.entries(clips).map(([id, c]) => [id, GAMMA[id] ? {...c, gamma: GAMMA[id]} : c]));
/** Muted b-roll, or a dialogue clip when `line` is given. Times are seconds in the source. */
const cut = (src: string, from: number, to: number, line?: string): Clip => ({from: tc(from), to: tc(to), source: SRC[src].file, ...(line ? {line} : {broll: true})});

const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/The_Fantastic_Four:_First_Steps', note: 'Release, runtime, cast, Earth-828 in 1964; Ralph Ineson in a practical Galactus suit of about 350 pounds; H.E.R.B.I.E. as puppet and animatronic; scores (Metacritic 65, CinemaScore A-); budget ($371.1 million gross, $297.6 million net, Disney filings); worldwide $521.9 million; second weekend down 66 percent; the mid-credits scene with Franklin and Doom; Robert Downey Jr. uncredited, filmed during Doomsday production (per Vanessa Kirby).'},
  {url: 'https://en.wikipedia.org/wiki/Fantastic_Four_(2005_film)', note: 'The unreleased 1994 Roger Corman film; Fantastic Four (2005): $333.5 million worldwide (the text also gives $330.6 million), Rotten Tomatoes 28 percent; rights reverting to Marvel Studios after the Disney-Fox deal; the 2024 Valentine\'s Day casting post.'},
  {url: 'https://en.wikipedia.org/wiki/Fantastic_Four:_Rise_of_the_Silver_Surfer', note: 'Rise of the Silver Surfer (2007): $301.9 million worldwide, Rotten Tomatoes 38 percent.'},
  {url: 'https://editorial.rottentomatoes.com/article/galactus-the-storm-cloud', note: 'Galactus as a storm cloud in the 2007 film.'},
  {url: 'https://comicbookmovie.com/fantastic-four/fantastic-four-rise-of-the-silver-surfer/fantastic-four-rise-of-the-silver-surfer-director-addresses-controversial-galactus-redesign-a203595', note: 'Tim Story, asked if the cloud was the best version of Galactus: "Absolutely not."'},
  {url: 'https://en.wikipedia.org/wiki/Fant4stic', note: 'Fant4stic (2015): $168 million worldwide on a $120 million budget, Rotten Tomatoes 9 percent; Fox reshoots; Josh Trank\'s deleted tweet.'},
  {url: 'https://en.wikipedia.org/wiki/21st_Century_Fox', note: 'Disney completed the Fox acquisition on 20 March 2019.'},
  {url: 'https://www.theringer.com/2025/07/25/movies/pedro-pascal-prolific-peak-fantastic-four-the-last-of-us', note: 'Pedro Pascal: prominent roles in seven movies or series in about ten months ("Peak Pascal").'},
  {url: 'https://www.aol.com/vanessa-kirby-says-wearing-heavy-213000940.html', note: 'Vanessa Kirby on the prosthetic belly weighted with rice packets.'},
  {url: 'https://www.rottentomatoes.com/m/the_fantastic_four_first_steps', note: 'Rotten Tomatoes 86 percent critics.'},
  {url: 'https://www.denofgeek.com/movies/the-fantastic-four-first-steps-review/', note: 'Galactus "genuinely menacing", especially in his first scene.'},
  {url: 'https://www.slashfilm.com/1919425/fantastic-four-first-steps-marvel-best-movies-third-act-problems', note: 'The third act: "one of the most baffling final acts of any film in the series".'},
  {url: 'https://cornellsun.com/article/2025/09/fantastic-four-first-steps-and-why-it-wasn-t-so-fantastic', note: '"Galactus was too large of a story."'},
  {url: 'https://insidethemagic.net/2025/12/marvel-doesnt-have-a-film-in-the-box-office-top-10-for-only-the-second-time-in-mcu-history-rl1/', note: 'Highest-grossing Marvel film of 2025, but outside the year\'s worldwide top ten.'},
  {url: 'https://sacnilk.com/movie/The_Fantastic_Four_First_Steps_2025', note: 'India: about ₹38.32 crore net (Sacnilk estimate, all languages).'},
  {url: 'https://movies.disney.com/avengers-doomsday', note: "Disney's Avengers: Doomsday cast list includes Pedro Pascal, Vanessa Kirby, Joseph Quinn and Ebon Moss-Bachrach."},
  {url: 'https://www.gamesradar.com/entertainment/marvel-movies/almost-20-years-after-rise-of-the-silver-surfers-infamous-gas-cloud-one-of-the-best-things-about-the-fantastic-four-first-steps-is-that-it-finally-does-galactus-justice/', note: 'The 2007 film\'s "infamous gas cloud" Galactus, compared with First Steps.'},
];

export const episode: Episode = {
  slug: 'fantastic-four-first-steps',
  film: 'The Fantastic Four: First Steps',
  year: 2025,
  title: "The Fantastic Four: First Steps: Third Time's the Charm? | Road to Doomsday",
  source: SRC.ff.file,
  next: 'Spider-Man: Brand New Day',
  screen: 'full',
  sources: SOURCES,
  captionText: {},
  youtube: {
    description: "Two Fox tries, one cloud Galactus, and Pedro Pascal in everything. Marvel's Fantastic Four skips a full origin story, finally lands the cast, builds a real Galactus, and then gets rid of him fast. The box office, the mid-credits scene, and why this family walks straight into Avengers: Doomsday.",
    hashtags: ['FantasticFour', 'AvengersDoomsday', 'RoadToDoomsday'],
    tags: ['fantastic four', 'the fantastic four first steps', 'fantastic four first steps', 'pedro pascal', 'vanessa kirby', 'joseph quinn', 'ebon moss-bachrach', 'galactus', 'silver surfer', 'julia garner', 'ralph ineson', 'herbie', 'rise of the silver surfer', 'fant4stic', 'avengers doomsday', 'doctor doom', 'road to doomsday', 'mcu', 'marvel', 'movie idiots'],
    hi: {
      title: 'The Fantastic Four: First Steps: तीसरी बार में बात बनी? | Road to Doomsday',
      description: 'Fox की दो कोशिशें, बादल वाला Galactus, और हर जगह Pedro Pascal. Marvel की Fantastic Four origin skip करती है, cast आखिरकार जमता है, असली Galactus आता है, और फिर जल्दी चला जाता है. Box office, mid-credits scene, और ये family सीधे Avengers: Doomsday तक कैसे पहुँचती है.',
    },
  },
  musicCredit: '"Golden Hour", original music made for Movie Idiots. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0). Orchestral samples: VSCO 2 Community Edition by Versilian Studios and Simon Dalzell.',
  footageCredit: 'Film clips for commentary: The Fantastic Four: First Steps (2025), Marvel Studios. Stills and posters for commentary: Fantastic Four (2005), Fantastic Four: Rise of the Silver Surfer (2007) and Fantastic Four (2015), 20th Century Fox.',
  clips: lifted({
    // dialogue clips (film audio + subtitle)
    story: cut('ff', 176.3, 182.0, 'Folks, we all know the story. / Four brave astronauts head up into space,'),
    clobber: cut('ff', 317.3, 319.7, "It's clobberin' time!"),
    herald: cut('ff', 1289.4, 1294.4, 'I herald his beginning. / I herald your end.'),
    whatsGalactus: cut('ff', 1357.8, 1361.4, "What's a Galactus? Right? / And how do you consume a whole planet?"),
    child: cut('ff', 2353.9, 2358.1, 'Inside her. / The child.'),
    badPlan: cut('ff', 4708.8, 4714.1, "It's the only plan. / It's a bad plan. Stupid plan. Terrible idea."),
    bugs: cut('ff', 5304.8, 5306.8, 'Clever little bugs.'),
    five: cut('ff', 6148.9, 6151.4, 'the Fantastic Five!'),
    // film b-roll (muted), snapped to shots
    cityNight: cut('ff', 14.42, 18.62), sueReed: cut('ff', 103.42, 105.33), pregnant: cut('ff', 132.2, 137.8), tvShow: cut('ff', 162.2, 167.8),
    labOrigin: cut('ff', 192.17, 195.0), astro: cut('ff', 223.59, 225.37), rocket: cut('ff', 252.2, 256.04), heroFire: cut('ff', 282.21, 285.16),
    moleFight: cut('ff', 314.0, 316.12), fan: cut('ff', 344.96, 348.71), thingCar: cut('ff', 375.0, 376.29), johnnySky: cut('ff', 403.92, 407.0),
    sueMag: cut('ff', 431.13, 436.21), kids: cut('ff', 462.2, 467.8), baxter: cut('ff', 492.38, 497.75), herbie: cut('ff', 522.2, 526.62),
    sueBen: cut('ff', 552.0, 555.46), herbieFire: cut('ff', 674.13, 676.66), reedLab: cut('ff', 734.96, 736.83), reedWorry: cut('ff', 944.75, 949.25),
    yancy: cut('ff', 974.34, 978.33), thingLift: cut('ff', 1002.92, 1005.33), team: cut('ff', 1152.59, 1156.95), nyNight: cut('ff', 1184.42, 1188.5),
    surfer: cut('ff', 1243.21, 1248.12), surfer2: cut('ff', 1274.8, 1277.04), surfer3: cut('ff', 1334.71, 1337.41),
    reedConsole: cut('ff', 1363.26, 1366.0), suits: cut('ff', 1574.84, 1580.08), crowd: cut('ff', 1754.05, 1755.25),
    launch: cut('ff', 1813.17, 1816.08), ship: cut('ff', 1843.05, 1845.7), hyper: cut('ff', 2024.63, 2027.04), surferRed: cut('ff', 2144.38, 2147.04),
    teamSpace: cut('ff', 2172.05, 2175.83), surferLava: cut('ff', 2234.21, 2239.81), galEyes: cut('ff', 2322.2, 2327.25),
    galEyes2: cut('ff', 2353.46, 2358.08), sueHelmet: cut('ff', 2384.26, 2389.7), shipEscape: cut('ff', 2564.3, 2566.12),
    thingSpace: cut('ff', 2655.05, 2656.41), surferChase: cut('ff', 2710.96, 2715.58), birth: cut('ff', 2772.88, 2775.5),
    reedSue: cut('ff', 2862.88, 2865.41), reedBirth: cut('ff', 2982.2, 2985.62), splash: cut('ff', 3044.13, 3045.45),
    tvNews: cut('ff', 3072.3, 3075.83), press: cut('ff', 3104.71, 3106.7), reedPress: cut('ff', 3165.13, 3168.87), board: cut('ff', 3314.26, 3316.66),
    protest: cut('ff', 3461.67, 3465.37), table: cut('ff', 3523.59, 3528.79), reedTalk: cut('ff', 3613.34, 3618.94),
    tvHome: cut('ff', 3734.63, 3739.16), reedFam: cut('ff', 3764.42, 3767.2), reedSue2: cut('ff', 3852.26, 3855.29),
    reedBaby: cut('ff', 4094.71, 4100.31), johnnyFlame: cut('ff', 4121.88, 4126.66), sydney: cut('ff', 4243.34, 4245.0),
    surferWave: cut('ff', 4364.67, 4367.5), surferFace: cut('ff', 4422.2, 4427.8), johnnySurfer: cut('ff', 4482.2, 4487.8),
    moon: cut('ff', 4512.2, 4516.7), nyc: cut('ff', 4814.25, 4818.66), nyc2: cut('ff', 4841.38, 4845.83), moleMan: cut('ff', 4904.8, 4907.66),
    subterranea: cut('ff', 4963.5, 4965.7), galSpace: cut('ff', 5082.2, 5087.45), galNyc: cut('ff', 5142.2, 5147.8),
    galNyc2: cut('ff', 5174.55, 5178.37), galNyc3: cut('ff', 5231.5, 5235.37), portal: cut('ff', 5294.88, 5299.54),
    thingFight: cut('ff', 5352.84, 5358.44), reedStretch: cut('ff', 5444.84, 5447.79), thingFire: cut('ff', 5472.34, 5477.94),
    babyHerbie: cut('ff', 5504.96, 5508.83), galClose: cut('ff', 5534.8, 5538.5), galClose2: cut('ff', 5562.96, 5568.56),
    suePower: cut('ff', 5594.17, 5595.87), galPortal: cut('ff', 5711.21, 5715.5), street: cut('ff', 5803.5, 5805.08),
    reedGrief: cut('ff', 5833.92, 5836.7), sueBaby: cut('ff', 5982.84, 5985.95), parade: cut('ff', 6042.2, 6047.16),
    thingEnd: cut('ff', 6104.8, 6109.41), reedFrankie: cut('ff', 6133.17, 6135.08), doomRoom: cut('ff', 6345.09, 6350.69),
    sueDoom: cut('ff', 6372.2, 6377.8),
  }),
  beats: [
    {clip: 'story'},

    {chapter: 'Cold open', say: "We do know the story. Hollywood told it to us twice. Fox made a Fantastic Four in two thousand five, then started over in two thousand fifteen. This time, Marvel squeezes the origin into a short TV special at the start.", shots: [{broll: 'tvShow'}, {image: 'poster-2005', at: 'Fox'}, {image: 'poster-2015', at: 'started'}, {broll: 'labOrigin', at: 'Marvel'}, {broll: 'rocket', at: 'origin'}, {broll: 'heroFire', at: 'special'}]},

    {clip: 'clobber'},

    {say: "My take: seven and a half out of ten. It's a good outing with a standard story. After two reboots, this cast finally lands.", shots: [{mascot: {pose: 'present', expression: 'happy', bubble: '7.5/10'}}, {broll: 'team', at: 'standard'}, {image: 'keyart-team', at: 'cast'}]},

    {say: "So, third time's the charm? Mostly.", shots: [{image: 'poster-theatrical'}, {mascot: {pose: 'shrug', expression: 'wink', bubble: 'Mostly'}, at: 'Mostly'}]},

    {say: 'This is The Fantastic Four: First Steps.', shots: [{card: 'title'}]},

    {say: "We'll cover Fox's two tries before this one, the man who was in every movie, a Galactus who is not a cloud, why he leaves so fast, and the scene that sends this family to Doomsday.", shots: [{image: 'still-2007-team'}, {image: 'portrait-pascal', at: 'man'}, {broll: 'galNyc', at: 'Galactus'}, {broll: 'galPortal', at: 'leaves'}, {broll: 'sueDoom', at: 'scene'}]},

    {chapter: 'Two tries before', say: "Before Fox, there was a film almost nobody saw. In nineteen ninety four, a low budget Fantastic Four was made mainly to keep the rights. It was never officially released.", shots: [{broll: 'tvShow'}, {card: 'list', title: 'Fantastic Four on film', items: ['1994: never officially released', '2005 and 2007: Fox', '2015: Fox reboot', '2025: Marvel Studios'], at: 'nineteen'}]},

    {say: "Fox's two thousand five film made about three hundred thirty million dollars, with twenty eight percent from critics. The sequel brought the Silver Surfer, and Galactus.", shots: [{image: 'poster-2005'}, {card: 'numbers', items: [{value: '$333.5M', label: '2005, worldwide'}, {value: '28%', label: 'Rotten Tomatoes'}], at: 'three'}, {image: 'poster-2007', at: 'sequel'}]},

    {say: 'As a cloud.', shots: [{image: 'still-galactus-cloud-2007'}]},

    {say: "Years later, director Tim Story was asked if that was the best version of Galactus. His answer was, absolutely not.", shots: [{mascot: {pose: 'facepalm', expression: 'skeptic', bubble: 'A cloud.'}}, {image: 'still-galactus-cloud-2007', at: 'asked'}, {evidence: {kind: 'quote', text: 'Absolutely not.', who: 'Tim Story', role: 'Director, Rise of the Silver Surfer', source: 'ComicBookMovie, 2023'}, at: 'absolutely', over: 'galSpace'}]},

    {say: "Then the two thousand fifteen reboot went worse. Fox ordered reshoots. A day before release, director Josh Trank tweeted that he'd had a fantastic version a year ago, then deleted it. The film made one hundred sixty eight million on a one hundred twenty million budget, with nine percent from critics.", shots: [{image: 'poster-2015'}, {broll: 'reedWorry', at: 'reshoots'}, {evidence: {kind: 'quote', text: 'A year ago I had a fantastic version of this.', who: 'Josh Trank', role: 'Director, Fantastic Four (2015)', source: 'deleted tweet, 2015, via Wikipedia'}, at: 'tweeted', over: 'nyNight'}, {card: 'numbers', items: [{value: '$168M', label: '2015, worldwide'}, {value: '9%', label: 'Rotten Tomatoes'}], at: 'sixty'}]},

    {say: "In March twenty nineteen, Disney bought Fox, and the Fantastic Four came home to Marvel Studios. After two origin stories, Marvel barely tells one.", shots: [{broll: 'baxter'}, {broll: 'kids', at: 'home'}, {broll: 'sueMag', at: 'After'}, {broll: 'fan', at: 'barely'}]},

    {chapter: 'Pedro Pascal, everywhere', say: "Now, the cast. If you felt Pedro Pascal was in every film you watched that year, you weren't wrong. The Ringer counted seven big movies or series for him in about ten months.", shots: [{image: 'portrait-pascal'}, {mascot: {pose: 'point', expression: 'wink', bubble: 'Pascal again?'}, at: 'every'}, {broll: 'reedPress', at: 'Ringer'}, {card: 'list', title: 'Pedro Pascal, Sept 2024 to July 2025', items: ['The Wild Robot', 'Gladiator II', 'The Last of Us, season 2', 'Freaky Tales', 'Materialists', 'Eddington', 'The Fantastic Four: First Steps'], at: 'seven'}]},

    {say: "Here he plays Reed Richards as a worried dad, not a lecture. Vanessa Kirby's Sue runs the room. Joseph Quinn's Johnny is cocky, and Ebon Moss-Bachrach makes Ben Grimm the warmest Thing yet.", shots: [{broll: 'reedBaby'}, {broll: 'sueMag', at: 'Vanessa'}, {broll: 'johnnyFlame', at: 'Joseph'}, {broll: 'thingLift', at: 'Ebon'}, {broll: 'yancy', at: 'warmest'}]},

    {say: "That's the cast landing I mean. For the first time, they feel like a family, not four actors in matching suits.", shots: [{broll: 'table'}, {broll: 'suits', at: 'family'}]},

    {say: "The world helps. It's a retro nineteen sixties New York on another Earth, with a robot called Herbie, built partly as a real puppet. And Sue's pregnancy belly was a prop. Kirby says the costume team filled it with rice packets, and it got so heavy her back hurt.", shots: [{broll: 'cityNight'}, {image: 'keyart-retro', at: 'retro'}, {broll: 'herbie', at: 'Herbie'}, {broll: 'herbieFire', at: 'puppet'}, {broll: 'pregnant', at: 'pregnancy'}, {broll: 'sueBen', at: 'rice'}, {broll: 'reedSue', at: 'heavy'}]},

    {say: 'But a family film still needs a threat. And this time, the threat has a face.', shots: [{broll: 'nyNight'}, {broll: 'surfer', at: 'threat'}]},

    {chapter: 'A Galactus with a face', say: "First comes his herald, the Silver Surfer, played by Julia Garner.", shots: [{broll: 'surfer2'}, {broll: 'surferFace', at: 'Surfer'}]},

    {clip: 'herald'},

    {say: 'And the team asks the question the two thousand seven film never answered.', shots: [{broll: 'reedConsole'}, {broll: 'galNyc3', at: 'two'}]},

    {clip: 'whatsGalactus'},

    {say: "This time, Galactus is Ralph Ineson in a practical armour suit of about three hundred fifty pounds. One critic called him genuinely menacing, especially in his first scene.", shots: [{broll: 'galEyes'}, {broll: 'galEyes2', at: 'practical'}, {image: 'still-galactus', at: 'three'}, {evidence: {kind: 'quote', text: 'a genuinely menacing villain, particularly in his first scene', who: 'David Crow', source: 'Den of Geek, 2025'}, at: 'One', over: 'galEyes2'}]},

    {say: "And he wants one thing from them.", shots: [{broll: 'sueHelmet'}]},

    {clip: 'child'},

    {say: "Sue's unborn son, Franklin. The team escapes, Franklin is born on the way home, and the whole planet wants to know why they didn't just hand him over.", shots: [{broll: 'reedBirth'}, {broll: 'shipEscape', at: 'team'}, {broll: 'birth', at: 'born'}, {broll: 'tvNews', at: 'planet'}, {broll: 'protest', at: 'hand'}]},

    {say: "That's the film's best idea. And the final plan is to use Franklin as bait. The family reacts the way you would.", shots: [{broll: 'reedSue2'}, {broll: 'reedTalk', at: 'final'}, {broll: 'reedFam', at: 'family'}]},

    {clip: 'badPlan'},

    {chapter: 'Over too soon', say: 'Then Galactus finally reaches Earth.', shots: [{broll: 'galSpace'}, {broll: 'galNyc', at: 'Earth'}]},

    {clip: 'bugs'},

    {say: "In the film, his name is first spoken at about twenty one minutes in. He lands in New York at about an hour and twenty five. And about ten minutes later, he's gone through a portal.", shots: [{broll: 'galNyc2'}, {card: 'steps', title: 'Galactus on the clock', items: [{year: '0:21', text: 'His name is spoken'}, {year: '1:25', text: 'He lands in New York'}, {year: '1:35', text: 'Through the portal'}], at: 'first'}, {broll: 'galPortal', at: 'portal'}]},

    {say: "That's my weak spot. Galactus was a big villain, and it ended so quickly. The film spends an hour building the Devourer of Worlds, then rushes the fight.", shots: [{mascot: {pose: 'think', expression: 'skeptic', bubble: 'Weak spot'}}, {broll: 'galClose', at: 'big'}, {broll: 'thingFight', at: 'hour'}, {broll: 'thingFire', at: 'rushes'}]},

    {say: "Some critics felt it too. One student paper put it simply: Galactus was too large of a story. Slashfilm called the ending one of the most baffling final acts in the series. Even Sue's death is undone in a few minutes.", shots: [{broll: 'galClose2'}, {evidence: {kind: 'quote', text: 'Galactus was too large of a story.', who: 'Jane Locke', source: 'The Cornell Daily Sun, 2025'}, at: 'student', over: 'galClose2'}, {evidence: {kind: 'quote', text: 'one of the most baffling final acts of any film in the series', who: 'Jeremy Mathai', source: 'Slashfilm, 2025'}, at: 'Slashfilm', over: 'suePower'}, {broll: 'reedGrief', at: 'death'}, {broll: 'sueBaby', at: 'undone'}]},

    {say: "And the rest is my other problem: it's too generic. Big threat, family in danger, sacrifice, happy parade. The look is new. The story isn't.", shots: [{broll: 'portal'}, {broll: 'babyHerbie', at: 'family'}, {broll: 'street', at: 'sacrifice'}, {broll: 'parade', at: 'parade'}, {image: 'keyart-retro', at: 'look'}, {mascot: {pose: 'shrug', expression: 'skeptic', bubble: 'Generic'}, at: "isn't"}]},

    {clip: 'five'},

    {chapter: 'Did people come?', say: "Critics liked it more than me. Eighty six percent on Rotten Tomatoes, and an A minus CinemaScore.", shots: [{broll: 'parade'}, {card: 'numbers', items: [{value: '86%', label: 'Rotten Tomatoes critics'}, {value: 'A-', label: 'CinemaScore'}], at: 'Eighty'}]},

    {say: "Worldwide it made about five hundred twenty two million dollars. That made it Marvel's highest grossing film of the year. But Disney's own filings put the budget at three hundred seventy one million before tax credits, and the second weekend dropped sixty six percent.", shots: [{broll: 'press'}, {card: 'numbers', items: [{value: '$521.9M', label: 'Worldwide'}, {value: '$371.1M', label: 'Budget, gross (Disney filings)'}], at: 'about'}, {card: 'numbers', items: [{value: '-66%', label: 'Second weekend'}], at: 'second'}]},

    {say: "In India, Sacnilk estimates about thirty eight crore net, across English, Hindi, Tamil and Telugu.", shots: [{image: 'poster-theatrical'}, {card: 'numbers', items: [{value: '₹38.32 cr', label: 'India net, all languages (Sacnilk estimate)'}], at: 'thirty'}]},

    {chapter: 'The Doomsday handoff', say: "Then the mid-credits scene. Four years later, Sue is reading to Franklin and goes to get another book. When she comes back, a man in a green cloak is with him, holding a metal mask.", shots: [{broll: 'doomRoom'}, {broll: 'tvHome', at: 'goes'}, {broll: 'sueDoom', at: 'man'}, {image: 'doom-teaser-poster', at: 'mask'}]},

    {say: "That's Doctor Doom, Robert Downey Junior, uncredited, with his face never shown. Vanessa Kirby says he filmed it during the making of Avengers: Doomsday. Then the end credits say it outright: the Fantastic Four will return.", shots: [{image: 'doom-teaser-poster'}, {broll: 'reedFrankie', at: 'Kirby'}, {broll: 'teamSpace', at: 'making'}, {card: 'doom', lines: ['Avengers: Doomsday', 'Pascal · Kirby', 'Quinn · Moss-Bachrach'], at: 'credits'}]},

    {say: "The Fox films never got their cast right. This one finally did, and Marvel is putting all four straight into Doomsday.", shots: [{image: 'still-2007-team'}, {image: 'keyart-team', at: 'finally'}, {broll: 'thingEnd', at: 'Doomsday'}]},

    {chapter: 'My take', say: "So, seven and a half out of ten. A good outing, a cast that finally lands, and a real Galactus at last.", shots: [{mascot: {pose: 'present', expression: 'happy', bubble: '7.5/10'}}, {card: 'score', score: '7.5', reasons: ['A good outing', 'The cast finally lands', 'A real Galactus, not a cloud'], cons: ['Too generic', 'Galactus ends too quickly'], at: 'seven'}]},

    {say: "My weak spot: the story is too generic, and Galactus was a big villain who ended so quickly.", shots: [{mascot: {pose: 'think', expression: 'skeptic', bubble: 'Weak spot'}}, {broll: 'galPortal', at: 'Galactus'}]},

    {say: "A man in a green cloak just met Franklin. Before he arrives, one more stop on the road: Spider-Man, Brand New Day.", shots: [{broll: 'sueDoom'}, {card: 'next', at: 'one'}]},
    {hold: 22, shots: [{card: 'endscreen'}]},
  ],
};

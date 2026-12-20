// Avengers: Doomsday review (Spoilers). Standalone English long-form, 1920x1080, after the Road to Doomsday series.
// Owner plan and take (20 Dec 2026, owner's words; see projects/series/avengers-doomsday-review/research/facts.md):
// hype -> hard production (Majors/Kang, RDJ brought in fast, rushed Doom setup) -> pros (massive cast, best Doom on
// screen, Secret Wars hype) -> cons (favourites killed: Tobey Maguire's Spider-Man, Deadpool, Wolverine and the X-Men,
// Thor; rushed script; too fast; more homework than Infinity War or Endgame; comic fans miss Doom's origin; weak CGI)
// -> score 7.5. The deaths are the owner's own account of the film.
// The film is in cinemas, so the picture is official trailers and the official clip (6 s or less each), TMDB stills
// and comic covers (public/series/avengers-doomsday-review/images/images.json).
import type {Clip, Episode} from '../types';

const T = 'D:/Movies/MCU/Trailers/Doomsday/';
const SRC: Record<string, {file: string}> = {
  off: {file: T + '20260720 - Avengers： Doomsday ｜ Official Trailer ｜ In Theaters December 18 [irVNGjRFZGk].mp4'},
  fin: {file: T + '20261123 - Avengers： Doomsday ｜ Final Trailer ｜ In Theaters December 18 [Wb8Tq_HD4E8].mp4'},
  spl: {file: T + '20260815 - Avengers： Doomsday ｜ Special Look ｜ In Theaters December 18 [X1aFkAkFASk].mp4'},
  thor: {file: T + '20251230 - Thor Will Return ｜ Avengers： Doomsday in Theaters December 18, 2026 [1clWprLC5Ak].mp4'},
  xmen: {file: T + '20260106 - The X-Men Will Return ｜ Avengers： Doomsday in Theaters December 18, 2026 [kH1XlwHQv9o].mp4'},
  clip: {file: T + '20261208 - Avengers： Doomsday ｜ Official Clip ＂We\'ve Got Trust Issues＂ [qfp8ZMglYvQ].mp4'},
};
const tc = (s: number) => new Date(Math.round(s * 1000)).toISOString().slice(11, 23);
/** Dark shots are lifted. */
const GAMMA: Record<string, number> = {peggySteve: 1.15, doomHall: 1.1, thorBed: 1.3, mansion: 1.2, chess: 1.2, doomMask: 1.2, mural: 1.15, thorSad: 1.2, cityNight: 1.15};
const lifted = (clips: Record<string, Clip>) => Object.fromEntries(Object.entries(clips).map(([id, c]) => [id, GAMMA[id] ? {...c, gamma: GAMMA[id]} : c]));
/** Muted b-roll, or a dialogue clip when `line` is given. Times are seconds in the source. */
const cut = (src: string, from: number, to: number, line?: string): Clip => ({from: tc(from), to: tc(to), source: SRC[src].file, ...(line ? {line} : {broll: true})});

const SOURCES = [
  {url: 'https://www.rottentomatoes.com/m/avengers_doomsday', note: 'Read 20 Dec 2026: Tomatometer 40% (303 reviews), Popcornmeter 83% (10,000+ verified ratings).'},
  {url: 'https://comicbookmovie.com/avengers/avengers-doomsday/avengers-doomsdays-rotten-tomatoes-score-revealed-heres-what-critics-are-saying-about-marvels-latest-a231515', note: 'RT critics: Infinity War 85%, Endgame 94%, Age of Ultron 75%. Slashfilm: "An ugly, uninspired \'Infinity War\' knock-off".'},
  {url: 'https://www.ibtimes.co.uk/avengers-doomsday-mixed-reviews-robert-downey-jr-doctor-doom-1839042', note: 'IndieWire (David Ehrlich): "the worst movie in the MCU by a considerable margin". GamesRadar: Downey\'s Doom is "an all-time comic-book movie performance". BBC (Caryn James): "lazy".'},
  {url: 'https://thewaltdisneycompany.com/news/avengers-doomsday-cast/', note: 'Cast reveal livestream, 26 March 2025: 27 cast member chairs, 5 hours 27 minutes, 275 million digital views.'},
  {url: 'https://www.sacnilk.com/news/avengers-doomsday-becomes-first-hollywood-film-to-cross-rs-100-cr-india-gross-on-day-1-ranks-4th-all-time', note: 'India day 1 (17 Dec): estimated Rs 140 crore gross, the first Hollywood film past Rs 100 crore gross on day 1; beat Spider-Man: Brand New Day and KGF Chapter 2; 4th all-time behind Pushpa 2, RRR and Baahubali 2.'},
  {url: 'https://www.cnbc.com/2026/12/18/avengers-doomsday-reviews-opening-weekend-box-office.html', note: 'Thursday previews $75M, a preview record (Disney).'},
  {url: 'https://www.complex.com/pop-culture/a/bernadette-giacomazzo/jonathan-majors-kang-firing-marvel-kevin-feige', note: 'Jonathan Majors convicted in December 2023 of reckless assault and harassment; Marvel dropped him.'},
  {url: 'https://www.cbc.ca/1.7278090', note: 'SDCC Hall H, 27 July 2024: Robert Downey Jr. revealed as Doctor Doom; the Russos to direct Doomsday and Secret Wars; "New mask, same task."'},
  {url: 'https://au.variety.com/2025/film/news/avengers-delayed-doomsday-secret-wars-december-22910/', note: 'Doomsday moved from 1 May 2026 to 18 Dec 2026.'},
  {url: 'https://en.wikipedia.org/wiki/Doctor_Doom', note: 'First appearance The Fantastic Four #5 (1962); origin in Fantastic Four Annual #2 (1964): Reed at college, a machine to reach his mother\'s soul explodes and scars his face, mask forged with monks in Tibet. Screen Dooms: Julian McMahon (2005, 2007), Toby Kebbell (2015).'},
  {url: 'https://comicbookmovie.com/avengers/avengers-doomsday/avengers-doomsday-ending-explained-doctor-dooms-plan-the-final-incursion-and-what-happens-next-a231542', note: 'Ending: Doom\'s motive is the loss of his wife and son, which he blames on Steve; Doom kills Thor.'},
  {url: 'https://comicbookmovie.com/avengers/avengers-doomsday/who-dies-in-avengers-doomsday-the-movies-most-shocking-deaths-explained-spoilers-a231539', note: 'Deaths explainer (spoilers).'},
  {url: 'https://comicbookmovie.com/avengers/avengers-doomsday/avengers-doomsdays-post-credits-scenes-spoilers-surprise-comic-book-and-secret-wars-connection-explained-a231553', note: 'Post-credits: "Emperor God Doom Will Return In Avengers: Secret Wars", Battleworld, the Red King, Hulks on Devil Dinosaurs, a Red Hulk with Harrison Ford\'s likeness.'},
  {url: 'https://comicbookmovie.com/avengers/avengers-secret-wars/disney-sets-the-record-straight-on-those-avengers-secret-wars-release-date-delay-rumors-a230799', note: 'Secret Wars: 17 December 2027, directed by Joe and Anthony Russo.'},
  {url: 'https://nerdist.com/article/what-to-watch-before-avengers-doomsday-shortest-and-full-lists/', note: 'Full watch list: 14 movies and 2 series. Joe Russo (paraphrased via The Times): Endgame (Encore) and Loki are the only two you really need.'},
  {url: 'https://au.variety.com/2025/film/news/avengers-doomsday-cast-21217', note: 'Cast: Fox X-Men Patrick Stewart, Ian McKellen, James Marsden, and others.'},
  {url: 'https://cinemablend.com/movies/avengers-doomsday-reviews-not-what-fans-hoped-top-critics-legacy-journalism-brutal-channing-tatum', note: 'Houston Chronicle (Cary Darling): "one alternately entertaining and frustrating 150-minute experience". AP (Mark Kennedy): "The world-building and pacing under the direction of Anthony and Joe Russo are incredible."; "horrible, Cajun-accented Gambit". Top critics: 4 positive of 20 (18 Dec). Newsday: "a guaranteed crowd-pleaser even if only mathematically."'},
  {url: 'https://comicbookmovie.com/avengers/avengers-doomsday/avengers-doomsday-metacritic-score-revealed-as-critically-divisive-movie-settles-at-50-on-rotten-tomatoes-a231538', note: 'The Daily Beast (Nick Schager): "serves so many masters, it satisfies none." Mark Cassidy (CBM, X, 15 Dec): "isn\'t on the same level as Infinity War or Endgame" but he "still enjoyed the hell out of it overall."'},
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Doomsday', note: 'Wikipedia (Avengers: Doomsday): Marvel moved away from the Kang storyline; Avengers 5 was retitled Avengers: Doomsday; THR: a "healthy" amount of additional photography, early-to-mid 2026. Cites Variety, 29 Jul 2024: "Behind Robert Downey Jr. and the Russo Brothers\' Mega \'Avengers\' Paydays".'},
  {url: 'https://www.youtube.com/watch?v=UiMg566PREA', note: 'Steve Rogers Will Return teaser (23 Dec 2025); Thor (30 Dec 2025) and X-Men (6 Jan 2026) teasers followed.'},
  {url: 'https://www.youtube.com/watch?v=Wb8Tq_HD4E8', note: 'Final Trailer (Marvel Entertainment): "I don\'t know what half of you do."'},
  {url: 'https://www.youtube.com/watch?v=X1aFkAkFASk', note: 'Special Look (Marvel Entertainment): "Victor was always the smartest guy in every room", "For I am Doom."'},
  {url: 'https://www.youtube.com/watch?v=1clWprLC5Ak', note: 'Thor Will Return teaser: "Defeat one more enemy and return home to her."'},
];

export const episode: Episode = {
  slug: 'avengers-doomsday-review',
  film: 'Avengers: Doomsday',
  year: 2026,
  title: 'Polarising? Doomsday Review (Spoilers!)',
  source: SRC.fin.file,
  next: 'Dune: Part Three, our review',
  screen: 'full',
  sources: SOURCES,
  standalone: {
    kicker: 'Our review (spoilers)',
    tagline: 'See you at the movies',
    nextLabel: 'Coming next',
    line: 'Next from us: our Dune: Part Three review.',
    lineHi: 'अगला video: Dune: Part Three का हमारा review.',
    owner: 'Marvel Studios and The Walt Disney Company',
    notAffiliated: 'Marvel Studios or Disney',
    accent: '#3cff6a',
    glow: '#1d7a3a',
  },
  captionText: {},
  youtube: {
    description: "Critics gave Avengers: Doomsday the lowest Rotten Tomatoes score in the MCU. Fans gave it 83%. Who is right? Our spoiler review: the hype, how hard this film was to make (Jonathan Majors, the move away from Kang, Robert Downey Jr.'s Doctor Doom), what works, what doesn't, what comic fans miss about Doom, and our score.",
    hashtags: ['AvengersDoomsday', 'DoctorDoom', 'MovieReview'],
    tags: ['avengers doomsday review', 'avengers doomsday', 'doomsday review', 'avengers doomsday spoilers', 'doctor doom', 'robert downey jr', 'avengers doomsday rotten tomatoes', 'avengers doomsday ending explained', 'secret wars', 'thor', 'x-men', 'tobey maguire', 'deadpool', 'wolverine', 'mcu', 'marvel', 'movie idiots'],
    hi: {
      title: 'Polarising? Doomsday Review (Spoilers!)',
      description: 'Critics ने Avengers: Doomsday को MCU का सबसे कम Rotten Tomatoes score दिया. Fans ने 83%. सही कौन है? हमारा spoiler review: hype, film बनाना कितना मुश्किल था (Jonathan Majors, Kang से दूरी, Robert Downey Jr. का Doctor Doom), क्या अच्छा है, क्या नहीं, comic fans को Doom में क्या खला, और हमारा score.',
    },
  },
  musicCredit: '"Golden Hour", original music made for Movie Idiots. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0). Orchestral samples: VSCO 2 Community Edition by Versilian Studios and Simon Dalzell.',
  footageCredit: 'Trailer clips for commentary: Avengers: Doomsday Official Trailer, Final Trailer, Special Look, "Thor Will Return", "The X-Men Will Return" and the official clip "We\'ve Got Trust Issues" (Marvel Entertainment on YouTube), Marvel Studios. Stills, posters and comic covers for commentary: Avengers: Doomsday (2026), Avengers: Age of Ultron (2015), Avengers: Infinity War (2018), Avengers: Endgame (2019), Ant-Man and the Wasp: Quantumania (2023), The Fantastic Four: First Steps (2025), Marvel Comics.',
  clips: lifted({
    // dialogue clips (trailer audio + subtitle)
    doom: cut('spl', 95.9, 100.8, 'For I / am / Doom.'),
    victor: cut('spl', 2.0, 5.0, 'Victor was always the smartest guy in every room.'),
    taken: cut('spl', 22.3, 28.0, 'And then, / everything he loved was taken from him.'),
    returnHome: cut('thor', 42.6, 47.1, 'Defeat one more enemy / and return home to her.'),
    halfOfYou: cut('fin', 106.86, 112.3, "I don't know what half of you do. / I don't even know who half of you are."),
    myXmen: cut('fin', 141.3, 143.4, 'To me, my X-Men.'),
    // trailer b-roll (muted)
    peggySteve: cut('fin', 9.4, 14.9), f4Arrive: cut('fin', 40.4, 43.18), doomHall: cut('fin', 83.8, 86.6), cityNight: cut('fin', 90.3, 95.05),
    thorLightning: cut('fin', 95.1, 96.6), tower: cut('fin', 103.5, 105.1), thorTower: cut('fin', 110.2, 113.8), ship: cut('fin', 117.8, 119.7),
    thorFace: cut('fin', 122.9, 124.69), desert: cut('fin', 124.72, 126.2), doomArmy: cut('fin', 136.8, 140.3), gambit: cut('fin', 144.0, 148.6),
    heroes: cut('fin', 155.5, 161.5), thorSteve: cut('fin', 170.0, 175.5),
    doomThrone: cut('spl', 0.3, 6.2), doomMask: cut('spl', 25.8, 29.5), mural: cut('spl', 28.0, 31.0), thorSad: cut('spl', 32.0, 33.5),
    wasteland: cut('spl', 45.3, 49.5), reed: cut('spl', 49.6, 52.4), xavier: cut('spl', 56.7, 59.0), magneto: cut('spl', 59.1, 60.5),
    thorSpl: cut('spl', 61.6, 64.3), cyclopsFire: cut('spl', 65.5, 70.0), reedAngry: cut('spl', 72.0, 73.5), thorScream: cut('spl', 77.5, 80.3),
    thorBolt: cut('spl', 80.4, 82.0), doomSentinels: cut('spl', 95.0, 101.0),
    thorBed: cut('thor', 27.6, 33.6), thorPray: cut('thor', 39.0, 44.0), thorFaceT: cut('thor', 57.0, 60.0),
    mansion: cut('xmen', 10.8, 15.0), chess: cut('xmen', 31.5, 34.5), xavierSmile: cut('xmen', 41.4, 44.2),
    nyc: cut('off', 30.0, 33.5), mbaku: cut('off', 42.0, 44.3), shangChi: cut('off', 60.0, 61.5), tvaBadge: cut('off', 62.0, 63.4),
    wakandaSea: cut('off', 64.6, 67.0), f4Thing: cut('off', 67.2, 71.5), xavierOff: cut('off', 77.8, 80.4), sam: cut('off', 85.7, 88.7),
    thorLightOff: cut('off', 91.2, 95.2),
  }),
  beats: [
    {clip: 'doom'},

    {chapter: 'Cold open', say: "Critics gave Avengers: Doomsday forty percent on Rotten Tomatoes. That's the lowest score in the whole MCU. Fans gave it eighty three. Same movie. So who's right?", shots: [{broll: 'doomThrone'}, {card: 'numbers', items: [{value: '40%', label: 'Critics (Rotten Tomatoes, 20 Dec)'}, {value: '83%', label: 'Audience (Popcornmeter, 20 Dec)'}], at: 'forty'}, {broll: 'heroes', at: 'Same'}, {mascot: {pose: 'think', expression: 'skeptic', bubble: "Who's right?"}, at: 'So'}]},

    {say: "I've seen it. The critics blew the problems out of proportion. But the problems are real. Heavy spoilers ahead.", shots: [{broll: 'doomMask'}, {broll: 'thorLightOff', at: 'critics'}, {broll: 'doomSentinels'}, {mascot: {pose: 'point', expression: 'wink', bubble: 'Spoilers!'}, at: 'Heavy'}]},

    {say: 'This is Avengers: Doomsday.', shots: [{card: 'title'}]},

    {chapter: 'The hype', say: "Remember the hype? In March twenty twenty five, Marvel revealed the cast one chair at a time, in a livestream that ran five and a half hours. Twenty seven chairs. Disney says it pulled two hundred seventy five million views.", shots: [{broll: 'heroes'}, {card: 'numbers', items: [{value: '27', label: 'Cast chairs revealed'}, {value: '5h 27m', label: 'Livestream, March 2025'}], at: 'livestream'}, {broll: 'f4Thing', at: 'Twenty'}, {card: 'numbers', items: [{value: '275M', label: 'Livestream views (Disney)'}], at: 'Disney'}]},

    {say: "Then came the teasers, one a week over the holidays. Steve Rogers will return. Thor will return. The X-Men will return. Every one of them was a promise.", shots: [{broll: 'peggySteve'}, {broll: 'thorPray', at: 'Thor'}, {broll: 'mansion', at: 'X-Men'}, {broll: 'xavierSmile', at: 'promise'}]},

    {say: "And the money came. In India, Sacnilk estimates a hundred and forty crore gross on day one, the first Hollywood film past a hundred crore on its first day. That beat KGF Chapter Two and Spider-Man: Brand New Day. Only Pushpa Two, RRR and Baahubali Two opened bigger here. In America, the Thursday previews made a record seventy five million dollars, and by the end of Friday The Numbers had it at about one hundred eighty million.", shots: [{broll: 'nyc'}, {card: 'numbers', items: [{value: '₹140 cr', label: 'India day 1 gross, estimate (Sacnilk)'}, {value: '$75M', label: 'US Thursday previews, a record'}, {value: '~$180M', label: 'US opening day (The Numbers)'}], at: 'India'}, {broll: 'chess'}, {broll: 'xavierOff'}, {broll: 'xavierSmile'}, {broll: 'thorSpl'}, {broll: 'ship'}, {broll: 'thorFace'}, {broll: 'shangChi'}, {broll: 'thorLightning'}, {broll: 'thorBolt'}, {broll: 'mbaku', at: 'Pushpa'}, {broll: 'desert'}, {broll: 'reedAngry'}, {broll: 'magneto'}, {broll: 'cityNight'}, {broll: 'mansion'}, {broll: 'doomArmy'}, {broll: 'thorFaceT'}, {broll: 'tower', at: 'Friday'}, {broll: 'thorBed'}, {broll: 'thorSteve'}]},

    {say: "The critics came with knives. IndieWire's David Ehrlich called it the worst movie in the MCU by a considerable margin. Slashfilm called it an Infinity War knock-off.", shots: [{broll: 'doomHall'}, {evidence: {kind: 'quote', text: 'the worst movie in the MCU by a considerable margin', who: 'David Ehrlich', role: 'IndieWire', source: 'December 2026'}, at: 'IndieWire', over: 'doomHall'}, {image: 'poster-infinity-war', at: 'Slashfilm'}]},

    {say: "The top critics were even harsher. By CinemaBlend's count, only four of the first twenty liked it. The BBC called it lazy. For comparison, critics gave Infinity War eighty five percent, and Endgame ninety four.", shots: [{broll: 'thorSad'}, {broll: 'f4Arrive'}, {broll: 'reed'}, {card: 'numbers', items: [{value: '4 of 20', label: 'Top critics positive (CinemaBlend, 18 Dec)'}], at: 'four'}, {broll: 'thorSpl', at: 'BBC'}, {card: 'numbers', items: [{value: '85%', label: 'Infinity War'}, {value: '94%', label: 'Endgame'}, {value: '40%', label: 'Doomsday'}], at: 'comparison'}]},

    {chapter: 'A hard film to make', say: "To be fair, this movie had a rough life. The next Avengers film was supposed to be The Kang Dynasty, with Jonathan Majors as Kang. In December twenty twenty three, Majors was convicted of reckless assault and harassment, and Marvel dropped him. Marvel moved away from Kang, and Avengers Five became Avengers: Doomsday.", shots: [{image: 'art-quantumania-keyart'}, {broll: 'thorScream'}, {broll: 'wakandaSea'}, {broll: 'thorBed'}, {card: 'steps', title: 'From Kang to Doom', items: [{year: 'Dec 2023', text: 'Majors convicted, Marvel drops him'}, {year: 'Jul 2024', text: 'Downey revealed as Doctor Doom'}, {year: 'May 2025', text: 'Release moved to December 2026'}], at: 'December'}]},

    {say: "Kang already had a problem. Marvel's boss, Kevin Feige, later admitted that Quantumania was not received the way they would have liked.", shots: [{image: 'art-quantumania-keyart'}, {evidence: {kind: 'quote', text: "'Quantumania' was not received the way we would have liked.", who: 'Kevin Feige', role: 'President, Marvel Studios', source: 'via Complex'}, at: 'Feige', over: 'wasteland'}]},

    {say: "Marvel needed a new villain, and fast. At Comic-Con in July twenty twenty four, the Russo brothers, who made Infinity War and Endgame, came back, and Robert Downey Junior took off a mask. The man who played Tony Stark was now Doctor Doom. Variety called the deals for Downey and the Russos mega paydays.", shots: [{broll: 'mural'}, {image: 'poster-endgame', at: 'Comic-Con'}, {evidence: {kind: 'quote', text: 'New mask, same task.', who: 'Robert Downey Jr.', role: 'San Diego Comic-Con', source: 'July 2024'}, at: 'Downey', over: 'doomMask'}, {image: 'doom-teaser-poster', at: 'Doctor'}, {broll: 'thorLightning', at: 'Variety'}, {broll: 'thorSpl'}, {broll: 'xavierOff'}]},

    {say: "And you can feel the rush. Before this film, Doom got one tease, at the end of Fantastic Four: First Steps. Now he's the main villain of a two and a half hour Avengers movie. That's not a setup. That's a cameo and a promotion. Even the date moved, from May to December twenty twenty six, and Secret Wars moved with it. And The Hollywood Reporter said there would be a healthy amount of extra filming, which ran into twenty twenty six.", shots: [{image: 'keyart-f4'}, {broll: 'cyclopsFire'}, {broll: 'doomSentinels', at: 'main'}, {mascot: {pose: 'facepalm', expression: 'skeptic', bubble: 'Promoted!'}, at: "That's"}, {broll: 'cityNight', at: 'Even'}, {broll: 'thorPray'}, {broll: 'ship', at: 'Hollywood'}, {broll: 'thorBed'}, {broll: 'doomThrone'}, {broll: 'thorSteve'}]},

    {chapter: 'What works', say: "Now the good stuff. First, the cast. The Fantastic Four, the Fox X-Men, the Thunderbolts, Thor, Steve Rogers, Wakanda and Shang-Chi, in one film. Even the characters can't keep up.", shots: [{broll: 'f4Arrive'}, {broll: 'doomSentinels'}, {broll: 'xavierOff', at: 'Fox'}, {broll: 'sam', at: 'Thunderbolts'}, {broll: 'thorTower', at: 'Thor'}, {broll: 'peggySteve', at: 'Steve'}, {broll: 'wakandaSea', at: 'Wakanda'}, {broll: 'shangChi', at: 'Shang-Chi'}, {broll: 'mbaku'}, {broll: 'gambit', at: 'Even'}]},

    {clip: 'halfOfYou'},

    {say: "And the old Fox X-Men are back: Patrick Stewart's Professor X, Ian McKellen's Magneto, James Marsden's Cyclops. If you grew up on those films, that's a big moment.", shots: [{broll: 'chess'}, {broll: 'xavier', at: 'Patrick'}, {broll: 'magneto', at: 'Ian'}, {broll: 'wakandaSea'}, {broll: 'cyclopsFire', at: 'James'}, {mascot: {pose: 'present', expression: 'happy', bubble: 'Childhood!'}, at: 'If'}]},

    {say: "Second, Doom. GamesRadar called Downey's turn an all-time comic-book movie performance. After Julian McMahon and Toby Kebbell, this is the best Doom we've had on screen.", shots: [{broll: 'doomThrone'}, {evidence: {kind: 'quote', text: 'an all-time comic-book movie performance', who: 'GamesRadar', role: 'Review', source: 'December 2026'}, at: 'GamesRadar', over: 'doomMask'}, {image: 'still-doom-throne', at: 'After'}]},

    {clip: 'victor'},

    {say: "Third, what comes next. The post-credits scene promises that Emperor God Doom will return, and Battleworld is already waiting, with the Red King, Hulks riding Devil Dinosaurs, and a Red Hulk with Harrison Ford's face. Secret Wars arrives in December twenty twenty seven, from the same directors. I'm excited.", shots: [{broll: 'desert'}, {broll: 'xavier'}, {broll: 'f4Thing'}, {image: 'still-doom-army', at: 'Emperor'}, {broll: 'cityNight'}, {broll: 'doomSentinels'}, {card: 'numbers', items: [{value: '17 Dec 2027', label: 'Avengers: Secret Wars'}], at: 'Secret'}, {mascot: {pose: 'thumbsUp', expression: 'happy', bubble: 'Secret Wars!'}, at: "I'm"}]},

    {chapter: "What doesn't", say: "Now the bad. This film kills our favourites. We lose Tobey Maguire's Spider-Man. We lose Deadpool and Wolverine, and the X-Men go with them.", shots: [{broll: 'wasteland'}, {image: 'still-three-spideys', at: 'Tobey'}, {image: 'poster-deadpool-wolverine', at: 'Deadpool'}, {broll: 'cyclopsFire', at: 'X-Men'}]},

    {clip: 'myXmen'},

    {say: "And Thor. He's been with us since twenty eleven. At the end of Love and Thunder, he adopted a little girl, Love. In his teaser, he asked his father for one more fight.", shots: [{broll: 'thorFaceT'}, {broll: 'mansion'}, {image: 'poster-love-and-thunder', at: 'Love'}, {broll: 'thorBed', at: 'girl'}, {broll: 'thorPray', at: 'teaser'}]},

    {clip: 'returnHome'},

    {say: "He doesn't go home. Doom kills him. That one hurt.", shots: [{broll: 'thorScream'}, {broll: 'doomThrone', at: 'Doom'}, {mascot: {pose: 'facepalm', expression: 'sad', bubble: 'RIP Thor'}, at: 'hurt'}]},

    {say: "The script feels rushed. Twenty seven main players in two and a half hours, so big moments end before they land. The film never slows down long enough for you to feel anything. The Houston Chronicle called it an alternately entertaining and frustrating experience.", shots: [{broll: 'heroes'}, {broll: 'thorTower', at: 'Twenty'}, {broll: 'doomArmy'}, {broll: 'thorFace', at: 'film'}, {broll: 'wasteland'}, {broll: 'thorLightOff'}, {evidence: {kind: 'quote', text: 'one alternately entertaining and frustrating 150-minute experience', who: 'Cary Darling', role: 'Houston Chronicle', source: 'December 2026'}, at: 'Houston', over: 'thorFace'}]},

    {say: "Then there's the homework. Nerdist's full watch list is fourteen movies and two shows. You need Loki for the multiverse, Deadpool and Wolverine for the Fox heroes, First Steps for Doom, and Thunderbolts for the New Avengers. Joe Russo reportedly said you only really need two, Loki and Endgame. Sorry, Joe. That's more homework than Infinity War or Endgame ever asked for.", shots: [{broll: 'tvaBadge'}, {broll: 'thorTower'}, {broll: 'thorFaceT'}, {card: 'numbers', items: [{value: '14 + 2', label: 'Films + series to watch first (Nerdist)'}], at: 'fourteen'}, {broll: 'tvaBadge', at: 'Loki'}, {broll: 'gambit', at: 'Deadpool'}, {image: 'keyart-f4', at: 'First'}, {broll: 'sam', at: 'Thunderbolts'}, {mascot: {pose: 'shrug', expression: 'skeptic', bubble: 'Only two?'}, at: 'Joe'}, {image: 'poster-endgame', at: "That's"}]},

    {say: "Comic fans have their own complaint. Doom first appeared in Fantastic Four number five, in nineteen sixty two, and two years later Marvel gave him an origin. And it's a really good one. Victor meets Reed at college. He builds a machine to reach his mother's soul in hell. It explodes and scars his face, and monks forge his mask.", shots: [{image: 'comic-ff-5'}, {broll: 'chess'}, {broll: 'xavier'}, {broll: 'xavierSmile'}, {broll: 'mbaku'}, {broll: 'reed', at: 'Reed'}, {broll: 'mural', at: 'machine'}, {broll: 'doomMask', at: 'explodes'}, {broll: 'sam'}]},

    {clip: 'taken'},

    {say: "The film skips almost all of it. Here, Doom lost a wife and a son, and he blames Steve. It works for the plot. But it isn't Doom's story.", shots: [{broll: 'reedAngry'}, {broll: 'mural'}, {broll: 'f4Arrive'}, {broll: 'reed'}, {broll: 'peggySteve', at: 'blames'}, {mascot: {pose: 'shrug', expression: 'skeptic', bubble: 'Where is Latveria?'}, at: 'But'}]},

    {say: "And the effects. For a film this big, a lot of it looks like it was finished in a hurry.", shots: [{broll: 'doomArmy'}, {broll: 'ship', at: 'looks'}, {broll: 'thorSteve'}]},

    {chapter: 'Why the split?', say: "So why do critics and fans see such different films? The Daily Beast's Nick Schager put the critics' case in one line.", shots: [{broll: 'doomHall'}, {broll: 'thorScream'}, {evidence: {kind: 'quote', text: 'serves so many masters, it satisfies none', who: 'Nick Schager', role: 'The Daily Beast', source: 'December 2026'}, at: 'Daily', over: 'doomHall'}]},

    {say: "But critics don't even agree with each other. The Associated Press's Mark Kennedy called the world-building and pacing incredible. The same pacing that felt too fast to me. In the same review, he called Channing Tatum's Cajun-accented Gambit horrible.", shots: [{broll: 'heroes'}, {evidence: {kind: 'quote', text: 'The world-building and pacing under the direction of Anthony and Joe Russo are incredible.', who: 'Mark Kennedy', role: 'Associated Press', source: 'December 2026'}, at: 'Associated', over: 'heroes'}, {mascot: {pose: 'shrug', expression: 'skeptic', bubble: 'Too fast?'}, at: 'same'}, {broll: 'gambit', at: 'Channing'}]},

    {say: "Newsday called it a guaranteed crowd-pleaser, even if only mathematically. And ComicBookMovie's Mark Cassidy said it isn't on the same level as Infinity War or Endgame, but he still enjoyed the hell out of it. That's the fan reaction in one sentence.", shots: [{evidence: {kind: 'quote', text: 'a guaranteed crowd-pleaser even if only mathematically', who: 'Newsday', role: 'Review', source: 'December 2026'}, over: 'f4Thing'}, {evidence: {kind: 'quote', text: 'still enjoyed the hell out of it overall', who: 'Mark Cassidy', role: 'ComicBookMovie', source: 'on X, 15 Dec 2026'}, at: 'Cassidy', over: 'thorLightOff'}]},

    {say: "And fans didn't wait for reviews. Before release, a Morgan Stanley analyst wrote that pent-up fan demand would likely override softer reviews. The record previews proved that right.", shots: [{broll: 'nyc'}, {evidence: {kind: 'quote', text: 'Pent-up fan demand likely overrides softer critic reviews', who: 'Sean Diffley', role: 'Morgan Stanley', source: 'via CNBC, 16 Dec 2026'}, at: 'Morgan', over: 'nyc'}, {broll: 'tower', at: 'record'}, {broll: 'thorLightning'}]},

    {chapter: 'My take', say: "So, my score: seven and a half out of ten. The critics over-exaggerated the problems. The visuals are decent, but they show a rushed production, and too much CGI instead of practical sets. It's better than Age of Ultron, at least, and critics gave that one seventy five percent.", shots: [{mascot: {pose: 'present', expression: 'happy', bubble: '7.5/10'}}, {card: 'score', score: '7.5', reasons: ['The biggest cast Marvel has ever had', 'The best Doom on screen', 'Sets up Secret Wars'], cons: ['Our favourites die', 'Rushed script, too much homework', 'CGI over practical sets'], at: 'seven'}, {image: 'poster-age-of-ultron', at: 'Ultron'}]},

    {say: "Secret Wars is a year away. I'm looking forward to it, and I hope the makers stay focused and do better.", shots: [{broll: 'thorSteve'}, {image: 'still-doom-army', at: 'focused'}]},

    {say: "Critics or fans, who's right? Tell us in the comments, fellow idiots. Next, our Dune: Part Three review.", shots: [{broll: 'doomMask'}, {mascot: {pose: 'wave', expression: 'happy', bubble: 'Critics or fans?'}, at: 'Tell'}, {card: 'next', at: 'Next'}]},
    {hold: 22, shots: [{card: 'endscreen'}]},
  ],
};

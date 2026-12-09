// Road to Doomsday finale: Avengers: Doomsday, before you watch. English long-form, 1920x1080.
// Script: written in-session 9 Dec 2026 from projects/series/avengers-doomsday-before-you-watch/research/facts.md and the
// official trailers' subtitles (subs/*.srt). The film is not out yet, so the picture is official trailers and teasers
// (D:/Movies/MCU/Trailers/Doomsday, sources.json), 6 s or less each, plus TMDB stills.
// Owner (9 Dec 2026): "lets auto pilot this and do however you would like to". The predictions are written as the
// channel's own guesses and are labelled as guesses on screen and in the narration.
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
const GAMMA: Record<string, number> = {peggySteve: 1.15, peggy: 1.15, doomHall: 1.1, thorBed: 1.3, mansion: 1.2, chess: 1.2, doomMask: 1.2, mural: 1.15, thorSad: 1.2, cityNight: 1.15};
const lifted = (clips: Record<string, Clip>) => Object.fromEntries(Object.entries(clips).map(([id, c]) => [id, GAMMA[id] ? {...c, gamma: GAMMA[id]} : c]));
/** Muted b-roll, or a dialogue clip when `line` is given. Times are seconds in the source. */
const cut = (src: string, from: number, to: number, line?: string): Clip => ({from: tc(from), to: tc(to), source: SRC[src].file, ...(line ? {line} : {broll: true})});

const SOURCES = [
  {url: 'https://www.theweek.in/news/entertainment/2026/12/07/avengers-doomsday-advance-ticket-sales-record.amp.html', note: 'India release on 17 December; India advance bookings of ₹124.82 crore (live Sacnilk figures, 7 December).'},
  {url: 'https://comicbookmovie.com/avengers/avengers-doomsday/avengers-doomsday-bbfc-rating-and-runtime-revealed-as-first-footage-preview-details-surface-a231306', note: 'BBFC: 151 minutes (2 hours 31 minutes), rated 12A in the UK.'},
  {url: 'https://au.variety.com/2025/film/news/avengers-doomsday-cast-21217', note: 'Robert Downey Jr. returns "as the villain Doctor Doom instead of Iron Man"; cast list: the Fantastic Four, Fox X-Men (Stewart, McKellen, Grammer, Cumming, Marsden, Romijn), Channing Tatum\'s Gambit, the Thunderbolts, Sam Wilson, Bucky, Ant-Man, Loki, Shuri, M\'Baku, Shang-Chi, Namor.'},
  {url: 'https://comicbookmovie.com/avengers/avengers-doomsday/avengers-doomsday---beloved-heroes-face-an-existential-threat-in-new-official-synopsis-a228889', note: 'Official synopsis: "Universes collide and the Multiverse Saga begins its final chapter in Marvel Studios\' Avengers: Doomsday."'},
  {url: 'https://comicbookmovie.com/avengers/avengers-doomsday/avengers-doomsday-final-trailer-breakdown-7-biggest-reveals-and-possible-story-spoilers-a231152', note: 'Final trailer: Doom raises Sentinels; Steve Rogers\' family life; the Fantastic Four know who Steve is.'},
  {url: 'https://www.sacnilk.com/news/avengers-doomsday-crosses-one-million-advance-ticket-sales-across-bookmyshow-and-district-with-over-two-weeks-to-go', note: 'India, 2 December: opening-day advance including block seats ₹31.64 crore; overall advance ₹79.44 crore.'},
  {url: 'https://comicbookmovie.com/avengers/avengers-doomsday/avengers-doomsday-early-tracking-points-to-gargantuan-410-million-opening-weekend-a230990', note: 'Box Office Theory (a fan-run tracker): $410 million US opening weekend.'},
  {url: 'https://www.the-numbers.com/movie/spider-man-brand-new-day-(2026)', note: 'Spider-Man: Brand New Day domestic opening $360,091,572, the current record.'},
  {url: 'https://www.looper.com/2165064/avengers-doomsday-fan-theories-make-sense/', note: 'Fan theory: Doom is a Tony Stark variant (theory only).'},
  {url: 'https://www.sacnilk.com/news/Russo_Brothers_Reveal_Estimated_Runtime_of_Avengers_Doomsday_And_Avengers_Secret_Wars', note: 'Avengers: Secret Wars planned for May 2027 (as of March 2025).'},
  {url: 'https://www.youtube.com/watch?v=Wb8Tq_HD4E8', note: 'Final Trailer (Marvel Entertainment, 23 November 2026): "Are you Steve Rogers?", "Dad, were you a superhero?", "There were six of us. We were called the Avengers.", "I don\'t know what half of you do.", "To me, my X-Men."'},
  {url: 'https://www.youtube.com/watch?v=X1aFkAkFASk', note: 'Special Look (Marvel Entertainment, 15 August 2026): "Victor was always the smartest guy in every room", "everything he loved was taken from him", "stolen lives. But now you must give them back", "For I am Doom."'},
  {url: 'https://www.youtube.com/watch?v=1clWprLC5Ak', note: 'Thor Will Return teaser (30 December 2025): Thor prays to "defeat one more enemy and return home to her".'},
  {url: 'https://www.youtube.com/watch?v=irVNGjRFZGk', note: 'Official Trailer (20 July 2026).'},
  {url: 'https://www.youtube.com/watch?v=kH1XlwHQv9o', note: 'The X-Men Will Return teaser (6 January 2026).'},
  {url: 'https://www.youtube.com/watch?v=qfp8ZMglYvQ', note: 'Official clip "We\'ve Got Trust Issues" (8 December 2026).'},
];

export const episode: Episode = {
  slug: 'avengers-doomsday-before-you-watch',
  film: 'Avengers: Doomsday',
  year: 2026,
  title: 'Avengers: Doomsday: Watch This Before You Go | Road to Doomsday',
  source: SRC.fin.file,
  next: 'Avengers: Doomsday, 17 Dec',
  screen: 'full',
  sources: SOURCES,
  captionText: {},
  youtube: {
    description: "The last stop on the Road to Doomsday. Everything to remember before Avengers: Doomsday: Robert Downey Jr.'s Doctor Doom, Steve Rogers' stolen life, Thor's promise to his daughter, the X-Men and the Fantastic Four, the runtime and the advance bookings, the films to rewatch, and our spoiler-free guesses about how it ends.",
    hashtags: ['AvengersDoomsday', 'DoctorDoom', 'RoadToDoomsday'],
    tags: ['avengers doomsday', 'doctor doom', 'robert downey jr', 'avengers doomsday trailer', 'avengers doomsday before you watch', 'steve rogers', 'chris evans', 'thor', 'chris hemsworth', 'x-men', 'fantastic four', 'pedro pascal', 'secret wars', 'avengers doomsday predictions', 'avengers doomsday advance booking', 'road to doomsday', 'mcu', 'marvel', 'movie idiots'],
    hi: {
      title: 'Avengers: Doomsday: जाने से पहले ये देख लो | Road to Doomsday',
      description: 'Road to Doomsday का आखिरी stop. Avengers: Doomsday से पहले याद रखने वाली हर बात: Robert Downey Jr. का Doctor Doom, Steve Rogers की चुराई हुई ज़िंदगी, Thor का अपनी बेटी से वादा, X-Men और Fantastic Four, runtime और advance booking, दोबारा देखने वाली films, और ending पर हमारे spoiler-free अंदाज़े.',
    },
  },
  musicCredit: '"Golden Hour", original music made for Movie Idiots. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0). Orchestral samples: VSCO 2 Community Edition by Versilian Studios and Simon Dalzell.',
  footageCredit: 'Trailer clips for commentary: Avengers: Doomsday Official Trailer, Final Trailer, Special Look, "Thor Will Return", "The X-Men Will Return" and the official clip "We\'ve Got Trust Issues" (Marvel Entertainment on YouTube), Marvel Studios. Stills and posters for commentary: Avengers: Doomsday (2026), Avengers: Endgame (2019), Thor: Love and Thunder (2022), The Fantastic Four: First Steps (2025), Spider-Man: Brand New Day (2026).',
  clips: lifted({
    // dialogue clips (trailer audio + subtitle)
    doom: cut('spl', 95.9, 100.8, 'For I / am / Doom.'),
    victor: cut('spl', 2.0, 5.0, 'Victor was always the smartest guy in every room.'),
    taken: cut('spl', 22.3, 28.0, 'And then, / everything he loved was taken from him.'),
    answerMe: cut('spl', 70.3, 73.3, 'Answer me, Victor! / Did you do this?'),
    giveBack: cut('spl', 62.8, 68.1, 'stolen lives. / But now you must give them back.'),
    steveQ: cut('fin', 43.4, 45.3, 'Are you Steve Rogers?'),
    dad: cut('fin', 70.6, 73.3, 'Dad, / were you a superhero?'),
    six: cut('fin', 76.5, 80.1, 'There were six of us. / We were called the Avengers.'),
    returnHome: cut('thor', 42.6, 47.1, 'Defeat one more enemy / and return home to her.'),
    halfOfYou: cut('fin', 106.86, 112.3, "I don't know what half of you do. / I don't even know who half of you are."),
    myXmen: cut('fin', 141.3, 143.4, 'To me, my X-Men.'),
    trust: cut('clip', 2.5, 4.0, 'We got trust issues.'),
    // trailer b-roll (muted)
    farm: cut('fin', 0.3, 3.6), peggySteve: cut('fin', 9.4, 14.9), baby: cut('fin', 15.0, 16.9), shield: cut('fin', 17.0, 18.7),
    peggy: cut('fin', 21.0, 26.2), truck: cut('fin', 31.9, 33.2), f4Arrive: cut('fin', 40.4, 43.18), stevePeggy2: cut('fin', 45.4, 47.0),
    bucky: cut('fin', 55.2, 56.6), truckFarm: cut('fin', 58.4, 61.1), peggyTruck: cut('fin', 61.2, 62.6), f4Farm: cut('fin', 64.1, 67.0),
    doomHall: cut('fin', 83.8, 86.6), cityNight: cut('fin', 90.3, 95.05), thorLightning: cut('fin', 95.1, 96.6), tower: cut('fin', 103.5, 105.1),
    thorTower: cut('fin', 110.2, 113.8), ship: cut('fin', 117.8, 119.7), thorFace: cut('fin', 122.9, 124.69), desert: cut('fin', 124.72, 126.2),
    doomArmy: cut('fin', 136.8, 140.3), gambit: cut('fin', 144.0, 148.6), heroes: cut('fin', 155.5, 161.5), thorSteve: cut('fin', 170.0, 175.5),
    doomThrone: cut('spl', 0.3, 6.2), gambitSpl: cut('spl', 20.0, 21.5), steveSpl: cut('spl', 22.0, 23.5), doomMask: cut('spl', 25.8, 29.5),
    mural: cut('spl', 28.0, 31.0), team: cut('spl', 28.6, 32.6), thorSad: cut('spl', 32.0, 33.5), wasteland: cut('spl', 45.3, 49.5),
    reed: cut('spl', 49.6, 52.4), xavier: cut('spl', 56.7, 59.0), magneto: cut('spl', 59.1, 60.5), steveBaby: cut('spl', 60.6, 61.5),
    thorSpl: cut('spl', 61.6, 64.3), loki: cut('spl', 64.4, 65.4), cyclopsFire: cut('spl', 65.5, 70.0), reedAngry: cut('spl', 72.0, 73.5),
    thorScream: cut('spl', 77.5, 80.3), thorBolt: cut('spl', 80.4, 82.0), doomSentinels: cut('spl', 95.0, 101.0),
    forest: cut('thor', 2.0, 8.0), thorBed: cut('thor', 27.6, 33.6), thorPray: cut('thor', 39.0, 44.0), thorFaceT: cut('thor', 57.0, 60.0),
    mansion: cut('xmen', 10.8, 15.0), chess: cut('xmen', 31.5, 34.5), xavierHands: cut('xmen', 35.0, 38.5), xavierSmile: cut('xmen', 41.4, 44.2),
    nyc: cut('off', 30.0, 33.5), thorOff: cut('off', 40.0, 41.5), mbaku: cut('off', 42.0, 44.3), shangChi: cut('off', 60.0, 61.5),
    tvaBadge: cut('off', 62.0, 63.4), wakandaSea: cut('off', 64.6, 67.0), f4Thing: cut('off', 67.2, 71.5), xavierOff: cut('off', 77.8, 80.4),
    sam: cut('off', 85.7, 88.7), thorLightOff: cut('off', 91.2, 95.2),
  }),
  beats: [
    {clip: 'doom'},

    {chapter: 'Cold open', say: "Robert Downey Junior played Tony Stark for eleven years. Now he's back as the villain. Avengers: Doomsday opens in India on the seventeenth of December, and Marvel calls it the start of the Multiverse Saga's final chapter.", shots: [{broll: 'doomThrone'}, {image: 'poster-endgame', at: 'Tony'}, {image: 'still-doom-throne', at: 'villain'}, {broll: 'doomHall', at: 'India'}, {broll: 'heroes', at: 'Marvel'}]},

    {say: "This is the last stop on our Road to Doomsday. Here is everything to remember before you go, and our guesses about how it ends.", shots: [{image: 'doom-teaser-poster'}, {broll: 'wasteland', at: 'everything'}, {mascot: {pose: 'point', expression: 'wink', bubble: 'No spoilers'}, at: 'guesses'}]},

    {say: 'This is Avengers: Doomsday.', shots: [{card: 'title'}]},

    {chapter: 'The basics', say: "It's two hours and thirty one minutes, going by the British ratings board. It's rated twelve A in the UK. And the trailers push Disney's own premium screens, called Infinity Vision.", shots: [{broll: 'nyc'}, {card: 'numbers', items: [{value: '2h 31m', label: 'Runtime (BBFC)'}, {value: '12A', label: 'UK rating'}, {value: '17 Dec', label: 'India release'}], at: 'two'}, {broll: 'tower', at: 'push'}, {broll: 'ship', at: 'screens'}, {broll: 'thorLightning', at: 'Vision'}]},

    {say: "The cast is huge: the Fantastic Four, the old Fox X-Men, the Thunderbolts, Wakanda, Shang-Chi, Loki, and Downey as Doctor Doom. Some of them already have trust issues.", shots: [{broll: 'f4Thing'}, {broll: 'xavierOff', at: 'Fox'}, {broll: 'heroes', at: 'Thunderbolts'}, {broll: 'wakandaSea', at: 'Wakanda'}, {broll: 'shangChi', at: 'Shang-Chi'}, {broll: 'tvaBadge', at: 'Loki'}, {broll: 'doomMask', at: 'Downey'}, {broll: 'gambitSpl', at: 'trust'}]},

    {clip: 'trust'},

    {chapter: 'Who is Doom?', say: "So who is he? The trailers answer through the people who knew him.", shots: [{broll: 'reed'}, {broll: 'f4Farm', at: 'people'}]},

    {clip: 'victor'},

    {clip: 'taken'},

    {say: "Victor von Doom. A genius who lost everything. And the last time we saw him, at the end of Fantastic Four: First Steps, he was with Reed and Sue's baby son, Franklin.", shots: [{broll: 'doomMask'}, {broll: 'mural', at: 'genius'}, {image: 'keyart-f4', at: 'last'}, {image: 'doom-teaser-poster', at: 'baby'}]},

    {clip: 'answerMe'},

    {say: "There's a fan theory that Doom is a Tony Stark variant from another universe. The trailers keep calling him Victor. Our guess: he is Victor, and the Tony face is a question Marvel is saving for Secret Wars.", shots: [{image: 'still-doom-army'}, {broll: 'reedAngry', at: 'Victor'}, {mascot: {pose: 'think', expression: 'skeptic', bubble: 'Our guess'}, at: 'Our'}, {broll: 'doomSentinels', at: 'Tony'}]},

    {chapter: 'Steve Rogers came back', say: "Remember the end of Endgame? Steve went back in time to live his life with Peggy. The final trailer shows that life: a farmhouse, a family, and a son who knows nothing.", shots: [{image: 'poster-endgame'}, {broll: 'peggySteve', at: 'Steve'}, {broll: 'farm', at: 'farmhouse'}, {broll: 'baby', at: 'family'}, {broll: 'truckFarm', at: 'son'}]},

    {clip: 'dad'},

    {clip: 'six'},

    {say: "Then the Fantastic Four turn up at his door.", shots: [{broll: 'f4Arrive'}]},

    {clip: 'steveQ'},

    {say: "And someone in the trailer has a message for everyone who got a happy ending.", shots: [{broll: 'stevePeggy2'}, {broll: 'doomHall', at: 'message'}]},

    {clip: 'giveBack'},

    {say: "Our guess: Steve's life with Peggy is one of those stolen lives. And he has to give it back.", shots: [{mascot: {pose: 'think', expression: 'sad', bubble: 'Our guess'}}, {broll: 'peggy', at: 'Peggy'}, {broll: 'shield', at: 'give'}]},

    {chapter: 'Thor wants to go home', say: "Thor's story starts in a quiet place too. At the end of Love and Thunder, he adopted a little girl, Love. In his teaser, he prays to his father.", shots: [{broll: 'forest'}, {image: 'poster-love-and-thunder', at: 'Love'}, {broll: 'thorBed', at: 'girl'}, {broll: 'thorPray', at: 'prays'}]},

    {clip: 'returnHome'},

    {say: "One more enemy, then home. In a Marvel movie, that is a dangerous thing to say out loud. Our guess: Thor doesn't make it home.", shots: [{broll: 'thorFaceT'}, {broll: 'thorSad', at: 'movie'}, {broll: 'thorScream', at: 'dangerous'}, {mascot: {pose: 'facepalm', expression: 'sad', bubble: 'Oh no, Thor'}, at: 'Our'}, {broll: 'thorBolt', at: "doesn't"}]},

    {chapter: 'Everyone else', say: "The X-Men teaser is all Professor X: a dark mansion, a chess board, and Patrick Stewart.", shots: [{broll: 'mansion'}, {broll: 'chess', at: 'chess'}, {broll: 'xavierSmile', at: 'Patrick'}]},

    {say: "Channing Tatum's Gambit, from Deadpool and Wolverine, is back. And the final trailer saves the line every X-Men fan was waiting for.", shots: [{broll: 'gambit'}, {broll: 'cyclopsFire', at: 'final'}]},

    {clip: 'myXmen'},

    {say: "The Thunderbolts ended their film calling themselves the New Avengers. Sam Wilson is Captain America now. Thor hasn't met most of them, and somebody finally says it.", shots: [{broll: 'heroes'}, {broll: 'sam', at: 'Sam'}, {broll: 'thorTower', at: 'met'}]},

    {clip: 'halfOfYou'},

    {say: "And Spider-Man? After Brand New Day, Tom Holland is reported, not confirmed. Our guess: no Peter Parker in Doomsday. Maybe in Secret Wars.", shots: [{image: 'poster-brand-new-day'}, {mascot: {pose: 'shrug', expression: 'skeptic', bubble: 'Spidey?'}, at: 'reported'}, {broll: 'cityNight', at: 'guess'}]},

    {chapter: 'Will it break records?', say: "In India, Sacnilk counted about thirty one crore in day-one advance sales by the second of December. By the seventh, The Week, using Sacnilk's live numbers, reported over one hundred twenty four crore in advance bookings.", shots: [{broll: 'heroes'}, {card: 'numbers', items: [{value: '₹31.64 cr', label: 'Day-one advance incl. block seats, 2 Dec (Sacnilk)'}], at: 'thirty'}, {card: 'numbers', items: [{value: '₹124.82 cr', label: 'India advance, 7 Dec (The Week, via Sacnilk)'}], at: 'seventh'}]},

    {say: "In America, one fan-run tracker expects a four hundred ten million dollar opening. That would beat Brand New Day's record from this summer. We'll believe it when we see it.", shots: [{broll: 'thorLightOff'}, {card: 'numbers', items: [{value: '$410M', label: 'US opening, fan-run tracker'}, {value: '$360.1M', label: 'Record: Spider-Man: Brand New Day'}], at: 'four'}, {mascot: {pose: 'shrug', expression: 'wink', bubble: 'We\'ll see'}, at: 'believe'}]},

    {chapter: 'Watch these first', say: "Short on time? Rewatch these: Endgame for Steve, Love and Thunder for Thor's daughter, Deadpool and Wolverine for Gambit and the Fox X-Men, Thunderbolts for the New Avengers, and First Steps for Doom and Franklin.", shots: [{broll: 'thorSteve'}, {card: 'list', title: 'Watch these first', items: ['Avengers: Endgame', 'Thor: Love and Thunder', 'Deadpool & Wolverine', 'Thunderbolts*', 'The Fantastic Four: First Steps'], at: 'Rewatch'}, {broll: 'gambit', at: 'Deadpool'}, {broll: 'heroes', at: 'Thunderbolts'}, {image: 'keyart-f4', at: 'First'}]},

    {chapter: 'Our guess', say: "Our last guess: Doomsday ends like Infinity War. Doom wins, the heroes are split across universes, and Secret Wars, the next Avengers film, cleans it up.", shots: [{broll: 'doomArmy'}, {image: 'still-doom-army', at: 'Infinity'}, {broll: 'desert', at: 'across'}, {mascot: {pose: 'present', expression: 'wink', bubble: 'Doom wins?'}, at: 'Secret'}]},

    {say: "That's the end of the road. Thanks for riding it with us, fellow idiots. Tell us your guesses in the comments, and we'll see you at the movies.", shots: [{broll: 'thorSteve'}, {mascot: {pose: 'wave', expression: 'happy', bubble: 'See you there'}, at: 'Thanks'}, {card: 'next', at: 'Tell'}]},
    {hold: 22, shots: [{card: 'endscreen'}]},
  ],
};

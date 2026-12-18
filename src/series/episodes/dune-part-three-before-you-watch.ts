// Dune: Part Three, before you watch. English long-form, 1920x1080. A one-off after Road to Doomsday ("for old
// time's sake", owner, 18 Dec 2026). Script: written in-session 18 Dec 2026 from
// projects/series/dune-part-three-before-you-watch/research/facts.md and the official trailers' subtitles
// (D:/Movies/Dune/Subs). DRAFT: not voiced. Dialogue clips come from the official trailers; their end times are
// estimated from the subtitles and must be checked at the clip step. B-roll waits for the owner's Dune (2021) and
// Part Two files; until then the shots are TMDB stills. Predictions are the channel's guesses, labelled as guesses.
// Before render: the end screen and youtube.txt still carry Road to Doomsday / Marvel text (cta.tsx, series.ts).
import type {Clip, Episode} from '../types';

const T = 'D:/Movies/Dune/Trailers/';
const SRC: Record<string, {file: string}> = {
  off: {file: T + '20260708 - Dune： Part Three ｜ Official Trailer [NdvqHc56lE0].mp4'},
  tea: {file: T + '20260317 - Dune： Part Three ｜ Official Teaser Trailer [3_9vCamtuPY].mp4'},
  fin: {file: T + '20261027 - Dune： Part Three ｜ Final Trailer [uJqaGLmZpGo].mp4'},
  two: {file: T + '20230629 - Dune： Part Two ｜ Official Trailer 2 [_YUzQa_1RCE].mp4'},
  two3: {file: T + '20231212 - Dune： Part Two ｜ Official Trailer 3 [U2Qp5pL3ovA].mp4'},
  jodo: {file: T + 'old/jodorowskys-dune-official-trailer-m0cJNR8HEw0.mp4'},
  one: {file: T + '20210722 - Dune ｜ Official Main Trailer [8g18jFHCLXk].mp4'},
  // the owner's copies of the films (18 Dec 2026); dual audio, `series clips` takes the English track
  f1: {file: 'C:/Users/ekava/Downloads/Dune.2021.720p.10bit.BluRay.Hindi-English.x265-Vegamovies.NL.mkv'},
  f2: {file: 'C:/Users/ekava/Downloads/Dune.Part.Two.2024.720p.10bit.AMZN.WEBRip.x265.HEVC.[Org.Hindi.DDP.5.1.192Kbps.+.English.AAC.5.1].ESubs.Vegamovies.To.mkv'},
};
const tc = (s: number) => new Date(Math.round(s * 1000)).toISOString().slice(11, 23);
/** Muted b-roll, or a dialogue clip when `line` is given. Times are seconds in the source. */
const cut = (src: string, from: number, to: number, line?: string): Clip => ({from: tc(from), to: tc(to), source: SRC[src].file, ...(line ? {line} : {broll: true})});

const SOURCES = [
  {url: 'https://www.bollywoodhungama.com/?p=2187285', note: 'India: cinemas and IMAX on 18 December 2026, in English and Hindi; paid previews in IMAX and premium formats from 16 December (Warner Bros. India).'},
  {url: 'https://en.wikipedia.org/wiki/Dune:_Part_Three', note: 'Runtime 150 minutes; adapts Dune Messiah with changes (Chani critical of the prophecy); Villeneuve\'s final Dune film; "Nineteen years after taking power"; cast incl. Momoa as Hayt (a ghola of Duncan Idaho), Pattinson as Scytale, Taylor-Joy as Alia, Pugh as Irulan; mostly 65mm film; reviews RT 77%, Metacritic 67 (18 Dec snapshot).'},
  {url: 'https://en.wikipedia.org/wiki/Dune_(2021_film)', note: 'Part One plot: Arrakis trap, Leto and Duncan die, Paul and Jessica reach the Fremen; $411 million gross; six Oscars.'},
  {url: 'https://en.wikipedia.org/wiki/Dune:_Part_Two', note: 'Part Two plot: Water of Life, the Baron\'s grandson, Feyd duel, Irulan, the Great Houses refuse, holy war, Chani leaves; $715 million gross.'},
  {url: 'https://openthemagazine.com/entertainment/dune-part-three-and-frank-herberts-warning-against-worshipping-messiahs', note: 'Herbert (interview, quoted; year not given by this source): charismatic leaders "ought to come with a warning label on their forehead".'},
  {url: 'https://www.inverse.com/entertainment/dune-2-denis-villeneuve-interview-white-savior', note: 'Villeneuve (1 March 2024): Herbert "was disappointed"; "Paul was seen as a hero that he didn\'t like."'},
  {url: 'https://www.slashfilm.com/2342286/dune-part-three-rotten-tomatoes-score-lowest-series/', note: 'Rotten Tomatoes: lowest of the trilogy, about 76-77% (Part One 83%, Part Two 92%); praise for visuals and Zimmer\'s score, doubts about the story.'},
  {url: 'https://www.denofgeek.com/movies/dune-3-messiah-what-happens-next-frank-herbert/', note: '[verify] Dune Messiah plot: the Tleilaxu ghola Hayt, grown from Duncan Idaho, is given to Paul by the conspirators.'},
  {url: 'https://www.sacnilk.com/news/dune-part-threes-imax-pre-sales-alone-beat-part-twos-two-day-india-gross-amid-doomsday-clash', note: 'Sacnilk, 15 Dec 2026 (8:01 AM IST): IMAX pre-sales ₹9.27 crore gross on 759 shows; beat Part Two\'s ₹7.83 crore from its first two regular days in India; total advance ₹13.26 crore.'},
  {url: 'https://www.youtube.com/watch?v=uJqaGLmZpGo', note: 'Final Trailer (Warner Bros., 27 October 2026): "For the past 19 years... Muad\'Dib has conquered a thousand worlds."; "I\'ve become the oppressor Chani had sworn to fight."'},
  {url: 'https://www.youtube.com/watch?v=NdvqHc56lE0', note: 'Official Trailer (8 July 2026): "I trusted you!"; "I think you\'re way beyond redemption."; "Regime change."; "I\'ve been told I was one."; "Forgive me... for all I\'ve done."'},
  {url: 'https://www.youtube.com/watch?v=3_9vCamtuPY', note: 'Official Teaser (17 March 2026): Ghanima and Leto named; "War feeds on itself."; "Your father never started a war."'},
  {url: 'https://en.wikipedia.org/wiki/Dune_(novel)', note: 'Serialised in Analog (Dune World, Dec 1963-Feb 1964; The Prophet of Dune, Jan-May 1965); rejected by more than twenty publishers; published 1965 by Chilton, known for auto repair manuals; tied for the 1966 Hugo with This Immortal, won the first Nebula for Best Novel; one of the best-selling SF novels; five sequels; Herbert died 1986; Oregon Dunes near Florence inspired Arrakis; Mentats, Guild Navigators need spice for safe interstellar travel, Bene Gesserit breeding program; Arrakis the only source of melange'},
  {url: 'https://www.opb.org/article/2021/10/23/florence-oregon-movies-dune-frank-herbert-science-fiction-novels/', note: '1957: Herbert came to Florence, Oregon planning to write an article on the dune-stabilisation project; he finished it but it was never published; the dunes became the centre of Dune and Arrakis'},
  {url: 'https://en.wikipedia.org/wiki/Dune:_Prophecy', note: 'HBO, November 2024; set 10,000 years before Dune; origins of the Bene Gesserit; set after humans defeated the thinking machines'},
  {url: 'https://www.slashfilm.com/1759052/dune-what-happened-thinking-machines', note: 'Butlerian Jihad around 10,000 years before the events of Dune; computers and AI banned afterwards; Mentats replace them'},
  {url: 'https://en.wikipedia.org/wiki/Jodorowsky%27s_Dune', note: 'December 1974 French consortium bought the rights for Jodorowsky; Giger, Chris Foss, Jean "Moebius" Giraud for design; Moebius storyboard of 3,000 drawings; 2013 documentary Jodorowsky\'s Dune (Frank Pavich); Pink Floyd and Magma for music; Dali as the Emperor; Jodorowsky felt 10 to 14 hours appropriate; stalled for financial reasons'},
  {url: 'https://en.wikipedia.org/wiki/Dune_(1984_film)', note: 'David Lynch, 1984; Kyle MacLachlan as Paul, Sting as Feyd-Rautha; budget $40-42 million; $30.9 million US/Canada; Lynch largely disowned the finished film; one 137-minute film of the whole novel'},
  {url: 'https://en.wikipedia.org/wiki/Frank_Herbert%27s_Dune', note: 'Sci Fi Channel miniseries, three parts from 3 December 2000; won two Primetime Emmys (cinematography, visual effects)'},
  {url: 'https://www.looper.com/201626/dune-director-says-making-the-reboot-is-the-most-difficult-thing-hes-done-in-his-life/', note: 'Hard to adapt: "difficult for any filmmaker to portray so much internal monologue visually"; plot unfolds through the central character\'s thoughts'},
  {url: 'https://en.wikipedia.org/wiki/Bene_Gesserit', note: 'Train body and mind; the Voice; breeding program for a male superbeing, the Kwisatz Haderach'},
];

export const episode: Episode = {
  slug: 'dune-part-three-before-you-watch',
  film: 'Dune: Part Three',
  year: 2026,
  title: 'Dune: Part Three: Watch This Before You Go',
  source: SRC.fin.file,
  next: 'Dune: Part Three, our review',
  screen: 'full',
  musicCredit: '"Golden Hour", original music made for Movie Idiots. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0). Orchestral samples: VSCO 2 Community Edition by Versilian Studios and Simon Dalzell.',
  standalone: {
    kicker: 'Watch this before you go',
    tagline: 'See you at the movies',
    nextLabel: 'Coming next',
    line: 'Next from us: our Dune: Part Three review, after we watch it.',
    lineHi: 'अगला video: Dune: Part Three का हमारा review, film देखने के बाद।',
    owner: 'Legendary Pictures and Warner Bros.',
    notAffiliated: 'Legendary, Warner Bros. or the Herbert estate',
    accent: '#ffb347',
    glow: '#8a4b12',
  },
  sources: SOURCES,
  captionText: {Geeger: 'Giger'},
  youtube: {
    description: "Everything to remember before Dune: Part Three: the world of Dune (spice, the Guild, the Bene Gesserit), how Frank Herbert's book got made, why Dune was called unfilmable (Jodorowsky, Lynch, the miniseries), what happened in Dune and Part Two, why Herbert wrote Paul as a warning, the new faces (Hayt, Scytale, Alia, Irulan), how India is booking it, and our spoiler-free guesses about how Villeneuve ends it.",
    hashtags: ['DunePartThree', 'Dune', 'DenisVilleneuve'],
    tags: ['dune part three', 'dune 3', 'dune messiah', 'dune part three before you watch', 'dune recap', 'dune part two recap', 'timothee chalamet', 'zendaya', 'jason momoa', 'robert pattinson', 'anya taylor-joy', 'florence pugh', 'denis villeneuve', 'paul atreides', 'frank herbert', 'jodorowsky dune', 'david lynch dune', 'dune 3 india', 'movie idiots'],
    hi: {
      title: 'Dune: Part Three: जाने से पहले ये देख लो',
      description: 'Dune: Part Three से पहले याद रखने वाली हर बात: Dune की दुनिया (spice, Guild, Bene Gesserit), Frank Herbert की book कैसे बनी, Dune को unfilmable क्यों कहा गया (Jodorowsky, Lynch, miniseries), Dune और Part Two में क्या हुआ, Frank Herbert ने Paul को warning की तरह क्यों लिखा, नए चेहरे (Hayt, Scytale, Alia, Irulan), India में booking कैसी है, और ending पर हमारे spoiler-free अंदाज़े.',
    },
  },
  footageCredit: 'Trailer clips for commentary: Dune: Part Three Official Teaser, Official Trailer and Final Trailer; Dune: Part Two Official Trailers 2 and 3; Dune Official Main Trailer (Warner Bros. on YouTube). Jodorowsky\'s Dune Official Trailer (Sony Pictures Classics on YouTube). Film clips: Dune (2021) and Dune: Part Two (2024). All Warner Bros. Pictures / Legendary Pictures. Stills and posters for commentary: Dune (2021), Dune: Part Two (2024), Dune: Part Three (2026).',
  clips: {
    // dialogue clips (trailer audio + subtitle); end times estimated from the subtitles, check at the clip step
    trusted: cut('off', 6.0, 7.92, 'I trusted you!'),
    conquered: cut('fin', 41.5, 47.17, "For the past 19 years... / Muad'Dib has conquered a thousand worlds."),
    greatMan: cut('one', 152.0, 157.0, "\"A great man doesn't seek to lead. / He's called to it.\""),
    protect: cut('one', 172.0, 174.8, 'Will you protect Paul? / With my life.'),
    horror: cut('two', 71.9, 74.8, 'Because all my visions lead to horror.'),
    duke: cut('two', 153.34, 156.3, "I am Paul Muad'dib Atreides!"),
    dukeOf: cut('two', 157.4, 160.0, 'Duke of Arrakis!'),
    enslave: cut('two3', 135.1, 137.94, 'This prophecy is how they enslave us!'),
    oppressor: cut('fin', 79.5, 83.5, "I've become the oppressor Chani had sworn to fight."),
    names: cut('tea', 17.8, 19.58, 'Her name should be Ghanima.'),
    warFeeds: cut('tea', 50.7, 53.9, 'War feeds on itself.'),
    father: cut('tea', 90.2, 95.9, 'How did Father do it? / Your father never started a war.'),
    thoughts: cut('off', 44.3, 45.68, 'What are your thoughts on that?'),
    redemption: cut('off', 51.1, 53.3, "I think you're way beyond redemption."),
    toldOne: cut('off', 133.9, 138.2, "You sound like an Atreides. / I've been told I was one."),
    regime: cut('off', 84.8, 89.4, 'You intend to kill Paul? / Regime change.'),
    forgive: cut('off', 154.7, 158.5, "Forgive me... / for all I've done."),
    // trailer b-roll (muted); picked in-session from shot-detect sheets in projects/series/dune-part-three-before-you-watch/shots
    caladan: cut('one', 43.4, 46.9), leto: cut('one', 68.6, 73.4), arrival: cut('one', 73.6, 77.8), sardaukar: cut('one', 130.1, 133.4),
    attackFire: cut('one', 123.9, 126.4), shipsFire: cut('one', 111.8, 117.6), duncanPaul: cut('one', 59.4, 65.3), chaniSmile: cut('one', 5.2, 9.4),
    paulFace1: cut('one', 88.9, 90.9), jessica1: cut('one', 192.9, 196.1), jessicaRun: cut('one', 172.0, 177.9), chaniPaul1: cut('one', 194.8, 196.1),
    paulHood: cut('two', 40.8, 46.7), paulFremen: cut('two', 67.6, 70.2), paulFace2: cut('two', 97.6, 100.1), baron: cut('two', 101.8, 103.3),
    feydFight: cut('two', 105.2, 107.8), emperor: cut('two', 114.0, 117.1), paulArmyFire: cut('two', 119.7, 123.6), paulChani2: cut('two', 123.8, 124.9),
    chaniBattle: cut('two', 131.8, 134.5), dunesKiss: cut('two', 134.7, 137.9), chaniShout: cut('two', 142.5, 147.2), paulCrowd: cut('two', 144.1, 148.5),
    wormRide: cut('two', 149.2, 152.8), blast: cut('two', 160.8, 161.9), armyField: cut('two', 165.5, 167.4), paulBlast: cut('two', 172.1, 173.5),
    paulShaved: cut('fin', 0.2, 5.8), statue: cut('fin', 33.7, 34.9), worship: cut('fin', 35.1, 36.1), legions3: cut('fin', 52.2, 57.9),
    ships3: cut('fin', 58.1, 62.0), forest: cut('fin', 76.1, 77.9), paulProfile: cut('fin', 83.6, 89.0), crowdSunset: cut('fin', 130.8, 131.6),
    chaniHug: cut('fin', 148.4, 150.8),
    palace: cut('off', 19.7, 21.4), cityMist: cut('off', 31.6, 37.5), throneSteps: cut('off', 43.9, 48.1), hayt: cut('off', 59.8, 61.5),
    procession: cut('off', 61.7, 62.6), paulMoon: cut('off', 83.8, 89.7), walker: cut('off', 114.2, 115.7), haytDark: cut('off', 130.9, 133.3),
    wormOff: cut('off', 147.8, 151.1),
    hand: cut('fin', 37.3, 38.5), fremenArmy3: cut('fin', 45.8, 48.4), battle3: cut('fin', 47.9, 50.8), throneRoom: cut('fin', 38.7, 40.9), chaniStorm: cut('fin', 135.7, 139.4),
    paulStep: cut('tea', 123.2, 126.0),
    // film b-roll (owner's copies), picked from shot sheets f1-*.jpg / f2-*.jpg
    caladanCliff: cut('f1', 1964.3, 1969.9), arrivalShip: cut('f1', 2041.8, 2047.7), letoTalk: cut('f1', 905.4, 911.1),
    attackF1: cut('f1', 4800.1, 4803.4), letoBlood: cut('f1', 4872.6, 4878.5), duncanFight: cut('f1', 6728.7, 6734.5),
    escape: cut('f1', 6849.4, 6854.8), fremenArrive: cut('f1', 6947.2, 6951.7),
    paulDesert: cut('f2', 3147.5, 3153.4), southCrowd: cut('f2', 7408.8, 7414.6), paulSouth: cut('f2', 7380.2, 7386.0),
    emperorF2: cut('f2', 8495.8, 8501.6), paulThrone: cut('f2', 8804.5, 8810.4), fleet: cut('f2', 9382.2, 9386.8),
    fremenWar: cut('f2', 9355.1, 9361.0), chaniWalk: cut('f2', 9433.5, 9437.2),
    // world chapter, from Dune (2021): opening narration, the Guild ceremony, the gom jabbar, the harvester
    // Jodorowsky's Dune official trailer (Sony Pictures Classics): only shots without burned-in subtitles
    jodoCrew: cut('jodo', 65.6, 69.9), jodoSketch: cut('jodo', 48.3, 49.8), jodoShip: cut('jodo', 59.9, 63.2), jodoBoards: cut('jodo', 101.6, 107.4),
    jodoWorm: cut('jodo', 55.8, 59.8), jodoTitle: cut('jodo', 112.1, 115.9),
    duneWide: cut('f2', 9428.5, 9433.3), duneWide2: cut('f2', 9443.7, 9449.6), paulThinks: cut('f1', 2006.8, 2012.0),
    spiceAir: cut('f1', 61.0, 67.0), harvestNight: cut('f1', 78.6, 84.4), heighliner: cut('f1', 407.2, 412.6),
    guildEnvoys: cut('f1', 443.6, 446.4), thufir: cut('f1', 473.6, 478.6), gomJabbar: cut('f1', 1500.4, 1505.3),
    reverend: cut('f1', 1506.6, 1511.4), harvesterDay: cut('f1', 3591.0, 3597.0), harvesterWorm: cut('f1', 3603.4, 3609.3),
    embrace: cut('tea', 12.9, 15.0), scytaleNav: cut('tea', 71.4, 75.2), paulSun: cut('tea', 126.2, 128.4),
  },
  beats: [
    {clip: 'trusted'},

    {chapter: 'Cold open', say: "At the end of Part Two, Paul Atreides took power. He killed the Baron, beat the Emperor, and sent the Fremen to war against the Great Houses. Chani walked away.", shots: [{broll: 'paulArmyFire'}, {broll: 'baron', at: 'killed'}, {broll: 'emperor', at: 'Emperor'}, {broll: 'armyField', at: 'sent'}, {broll: 'paulBlast', at: 'Great'}, {broll: 'wormRide', at: 'Chani'}]},

    {clip: 'conquered'},

    {say: "This is the last chapter of Denis Villeneuve's Dune. Here's the world and the book behind it, a quick recap, who's new, and our guess about the ending.", shots: [{broll: 'legions3'}, {broll: 'cityMist', at: 'book'}, {mascot: {pose: 'point', expression: 'wink', bubble: 'No spoilers'}, at: 'guess'}]},

    {say: 'This is Dune: Part Three.', shots: [{card: 'title'}]},

    {chapter: 'The basics', say: "It's two and a half hours long, it opens in India in English and Hindi, and Villeneuve shot most of it on sixty five millimetre film. It's based, with changes, on Frank Herbert's second book, Dune Messiah. And Villeneuve says it's his last Dune film.", shots: [{broll: 'statue'}, {card: 'numbers', items: [{value: '2h 30m', label: 'Runtime'}, {value: 'English + Hindi', label: 'India release'}, {value: '65mm', label: 'Mostly shot on film'}], at: 'two'}, {broll: 'paulProfile', at: 'based'}, {broll: 'throneSteps', at: 'Villeneuve'}]},

    {chapter: 'The world', say: "First, the world. Dune is set in the far future. About ten thousand years before the story, humans fought a war against thinking machines, the Butlerian Jihad. After it, computers were banned.", shots: [{broll: 'spiceAir'}, {card: 'numbers', items: [{value: '10,000 years', label: 'before Paul: the war on thinking machines'}], at: 'ten'}, {image: 'prophecy-sisters', at: 'Butlerian'}, {mascot: {pose: 'present', expression: 'skeptic', bubble: 'No computers'}, at: 'computers'}]},

    {say: "So people trained their minds instead. Mentats like Thufir Hawat are human computers. The Bene Gesserit sisters train body and voice, and they run a secret breeding program for a superbeing, the Kwisatz Haderach.", shots: [{broll: 'guildEnvoys'}, {broll: 'thufir', at: 'Mentats'}, {broll: 'reverend', at: 'Bene'}, {broll: 'gomJabbar', at: 'secret'}]},

    {say: "The Spacing Guild's navigators guide ships between the stars, and for that they need the spice, melange. Arrakis is the only place it comes from. That makes the spice the most valuable substance in the universe, and everyone wants this desert.", shots: [{broll: 'heighliner'}, {image: 'lynch-navigator', at: 'navigators'}, {broll: 'harvestNight', at: 'spice'}, {broll: 'harvesterDay', at: 'Arrakis'}, {broll: 'harvesterWorm', at: 'valuable'}]},

    {chapter: 'Part One in a minute', say: "Quick recap. In Part One, the Emperor hands the desert planet Arrakis to House Atreides. It's a trap. And Duke Leto has one lesson for his son.", shots: [{broll: 'caladanCliff'}, {broll: 'arrivalShip', at: 'Emperor'}, {broll: 'letoTalk', at: 'trap'}]},

    {clip: 'greatMan'},

    {say: "The Harkonnens attack with the Emperor's soldiers. Leto dies. Duncan Idaho, the swordmaster sworn to protect Paul, dies so Paul and his mother can escape.", shots: [{broll: 'attackF1'}, {broll: 'letoBlood', at: 'Leto'}, {broll: 'duncanFight', at: 'Duncan'}, {broll: 'escape', at: 'dies'}]},

    {clip: 'protect'},

    {say: "Remember Duncan. He matters again in Part Three. Paul and his mother reach the Fremen, and Paul meets Chani.", shots: [{image: 'still-duncan-paul'}, {broll: 'fremenArrive', at: 'Paul'}, {broll: 'chaniSmile', at: 'Chani'}]},

    {chapter: 'Part Two in a minute', say: "In Part Two, Paul becomes a Fremen fighter and falls in love with Chani. But the Fremen of the south believe he is their messiah, and Paul sees where that leads.", shots: [{broll: 'paulDesert'}, {broll: 'dunesKiss', at: 'falls'}, {broll: 'southCrowd', at: 'south'}, {broll: 'paulSouth', at: 'sees'}]},

    {clip: 'horror'},

    {say: "He drinks the Water of Life anyway. He learns the Baron is his grandfather. And he stops running from the prophecy.", shots: [{image: 'still-jessica-mother'}, {broll: 'paulFace2', at: 'Baron'}, {broll: 'paulFremen', at: 'stops'}]},

    {clip: 'duke'},

    {clip: 'dukeOf'},

    {say: "Chani doesn't buy any of it. To her, the prophecy is a chain.", shots: [{broll: 'chaniShout'}, {broll: 'chaniBattle', at: 'chain'}]},

    {clip: 'enslave'},

    {say: "Paul kills Feyd-Rautha in a duel, takes the throne, and demands to marry the Emperor's daughter, Irulan. The Great Houses refuse him, so he sends the Fremen to war. Chani gets on a worm and leaves.", shots: [{broll: 'feydFight'}, {broll: 'emperorF2', at: 'throne'}, {broll: 'paulThrone', at: 'Irulan'}, {broll: 'fleet', at: 'Great'}, {broll: 'fremenWar', at: 'Fremen'}, {broll: 'chaniWalk', at: 'Chani'}]},

    {chapter: 'The book', say: "Now, the man behind it. In 1957, Frank Herbert went to Florence, Oregon, to write an article about a project to stop the sand dunes there. He finished it, but it was never published. The dunes became the heart of a novel instead.", shots: [{image: 'herbert-1969'}, {image: 'oregon-dunes', at: 'Florence'}, {image: 'herbert-1984', at: 'finished'}, {broll: 'duneWide', at: 'heart'}, {image: 'book-first-edition', at: 'novel'}]},

    {say: "Dune first ran in Analog magazine, as two serials. More than twenty publishers rejected the book. Chilton, a company known for auto repair manuals, finally printed it in 1965. It shared the Hugo Award and won the first Nebula for best novel.", shots: [{image: 'book-first-edition'}, {card: 'numbers', items: [{value: '20+', label: 'publishers said no'}, {value: '1965', label: 'Chilton prints it'}, {value: 'Hugo + Nebula', label: 'Best novel, 1966'}], at: 'twenty'}, {mascot: {pose: 'think', expression: 'shock', bubble: 'Auto manuals?'}, at: 'auto'}]},

    {say: "It became one of the best-selling science fiction novels ever. Herbert wrote five sequels before he died in 1986. The first, Dune Messiah, is where Part Three comes from.", shots: [{image: 'keyart-dune'}, {card: 'list', title: "Herbert's Dune novels", items: ['Dune', 'Dune Messiah', 'Children of Dune', 'God Emperor of Dune', 'Heretics of Dune', 'Chapterhouse: Dune'], mark: 'number', at: 'five'}, {image: 'still-p3-war', at: 'Messiah'}]},

    {chapter: 'Paul is not the hero', say: "Frank Herbert wrote Dune as a warning. He once said charismatic leaders ought to come with a warning label on their forehead: may be dangerous to your health.", shots: [{image: 'poster-dune'}, {broll: 'worship', at: 'charismatic'}, {broll: 'hand', at: 'ought'}, {mascot: {pose: 'present', expression: 'skeptic', bubble: 'Warning label'}, at: 'warning'}]},

    {say: "Villeneuve says Herbert was disappointed when readers saw Paul as a hero. His Part Two ends with the Fremen marching to war, not with a celebration. And in the new trailers, Paul knows it.", shots: [{broll: 'paulMoon'}, {broll: 'fremenArmy3', at: 'His'}, {broll: 'forest', at: 'war'}, {broll: 'battle3', at: 'celebration'}, {broll: 'paulShaved', at: 'trailers'}]},

    {clip: 'oppressor'},

    {clip: 'warFeeds'},

    {clip: 'father'},

    {chapter: 'Unfilmable', say: "Dune had a reputation as unfilmable. In 1974, a French group bought the rights, with Alejandro Jodorowsky set to direct. He brought in Moebius, H R Geeger and Chris Foss to design it, and wanted Pink Floyd for the music and Salvador Dali as the Emperor.", shots: [{broll: 'duneWide2'}, {broll: 'jodoCrew', at: 'French'}, {image: 'jodo-foss-ship', at: 'Jodorowsky'}, {broll: 'jodoSketch', at: 'Moebius'}, {image: 'jodo-giger', at: 'Geeger'}, {broll: 'jodoShip', at: 'design'}, {mascot: {pose: 'present', expression: 'shock', bubble: 'Dali?!'}, at: 'Salvador'}]},

    {say: "Jodorowsky felt the film should run ten to fourteen hours. Moebius drew a storyboard of three thousand drawings. The project stalled over money, and it was never made. A 2013 documentary, Jodorowsky's Dune, tells the story.", shots: [{image: 'jodo-foss-ship'}, {mascot: {pose: 'think', expression: 'shock', bubble: '14 hours?!'}, at: 'fourteen'}, {broll: 'jodoBoards', at: 'storyboard'}, {broll: 'jodoWorm', at: 'stalled'}, {image: 'jodo-giger', at: 'documentary'}, {broll: 'jodoTitle', at: 'tells'}]},

    {say: "Ten years later came David Lynch's Dune, with Kyle MacLachlan as Paul and Sting as Feyd-Rautha. It cost about forty million dollars and made about thirty one million in North America. Lynch later largely disowned it.", shots: [{image: 'lynch-keyart'}, {card: 'numbers', items: [{value: '$40–42M', label: 'Budget'}, {value: '$30.9M', label: 'US + Canada gross'}], at: 'forty'}, {image: 'lynch-fremen', at: 'Lynch'}]},

    {say: "In 2000, the Sci Fi Channel made a three-part miniseries that won two Emmys. And in 2024, HBO's Dune: Prophecy went ten thousand years back, to how the Bene Gesserit began.", shots: [{image: 'mini-keyart'}, {image: 'mini-still', at: 'Emmys'}, {image: 'prophecy-keyart', at: 'HBO'}]},

    {say: "So why is Dune called hard to adapt? Much of the story happens inside Paul's head, in his thoughts, and that's hard to show on screen. And it's long. Lynch squeezed the whole book into one film. Villeneuve split it into two.", shots: [{image: 'lynch-navigator'}, {broll: 'paulThinks', at: 'inside'}, {image: 'still-paul-explosion', at: 'long'}, {image: 'lynch-chani', at: 'Lynch'}, {image: 'keyart-part-two', at: 'Villeneuve'}]},

    {chapter: 'Who is new', say: "There are new faces too. Jason Momoa is back, but not as Duncan. He plays Hayt, a ghola: a man grown from Duncan's cells. In the book, he comes to Paul as a gift from the people plotting against him.", shots: [{image: 'poster-theatrical'}, {broll: 'hayt', at: 'Momoa'}, {image: 'still-duncan-paul', at: 'Duncan'}, {mascot: {pose: 'think', expression: 'skeptic', bubble: 'A gift?'}, at: 'book'}]},

    {clip: 'toldOne'},

    {say: "And in the trailer, Hayt doesn't go easy on Paul.", shots: [{image: 'still-p3-storm'}, {broll: 'haytDark', at: 'Hayt'}]},

    {clip: 'thoughts'},

    {clip: 'redemption'},

    {say: "Robert Pattinson plays Scytale. In the trailer, he plans to strike at the heart of Paul's empire.", shots: [{broll: 'scytaleNav'}, {image: 'still-p3-dust', at: 'strike'}]},

    {clip: 'regime'},

    {say: "Anya Taylor-Joy plays Paul's sister Alia, who was still unborn in Part Two. Florence Pugh is back as Irulan. And the teaser hints at a family for Paul and Chani.", shots: [{image: 'still-jessica-mother'}, {broll: 'palace', at: 'Florence'}, {broll: 'throneRoom', at: 'Irulan'}, {broll: 'embrace', at: 'family'}]},

    {clip: 'names'},

    {chapter: 'How India is booking it', say: "In India, Sacnilk counted over nine crore in IMAX pre-sales alone before release. That's more than Part Two grossed in its first two days here, in every format. And Avengers: Doomsday opened a day earlier, on more screens.", shots: [{image: 'still-worm-army'}, {card: 'numbers', items: [{value: '₹9.27 cr', label: 'IMAX pre-sales, 15 Dec (Sacnilk)'}, {value: '₹7.83 cr', label: 'Part Two, first two days in India (all formats)'}], at: 'nine'}, {image: 'poster-theatrical', at: 'Avengers'}]},

    {say: "The reviews are the weakest of the three: about seventy seven percent on Rotten Tomatoes, against eighty three and ninety two for the first two films. Critics love the look and the music. Some say the story is thinner. We'll tell you what we think after we watch it.", shots: [{broll: 'ships3'}, {card: 'numbers', items: [{value: '~77%', label: 'Part Three (Rotten Tomatoes)'}, {value: '83%', label: 'Dune (2021)'}, {value: '92%', label: 'Part Two'}], at: 'seventy'}, {broll: 'wormOff', at: 'Critics'}, {broll: 'chaniStorm', at: 'Some'}, {mascot: {pose: 'shrug', expression: 'wink', bubble: 'We\'ll see'}, at: "We'll"}]},

    {chapter: 'Watch these first', say: "Short on time? Rewatch Dune and Part Two. You don't need the book. Reading it first may spoil some surprises.", shots: [{image: 'poster-dune'}, {card: 'list', title: 'Watch these first', items: ['Dune (2021)', 'Dune: Part Two (2024)'], mark: 'check', at: 'Rewatch'}, {image: 'still-paul-chani-dunes', at: "don't"}]},

    {chapter: 'Our guess', say: "Our guess: Herbert's warning is the point, so don't expect a cheer at the end. In the trailer, Paul already sounds like a man saying goodbye.", shots: [{broll: 'walker'}, {mascot: {pose: 'think', expression: 'sad', bubble: 'Our guess'}, at: 'warning'}, {broll: 'paulSun', at: 'Paul'}, {broll: 'paulStep', at: 'man'}]},

    {clip: 'forgive'},

    {say: "We'll be back with our review. Tell us your guesses in the comments, fellow idiots, and see you at the movies.", shots: [{broll: 'chaniHug'}, {mascot: {pose: 'wave', expression: 'happy', bubble: 'See you there'}, at: 'Tell'}, {card: 'next', at: 'see'}]},
    {hold: 22, shots: [{card: 'endscreen'}]},
  ],
};

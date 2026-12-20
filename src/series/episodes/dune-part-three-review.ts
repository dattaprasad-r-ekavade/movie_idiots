// Dune: Part Three review (Spoilers). Standalone English long-form, 1920x1080.
// Owner plan and take (20 Dec 2026, owner's words; research in projects/series/dune-part-three-review/research/facts.md):
// curse of trilogies (Dune 3 is the Dark Knight Rises of the series: 1 good, 2 epic, 3 a letdown) -> hype after Part Two,
// casting -> early reactions, book fans disappointed, weaker Zimmer score, a unique story that puts viewers off -> 7.5.
// What the film left out (owner, 20 Dec): Paul's blindness and total reliance on prescience is not explained properly;
// the walk into the desert should be central, not a side note; Bijaz and Hayt's returning memories could have been added;
// Scytale's ghola offer is in the film; Alia's Abomination is shown off screen; the Fremen rebellion is folded into Chani.
// Picture: trailers and the owner's copies of Dune (2021) and Part Two. Draft 20 Dec 2026: images marked NEW are not in
// the ledger yet (book-messiah, book-god-emperor, Dark Knight Rises etc. are not used as images; the table card covers them).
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
  {url: 'https://www.rottentomatoes.com/m/dune_part_three', note: 'Fetched 20 Dec 2026: Tomatometer 77% (306 reviews), Popcornmeter 90%. Part Two Popcornmeter 95% (rottentomatoes.com/m/dune_part_two).'},
  {url: 'https://www.rottentomatoes.com/m/dune_2021', note: 'Dune (2021): 83%.'},
  {url: 'https://www.rottentomatoes.com/m/dune_part_two', note: 'Dune: Part Two: 92%.'},
  {url: 'https://www.rottentomatoes.com/m/the_dark_knight_rises', note: 'RT, fetched 20 Dec: The Dark Knight 94%, The Dark Knight Rises 87%; The Godfather Part II 96%, Part III 68%; X2 85%, X-Men: The Last Stand 56%; The Matrix Reloaded 73%, Revolutions 34% (projects/series/dune-part-three-review/research/facts.md).'},
  {url: 'https://en.wikipedia.org/wiki/Dune:_Part_Two', note: 'Part Two: $715.2M worldwide; CinemaScore A; Metacritic 79. Part Three Metacritic 67 (en.wikipedia.org/wiki/Dune:_Part_Three).'},
  {url: 'https://en.wikipedia.org/wiki/Dune:_Part_Three', note: 'Cast: Robert Pattinson (Scytale), Jason Momoa (Hayt, a ghola of Duncan Idaho), Anya Taylor-Joy (Alia), Florence Pugh (Irulan), Nakoa-Wolf Momoa (Leto II), Ida Brooke (Ghanima); Hans Zimmer score with 65-70 players; budget $250-270M; shot mostly on 65mm; cinematographer Linus Sandgren; filmed in Budapest, Abu Dhabi, Iceland, Norway.'},
  {url: 'https://www.aol.com/news/dune-3-official-title-revealed-192909892.html', note: 'Title reveal (9 Jul 2025); fan post quoted: "I am sorry, but that is a terrible title".'},
  {url: 'https://www.filmibeat.com/hollywood/news/2026/dune-part-3-box-office-day-1-collection-india-early-update-gets-washed-out-by-avengers-doomsday-541735.html', note: 'India day 1 (early): Rs 5.03 crore net, "the biggest Day 1 collection in the franchise in India".'},
  {url: 'https://au.variety.com/2026/film/global/dune-part-three-review-43498/', note: 'Guy Lodge, Variety: "a doomy, heavy monolith of a movie"; Chani "significantly beefed up"; "Hans Zimmer\'s orchestral-industrial score"; "stubbornly opaque"; "the characters are numbed, along with the dynamics between them."'},
  {url: 'https://comicbookmovie.com/sci_fi/dune/dune-part-three-rotten-tomatoes-score-revealed-as-first-reviews-tease-spectacular-but-flawed-conclusion-a231432', note: 'First reviews (9 Dec): RT 73% at debut; IGN "grand if flawed finale"; Total Film "the best conclusion to a trilogy this side of The Lord of the Rings"; David Ehrlich: the heist gives a "nice first act", the rest "fully betrays" the trilogy\'s approach to scale; Empire: the trilogy\'s "weirdest, trippiest, most heartfelt chapter".'},
  {url: 'https://www.azfamily.com/2026/12/10/dune-part-three-review-denis-villeneuve-concludes-his-trilogy-spectacular-fashion/?outputType=amp', note: 'Hunter V Norris: "a bit of a mess narratively, but it\'s a mess executed in a most spectacular fashion." Alia and Scytale "get lost in the weeds in the second half"; Zimmer "takes some distinct risks".'},
  {url: 'https://www.darkhorizons.com/?p=195933', note: 'Villeneuve (Time): "It\'s such a free adaptation that I felt it would have been dishonest to call the movie Dune Messiah."'},
  {url: 'https://tbreak.com/dune-part-three-villeneuve-free-adaptation-messiah/', note: 'Villeneuve: "When you adapt, you kill."'},
  {url: 'https://cosmicbook.news/dune-divorce-movie-backlash', note: 'Villeneuve (quoted from Empire): "the idea of a separation, the idea of a divorce."'},
  {url: 'https://en.wikipedia.org/wiki/Dune_Messiah', note: 'Book: Paul has ruled 12 years; Chani dies in childbirth after Irulan\'s contraceptives; a stone burner blinds Paul, who still sees through prescience; Bijaz plants a command in Hayt; Hayt regains Duncan\'s memories; Scytale offers to revive Chani as a ghola; Paul walks into the desert as Fremen law requires of the blind; Paul kills Scytale with a dagger to the eye.'},
  {url: 'https://www.comicbasics.com/hans-zimmer-promises-a-brand-new-sound-for-dune-part-three-and-the-score-is-turning-into-a-thriller/', note: 'Zimmer (reported, via The Hollywood Reporter): only small parts of themes from the first two films return.'},
  {url: 'https://slashfilm.com/2342286/dune-part-three-rotten-tomatoes-score-lowest-series/', note: 'Chris Evangelista, /Film: "massive", "awe-inspiring", an "unsatisfying conclusion".'},
  {url: 'https://openthemagazine.com/entertainment/dune-part-three-and-frank-herberts-warning-against-worshipping-messiahs', note: 'Herbert: charismatic leaders "ought to come with a warning label on their forehead: \'May be dangerous to your health.\'"'},
  {url: 'https://www.inverse.com/entertainment/dune-2-denis-villeneuve-interview-white-savior', note: 'Villeneuve: Herbert "was disappointed"; "Paul was seen as a hero that he didn\'t like."'},
  {url: 'https://www.sacnilk.com/news/dune-part-three-opens-to-the-lowest-rotten-tomatoes-score-of-the-trilogy-but-eyes-a-record-box-office-debut-despite-avengers-doomsday-clash', note: 'Part Two India day 1 net Rs 2.75 crore.'},
  {url: 'https://www.sacnilk.com/news/dune-part-threes-imax-pre-sales-alone-beat-part-twos-two-day-india-gross-amid-doomsday-clash', note: 'IMAX pre-sales Rs 9.27 crore beat Part Two\'s Rs 7.83 crore from its first two days in India.'},
  {url: 'https://en.wikipedia.org/wiki/Dune_(1984_film)', note: 'David Lynch, 1984: $30.9M US/Canada; Lynch largely disowned the finished film.'},
  {url: 'https://comicbookmovie.com/sci_fi/dune/dune-part-three-rotten-tomatoes-score-revealed-as-first-reviews-tease-spectacular-but-flawed-conclusion-a231432#willmore', note: 'Alison Willmore, New York Magazine: the story "can only operate on a macro scale", leaving the actors "struggling to register".'},
  {url: 'https://en.wikipedia.org/wiki/God_Emperor_of_Dune', note: 'God Emperor of Dune (1981): Leto II, a human-sandworm hybrid, has ruled for 3,500 years. No adaptation exists.'},
  {url: 'https://digitaltrends.com/movies/denis-villeneuve-plans-to-make-dune-3-messiah-trilogy', note: 'Villeneuve on the later books: "I will not do it myself, but it could happen with someone else."'},
  {url: 'https://www.looper.com/2348782/dune-part-three-biggest-changes-messiah-book/', note: 'Alia: at least 18 in the film, compared with 15 in the book; Irulan brought into the conspiracy.'},
  {url: 'https://movieweb.com/dune-part-three-biggest-book-changes/', note: 'The film ages up Leto II and Ghanima.'},
  {url: 'https://www.the-numbers.com/movie/Dune-Part-Three-(2026)', note: '$40.0M domestic on 18 Dec; $92.4M worldwide ($52.4M international, 19 Dec).'},
  {url: 'https://en.wikipedia.org/wiki/Dune_(2021_film)', note: 'Dune (2021): $411M worldwide, six Oscars.'},
  {url: 'https://www.youtube.com/watch?v=uJqaGLmZpGo', note: 'Final Trailer (Warner Bros.): "For the past 19 years... Muad\'Dib has conquered a thousand worlds."'},
];

export const episode: Episode = {
  slug: 'dune-part-three-review',
  film: 'Dune: Part Three',
  year: 2026,
  title: 'Dune 3 Is Not Equal to Dune Messiah? (Spoilers)',
  source: SRC.fin.file,
  next: 'Avengers: Doomsday, our review',
  screen: 'full',
  sources: SOURCES,
  standalone: {
    kicker: 'Our review (spoilers)',
    tagline: 'See you at the movies',
    nextLabel: 'Watch next',
    line: 'Also from us: our Avengers: Doomsday review.',
    lineHi: 'यह भी देखें: Avengers: Doomsday का हमारा review.',
    owner: 'Legendary Pictures and Warner Bros.',
    notAffiliated: 'Legendary, Warner Bros. or the Herbert estate',
    accent: '#ffb347',
    glow: '#8a4b12',
  },
  captionText: {},
  youtube: {
    description: "Is Dune: Part Three really Dune Messiah? Our spoiler review: the curse of the third film, the hype after Part Two, the first reactions, what book readers will miss (Paul's blindness, the walk into the desert, Hayt and Bijaz, Alia), Hans Zimmer's new score, our score, and what comes after: God Emperor of Dune.",
    hashtags: ['DunePartThree', 'DuneMessiah', 'MovieReview'],
    tags: ['dune part three review', 'dune part three', 'dune 3 review', 'dune messiah', 'dune part three spoilers', 'dune part three vs book', 'dune messiah book vs movie', 'god emperor of dune', 'denis villeneuve', 'timothee chalamet', 'zendaya', 'hans zimmer dune', 'frank herbert', 'dune part three ending explained', 'movie idiots'],
    hi: {
      title: 'Dune 3 Is Not Equal to Dune Messiah? (Spoilers)',
      description: 'क्या Dune: Part Three सच में Dune Messiah है? हमारा spoiler review: तीसरी film का curse, Part Two के बाद का hype, पहले reactions, book पढ़ने वालों को क्या खलेगा (Paul का अंधापन, desert में चले जाना, Hayt और Bijaz, Alia), Hans Zimmer का नया score, हमारा score, और आगे क्या: God Emperor of Dune.',
    },
  },
  musicCredit: '"Golden Hour", original music made for Movie Idiots. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0). Orchestral samples: VSCO 2 Community Edition by Versilian Studios and Simon Dalzell.',
  footageCredit: 'Trailer clips for commentary: Dune: Part Three Official Teaser, Official Trailer and Final Trailer; Dune: Part Two Official Trailers 2 and 3; Dune Official Main Trailer (Warner Bros. on YouTube). Film clips: Dune (2021) and Dune: Part Two (2024). All Warner Bros. Pictures / Legendary Pictures. Stills, posters and book covers for commentary: Dune (2021), Dune: Part Two (2024), Dune: Part Three (2026), The Dark Knight Rises (2012), The Godfather Part III (1990), X-Men: The Last Stand (2006), The Matrix Revolutions (2003), Dune Messiah (1969) and God Emperor of Dune (1981).',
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
    {clip: 'forgive'},

    {chapter: 'Cold open', say: "If you've read Dune Messiah, this movie is going to hurt. Dune: Part Three is the weakest film in Denis Villeneuve's trilogy. Critics gave the first one eighty three percent, Part Two ninety two, and this one seventy seven.", shots: [{broll: 'paulShaved'}, {image: 'book-messiah', at: 'Messiah'}, {broll: 'paulProfile', at: 'weakest'}, {card: 'numbers', items: [{value: '83%', label: 'Dune (2021)'}, {value: '92%', label: 'Dune: Part Two'}, {value: '77%', label: 'Dune: Part Three'}], at: 'Critics'}]},

    {say: "I've seen it. Heavy spoilers from here. We'll talk about the curse of the third film, the hype, what book readers will miss, and my score.", shots: [{broll: 'cityMist'}, {mascot: {pose: 'point', expression: 'wink', bubble: 'Spoilers!'}, at: 'Heavy'}, {broll: 'legions3', at: 'curse'}, {broll: 'chaniStorm', at: 'book'}]},

    {say: 'This is Dune: Part Three.', shots: [{card: 'title'}]},

    {chapter: 'The curse of part three', say: "Third films have a habit. The Dark Knight got ninety four percent on Rotten Tomatoes. The Dark Knight Rises got eighty seven. The Godfather Part Two, ninety six. Part Three, sixty eight. X2, eighty five. The Last Stand, fifty six. The Matrix Reloaded, seventy three. Revolutions, thirty four.", shots: [{broll: 'throneSteps'}, {evidence: {kind: 'claim', title: 'Part threes score lower than part twos.', diagram: {type: 'table', columns: ['Part two', 'Part three'], rows: [{label: 'Batman (Nolan)', cells: ['94%', '87%'], at: 'Dark'}, {label: 'The Godfather', cells: ['96%', '68%'], at: 'Godfather'}, {label: 'X-Men', cells: ['85%', '56%'], at: 'X2'}, {label: 'The Matrix', cells: ['73%', '34%'], at: 'Matrix'}, {label: 'Dune', cells: ['92%', '77%'], at: 'Revolutions'}]}}, at: 'Dark', over: 'cityMist'}]},

    {say: "Part two is where a story gets to explode. Part three has to land it, and landing is harder than taking off. For me, this is the Dark Knight Rises of Dune. The first was good. The second was epic. The third is a letdown.", shots: [{broll: 'paulBlast'}, {broll: 'harvesterDay'}, {broll: 'wormRide', at: 'explode'}, {broll: 'paulMoon', at: 'land'}, {mascot: {pose: 'present', expression: 'skeptic', bubble: 'The Dune Knight Rises'}, at: 'For'}, {image: 'poster-dune', at: 'first'}, {image: 'poster-part-two', at: 'second'}, {image: 'poster-theatrical', at: 'third'}]},

    {chapter: 'The hype', say: "And the hype was huge. The first film made four hundred eleven million dollars and won six Oscars. Part Two made seven hundred fifteen million dollars worldwide and got an A CinemaScore. Then the cast list kept growing.", shots: [{image: 'still-worm-army'}, {card: 'numbers', items: [{value: '$411M', label: 'Dune (2021), worldwide'}, {value: '6', label: 'Oscars for Dune (2021)'}], at: 'four'}, {card: 'numbers', items: [{value: '$715M', label: 'Dune: Part Two, worldwide'}, {value: 'A', label: 'Part Two CinemaScore'}], at: 'Part'}, {broll: 'paulCrowd', at: 'cast'}]},

    {say: "Robert Pattinson as Scytale, the shape-shifter. Anya Taylor-Joy as Alia, Paul's sister. Jason Momoa back from the dead, as Hayt, a clone of Duncan Idaho. And Paul and Chani's twins, played by Nakoa-Wolf Momoa and Ida Brooke.", shots: [{broll: 'scytaleNav'}, {broll: 'walker', at: 'Anya'}, {broll: 'paulHood'}, {broll: 'harvesterWorm'}, {broll: 'hayt', at: 'Jason'}, {broll: 'letoBlood'}, {broll: 'duncanFight', at: 'clone'}, {broll: 'embrace', at: 'twins'}, {broll: 'jessicaRun'}]},

    {say: "The bet got bigger behind the camera too. The budget was between two hundred fifty and two hundred seventy million dollars. Villeneuve shot most of it on sixty five millimetre film, in Budapest, Abu Dhabi, Iceland and Norway, with a new cinematographer, Linus Sandgren.", shots: [{broll: 'heighliner'}, {card: 'numbers', items: [{value: '$250-270M', label: 'Budget (Wikipedia)'}, {value: '65mm', label: 'Shot mostly on film'}], at: 'budget'}, {broll: 'paulDesert', at: 'Budapest'}, {broll: 'fleet', at: 'cinematographer'}]},

    {say: "Even the title caused a fight. When Warner Bros. called it Dune: Part Three, one fan wrote that it was a terrible title. In India, it had the biggest day one of the franchise, about five crore net, even with Doomsday in the same week. Part Two made under three crore on its first day here. And this film's IMAX pre-sales alone beat Part Two's first two days.", shots: [{broll: 'escape'}, {broll: 'harvestNight'}, {broll: 'emperorF2'}, {evidence: {kind: 'quote', text: 'I am sorry, but that is a terrible title', who: 'A fan on X', source: 'via The Independent, July 2025'}, at: 'terrible', over: 'statue'}, {card: 'numbers', items: [{value: '₹5.03 cr', label: 'India day 1 net, early (Filmibeat)'}, {value: '₹2.75 cr', label: 'Part Two, India day 1 net (Sacnilk)'}], at: 'India'}, {broll: 'southCrowd', at: 'IMAX'}]},

    {chapter: 'First reactions', say: "Then the reviews arrived, on the ninth of December. It opened at seventy three percent on Rotten Tomatoes. Some critics loved it. Total Film called it the best conclusion to a trilogy this side of The Lord of the Rings.", shots: [{broll: 'chaniBattle'}, {broll: 'letoTalk'}, {broll: 'caladanCliff'}, {card: 'numbers', items: [{value: '73%', label: 'Rotten Tomatoes on day one'}], at: 'seventy'}, {evidence: {kind: 'quote', text: 'the best conclusion to a trilogy this side of The Lord of the Rings', who: 'Total Film', source: 'December 2026'}, at: 'Total', over: 'legions3'}]},

    {say: "Others didn't. Variety's Guy Lodge called it a doomy, heavy monolith of a movie, with a stubbornly opaque plot. And AZFamily's Hunter Norris put it best: a bit of a mess narratively, but a mess executed in a most spectacular fashion.", shots: [{broll: 'palace'}, {evidence: {kind: 'quote', text: 'a doomy, heavy monolith of a movie', who: 'Guy Lodge', role: 'Variety', source: '10 Dec 2026'}, at: 'Variety', over: 'palace'}, {evidence: {kind: 'quote', text: "a bit of a mess narratively, but it's a mess executed in a most spectacular fashion", who: 'Hunter V Norris', role: 'AZFamily', source: '10 Dec 2026'}, at: 'AZFamily', over: 'ships3'}]},

    {say: "IGN called it a grand if flawed finale. Critic David Ehrlich liked how it turns Messiah into a heist movie, but only for the first act. After that, he says, it fully betrays the trilogy's sense of scale.", shots: [{evidence: {kind: 'quote', text: 'grand if flawed finale', who: 'IGN', role: 'Review', source: 'December 2026'}, over: 'wormOff'}, {broll: 'scytaleNav', at: 'heist'}, {mascot: {pose: 'shrug', expression: 'skeptic', bubble: 'Only act one?'}, at: 'only'}, {broll: 'procession', at: 'betrays'}, {broll: 'thufir'}, {broll: 'gomJabbar'}]},

    {say: "Slashfilm's Chris Evangelista called it massive and awe-inspiring, but an unsatisfying conclusion. Empire went the other way: the trilogy's weirdest, trippiest, most heartfelt chapter. Even fans cooled a little. The audience score is ninety percent, down from ninety five for Part Two. Metacritic tells the same story: seventy nine for Part Two, sixty seven for this one.", shots: [{evidence: {kind: 'quote', text: 'unsatisfying conclusion', who: 'Chris Evangelista', role: '/Film', source: '10 Dec 2026'}, over: 'arrivalShip'}, {evidence: {kind: 'quote', text: 'weirdest, trippiest, most heartfelt chapter', who: 'Empire', role: 'Review', source: 'December 2026'}, at: 'Empire', over: 'spiceAir'}, {card: 'numbers', items: [{value: '95%', label: 'Part Two, audience (Popcornmeter)'}, {value: '90%', label: 'Part Three, audience (Popcornmeter)'}], at: 'audience'}]},

    {say: "The box office is fine, not huge. Forty million dollars on its first day in America, and ninety two million worldwide by the next day, in the same week as Avengers: Doomsday.", shots: [{broll: 'crowdSunset'}, {broll: 'leto'}, {broll: 'reverend'}, {card: 'numbers', items: [{value: '$40M', label: 'US, first day (The Numbers)'}, {value: '$92.4M', label: 'Worldwide by 19 Dec'}], at: 'Forty'}]},

    {chapter: 'Not Dune Messiah', say: "Book fans had a problem before the movie even came out. Villeneuve said it himself: it's such a free adaptation that calling it Dune Messiah would have been dishonest. He also said, when you adapt, you kill.", shots: [{image: 'book-messiah'}, {evidence: {kind: 'quote', text: "It's such a free adaptation that I felt it would have been dishonest to call the movie Dune Messiah.", who: 'Denis Villeneuve', role: 'Director', source: 'Time, via Dark Horizons'}, at: 'Villeneuve', over: 'paulProfile'}, {evidence: {kind: 'quote', text: 'When you adapt, you kill.', who: 'Denis Villeneuve', role: 'Director', source: 'via TBreak'}, at: 'when', over: 'forest'}]},

    {say: "Dune has burned adapters before. David Lynch's film in nineteen eighty four made about thirty one million dollars in North America, and Lynch largely disowned it. And Messiah is the hard one. Herbert once said charismatic leaders ought to come with a warning label on their forehead: may be dangerous to your health. Villeneuve says Herbert was disappointed when readers saw Paul as a hero. Messiah is where that warning comes due. Paul is now an emperor, and his holy war has spread across the stars.", shots: [{broll: 'arrival'}, {image: 'lynch-keyart', at: 'Lynch'}, {broll: 'paulThrone', at: 'Messiah'}, {evidence: {kind: 'quote', text: 'charismatic leaders ought to come with a warning label on their forehead', who: 'Frank Herbert', role: 'Author', source: 'interview, via Open'}, at: 'Herbert', over: 'worship'}, {broll: 'greatMan', at: 'Villeneuve'}, {broll: 'fremenWar', at: 'Paul'}, {broll: 'fremenArrive'}]},

    {clip: 'redemption'},

    {say: "In the book, Paul has ruled for twelve years. The film jumps further.", shots: [{broll: 'throneRoom'}, {broll: 'chaniSmile'}, {broll: 'paulSouth'}]},

    {clip: 'conquered'},

    {say: "Nineteen years, seven more than the book. And Chani changes a lot. In the book she's quiet, and she dies giving birth, after Irulan secretly feeds her contraceptives. Variety says the film significantly beefed her up. And the Fremen who turn against Paul in the book? The film folds that rebellion into Chani's story.", shots: [{broll: 'chaniStorm'}, {broll: 'caladan'}, {image: 'still-p3-chani', at: 'quiet'}, {broll: 'chaniHug', at: 'Irulan'}, {broll: 'harvestNight'}, {evidence: {kind: 'quote', text: 'significantly beefed up', who: 'Guy Lodge', role: 'Variety', source: 'on Chani, 10 Dec 2026'}, at: 'Variety', over: 'chaniStorm'}, {broll: 'fremenArmy3', at: 'Fremen'}, {image: 'poster-paul-chani', at: 'folds'}]},

    {clip: 'oppressor'},

    {say: "The family is older too. Alia is about fifteen in the book. Here she's an adult. And the twins, who are only born at the end of the book, are already children in the film.", shots: [{broll: 'walker'}, {broll: 'attackF1'}, {broll: 'emperorF2'}, {broll: 'jessica1'}, {broll: 'dunesKiss'}, {broll: 'embrace', at: 'twins'}, {broll: 'sardaukar'}, {mascot: {pose: 'think', expression: 'neutral', bubble: 'Aged up'}, at: 'children'}]},

    {chapter: 'What it left out', say: "Now my biggest problem. In the book, a stone burner blinds Paul. But he still walks, fights and recognises people, because he leans on his visions so hard that he has to see the future of every single second just to see the present. That's how, in the book, a blind Paul can still kill Scytale with a knife to the eye. The film never explains that properly.", shots: [{broll: 'paulFace2'}, {broll: 'paulFremen'}, {broll: 'shipsFire', at: 'stone'}, {broll: 'guildEnvoys'}, {broll: 'paulStep', at: 'walks'}, {broll: 'battle3'}, {broll: 'paulThinks', at: 'visions'}, {broll: 'emperor'}, {broll: 'harvesterWorm'}, {broll: 'arrivalShip'}, {broll: 'spiceAir'}, {mascot: {pose: 'facepalm', expression: 'skeptic', bubble: 'Explain it!'}, at: 'film'}]},

    {say: "And the ending. In the book, Fremen law says the blind must walk into the desert. So Paul does. That walk is the heart of Messiah. Here, it feels like a side note.", shots: [{broll: 'duneWide'}, {broll: 'harvesterDay'}, {broll: 'paulSun', at: 'Paul'}, {broll: 'duneWide2', at: 'heart'}, {mascot: {pose: 'shrug', expression: 'sad', bubble: 'A side note?'}, at: 'Here'}]},

    {say: "There's more they could have added easily. Bijaz, the Tleilaxu dwarf who plants a hidden order in Hayt to kill Paul. Hayt fighting that order, and getting Duncan's memories back. Scytale's offer to bring Chani back as a clone is in the film. But Alia's slide toward Abomination mostly happens off screen.", shots: [{broll: 'haytDark'}, {broll: 'jessicaRun'}, {broll: 'letoBlood'}, {broll: 'hayt', at: 'Hayt'}, {broll: 'attackFire'}, {broll: 'paulFace1'}, {broll: 'duncanPaul', at: "Duncan's"}, {broll: 'scytaleNav', at: 'Scytale'}, {broll: 'walker', at: 'Alia'}, {broll: 'feydFight'}, {mascot: {pose: 'think', expression: 'skeptic', bubble: 'Off screen?'}, at: 'off'}]},

    {chapter: 'The sound', say: "Even the music changed. Hans Zimmer is back, and Variety calls it an orchestral-industrial score. Zimmer reportedly said only small parts of the old themes would come back. You can hear it. Zimmer recorded it with sixty five to seventy players, and AZFamily says he takes some distinct risks. To me, it's weaker than Part Two's music.", shots: [{broll: 'legions3'}, {evidence: {kind: 'quote', text: "Hans Zimmer's orchestral-industrial score", who: 'Guy Lodge', role: 'Variety', source: '10 Dec 2026'}, at: 'Variety', over: 'ships3'}, {broll: 'chaniShout', at: 'Part'}, {broll: 'paulDesert'}, {broll: 'paulThrone'}, {broll: 'paulMoon', at: 'weaker'}]},

    {say: "The new story is unique, I'll give it that. Villeneuve says it's about a separation, a divorce. But for a lot of viewers, I think it's off-putting.", shots: [{broll: 'chaniHug'}, {evidence: {kind: 'quote', text: 'the idea of a separation, the idea of a divorce', who: 'Denis Villeneuve', role: 'Director', source: 'Empire, via Cosmic Book News'}, at: 'Villeneuve', over: 'chaniHug'}, {broll: 'forest', at: 'off-putting.'}]},

    {say: "And the second half loses steam. I'm not alone there. AZFamily says Alia and Scytale get lost in the weeds in the second half. Variety says the characters are numbed, along with the dynamics between them. And New York Magazine's Alison Willmore says the actors are left struggling to register.", shots: [{broll: 'paulArmyFire'}, {evidence: {kind: 'quote', text: 'get lost in the weeds in the second half', who: 'Hunter V Norris', role: 'AZFamily', source: 'on Alia and Scytale, 10 Dec 2026'}, at: 'AZFamily', over: 'walker'}, {evidence: {kind: 'quote', text: 'the characters are numbed, along with the dynamics between them', who: 'Guy Lodge', role: 'Variety', source: '10 Dec 2026'}, at: 'Variety', over: 'chaniWalk'}]},

    {chapter: 'My take', say: "So, my score: seven and a half out of ten. It's the weakest of the Dune films. It loses steam, it strays from the book, and it skips ideas that would have made the plot better with very little work.", shots: [{mascot: {pose: 'present', expression: 'neutral', bubble: '7.5/10'}}, {card: 'score', score: '7.5', reasons: ['Great casting', 'A unique new story'], cons: ['Loses steam', 'Strays from the book', "Paul's blindness and the desert walk wasted"], at: 'seven'}, {broll: 'paulProfile', at: 'skips'}]},

    {chapter: 'What comes next', say: "And after this? Herbert's next books go further. In God Emperor of Dune, Paul's son, Leto the second, becomes part human, part sandworm, and rules for three and a half thousand years. Nobody has ever filmed it. Villeneuve says he won't make it himself, but someone else could.", shots: [{broll: 'wormOff'}, {broll: 'armyField'}, {image: 'book-god-emperor', at: 'God'}, {broll: 'embrace', at: 'son'}, {broll: 'fremenWar'}, {broll: 'duneWide2'}, {broll: 'duncanPaul'}, {broll: 'paulHood'}, {evidence: {kind: 'quote', text: 'I will not do it myself, but it could happen with someone else.', who: 'Denis Villeneuve', role: 'Director', source: 'via Digital Trends, 2024'}, at: 'Villeneuve', over: 'wormOff'}]},

    {say: "Did the movie match the book for you? Tell us in the comments, fellow idiots. And watch our Avengers: Doomsday review next.", shots: [{broll: 'crowdSunset'}, {broll: 'shipsFire'}, {mascot: {pose: 'wave', expression: 'happy', bubble: 'Book or film?'}, at: 'Tell'}, {card: 'next', at: 'watch'}]},
    {hold: 22, shots: [{card: 'endscreen'}]},
  ],
};

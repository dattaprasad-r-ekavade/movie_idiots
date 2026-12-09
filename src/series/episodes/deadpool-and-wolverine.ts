// Road to Doomsday: Deadpool & Wolverine (2024). English long-form, 1920x1080, full-frame footage.
// Script: projects/series/deadpool-and-wolverine/script-draft.md (Codex draft, Claude rewrite, independent review applied,
// opening and credits checked against the owner's copy of the film, 7 Dec 2026).
// Owner (7 Dec 2026): take 9/10 "pure insanity in a good way; the pairing and the tribute to the Fox era make it work";
// weak spot "the villains were not hyped enough, bad Wolverine's world-ending reason was flimsy"; all opinion lines
// approved; thumbnail "Deadpool looking at Wolverine" + "WORKING TILL YOU'RE 90" (paid off by the 01:30:47 clip);
// "go" to voice and render.
// Footage: the owner's copy of the film (picks: projects/series/deadpool-and-wolverine/picks.json, snap.py) and the
// official Logan trailer (20th Century Studios), muted, 6 s or less.
import type {Clip, Episode} from '../types';

const M = 'D:/Movies/MCU/';
const SRC: Record<string, {file: string}> = {
  dw: {file: M + 'Deadpool & Wolverine (2024).mkv'},
  lg: {file: M + 'Trailers/X-Men/20161020 - Logan ｜ Official Trailer [HD] ｜ 20th Century FOX [Div0iP65aZo].mp4'},
};
const tc = (s: number) => new Date(Math.round(s * 1000)).toISOString().slice(11, 23);
/** Dark shots are lifted. */
const GAMMA: Record<string, number> = {dwGambit: 1.35, dwGambit2: 1.3, dwElektra: 1.35, dwElektra2: 1.4, dwLaura: 1.45, dwLaura2: 1.45, dwLogan: 1.35, paradox: 1.3, tvaGrab: 1.3, aftermath: 1.45, wadeSad: 1.2, party: 1.15, yellowLogan: 1.25, gambitLine: 1.35};
const lifted = (clips: Record<string, Clip>) => Object.fromEntries(Object.entries(clips).map(([id, c]) => [id, GAMMA[id] ? {...c, gamma: GAMMA[id]} : c]));
/** Muted b-roll, or a dialogue clip when `line` is given. Times are seconds in the source. */
const cut = (src: string, from: number, to: number, line?: string): Clip => ({from: tc(from), to: tc(to), source: SRC[src].file, ...(line ? {line} : {broll: true})});

const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/Deadpool_%26_Wolverine', note: 'Development (Fox deal, Reynolds meeting Marvel in Oct 2019, Levy in Mar 2022, Jackman in Aug 2022), filming and strike, cast, plot, box office, reception, budget and tax-filing cost.'},
  {url: 'https://www.theringer.com/2024/07/19/marvel/shawn-levy-interview-deadpool-and-wolverine-mcu', note: 'Shawn Levy: ideas "instantly crystallized" after Jackman\'s call; the decision was Jackman\'s own.'},
  {url: 'https://au.variety.com/2024/film/features/shawn-levy-deadpool-and-wolverine-spoilers-cameos-16778/', note: 'Levy on the cameos: Blade "not going for a joke", Tatum\'s Gambit, the Cavill variant, Sabretooth, Juggernaut (Aaron Reed), rumours that were "never true".'},
  {url: 'https://www.inverse.com/entertainment/deadpool-and-wolverine-shane-reid-editor-interview', note: 'Editor Shane Reid: "Bye Bye Bye" chosen over Kenny Loggins and ZZ Top; every opening credit in a bone.'},
  {url: 'https://www.the-numbers.com/movie/Deadpool-and-Wolverine-(2024)', note: 'Domestic opening $211.4 million; worldwide $1,338,073,645.'},
  {url: 'https://au.variety.com/2024/film/box-office/deadpool-wolverine-box-office-sixth-biggest-debut-history-16554', note: 'Sixth-biggest domestic opening at the time.'},
  {url: 'https://sacnilk.com/quicknews/Deadpool__Wolverine_2024_Box_Office_Collection_Day_17', note: 'India: ₹126.85 crore net after 17 days (Sacnilk).'},
  {url: 'https://www.rottentomatoes.com/m/deadpool_and_wolverine', note: 'Tomatometer 77%, Audience Score 94%.'},
  {url: 'https://nerdist.com/article/dafne-keen-logan-x-23-laura-returns-in-deadpool-wolverine-final-trailer-cameo/', note: 'Dafne Keen returns as Laura / X-23.'},
  {url: 'https://kotaku.com/deadpool-and-wolverine-credits-fox-marvel-goodbye-1851611168', note: 'The end-credits montage of Fox Marvel films set to "Good Riddance"; read as a farewell to the Fox era.'},
  {url: 'https://movies.disney.com/avengers-doomsday', note: 'Disney\'s Avengers: Doomsday page lists Channing Tatum as Gambit.'},
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Doomsday', note: 'Doomsday: conflicting reports on Reynolds; Reynolds and Jackman credited with additional literary material; Feige on Gambit\'s role.'},
];

export const episode: Episode = {
  slug: 'deadpool-and-wolverine',
  film: 'Deadpool & Wolverine',
  year: 2024,
  title: 'Deadpool & Wolverine: Working Till You\'re 90 | Road to Doomsday',
  source: SRC.dw.file,
  next: 'Captain America: Brave New World',
  screen: 'full',
  sources: SOURCES,
  captionText: {'T V A': 'TVA', 'N Sync': 'NSYNC', 'Mac-FAD-yen': 'Macfadyen'},
  youtube: {
    description: "In Logan, Wolverine died. Seven years later, Deadpool digs him up. This episode argues why Deadpool & Wolverine works: the pairing, and the tribute to Fox's Marvel era. Hugh Jackman's phone call that rescued the film, the anchor-being story in two minutes, the Void cameos, the \"Bye Bye Bye\" opening, the box office, the credits goodbye to Fox, and the one confirmed link to Avengers: Doomsday.",
    hashtags: ['DeadpoolAndWolverine', 'AvengersDoomsday', 'RoadToDoomsday'],
    tags: ['deadpool and wolverine', 'deadpool & wolverine', 'deadpool 3', 'hugh jackman', 'ryan reynolds', 'wolverine', 'deadpool', 'gambit', 'channing tatum', 'cassandra nova', 'fox marvel', 'x-men', 'avengers doomsday', 'road to doomsday', 'mcu', 'marvel', 'deadpool and wolverine explained', 'deadpool and wolverine review', 'bye bye bye', 'movie idiots'],
    hi: {
      title: 'Deadpool & Wolverine: 90 साल तक काम? | Road to Doomsday',
      description: 'Logan में Wolverine मर गया. सात साल बाद Deadpool उसे खोद निकालता है. इस episode में: Hugh Jackman का phone call जिसने film बचाई, anchor being की कहानी, Void के cameos, "Bye Bye Bye" opening, box office, credits में Fox को अलविदा, और Avengers: Doomsday से इकलौता confirmed link.',
    },
  },
  musicCredit: '"Golden Hour", original music made for Movie Idiots. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0). Orchestral samples: VSCO 2 Community Edition by Versilian Studios and Simon Dalzell.',
  footageCredit: 'Film clips for commentary: Deadpool & Wolverine (2024), Marvel Studios / 20th Century Studios. Trailer, muted: Logan (2017) official trailer, 20th Century Studios.',
  clips: lifted({
    // dialogue clips (film audio + subtitle)
    notDead: cut('dw', 75.4, 78.1, 'Wolverine is not dead.'),
    bones: cut('dw', 219.9, 223.0, 'There are two hundred and six bones in the human body.'),
    anchor: cut('dw', 1393.9, 1397.7, 'An Anchor Being is an entity of such vital importance that when they die...'),
    cavillLine: cut('dw', 1812.40, 1815.36, 'The Cavillrine. The legends are true.'),
    worst: cut('dw', 1985.0, 1989.8, '...brought me the worst Wolverine! / What do you mean, the worst one?'),
    cassandraLine: cut('dw', 2784.4, 2787.4, "Charles Xavier's twin, Cassandra Nova."),
    gambitLine: cut('dw', 4081.5, 4083.0, 'They call me the Gambit.'),
    ninety: cut('dw', 5447.60, 5451.30, "Fox killed him. / Disney brought him back. They're going to make him do this 'til he's 90."),
    b15line: cut('dw', 6955.8, 6960.2, "I have a feeling your work is only just getting started. / Till you're 90."),
    // Logan trailer (muted)
    lgLogan: cut('lg', 44.58, 47.68),
    lgForest: cut('lg', 95.05, 100.48),
    // film b-roll (muted), snapped to shots
    snow: cut('dw', 95.4, 101.0), dig: cut('dw', 105.4, 111.0), grave: cut('dw', 129.4, 135.0), skull: cut('dw', 145.6, 150.1),
    tvaSquad: cut('dw', 208.3, 210.2), fight1: cut('dw', 238.90, 240.69), fight2: cut('dw', 261.4, 262.5), fight3: cut('dw', 282.6, 287.3),
    fight4: cut('dw', 299.03, 301.10), fight5: cut('dw', 316.80, 318.84), fight6: cut('dw', 333.60, 335.94), fightEnd: cut('dw', 392.2, 397.8),
    wadeSad: cut('dw', 929.0, 931.1), party: cut('dw', 959.6, 964.3), party2: cut('dw', 974.1, 976.0), tvaGrab: cut('dw', 1037.2, 1042.8),
    paradox: cut('dw', 1101.2, 1106.7), paradox2: cut('dw', 1177.2, 1182.8), realityDies: cut('dw', 1385.3, 1386.8),
    timeRipper: cut('dw', 1526.1, 1528.0), timeRipper2: cut('dw', 1533.3, 1536.8), variants: cut('dw', 1698.1, 1701.9), variants2: cut('dw', 1759.10, 1760.89),
    yellowLogan: cut('dw', 1947.6, 1952.3), paradoxReject: cut('dw', 1989.8, 1994.3), pairArgue: cut('dw', 2048.8, 2051.3),
    voidPyramids: cut('dw', 2563.70, 2567.87), void: cut('dw', 2587.6, 2592.4), voidWide: cut('dw', 2618.58, 2621.90), sabretooth: cut('dw', 2474.1, 2475.9),
    juggernaut: cut('dw', 2721.35, 2723.00), cassandra: cut('dw', 2788.0, 2791.9), johnny: cut('dw', 2814.0, 2816.1), blade: cut('dw', 3129.20, 3130.74),
    blade2: cut('dw', 3137.2, 3142.8), dogpool: cut('dw', 3487.2, 3491.0),
    ripper2: cut('dw', 6571.1, 6572.9), ripperGlow: cut('dw', 6703.38, 6705.00), loganYell: cut('dw', 6714.6, 6717.5), ripperSpin: cut('dw', 6725.90, 6729.61),
    aftermath: cut('dw', 6845.2, 6850.8), paradoxArrest: cut('dw', 6834.3, 6837.7), b15: cut('dw', 6799.1, 6801.0),
    credits1: cut('dw', 7235.2, 7236.9), credits2: cut('dw', 7273.2, 7278.8), credits3: cut('dw', 7315.2, 7316.8), credits4: cut('dw', 7354.2, 7357.7),
    variants3: cut('dw', 1718.33, 1721.28), variants4: cut('dw', 1739.68, 1742.13), dogpool2: cut('dw', 3495.68, 3499.01), juggernaut2: cut('dw', 2730.88, 2732.83),
    tva2: cut('dw', 203.14, 205.35), fight7: cut('dw', 266.88, 270.25), fight8: cut('dw', 349.54, 352.87), fight9: cut('dw', 365.14, 370.74), credits5: cut('dw', 7296.02, 7300.48), party3: cut('dw', 984.05, 986.0),
    dwHug: cut('dw', 2604.26, 2606.07), dwGroup: cut('dw', 2814.85, 2817.03), dwVoid: cut('dw', 2903.77, 2906.41), dwCassandra: cut('dw', 2933.7, 2936.52),
    dwVoid2: cut('dw', 2944.23, 2946.95), dwYellow: cut('dw', 2951.07, 2953.29), dwGambit: cut('dw', 4094.0, 4097.22), dwElektra: cut('dw', 4209.87, 4211.38),
    dwGambit2: cut('dw', 4222.17, 4226.27), dwElektra2: cut('dw', 4329.28, 4331.41), dwLaura: cut('dw', 4447.7, 4453.3), dwLaura2: cut('dw', 4462.7, 4468.3),
    dwLogan: cut('dw', 4537.7, 4541.79),
  }),
  beats: [
    {clip: 'notDead'},

    {chapter: 'Cold open', say: 'In Logan, Wolverine died. Seven years later, Deadpool opens his movie in the snow of North Dakota, digging up the one and only Wolverine.', shots: [{broll: 'lgForest'}, {broll: 'lgLogan', at: 'Wolverine'}, {broll: 'snow', at: 'Seven'}, {broll: 'dig', at: 'snow'}, {broll: 'grave', at: 'digging'}]},

    {say: "That's Deadpool and Wolverine in one image. Pure insanity, in a good way. My claim today is that two things make it work: the pairing, and the tribute to the Fox era.", shots: [{mascot: {pose: 'present', expression: 'wink', bubble: 'Pure insanity'}}, {image: 'keyart-face-off', at: 'pairing'}, {broll: 'credits4', at: 'tribute'}]},

    {say: 'This is Deadpool and Wolverine.', shots: [{card: 'title'}]},

    {chapter: 'The phone call', say: "Disney's deal for Fox closed in March twenty nineteen, and the Marvel-based Fox projects were put on hold. Deadpool was one of them. Even Wade jokes about it in the film's first minute.", shots: [{image: 'poster-theatrical'}, {broll: 'skull', at: 'Deadpool'}, {broll: 'dig', at: 'Wade'}]},

    {say: "Ryan Reynolds met Marvel Studios that October. Kevin Feige called him an idea machine. But one idea was turned down in that same meeting: a Wolverine pitch.", shots: [{image: 'portrait-ryan-reynolds', caption: 'Ryan Reynolds'}, {image: 'portrait-kevin-feige', caption: 'Kevin Feige', at: 'Kevin'}, {broll: 'lgLogan', at: 'Wolverine'}]},

    {say: 'So the film drifted for three years. New writers arrived in twenty twenty. A director, Shawn Levy, came in March twenty twenty two. Still no clear idea.', shots: [{broll: 'wadeSad'}, {broll: 'party3'}, {image: 'portrait-shawn-levy', caption: 'Shawn Levy', at: 'Shawn'}, {broll: 'party', at: 'Still'}]},

    {say: 'In August twenty twenty two, Hugh Jackman called Reynolds and asked to be in it.', shots: [{image: 'portrait-hugh-jackman', caption: 'Hugh Jackman'}, {image: 'keyart-pair', at: 'asked'}]},

    {say: "Levy says that before the call they were still hashing out possible ideas. Within a day, everything instantly crystallized. Wolverine gave the film its why, and Levy stresses the decision was Jackman's own.", shots: [{image: 'portrait-shawn-levy', caption: 'Shawn Levy'}, {evidence: {kind: 'quote', text: 'instantly crystallized', who: 'Shawn Levy', role: 'Director', source: 'The Ringer, 2024'}, at: 'Within', over: 'yellowLogan'}, {broll: 'dwYellow', at: 'Wolverine'}, {broll: 'variants3'}, {broll: 'dwLogan', at: 'decision'}]},

    {say: "That's the first proof of the pairing. Without Logan, this was a Deadpool sequel. With him, it was a movie. And the film knows exactly what it did.", shots: [{broll: 'dwYellow'}, {broll: 'pairArgue', at: 'Without'}, {broll: 'dwHug', at: 'With'}, {mascot: {pose: 'point', expression: 'happy', bubble: 'Meta'}, at: 'film'}]},

    {clip: 'ninety'},

    {say: "The strikes still got in the way. Filming began in London in May twenty twenty three and stopped in July for the actors' strike. It restarted in November, and the release moved from May to July twenty twenty four.", shots: [{broll: 'fightEnd'}, {card: 'steps', title: 'The long road', items: [{year: '2019', text: 'Fox deal closes, project on hold'}, {year: '2022', text: 'Levy directs, Jackman calls'}, {year: '2023', text: 'Filming, stopped by the strike'}, {year: '2024', text: 'Released in July'}], at: 'Filming'}]},

    {chapter: 'The story', say: 'Wade has retired from heroics. He sells used cars. On his birthday the T V A takes him, and an agent called Mister Paradox explains the problem.', shots: [{broll: 'wadeSad'}, {broll: 'party2'}, {broll: 'party', at: 'birthday'}, {broll: 'tvaGrab', at: 'takes'}, {broll: 'paradox2', at: 'Mister'}]},

    {say: "Every universe has an anchor being. Wade's was Logan. Logan is dead, so Wade's world is dying, and Paradox wants to speed that up with a machine called the Time Ripper.", shots: [{broll: 'realityDies'}, {broll: 'paradox2'}, {broll: 'dwLogan', at: 'Logan'}, {broll: 'paradox', at: 'dying'}, {broll: 'timeRipper', at: 'machine'}, {broll: 'timeRipper2', at: 'Ripper'}]},

    {clip: 'anchor'},

    {say: "So Wade's best friend's death becomes a paperwork problem. Very T V A.", shots: [{broll: 'paradox2'}, {mascot: {pose: 'facepalm', expression: 'skeptic', bubble: 'Paperwork'}, at: 'paperwork'}]},

    {say: "Wade tries to bring the old Logan back. He can't. So he searches the multiverse for a replacement, and the one he brings back gets rejected. Paradox calls him the worst Wolverine in the multiverse.", shots: [{broll: 'grave'}, {broll: 'variants', at: 'searches'}, {broll: 'variants2', at: 'replacement'}, {broll: 'variants4'}, {broll: 'yellowLogan', at: 'rejected'}, {broll: 'paradoxReject', at: 'Paradox'}]},

    {clip: 'worst'},

    {say: "And that's the clever part. This isn't the Logan who died. He's someone else, wearing the yellow and blue suit from the comics and the cartoon.", shots: [{broll: 'dwYellow'}, {broll: 'yellowLogan', at: 'Logan'}, {image: 'keyart-pair', at: 'yellow'}]},

    {say: 'Paradox throws them both into the Void, a wasteland at the end of time, ruled by Cassandra Nova.', shots: [{broll: 'voidPyramids'}, {broll: 'dwVoid', at: 'wasteland'}, {broll: 'dwCassandra', at: 'Cassandra'}]},

    {chapter: 'The Void', say: "Cassandra is Charles Xavier's twin sister, played by Emma Corrin. Paradox is Matthew Mac-FAD-yen, whose role was kept secret when he was cast.", shots: [{broll: 'cassandra'}, {image: 'portrait-emma-corrin', caption: 'Emma Corrin', at: 'Emma'}, {image: 'portrait-matthew-macfadyen', caption: 'Matthew Macfadyen', at: 'Paradox'}, {broll: 'paradoxReject', at: 'secret'}]},

    {clip: 'cassandraLine'},

    {say: "The Void is where the film's Fox tribute stops being a gag and becomes the point.", shots: [{broll: 'voidWide'}, {image: 'still-void-team', at: 'tribute'}]},

    {say: "Chris Evans comes back. Not as Captain America. As Johnny Storm, the Human Torch, from Fox's Fantastic Four.", shots: [{broll: 'void'}, {broll: 'dwHug', at: 'Captain'}, {broll: 'voidWide', at: 'Johnny'}, {broll: 'johnny', at: 'Fantastic'}]},

    {say: "Wesley Snipes returns as Blade. Levy says they told Snipes this was not going for a joke, and his line about there only being one Blade was in the script.", shots: [{broll: 'blade2'}, {evidence: {kind: 'quote', text: 'not going for a joke', who: 'Shawn Levy', role: 'Director', source: 'Variety, 2024'}, at: 'Levy', over: 'blade2'}, {image: 'still-void-team', at: 'line'}]},

    {say: 'Jennifer Garner is back as Elektra. Dafne Keen returns as Laura, the girl from Logan.', shots: [{broll: 'dwElektra'}, {broll: 'dwElektra2', at: 'Elektra'}, {broll: 'dwLaura', at: 'Dafne'}, {broll: 'lgForest', at: 'girl'}]},

    {say: "Channing Tatum gets the best deal of all. He was once attached to a Gambit film at Fox that never got made. Here he finally plays him. Levy says he's obsessed with Tatum in the role, and that Tatum improvised much of his dialogue.", shots: [{image: 'portrait-channing-tatum', caption: 'Channing Tatum'}, {broll: 'dwGambit', at: 'Here'}, {broll: 'dwGambit2', at: 'Levy'}, {broll: 'dwGroup', at: 'improvised'}]},

    {clip: 'gambitLine'},

    {say: "Nobody understands a word Gambit says, and that's exactly why you love him.", shots: [{broll: 'dwGambit2'}, {mascot: {pose: 'shrug', expression: 'happy', bubble: 'Huh?'}, at: 'exactly'}]},

    {say: 'The cameos keep coming. Dogpool is played by a dog called Peggy, credited as Mary Puppins. Tyler Mane is back as Sabretooth, from the first X-Men film in two thousand. Juggernaut is Aaron Reed, from Free Guy, used instead of a computer-made Juggernaut.', shots: [{broll: 'dwGroup'}, {broll: 'dogpool', at: 'Dogpool'}, {broll: 'dogpool2'}, {broll: 'sabretooth', at: 'Tyler'}, {broll: 'blade'}, {broll: 'juggernaut', at: 'Juggernaut'}, {broll: 'juggernaut2'}, {broll: 'voidWide', at: 'instead'}]},

    {say: 'Henry Cavill plays a Wolverine variant. Levy says the idea was undeniable the moment Reynolds came up with the name.', shots: [{broll: 'variants'}, {broll: 'variants2', at: 'Levy'}, {broll: 'variants3'}]},

    {clip: 'cavillLine'},

    {say: "Before release, rumours flew. Taylor Swift. Ben Affleck back as Daredevil. Levy says none of it was true. Patrick Stewart said he'd been approached, and Levy later denied there were ever plans for him.", shots: [{image: 'portrait-shawn-levy', caption: 'Shawn Levy'}, {card: 'list', title: 'Rumoured, never happened', items: ['Taylor Swift', 'Ben Affleck as Daredevil', 'Patrick Stewart'], at: 'Taylor'}, {broll: 'dwVoid2', at: 'Patrick'}, {broll: 'dwVoid'}]},

    {say: 'Which brings us to the most insane part. It comes in the first five minutes.', shots: [{broll: 'snow'}, {mascot: {pose: 'point', expression: 'shock', bubble: 'Minute one'}, at: 'insane'}]},

    {chapter: 'The opening', say: "Right after the grave, T V A agents show up to arrest Wade. He has no weapon except Logan's skeleton.", shots: [{broll: 'tvaSquad'}, {broll: 'tva2'}, {broll: 'skull', at: 'arrest'}, {broll: 'fight1', at: 'skeleton'}]},

    {clip: 'bones'},

    {say: 'The fight that follows plays under the opening credits, to N Sync\'s "Bye Bye Bye".', shots: [{broll: 'fight2'}, {broll: 'fight7'}, {broll: 'fight3', at: 'opening'}, {broll: 'fight5', at: 'Bye'}]},

    {say: 'Editor Shane Reid says Reynolds first wanted a Kenny Loggins song. Reid swapped in ZZ Top. The choice then came down to Backstreet Boys or N Sync, and Reid says "Bye Bye Bye" was just perfect.', shots: [{broll: 'fight5'}, {card: 'steps', title: 'The opening song', items: [{year: '1', text: 'Kenny Loggins (Reynolds\'s pick)'}, {year: '2', text: 'ZZ Top'}, {year: '3', text: 'Backstreet Boys or NSYNC?'}, {year: '4', text: '"Bye Bye Bye"'}], at: 'Kenny'}, {broll: 'fight6', at: 'perfect'}]},

    {say: 'Look closely and every credit is inside a bone. A hit reveals the name.', shots: [{broll: 'fight4'}, {broll: 'fight8'}, {broll: 'fight6', at: 'hit'}]},

    {say: 'Most movies put their credits on black. This one puts them in a skeleton.', shots: [{broll: 'credits1'}, {broll: 'fight3', at: 'This'}, {broll: 'fight9'}]},

    {chapter: 'Did it sell?', say: 'It did. In America it opened to two hundred and eleven million dollars, at the time the sixth biggest opening ever there.', shots: [{broll: 'fightEnd'}, {card: 'numbers', items: [{value: '$211.4M', label: 'US opening'}, {value: '#6', label: 'Biggest US opening, at the time'}], at: 'opened'}]},

    {say: 'Worldwide it made one point three three eight billion dollars. Wikipedia lists it as the highest grossing R-rated film, and the second biggest film of twenty twenty four.', shots: [{card: 'numbers', items: [{value: '$1.338B', label: 'Worldwide'}, {value: '#1', label: 'R-rated film ever'}, {value: '#2', label: 'Film of 2024'}]}, {broll: 'dwYellow', at: 'second'}]},

    {say: "It wasn't cheap. The first reported budget was two hundred million dollars. Disney's tax filings later showed a gross cost of about five hundred and fifty seven million.", shots: [{broll: 'ripperSpin'}, {card: 'numbers', items: [{value: '$200M', label: 'First reported budget'}, {value: '$556.8M', label: 'Gross cost (tax filings)'}], at: 'first'}]},

    {say: 'In India it released with a Hindi version, and Sacnilk, the trade tracker, put it at about one hundred and twenty seven crore net in seventeen days.', shots: [{image: 'poster-theatrical'}, {card: 'numbers', items: [{value: '₹126.85 cr', label: 'India net, 17 days (Sacnilk)'}], at: 'Sacnilk'}]},

    {say: 'Critics were mixed on the details: seventy seven percent on Rotten Tomatoes, and fifty six on Metacritic. Audiences gave it ninety four percent, and an A on CinemaScore.', shots: [{card: 'numbers', items: [{value: '77%', label: 'Rotten Tomatoes critics'}, {value: '56', label: 'Metacritic'}], at: 'Critics'}, {card: 'numbers', items: [{value: '94%', label: 'Audience score'}, {value: 'A', label: 'CinemaScore'}], at: 'Audiences'}]},

    {chapter: 'The goodbye', say: "The biggest proof of the Fox tribute isn't a fight. It's the end credits.", shots: [{broll: 'aftermath'}, {broll: 'credits1', at: 'end'}]},

    {say: "Next to the scrolling names plays a montage of clips and behind-the-scenes footage from Fox's Marvel films. The X-Men sets. Deadpool. Wolverine. Blade. Daredevil. Elektra. All to Green Day's Good Riddance.", shots: [{broll: 'credits2'}, {broll: 'credits5'}, {broll: 'credits3', at: 'X-Men'}, {broll: 'credits4', at: 'Blade'}, {broll: 'credits2', at: 'Green'}]},

    {say: "Critics called it a farewell to the Fox era. One critic argued it smooths over that era's rougher edges.", shots: [{broll: 'credits3'}, {broll: 'credits1'}, {broll: 'credits4', at: 'One'}]},

    {say: "That's the second proof. The story gives the characters a goodbye. The credits give the people who made them one too.", shots: [{broll: 'loganYell'}, {broll: 'ripperGlow', at: 'story'}, {broll: 'ripper2'}, {broll: 'aftermath', at: 'credits'}]},

    {chapter: 'The Doomsday link', say: 'So what carries over into Avengers: Doomsday? One confirmed name.', shots: [{image: 'doom-teaser-poster'}, {image: 'portrait-channing-tatum', caption: 'Channing Tatum', at: 'One'}]},

    {say: "Disney's Doomsday page lists Channing Tatum as Gambit, in a still next to Simu Liu's Shang-Chi. Kevin Feige has called the role fully rounded.", shots: [{broll: 'dwGambit'}, {card: 'doom', lines: ['Avengers: Doomsday', 'Channing Tatum: Gambit', 'Confirmed on Disney\'s cast page'], at: 'lists'}, {image: 'portrait-kevin-feige', caption: 'Kevin Feige', at: 'Kevin'}]},

    {say: 'Reports conflict on whether Ryan Reynolds appears. Reynolds and Jackman are credited with additional literary material, which some read as them writing their own dialogue. Nothing more is confirmed.', shots: [{image: 'portrait-ryan-reynolds', caption: 'Ryan Reynolds'}, {image: 'bff-necklaces', at: 'Jackman'}, {image: 'doom-teaser-poster', at: 'Nothing'}]},

    {chapter: 'My take', say: "My take: nine out of ten. Pure insanity, in a good way. The pairing of Wade and this broken Logan, and the tribute to the Fox era, are what make it work.", shots: [{mascot: {pose: 'present', expression: 'happy', bubble: '9/10'}}, {card: 'score', score: '9', reasons: ['Pure insanity, in a good way', 'The pairing of Wade and this broken Logan', 'The tribute to the Fox era'], cons: ['Villains not hyped enough', "Flimsy reason for this Logan's world ending"], at: 'nine'}]},

    {say: "My one weak spot: the villains weren't hyped enough. And the reason this Wolverine's world ended felt flimsy.", shots: [{mascot: {pose: 'think', expression: 'skeptic', bubble: 'Weak spot'}}, {broll: 'dwCassandra', at: 'villains'}, {broll: 'dwLogan', at: 'reason'}]},

    {clip: 'b15line'},

    {say: 'Deadpool says goodbye to Fox. Next on the road, Captain America: Brave New World, and Sam Wilson finds out the shield comes with a target.', shots: [{broll: 'aftermath'}, {card: 'next', at: 'Next'}]},
    {hold: 22, shots: [{card: 'endscreen'}]},
  ],
};

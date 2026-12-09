// Road to Doomsday bonus: the Fox X-Men primer. English long-form, 1920x1080, full-frame footage.
// Script: projects/series/x-men-primer/script-draft.md (Codex draft, fact-checked 7 Dec 2026, humanized in this file).
// Owner approvals (6-7 Dec 2026): the Patrick Stewart tribute, the four opinion lines (chess board, calendar collision,
// messy history, reset button), the "My take" text (owner's words, tidied for the ear) and the "go" to voice and render.
// Thumbnail: owner concept, the X-Men (2000) key art with "TRIBUTE TO FOX X-MEN".
// Footage: no Fox film is on disk, so the Fox era is official trailers (6 s or less, muted); the MCU links are the owner's
// copies of Multiverse of Madness, The Marvels and Deadpool & Wolverine. Picks: projects/series/x-men-primer/picks.json.
import type {Clip, Episode} from '../types';

const M = 'D:/Movies/MCU/';
const T = M + 'Trailers/X-Men/';
const SRC: Record<string, {file: string}> = {
  mom: {file: M + 'Doctor Strange in the Multiverse of Madness (2022).mkv'},
  mv: {file: M + 'The Marvels (2023).mkv'},
  dw: {file: M + 'Deadpool & Wolverine (2024).mkv'},
  VNxwlx6etXI: {file: T + '20190617 - X-Men (2000) Trailer #1 ｜ Movieclips Classic Trailers [VNxwlx6etXI].mp4'},
  KNIdceH7XOw: {file: T + '20150501 - X2 ｜ #TBT Trailer ｜ 20th Century FOX [KNIdceH7XOw].mp4'},
  ZQ0v5dXbw7M: {file: T + '20190619 - X-Men： The Last Stand (2006) Trailer #1 ｜ Movieclips Classic Trailers [ZQ0v5dXbw7M].mp4'},
  'kyQKi5-k0UU': {file: T + '20110428 - X-Men： First Class - Official Trailer (HD) [kyQKi5-k0UU].mp4'},
  pK2zYHWDZKo: {file: T + '20131029 - X-MEN： DAYS OF FUTURE PAST - Official Trailer (2014) [pK2zYHWDZKo].mp4'},
  '6acRHWnfZAE': {file: T + '20140324 - X-Men： Days of Future Past ｜ Official Trailer 2 [HD] ｜ 20th Century FOX [6acRHWnfZAE].mp4'},
  Div0iP65aZo: {file: T + '20161020 - Logan ｜ Official Trailer [HD] ｜ 20th Century FOX [Div0iP65aZo].mp4'},
  '1-q8C_c-nlM': {file: T + '20190228 - Dark Phoenix ｜ Official Trailer [HD] ｜ 20th Century FOX [1-q8C_c-nlM].mp4'},
  kH1XlwHQv9o: {file: T + '20260106 - The X-Men Will Return ｜ Avengers： Doomsday in Theaters December 18, 2026 [kH1XlwHQv9o].mp4'},
};
const tc = (s: number) => new Date(Math.round(s * 1000)).toISOString().slice(11, 23);
/** Dark shots are lifted. */
const GAMMA: Record<string, number> = {retHand: 1.4, retChess: 1.3, retXavier: 1.25, retChair: 1.45, x2Attack: 1.35, x2Hall: 1.3, x1Cell: 1.35, x1Brotherhood: 1.3, dwGambit: 1.35, dwGambit2: 1.3, dwElektra: 1.35, dwElektra2: 1.4, dwLaura: 1.45, dwLaura2: 1.45, dwLogan: 1.35};
const lifted = (clips: Record<string, Clip>) => Object.fromEntries(Object.entries(clips).map(([id, c]) => [id, GAMMA[id] ? {...c, gamma: GAMMA[id]} : c]));
const cut = (src: string, from: number, to: number): Clip => ({from: tc(from), to: tc(to), source: SRC[src].file, broll: true});

const SOURCES = [
  {url: 'https://thewaltdisneycompany.com/news/marvel-studios-avengers-doomsday-cast/', note: 'Doomsday cast announcement, 26 March 2025: Stewart, McKellen, Marsden, Romijn, Cumming, Grammer, Tatum.'},
  {url: 'https://variety.com/lists/x-men-actors-avengers-doomsday-cast', note: 'The returning Fox X-Men actors in Doomsday.'},
  {url: 'https://deadline.com/2026/10/patrick-stewart-dead-1237208580/', note: 'Patrick Stewart died on 28 October 2026, aged 86.'},
  {url: 'https://www.npr.org/2026/10/29/1230906945/patrick-stewart-dead', note: 'Stewart obituary.'},
  {url: 'https://www.cnn.com/2026/10/29/entertainment/patrick-stewart-death', note: 'Stewart obituary; Doomsday his final screen role.'},
  {url: 'https://www.syfy.com/syfy-wire/marvel-studios-plans-avengers-doomsday-to-late-patrick-stewart', note: 'Marvel: Doomsday is Stewart\'s final on-screen film appearance.'},
  {url: 'https://abcnews.go.com/blogs/entertainment/2013/03/ian-mckellen-to-officiate-patrick-stewarts-wedding', note: 'McKellen officiated Stewart\'s 2013 wedding to Sunny Ozell.'},
  {url: 'https://www.denofgeek.com/?p=978028', note: 'X-Men (2000): Xavier and Magneto play chess in Magneto\'s plastic prison.'},
  {url: 'https://en.wikipedia.org/wiki/X2_(film)', note: 'X2: Mystique frees Magneto, infiltrates Stryker\'s base as Logan; Magneto allies with the X-Men; Nightcrawler\'s White House attack under Jason\'s control.'},
  {url: 'https://en.wikipedia.org/wiki/X-Men:_The_Last_Stand', note: 'The Last Stand: Worthington Labs\' cure; Beast as Secretary of Mutant Affairs, then UN ambassador.'},
  {url: 'https://www.cbr.com/x-men-the-last-stand-twist-professor-x-death/', note: 'Phoenix kills Xavier at Jean\'s childhood home; Marsden and Superman Returns.'},
  {url: 'https://x-men.fandom.com/wiki/Alkali_Lake', note: 'Jean kills Scott at Alkali Lake.'},
  {url: 'https://en.wikipedia.org/wiki/X-Men:_First_Class', note: 'First Class: Erik at Auschwitz in 1944; Charles at Oxford in 1962; McAvoy and Fassbender.'},
  {url: 'https://en.wikipedia.org/wiki/X-Men:_Days_of_Future_Past', note: 'Days of Future Past: Sentinels in 2023, Logan\'s mind sent to 1973, the future erased, Jean, Scott and Rogue alive at the end.'},
  {url: 'https://www.cinemablend.com/superheroes/x-men/wolverines-yellow-costume-big-screen-road-to-hugh-jackmans-look-in-deadpool-3', note: 'The yellow spandex line (X-Men, 2000) and Jackman\'s yellow suit in Deadpool & Wolverine.'},
  {url: 'https://news.yahoo.com/wanda-almost-killed-2-more-005500996.html', note: 'Multiverse of Madness: Xavier on the Earth-838 Illuminati; Wanda kills all but Mordo.'},
  {url: 'https://www.thewrap.com/the-marvels-who-is-binary-x-men-maria-rambeau-credits/', note: 'The Marvels mid-credits: Beast and Binary, a Maria Rambeau counterpart (Lashana Lynch).'},
  {url: 'https://epicstream.com/article/the-marvels-producer-kelsey-grammer-brought-back', note: 'Producer Mary Livanos: Kevin Feige called Kelsey Grammer personally.'},
  {url: 'https://nerdist.com/article/deadpool-and-wolverine-marvel-cameos-the-void', note: 'Deadpool & Wolverine: the Void, Cassandra Nova, Gambit, Laura, Elektra, Johnny Storm, Pyro, Sabretooth.'},
  {url: 'https://au.variety.com/2024/film/features/shawn-levy-deadpool-and-wolverine-spoilers-cameos-16778/', note: 'Shawn Levy on the legacy cast and Tatum\'s Gambit.'},
  {url: 'https://techcrunch.com/2019/03/20/disney-closes-it-71-3b-fox-acquisition', note: 'Disney closed the $71.3 billion Fox deal on 20 March 2019; news and sports to Fox Corporation.'},
];

export const episode: Episode = {
  slug: 'x-men-primer',
  film: 'The Fox X-Men Primer',
  year: 2026,
  title: 'The Fox X-Men Primer: Who Is Coming Back for Avengers: Doomsday | Road to Doomsday',
  source: SRC.dw.file,
  next: 'Deadpool & Wolverine',
  screen: 'full',
  sources: SOURCES,
  captionText: {'Lens-sher': 'Lehnsherr', 'Romain': 'Romijn', 'Fye-ghee': 'Feige', 'Le-Bo': 'LeBeau', 'Liv-AH-nos': 'Livanos'},
  youtube: {
    description: "Seven actors from Fox's X-Men films are on the cast list for Avengers: Doomsday. This primer is the homework if you know the MCU but skipped the Fox films: Xavier and Magneto, the team around them, the Days of Future Past reset, a tribute to Patrick Stewart, and how the MCU already brought Xavier, Beast and Gambit back.",
    hashtags: ['XMen', 'AvengersDoomsday', 'RoadToDoomsday'],
    tags: ['x-men', 'fox x-men', 'x-men explained', 'x-men primer', 'avengers doomsday', 'avengers doomsday x-men', 'patrick stewart', 'patrick stewart tribute', 'ian mckellen', 'professor x', 'magneto', 'cyclops', 'mystique', 'nightcrawler', 'beast', 'gambit', 'days of future past', 'deadpool and wolverine', 'road to doomsday', 'movie idiots'],
    hi: {
      title: 'Fox X-Men Primer: Avengers Doomsday में कौन लौट रहा है? | Road to Doomsday',
      description: 'Fox की X-Men films के सात actors Avengers: Doomsday की cast list में हैं. अगर आपने MCU देखी है पर Fox films छोड़ दीं, तो ये आपका homework है: Xavier और Magneto, उनकी team, Days of Future Past का reset, Patrick Stewart को tribute, और MCU में Xavier, Beast और Gambit की वापसी.',
    },
  },
  musicCredit: '"Golden Hour", original music made for Movie Idiots. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0). Orchestral samples: VSCO 2 Community Edition by Versilian Studios and Simon Dalzell.',
  footageCredit: 'Trailers, muted, for commentary: X-Men (2000) and X-Men: The Last Stand (Movieclips Classic Trailers / Rotten Tomatoes), X2 and Logan and Dark Phoenix (20th Century Studios), X-Men: First Class and Days of Future Past (X-Men Movies), The X-Men Will Return (Marvel Entertainment). Film clips: Doctor Strange in the Multiverse of Madness (2022), The Marvels (2023), Deadpool & Wolverine (2024) (Marvel Studios), for commentary.',
  clips: lifted({
    retChess: cut('kH1XlwHQv9o', 31.78, 34.58),
    retHand: cut('kH1XlwHQv9o', 35.95, 41.17),
    retXavier: cut('kH1XlwHQv9o', 41.41, 44.13),
    retPhoenix: cut('kH1XlwHQv9o', 45.79, 47.01),
    retChair: cut('kH1XlwHQv9o', 27.65, 31.54),
    x1Brotherhood: cut('VNxwlx6etXI', 100.93, 102.44),
    x1Cell: cut('VNxwlx6etXI', 102.97, 104.73),
    x2Chess: cut('KNIdceH7XOw', 15.68, 18.65),
    x2Visit: cut('KNIdceH7XOw', 19.0, 22.2),
    x2Visit2: cut('KNIdceH7XOw', 40.0, 41.8),
    x2Attack: cut('KNIdceH7XOw', 28.8, 30.6),
    x2Hall: cut('KNIdceH7XOw', 31.7, 33.5),
    x2Mansion: cut('KNIdceH7XOw', 59.05, 60.9),
    x2Logan: cut('KNIdceH7XOw', 62.02, 63.19),
    x2Magneto: cut('KNIdceH7XOw', 79.15, 84.75),
    x2Xavier: cut('KNIdceH7XOw', 88.96, 91.26),
    x3Telepathy: cut('ZQ0v5dXbw7M', 68.45, 69.25),
    x3Funeral: cut('ZQ0v5dXbw7M', 104.3, 105.0),
    x3Funeral2: cut('ZQ0v5dXbw7M', 106.0, 106.7),
    x3Bridge: cut('ZQ0v5dXbw7M', 128.41, 129.72),
    x3Beast: cut('ZQ0v5dXbw7M', 129.96, 131.97),
    fcCamp: cut('kyQKi5-k0UU', 36.65, 37.45),
    fcCharlesYoung: cut('kyQKi5-k0UU', 38.25, 39.15),
    fcPair: cut('kyQKi5-k0UU', 111.56, 112.66),
    dfLoganBed: cut('pK2zYHWDZKo', 93.88, 95.39),
    dfIce: cut('pK2zYHWDZKo', 96.88, 98.69),
    df2Trio: cut('6acRHWnfZAE', 59.6, 60.9),
    df2Mystique: cut('6acRHWnfZAE', 76.4, 78.04),
    df2Sentinels: cut('6acRHWnfZAE', 111.4, 112.41),
    lgCar: cut('Div0iP65aZo', 52.7, 53.9),
    lgXavier: cut('Div0iP65aZo', 54.7, 55.45),
    lgXavierSmile: cut('Div0iP65aZo', 73.1, 73.75),
    lgCerebro: cut('Div0iP65aZo', 70.4, 71.8),
    lgLogan: cut('Div0iP65aZo', 44.58, 47.68),
    lgForest: cut('Div0iP65aZo', 95.05, 100.48),
    dpXavier: cut('1-q8C_c-nlM', 53.92, 55.06),
    dpStreet: cut('1-q8C_c-nlM', 80.87, 82.25),
    dpSpace: cut('1-q8C_c-nlM', 99.34, 100.61),
    momIllum: cut('mom', 3905.06, 3907.45),
    momXavier: cut('mom', 3909.6, 3912.3),
    momXavierClose: cut('mom', 3914.35, 3916.3),
    mvMonica: cut('mv', 5767.7, 5772.19),
    mvBeast: cut('mv', 5798.47, 5801.36),
    mvBeast2: cut('mv', 5805.95, 5811.55),
    mvBinary: cut('mv', 5839.14, 5843.82),
    dwHug: cut('dw', 2604.26, 2606.07),
    dwJohnny: cut('dw', 2618.74, 2622.67),
    dwYellowPair: cut('dw', 2787.7, 2789.04),
    dwJohnny2: cut('dw', 2799.5, 2801.64),
    dwGroup: cut('dw', 2814.85, 2817.03),
    dwVoid: cut('dw', 2903.77, 2906.41),
    dwCassandra: cut('dw', 2933.7, 2936.52),
    dwVoid2: cut('dw', 2944.23, 2946.95),
    dwYellow: cut('dw', 2951.07, 2953.29),
    dwGambit: cut('dw', 4094.0, 4097.22),
    dwElektra: cut('dw', 4209.87, 4211.38),
    dwGambit2: cut('dw', 4222.17, 4226.27),
    dwElektra2: cut('dw', 4329.28, 4331.41),
    dwLaura: cut('dw', 4447.7, 4453.3),
    dwLaura2: cut('dw', 4462.7, 4468.3),
    dwLogan: cut('dw', 4537.7, 4541.79),
  }),
  beats: [
    {chapter: 'Cold open', say: "Seven actors from Fox's X-Men films are on the cast list for Avengers: Doomsday. Patrick Stewart. Ian McKellen. James Marsden. Rebecca Romain. Alan Cumming. Kelsey Grammer. And Channing Tatum, whose Gambit only reached the screen in Deadpool and Wolverine.", shots: [{broll: 'retHand'}, {image: 'portrait-patrick-stewart', caption: 'Patrick Stewart', at: 'Patrick'}, {image: 'portrait-ian-mckellen', caption: 'Ian McKellen', at: 'Ian'}, {image: 'portrait-james-marsden', caption: 'James Marsden', at: 'James'}, {image: 'portrait-rebecca-romijn', caption: 'Rebecca Romijn', at: 'Rebecca'}, {image: 'portrait-alan-cumming', caption: 'Alan Cumming', at: 'Alan'}, {image: 'portrait-kelsey-grammer', caption: 'Kelsey Grammer', at: 'Kelsey'}, {image: 'portrait-channing-tatum', caption: 'Channing Tatum', at: 'Channing'}, {broll: 'dwGambit2', at: 'Gambit'}]},

    {say: "If you know the MCU but skipped the Fox films, this is your homework: who these people are, what they mean to each other, and why their return matters. This is the Fox X-Men primer.", shots: [{broll: 'retXavier'}, {broll: 'retHand'}, {broll: 'retChess', at: 'homework'}, {broll: 'retChair'}, {broll: 'retPhoenix', at: 'return'}, {card: 'title', at: 'This'}]},

    {say: "You don't need thirteen films of plot. You need a few relationships: two old friends on opposite sides, the team around them, one timeline reset, and a seventy-one billion dollar deal that finally put them next to Marvel Studios.", shots: [{image: 'xmen-2000-team'}, {broll: 'x2Chess', at: 'friends'}, {broll: 'df2Trio', at: 'team'}, {broll: 'dfIce', at: 'timeline'}, {broll: 'dfLoganBed'}, {broll: 'dwVoid', at: 'deal'}, {broll: 'dwVoid2'}]},

    {chapter: 'Xavier and Magneto', say: "Charles Xavier and Erik Lens-sher are the spine. Xavier believes humans and mutants can live together. Magneto thinks humans will always fear mutants, so mutants must protect themselves. The first X-Men film makes it personal. At the end, Xavier visits Magneto in his plastic prison, and they play chess. They talk like two men who each know exactly why the other thinks he's right.", shots: [{broll: 'x2Xavier'}, {broll: 'x2Mansion'}, {broll: 'x2Attack'}, {broll: 'x2Hall'}, {broll: 'x2Magneto', at: 'Magneto'}, {broll: 'x1Brotherhood', at: 'protect'}, {broll: 'x1Cell', at: 'first'}, {broll: 'retChess'}, {broll: 'x2Visit', at: 'visits'}, {broll: 'x2Chess', at: 'chess'}, {broll: 'x2Visit2', at: 'talk'}, {broll: 'x2Logan'}, {broll: 'retHand'}]},

    {say: "Remember that for Doomsday. They stayed friends while building opposite answers to the same problem. In X2, Magneto escapes that prison and fights beside the X-Men against William Stryker. When the threat changes, the rivals can stand on the same side.", shots: [{broll: 'retChess'}, {broll: 'retHand'}, {broll: 'x2Magneto', at: 'X2'}, {broll: 'x2Mansion', at: 'Stryker'}, {broll: 'x2Attack', at: 'threat'}, {broll: 'x2Logan', at: 'rivals'}, {broll: 'x2Visit'}]},

    {say: "The Last Stand makes the split brutal. A company, Worthington Labs, announces a cure that switches off the mutant gene. Magneto says it will become a weapon. Then the Phoenix, Jean Grey's dark side, tears Xavier apart at Jean's childhood home. Even in the franchise's messiest film, the fight is about fear, power, and who decides what a mutant should be.", shots: [{broll: 'x3Bridge'}, {broll: 'x3Beast'}, {evidence: {kind: 'claim', title: 'The Last Stand (2006)', diagram: {type: 'flow', steps: [{text: 'A cure for mutants', sub: 'Worthington Labs', at: 'cure'}, {text: 'Magneto: a weapon', at: 'weapon'}, {text: 'The Phoenix kills Xavier', at: 'Phoenix'}]}}, over: 'x3Telepathy', at: 'Worthington'}, {broll: 'x3Telepathy', at: 'tears'}, {broll: 'x3Funeral'}, {broll: 'x3Funeral2'}, {broll: 'dpStreet', at: 'messiest'}, {broll: 'dpSpace'}, {broll: 'dpXavier'}, {broll: 'x2Magneto'}]},

    {say: "First Class shows why it hurts. In nineteen forty-four, young Erik shows his power at Auschwitz. In nineteen sixty-two, Charles is finishing his doctorate at Oxford while Erik hunts the man who tortured him. They become friends, and the friendship breaks over what mutants should do next. James McAvoy and Michael Fassbender play them young. Stewart and McKellen play the older version of that split.", shots: [{broll: 'fcCamp'}, {broll: 'x2Magneto'}, {card: 'steps', title: 'X-Men: First Class (2011)', items: [{year: '1944', text: 'Erik shows his power at Auschwitz'}, {year: '1962', text: 'Charles at Oxford; Erik hunts his torturer'}], at: 'nineteen'}, {broll: 'fcCharlesYoung', at: 'friends'}, {broll: 'retChess'}, {broll: 'fcPair', at: 'breaks'}, {broll: 'retHand'}, {broll: 'df2Trio', at: 'James'}, {broll: 'df2Mystique'}, {broll: 'x2Visit', at: 'Stewart'}]},

    {say: "So when these two sit down to play chess, nobody needs to explain the board. Their whole friendship is the board, and that's the shortcut Doomsday gets by bringing them back.", shots: [{broll: 'x2Chess'}, {broll: 'x2Magneto'}, {broll: 'retChess', at: 'friendship'}, {broll: 'retHand', at: 'Doomsday'}]},

    {say: "But the people around them show what that argument costs.", shots: [{image: 'xmen-2000-team'}]},

    {chapter: 'Cyclops', say: "James Marsden plays Scott Summers, Cyclops. In the first two films he leads the team in the field. The visor holds back his optic blasts. His real job is making the team work while Xavier handles the big picture.", shots: [{image: 'portrait-james-marsden', caption: 'James Marsden'}, {broll: 'x2Mansion', at: 'first'}, {broll: 'x2Attack'}, {image: 'xmen-2000-team', at: 'visor'}, {broll: 'x2Xavier', at: 'Xavier'}]},

    {say: "He also gets the famous costume joke. Wolverine asks if they actually go outside in those things. Cyclops asks what he'd prefer: yellow spandex? Hugh Jackman finally wore the yellow suit in Deadpool and Wolverine, twenty-four years later.", shots: [{broll: 'lgLogan'}, {broll: 'x2Logan'}, {broll: 'x2Mansion'}, {evidence: {kind: 'quote', text: 'What would you prefer, yellow spandex?', who: 'Cyclops', role: 'X-Men (2000)'}, over: 'x2Mansion', at: 'Cyclops'}, {broll: 'dwYellow', at: 'Hugh'}, {broll: 'dwHug'}, {broll: 'dwYellowPair', at: 'twenty'}, {broll: 'dwGroup'}]},

    {say: "Cyclops also shows how fast this series could make a strange decision. In The Last Stand, Jean kills Scott at Alkali Lake. Marsden was busy with Superman Returns, and the writers wanted Jean to be the one who did it. A team leader removed that abruptly is less a character arc and more a calendar collision wearing a visor.", shots: [{broll: 'x3Bridge'}, {broll: 'x3Beast'}, {broll: 'x3Telepathy', at: 'Jean'}, {broll: 'dpStreet'}, {image: 'portrait-james-marsden', caption: 'James Marsden', at: 'Marsden'}, {broll: 'dpSpace', at: 'writers'}, {broll: 'dpStreet'}, {broll: 'dpXavier'}, {broll: 'x2Attack'}, {image: 'xmen-2000-team', at: 'calendar'}]},

    {say: "And Marsden is on the Doomsday list, so Scott has unfinished business.", shots: [{image: 'doom-teaser-poster'}]},

    {chapter: 'Mystique, Nightcrawler, Beast', say: "Rebecca Romain's Mystique is Magneto's shapeshifting spy. In X2 she breaks him out, then gets into Stryker's base disguised as Logan. A woman who can be anyone is the one character who moves between sides without announcing it.", shots: [{broll: 'df2Mystique'}, {image: 'portrait-rebecca-romijn', caption: 'Rebecca Romijn', at: 'Mystique'}, {broll: 'x2Magneto', at: 'breaks'}, {broll: 'x2Hall', at: 'Stryker'}, {broll: 'x2Attack'}, {broll: 'df2Mystique', at: 'woman'}, {broll: 'x1Brotherhood'}, {broll: 'x2Visit'}]},

    {say: "Alan Cumming's Nightcrawler gets the entrance nobody forgets. He teleports into the White House, attacks the President, gets shot, and vanishes. Later we learn Stryker forced him to do it, through his son Jason's mind control. He looks terrifying, but he's being used.", shots: [{image: 'portrait-alan-cumming', caption: 'Alan Cumming'}, {broll: 'x2Hall', at: 'teleports'}, {broll: 'x2Attack'}, {broll: 'x2Attack', at: 'shot'}, {evidence: {kind: 'claim', title: 'X2 (2003)', diagram: {type: 'flow', steps: [{text: 'Stryker', at: 'Stryker'}, {text: "Jason's mind control", at: 'Jason'}, {text: 'Nightcrawler attacks the President', at: 'terrifying'}]}}, over: 'x2Mansion', at: 'Later'}]},

    {say: "Kelsey Grammer's Beast arrives in The Last Stand from a different direction. Hank McCoy is the Secretary of Mutant Affairs in the President's cabinet, and by the end he's ambassador to the United Nations. He can fight, and he also proves the mutant question has reached the people running the human world.", shots: [{broll: 'mvBeast2'}, {image: 'portrait-kelsey-grammer', caption: 'Kelsey Grammer', at: 'Hank'}, {card: 'list', title: 'Hank McCoy, The Last Stand', items: ['Secretary of Mutant Affairs', 'Ambassador to the United Nations'], at: 'Secretary'}, {broll: 'x3Beast', at: 'fight'}, {broll: 'mvBeast'}]},

    {say: "That's a wonderfully strange trio: a spy who can be anyone, a teleporter forced into a public attack, and a blue cabinet secretary. Doomsday is bringing back a whole messy history, not one matching set of superheroes.", shots: [{broll: 'df2Mystique'}, {broll: 'df2Trio'}, {broll: 'df2Sentinels'}, {broll: 'x2Hall', at: 'teleporter'}, {broll: 'x2Attack'}, {broll: 'x3Beast', at: 'blue'}, {image: 'xmen-2000-team', at: 'Doomsday'}]},

    {say: "If you grew up on these films, or you're meeting them for the first time right now, subscribe. There's a lot more road left.", shots: [{card: 'subscribe'}]},

    {chapter: 'Gambit', say: "One more name took a different road. Channing Tatum plays Remy Le-Bo, Gambit, in Deadpool and Wolverine. He's stuck in the Void, the dumping ground ruled by Cassandra Nova, with other legacy characters: Dafne Keen's Laura, Jennifer Garner's Elektra and Chris Evans's Johnny Storm. Now Tatum is on the Doomsday list too.", shots: [{broll: 'dwVoid2'}, {broll: 'dwGambit', at: 'Channing'}, {broll: 'dwLaura2'}, {broll: 'dwVoid', at: 'Void'}, {broll: 'dwCassandra', at: 'Cassandra'}, {broll: 'dwLaura', at: 'Dafne'}, {broll: 'dwElektra', at: 'Jennifer'}, {broll: 'dwJohnny', at: 'Chris'}, {image: 'portrait-channing-tatum', caption: 'Channing Tatum', at: 'Now'}]},

    {say: "Deadpool and Wolverine is a farewell to the Fox era, and those returns grew as the story developed. Gambit isn't there to explain the original team. He's proof that an old Marvel character can come through the Void and still get another chapter.", shots: [{broll: 'dwGroup'}, {broll: 'dwLaura'}, {broll: 'dwElektra2', at: 'returns'}, {broll: 'dwGambit2', at: 'Gambit'}, {broll: 'dwLaura2', at: 'proof'}, {broll: 'dwVoid2', at: 'Void'}]},

    {chapter: 'Days of Future Past', say: "The Fox films did a crossover like this once before, and it rewrote their future. Days of Future Past opens in twenty twenty-three, where Sentinels hunt and kill mutants. The last X-Men send Logan's mind back to nineteen seventy-three to stop the event that created that future.", shots: [{broll: 'df2Sentinels'}, {broll: 'df2Mystique'}, {broll: 'df2Trio'}, {card: 'steps', title: 'X-Men: Days of Future Past (2014)', items: [{year: '2023', text: 'Sentinels hunt and kill mutants'}, {year: '1973', text: "Logan's mind is sent back to stop it"}], at: 'Days'}, {broll: 'dfLoganBed', at: 'Logan'}, {image: 'dofp-cast-sdcc-2013'}, {broll: 'dfIce', at: 'stop'}, {broll: 'retHand'}]},

    {say: "It puts the older cast, Stewart and McKellen, in the same story as McAvoy and Fassbender. The question is simple: can the people who saw the worst future talk the past into choosing differently?", shots: [{broll: 'x2Visit2'}, {broll: 'x2Magneto'}, {broll: 'df2Trio', at: 'McAvoy'}, {broll: 'df2Mystique'}, {broll: 'fcPair', at: 'question'}, {broll: 'fcCharlesYoung'}, {broll: 'fcCamp'}, {broll: 'df2Sentinels', at: 'worst'}, {image: 'dofp-cast-sdcc-2013'}]},

    {say: "They can. The Sentinel programme is shut down, the twenty twenty-three future is erased, and Logan wakes up at the school with Rogue, Jean and Scott alive. When someone says the Fox timeline is confusing, hold on to this: Days of Future Past changed it on purpose.", shots: [{broll: 'dfIce'}, {broll: 'df2Sentinels'}, {broll: 'df2Trio'}, {broll: 'dfLoganBed', at: 'Logan'}, {image: 'xmen-2000-team', at: 'Rogue'}, {broll: 'retChair', at: 'someone'}, {broll: 'retHand'}]},

    {say: "It's a reset button, yes, but at least it's a reset button with robots hunting everybody. The film earns the mess by making the mess its whole problem.", shots: [{broll: 'df2Sentinels'}, {broll: 'df2Mystique'}, {broll: 'df2Trio'}, {image: 'dofp-cast-sdcc-2013'}, {broll: 'dfIce', at: 'film'}, {broll: 'dfLoganBed'}]},

    {say: "That reunion means more now, because of one man.", shots: [{broll: 'retXavier'}, {broll: 'retHand'}]},

    {chapter: "Patrick Stewart's Xavier", say: "Patrick Stewart died on October twenty-eighth, twenty twenty-six. He was eighty-six. For this franchise, he was Charles Xavier from the first film on: the calm voice at the centre of the team, the older Xavier who reaches the changed future in Days of Future Past, and the Xavier who turned up in Doctor Strange in the Multiverse of Madness. His Xavier is also at the heart of Logan's story.", shots: [{image: 'portrait-patrick-stewart', caption: 'Patrick Stewart, 1940-2026'}, {broll: 'x2Xavier', at: 'Charles'}, {broll: 'x2Magneto'}, {broll: 'retChair', at: 'older'}, {broll: 'retHand'}, {broll: 'momXavier', at: 'Doctor'}, {broll: 'momIllum'}, {broll: 'lgCar', at: 'Logan'}]},

    {say: "Off screen, Stewart and Ian McKellen became close friends, and fans could see it as clearly as the rivalry on screen. McKellen even officiated at Stewart's wedding. Avengers: Doomsday is listed as Stewart's final screen role. It comes out after his death.", shots: [{broll: 'x2Visit'}, {image: 'portrait-ian-mckellen', caption: 'Ian McKellen', at: 'McKellen'}, {broll: 'x2Magneto'}, {broll: 'lgXavier', at: 'Avengers'}, {broll: 'lgForest'}, {image: 'doom-teaser-poster', at: 'final'}]},

    {say: "So one Xavier moment can do more here than any recap. Let it sit for a second. The man who introduced this version of the X-Men has one last appearance ahead, beside the friend who played his oldest rival.", shots: [{broll: 'momXavierClose'}, {broll: 'momXavier'}, {broll: 'retXavier', at: 'sit'}, {broll: 'retHand'}, {broll: 'retChess', at: 'beside'}]},

    {hold: 3, shots: [{image: 'portrait-patrick-stewart', caption: 'Patrick Stewart, 1940-2026'}]},

    {chapter: 'Already in the MCU', say: "And Marvel had already made room for these faces, in three places.", shots: [{broll: 'momIllum'}, {broll: 'momXavier'}]},

    {say: "In Doctor Strange in the Multiverse of Madness, Stewart's Xavier sits on the Illuminati of Earth eight three eight, a different version from the Fox films. Wanda kills them all except Mordo. Marvel put Stewart back in the chair, in another universe, and trusted the audience to know him instantly.", shots: [{broll: 'momIllum'}, {broll: 'momXavierClose'}, {broll: 'momXavier', at: 'Xavier'}, {broll: 'momIllum'}, {broll: 'momXavierClose', at: 'different'}, {broll: 'momXavier'}, {broll: 'retChair', at: 'Marvel'}, {broll: 'retHand'}]},

    {say: "Kelsey Grammer's Beast appears in the mid-credits scene of The Marvels. The film's producer, Mary Liv-AH-nos, has said Kevin Fye-ghee called Grammer personally. Beast is with Binary, a version of Monica Rambeau's mother played by Lashana Lynch. Marvel doesn't explain the rules. It just shows Grammer as Beast again.", shots: [{broll: 'mvMonica'}, {broll: 'mvBeast', at: 'mid'}, {evidence: {kind: 'person', image: 'portrait-kevin-feige', name: 'Kevin Feige', role: 'Marvel Studios', note: 'called Grammer personally, says producer Mary Livanos'}, over: 'mvBeast2', at: 'film'}, {broll: 'mvBinary', at: 'Binary'}, {broll: 'mvBeast2', at: 'Marvel'}]},

    {say: "Deadpool and Wolverine pushes the door wide open. Hugh Jackman is back as Wolverine, with Aaron Stanford as Pyro and Tyler Mane as Sabretooth. The film calls itself a tribute to Fox's Marvel films, and the Void fills up with that history. The old films start to feel less like homework and more like a shelf the MCU can reach.", shots: [{broll: 'dwYellowPair'}, {broll: 'dwLaura'}, {image: 'portrait-hugh-jackman', caption: 'Hugh Jackman', at: 'Hugh'}, {broll: 'dwCassandra', at: 'Aaron'}, {broll: 'dwLaura2'}, {broll: 'dwGroup', at: 'tribute'}, {broll: 'dwVoid', at: 'Void'}, {broll: 'dwLogan', at: 'old'}, {broll: 'dwGambit2'}]},

    {say: "The reason is business. Disney closed its purchase of Twenty-First Century Fox on March twentieth, twenty nineteen, a deal worth seventy-one point three billion dollars. Disney got the Fox film and TV studios. The news and sports channels went to Fox Corporation. That put the X-Men under the same roof as Marvel Studios.", shots: [{broll: 'dwHug'}, {card: 'numbers', items: [{value: '$71.3B', label: 'Disney buys 21st Century Fox'}, {value: '20 Mar 2019', label: 'Deal closed'}], at: 'Disney'}, {broll: 'dwJohnny2', at: 'news'}, {broll: 'dwLaura'}, {image: 'xmen-2000-team', at: 'X-Men'}]},

    {say: "So that's the primer. Xavier and Magneto are the friendship at the centre. Cyclops, Mystique, Nightcrawler and Beast show the corners of their team. Days of Future Past resets the old future. And the MCU has already brought Xavier, Beast and Gambit into its multiverse.", shots: [{broll: 'x2Chess'}, {broll: 'x2Magneto'}, {image: 'xmen-2000-team', at: 'Cyclops'}, {broll: 'dfIce', at: 'Days'}, {broll: 'dfLoganBed'}, {broll: 'momXavier', at: 'MCU'}, {broll: 'mvBeast2', at: 'Beast'}, {broll: 'dwGambit', at: 'Gambit'}]},

    {chapter: 'My take', say: "For me, X-Men rarely gets the credit it deserves. People say Spider-Man started the new superhero movie era. But the first X-Men set up the framework for the superhero team-up movie. X2 raised it. X3 was a miss, but it was still impactful. The best in the franchise is X-Men: First Class. It's probably the best X-Men origin story, and it set them up really well for the future. Then they slowly started to lose the plot, and it all ended face down with Dark Phoenix. But this franchise gave us Hugh Jackman's Wolverine and Ryan Reynolds as Deadpool. And that's a good thing.", shots: [{image: 'xmen-2000-team'}, {broll: 'x2Chess'}, {broll: 'x1Brotherhood', at: 'framework'}, {broll: 'x1Cell'}, {broll: 'x2Mansion', at: 'X2'}, {broll: 'x2Magneto'}, {broll: 'x3Bridge', at: 'X3'}, {broll: 'x3Beast'}, {broll: 'fcPair', at: 'best'}, {broll: 'fcCamp'}, {broll: 'fcCharlesYoung'}, {evidence: {kind: 'quote', text: 'probably the best X-Men origin story', who: 'My take'}, over: 'fcCharlesYoung', at: 'origin'}, {broll: 'dpSpace', at: 'lose'}, {broll: 'dpStreet'}, {broll: 'dpXavier', at: 'Dark'}, {broll: 'lgForest', at: 'franchise'}, {broll: 'dwYellow', at: 'Ryan'}, {broll: 'dwYellowPair'}]},

    {say: "Which is exactly where we go next. Deadpool and Wolverine: the film that sent Wade and Logan through the Void, put Gambit on screen, and turned the Fox farewell into an MCU event. Tell me which Fox X-Men film you'd show a friend first. Like it, share it, subscribe, and I'll see you there.", shots: [{card: 'next'}, {broll: 'dwVoid2', at: 'Wade'}, {broll: 'dwGambit2', at: 'Gambit'}, {broll: 'dwLaura'}, {broll: 'lgLogan', at: 'Tell'}, {card: 'outro', at: 'Like'}]},
    {hold: 22, shots: [{card: 'endscreen'}]},
  ],
};

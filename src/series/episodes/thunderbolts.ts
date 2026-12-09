// Road to Doomsday: Thunderbolts* (2025). English long-form, 1920x1080, full-frame footage.
// Script: projects/series/thunderbolts/script-draft.md (Codex luna draft, independent review, Claude rewrite v2,
// clip windows from the film's subtitles, 8 Dec 2026).
// Owner (8 Dec 2026): 8/10 "refreshing to see the villains try to do good; same setup as Suicide Squad, deeper
// characters"; weak spot "confusing for a non-MCU fan: who are these characters and what are they doing"; all
// opinion lines approved ("go"); thumbnail A: the "I'm not mid" meme with the Suicide Squad (2016) and Thunderbolts*
// posters; title owner's. Never put "Suicide Squad" in the title or tags (owner: limited-reach risk).
// Footage: the owner's copy of the film (picks: projects/series/thunderbolts/picks.json, snap.py), dialogue clips
// 6 s or less.
import type {Clip, Episode} from '../types';

const SRC: Record<string, {file: string}> = {
  tb: {file: 'D:/Movies/MCU/Thunderbolts (2025).mkv'},
};
const tc = (s: number) => new Date(Math.round(s * 1000)).toISOString().slice(11, 23);
/** Dark shots are lifted. */
const GAMMA: Record<string, number> = {vault: 1.25, teamVault: 1.25, teamVault2: 1.25, teamVault3: 1.25, walker: 1.2, ghostDark: 1.35, bobFirst: 1.3, bob: 1.25, bob2: 1.2, bob3: 1.2, walkerVault: 1.25, ghost: 1.25, shame: 1.3, shame2: 1.3, yelenaShame: 1.2, yelenaShame2: 1.2, bobRoom: 1.3, bobRoom2: 1.3, buckyVoid: 1.25, bobYelena3: 1.25, shadows: 1.1, hug: 1.25, hug2: 1.25, dead: 1.25, stayBehind: 1.25, holdIn: 1.3, torch: 1.2};
const lifted = (clips: Record<string, Clip>) => Object.fromEntries(Object.entries(clips).map(([id, c]) => [id, GAMMA[id] ? {...c, gamma: GAMMA[id]} : c]));
/** Muted b-roll, or a dialogue clip when `line` is given. Times are seconds in the source. */
const cut = (src: string, from: number, to: number, line?: string): Clip => ({from: tc(from), to: tc(to), source: SRC[src].file, ...(line ? {line} : {broll: true})});

const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/Thunderbolts*', note: 'Pugh\'s Kuala Lumpur jump (reported as the world\'s second-tallest building; Marvel first refused over insurance), cast changes (Steven Yeun, Ayo Edebiri), Schreier pitching the asterisk, reviews praising the mental-health theme and Pugh and Pullman, box office, Variety\'s $425 million break-even, Feige\'s explanation, the Russos directing the post-credits scene.'},
  {url: 'https://www.the-numbers.com/movie/Thunderbolts-(2025)', note: 'Budget $180 million; worldwide $382.4 million.'},
  {url: 'https://www.sacnilk.com/movie/Thunderbolts_2025', note: 'India: ₹23.92 crore net (Sacnilk, to 19 June 2025).'},
  {url: 'https://www.moviefone.com/news/thunderbolts-digital-release-interview-jake-schreier/', note: 'Jake Schreier: "I did pitch the asterisk thing"; the post-credits scene as "this handoff".'},
  {url: 'https://www.slashfilm.com/1852921/marvel-thunderbolts-the-new-avengers-title-clarification', note: 'Posters spelling out The New Avengers after release; Disney told Deadline the film was "not officially renamed".'},
  {url: 'https://comicbook.com/marvel/news/thunderbolts-taskmaster-death-controversy-backlash-jake-schreier-response/', note: 'Schreier on Taskmaster\'s death: "not something we did lightly"; the new script was "a little bloodless".'},
  {url: 'https://www.thewrap.com/florence-pugh-praises-thunderbolts-marvel-for-mental-health-emphasis/', note: 'Florence Pugh: "It\'s a huge deal that that theme was made with a Marvel budget."'},
  {url: 'https://thewaltdisneycompany.com/news/bob-thunderbolts-lewis-pullman/', note: 'Lewis Pullman as Bob / Sentry / Void.'},
  {url: 'https://movies.disney.com/avengers-doomsday', note: 'Disney\'s Avengers: Doomsday page lists Pugh, Harbour, Stan, Russell, John-Kamen and Pullman.'},
];

export const episode: Episode = {
  slug: 'thunderbolts',
  film: 'Thunderbolts*',
  year: 2025,
  title: 'Thunderbolts*: When Marvel Made Its Own "Bad Guys" Movie | Road to Doomsday',
  source: SRC.tb.file,
  next: 'The Fantastic Four: First Steps',
  screen: 'full',
  sources: SOURCES,
  captionText: {},
  youtube: {
    description: "Same setup as a certain bad-guys team movie, deeper characters. Florence Pugh's jump, Val's vault trap, Bob and the Void, the death nobody expected, the asterisk and The New Avengers posters, the box office, and the post-credits scene that hands the team to Avengers: Doomsday.",
    hashtags: ['Thunderbolts', 'AvengersDoomsday', 'RoadToDoomsday'],
    tags: ['thunderbolts', 'thunderbolts*', 'the new avengers', 'florence pugh', 'yelena belova', 'sentry', 'bob reynolds', 'lewis pullman', 'bucky barnes', 'red guardian', 'us agent', 'ghost', 'taskmaster', 'avengers doomsday', 'road to doomsday', 'mcu', 'marvel', 'thunderbolts review', 'thunderbolts explained', 'movie idiots'],
    hi: {
      title: 'Thunderbolts*: जब Marvel ने अपनी "Bad Guys" film बनाई | Road to Doomsday',
      description: 'वही setup, पर characters ज़्यादा गहरे. Florence Pugh की छलांग, Val का vault trap, Bob और Void, एक अचानक मौत, asterisk और The New Avengers posters, box office, और post-credits scene जो team को Avengers: Doomsday तक ले जाता है.',
    },
  },
  musicCredit: '"Golden Hour", original music made for Movie Idiots. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0). Orchestral samples: VSCO 2 Community Edition by Versilian Studios and Simon Dalzell.',
  footageCredit: 'Film clips for commentary: Thunderbolts* (2025), Marvel Studios. Poster for commentary: Suicide Squad (2016), Warner Bros. Pictures.',
  clips: lifted({
    // dialogue clips (film audio + subtitle)
    wrong: cut('tb', 46.9, 51.4, 'There is something wrong with me.'),
    heroes: cut('tb', 440.33, 443.8, 'We have no reliable heroes.'),
    torch: cut('tb', 1492.9, 1494.7, 'Torch it all.'),
    stayBehind: cut('tb', 2553.7, 2557.0, 'You stay behind me, Bob.'),
    holdIn: cut('tb', 6110.0, 6114.9, "You can't hold it in all alone. No one can."),
    great: cut('tb', 6703.1, 6704.85, 'You were great in there, Bob.'),
    dead: cut('tb', 1081.9, 1084.2, 'Is she actually dead?'),
    disposable: cut('tb', 3423.4, 3427.08, "We are not friends, Alexei. / We're just disposable delinquents."),
    meet: cut('tb', 6798.2, 6802.68, 'Meet... the new Avengers.'),
    ownYou: cut('tb', 6827.6, 6829.12, 'We own you now.'),
    realAvengers: cut('tb', 7433.2, 7437.4, 'And then the team is called the Avengers, who are the real Avengers?'),
    avengerz: cut('tb', 7488.75, 7493.0, "Avengerz. With a 'Z,' there is no copyright."),
    // ship (post-credits, muted)
    ship: cut('tb', 7576.6, 7582.4), fourLogo: cut('tb', 7582.6, 7588.4),
    // film b-roll (muted), snapped to shots
    klTop: cut('tb', 42.2, 47.8), klCity: cut('tb', 74.1, 78.55), klFight: cut('tb', 104.0, 108.5), klFight2: cut('tb', 132.2, 137.8), yelenaGlass: cut('tb', 162.2, 167.8),
    lab: cut('tb', 192.2, 197.8), buckyPress: cut('tb', 312.2, 317.8), buckyPress2: cut('tb', 343.03, 346.24), committee: cut('tb', 374.02, 377.44),
    buckyHearing: cut('tb', 403.01, 405.38), valHearing: cut('tb', 435.0, 436.62), valMel: cut('tb', 489.72, 494.93), yelenaAlexei: cut('tb', 615.06, 616.72),
    yelenaSad: cut('tb', 642.54, 646.87), alexei: cut('tb', 701.64, 704.89), desert: cut('tb', 792.2, 797.8), vaultDoor: cut('tb', 822.26, 825.38), vault: cut('tb', 852.33, 857.93),
    yelenaFloor: cut('tb', 942.2, 945.63), walkerVault: cut('tb', 972.2, 976.99), ghost: cut('tb', 1062.2, 1067.8), vaultSuit: cut('tb', 1094.12, 1095.69),
    gala: cut('tb', 1123.9, 1127.64), gala2: cut('tb', 1154.6, 1160.19), buckyMel: cut('tb', 1182.2, 1187.8), teamVault: cut('tb', 1273.55, 1278.42),
    teamVault2: cut('tb', 1300.99, 1304.9), teamVault3: cut('tb', 1333.86, 1338.23), walker: cut('tb', 1362.2, 1367.42), fire: cut('tb', 1632.2, 1636.32),
    ghostDark: cut('tb', 1662.2, 1667.8), yelenaClose: cut('tb', 1693.22, 1696.79), bobFirst: cut('tb', 1722.41, 1727.33), bob: cut('tb', 1874.11, 1879.14),
    bobYelena: cut('tb', 1902.47, 1906.21), bobYelena2: cut('tb', 1934.25, 1936.41), file: cut('tb', 2265.04, 2268.2), bob2: cut('tb', 2294.44, 2297.23),
    bob3: cut('tb', 2320.3, 2325.17), soldiers: cut('tb', 2982.2, 2985.0), valNight: cut('tb', 3011.24, 3015.53), valDesert: cut('tb', 3223.37, 3228.97),
    valDesert2: cut('tb', 3252.65, 3254.85), crawl: cut('tb', 3313.96, 3317.75), crawl2: cut('tb', 3344.41, 3346.78), alexeiCar: cut('tb', 3373.14, 3375.64),
    yelenaCar: cut('tb', 3430.87, 3435.49), yelenaCar2: cut('tb', 3463.69, 3465.52), buckyBike: cut('tb', 3674.4, 3676.31), buckyBike2: cut('tb', 3734.17, 3739.59),
    bobBed: cut('tb', 3824.8, 3827.84), valTower: cut('tb', 3852.66, 3857.83), buckyTower: cut('tb', 4092.53, 4095.73), buckyTower2: cut('tb', 4122.2, 4126.01),
    towerFight: cut('tb', 4509.74, 4515.07), towerFight2: cut('tb', 4543.9, 4546.27), teamTower: cut('tb', 4575.05, 4577.21), walkerTower: cut('tb', 4603.08, 4605.08),
    alexeiTower: cut('tb', 4631.44, 4635.98), yelenaTower: cut('tb', 4723.33, 4724.95), teamTower2: cut('tb', 4754.86, 4756.64), wreck: cut('tb', 4873.73, 4877.35),
    sentry: cut('tb', 4903.46, 4905.79), yelenaStreet: cut('tb', 4992.2, 4997.8), sentry2: cut('tb', 5082.2, 5085.85), sentry3: cut('tb', 5112.38, 5117.71),
    voidFigure: cut('tb', 5384.57, 5387.94), yelenaCrowd: cut('tb', 5413.47, 5416.68), city: cut('tb', 5443.13, 5448.73), cityVoid: cut('tb', 5474.12, 5477.24),
    cityVoid4: cut('tb', 5562.46, 5565.45), walkerVoid: cut('tb', 5624.56, 5627.35), yelenaWalk: cut('tb', 5653.17, 5655.71), yelenaVoid: cut('tb', 5712.86, 5718.46),
    yelenaVoid2: cut('tb', 5743.26, 5747.93), shame: cut('tb', 5864.92, 5870.42), shame2: cut('tb', 5892.2, 5897.8), yelenaShame: cut('tb', 5954.89, 5960.49),
    yelenaShame2: cut('tb', 6012.2, 6017.8), bobRoom: cut('tb', 6074.26, 6079.13), bobRoom2: cut('tb', 6133.74, 6138.11), yelenaBob: cut('tb', 6193.46, 6195.54),
    buckyVoid: cut('tb', 6225.03, 6228.07), bobYelena3: cut('tb', 6252.2, 6255.39), nycAerial: cut('tb', 6283.97, 6286.8), teamTogether: cut('tb', 6342.2, 6345.06),
    shadows: cut('tb', 6402.2, 6407.21), alexeiEnd: cut('tb', 6555.03, 6557.78), hug: cut('tb', 6613.8, 6618.3), hug2: cut('tb', 6642.2, 6647.8), bobEnd: cut('tb', 6705.06, 6710.66),
    teamEnd: cut('tb', 6732.79, 6735.25), teamEnd2: cut('tb', 6760.28, 6765.15), valPress: cut('tb', 6791.23, 6795.14), newspaper: cut('tb', 6852.2, 6857.8),
    postTeam: cut('tb', 7416.18, 7421.78), postTeam2: cut('tb', 7448.34, 7451.88), postAlexei: cut('tb', 7488.88, 7491.96),
  }),
  beats: [
    {clip: 'wrong'},

    {chapter: 'Cold open', say: "Florence Pugh reportedly jumped off what was described as the world's second tallest building to open this film. Marvel first said no, because of the insurance.", shots: [{broll: 'klTop'}, {broll: 'klCity', at: 'tallest'}, {broll: 'klFight', at: 'Marvel'}, {broll: 'klFight2', at: 'insurance'}]},

    {say: 'And the woman doing the jumping says she has no purpose.', shots: [{broll: 'yelenaGlass'}, {broll: 'lab', at: 'purpose'}]},

    {say: "My take: eight out of ten. It's refreshing to see the villains try to do good. Yes, the setup is close to Suicide Squad. But the characters here go deeper.", shots: [{mascot: {pose: 'present', expression: 'happy', bubble: '8/10'}}, {broll: 'teamVault', at: 'Suicide'}, {image: 'keyart-team-street', at: 'characters'}]},

    {say: "So when Suicide Squad asks what the difference is, this film has a simple answer. I'm not mid.", shots: [{image: 'poster-suicide-squad-2016'}, {image: 'poster-team-orange', at: 'answer'}, {mascot: {pose: 'point', expression: 'wink', bubble: 'Not mid'}, at: 'mid'}]},

    {say: 'This is Thunderbolts.', shots: [{card: 'title'}]},

    {say: "We'll cover the setup, Bob and the Void, the death nobody expected, the asterisk, and the scene that hands it all to Doomsday.", shots: [{broll: 'teamVault'}, {broll: 'bob', at: 'Bob'}, {broll: 'cityVoid', at: 'Void'}, {broll: 'ghostDark', at: 'death'}, {broll: 'newspaper', at: 'asterisk'}, {broll: 'postTeam', at: 'scene'}]},

    {chapter: 'Same setup', say: 'Valentina Allegra de Fontaine is under investigation. At her hearing, she has a line ready.', shots: [{broll: 'committee'}, {broll: 'valHearing', at: 'hearing'}, {broll: 'buckyPress', at: 'ready'}]},

    {clip: 'heroes'},

    {say: 'So she cleans house. She sends her own deniable agents into a secret vault, each told to kill whoever they find. Yelena, John Walker, Ghost and Taskmaster all walk into the same trap.', shots: [{broll: 'valMel'}, {broll: 'desert', at: 'secret'}, {broll: 'vaultDoor', at: 'kill'}, {broll: 'vault', at: 'Yelena'}, {broll: 'walker', at: 'Walker'}, {broll: 'ghost', at: 'Ghost'}, {broll: 'teamVault2', at: 'trap'}]},

    {say: 'Val even promises Yelena some good guy material in return.', shots: [{broll: 'lab'}]},

    {say: "Suicide Squad gives you a government handler and a team nobody trusts. Thunderbolts gives you the same, then asks what happens when the team already thinks it's disposable.", shots: [{image: 'poster-suicide-squad-2016'}, {image: 'keyart-fight', at: 'Thunderbolts'}, {broll: 'teamVault3', at: 'asks'}, {mascot: {pose: 'think', expression: 'skeptic', bubble: 'Disposable?'}, at: 'disposable'}]},

    {say: 'Then Val gives the order to torch the vault, with her own people inside.', shots: [{broll: 'valTower'}, {broll: 'walker', at: 'vault'}]},

    {clip: 'torch'},

    {say: "There's one more person in that vault, and he doesn't fit.", shots: [{broll: 'fire'}, {broll: 'bobFirst', at: 'person'}]},

    {chapter: 'Bob and the Void', say: "Bob says he woke up there after a medical study. He apologises a lot. He tells the others they'd be better off if he just stayed put. Walker isn't impressed.", shots: [{broll: 'bob'}, {broll: 'bobYelena', at: 'apologises'}, {broll: 'bobYelena2', at: 'tells'}, {broll: 'bob3', at: 'stayed'}, {broll: 'walker', at: 'Walker'}]},

    {clip: 'stayBehind'},

    {say: "Bob is Val's secret project. She turns him into the Sentry, the hero she wanted. His file says delusions of grandeur and depression, and his dark side becomes the Void, which swallows New York.", shots: [{broll: 'file'}, {broll: 'sentry', at: 'Sentry'}, {broll: 'sentry3', at: 'hero'}, {image: 'still-bob', at: 'file'}, {broll: 'voidFigure', at: 'dark'}, {broll: 'city', at: 'swallows'}, {broll: 'cityVoid4', at: 'York'}]},

    {say: 'Critics singled out the way the film handles mental health, and the performances of Pugh and Lewis Pullman. Pugh said it was a huge deal that this theme got a Marvel budget.', shots: [{image: 'still-yelena'}, {image: 'still-bob', at: 'Lewis'}, {evidence: {kind: 'quote', text: "It's a huge deal that that theme was made with a Marvel budget.", who: 'Florence Pugh', source: 'TheWrap / EW, 2025'}, at: 'huge', over: 'yelenaVoid'}]},

    {say: 'The Void is depression with a very expensive lighting department. Pullman plays Bob like a man apologising for taking up space.', shots: [{broll: 'shame'}, {broll: 'shame2', at: 'lighting'}, {mascot: {pose: 'shrug', expression: 'wink', bubble: 'Budget!'}, at: 'department'}, {broll: 'bobRoom', at: 'Pullman'}, {broll: 'bobRoom2', at: 'apologising'}]},

    {say: 'Yelena opens the film saying she has no purpose. She\'s also the one who walks into the Void after him.', shots: [{broll: 'yelenaGlass'}, {broll: 'yelenaWalk', at: 'walks'}, {broll: 'yelenaVoid', at: 'Void'}]},

    {clip: 'holdIn'},

    {say: 'Afterwards, Walker, who spent the film calling Bob useless, says this.', shots: [{broll: 'teamTogether'}, {broll: 'walkerVoid', at: 'Walker'}, {broll: 'walkerTower', at: 'useless'}]},

    {clip: 'great'},

    {say: "That's the deeper character work I mean. But before the film earns that ending, it makes a cold decision about one of its own.", shots: [{broll: 'hug'}, {broll: 'hug2', at: 'before'}, {image: 'keyart-taskmaster', at: 'cold'}]},

    {chapter: 'The death', say: 'Taskmaster, played by Olga Kurylenko, dies early. Ghost kills her in the vault.', shots: [{image: 'keyart-taskmaster'}, {broll: 'ghostDark', at: 'Ghost'}]},

    {clip: 'dead'},

    {say: "The film doesn't stop for a goodbye. It moves on. Director Jake Schreier said it was not something they did lightly, and that the rewritten script had felt a little bloodless.", shots: [{broll: 'teamVault3'}, {mascot: {pose: 'facepalm', expression: 'skeptic', bubble: 'Bye, Taskmaster'}, at: 'goodbye'}, {evidence: {kind: 'quote', text: 'it was a little bloodless', who: 'Jake Schreier', role: 'Director', source: 'ComicBook.com, 2025'}, at: 'Director', over: 'vault'}]},

    {say: "That's the point. Val's people are disposable until they decide to be a team. The film even says it out loud.", shots: [{broll: 'crawl'}, {broll: 'crawl2', at: 'disposable'}, {broll: 'yelenaCar', at: 'team'}, {broll: 'alexeiCar', at: 'film'}]},

    {clip: 'disposable'},

    {say: 'The cast changed on the way too. Steven Yeun was cast as the Sentry and left when the production was delayed. Lewis Pullman replaced him. Ayo Edebiri left the role of Mel, and Geraldine Viswanathan took over.', shots: [{broll: 'sentry2'}, {card: 'list', title: 'Cast changes', items: ['Sentry: Steven Yeun → Lewis Pullman', 'Mel: Ayo Edebiri → Geraldine Viswanathan'], at: 'Steven'}, {broll: 'valMel', at: 'Geraldine'}]},

    {chapter: 'The asterisk', say: "Schreier says he pitched the asterisk himself, and didn't expect it to end up in the actual title. At the end, Val presents the team to the world.", shots: [{image: 'keyart-yellow'}, {evidence: {kind: 'quote', text: 'I did pitch the asterisk thing.', who: 'Jake Schreier', role: 'Director', source: 'Moviefone, 2025'}, at: 'pitched', over: 'teamEnd'}, {broll: 'valPress', at: 'Val'}]},

    {clip: 'meet'},

    {say: "Yelena's answer to Val is short.", shots: [{broll: 'teamEnd2'}]},

    {clip: 'ownYou'},

    {say: "A few days after release, Marvel's posters spelled out the asterisk as The New Avengers. Disney told Deadline the film had not been officially renamed. Marvel said the asterisk would be explained after release. Then it explained it on the poster.", shots: [{broll: 'newspaper'}, {image: 'poster-theatrical', at: 'posters'}, {evidence: {kind: 'quote', text: 'not been officially renamed', who: 'Disney', source: 'via Deadline, 2025'}, at: 'Disney', over: 'teamEnd'}, {mascot: {pose: 'shrug', expression: 'wink', bubble: 'The New Avengers*'}, at: 'Then'}]},

    {chapter: 'Did people come?', say: 'The people who saw it liked it. About eighty eight percent from critics on Rotten Tomatoes, and an A minus from audiences on CinemaScore.', shots: [{broll: 'teamTogether'}, {card: 'numbers', items: [{value: '88%', label: 'Rotten Tomatoes critics'}, {value: 'A-', label: 'CinemaScore'}], at: 'eighty'}]},

    {say: 'The box office was another story. Worldwide it made three hundred eighty two million dollars, on a budget of one hundred eighty million. Variety reportedly put the break-even at four hundred twenty five million.', shots: [{broll: 'nycAerial'}, {card: 'numbers', items: [{value: '$382.4M', label: 'Worldwide'}, {value: '$180M', label: 'Budget'}], at: 'Worldwide'}, {card: 'numbers', items: [{value: '$382.4M', label: 'Worldwide'}, {value: '$425M', label: 'Break-even (Variety)'}], at: 'Variety'}]},

    {say: 'In India, Sacnilk had it at about twenty four crore net. Kevin Feige\'s own explanation, as Wikipedia reports it, was that viewers thought they needed to watch the Disney Plus shows first. And that\'s my one problem with it.', shots: [{card: 'numbers', items: [{value: '₹23.92 cr', label: 'India net, to 19 Jun 2025 (Sacnilk)'}]}, {broll: 'buckyPress', at: 'Kevin'}, {broll: 'yelenaSad', at: 'Disney'}, {mascot: {pose: 'think', expression: 'skeptic', bubble: 'Homework?'}, at: 'problem'}]},

    {chapter: 'The Doomsday handoff', say: 'The last scene jumps ahead. The team is arguing about Sam Wilson, who is putting together his own Avengers.', shots: [{broll: 'postTeam'}, {broll: 'postTeam2', at: 'arguing'}]},

    {clip: 'realAvengers'},

    {say: 'Sam has filed for the name, and Alexei has a solution.', shots: [{broll: 'postTeam'}, {broll: 'postAlexei', at: 'Alexei'}]},

    {clip: 'avengerz'},

    {say: 'Then an extradimensional ship enters the atmosphere, with a four on it. Wikipedia says the Russo brothers directed this scene while making Avengers: Doomsday, and Schreier calls it a handoff.', shots: [{broll: 'ship'}, {broll: 'fourLogo', at: 'four'}, {image: 'doom-teaser-poster', at: 'Russo'}, {evidence: {kind: 'quote', text: 'we also wanted it in a way to be this handoff', who: 'Jake Schreier', role: 'Director', source: 'Moviefone, 2025'}, at: 'Schreier', over: 'ship'}]},

    {say: "Disney's Doomsday page lists Pugh, Harbour, Stan, Russell, John-Kamen and Pullman. Thunderbolts starts with a team that calls itself disposable, and ends with Marvel handing it to Doomsday.", shots: [{card: 'doom', lines: ['Avengers: Doomsday', 'Pugh · Harbour · Stan', 'Russell · John-Kamen · Pullman'], at: 'Disney'}, {image: 'keyart-team-street', at: 'Thunderbolts'}]},

    {chapter: 'My take', say: 'So, eight out of ten. Same setup as Suicide Squad, deeper characters, and villains who actually try to do good.', shots: [{mascot: {pose: 'present', expression: 'happy', bubble: '8/10'}}, {card: 'score', score: '8', reasons: ['Villains trying to do good', 'Deeper characters than the usual bad-guy team'], cons: ['Confusing if you are not an MCU fan'], at: 'eight'}]},

    {say: "My weak spot: if you're not an MCU fan, this will be confusing. Who are these characters, and what are they doing?", shots: [{mascot: {pose: 'think', expression: 'skeptic', bubble: 'Weak spot'}}, {broll: 'towerFight', at: 'Who'}]},

    {say: 'A ship with a four on it just showed up. Next on the road, The Fantastic Four: First Steps.', shots: [{broll: 'fourLogo'}, {card: 'next', at: 'Next'}]},
    {hold: 22, shots: [{card: 'endscreen'}]},
  ],
};

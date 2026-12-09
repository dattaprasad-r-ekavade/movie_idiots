// Road to Doomsday: Spider-Man: Brand New Day (2026). English long-form, 1920x1080, full-frame footage.
// Script: written in-session 9 Dec 2026 from projects/series/spider-man-brand-new-day/research/facts.md, clip windows
// from the film's subtitles (bnd.srt, lines.txt).
// Owner (9 Dec 2026): "consider me as an employee on notice period, lets auto pilot this and do however you would
// like to". The take, score (8/10) and weak spot are written as the channel's view under that delegation.
// Footage: the owner's copy of the film (picks: projects/series/spider-man-brand-new-day/picks.json, snap.py),
// dialogue clips 6 s or less.
import type {Clip, Episode} from '../types';

const SRC: Record<string, {file: string}> = {
  bnd: {file: 'D:/Movies/MCU/Spider-Man - Brand New Day (2026).mkv'},
};
const tc = (s: number) => new Date(Math.round(s * 1000)).toISOString().slice(11, 23);
/** Dark shots are lifted. */
const GAMMA: Record<string, number> = {peterDesk: 1.2, peterLetter: 1.2, peterRoom: 1.3, hulkDark: 1.3, spideyMask: 1.2, mjRoof: 1.2, kiss: 1.25, frankKitchen: 1.2, peterFace: 1.2, peterHurt: 1.2, scorpion: 1.2, dewolff: 1.2};
const lifted = (clips: Record<string, Clip>) => Object.fromEntries(Object.entries(clips).map(([id, c]) => [id, GAMMA[id] ? {...c, gamma: GAMMA[id]} : c]));
/** Muted b-roll, or a dialogue clip when `line` is given. Times are seconds in the source. */
const cut = (src: string, from: number, to: number, line?: string): Clip => ({from: tc(from), to: tc(to), source: SRC[src].file, ...(line ? {line} : {broll: true})});

const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/Spider-Man:_Brand_New_Day', note: 'Plot (Strange\'s spell, four years as an anonymous Spider-Man, changing powers, Banner\'s inhibitor, Jean Grey possessing MJ and Banner, her sister Sara and the DODC, Castle shooting at Jean, May\'s grave, the handshake with Ned); cast (Sadie Sink as Jean Grey, Tramell Tillman as Bill Metzger, Jon Bernthal, Mark Ruffalo, Michael Mando); Cretton the top choice by September 2024; filming from 3 August 2025 in Glasgow as "Blue Oasis"; Holland\'s concussion on 19 September 2025; worldwide opening of $932 million, second-best of all time; highest-grossing Hollywood film in India; CinemaScore A; critic quotes (Gleiberman, Ehrlich, Fear, Hammond, Bibbiani); extended cut "[Brand New] Brand New Day" (4 December) with a Wong and Strange post-credits scene; Tom Holland in Doomsday "reported" only.'},
  {url: 'https://www.the-numbers.com/movie/spider-man-brand-new-day-(2026)', note: 'Worldwide $2,533,581,032; domestic opening $360,091,572; budget $225 million (reported); US release 31 July 2026; extended cut re-release 4 December 2026.'},
  {url: 'https://sacnilk.com/news/spider-man-brand-new-day-every-box-office-record-broken-in-india-north-america-and-worldwide', note: 'India: "Biggest opening day ever for a non-Indian film with 72.50 crore gross"; biggest North American opening weekend with $360 million.'},
  {url: 'https://www.sacnilk.com/news/spider-man-brand-new-day-opening-weekend-collection-spidey-grosses-over-306-cr-approximate-in-india-crushing-avengers-endgame-by-over-93', note: 'India opening weekend about ₹306 crore gross (Sunday estimated).'},
  {url: 'https://www.businesstoday.in/trending/box-office/story/spider-man-brand-new-day-box-office-collection-day-12-marvel-film-nears-rs500-crore-gross-in-india-548218-2026-08-10', note: 'India after 12 days: about ₹497.09 crore gross, ₹415.64 crore net (Sacnilk).'},
  {url: 'https://www.rottentomatoes.com/m/spider_man_brand_new_day', note: 'Rotten Tomatoes 90 percent critics (441 reviews), 97 percent audience; runtime 2h 25m; PG-13.'},
  {url: 'https://www.metacritic.com/movie/spider-man-brand-new-day/', note: 'Metascore 66, based on 56 critic reviews.'},
];

export const episode: Episode = {
  slug: 'spider-man-brand-new-day',
  film: 'Spider-Man: Brand New Day',
  year: 2026,
  title: 'Spider-Man: Brand New Day: The Loneliest Spider-Man | Road to Doomsday',
  source: SRC.bnd.file,
  next: 'Avengers: Doomsday',
  screen: 'full',
  sources: SOURCES,
  captionText: {},
  youtube: {
    description: "Nobody remembers Peter Parker. Brand New Day gives him four years alone, a city full of guests, powers that turn on him, and a girl who says no. Why it is the most grown-up Spider-Man film, where it gets too crowded, the record box office in India and worldwide, and what it leaves for Avengers: Doomsday.",
    hashtags: ['SpiderMan', 'BrandNewDay', 'RoadToDoomsday'],
    tags: ['spider-man brand new day', 'spider-man 4', 'brand new day', 'tom holland', 'zendaya', 'jacob batalon', 'sadie sink', 'jean grey', 'jon bernthal', 'punisher', 'mark ruffalo', 'hulk', 'tramell tillman', 'destin daniel cretton', 'spider-man no way home', 'avengers doomsday', 'road to doomsday', 'mcu', 'marvel', 'movie idiots'],
    hi: {
      title: 'Spider-Man: Brand New Day: सबसे अकेला Spider-Man | Road to Doomsday',
      description: 'Peter Parker को कोई याद नहीं करता. Brand New Day में चार साल का अकेलापन, शहर भर के मेहमान, बेकाबू होती powers, और एक लड़की जो मना कर देती है. ये अब तक की सबसे mature Spider-Man film क्यों है, कहाँ भीड़ ज़्यादा हो जाती है, India और दुनिया भर का record box office, और Avengers: Doomsday के लिए क्या छोड़ जाती है.',
    },
  },
  musicCredit: '"Golden Hour", original music made for Movie Idiots. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0). Orchestral samples: VSCO 2 Community Edition by Versilian Studios and Simon Dalzell.',
  footageCredit: 'Film clips for commentary: Spider-Man: Brand New Day (2026), Sony Pictures / Marvel Studios. Stills and posters for commentary: Spider-Man: Brand New Day (2026), Spider-Man: No Way Home (2021), Avengers: Doomsday (2026).',
  clips: lifted({
    // dialogue clips (film audio + subtitle)
    letter: cut('bnd', 78.5, 81.2, 'Hi. My name is Peter Parker.'),
    hardThing: cut('bnd', 164.6, 169.7, "And sometimes, Spider-Man has to do the hard thing, / even if it breaks Peter Parker's heart."),
    dumbDumb: cut('bnd', 675.0, 677.3, "Who do you think's downrange of that tank, / dumb-dumb?"),
    potato: cut('bnd', 1131.6, 1137.6, 'Whereas the New Avengers / are focusing on big potato stuff.'),
    birds: cut('bnd', 2415.8, 2419.8, 'Web! Stop! Birds, birds, birds! / Web! Stop.'),
    sentence: cut('bnd', 4358.8, 4363.6, "Living like this, it's a lifestyle? Is that what you think? / Kid, this is a sentence."),
    onlyHulk: cut('bnd', 4875.7, 4881.7, 'No Banner. No girl. / Only Hulk.'),
    noLove: cut('bnd', 5463.5, 5465.8, "I don't love you."),
    peterOrSpidey: cut('bnd', 7016.4, 7021.3, 'Are you Peter Parker? / Or are you Spider-Man?'),
    both: cut('bnd', 7054.3, 7055.35, "I'm both."),
    notAlone: cut('bnd', 7975.4, 7977.8, "I'm not gonna do this alone anymore."),
    imPeter: cut('bnd', 8102.5, 8103.9, "I'm Peter."),
    // film b-roll (muted), snapped to shots
    peterDesk: cut('bnd', 103.73, 107.23), peterLetter: cut('bnd', 131.47, 135.84), spideyLedge: cut('bnd', 162.2, 167.8), spideyCity: cut('bnd', 192.32, 197.92),
    nedCall: cut('bnd', 281.95, 284.95), peterBed: cut('bnd', 372.08, 375.41), spideySkyline: cut('bnd', 523.4, 528.11), spideySwing: cut('bnd', 552.2, 557.8),
    tankStreet: cut('bnd', 614.99, 616.74), spideyStreet: cut('bnd', 642.1, 645.39), frankVan: cut('bnd', 672.09, 674.88), frank: cut('bnd', 704.17, 707.2),
    heli: cut('bnd', 881.34, 885.67), peterRoom: cut('bnd', 912.37, 917.97), bomb: cut('bnd', 943.15, 945.19), spideyPool: cut('bnd', 1152.99, 1154.94),
    yelena: cut('bnd', 1214.97, 1220.57), scanner: cut('bnd', 1302.18, 1305.13), theHand: cut('bnd', 1365.04, 1366.82), metzger: cut('bnd', 1422.2, 1424.92),
    metzgerSpidey: cut('bnd', 1483.74, 1488.02), peterParty: cut('bnd', 1753.67, 1756.5), mjParty: cut('bnd', 1843.18, 1845.21), rooftopKids: cut('bnd', 1932.52, 1935.72),
    maySpidey: cut('bnd', 2083.35, 2087.21), molt: cut('bnd', 2113.91, 2118.11), peterSuit: cut('bnd', 2263.89, 2269.49), spideyBridge: cut('bnd', 2352.2, 2357.8),
    webFail: cut('bnd', 2384.09, 2385.09), birdsSky: cut('bnd', 2413.79, 2415.66), scorpion: cut('bnd', 2503.46, 2505.67), dewolff: cut('bnd', 2652.82, 2656.28),
    classroom: cut('bnd', 2710.38, 2715.71), banner: cut('bnd', 2833.5, 2839.1), inhibitorHud: cut('bnd', 2982.2, 2985.39), wedding: cut('bnd', 3223.97, 3225.63),
    heliMan: cut('bnd', 3280.57, 3284.86), mjRoof: cut('bnd', 3372.87, 3375.24), kiss: cut('bnd', 3462.2, 3467.8), mjCity: cut('bnd', 3552.2, 3557.8),
    mjRed: cut('bnd', 3580.21, 3585.33), mjRedBridge: cut('bnd', 3613.45, 3616.07), frankMj: cut('bnd', 3882.2, 3887.63), jeanFile: cut('bnd', 3911.49, 3916.95),
    mjInhibitor: cut('bnd', 4155.11, 4160.71), spideyMask: cut('bnd', 4181.1, 4186.47), frankKitchen: cut('bnd', 4362.2, 4367.8), jean: cut('bnd', 4515.14, 4518.34),
    hulkDark: cut('bnd', 4604.9, 4607.02), jeanScream: cut('bnd', 4693.61, 4698.98), bannerHurt: cut('bnd', 4813.73, 4817.81), hulkSpidey: cut('bnd', 4903.86, 4908.73),
    hulkFace: cut('bnd', 5052.47, 5055.46), metzgerLab: cut('bnd', 5111.36, 5114.86), metzgerCops: cut('bnd', 5202.2, 5206.66),
    mjLetter: cut('bnd', 5293.08, 5298.25), peterFace: cut('bnd', 5384.3, 5389.9), peterHurt: cut('bnd', 5442.36, 5447.96), mjSwing: cut('bnd', 5532.2, 5537.8),
    nedApp: cut('bnd', 5622.91, 5625.62), spideyCouch: cut('bnd', 5714.71, 5716.62), yelenaScreen: cut('bnd', 5864.74, 5866.4), sistersPark: cut('bnd', 5984.44, 5987.31),
    jeanPark: cut('bnd', 6103.73, 6106.97), jeanLab: cut('bnd', 6191.81, 6197.27), jeanGlow: cut('bnd', 6343.72, 6347.42), spideyHall: cut('bnd', 6402.44, 6406.81),
    jeanPower: cut('bnd', 6552.59, 6558.19), jeanScream2: cut('bnd', 6582.2, 6587.8), frankGun: cut('bnd', 6612.2, 6617.52), island: cut('bnd', 6643.27, 6646.8),
    handFight: cut('bnd', 6764.97, 6766.71), frankDrive: cut('bnd', 6912.78, 6917.91), peterUnmasked: cut('bnd', 6973.97, 6977.84),
    webRoom: cut('bnd', 7124.7, 7127.07), mayMem: cut('bnd', 7332.2, 7337.08), peterJean: cut('bnd', 7454.49, 7458.74),
    hospitalFrank: cut('bnd', 7662.41, 7667.53), peterHosp: cut('bnd', 7724.6, 7727.38), crowd: cut('bnd', 7842.2, 7847.8), crowdPeter: cut('bnd', 7872.2, 7877.8),
    grave: cut('bnd', 7992.2, 7995.15), peterFlowers: cut('bnd', 8082.2, 8087.8), handshake: cut('bnd', 8114.65, 8119.4),
  }),
  beats: [
    {clip: 'letter'},

    {chapter: 'Cold open', say: "Peter is writing to a girl who doesn't know he exists. In No Way Home, Doctor Strange made the world forget him. Brand New Day starts four years later.", shots: [{broll: 'peterLetter'}, {image: 'poster-no-way-home', at: 'No'}, {broll: 'spideyLedge', at: 'Brand'}]},

    {clip: 'hardThing'},

    {say: "Our take: eight out of ten. This is the most grown-up Spider-Man film Marvel has made. It lets Peter be alone, and it refuses the easy fix.", shots: [{mascot: {pose: 'present', expression: 'happy', bubble: '8/10'}}, {image: 'keyart-reflection', at: 'grown'}, {broll: 'peterBed', at: 'alone'}]},

    {say: 'This is Spider-Man: Brand New Day.', shots: [{card: 'title'}]},

    {say: "But it also fills his empty life with half the city's heroes and villains. So whose movie is this?", shots: [{image: 'still-spidey-frank'}, {mascot: {pose: 'think', expression: 'skeptic', bubble: 'Whose movie?'}, at: 'whose'}]},

    {say: "We'll cover the four lonely years, the guests who keep walking in, the powers that turn on him, the girl who says no, and the records it broke, including in India.", shots: [{broll: 'spideySkyline'}, {broll: 'frank', at: 'guests'}, {broll: 'molt', at: 'powers'}, {broll: 'mjCity', at: 'girl'}, {broll: 'crowd', at: 'records'}]},

    {chapter: 'Four years alone', say: "The first act is the best part. Peter lives in a small flat with a view of the Queensboro Bridge. He fights crime every night, and he has nobody to tell.", shots: [{broll: 'peterRoom'}, {broll: 'spideyBridge', at: 'Queensboro'}, {broll: 'spideySwing', at: 'fights'}, {broll: 'peterBed', at: 'nobody'}]},

    {say: "MJ and Ned are off at college, happy, without him. They don't know what they lost. That's sadder than any villain in the film.", shots: [{broll: 'nedCall'}, {broll: 'peterParty', at: 'happy'}, {broll: 'mjParty', at: 'know'}, {mascot: {pose: 'idle', expression: 'sad', bubble: 'Oof'}, at: "That's"}]},

    {say: "Director Destin Daniel Cretton, who made Shang-Chi, shoots it small. Quiet rooms and long silences. Most Marvel films are afraid of that much quiet. This one leans in.", shots: [{broll: 'peterDesk'}, {broll: 'rooftopKids', at: 'shoots'}, {broll: 'peterLetter', at: 'rooms'}, {broll: 'spideyCity', at: 'Most'}, {image: 'keyart-peter-hoodie', at: 'leans'}]},

    {say: "Then the quiet ends, and the guests arrive.", shots: [{broll: 'tankStreet'}, {broll: 'spideyStreet', at: 'guests'}]},

    {chapter: 'A crowded city', say: "First, Frank Castle, the Punisher, played by Jon Bernthal. Spider-Man tells him innocent people get hurt. Frank has an answer.", shots: [{broll: 'frankVan'}, {broll: 'frank', at: 'Punisher'}, {broll: 'frankDrive', at: 'Bernthal'}, {broll: 'tankStreet', at: 'innocent'}, {broll: 'spideyStreet', at: 'Frank'}]},

    {clip: 'dumbDumb'},

    {say: "Then Yelena turns up in a bathhouse, explaining how the hero business works now.", shots: [{broll: 'spideyPool'}, {broll: 'yelena', at: 'bathhouse'}]},

    {clip: 'potato'},

    {say: "Then the Hand, then Scorpion, then Bill Metzger, played by Tramell Tillman, who runs Damage Control. Each one is fun. Together, they push Peter to the side of his own film.", shots: [{broll: 'theHand'}, {broll: 'scorpion', at: 'Scorpion'}, {broll: 'metzger', at: 'Metzger'}, {broll: 'metzgerSpidey', at: 'Damage'}, {card: 'list', title: 'Who walks through Peter\'s movie', items: ['Frank Castle', 'Yelena Belova', 'The Hand', 'Scorpion', 'Bill Metzger', 'Bruce Banner and the Hulk', 'Jean Grey'], at: 'Each'}]},

    {say: "Rolling Stone's David Fear said Peter risks becoming a supporting player in his own movie. We agree, for about an hour of it.", shots: [{broll: 'heliMan'}, {evidence: {kind: 'quote', text: 'a supporting player in his own movie', who: 'David Fear', source: 'Rolling Stone, 2026 (via Wikipedia)'}, at: 'Fear', over: 'heliMan'}, {mascot: {pose: 'point', expression: 'skeptic', bubble: 'An hour'}, at: 'agree'}]},

    {say: "And while the guests crowd in, Peter's own body starts to change.", shots: [{broll: 'peterSuit'}, {broll: 'molt', at: 'body'}]},

    {chapter: 'Powers that turn on him', say: "His powers mutate. He sheds his skin. Webs shoot out of his wrists on their own, and his senses go into overload.", shots: [{broll: 'molt'}, {broll: 'spideyBridge', at: 'Webs'}, {broll: 'birdsSky', at: 'overload'}]},

    {clip: 'birds'},

    {say: "It's funny, and it's also scary. He loses control and hurts a police officer. So he goes to the one person who knows about a body you can't control: Bruce Banner.", shots: [{broll: 'webRoom'}, {broll: 'spideyHall', at: 'scary'}, {broll: 'dewolff', at: 'police'}, {broll: 'classroom', at: 'goes'}, {broll: 'banner', at: 'Bruce'}]},

    {say: "Banner helps him build an inhibitor to keep the powers down. That's a lovely little idea: a Spider-Man who wants less power, not more.", shots: [{broll: 'scanner'}, {broll: 'inhibitorHud', at: 'inhibitor'}, {broll: 'peterSuit', at: "That's"}, {mascot: {pose: 'thumbsUp', expression: 'happy', bubble: 'Less power'}, at: 'wants'}]},

    {say: "But someone else is in the city, and she doesn't need powers to get close to Peter. She borrows other people.", shots: [{broll: 'jeanFile'}, {broll: 'jeanScream', at: 'she'}, {broll: 'mjRoof', at: 'borrows'}]},

    {chapter: 'Jean Grey', say: "That's Jean Grey, played by Sadie Sink, a telepath who can take over other people's bodies. On a rooftop, she takes over MJ, and kisses Peter.", shots: [{broll: 'jean'}, {broll: 'jeanGlow', at: 'telepath'}, {broll: 'mjCity', at: 'rooftop'}, {broll: 'mjRed', at: 'takes'}, {broll: 'kiss', at: 'kisses'}]},

    {say: "It's the cruelest scene in the film. The one person Peter wants back is used against him.", shots: [{broll: 'mjRedBridge'}, {broll: 'spideyMask', at: 'one'}, {broll: 'kiss', at: 'used'}]},

    {say: "Later, at Frank's place, Peter thinks Frank chose this life. Frank's answer could be the film's thesis.", shots: [{broll: 'frankMj'}, {broll: 'frankKitchen', at: 'chose'}]},

    {clip: 'sentence'},

    {say: "Then Jean takes over Banner, and the inhibitor plan goes very wrong.", shots: [{broll: 'bannerHurt'}, {broll: 'hulkDark', at: 'goes'}]},

    {clip: 'onlyHulk'},

    {say: "The Hulk fight is big and loud, and Peter uses Shocker's old gauntlet from Homecoming on him. It's the most Marvel part of the film, and the least Peter.", shots: [{broll: 'hulkSpidey'}, {broll: 'hulkFace', at: "Shocker's"}, {broll: 'metzgerCops', at: 'most'}, {mascot: {pose: 'shrug', expression: 'skeptic', bubble: 'Big. Loud.'}, at: 'least'}]},

    {chapter: 'The girl who says no', say: "Then comes the scene that makes this film. Peter tells MJ everything. The letter, the past, who he is. And she listens.", shots: [{broll: 'peterFace'}, {broll: 'mjInhibitor', at: 'tells'}, {broll: 'peterHurt', at: 'listens'}]},

    {clip: 'noLove'},

    {say: "She thanks him for protecting her, and says she doesn't even know him. Every other superhero movie would have made her remember. This one doesn't. That's the easy fix it refuses, and it's the bravest choice in the film.", shots: [{broll: 'peterHurt'}, {broll: 'mjSwing', at: 'Every'}, {broll: 'peterFace', at: 'refuses'}, {mascot: {pose: 'present', expression: 'sad', bubble: 'No easy fix'}, at: 'bravest'}]},

    {say: "Then we find out who Jean really is.", shots: [{broll: 'yelenaScreen'}, {broll: 'jeanPark', at: 'Jean'}]},

    {chapter: 'Two people, one choice', say: "Jean had a sister, Sara, another telepath, taken by Damage Control for experiments. Damage Control wasn't only cleaning up after heroes. It was experimenting on them. You'll see that twist coming, but it gives Jean a reason.", shots: [{broll: 'sistersPark'}, {broll: 'jeanLab', at: 'telepath'}, {broll: 'metzgerLab', at: 'Damage'}, {broll: 'metzgerSpidey', at: 'cleaning'}, {broll: 'jeanFile', at: 'experimenting'}, {broll: 'jeanGlow', at: 'twist'}, {broll: 'jeanPower', at: 'reason'}]},

    {say: "And she asks Peter the question the whole film is built on.", shots: [{broll: 'jeanScream2'}, {broll: 'peterUnmasked', at: 'question'}]},

    {clip: 'peterOrSpidey'},

    {clip: 'both'},

    {say: "Then a memory of Aunt May gives him the answer he needed four years ago.", shots: [{broll: 'maySpidey'}, {broll: 'mayMem', at: 'Aunt'}]},

    {say: "We love you not because you're special, we love you because you're you, she says. Then a shot is fired at Jean, and Peter takes it for her.", shots: [{broll: 'mayMem'}, {broll: 'maySpidey', at: 'special'}, {broll: 'peterJean', at: 'Then'}, {broll: 'frankGun', at: 'fired'}, {broll: 'hospitalFrank', at: 'takes'}]},

    {say: "He wakes up in hospital with Frank by his bed. Jean has left the city. Metzger is gone, and Damage Control is under investigation. And at May's grave, Peter makes a promise.", shots: [{broll: 'peterHosp'}, {broll: 'hospitalFrank', at: 'Frank'}, {broll: 'island', at: 'Metzger'}, {broll: 'metzgerCops', at: 'Damage'}, {broll: 'grave', at: 'grave'}]},

    {clip: 'notAlone'},

    {say: "So he walks up to Ned, a stranger now, and starts again.", shots: [{broll: 'peterFlowers'}, {broll: 'nedApp', at: 'stranger'}]},

    {clip: 'imPeter'},

    {say: "And the old handshake still works. That's the whole film in one shot: nobody remembers him, and he chooses to start over anyway.", shots: [{broll: 'handshake'}, {broll: 'crowdPeter', at: "That's"}, {image: 'keyart-reflection', at: 'chooses'}]},

    {chapter: 'Did people come?', say: "They came. Critics gave it ninety percent on Rotten Tomatoes, audiences ninety seven, and CinemaScore an A. Not everyone loved it. Variety called it clunkily episodic and half an hour too long.", shots: [{broll: 'crowd'}, {card: 'numbers', items: [{value: '90%', label: 'Rotten Tomatoes critics'}, {value: '97%', label: 'Audience'}, {value: 'A', label: 'CinemaScore'}], at: 'ninety'}, {evidence: {kind: 'quote', text: 'clunkily episodic ... half an hour too long', who: 'Owen Gleiberman', source: 'Variety, 2026 (via Wikipedia)'}, at: 'Variety', over: 'crowdPeter'}]},

    {say: "In North America it opened to three hundred sixty million dollars, the biggest opening weekend ever there. Worldwide it made about two point five three billion dollars, on a reported budget of two hundred twenty five million.", shots: [{broll: 'spideySkyline'}, {card: 'numbers', items: [{value: '$360.1M', label: 'North America, opening weekend'}], at: 'three'}, {card: 'numbers', items: [{value: '$2.53B', label: 'Worldwide'}, {value: '$225M', label: 'Budget (reported)'}], at: 'Worldwide'}]},

    {say: "And in India, Sacnilk counted seventy two and a half crore gross on day one, the biggest opening day ever for a non-Indian film. After twelve days, it was near five hundred crore gross.", shots: [{image: 'poster-theatrical'}, {card: 'numbers', items: [{value: '₹72.50 cr', label: 'India, day one gross (Sacnilk)'}], at: 'seventy'}, {card: 'numbers', items: [{value: '₹497.09 cr', label: 'India gross, 12 days (Sacnilk)'}], at: 'twelve'}]},

    {chapter: 'Our take', say: "So, eight out of ten. The most grown-up Spider-Man film, with Tom Holland's best performance, and the courage to let MJ say no.", shots: [{card: 'score', score: '8', reasons: ['Four lonely years, shot with patience', "Tom Holland's best Peter", 'MJ does not fall back in love'], cons: ['Too many guests', 'The Damage Control twist is easy to guess']}]},

    {say: "The weak spot: too many guests. For an hour, Peter is a supporting player in his own film, and the Damage Control twist is easy to see coming.", shots: [{mascot: {pose: 'think', expression: 'skeptic', bubble: 'Weak spot'}}, {broll: 'hulkSpidey', at: 'hour'}, {broll: 'metzgerLab', at: 'twist'}]},

    {say: "The extended cut adds a scene with Wong and Doctor Strange. Will Peter be in Doomsday? Marvel hasn't confirmed it. Next on the road: Avengers: Doomsday.", shots: [{image: 'keyart-swing'}, {image: 'doom-teaser-poster', at: 'Doomsday'}, {card: 'next', at: 'Next'}]},
    {hold: 22, shots: [{card: 'endscreen'}]},
  ],
};

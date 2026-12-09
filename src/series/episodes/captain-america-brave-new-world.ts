// Road to Doomsday: Captain America: Brave New World (2025). English long-form, 1920x1080, full-frame footage.
// Script: projects/series/captain-america-brave-new-world/script-draft.md (Claude draft, independent review applied,
// plot checked against the owner's copy of the film's subtitles, 8 Dec 2026).
// Owner (7-8 Dec 2026): 6.5/10; "did we need this movie?" No: "a long Falcon and Winter Soldier episode that got
// reshot into a movie"; what worked: Harrison Ford as Ross; weak spots: disjointed story, visible rewrites, "Sam Wilson
// is still not people's Captain America yet"; all opinion lines approved; thumbnail Ford vs Sam + "GET OFF MY PLANE!"
// (Air Force One gag, paid off in "The president"); "go" to voice and render.
// Footage: the owner's copy of the film (picks: projects/series/captain-america-brave-new-world/picks.json, snap.py),
// dialogue clips 6 s or less.
import type {Clip, Episode} from '../types';

const SRC: Record<string, {file: string}> = {
  bnw: {file: 'D:/Movies/MCU/Captain America - Brave New World (2025).mkv'},
};
const tc = (s: number) => new Date(Math.round(s * 1000)).toISOString().slice(11, 23);
/** Dark shots are lifted. */
const GAMMA: Record<string, number> = {rossDark: 1.3, isaiahHome2: 1.2, prisonSam: 1.2, rossOval: 1.25, rossOval2: 1.2, labShield: 1.35, sternsShadow: 1.3, bucky: 1.25, bucky2: 1.25, bucky3: 1.25, rossRoom: 1.25, rossRoom2: 1.25, rossEyes: 1.2, samRaft: 1.2, raft: 1.3, sternsCell: 1.3, notSteve: 1.2, buckyLine: 1.25, others: 1.3};
const lifted = (clips: Record<string, Clip>) => Object.fromEntries(Object.entries(clips).map(([id, c]) => [id, GAMMA[id] ? {...c, gamma: GAMMA[id]} : c]));
/** Muted b-roll, or a dialogue clip when `line` is given. Times are seconds in the source. */
const cut = (src: string, from: number, to: number, line?: string): Clip => ({from: tc(from), to: tc(to), source: SRC[src].file, ...(line ? {line} : {broll: true})});

const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/Captain_America:_Brave_New_World', note: 'Development (New World Order title, Onah hired July 2022, retitled June 2023, release-date moves), reshoots (about 22 days in 2024), Esposito replacing the Serpent Society roles of Seth Rollins and Rosa Salazar, Ford replacing William Hurt, Red Hulk marketing, box office, break-even, reception, CinemaScore.'},
  {url: 'https://www.thewrap.com/captain-america-brave-new-world-changes-reshoots-director-interview/', note: 'Julius Onah on the changes: the Leader\'s telekinesis dropped, the Serpent Society "always a part of the story", the finale moved to D.C. ("the bigger swerve"), the Isaiah prison scene rewritten.'},
  {url: 'https://www.deseret.com/entertainment/2024/11/05/captain-america-brave-new-world-reshoot-rumors', note: 'Reshoots (22 days, citing THR); Collider\'s test-screening report, unconfirmed.'},
  {url: 'https://thewaltdisneycompany.com/news/captain-america-brave-new-world-cast/', note: 'Cast and character names; Anthony Mackie on Sam\'s "brute force".'},
  {url: 'https://www.the-numbers.com/movie/Captain-America-Brave-New-World-(2025)', note: 'Budget $180 million; domestic opening $88.8 million; worldwide $415.1 million.'},
  {url: 'https://www.sacnilk.com/movie/Captain_America_Brave_New_World_2025', note: 'India: ₹22.84 crore net (Sacnilk, to 14 April 2025).'},
  {url: 'https://en.wikipedia.org/wiki/Thaddeus_Ross_(Marvel_Cinematic_Universe)', note: 'William Hurt played Ross from The Incredible Hulk (2008); Hurt died in March 2022.'},
  {url: 'https://slashfilm.com/1496868/air-force-one-screenwriter-famous-line-concern', note: 'Air Force One (1997): "Get off my plane!"'},
  {url: 'https://www.gamesradar.com/entertainment/marvel-movies/harrison-ford-sdcc-interview-red-hulk-marvel-mcu', note: 'Harrison Ford on Red Hulk: "My wife thinks I look like that all the time."'},
  {url: 'https://movies.disney.com/avengers-doomsday', note: 'Disney\'s Avengers: Doomsday page lists Anthony Mackie and Danny Ramirez.'},
];

export const episode: Episode = {
  slug: 'captain-america-brave-new-world',
  film: 'Captain America: Brave New World',
  year: 2025,
  title: 'Captain America: Brave New World: Did We Need This Movie? | Road to Doomsday',
  source: SRC.bnw.file,
  next: 'Thunderbolts*',
  screen: 'full',
  sources: SOURCES,
  captionText: {'Thunderbolts star': 'Thunderbolts*'},
  youtube: {
    description: "Sam Wilson finally has the shield and his own movie. So did we need Captain America: Brave New World? The retitle and the reshoots, Sidewinder added and the Serpent Society cut down, the story in two minutes, the Red Hulk twist that was in a Happy Meal, Sam without the serum, the box office, and what carries into Avengers: Doomsday.",
    hashtags: ['CaptainAmerica', 'AvengersDoomsday', 'RoadToDoomsday'],
    tags: ['captain america brave new world', 'brave new world', 'captain america 4', 'sam wilson', 'anthony mackie', 'harrison ford', 'red hulk', 'thaddeus ross', 'the leader', 'samuel sterns', 'sidewinder', 'isaiah bradley', 'reshoots', 'avengers doomsday', 'road to doomsday', 'mcu', 'marvel', 'brave new world review', 'brave new world explained', 'movie idiots'],
    hi: {
      title: 'Captain America: Brave New World: क्या इस film की ज़रूरत थी? | Road to Doomsday',
      description: 'Sam Wilson के पास आख़िरकार shield भी है और अपनी film भी. तो क्या Brave New World की ज़रूरत थी? नया title और reshoots, Sidewinder की entry, दो minute में कहानी, Happy Meal में छिपा Red Hulk twist, serum के बिना Sam, box office, और Avengers: Doomsday से link.',
    },
  },
  musicCredit: '"Golden Hour", original music made for Movie Idiots. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0). Orchestral samples: VSCO 2 Community Edition by Versilian Studios and Simon Dalzell.',
  footageCredit: 'Film clips for commentary: Captain America: Brave New World (2025), Marvel Studios.',
  clips: lifted({
    // dialogue clips (film audio + subtitle)
    notSteve: cut('bnw', 1791.5, 1794.9, "You're not Steve Rogers."),
    rebuild: cut('bnw', 1226.3, 1229.8, 'To help me rebuild the Avengers.'),
    red: cut('bnw', 5503.33, 5504.95, 'Since when were they red?'),
    buckyLine: cut('bnw', 4938.1, 4944.1, "He gave you that shield not because you're the strongest, but because you're you."),
    enough: cut('bnw', 6332.2, 6338.2, "Makes you wonder if you'll ever just be... enough."),
    avengers: cut('bnw', 6435.4, 6440.6, "'Cause Ross was right about one thing. The world needs the Avengers."),
    others: cut('bnw', 7086.0, 7092.0, "We'll see what happens when you have to protect this place from the others."),
    // film b-roll (muted), snapped to shots
    rossDark: cut('bnw', 42.2, 47.8), rossPodium: cut('bnw', 104.88, 110.48), news1: cut('bnw', 132.62, 138.22), news2: cut('bnw', 162.2, 167.8),
    samShield: cut('bnw', 250.73, 255.98), torresSuit: cut('bnw', 582.94, 586.44), rossGrave: cut('bnw', 642.2, 647.8), rossGrave2: cut('bnw', 672.2, 676.23),
    samTorres: cut('bnw', 734.51, 739.09), samTorres2: cut('bnw', 764.12, 769.72), isaiahHome: cut('bnw', 971.95, 976.08), isaiahHome2: cut('bnw', 1001.61, 1005.56),
    isaiahSuit: cut('bnw', 1060.92, 1065.04), whNight: cut('bnw', 1091.37, 1095.24), whArrive: cut('bnw', 1123.23, 1128.83), rossOffice: cut('bnw', 1183.62, 1188.95),
    rossOffice2: cut('bnw', 1212.2, 1217.8), rossOffice3: cut('bnw', 1244.69, 1250.29), samOffice: cut('bnw', 1273.71, 1277.0), summit: cut('bnw', 1364.18, 1365.42),
    rossSpeech: cut('bnw', 1392.2, 1397.62), summitCrowd: cut('bnw', 1421.9, 1425.19), globe: cut('bnw', 1451.77, 1455.01), chaos: cut('bnw', 1484.97, 1486.38),
    chase: cut('bnw', 1542.57, 1544.98), isaiahNight: cut('bnw', 1602.79, 1608.39), rossOval: cut('bnw', 1664.6, 1666.22), samRoss: cut('bnw', 1724.12, 1727.37),
    rossOval2: cut('bnw', 1752.2, 1757.8), prisonSam: cut('bnw', 1933.08, 1935.53), prisonIsaiah: cut('bnw', 1992.2, 1997.8), sidewinder: cut('bnw', 2292.2, 2297.8),
    sidewinder2: cut('bnw', 2321.8, 2326.38), rossDesk: cut('bnw', 2385.07, 2389.24), rossDesk2: cut('bnw', 2412.2, 2417.22), rossPlane: cut('bnw', 2654.01, 2659.61),
    rossPlane2: cut('bnw', 2682.2, 2687.8), rossPhone: cut('bnw', 2831.48, 2836.85), labShield: cut('bnw', 3134.74, 3140.34), ozaki: cut('bnw', 3191.84, 3197.17),
    rossBlossom: cut('bnw', 3253.15, 3257.1), sidewinder3: cut('bnw', 3824.05, 3825.09), sidewinder4: cut('bnw', 3913.98, 3915.3), samFly: cut('bnw', 3974.7, 3977.2),
    pilot: cut('bnw', 4063.92, 4065.37), rossRoom: cut('bnw', 4185.08, 4190.68), rossRoom2: cut('bnw', 4212.2, 4215.23), rossEyes: cut('bnw', 4272.92, 4278.52),
    fleet: cut('bnw', 4332.14, 4335.47), fleet2: cut('bnw', 4363.42, 4367.0), blast: cut('bnw', 4394.5, 4396.7), drone: cut('bnw', 4423.9, 4426.06),
    rossRed: cut('bnw', 4455.1, 4460.7), rossRed2: cut('bnw', 4482.34, 4487.94), samWings: cut('bnw', 4513.2, 4515.61), samDive: cut('bnw', 4574.55, 4576.59),
    missiles: cut('bnw', 4602.5, 4605.66), samShield2: cut('bnw', 4664.27, 4665.55), pills: cut('bnw', 4724.24, 4725.7), sternsShadow: cut('bnw', 4754.52, 4760.12),
    bucky: cut('bnw', 4902.2, 4907.0), bucky2: cut('bnw', 4933.2, 4935.41), bucky3: cut('bnw', 4962.2, 4967.4), rossPhone2: cut('bnw', 5172.2, 5175.31),
    roseGarden: cut('bnw', 5264.66, 5270.26), press: cut('bnw', 5324.72, 5330.32), crowdPhone: cut('bnw', 5443.38, 5444.91), rossFall: cut('bnw', 5473.33, 5475.03),
    redArm: cut('bnw', 5533.97, 5535.17), samArrive: cut('bnw', 5564.21, 5566.2), redHulk2: cut('bnw', 5743.35, 5746.22), redVsSam: cut('bnw', 5775.09, 5776.75),
    redHulk3: cut('bnw', 5833.89, 5835.6), redClose: cut('bnw', 5952.97, 5956.01), calm: cut('bnw', 5982.79, 5985.0), samAfter: cut('bnw', 6013.11, 6016.44),
    isaiahHug: cut('bnw', 6041.98, 6045.93), whNews: cut('bnw', 6072.2, 6076.55), samRaft: cut('bnw', 6132.2, 6137.57), raft: cut('bnw', 6162.18, 6165.55),
    rossCell: cut('bnw', 6192.21, 6195.46), isaiahFree: cut('bnw', 6251.39, 6256.64), torresBed: cut('bnw', 6342.2, 6347.8), torresBed2: cut('bnw', 6462.2, 6467.8),
    sternsCell: cut('bnw', 7062.2, 7067.8),
  }),
  beats: [
    {clip: 'notSteve'},

    {chapter: 'Cold open', say: "Sam Wilson finally has the shield, his own movie, and the President of the United States telling him he's not Steve Rogers.", shots: [{broll: 'samShield'}, {broll: 'samTorres2', at: 'movie'}, {broll: 'rossOval2', at: 'President'}, {broll: 'samRoss', at: 'telling'}]},

    {say: 'So today\'s question is simple. Did we need this movie? Because you can feel the rewrites while you watch it.', shots: [{mascot: {pose: 'think', expression: 'skeptic', bubble: 'Did we need it?'}}, {image: 'keyart-fist-shield', at: 'rewrites'}]},

    {say: "We'll start with the president, then the rewrites, the twist Marvel sold in a Happy Meal, and whether Sam is Captain America yet.", shots: [{broll: 'rossPodium'}, {broll: 'redHulk2', at: 'twist'}, {image: 'still-sam-wings', at: 'whether'}]},

    {say: 'This is Captain America: Brave New World.', shots: [{card: 'title'}]},

    {chapter: 'The president', say: 'Harrison Ford has played a president before. In Air Force One, he kicked a terrorist off his plane. Here, his president turns into a giant red Hulk.', shots: [{image: 'still-ross-sam-office'}, {broll: 'rossPlane', at: 'Air'}, {broll: 'rossPlane2', at: 'kicked'}, {image: 'still-red-hulk-roar', at: 'Here'}]},

    {say: 'Ford took the role of Thaddeus Ross in October twenty twenty two. William Hurt had played Ross since The Incredible Hulk, and he died in March that year.', shots: [{broll: 'rossDark'}, {broll: 'rossGrave2', at: 'William'}, {broll: 'rossPodium', at: 'died'}]},

    {say: 'So the film changed its president before the script changed anything.', shots: [{broll: 'rossGrave'}]},

    {say: "It opens with Ross winning the election. The news calls him the Hulk Hunter, and reminds us his daughter Betty won't talk to him.", shots: [{broll: 'rossPodium'}, {broll: 'news1', at: 'news'}, {broll: 'rossDark', at: 'daughter'}]},

    {say: 'Critics praised Ford, and Mackie. Almost everything else around them changed.', shots: [{broll: 'rossOffice'}, {broll: 'samOffice', at: 'Mackie'}, {broll: 'rossOffice2', at: 'Almost'}]},

    {chapter: 'The rewrite', say: 'This film started life as Captain America: New World Order. That title was announced in July twenty twenty two. The next June, it became Brave New World.', shots: [{broll: 'samShield'}, {card: 'steps', title: 'The long road', items: [{year: '2022', text: 'Announced as New World Order'}, {year: '2023', text: 'Retitled Brave New World'}, {year: '2024', text: '22 days of reshoots'}, {year: '2025', text: 'Released in February'}], at: 'title'}]},

    {say: 'The release date moved too. May twenty twenty four, then July, then February twenty twenty five. Then came the reshoots. Reports say twenty two days, in the middle of twenty twenty four.', shots: [{broll: 'torresSuit'}, {broll: 'samTorres', at: 'July'}, {broll: 'labShield', at: 'reshoots'}, {card: 'numbers', items: [{value: '22 days', label: 'Reported reshoots, 2024'}], at: 'Reports'}]},

    {say: "Giancarlo Esposito was added as Sidewinder, a mercenary. Wikipedia says he took over the Serpent Society roles of wrestler Seth Rollins and Rosa Salazar. Rollins confirmed he's not in the film, and Diamondback's scenes were cut. Onah, the director, says the Serpent Society was always part of the story.", shots: [{broll: 'sidewinder2'}, {broll: 'sidewinder', at: 'Wikipedia'}, {card: 'list', title: 'Not in the film', items: ['Seth Rollins', 'Diamondback (Rosa Salazar)'], at: 'Rollins'}, {evidence: {kind: 'quote', text: 'Serpent Society was always a part of the story', who: 'Julius Onah', role: 'Director', source: 'TheWrap, 2025'}, at: 'Onah', over: 'sidewinder4'}]},

    {say: 'The villain changed as well. Samuel Sterns, the Leader, was supposed to have telekinetic powers. Onah says they dropped them, because his intellect was the more interesting thing to lean into.', shots: [{broll: 'sternsShadow'}, {broll: 'pills', at: 'telekinetic'}, {evidence: {kind: 'quote', text: 'his intellect as a grounded adversary was the more interesting thing to lean into', who: 'Julius Onah', role: 'Director', source: 'TheWrap, 2025'}, at: 'Onah', over: 'sternsCell'}]},

    {say: 'The finale moved from Celestial Island to Washington, among the cherry blossoms. Onah calls that the bigger swerve.', shots: [{broll: 'fleet'}, {broll: 'redVsSam', at: 'Washington'}, {broll: 'redHulk3', at: 'cherry'}, {broll: 'calm', at: 'Onah'}]},

    {say: "Even a quiet scene got rewritten. Sam's prison visit with Isaiah Bradley was redone, and Onah says the new version just started to sing.", shots: [{broll: 'isaiahHome2'}, {broll: 'prisonSam', at: 'prison'}, {broll: 'prisonIsaiah', at: 'Isaiah'}, {evidence: {kind: 'quote', text: 'just started to sing', who: 'Julius Onah', role: 'Director', source: 'TheWrap, 2025'}, at: 'Onah', over: 'prisonIsaiah'}]},

    {say: 'Collider reported poor test screenings. Those reports were never confirmed.', shots: [{broll: 'summitCrowd'}, {broll: 'press', at: 'Those'}]},

    {say: "You can see the stitches. People arrive, say one thing, and vanish. So what's the film that's left?", shots: [{mascot: {pose: 'facepalm', expression: 'skeptic', bubble: 'Stitches'}}, {broll: 'sidewinder2', at: 'arrive'}, {broll: 'drone', at: 'vanish'}, {broll: 'samTorres', at: 'left'}]},

    {chapter: 'The story', say: "Ross invites Sam to the White House and asks him to rebuild the Avengers. Sam reminds him that he's the man who tore them apart.", shots: [{broll: 'whNight'}, {broll: 'whArrive', at: 'asks'}, {broll: 'rossOffice3', at: 'Sam'}, {broll: 'samOffice', at: 'tore'}]},

    {clip: 'rebuild'},

    {say: "At the summit, a song plays and Isaiah Bradley, the forgotten super soldier, fires at the President. He doesn't know why.", shots: [{broll: 'rossSpeech'}, {broll: 'globe', at: 'song'}, {broll: 'summitCrowd', at: 'Isaiah'}, {image: 'still-white-house', at: 'fires'}, {broll: 'isaiahNight', at: 'know'}]},

    {say: "Sam proves Isaiah was controlled. Sterns uses a song as a trigger, and a signal to control people. Meanwhile, America and Japan fight over adamantium on Celestial Island, and Sterns' control almost starts a war.", shots: [{broll: 'chase'}, {broll: 'sternsShadow', at: 'Sterns'}, {broll: 'ozaki', at: 'Meanwhile'}, {broll: 'fleet2', at: 'adamantium'}, {broll: 'missiles', at: 'control'}, {broll: 'blast', at: 'war'}]},

    {say: "That's three movies at once. A political thriller, a mind-control mystery and a monster movie. Each one is fine. They just don't hold hands.", shots: [{broll: 'rossRed'}, {broll: 'pilot', at: 'mystery'}, {broll: 'redClose', at: 'monster'}, {mascot: {pose: 'shrug', expression: 'skeptic', bubble: '3 movies'}, at: 'Each'}]},

    {say: 'It all leads back to Ross. Years ago, his old unit found Sterns in the wreckage of Harlem. Ross kept him as a private think tank, and promised to let him go once he became president.', shots: [{broll: 'rossEyes'}, {broll: 'labShield', at: 'Years'}, {broll: 'sternsCell', at: 'think'}, {broll: 'rossDesk', at: 'promised'}]},

    {say: 'So the villain was sitting in the Oval Office the whole time. Which brings us to the toy aisle.', shots: [{broll: 'rossOval2'}, {mascot: {pose: 'point', expression: 'shock', bubble: 'Toy aisle'}, at: 'brings'}]},

    {chapter: 'The twist', say: 'Ross turning into Red Hulk should have been the shock. Instead, Marvel told us early.', shots: [{broll: 'rossFall'}, {image: 'still-red-hulk', at: 'Red'}, {broll: 'redHulk2', at: 'Instead'}]},

    {say: "In May twenty twenty four, McDonald's Happy Meal toys included Red Hulk. At Comic-Con that July, Marvel confirmed Ross becomes him. The full trailer in November showed the transformation.", shots: [{image: 'keyart-fist-shield'}, {card: 'steps', title: 'The twist, in the marketing', items: [{year: 'May 2024', text: 'Happy Meal toys include Red Hulk'}, {year: 'July 2024', text: 'Comic-Con: Ross becomes Red Hulk'}, {year: 'Nov 2024', text: 'Trailer shows Red Hulk'}], at: 'Happy'}, {broll: 'redHulk2', at: 'trailer'}]},

    {clip: 'red'},

    {say: 'The film builds to a twist that was in a Happy Meal nine months earlier. Ford joked that his wife thinks he looks like that all the time.', shots: [{broll: 'redHulk3'}, {mascot: {pose: 'present', expression: 'wink', bubble: 'Happy Meal'}, at: 'Happy'}, {image: 'still-red-hulk-roar', at: 'Ford'}, {evidence: {kind: 'quote', text: 'My wife thinks I look like that all the time.', who: 'Harrison Ford', source: 'GamesRadar'}, at: 'wife', over: 'redClose'}]},

    {say: 'Sam has to win this fight without powers. He never had any.', shots: [{broll: 'samArrive'}, {broll: 'redVsSam', at: 'without'}, {broll: 'samAfter', at: 'never'}]},

    {chapter: 'Without the serum', say: 'Isaiah says it in his first scene. No vibranium wings, no shield, no serum. The film keeps returning to it. After a bad day, Sam tells Bucky he should\'ve taken the serum.', shots: [{broll: 'isaiahHome'}, {broll: 'isaiahHome2', at: 'vibranium'}, {broll: 'samDive', at: 'keeps'}, {broll: 'samWings', at: 'returning'}, {broll: 'bucky', at: 'Bucky'}, {broll: 'bucky2', at: 'taken'}]},

    {clip: 'buckyLine'},

    {say: 'Late in the film, Sam tells Joaquin Torres what the pressure feels like.', shots: [{broll: 'torresBed'}, {broll: 'torresBed2', at: 'pressure'}]},

    {clip: 'enough'},

    {say: "Anthony Mackie says Sam's brute force is his humanity, his mind, and his compassion, not his muscles.", shots: [{image: 'still-sam-close'}, {evidence: {kind: 'quote', text: 'His brute force is his humanity, his mind, and his compassion, not his muscles.', who: 'Anthony Mackie', source: 'Disney, 2025'}, at: 'brute', over: 'samShield2'}]},

    {say: "But here's my problem. Sam Wilson is still not the people's Captain America. Not yet. The movie spends so long asking whether Sam is enough that it forgets to show us why he is.", shots: [{mascot: {pose: 'think', expression: 'skeptic', bubble: 'Not yet'}}, {image: 'still-sam-shield', at: 'Captain'}, {broll: 'samShield', at: 'movie'}, {broll: 'samWings', at: 'forgets'}]},

    {say: 'So did the rewrite at least pay off at the box office?', shots: [{image: 'still-sam-wings'}]},

    {chapter: 'Did it pay off?', say: 'It opened at number one in America, with eighty eight point eight million dollars. Then it faded.', shots: [{broll: 'roseGarden'}, {card: 'numbers', items: [{value: '$88.8M', label: 'US opening'}, {value: '#1', label: 'Opening weekend'}], at: 'opened'}]},

    {say: 'Worldwide it made four hundred fifteen million dollars, on a reported budget of one hundred eighty million. Deadline put the break-even at four hundred twenty five million.', shots: [{card: 'numbers', items: [{value: '$415.1M', label: 'Worldwide'}, {value: '$180M', label: 'Reported budget'}]}, {card: 'numbers', items: [{value: '$415.1M', label: 'Worldwide'}, {value: '$425M', label: 'Break-even (Deadline)'}], at: 'Deadline'}]},

    {say: 'In India, by mid-April, Sacnilk had it at about twenty three crore net.', shots: [{image: 'keyart-cast'}, {card: 'numbers', items: [{value: '₹22.84 cr', label: 'India net, to 14 Apr 2025 (Sacnilk)'}], at: 'Sacnilk'}]},

    {say: 'Critics gave it about forty six percent on Rotten Tomatoes and forty two on Metacritic. CinemaScore audiences gave it a B minus, which Wikipedia calls the lowest for any MCU film. Critics said forty six. CinemaScore said B minus. Nobody was hiding.', shots: [{card: 'numbers', items: [{value: '46%', label: 'Rotten Tomatoes critics'}, {value: '42', label: 'Metacritic'}], at: 'Critics'}, {card: 'numbers', items: [{value: 'B-', label: 'CinemaScore, lowest for the MCU'}], at: 'CinemaScore'}, {mascot: {pose: 'shrug', expression: 'skeptic', bubble: 'B minus'}, at: 'Nobody'}]},

    {chapter: 'The Doomsday link', say: 'So what carries into Avengers: Doomsday? Sam ends the film agreeing with Ross on one thing.', shots: [{image: 'doom-teaser-poster'}, {broll: 'samRaft', at: 'Sam'}, {broll: 'rossCell', at: 'Ross'}]},

    {clip: 'avengers'},

    {say: 'After the credits, Sterns warns Sam from his cell.', shots: [{broll: 'raft'}, {broll: 'sternsCell', at: 'Sterns'}]},

    {clip: 'others'},

    {say: 'Anthony Mackie and Danny Ramirez are both in Disney\'s Doomsday cast. Harrison Ford is not listed.', shots: [{card: 'doom', lines: ['Avengers: Doomsday', 'Anthony Mackie: Sam Wilson', 'Danny Ramirez: Joaquin Torres', 'Harrison Ford: not listed'], at: 'Anthony'}]},

    {chapter: 'My take', say: 'My take: six and a half out of ten. What worked for me was Harrison Ford as Ross.', shots: [{mascot: {pose: 'present', expression: 'happy', bubble: '6.5/10'}}, {card: 'score', score: '6.5', reasons: ['Harrison Ford as Ross'], cons: ['Disjointed story', 'Visible rewrites', "Sam not the people's Cap yet"], at: 'six'}, {broll: 'rossRoom', at: 'Harrison'}]},

    {say: 'So, did we need this movie? No. It plays like a long Falcon and Winter Soldier episode that got reshot into a movie.', shots: [{mascot: {pose: 'facepalm', expression: 'skeptic', bubble: 'No'}}, {broll: 'samTorres2', at: 'Falcon'}, {broll: 'labShield', at: 'reshot'}]},

    {say: "My weak spots: the story is disjointed, the rewrites are visible, and Sam Wilson is still not the people's Captain America yet.", shots: [{mascot: {pose: 'think', expression: 'skeptic', bubble: 'Weak spots'}}, {broll: 'samAfter', at: 'Sam'}]},

    {say: 'Sam wants to build a new team of Avengers. Next on the road, Thunderbolts star, which also has a new team. Doomsday is close. Subscribe and ride the last few stops with us.', shots: [{broll: 'isaiahFree'}, {card: 'next', at: 'Next'}]},
    {hold: 22, shots: [{card: 'endscreen'}]},
  ],
};

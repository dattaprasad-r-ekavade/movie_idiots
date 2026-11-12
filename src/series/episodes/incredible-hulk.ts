// Road to Doomsday: The Incredible Hulk (2008). English long-form revisit, 1920x1080.
// Short film clips (6 s or less) from the owner's copy on a theatre screen as commentary; history, story summary,
// making-of, what we love, the owner's own take. No countdowns or numbering. Facts: SOURCES below.
import type {Episode} from '../types';

export const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/The_Incredible_Hulk_(film)', note: 'Marvel reacquired rights after Ang Lee\'s Hulk (2003, mixed reception, seen as a commercial failure); Universal missed the sequel deadline, Marvel financed, Universal distributed; Leterrier wanted Iron Man, Favreau got it, Marvel offered Hulk; Feige: "we didn\'t want to tell the origin story again"; origin compressed into the opening credits; Norton\'s deal included rewriting, he rewrote scenes every day and polished halfway through the shoot; WGA credited Penn alone; Leterrier\'s first choice for Banner was Mark Ruffalo; heart rate over 200 bpm triggers the change; Banner in a Rio bottling plant; Stan Lee cameo drinks the soda; Hulk\'s only line was originally "Betty", Leterrier added "Leave me alone!" and "Hulk smash!"; Ferrigno voices the Hulk, offered the role publicly at New York Comic Con 2008, cameo as a security guard bribed with pizza; Toronto mayor David Miller was a Hulk fan, Yonge Street closed four nights, cleaned up within twenty minutes; original Arctic opening with Captain America in the ice, replaced after test screenings; Norton and Leterrier wanted about 135 minutes, producers wanted under two hours; Norton: "misrepresented publicly as a \'dispute\'"; Norton limited press during release; eyes change colour first as a nod to the TV series; score quotes Joe Harnell\'s "The Lonely Man"; budget $150M, gross $265M; Downey cameo as a favour; Leterrier made the final shot ambiguous; Ruffalo replaced Norton from The Avengers; Universal kept distribution rights and first refusal on solo Hulk films; Nelson and Tyler returned in Captain America: Brave New World (2025), Harrison Ford as Ross after Hurt\'s death.'},
  {url: 'https://en.wikipedia.org/wiki/Hulk', note: 'Created by Stan Lee and Jack Kirby; first appearance The Incredible Hulk #1 (May 1962).'},
  {url: 'https://en.wikipedia.org/wiki/The_Incredible_Hulk_(1977_TV_series)', note: 'TV series with Bill Bixby as David Banner and Lou Ferrigno as the Hulk; Banner drifts from town to town.'},
  {url: 'https://screenrant.com/incredible-hulk-opening-scene-cut-deleted-reason-change/', note: 'Deleted Arctic opening; Captain America visible in the ice.'},
  {url: 'https://www.looper.com/7944/really-happened-behind-scenes-incredible-hulk', note: 'Behind the scenes: Norton\'s rewrite and the dispute over the cut.'},
];

export const episode: Episode = {
  slug: 'incredible-hulk',
  film: 'The Incredible Hulk',
  year: 2008,
  title: 'The Incredible Hulk (2008): The Marvel Movie Everyone Forgets | Road to Doomsday',
  source: 'C:/Users/ekava/Downloads/MCU P01 Marvel Cinematic Universe Phase 1 (2008-2012)/MCU P01M02 The Incredible Hulk (2008 360p re-blurip).mp4',
  next: 'Iron Man 2 (2010)',
  sources: SOURCES,
  legacyBug: true,
  youtube: {
    hi: {title: "The Incredible Hulk (2008): वो Marvel film जिसे सब भूल गए | Road to Doomsday", description: "The Incredible Hulk (2008) वो MCU film है जिसे लगभग सब भूल जाते हैं: Bruce Banner के रूप में Edward Norton की इकलौती film, Mark Ruffalo के आने से पहले। इस video में: Marvel ने Universal से Hulk वापस कैसे लिया, Norton का रोज़ script दोबारा लिखना, Lou Ferrigno की आवाज़ में Hulk, बर्फ़ में Captain America वाली deleted opening, और final cut पर खुली लड़ाई। साथ में दो minute में पूरी कहानी, film में क्या अच्छा लगा, मेरा honest review (6.5/10), और Tony Stark का वो cameo जिसने सब जोड़ दिया।"},
    description: "The Incredible Hulk (2008) is the MCU movie almost everyone forgets: Edward Norton's only turn as Bruce Banner, before Mark Ruffalo took over. This is how it got made: Marvel taking the Hulk back from Universal, Norton rewriting the script every day, Lou Ferrigno voicing the Hulk, a deleted opening with Captain America in the ice, and the public fight over the final cut. Plus the story in two minutes, what we love about it, my honest review (6.5/10), and the Tony Stark cameo that tied it all together.",
    hashtags: ['IncredibleHulk', 'MCU', 'RoadToDoomsday'],
    tags: ['the incredible hulk', 'incredible hulk 2008', 'hulk 2008', 'edward norton hulk', 'incredible hulk review', 'incredible hulk rewatch', 'making of the incredible hulk', 'mark ruffalo', 'lou ferrigno', 'tim roth abomination', 'louis leterrier', 'mcu', 'marvel', 'road to doomsday', 'avengers doomsday', 'marvel history', 'hulk smash'],
  },
  clips: {
    hulkSmash: {from: '01:39:33.60', to: '01:39:38.40', line: 'Hulk smash!'},
    breathe: {from: '00:05:33.00', to: '00:05:35.60', line: 'Breathe. Breathe.'},
    somethingBad: {from: '00:22:46.00', to: '00:22:49.40', line: "You don't understand! Something really bad is about to happen here!"},
    leaveMe: {from: '00:25:05.40', to: '00:25:08.70', line: 'Leave me alone.'},
    tenYears: {from: '00:33:58.40', to: '00:34:04.40', line: "If I could take what I know now, put it in the body I had ten years ago, that would be someone I wouldn't want to fight."},
    pizza: {from: '00:38:03.30', to: '00:38:06.70', line: 'You are the man. / God bless you, brother.'},
    mrBlue: {from: '01:13:36.60', to: '01:13:41.70', line: "It's Mr Blue, isn't it? / Mr Green?"},
    abomination: {from: '01:25:09.30', to: '01:25:13.40', line: 'The mix could be... an abomination.'},
    weMadeThis: {from: '01:30:58.00', to: '01:31:01.90', line: 'We made this thing. All of us.'},
    greenOne: {from: '01:34:33.20', to: '01:34:38.95', line: 'Which one? / Help the green one, damn it! Which one do you think?'},
    staleBeer: {from: '01:44:54.70', to: '01:44:58.05', line: 'The smell of stale beer and defeat.'},
    team: {from: '01:45:25.70', to: '01:45:31.10', line: 'What if I told you we were putting a team together? / Who\'s "we"?'},
    credits: {from: '00:00:56.00', to: '00:01:01.00', broll: true},
    favela: {from: '00:03:19.50', to: '00:03:24.50', broll: true},
    bottles: {from: '00:08:19.00', to: '00:08:24.00', broll: true},
    pipette: {from: '00:11:19.00', to: '00:11:24.00', broll: true},
    stanLee: {from: '00:13:05.00', to: '00:13:09.00', broll: true},
    rooftop: {from: '00:19:19.50', to: '00:19:24.50', broll: true},
    greenEye: {from: '00:22:59.00', to: '00:23:04.00', broll: true},
    hulkCampus: {from: '00:52:19.00', to: '00:52:24.00', broll: true},
    hulkCannons: {from: '00:55:39.00', to: '00:55:44.00', broll: true},
    rainCave: {from: '01:00:55.00', to: '01:01:00.00', broll: true},
    abominationShot: {from: '01:26:28.00', to: '01:26:33.00', broll: true},
    harlem: {from: '01:30:00.00', to: '01:30:05.00', broll: true},
    harlemHulk: {from: '01:32:40.00', to: '01:32:45.00', broll: true},
    hulkFace: {from: '01:41:58.00', to: '01:42:03.00', broll: true},
    leap: {from: '01:42:21.00', to: '01:42:26.00', broll: true},
    bellaCoola: {from: '01:43:18.00', to: '01:43:23.00', broll: true},
    meditate: {from: '01:44:04.00', to: '01:44:09.00', broll: true},
  },
  beats: [
    // Cold open
    {chapter: 'Cold open', clip: 'hulkSmash'},
    {say: 'When the director watched that moment with an audience, the line got cheers. And it came from the Marvel movie almost everyone forgets.', shots: [{image: 'poster-theatrical'}]},
    {say: 'Think about it. A reboot just five years after the last Hulk movie. A star who kept rewriting the script himself. And a fight over the final cut that went public.', shots: [{card: 'list', title: 'The odds', items: ['A reboot after five years', 'A star rewriting the script', 'A public fight over the cut']}]},
    {say: 'So what really happened with The Incredible Hulk? Grab your popcorn. We are going back.', shots: [{mascot: {pose: 'wave', expression: 'happy'}}]},
    {say: 'The Incredible Hulk.', shots: [{card: 'title'}]},

    // History
    {chapter: 'The long road to the screen', say: 'The Hulk first smashed onto comic pages in 1962, created by Stan Lee and Jack Kirby. Then in the late seventies, Bill Bixby and Lou Ferrigno made him a TV star. A lonely man on the run, drifting from town to town.', shots: [{image: 'portrait-stan-lee', caption: 'Stan Lee'}, {image: 'cc-tv-hulk', caption: 'The 1970s TV show', at: 'Bill'}]},
    {say: "In 2003, Universal tried a big-screen version, Ang Lee's Hulk. It was moody and thoughtful, and it did not land the way the studio hoped.", shots: [{image: 'poster-hulk-2003'}]},
    {say: 'Universal then missed its deadline to start a sequel. So Marvel took the Hulk back, and decided to pay for the movie itself, with Universal still releasing it in cinemas.', shots: [{card: 'steps', title: 'Who had the Hulk?', items: [{year: '2003', text: "Ang Lee's Hulk"}, {year: '2006', text: 'Back to Marvel'}, {year: '2006', text: 'Marvel pays'}, {year: '2008', text: 'Universal releases'}]}]},
    {say: "And here's the twist. Marvel did not want to tell the origin story again. Kevin Feige said audiences already knew it. So the movie squeezes it into the opening credits, and drops you straight into Brazil.", shots: [{broll: 'credits'}, {broll: 'favela', at: 'Brazil'}]},
    {say: 'Director Louis Leterrier had actually wanted to make Iron Man. Jon Favreau got that one, so Marvel offered him the Hulk instead.', shots: [{image: 'portrait-louis-leterrier', caption: 'Louis Leterrier'}]},

    // Casting
    {chapter: "Norton's Hulk", say: "For Bruce Banner, Marvel landed Edward Norton, the star of Fight Club. But Leterrier's first choice was actually Mark Ruffalo. Remember that name.", shots: [{image: 'portrait-edward-norton', caption: 'Edward Norton'}, {image: 'portrait-mark-ruffalo', caption: 'Mark Ruffalo', at: 'Mark'}]},
    {say: "Norton was a huge Hulk fan, and his deal let him rewrite the script. He rewrote scenes every day, and kept polishing his draft halfway into the shoot. In the end, the writers' guild gave the credit only to Zak Penn, who wrote the earlier drafts.", shots: [{mascot: {pose: 'think', expression: 'skeptic', bubble: 'So who wrote it?'}}]},
    {say: 'The rest of the cast? Liv Tyler as Betty. Tim Roth as a soldier hungry for power. And William Hurt as General Ross, the man behind this whole mess.', shots: [{image: 'portrait-liv-tyler', caption: 'Liv Tyler'}, {image: 'portrait-tim-roth', caption: 'Tim Roth', at: 'Tim'}, {image: 'portrait-william-hurt', caption: 'William Hurt', at: 'William'}]},

    // Story
    {chapter: 'The story in two minutes', say: 'Here is the story, fast. Bruce Banner is hiding in Rio, working in a bottling plant, and training himself to stay calm. Because if his heart rate goes over two hundred beats a minute, the big guy comes out.', shots: [{broll: 'favela'}, {broll: 'bottles', at: 'bottling'}]},
    {clip: 'breathe'},
    {say: "He's been chatting online with a mystery scientist called Mister Blue, who might have a cure.", shots: [{broll: 'pipette'}]},
    {say: 'Then one drop of his blood falls into a soda bottle. Somebody in Milwaukee drinks it, and that somebody is Stan Lee.', shots: [{broll: 'bottles'}, {broll: 'stanLee', at: 'Somebody'}]},
    {say: 'General Ross traces the bottle, and sends in a special forces team, led by a soldier named Emil Blonsky.', shots: [{broll: 'rooftop'}]},
    {clip: 'somethingBad'},
    {say: 'He is right.', shots: [{broll: 'greenEye'}]},
    {clip: 'leaveMe'},
    {say: 'Blonsky survives, and he wants more. So Ross offers him a serum from the old super soldier program.', shots: [{image: 'still-ross-blonsky'}]},
    {clip: 'tenYears'},
    {say: 'Banner heads back to the States and finds Betty. But her new boyfriend calls Ross, and the army arrives. The Hulk takes on soldiers, sonic cannons and a souped-up Blonsky on a college campus, in broad daylight.', shots: [{broll: 'hulkCampus'}, {broll: 'hulkCannons', at: 'sonic'}]},
    {say: 'The Hulk saves Betty and carries her off into a storm. Then the two of them head to New York, to finally meet Mister Blue.', shots: [{image: 'still-hulk-rain'}]},
    {clip: 'mrBlue'},
    {say: "Mister Blue is Samuel Sterns, a very excited scientist. His test seems to work. But Sterns has been making copies of Banner's blood, and Blonsky wants all of it.", shots: [{image: 'portrait-tim-blake-nelson', caption: 'Tim Blake Nelson'}, {broll: 'abominationShot', at: 'Blonsky'}]},
    {clip: 'abomination'},
    {say: 'Blonsky becomes the Abomination and tears through Harlem. Banner knows only one thing can stop him.', shots: [{broll: 'harlem'}]},
    {clip: 'weMadeThis'},
    {say: 'So he jumps out of a helicopter, hoping the fall wakes the Hulk up. It does.', shots: [{broll: 'harlemHulk'}]},
    {clip: 'greenOne'},
    {say: 'The Hulk wins, spares Blonsky when Betty asks, and vanishes. A month later, Banner is alone in the mountains of British Columbia, learning to control it. And the very last shot is left open, on purpose.', shots: [{broll: 'leap'}, {broll: 'bellaCoola', at: 'month'}, {broll: 'meditate', at: 'learning'}]},

    // Making of
    {say: "Quick one. If you're enjoying the ride, hit subscribe and the bell, so you don't miss the next stop on the road to Doomsday.", shots: [{card: 'subscribe'}]},
    {chapter: 'Making it the hard way', say: "Now, behind the scenes. Remember that Hulk smash? It almost didn't happen. Originally, the Hulk's only word in the whole film was Betty, right at the end.", shots: [{mascot: {pose: 'point', expression: 'shock', bubble: 'Only one word?!'}}]},
    {say: 'Leterrier knew fans wanted more, so he added Leave me alone, and Hulk smash. And the voice? Lou Ferrigno, the TV Hulk himself. Leterrier offered him the job in public, at New York Comic Con. Ferrigno even shows up on screen, as a security guard Banner bribes with a pizza.', shots: [{image: 'portrait-louis-leterrier', caption: 'Louis Leterrier'}, {image: 'portrait-lou-ferrigno', caption: 'Lou Ferrigno', at: 'Lou'}]},
    {clip: 'pizza'},
    {say: "Toronto's mayor was a Hulk fan, so the city closed Yonge Street for four nights for the big fight. The crew wrecked it with explosions and burning cars, then cleaned it up within twenty minutes, so shops could open as normal.", shots: [{image: 'still-harlem-fight'}]},
    {say: "The film even had a different opening at first. Banner goes to the Arctic at his lowest point, the Hulk breaks out, and for a moment you can see Captain America, frozen in the ice. But test audiences and Marvel weren't sold on such a dark start, so it was cut.", shots: [{mascot: {pose: 'think', expression: 'sad', bubble: 'Captain America?'}}]},
    {say: 'Then came the fight over the cut. Norton and Leterrier wanted a film of about two and a quarter hours. Marvel wanted it under two. The story went public, and Norton skipped most of the usual interviews.', shots: [{image: 'portrait-edward-norton', caption: 'Edward Norton'}]},
    {say: "Norton said a healthy process had been misrepresented as a dispute. But when The Avengers came along, Marvel went with someone else. Mark Ruffalo, Leterrier's first choice all along.", shots: [{image: 'portrait-edward-norton'}, {image: 'portrait-mark-ruffalo', caption: 'Mark Ruffalo', at: 'Mark'}]},

    // What we love
    {chapter: 'What we love', say: 'So, what do we still love about The Incredible Hulk? First, the Rio chase. The rooftops, the narrow lanes, the bottling plant. It plays like a spy thriller, with a monster hiding inside it.', shots: [{card: 'love', n: 1, text: 'The Rio chase'}, {broll: 'rooftop', at: 'rooftops'}]},
    {say: "Second, it loves the TV show. Banner's eyes turn green first, just like on TV, and the score even quotes the show's sad piano theme, The Lonely Man.", shots: [{card: 'love', n: 2, text: 'The TV show love'}, {broll: 'greenEye', at: 'eyes'}]},
    {say: 'Third, the campus fight. A Hulk in daylight, sonic cannons, and a monster that finally feels like he weighs a ton.', shots: [{card: 'love', n: 3, text: 'The campus fight'}, {broll: 'hulkCannons', at: 'Hulk'}]},
    {say: 'Is it perfect? No. The final battle is two big CGI monsters slugging it out in the dark, and it feels a bit like a video game.', shots: [{mascot: {pose: 'shrug', expression: 'skeptic', bubble: 'Video game vibes...'}}]},

    // The owner's own review (owner's words, 3 Nov 2026).
    {chapter: 'My take', say: "Here's my honest take. The Incredible Hulk is too slow, and at times it takes itself too seriously. It also feels disconnected from the rest of the universe. My score: six point five out of ten.", shots: [{card: 'score', score: '6.5', reasons: [], cons: ['Too slow', 'Too serious at times', 'Disconnected from the universe']}]},

    // Result
    {chapter: 'What happened next', say: 'At the box office, it made about two hundred and sixty five million dollars worldwide. Not an Iron Man-sized hit, but enough for Marvel and Universal to call it a success.', shots: [{card: 'numbers', items: [{value: '~$150M', label: 'budget'}, {value: '$265M', label: 'worldwide'}]}]},
    {say: 'And just before the credits, a familiar face walks into a bar.', shots: [{card: 'chapter', text: 'The last scene'}]},
    {clip: 'staleBeer'},
    {clip: 'team'},
    {say: 'Robert Downey Junior did that cameo as a favour to Marvel. A little wink that these movies were all connected.', shots: [{image: 'portrait-robert-downey-jr', caption: 'Robert Downey Jr.'}, {broll: 'hulkFace', at: 'wink'}]},
    {say: 'Universal still had a say over solo Hulk movies, which is part of why Banner never got a sequel of his own. But the story kept going. Sterns and Betty came back years later in Captain America: Brave New World, with Harrison Ford taking over as Ross.', shots: [{image: 'portrait-tim-blake-nelson', caption: 'Tim Blake Nelson'}, {image: 'portrait-harrison-ford', caption: 'Harrison Ford', at: 'Harrison'}]},
    {say: "Next up, Iron Man 2. Bigger, louder, and a bit of a mess. We'll get into it.", shots: [{mascot: {pose: 'wave', expression: 'happy'}}, {card: 'next', at: 'Iron'}]},
    {say: 'If you liked this one, hit like, share it with a friend who thinks Ruffalo was the first Hulk, and subscribe. See you on the next stop.', shots: [{card: 'outro'}]},
    {hold: 20, shots: [{card: 'endscreen'}]},
  ],
};

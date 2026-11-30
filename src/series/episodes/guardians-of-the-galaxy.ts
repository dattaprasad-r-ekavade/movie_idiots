// Road to Doomsday: Guardians of the Galaxy (2014). English long-form revisit, 1920x1080.
// First episode with a thesis (docs/road-to-doomsday.md, "From Guardians of the Galaxy on"): the owner's verdict,
// 9.5/10 (workbook review), stated in the first 30 s; every chapter is evidence for it. Short film clips (6 s or less)
// from the owner's copy on a theatre screen as commentary. No countdowns or numbering. Facts: SOURCES below.
import type {Episode} from '../types';

const WEB = 'D:/Projects/video-editor/projects/series/guardians-of-the-galaxy/web';
const GOTG = 'D:/Movies/Guardians.of.the.Galaxy.2014.1080p.BluRay.x264.YIFY.mp4';

export const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/Guardians_of_the_Galaxy_(film)', note: 'Based on Dan Abnett and Andy Lanning\'s 2008 Guardians of the Galaxy team; Nicole Perlman joined Marvel\'s screenwriting program in 2009 and wrote about 10 drafts through 2011; Kevin Feige first mentioned the project at the 2010 San Diego Comic-Con; active development announced at the July 2012 Comic-Con; James Gunn entered talks August 2012, signed September 2012, rewrote the script entirely; Chris Pratt cast February 2013 on a multi-film deal, had initially turned the role down, lost 60 pounds in six months; Zoe Saldana cast April 2013; Dave Bautista signed mid-March 2013, Drax make-up took about four hours to apply and 90 minutes to remove; Bradley Cooper announced as the voice of Rocket August 2013, Sean Gunn stood in for Rocket on set; Vin Diesel voiced Groot and provided motion capture; Lee Pace as Ronan; Michael Rooker (Yondu) joined April 2013; Karen Gillan (Nebula) shaved her head; Glenn Close (Nova Prime); John C. Reilly (Rhomann Dey) confirmed June 2013; Dave Bautista a professional wrestler; Sean Gunn, James Gunn\'s brother; Benicio del Toro (the Collector); Josh Brolin uncredited voice and performance capture as Thanos; principal photography began around 6 July 2013 in London under the working title Full Tilt, at Shepperton and Longcross Studios; London\'s Millennium Bridge doubled for Xandar; filming ended 12 October 2013; additional filming March 2014 at Walt Disney Studios, Burbank; Disney reported a budget of $232.3 million with a $36.4 million British rebate; visual effects about 90% of the film, roughly 2,750 shots; Framestore worked on Rocket, MPC on Groot; Tyler Bates composed the score, some of it written first so filming could be done to the music; most songs were played on set to help actors and camera operators find the rhythm, David Bowie\'s "Moonage Daydream" the only song added in post; Gunn called the songs "cultural reference points" that show Quill "is a real person from planet Earth"; Awesome Mix Vol. 1 topped the Billboard 200, the first soundtrack made entirely of previously released songs to do so; Blue Swede\'s "Hooked on a Feeling" rose 700% in sales the day after the trailer debuted; Howard the Duck, voiced by Seth Green, in the post-credits scene; US opening weekend $94.3 million, an August record; $773.3 million worldwide, third-highest-grossing film of 2014, top-grossing film of summer 2014; number one for four weekends, the most of any MCU film at that point; Rotten Tomatoes 91%; CinemaScore "A"; Scott Foundas (Variety): "overlong, overstuffed, and sometimes too eager to please" but praised Pratt; Jake Coyle (Associated Press): Close, Reilly and del Toro underused; Richard Roeper (Chicago Sun-Times): "a refreshing confection of entertainment"; Steven Spielberg: the superhero film that "impressed [him] most"; Jim Starlin (creator of Drax, Gamora, Thanos): "might be Marvel\'s best movie yet"; Feige: the audience "is following us to these places"; two nominations at the 87th Academy Awards: Best Makeup and Hairstyling, Best Visual Effects; sequels Vol. 2 (2017) and Vol. 3 (2023). Plot: 1988, young Peter Quill abducted from Earth by the Ravagers led by Yondu; Quill steals an Orb on Morag, Yondu puts a bounty on him; Ronan sends Gamora for the Orb, she ambushes Quill on Xandar, Rocket and Groot join the fight, the Nova Corps captures all four; in the Kyln prison Drax joins them; they escape; on Knowhere the Collector opens the Orb, revealing an Infinity Stone; Ronan captures the Orb; Yondu rescues Quill and Gamora; Ronan takes the Stone\'s power through his warhammer; the Ravagers and the Guardians join the Nova Corps at Xandar; Groot sacrifices himself to shield the group; Quill, Gamora, Drax and Rocket use the Stone to destroy Ronan; Quill learns he is half-human; a sapling from Groot grows into Baby Groot; post-credits: the Collector and Howard the Duck.'},
  {url: 'https://en.wikipedia.org/wiki/Infinity_Stones', note: 'The Power Stone sat in an Orb on Morag; the Guardians sealed it in a new Orb and left it with the Nova Corps on Xandar for safekeeping; in Infinity War Thanos began his quest by decimating Xandar to obtain the Power Stone.'},
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Doomsday', note: 'Heroes from several universes converge to face Doctor Doom as the multiverse collapses; Robert Downey Jr. as Doctor Doom; no Guardians actor named in the announced cast.'},
  {url: 'https://www.gamesradar.com/entertainment/marvel-movies/guardians-of-the-galaxy-star-chris-pratt-says-hard-action-is-being-taken-to-bring-star-lord-back-to-the-mcu-hes-not-going-anywhere/', note: 'Chris Pratt says "hard action" is being taken to bring Star-Lord back to the MCU, "he\'s not going anywhere". No film named.'},
  {url: 'https://en.wikipedia.org/wiki/Ant-Man_(film)', note: 'Next film on the road: Ant-Man (2015), Paul Rudd as Scott Lang, a thief with a suit that shrinks him.'},
  {url: 'https://www.youtube.com/watch?v=ytZFm1NW5MM', note: 'Footage: Marvel UK, "Marvel\'s Guardians of the Galaxy gag reel - Dance Off".'},
  {url: 'https://www.youtube.com/watch?v=d96cjJhvlMA', note: 'Footage: Marvel Entertainment, Guardians of the Galaxy Trailer 1.'},
  {url: 'https://www.youtube.com/watch?v=X1aFkAkFASk', note: 'Footage: Marvel Entertainment, Avengers: Doomsday special look.'},
];

export const episode: Episode = {
  slug: 'guardians-of-the-galaxy',
  film: 'Guardians of the Galaxy',
  year: 2014,
  title: 'Guardians of the Galaxy (2014): Better Than The Avengers? | Road to Doomsday',
  source: GOTG,
  next: 'Ant-Man',
  sources: SOURCES,
  youtube: {
    hi: {title: 'Guardians of the Galaxy (2014): क्या ये The Avengers से बेहतर है? | Road to Doomsday', description: 'एक raccoon, एक पेड़ और एक ऐसी team जिसे लगभग कोई नहीं जानता था, और 2014 की गर्मियों की सबसे बड़ी film। मेरे हिसाब से Guardians of the Galaxy शायद सबसे अच्छी team-up film है, पहली Avengers से भी बेहतर। इस video में: वो गाने जो set पर बजाए गए, वो casting जो पहले मना कर चुकी थी, एक comic team जिसे कोई नहीं जानता था, कुछ minute में पूरी कहानी, मेरा honest review (9.5/10), और कैसे यहाँ से Power Stone Thanos तक पहुँचता है।'},
    description: "A raccoon, a tree, and a team almost nobody knew became the biggest movie of summer 2014. My verdict: Guardians of the Galaxy might be the best team-up movie ever, maybe even better than the first Avengers. This revisit makes the case: the songs that were played on set, the star who first said no, a comic team almost nobody knew, the whole story in a few minutes, my honest review (9.5/10), and how the Power Stone leads from here to Thanos.",
    hashtags: ['GuardiansOfTheGalaxy', 'Marvel', 'RoadToDoomsday'],
    tags: ['guardians of the galaxy', 'guardians of the galaxy review', 'guardians of the galaxy 2014', 'james gunn', 'chris pratt star-lord', 'rocket raccoon', 'groot', 'gamora', 'drax', 'awesome mix vol 1', 'hooked on a feeling', 'power stone', 'thanos', 'mcu phase 2', 'guardians of the galaxy behind the scenes', 'mcu in order', 'mcu rewatch before doomsday', 'road to doomsday', 'avengers doomsday', 'marvel history'],
  },
  clips: {
    // Dialogue (timecodes from the transcript, checked with frame grabs)
    starLord: {from: '00:08:59.80', to: '00:09:04.80', line: 'Star-Lord. / Legendary outlaw?'},
    iAmGroot: {from: '00:23:48.85', to: '00:23:54.75', line: "I am Groot. / Well, that's just as fascinating as the first eighty-nine times you told me that."},
    biggestIdiots: {from: '00:39:55.30', to: '00:39:59.20', line: "I'm gonna die surrounded by the biggest idiots in the galaxy."},
    idiots: {from: '01:00:08.25', to: '01:00:13.45', line: "What has the galaxy ever done for you? Why would you want to save it? / Because I'm one of the idiots who lives in it."},
    losers: {from: '01:17:20.10', to: '01:17:26.10', line: 'I look around at us. You know what I see? Losers.'},
    weAreGroot: {from: '01:39:23.60', to: '01:39:29.60', line: 'We are Groot.'},
    danceOff: {from: '01:42:04.80', to: '01:42:08.00', line: 'Dance off, bro. Me and you.'},
    // B-roll (film)
    walkman: {from: '00:00:15.00', to: '00:00:21.00', broll: true},
    hospital: {from: '00:02:15.00', to: '00:02:21.00', broll: true},
    moragDance: {from: '00:06:46.00', to: '00:06:52.00', broll: true},
    orbFind: {from: '00:08:15.00', to: '00:08:21.00', broll: true},
    milano: {from: '00:10:14.70', to: '00:10:20.70', broll: true},
    yondu: {from: '00:12:45.00', to: '00:12:51.00', broll: true},
    ronan: {from: '00:14:45.00', to: '00:14:51.00', broll: true},
    xandar: {from: '00:15:45.00', to: '00:15:51.00', broll: true},
    rocketGroot: {from: '00:16:15.00', to: '00:16:21.00', broll: true},
    xandarFight: {from: '00:18:44.70', to: '00:18:50.70', broll: true},
    grootFight: {from: '00:20:15.00', to: '00:20:21.00', broll: true},
    lineup: {from: '00:21:50.00', to: '00:21:56.00', broll: true},
    kyln: {from: '00:26:15.00', to: '00:26:21.00', broll: true},
    drax: {from: '00:36:19.50', to: '00:36:23.50', broll: true},
    ronanThrone: {from: '00:32:15.00', to: '00:32:21.00', broll: true},
    thanos: {from: '00:33:15.00', to: '00:33:21.00', broll: true},
    breakout: {from: '00:37:45.00', to: '00:37:51.00', broll: true},
    escape: {from: '00:41:45.00', to: '00:41:51.00', broll: true},
    knowhere: {from: '00:49:15.00', to: '00:49:21.00', broll: true},
    quillGamora: {from: '00:51:15.00', to: '00:51:21.00', broll: true},
    collector: {from: '00:55:45.00', to: '00:55:51.00', broll: true},
    stone: {from: '00:57:15.00', to: '00:57:21.00', broll: true},
    stoneBlast: {from: '00:59:15.00', to: '00:59:21.00', broll: true},
    gamoraSpace: {from: '01:04:45.00', to: '01:04:51.00', broll: true},
    ravagers: {from: '01:13:15.00', to: '01:13:21.00', broll: true},
    teamPlan: {from: '01:19:15.00', to: '01:19:21.00', broll: true},
    novaChain: {from: '01:23:45.10', to: '01:23:51.10', broll: true},
    battle: {from: '01:25:45.00', to: '01:25:51.00', broll: true},
    darkAster: {from: '01:27:15.00', to: '01:27:21.00', broll: true},
    grootLights: {from: '01:28:45.00', to: '01:28:51.00', broll: true},
    grootSphere: {from: '01:38:20.50', to: '01:38:26.50', broll: true},
    rocketCry: {from: '01:39:15.00', to: '01:39:21.00', broll: true},
    handsStone: {from: '01:44:15.00', to: '01:44:21.00', broll: true},
    yonduOrb: {from: '01:45:45.00', to: '01:45:51.00', broll: true},
    team: {from: '01:48:45.50', to: '01:48:51.50', broll: true},
    babyGroot: {from: '01:53:45.00', to: '01:53:51.00', broll: true},
    howard: {from: '02:00:26.00', to: '02:00:32.00', broll: true},
    // B-roll (official Marvel videos)
    gagReel: {from: '00:00:05.00', to: '00:00:11.00', broll: true, source: `${WEB}/ytZFm1NW5MM.mp4`},
    gagReel2: {from: '00:00:20.00', to: '00:00:26.00', broll: true, source: `${WEB}/ytZFm1NW5MM.mp4`},
    trailer: {from: '00:01:19.40', to: '00:01:25.40', broll: true, source: `${WEB}/d96cjJhvlMA.mp4`},
    doomReveal: {from: '00:01:37.00', to: '00:01:41.40', broll: true, source: 'D:/Projects/video-editor/projects/series/avengers-age-of-ultron/web/X1aFkAkFASk.mp4'},
  },
  beats: [
    // Cold open
    {chapter: 'Cold open', say: "A boy with a walkman is taken from Earth. Years later, he dances across an alien world like nobody is watching.", shots: [{broll: 'walkman'}, {broll: 'moragDance', at: 'Years'}]},
    {clip: 'starLord'},
    {say: "A raccoon with a gun, a tree with three words, and a bunch of strangers. It became the biggest movie of the summer.", shots: [{broll: 'rocketGroot'}, {image: 'gotg-still-lineup', at: 'strangers'}, {mascot: {pose: 'shrug', expression: 'shock', bubble: 'A raccoon?!'}, at: 'biggest'}]},
    {say: "And here's my verdict, up front. Guardians of the Galaxy might be the best team-up movie ever. Maybe even better than the first Avengers. Guardians of the Galaxy.", shots: [{image: 'poster-theatrical'}, {mascot: {pose: 'point', expression: 'happy', bubble: 'Better than Avengers?'}, at: 'might'}, {card: 'title', at: 'Maybe'}]},

    // Evidence 1: the music
    {chapter: 'The music is the script', say: "Start with the songs, because nothing else in the movie works without them. That walkman is the last thing Peter Quill has from his mother. James Gunn called the songs cultural reference points, proof that Quill is a real person from planet Earth.", shots: [{broll: 'hospital'}, {broll: 'walkman', at: 'walkman'}, {image: 'portrait-james-gunn', caption: 'James Gunn', at: 'James'}, {broll: 'milano', at: 'proof'}]},
    {say: "Most of the songs were played on set, so the actors and the camera crew could find the rhythm. Some of Tyler Bates's score was written before filming, so scenes could be shot to the music. Only one song, David Bowie's Moonage Daydream, was added later.", shots: [{broll: 'gagReel'}, {broll: 'moragDance', at: 'Some'}, {broll: 'knowhere', at: 'Only'}]},
    {say: "And the audience bought it, literally. The day after the trailer came out, sales of Hooked on a Feeling jumped seven hundred percent. The soundtrack, Awesome Mix Volume One, went to number one on the Billboard chart. It was the first soundtrack made only of old songs to do that.", shots: [{broll: 'trailer'}, {broll: 'lineup', at: 'sales'}, {image: 'album-awesome-mix', at: 'soundtrack'}, {card: 'numbers', items: [{value: '+700%', label: 'Hooked on a Feeling sales'}, {value: '#1', label: 'Billboard 200'}], at: 'first'}]},

    // Evidence 2: the casting
    {chapter: 'Perfect casting', say: "Second piece of evidence: the casting. Chris Pratt, the lead, first turned the role down. Then he took it, and lost sixty pounds in six months.", shots: [{image: 'portrait-chris-pratt', caption: 'Chris Pratt'}, {image: 'gotg-still-starlord-mask', at: 'Then'}]},
    {say: "Zoe Saldana became Gamora. Dave Bautista, a wrestler, became Drax, and sat through four hours of makeup, plus ninety minutes to take it off.", shots: [{image: 'portrait-zoe-saldana', caption: 'Zoe Saldaña'}, {image: 'portrait-dave-bautista', caption: 'Dave Bautista', at: 'Dave'}, {broll: 'drax', at: 'four'}]},
    {say: "Rocket is Bradley Cooper's voice, with James Gunn's brother Sean playing him on set. And Groot is Vin Diesel, who gets maybe three words, and still makes you cry.", shots: [{image: 'portrait-bradley-cooper', caption: 'Bradley Cooper'}, {broll: 'rocketGroot', at: 'Sean'}, {image: 'portrait-vin-diesel', caption: 'Vin Diesel', at: 'Groot'}]},
    {clip: 'iAmGroot'},
    {say: "Lee Pace played the villain Ronan, Karen Gillan shaved her head to play Nebula, and Michael Rooker turned Yondu into the scariest dad in space. Around them, big names in small parts: Glenn Close, John C. Reilly, Benicio del Toro as the Collector, and Josh Brolin, uncredited, as Thanos.", shots: [{image: 'portrait-lee-pace', caption: 'Lee Pace'}, {image: 'portrait-karen-gillan', caption: 'Karen Gillan', at: 'Karen'}, {broll: 'yondu', at: 'Michael'}, {broll: 'ravagers', at: 'Around'}, {broll: 'collector', at: 'Benicio'}, {broll: 'thanos', at: 'Josh'}]},

    // Evidence 3: nobody knew them
    {chapter: 'A team nobody knew', say: "Now, the part that makes it even more impressive. Most moviegoers had never heard of these characters. The film is based on a comic team from two thousand eight. Nicole Perlman, from Marvel's writing program, wrote about ten drafts. Then Marvel hired James Gunn, and he rewrote the whole thing.", shots: [{broll: 'escape'}, {image: 'comic-gotg-2008', at: 'based'}, {image: 'gotg-art-trio', at: 'Nicole'}, {image: 'portrait-james-gunn', caption: 'James Gunn', at: 'Then'}]},
    {say: "The Avengers had five movies of setup. Guardians had none. As Kevin Feige put it, the audience was following Marvel to these places.", shots: [{image: 'gotg-key-art-cliff'}, {image: 'portrait-kevin-feige', caption: 'Kevin Feige', at: 'As'}]},

    // The story
    {chapter: 'The story in two minutes', say: "The story, fast. Peter Quill, now a space thief called Star-Lord, steals a strange orb. Turns out a lot of people want it. His old boss Yondu puts a price on his head, and the villain Ronan sends the assassin Gamora to get it.", shots: [{broll: 'orbFind'}, {image: 'gotg-still-starlord-mask', at: 'steals'}, {broll: 'yondu', at: 'His'}, {broll: 'ronan', at: 'villain'}]},
    {say: "On the planet Xandar, Gamora attacks Quill. Two bounty hunters, Rocket and Groot, join the fight. The police arrest all four of them.", shots: [{broll: 'xandar'}, {broll: 'xandarFight', at: 'Two'}, {broll: 'grootFight', at: 'police'}]},
    {say: "In prison, they meet Drax, who wants Ronan dead for killing his family. Rocket plans a breakout, and Gamora is not impressed.", shots: [{broll: 'kyln'}, {broll: 'drax', at: 'Drax'}, {broll: 'breakout', at: 'Rocket'}]},
    {clip: 'biggestIdiots'},
    {say: "They break out, and take the orb to a collector of strange things at the edge of space. Inside the orb is an Infinity Stone. One touch, and it destroys almost everything around it.", shots: [{broll: 'breakout'}, {broll: 'collector', at: 'collector'}, {broll: 'stone', at: 'Infinity'}, {broll: 'stoneBlast', at: 'destroys'}]},
    {say: "Now this crew of thieves has to pick a side.", shots: [{broll: 'quillGamora'}]},
    {clip: 'idiots'},
    {say: "Ronan takes the stone. Gamora nearly dies in space, and Quill gives her his helmet. Yondu catches them both. Now Quill has to talk the others into a fight they can't win.", shots: [{broll: 'gamoraSpace'}, {broll: 'ravagers', at: 'Yondu'}, {broll: 'teamPlan', at: 'Now'}]},
    {clip: 'losers'},
    {say: "Over the planet Xandar, they make their stand, with Yondu's pirates and the Xandar police beside them.", shots: [{broll: 'novaChain'}, {broll: 'battle', at: 'Yondu'}]},
    {say: "When Ronan's ship goes down, Groot wraps his friends inside his branches, and gives his life to save them.", shots: [{broll: 'grootLights'}, {broll: 'grootSphere', at: 'Groot'}]},
    {clip: 'weAreGroot'},
    {say: "Then Quill does the only thing he can think of.", shots: [{broll: 'rocketCry'}]},
    {clip: 'danceOff'},
    {say: "Quill grabs the stone, and the team holds hands to share its power. Together, they destroy Ronan. The Guardians are free, Quill learns he's only half human, and a tiny Groot starts to grow again.", shots: [{broll: 'handsStone'}, {broll: 'team', at: 'Guardians'}, {broll: 'babyGroot', at: 'tiny'}]},

    // Mid-roll CTA
    {say: "Quick one before we go behind the scenes. If you're enjoying the ride, hit subscribe and the bell, so you don't miss the next stop on the road to Doomsday.", shots: [{card: 'subscribe'}]},

    // Making of
    {chapter: 'Making Guardians', say: "Filming started in London, at Shepperton and Longcross studios, under a fake title, Full Tilt. London's Millennium Bridge stood in for the planet Xandar. Filming wrapped in October, with extra shooting in Burbank, California, a few months later.", shots: [{broll: 'gagReel2'}, {broll: 'xandar', at: 'London'}, {image: 'gotg-art-xandar', at: 'Bridge'}, {broll: 'gagReel', at: 'Filming'}]},
    {say: "About ninety percent of the movie has visual effects, roughly two thousand seven hundred and fifty shots. Framestore built Rocket, and MPC built Groot. Disney reported a budget of over two hundred and thirty million dollars.", shots: [{broll: 'darkAster'}, {card: 'numbers', items: [{value: '~90%', label: 'of the film has VFX'}, {value: '2,750', label: 'VFX shots'}, {value: '$232M', label: 'reported budget'}], at: 'Framestore'}]},

    // What we love and the weak spot
    {chapter: 'What we love', say: "And people loved it, including some very big names. Steven Spielberg said it was the superhero film that impressed him most. Jim Starlin, who created Drax, Gamora and Thanos in the comics, said it might be Marvel's best movie yet.", shots: [{broll: 'team'}, {broll: 'teamPlan', at: 'Steven'}, {image: 'gotg-art-trio', at: 'Jim'}]},
    {chapter: 'The weak spot', say: "Not everyone was sold. Variety called it overlong, overstuffed, and sometimes too eager to please. And the Associated Press felt big names like Glenn Close and Benicio del Toro were underused.", shots: [{broll: 'collector'}, {broll: 'ronanThrone', at: 'overstuffed'}, {broll: 'novaChain', at: 'Associated'}]},

    // My take
    {chapter: 'My take', say: "So, fellow idiots, my honest take. This might be the best team-up movie, potentially even better than the first Avengers. The casting is perfect. The plot is engaging, and the whole thing works really well. The music holds the themes and the tone perfectly, and the emotions hit exactly when they need to. My score: nine and a half out of ten.", shots: [{image: 'gotg-still-dance'}, {broll: 'quillGamora', at: 'potentially'}, {image: 'gotg-still-lineup', at: 'casting'}, {card: 'score', at: 'music', score: '9.5', reasons: ['Perfect casting', 'An engaging plot that works', 'The music holds the tone'], cons: []}]},

    // What happened next and Doomsday
    {chapter: 'What happened next', say: "The box office agreed. A ninety-four million dollar opening weekend in North America, a record for August, and seven hundred and seventy-three million dollars worldwide. Plus two Oscar nominations, for makeup and for visual effects.", shots: [{card: 'numbers', items: [{value: '$94.3M', label: 'August opening record'}, {value: '$773M', label: 'worldwide'}, {value: '2', label: 'Oscar nominations'}]}, {image: 'poster-portrait', at: 'Plus'}]},
    {say: "It stayed at number one for four weekends, the most for any Marvel Studios film at that point. Critics gave it ninety-one percent on Rotten Tomatoes, and audiences gave it an A. James Gunn went on to make two more Guardians films.", shots: [{broll: 'team'}, {card: 'numbers', items: [{value: '4', label: 'weekends at #1'}, {value: '91%', label: 'Rotten Tomatoes'}, {value: 'A', label: 'CinemaScore'}], at: 'Critics'}, {broll: 'babyGroot', at: 'James'}]},
    {say: "And the very last scene? The Collector sits in his wrecked museum, and gets a visit from Howard the Duck.", shots: [{broll: 'howard'}]},
    {say: "This is also the movie where the Infinity Stones stop being props and become a plan. Thanos sits on his throne, and the Guardians leave the Power Stone on Xandar for safekeeping. That's exactly where Thanos goes first in Infinity War.", shots: [{broll: 'thanos'}, {broll: 'yonduOrb', at: 'Guardians'}, {broll: 'stone', at: 'exactly'}]},
    {say: "As for Doomsday, Robert Downey Junior returns as Doctor Doom. Doomsday has not confirmed any Guardian, but Chris Pratt says Star-Lord is not going anywhere.", shots: [{broll: 'doomReveal'}, {card: 'doom', lines: ['Downey returns as Doom', 'No Guardian confirmed', 'Pratt: Star-Lord', '"not going anywhere"'], at: 'No'}]},
    {say: "Next up, Ant-Man. After two big team-ups, Marvel goes very, very small.", shots: [{mascot: {pose: 'wave', expression: 'happy'}}, {card: 'next', at: 'Ant'}]},
    {say: "If you liked this one, hit like, share it with the friend who still can't name all five Guardians, and subscribe. See you on the next stop.", shots: [{card: 'outro'}]},
    {hold: 20, shots: [{card: 'endscreen'}]},
  ],
};

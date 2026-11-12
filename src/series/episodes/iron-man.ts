// Road to Doomsday: Iron Man (2008). English long-form revisit, 1920x1080.
// Owner decision (Nov 2026): short film clips (6 s or less) from the owner's copy, shown on a theatre screen
// as commentary; story summary + history and making-of + what we like; no rating, no countdown, no numbering.
// Sources for the history and making-of facts are in SOURCES below (also listed in the YouTube description).
import type {Episode} from '../types';

export const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/Iron_Man_(2008_film)', note: 'Development (Universal 1990, Fox by 1996, Cage 1997, Cruise 1998, Tarantino approached and New Line in 1999, rights back to Marvel after 2004), first self-financed Marvel film, executives resisted Downey, Favreau leaked that Downey was in talks, Downey paid about $500,000, much dialogue improvised, Stan Winston Studio metal and rubber suits, Favreau as Happy Hogan, Stan Lee mistaken for Hugh Hefner, Fury cameo shot with a skeleton crew, budget about $150M (infobox; other reports $140M), gross $585.8M.'},
  {url: 'https://en.wikipedia.org/wiki/Iron_Man', note: 'First appearance Tales of Suspense #39 (cover date March 1963); comic origin set in the Vietnam War.'},
  {url: 'https://www.cmu.edu/homepage/society/2010/spring/a-business-marvel.shtml', note: 'Marvel used its character rights as collateral for its film financing.'},
  {url: 'https://screencrush.com/marvel-bankruptcy-billions/', note: '$525 million Merrill Lynch deal; ten characters pledged (Captain America, Avengers, Nick Fury, Black Panther, Ant-Man, Cloak & Dagger, Doctor Strange, Hawkeye, Power Pack, Shang-Chi); lender would take the rights if the films failed.'},
  {url: 'https://www.boxofficemojo.com/article/ed4017554436', note: '$525 million, seven-year facility secured by film rights to ten Marvel characters.'},
  {url: 'https://editorial.rottentomatoes.com/article/iron-man-flees-new-line-and-heads-back-home-to-marvel', note: 'Rights return from New Line to Marvel.'},
  {url: 'https://www.moviefone.com/2018/05/01/tom-cruise-iron-man-robert-downey-jr/', note: 'Tom Cruise was interested in Iron Man in the late 1990s, at Fox.'},
  {url: 'https://time.com/6321494/iron-man-movie-mcu-book/', note: 'Favreau fought for Downey; executives: "Under no circumstances are we prepared to hire him for any price"; Favreau leaked the talks; three weeks to prepare three scenes for the screen test; "writing the movie on the wall".'},
  {url: 'https://etonline.com/robert-downey-jr-almost-missed-out-on-iron-man-role-for-this-reason-215845', note: 'Feige and Favreau got Downey a screen test after studio resistance; the test succeeded.'},
  {url: 'https://www.slashfilm.com/506452/jeff-bridges-on-iron-man-they-had-no-script-man/', note: 'Jeff Bridges: "They had no script, man! They had an outline." Cast showed up to big scenes not knowing what they would say.'},
  {url: 'https://faroutmagazine.co.uk/movie-jeff-bridges-200-million-student-film/', note: 'Bridges told himself: "relax. You\'re making a $200million student film."'},
  {url: 'https://www.mentalfloss.com/entertainment/movies/robert-downey-jr-improvised-iconic-iron-man-line', note: '"I am Iron Man" was improvised by Downey.'},
  {url: 'https://www.syfy.com/syfy-wire/kevin-feige-reflects-on-how-one-ad-lib-in-iron-man-set-the-tone-for-the-mcu', note: 'Feige: the ad-lib was "very much in keeping with who that character is" and "hadn\'t been done in the comics before".'},
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Doomsday', note: 'Downey plays Doctor Doom.'},
];

export const episode: Episode = {
  slug: 'iron-man',
  film: 'Iron Man',
  year: 2008,
  title: 'Iron Man (2008): The Gamble That Built the MCU | Road to Doomsday',
  source: 'C:/Users/ekava/Downloads/Iron Man [1080p]/Iron.Man.2008.1080p.BrRip.x264.YIFY.mp4',
  next: 'The Incredible Hulk (2008)',
  sources: SOURCES,
  legacyBug: true,
  youtube: {
    hi: {title: "Iron Man (2008): वो जुआ जिससे MCU बना | Road to Doomsday", description: "Iron Man (2008) से MCU शुरू हुआ, और Marvel ने इस पर अपने ही दस heroes दांव पर लगा दिए, साथ में एक ऐसा actor जिसे studio लेना ही नहीं चाहता था। इस video में: पंद्रह साल तक एक studio से दूसरे studio भटकती film, Robert Downey Jr. की casting पर लड़ाई, बिना पूरी script के shooting, और वो ad-lib जिसने superhero films बदल दीं। साथ में दो minute में पूरी कहानी, film में क्या अच्छा लगा, मेरा honest review (8.5/10), और आगे का रास्ता: Avengers: Doomsday में Downey की Doctor Doom बनकर वापसी।"},
    description: "Iron Man (2008) is the movie that started the MCU, and Marvel bet ten of its own heroes on it, plus an actor the studio refused to hire. This is how Iron Man got made: the fifteen years it spent bouncing between studios, the casting fight over Robert Downey Jr., a shoot with no finished script, and the ad-lib that changed superhero movies. Plus the story in two minutes, what we love about it, my honest review (8.5/10), and where it leads: Downey's return as Doctor Doom in Avengers: Doomsday.",
    hashtags: ['IronMan', 'MCU', 'RoadToDoomsday'],
    tags: ['iron man', 'iron man 2008', 'ironman', 'iron man review', 'iron man rewatch', 'making of iron man', 'robert downey jr', 'mcu', 'marvel', 'how the mcu started', 'marvel fatigue', 'road to doomsday', 'avengers doomsday', 'doctor doom', 'jon favreau', 'kevin feige', 'stan lee cameo', 'marvel history'],
  },
  clips: {
    iam: {from: '01:57:09.60', to: '01:57:14.40', line: 'I am Iron Man.'},
    peace: {from: '00:02:27.06', to: '00:02:30.07', line: "Yeah, peace. I love peace. I'd be out of a job with peace."},
    jericho: {from: '00:15:40.00', to: '00:15:45.00', broll: true},
    toPeace: {from: '00:15:55.50', to: '00:15:59.50', broll: true},
    ambush: {from: '00:03:13.50', to: '00:03:18.00', broll: true},
    missile: {from: '00:03:25.50', to: '00:03:30.00', broll: true},
    magnet: {from: '00:18:40.60', to: '00:18:46.30', line: "...hooked up to a car battery, and it's keeping the shrapnel from entering your heart."},
    captors: {from: '00:19:43.00', to: '00:19:48.00', broll: true},
    reactor: {from: '00:25:38.10', to: '00:25:44.00', line: "That doesn't look like a Jericho missile. That's because it's a miniaturized arc reactor."},
    blueprint: {from: '00:26:18.00', to: '00:26:23.00', broll: true},
    glow: {from: '00:31:40.50', to: '00:31:45.50', broll: true},
    dontWaste: {from: '00:38:25.00', to: '00:38:29.10', line: "Don't waste it. Don't waste your life."},
    myTurn: {from: '00:39:07.20', to: '00:39:11.60', line: 'My turn.'},
    flame: {from: '00:39:12.00', to: '00:39:16.00', broll: true},
    escape: {from: '00:40:18.00', to: '00:40:22.50', broll: true},
    youngAmericans: {from: '00:45:17.20', to: '00:45:22.90', line: 'I saw young Americans killed by the very weapons I created...'},
    runWalk: {from: '01:02:17.60', to: '01:02:23.00', line: 'Jarvis! Sometimes you got to run before you can walk. Ready? In three, two, one.'},
    nightFlight: {from: '01:03:10.00', to: '01:03:15.00', broll: true},
    staneTakes: {from: '01:36:58.00', to: '01:37:03.00', broll: true},
    monger: {from: '01:50:58.00', to: '01:51:03.00', broll: true},
    cards: {from: '01:57:05.10', to: '01:57:09.40', broll: true},
    bigger: {from: '02:05:29.80', to: '02:05:35.00', line: "Mr. Stark, you've become part of a bigger universe. You just don't know it yet."},
    initiative: {from: '02:05:42.20', to: '02:05:45.40', line: "I'm here to talk to you about the Avenger Initiative."},
  },
  beats: [
    // Cold open
    {chapter: 'Cold open', clip: 'iam'},
    {say: "That line wasn't in the script. Honestly, there was barely a script. And the whole movie was a bet that most of Hollywood would have walked away from.", shots: [{image: 'poster-theatrical'}]},
    {say: "Think about it. A studio paying for its very first film. A star the bosses said they wouldn't hire at any price. And a cast making up scenes on the day.", shots: [{card: 'list', title: 'The odds', items: ['A studio on its first film', 'A star the bosses refused', 'No finished script']}]},
    {say: 'So how did this become the movie that started everything? Grab your popcorn. We are going back.', shots: [{mascot: {pose: 'wave', expression: 'happy'}}]},
    {say: 'Iron Man.', shots: [{card: 'title'}]},

    // History
    {chapter: 'The long road to the screen', say: "Iron Man first showed up in the comics in 1963, in Tales of Suspense number thirty-nine. A weapons maker is captured in the Vietnam War, and builds a suit of armour to escape. Sound familiar? The movie basically kept that, and moved the cave to Afghanistan.", shots: [{image: 'still-cave-forge'}, {image: 'still-mark-1-helmet', at: 'builds'}]},
    {say: 'Hollywood chased this film for fifteen years. Universal bought the rights in 1990. Then Fox had them, and in the late nineties, Nicolas Cage and Tom Cruise were both interested in playing Tony Stark. Even Quentin Tarantino was approached. Then Fox sold it to New Line, basically saying, we cannot make them all.', shots: [{card: 'steps', title: 'Who owned Iron Man?', items: [{year: '1990', text: 'Universal'}, {year: '1996', text: 'Fox'}, {year: '1999', text: 'New Line'}, {year: '2000s', text: 'Back to Marvel'}]}]},
    {say: 'New Line tried too. Drafts, directors, nothing. So the rights went back home to Marvel, and Marvel made a bold call. We will make it ourselves.', shots: [{image: 'poster-teaser'}]},
    {say: 'Here is the wild part. To pay for its own movies, Marvel took a five hundred and twenty five million dollar deal, and put up the film rights to ten of its heroes as collateral. Captain America. Black Panther. Doctor Strange. If the movies flopped, the lender could keep them.', shots: [{mascot: {pose: 'facepalm', expression: 'shock', bubble: 'They pawned Captain America?!'}}]},
    {say: 'And Iron Man was the first film Marvel paid for on its own. If it had crashed, there might never have been a second.', shots: [{image: 'sdcc-2007-iron-man-panel', caption: 'Comic-Con 2007'}]},

    // Casting
    {chapter: 'The casting gamble', say: 'Then came the biggest gamble of all. Director Jon Favreau wanted Robert Downey Junior. Not as a backup. Him, and only him.', shots: [{image: 'portrait-jon-favreau-2008', caption: 'Jon Favreau'}, {image: 'portrait-robert-downey-jr-2008', at: 'Robert'}]},
    {say: "The bosses were nervous about Downey's troubled past. Favreau says the answer from New York was, quote, 'Under no circumstances are we prepared to hire him for any price.' That is not a maybe.", shots: [{image: 'portrait-robert-downey-jr-2008', caption: 'Robert Downey Jr.'}]},
    {say: "So Favreau got sneaky. He leaked to the press that Downey was in talks, and the fans loved it. Then he and Kevin Feige got Downey a screen test. Downey had three weeks to prepare three scenes, and he nailed it. And honestly, who else could say a line like this?", shots: [{mascot: {pose: 'thumbsUp', expression: 'wink', bubble: 'Sneaky move!'}}]},
    {clip: 'peace'},

    // Story
    {chapter: 'The story in two minutes', say: 'Here is the story, fast. Tony Stark is a genius billionaire who sells weapons, drinks on private jets, and enjoys every minute of it.', shots: [{broll: 'jericho'}, {broll: 'toPeace', at: 'drinks'}]},
    {say: "On a sales trip to Afghanistan, his convoy is attacked, and the bomb that lands next to him has his own company's name on it. That's what you call bad marketing.", shots: [{broll: 'ambush'}, {broll: 'missile', at: 'bomb'}]},
    {say: 'He wakes up in a cave, held by a group called the Ten Rings, with shrapnel moving toward his heart.', shots: [{broll: 'captors'}]},
    {clip: 'magnet'},
    {say: 'His captors want him to build them a missile. Instead, with a fellow prisoner named Yinsen, he builds a tiny reactor to keep himself alive.', shots: [{broll: 'glow'}]},
    {clip: 'reactor'},
    {say: 'And then, out of scrap metal, a suit of iron to break out.', shots: [{broll: 'blueprint'}]},
    {clip: 'dontWaste'},
    {clip: 'myTurn'},
    {say: 'Back home, Tony shuts down his weapons business. The press is stunned, and his board panics.', shots: [{broll: 'escape'}]},
    {clip: 'youngAmericans'},
    {say: 'He builds a sleeker suit in his garage, and teaches himself to fly, grinning like a kid the whole way.', shots: [{broll: 'nightFlight'}]},
    {clip: 'runWalk'},
    {say: 'But his business partner, Obadiah Stane, has been selling weapons behind his back, to the same people who held him in the cave. Stane steals the reactor right out of Tony\'s chest, builds a giant suit of his own, and the two finally fight it out.', shots: [{broll: 'staneTakes'}, {broll: 'monger', at: 'builds'}]},
    {say: 'Then comes the press conference. Tony is handed a neat cover story on index cards. And you know exactly what he does with it.', shots: [{broll: 'cards'}]},

    // Making of
    {say: "Quick one. If you're enjoying the ride, hit subscribe and the bell, so you don't miss the next stop on the road to Doomsday.", shots: [{card: 'subscribe'}]},
    {chapter: 'Making it up as they went', say: 'Now, the crazy part. A lot of this movie was figured out on the day.', shots: [{mascot: {pose: 'point', expression: 'shock', bubble: 'No script?!'}}]},
    {say: "Jeff Bridges, who played Stane, put it best. Quote, 'They had no script, man. They had an outline.' Some days, the actors showed up for big scenes not knowing what they would say. Bridges says he calmed down by telling himself, relax, you're making a two hundred million dollar student film.", shots: [{image: 'portrait-jeff-bridges-2010', caption: 'Jeff Bridges'}, {image: 'still-tony-obadiah', at: 'Some'}]},
    {say: "So they improvised. A lot. That's a big reason Tony's banter feels so loose and alive. Favreau even jumped in front of the camera himself, as Tony's driver, Happy. And look out for Stan Lee, who Tony mistakes for Hugh Hefner.", shots: [{mascot: {pose: 'think', expression: 'skeptic', bubble: 'Just wing it!'}}, {image: 'portrait-jon-favreau-2008', caption: 'Jon Favreau, also Happy', at: 'Favreau'}, {image: 'portrait-stan-lee-2014', caption: 'Stan Lee', at: 'Stan'}]},
    {say: "The armour wasn't all computer effects, either. Stan Winston's studio built real metal and rubber suits, and the effects team blended them with digital shots. That's why the suit feels heavy.", shots: [{image: 'prop-mark-1-stark-expo'}, {image: 'exhibit-armors-basel-2024', at: 'Winston'}]},
    {say: "And that last line? 'I am Iron Man' was Downey's own improvisation. Kevin Feige said blurting it out felt exactly like Tony, and it had never been done in the comics before. So it stayed. And it changed what a superhero ending could be.", shots: [{broll: 'cards'}, {image: 'portrait-kevin-feige-2013', caption: 'Kevin Feige', at: 'Kevin'}]},

    // What we like
    {chapter: 'What we love', say: 'So, what do we still love about Iron Man? First, Downey. He plays Tony like his mouth is always three steps ahead of his brain, and somehow he never trips.', shots: [{card: 'love', n: 1, text: 'Downey as Tony'}, {image: 'still-workshop-pepper', at: 'He'}]},
    {say: "Second, the cave. It's dusty, cramped and clunky, so the first suit feels built with sweat, not magic. You believe a man made it with a box of parts and a blowtorch.", shots: [{card: 'love', n: 2, text: 'The cave'}, {broll: 'flame', at: 'dusty'}]},
    {say: 'Third, the first flight. No end of the world, no alien army. Just a guy figuring out how to fly over his own city at night, and loving every second.', shots: [{card: 'love', n: 3, text: 'The first flight'}, {image: 'still-mark-3-flight', at: 'No'}, {broll: 'nightFlight', at: 'Just'}]},
    {say: 'Is it perfect? Not quite. The final fight is two big metal suits punching each other, and next to everything before it, that feels a bit generic.', shots: [{mascot: {pose: 'shrug', expression: 'skeptic', bubble: 'Bit generic...'}}]},

    // The owner's own review (owner decision, 1 Nov 2026).
    {chapter: 'My take', say: "Here's my honest take. Iron Man is a simple story, a classic superhero origin. But the cast is really good, and the whole film feels honest, not manufactured. After a serious case of Marvel fatigue, rewatching it actually feels refreshing. My score: eight point five out of ten.", shots: [{card: 'score', score: '8.5', reasons: ['A classic origin', 'A great cast', 'Honest, not manufactured']}]},

    // Result
    {chapter: 'What happened next', say: 'And audiences agreed. Iron Man cost around a hundred and fifty million dollars, and made more than five hundred and eighty five million worldwide. The bank never got Captain America.', shots: [{card: 'numbers', items: [{value: '~$150M', label: 'budget'}, {value: '$585M+', label: 'worldwide'}]}]},
    {say: 'And after the credits, a man in an eyepatch was waiting with an idea. That scene was shot with a tiny crew, just to keep it secret.', shots: [{card: 'chapter', text: 'After the credits'}]},
    {clip: 'bigger'},
    {clip: 'initiative'},
    {say: "That idea became the Avengers. And the actor Marvel once refused to hire at any price? He's back, this time as the villain, Doctor Doom, in Avengers: Doomsday.", shots: [{card: 'doom'}]},
    {say: 'Next up, The Incredible Hulk. The Marvel movie everyone forgets. We did not.', shots: [{mascot: {pose: 'wave', expression: 'happy'}}, {card: 'next', at: 'The'}]},
    {say: "If you liked this one, hit like, share it with the friend who still hasn't seen Iron Man, and subscribe. See you on the next stop.", shots: [{card: 'outro'}]},
    {hold: 29, shots: [{card: 'endscreen'}]},
  ],
};

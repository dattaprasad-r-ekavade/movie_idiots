// Road to Doomsday: Iron Man 2 (2010). English long-form revisit, 1920x1080.
// Short film clips (6 s or less) from the owner's copy on a theatre screen as commentary; history, story summary,
// making-of, what we love, the owner's own take. No countdowns or numbering. Facts: SOURCES below.
import type {Episode} from '../types';

export const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/Iron_Man_2', note: 'Sequel development began May 2008; July: Favreau to direct, Theroux to write from a story by Favreau and Downey (Theroux co-wrote Tropic Thunder, Downey recommended him); "Demon in a Bottle" downplayed because executives worried how an alcoholic Iron Man would affect marketing and merchandise; palladium poisoning as a stand-in for "a man who\'s running out of steam and needs his friends to step up" (Theroux); Howard was the first actor hired and the best paid on Iron Man, Marvel sought to lower his salary, Howard later said he was pushed out; Cheadle had only a few hours to accept and did not know the storyline; Rourke nearly dropped out over a $250,000 offer, suggested half his lines in Russian, gold teeth and a cockatoo paid for himself, "Loki" tattoo digitally removed; Rockwell considered for Stark in the first film, took Hammer without reading the script; Emily Blunt unavailable; Johansson dyed her hair red before landing the part; heavy improvisation, Theroux\'s "writing gymnastics", his back gave out and he was bedridden; Ecclestone retracted permission for Monaco, the race was shot in a parking lot at Downey Studios, race cars digitally added to footage shot in Monaco; mostly CG suits (Legacy built partial "football suits"); Oscar nomination for Best Visual Effects; cameos: Elon Musk, Stan Lee mistaken for Larry King; the boy in the Iron Man mask later suggested as young Peter Parker (Watts, Feige agreed); post-credits hammer scene filmed on the Thor set, directed by Kenneth Branagh; budget about $170M, gross $623.9M.'},
  {url: 'https://www.slashfilm.com/910378/iron-man-2s-rushed-production-pushed-the-cast-and-crew-to-their-limits', note: 'Rushed production; the script kept changing during filming.'},
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Doomsday', note: 'Chris Hemsworth returns as Thor; Florence Pugh\'s Yelena Belova (Black Widow) "anchors" the film per Feige; Downey plays Doctor Doom.'},
];

export const episode: Episode = {
  slug: 'iron-man-2',
  film: 'Iron Man 2',
  year: 2010,
  title: 'Iron Man 2 (2010): The Rushed Sequel That Built the Avengers | Road to Doomsday',
  source: 'C:/Users/ekava/Downloads/MCU P01 Marvel Cinematic Universe Phase 1 (2008-2012)/MCU P01M03a Iron Man 2 (2010 360p re-blurip).mp4',
  next: 'Thor (2011)',
  sources: SOURCES,
  legacyBug: true,
  youtube: {
    hi: {title: "Iron Man 2 (2010): जल्दबाज़ी का sequel, जिसने Avengers की नींव रखी | Road to Doomsday", description: "Iron Man 2 (2010) की production जल्दबाज़ी में उसी महीने शुरू हुई जिस महीने Iron Man release हुई, और film में ये दिखता है। इस video में: set पर भी बदलती script, Terrence Howard बाहर और Don Cheadle अंदर, Mickey Rourke के सोने के दाँत और उनका cockatoo, Scarlett Johansson की Black Widow, parking lot में shoot हुई Monaco race, और hammer वाला scene जिसने Thor की तरफ़ इशारा किया। साथ में दो minute में पूरी कहानी, film में क्या अच्छा लगा, मेरा honest review (7/10), और Avengers: Doomsday तक का रास्ता।"},
    description: "Iron Man 2 (2010) was rushed into production the same month Iron Man came out, and it shows. This is how the MCU sequel got made: a script still changing on set, Terrence Howard out and Don Cheadle in, Mickey Rourke's gold teeth and cockatoo, Scarlett Johansson's Black Widow, a Monaco race shot in a parking lot, and the hammer scene that pointed to Thor. Plus the story in two minutes, what we love about it, my honest review (7/10), and the road to Avengers: Doomsday.",
    hashtags: ['IronMan2', 'MCU', 'RoadToDoomsday'],
    tags: ['iron man 2', 'iron man 2 2010', 'ironman 2', 'iron man 2 review', 'iron man 2 rewatch', 'making of iron man 2', 'robert downey jr', 'don cheadle war machine', 'mickey rourke whiplash', 'scarlett johansson black widow', 'sam rockwell justin hammer', 'mcu', 'marvel', 'road to doomsday', 'avengers doomsday', 'marvel history'],
  },
  clips: {
    worldPeace: {from: '00:16:49.10', to: '00:16:54.30', line: "But I did you a big favour. I've successfully privatised world peace."},
    goodBack: {from: '00:07:07.00', to: '00:07:12.70', line: "Tony! Tony! Tony! / It's good to be back."},
    godBleed: {from: '00:39:27.85', to: '00:39:33.85', line: 'If you can make God bleed, the people will cease to believe in him.'},
    bird: {from: '00:46:40.00', to: '00:46:45.60', line: 'A bird? You want a bird? / I want my bird. / I can get you a bird.'},
    doughnut: {from: '01:01:37.40', to: '01:01:41.40', line: "Sir! I'm gonna have to ask you to exit the doughnut."},
    greatestCreation: {from: '01:15:44.90', to: '01:15:50.90', line: '...my greatest creation... is you.'},
    bigGun: {from: '01:46:29.90', to: '01:46:32.10', line: 'You have a big gun. You are not the big gun.'},
    foundIt: {from: '02:04:16.80', to: '02:04:19.00', line: "Sir, we've found it."},
    covers: {from: '00:03:18.00', to: '00:03:23.00', broll: true},
    expo: {from: '00:06:58.00', to: '00:07:03.00', broll: true},
    monaco: {from: '00:31:39.00', to: '00:31:44.00', broll: true},
    suitcase: {from: '00:35:39.00', to: '00:35:44.00', broll: true},
    partyFight: {from: '00:57:22.00', to: '00:57:27.00', broll: true},
    donut: {from: '01:01:28.00', to: '01:01:33.00', broll: true},
    newElement: {from: '01:23:18.00', to: '01:23:23.00', broll: true},
    beam: {from: '01:26:38.00', to: '01:26:43.00', broll: true},
    widow: {from: '01:42:58.00', to: '01:43:03.00', broll: true},
    team: {from: '01:46:03.00', to: '01:46:08.00', broll: true},
    finale: {from: '01:50:38.00', to: '01:50:43.00', broll: true},
    hammer: {from: '02:04:19.20', to: '02:04:23.20', broll: true},
  },
  beats: [
    // Cold open
    {chapter: 'Cold open', clip: 'worldPeace'},
    {say: 'Tony Stark at his most Tony Stark. Two years after Iron Man, Marvel had a hit, a release date, and a problem. It needed a sequel, and fast.', shots: [{image: 'poster-theatrical'}]},
    {say: 'Think about it. A script still changing while they filmed. A best friend recast. And a story that also had to set up the Avengers.', shots: [{card: 'list', title: 'The odds', items: ['A script still changing', 'A recast best friend', 'Avengers homework']}]},
    {say: 'So how did Iron Man 2 turn out? Grab your popcorn. We are going back.', shots: [{mascot: {pose: 'wave', expression: 'happy'}}]},
    {say: 'Iron Man 2.', shots: [{card: 'title'}]},

    // History
    {chapter: 'The rush to the sequel', say: 'Marvel started on the sequel in May 2008, the same month Iron Man came out. By July, Jon Favreau was back as director, and Justin Theroux was hired to write it. Theroux had co-written Tropic Thunder, and Downey recommended him.', shots: [{image: 'portrait-jon-favreau', caption: 'Jon Favreau'}, {image: 'portrait-justin-theroux', caption: 'Justin Theroux', at: 'Justin'}]},
    {say: "The story came from Favreau and Downey themselves. Early on, they planned a story about Tony's drinking, inspired by the famous Demon in a Bottle comics. But the studio got nervous about an alcoholic Iron Man in the marketing and on the toys, so it was toned down.", shots: [{mascot: {pose: 'facepalm', expression: 'shock', bubble: 'Not on the toys!'}}]},
    {say: 'Instead, the reactor that keeps Tony alive is slowly poisoning him. Theroux said that became the picture of a man running out of steam, who needs his friends to step up.', shots: [{image: 'still-new-element'}]},

    // Casting
    {chapter: 'The casting shake-up', say: 'Then a big change. Terrence Howard, Rhodey in the first film, was out. He had been the best-paid actor on Iron Man, and reports said Marvel wanted to cut his salary. Howard later said he was pushed out.', shots: [{image: 'portrait-terrence-howard', caption: 'Terrence Howard'}]},
    {say: "Don Cheadle stepped in, and he had only a few hours to say yes, without even knowing Rhodey's story.", shots: [{image: 'portrait-don-cheadle', caption: 'Don Cheadle'}]},
    {say: 'Mickey Rourke came in as the villain, Ivan Vanko. He nearly walked away over a two hundred and fifty thousand dollar offer, until Marvel paid more. He also wanted gold teeth and a pet cockatoo, and paid for both himself.', shots: [{image: 'portrait-mickey-rourke', caption: 'Mickey Rourke'}, {image: 'still-vanko', at: 'gold'}]},
    {clip: 'bird'},
    {say: 'Sam Rockwell, once considered for Tony Stark, signed on as rival Justin Hammer without reading the script. And when Emily Blunt could not do it, Scarlett Johansson became Black Widow. She had dyed her hair red before she even got the part.', shots: [{image: 'portrait-sam-rockwell', caption: 'Sam Rockwell'}, {image: 'portrait-scarlett-johansson', caption: 'Scarlett Johansson', at: 'Scarlett'}]},
    {say: 'And Samuel L. Jackson, after some tough contract talks, signed on to play Nick Fury in up to nine films.', shots: [{image: 'portrait-samuel-l-jackson', caption: 'Samuel L. Jackson'}]},

    // Story
    {chapter: 'The story in two minutes', say: "Here is the story, fast. Tony has told the world he is Iron Man, and he's loving it. He brings back his father's Stark Expo, with dancers, fireworks and a big entrance.", shots: [{broll: 'expo'}]},
    {clip: 'goodBack'},
    {say: 'The government wants his suit. At a Senate hearing, Tony says no, in the most Tony way possible.', shots: [{image: 'still-senate'}]},
    {say: 'But in Russia, Ivan Vanko, whose father once worked with Howard Stark, has built his own arc reactor. At the Monaco Grand Prix, he walks onto the track with electric whips.', shots: [{broll: 'covers'}, {broll: 'monaco', at: 'Monaco'}]},
    {say: 'Tony suits up from a briefcase, right there on the track.', shots: [{broll: 'suitcase'}]},
    {clip: 'godBleed'},
    {say: 'Meanwhile, the palladium in his chest is poisoning him. Tony hides it, hands the company to Pepper, and throws a drunken birthday party in his suit. Rhodey grabs another armour, and the two friends trash the house.', shots: [{image: 'still-new-element'}, {broll: 'partyFight', at: 'Rhodey'}]},
    {say: 'The next morning, Nick Fury finds him in the most unlikely place. Sitting inside a giant doughnut.', shots: [{broll: 'donut'}]},
    {clip: 'doughnut'},
    {say: "Fury reveals that Tony's new assistant, Natalie, is really agent Natasha Romanoff. He also hands Tony his father's old things. In an old film reel, Howard leaves a message.", shots: [{image: 'still-black-widow'}, {image: 'still-howard-film', at: 'film'}]},
    {clip: 'greatestCreation'},
    {say: 'Hidden in a model of the old Expo, Tony finds the design for a new element, and builds it himself, with a homemade particle accelerator.', shots: [{broll: 'newElement'}, {broll: 'beam', at: 'homemade'}]},
    {say: "Vanko, now working for Hammer, hijacks an army of drones and Rhodey's War Machine suit at the Expo. Natasha gives Rhodey back control of his armour, and the two friends fight side by side.", shots: [{image: 'still-war-machine'}, {broll: 'widow', at: 'Natasha'}, {broll: 'team', at: 'two'}]},
    {clip: 'bigGun'},
    {say: 'They take down the drones, Vanko blows himself up, and the Expo is saved.', shots: [{broll: 'finale'}]},

    // Making of
    {say: "Quick one. If you're enjoying the ride, hit subscribe and the bell, so you don't miss the next stop on the road to Doomsday.", shots: [{card: 'subscribe'}]},
    {chapter: 'Making it up, again', say: 'Behind the scenes, this one was chaos. Downey improvised a lot, and Theroux had to do what he called writing gymnastics, to stitch the ad-libs into a story. Reports say the stress even put his back out.', shots: [{mascot: {pose: 'point', expression: 'shock', bubble: 'Writing gymnastics?!'}}]},
    {say: "Most of the Monaco race wasn't shot in Monaco. Formula One boss Bernie Ecclestone pulled their permission, so the crew built the track in a parking lot at Downey Studios. No relation. They added race cars digitally to the few shots they did film in Monaco.", shots: [{image: 'still-whiplash-monaco'}]},
    {say: "The suits changed too. On the first film, Stan Winston's team built real armour. This time, Favreau trusted the computer, and most of the suits are digital. It still got an Oscar nomination for visual effects.", shots: [{image: 'still-suitcase-armor'}]},
    {say: 'And while they were finishing the film, Disney bought Marvel, for four billion dollars. Paramount still released this one, but the Marvel movies were about to get a new home.', shots: [{image: 'poster-teaser'}]},
    {say: 'And Rourke? He wanted half his lines in Russian. One of his tattoos said Loki, after his dog. Marvel digitally removed it, because a certain god of mischief was about to arrive.', shots: [{image: 'still-vanko'}]},
    {say: "Plus some fun cameos. Elon Musk. Stan Lee, mistaken for Larry King. Garry Shandling plays the senator who wants Tony's suit, named Stern, as a nod to Howard Stern. And the kid in the Iron Man mask that Tony saves? That's Favreau's own son, Max. Years later, Marvel boss Kevin Feige agreed he could be a young Peter Parker.", shots: [{image: 'portrait-elon-musk', caption: 'Elon Musk'}, {image: 'portrait-stan-lee', caption: 'Stan Lee', at: 'Stan'}, {image: 'portrait-garry-shandling', caption: 'Garry Shandling', at: 'Garry'}, {image: 'still-expo', at: 'kid'}]},

    // What we love
    {chapter: 'What we love', say: 'So, what do we love about Iron Man 2? First, Downey, again. Even when the script wobbles, he makes Tony funny, sad and annoying, all in the same scene.', shots: [{card: 'love', n: 1, text: 'Downey, again'}, {image: 'still-expo', at: 'Even'}]},
    {say: 'Second, Rhodey and War Machine. Cheadle and Downey feel like real old friends, and that final team-up is a blast.', shots: [{card: 'love', n: 2, text: 'War Machine'}, {broll: 'team', at: 'Cheadle'}]},
    {say: "Third, Sam Rockwell's Justin Hammer. A man trying so hard to be Tony Stark, and failing so beautifully.", shots: [{card: 'love', n: 3, text: 'Justin Hammer'}, {image: 'still-hammer', at: 'A'}]},
    // The owner's own review (owner's words, 3 Nov 2026).
    {chapter: 'My take', say: "Here's my honest take. Iron Man 2 is not a bad movie. Where it fails is that it tries to mix too much. The Demon in a Bottle storyline, Tony being poisoned, and the Justin Hammer and Whiplash arcs. That makes it unfocused and convoluted. My score: seven out of ten.", shots: [{card: 'score', score: '7', reasons: ['Not a bad movie'], cons: ['Too many storylines', 'Unfocused and convoluted']}]},

    // Result
    {chapter: 'What happened next', say: 'None of that hurt the box office. Iron Man 2 cost around a hundred and seventy million dollars, and made more than six hundred and twenty three million worldwide. That is more than the first film.', shots: [{card: 'numbers', items: [{value: '~$170M', label: 'budget'}, {value: '$623M+', label: 'worldwide'}]}]},
    {say: 'And after the credits, Agent Coulson finds something in the New Mexico desert.', shots: [{card: 'chapter', text: 'After the credits'}]},
    {clip: 'foundIt'},
    {say: "That scene was shot on the set of Thor, directed by Kenneth Branagh. And the hammer's owner, Thor, is in Avengers: Doomsday. So is Black Widow. Today that name belongs to Natasha's sister Yelena, played by Florence Pugh.", shots: [{broll: 'hammer'}, {card: 'doom', lines: ['Thor and Black Widow', 'are on the road to', 'Doomsday', 'Hemsworth and Pugh return'], at: 'Avengers'}]},
    {say: 'Next up, Thor. Space Vikings, Shakespeare, and a hammer nobody can lift.', shots: [{mascot: {pose: 'wave', expression: 'happy'}}, {card: 'next', at: 'Thor'}]},
    {say: 'If you liked this one, hit like, share it with the friend who still defends Iron Man 2, and subscribe. See you on the next stop.', shots: [{card: 'outro'}]},
    {hold: 33, shots: [{card: 'endscreen'}]},
  ],
};

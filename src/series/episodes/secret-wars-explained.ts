// Avengers: Secret Wars, explained, plus theories. Standalone English long-form (script approved 22 Dec 2026).
// Facts: projects/series/secret-wars-explained/research/facts.md. The theories are the owner's picks of 22 Dec 2026.
// Picture: comic covers, stills, and the same official trailer cuts as avengers-doomsday-review.
import type {Episode, Shot} from '../types';
import {episode as review} from './avengers-doomsday-review';
import {episode as firstSteps} from './fantastic-four-first-steps';
import {episode as endgame} from './avengers-endgame';
import {episode as madness} from './doctor-strange-multiverse-of-madness';
import {episode as loki} from './loki-what-if';
import {episode as brave} from './captain-america-brave-new-world';
import {episode as loveThunder} from './love-and-thunder-wakanda-forever';

/** Clips reused from an earlier episode, with that episode's film as the source. */
const pick = (e: Episode, ...ids: string[]) => Object.fromEntries(ids.map((id) => [id, {...e.clips[id], source: e.clips[id].source ?? e.source}]));
/** Trailer clips trimmed to one clean shot: no fade from black and no other character in the first frames. */
const tc = (s: number) => new Date(Math.round(s * 1000)).toISOString().slice(11, 23);
const trims: Record<string, [number, number]> = {
  thorSteve: [171.0, 175.55], f4Arrive: [41.2, 43.18], ship: [118.3, 119.7], cyclopsFire: [66.85, 69.9], reed: [50.1, 52.4],
  wasteland: [45.6, 48.95], mural: [28.55, 30.38], f4Thing: [67.2, 69.45], mansion: [10.8, 14.1],
};
const trimmed = Object.fromEntries(Object.entries(trims).map(([id, [a, b]]) => [id, {...review.clips[id], from: tc(a), to: tc(b)}]));

const at = (a?: string) => (a ? {at: a} : {});
const im = (image: string, a?: string): Shot => ({image, ...at(a)});
const br = (broll: string, a?: string): Shot => ({broll, ...at(a)});
const theory = (value: string, label: string, a?: string): Shot => ({card: 'numbers', items: [{value, label}], ...at(a)});

const SOURCES = [
  {url: 'https://jimshooter.com/2011/04/secrets-of-secret-wars.html/', note: 'Jim Shooter: Mattel wanted an event; tests on "secret" and "wars"; Doom "looked too medieval".'},
  {url: 'https://en.wikipedia.org/wiki/Secret_Wars', note: '1984-85 series: the Beyonder, Battleworld, Doom takes and loses the power, the black costume.'},
  {url: 'https://en.wikipedia.org/wiki/Secret_Wars_(2015_comic_book)', note: '2015 series: incursions, God Emperor Doom, domains, the Thor Corps, the raft, Reed and Doom, Miles Morales and the hamburger, the healed face.'},
  {url: 'https://nerdist.com/article/incursions-explained-marvel-comics-doctor-strange-multiverse-of-madness/', note: 'What an incursion is.'},
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Doomsday', note: 'Doomsday ending: Battleworld, God Emperor Doom, deaths, captives, the other Tony Stark.'},
  {url: 'https://thedirect.com/article/avengers-doomsday-who-dies-marvel-survives-fates', note: 'Who dies and who is captured, including Deadpool and Wolverine.'},
  {url: 'https://screenrant.com/avengers-doomsday-post-credits-scene-explained/', note: 'Doom\'s collection of heroes; the credits scenes.'},
  {url: 'https://comicbookmovie.com/avengers/avengers-doomsday/avengers-doomsdays-post-credits-scenes-spoilers-surprise-comic-book-and-secret-wars-connection-explained-a231553', note: 'Red Hulks on red dinosaurs and the comic\'s land of Hulks.'},
  {url: 'https://www.cbr.com/joe-russo-explains-direct-secret-wars-connection-avengers-doomsday/', note: 'Joe Russo, 14 Dec 2026: "We pulled a little from both, but heavy influences from Hickman\'s."'},
  {url: 'https://www.9to5marvel.com/avengers-secret-wars-filming-starts-january-6-2027/', note: 'Release 17 December 2027; Louis D\'Esposito at a London fan event: filming starts 6 January 2027.'},
  {url: 'https://www.9to5marvel.com/avengers-secret-wars-cast/', note: 'Chris Evans (June 2026), Anthony Mackie (October 2026) and Letitia Wright on filming Secret Wars.'},
  {url: 'https://en.wikipedia.org/wiki/Secret_Wars_(toy_line)', note: 'The Mattel line: poor sales cut the American second wave.'},
  {url: 'https://au.variety.com/2025/film/news/marvel-x-men-recasting-secret-wars-25370', note: 'Kevin Feige: "Reboot is a scary word"; "Reset, singular timeline"; Variety: X-Men to be recast after Secret Wars.'},
  {url: 'https://gizmodo.com/avengers-secret-wars-has-invaded-marvels-instagram-accounts-2000854898', note: 'Marvel\'s character Instagram pages marked "Battleworld"; Thor\'s says "Valhalla".'},
  {url: 'https://www.looper.com/2064693/rune-king-thor-strongest-version-explained/', note: 'Rune King Thor.'},
  {url: 'https://en.wikipedia.org/wiki/Nomad_(Marvel_Comics)', note: 'Captain America #180 (1974): Steve Rogers becomes Nomad.'},
  {url: 'https://www.looper.com/2350766/avengers-secret-wars-predictions/', note: 'Theories: Reed against Doom, a soft reboot.'},
  {url: 'https://movieweb.com/avengers-secret-wars-theories/', note: 'Theories: Battleworld kingdoms, Franklin Richards.'},
  {url: 'https://www.thewrap.com/creative-content/movies/avengers-doomsday-ending-explained-secret-wars/', note: 'The new Tony Stark; Steve Rogers in the arena.'},
];

export const episode: Episode = {
  slug: 'secret-wars-explained',
  film: 'Secret Wars, explained',
  year: 2027,
  title: 'Avengers: Secret Wars Explained + 7 Theories',
  source: review.source,
  next: 'Doctor Doom: comics vs MCU',
  screen: 'full',
  sources: SOURCES,
  standalone: {...review.standalone!, kicker: 'Doomsday spoilers', nextLabel: 'Watch next', line: 'Watch next: Doctor Doom, comics vs MCU.', lineHi: 'आगे देखो: Doctor Doom, comics vs MCU.'},
  captionText: {},
  youtube: {
    description: "Avengers: Secret Wars, explained in eight minutes: where Doomsday leaves the MCU, what happens in the 1984 and 2015 comics, what we know about the film, and seven theories, from Battleworld's kingdoms to Rune King Thor. How does Doom lose? The comics already have an answer. Full Doomsday spoilers.",
    hashtags: ['SecretWars', 'AvengersDoomsday', 'DoctorDoom'],
    tags: ['avengers secret wars', 'secret wars explained', 'secret wars theories', 'avengers doomsday ending explained', 'battleworld', 'god emperor doom', 'doctor doom', 'rune king thor', 'mcu reset', 'reed richards vs doom', 'nomad steve rogers', 'jonathan hickman', 'mcu', 'marvel', 'movie idiots'],
    hi: {
      title: 'Avengers: Secret Wars Explained + 7 Theories',
      description: 'Avengers: Secret Wars आठ minute में: Doomsday के बाद MCU कहाँ है, 1984 और 2015 की comics में क्या होता है, film के बारे में क्या पता है, और सात theories. Doom हारता कैसे है? Comics में जवाब पहले से है. Doomsday के पूरे spoilers.',
    },
  },
  musicCredit: review.musicCredit,
  footageCredit: 'Trailer clips for commentary: Avengers: Doomsday Official Trailer, Final Trailer, Special Look, "Thor Will Return" and "The X-Men Will Return" (Marvel Entertainment on YouTube), Marvel Studios. Stills, posters and comic covers for commentary: Avengers: Doomsday (2026), Avengers: Endgame (2019), Deadpool & Wolverine (2024), Thor: Love and Thunder (2022), Ant-Man and the Wasp: Quantumania (2023), The Fantastic Four: First Steps (2025), Loki season 2 (2023), Marvel Comics. Film clips for commentary: The Fantastic Four: First Steps (2025), Avengers: Endgame (2019), Doctor Strange in the Multiverse of Madness (2022), Captain America: Brave New World (2025), Thor: Love and Thunder (2022), Loki season 2 (2023).',
  clips: {
    ...review.clips, ...trimmed,
    ...pick(firstSteps, 'reedBaby', 'reedWorry', 'team', 'sueDoom', 'doomRoom', 'reedTalk'),
    ...pick(endgame, 'tonyStonesSnap', 'funeralLake', 'natashaLakeMourning', 'capMjolnirFight', 'thorWorthy', 'scottStorage'),
    ...pick(madness, 'incursion', 'incursionWaste', 'incursionCity', 'universeFall2'),
    ...pick(loki, 'loomWalk', 'unravel'),
    ...pick(brave, 'rossRed2', 'redClose'),
    ...pick(loveThunder, 'thorLoveBeach'),
  },
  beats: [
    {clip: 'doom'},
    {chapter: 'Cold open', say: "One of Marvel's most important stories began as a toy advert. In the eighties, Mattel wanted Marvel toys, and it wanted a big event to sell them. Its tests found that kids liked two words: secret, and wars.", shots: [im('comic-msh-1'), im('comic-msh-4', 'Mattel'), {card: 'numbers', items: [{value: 'SECRET', label: 'Kids liked this word'}, {value: 'WARS', label: 'And this one'}], at: 'tests'}]},
    {say: "Forty years later, that name is on the next Avengers movie. And the comics may already tell us how it ends. Doomsday spoilers ahead.", shots: [br('doomSentinels'), im('comic-sw-9', 'comics'), {mascot: {pose: 'point', expression: 'wink', bubble: 'Spoilers!'}, at: 'Doomsday'}]},
    {say: 'This is Secret Wars, explained.', shots: [{card: 'title'}]},

    {chapter: 'Where Doomsday leaves us', say: "Quick recap. Doom won. The Avengers' Earth and the Fantastic Four's Earth are gone. From the pieces, he built a new planet, Battleworld, and he rules it as God Emperor.", shots: [br('doomThrone'), br('nyc', 'Avengers'), br('team', 'Fantastic'), br('wasteland', 'pieces'), br('doomSentinels', 'planet'), im('still-doom-army', 'rules')]},
    {say: "Thor is dead. Loki is dead. Ant-Man is dead. The Fantastic Four now serve Doom. And below him is a collection of captured heroes, with Doctor Strange, Hulk, Deadpool and Wolverine in it.", shots: [br('thorFaceT'), im('still-final', 'Loki'), im('art-quantumania-keyart', 'Ant-Man'), br('sueDoom', 'Fantastic'), br('doomHall', 'below'), br('incursionCity', 'heroes'), im('poster-deadpool-wolverine', 'Deadpool')]},
    {say: "Steve Rogers has new memories and a new job: fighting in an arena. Then a pod falls from the sky with Stark Solutions on it, and out comes another Tony Stark. It sounds like chaos. But if you've read the comics, you've seen most of it before.", shots: [br('peggySteve'), im('comic-planet-hulk-1', 'arena'), br('incursionWaste', 'pod'), im('poster-endgame', 'another'), {mascot: {pose: 'shrug', expression: 'shock', bubble: 'Again?!'}, at: 'chaos'}, im('comic-sw-1', 'read')]},

    {chapter: 'The 1984 comic', say: "There are two Secret Wars. The first is from nineteen eighty four. A cosmic being called the Beyonder picks up Marvel's heroes and villains, drops them on a patchwork planet, and tells them to fight. The winner gets anything they want.", shots: [im('comic-msh-1'), im('comic-msh-4', 'cosmic'), im('comic-msh-8', 'patchwork'), br('capMjolnirFight', 'fight')]},
    {say: "That's the whole plot. It's a kid emptying a toy box on the floor. Mattel even had notes: Doctor Doom looked too medieval, so he got high-tech armour.", shots: [im('comic-msh-4'), {mascot: {pose: 'present', expression: 'happy', bubble: 'Toy box!'}, at: 'kid'}, im('comic-msh-10', 'Doctor')]},
    {say: "Here's the funny part. The toys didn't last. Poor sales cut the second wave in America. But the comic, the thing that was only there to sell the toys, became a best-seller.", shots: [im('comic-msh-1'), br('nyc', 'Poor'), im('comic-msh-8', 'comic')]},
    {say: "But two things lasted. Spider-Man came home with a black suit, which later became Venom. And while everyone else was fighting, Doom looked at the Beyonder and thought: I'll take that. He stole the power of a god. And then he couldn't control it.", shots: [im('comic-msh-8'), im('comic-asm-252', 'home'), im('comic-msh-10', 'Doom'), br('doomSentinels', 'stole')]},
    {say: "Remember that. Doom always gets the power. Keeping it is the problem.", shots: [br('doomThrone'), im('comic-msh-10', 'Keeping')]},

    {chapter: 'The 2015 comic', say: "The second Secret Wars is from twenty fifteen, by writer Jonathan Hickman and artist Esad Ribic. This is the one to know. Joe Russo told CBR they pulled a little from both, but heavy influences from Hickman's.", shots: [im('comic-sw-1'), im('comic-sw-3', 'artist'), {evidence: {kind: 'quote', text: "We pulled a little from both, but heavy influences from Hickman's.", who: 'Joe Russo', role: 'Director', source: 'CBR, 14 December 2026'}, at: 'Joe', over: 'doomSentinels'}]},
    {say: "Here, universes are crashing into each other and dying. Marvel calls it an incursion: two Earths meet, and at least one of them is finished. Doom steals the power of the beings behind it, saves what's left, and glues it together. He calls it Battleworld, and he makes himself God.", shots: [im('comic-sw-1'), br('incursionCity', 'incursion'), br('universeFall2', 'least'), im('comic-sw-4', 'steals'), br('incursionWaste', 'glues'), im('comic-sw-4', 'makes')]},
    {clip: 'incursion'},
    {say: "Every dead world becomes a kingdom with its own ruler. His police force is an army of Thors. Doctor Strange is his sheriff. And he takes Reed Richards' family. Sue stands at his side, and Reed's children call him father.", shots: [im('comic-sw-2'), im('comic-thors-1', 'police'), im('comic-sw-4', 'Strange'), im('keyart-f4', 'Reed')]},
    {say: "And it gets weirder. There's a giant wall across the planet, to keep out the zombies and the Ultron robots. The wall is Ben Grimm. The sun in the sky is the Human Torch. Doom turned his enemies into the furniture.", shots: [im('comic-sw-2'), im('comic-sw-4', 'zombies'), br('f4Thing', 'Ben'), br('team', 'sun'), {mascot: {pose: 'facepalm', expression: 'shock', bubble: 'The furniture!'}, at: 'turned'}]},
    {say: "But a few heroes survived in a life raft, and they remember the old world. One of them is Reed. Sound familiar? Doomsday ends with a pod crashing on Battleworld, too.", shots: [im('comic-sw-1'), im('comic-sw-3', 'remember'), br('reedWorry', 'Reed'), br('incursionWaste', 'pod')]},
    {say: "So it ends with two old college rivals, face to face. Reed tells Doom he could have done anything with that power, and he used it to steal a family. And Doom admits it: Reed would have done it better. That's how Reed wins. He makes Doom say it out loud.", shots: [im('comic-sw-9'), br('reedTalk', 'Reed'), im('keyart-f4', 'steal'), br('doomMask', 'admits'), im('comic-sw-9', 'wins')]},
    {say: "Reed gets the power and rebuilds the multiverse. And Doom takes off his mask, and his face is healed.", shots: [im('comic-sw-3'), im('still-branches', 'rebuilds'), br('doomMask', 'mask')]},

    {chapter: 'What we know about the film', say: "Now the movie. It's dated for the seventeenth of December, twenty twenty seven, with the Russo brothers directing again. A Marvel executive told a fan event in London that main filming starts on the sixth of January.", shots: [br('doomSentinels'), {card: 'numbers', items: [{value: '17 Dec 2027', label: 'Avengers: Secret Wars, release date'}], at: 'seventeenth'}, br('heroes', 'Russo'), {card: 'numbers', items: [{value: '6 Jan 2027', label: "Main filming starts (Louis D'Esposito)"}], at: 'main'}]},
    {say: "That gives them about eleven months for a film this size. We said Doomsday felt rushed. So, yes, I'm a little nervous.", shots: [br('chess'), br('doomArmy', 'film'), {mascot: {pose: 'think', expression: 'skeptic', bubble: 'Eleven months?'}, at: 'rushed'}]},
    {say: "There's no full cast list yet, but the actors keep talking. Back in June, Chris Evans said he was starting work on the next one in a couple of months. Anthony Mackie says he still has Secret Wars to finish, and Letitia Wright called it the next thing she has to film. So expect Steve, Sam and Shuri again.", shots: [br('heroes'), br('capMjolnirFight', 'Evans'), br('sam', 'Mackie'), br('wakandaSea', 'Letitia'), br('heroes', 'next'), br('peggySteve', 'Steve')]},
    {say: "And when Marvel's boss, Kevin Feige, was asked about a reboot, he called it a scary word. His version was: Reset, singular timeline. Keep that one in mind. Here are my theories, from the safest to the wildest.", shots: [br('tower'), br('mansion', 'Kevin'), {evidence: {kind: 'quote', text: "Reboot can mean a lot of things to a lot of people. Reset, singular timeline — we're thinking along those lines.", who: 'Kevin Feige', role: 'President, Marvel Studios', source: 'Variety, July 2025'}, at: 'scary', over: 'nyc'}, {mascot: {pose: 'present', expression: 'happy', bubble: 'Theory time!'}, at: 'Here'}]},

    {chapter: 'Seven theories', say: "One. Battleworld gets kingdoms, like the comic. We've already seen a piece of it. In the extra scene, Red Hulks ride red dinosaurs, and the comic has a land full of Hulks. This one feels safe.", shots: [theory('1', 'Battleworld gets kingdoms'), im('comic-sw-2', 'like'), br('rossRed2', 'extra'), br('redClose', 'dinosaurs'), im('comic-planet-hulk-1', 'land')]},
    {say: "Two. A soft reset. When Battleworld breaks, we don't get the old multiverse back. We get one Earth, where the Avengers, the Fantastic Four and the X-Men have always lived together. Feige has basically said it. And Variety reports that the X-Men will be recast after this film.", shots: [theory('2', 'A soft reset: one Earth'), br('unravel', 'multiverse'), br('nyc', 'one'), im('keyart-f4', 'Fantastic'), br('heroes', 'lived'), br('mansion', 'Variety'), br('xavierSmile', 'recast')]},
    {say: "Three. Reed beats Doom, and Doom lives, with a healed face. There's one problem. In the film, Doom's war is with Steve, not with Reed. So the Russos have to make this fight personal. But Reed vouched for Doom in Doomsday, and now he works for him. He has every reason to want this one.", shots: [theory('3', 'Reed beats Doom, and Doom lives'), im('comic-sw-9', 'healed'), br('peggySteve', 'Steve'), br('doomHall', 'Russos'), br('sueDoom', 'vouched'), br('reed', 'works'), im('comic-sw-9', 'reason')]},
    {say: "Four. The dead come back. When the comic rebuilds the world, Miles Morales gets his dead mother back, because he once gave a hungry man a hamburger. I'm not joking. So Thor, Loki and Scott Lang have a chance.", shots: [theory('4', 'The dead come back'), im('comic-sw-3', 'rebuilds'), {mascot: {pose: 'shrug', expression: 'shock', bubble: 'A hamburger?!'}, at: 'hamburger'}, br('thorSpl', 'Thor'), im('art-quantumania-keyart', 'Scott')]},
    {say: "The argument against it is Endgame. Tony and Natasha died there, and those two stayed dead. That's why it hurt. If everyone comes back, does any death in Doomsday still count?", shots: [br('tonyStonesSnap'), br('natashaLakeMourning', 'Natasha'), br('funeralLake', 'those'), br('thorSteve', 'everyone'), br('cyclopsFire', 'death')]},
    {clip: 'returnHome'},
    {say: "Five. Thor returns as Rune King Thor, one of the strongest versions in the comics. Doom has Thor's axe. And after the film came out, Marvel wiped several characters' Instagram pages and marked them Battleworld. Thor's page said something else: Valhalla.", shots: [theory('5', 'Rune King Thor'), im('comic-thor-85', 'Rune'), br('thorWorthy', 'axe'), im('poster-love-and-thunder', 'film'), br('thorLoveBeach', 'Instagram'), {card: 'numbers', items: [{value: '"Valhalla"', label: "On Thor's Instagram page (Gizmodo)"}], at: 'something'}]},
    {say: "Six. Who rebuilds everything? In the comic, Reed's son Franklin helps. But the films have barely shown us what Franklin can do. So my bet is Doctor Strange and Loki. Strange is in Doom's collection, and Loki held the whole multiverse together at the end of his show. Yes, Loki is dead. He's been dead before.", shots: [theory('6', 'Strange and Loki rebuild it all'), im('comic-sw-3', 'comic'), br('reedBaby', 'films'), im('comic-sw-4', 'Strange'), br('loomWalk', 'held'), im('still-final', 'end'), {mascot: {pose: 'shrug', expression: 'wink', bubble: 'He gets better.'}, at: 'Yes'}]},
    {say: "Seven. Steve Rogers fights his way out as Nomad. That's the name he took in the comics when he gave up being Captain America. Now he's in an arena, and he can't even lift Thor's hammer. That sounds like a man who has to earn it back.", shots: [theory('7', 'Steve Rogers becomes Nomad'), im('comic-cap-180', 'Nomad'), br('peggySteve', 'gave'), im('comic-planet-hulk-1', 'arena'), br('thorSteve', 'lift')]},
    {say: "And the long shot. A lot of fans think the new Tony Stark remembers everything and leads the fight. I give that a slim chance. This Tony comes from a different universe. He isn't the man who snapped his fingers in Endgame. He may not know anyone here.", shots: [theory('?', 'The new Tony leads the fight'), im('poster-endgame', 'Tony'), {mascot: {pose: 'think', expression: 'skeptic', bubble: 'Slim chance.'}, at: 'slim'}, br('nyc', 'different'), br('tonyStonesSnap', 'snapped'), br('incursionWaste', 'know')]},

    {chapter: 'My take', say: "So here's Secret Wars in one line. It's a story about a man who gets to be God, and still can't be Reed Richards. If Marvel sticks to that, this could be great. If it's just a machine for bringing people back, we'll be here next December, complaining.", shots: [br('doomThrone'), im('comic-sw-4', 'God'), im('comic-sw-9', 'Reed'), im('still-doom-army', 'great'), {mascot: {pose: 'facepalm', expression: 'skeptic', bubble: 'See you in December.'}, at: 'here'}]},
    {say: "Which theory is yours, fellow idiots? Tell us in the comments. And if you want to know who Doom was before the movie changed him, watch our Doom video next.", shots: [im('comic-sw-2'), {mascot: {pose: 'wave', expression: 'happy', bubble: 'Your theory?'}, at: 'Tell'}, br('doomMask', 'before'), {card: 'next', at: 'watch'}]},
    {hold: 22, shots: [{card: 'endscreen'}]},
  ],
};

// Doctor Doom: comics vs MCU. Standalone English long-form after the Doomsday review (script approved 22 Dec 2026).
// Facts: projects/series/doom-comics-vs-mcu/research/{facts,books-of-doom}.md. Owner take: nearly neutral, leaning to the
// comic, because Books of Doom explains him and the film never explains the face.
// Picture: comic covers, and the same official trailer cuts as avengers-doomsday-review.
import type {Episode, Shot} from '../types';
import {episode as review} from './avengers-doomsday-review';
import {episode as firstSteps} from './fantastic-four-first-steps';
import {episode as endgame} from './avengers-endgame';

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

const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/Doctor_Doom', note: 'Creators, FF #5 and Annual #2 origin, Kirby\'s tiny scar, Byrne\'s mask, Valeria, Unthinkable.'},
  {url: 'https://comicsarcheology.com/?p=1891', note: 'Fantastic Four Annual #2: scholarship, Reed\'s warning, the explosion, Werner in the snow.'},
  {url: 'https://comicsarcheology.com/index.php/2021/04/24/books-of-doom-1/', note: 'Books of Doom #1: Cynthia\'s deal, the soldiers and the children, Werner\'s death.'},
  {url: 'https://comicsarcheology.com/index.php/2021/05/06/books-of-doom-3/', note: 'Books of Doom #3: Prague, Valeria, the nightmares stop, he leaves for the monks.'},
  {url: 'https://comicsarcheology.com/index.php/2021/05/29/books-of-doom-5/', note: 'Books of Doom #5: war for Latveria; Valeria is escorted out.'},
  {url: 'https://comicsarcheology.com/index.php/2021/06/02/books-of-doom-6/', note: 'Books of Doom #6: the narrator is a Doombot; the yearly fight with Mephisto.'},
  {url: 'https://www.chronologyproject.com/phpbb2/viewtopic.php?t=9186', note: 'Second recap of all six issues.'},
  {url: 'https://www.cbr.com/brubaker-on-deflowering-doom-the-winter-soldier-the-x-mens-deadly-secret/', note: 'Ed Brubaker, 7 Oct 2005: "I\'m just not showing his face. We don\'t see it."'},
  {url: 'https://slashfilm.com/1640815/doctor-doom-unmasked-victor-von-doom-scarred-face-marvel-comics-explained', note: 'Kirby\'s tiny scar; Byrne\'s FF #278 hot mask; Unthinkable: Valeria\'s soul is the price.'},
  {url: 'https://comicsarcheology.com/?p=41303', note: 'Unthinkable: the demons are the Haazareth Three.'},
  {url: 'https://www.slashfilm.com/2350802/doctor-doom-backstory-avengers-doomsday-explained/', note: 'Film: wife Valeria; the accident; Steve and Peggy caused the malfunction.'},
  {url: 'https://screenrant.com/avengers-doomsday-marvel-easter-eggs-mcu-references-cameos-comic-ties/', note: 'Film: the witches are the Haazareth Three.'},
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Doomsday', note: 'Film plot: Doom sacrifices James Rogers; Thor hesitates at Doom\'s face and dies.'},
  {url: 'https://time.com/article/2026/12/18/avengers-doomsday-waste-doom/', note: 'The shared face "is never explained"; "It\'s a waste of the character".'},
  {url: 'https://www.yahoo.com/entertainment/articles/kevin-feige-says-doctor-doom-224703983.html', note: 'Kevin Feige (Empire): "The answer is no. He\'s Victor Von Doom."'},
  {url: 'https://fictionhorizon.com/joe-russo-reveals-a-heartbreaking-doctor-doom-detail-that-reframes-the-villain-in-avengers-doomsday/', note: 'Joe Russo (Empire): "He\'s a father who\'s a victim of trauma."'},
  {url: 'https://comicbook.com/movies/review/avengers-doomsday-reheats-the-leftovers-for-an-overstuffed-meal-of-a-movie-review/', note: 'Spencer Perry: "the most comic-book-accurate one to be found in movie history", not a high bar.'},
  {url: 'https://www.slashfilm.com/2324827/doctor-doom-doctor-strange-team-up-best-marvel-comics/', note: 'Triumph and Torment (1989): Doom and Strange go to Hell; Cynthia rejects Doom and is freed.'},
  {url: 'https://comicsarcheology.com/index.php/2021/05/15/books-of-doom-4/', note: 'Books of Doom #4: the broadcast, "Doctor" Richards, the title Doctor Doom, the monks.'},
  {url: 'https://en.wikipedia.org/wiki/Infamous_Iron_Man', note: 'Infamous Iron Man (2016): Doom as Iron Man.'},
  {url: 'https://en.wikipedia.org/wiki/Fantastic_Four_(2005_film)', note: '2005 Doom: a businessman whose body turns to metal.'},
  {url: 'https://en.wikipedia.org/wiki/Fantastic_Four_(2015_film)', note: '2015 Doom: a programmer fused to his suit.'},
];

export const episode: Episode = {
  slug: 'doom-comics-vs-mcu',
  film: 'Doctor Doom: Comics vs MCU',
  year: 2026,
  title: "The Doctor Doom Marvel Didn't Show You (Comics vs MCU)",
  source: review.source,
  next: 'Avengers: Secret Wars, explained',
  screen: 'full',
  sources: SOURCES,
  standalone: {...review.standalone!, kicker: 'Comics vs MCU (spoilers)', line: 'Next from us: Avengers: Secret Wars, explained.', lineHi: 'अगला video: Avengers: Secret Wars, explained.'},
  captionText: {},
  youtube: {
    description: "In Avengers: Doomsday, Doctor Doom breaks universes because he lost Valeria. In the comics, he trades her soul for power. We compare the two Dooms: the childhood, the accident, the face, Valeria, and what Books of Doom explains that the film doesn't. Full Doomsday spoilers.",
    hashtags: ['DoctorDoom', 'AvengersDoomsday', 'MarvelComics'],
    tags: ['doctor doom', 'doctor doom origin', 'doctor doom comics vs mcu', 'avengers doomsday', 'books of doom', 'victor von doom', 'doctor doom face', 'why does doom look like tony stark', 'valeria doom', 'robert downey jr doom', 'fantastic four', 'marvel comics', 'mcu', 'movie idiots'],
    hi: {
      title: "The Doctor Doom Marvel Didn't Show You (Comics vs MCU)",
      description: 'Avengers: Doomsday में Doctor Doom, Valeria को खोने के बाद universes तोड़ता है. Comics में वही Doom power के लिए उसकी soul का सौदा करता है. दोनों Doom की तुलना: बचपन, accident, चेहरा, Valeria, और Books of Doom क्या समझाती है जो film नहीं समझाती. Doomsday के पूरे spoilers.',
    },
  },
  musicCredit: review.musicCredit,
  footageCredit: 'Trailer clips for commentary: Avengers: Doomsday Official Trailer, Final Trailer, Special Look, "Thor Will Return" and "The X-Men Will Return" (Marvel Entertainment on YouTube), Marvel Studios. Stills, posters and comic covers for commentary: Avengers: Doomsday (2026), Avengers: Endgame (2019), The Fantastic Four: First Steps (2025), Fantastic Four (2005), Marvel Comics. Film clips for commentary: The Fantastic Four: First Steps (2025), Avengers: Endgame (2019).',
  clips: {...review.clips, ...trimmed, ...pick(firstSteps, 'doomRoom', 'sueDoom', 'reedLab', 'reedWorry', 'reedTalk', 'labOrigin', 'baxter', 'team', 'reedConsole'), ...pick(endgame, 'tonyStonesSnap', 'stevePeggyDance')},
  beats: [
    {clip: 'taken'},
    {chapter: 'Cold open', say: "In Avengers: Doomsday, Doctor Doom tears universes apart because he lost his wife. Her name is Valeria. In the comics, Doom also loves a woman called Valeria. He trades her soul to demons, for power.", shots: [br('doomThrone'), br('stevePeggyDance', 'lost'), im('comic-bod-3', 'comics'), im('comic-ff-unthinkable', 'trades')]},
    {say: "Same name. Opposite man. So which Doom is better? Full spoilers ahead.", shots: [im('comic-ff-247'), br('doomHall', 'man'), {mascot: {pose: 'point', expression: 'wink', bubble: 'Spoilers!'}, at: 'Full'}]},
    {say: 'This is Doctor Doom: comics versus MCU.', shots: [{card: 'title'}]},

    {chapter: 'The childhood', say: "In our review, we gave you Doom's origin in thirty seconds. That wasn't fair to him. The best full version is Books of Doom, a six issue series from two thousand five, written by Ed Brubaker.", shots: [im('comic-ff-5'), im('comic-ff-annual-2', 'fair'), im('comic-bod-1', 'Books'), im('comic-bod-2', 'series')]},
    {say: "Victor is born into a Romani clan in Latveria, a small country with a cruel ruler. His mother, Cynthia, is a witch. She makes a deal with a demon to fight the ruler's soldiers. The spell kills the soldiers. It also kills the children of her own village. She dies for it, and her soul goes to hell.", shots: [im('comic-bod-5'), br('mansion', 'cruel'), br('doomMask', 'mother'), br('doomSentinels', 'fight'), br('wasteland', 'also'), im('comic-bod-3', 'dies')]},
    {say: "His father is a healer. The ruler's wife is dying, he can't save her, and he has to run into the mountains with his son. It's freezing. He wraps Victor in his own coat, and he dies in the snow.", shots: [br('chess'), im('comic-bod-2', 'dying'), im('comic-bod-4', 'mountains'), im('comic-ff-annual-2', 'wraps')]},
    {say: "So this boy grows up with one goal: get his mother out of hell. And he never drops it. By the end of the book he has a deal with the devil himself, Mephisto. Once a year, on midsummer's eve, they fight for her soul. Every year, Doom loses. And the next year, he goes back.", shots: [im('comic-bod-2'), br('wasteland', 'hell'), im('comic-bod-6', 'end'), im('comic-ff-unthinkable', 'devil'), {card: 'numbers', items: [{value: '1 night a year', label: "Doom vs Mephisto, for his mother's soul"}], at: 'Once'}, br('doomMask', 'loses')]},
    {say: "The best version of that story is a book from nineteen eighty nine, Triumph and Torment. Doom goes down into hell himself, and he takes Doctor Strange with him. He does free her soul. But he does it in a way that makes his own mother turn her back on him. He wins, and he goes home alone.", shots: [im('comic-ff-unthinkable'), br('doomArmy', 'Triumph'), br('wasteland', 'hell'), br('doomHall', 'Strange'), br('mural', 'free'), br('doomMask', 'way'), im('comic-bod-3', 'mother'), br('doomThrone', 'wins')]},
    {say: "And the film? Its story starts when Victor is already a grown man, a scientist with a wife, a son, and a friend called Reed Richards.", shots: [br('doomHall'), im('still-doom-throne', 'already'), br('mural', 'wife'), br('reedLab', 'friend')]},

    {clip: 'victor'},
    {chapter: 'The accident', say: "Now the big one. In the comics, Victor goes to college in America, on a scholarship. He builds a machine to reach his mother. Reed sees the calculations, finds a mistake, and warns him. Victor tells him to mind his own business. The machine explodes.", shots: [im('comic-ff-annual-2'), im('comic-bod-2', 'college'), br('labOrigin', 'machine'), br('reedConsole', 'Reed'), br('reedWorry', 'mistake'), {mascot: {pose: 'facepalm', expression: 'skeptic', bubble: 'He told you!'}, at: 'mind'}, br('cyclopsFire', 'The')]},
    {say: "It's his fault. A hundred percent. And he spends the next sixty years blaming Reed. That's the joke, and that's the tragedy. Doom would rather fight the Fantastic Four forever than say, I got the maths wrong.", shots: [im('comic-ff-5'), im('comic-ff-247', 'sixty'), {card: 'numbers', items: [{value: '60+ years', label: 'Doom blaming Reed'}], at: 'joke'}, im('comic-ff-278', 'fight')]},
    {say: "In Books of Doom, he doesn't even blame Reed straight away. That comes years later. He sees him on a broadcast, being called Doctor Richards, and that's when he decides it was all Reed's fault. And that's when Victor starts calling himself Doctor Doom. He was expelled from college. He just gave himself the title.", shots: [im('comic-bod-4'), br('reedWorry', 'comes'), br('reedTalk', 'broadcast'), br('sueDoom', 'decides'), br('doomMask', 'starts'), {mascot: {pose: 'present', expression: 'wink', bubble: 'Doctor... of what?'}, at: 'expelled'}]},
    {say: "In the film, there's an experiment too. But Steve Rogers and Peggy Carter cross into his universe, and that makes the device fail. His wife and his son are in the room.", shots: [br('doomHall'), br('peggySteve', 'Steve'), br('cyclopsFire', 'device'), br('doomThrone', 'wife')]},
    {say: "So this Doom has a point. Someone really did take his family. Joe Russo described him as a father who's a victim of trauma.", shots: [br('doomThrone'), {evidence: {kind: 'quote', text: "He's a father who's a victim of trauma. He has lost a child.", who: 'Joe Russo', role: 'Director', source: 'Empire, via Fiction Horizon'}, at: 'Joe', over: 'mural'}]},
    {say: "That makes him easier to feel sorry for. But it also takes away the most Doom thing about Doom: being wrong, and refusing to admit it.", shots: [br('doomMask'), br('doomThrone', 'takes'), {mascot: {pose: 'shrug', expression: 'skeptic', bubble: 'Never my fault!'}, at: 'refusing'}]},
    {say: "Then the film does something really dark with it. To finish his spell, Doom sacrifices James, the son of Steve and Peggy. A father who lost his boy takes another father's boy. That's the best idea in this version, and it isn't from the comics' origin at all.", shots: [br('doomRoom'), br('peggySteve', 'James'), im('still-doom-throne', 'lost'), br('doomSentinels', 'best')]},

    {chapter: 'The face', say: "Every version of Doom hides his face. The question is, what's he hiding?", shots: [br('doomMask'), im('comic-ff-278', 'question')]},
    {say: "Jack Kirby, the artist who created him with Stan Lee, had a brilliant answer. Almost nothing. A tiny scar. Doom is so vain that one small mark on a perfect face is enough to put him in a metal mask for life.", shots: [im('comic-ff-5'), im('comic-ff-annual-2', 'brilliant'), {card: 'numbers', items: [{value: '1 tiny scar', label: "Jack Kirby's idea of Doom's face"}], at: 'tiny'}, br('doomMask', 'perfect')]},
    {say: "In the eighties, John Byrne went further. The explosion leaves a limited scar. Then Doom is so impatient that he has the mask put on while the metal is still hot. And that's what destroys his face. He did that to himself, too.", shots: [im('comic-ff-278'), br('cyclopsFire', 'explosion'), br('doomArmy', 'Then'), im('comic-bod-4', 'mask'), {mascot: {pose: 'facepalm', expression: 'shock', bubble: 'Ouch.'}, at: 'destroys'}]},
    {say: "And Books of Doom? It refuses to show you. Brubaker told CBR, before it came out: I'm just not showing his face. The book even has a reporter who asks to see it. We'll come back to him, because it doesn't go the way you'd expect.", shots: [im('comic-bod-1'), {evidence: {kind: 'quote', text: "I'm just not showing his face. We don't see it.", who: 'Ed Brubaker', role: 'Writer, Books of Doom', source: 'CBR, October 2005'}, at: 'Brubaker', over: 'doomMask'}, im('comic-bod-6', 'reporter'), im('comic-bod-3', 'come')]},
    {say: "You see the pattern. In the comics, everything that's wrong with Doom, Doom did.", shots: [im('comic-ff-247'), br('doomMask', 'everything')]},
    {say: "In the film, Thor pulls off the mask and sees Tony Stark. It's a great shock. Thor freezes, and it kills him. But why does Victor von Doom have Tony's face? The film never says. Kevin Feige says he isn't a variant of anyone. He's Victor Von Doom. Okay. So why the face?", shots: [br('thorSteve'), im('poster-endgame', 'Tony'), br('thorScream', 'freezes'), im('poster-theatrical', 'Victor'), {evidence: {kind: 'quote', text: "The answer is no. He's Victor Von Doom.", who: 'Kevin Feige', role: 'On whether Doom is a variant', source: 'Empire, via Yahoo'}, at: 'Kevin', over: 'doomHall'}, {mascot: {pose: 'shrug', expression: 'skeptic', bubble: 'So... why?'}, at: 'Okay'}]},
    {say: "And here's a strange one. In the comics, Doom has been Iron Man. In twenty sixteen, after Tony Stark falls, Doom puts on the armour himself and tries to be a hero. The book is called Infamous Iron Man. So these two do have a history. But he never needed Tony's face for it.", shots: [im('comic-iim-1'), br('tonyStonesSnap', 'Tony'), im('comic-iim-1', 'armour'), br('doomThrone', 'called'), br('doomSentinels', 'history')]},
    {say: "Maybe Secret Wars will explain it. But right now, the biggest reveal in the movie is a question with no answer.", shots: [im('comic-sw-4'), im('still-doom-army', 'biggest')]},

    {chapter: 'Valeria', say: "Back to her. In Books of Doom, Valeria is his childhood friend. Years after the accident, she finds him in Prague, his face in bandages, having nightmares about hell. They fall in love again, and the nightmares stop.", shots: [br('mural'), im('comic-bod-1', 'Books'), im('comic-bod-3', 'Prague'), br('doomThrone', 'nightmares')]},
    {say: "He could have stayed. Instead he leaves her, to find the monks in Tibet who will make his armour. Later he goes to war for Latveria. She tries to talk him out of it, and he has her escorted out of the country.", shots: [im('comic-bod-3'), im('comic-bod-4', 'monks'), im('comic-bod-5', 'war'), br('doomArmy', 'talk')]},
    {say: "Then, in a two thousand three Fantastic Four story called Unthinkable, he finds her one last time. Three demons called the Haazareth offer him magic. The price is someone he loves. He pays it.", shots: [im('comic-ff-unthinkable'), im('comic-ff-unthinkable-2', 'last'), br('wasteland', 'demons'), im('comic-ff-unthinkable', 'price')]},
    {say: "Now look at the film. The wife is called Valeria. And the three witches who work for Doom? They're called the Haazareth. That's no accident. The film took the names, and turned a man who gives up love for power into a man who wants power because he lost love.", shots: [br('doomThrone'), br('doomSentinels', 'witches'), {evidence: {kind: 'claim', title: 'Same names, opposite Doom.', diagram: {type: 'table', columns: ['Comics', 'Film'], rows: [{label: 'Valeria', cells: ['His first love', 'His wife'], at: 'accident'}, {label: 'Haazareth', cells: ['Demons he pays', 'Witches he leads'], at: 'names'}, {label: 'Doom', cells: ['Gives up love for power', 'Wants power for lost love'], at: 'power'}]}}, at: "That's", over: 'doomHall'}]},
    {say: "It's a clever swap. But I miss the man who had love right in front of him, twice, and chose the armour.", shots: [br('doomThrone'), im('comic-bod-1', 'miss')]},

    {clip: 'doom'},
    {chapter: 'What the film gets right', say: "To be fair, this is still the closest we've had. In two thousand five, he was a businessman whose body turned to metal. In twenty fifteen, he was a programmer stuck to his own suit. This one has the science, the magic, the hood, the country and the ego.", shots: [im('poster-theatrical'), im('poster-2005', 'five'), {card: 'numbers', items: [{value: '2005', label: 'A businessman turns to metal'}, {value: '2015', label: 'A programmer fused to his suit'}], at: 'fifteen'}, br('doomSentinels', 'science')]},
    {say: "ComicBook dot com called him the most comic-accurate Doom in movie history, and then admitted that isn't a high bar. And critics are split. GamesRadar loved the performance. TIME called the film a waste of the character. I think both can be true.", shots: [{evidence: {kind: 'quote', text: 'the most comic-book-accurate one to be found in movie history', who: 'Spencer Perry', role: 'ComicBook.com', source: 'December 2026'}, over: 'doomSentinels'}, im('still-doom-army', 'then'), br('doomMask', 'critics'), {evidence: {kind: 'quote', text: "It's a waste of the character", who: 'James Grebey', role: 'TIME', source: '18 December 2026'}, at: 'TIME', over: 'doomThrone'}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'Both!'}, at: 'both'}]},

    {chapter: 'My take', say: "So, comics or film? I'm nearly neutral. Downey is great, and a grieving father works for a two and a half hour movie. But I lean towards the comic. Books of Doom explains exactly how a boy becomes this man. The film never even explains his face.", shots: [{mascot: {pose: 'think', expression: 'neutral', bubble: 'Comics or film?'}}, br('doomSentinels', 'Downey'), im('comic-ff-247', 'lean'), im('comic-bod-1', 'Books'), im('poster-theatrical', 'film')]},
    {say: "And Books of Doom has the best twist of all. Remember the reporter? For six issues, Doom tells him his life story. In the last one, the mask comes off, and it isn't Doom. It's one of his robots. So even his own biography might be a lie. That's the most Doctor Doom thing I've ever heard.", shots: [im('comic-bod-2'), im('comic-bod-5', 'six'), im('comic-bod-6', 'mask'), {mascot: {pose: 'facepalm', expression: 'shock', bubble: 'A robot?!'}, at: 'robots'}, br('sueDoom', 'biography')]},
    {say: "Comic Doom or movie Doom, fellow idiots? Tell us in the comments. And Doom's story isn't over. He's a god now, and the comics already show how he loses. That's our next video: Secret Wars, explained.", shots: [im('comic-ff-247'), {mascot: {pose: 'wave', expression: 'happy', bubble: 'Comic or movie?'}, at: 'Tell'}, im('comic-sw-4', 'god'), im('comic-sw-9', 'loses'), {card: 'next', at: 'next'}]},
    {hold: 22, shots: [{card: 'endscreen'}]},
  ],
};

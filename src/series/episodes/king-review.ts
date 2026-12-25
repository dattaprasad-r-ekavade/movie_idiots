// King (2026) review, NO SPOILERS. Standalone English long-form, 1920x1080.
// Owner's take (25 Dec 2026, scratchpad.md and chat): 6/10. Decent, but the aftertaste of the Pathaan/Jawan formula; Léon/Bichhoo
// vibes in the first half; Suhana needs a dialect coach, her action is decent; too much comedy; the shirtless gag is out of place;
// trailers spoiled a good reveal (never name it); Anirudh left and the album is bland except one song; remixed older SRK songs feel
// recycled; Kareena's number is out of place, Deepika's is okay but rushed; weak CGI; "Last Jedi" third act that feels like a fourth.
// Script approved 25 Dec 2026. Research: projects/series/king-review/research/facts.md. Never show or name the reveal.
// Picture: short muted clips from official trailers and event interviews; the re-upload sources (Bichhoo, Dubai event, Instagram event) are mirrored; comparisons are our own observation.
import type {Clip, Episode} from '../types';

const T = 'D:/Movies/King/Trailers/';
const C = 'D:/Movies/King/Compare/';
const I = 'D:/Movies/King/Interviews/';
const SRC: Record<string, string> = {
  k: T + 'ICA0FzFn1eE.mp4', // King, official trailer
  t: T + 'Uu2QK9Z9X5E.mp4', // King, title reveal
  p: T + 'vqu4z34wENw.mp4', // Pathaan, official trailer
  j: T + 'COv52Qyctws.mp4', // Jawan, official trailer
  l: C + 'aNQqoExfQsg.mp4', // Léon: The Professional, trailer (Sony Pictures Entertainment)
  b: C + 'vN2BU7iN7g4.mkv', // Bichhoo (2000), trailer
  s: C + 'Q0CbN8sfihY.mp4', // Star Wars: The Last Jedi, official trailer
  // the same trailer shots at reduced speed, so they last as long as their lines
  ps: C + 'slow-p.mp4', ks: C + 'slow-k.mp4', js: C + 'slow-j2.mp4',
  a: I + 'zjXnKWMLNNI.mp4', // Siddharth Anand, Pinkvilla
  d: I + 'iTFdNLS9V9g.mp4', // King event in Dubai
  h: I + '4OERPqonkkk.mp4', // Shah Rukh Khan, House of Instagram
};
const tc = (s: number) => new Date(Math.round(s * 1000)).toISOString().slice(11, 23);
/** Muted b-roll. Times are seconds in the source; a clip may hold several quick trailer shots. */
const cut = (src: string, from: number, to: number, crop?: string): Clip => ({from: tc(from), to: tc(to), source: SRC[src], broll: true, ...(crop ? {crop} : {})});
/** Mirrored: the clips that come from re-upload channels (owner's request, 25 Dec 2026). */
const flip = (c: Clip): Clip => ({...c, flip: true});
/** Cuts the stage lettering off the top, which would read backwards when mirrored. */
const STAGE = 'iw*0.86:ih*0.86:iw*0.07:ih*0.14';

const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/King_(2026_film)', note: 'Release 24 Dec 2026; 197 minutes; Siddharth Anand directs, after Sujoy Ghosh was first set to; Sachin-Jigar score; special appearances.'},
  {url: 'https://www.hollywoodreporterindia.com/features/insight/king-shah-rukh-khan-siddharth-anands-action-spectacle-begins-filming-eyes-last-quarter-of-2026-release', note: 'Change of director.'},
  {url: 'https://assamtribune.com/entertainment/king-trailer-faces-criticism-for-copying-familiar-action-scenes-1623954', note: 'IANS, 15 Dec 2026: "regurgitates the same old Siddharth Anand formula of fast-cuts".'},
  {url: 'https://www.outlookindia.com/art-entertainment/king-movie-review-shah-rukh-khan-suhana-and-deepika-padukones-film-is-an-emotional-massy-entertainer', note: '3/5; "The CGI looks like the recycled Jawaan-Pathaan formula."; "the storytelling could have been a little tighter".'},
  {url: 'https://www.theweek.in/review/movies/2026/12/24/king-2026-movie-review.html', note: '0.5/5; "Shah Rukh Khan is charming as always, but his charm can only take a film so far."; "Diet Coke" Marvel movie.'},
  {url: 'https://www.123telugu.com/reviews/shah-rukh-khans-king-hindi-movie-review-and-rating.html', note: '2.25/5; "a regular revenge drama without even an ounce of newness"; the setup.'},
  {url: 'https://www.koimoi.com/bollywood-movies/movie-reviews/king-movie-review-shah-rukh-khan-turns-baap-of-masala-cinema-suhana-khan-proves-she-aint-daddys-little-princess-in-siddharth-anands-solid-entertainer/', note: '4 stars; "A tighter edit could have elevated the film to a much sharper level!"'},
  {url: 'https://nationpress.com/entertainment/king-review-srk-reigns-suhana-surprises', note: '4/5; "a 4/5 spectacle, but the story is Suhana Khan".'},
  {url: 'https://www.bollymoviereviewz.com/2026/12/king-movie-review-shahrukh-khan.html', note: 'Average of 8 critics on 24 Dec 2026: 2.88/5.'},
  {url: 'https://www.outlookindia.com/art-entertainment/anirudh-exits-shah-rukh-khans-king-sachinjigar-take-over-full-album', note: '31 Oct 2026: Anirudh leaves (schedule); his title track stays; Sachin-Jigar take over songs and score; he scored Jawan.'},
  {url: 'https://www.indiatvnews.com/entertainment/news/shah-rukh-khan-recreates-boney-m-s-daddy-cool-with-kareena-kapoor-in-king-all-about-the-original-1976-hit-2026-11-27-1060555', note: 'Daddy Cool (King Version), from the 1976 Boney M. song, with Kareena Kapoor Khan.'},
  {url: 'https://www.gulte.com/movienews/439292/kings-much-awaited-first-single-triggers-vfx-trolls', note: 'First single: complaints about green screen and VFX.'},
  {url: 'https://en.wikipedia.org/wiki/Bichhoo', note: 'Bichhoo (2000), Bobby Deol and Rani Mukerji: a remake of Léon: The Professional, with the heroine aged from 12 to 22.'},
  {url: 'https://deccanchronicle.com/tabloid/hyderabad-chronicle/shah-rukh-khans-king-inspired-by-lon-the-professional-1932656', note: 'Report that King is inspired by Léon: The Professional.'},
];

export const episode: Episode = {
  slug: 'king-review',
  film: 'King',
  year: 2026,
  title: 'King Review: 3 Hours 17 Minutes of Déjà Vu (No Spoilers)',
  source: SRC.k,
  next: 'Avengers: Doomsday, our review',
  screen: 'full',
  sources: SOURCES,
  standalone: {
    kicker: 'Our review (no spoilers)',
    tagline: 'See you at the movies',
    nextLabel: 'Watch next',
    line: 'Also from us: our Avengers: Doomsday review.',
    lineHi: 'यह भी देखें: Avengers: Doomsday का हमारा review.',
    owner: 'Red Chillies Entertainment, Marflix Pictures, Yash Raj Films and the other rights holders',
    notAffiliated: 'Red Chillies Entertainment, Marflix Pictures or Yash Raj Films',
    accent: '#ff4a3d',
    glow: '#7a1410',
  },
  captionText: {},
  youtube: {
    description: "Is King a new Shah Rukh Khan movie, or Pathaan and Jawan one more time? Our review, with no spoilers: the Siddharth Anand formula, the Léon: The Professional and Bichhoo feeling, Suhana Khan's big-screen debut, the music after Anirudh left, the CGI, a third act that feels like a fourth, and our score.",
    hashtags: ['King', 'ShahRukhKhan', 'MovieReview'],
    tags: ['king review', 'king movie review', 'king movie review english', 'shah rukh khan king', 'king 2026', 'suhana khan', 'siddharth anand', 'king no spoilers', 'pathaan', 'jawan', 'leon the professional', 'bichhoo', 'king vs pathaan', 'anirudh king', 'srk king review', 'movie idiots'],
    hi: {
      title: 'King Review: 3 घंटे 17 मिनट का Déjà Vu (No Spoilers)',
      description: 'King नई film है, या Pathaan और Jawan एक बार फिर? हमारा review, बिना spoilers: Siddharth Anand का formula, Léon: The Professional और Bichhoo वाली feeling, Suhana Khan का theatre debut, Anirudh के जाने के बाद का music, CGI, लंबा third act, और हमारा score.',
    },
  },
  musicCredit: '"Golden Hour", original music made for Movie Idiots. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0). Orchestral samples: VSCO 2 Community Edition by Versilian Studios and Simon Dalzell.',
  footageCredit: 'Short clips for commentary: King official trailer and title reveal (Red Chillies Entertainment); Pathaan official trailer (Yash Raj Films); Jawan official trailer (Red Chillies Entertainment); Léon: The Professional trailer (Sony Pictures Entertainment); Bichhoo (2000) trailer; Star Wars: The Last Jedi official trailer (Lucasfilm); interviews and events: Pinkvilla (Siddharth Anand), Snap Bollywood (King in Dubai), House of Instagram (Shah Rukh Khan). Posters and stills belong to their studios. Photos: Anirudh Ravichander by Dani Charles, Silverscreen Media Inc. (CC BY-SA 3.0); Sujoy Ghosh by Bollywood Hungama (CC BY 3.0), via Wikimedia Commons.',
  clips: {
    // King
    kEye: cut('ks', 0, 1.9), kWorld: cut('k', 20.15, 23.8), kClues: cut('k', 23.95, 28.35), kFall: cut('k', 34.3, 37.75), kHands: cut('k', 37.9, 43.2),
    kDance: cut('k', 47.7, 49.95), kBoat: cut('k', 50.05, 55.75), kArms: cut('k', 61.85, 66.55), kRani: cut('k', 63.05, 66.55), kFight: cut('k', 66.7, 69.05),
    kDesk: cut('k', 69.15, 72.75), kStars: cut('k', 74.15, 77.65), kRaniName: cut('k', 77.75, 79.55), kBeach: cut('k', 79.65, 83.7), kSuhana: cut('k', 83.85, 85.4),
    kLab: cut('k', 90.45, 95.7), kVinyl: cut('k', 116.55, 118.85), kFace: cut('k', 120.9, 122.95), kShout: cut('k', 133.05, 135.7), kDeep: cut('k', 136.7, 141.2),
    kSea: cut('k', 138.6, 144.25), kDeep2: cut('k', 145.05, 148.1), kPier: cut('k', 154.95, 157.75), kGun: cut('k', 156.25, 157.75), kTalk: cut('k', 161.25, 165.4),
    kWater: cut('k', 168.55, 170.45), kSnow: cut('k', 170.6, 173.75), kPlane: cut('k', 175.6, 176.95), kTruck: cut('k', 180.25, 184.95), kFire: cut('k', 192.85, 198.35),
    kCargo: cut('k', 198.45, 202.7), kFlames: cut('k', 204.8, 206.95), kRain: cut('k', 213.3, 217.2),
    tCard: cut('t', 39.4, 44.4), tPrison: cut('t', 50.1, 55.1), tPool: cut('t', 55.4, 59.8), tKing: cut('t', 64.6, 68.4),
    // Pathaan and Jawan
    pEye: cut('ps', 0, 2.05), pStreet: cut('p', 5.1, 10.9), pJohn: cut('p', 17.1, 22.6), pTeam: cut('p', 28.15, 32.1), pFight: cut('p', 57.2, 61.7),
    pHouse: cut('p', 78.85, 84.4), pSky: cut('p', 87.25, 91.25), pRoad: cut('p', 97.55, 101.9), pHeli: cut('p', 104.65, 109.3), pSnow: cut('p', 109.45, 114.9),
    pGun: cut('p', 115.05, 119.9), pVault: cut('p', 121.15, 125.9), pBlood: cut('p', 127.45, 133.2), pTitle: cut('p', 138.6, 144.1),
    jEye: cut('j', 32.4, 34.1), jCars: cut('j', 14.3, 18.55), jCops: cut('j', 18.65, 22.05), jCrowd: cut('j', 40.05, 43.75), jDesert: cut('js', 0, 1.75),
    jGirls: cut('j', 54.05, 58.05), jDance: cut('j', 60.55, 64.15), jRain: cut('j', 67.1, 72.9), jMetro: cut('j', 79.25, 83.4), jWar: cut('j', 99.55, 103.1),
    jTrucks: cut('j', 144.75, 148.15), jMusical: cut('j', 141.0, 144.65), jFlames: cut('j', 150.95, 153.2), jJump: cut('j', 153.35, 156.3), jBar: cut('j', 161.7, 163.95),
    // Léon, Bichhoo, The Last Jedi
    lEye: cut('l', 6.7, 12.4), lScope: cut('l', 20.75, 26.7), lGirl: cut('l', 51.25, 57.0), lDoor: cut('l', 58.05, 63.8), lTalk: cut('l', 79.45, 84.3),
    lWalk: cut('l', 88.25, 93.1), lAim: cut('l', 111.55, 116.1), lRoof: cut('l', 84.45, 88.1),
    bBobby: flip(cut('b', 6.95, 11.7)), bPeep: flip(cut('b', 51.0, 55.2)), bHall: flip(cut('b', 64.85, 69.2)), bTalk: flip(cut('b', 75.75, 81.4)), bBoat: flip(cut('b', 82.95, 85.7)), bTree: flip(cut('b', 119.5, 125.3)),
    sRey: cut('s', 22.85, 26.8), sIsland: cut('s', 31.05, 36.9), sTrain: cut('s', 45.05, 50.1), sBattle: cut('s', 93.9, 99.8), sFinn: cut('s', 99.95, 104.1),
    // interviews
    aWide: cut('a', 65.2, 71.0), aAnand: cut('a', 90.0, 95.5),
    dSuhana: flip(cut('d', 72.3, 77.6, '1060:596:430:58')), hSrk: flip(cut('h', 190.0, 195.8, STAGE)), hSrk2: flip(cut('h', 204.5, 209.8, STAGE)),
  },
  beats: [
    {chapter: 'Cold open', say: "Here's a game. I show you three shots of a bloodied eye, and you tell me which Shah Rukh Khan movie each one is from. This one is Pathaan. This one is Jawan. And this one is King. All three are from the official trailers.", shots: [{mascot: {pose: 'point', expression: 'wink', bubble: 'Spot the movie'}}, {broll: 'tCard', at: 'tell'}, {broll: 'pEye', at: 'This'}, {broll: 'jEye', at: 'This'}, {broll: 'kEye', at: 'this'}, {broll: 'tPool', at: 'All'}]},

    {say: "King is a decent movie. But I walked out with the aftertaste of two movies I had already seen. Actually, make that four.", shots: [{broll: 'tPrison'}, {broll: 'pStreet', at: 'two'}, {mascot: {pose: 'shrug', expression: 'skeptic', bubble: 'Make that four'}, at: 'Actually'}]},

    {say: "No spoilers in this review. We'll talk about the formula, a French movie from nineteen ninety four, Suhana Khan, the music, and a third act that forgets to end. Then my score.", shots: [{mascot: {pose: 'present', expression: 'happy', bubble: 'No spoilers'}}, {broll: 'kFire', at: 'formula'}, {broll: 'lEye', at: 'French'}, {broll: 'kSuhana', at: 'Suhana'}, {broll: 'kDance', at: 'music'}, {broll: 'kCargo', at: 'third'}]},

    {say: 'This is King.', shots: [{card: 'title'}]},

    {chapter: 'The setup', say: "The basics first. King came out on the twenty fourth of December. Siddharth Anand directed it, the same man who made War, Pathaan and Fighter. He wasn't the first choice. Sujoy Ghosh, who made Kahaani, was set to direct it. Anand took over in December twenty twenty four, and Ghosh stayed on as a co-writer.", shots: [{image: 'poster-king'}, {broll: 'aWide', at: 'Siddharth'}, {broll: 'pTitle', at: 'Pathaan'}, {image: 'sujoy-ghosh', at: 'Sujoy'}, {broll: 'aAnand', at: 'Anand'}, {broll: 'kWorld', at: 'Ghosh'}]},

    {say: "It's also Suhana Khan's first movie in theatres. Before this she did The Archies on Netflix, and the internet was not kind.", shots: [{broll: 'dSuhana'}, {image: 'poster-archies', at: 'Archies'}, {broll: 'kTalk', at: 'internet'}]},

    {say: "And it's three hours and seventeen minutes long. Remember that number. It comes back.", shots: [{card: 'numbers', items: [{value: '3h 17m', label: 'King, running time'}]}, {mascot: {pose: 'think', expression: 'skeptic', bubble: 'Remember this'}, at: 'Remember'}]},

    {chapter: 'The formula', say: "So, the formula. People saw it before the film was even out. When the trailer dropped, one news agency said it regurgitates the same old Siddharth Anand formula of fast cuts.", shots: [{broll: 'kTruck'}, {broll: 'kFight', at: 'before'}, {broll: 'kPlane', at: 'When'}, {evidence: {kind: 'quote', text: 'regurgitates the same old Siddharth Anand formula of fast-cuts', who: 'IANS', role: 'News agency, on the trailer', source: 'The Assam Tribune, 15 Dec 2026', mark: 'same old Siddharth Anand formula'}, at: 'one', over: 'kBoat'}]},

    {say: "I put the trailers next to each other, and yes, I see it. A big fight in the snow. Pathaan had action in the snow. Shah Rukh in the desert, with a very large gun. Jawan did that. A man standing in the middle of a fire. Jawan again. A body falling through the sky. Hello, Pathaan.", shots: [{broll: 'tPool'}, {broll: 'kSnow', at: 'big'}, {broll: 'pSnow', at: 'Pathaan'}, {broll: 'kPlane', at: 'Shah'}, {broll: 'kGun', at: 'with'}, {broll: 'jDesert', at: 'Jawan'}, {broll: 'kFlames', at: 'man'}, {broll: 'jFlames', at: 'Jawan'}, {broll: 'kFall', at: 'body'}, {broll: 'pSky', at: 'Hello'}]},

    {say: "Now, Jawan had a different director, Atlee. So the common factor here is Shah Rukh, and what everybody now thinks a Shah Rukh movie has to be.", shots: [{image: 'poster-jawan'}, {broll: 'jRain', at: 'common'}, {broll: 'hSrk', at: 'what'}]},

    {say: "And he's fine in it. It's the usual trick shots, and the usual quick cuts in the middle of a scene. But the action is decent, and he can still hold a frame. The Week gave this movie half a star out of five, and even that review says he's charming as always.", shots: [{broll: 'kSea'}, {broll: 'kFire', at: 'quick'}, {broll: 'tCard', at: 'hold'}, {evidence: {kind: 'quote', text: 'Shah Rukh Khan is charming as always, but his charm can only take a film so far.', who: 'The Week', role: 'Review, 0.5/5', source: '24 Dec 2026', mark: 'charming as always'}, at: 'Week', over: 'kFace'}]},

    {say: "But when Pathaan did this in twenty twenty three, it felt like a comeback. The third time, it feels like a template.", shots: [{broll: 'pSky'}, {broll: 'pBlood', at: 'comeback'}, {mascot: {pose: 'present', expression: 'skeptic', bubble: 'Ctrl+C, Ctrl+V'}, at: 'third'}]},

    {chapter: 'Léon, again', say: "Now the other movie in the room. Léon: The Professional, from nineteen ninety four. A hitman lives alone. The family of the girl next door gets killed. She wants revenge, and he's the only one who can teach her.", shots: [{broll: 'lScope'}, {broll: 'lEye', at: 'nineteen'}, {broll: 'lGirl', at: 'family'}, {broll: 'lTalk', at: 'She'}]},

    {say: "In King, a young woman wants revenge for her parents, and she goes to a dangerous man for help. For two years, reports have said King was inspired by Léon. I haven't seen the makers confirm it. But sit through the first half and tell me you don't feel it.", shots: [{broll: 'kClues'}, {broll: 'kTalk', at: 'she'}, {broll: 'lWalk', at: 'reports'}, {broll: 'kArms', at: "haven't"}, {broll: 'lRoof', at: 'sit'}, {broll: 'kPier', at: 'tell'}]},

    {say: "And Bollywood has done this before. In the year two thousand we got Bichhoo, with Bobby Deol as the hitman. That was a remake of Léon. They changed the girl's age from twelve to twenty two. And do you know who played her? Rani Mukerji. Who is also in King. Twenty six years later, she's back in the neighbourhood.", shots: [{broll: 'bBobby'}, {image: 'poster-bichhoo', at: 'Bichhoo'}, {broll: 'bHall', at: 'remake'}, {broll: 'bPeep', at: 'girl\'s'}, {mascot: {pose: 'think', expression: 'wink', bubble: 'Guess who?'}, at: 'do'}, {broll: 'bBoat', at: 'Rani'}, {broll: 'kRaniName', at: 'also'}, {broll: 'kRani', at: 'Twenty'}]},

    {say: "I don't mind the inspiration. The first half has that Léon and Bichhoo feeling, and it gives the movie a shape. It's a small story about two people. Then the formula turns up with a cargo plane.", shots: [{broll: 'bTalk'}, {broll: 'lDoor', at: 'Léon'}, {broll: 'kTalk', at: 'small'}, {broll: 'kCargo', at: 'formula'}]},

    {chapter: 'Suhana Khan', say: "Which brings us to Suhana Khan. She needs a dialect coach. The dialogues sound forced, and I think that's why the delivery feels unnatural. You can hear the line being delivered.", shots: [{broll: 'kSuhana'}, {image: 'still-king-5', at: 'Khan'}, {broll: 'dSuhana', at: 'dialogues'}, {mascot: {pose: 'shrug', expression: 'sad', bubble: 'Line, please?'}, at: 'hear'}]},

    {say: "The action is another matter. In the fights, she's decent. She looks like she did the work.", shots: [{broll: 'kArms'}, {broll: 'kBeach', at: 'decent'}]},

    {say: "Not everyone agrees with me. NationPress gave the film four out of five, and said the story is Suhana Khan. Koimoi liked her too. So watch it, and tell me who's right.", shots: [{evidence: {kind: 'quote', text: 'a 4/5 spectacle, but the story is Suhana Khan', who: 'NationPress', role: 'Review, 4/5', source: 'December 2026', mark: 'the story is Suhana Khan'}, over: 'kTalk'}, {image: 'still-king-1', at: 'Koimoi'}, {mascot: {pose: 'point', expression: 'happy', bubble: 'You decide'}, at: 'watch'}]},

    {chapter: 'The jokes, the shirt, the reveal', say: "Three smaller complaints. One, the comedy. There's a little more of it than this story needs. A revenge movie can have jokes. But let me stay angry for five minutes.", shots: [{broll: 'tPrison'}, {broll: 'kStars', at: 'more'}, {broll: 'kDesk', at: 'revenge'}, {mascot: {pose: 'facepalm', expression: 'angry', bubble: 'Let me be angry!'}, at: 'let'}]},

    {say: "Two, the shirt. It comes off, of course. And then older women go weak at the knees for him. I get the joke. But this is supposed to be a serious revenge story, and suddenly we're in a deodorant ad. It's a gimmick, and it doesn't belong here.", shots: [{image: 'poster-king-bh'}, {broll: 'kBoat', at: 'older'}, {broll: 'kRain', at: 'serious'}, {mascot: {pose: 'facepalm', expression: 'skeptic', bubble: 'Now with 48-hour freshness'}, at: 'suddenly'}, {broll: 'kBeach', at: "doesn't"}]},

    {say: "Three, the trailers. There's a reveal in this film that should have made the whole theatre shout. And they put it in the trailer. I won't tell you what it is. If you haven't seen the trailers, don't. Go in blind. You'll have a better time than I did.", shots: [{broll: 'kWorld'}, {broll: 'kShout', at: 'made'}, {broll: 'tPool', at: 'put'}, {mascot: {pose: 'shrug', expression: 'wink', bubble: 'My lips are sealed'}, at: "won't"}, {broll: 'kHands', at: 'Go'}]},

    {chapter: 'The music', say: "Now the thing that hurt the movie most. The music. Think about Pathaan and Jawan. Whatever you felt about the stories, the music did half the work. The theme came in, and the theatre went mad. Anirudh did all the music for Jawan, and he was supposed to do King.", shots: [{broll: 'kVinyl'}, {broll: 'tPool', at: 'most'}, {broll: 'pBlood', at: 'Think'}, {broll: 'jDance', at: 'stories'}, {broll: 'jMetro', at: 'theme'}, {image: 'anirudh', at: 'Anirudh'}, {broll: 'jMusical', at: 'music'}, {broll: 'tKing', at: 'supposed'}]},

    {say: "Then he left. Reports in October said it was his schedule. Sachin-Jigar took over the songs and the score, less than two months before release. Anirudh's title theme stayed, and it was reworked for the background score.", shots: [{image: 'anirudh'}, {evidence: {kind: 'claim', title: 'The music changed hands two months before release', diagram: {type: 'timeline', items: [{when: '2023', text: 'Anirudh scores Jawan'}, {when: 'Oct 2026', text: 'He leaves King'}, {when: 'Oct 2026', text: 'Sachin-Jigar take over'}, {when: '24 Dec 2026', text: 'King releases'}]}}, at: 'Reports', over: 'jTrucks'}, {broll: 'tKing', at: 'title'}]},

    {say: "And it shows. Except for one song, this is a bland album. The film also brings back Shah Rukh's older songs, remixed. The first few seconds are pure nostalgia. Then it starts to feel recycled, like someone found his old playlist and pressed shuffle. You keep waiting for that one moment when the music lifts the scene, and it doesn't come.", shots: [{broll: 'kDance'}, {broll: 'kBoat', at: 'song'}, {broll: 'hSrk2', at: 'older'}, {broll: 'jCrowd', at: 'nostalgia'}, {mascot: {pose: 'shrug', expression: 'skeptic', bubble: 'Shuffle mode: ON'}, at: 'someone'}, {broll: 'kSea', at: 'waiting'}, {broll: 'kDeep2', at: 'scene'}]},

    {say: "In a different kind of film, I could live with that. In this kind of film, the music is the engine. Without it, you're watching a man walk in slow motion.", shots: [{broll: 'pGun'}, {broll: 'jTrucks', at: 'music'}, {broll: 'kFlames', at: 'man'}]},

    {say: "The dance numbers are okay on their own. They just feel out of place. The Kareena Kapoor one is the worst for this. It's a new version of Daddy Cool, the Boney M hit from nineteen seventy six, and it belongs in a different movie. The Deepika Padukone song is better. That one is okay, but it feels rushed, like the film has a train to catch. A three hour film. In a rush.", shots: [{image: 'still-king-3'}, {image: 'still-kareena', at: 'Kareena'}, {broll: 'kStars', at: 'Boney'}, {mascot: {pose: 'think', expression: 'skeptic', bubble: 'Wrong movie?'}, at: 'belongs'}, {broll: 'kDeep2', at: 'Deepika'}, {broll: 'kDesk', at: 'okay'}, {broll: 'kTruck', at: 'train'}, {card: 'numbers', items: [{value: '3h 17m', label: 'And still in a rush'}], at: 'three'}]},

    {chapter: 'The CGI', say: "The CGI. The less said, the better. Outlook's review said it looks like the recycled Jawan and Pathaan formula, and that review liked the film. When the first song came out in November, people were already complaining about the green screen.", shots: [{broll: 'kCargo'}, {evidence: {kind: 'quote', text: 'The CGI looks like the recycled Jawaan-Pathaan formula.', who: 'Outlook India', role: 'Review, 3/5', source: '24 Dec 2026', mark: 'recycled'}, at: "Outlook's", over: 'kPlane'}, {broll: 'kLab', at: 'first'}, {mascot: {pose: 'facepalm', expression: 'shock', bubble: 'Green screen!'}, at: 'complaining'}]},

    {chapter: 'The third act', say: "And then there's the ending. I won't tell you what happens. I'll tell you how long it takes.", shots: [{broll: 'kFlames'}, {broll: 'kWater', at: "won't"}, {broll: 'kHands', at: "I'll"}]},

    {say: "You know The Last Jedi? There's a point in that movie where it feels finished. You're reaching for your popcorn bucket. And then it goes to another planet and starts again. King has the same problem. The third act goes on for so long that it starts to feel like a fourth act.", shots: [{broll: 'sRey'}, {broll: 'sBattle', at: 'point'}, {mascot: {pose: 'wave', expression: 'happy', bubble: 'Okay, bye!'}, at: 'reaching'}, {broll: 'sIsland', at: 'another'}, {broll: 'tKing', at: 'King'}, {evidence: {kind: 'claim', title: 'How a film should end, and how this one does', diagram: {type: 'flow', steps: [{text: 'Act one'}, {text: 'Act two'}, {text: 'Act three'}, {text: 'Act three, again', at: 'fourth'}]}}, at: 'goes', over: 'kFire'}]},

    {say: "Remember three hours and seventeen minutes? This is where you feel it. Koimoi gave the movie four stars, and still said a tighter edit would have made it sharper. Outlook gave it three, and asked for tighter storytelling. When the people who like your movie are asking for scissors, somebody should find the scissors.", shots: [{broll: 'kLab'}, {evidence: {kind: 'quote', text: 'A tighter edit could have elevated the film to a much sharper level!', who: 'Koimoi', role: 'Review, 4 stars', source: 'December 2026', mark: 'A tighter edit'}, at: 'Koimoi', over: 'kTruck'}, {broll: 'kDeep', at: 'Outlook'}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'Scissors, anyone?'}, at: 'people'}]},

    {chapter: 'What the critics say', say: "Where does everyone else land? All over the place. The Week, half a star, and it called the film a Diet Coke version of a Marvel movie. One Two Three Telugu, two and a quarter, a regular revenge drama without even an ounce of newness. Outlook, three. NationPress and Koimoi, four. On the first day, the average of eight critics was just under three out of five.", shots: [{broll: 'kFight'}, {evidence: {kind: 'claim', title: 'Critics cannot agree on King', diagram: {type: 'table', columns: ['Rating out of 5'], rows: [{label: 'The Week', cells: ['0.5'], at: 'Week'}, {label: '123telugu', cells: ['2.25'], at: 'Telugu'}]}}, at: 'All', over: 'kSea'}, {broll: 'kFire', at: 'regular'}, {evidence: {kind: 'claim', title: 'Critics cannot agree on King', diagram: {type: 'table', columns: ['Rating out of 5'], rows: [{label: 'The Week', cells: ['0.5']}, {label: '123telugu', cells: ['2.25']}, {label: 'Outlook India', cells: ['3'], at: 'Outlook'}, {label: 'NationPress', cells: ['4'], at: 'NationPress'}, {label: 'Koimoi', cells: ['4'], at: 'Koimoi'}]}}, at: 'Outlook', over: 'kDeep'}, {card: 'numbers', items: [{value: '2.88 / 5', label: 'Average of 8 critics, 24 Dec 2026'}], at: 'first'}]},

    {chapter: 'My score', say: "Mine is a little kinder. Six out of ten. It's decent. Shah Rukh is decent. The action is decent, and that Léon flavour in the first half works for me. But the music lets it down a lot, the CGI doesn't help, and the third act needed an editor with a grudge.", shots: [{mascot: {pose: 'present', expression: 'neutral', bubble: '6/10'}}, {broll: 'tCard', at: 'decent'}, {broll: 'lWalk', at: 'Léon'}, {card: 'score', score: '6', reasons: ['Shah Rukh and the action', 'The Léon flavour'], cons: ['Bland music', 'Weak CGI', 'Endless third act'], at: 'But'}]},

    {say: "All of that makes it an average time at the theatre. And I still had that Pathaan and Jawan taste in my mouth on the way home.", shots: [{broll: 'kDeep'}, {broll: 'pHeli', at: 'Pathaan'}, {broll: 'jJump', at: 'mouth'}]},

    {say: "Should you go? If you loved Pathaan and Jawan and you want one more round, go. You know exactly what you're getting. If you wanted something new from Shah Rukh, wait for streaming. Then you can pause the third act and have dinner.", shots: [{broll: 'pFight'}, {broll: 'jCars', at: 'Jawan'}, {broll: 'tCard', at: 'exactly'}, {broll: 'hSrk', at: 'something'}, {mascot: {pose: 'thumbsUp', expression: 'happy', bubble: 'Pause. Dinner. Play.'}, at: 'pause'}]},

    {say: "And if you've never seen Léon, watch that first. It's under two hours.", shots: [{broll: 'lAim'}, {broll: 'lRoof', at: 'first'}]},

    {say: "So, fellow idiots, is King its own movie, or is it Pathaan three? Tell me in the comments. And please, no spoilers down there. Some people are still in the third act.", shots: [{broll: 'tPrison'}, {broll: 'pVault', at: 'Pathaan'}, {mascot: {pose: 'wave', expression: 'wink', bubble: 'No spoilers!'}, at: 'please'}, {card: 'next', at: 'Some'}]},
    {hold: 22, shots: [{card: 'endscreen'}]},
  ],
};

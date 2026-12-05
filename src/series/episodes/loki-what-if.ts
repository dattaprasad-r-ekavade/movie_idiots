// Road to Doomsday: Loki (2021, 2023) and What If...? (2021-2024). English long-form revisit, 1920x1080, full-frame film.
// Owner verdict (30 Nov 2026): Loki S1 8/10 "unique show for MCU"; S2 9.5/10 "solid foundation of S1 were greatly enhanced
// with some nice writing and moments"; What If 7/10 overall "its okay, bit of fun and imaginative but by s3, ends up being
// derivative, also kind of feels gimmiky at last season"; Loki vital for Doomsday, What If not required.
// Title and thumbnail A (owner, 1 Dec 2026): "WILD SWINGS ON MARVEL TV". Script approved 1 Dec; lines changed after the
// independent claim review: TVA clones, Wright quote, the tree, Eric Martin, the Thor bridge line, SlashFilm headline.
// Footage: official trailers and spots (D:/Movies/MCU/Trailers), muted interview snippets (D:/Movies/MCU/Interviews),
// two film clips (Thor, Endgame). Dialogue checked with Whisper medium (projects/series/loki-what-if/shots/ear.py).
import type {Clip, Episode} from '../types';

const T = 'D:/Movies/MCU/Trailers/Loki/';
const WI = 'D:/Movies/MCU/Trailers/What If/';
const IV = 'D:/Movies/MCU/Interviews/';
const SCOPE = '1920:800:0:140', S2 = '1920:864:0:108', WIDE = '1920:868:0:106';
const SRC: Record<string, {file: string; crop?: string}> = {
  s1: {file: T + "20210405 - Marvel Studios' Loki ｜ Official Trailer ｜ Disney+ [nW948Va-l10].mp4", crop: SCOPE},
  mis: {file: T + '20210602 - Mischief Featurette ｜ Marvel Studios’ Loki ｜ Disney+ [1-xfM_COCmY].mp4', crop: SCOPE},
  misFull: {file: T + '20210602 - Mischief Featurette ｜ Marvel Studios’ Loki ｜ Disney+ [1-xfM_COCmY].mp4'},
  asm: {file: T + '20210721 - Marvel Studios’ Assembled： The Making of Loki ｜ Official Trailer [cwdVRuNsZmI].mp4', crop: SCOPE},
  asmFull: {file: T + '20210721 - Marvel Studios’ Assembled： The Making of Loki ｜ Official Trailer [cwdVRuNsZmI].mp4'},
  s2: {file: T + '20230731 - Marvel Studios’ Loki Season 2 ｜ Official Trailer ｜ Disney+ [dug56u8NN7g].mp4', crop: WIDE},
  ama: {file: T + '20230918 - Marvel Studios’ Loki Season 2 ｜ Amazing Loki [j-0Li8Q14g8].mp4', crop: S2},
  amaFull: {file: T + '20230918 - Marvel Studios’ Loki Season 2 ｜ Amazing Loki [j-0Li8Q14g8].mp4'},
  war: {file: T + '20231004 - Marvel Studios’ Loki Season 2 ｜ War [eWHkj9hntM4].mp4', crop: S2},
  mid: {file: T + '20231030 - Marvel Studios’ Loki Season 2 ｜ Mid-Season Trailer [vwSKatRviQo].mp4', crop: S2},
  fin: {file: T + '20231109 - Marvel Studios’ Loki Season 2 ｜ Season 2 Finale Tonight [kBDs6JM69ns].mp4', crop: S2},
  w1: {file: WI + "20210708 - Marvel Studios' What If...？ ｜ Official Trailer ｜ Disney+ [x9D0uUKJ5KI].mp4", crop: WIDE},
  wc: {file: WI + '20210729 - Changed ｜ Marvel Studios’ What If…？ ｜ Disney+ [G-7Q7bUYgKk].mp4', crop: WIDE},
  wq: {file: WI + '20210803 - Ask The Question ｜ Marvel Studios’ What If…？ ｜ Disney+ [HwioB_clHgg].mp4', crop: WIDE},
  wm: {file: WI + '20210809 - Moment ｜ Marvel Studios’ What If…？ ｜ Disney+ [xV5Wm7qixyQ].mp4', crop: WIDE},
  w2: {file: WI + '20231115 - Marvel Studios’ What If…？ Season 2 ｜ Official Trailer ｜ Disney+ [TiEVqZ2Bc_c].mp4', crop: WIDE},
  w3: {file: WI + '20241111 - Marvel Animation’s What If…？ Season 3 ｜ Official Trailer ｜ Disney+ [umiKiW4En9g].mp4', crop: S2},
  ivWaldron: {file: IV + 'Loki/20190824 - ScreenSlam - Loki： Michael Waldron & Kate Herron Official TV Interview ｜ ScreenSlam [0LHKWJf0j1I].mp4'},
  ivTom: {file: IV + "Loki/20231117 - Josh Horowitz - How Tom Hiddleston came up with Loki's last line [3TWlykZxyrU].mp4"},
  ivFallon: {file: IV + "Loki/20231111 - The Tonight Show Starring Jimmy Fallon - Tom Hiddleston's 14-Year-Long Marvel Journey as Loki Ends in Season 2 Finale (Extended) [fFRl9sacyEQ].mp4"},
  ivDirectors: {file: IV + 'Loki/20231116 - ScreenRant Plus - Loki Season 2 Interview： Directors Justin Benson & Aaron Moorhead On Temporal Loom Destruction [WeGSF6HG0aI].mp4', crop: '1700:900:110:90'},
  ivAndrews: {file: IV + "What If/20210808 - ScreenRant Plus - Bryan Andrews & A.C. Bradley Interview： Marvel's What If...？ [PqE0LZm12OM].mp4"},
  ivBradley: {file: IV + 'What If/20190826 - Take a Look： Celebrity Interviews & Movie Reviews - What If...？ ｜ A.C. Bradley & Bryan Andrews share details of new Marvel series ｜ D23 Expo 2019 [5OpABEL9BY4].mp4'},
  endgame: {file: 'D:/Movies/MCU/Avengers - Endgame (2019).mkv'},
  // The Thor episode's cut of the bridge line (the owner's Phase 1 copy).
  thorBridge: {file: 'D:/Projects/video-editor/public/series/thor/clips/bridge.mp4'},
  thor: {file: 'D:/Projects/video-editor/public/series/thor/clips/couldHave.mp4'},
};
const tc = (s: number) => new Date(Math.round(s * 1000)).toISOString().slice(11, 23);
/** Muted b-roll, or a dialogue clip when `line` is given. Times are seconds in the source. */
const cut = (src: string, from: number, to: number, line?: string): Clip => {
  const s = SRC[src];
  return {from: tc(from), to: tc(to), source: s.file, ...(s.crop ? {crop: s.crop} : {}), ...(line ? {line} : {broll: true})};
};

const SOURCES = [
  {url: 'https://www.deseret.com/2021/7/14/22575237/loki-marvel-whats-next/', note: 'Loki season one, 9 June to 14 July 2021.'},
  {url: 'https://insidethemagic.net/2021/07/marvel-studios-what-if-debut-date-rwb1/', note: 'What If...? premiere, 11 August 2021.'},
  {url: 'https://en.wikipedia.org/wiki/Loki_season_1', note: 'Waldron: "big, crazy, fun time adventure" (citing EW, 14 May 2021).'},
  {url: 'https://collider.com/loki-series-time-travel-michael-waldron-interview/', note: 'Waldron on the soulless bureaucracy.'},
  {url: 'https://www.themarysue.com/?p=549189', note: 'Kate Herron on her temp work and the TVA.'},
  {url: 'https://collider.com/loki-time-variance-authority-explained/', note: 'TVA first appears in Thor #372 (1986), Simonson and Buscema.'},
  {url: 'https://wikiwand.com/en/Mobius_M._Mobius', note: 'TVA managers are clones drawn to resemble Mark Gruenwald.'},
  {url: 'https://www.tvinsider.com/1005547/loki-season-1-finale-recap-episode-6-for-all-time-always', note: 'Season one finale: He Who Remains, Sylvie, the branches.'},
  {url: 'https://au.variety.com/2024/film/news/avengers-secret-wars-doomsday-russo-brothers-return-16462/', note: 'The Kang Dynasty became Avengers: Doomsday.'},
  {url: 'https://collider.com/loki-most-watched-marvel-series-disney-plus-kevin-feige-comments/', note: 'Feige, 17 May 2022: Loki is the most watched Marvel series on Disney+.'},
  {url: 'https://www.rottentomatoes.com/tv/loki', note: 'Loki critics: season one 92%, season two 82% (30 Nov 2026).'},
  {url: 'https://www.rottentomatoes.com/tv/what_if_/s03', note: 'What If...? audience 91% / 62% / 33%; season three critics 80% (30 Nov 2026).'},
  {url: 'https://en.wikipedia.org/wiki/Loki_season_2', note: 'Head writer Eric Martin; Benson and Moorhead directed four of six episodes.'},
  {url: 'https://www.slashfilm.com/1410735/marvel-loki-season-2-no-reshoots-jonathan-majors-arrest', note: 'Kevin Wright: first Marvel series with no additional photography.'},
  {url: 'https://www.denofgeek.com/tv/loki-season-2-episode-1-post-credits-scene/', note: "Sylvie at McDonald's, 1982."},
  {url: 'https://tvline.com/recaps/loki-season-2-finale-episode-6-glorious-purpose-world-tree-1235077584/', note: 'Season two finale: the Loom, the throne, "for you, for all of us".'},
  {url: 'https://winteriscoming.net/2023/11/10/loki-create-yggdrasil-tree-end-season-2/', note: 'The tree and Yggdrasil.'},
  {url: 'https://www.gamesradar.com/loki-season-2-callback-thor-tom-hiddleston-improvised', note: 'Hiddleston came up with the last line, a callback to Thor (2011).'},
  {url: 'https://www.marvel.com/articles/comics/artist-jim-craig-looks-back-at-the-first-ever-marvel-what-if', note: 'What If #1 (1977).'},
  {url: 'https://www.slashfilm.com/583337/what-if-chadwick-boseman-performance/', note: "Chadwick Boseman's final turn as T'Challa."},
  {url: 'https://press.disneyplus.com/news/disney-plus-what-if-season-2-begins-streaming-december-22', note: 'What If...? season two, 22 December 2023.'},
  {url: 'https://bleedingcool.com/tv/what-if-season-2-episode-3-review-yippee-ki-yay-happy-hogan', note: 'Happy Hogan and Die Hard.'},
  {url: 'https://bleedingcool.com/tv/what-if-season-3-episodes-agatha-harkness-howard-the-duck-more', note: 'Season three episode titles.'},
  {url: 'https://cinemablend.com/superheroes/marvel-cinematic-universe/marvel-what-if-season-3-disney-plus-behind-the-scenes-change', note: 'Matthew Chauncey takes over as head writer.'},
  {url: 'https://comicbookmovie.com/tv/marvel/what-if/what-if-season-3-review-a-disappointing-end-to-one-of-the-multiverse-sagas-best-ideas-a215285', note: '"No longer a show exploring how one small change could alter everything"; "storytelling seemingly running on fumes".'},
  {url: 'https://www.empireonline.com/tv/reviews/marvels-what-if-season-3/', note: '"if this is the end, it\'s going out on a high."'},
  {url: 'https://comicbook.com/marvel/news/loki-season-2-what-if-mcu-world-tree', note: 'The What If and Loki teams worked together on the World Tree.'},
  {url: 'https://www.theouterhaven.net/what-if-season-2s-ending-wasnt-meant-to-be-the-world-tree', note: 'The studio suggested the tree for the end of What If season two.'},
  {url: 'https://www.slashfilm.com/2308491/avengers-doomsday-writing-credits-marvel-actors-ryan-reynolds-hugh-jackman/', note: 'Waldron and McFeely wrote Avengers: Doomsday.'},
  {url: 'https://www.complex.com/pop-culture/a/kevin-wong/avengers-doomsday-trailer-easter-eggs', note: 'Doomsday trailer: Loki with a TVA badge.'},
  {url: 'https://www.slashfilm.com/2218657/avengers-doomsday-trailer-marvel-tv-show-required-viewing-loki/', note: '"The Avengers: Doomsday Trailer Makes It Clear That One Marvel TV Show Is Required Viewing".'},
  {url: 'https://comicbookmovie.com/avengers/avengers-doomsday/avengers-doomsday-star-tom-hiddleston-explains-endgame-encore-return-and-lokis-multiverse-saga-importance-a231059', note: 'Hiddleston to Empire: "there was no way to continue to talk about the multiverse without acknowledging his position."'},
];

export const episode: Episode = {
  slug: 'loki-what-if',
  film: 'Loki and What If...?',
  year: 2021,
  title: 'Loki and What If...?: Only One Matters for Doomsday | Road to Doomsday',
  source: SRC.s1.file,
  next: 'Spider-Man: No Way Home',
  screen: 'full',
  sources: SOURCES,
  captionText: {'Fye-ghee': 'Feige', 'Igg-drah-sill': 'Yggdrasil', 'Groo-en-wald': 'Gruenwald', 'Byoo-sem-uh': 'Buscema', 'Moe-bius': 'Mobius', 'Tuh-challa': "T'Challa"},
  youtube: {
    description: "In 2021, Marvel took two wild swings on television, two months apart: Loki and What If...?. For me, only one of them matters for Avengers: Doomsday. This episode covers the TVA and the Marvel editor its managers were modelled on, He Who Remains and the multiverse rulebook, why I rate season two above season one, the line Tom Hiddleston came up with, the world tree, and how What If...? went from a 91% audience score to 33%. My scores: Loki season one 8/10, season two 9.5/10, What If...? 7/10.",
    hashtags: ['Loki', 'WhatIf', 'RoadToDoomsday'],
    tags: ['loki', 'loki season 2', 'loki review', 'what if review', 'marvel what if', 'tva explained', 'tom hiddleston', 'he who remains', 'sylvie', 'mobius', 'loki ending explained', 'yggdrasil loki', 'god loki', 'captain carter', 'loki avengers doomsday', 'what to watch before doomsday', 'avengers doomsday', 'road to doomsday', 'mcu'],
    hi: {
      title: 'Loki और What If...?: Doomsday के लिए ज़रूरी सिर्फ़ एक | Road to Doomsday',
      description: '2021 में Marvel ने TV पर दो wild swings लिए, दो महीने के अंदर: Loki और What If...?. मेरे लिए Avengers: Doomsday से पहले इनमें से सिर्फ़ एक ज़रूरी है. इस episode में: TVA और वो Marvel editor जिस पर उसके managers बने, He Who Remains और multiverse के rules, मुझे season 2 season 1 से बेहतर क्यों लगा, Tom Hiddleston की वो आख़िरी line, timelines का पेड़, और What If...? का audience score 91% से 33% तक. मेरे scores: Loki season 1 8/10, season 2 9.5/10, What If...? 7/10.',
    },
  },
  musicCredit: '"Golden Hour", original music made for Movie Idiots. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0). Orchestral samples: VSCO 2 Community Edition by Versilian Studios and Simon Dalzell.',
  footageCredit: 'Official trailers and featurettes: Marvel Entertainment (Loki, What If...?). Interviews, muted and shown while their words are discussed: ScreenSlam (Michael Waldron and Kate Herron, 2019), Josh Horowitz and The Tonight Show Starring Jimmy Fallon (Tom Hiddleston, 2023), ScreenRant Plus (Justin Benson and Aaron Moorhead, 2023; Bryan Andrews, 2021), Take a Look (A.C. Bradley, 2019). Film clips: Thor (2011), Avengers: Endgame (2019). Used for commentary and review.',
  clips: {
    // Dialogue.
    stabbed: cut('s1', 117.15, 123.12, "You've literally stabbed people in the back, like, fifty times. / Well, I'd never do it again."),
    signThis: cut('s1', 39.55, 43.85, "Please sign to verify this is everything you've ever said. / This is absurd."),
    gods: cut('ama', 52.7, 54.98, "We're playing God. / We are gods."),
    couldHave: cut('thor', 0, 5.95, 'I could have done it! For you! For all of us!'),
    watcher: cut('w1', 80.98, 86.95, 'I am the Watcher. / I observe all that transpires here.'),
    dieHard: cut('w2', 125.25, 131.2, "On Christmas? What is this, Die Hard? / No, wait. Under Siege? / No, no, no, that's not it. / Hey, John McClane! Focus!"),
    duck: cut('w3', 34.8, 39.15, "Are you sure you can fly this? / Are you kidding? I'm a duck. I was born to fly. / Strap in."),
    // Loki, season one.
    elevator: cut('s1', 87.0, 91.6), hallFight: cut('s1', 82.85, 84.92), ruins: cut('s1', 85.06, 86.86), projector: cut('s1', 58.7, 63.95),
    branchLine: cut('s1', 64.08, 65.7), papers: cut('s1', 33.0, 38.9), mobius: cut('s1', 27.0, 32.2),
    hooded: cut('s1', 92.75, 95.4), cafe: cut('s1', 113.9, 117.0), signToo: cut('s1', 46.82, 49.4),
    lokiLook: cut('mis', 2.95, 3.7), tunnel: cut('mis', 41.64, 44.28), minutemen: cut('mis', 51.75, 53.1), president: cut('mis', 58.65, 60.9),
    desert: cut('asm', 0.05, 6.04), swordSet: cut('asmFull', 22.42, 26.55), bigCity: cut('asm', 35.95, 36.85),
    alioth: cut('asm', 54.15, 58.0),
    // Loki, season two.
    obShop: cut('s2', 4.0, 9.5), slip: cut('s2', 40.26, 41.36), slipRun: cut('s2', 41.9, 45.7),
    pie: cut('s2', 64.7, 69.6), sylvieMcd: cut('s2', 76.93, 77.94), suit: cut('s2', 81.27, 83.74),
    lokiDark: cut('s2', 93.0, 95.9), timely: cut('s2', 109.95, 112.45), missMinutes: cut('s2', 112.7, 115.1), workshop: cut('s2', 121.26, 125.4),
    teamTalk: cut('mid', 1.0, 6.8), sylvieCouch: cut('mid', 10.5, 13.5), parking: cut('mid', 19.54, 22.14), jetski: cut('mid', 22.25, 27.5),
    closeUp: cut('mid', 27.62, 30.7), readBook: cut('mid', 33.35, 38.4), loomClock: cut('mid', 45.19, 46.44),
    lights: cut('mid', 51.1, 54.0), loomWalk: cut('mid', 68.58, 71.9), orangeRoom: cut('mid', 76.4, 81.1), pieTable: cut('mid', 81.43, 86.65),
    mcdRun: cut('war', 3.61, 4.4), gate: cut('war', 5.65, 6.9), unravel: cut('war', 7.9, 10.9),
    scream: cut('fin', 0.05, 1.36), finTable: cut('fin', 6.48, 9.9),
    wright: cut('amaFull', 20.3, 21.95), wrap: cut('amaFull', 74.34, 76.1),
    // What If.
    tonyAmbush: cut('w1', 10.2, 15.2), strangeFall: cut('w1', 33.0, 38.3), starlordMask: cut('w1', 41.6, 47.4), partyThor: cut('w1', 62.2, 66.8),
    carterRun: cut('w1', 68.13, 73.85), carterName: cut('w1', 73.97, 76.56), tchalla2: cut('w1', 107.96, 111.18), shards: cut('w1', 122.95, 127.5),
    capsule: cut('wm', 5.73, 7.95), zombieAvengers: cut('wq', 1.1, 3.2),
    peterKid: cut('w2', 4.9, 10.6), avengers88: cut('w2', 39.56, 42.36), strangeVoid: cut('w2', 47.7, 50.6), ironSakaar: cut('w2', 57.7, 62.1), ironGrand: cut('w2', 63.12, 66.55),
    kahhori: cut('w2', 74.7, 79.3), xmasTower: cut('w2', 121.85, 124.4),
    w3Sky: cut('w3', 8.95, 12.15), western: cut('w3', 13.2, 15.8), agatha: cut('w3', 32.25, 33.18), duckShip: cut('w3', 39.3, 43.8), threeWatchers: cut('w3', 47.3, 52.9),
    mechs: cut('w3', 58.16, 60.38), mechs2: cut('w3', 70.95, 74.6), hulk: cut('w3', 91.28, 92.3), redGuardian: cut('w3', 79.28, 83.4), w3Storm: cut('w3', 130.0, 135.7),
    // Second pass: shots that fill holds longer than their clip.
    variants: cut('asmFull', 49.98, 51.5), fanfare: cut('mid', 8.27, 9.42), tvaLook: cut('war', 19.66, 21.18), pompeii: cut('s1', 128.48, 129.4), train: cut('asmFull', 44.85, 46.53),
    tvaLobby: cut('mis', 20.3, 21.4), timelyFair: cut('s2', 105.1, 107.6), fairGate: cut('s2', 56.42, 61.85), storeRun: cut('s1', 99.58, 101.25), hurry: cut('mid', 42.14, 45.08),
    wright2: cut('amaFull', 33.84, 34.82), hug: cut('amaFull', 27.38, 29.05), control: cut('mid', 39.52, 41.2), obDesk: cut('war', 11.9, 13.58), greenBlast: cut('war', 23.58, 24.76), loomRail: cut('s2', 85.05, 86.08),
    thorBridge: cut('thorBridge', 0, 4.6), yondu: cut('w1', 114.47, 118.9), antFly: cut('w2', 16.41, 20.64), christmas: cut('w2', 91.97, 94.4), duckSeat: cut('w3', 33.3, 34.75),
    // Interviews (muted) and one film shot.
    ivWaldron: cut('ivWaldron', 12.5, 18.0), ivHerron: cut('ivWaldron', 24.5, 30.0), ivTom: cut('ivTom', 34.9, 40.2), ivFallon: cut('ivFallon', 31.5, 36.5),
    ivDirectors: cut('ivDirectors', 46.5, 51.5), ivAndrews: cut('ivAndrews', 106.5, 112.0), ivBradley: cut('ivBradley', 44.5, 47.8),
    tesseract: cut('endgame', 4886.0, 4890.0), lokiCube: cut('endgame', 4880.0, 4881.65),
  },
  beats: [
    {clip: 'stabbed'},

    {chapter: 'Cold open', say: 'In twenty twenty-one, Marvel took two wild swings on television, two months apart. One put a dead villain in an office full of time cops. The other changed the movies you know, as a cartoon. One of them is now vital for Doomsday. The other one, you can skip.', shots: [{broll: 'president'}, {broll: 'carterName', at: 'two'}, {broll: 'variants', at: 'months'}, {broll: 'elevator', at: 'One'}, {broll: 'carterRun', at: 'other'}, {image: 'doom-teaser-poster', at: 'vital'}, {broll: 'duckShip', at: 'other'}]},

    {say: 'This is Loki, and What If.', shots: [{card: 'title'}]},

    {say: "My scores. Loki season one, eight. Season two, nine point five. What If, seven overall. Same studio, same summer, same multiverse. So why did one swing keep climbing, while the other one ended up derivative? I'll start with the good one.", shots: [{card: 'numbers', items: [{value: '8', label: 'Loki S1'}, {value: '9.5', label: 'Loki S2'}, {value: '7', label: 'What If...?'}]}, {broll: 'shards', at: 'Same'}, {broll: 'fanfare', at: 'why'}, {broll: 'lokiDark', at: 'climbing'}, {mascot: {pose: 'point', expression: 'wink', bubble: 'The good one'}, at: 'start'}]},

    {chapter: 'Swing one: an office', say: 'In Endgame, Loki grabs the Tesseract and vanishes. Marvel could have sent him on a normal adventure. Instead, he gets arrested. Head writer Michael Waldron reportedly pitched a big, crazy, fun time adventure. But the place in charge of time is run like a soulless office. That was the joke.', shots: [{broll: 'tesseract'}, {broll: 'desert', at: 'Marvel'}, {broll: 'hallFight', at: 'arrested'}, {broll: 'ivWaldron', at: 'Head'}, {broll: 'papers', at: 'place'}]},

    {clip: 'signThis'},

    {say: "Director Kate Herron used her own time as a temp worker in the design. Forms, queues, and a cartoon clock who explains the rules. And it comes straight from the comics. The Time Variance Authority first appeared in Thor number three seventy-two, in nineteen eighty-six, by Walt Simonson and Sal Byoo-sem-uh. Later, its managers were drawn as clones of Mark Groo-en-wald, Marvel's own continuity expert. So the office that guards the timeline is run by copies of the man who guarded Marvel's.", shots: [{broll: 'ivHerron'}, {broll: 'signToo', at: 'Forms'}, {image: 'art-loki-clock', at: 'cartoon'}, {broll: 'bigCity', at: 'comics'}, {broll: 'tvaLook', at: 'Time'}, {image: 'comic-thor-372', at: 'first'}, {image: 'portrait-walt-simonson', at: 'Walt'}, {image: 'comic-ff-353', at: 'managers'}, {image: 'portrait-mark-gruenwald', at: 'Mark'}, {broll: 'mobius', at: 'office'}]},

    {say: 'For me, that is what season one is. A unique show for the MCU. This Loki never reformed. He comes straight from attacking New York. Agent Moe-bius shows him his own future, right up to Thanos. Then Loki has to help hunt a killer. And the killer is another Loki, called Sylvie.', shots: [{broll: 'cafe'}, {broll: 'pompeii', at: 'unique'}, {broll: 'train', at: 'for'}, {broll: 'lokiLook', at: 'This'}, {broll: 'desert', at: 'never'}, {broll: 'lokiCube', at: 'straight'}, {broll: 'projector', at: 'Agent'}, {image: 'still-thanos', at: 'Thanos'}, {broll: 'minutemen', at: 'help'}, {broll: 'hooded', at: 'And'}, {broll: 'swordSet', at: 'another'}]},

    {chapter: 'The rulebook', say: 'Now the rules, and you do need these. He Who Remains lives at the End of Time. He keeps one Sacred Timeline, and the TVA prunes everything that branches off it. Why? Because other versions of him would start a war between universes. Sylvie kills him anyway. The timeline splits completely, and the multiverse is loose.', shots: [{broll: 'tunnel'}, {image: 'still-hwr', at: 'He'}, {image: 'still-sacred', at: 'Sacred'}, {broll: 'branchLine', at: 'branches'}, {broll: 'tvaLobby', at: 'Why'}, {image: 'still-war', at: 'other'}, {image: 'still-kill', at: 'Sylvie'}, {broll: 'alioth', at: 'splits'}]},

    {say: 'He was played by Jonathan Majors, as a variant of Kang, who was planned as the next big Avengers villain. Marvel later moved away from that plan, and The Kang Dynasty became Doomsday. That is a story for the third Ant-Man movie. What matters here is who Marvel kept. They kept Loki.', shots: [{image: 'still-hwr-majors'}, {broll: 'timely', at: 'variant'}, {broll: 'timelyFair', at: 'planned'}, {broll: 'lokiDark', at: 'villain'}, {card: 'steps', title: 'The plan', items: [{year: 'Before', text: 'Avengers: The Kang Dynasty'}, {year: 'After', text: 'Avengers: Doomsday'}], at: 'moved'}, {broll: 'missMinutes', at: 'story'}, {broll: 'fairGate', at: 'movie'}, {broll: 'closeUp', at: 'kept'}]},

    {chapter: 'Season two: the upgrade', say: "In May twenty twenty-two, Kevin Fye-ghee said Loki was Marvel's most watched series on Disney Plus. Season two came in twenty twenty-three, led by head writer Eric Martin, and mostly directed by Justin Benson and Aaron Moorhead. Critics scored it lower. Ninety-two percent for season one, eighty-two for season two, on Rotten Tomatoes. I see it the other way round.", shots: [{image: 'portrait-kevin-feige'}, {broll: 'variants', at: "Marvel's"}, {broll: 'storeRun', at: 'series'}, {broll: 'pompeii', at: 'Disney'}, {broll: 'teamTalk', at: 'Season'}, {broll: 'ivDirectors', at: 'Justin'}, {card: 'numbers', items: [{value: '92%', label: 'Season one, critics'}, {value: '82%', label: 'Season two, critics'}], at: 'Critics'}, {mascot: {pose: 'shrug', expression: 'skeptic', bubble: 'Other way round'}, at: 'see'}]},

    {say: "For me, season one was a solid foundation, and season two greatly enhanced it, with some nice writing and moments. Loki is slipping through time, with no control. The TVA is about to be destroyed, and his friends will go with it. And Sylvie? She is working at a McDonald's, in nineteen eighty-two.", shots: [{broll: 'obShop'}, {broll: 'pie', at: 'nice'}, {broll: 'slip', at: 'slipping'}, {broll: 'slipRun', at: 'with'}, {broll: 'unravel', at: 'destroyed'}, {broll: 'hurry', at: 'friends'}, {broll: 'sylvieCouch', at: 'Sylvie'}, {broll: 'sylvieMcd', at: 'working'}, {broll: 'mcdRun', at: "McDonald's"}, {broll: 'parking', at: 'nineteen'}]},

    {clip: 'gods'},

    {say: 'According to producer Kevin Wright, this was the first Marvel series with no additional photography. In plain words, no reshoots.', shots: [{broll: 'wright'}, {broll: 'wright2', at: 'Wright'}, {broll: 'workshop', at: 'was'}, {broll: 'hug', at: 'plain'}, {broll: 'wrap', at: 'no'}]},

    {chapter: 'The ending', say: 'Spoilers now, because this is the part Doomsday needs. Loki tries to save the machine that holds time together. He goes back again and again, and it never works. So he destroys it, takes the dying timelines in his own hands, and climbs to a throne at the End of Time. The branches become a tree, shaped like Igg-drah-sill, the world tree from Norse myth. Loki sits at the centre of it. Alone.', shots: [{broll: 'control'}, {broll: 'gate', at: 'part'}, {broll: 'obDesk', at: 'needs'}, {broll: 'loomClock', at: 'save'}, {broll: 'suit', at: 'that'}, {broll: 'loomRail', at: 'time'}, {broll: 'greenBlast', at: 'together'}, {broll: 'finTable', at: 'He'}, {broll: 'scream', at: 'never'}, {image: 'still-loom', at: 'destroys'}, {image: 'still-storm', at: 'dying'}, {image: 'still-branches', at: 'climbs'}, {image: 'still-throne', at: 'tree'}, {image: 'still-final', at: 'sits'}]},

    {say: 'Before he walks out, he tells his friends, for you, for all of us. Tom Hiddleston came up with that. It goes back to the first Thor, in twenty eleven. Loki hung off a broken bridge, and told his father this.', shots: [{image: 'still-forall'}, {broll: 'ivTom', at: 'Tom'}, {image: 'portrait-tom-hiddleston', at: 'first'}, {broll: 'thorBridge', at: 'hung'}]},

    {clip: 'couldHave'},

    {say: "The first time, all he wanted was approval, from his father. The second time, he takes the throne to keep everybody else alive.", shots: [{broll: 'readBook'}, {broll: 'loomWalk', at: 'second'}, {image: 'art-loki-green', at: 'keep'}]},

    {say: 'If you are still mixing up your timelines, subscribe. I will keep the branches in order, all the way to Doomsday.', shots: [{card: 'subscribe'}, {mascot: {pose: 'thumbsUp', expression: 'wink', bubble: 'For all time'}, at: 'branches'}]},

    {chapter: 'Swing two: the cartoon', say: 'Now the other swing. The What If comics began in nineteen seventy-seven, with Spider-Man joining the Fantastic Four. The show came four weeks after the Loki finale. The Watcher looks into other universes, where one big moment went differently.', shots: [{broll: 'starlordMask'}, {image: 'comic-what-if-1', at: 'comics'}, {broll: 'ivBradley', at: 'show'}, {image: 'art-watcher', at: 'Watcher'}, {broll: 'tonyAmbush', at: 'where'}]},

    {clip: 'watcher'},

    {say: "It's okay. It's a bit of fun, and it's imaginative. Peggy Carter takes the serum, and becomes Captain Carter. Tuh-challa becomes Star-Lord, voiced by Chadwick Boseman in his final turn as the character. Doctor Strange gets a dark, tragic love story. Audiences went along. On Rotten Tomatoes, the audience score for season one is ninety-one percent. Remember that number.", shots: [{broll: 'partyThor'}, {broll: 'capsule', at: 'Peggy'}, {broll: 'carterName', at: 'Captain'}, {broll: 'tchalla2', at: 'Tuh-challa'}, {image: 'portrait-chadwick-boseman', at: 'Chadwick'}, {broll: 'strangeFall', at: 'Doctor'}, {broll: 'zombieAvengers', at: 'Audiences'}, {broll: 'yondu', at: 'Rotten'}, {card: 'numbers', items: [{value: '91%', label: 'Season one, audience'}], at: 'ninety'}]},

    {say: 'Season two came in December twenty twenty-three, weeks after Loki had already closed his story. Iron Man crashes into the Grandmaster. Happy Hogan saves Christmas. It even does Die Hard jokes.', shots: [{broll: 'peterKid'}, {broll: 'antFly', at: 'weeks'}, {broll: 'ironSakaar', at: 'Iron'}, {broll: 'ironGrand', at: 'Grandmaster'}, {broll: 'xmasTower', at: 'Happy'}, {broll: 'christmas', at: 'even'}]},

    {clip: 'dieHard'},

    {say: 'The audience score drops to sixty-two.', shots: [{card: 'numbers', items: [{value: '91%', label: 'Season one'}, {value: '62%', label: 'Season two'}]}]},

    {chapter: 'Out of ideas', say: 'Then, season three. A new head writer, Matthew Chauncey, and eight last episodes. Hulk fights giant robot Avengers. Agatha goes to Hollywood. Howard the Duck gets married.', shots: [{broll: 'threeWatchers'}, {broll: 'w3Sky', at: 'Matthew'}, {broll: 'hulk', at: 'Hulk'}, {broll: 'mechs', at: 'giant'}, {broll: 'mechs2', at: 'Avengers'}, {broll: 'agatha', at: 'Hollywood'}, {broll: 'duckSeat', at: 'Howard'}, {broll: 'duckShip', at: 'gets'}]},

    {clip: 'duck'},

    {say: "By this point, for me, it's derivative. And in this last season, it feels kind of gimmicky. ComicBookMovie wrote that it was no longer a show exploring how one small change could alter everything, with storytelling seemingly running on fumes. To be fair, Empire said it was going out on a high. Critics gave the season eighty percent. But remember the audience score. Ninety-one, then sixty-two. For season three, it is thirty-three.", shots: [{broll: 'redGuardian'}, {broll: 'western', at: 'last'}, {evidence: {kind: 'quote', text: 'No longer a show exploring how one small change could alter everything', who: 'ComicBookMovie', role: 'What If...? season three review', mark: 'one small change'}, over: 'w3Sky', at: 'ComicBookMovie'}, {evidence: {kind: 'quote', text: 'storytelling seemingly running on fumes', who: 'ComicBookMovie', role: 'What If...? season three review', mark: 'running on fumes'}, over: 'w3Sky', at: 'storytelling'}, {evidence: {kind: 'quote', text: "But if this is the end, it's going out on a high.", who: 'Empire', role: 'What If...? season three review'}, over: 'w3Storm', at: 'fair'}, {broll: 'w3Storm', at: 'Critics'}, {card: 'numbers', items: [{value: '91%', label: 'Season one'}, {value: '62%', label: 'Season two'}, {value: '33%', label: 'Season three'}], at: 'audience'}, {mascot: {pose: 'facepalm', expression: 'sad', bubble: '91 to 33'}, at: 'thirty'}]},

    {say: 'One more thing connects the two swings. The What If and Loki teams shaped that tree together. And Marvel had the What If team put it at the end of their own second season.', shots: [{broll: 'strangeVoid'}, {broll: 'ivAndrews', at: 'What'}, {image: 'still-throne', at: 'tree'}, {broll: 'kahhori', at: 'had'}]},

    {chapter: 'My take', say: 'So, my take. Loki season one, eight out of ten. A unique show for the MCU. Season two, nine point five. A solid foundation, greatly enhanced, with nice writing and moments. What If, seven overall. A bit of fun and imaginative, but by season three it ends up derivative, and kind of gimmicky.', shots: [{card: 'score', score: '8', reasons: ['Loki S1: unique for the MCU']}, {broll: 'ruins', at: 'unique'}, {broll: 'elevator', at: 'MCU'}, {card: 'score', score: '9.5', reasons: ['Loki S2: greatly enhanced', 'Nice writing and moments'], at: 'nine'}, {broll: 'jetski', at: 'moments'}, {card: 'score', score: '7', reasons: ['What If: fun, imaginative'], cons: ['Derivative by S3', 'Kind of gimmicky'], at: 'seven'}, {broll: 'western', at: 'kind'}]},

    {chapter: 'The Doomsday link', say: "Now, the homework. Loki, both seasons, is vital for Doomsday. Michael Waldron, who created the show, is one of the two writers of Doomsday. Loki is in the trailer, holding a TVA badge. SlashFilm's headline said one Marvel TV show is required viewing. This one. And Tom Hiddleston told Empire that there was no way to continue to talk about the multiverse without acknowledging Loki's position.", shots: [{broll: 'pieTable'}, {card: 'doom', lines: ['Loki: both seasons, vital', 'Waldron: co-writes Doomsday', 'In the trailer: Loki, TVA badge'], at: 'vital'}, {evidence: {kind: 'quote', text: 'The Avengers: Doomsday Trailer Makes It Clear That One Marvel TV Show Is Required Viewing', who: 'SlashFilm', role: 'headline', mark: 'Required Viewing'}, over: 'orangeRoom', at: "SlashFilm's"}, {broll: 'ivFallon', at: 'Tom'}, {evidence: {kind: 'quote', text: 'there was no way to continue to talk about the multiverse without acknowledging his position', who: 'Tom Hiddleston', role: 'to Empire', mark: 'acknowledging his position'}, over: 'lights', at: 'no'}]},

    {say: 'And What If? Not required. Watch it for fun. Two wild swings. Only one of them is holding up the multiverse.', shots: [{broll: 'partyThor'}, {broll: 'avengers88', at: 'Watch'}, {image: 'still-final', at: 'Only'}]},

    {say: "Next on the road, Spider-Man: No Way Home. If someone you know skipped the Marvel shows, send them this one. Like it, share it, subscribe, and I'll see you there.", shots: [{card: 'next'}, {card: 'outro', at: 'Like'}]},
    {hold: 22, shots: [{card: 'endscreen'}]},
  ],
};

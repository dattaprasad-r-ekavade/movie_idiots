// Road to Doomsday: Doctor Strange (2016). English long-form revisit, 1920x1080.
// Thesis episode (docs/road-to-doomsday.md, "From Guardians of the Galaxy on"): the owner's verdict, 7/10, "a modest one,
// it's nice, the visuals are good, the story might be a bit slow at the beginning, and it feels like another generic intro
// movie in the MCU", stated in the first 30 s; each chapter is evidence for it. Owner feedback (15 Nov 2026 analytics):
// viewers leave in the first minute, so the cold open makes the claim at once and the title lands before 0:30.
// Short film clips (6 s or less) from the owner's copy on a theatre screen as commentary. No countdowns or numbering.
// Facts: SOURCES below. Dialogue timecodes from projects/series/_transcripts/doctor-strange.srt, refined with
// word-level timings (win.py); confirm with frame grabs. Doctor Strange in Doomsday is "reported", not confirmed.
import type {Episode} from '../types';

const WEB = 'D:/Projects/video-editor/projects/series/doctor-strange/web';
const DS = 'D:/Movies/MCU/Doctor Strange (2016).mkv';

export const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/Doctor_Strange_(2016_film)', note: 'Directed by Scott Derrickson; written by Jon Spaihts, Derrickson and C. Robert Cargill; Benedict Cumberbatch as Strange; the 14th MCU film, Phase Three. Development: a script dated 21 January 1986 by Bob Gale for New World Pictures; Wes Craven signed in December 1992; David S. Goyer scripts (1995, 2001); Paramount acquired it for Marvel Studios in April 2005; Guillermo del Toro and Neil Gaiman pitched a version in 2007. June 2014: Derrickson chosen; he wrote a 12-page scene (Strange and an assailant fighting in the astral plane while a doctor tries to save his body), illustrated it with his own concept art, storyboards and an animatic, and presented it in a 90-minute pitch that cost him an "obnoxious amount" of his own money; Marvel told him more people had lobbied to direct Doctor Strange than any of their other films; eight meetings; Marvel bought the scene and it became one of the main set pieces. Casting: Marvel, Derrickson and Spaihts all envisioned Cumberbatch; at Comic-Con 2014 he said he could not accept because of other commitments; Joaquin Phoenix entered talks, which ended in October 2014; Cumberbatch cast in December 2014; Marvel changed the production schedule to fit his commitments and the release moved from July to November 2016. Strange: Cumberbatch said the film is "about him going from a place where he thinks he knows it all to realizing he knows nothing"; spell gestures "balletic" and "very dynamic", finger-tutting help from dancer JayFunk; spirituality has mattered to him since a gap year teaching English at a Tibetan Buddhist monastery in Darjeeling, India. Cumberbatch also plays Dormammu, uncredited: he suggested it to Derrickson, provided motion-capture reference, and his voice was blended with another actor\'s. Kaecilius: Derrickson admitted Marvel\'s villains are often criticized and MCU films give little time to antagonists. Filming began in Nepal on 4 November 2015 under the working title Checkmate; many scouted locations were destroyed by the April 2015 earthquake, and Derrickson and Cumberbatch felt that was "all the more reason to shoot there"; Longcross Studios in Surrey from 11 November; 21 sets built there, including a Hong Kong street "complete with over 80 neon signs and a giant roof to keep the rain out"; Lamborghini provided six Huracáns, one wrecked during filming; the crash was filmed at Northfleet, Kent; wrapped in New York City on 3 April 2016. Cinematographer Ben Davis called it Marvel\'s Fantasia. Feige: the visuals needed "to be a Ditko/Kubrick/Miyazaki/The Matrix mind-trip"; Doctor Strange is the "doorway" into the supernatural side of the MCU; Derrickson: the early comics "broke open the Marvel comic book universe into the Marvel multiverse". Visual effects: ILM, Method, Framestore, Lola, Luma and others, 1,450 effects shots; ILM did the folding Manhattan mirror sequence (about 200 shots) and the Hong Kong time fight (150); Framestore made the Cloak of Levitation because of its work on Rocket; influences: Ditko and Lee comics, surrealist art, M. C. Escher, fractal videos from YouTube and the game Monument Valley; the mirror chase takes Inception "to the Nth degree" ("But I certainly owe something to that movie"); the climax subverts the city-fight trope, the villain beaten by an intelligent use of power rather than "which CGI thing can hit the other CGI thing harder". Taika Waititi wrote and filmed the Strange and Thor scene for Thor: Ragnarok; Marvel added it as the mid-credits scene. Stan Lee\'s cameo was directed by James Gunn on the set of Guardians of the Galaxy Vol. 2. Score: Michael Giacchino. Box office: $85.1 million US opening weekend; $677.8 million worldwide; by 27 November 2016 the biggest single-character introduction film in the MCU. Reception: CinemaScore "A"; Peter Debruge (Variety): "Marvel\'s most satisfying entry since Spider-Man 2"; Angelica Jade Bastién (RogerEbert.com): "Underneath all of its improvements, the core narrative is something we\'ve seen countless times."; Adam Graham (The Detroit News): "Doctor Strange is a fine introduction, but by the end, you\'re not sad to be headed for the door." Academy Award nomination, Best Visual Effects. Plot: neurosurgeon Strange loses the use of his hands in a car crash; experimental surgeries fail; Pangborn sends him to Kamar-Taj; the Ancient One shows him the astral plane and the Mirror Dimension; Kaecilius serves Dormammu; the Ancient One dies; Strange traps himself and Dormammu in a time loop until Dormammu leaves Earth; the Eye of Agamotto holds an Infinity Stone; post-credits, Mordo takes Pangborn\'s power because Earth has "too many sorcerers". Sequel: Doctor Strange in the Multiverse of Madness (May 2022), directed by Sam Raimi.'},
  {url: 'https://www.boxofficemojo.com/title/tt1211837/', note: 'Domestic opening $85,058,311; worldwide $677,796,833 (all releases); budget $165,000,000.'},
  {url: 'https://www.rottentomatoes.com/m/doctor_strange_2016', note: 'Tomatometer 89% (385 reviews). Critics Consensus: "Doctor Strange artfully balances its outré source material against the blockbuster constraints of the MCU, delivering a thoroughly entertaining superhero origin story in the bargain."'},
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Doomsday', note: 'Premise: "amidst the collapse of the multiverse"; Robert Downey Jr. as Victor von Doom / Doctor Doom; "Actors reported to appear include Benedict Cumberbatch as Dr. Stephen Strange", citing Business Insider (29 January 2025): "Benedict Cumberbatch says he was wrong about Doctor Strange not appearing in the next \'Avengers\' movie: \'Don\'t ever believe anything I say\'".'},
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Infinity_War', note: 'Ebony Maw and Proxima Midnight\'s team come "to retrieve the Time Stone from Strange"; Strange later "offers the Time Stone in exchange for sparing Stark\'s life".'},
  {url: 'https://www.youtube.com/watch?v=RUo4GQsnkHc', note: 'Footage: Marvel Entertainment, "Universes Within" featurette (Steve Ditko comic art, Kevin Feige, Scott Derrickson).'},
  {url: 'https://www.youtube.com/watch?v=3ZuLmJZfDA0', note: 'Footage: Marvel Entertainment, "Inside the Magic" featurette.'},
  {url: 'https://www.youtube.com/watch?v=2e-X_VYzHyY', note: 'Footage: Marvel UK, Doctor Strange featurette (Kathmandu aerials, cast interviews).'},
  {url: 'https://www.youtube.com/watch?v=Lt-U_t2pUHI', note: 'Thumbnail: frame from Marvel Entertainment, "Marvel\'s Doctor Strange Teaser Trailer".'},
  {url: 'https://www.youtube.com/watch?v=HSzx-zryEgM', note: 'Thumbnail: frame from Marvel Entertainment, "Doctor Strange Official Trailer 2".'},
  {url: 'https://www.youtube.com/watch?v=X1aFkAkFASk', note: 'Footage: Marvel Entertainment, Avengers: Doomsday special look.'},
];

export const episode: Episode = {
  slug: 'doctor-strange',
  film: 'Doctor Strange',
  year: 2016,
  title: 'Doctor Strange (2016): Beautiful Magic, Familiar Story | Road to Doomsday',
  source: DS,
  next: 'Guardians of the Galaxy Vol. 2',
  sources: SOURCES,
  musicCredit: '"Pahadi Winter", original music made for Movie Idiots. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0). Orchestral samples: VSCO 2 Community Edition by Versilian Studios and Simon Dalzell.',
  youtube: {
    hi: {title: 'Doctor Strange (2016): शानदार magic, जानी-पहचानी कहानी | Road to Doomsday', description: 'एक शहर मुड़कर अपने ऊपर गिरता है, एक जादूगर समय को उल्टा चलाता है, और नीचे वही origin story जो हम पहले देख चुके हैं। मेरे हिसाब से Doctor Strange एक modest film है: अच्छी है, visuals शानदार हैं, पर शुरुआत थोड़ी धीमी है और ये MCU की एक और generic intro movie लगती है। इस video में: Scott Derrickson का अपनी जेब से दिया pitch, Marvel ने Cumberbatch के लिए release क्यों खिसकाई, Nepal में shooting, पूरी कहानी कुछ minute में, वो ending जो template तोड़ती है, मेरा honest review (7/10), और कैसे Strange का रास्ता Doomsday तक जाता है।'},
    description: "A city folds in on itself, a sorcerer runs time backwards, and underneath it all sits an origin story we've seen before. My verdict: seven out of ten. It's a modest one. It's nice, the visuals are good, but the story is a bit slow at the beginning and it feels like another generic intro movie in the MCU. This revisit makes the case: the pitch Scott Derrickson paid for himself, why Marvel moved the release for Benedict Cumberbatch, shooting in Nepal, the whole story in a few minutes, the ending that breaks the template, my honest review (7/10), and how Strange's road leads to Doomsday.",
    hashtags: ['DoctorStrange', 'Marvel', 'RoadToDoomsday'],
    tags: ['doctor strange', 'doctor strange review', 'doctor strange 2016', 'benedict cumberbatch', 'scott derrickson', 'tilda swinton ancient one', 'mirror dimension', 'dormammu', 'dormammu i have come to bargain', 'eye of agamotto', 'kamar-taj', 'steve ditko', 'mcu phase 3', 'mcu origin story', 'mcu in order', 'mcu rewatch before doomsday', 'road to doomsday', 'avengers doomsday', 'doctor strange doomsday', 'marvel history'],
  },
  clips: {
    // Dialogue (word-level timings from win.py; confirm with frame grabs)
    giftShop: {from: '00:31:24.20', to: '00:31:28.20', line: 'Have you seen that before in a gift shop? / Nope.'},
    silenceEgo: {from: '00:41:26.10', to: '00:41:32.05', line: 'Surrender, Stephen. Silence your ego, and your power will rise.'},
    beyonce: {from: '00:43:48.10', to: '00:43:54.00', line: "Books on astral projection. / You're not ready for that. / Try me, Beyoncé."},
    misterDoctor: {from: '01:14:15.30', to: '01:14:21.20', line: 'It is Doctor Strange. Not Master Strange, not Mister Strange.'},
    bargain: {from: '01:37:51.90', to: '01:37:55.60', line: "Dormammu, I've come to bargain."},
    everyoneLives: {from: '01:38:37.10', to: '01:38:43.10', line: "But everyone on Earth will live. / But you will suffer. / Pain's an old friend."},
    tooMany: {from: '01:54:35.60', to: '01:54:40.40', line: 'Too many sorcerers.'},
    // B-roll (film)
    surgeon: {from: '00:05:00.00', to: '00:05:05.00', broll: true},
    surgery: {from: '00:07:00.00', to: '00:07:05.00', broll: true},
    corridor: {from: '00:08:56.00', to: '00:09:02.00', broll: true},
    nightDrive: {from: '00:10:58.00', to: '00:11:03.00', broll: true},
    hospitalBed: {from: '00:12:40.00', to: '00:12:46.00', broll: true},
    xray: {from: '00:14:38.00', to: '00:14:43.00', broll: true},
    shakingHand: {from: '00:15:00.50', to: '00:15:05.50', broll: true},
    pangborn: {from: '00:19:38.00', to: '00:19:42.30', broll: true},
    kathmandu: {from: '00:21:18.00', to: '00:21:24.00', broll: true},
    templeStreet: {from: '00:21:58.00', to: '00:22:04.00', broll: true},
    ancientOne: {from: '00:25:18.00', to: '00:25:24.00', broll: true},
    astralFall: {from: '00:29:00.00', to: '00:29:05.00', broll: true},
    multiverse: {from: '00:30:38.00', to: '00:30:44.00', broll: true},
    tunnel: {from: '00:31:00.00', to: '00:31:05.00', broll: true},
    nepalRoofs: {from: '00:34:18.00', to: '00:34:24.00', broll: true},
    mandala: {from: '00:34:58.00', to: '00:35:04.00', broll: true},
    library: {from: '00:37:38.00', to: '00:37:44.00', broll: true},
    sparring: {from: '00:40:18.00', to: '00:40:24.00', broll: true},
    everest: {from: '00:41:38.00', to: '00:41:43.40', broll: true},
    apple: {from: '00:50:18.00', to: '00:50:24.00', broll: true},
    sanctum: {from: '00:55:18.00', to: '00:55:24.00', broll: true},
    cloakSave: {from: '01:00:38.00', to: '01:00:44.00', broll: true},
    kaecilius: {from: '01:03:00.00', to: '01:03:06.00', broll: true},
    astralHospital: {from: '01:06:58.00', to: '01:07:04.00', broll: true},
    mirrorRun: {from: '01:18:38.00', to: '01:18:44.00', broll: true},
    mirrorFold: {from: '01:19:18.00', to: '01:19:24.00', broll: true},
    kaleidoscope: {from: '01:20:18.00', to: '01:20:24.00', broll: true},
    ancientFarewell: {from: '01:25:18.00', to: '01:25:24.00', broll: true},
    hongKong: {from: '01:28:38.00', to: '01:28:44.00', broll: true},
    hongKongRuin: {from: '01:31:58.00', to: '01:32:04.00', broll: true},
    timeReverse: {from: '01:34:18.40', to: '01:34:24.00', broll: true},
    darkDimension: {from: '01:36:18.00', to: '01:36:24.00', broll: true},
    dormammu: {from: '01:37:38.00', to: '01:37:44.00', broll: true},
    loop: {from: '01:38:58.00', to: '01:39:04.00', broll: true},
    mordoLeaves: {from: '01:41:58.00', to: '01:42:03.70', broll: true},
    eyeReturned: {from: '01:43:18.00', to: '01:43:24.00', broll: true},
    watch: {from: '01:44:38.00', to: '01:44:44.00', broll: true},
    thorTea: {from: '01:46:41.00', to: '01:46:46.70', broll: true},
    // B-roll (official Marvel videos)
    ditkoCover: {from: '00:00:08.60', to: '00:00:12.90', broll: true, source: `${WEB}/RUo4GQsnkHc.mp4`},
    ditkoSwirl: {from: '00:00:42.15', to: '00:00:45.60', broll: true, source: `${WEB}/RUo4GQsnkHc.mp4`},
    derricksonTalk: {from: '00:00:17.40', to: '00:00:19.80', broll: true, source: `${WEB}/RUo4GQsnkHc.mp4`},
    feigeTalk: {from: '00:00:52.00', to: '00:00:53.80', broll: true, source: `${WEB}/RUo4GQsnkHc.mp4`},
    cumberbatchTalk: {from: '00:00:14.90', to: '00:00:17.40', broll: true, source: `${WEB}/2e-X_VYzHyY.mp4`},
    kathmanduAerial: {from: '00:00:38.75', to: '00:00:41.80', broll: true, source: `${WEB}/2e-X_VYzHyY.mp4`},
    doomReveal: {from: '00:01:37.00', to: '00:01:41.40', broll: true, source: 'D:/Projects/video-editor/projects/series/avengers-age-of-ultron/web/X1aFkAkFASk.mp4'},
  },
  beats: [
    // Cold open: the claim and the most famous line in the first 15 s, the title before 0:30, the plan line by 0:45
    {chapter: 'Cold open', say: "New York folds in half. A sorcerer runs time backwards. And the final boss gets beaten by one sentence.", shots: [{broll: 'mirrorRun'}, {broll: 'timeReverse', at: 'sorcerer'}, {broll: 'dormammu', at: 'final'}]},
    {clip: 'bargain'},
    {say: "So why does the story feel like one we've already seen? My verdict: seven out of ten. It's a modest one. It's nice, and the visuals are good. But the start is a bit slow, and it feels like another generic intro movie. Doctor Strange.", shots: [{mascot: {pose: 'think', expression: 'skeptic', bubble: 'Seen this before?'}}, {image: 'poster-theatrical', at: 'verdict'}, {broll: 'corridor', at: 'start'}, {card: 'title', at: 'Doctor'}]},
    {say: "The visuals took thirty years and a director's own money. The story took one old template. Let's look at both, and then the ending that breaks it.", shots: [{broll: 'astralFall'}, {broll: 'ditkoSwirl', at: 'story'}, {broll: 'loop', at: 'ending'}]},

    // Evidence 1: the visuals are good, and someone fought for them
    {chapter: 'The look one director paid for', say: "Start with the good part, because the visuals are good. Marvel told Scott Derrickson that more people had lobbied to direct this film than any other Marvel movie. Derrickson wanted it more than anyone.", shots: [{broll: 'mirrorRun'}, {image: 'portrait-scott-derrickson', caption: 'Scott Derrickson', at: 'Scott'}, {broll: 'everest', at: 'lobbied'}, {broll: 'derricksonTalk', at: 'wanted'}]},
    {say: "So he wrote a twelve-page fight scene on the astral plane, drew concept art, paid for storyboards and an animatic, and pitched it for ninety minutes. In his words, it cost him an obnoxious amount of his own money. It took eight meetings. Marvel bought the scene, and it's in the movie.", shots: [{broll: 'astralHospital'}, {card: 'numbers', at: 'twelve-page', items: [{value: '12', label: 'page scene'}, {value: '90', label: 'minute pitch'}, {value: '8', label: 'meetings'}]}, {mascot: {pose: 'facepalm', expression: 'shock', bubble: 'His own money!'}, at: 'obnoxious'}, {image: 'ds-still-astral-push', at: 'Marvel'}]},
    {say: "Before him, the film had spent thirty years failing to get made. The first script is dated nineteen eighty-six. Wes Craven signed on. Guillermo del Toro and Neil Gaiman pitched their own version. None of them happened.", shots: [{broll: 'ditkoCover'}, {card: 'steps', at: 'first', title: 'The long road to the screen', items: [{year: '1986', text: 'First script, by Bob Gale'}, {year: '1992', text: 'Wes Craven signs on'}, {year: '2005', text: 'Rights go to Marvel Studios'}, {year: '2007', text: 'Del Toro and Gaiman pitch'}]}, {mascot: {pose: 'shrug', expression: 'sad', bubble: 'Thirty years!'}, at: 'None'}]},
    {say: "The look started with the comics. Kevin Feige wanted a mind trip, part Steve Ditko, part Kubrick, part Miyazaki, part The Matrix. Derrickson added Escher, surrealist art, and even the phone game Monument Valley.", shots: [{broll: 'ditkoSwirl'}, {broll: 'feigeTalk', at: 'Kevin'}, {broll: 'tunnel', at: 'part'}, {image: 'ds-still-folding-city', at: 'Escher'}]},
    {say: "Watch the mirror chase. Derrickson admits he owes something to Inception, but he wanted to take it to the enth degree. Industrial Light and Magic built about two hundred shots just for folding Manhattan. The whole film has fourteen hundred and fifty effects shots, and it earned an Oscar nomination.", shots: [{broll: 'kaleidoscope'}, {image: 'ds-still-mirror-city', at: 'Inception'}, {broll: 'mirrorRun', at: 'Industrial'}, {card: 'numbers', at: 'whole', items: [{value: '1,450', label: 'effects shots'}, {value: '~200', label: 'shots of folding Manhattan'}]}, {broll: 'astralFall', at: 'Oscar'}]},
    {clip: 'giftShop'},
    {say: "Even the cape gets a personality. Framestore animated the Cloak of Levitation, and got the job because they'd built Rocket the raccoon.", shots: [{image: 'ds-still-cloak'}, {broll: 'cloakSave', at: 'Framestore'}, {mascot: {pose: 'point', expression: 'happy', bubble: 'Best supporting cape'}, at: 'Rocket'}]},

    // Evidence 2: the slow start
    {chapter: 'Why the start drags', say: "Now the problem. The magic you came for takes its time. For the first twenty minutes, this is a hospital drama about a rich, arrogant surgeon.", shots: [{broll: 'surgeon'}, {broll: 'surgery', at: 'magic'}, {broll: 'corridor', at: 'hospital'}]},
    {say: "Cumberbatch says the film is about a man who thinks he knows it all, realizing he knows nothing. Fair. But we spend a long time with the know-it-all.", shots: [{broll: 'cumberbatchTalk'}, {broll: 'xray', at: 'realizing'}, {mascot: {pose: 'shrug', expression: 'skeptic'}, at: 'But'}]},
    {say: "The crash comes next. Lamborghini gave the production six cars, and the crew wrecked one of them. Strange wakes up with ruined hands, and spends his money on surgeries that fail.", shots: [{broll: 'nightDrive'}, {mascot: {pose: 'facepalm', expression: 'shock', bubble: 'One Lamborghini down'}, at: 'wrecked'}, {broll: 'hospitalBed', at: 'Strange'}, {broll: 'shakingHand', at: 'spends'}]},
    {say: "Only when a man who walked again sends him to Nepal does the movie wake up. Parts of it were shot for real in Kathmandu, months after the earthquake had destroyed many of the places they scouted. The director and his star said that was all the more reason to go.", shots: [{broll: 'pangborn'}, {broll: 'kathmanduAerial', at: 'Nepal'}, {image: 'ds-on-set-kathmandu', at: 'Kathmandu'}, {broll: 'templeStreet', at: 'director'}]},

    // Evidence 3: the generic part
    {chapter: 'An origin we have seen', say: "Here's why it feels generic. A rich, arrogant genius is broken, is humbled by a teacher, learns a new power, and saves the day. Swap the cape for a metal suit, and you're halfway to Iron Man.", shots: [{broll: 'kathmandu'}, {broll: 'ancientOne', at: 'humbled'}, {broll: 'mandala', at: 'learns'}, {mascot: {pose: 'point', expression: 'wink', bubble: 'Iron Man with a cape?'}, at: 'Swap'}]},
    {clip: 'silenceEgo'},
    {say: "Critics noticed too. At RogerEbert dot com, Angelica Jade Bastién wrote that under all its improvements, the core story is something we've seen countless times. The Detroit News called it a fine introduction, but said by the end, you're not sad to be headed for the door.", shots: [{broll: 'sparring'}, {image: 'ds-still-ancient-one', at: 'Angelica'}, {broll: 'everest', at: 'Detroit'}]},
    {say: "The villain doesn't help. Mads Mikkelsen's Kaecilius mostly opens the door for something bigger. Even Derrickson admitted that Marvel villains get criticized, and that these films give them little time.", shots: [{broll: 'kaecilius'}, {image: 'ds-key-art-cast', at: 'opens'}, {broll: 'kaecilius', at: 'Derrickson'}]},
    {say: "What saves the middle is the cast. Marvel wanted Cumberbatch so badly that it moved filming around his schedule, and pushed the release from July to November. Benedict Wong gets the best joke.", shots: [{image: 'ds-cast-sdcc-2016'}, {image: 'portrait-benedict-cumberbatch', caption: 'Benedict Cumberbatch', at: 'Cumberbatch'}, {card: 'numbers', at: 'pushed', items: [{value: 'July → Nov', label: 'release moved for Cumberbatch'}]}, {broll: 'library', at: 'Wong'}]},
    {clip: 'beyonce'},
    {say: "Cumberbatch had a personal link to this world. Before he was famous, he spent a gap year teaching English at a monastery in Darjeeling, here in India. For the spells, a dancer called Jay Funk taught him finger tutting. He called the moves balletic.", shots: [{image: 'portrait-benedict-cumberbatch', caption: 'Benedict Cumberbatch'}, {broll: 'cumberbatchTalk', at: 'monastery'}, {broll: 'mandala', at: 'spells'}, {image: 'ds-key-art-hand', at: 'balletic'}]},
    {say: "He's having fun with the ego, too. Even after he learns magic, he still wants the title.", shots: [{broll: 'sanctum'}, {image: 'ds-still-window', at: 'learns'}]},
    {clip: 'misterDoctor'},

    // Mid-roll CTA
    {say: "If this rewatch is doing its job, subscribe and tap the bell. The road to Doomsday has plenty of stops left.", shots: [{card: 'subscribe'}]},

    // Evidence 4: where it breaks the template
    {chapter: 'The ending that breaks the template', say: "To be fair, the ending is where the movie tries something new. Most Marvel finales are a fight over a city and a hole in the sky. Derrickson wanted to subvert that. He didn't want to show which CGI thing can hit the other CGI thing harder.", shots: [{broll: 'hongKongRuin'}, {broll: 'timeReverse', at: 'Most'}, {mascot: {pose: 'present', expression: 'happy', bubble: 'No sky beam!'}, at: 'subvert'}, {broll: 'darkDimension', at: 'CGI'}]},
    {say: "The finale even starts on a street that isn't real. That Hong Kong street was a set in Surrey, England, with more than eighty neon signs and a roof to keep the rain out.", shots: [{broll: 'hongKong'}, {card: 'numbers', at: 'Surrey', items: [{value: '80+', label: 'neon signs on a set in England'}]}, {broll: 'mordoLeaves', at: 'roof'}]},
    {say: "Strange flies into the Dark Dimension and makes the bargain we heard at the start. He traps himself and Dormammu in a time loop. He dies, over and over, until the villain gives up.", shots: [{broll: 'dormammu'}, {broll: 'loop', at: 'traps'}, {image: 'ds-still-eye', at: 'dies'}]},
    {clip: 'everyoneLives'},
    {say: "Here's a twist: that giant face is partly Cumberbatch too. He suggested he play Dormammu, gave the motion-capture reference, and his voice was mixed with another actor's. The hero wins with his brain, not his fists. For a few minutes, it plays by different rules.", shots: [{broll: 'darkDimension'}, {mascot: {pose: 'thumbsUp', expression: 'wink', bubble: 'Double role!'}, at: 'suggested'}, {broll: 'eyeReturned', at: 'hero'}, {image: 'ds-still-window-back', at: 'few'}]},

    // My take
    {chapter: 'My take', say: "So, my take. Doctor Strange is a modest one. It's nice, and the visuals are good. But the story is a bit slow at the beginning, and it feels like another generic intro movie in the MCU. My score: seven out of ten.", shots: [{image: 'ds-key-art-mandala-face'}, {broll: 'apple', at: 'visuals'}, {mascot: {pose: 'shrug', expression: 'neutral', bubble: 'Nice, not new'}, at: 'generic'}, {card: 'score', at: 'score', score: '7', reasons: ['A modest one, and nice', 'The visuals are good'], cons: ['A bit slow at the beginning', 'Another generic intro movie']}]},

    // What happened next and Doomsday
    {chapter: 'What happened next', say: "Generic or not, it worked. It opened to eighty-five million dollars in North America, and made about six hundred and seventy-eight million worldwide. By the end of that November, it was the biggest single-hero introduction Marvel had made. Eighty-nine percent of critics on Rotten Tomatoes liked it, and audiences gave it an A.", shots: [{broll: 'hongKong'}, {card: 'numbers', at: 'eighty-five', items: [{value: '$85.1M', label: 'North America opening'}, {value: '$677.8M', label: 'worldwide'}]}, {image: 'ds-key-art-cast', at: 'biggest'}, {card: 'numbers', at: 'Eighty-nine', items: [{value: '89%', label: 'Rotten Tomatoes'}, {value: 'A', label: 'CinemaScore'}]}]},
    {say: "The end scenes reach outward. Taika Waititi shot the first one for Thor Ragnarok, with Strange offering Thor a cup of tea. In the second, Mordo turns on the sorcerers.", shots: [{broll: 'thorTea'}, {mascot: {pose: 'present', expression: 'happy', bubble: 'Tea, Thor?'}, at: 'cup'}, {broll: 'mordoLeaves', at: 'second'}]},
    {clip: 'tooMany'},
    {say: "One more thing: the green Eye of Agamotto holds an Infinity Stone. Keep that in mind, because Thanos will.", shots: [{broll: 'apple'}, {image: 'ds-still-eye', at: 'Infinity'}, {mascot: {pose: 'think', expression: 'skeptic', bubble: 'Uh oh'}, at: 'Thanos'}]},
    {say: "Feige called this film the doorway to the supernatural side of Marvel. Derrickson pointed out that the early Doctor Strange comics broke the Marvel universe open into a multiverse. Six years later, Sam Raimi's sequel put it in the title: Multiverse of Madness.", shots: [{image: 'portrait-kevin-feige', caption: 'Kevin Feige'}, {broll: 'multiverse', at: 'Derrickson'}, {broll: 'ditkoSwirl', at: 'broke'}, {broll: 'tunnel', at: 'Sam'}]},
    {say: "Which brings us to Doomsday, with Robert Downey Junior as Doctor Doom, and the multiverse collapsing. Cumberbatch is reported to be in it. He once said Strange wasn't, then admitted he was wrong, and said don't ever believe anything he says.", shots: [{broll: 'doomReveal'}, {card: 'doom', at: 'multiverse', lines: ['Downey returns as Doom', 'The multiverse collapses', 'Strange returns?', 'Reported, not confirmed']}, {mascot: {pose: 'facepalm', expression: 'wink', bubble: 'Classic Strange'}, at: 'admitted'}]},
    {say: "Next up, Guardians of the Galaxy Volume Two. Stan Lee's cameo here was shot on that movie's set, by James Gunn.", shots: [{broll: 'watch'}, {card: 'next', at: 'Guardians'}]},
    {say: "If it's a seven for you too, share this with the friend who still says Mister Strange. See you down the road.", shots: [{card: 'outro'}]},
    {hold: 32, shots: [{card: 'endscreen'}]},
  ],
};

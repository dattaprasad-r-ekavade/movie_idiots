// Road to Doomsday: Captain America: Civil War (2016). English long-form revisit, 1920x1080.
// Thesis episode (docs/road-to-doomsday.md, "From Guardians of the Galaxy on"): the owner's verdict, 9/10, in the
// owner's own words, stated in the first 30 s; each chapter is evidence for it. Short film clips (6 s or less) from the
// owner's copy on a theatre screen as commentary. No countdowns, dates or numbering. Facts: SOURCES below.
// Spider-Man (Tom Holland) in Doomsday is unconfirmed: the script says so and claims nothing more.
import type {Episode} from '../types';

const WEB = 'D:/Projects/video-editor/projects/series/captain-america-civil-war/web';
const CACW = 'D:/Movies/MCU/Captain America - Civil War (2016).mkv';

export const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/Captain_America:_Civil_War', note: 'Directed by Anthony and Joe Russo, screenplay by Christopher Markus and Stephen McFeely; first film of Phase Three. The film borrows concepts from the 2006-07 "Civil War" comic storyline by Mark Millar. Executives reportedly objected to Captain America and Iron Man fighting at the end; Feige backed the Russos and Walt Disney Studios chairman Alan F. Horn supported them. Boseman\'s Black Panther announced October 2014, ahead of his solo film; Daniel Brühl joined November 2014, revealed as Zemo in April 2015; Sony-Marvel Spider-Man licensing deal reached February 2015; Tom Holland screen-tested at the end of May 2015 and was cast in June; Holland signed for three Spider-Man films and three other films; Ryan Coogler contributed dialogue to the Black Panther scenes during reshoots; Hope van Dyne cut so Marvel could save her for later. Principal photography began 27 April 2015 at Pinewood Atlanta Studios, Fayette County, Georgia, under the working title Sputnik; Atlanta Civic Center served as the Lagos lab and doubled for MIT; Germany from early August 2015: Berlin (Olympiastadion, Potsdamer Platz, ICC, Messe Berlin), Leipzig/Halle Airport in Schkeuditz, Babelsberg Studio; additional filming in Puerto Rico and Norway. Joe Russo: about 15 minutes, the Leipzig/Halle Airport battle, shot with IMAX digital 2D cameras, customised Arri Alexa 65s, the first film to use them. Nearly 20 VFX studios incl. ILM, Method and Luma; VFX supervisor Russell Earl said about 99% of what was shot for the airport scene was replaced. Score by Henry Jackman. Budget $250 million; 147 minutes. Opening weekend US/Canada $179.1 million; worldwide $1.153 billion; highest-grossing film of 2016; first 2016 film to pass $400 million domestically. A. O. Scott (The New York Times), a backhanded compliment: it "does not in any way transcend the conventions of the genre", and "It succeeds because it doesn\'t really try." Rotten Tomatoes 90%; CinemaScore "A". Justin Chang (Variety): "the most mature and substantive picture to have yet emerged from the Marvel Cinematic Universe"; Robbie Collin (The Daily Telegraph): "This is the cinematic superhero showdown you\'ve dreamt of since childhood"; Stephen Whitty (New York Daily News): "a supersized Avengers picture—overstuffed to bursting". Plot: brainwashed Bucky intercepts a car carrying super-soldier serum; Lagos, Rumlow (Crossbones), Wanda\'s blast kills Wakandan aid workers; Ross presents the Sokovia Accords, Stark for oversight, Rogers against; Zemo kills Barnes\'s old Hydra handler and takes the trigger-word book; Vienna bombing kills King T\'Chaka, footage implicates Bucky, T\'Challa vows revenge; Bucharest chase; Zemo as psychiatrist triggers Bucky in Berlin; Rogers recruits Wanda, Barton and Lang; Stark recruits Peter Parker (Spider-Man); airport battle, Vision accidentally downs Rhodes (partially paralysed), Romanoff lets Rogers and Bucky go, the others jailed in the Raft; Stark learns Bucky was framed, follows to Siberia, T\'Challa follows; Zemo shows footage of Bucky killing Stark\'s parents; Stark destroys Bucky\'s arm, Rogers disables Stark\'s armour and leaves the shield; T\'Challa stops Zemo\'s suicide; Stark gives Rhodes braces; Rogers breaks his allies out of the Raft. Mid-credits: Bucky given asylum in Wakanda, chooses cryogenic sleep. Post-credits: Parker with the web-shooters Stark built. Saturn Award for Tom Holland (Best Performance by a Younger Actor).'},
  {url: 'https://slashfilm.com/kevin-feige-ike-perlmutter-civil-war', note: 'Angie Han, /Film, citing The Hollywood Reporter: "Perlmutter and the Marvel Creative Committee" tried to "scale down" Civil War; a cast that large "comes with a correspondingly large budget"; Perlmutter\'s frugality "almost led to Iron Man being cut out" of the film; Feige "considered leaving Marvel altogether before Disney CEO Bob Iger agreed to change the corporate structure" so Feige no longer answered to Perlmutter; THR reported the film\'s nickname "Avengers 2.5".'},
  {url: 'https://www.hollywoodreporter.com/heat-vision/marvels-civil-war-why-kevin-820147', note: 'Original THR report on the Feige/Perlmutter Civil War dispute (wording taken from the /Film summary above).'},
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Doomsday', note: 'Directed by Anthony and Joe Russo; written by Stephen McFeely and Michael Waldron. Cast incl. Robert Downey Jr. as Doctor Doom, Chris Evans as Steve Rogers (narrated as "reported"), Anthony Mackie as Sam Wilson / Captain America, Sebastian Stan as Bucky Barnes, Paul Rudd as Scott Lang, Letitia Wright as Shuri / Black Panther. Tom Holland only "reported to appear" with "citation needed": not confirmed, narrated as not confirmed.'},
  {url: 'https://en.wikipedia.org/wiki/Thunderbolts*', note: 'Sebastian Stan as Bucky Barnes, de facto leader of the Thunderbolts; the team is revealed as the "New Avengers"; director Jake Schreier said the post-credits scene was filmed on the Avengers: Doomsday set by the Russo brothers.'},
  {url: 'https://en.wikipedia.org/wiki/Doctor_Strange_(2016_film)', note: 'Next film on the road: Doctor Strange (2016). No facts narrated beyond the title.'},
  {url: 'https://en.wikiquote.org/wiki/Captain_America:_Civil_War', note: 'Dialogue wording for the clips (checked against the film\'s English transcript): Rogers, "Tony, someone dies on your watch, you don\'t give up"; Stark, "Underoos!"; Siberia, "He\'s my friend." / "So was I." (from the film transcript, not on Wikiquote) and "I can do this all day."; T\'Challa to Zemo, "Vengeance has consumed you" and "The living are not done with you yet"; on the Raft, Ross tells Zemo he saw his plan fail "so spectacularly", and Zemo answers "Did it?"; in Wakanda, "If they find out he\'s here, they\'ll come for him" / "Let them try."'},
  {url: 'https://www.youtube.com/watch?v=43NWzay3W4s', note: 'Footage: Marvel Entertainment, "The Civil War Begins - 1st Trailer for Marvel\'s Captain America: Civil War".'},
  {url: 'https://www.youtube.com/watch?v=dKrVegVI0Us', note: 'Footage: Marvel Entertainment, "Marvel\'s Captain America: Civil War - Trailer 2".'},
  {url: 'https://www.youtube.com/watch?v=8K5QY8X91vI', note: 'Footage: Marvel Entertainment, "Brothers in Arms" featurette.'},
  {url: 'https://www.youtube.com/watch?v=X1aFkAkFASk', note: 'Footage: Marvel Entertainment, Avengers: Doomsday special look.'},
];

export const episode: Episode = {
  slug: 'captain-america-civil-war',
  film: 'Captain America: Civil War',
  year: 2016,
  title: 'Captain America: Civil War (2016): The Real Avengers 2? | Road to Doomsday',
  source: CACW,
  next: 'Doctor Strange',
  sources: SOURCES,
  youtube: {
    hi: {title: 'Captain America: Civil War (2016): असली Avengers 2? | Road to Doomsday', description: 'Captain America बनाम Iron Man, बीच में Wakanda का नया राजा और एक नया Spider-Man। मेरे हिसाब से Avengers 2 को ऐसा ही होना चाहिए था, कुछ लोग तो इसे Avengers 2.5 भी कहते हैं। Stakes बड़े, fights बड़ी, और असली villain पूरी तरह काम करता है। इस video में: Black Panther और Spider-Man की entry, airport की लड़ाई, film के पीछे Marvel की अपनी लड़ाई, कुछ minute में पूरी कहानी, मेरा honest review (9/10), और कैसे यहाँ से रास्ता Doomsday तक जाता है।'},
    description: "Captain America against Iron Man, with a new king from Wakanda and a brand-new Spider-Man caught in the middle. My verdict: this is what Avengers 2 should have been (some call it Avengers 2.5). Big stakes, big fights, and a real villain who works so well. This revisit makes the case: Black Panther's and Spider-Man's first appearances, the airport battle, the fight at Marvel behind the film, the whole story in a few minutes, my honest review (9/10), and how the road leads from here to Doomsday.",
    hashtags: ['CivilWar', 'Marvel', 'RoadToDoomsday'],
    tags: ['captain america civil war', 'civil war review', 'captain america civil war 2016', 'team cap vs team iron man', 'russo brothers', 'black panther first appearance', 'chadwick boseman', 'tom holland spider-man', 'underoos', 'airport battle', 'zemo', 'bucky barnes', 'sokovia accords', 'avengers 2.5', 'mcu phase 3', 'mcu in order', 'mcu rewatch before doomsday', 'road to doomsday', 'avengers doomsday', 'marvel history'],
  },
  clips: {
    // Dialogue (timecodes from projects/series/_transcripts/civil-war.srt, refined with word-level timings; wording checked against Wikiquote)
    someoneDies: {from: '00:30:20.00', to: '00:30:23.05', line: "Tony, if someone dies on your watch, you don't give up."},
    underoos: {from: '01:29:31.80', to: '01:29:37.80', line: 'Underoos!'},
    friend: {from: '02:10:01.40', to: '02:10:05.30', line: "He's my friend. / So was I."},
    allDay: {from: '02:10:24.40', to: '02:10:30.20', line: 'I can do this all day.'},
    vengeance: {from: '02:08:58.80', to: '02:09:04.80', line: "Vengeance has consumed you. It's consuming them."},
    living: {from: '02:09:26.80', to: '02:09:30.00', line: 'The living are not done with you yet.'},
    didIt: {from: '02:12:49.80', to: '02:12:55.60', line: 'So spectacularly. / Did it?'},
    letThemTry: {from: '02:19:42.60', to: '02:19:48.00', line: "They'll come for him. / Let them try."},
    // B-roll (film; in-points from the 30 s contact sheets)
    hydraLab: {from: '00:01:30.00', to: '00:01:36.00', broll: true},
    nightRoad: {from: '00:02:00.00', to: '00:02:06.00', broll: true},
    lagosCap: {from: '00:06:00.00', to: '00:06:06.00', broll: true},
    crossbones: {from: '00:07:30.00', to: '00:07:36.00', broll: true},
    wandaShock: {from: '00:13:00.00', to: '00:13:06.00', broll: true},
    ross: {from: '00:21:30.00', to: '00:21:36.00', broll: true},
    accordsTable: {from: '00:23:30.00', to: '00:23:36.00', broll: true},
    tchallaVienna: {from: '00:35:30.00', to: '00:35:36.00', broll: true},
    viennaBlast: {from: '00:37:30.00', to: '00:37:36.00', broll: true},
    tchallaHurt: {from: '00:40:00.00', to: '00:40:06.00', broll: true},
    buckyMarket: {from: '00:43:30.25', to: '00:43:36.00', broll: true},
    pantherChase: {from: '00:48:00.40', to: '00:48:06.00', broll: true},
    tunnel: {from: '00:49:00.00', to: '00:49:06.00', broll: true},
    pantherArrest: {from: '00:52:00.00', to: '00:52:06.00', broll: true},
    buckyHeli: {from: '01:09:00.00', to: '01:09:06.00', broll: true},
    zemoPhone: {from: '01:10:30.00', to: '01:10:36.00', broll: true},
    tonyPeter: {from: '01:19:30.00', to: '01:19:36.00', broll: true},
    standoff: {from: '01:29:00.00', to: '01:29:06.00', broll: true},
    pantherBucky: {from: '01:35:30.00', to: '01:35:36.00', broll: true},
    spideyWeb: {from: '01:36:30.35', to: '01:36:36.00', broll: true},
    ironBlast: {from: '01:37:00.06', to: '01:37:06.00', broll: true},
    antSmall: {from: '01:39:00.00', to: '01:39:06.00', broll: true},
    giantMan: {from: '01:41:30.00', to: '01:41:36.00', broll: true},
    giantLegs: {from: '01:42:30.00', to: '01:42:36.00', broll: true},
    spideyKneel: {from: '01:43:30.00', to: '01:43:36.00', broll: true},
    airportWide: {from: '01:44:00.27', to: '01:44:06.00', broll: true},
    rhodeyFall: {from: '01:45:00.00', to: '01:45:06.00', broll: true},
    siberiaSnow: {from: '01:50:00.00', to: '01:50:06.00', broll: true},
    raft: {from: '01:51:30.00', to: '01:51:36.00', broll: true},
    zemoBunker: {from: '02:00:00.00', to: '02:00:06.00', broll: true},
    tonyAngry: {from: '02:03:00.00', to: '02:03:06.00', broll: true},
    twoOnOne: {from: '02:06:30.00', to: '02:06:35.90', broll: true},
    pantherZemo: {from: '02:08:00.00', to: '02:08:06.00', broll: true},
    shieldDown: {from: '02:12:00.00', to: '02:12:06.00', broll: true},
    tonyRhodey: {from: '02:13:30.00', to: '02:13:36.00', broll: true},
    wakanda: {from: '02:19:00.00', to: '02:19:05.55', broll: true},
    lagosLab: {from: '00:04:58.75', to: '00:05:04.60', broll: true},
    mitStage: {from: '00:15:30.00', to: '00:15:36.00', broll: true},
    compound: {from: '00:18:59.00', to: '00:19:03.80', broll: true},
    avengersMeet: {from: '00:24:00.00', to: '00:24:06.00', broll: true},
    capTonyTalk: {from: '01:00:00.00', to: '01:00:06.00', broll: true},
    zemoWords: {from: '01:05:25.00', to: '01:05:31.00', broll: true},
    karpov: {from: '01:13:25.20', to: '01:13:29.40', broll: true},
    tonyPeterRoom: {from: '01:22:00.00', to: '01:22:06.00', broll: true},
    scottIntro: {from: '01:28:00.00', to: '01:28:06.00', broll: true},
    teamIron: {from: '01:29:30.00', to: '01:29:36.00', broll: true},
    capRun: {from: '01:31:00.25', to: '01:31:05.88', broll: true},
    capHeli: {from: '01:32:00.00', to: '01:32:05.63', broll: true},
    antFire: {from: '01:41:00.00', to: '01:41:06.00', broll: true},
    capDebris: {from: '01:42:00.00', to: '01:42:05.71', broll: true},
    capBuckyJet: {from: '01:46:30.00', to: '01:46:36.00', broll: true},
    clintCell: {from: '01:53:30.00', to: '01:53:35.92', broll: true},
    capVsIron: {from: '02:03:30.00', to: '02:03:36.00', broll: true},
    webShooters: {from: '02:26:35.50', to: '02:26:41.50', broll: true},
    // B-roll (official Marvel videos; frames checked)
    bts: {from: '00:00:15.00', to: '00:00:17.60', broll: true, source: `${WEB}/8K5QY8X91vI.mp4`},
    spideyReveal: {from: '00:02:17.50', to: '00:02:22.50', broll: true, source: `${WEB}/dKrVegVI0Us.mp4`},
    siberiaTrailer: {from: '00:02:10.70', to: '00:02:16.30', broll: true, source: `${WEB}/43NWzay3W4s.mp4`},
    doomReveal: {from: '00:01:37.00', to: '00:01:41.40', broll: true, source: 'D:/Projects/video-editor/projects/series/avengers-age-of-ultron/web/X1aFkAkFASk.mp4'},
  },
  beats: [
    // Cold open
    {chapter: 'Cold open', say: "A brainwashed soldier stops one car. Years later, the truth breaks the Avengers in two.", shots: [{broll: 'hydraLab'}, {broll: 'nightRoad', at: 'one'}, {broll: 'siberiaTrailer', at: 'Years'}]},
    {say: "My verdict: this is what Avengers Two should have been. The stakes are big, the fights are big, and the real villain works so well. And the way it ends has the most impactful effect on the MCU.", shots: [{image: 'cacw-key-art-faceoff'}, {mascot: {pose: 'point', expression: 'happy', bubble: 'The real Avengers 2?'}, at: 'this'}, {broll: 'standoff', at: 'stakes'}, {broll: 'shieldDown', at: 'way'}]},
    {clip: 'allDay'},
    {say: "Cap against Iron Man. Captain America: Civil War.", shots: [{image: 'cacw-key-art-clash'}, {card: 'title', at: 'Civil'}]},

    // Evidence 1: the newcomers
    {chapter: 'The newcomers', say: "Start with the newcomers, because they walk in and steal the movie. Marvel announced Chadwick Boseman as Black Panther before he had a film of his own. Here, T'Challa is a prince who loses his father, King T'Chaka, in a bombing, and hunts the man he thinks did it.", shots: [{broll: 'pantherChase'}, {image: 'portrait-chadwick-boseman', caption: 'Chadwick Boseman', at: 'Marvel'}, {broll: 'tchallaVienna', at: 'Here'}, {broll: 'tchallaHurt', at: 'bombing'}, {broll: 'tunnel', at: 'hunts'}]},
    {say: "Ryan Coogler wrote some of his dialogue during reshoots. T'Challa shines here. It might be the best introduction in the MCU.", shots: [{broll: 'pantherArrest'}, {broll: 'pantherBucky', at: 'shines'}]},
    {say: "Then the kid. Spider-Man only got here through a licensing deal between Sony and Marvel. Tom Holland screen-tested, got the part, and signed for three Spider-Man films and three other films. He even won a Saturn Award for the role. Tony Stark recruits him for the fight, and the kid is not ready for how big it gets. And Tony calls him in with one word.", shots: [{image: 'cacw-still-peter'}, {image: 'portrait-tom-holland', caption: 'Tom Holland', at: 'Tom'}, {image: 'cacw-still-peter-room', at: 'Saturn'}, {broll: 'tonyPeter', at: 'Tony'}, {broll: 'tonyPeterRoom', at: 'calls'}]},
    {clip: 'underoos'},

    // Evidence 2: the fights are big
    {chapter: 'The biggest fight', say: "The stakes are big, and so are the fights. About fifteen minutes of this film, the whole airport battle, was shot with IMAX digital cameras, custom Arri Alexa sixty-fives. Civil War was the first film to use them.", shots: [{broll: 'airportWide'}, {broll: 'capRun', at: 'whole'}, {image: 'cacw-still-airport-charge', at: 'IMAX'}, {broll: 'ironBlast', at: 'first'}]},
    {say: "And most of what you see there was rebuilt. Visual effects supervisor Russell Earl said about ninety-nine percent of what was shot for the airport scene was replaced. Nearly twenty effects studios worked on the movie.", shots: [{broll: 'giantMan'}, {card: 'numbers', items: [{value: '~15 min', label: 'shot on IMAX cameras'}, {value: '~99%', label: 'of the airport shots replaced'}, {value: '~20', label: 'VFX studios'}], at: 'Visual'}]},
    {say: "Team Cap against Team Iron Man, on one runway, with friends on both sides. Then Vision makes one mistake, and Rhodey falls out of the sky. Friends hitting friends, and one of them doesn't walk away the same.", shots: [{broll: 'antSmall'}, {broll: 'giantLegs', at: 'both'}, {broll: 'spideyWeb', at: 'Then'}, {broll: 'rhodeyFall', at: 'Vision'}, {broll: 'tonyRhodey', at: 'Friends'}]},

    // Evidence 3: the fight behind the film
    {chapter: 'The fight behind the film', say: "The stakes were real off screen too. The Hollywood Reporter said Marvel's Creative Committee, with Ike Perlmutter, tried to scale Civil War down. A cast this big costs a lot, and Perlmutter's penny-pinching almost cut Iron Man out of the film.", shots: [{broll: 'accordsTable'}, {broll: 'avengersMeet', at: 'Perlmutter'}, {image: 'poster-theatrical', at: 'cast'}, {image: 'portrait-robert-downey-jr', caption: 'Robert Downey Jr.', at: 'Iron'}]},
    {say: "Kevin Feige considered leaving Marvel altogether, until Disney's Bob Iger changed the structure, so Feige no longer answered to Perlmutter. Marvel Entertainment executives reportedly objected to Cap and Iron Man fighting at the end. Feige backed the Russo brothers, and Disney's Alan Horn supported them. The Hollywood Reporter said the film's nickname inside was Avengers two point five.", shots: [{image: 'portrait-kevin-feige', caption: 'Kevin Feige'}, {broll: 'compound', at: 'structure'}, {broll: 'siberiaTrailer', at: 'executives'}, {broll: 'capVsIron', at: 'Feige'}, {broll: 'teamIron', at: 'Hollywood'}]},

    // The story
    {chapter: 'The story in two minutes', say: "The story, fast. In Lagos, the Avengers chase Crossbones. Wanda pushes Crossbones' bomb away, and the blast kills Wakandan aid workers.", shots: [{broll: 'lagosCap'}, {broll: 'crossbones', at: 'Crossbones'}, {broll: 'wandaShock', at: 'blast'}]},
    {say: "So the world wants rules. Ross brings the Sokovia Accords, which put the Avengers under oversight. Tony signs. Steve won't.", shots: [{broll: 'ross'}, {broll: 'accordsTable', at: 'oversight'}]},
    {clip: 'someoneDies'},
    {say: "At the signing in Vienna, a bomb kills King T'Chaka. The footage points to Bucky. Steve reaches him in Bucharest, with T'Challa right behind.", shots: [{broll: 'viennaBlast'}, {broll: 'buckyMarket', at: 'footage'}, {broll: 'tunnel', at: 'Bucharest'}]},
    {say: "But it's a set-up. A man called Zemo has killed Bucky's old Hydra handler and taken his book of trigger words. In Berlin, Zemo poses as a psychiatrist, reads Bucky those words, and turns him back into the Winter Soldier.", shots: [{broll: 'zemoPhone'}, {broll: 'karpov', at: 'Hydra'}, {broll: 'zemoWords', at: 'Berlin'}, {broll: 'buckyHeli', at: 'turns'}]},
    {say: "Steve recruits Wanda, Clint Barton and Scott Lang. Tony brings Spider-Man. At the airport, the two teams collide.", shots: [{image: 'cacw-still-hawkeye-wanda'}, {broll: 'spideyKneel', at: 'Tony'}, {broll: 'standoff', at: 'airport'}]},
    {say: "This is where the stakes stop being abstract. Rhodey is badly hurt, Natasha lets Steve and Bucky go, and the rest of Steve's team ends up in a prison called the Raft.", shots: [{broll: 'rhodeyFall'}, {broll: 'capBuckyJet', at: 'lets'}, {broll: 'clintCell', at: 'rest'}, {broll: 'raft', at: 'Raft'}]},
    {say: "Then Tony learns Bucky was framed, and follows them to Siberia. T'Challa follows too. And there, Zemo plays his last card: a video of Bucky killing Tony's parents.", shots: [{broll: 'siberiaSnow'}, {broll: 'zemoBunker', at: 'there'}, {broll: 'tonyAngry', at: 'video'}]},
    {say: "Tony goes for Bucky, and Steve stands in the way.", shots: [{broll: 'twoOnOne'}]},
    {clip: 'friend'},
    {say: "Tony destroys Bucky's arm. Steve disables Tony's armour, and leaves the shield behind.", shots: [{broll: 'siberiaTrailer'}, {broll: 'shieldDown', at: 'leaves'}]},

    // Evidence 4: the real villain
    {chapter: 'The villain who wins', say: "And then there's the real villain. Daniel Brühl joined the cast early, and his role as Zemo was only revealed months later. Zemo has no powers and no army. He doesn't need the Avengers dead. He only needs them divided, and he gets it. In the snow, T'Challa catches him, and has a choice to make.", shots: [{image: 'portrait-daniel-bruhl', caption: 'Daniel Brühl'}, {broll: 'zemoPhone', at: 'Zemo'}, {broll: 'zemoBunker', at: 'He'}, {broll: 'pantherZemo', at: 'snow'}]},
    {clip: 'vengeance'},
    {say: "Zemo tries to take his own life. T'Challa stops him.", shots: [{broll: 'pantherZemo'}]},
    {clip: 'living'},
    {say: "Later, locked up, Zemo is told that he failed. His answer says it all.", shots: [{broll: 'raft'}]},
    {clip: 'didIt'},

    // Mid-roll CTA
    {say: "Quick one before we go behind the scenes. If you're enjoying the ride, hit subscribe and the bell, so you don't miss the next stop on the road to Doomsday.", shots: [{card: 'subscribe'}]},

    // Making of
    {chapter: 'Making Civil War', say: "Behind the camera: directors Anthony and Joe Russo, and writers Christopher Markus and Stephen McFeely. The film borrows ideas from Mark Millar's Civil War comic, and it opened Marvel's Phase Three. One character didn't make it: Hope van Dyne was cut, so Marvel could save her for later.", shots: [{broll: 'bts'}, {image: 'portrait-russo-brothers', caption: 'Anthony and Joe Russo', at: 'Joe'}, {image: 'portrait-markus-mcfeely', caption: 'Christopher Markus and Stephen McFeely', at: 'writers'}, {image: 'portrait-mark-millar', caption: 'Mark Millar', at: 'borrows'}, {image: 'comic-civil-war-7', at: 'comic'}, {broll: 'scottIntro', at: 'character'}]},
    {say: "Filming started at Pinewood Atlanta Studios in Georgia, under the working title Sputnik. Atlanta's Civic Center played the lab in Lagos, and also stood in for MIT. Then Germany: Berlin, and the Leipzig Halle Airport for the big battle, with more filming in Puerto Rico and Norway. Henry Jackman wrote the score, and the budget was two hundred and fifty million dollars.", shots: [{image: 'cacw-still-compound'}, {broll: 'lagosLab', at: "Atlanta's"}, {broll: 'mitStage', at: 'MIT'}, {image: 'cacw-still-berlin-trio', at: 'Germany'}, {broll: 'airportWide', at: 'Leipzig'}, {card: 'numbers', items: [{value: '$250M', label: 'budget'}, {value: '147 min', label: 'running time'}], at: 'Henry'}]},

    // What we love and the weak spot
    {chapter: 'What we love', say: "Most critics were on board. Justin Chang at Variety called it the most mature and substantive picture yet from the Marvel Cinematic Universe. Robbie Collin at The Daily Telegraph called it the cinematic superhero showdown you've dreamt of since childhood. A. O. Scott at The New York Times gave it a backhanded compliment: it doesn't transcend the genre's conventions, and it succeeds because it doesn't really try.", shots: [{image: 'cacw-key-art-clash'}, {broll: 'capTonyTalk', at: 'called'}, {image: 'cacw-still-cap-tony', at: 'Robbie'}, {image: 'cacw-still-cap', at: 'Scott'}, {broll: 'capHeli', at: 'transcend'}]},
    {chapter: 'The weak spot', say: "Not everyone agreed. Stephen Whitty at the New York Daily News called it a supersized Avengers picture, overstuffed to bursting. Funny thing is, that's not far from its own nickname.", shots: [{broll: 'airportWide'}, {broll: 'giantMan', at: 'supersized'}, {image: 'poster-theatrical', at: 'Funny'}]},

    // My take
    {chapter: 'My take', say: "So, fellow idiots, my honest take. This is what Avengers Two should have been, and some do call it Avengers two point five. The stakes are big, the fights are big, and the real villain works so well. The way it ends gives the most impactful effect on the MCU. T'Challa as Black Panther shines, and might be the best introduction in the MCU. And also, Spider-Man in the MCU. My score: nine out of ten.", shots: [{image: 'cacw-key-art-faceoff'}, {broll: 'capVsIron', at: 'This'}, {broll: 'pantherBucky', at: 'stakes'}, {broll: 'shieldDown', at: 'way'}, {broll: 'pantherChase', at: "T'Challa"}, {broll: 'spideyWeb', at: 'Spider'}, {card: 'score', at: 'score', score: '9', reasons: ['What Avengers 2 should have been', 'Big stakes, big fights, a real villain', 'Black Panther shines, and Spider-Man arrives'], cons: []}]},

    // What happened next and Doomsday
    {chapter: 'What happened next', say: "The box office agreed. One hundred and seventy-nine million dollars in its opening weekend in North America, and over one point one five billion dollars worldwide. It was the highest-grossing film of its year, and the first film that year to pass four hundred million dollars in North America. Critics gave it ninety percent on Rotten Tomatoes, and audiences gave it an A.", shots: [{broll: 'capDebris'}, {card: 'numbers', at: 'One', items: [{value: '$179.1M', label: 'opening weekend (US & Canada)'}, {value: '$1.153B', label: 'worldwide'}, {value: '#1', label: 'film of its year'}]}, {broll: 'antFire', at: 'first'}, {card: 'numbers', items: [{value: '90%', label: 'Rotten Tomatoes'}, {value: 'A', label: 'CinemaScore'}], at: 'Critics'}]},
    {say: "And the ending? Tony gives Rhodey new braces. Steve breaks his friends out of the Raft. That's the ending I meant at the start: the Avengers walk out of this film as two teams. In the mid-credits scene, Bucky is given safe haven in Wakanda, and chooses to be frozen again.", shots: [{broll: 'tonyRhodey'}, {broll: 'raft', at: 'Steve'}, {image: 'cacw-still-siberia', at: 'Avengers'}, {broll: 'wakanda', at: 'Bucky'}]},
    {clip: 'letThemTry'},
    {say: "And in the very last scene, Peter Parker tries out the web-shooters Tony built for him.", shots: [{broll: 'webShooters'}]},
    {say: "Now the Doomsday link. The Russo brothers, who split the Avengers here, are directing Doomsday, and Stephen McFeely is co-writing. Robert Downey Junior returns as Doctor Doom. Chris Evans is reported to be back as Steve Rogers.", shots: [{broll: 'doomReveal'}, {image: 'portrait-russo-brothers', caption: 'Anthony and Joe Russo', at: 'Russo'}, {image: 'doom-teaser-poster', at: 'Robert'}, {image: 'portrait-chris-evans', caption: 'Chris Evans', at: 'Chris'}]},
    {say: "Bucky's road there runs through Thunderbolts, where he leads a team that ends up called the New Avengers. Its after-credits scene was filmed by the Russos, on the Doomsday set.", shots: [{image: 'portrait-sebastian-stan', caption: 'Sebastian Stan'}, {broll: 'wakanda', at: 'Its'}]},
    {say: "Sebastian Stan's Bucky, Anthony Mackie's Captain America and Paul Rudd's Scott Lang are in, and Letitia Wright is Black Panther now. Spider-Man? Not confirmed yet.", shots: [{broll: 'buckyHeli'},{image: 'portrait-anthony-mackie', caption: 'Anthony Mackie', at: 'Anthony'}, {card: 'doom', lines: ['Downey returns as Doom', 'The Russos direct', 'Bucky, Sam, Scott are in', 'Spider-Man: not confirmed'], at: 'Spider'}]},
    {say: "Next up, Doctor Strange. After a war between friends, the road takes a very strange turn.", shots: [{mascot: {pose: 'wave', expression: 'happy'}}, {card: 'next', at: 'Doctor'}]},
    {say: "If you liked this one, hit like, share it with the friend who is still Team Iron Man, and subscribe. See you on the next stop.", shots: [{card: 'outro'}]},
    {hold: 20, shots: [{card: 'endscreen'}]},
  ],
};

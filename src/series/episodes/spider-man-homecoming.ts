// Road to Doomsday: Spider-Man: Homecoming (2017). English long-form revisit, 1920x1080.
// Thesis episode (docs/road-to-doomsday.md): the owner's verdict, 8/10, "after Amazing Spider-Man 2, this was cleaner,
// slicker and better Spider-Man; the stakes are not too high but they hit really good and work the best for the story",
// stated in the first 30 s; each chapter is evidence for it.
// Short film clips (6 s or less) from the owner's copy (English AAC track, audio stream 1 = a:1) as commentary.
// Facts: SOURCES below. Dialogue timecodes from the English subtitles (projects/series/_transcripts/spider-man-homecoming.srt,
// checked against the English track with faster-whisper); confirm with frame grabs. Holland is reported (not officially announced) for Doomsday.
import type {Episode} from '../types';

const SMH = 'D:/Movies/MCU/Spider-Man - Homecoming (2017).mkv';

export const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/Spider-Man:_Homecoming', note: 'Directed by Jon Watts; the 16th MCU film; Tom Holland as Peter Parker, Michael Keaton as Adrian Toomes / Vulture, Robert Downey Jr. as Tony Stark. Development: after the November 2014 Sony hack, leaked emails showed Sony wanted Marvel Studios to produce a new trilogy while Sony retained "creative control, marketing, and distribution"; discussions broke down; February 2015 Sony and Marvel announced a new Spider-Man film; Sony continues to finance, distribute and have final creative control. Feige: Plan A announced in October 2014, "with the Plan B being, if [the deal] were to happen with Sony, how it would all shift". Feige: not an origin story, "there have been two retellings of that origin in the last [thirteen years]"; Uncle Ben referenced but not by name. Casting: Holland and others chosen from a search of over 1,500 actors; six screen-tested against Downey for "chemistry"; Holland also tested with Chris Evans and emerged the favorite; the Russos praised his dancing and gymnastics background. Holland attended the Bronx High School of Science for a few days; a student did not believe he had been cast as Spider-Man, which Holland felt boded well. Writers Daley and Goldstein: a laundry list of all the elements in the previous films, actively trying to avoid re-using them; fear of heights at the Washington Monument; avoided Manhattan skyscrapers, used "the suburbs, on a golf course, the Staten Island Ferry, Coney Island, and even Washington, D.C."; conceded a more grounded, "low-stakes" approach, which avoided having to explain why the Avengers were not helping. Watts: excited to explore the "ground level" of the MCU, where the Avengers had only been depicted at "the Penthouse level of the Marvel world". Villain: Watts wanted a "regular guy"; Toomes "just wants his shot at the good life" (Carroll); Keaton dropped out over scheduling with The Founder, John Leguizamo was approached and entered negotiations, Keaton re-entered talks and Marvel asked Leguizamo to step away; Mark Hamill was interested if Keaton turned it down; Feige reached out to Lin-Manuel Miranda, who declined; Keaton previously played Batman. Michelle is not Mary Jane but given the initials "MJ"; May: Stephen McFeely, "if she\'s the sister of his dead mother, why does she have to be two generations ahead?". Ned: "the guy in the chair" (Batalon). Downey Jr. was paid $10 million. Filming: Pinewood Atlanta, working title Summer of George; a Staten Island Ferry replica built in Atlanta could open and close in half in 10 to 12 seconds and be flooded with 40,000 gallons of water in 8 seconds. Iron Man\'s Mark XLVII is a recolored Civil War armor because Sony did not have the budget for a new Iron Man suit. Rubble scene: homage to The Amazing Spider-Man #33 (1966), which Feige "wanted to see in a movie for a long, long time"; Daley: "He\'s screaming for help, because he doesn\'t think he can do it". Feige: the Vulture being Liz\'s father, "if it did not work, the film would not work"; the team "worked backwards and forwards from that moment". Goldstein: the car scene was the moment he was most proud of; Daley: "multiplying it by 1,000". Feige compared the final scene (May sees Peter in the suit) to the end of Iron Man (2008). Post-credits: Gargan asks Toomes in prison, Toomes denies knowing; a Captain America PSA about patience. Box office: $117 million opening weekend; by the second weekend the domestic gross passed The Amazing Spider-Man 2\'s total domestic gross ($202.9 million); $880.9 million worldwide. CinemaScore "A". Sequels: Far From Home (2019), No Way Home (2021); a new trilogy began with Spider-Man: Brand New Day (2026).'},
  {url: 'https://www.boxofficemojo.com/title/tt2250912/', note: 'Domestic $334,952,829; international $545,983,955; worldwide $880,978,185; domestic opening $117,027,503; budget $175,000,000.'},
  {url: 'https://www.rottentomatoes.com/m/spider_man_homecoming', note: 'Tomatometer 92% (396 reviews).'},
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Doomsday', note: 'Release 18 December 2026; Robert Downey Jr. as Victor von Doom / Doctor Doom; "amidst the collapse of the multiverse"; Tom Holland is reported to appear as Peter Parker / Spider-Man ("Additional actors reported to appear include ... Tom Holland"), with Benedict Cumberbatch as Doctor Strange.'},
  {url: 'https://en.wikipedia.org/wiki/Thor:_Ragnarok', note: 'Next film on the road: Thor: Ragnarok (2017).'},
  {url: 'https://www.youtube.com/watch?v=X1aFkAkFASk', note: 'Footage: Marvel Entertainment, Avengers: Doomsday special look.'},
];

export const episode: Episode = {
  slug: 'spider-man-homecoming',
  film: 'Spider-Man: Homecoming',
  year: 2017,
  title: 'Spider-Man: Homecoming (2017): Small Stakes, Big Hits | Road to Doomsday',
  source: SMH,
  next: 'Thor: Ragnarok',
  sources: SOURCES,
  musicCredit: '"Golden Hour", original music made for Movie Idiots. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0). Orchestral samples: VSCO 2 Community Edition by Versilian Studios and Simon Dalzell.',
  youtube: {
    hi: {title: 'Spider-Man: Homecoming (2017): छोटे stakes, बड़ा असर | Road to Doomsday', description: 'ना origin story, ना Uncle Ben का भाषण, ना skyscrapers पर झूलना। मेरे हिसाब से Amazing Spider-Man 2 के बाद ये ज़्यादा clean, slick और बेहतर Spider-Man है। Stakes बहुत ऊँचे नहीं हैं, पर जो हैं वो सही जगह लगते हैं, और कहानी के लिए यही सबसे अच्छा काम करता है। इस video में: Sony और Marvel की deal, छोटे stakes क्यों काम करते हैं, Vulture वाला twist, Tom Holland, मेरा honest review (8/10), और कैसे ये रास्ता Doomsday तक जाता है।'},
    description: "No origin story. No Uncle Ben speech. No swinging between skyscrapers. My verdict: eight out of ten. After The Amazing Spider-Man 2, this is a cleaner, slicker and better Spider-Man. The stakes are not too high, but they hit really well, and that works best for the story. This revisit makes the case: the Sony and Marvel deal, why small stakes hit harder, the doorbell twist, Michael Keaton's Vulture, Tom Holland, my honest review (8/10), and where the road goes next on the way to Doomsday.",
    hashtags: ['SpiderMan', 'Marvel', 'RoadToDoomsday'],
    tags: ['spider-man homecoming', 'spider-man homecoming review', 'spiderman homecoming', 'tom holland spider-man', 'michael keaton vulture', 'vulture twist', 'liz dad vulture', 'spider-man homecoming car scene', 'jon watts', 'sony marvel deal', 'ned guy in the chair', 'zendaya mj', 'tony stark mentor', 'mcu phase 3', 'mcu in order', 'mcu rewatch before doomsday', 'road to doomsday', 'avengers doomsday', 'marvel history'],
  },
  clips: {
    // Dialogue (subtitle timings; confirm with frame grabs)
    flip: {from: '00:17:12.90', to: '00:17:16.70', line: 'Call me Spider-Man. / Okay, Spider-Man. Do a flip.'},
    guyInChair: {from: '00:27:14.70', to: '00:27:18.30', line: 'Hey, can I be your guy in the chair? / What?'},
    suitTalk: {from: '01:21:46.75', to: '01:21:51.50', line: "I'm nothing without this suit. / If you're nothing without this suit, then you shouldn't have it."},
    lizDad: {from: '01:27:28.20', to: '01:27:33.60', line: "You must be Peter. / Yeah. / I'm Liz's dad."},
    killYouDead: {from: '01:33:28.15', to: '01:33:32.95', line: "...and everybody you love. / I'll kill you dead."},
    richPowerful: {from: '01:40:51.95', to: '01:40:56.30', line: '...the rich and the powerful, they do whatever they want. / Guys like us...'},
    comeOn: {from: '01:43:46.80', to: '01:43:52.80', line: 'Come on, Spider-Man. / Come on, Spider-Man. / Come on, Spider-Man.'},
    patience: {from: '02:12:40.90', to: '02:12:44.95', line: 'Patience. / Sometimes patience is the key to victory.'},
    // B-roll (film)
    damageControl: {from: '00:02:15.00', to: '00:02:20.00', broll: true},
    toomesCrew: {from: '00:03:15.00', to: '00:03:20.00', broll: true},
    workshop: {from: '00:04:15.00', to: '00:04:21.00', broll: true},
    wings: {from: '00:04:45.00', to: '00:04:51.00', broll: true},
    vlog: {from: '00:05:15.00', to: '00:05:20.00', broll: true},
    tonyCar: {from: '00:08:15.00', to: '00:08:21.00', broll: true},
    train: {from: '00:10:15.45', to: '00:10:20.00', broll: true},
    hallway: {from: '00:11:45.00', to: '00:11:50.00', broll: true},
    decathlon: {from: '00:13:45.00', to: '00:13:50.00', broll: true},
    alley: {from: '00:15:45.00', to: '00:15:50.00', broll: true},
    spideyStreet: {from: '00:16:45.60', to: '00:16:50.00', broll: true},
    sunset: {from: '00:18:15.00', to: '00:18:20.00', broll: true},
    fakeAvengers: {from: '00:19:45.00', to: '00:19:49.60', broll: true},
    mayDinner: {from: '00:24:45.00', to: '00:24:50.00', broll: true},
    capTV: {from: '00:26:45.10', to: '00:26:50.00', broll: true},
    gymNed: {from: '00:27:45.25', to: '00:27:50.00', broll: true},
    party: {from: '00:31:15.00', to: '00:31:20.00', broll: true},
    suburbs: {from: '00:34:15.60', to: '00:34:20.00', broll: true},
    ironManArrives: {from: '00:36:45.00', to: '00:36:50.00', broll: true},
    tonyScarf: {from: '00:38:15.00', to: '00:38:20.00', broll: true},
    toomes: {from: '00:40:45.00', to: '00:40:51.00', broll: true},
    lab: {from: '00:42:45.00', to: '00:42:50.00', broll: true},
    hotel: {from: '00:48:45.00', to: '00:48:50.00', broll: true},
    hud: {from: '00:50:45.00', to: '00:50:50.00', broll: true},
    vault: {from: '00:55:45.00', to: '00:55:50.00', broll: true},
    monumentWalk: {from: '00:59:45.00', to: '00:59:50.00', broll: true},
    monumentClimb: {from: '01:02:15.20', to: '01:02:21.20', broll: true},
    monumentAerial: {from: '01:02:45.00', to: '01:02:50.55', broll: true},
    elevator: {from: '01:04:45.00', to: '01:04:50.00', broll: true},
    toomesShop: {from: '01:05:45.00', to: '01:05:50.00', broll: true},
    ferrySplit: {from: '01:15:45.45', to: '01:15:49.60', broll: true},
    ferryHold: {from: '01:16:15.00', to: '01:16:17.90', broll: true},
    ironManFerry: {from: '01:18:45.00', to: '01:18:49.64', broll: true},
    roofTalk: {from: '01:21:15.40', to: '01:21:20.00', broll: true},
    mayHome: {from: '01:22:15.00', to: '01:22:20.00', broll: true},
    doorWalk: {from: '01:27:15.00', to: '01:27:21.00', broll: true},
    carLiz: {from: '01:30:45.00', to: '01:30:50.00', broll: true},
    toomesFace: {from: '01:31:15.00', to: '01:31:21.00', broll: true},
    toomesCar: {from: '01:32:45.00', to: '01:32:50.00', broll: true},
    dance: {from: '01:34:45.00', to: '01:34:50.00', broll: true},
    vultureSil: {from: '01:42:15.00', to: '01:42:20.00', broll: true},
    rubble: {from: '01:43:45.00', to: '01:43:46.50', broll: true},
    nightCity: {from: '01:44:45.00', to: '01:44:51.00', broll: true},
    plane: {from: '01:48:12.00', to: '01:48:17.00', broll: true},
    beachFire: {from: '01:50:15.00', to: '01:50:20.00', broll: true},
    peterBeach: {from: '01:52:45.00', to: '01:52:50.00', broll: true},
    fireWalk: {from: '01:53:45.00', to: '01:53:50.00', broll: true},
    lizLeaves: {from: '01:55:15.36', to: '01:55:19.64', broll: true},
    happyFinal: {from: '01:57:45.06', to: '01:57:49.90', broll: true},
    compound: {from: '01:58:15.00', to: '01:58:21.00', broll: true},
    pressRoom: {from: '02:00:45.00', to: '02:00:50.00', broll: true},
    suitBag: {from: '02:02:45.00', to: '02:02:50.00', broll: true},
    prison: {from: '02:05:15.00', to: '02:05:21.00', broll: true},
    // B-roll (official Marvel video)
    doomReveal: {from: '00:01:37.00', to: '00:01:41.40', broll: true, source: 'D:/Projects/video-editor/projects/series/avengers-age-of-ultron/web/X1aFkAkFASk.mp4'},
  },
  beats: [
    // Cold open: the claim in the first 15 s, the title before 0:30, the plan line by 0:45
    {chapter: 'Cold open', say: "No origin story. No Uncle Ben speech. No swinging between skyscrapers. Marvel Studios' first Spider-Man movie stars a kid from Queens, and a guy on the street wants a flip.", shots: [{broll: 'alley'}, {broll: 'sunset', at: 'Uncle'}, {broll: 'spideyStreet', at: 'swinging'}, {broll: 'train', at: 'kid'}]},
    {clip: 'flip'},
    {say: "Here's my verdict. After The Amazing Spider-Man 2, this is a cleaner, slicker and better Spider-Man. The stakes are not too high, but they hit really well, and that works best for the story. Eight out of ten. Spider-Man: Homecoming.", shots: [{mascot: {pose: 'think', expression: 'skeptic', bubble: 'Small stakes?'}}, {image: 'poster-theatrical', at: 'cleaner'}, {broll: 'monumentClimb', at: 'stakes'}, {card: 'title', at: 'Spider-Man:'}]},
    {say: "So let's see how Sony and Marvel ended up sharing him, why a smaller story hits harder, the doorbell twist, and the kid who sells all of it.", shots: [{broll: 'vlog'}, {broll: 'ferrySplit', at: 'smaller'}, {broll: 'doorWalk', at: 'doorbell'}, {broll: 'hallway', at: 'kid'}]},

    // Evidence 1: cleaner
    {chapter: 'A cleaner Spider-Man', say: "First, the mess it cleaned up. In late twenty-fourteen, hackers broke into Sony's computers. Leaked emails showed Sony wanted Marvel to make a new trilogy, while Sony kept creative control.", shots: [{image: 'key-art-tower'}, {mascot: {pose: 'facepalm', expression: 'shock', bubble: 'Leaked emails?!'}, at: 'hackers'}, {image: 'key-art-iron-man', at: 'Leaked'}]},
    {say: "The talks broke down. But in February twenty fifteen, the two studios made a deal anyway. Sony still pays for the films and has the final say. Marvel makes them. Kevin Feige said Marvel also had a Plan B: how Phase Three would shift if the deal happened.", shots: [{broll: 'damageControl'}, {broll: 'tonyCar', at: 'deal'}, {image: 'portrait-kevin-feige', caption: 'Kevin Feige', at: 'Kevin'}, {mascot: {pose: 'point', expression: 'happy', bubble: 'Plan B'}, at: 'Plan'}]},
    {say: "Feige made the first clean call: no origin story. There had been two retellings in thirteen years, so he took it for granted that we know it. Uncle Ben isn't even named in this film.", shots: [{broll: 'vlog'}, {card: 'numbers', at: 'two', items: [{value: '2', label: 'origin retellings in 13 years'}, {value: '0', label: 'times Uncle Ben is named'}]}, {broll: 'mayDinner', at: 'Uncle'}]},
    {say: "The writers, John Francis Daley and Jonathan Goldstein, went further. They listed everything the earlier Spider-Man films had done, and tried to avoid all of it. No Manhattan skyscrapers. Instead, the suburbs, a golf course, the Staten Island Ferry, Coney Island, and Washington.", shots: [{broll: 'decathlon'}, {mascot: {pose: 'present', expression: 'happy', bubble: 'The do-not list'}, at: 'listed'}, {broll: 'suburbs', at: 'suburbs'}, {broll: 'ferryHold', at: 'Staten'}, {broll: 'monumentWalk', at: 'Washington'}]},

    // Evidence 2: small stakes that hit
    {chapter: 'Small stakes that hit', say: "But the real cleanup is the stakes. The writers admitted it's a low-stakes film. No portal in the sky, no alien army. Just a guy selling alien weapons in Queens. A world-ending threat would need the Avengers. A small one needs a kid.", shots: [{broll: 'workshop'}, {broll: 'toomesCrew', at: 'portal'}, {broll: 'toomesShop', at: 'selling'}, {broll: 'fakeAvengers', at: 'Avengers'}, {broll: 'gymNed', at: 'kid'}]},
    {say: "Jon Watts said he wanted the ground level of the Marvel world. Until now, we'd only seen the penthouse.", shots: [{image: 'still-rooftop'}, {mascot: {pose: 'point', expression: 'wink', bubble: 'Ground floor, please'}, at: 'penthouse'}]},
    {say: "Small doesn't mean easy. At the Washington Monument, there are no tall buildings to swing from, and the writers gave Peter a real fear of heights. On the ferry, he tries to do Iron Man's job, and the boat splits in half. The crew built a ferry replica that could split in half in ten to twelve seconds, and flooded with forty thousand gallons of water in eight.", shots: [{broll: 'monumentAerial'}, {image: 'still-monument', at: 'buildings'}, {broll: 'ferryHold', at: 'ferry'}, {broll: 'ferrySplit', at: 'splits'}, {card: 'numbers', at: 'replica', items: [{value: '10-12 s', label: 'to split the ferry set'}, {value: '40,000', label: 'gallons of water in 8 seconds'}]}]},
    {say: "Tony has to clean up after him, and he delivers the line that sums it up.", shots: [{broll: 'ironManFerry'}, {broll: 'roofTalk', at: 'line'}]},
    {clip: 'suitTalk'},
    {say: "That line sums up Peter's arc. Tony takes the suit, so the stakes get smaller still. No gadgets, no Karen, just Peter. But before the last fight, the film pulls its best trick.", shots: [{image: 'still-tony-happy'}, {broll: 'mayHome', at: 'smaller'}, {image: 'still-homemade-suit', at: 'Peter'}, {mascot: {pose: 'think', expression: 'neutral', bubble: 'What trick?'}, at: 'trick'}]},

    // Evidence 3: the doorbell twist
    {chapter: 'The doorbell twist', say: "The trick is a doorbell. Peter picks up his homecoming date, and her dad opens the door.", shots: [{broll: 'doorWalk'}]},
    {clip: 'lizDad'},
    {say: "Liz's dad is the Vulture. Feige said if this reveal didn't work, the film wouldn't work. So the team built the story backwards and forwards from that one moment.", shots: [{image: 'key-art-vulture'}, {mascot: {pose: 'facepalm', expression: 'shock', bubble: 'HER DAD?!'}, at: 'Vulture'}, {broll: 'toomesFace', at: 'Feige'}, {broll: 'carLiz', at: 'backwards'}]},
    {say: "Now the car ride. Goldstein said it's the scene he's most proud of. Toomes works out who Peter is, with his daughter sitting right there. Daley called it the tension of meeting your crush's father, multiplied by a thousand.", shots: [{broll: 'carLiz'}, {broll: 'toomesFace', at: 'Toomes'}, {broll: 'toomesCar', at: 'daughter'}, {card: 'numbers', at: 'multiplied', items: [{value: 'x1,000', label: "meeting your crush's dad"}]}]},
    {clip: 'killYouDead'},
    {say: "It works because of Michael Keaton, and he almost wasn't here. A schedule clash with The Founder pushed him out, and John Leguizamo went into talks. When The Founder's schedule moved, Marvel asked Leguizamo to step away. Mark Hamill wanted the part if Keaton said no, and Lin-Manuel Miranda turned it down.", shots: [{image: 'portrait-michael-keaton', caption: 'Michael Keaton'}, {broll: 'toomes', at: 'Leguizamo'}, {mascot: {pose: 'shrug', expression: 'skeptic', bubble: 'Awkward call'}, at: 'step'}, {broll: 'wings', at: 'Hamill'}]},
    {say: "Watts wanted a regular guy, not another Thanos. Toomes doesn't want to rule the world. He just wants his shot at the good life, and the film lets him make his case.", shots: [{broll: 'toomesCrew'}, {broll: 'workshop', at: 'rule'}, {broll: 'toomesShop', at: 'good'}]},
    {clip: 'richPowerful'},
    {say: "Yes, that's Batman, playing a man with wings. Keaton had no problem going back to comic books.", shots: [{broll: 'vultureSil'}, {mascot: {pose: 'thumbsUp', expression: 'wink', bubble: 'Bat to bird'}, at: 'Batman'}]},

    // Mid-roll CTA
    {say: "If you're enjoying this ride through the Marvel years, subscribe and tap the bell. The road still has a lot of stops.", shots: [{card: 'subscribe'}]},

    // Evidence 4: the kid who sells it
    {chapter: 'The kid from Queens', say: "Now the kid. Marvel and Sony searched more than fifteen hundred actors. Six screen-tested opposite Robert Downey Junior for chemistry, and Tom Holland won. The Russo brothers liked his dance and gymnastics background.", shots: [{image: 'portrait-tom-holland', caption: 'Tom Holland'}, {card: 'numbers', at: 'fifteen', items: [{value: '1,500+', label: 'actors searched'}, {value: '6', label: 'screen tests with Downey'}]}, {image: 'portrait-russo-brothers', caption: 'The Russo brothers', at: 'Russo'}]},
    {say: "To prepare, he spent a few days at the Bronx High School of Science. One student didn't believe he'd been cast as Spider-Man. Holland took that as a good sign.", shots: [{image: 'still-peter-goggles'}, {mascot: {pose: 'shrug', expression: 'happy', bubble: 'Sure, buddy'}, at: "didn't"}]},
    {say: "The school around him is half the fun. Ned is the best friend who wants one job.", shots: [{image: 'still-ned-peter-hall'}]},
    {clip: 'guyInChair'},
    {say: "Zendaya's Michelle isn't Mary Jane, but the writers gave her the initials MJ as a nod. Aunt May is a younger Marisa Tomei. Civil War co-writer Stephen McFeely asked: if she's his mother's sister, why does she have to be two generations ahead?", shots: [{image: 'still-michelle'}, {image: 'still-may', at: 'Aunt'}, {mascot: {pose: 'shrug', expression: 'skeptic', bubble: 'Two generations?'}, at: 'McFeely'}]},
    {say: "Tony is here as a nervous mentor, and Downey was paid ten million dollars for it. Even his armor is on a budget. Sony couldn't afford a new Iron Man suit, so this one is a repainted suit from Civil War.", shots: [{broll: 'tonyScarf'}, {image: 'portrait-robert-downey-jr', caption: 'Robert Downey Jr.', at: 'Downey'}, {broll: 'ironManArrives', at: 'armor'}, {mascot: {pose: 'facepalm', expression: 'wink', bubble: 'Repainted?'}, at: 'repainted'}]},

    // Evidence 5: the rubble
    {chapter: 'Under the rubble', say: "And here's where the small stakes pay off. Toomes drops a building on Peter, and there's no Stark suit to save him. Feige had wanted this scene on screen for a long, long time. It's a homage to The Amazing Spider-Man issue thirty-three, from nineteen sixty-six.", shots: [{broll: 'vultureSil'}, {broll: 'rubble', at: 'building'}, {image: 'still-homemade-suit', at: 'Stark'}, {mascot: {pose: 'present', expression: 'happy', bubble: 'Issue #33'}, at: 'homage'}]},
    {say: "Daley said Peter starts the scene screaming for help, because he doesn't think he can do it. Then he gets up.", shots: [{broll: 'nightCity'}, {image: 'still-peter-dome', at: 'Then'}]},
    {clip: 'comeOn'},
    {say: "No city at stake. No portal. Just one kid under a pile of concrete. That's what I mean when I say the stakes hit.", shots: [{broll: 'plane'}, {broll: 'beachFire', at: 'kid'}, {broll: 'peterBeach', at: 'stakes'}]},

    // My take
    {chapter: 'My take', say: "So, my take. After The Amazing Spider-Man 2, this was a cleaner, slicker and better Spider-Man. The stakes are not too high, but they hit really well, and that works best for the story. My score: eight out of ten.", shots: [{image: 'poster-teaser'}, {broll: 'fireWalk', at: 'stakes'}, {mascot: {pose: 'present', expression: 'happy', bubble: 'Clean reboot'}, at: 'works'}, {card: 'score', at: 'score', score: '8', reasons: ['A cleaner, slicker, better Spider-Man', 'The stakes hit really well', 'Works best for the story'], cons: ['Not a world-ending story']}]},

    // What happened next and Doomsday
    {chapter: 'What happened next', say: "The box office agreed. It opened to a hundred and seventeen million dollars in North America. By its second weekend, it passed The Amazing Spider-Man 2's whole domestic run. Worldwide, it made about eight hundred and eighty-one million, on a reported budget of a hundred and seventy-five million. Ninety-two percent of critics on Rotten Tomatoes liked it, and CinemaScore audiences gave it an A.", shots: [{broll: 'dance'}, {card: 'numbers', at: 'hundred', items: [{value: '$117M', label: 'North America opening'}, {value: '$881M', label: 'worldwide'}]}, {image: 'poster-teaser', at: 'second'}, {broll: 'party', at: 'Worldwide'}, {broll: 'lizLeaves', at: 'budget'}, {card: 'numbers', at: 'Ninety-two', items: [{value: '92%', label: 'Rotten Tomatoes'}, {value: 'A', label: 'CinemaScore'}]}]},
    {say: "There are two end scenes. In prison, a criminal asks Toomes who Spider-Man is, and Toomes keeps the secret. The second is a Captain America video, a reward for sitting through the credits.", shots: [{broll: 'prison'}, {mascot: {pose: 'think', expression: 'wink', bubble: 'Secret kept'}, at: 'keeps'}, {image: 'portrait-chris-evans', caption: 'Chris Evans', at: 'Captain'}]},
    {clip: 'patience'},
    {say: "And the final scene, Aunt May walking in on Peter in the suit? Feige compared it to the end of the first Iron Man, when Tony tells the world, I am Iron Man.", shots: [{broll: 'suitBag'}, {broll: 'pressRoom', at: 'Feige'}, {mascot: {pose: 'point', expression: 'shock', bubble: 'WHAT THE—'}, at: 'Iron'}]},
    {say: "From here, Holland got two more films, Far From Home and No Way Home, and a new trilogy began with Brand New Day. Doomsday brings back Robert Downey Junior, this time as Doctor Doom, with the multiverse collapsing. Spider-Man isn't on the official cast list, but Tom Holland is reported to appear.", shots: [{broll: 'compound'}, {image: 'portrait-tom-holland', caption: 'Tom Holland', at: 'trilogy'}, {broll: 'doomReveal', at: 'Doomsday'}, {card: 'doom', at: 'multiverse', lines: ['Downey returns as Doom', 'The multiverse collapses', 'Holland reported, not confirmed', 'Brand New Day came first']}]},
    {say: "Next up, Thor: Ragnarok, and a very different Thor.", shots: [{broll: 'happyFinal'}, {card: 'next', at: 'Thor:'}]},
    {say: "If that doorbell still gets you, share this with the friend who says Spider-Man needs a bigger villain. See you down the road.", shots: [{card: 'outro'}]},
    {hold: 20, shots: [{card: 'endscreen'}]},
  ],
};

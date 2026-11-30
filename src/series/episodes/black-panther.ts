// Road to Doomsday: Black Panther (2018). English long-form revisit, 1920x1080.
// Thesis episode (docs/road-to-doomsday.md): the owner's verdict, 8/10, stated near the start.
// Factual sections remain neutral and sourced. Dialogue and b-roll clips were selected against the
// owner's English copy of the film.
import type {Episode} from '../types';

const BLACK_PANTHER = 'D:/Movies/MCU/Black.Panther.2018.480p.iMAX.BluRay.Hindi.ORG-English.ESub.x264-HDHub4u.Tv.mkv';

export const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/Black_Panther_(film)', note: 'Film credits, story, Civil War introduction, Ryan Coogler and Joe Robert Cole, production design, costumes, score, soundtrack album, release, reception, Academy Awards, Chadwick Boseman and Black Panther: Wakanda Forever.'},
  {url: 'https://www.boxofficemojo.com/title/tt1825683/', note: 'All-releases worldwide gross of $1,349,926,083 and February 2018 release timing.'},
  {url: 'https://www.rottentomatoes.com/m/black_panther_2018', note: 'Tomatometer 96% from 526 critic reviews and critics average rating 8.30.'},
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Doomsday', note: 'Letitia Wright as Shuri / Black Panther, Winston Duke as M\'Baku, and Wakandans among the groups converging to face Doctor Doom.'},
  {url: 'https://www.bfi.org.uk/news-opinion/sight-sound-magazine/reviews-recommendations/black-panther-electrifying-afrofuturist-superhero-movie', note: 'Kelli Weston, Sight and Sound (BFI), 16 Feb 2018: "Comparisons to The Lion King (1994) are well earned."'},
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Infinity_War', note: 'Next film on the road: Avengers: Infinity War (2018), the nineteenth MCU film, directed by Anthony and Joe Russo.'},
];

export const episode: Episode = {
  slug: 'black-panther',
  film: 'Black Panther',
  year: 2018,
  title: 'Black Panther (2018): A Kingdom Worth Fighting For | Road to Doomsday',
  source: BLACK_PANTHER,
  next: 'Avengers: Infinity War',
  sources: SOURCES,
  musicCredit: '"Golden Hour", original music made for Movie Idiots. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0). Orchestral samples: VSCO 2 Community Edition by Versilian Studios and Simon Dalzell.',
  youtube: {
    description: "Black Panther gave T'Challa a kingdom, two challengers and a choice about Wakanda's place in the world. Ryan Coogler, Joe Robert Cole, Hannah Beachler, Ruth E. Carter, Ludwig Göransson and a large ensemble built the eighteenth MCU film. My verdict is eight out of ten: the ruler's rise, fall and rise is familiar, but the beats, city and world are set up nicely, Michael B. Jordan's Killmonger hits hard, and Andy Serkis rules the first half.",
    hashtags: ['BlackPanther', 'Marvel', 'RoadToDoomsday'],
    tags: ['black panther 2018', 'black panther review', 'black panther behind the scenes', 'wakanda', 'chadwick boseman black panther', 'michael b jordan killmonger', 'andy serkis klaue', 'ryan coogler black panther', 'hannah beachler wakanda', 'ruth e carter costumes', 'ludwig goransson score', 'black panther oscars', 'black panther box office', 'avengers infinity war setup', 'avengers doomsday', 'road to doomsday', 'mcu in order'],
  },
  clips: {
    // Killmonger faces T'Challa in the throne room and challenges Wakanda's comfort; Killmonger speaks.
    killmongerComfortable: {from: '01:14:19.20', to: '01:14:22.47', line: `Y'all sitting up here comfortable.`},
    // Klaue grins across the interrogation table at Ross; Klaue speaks.
    klaueMountain: {from: '00:56:56.57', to: '00:57:00.20', line: 'They have a mountain full of it.'},
    // The royal court watches Killmonger demand recognition; Killmonger speaks in English.
    notMyName: {from: '01:15:25.30', to: '01:15:30.30', line: `That's not my name, Princess. / Ask me, King.`},
    // T'Challa pins M'Baku at the waterfall and urges him to live; T'Challa speaks.
    yieldMbaku: {from: '00:27:22.10', to: '00:27:27.80', line: 'You have fought with honor. / Now yield! Your people need you.'},
    // Killmonger stands over the heart-shaped-herb garden; Killmonger speaks.
    burnAll: {from: '01:28:59.70', to: '01:29:01.50', line: 'Burn it all!'},
    // Killmonger stands over the defeated T'Challa at Warrior Falls; Killmonger speaks.
    isThisYourKing: {from: '01:21:01.81', to: '01:21:07.52', line: 'Is this your king? / Is this your king?'},
    // Killmonger answers T'Challa beside the sunset; Killmonger speaks.
    lockMeUp: {from: '01:57:46.44', to: '01:57:51.90', line: 'Why? So you could just lock me up?'},
    // The Wakandan delegation is framed while T'Challa addresses the United Nations; T'Challa speaks.
    wakandaShadows: {from: '02:05:40.45', to: '02:05:44.90', line: 'Wakanda will no longer watch from the shadows.'},

    // T'Challa stands at the front of the Royal Talon Fighter as Wakanda approaches.
    royalAircraftView: {from: '00:12:03.35', to: '00:12:08.55', broll: true},
    // Killmonger enters the Wakandan throne room with W'Kabi behind him.
    killmongerThroneEntrance: {from: '01:13:35.40', to: '01:13:40.60', broll: true},
    // Shuri reveals the two Black Panther suits in her laboratory.
    suitReveal: {from: '00:40:05.28', to: '00:40:10.28', broll: true},
    // The Royal Talon Fighter glides above Wakanda's skyline.
    wakandaArrival: {from: '00:13:07.40', to: '00:13:12.60', broll: true},
    // Black Panther moves through the Nigerian forest, substituting for unavailable Civil War footage.
    civilWarSubstitute: {from: '00:10:36.90', to: '00:10:42.10', broll: true},
    // T'Challa and W'Kabi confer in a composed Wakandan exterior, substituting for behind-the-scenes footage.
    cooglerSubstitute: {from: '00:35:47.40', to: '00:35:52.60', broll: true},
    // A wide view reveals the assembled tribes on the Warrior Falls set, substituting for crew footage.
    fallsSetSubstitute: {from: '00:20:27.40', to: '00:20:32.60', broll: true},
    // The aircraft passes through Wakanda's shimmering camouflage barrier.
    camouflageBarrier: {from: '00:13:02.40', to: '00:13:07.60', broll: true},
    // A high moving view shows Wakanda's dense market streets and transit lanes.
    wakandaMarket: {from: '00:33:07.40', to: '00:33:12.60', broll: true},
    // A maglev train races through the vibranium mine tunnel.
    maglevTrain: {from: '01:10:42.40', to: '01:10:47.60', broll: true},
    // Wakanda's skyline shows towers capped with traditional rounded forms.
    rondavelSkyline: {from: '00:13:22.40', to: '00:13:27.60', broll: true},
    // The Dora Milaje flank the arriving Royal Talon Fighter in red armour.
    doraArrival: {from: '00:13:37.55', to: '00:13:42.75', broll: true},
    // River, Border and other tribes display distinct ceremonial colours at the falls.
    tribeCostumes: {from: '00:22:07.20', to: '00:22:12.40', broll: true},
    // Dora Milaje armour and beadwork fill the frame around Ramonda.
    doraBeadwork: {from: '00:22:39.45', to: '00:22:44.65', broll: true},
    // The Ancestral Plane's acacia tree stands beneath a violet sky.
    ancestralAcacia: {from: '00:30:13.80', to: '00:30:19.00', broll: true},
    // Ceremonial performers dance at Warrior Falls, substituting for recording-studio footage.
    musiciansSubstitute: {from: '00:19:22.40', to: '00:19:27.60', broll: true},
    // Wakandan ceremonial drummers perform during the coronation ritual.
    talkingDrums: {from: '00:19:27.95', to: '00:19:32.95', broll: true},
    // The Busan casino's live music and crowd substitute for unavailable Kendrick Lamar studio footage.
    kendrickSubstitute: {from: '00:42:17.40', to: '00:42:22.60', broll: true},
    // Klaue and Killmonger approach the museum's African-art display.
    klaueMuseum: {from: '00:15:42.40', to: '00:15:47.60', broll: true},
    // Klaue fires his sonic arm cannon into the Busan street chase.
    sonicCannon: {from: '00:51:52.90', to: '00:51:58.10', broll: true},
    // Killmonger strips for ritual combat, revealing the scars across his torso.
    killmongerScars: {from: '01:18:30.40', to: '01:18:35.60', broll: true},
    // Killmonger presents Klaue's body to W'Kabi at the Border Tribe settlement.
    klaueBody: {from: '01:07:57.60', to: '01:08:02.80', broll: true},
    // M'Baku and the Jabari appear above Warrior Falls.
    jabariArrive: {from: '00:23:02.70', to: '00:23:07.90', broll: true},
    // T'Challa releases M'Baku after winning their ritual challenge.
    mbakuSpared: {from: '00:28:02.40', to: '00:28:07.60', broll: true},
    // Killmonger and T'Challa face each other as their Warrior Falls duel begins.
    secondDuel: {from: '01:18:47.60', to: '01:18:52.80', broll: true},
    // Flames spread through the heart-shaped-herb garden after Nakia takes one plant.
    herbGardenBurns: {from: '01:29:17.40', to: '01:29:22.60', broll: true},
    // The Jabari reveal T'Challa lying comatose beneath the snow.
    tchallaInSnow: {from: '01:32:37.40', to: '01:32:42.60', broll: true},
    // Ramonda administers the saved heart-shaped herb to T'Challa.
    ramondaHerb: {from: '01:35:43.40', to: '01:35:48.60', broll: true},
    // T'Challa returns in the Black Panther suit above the battlefield.
    battlefieldReturn: {from: '01:42:27.40', to: '01:42:32.60', broll: true},
    // The Dora Milaje fight Border Tribe warriors beside the Wakandan aircraft.
    doraBattle: {from: '01:45:57.05', to: '01:46:02.25', broll: true},
    // M'Baku and the Jabari break into the battlefield melee.
    jabariCharge: {from: '01:52:12.00', to: '01:52:17.00', broll: true},
    // The purple and gold Panther suits clash on the vibranium-mine tracks.
    mineSuits: {from: '01:50:27.40', to: '01:50:32.60', broll: true},
    // T'Challa and Killmonger sit together before the Wakandan sunset.
    wakandaSunset: {from: '01:57:12.40', to: '01:57:17.60', broll: true},
    // Shuri approaches Bucky Barnes in a quiet Wakandan village.
    buckyVisit: {from: '02:13:57.40', to: '02:14:02.60', broll: true},
    // The Royal Talon Fighter crosses Warrior Falls in a sweeping Wakanda vista.
    wakandaMontage: {from: '00:19:57.40', to: '00:20:02.60', broll: true},
    // Killmonger walks deeper into the throne room toward T'Challa.
    killmongerThroneWalk: {from: '01:13:46.40', to: '01:13:51.60', broll: true},
    // Klaue laughs through Ross's Busan interrogation.
    klaueLaughs: {from: '00:56:37.40', to: '00:56:42.60', broll: true},
    // T'Challa appears before the United Nations, substituting for premiere imagery.
    premiereSubstitute: {from: '02:05:25.40', to: '02:05:30.60', broll: true},
    // The United Nations chamber and audience substitute for unavailable Academy Awards footage.
    oscarsSubstitute: {from: '02:05:49.40', to: '02:05:54.60', broll: true},
    // Ramonda's elaborate white ceremonial costume substitutes for unavailable Oscar-stage footage.
    carterSubstitute: {from: '00:13:56.70', to: '00:14:01.90', broll: true},
    // T'Challa listens quietly to Nakia in Wakanda for the Chadwick Boseman tribute.
    tchallaQuiet: {from: '00:34:07.40', to: '00:34:12.60', broll: true},
    // Shuri works beside Ross in her Wakandan laboratory.
    shuriLab: {from: '01:10:07.40', to: '01:10:12.60', broll: true},
    // M'Baku stands before the gathered Jabari in their mountain hall.
    mbakuJabari: {from: '01:33:07.40', to: '01:33:12.60', broll: true},
    // The Wakandan factions form battle lines, substituting for unavailable Infinity War footage.
    armySubstitute: {from: '01:54:06.90', to: '01:54:12.10', broll: true},
    // Black Panther launches into Wakanda's final battle, substituting for his Infinity War charge.
    chargeSubstitute: {from: '01:44:21.75', to: '01:44:26.95', broll: true},
  },
  beats: [
    {chapter: 'Cold open', say: "A hidden kingdom is about to choose a king. Who gets to rule Wakanda? The crown will pass, the king will fall, and the same man will have to earn his way back. Black Panther follows that journey from the throne room to the falls to a final battle for Wakanda.", shots: [{broll: 'royalAircraftView'}, {image: 'key-art-wakanda-city-ships', at: 'about'}, {image: 'still-man-on-throne-ring', at: 'crown'}, {image: 'still-waterfall-two-men-spear-fight', at: 'fall'}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'One kingdom'}, at: 'Wakanda'}]},

    {clip: 'killmongerComfortable'},
    {say: "My verdict is eight out of ten. The rise, fall and rise of a ruler is familiar. But the beats, the city and the world are set up nicely. Michael B. Jordan's Killmonger hits hard, and Andy Serkis rules the first half.", shots: [{broll: 'killmongerThroneEntrance'}, {card: 'score', at: 'eight', score: '8', reasons: ['Wakanda is set up nicely', 'Killmonger hits hard', 'Klaue rules the first half'], cons: ['Familiar rise-fall-rise story']}, {image: 'still-killmonger-close-up-pointing', at: 'Killmonger'}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'Klaue first'}, at: 'Andy'}]},

    {say: "This is Black Panther, released in February twenty eighteen, and the eighteenth film in the Marvel Cinematic Universe.", shots: [{broll: 'suitReveal'}, {card: 'title', at: 'Black'}, {image: 'poster-theatrical', at: 'released'}, {card: 'numbers', at: 'eighteenth', items: [{value: '18', label: 'MCU film'}]}]},

    {say: "First, the road from Civil War to Ryan Coogler. Then, the design and music of Wakanda, two very different villains, two challenges at the falls, and the battle that decides who controls the kingdom. After that, my take and what followed.", shots: [{broll: 'wakandaArrival'}, {image: 'still-black-panther-suit-arms-spread', at: 'road'}, {image: 'key-art-panther-over-city', at: 'design'}, {image: 'still-killmonger-and-tchalla-face-off', at: 'villains'}, {card: 'steps', at: 'falls', title: 'Two challenges', items: [{year: "M'Baku", text: 'First challenger'}, {year: 'Killmonger', text: 'Second challenger'}]}, {mascot: {pose: 'point', expression: 'neutral', bubble: 'The whole road'}, at: 'followed'}]},

    {chapter: 'The road to Wakanda', say: "Chadwick Boseman first appeared as T'Challa in Captain America: Civil War. That film introduced him before his solo story and placed the death of his father directly before his return home to take the throne.", shots: [{broll: 'civilWarSubstitute'}, {image: 'portrait-chadwick-boseman', at: 'first'}, {image: 'character-poster-tchalla', at: "T'Challa"}, {card: 'steps', at: 'Civil', title: "T'Challa's road", items: [{year: '2016', text: 'Civil War debut'}, {year: '2018', text: 'Black Panther'}]}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'Home next'}, at: 'home'}]},

    {say: "Ryan Coogler was confirmed as director in January twenty sixteen. Discussions restarted after the successful opening of Creed. Kevin Feige had wooed him for months, and Coogler agreed on one condition: he could bring collaborators from his previous films.", shots: [{broll: 'cooglerSubstitute'}, {card: 'steps', at: 'confirmed', title: 'Ryan Coogler', items: [{year: '2013', text: 'Fruitvale Station'}, {year: '2015', text: 'Creed'}, {year: 'Jan 2016', text: 'Director confirmed'}]}, {image: 'still-black-panther-suit-close-up', at: 'collaborators'}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'Team returns'}, at: 'previous'}]},

    {say: "Coogler directed from a screenplay he wrote with Joe Robert Cole. The film became the first Marvel Studios production with a Black director and a predominantly Black cast. Its principal photography ran from January to April twenty seventeen. So how do you build a country that has never been on screen? Start with the tribes.", shots: [{broll: 'fallsSetSubstitute'}, {card: 'list', at: 'screenplay', title: 'Creative leads', items: ['Ryan Coogler — director and co-writer', 'Joe Robert Cole — co-writer']}, {image: 'key-art-cast-hex-banner', at: 'cast'}, {card: 'steps', at: 'January', title: 'Principal photography', items: [{year: 'Jan 2017', text: 'Began'}, {year: 'Apr 2017', text: 'Completed'}]}]},

    {chapter: 'Building Wakanda', say: "Coogler wanted Wakanda to feel like a full country with distinct tribes. He created a project bible for those tribes. Production designer Hannah Beachler then gave them their own sigils, architecture and visual identities.", shots: [{broll: 'camouflageBarrier'}, {image: 'key-art-wakanda-skyline-panther-rock', at: 'Wakanda'}, {card: 'list', at: 'tribes', title: 'A country of tribes', items: ['Border', 'Merchant', 'Golden', 'River', 'Mining', 'Jabari']}, {image: 'portrait-hannah-beachler', caption: 'Hannah Beachler', at: 'Hannah'}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'One country'}, at: 'identities'}]},

    {say: "Beachler researched Sub-Saharan Africa, including Uganda, Rwanda, Burundi, Congo-Kinshasa and Ethiopia. She also drew from Zaha Hadid and the pre-colonial architecture of the Mali Empire and Timbuktu, then advanced those references into Wakanda's technology.", shots: [{broll: 'wakandaMarket'}, {card: 'list', at: 'Africa', title: 'Design research', items: ['Uganda and Rwanda', 'Burundi and Congo-Kinshasa', 'Ethiopia', 'Mali Empire and Timbuktu']}, {image: 'key-art-hex-cast-ships', at: 'Zaha'}, {broll: 'maglevTrain', at: 'Mali'}, {mascot: {pose: 'think', expression: 'neutral', bubble: 'Past to future'}, at: 'advanced'}]},

    {say: "Rondavels appear on top of Wakanda's skyscrapers. Beachler wanted the future to grow naturally from existing architecture instead of from colonization. The vehicles followed the same logic, including a maglev train, the Royal Talon Fighter and the Dragon Flyer. Now the part that took the most hands: the costumes.", shots: [{broll: 'rondavelSkyline'}, {image: 'key-art-panther-over-city', at: 'top'}, {card: 'list', at: 'future', title: 'Wakandan design', items: ['Traditional forms', 'Advanced technology', 'Distinct tribal identities']}, {image: 'key-art-hex-cast-ships', at: 'vehicles'}, {mascot: {pose: 'point', expression: 'neutral', bubble: 'Built forward'}, at: 'including'}]},

    {say: "Costume designer Ruth E. Carter created seven hundred costumes. She drew on peoples including the Maasai, the Himba and the Zulu, and gave each Wakandan tribe its own colours and patterns.", shots: [{broll: 'doraArrival'}, {image: 'still-okoye-dora-milaje-spears-field', at: 'Carter'}, {card: 'numbers', at: 'seven', items: [{value: '700', label: 'costumes created'}]}, {broll: 'tribeCostumes', at: 'peoples'}, {card: 'list', at: 'Maasai', title: 'Costume references', items: ['Maasai', 'Himba', 'Zulu']}, {image: 'still-women-warriors-at-waterfall', at: 'colours'}]},

    {say: "The Dora Milaje costumes used red across designs connected to different African cultures. Their beaded tabards carry talismans imagined as passing from mother to daughter. T'Challa's clothes combine his roles as king and military leader.", shots: [{broll: 'doraBeadwork'}, {image: 'still-okoye-dora-milaje-spears-field', at: 'costumes'}, {card: 'list', at: 'beaded', title: 'Dora Milaje design', items: ['Red armour', 'Beaded tabards', 'Inherited talismans']}, {image: 'still-black-panther-suit-close-up', at: "T'Challa"}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'Royal and military'}, at: 'combine'}]},

    {say: "The film's visual language joins advanced machines to royal rituals and tribal identities. ILM built the Ancestral Plane as a full computer-made world with an acacia tree and a Northern Lights sky. One critic called it Afro-futuristic, and the production began with real cultures and architecture before building outward.", shots: [{broll: 'ancestralAcacia'}, {image: 'still-acacia-tree-purple-sky', at: 'language'}, {image: 'still-black-panther-suit-lattice-top', at: 'machines'}, {card: 'list', at: 'Afro-futuristic', title: 'Design approach', items: ['Research first', 'Distinct traditions', 'Technology built outward']}, {mascot: {pose: 'think', expression: 'neutral', bubble: 'Research first'}, at: 'production'}]},

    {say: "Composer Ludwig Göransson travelled to Africa after reading the script. He was especially drawn to the talking drum and the tambin, or Fula flute, for character themes. Horns became another part of the score's musical vocabulary.", shots: [{broll: 'musiciansSubstitute'}, {card: 'list', at: 'travelled', title: 'The sound of Wakanda', items: ['Talking drum', 'Tambin or Fula flute', 'Horns']}, {broll: 'talkingDrums', at: 'talking'}, {image: 'key-art-gold-suit', at: 'character'}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'Three voices'}, at: 'vocabulary'}]},

    {say: "Kendrick Lamar produced the curated soundtrack, Black Panther: The Album, with Top Dawg Entertainment founder Anthony Tiffith. Coogler wanted original Lamar songs because he said their artistic themes aligned with themes explored by the film. But a kingdom this carefully built needs a threat. And the first one arrives with an arm cannon.", shots: [{broll: 'kendrickSubstitute'}, {card: 'list', at: 'curated', title: 'Two connected releases', items: ['Ludwig Göransson — score', 'Kendrick Lamar and Anthony Tiffith — curated album']}, {image: 'key-art-cast-throne-room', at: 'Coogler'}, {mascot: {pose: 'point', expression: 'neutral', bubble: 'Score plus album'}, at: 'songs'}]},

    {say: "If this road through Wakanda is working for you, subscribe and tap the bell. The next challenge changes the king, and the choice T'Challa made at his first coronation becomes the reason he can return.", shots: [{card: 'subscribe'}]},

    {chapter: 'Two villains', say: "The story introduces its threat through Ulysses Klaue. Andy Serkis returns to the role from Avengers: Age of Ultron. Klaue is a black-market arms dealer with knowledge of Wakanda and access to vibranium.", shots: [{broll: 'klaueMuseum', at: 'story'}, {mascot: {pose: 'point', expression: 'neutral', bubble: 'First threat'}, at: 'threat'}, {image: 'portrait-andy-serkis', caption: 'Andy Serkis', at: 'Serkis'}, {card: 'list', at: 'returns', title: 'Ulysses Klaue', items: ['Returns from Age of Ultron', 'Black-market arms dealer', 'Knows about Wakanda']}, {image: 'still-black-panther-on-car-night-chase', at: 'vibranium'}]},

    {clip: 'klaueMountain'},
    {say: "Klaue's theft pulls T'Challa, Okoye and Nakia to Busan. The pursuit ends with Klaue in custody, where he tells Everett Ross that Wakanda's international image hides a technologically advanced civilization. Erik Stevens then attacks to extract him, and Ross is gravely injured protecting Nakia.", shots: [{broll: 'sonicCannon'}, {image: 'still-black-panther-on-car-night-chase', at: 'pulls'}, {card: 'steps', at: 'custody', title: 'The Busan turn', items: [{year: 'Theft', text: 'Klaue draws Wakanda out'}, {year: 'Caught', text: 'Ross gets the truth'}, {year: 'Escape', text: 'Erik attacks'}]}, {mascot: {pose: 'think', expression: 'neutral', bubble: 'The front drops'}, at: 'hides'}, {image: 'still-killmonger-close-up-pointing', at: 'Erik'}]},

    {say: "Erik Stevens is N'Jadaka, the son of T'Chaka's brother N'Jobu. He grew into a United States black-operations Navy SEAL called Killmonger. His claim is personal, royal and tied to Wakanda's decision to leave him behind.", shots: [{broll: 'killmongerScars'}, {card: 'steps', at: "N'Jadaka", title: 'Erik Stevens', items: [{year: 'Son', text: "N'Jobu's son"}, {year: 'SEAL', text: 'Black-operations soldier'}, {year: 'Claim', text: 'A claim to the throne'}]}, {image: 'still-killmonger-and-tchalla-face-off', at: 'claim'}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'A royal claim'}, at: 'royal'}]},

    {clip: 'notMyName'},
    {say: "Killmonger kills Klaue and carries his body to Wakanda. Before the tribal elders, he reveals his identity and asserts his right to challenge T'Challa. Klaue is gone, and Killmonger's challenge begins. Now watch what happens at the waterfall.", shots: [{broll: 'klaueBody'}, {card: 'steps', at: 'carries', title: 'One villain replaces another', items: [{year: 'Klaue', text: 'Killed by Killmonger'}, {year: "N'Jadaka", text: 'Identity revealed'}, {year: 'Challenge', text: 'Claim asserted'}]}, {mascot: {pose: 'point', expression: 'neutral', bubble: 'The real challenge'}, at: 'challenge'}, {image: 'still-man-on-throne-ring', at: 'gone'}]},

    {chapter: 'The challenge at the falls', say: "At T'Challa's coronation, M'Baku challenges him in ritual combat without the heart-shaped herb. T'Challa defeats him, but persuades him to yield instead of die. That choice comes back later.", shots: [{broll: 'jabariArrive'}, {image: 'still-waterfall-shirtless-man', at: 'coronation'}, {image: 'still-waterfall-two-men-spear-fight', at: 'combat'}, {card: 'steps', at: 'defeats', title: 'First challenge', items: [{year: 'Fight', text: "T'Challa defeats M'Baku"}, {year: 'Choice', text: "M'Baku yields"}]}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'He yields'}, at: 'yield'}]},

    {clip: 'yieldMbaku'},
    {say: "The first waterfall fight establishes the rule of succession. The herb is removed, the challenger can take the crown through combat, and the defeated fighter can yield. Those same rules return when Killmonger makes his claim.", shots: [{broll: 'mbakuSpared'}, {image: 'still-women-warriors-at-waterfall', at: 'waterfall'}, {card: 'list', at: 'herb', title: 'Ritual combat', items: ['Herb removed', 'Crown decided in combat', 'Defeated fighter may yield']}, {mascot: {pose: 'point', expression: 'neutral', bubble: 'Same rules'}, at: 'same'}]},

    {say: "Killmonger then challenges T'Challa under that system. He severely injures him, kills Zuri, and throws T'Challa over the waterfall. With the king presumed dead, Killmonger takes the herb and orders the remaining plants burned.", shots: [{broll: 'secondDuel'}, {image: 'key-art-purple-banner-marvel', at: "T'Challa"}, {image: 'still-waterfall-shirtless-man', at: 'injures'}, {card: 'steps', at: 'waterfall', title: 'Second challenge', items: [{year: 'Fall', text: "T'Challa is presumed dead"}, {year: 'Crown', text: 'Killmonger becomes king'}, {year: 'Herb', text: 'Remaining plants ordered burned'}]}, {mascot: {pose: 'shrug', expression: 'neutral', bubble: 'King fallen'}, at: 'dead'}]},

    {clip: 'burnAll'},
    {say: "Nakia saves one heart-shaped herb. She, Shuri, Ramonda and Ross seek help from the Jabari. There they find T'Challa alive, rescued by the same people whose leader he spared during the first challenge.", shots: [{broll: 'herbGardenBurns'}, {card: 'steps', at: 'heart-shaped', title: 'The return begins', items: [{year: 'Herb', text: 'Nakia saves it'}, {year: 'Jabari', text: 'The group asks for help'}, {year: "T'Challa", text: 'Found alive'}]}, {image: 'still-acacia-tree-purple-sky', at: 'alive'}, {mascot: {pose: 'point', expression: 'neutral', bubble: 'Choice returns'}, at: 'same'}, {image: 'still-black-panther-suit-hands-on-chest', at: 'spared'}]},

    {say: "The Jabari rescue repays T'Challa for letting M'Baku live. The saved herb restores him. T'Challa's rise, fall and rise is now complete. Kelli Weston of Sight and Sound wrote that comparisons to The Lion King are well earned. He returns to dispute Killmonger's rule.", shots: [{broll: 'tchallaInSnow'}, {card: 'steps', at: 'rescue', title: "T'Challa's path", items: [{year: 'Rise', text: 'Crowned king'}, {year: 'Fall', text: 'Defeated at the falls'}, {year: 'Rise', text: 'Restored by the herb'}]}, {broll: 'ramondaHerb', at: 'saved'}, {image: 'still-black-panther-suit-hands-on-chest', at: 'restores'}, {image: 'key-art-panther-on-rock-sunrise', at: 'complete'}, {mascot: {pose: 'point', expression: 'wink', bubble: 'Lion King?'}, at: 'Lion'}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'Back to fight'}, at: 'returns'}]},

    {chapter: 'The final battle', say: "Killmonger prepares to send Wakandan weapons to operatives around the world. T'Challa returns before the aircraft leave. The conflict splits Wakanda. W'Kabi's army fights Shuri and the Dora Milaje, Ross shoots down the planes that carry the weapons, and T'Challa takes on Killmonger in the mine.", shots: [{broll: 'battlefieldReturn'}, {image: 'still-black-panther-purple-glow-suit', at: 'send'}, {card: 'steps', at: 'weapons', title: 'The final conflict', items: [{year: 'Arms', text: 'Prepared for shipment'}, {year: 'Return', text: "T'Challa challenges the rule"}, {year: 'Battle', text: 'Wakanda divides'}]}, {image: 'still-black-panther-suit-arms-spread', at: 'Ross'}, {mascot: {pose: 'point', expression: 'neutral', bubble: 'Planes stopped'}, at: 'planes'}]},

    {say: "W'Kabi and the Border Tribe fight Shuri, Nakia and the Dora Milaje. M'Baku and the Jabari arrive to reinforce T'Challa. When Okoye confronts W'Kabi, he and his fighters stand down. Then comes the sunset, and the decision that changes Wakanda.", shots: [{broll: 'doraBattle'}, {image: 'still-black-panther-suit-crouch-in-dark', at: 'Border'}, {card: 'list', at: 'Shuri', title: 'Battle lines', items: ['Border Tribe', 'Dora Milaje', 'Jabari reinforcements']}, {broll: 'jabariCharge', at: "M'Baku"}, {image: 'key-art-wakanda-cast-mountains', at: 'Jabari'}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'Jabari arrive'}, at: 'reinforce'}]},

    {clip: 'isThisYourKing'},
    {say: "T'Challa and Killmonger fight in the vibranium mine wearing related nanotechnology suits. T'Challa disrupts Killmonger's suit and wounds him. Killmonger refuses healing, and T'Challa takes him outside to see the Wakandan sunset.", shots: [{broll: 'mineSuits'}, {image: 'still-black-panther-suit-lattice-top', at: 'Killmonger'}, {image: 'still-black-panther-purple-glow-suit', at: 'suits'}, {card: 'steps', at: 'disrupts', title: 'The mine', items: [{year: 'Suit', text: 'Technology disrupted'}, {year: 'Wound', text: 'Killmonger falls'}, {year: 'Sunset', text: 'Taken outside'}]}, {image: 'key-art-panther-on-rock-sunrise', at: 'sunset'}]},

    {clip: 'lockMeUp'},
    {say: "After the battle, T'Challa changes Wakanda's direction. He establishes an outreach center at the Oakland building where N'Jobu died. In the mid-credits scene, he appears at the United Nations and reveals Wakanda's true nature to the world.", shots: [{broll: 'wakandaSunset'}, {image: 'key-art-wakanda-city-ships', at: 'battle'}, {card: 'steps', at: 'outreach', title: 'A new direction', items: [{year: 'Oakland', text: 'Outreach center'}, {year: 'UN', text: 'Wakanda steps forward'}]}, {image: 'key-art-panther-on-rock-sunrise', at: 'United'}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'Open the door'}, at: 'world'}]},

    {say: "A second credits scene returns to Bucky Barnes. Shuri is helping with his rehabilitation in Wakanda. That image places the kingdom directly beside the next film on this road, Avengers: Infinity War.", shots: [{broll: 'buckyVisit'}, {image: 'key-art-purple-banner-marvel', at: 'credits'}, {card: 'list', at: 'rehabilitation', title: 'The road continues', items: ['Bucky in Wakanda', 'Shuri helps his recovery', 'Infinity War next']}, {image: 'key-art-cast-throne-room', at: 'kingdom'}, {card: 'next', at: 'Infinity'}]},

    {chapter: 'My take', say: "The story is generic, rise and fall and rise of ruler, but the beats, city and world are setup nicely.", shots: [{broll: 'wakandaMontage'}, {card: 'score', at: 'generic', score: '8', reasons: ['Beats set up nicely', 'City set up nicely', 'World set up nicely'], cons: ['Generic rise-fall-rise story']}, {image: 'key-art-wakanda-skyline-panther-rock', at: 'city'}, {mascot: {pose: 'thumbsUp', expression: 'happy', bubble: 'Eight out of ten'}, at: 'world'}]},

    {say: "Michael B. Jordan hits so well as Killmonger, also Andy Serkis rules in first half. Eight out of ten.", shots: [{broll: 'killmongerThroneWalk'}, {image: 'still-killmonger-close-up-pointing', at: 'Jordan'}, {broll: 'klaueLaughs', at: 'Andy'}, {image: 'portrait-andy-serkis', caption: 'Andy Serkis', at: 'Serkis'}]},

    {chapter: 'What happened next', say: "Black Panther earned about one point three five billion dollars worldwide across all releases, according to Box Office Mojo. Rotten Tomatoes lists a ninety-six percent Tomatometer from five hundred twenty-six critic reviews, with an average rating of eight point three.", shots: [{broll: 'premiereSubstitute'}, {image: 'poster-theatrical', at: 'earned'}, {card: 'numbers', at: 'one', items: [{value: '$1.35B', label: 'worldwide'}]}, {mascot: {pose: 'point', expression: 'neutral', bubble: 'Global result'}, at: 'worldwide'}, {card: 'numbers', at: 'ninety-six', items: [{value: '96%', label: 'Tomatometer'}, {value: '526', label: 'critic reviews'}, {value: '8.30', label: 'average rating'}]}]},

    {say: "The film received seven Academy Award nominations. It became the first superhero film nominated for Best Picture. It won three Oscars: Best Costume Design, Best Production Design and Best Original Score.", shots: [{broll: 'oscarsSubstitute'}, {card: 'numbers', at: 'received', items: [{value: '7', label: 'Oscar nominations'}, {value: '3', label: 'Oscar wins'}]}, {card: 'list', at: 'Best', title: 'The three wins', items: ['Costume Design', 'Production Design', 'Original Score']}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'Three wins'}, at: 'three'}, {broll: 'carterSubstitute', at: 'Costume'}, {image: 'poster-theatrical', at: 'Production'}]},

    {say: "Chadwick Boseman died in August twenty twenty, from colon cancer. Ryan Coogler, Kevin Feige and Marvel Studios executives had been unaware of his illness. Black Panther: Wakanda Forever followed in November twenty twenty-two, with Coogler returning as co-writer and director.", shots: [{broll: 'tchallaQuiet'}, {image: 'portrait-chadwick-boseman', caption: 'Chadwick Boseman', at: 'died'}, {card: 'steps', at: 'Wakanda', title: 'The story continued', items: [{year: '2020', text: 'Chadwick Boseman died'}, {year: '2022', text: 'Wakanda Forever released'}]}, {image: 'key-art-cast-throne-room', at: 'Coogler'}]},

    {say: "The Doomsday road still includes Wakanda. Letitia Wright is listed as Shuri, now Black Panther, and Winston Duke as M'Baku. Wakandans are among the groups converging from different universes to face Doctor Doom.", shots: [{broll: 'shuriLab'}, {card: 'doom', at: 'road', poster: 'doom-teaser-poster', lines: ['Wakandans return', 'Shuri is Black Panther', "M'Baku is listed", 'Heroes face Doctor Doom']}, {broll: 'mbakuJabari', at: 'Winston'}, {image: 'key-art-wakanda-cast-mountains', at: "M'Baku"}, {image: 'doom-teaser-poster', at: 'Doctor'}]},

    {say: "Before that future, the next stop is Avengers: Infinity War. It is the nineteenth MCU film, directed by Anthony and Joe Russo. Chadwick Boseman, Danai Gurira and Letitia Wright are among its ensemble cast.", shots: [{broll: 'armySubstitute'}, {card: 'next', at: 'future'}, {image: 'key-art-cast-hex-banner', at: 'Chadwick'}, {mascot: {pose: 'point', expression: 'neutral', bubble: 'Infinity War next'}, at: 'ensemble'}]},

    {clip: 'wakandaShadows'},
    {say: "If you want to continue from this kingdom into that battle, like the video, share it with another Marvel fan, and meet me at Avengers: Infinity War.", shots: [{broll: 'chargeSubstitute'}, {card: 'outro', at: 'continue'}]},
    {hold: 20, shots: [{card: 'endscreen'}]},
  ],
};

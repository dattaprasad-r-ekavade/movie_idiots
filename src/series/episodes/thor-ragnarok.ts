// Road to Doomsday: Thor: Ragnarok (2017). English long-form revisit, 1920x1080.
// Thesis episode (docs/road-to-doomsday.md): the owner's verdict, 9/10, "perfect reset for Thor's character,
// and settings and themes are just the best to explore and enjoy. most entertaining Thor movie", stated in
// the first 30 s; each chapter shows how the film rebuilt Thor.
// Short film clips (6 s or less) from the owner's copy play as transformative commentary in the theatre frame.
// Facts: SOURCES below. Dialogue and b-roll timecodes were selected against the owner's film copy.
import type {Episode} from '../types';

const RAGNAROK = 'D:/Movies/MCU/Thor - Ragnarok (2017).mkv';

export const SOURCES = [
  {url: 'https://en.wikipedia.org/wiki/Thor:_Ragnarok', note: 'Cast and character details; Hemsworth being bored after four films; the franchise reset; Waititi hiring and sizzle reel; improvisation; cameos; Hela influences and training; Planet Hulk development; Hulk performance capture; production, ending, post-credits, worldwide gross and opening weekend.'},
  {url: 'https://www.boxofficemojo.com/title/tt3501632/', note: 'Domestic opening $122,744,989; worldwide $855,301,806; reported budget $180,000,000.'},
  {url: 'https://www.rottentomatoes.com/m/thor_ragnarok_2017', note: 'Tomatometer 93% from 437 critic reviews.'},
  {url: 'https://en.wikipedia.org/wiki/Avengers:_Doomsday', note: 'United States release December 18, 2026; Chris Hemsworth as Thor and Tom Hiddleston as Loki are in the cast.'},
  {url: 'https://en.wikipedia.org/wiki/Black_Panther_(film)', note: 'Next film on the road: Black Panther (2018).'},
];

export const episode: Episode = {
  slug: 'thor-ragnarok',
  film: 'Thor: Ragnarok',
  year: 2017,
  title: 'Thor: Ragnarok (2017): The Reset That Remade Thor | Road to Doomsday',
  source: RAGNAROK,
  next: 'Black Panther',
  sources: SOURCES,
  musicCredit: '"Golden Hour", original music made for Movie Idiots. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0). Orchestral samples: VSCO 2 Community Edition by Versilian Studios and Simon Dalzell.',
  youtube: {
    hi: {title: 'Thor: Ragnarok (2017): Thor को नया बना देने वाला Reset | Road to Doomsday', description: 'चार फिल्मों के बाद Chris Hemsworth Thor से थोड़ा ऊब चुके थे। Taika Waititi ने पुराना ढांचा तोड़ा, improv को खुला छोड़ा, Planet Hulk को Sakaar में मिलाया और Thor को पूरी तरह reset कर दिया। मेरा verdict: नौ out of ten। Thor के character के लिए perfect reset, explore करने के लिए बेहतरीन settings और themes, और सबसे entertaining Thor movie।'},
    description: "After four films, Chris Hemsworth was a bit bored with Thor. Taika Waititi answered by dismantling the old version and rebuilding him through improvisation, Sakaar, Hela, Hulk and the fall of Asgard. My verdict: nine out of ten. It is the perfect reset for Thor's character, its settings and themes are the best to explore and enjoy, and it is the most entertaining Thor movie.",
    hashtags: ['ThorRagnarok', 'Marvel', 'RoadToDoomsday'],
    tags: ['thor ragnarok', 'thor ragnarok review', 'thor ragnarok behind the scenes', 'chris hemsworth thor', 'taika waititi thor', 'cate blanchett hela', 'mark ruffalo hulk', 'planet hulk sakaar', 'thor ragnarok improvisation', 'asgard is a people', 'thor ragnarok box office', 'thor ragnarok post credit scene', 'mcu phase 3', 'mcu in order', 'mcu rewatch before doomsday', 'road to doomsday', 'avengers doomsday', 'marvel history'],
  },
  clips: {
    // Thor, hanging in Surtur's cage, narrates his predicament to the audience.
    cageMonologue: {from: '00:00:55.84', to: '00:01:01.54', line: `Now, I know what you're thinking. / "Oh, no! Thor's in a cage. / How did this happen?"`},
    // Hela orders Thor and Loki to submit on the Norwegian clifftop.
    helaKneel: {from: '00:23:50.46', to: '00:23:52.72', line: 'Kneel.'},
    // Thor is restrained beneath the red Sakaar welcome projection as its recorded voice announces the Grandmaster.
    grandmasterIntro: {from: '00:36:21.07', to: '00:36:25.04', line: 'You are now meeting the Grandmaster.'},
    // Korg, standing beside Thor in the gladiator quarters, calmly tells him why his first revolution failed.
    korgPamphlets: {from: '00:41:43.58', to: '00:41:46.99', line: `Well, I tried to start a revolution, / but didn't print enough pamphlets.`},
    // Thor excitedly recognizes Hulk across the arena.
    friendFromWork: {from: '00:54:00.47', to: '00:54:06.01', line: `We know each other. / He's a friend from work.`},
    // Hulk rejects Thor's attempt to address Bruce Banner.
    noBannerOnlyHulk: {from: '00:54:50.02', to: '00:54:54.56', line: 'No Banner. Only Hulk.'},
    // Thor tries Tony Stark's Quinjet password and the computer accepts his nickname.
    pointBreak: {from: '01:14:15.15', to: '01:14:19.11', line: 'Point Break. / Welcome, Point Break.'},
    // Thor, Valkyrie and Banner react in the doorway while Loki delivers his off-screen deadpan "Surprise."
    lokiSurprise: {from: '01:24:54.36', to: '01:24:58.95', line: 'Surprise.'},
    // Odin asks Thor the question that triggers his lightning awakening.
    godOfHammers: {from: '01:48:03.22', to: '01:48:07.69', line: 'Are you Thor, the God of Hammers?'},
    // Odin reframes Asgard for Thor during their final vision.
    asgardNotPlace: {from: '01:48:20.20', to: '01:48:23.32', line: 'Asgard is not a place. Never was.'},

    // Thor hangs upside down in a cage above the glowing Muspelheim cavern.
    surturCage: {from: '00:00:55.84', to: '00:01:01.84', broll: true},
    // Surtur looms over the chained Thor in his volcanic throne chamber.
    surturReveal: {from: '00:01:52.78', to: '00:01:57.78', broll: true},
    // Thor swings gently upside down while talking from the chain cage.
    thorUpsideDown: {from: '00:03:09.98', to: '00:03:14.98', broll: true},
    // Thor fights through Surtur's fiery army with Mjolnir amid flying debris.
    muspelheimBattle: {from: '00:04:53.98', to: '00:04:59.98', broll: true},
    // Thor raises Mjolnir as a huge fire creature closes in through the smoke.
    dragonChase: {from: '00:05:48.91', to: '00:05:53.91', broll: true},
    // Thor returns with Surtur's crown in the orange glow of the Bifrost chamber.
    bifrostArrival: {from: '00:07:13.29', to: '00:07:18.29', broll: true},
    // Skurge speaks with Thor beside the open Bifrost gate and its snowy horizon.
    skurgeBifrost: {from: '00:09:13.65', to: '00:09:18.65', broll: true},
    // A bright exterior establishes Asgard's palace and its monumental golden statue.
    asgardStatue: {from: '00:09:57.64', to: '00:10:02.64', broll: true},
    // The costumed Odin actor performs Loki's melodramatic palace play.
    lokiPlay: {from: '00:11:35.76', to: '00:11:41.76', broll: true},
    // Thor confronts disguised Loki before the gathered Asgardian court.
    throneReveal: {from: '00:12:36.90', to: '00:12:41.90', broll: true},
    // Thor stands in shadow beneath the Sanctum's circular window.
    strangeSanctum: {from: '00:15:30.54', to: '00:15:35.54', broll: true},
    // Thor faces Doctor Strange inside the dim, wood-lined Sanctum study.
    sanctumStudy: {from: '00:16:07.91', to: '00:16:12.91', broll: true},
    // Odin speaks closely with Thor on the windy green Norwegian clifftop.
    norwayCliffs: {from: '00:20:35.40', to: '00:20:40.40', broll: true},
    // Thor and Loki watch Odin's golden light fade beside the sea.
    odinFarewell: {from: '00:21:58.28', to: '00:22:03.28', broll: true},
    // Hela steps through a green portal in full black armor and antlered crown.
    helaArrival: {from: '00:23:09.45', to: '00:23:14.45', broll: true},
    // Hela stands triumphant on the clifftop immediately after catching Mjolnir.
    mjolnirShatters: {from: '00:24:31.64', to: '00:24:37.24', broll: true},
    // Skurge kneels in armor after Hela's violent arrival on Asgard.
    skurgeSubmits: {from: '00:25:51.82', to: '00:25:56.82', broll: true},
    // Hela surveys Asgard with Skurge and the mountains behind her.
    helaAsgard: {from: '00:27:37.14', to: '00:27:43.14', broll: true},
    // Valkyrie stands over Thor in Sakaar's colorful scrapyard.
    valkyrieScrapyard: {from: '00:28:59.41', to: '00:29:04.41', broll: true},
    // Valkyrie steadies her weapon beside the scavenger ship after capturing Thor.
    valkyrieCapture: {from: '00:30:24.33', to: '00:30:29.33', broll: true},
    // Valkyrie's ship tears through the crowded, kinetic streets of Sakaar.
    sakaarCity: {from: '00:33:47.76', to: '00:33:52.76', broll: true},
    // Thor is pinned in the transport chair beneath the Grandmaster's neon projection.
    grandmasterHologram: {from: '00:36:01.43', to: '00:36:06.43', broll: true},
    // Thor sits uneasily in the Grandmaster's bright palace with revelers behind him.
    thorPalaceChair: {from: '00:39:26.81', to: '00:39:31.81', broll: true},
    // Korg and Thor walk together through the gold-and-white gladiator quarters.
    korgPrison: {from: '00:41:59.23', to: '00:42:04.23', broll: true},
    // Hela examines the false Infinity Gauntlet in Odin's dark treasure vault.
    helaVault: {from: '00:44:21.39', to: '00:44:26.39', broll: true},
    // Thor sits alone below the cell's geometric gold wall while honoring Odin.
    thorCellPrayer: {from: '00:46:12.48', to: '00:46:17.48', broll: true},
    // Thor is marched between guards through the gladiator processing corridor.
    gladiatorCorridor: {from: '00:50:55.89', to: '00:51:00.89', broll: true},
    // Helmeted Thor waits beneath the arena lights before the champion enters.
    arenaEntrance: {from: '00:53:16.15', to: '00:53:21.15', broll: true},
    // Thor and Hulk clash across the arena floor as the crowd watches.
    hulkReveal: {from: '00:54:11.25', to: '00:54:17.25', broll: true},
    // Hulk smashes through the arena rubble during his fight with Thor.
    arenaFight: {from: '00:56:10.99', to: '00:56:15.99', broll: true},
    // A wide arena view catches Thor surging with blue lightning.
    thorLightning: {from: '00:58:24.30', to: '00:58:29.30', broll: true},
    // Thor and Hulk face one another inside Hulk's dim apartment.
    hulkApartment: {from: '01:01:26.83', to: '01:01:31.83', broll: true},
    // Thor speaks earnestly in the red-and-white Hulk quarters.
    thorHulkQuarters: {from: '01:05:25.61', to: '01:05:30.61', broll: true},
    // Thor squeezes through a crowded doorway during his escape attempt.
    thorEscape: {from: '01:07:18.27', to: '01:07:23.27', broll: true},
    // Hulk raises both fists in anger inside his Sakaar apartment.
    hulkRages: {from: '01:08:55.61', to: '01:09:00.61', broll: true},
    // Valkyrie watches Thor from across her bright, cluttered quarters.
    valkyrieDrinks: {from: '01:11:56.23', to: '01:12:01.23', broll: true},
    // Thor works at the Quinjet controls in his red cape and armor.
    quinjet: {from: '01:14:04.86', to: '01:14:09.86', broll: true},
    // Thor and Banner confer in the cockpit while Sakaar fills the windows.
    bannerCockpit: {from: '01:17:06.75', to: '01:17:12.65', broll: true},
    // Valkyrie lunges at Loki in the corridor during their fast hand-to-hand fight.
    valkyrieLokiFight: {from: '01:19:54.19', to: '01:19:59.19', broll: true},
    // Banner talks closely with Thor against the Quinjet's red interior wall.
    bannerPepTalk: {from: '01:21:16.85', to: '01:21:22.45', broll: true},
    // Valkyrie listens inside the green-lit ship as the escape plan takes shape.
    valkyrieEscapePlan: {from: '01:24:22.62', to: '01:24:27.62', broll: true},
    // Thor, Loki, Korg and the rebels stride through the Grandmaster's palace.
    revengersMarch: {from: '01:28:02.95', to: '01:28:07.95', broll: true},
    // Loki watches the hangar battle in dark armor under teal light.
    lokiHangar: {from: '01:30:46.42', to: '01:30:51.42', broll: true},
    // A giant Grandmaster projection addresses Sakaar's assembled citizens.
    grandmasterBroadcast: {from: '01:31:59.22', to: '01:32:04.22', broll: true},
    // The stolen Commodore flies over Sakaar's dense blue-and-gold skyline.
    sakaarSkylineEscape: {from: '01:35:17.21', to: '01:35:22.21', broll: true},
    // The Commodore races into the bright purple wormhole.
    wormhole: {from: '01:37:34.29', to: '01:37:39.29', broll: true},
    // The Revengers descend toward Asgard in a vertical rainbow Bifrost flare.
    asgardReturn: {from: '01:38:03.36', to: '01:38:08.36', broll: true},
    // Thor looks out over occupied Asgard from a high palace balcony.
    thorBalcony: {from: '01:40:22.27', to: '01:40:27.27', broll: true},
    // Valkyrie lands amid Hela's soldiers on the rain-swept Bifrost bridge.
    asgardEvacuation: {from: '01:43:07.43', to: '01:43:12.43', broll: true},
    // Hulk grapples with Fenris amid shattered stone and rushing water.
    hulkFenris: {from: '01:46:08.03', to: '01:46:13.03', broll: true},
    // Odin appears in warm light during Thor's quiet final vision.
    odinVision: {from: '01:48:20.10', to: '01:48:25.10', broll: true},
    // Thor drops onto the bridge in a brilliant blue lightning strike.
    lightningAwakening: {from: '01:49:33.80', to: '01:49:38.80', broll: true},
    // Thor and Hela struggle in the dark green haze above the bridge.
    helaThorBridge: {from: '01:50:56.49', to: '01:51:01.49', broll: true},
    // Frightened Asgardian families huddle together aboard the refugee ship.
    asgardianRefugees: {from: '01:53:05.95', to: '01:53:10.95', broll: true},
    // Hela turns toward the flames as giant Surtur rises behind her.
    surturRises: {from: '01:55:04.46', to: '01:55:09.46', broll: true},
    // Burning Asgard buckles around Surtur as the realm is destroyed.
    asgardDestroyed: {from: '01:57:24.44', to: '01:57:29.44', broll: true},
    // Thor, Valkyrie, Loki, Korg and Hulk gather on the refugee ship's bridge.
    refugeeShip: {from: '01:57:40.51', to: '01:57:45.51', broll: true},
    // Sanctuary II fills the darkness ahead of the tiny Asgardian refugee ship.
    sanctuaryII: {from: '02:02:46.24', to: '02:02:52.24', broll: true},
  },
  beats: [
    // Cold open: dialogue first, thesis in the first 30 s, title, then the plan.
    {chapter: 'Cold open', clip: 'cageMonologue'},
    {say: "Here's my verdict. This is the perfect reset for Thor's character. The settings and themes are the best to explore and enjoy, and it is the most entertaining Thor movie. Nine out of ten. Thor: Ragnarok.", shots: [{broll: 'surturReveal'}, {broll: 'arenaFight', at: 'settings'}, {broll: 'hulkFenris', at: 'entertaining'}, {card: 'title', at: 'Thor:'}]},
    {say: "To see how that reset happened, we'll follow five things. A bored leading man. An improvising director. A punk goddess. A borrowed Hulk story. And an ending that turns a kingdom into its people.", shots: [{broll: 'thorEscape'}, {image: 'key-art-hela-symbol'}, {image: 'still-asgard-lightning'}]},

    // Evidence 1: the old Thor had to be dismantled.
    {chapter: 'Bored of Thor', say: "The rebuild began with Chris Hemsworth. After playing Thor four times, he had grown a bit bored. He wanted risks and experiments. So this Thor gets shorter hair, a different outfit, a broken hammer, and one less eye.", shots: [{image: 'portrait-chris-hemsworth', caption: 'Chris Hemsworth'}, {broll: 'thorUpsideDown', at: 'bored'}, {image: 'still-thor-short-hair-hangar', at: 'shorter'}, {image: 'still-thor-red-cape-green', at: 'broken'}]},
    {say: "The film is set four years after The Dark World, and Hemsworth wanted something lighter than the earlier Thor films. He said the earlier films had done regal and Shakespeare. He wanted to get back to more of a sense of adventure and fun, and to do something unexpected.", shots: [{broll: 'throneReveal'}, {broll: 'dragonChase', at: 'lighter'}, {mascot: {pose: 'shrug', expression: 'neutral', bubble: 'Try different'}, at: 'regal'}, {broll: 'bifrostArrival', at: 'adventure'}]},
    {say: "By October twenty fifteen, Taika Waititi had entered negotiations to direct. His pitch included a sizzle reel built from other films, including Big Trouble in Little China, with Led Zeppelin's Immigrant Song driving it. Kevin Feige said that reel defined what Taika would do.", shots: [{image: 'key-art-hela-symbol'}, {broll: 'muspelheimBattle', at: 'sizzle'}, {card: 'numbers', at: 'Immigrant', items: [{value: '2015', label: 'Waititi entered talks'}, {value: '1 song', label: 'song in the sizzle reel'}]}, {mascot: {pose: 'point', expression: 'happy', bubble: 'Reset button'}, at: 'defined'}]},
    {say: "The script had already changed hands. Marvel announced Craig Kyle and Christopher Yost as writers in January twenty fourteen. Eric Pearson joined in early twenty sixteen to rewrite it. He was told not to be restrained by the earlier films, while Waititi asked him to make Thor the coolest character.", shots: [{broll: 'surturCage'}, {card: 'steps', at: 'January', title: 'Rebuilding the script', items: [{year: '2014', text: 'Kyle and Yost announced'}, {year: '2016', text: 'Pearson rewrites'}]}, {image: 'still-thor-sword-red', at: 'coolest'}]},
    {say: "The director described the plan plainly: dismantle and destroy the old idea, then rebuild it in a fresh way.", shots: [{broll: 'skurgeBifrost'}, {image: 'poster-teaser', at: 'destroy'}, {broll: 'thorBalcony', at: 'rebuild'}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'Rebuild'}, at: 'fresh'}]},

    // Evidence 2: loosen the performances.
    {chapter: 'Eighty percent improvised', say: "The next part of the rebuild was how they worked. Waititi said eighty percent of the dialogue was improvised. The aim was a very loose, collaborative mood. He would stand behind or beside the camera and throw lines at the actors.", shots: [{broll: 'thorPalaceChair'}, {card: 'numbers', at: 'eighty', items: [{value: '80%', label: 'dialogue improvised'}]}, {broll: 'grandmasterHologram', at: 'loose'}, {mascot: {pose: 'point', expression: 'happy', bubble: 'Try this line'}, at: 'throw'}]},
    {say: "Jeff Goldblum was encouraged to improvise and make the Grandmaster his own. Goldblum described the character as a hedonist and a pleasure seeker who rules Sakaar. The film introduces him with a recorded welcome.", shots: [{image: 'still-grandmaster-blue'}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'Pleasure seeker'}, at: 'hedonist'}, {broll: 'grandmasterBroadcast', at: 'introduces'}]},
    {clip: 'grandmasterIntro'},
    {say: "That method continued after the main shoot. Goldblum and Waititi improvised several versions of the Grandmaster's post-credit scene. One unused version had a Sakaarian national anthem invented on the spot.", shots: [{image: 'still-grandmaster-blue'}, {image: 'key-art-group-sakaar', at: 'versions'}, {mascot: {pose: 'shrug', expression: 'neutral', bubble: 'Another version'}, at: 'unused'}]},
    {say: "Anthony Hopkins and his ability to improvise also surprised Waititi. The director then joined the cast himself as Korg, a soft-spoken rock gladiator. He based that voice on Polynesian bouncers and his friend Rhys Darby.", shots: [{image: 'portrait-anthony-hopkins', caption: 'Anthony Hopkins'}, {broll: 'odinFarewell', at: 'improvise'}, {broll: 'korgPrison', at: 'Korg'}, {mascot: {pose: 'think', expression: 'neutral', bubble: 'Soft voice'}, at: 'soft-spoken'}]},
    {say: "Korg even tries to start a revolution.", shots: [{broll: 'gladiatorCorridor'}]},
    {clip: 'korgPamphlets'},

    // Re-hook: the cameos keep changing the texture.
    {chapter: 'The cameo parade', say: "Then the film changes shape again. An Asgardian play about The Dark World casts Matt Damon as Loki, Chris Hemsworth's brother Luke as Thor, and Sam Neill as Odin. Damon flew to Atlanta just to shoot the cameo on a lark.", shots: [{broll: 'lokiPlay'}, {image: 'key-art-loki', at: 'Loki'}, {mascot: {pose: 'facepalm', expression: 'wink', bubble: 'Celebrity Loki'}, at: 'Damon'}]},
    {say: "Doctor Strange appears briefly too. Waititi filmed Thor's meeting with him before the Doctor Strange sets were demolished, and that scene also played during the credits of Doctor Strange.", shots: [{image: 'portrait-benedict-cumberbatch', caption: 'Benedict Cumberbatch'}, {broll: 'strangeSanctum', at: 'filmed'}, {broll: 'sanctumStudy', at: 'scene'}]},
    {say: "On Sakaar, Stan Lee plays the man who cuts Thor's hair. A new haircut is a small change. Hela's arrival is a much bigger one.", shots: [{image: 'still-thor-long-hair-chains'}, {broll: 'skurgeSubmits', at: "Hela's"}]},

    // Evidence 3: Hela embodies what Thor has not been told.
    {chapter: 'Hela', say: "Cate Blanchett plays Hela, Thor's older sister and the goddess of death. The writers made her family so the final conflict carried more impact. Eric Pearson said she represents Thor's family, Asgard's rule, and what he has been told and what he has not been told.", shots: [{image: 'still-hela-dark-portrait'}, {broll: 'helaArrival', at: 'sister'}, {broll: 'helaAsgard', at: 'family'}, {broll: 'helaVault', at: "Asgard's"}]},
    {say: "Blanchett drew on Siouxsie Sioux and punk imagery from the seventies and eighties. She worked with stunt performer Zoe Bell and Hemsworth's trainer Luke Zocchi, and she studied capoeira for the role.", shots: [{image: 'still-hela-horned-headdress'}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'Punk influence'}, at: 'punk'}, {broll: 'helaThorBridge', at: 'stunt'}, {card: 'numbers', at: 'capoeira', items: [{value: '1970s-80s', label: 'punk inspiration'}, {value: 'Capoeira', label: 'movement training'}]}]},
    {say: "Her entrance gives Thor a one-word choice.", shots: [{broll: 'norwayCliffs'}]},
    {clip: 'helaKneel'},
    {say: "Thor does not kneel. Mjolnir is destroyed, and the version of Thor built around his hammer has to find another answer. Waititi said stripping the character down let Thor end the film as a refugee.", shots: [{image: 'still-thor-red-cape-green'}, {broll: 'mjolnirShatters', at: 'Mjolnir'}, {broll: 'thorLightning', at: 'answer'}, {mascot: {pose: 'think', expression: 'neutral', bubble: 'Without Mjolnir'}, at: 'stripping'}]},

    // Mid-roll CTA.
    {say: "If you're enjoying this rebuilt Thor, subscribe and tap the bell. Next, the Planet Hulk story. Marvel had no plans to adapt it at the time, yet Ragnarok borrows from it.", shots: [{card: 'subscribe'}]},

    // Evidence 4: Planet Hulk becomes a Thor setting.
    {chapter: 'Planet Hulk', say: "Hulk's road to Sakaar began at the end of Age of Ultron. Marvel moved his Quinjet to an Earth location to keep his fate ambiguous and stop the rumors. At the time, the studio had no plan for a Planet Hulk film.", shots: [{broll: 'bannerCockpit'}, {broll: 'quinjet', at: 'Earth'}, {mascot: {pose: 'think', expression: 'neutral', bubble: 'Where is Hulk?'}, at: 'ambiguous'}, {image: 'still-thor-hulk-arena', at: 'Planet'}]},
    {clip: 'pointBreak'},
    {say: "But the Planet Hulk storyline still shaped this film. Executive producer Brad Winderbaum looked at its gladiator planet and called it a no brainer, a Thor predicament. Waititi called Sakaar the biggest shift for the film and its characters.", shots: [{broll: 'sakaarCity'}, {image: 'still-thor-hulk-arena'}, {broll: 'arenaEntrance', at: 'gladiator'}, {broll: 'sakaarSkylineEscape', at: 'Waititi'}]},
    {say: "That shift also gives Hulk a new direction. Mark Ruffalo said this Hulk had swagger and was much more of a character than the green rage machine in the Avengers films. He can talk, choose, sulk, and reject Banner by name.", shots: [{image: 'portrait-mark-ruffalo', caption: 'Mark Ruffalo'}, {broll: 'hulkReveal', at: 'swagger'}, {broll: 'thorHulkQuarters', at: 'talk'}, {mascot: {pose: 'shrug', expression: 'neutral', bubble: 'Only Hulk'}, at: 'reject'}]},
    {clip: 'noBannerOnlyHulk'},
    {say: "Industrial Light and Magic captured ninety different Ruffalo expressions for a new Hulk facial library. That range supports a Hulk with more dialogue and ordinary reactions, not only arena rage. Ragnarok starts a Hulk arc that continues through Infinity War and Endgame.", shots: [{broll: 'hulkRages'}, {card: 'numbers', at: 'ninety', items: [{value: '90', label: 'Ruffalo expressions captured'}]}, {broll: 'hulkApartment', at: 'dialogue'}, {broll: 'bannerPepTalk', at: 'reactions'}, {broll: 'asgardianRefugees', at: 'Infinity'}]},
    {say: "Now the arena reunion.", shots: [{mascot: {pose: 'point', expression: 'happy', bubble: 'He knows him'}}]},
    {clip: 'friendFromWork'},
    {say: "Sakaar also brings Valkyrie into the story. Tessa Thompson said the comics left the filmmakers plenty of room to build this version. The planet itself sits among wormholes that have been throwing lost things into it for ages.", shots: [{broll: 'valkyrieCapture'}, {broll: 'valkyrieDrinks', at: 'comics'}, {broll: 'valkyrieLokiFight', at: 'version'}, {broll: 'wormhole', at: 'wormholes'}]},
    {say: "But the biggest change is still waiting back home.", shots: [{broll: 'asgardReturn'}]},

    // Evidence 5: the reset finishes by separating Asgard from a place.
    {chapter: 'Asgard is a people', say: "Back on Asgard, Thor faces Hela without his hammer.", shots: [{broll: 'lightningAwakening'}]},
    {say: "In a vision, Odin asks him a simple question.", shots: [{broll: 'odinVision'}]},
    {clip: 'godOfHammers'},
    {say: "Then he reminds Thor what Asgard really is.", shots: [{broll: 'asgardEvacuation'}]},
    {clip: 'asgardNotPlace'},
    {say: "The people escape while giant Surtur rises at the end. The realm is destroyed behind the refugee ship. Thor has lost Asgard, the hammer, and the old version of himself, but the people remain.", shots: [{broll: 'surturRises'}, {broll: 'asgardDestroyed', at: 'destroyed'}, {broll: 'refugeeShip', at: 'ship'}, {mascot: {pose: 'present', expression: 'neutral', bubble: 'The people remain'}, at: 'people'}]},
    {say: "So where does that leave Thor?", shots: [{broll: 'thorCellPrayer'}]},

    // Owner's take only.
    {chapter: 'My take', say: "Here's my verdict after that journey. Thor: Ragnarok is the perfect reset for Thor's character. Its settings and themes are the best to explore and enjoy. It is the most entertaining Thor movie. My score is nine out of ten.", shots: [{image: 'poster-theatrical'}, {broll: 'revengersMarch', at: 'reset'}, {image: 'key-art-group-sakaar', at: 'settings'}, {card: 'score', at: 'score', score: '9', reasons: ["Perfect reset for Thor's character", 'Best settings and themes to explore', 'Most entertaining Thor movie']}]},

    // Results, post-credits and Doomsday.
    {chapter: 'What happened next', say: "The film opened to about one hundred twenty-two point seven million dollars in North America, the largest opening for any Thor film. It reached about eight hundred fifty-five million worldwide on a reported budget of one hundred eighty million. Rotten Tomatoes lists ninety-three percent from four hundred thirty-seven critic reviews.", shots: [{image: 'poster-theatrical'}, {card: 'numbers', at: 'one', items: [{value: '$122.7M', label: 'North America opening'}, {value: '$855M', label: 'worldwide'}]}, {image: 'poster-teaser', at: 'budget'}, {card: 'numbers', at: 'ninety-three', items: [{value: '$180M', label: 'reported budget'}, {value: '93%', label: 'Rotten Tomatoes'}]}]},
    {say: "Ragnarok also points straight at Infinity War. The first post-credit scene introduces Sanctuary Two, the ship belonging to Thanos in that film. The Asgardian refugee ship meets it in the dark.", shots: [{broll: 'sanctuaryII'}, {mascot: {pose: 'facepalm', expression: 'shock', bubble: 'Thanos?!'}, at: 'Sanctuary'}, {image: 'still-valkyrie-thor-ship', at: 'Asgardian'}]},
    {say: "On the road to Doomsday, both brothers return. Chris Hemsworth is in the cast as Thor, and Tom Hiddleston is in the cast as Loki. Avengers: Doomsday is scheduled for release in the United States on December eighteenth, twenty twenty-six.", shots: [{image: 'portrait-chris-hemsworth', caption: 'Chris Hemsworth'}, {image: 'portrait-tom-hiddleston', caption: 'Tom Hiddleston', at: 'Tom'}, {card: 'doom', at: 'Avengers:', lines: ['Chris Hemsworth as Thor', 'Tom Hiddleston as Loki', 'US release: Dec 18, 2026']}]},
    {say: "Next up is Black Panther, where the road leaves Asgard for Wakanda.", shots: [{card: 'next'}]},
    {say: "If this version worked for you, like the video and share it with your fellow Thor fan. See you in Wakanda.", shots: [{card: 'outro'}]},
    {hold: 20, shots: [{card: 'endscreen'}]},
  ],
};

import type React from 'react';
import type {ScriptLine} from '../timeline';
import type {ShortProps} from '../shell';
import type {FunFactsPlan} from '../formats/FunFactsShort';
import type {Ending, ShapeId} from '../formats/shapes';
import {PhalkeShort} from './archive/phalke/Phalke';
import * as phalke from './archive/phalke/script';
import {CollegeShort} from './archive/college/College';
import * as college from './archive/college/script';
import * as funFactsTemplate from './fun-facts-template/script';
import * as cultFlops from './archive/cult-flops/script';
import * as sholayGabbar from './archive/sholay-gabbar/script';
import * as coolieAccident from './archive/coolie-accident/script';
import * as secretRemakes from './archive/secret-remakes/script';
import * as lunchboxOscar from './archive/lunchbox-oscar/script';
import * as wasseypurSplit from './archive/wasseypur-split/script';
import * as intervalIndia from './archive/interval-india/script';
import * as alamAra from './archive/alam-ara/script';
import * as fearlessNadia from './archive/fearless-nadia/script';
import * as guideTwins from './archive/guide-twins/script';
import * as mughalColour from './archive/mughal-colour/script';
import * as nanaPatekar from './archive/nana-patekar/script';
import * as ddljTitle from './archive/ddlj-title/script';
import * as mrIndia from './archive/mr-india/script';
import * as omShantiOm from './archive/om-shanti-om/script';
import * as theLadyKiller from './archive/the-lady-killer/script';
import * as whiteboardDemo from './archive/whiteboard-demo/script';
import * as twelfthFail from './archive/12th-fail/script';
import * as kantara from './archive/kantara/script';
import * as budgetVsBoxOffice from './archive/budget-vs-box-office/script';
import * as flopFee from './archive/flop-fee/script';
import * as bestRoi from './archive/best-roi/script';
import * as saiyaara from './archive/saiyaara/script';

// Batch 4 (uploaded 21-26 Oct).
import * as pushpaVoice from './archive/pushpa-voice/script';
import * as naatuNaatuUkraine from './archive/naatu-naatu-ukraine/script';
import * as dangalChina from './archive/dangal-china/script';
import * as heraPheriRemake from './archive/hera-pheri-remake/script';
import * as drishyamChina from './archive/drishyam-china/script';
import * as bahubaliKattappa from './archive/bahubali-kattappa/script';
import * as threeIdiotsAge from './archive/three-idiots-age/script';
import * as lagaanOscar from './archive/lagaan-oscar/script';
import * as kahoNaaAwards from './archive/kaho-naa-awards/script';
import * as kgfKannada from './archive/kgf-kannada/script';

// Batch 5 (uploaded 27-31 Oct).
import * as dhaakadDay8 from './archive/dhaakad-day8/script';
import * as gadar2Auction from './archive/gadar2-auction/script';
import * as rajiniConductor from './archive/rajini-conductor/script';
import * as arjunDeepfake from './archive/arjun-deepfake/script';
import * as kiranCourt from './archive/kiran-court/script';
import * as cbfcLeak from './archive/cbfc-leak/script';
import * as suryaaDoctors from './archive/suryaa-doctors/script';
import * as gangulyDoosra from './archive/ganguly-doosra/script';
import * as drishyam3Stories from './archive/drishyam3-stories/script';
import * as ramayanaTicket from './archive/ramayana-ticket/script';

// Batch 6 (in production, 1 Nov). Finished Shorts move to ./archive.
import * as ramayanaRuntime from './ramayana-runtime/script';
import * as mirzapurMovie from './mirzapur-movie/script';
import * as drishyam3Collection from './drishyam3-580/script';
import * as janhviPeddi from './janhvi-peddi/script';
import * as ramayanaRoles from './ramayana-roles/script';
import * as udtaTeer from './udta-teer/script';
import * as mookuthiDiwali from './mookuthi-diwali/script';
import * as satlujDiljit from './satluj-diljit/script';
import * as peddiScenes from './peddi-scenes/script';
import * as jailer2Collection from './jailer2-600/script';
import * as king665 from './king-665/script';
import * as sceneNetflix from './scene-netflix/script';
import * as premadaOorali from './premada-oorali/script';
import * as srkSong from './srk-song/script';
import * as eetha90 from './eetha-90/script';
import * as omDhanush from './om-dhanush/script';
import * as paradiseChiranjeevi from './paradise-chiranjeevi/script';
import * as diaDiwali from './dia-diwali/script';
import * as rashmikaKwk from './rashmika-kwk/script';
import * as king100Clash from './king100-clash/script';
import * as ramayanaKgf from './ramayana-kgf/script';
import * as ramayanaOverseas from './ramayana-overseas/script';
import * as varanasiRights from './varanasi-rights/script';
import * as gunnDcExit from './gunn-dc-exit/script';
import * as pattinsonBond from './pattinson-bond/script';
import * as mookuthiFlop from './mookuthi-flop/script';
import * as jailer2Biggest from './jailer2-biggest/script';
import * as doomsdayImax from './doomsday-imax/script';
import * as pyreShows from './pyre-shows/script';
import * as hullerDoomsday from './huller-doomsday/script';
import * as dune3Sellout from './dune3-sellout/script';
import * as doomsdayTrailer from './doomsday-trailer/script';
import * as doomsdayBooking from './doomsday-booking/script';
import * as doomsdayViews from './doomsday-views/script';
import * as salmanClash from './salman-clash/script';
import * as maatrubhumiAi from './maatrubhumi-ai/script';
import * as barjatyaMonday from './barjatya-monday/script';
import * as dirtyPictureZeenat from './dirty-picture-zeenat/script';
import * as jailer2Reunion from './jailer2-reunion/script';
import * as kantaraIffi from './kantara-iffi/script';
import * as maatrubhumiReview from './maatrubhumi-review/script';
import * as eethaReview from './eetha-review/script';
import * as doomsday100cr from './doomsday-100cr/script';
import * as dhurandharRerelease from './dhurandhar-rerelease/script';
import * as toxicVijay from './toxic-vijay/script';
import * as doomsdayInfinity from './doomsday-infinity/script';
import * as omFlop from './om-flop/script';
import * as doomsdayTracking from './doomsday-tracking/script';

export type ShortEntry = {
  slug: string;
  title: string;
  lines: ScriptLine[];
  sources: {url: string; note: string}[];
  component: React.FC<ShortProps>;
  /** Script structure checked by `npm run short -- lint SLUG` and before render. */
  format?: 'fun-facts';
  /** Fun-facts beat plan; `lint` checks its stills against the ledger and flags static beats. */
  plan?: FunFactsPlan;
  /** About a real person spoken of respectfully: `lint` flags singular verbs (गया/था → गए/थे). */
  honorific?: boolean;
  /** Tribute or tragedy: `lint` flags mascot cameos. */
  tribute?: boolean;
  /** Script shape (src/collage/formats/shapes.ts). Set: `lint` also checks the shape, the take line, the channel voice and variety against the Shorts before it. */
  shape?: ShapeId;
  /** How the last line ends the Short (default `echo`). */
  ending?: Ending;
  /** Shorts with the same topic (e.g. 'kantara', 'china') are scheduled at least 2 days apart. */
  topic?: string;
  /** Background music: a track name in public/music/tracks.json (e.g. 'mass-entry'). Default: the generated bed. */
  music?: string;
  /** Seconds the picture holds after the last spoken word (default 0.5). Shorter tails loop sooner. */
  tail?: number;
  /** Extra Latin → Devanagari pronunciations for this short (names, titles). */
  lexicon?: Record<string, string>;
  /** Upload package: written to youtube.txt by `npm run short -- package SLUG` and on render. */
  youtube?: {title: string; altTitles?: string[]; description: string; tags: string[]; settings?: Record<string, string | boolean>};
};

// Add new Shorts here; the slug is also the Remotion composition ID.
export const SHORTS: ShortEntry[] = [
  {...phalke, component: PhalkeShort},
  {...college, component: CollegeShort},
  funFactsTemplate,
  cultFlops,
  sholayGabbar,
  coolieAccident,
  secretRemakes,
  lunchboxOscar,
  wasseypurSplit,
  intervalIndia,
  alamAra,
  fearlessNadia,
  guideTwins,
  mughalColour,
  nanaPatekar,
  ddljTitle,
  mrIndia,
  omShantiOm,
  theLadyKiller,
  whiteboardDemo,
  twelfthFail,
  kantara,
  budgetVsBoxOffice,
  flopFee,
  bestRoi,
  saiyaara,
  pushpaVoice,
  naatuNaatuUkraine,
  dangalChina,
  heraPheriRemake,
  drishyamChina,
  bahubaliKattappa,
  threeIdiotsAge,
  lagaanOscar,
  kahoNaaAwards,
  kgfKannada,
  dhaakadDay8,
  gadar2Auction,
  rajiniConductor,
  arjunDeepfake,
  kiranCourt,
  cbfcLeak,
  suryaaDoctors,
  gangulyDoosra,
  drishyam3Stories,
  ramayanaTicket,
  ramayanaRuntime,
  mirzapurMovie,
  drishyam3Collection,
  janhviPeddi,
  ramayanaRoles,
  udtaTeer,
  mookuthiDiwali,
  satlujDiljit,
  peddiScenes,
  jailer2Collection,
  king665,
  sceneNetflix,
  premadaOorali,
  srkSong,
  eetha90,
  omDhanush,
  paradiseChiranjeevi,
  diaDiwali,
  rashmikaKwk,
  king100Clash,
  ramayanaKgf,
  ramayanaOverseas,
  varanasiRights,
  gunnDcExit,
  pattinsonBond,
  mookuthiFlop,
  jailer2Biggest,
  doomsdayImax,
  pyreShows,
  hullerDoomsday,
  dune3Sellout,
  doomsdayTrailer,
  doomsdayBooking,
  doomsdayViews,
  salmanClash,
  omFlop,
  doomsdayTracking,
  maatrubhumiAi,
  barjatyaMonday,
  dirtyPictureZeenat,
  jailer2Reunion,
  kantaraIffi,
  maatrubhumiReview,
  eethaReview,
  doomsday100cr,
  dhurandharRerelease,
  toxicVijay,
  doomsdayInfinity,
];

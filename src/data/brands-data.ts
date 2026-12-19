import { BRAND_CHARTS, type BrandId } from './bike-geometry';

export interface BrandGuidePage {
  slug: string;
  brandId: BrandId;
  name: string;
  title: string; // <= 41 chars for " | BikeFrameCalc" or <= 57 standalone
  metaDescription: string;
  h1: string;
  kicker: string;
  quickAnswer: string;
  uniqueOverview: string;
  sizingQuirks: string[];
  popularModels: { model: string; category: string; geometryNote: string }[];
  betweenSizesAdvice: string;
  whoShouldSkip: string;
  faqs: { q: string; a: string }[];
}

export const BRAND_GUIDE_PAGES: BrandGuidePage[] = [
  {
    slug: 'trek-size-chart',
    brandId: 'trek',
    name: 'Trek',
    title: 'Trek Bike Size Chart & Frame Calculator',
    metaDescription: 'Official Trek bike size chart in cm and ft/in for Domane, Madone, Checkpoint, FX, and Marlin/Fuel EX MTB with M/L bridge sizing.',
    h1: 'TREK BIKE SIZE CHART & FIT MATCHER',
    kicker: 'ROAD 47–62 CM · MTB XS–XXL WITH M/L BRIDGE',
    quickAnswer: 'Trek road bikes (Domane, Madone, Emonda) run true-to-label in 2 cm increments (50, 52, 54, 56, 58, 60, 62 cm), while Trek mountain bikes stand out by offering a dedicated M/L (18.5") bridge size for 5\'9"–5\'11" riders.',
    uniqueOverview: 'Trek simplified its road lineup around two primary fits: Endurance geometry on the Domane (taller Stack, S/R ~1.54) and H1.5 race geometry on the Madone (lower, longer cockpit, S/R ~1.43). On mountain bikes like the Marlin, Roscoe, and Fuel EX, Trek\'s M/L size solves the classic 5\'10" dilemma where a Medium feels cramped and a Large feels unwieldy.',
    sizingQuirks: [
      'Trek Domane frames sit ~20–25 mm taller in Stack than the same numbered Madone size — check Stack before assuming a 56 feels identical across models.',
      'Trek Checkpoint gravel bikes run noticeably longer in Reach (paired with shorter 80–90 mm stems); riders between sizes often size down one step.',
      'Trek\'s M/L MTB size (173–180 cm) is one of the best bridge fits in the industry — do not skip it if you sit between Medium and Large.',
    ],
    popularModels: [
      { model: 'Trek Domane AL / SL / SLR', category: 'Endurance Road', geometryNote: 'Tallest head tube in Trek\'s road line (56 cm: Stack 591 mm, Reach 377 mm).' },
      { model: 'Trek Madone Gen 8', category: 'Aero Race Road', geometryNote: 'Unified H1.5 race fit (M/L ≈ 56 cm: Stack 563 mm, Reach 391 mm).' },
      { model: 'Trek Checkpoint ALR / SL', category: 'Gravel', geometryNote: 'Progressive long-reach gravel frame designed around shorter stems and 45 mm tires.' },
      { model: 'Trek Marlin / Fuel EX', category: 'Mountain (MTB)', geometryNote: 'S, M, M/L, L, XL range; XS and S sizes use 27.5" wheels for better standover clearance.' },
    ],
    betweenSizesAdvice: 'On Trek Domane or FX hybrids, size up if you want an upright bar height with fewer spacers. On Trek Madone or Checkpoint, size down for sharper handling and avoid excessive Reach.',
    whoShouldSkip: 'Book a Trek Precision Fit session at an authorized dealer if you are buying a Madone SLR with a one-piece carbon bar/stem, because changing stem length post-purchase requires replacing the entire cockpit.',
    faqs: [
      { q: 'Does Trek run big or small?', a: 'Trek road bikes run true to standard US sizing (56 cm fits 5\'9"–5\'11"). Trek Checkpoint gravel frames run slightly long in Reach by design.' },
      { q: 'What height is a Trek M/L mountain bike?', a: 'Trek\'s M/L (18.5") mountain bike fits riders from 5\'8" to 5\'10.5" (173–180 cm) with an 81–85 cm barefoot inseam.' },
    ],
  },
  {
    slug: 'specialized-size-chart',
    brandId: 'specialized',
    name: 'Specialized',
    title: 'Specialized Bike Size Chart & S-Sizing',
    metaDescription: 'Complete Specialized bike size chart for Tarmac, Roubaix, Diverge, Allez, and S1–S6 MTB S-Sizing with exact Retul Stack & Reach.',
    h1: 'SPECIALIZED SIZE CHART & S-SIZING GUIDE',
    kicker: 'ROAD 49–61 CM · MTB S1–S6 STYLE SIZING',
    quickAnswer: 'Specialized road and gravel bikes (Tarmac, Roubaix, Allez, Diverge) use Retul-backed numeric sizes 49, 52, 54, 56, 58, and 61 cm, while Specialized mountain bikes use Reach-based S1–S6 S-Sizing so you choose handling style.',
    uniqueOverview: 'Specialized owns the Retul 3D fit database, which gives its frames remarkably consistent sizing progressions across models. On the road side, the Tarmac SL8 delivers an aggressive race cockpit while the Roubaix SL8 raises Stack by ~30 mm (plus Future Shock travel). On mountain bikes (Stumpjumper, Epic, Enduro), Specialized replaced S/M/L with S1–S6: low standover heights across adjacent sizes let a 5\'10" rider freely pick S3 (nimble) or S4 (planted).',
    sizingQuirks: [
      'Specialized skips 50 cm and 60 cm — the road sequence jumps 49 → 52 → 54 → 56 → 58 → 61 cm.',
      'Future Shock suspension on the Roubaix and Diverge adds ~15 mm of effective Stack above the bare frame head tube number.',
      'On MTB S-Sizing, S3 corresponds roughly to Medium and S4 to Large, but riders from 5\'8" to 5\'11" can legitimately ride either based on trail style.',
    ],
    popularModels: [
      { model: 'Specialized Tarmac SL8', category: 'Race Road', geometryNote: 'Classic race proportions (56 cm: Stack 565 mm, Reach 395 mm).' },
      { model: 'Specialized Roubaix SL8', category: 'Endurance Road', geometryNote: 'High-stack comfort frame with Future Shock 3.0 (56 cm: Stack 605 mm, Reach 384 mm).' },
      { model: 'Specialized Diverge', category: 'Gravel', geometryNote: 'Long wheelbase and slack 71.75° HTA for stable high-speed gravel descents.' },
      { model: 'Specialized Stumpjumper / Epic', category: 'Mountain (MTB)', geometryNote: 'S1–S6 S-Sizing with low standover across all six frame sizes.' },
    ],
    betweenSizesAdvice: 'If you sit between Specialized 54 and 56 cm on a Tarmac, size down to 54 cm with a 110 mm stem for pro-style handling; on a Roubaix, pick 56 cm if you want maximum front-end height.',
    whoShouldSkip: 'Schedule a live Retul fit before ordering an S-Works Tarmac or Roval Rapide one-piece cockpit, where stem length and bar width are locked together.',
    faqs: [
      { q: 'What height is a Specialized 56 cm bike?', a: 'A Specialized 56 cm road or gravel bike fits most riders from 5\'9" to 5\'11" (175–180 cm) with an 82–85 cm inseam.' },
      { q: 'How does Specialized S-Sizing (S1–S6) work?', a: 'S-Sizing keeps seat tubes and standover low across sizes so you pick by desired wheelbase and Reach: size down one S-tier for agile flickability or up one tier for high-speed stability.' },
    ],
  },
  {
    slug: 'giant-size-chart',
    brandId: 'giant',
    name: 'Giant',
    title: 'Giant Bike Size Chart (XS–XL & M/L)',
    metaDescription: 'Giant bike size chart in cm and ft/in for TCR, Defy, Revolt, Escape, and Trance/Talon MTB — including Compact Road M vs M/L sizing.',
    h1: 'GIANT BIKE SIZE CHART & COMPACT ROAD FIT',
    kicker: 'COMPACT ROAD GEOMETRY · XS / S / M / M-L / L / XL',
    quickAnswer: 'Giant pioneered Compact Road sloping top-tube geometry and uses six letter sizes (XS, S, M, M/L, L, XL). Giant\'s M equals ~55 cm effective top tube, while M/L equals ~56.5 cm — ideal for 5\'10"–6\'1" riders.',
    uniqueOverview: 'Instead of publishing 52/54/56 cm numbers, Giant sizes every road, gravel, and mountain bike from XS to XL with a dedicated M/L bridge size. Because Giant\'s sloping top tube lowers standover height by 2–3 cm compared to traditional horizontal frames, shorter-legged riders rarely run into standover clearance issues — making Effective Top Tube (ETT) and Stack/Reach the decisive metrics.',
    sizingQuirks: [
      'Giant\'s M (171–181 cm) and M/L (177–187 cm) overlap intentionally — check barefoot inseam (83+ cm leans M/L, under 82 cm leans M).',
      'Giant Defy endurance road frames offer ~20 mm higher Stack than the TCR race frame in the exact same letter size.',
      'Giant\'s women-specific sister brand Liv uses its own XS–L geometry with slightly shorter Reach and narrower stock bars.',
    ],
    popularModels: [
      { model: 'Giant TCR Advanced', category: 'Race Road', geometryNote: 'Crisp climbing geometry (M: Stack 545 mm, Reach 388 mm; M/L: Stack 562 mm, Reach 393 mm).' },
      { model: 'Giant Defy Advanced', category: 'Endurance Road', geometryNote: 'Relaxed century geometry with D-Fuse compliance seatpost (M/L: Stack 577 mm, Reach 381 mm).' },
      { model: 'Giant Revolt Advanced', category: 'Gravel', geometryNote: 'Flip-chip rear dropout lets you adjust wheelbase by 10 mm and clear up to 53 mm tires.' },
      { model: 'Giant Escape / FastRoad', category: 'Hybrid / Fitness', geometryNote: 'Upright flat-bar commuter geometry sized S through XL.' },
    ],
    betweenSizesAdvice: 'Between Giant M and M/L? Measure your barefoot inseam: if it is 83 cm or higher, M/L keeps your seatpost exposure safe and prevents excessive saddle-to-bar drop.',
    whoShouldSkip: 'Visit a Giant dealer if you are considering a TCR Advanced SL with an Integrated Seatpost (ISP) — cutting an ISP permanently locks maximum saddle height.',
    faqs: [
      { q: 'What cm size is a Giant M/L bike?', a: 'A Giant M/L road or gravel frame corresponds closely to a 56–57 cm traditional frame (56.5–57 cm effective top tube).' },
      { q: 'Does Giant run large or small?', a: 'Giant runs slightly larger per letter than US clothing — a Giant Medium covers up to 5\'11" (181 cm), whereas many riders 5\'10"–6\'1" fit best on M/L.' },
    ],
  },
  {
    slug: 'canyon-size-chart',
    brandId: 'canyon',
    name: 'Canyon',
    title: 'Canyon Bike Size Chart (2XS–2XL Guide)',
    metaDescription: 'Canyon bike size chart & PPS guide for Endurace, Ultimate, Aeroad, Grail, Grizl, and Spectral. Learn why Canyon runs 1 letter size larger.',
    h1: 'CANYON BIKE SIZE CHART & PPS CONVERSION',
    kicker: 'DIRECT-TO-CONSUMER · RUNS ~1 LETTER LARGER',
    quickAnswer: 'Canyon\'s German PPS sizing runs roughly ONE letter size larger than US brands: a Canyon Small equals a standard 54 cm road bike, and a Canyon Medium equals a 56–57 cm frame (178–184 cm / 5\'10"–6\'0.5").',
    uniqueOverview: 'Because Canyon sells direct-to-consumer without local shop test rides, mistaking Canyon\'s letter labels for US sizes is the #1 return trigger. Canyon\'s 2XS–2XL scale shifts every letter upward relative to Trek or Giant. A 5\'9" (175 cm) rider who normally rides a Medium Trek or 54 cm Specialized almost always belongs on a Canyon Small.',
    sizingQuirks: [
      'Canyon S ≈ 54 cm · Canyon M ≈ 56 cm · Canyon L ≈ 58 cm — always check cm height and inseam, never guess from your T-shirt size.',
      'Canyon 2XS and XS gravel/road frames frequently ship with 650b wheels to preserve geometry and prevent toe overlap.',
      'Canyon\'s integrated CP0018/CP0030 cockpits are harder to swap than standard stems — verify Reach within ±5 mm before ordering.',
    ],
    popularModels: [
      { model: 'Canyon Endurace CF / AL', category: 'Endurance Road', geometryNote: 'High-stack Sport Geometry (Size M: Stack 590 mm, Reach 378 mm).' },
      { model: 'Canyon Ultimate / Aeroad', category: 'Race Road', geometryNote: 'Low Pro Geometry (Size M: Stack 560 mm, Reach 393 mm).' },
      { model: 'Canyon Grizl / Grail', category: 'Gravel', geometryNote: 'Long wheelbase gravel frames; Size M fits 178–184 cm riders.' },
      { model: 'Canyon Spectral / Neuron', category: 'Mountain (MTB)', geometryNote: 'Modern trail Reach (Size M: ~455–465 mm Reach).' },
    ],
    betweenSizesAdvice: 'Canyon\'s own Perfect Positioning System (PPS) recommends sizing down if you prefer agile cornering or sizing up for calmer straight-line tracking — double-check standover height if your inseam is short for your height.',
    whoShouldSkip: 'If your barefoot inseam places you at the extreme edge of a Canyon CP0018 cockpit size and you have neck or shoulder injuries, consult a bike fitter with a sizing jig before placing a direct-to-consumer order.',
    faqs: [
      { q: 'Why does Canyon recommend Small when I normally ride Medium?', a: 'Canyon starts its scale at 2XS and maps Small to 172–178 cm (5\'8"–5\'10"), which corresponds to a 54 cm Medium frame from most US brands.' },
      { q: 'What height is a Canyon Medium bike?', a: 'A Canyon Medium fits riders from 178 to 184 cm (5\'10" to 6\'0.5") with an 83–88 cm barefoot inseam.' },
    ],
  },
  {
    slug: 'cannondale-size-chart',
    brandId: 'cannondale',
    name: 'Cannondale',
    title: 'Cannondale Bike Size Chart & Fit Guide',
    metaDescription: 'Cannondale bike size chart for SuperSix EVO, Synapse, CAAD13, Topstone gravel, and Scalpel/Habit MTB with Stack & Reach tables.',
    h1: 'CANNONDALE BIKE SIZE CHART & FIT GUIDE',
    kicker: 'ROAD 48–61 CM · PROPORTIONAL RESPONSE GEOMETRY',
    quickAnswer: 'Cannondale road bikes (SuperSix EVO, CAAD13, Synapse) use numeric sizes 48, 51, 54, 56, 58, and 61 cm, while Topstone gravel and Habit/Scalpel MTBs use XS–XL with Proportional Response chainstay scaling.',
    uniqueOverview: 'Cannondale\'s Proportional Response philosophy scales rear-center length and suspension kinematics individually for each frame size so a 48 cm rider and a 61 cm rider get the same weight distribution. Its road lineup splits cleanly between the race-tuned SuperSix EVO / CAAD13 and the endurance Synapse, while the Topstone gravel line uses OutFront steering geometry (slack head angle + long 55 mm fork offset) for lively yet stable dirt handling.',
    sizingQuirks: [
      'Cannondale uses 51 cm instead of 52 cm, creating a 3 cm jump between 51 and 54 cm — check Stack/Reach carefully if you are 5\'6"–5\'8".',
      'Cannondale Topstone gravel frames run slightly tall and spacious in letter sizes (a Medium Topstone aligns closely with a 54–55 cm road frame).',
      'SuperSix EVO Gen 4 Delta Steerer uses proprietary spacers/stems, so verify your target Stack before trimming the steerer tube.',
    ],
    popularModels: [
      { model: 'Cannondale SuperSix EVO / CAAD13', category: 'Race Road', geometryNote: 'Balanced race geometry (56 cm: Stack 575 mm, Reach 389 mm).' },
      { model: 'Cannondale Synapse Carbon', category: 'Endurance Road', geometryNote: 'Tall endurance stack for rough pavement and gran fondos (56 cm: Stack 590 mm, Reach 386 mm).' },
      { model: 'Cannondale Topstone', category: 'Gravel', geometryNote: 'OutFront 71.2° HTA + 55 mm fork offset across XS–XL sizes.' },
      { model: 'Cannondale Habit / Scalpel', category: 'Mountain (MTB)', geometryNote: 'Size-specific suspension kinematics across S–XL.' },
    ],
    betweenSizesAdvice: 'If you sit between Cannondale 54 and 56 cm (around 5\'9"–5\'10"), check inseam: 81 cm or less fits 54 cm cleanly, while 83 cm+ fits 56 cm without excessive seatpost extension.',
    whoShouldSkip: 'Get a professional fit before cutting the Delta Steerer fork on a SuperSix EVO — once cut low, you cannot easily add stack height back.',
    faqs: [
      { q: 'What height is a Cannondale 56 cm bike?', a: 'A Cannondale 56 cm road frame fits riders from 5\'9" to 6\'0" (175–185 cm) with an 82–86 cm inseam.' },
      { q: 'Does Cannondale Topstone run big?', a: 'Topstone frames have a generous wheelbase and upright stack — riders at the lower end of a size bracket often prefer sizing down for nimbler gravel cornering.' },
    ],
  },
];

export const BRAND_GUIDE_BY_SLUG = Object.fromEntries(BRAND_GUIDE_PAGES.map((p) => [p.slug, p]));
export { BRAND_CHARTS };

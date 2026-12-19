export interface HeightProfilePage {
  slug: string;
  heightFtIn: string;
  heightCm: number;
  typicalInseamCm: number;
  shortInseamCm: number;
  longInseamCm: number;
  title: string; // <= 41 chars so with " | BikeFrameCalc" <= 57 chars
  metaDescription: string;
  h1: string;
  kicker: string;
  quickAnswer: string;
  uniqueAnalysis: string;
  crankLengthMm: number;
  stemRangeMm: string;
  barWidthCm: string;
  betweenSizeTip: string;
  whoShouldSkip: string;
  faqs: { q: string; a: string }[];
}

export const HEIGHT_PROFILE_PAGES: HeightProfilePage[] = [
  {
    slug: '5-ft-4-bike-size',
    heightFtIn: '5\'4"',
    heightCm: 163,
    typicalInseamCm: 75,
    shortInseamCm: 72,
    longInseamCm: 78,
    title: 'Bike Size for 5\'4" (163 cm) Rider',
    metaDescription: 'Exact bike frame size for a 5\'4" (163 cm) rider across Road (50–51 cm), MTB (15"–16" / S), Gravel, and Trek, Specialized, Giant & Canyon.',
    h1: 'BIKE FRAME SIZE FOR 5\'4" (163 CM) RIDERS',
    kicker: 'HEIGHT PROFILE · 163 CM · TYPICAL INSEAM 75 CM',
    quickAnswer: 'A 5\'4" (163 cm) rider with an average 75 cm (29.5") barefoot inseam typically rides a 50–51 cm (XS/S) road or gravel bike, a 15"–16" (Small) mountain or hybrid bike, and a 66.2 cm LeMond saddle height.',
    uniqueAnalysis: 'At 5\'4" (163 cm), riders often sit right on the XS/S boundary where stock component proportions matter just as much as frame geometry. Many 50–52 cm frames still ship with 170 mm or 172.5 mm cranks and 40 cm handlebars; swapping to 165 mm cranks and a 38 cm bar instantly sharpens pedaling cadence and reduces shoulder tension. If you ride gravel with 45 mm tires, check for front-wheel toe overlap or consider a 650b wheel build.',
    crankLengthMm: 165,
    stemRangeMm: '80 – 90 mm',
    barWidthCm: '38 cm',
    betweenSizeTip: 'With a shorter inseam (71–73 cm), pick XS (48–50 cm) for safe standover clearance. With long legs (77–79 cm), pick Small (51–52 cm) so the head tube Stack keeps bar drop comfortable.',
    whoShouldSkip: 'Book a live bike fit if your inseam is under 71 cm or you experience toe overlap on tight hairpin climbs — a fitter can evaluate 650b wheelsets or shorter 160 mm crankarms.',
    faqs: [
      { q: 'Is a 50 cm or 52 cm road bike better for 5\'4"?', a: 'Most 5\'4" riders with a 74–76 cm inseam fit best on a 50–51 cm frame. Choose 52 cm only if your barefoot inseam exceeds 77 cm or you prefer a longer endurance cockpit.' },
      { q: 'What Canyon bike size fits 5\'4" (163 cm)?', a: 'Canyon sizes run large: a 5\'4" (163 cm) rider typically falls into Canyon 2XS (158–166 cm), not XS or Small.' },
    ],
  },
  {
    slug: '5-ft-6-bike-size',
    heightFtIn: '5\'6"',
    heightCm: 168,
    typicalInseamCm: 77,
    shortInseamCm: 74,
    longInseamCm: 80,
    title: 'Bike Size for 5\'6" (168 cm) Rider',
    metaDescription: 'Exact bike frame size for a 5\'6" (168 cm) rider across Road (51–52 cm), MTB (16" / S), Gravel, Hybrid, and Trek, Specialized, Giant & Canyon.',
    h1: 'BIKE FRAME SIZE FOR 5\'6" (168 CM) RIDERS',
    kicker: 'HEIGHT PROFILE · 168 CM · TYPICAL INSEAM 77 CM',
    quickAnswer: 'A 5\'6" (168 cm) rider with an average 77 cm (30.3") barefoot inseam typically rides a 51–52 cm (Small) road or gravel bike, a 16" (Small / S2) mountain bike, and a 68.0 cm LeMond saddle height.',
    uniqueAnalysis: '5\'6" (168 cm) is the core sweet spot for Small (52 cm) frames across almost every major manufacturer. Standover clearance is rarely restrictive on modern sloping top tubes, and 700c wheels scale cleanly without severe toe overlap. The main decision point at 5\'6" is brand-specific: Giant Small and Specialized 52 cm align almost identically, while Canyon places 168 cm riders firmly in XS.',
    crankLengthMm: 170,
    stemRangeMm: '90 – 100 mm',
    barWidthCm: '38 – 40 cm',
    betweenSizeTip: 'Between 52 cm and 54 cm? If your inseam is under 78 cm, stay on 52 cm — jumping to 54 cm adds ~15 mm of Stack and 8–10 mm of Reach that can stretch your lower back.',
    whoShouldSkip: 'Get a professional fit if you race criteriums or triathlons and want to run 165 mm cranks with a negative-rise stem to dial in an aero tuck.',
    faqs: [
      { q: 'What size mountain bike for 5\'6" (168 cm)?', a: 'A Small (15.5"–16.5" / Specialized S2) mountain bike with ~430–445 mm Reach fits most 5\'6" riders cleanly.' },
      { q: 'What size Trek bike for 5\'6"?', a: 'Trek recommends a 52 cm road/gravel frame or a Small/Medium mountain bike depending on whether your inseam is above or below 78 cm.' },
    ],
  },
  {
    slug: '5-ft-8-bike-size',
    heightFtIn: '5\'8"',
    heightCm: 173,
    typicalInseamCm: 80,
    shortInseamCm: 77,
    longInseamCm: 83,
    title: 'Bike Size for 5\'8" (173 cm) Rider',
    metaDescription: 'Exact bike frame size for a 5\'8" (173 cm) rider across Road (53–54 cm), MTB (17"–17.5" / M), Gravel, and Trek, Specialized, Giant & Canyon.',
    h1: 'BIKE FRAME SIZE FOR 5\'8" (173 CM) RIDERS',
    kicker: 'HEIGHT PROFILE · 173 CM · TYPICAL INSEAM 80 CM',
    quickAnswer: 'A 5\'8" (173 cm) rider with an average 80 cm (31.5") barefoot inseam typically rides a 53–54 cm (Medium) road or gravel bike, a 17"–17.5" (Medium / S3) mountain bike, and a 70.6 cm LeMond saddle height.',
    uniqueAnalysis: 'At 5\'8" (173 cm), a 54 cm road frame or Medium MTB hits the exact design center of most bicycle CAD models. Geometry engineers typically prototype their flagship frame kinematics on Medium/54 cm builds, which means weight distribution, steering trail, and tube compliance are right on target. Your main check is Canyon (where 173 cm is a Small) and Giant (where 173 cm straddles Small and Medium).',
    crankLengthMm: 170,
    stemRangeMm: '90 – 100 mm',
    barWidthCm: '40 cm',
    betweenSizeTip: 'Between 52 cm and 54 cm? Riders with a 77–78 cm inseam and aggressive race posture often love a nimble 52 cm with a 110 mm stem; endurance riders with 80+ cm inseam should take 54 cm.',
    whoShouldSkip: 'Book a dynamic bike fit if you are transitioning from flat-bar hybrids to a drop-bar road bike and have tight hamstrings or prior lower-back strain.',
    faqs: [
      { q: 'Should a 5\'8" rider buy a 52 cm or 54 cm road bike?', a: 'Choose 54 cm if your barefoot inseam is 79 cm or longer and you want balanced endurance comfort. Choose 52 cm only if you have a shorter inseam (under 78 cm) or race crits.' },
      { q: 'What size Giant bike for 5\'8" (173 cm)?', a: 'Giant\'s Small (165–175 cm) and Medium (171–181 cm) overlap at 173 cm — choose Medium for endurance comfort or Small for racier handling.' },
    ],
  },
  {
    slug: '5-ft-10-bike-size',
    heightFtIn: '5\'10"',
    heightCm: 178,
    typicalInseamCm: 82,
    shortInseamCm: 79,
    longInseamCm: 86,
    title: 'Bike Size for 5\'10" (178 cm) Rider',
    metaDescription: 'Exact bike frame size for a 5\'10" (178 cm) rider across Road (54–56 cm), MTB (18"–18.5" / M-L), Gravel, and Trek, Specialized, Giant & Canyon.',
    h1: 'BIKE FRAME SIZE FOR 5\'10" (178 CM) RIDERS',
    kicker: 'HEIGHT PROFILE · 178 CM · TYPICAL INSEAM 82 CM',
    quickAnswer: 'A 5\'10" (178 cm) rider with an 82 cm (32.3") barefoot inseam sits squarely between 54 cm and 56 cm on road/gravel bikes (72.4 cm LeMond saddle height) and fits an 18"–18.5" (M/L or L) mountain bike.',
    uniqueAnalysis: '5\'10" (178 cm) is the single most common "between sizes" height in cycling. Almost every major brand splits Medium (54 cm) and Large (56 cm) right around 177–178 cm. That is why Trek and Giant created dedicated M/L bridge sizes. Your barefoot inseam is the tie-breaker: an 80–82 cm inseam favors 54 cm (or Giant M / Canyon S), while an 83–86 cm inseam favors 56 cm (or Trek/Giant M/L / Canyon M).',
    crankLengthMm: 172.5,
    stemRangeMm: '100 – 110 mm',
    barWidthCm: '40 – 42 cm',
    betweenSizeTip: 'Use the 82.5 cm inseam rule at 5\'10": below 82.5 cm lean 54 cm / M; at or above 83 cm lean 56 cm / M-L to avoid excessive saddle-to-bar drop.',
    whoShouldSkip: 'Because 5\'10" sits directly on the 54/56 split, get a pre-purchase sizing jig fit before buying a non-returnable custom build or integrated aero bar/stem bike.',
    faqs: [
      { q: 'Is 54 cm or 56 cm better for a 5\'10" cyclist?', a: 'If your barefoot inseam is 83 cm or longer, choose 56 cm for a taller head tube and less bar drop. If your inseam is 80–82 cm or you prefer a snappy race feel, choose 54 cm with a 100–110 mm stem.' },
      { q: 'What size Specialized S-Sizing MTB fits 5\'10"?', a: 'Both Specialized S3 (playful, agile) and S4 (stable, longer wheelbase) fit a 5\'10" rider — pick S3 for tight singletrack or S4 for fast descents.' },
    ],
  },
  {
    slug: '6-ft-0-bike-size',
    heightFtIn: '6\'0"',
    heightCm: 183,
    typicalInseamCm: 86,
    shortInseamCm: 83,
    longInseamCm: 89,
    title: 'Bike Size for 6\'0" (183 cm) Rider',
    metaDescription: 'Exact bike frame size for a 6\'0" (183 cm) rider across Road (56–58 cm), MTB (19"–19.5" / L), Gravel, and Trek, Specialized, Giant & Canyon.',
    h1: 'BIKE FRAME SIZE FOR 6\'0" (183 CM) RIDERS',
    kicker: 'HEIGHT PROFILE · 183 CM · TYPICAL INSEAM 86 CM',
    quickAnswer: 'A 6\'0" (183 cm) rider with an average 86 cm (33.9") barefoot inseam typically rides a 56–58 cm (Large) road or gravel bike, a 19"–19.5" (Large / S4) mountain bike, and a 75.9 cm LeMond saddle height.',
    uniqueAnalysis: 'At 6\'0" (183 cm), you sit right at the top of 56 cm and the bottom of 58 cm. On race road bikes like the Specialized Tarmac or Trek Madone, a 56 cm frame with a 110–120 mm stem gives sharp handling and lower frontal drag if you have good hamstring flexibility. On endurance road, gravel, and mountain bikes, stepping into 58 cm / Large gives you a calmer wheelbase and ~20 mm more Stack so you are not stacking 40 mm of headset spacers.',
    crankLengthMm: 172.5,
    stemRangeMm: '100 – 110 mm',
    barWidthCm: '42 cm',
    betweenSizeTip: 'Check your seatpost extension: with an 86–88 cm inseam (76–78 cm saddle height), a 56 cm frame may put you near the seatpost minimum-insertion mark — choose 58 cm if your inseam is 87+ cm.',
    whoShouldSkip: 'Book a pro fit if you have an unusually long inseam (90+ cm) at 6\'0" — you will likely need an endurance frame with high Stack (600+ mm) paired with a shorter 90 mm stem.',
    faqs: [
      { q: 'Should a 6\'0" rider get a 56 cm or 58 cm road bike?', a: 'Choose 56 cm if your inseam is 83–85 cm and you want a sporty, aggressive race fit. Choose 58 cm if your inseam is 86 cm+ or you prioritize all-day endurance comfort.' },
      { q: 'What Canyon bike size fits 6\'0" (183 cm)?', a: 'Canyon Medium covers 178–184 cm (5\'10"–6\'0.5") — most 6\'0" riders fit Canyon Medium cleanly unless their inseam exceeds 88 cm (which steps into Canyon Large).' },
    ],
  },
  {
    slug: '6-ft-2-bike-size',
    heightFtIn: '6\'2"',
    heightCm: 188,
    typicalInseamCm: 89,
    shortInseamCm: 86,
    longInseamCm: 93,
    title: 'Bike Size for 6\'2" (188 cm) Rider',
    metaDescription: 'Exact bike frame size for a 6\'2" (188 cm) rider across Road (58–60 cm), MTB (20"–21" / XL), Gravel, and Trek, Specialized, Giant & Canyon.',
    h1: 'BIKE FRAME SIZE FOR 6\'2" (188 CM) RIDERS',
    kicker: 'HEIGHT PROFILE · 188 CM · TYPICAL INSEAM 89 CM',
    quickAnswer: 'A 6\'2" (188 cm) rider with an average 89 cm (35.0") barefoot inseam typically rides a 58–60 cm (L/XL) road or gravel bike, a 20"–21" (XL / S5) mountain bike, and a 78.6 cm LeMond saddle height.',
    uniqueAnalysis: 'At 6\'2" (188 cm), frame stiffness, seatpost length, and Stack height become critical. Many riders at 6\'2" mistakenly squeeze onto a 56 cm frame because it looks "pro," only to max out the seatpost and suffer 12+ cm of painful saddle-to-bar drop. A properly matched 58–60 cm road frame (or XL MTB with 490–505 mm Reach) delivers balanced weight over both axles and comfortable cockpit room without running an awkward 130 mm stem.',
    crankLengthMm: 175,
    stemRangeMm: '100 – 120 mm',
    barWidthCm: '42 – 44 cm',
    betweenSizeTip: 'Between 58 cm and 60 cm? Measure barefoot inseam: 86–88 cm fits 58 cm (Canyon L / Giant L) cleanly; 90+ cm steps into 60–61 cm (Trek 60 / Specialized 61 / Giant XL).',
    whoShouldSkip: 'Tall riders over 6\'2" who also weigh 215+ lbs should consult a shop mechanic on spoke count (32-hole wheels), fork steerer limits, and saddle-rail weight ratings alongside frame fit.',
    faqs: [
      { q: 'Is a 58 cm or 60 cm bike better for 6\'2"?', a: 'A 58 cm frame fits 6\'2" riders with an 86–89 cm inseam and athletic posture. Step up to 60 cm (or 61 cm Specialized) if your inseam is 90 cm+ or you want upright endurance Stack.' },
      { q: 'What crank length should a 6\'2" cyclist run?', a: 'Most 6\'2" riders perform well on 172.5 mm or 175 mm cranks — 172.5 mm is increasingly popular for higher cadence and reduced hip impingement.' },
    ],
  },
];

export const HEIGHT_PROFILE_BY_SLUG = Object.fromEntries(HEIGHT_PROFILE_PAGES.map((p) => [p.slug, p]));

import type { DisciplineId } from './bike-geometry';

export interface TypeChartRow {
  heightFt: string;
  heightCm: string;
  inseamCm: string;
  frameSize: string;
  letter: string;
  stackMm: string;
  reachMm: string;
  calcHeightCm: number;
  calcInseamCm: number;
}

export interface BikeTypePage {
  slug: string;
  discipline: DisciplineId;
  title: string; // <= 41 chars so with " | BikeFrameCalc" <= 57 chars (or <= 57 standalone)
  metaDescription: string;
  h1: string;
  kicker: string;
  quickAnswer: string;
  uniqueIntro: string;
  formulaNote: string;
  geometryBreakdown: { label: string; spec: string; detail: string }[];
  chartRows: TypeChartRow[];
  howToSteps: { name: string; text: string }[];
  commonMistakes: string[];
  whoShouldSkip: string;
  faqs: { q: string; a: string }[];
}

export const BIKE_TYPE_PAGES: BikeTypePage[] = [
  {
    slug: 'road-bike',
    discipline: 'road',
    title: 'Road Bike Frame Size Calculator & Chart',
    metaDescription: 'Find your road bike frame size in cm (47–62 cm) using inseam × 0.665, Stack & Reach ratios, and LeMond 0.883× saddle height.',
    h1: 'ROAD BIKE FRAME SIZE CALCULATOR & CHART',
    kicker: '700C DROP-BAR GEOMETRY · 47–62 CM',
    quickAnswer: 'Multiply your barefoot cycling inseam in centimeters by 0.665 to get your baseline classic road frame size in cm. A 178 cm (5\'10") rider with an 82 cm inseam typically rides a 54–56 cm road frame with a 72.4 cm LeMond saddle height.',
    uniqueIntro: 'Modern road bicycles abandoned horizontal top tubes two decades ago, which means a printed "56 cm" sticker varies dramatically between an aggressive aero racer and an endurance carbon frame. While the classic 0.665 × inseam multiplier gives you a fast starting point, Stack (vertical height from bottom bracket to head tube top) and Reach (horizontal cockpit length) govern how your back, neck, and wrists actually feel after hour three.',
    formulaNote: 'Baseline Road Seat Tube = Inseam (cm) × 0.665 · LeMond Saddle Height = Inseam (cm) × 0.883 · Race S/R Ratio ≈ 1.41–1.46 · Endurance S/R Ratio ≈ 1.50–1.58.',
    geometryBreakdown: [
      { label: 'Seat Tube Angle (STA)', spec: '73.0° – 74.0°', detail: 'Positions your knee over the pedal spindle (KOPS) for sustained seated climbing and tempo wattage.' },
      { label: 'Head Tube Angle (HTA)', spec: '72.5° – 73.5°', detail: 'Steeper steering geometry yields crisp cornering response at high descent speeds without twitchiness.' },
      { label: 'Standover Clearance', spec: '2.5 – 5.0 cm', detail: 'One to two inches above the top tube while wearing road cleats ensures safe stops at intersections.' },
      { label: 'Crank Length Match', spec: '165 – 175 mm', detail: 'Shorter 165–170 mm cranks open the hip angle at top dead center and prevent lower-back rocking.' },
    ],
    chartRows: [
      { heightFt: '5\'0" – 5\'3"', heightCm: '152 – 160 cm', inseamCm: '70 – 74 cm', frameSize: '47 – 49 cm', letter: 'XXS / XS', stackMm: '505 – 520', reachMm: '365 – 374', calcHeightCm: 158, calcInseamCm: 72 },
      { heightFt: '5\'3" – 5\'6"', heightCm: '160 – 168 cm', inseamCm: '74 – 78 cm', frameSize: '50 – 52 cm', letter: 'XS / S', stackMm: '520 – 535', reachMm: '374 – 382', calcHeightCm: 165, calcInseamCm: 76 },
      { heightFt: '5\'6" – 5\'9"', heightCm: '168 – 175 cm', inseamCm: '78 – 82 cm', frameSize: '52 – 54 cm', letter: 'S / M', stackMm: '535 – 552', reachMm: '382 – 388', calcHeightCm: 173, calcInseamCm: 80 },
      { heightFt: '5\'9" – 6\'0"', heightCm: '175 – 183 cm', inseamCm: '82 – 86 cm', frameSize: '54 – 56 cm', letter: 'M / M-L', stackMm: '555 – 575', reachMm: '388 – 396', calcHeightCm: 178, calcInseamCm: 83 },
      { heightFt: '6\'0" – 6\'2"', heightCm: '183 – 188 cm', inseamCm: '86 – 90 cm', frameSize: '56 – 58 cm', letter: 'L', stackMm: '578 – 598', reachMm: '396 – 404', calcHeightCm: 185, calcInseamCm: 88 },
      { heightFt: '6\'2" – 6\'5"', heightCm: '188 – 196 cm', inseamCm: '90 – 95 cm', frameSize: '58 – 61 cm', letter: 'XL / XXL', stackMm: '600 – 625', reachMm: '404 – 415', calcHeightCm: 192, calcInseamCm: 92 },
    ],
    howToSteps: [
      { name: 'Measure barefoot cycling inseam', text: 'Stand against a wall in cycling shorts, pull a hardcover book firmly up into your pubic bone to mimic saddle pressure, and measure floor-to-spine in cm.' },
      { name: 'Compute frame baseline and LeMond saddle height', text: 'Multiply inseam by 0.665 for road frame size (cm) and by 0.883 for bottom-bracket-to-saddle-top height.' },
      { name: 'Compare Stack and Reach against posture', text: 'Pick an aggressive S/R ratio near 1.42 if you race crits with flexible hamstrings, or 1.52+ for century endurance comfort.' },
      { name: 'Verify stem length and bar drop', text: 'Confirm you can reach the brake hoods with soft elbows using a 90–110 mm stem rather than a compromised 60 mm stem.' },
    ],
    commonMistakes: [
      'Using trouser inseam instead of barefoot pubic-bone cycling inseam — pants inseam runs 4–6 cm shorter and under-sizes frames by two steps.',
      'Buying a race frame one size too large to get a taller head tube, which stretches Reach too far and forces a twitchy 70 mm stem.',
      'Ignoring integrated one-piece carbon cockpit costs — swapping a stem on modern aero bikes can cost $400+ if you miss Reach by 15 mm.',
    ],
    whoShouldSkip: 'Skip formula-only road sizing and book a dynamic 3D Retul or Gebiomized bike fit if you experience persistent anterior knee pain, ulnar nerve hand numbness after 45 minutes, have a leg-length discrepancy exceeding 6 mm, or are buying a $4,000+ integrated-cockpit aero race bike.',
    faqs: [
      { q: 'Is a 54 cm or 56 cm road bike better for 5\'10" (178 cm)?', a: 'If your barefoot inseam is 80–82 cm and you prefer nimble handling or a flatter back, choose 54 cm with a 100–110 mm stem. If your inseam is 83–85 cm or you want less saddle-to-bar drop, choose 56 cm with a 90–100 mm stem.' },
      { q: 'Does road bike sizing work in cm or inches?', a: 'Road bikes are universally labeled in centimeters (47–62 cm) or letter sizes (XS–XL), whereas mountain bikes historically used inches (15"–21").' },
    ],
  },
  {
    slug: 'mountain-bike',
    discipline: 'mtb',
    title: 'Mountain Bike (MTB) Frame Size Chart',
    metaDescription: 'Calculate your mountain bike frame size in inches, cm, and S–XL using inseam, modern MTB reach, dropper post clearance, and 29" geometry.',
    h1: 'MOUNTAIN BIKE (MTB) FRAME SIZE CALCULATOR',
    kicker: '29" & 27.5" TRAIL / XC / ENDURO GEOMETRY',
    quickAnswer: 'Multiply your barefoot inseam in cm by 0.575 (or divide by 2.54 after multiplying by 0.226) for classic MTB seat-tube inches — then verify modern Reach (430–505 mm) and dropper post insertion depth before buying.',
    uniqueIntro: 'Modern trail and enduro mountain bikes have lengthened front centers by 40–60 mm while slackening head tube angles to 64°–66.5°. As a result, seat-tube length mainly dictates how long a dropper post you can slam into the frame, while Reach governs how centered your weight stays on steep descents. Two riders of the same height often pick adjacent MTB sizes depending on whether they prioritize tight switchback agility or high-speed plow stability.',
    formulaNote: 'Classic MTB Size (in) = Inseam (cm) × 0.226 · Modern Trail Reach ≈ 435 mm (S) / 455 mm (M) / 480 mm (L) / 505 mm (XL) · Minimum Standover Clearance = 5.5–10 cm.',
    geometryBreakdown: [
      { label: 'Head Tube Angle (HTA)', spec: '64.5° – 68.0°', detail: 'Slacker trail and enduro angles push the front wheel forward to prevent over-the-bars pitch on rock drops.' },
      { label: 'Effective Seat Angle', spec: '75.0° – 77.5°', detail: 'Steeper seat tubes keep your hips over the bottom bracket so the front tire stays planted on steep technical climbs.' },
      { label: 'Standover Clearance', spec: '5.5 – 10.5 cm', detail: 'Generous top-tube clearance is non-negotiable for sudden off-camber dismounts on rocky singletrack.' },
      { label: 'Dropper Post Travel', spec: '125 – 200 mm', detail: 'Shorter seat tubes let you run longer-travel droppers; verify max insertion depth inside the frame.' },
    ],
    chartRows: [
      { heightFt: '5\'0" – 5\'4"', heightCm: '152 – 163 cm', inseamCm: '70 – 75 cm', frameSize: '13" – 15"', letter: 'XS / S1', stackMm: '590 – 605', reachMm: '405 – 425', calcHeightCm: 160, calcInseamCm: 73 },
      { heightFt: '5\'4" – 5\'7"', heightCm: '163 – 170 cm', inseamCm: '75 – 79 cm', frameSize: '15" – 16.5"', letter: 'S / S2', stackMm: '605 – 618', reachMm: '425 – 445', calcHeightCm: 168, calcInseamCm: 77 },
      { heightFt: '5\'7" – 5\'10"', heightCm: '170 – 178 cm', inseamCm: '79 – 83 cm', frameSize: '17" – 18"', letter: 'M / S3', stackMm: '615 – 628', reachMm: '445 – 465', calcHeightCm: 175, calcInseamCm: 81 },
      { heightFt: '5\'10" – 6\'1"', heightCm: '178 – 185 cm', inseamCm: '83 – 87 cm', frameSize: '18.5" – 19.5"', letter: 'M/L – L / S4', stackMm: '625 – 640', reachMm: '465 – 488', calcHeightCm: 181, calcInseamCm: 85 },
      { heightFt: '6\'1" – 6\'4"', heightCm: '185 – 193 cm', inseamCm: '87 – 92 cm', frameSize: '20" – 21.5"', letter: 'XL / S5', stackMm: '638 – 655', reachMm: '488 – 510', calcHeightCm: 189, calcInseamCm: 89 },
      { heightFt: '6\'4" – 6\'7"', heightCm: '193 – 201 cm', inseamCm: '92 – 97 cm', frameSize: '22" – 23"', letter: 'XXL / S6', stackMm: '650 – 670', reachMm: '510 – 535', calcHeightCm: 196, calcInseamCm: 94 },
    ],
    howToSteps: [
      { name: 'Measure barefoot inseam and riding style', text: 'Record exact barefoot inseam in cm and decide whether your trails are tight wooded singletrack (size down) or fast bike-park descents (size up).' },
      { name: 'Check Reach first, seat tube second', text: 'Match your target MTB Reach (typically 450–480 mm for 5\'9"–6\'0" riders) with a 35–50 mm stem.' },
      { name: 'Confirm dropper post fit', text: 'Ensure your LeMond saddle height (0.883 × inseam) exceeds the frame seat tube plus extended dropper post collar height.' },
    ],
    commonMistakes: [
      'Applying road bike cm sizing to a mountain bike — a 56 cm road rider rides an ~18" (46 cm) MTB frame, not a 22" frame.',
      'Forgetting stem length: modern MTBs are designed around 35–50 mm stems; fitting a 90 mm stem ruins front-wheel steering weight.',
      'Overlooking dropper post collar stack on shorter-legged riders, leaving the saddle stuck 2 cm too high at full extension.',
    ],
    whoShouldSkip: 'Book an in-shop suspension and cockpit setup if you ride aggressive downhill/enduro terrain, need custom coil spring rates for your body weight, or are choosing between Specialized S-Sizing tiers where two sizes overlap.',
    faqs: [
      { q: 'Should I size up or down on a mountain bike if I am between sizes?', a: 'Size up for stability at high speed, steep chutes, and open fire-road descents. Size down for tight switchbacks, playful jumping, and easier front-wheel manuals.' },
      { q: 'Do 29-inch wheels change my mountain bike frame size?', a: 'No — your frame size letter (S/M/L/XL) stays the same, though 29" wheels raise standover height slightly compared to 27.5" builds.' },
    ],
  },
  {
    slug: 'gravel-bike',
    discipline: 'gravel',
    title: 'Gravel Bike Frame Size Calculator & Chart',
    metaDescription: 'Size your gravel bike accurately with 0.652 × inseam, taller endurance stack, shorter stem reach, and 40–50 mm tire standover checks.',
    h1: 'GRAVEL BIKE FRAME SIZE CALCULATOR & CHART',
    kicker: 'ALL-ROAD & UNBOUND GEOMETRY · 42–50 MM TIRES',
    quickAnswer: 'Gravel frames typically match your road frame size or sit 1–2 cm smaller in seat tube (Inseam × 0.652) while pairing a 15–25 mm taller Stack and a 10–20 mm shorter stem for rough-surface control.',
    uniqueIntro: 'Gravel geometry bridges endurance road bikes and cross-country mountain bikes. Because 42–50 mm gravel tires add 12–18 mm to overall wheel radius compared to 28 mm road slicks, standover height rises noticeably on the same frame label. Manufacturers also lengthen the front center to eliminate toe overlap on loose climbs and pair frames with shorter 70–90 mm stems and flared drop bars.',
    formulaNote: 'Gravel Frame Baseline = Inseam (cm) × 0.652 · Target S/R Ratio ≈ 1.50–1.60 · Standard Stem = 70–90 mm · Tire Clearance = 42–50 mm.',
    geometryBreakdown: [
      { label: 'Head Tube Angle (HTA)', spec: '70.5° – 71.5°', detail: 'Slacker than road bikes by ~2° to keep steering calm over washboard chatter and loose gravel descents.' },
      { label: 'Bottom Bracket Drop', spec: '72 – 80 mm', detail: 'Lower BB offsets tall 45 mm tires so you feel seated inside the bike rather than perched on top.' },
      { label: 'Standover Offset', spec: '+1.2 – 1.8 cm', detail: 'Account for taller gravel tires when checking standover clearance — aim for at least 3.5 cm of breathing room.' },
      { label: 'Flared Drop Bars', spec: '12° – 20° flare', detail: 'Wider drops add leverage on rough descents; shorter bar reach keeps hoods comfortable on 100-mile days.' },
    ],
    chartRows: [
      { heightFt: '5\'0" – 5\'4"', heightCm: '152 – 163 cm', inseamCm: '70 – 75 cm', frameSize: '48 – 50 cm', letter: 'XS', stackMm: '525 – 542', reachMm: '368 – 376', calcHeightCm: 160, calcInseamCm: 73 },
      { heightFt: '5\'4" – 5\'7"', heightCm: '163 – 170 cm', inseamCm: '75 – 79 cm', frameSize: '51 – 52 cm', letter: 'S', stackMm: '545 – 562', reachMm: '376 – 385', calcHeightCm: 168, calcInseamCm: 77 },
      { heightFt: '5\'7" – 5\'10"', heightCm: '170 – 178 cm', inseamCm: '79 – 83 cm', frameSize: '53 – 54 cm', letter: 'M', stackMm: '565 – 582', reachMm: '385 – 393', calcHeightCm: 175, calcInseamCm: 81 },
      { heightFt: '5\'10" – 6\'1"', heightCm: '178 – 185 cm', inseamCm: '83 – 87 cm', frameSize: '55 – 56 cm', letter: 'M/L', stackMm: '585 – 602', reachMm: '393 – 402', calcHeightCm: 181, calcInseamCm: 85 },
      { heightFt: '6\'1" – 6\'3"', heightCm: '185 – 191 cm', inseamCm: '87 – 91 cm', frameSize: '57 – 58 cm', letter: 'L', stackMm: '605 – 622', reachMm: '402 – 412', calcHeightCm: 188, calcInseamCm: 89 },
      { heightFt: '6\'3" – 6\'6"', heightCm: '191 – 198 cm', inseamCm: '91 – 96 cm', frameSize: '60 – 61 cm', letter: 'XL', stackMm: '625 – 645', reachMm: '412 – 422', calcHeightCm: 194, calcInseamCm: 93 },
    ],
    howToSteps: [
      { name: 'Start from your road size, then inspect Reach', text: 'Many progressive gravel bikes (like Trek Checkpoint or Canyon Grizl) add 10–15 mm of frame Reach paired with an 80 mm stem.' },
      { name: 'Check tire-adjusted standover height', text: 'Verify at least 3.5 cm of standover clearance with 45 mm tires installed.' },
      { name: 'Set saddle height 3–5 mm lower if riding technical singletrack', text: 'Start at 0.883 × inseam and drop 3 mm if your routes include rocky technical sections.' },
    ],
    commonMistakes: [
      'Comparing gravel frame Reach directly to road Reach without subtracting the 20 mm shorter stock gravel stem.',
      'Ignoring toe overlap on XS/S 700c gravel frames — riders under 5\'5" often benefit from 650b wheels to clear wide tires.',
      'Running a narrow 38 cm road bar on loose gravel where a 42–44 cm flared bar dramatically improves descending stability.',
    ],
    whoShouldSkip: 'Get a professional fit if you plan multi-day bikepacking races (200+ miles) with aero clip-on bars, where wrist nerve pressure and saddle soreness compound rapidly.',
    faqs: [
      { q: 'Should my gravel bike be the same size as my road bike?', a: 'Usually yes in letter/cm label, though progressive long-reach gravel frames may have you size down one step if you prefer a traditional 90–100 mm road stem.' },
      { q: 'Does a gravel bike need more standover clearance than a road bike?', a: 'Yes. Aim for 3.5–6.5 cm of standover clearance so you can put a foot down cleanly on uneven dirt shoulders.' },
    ],
  },
  {
    slug: 'hybrid-city-bike',
    discipline: 'hybrid',
    title: 'Hybrid & City Bike Frame Size Chart',
    metaDescription: 'Find your hybrid, commuter, or fitness bike size in cm and inches with upright Stack/Reach targets, flat-bar posture, and step-over clearance.',
    h1: 'HYBRID & CITY BIKE FRAME SIZE CALCULATOR',
    kicker: 'FLAT-BAR COMMUTER & FITNESS GEOMETRY',
    quickAnswer: 'Multiply your barefoot inseam in cm by 0.625 for hybrid frame size in cm (or divide by 2.54 for inches). Hybrid bikes use taller head tubes (S/R ~1.62) so the handlebars sit level with or slightly above your saddle.',
    uniqueIntro: 'Hybrid and commuter bicycles prioritize heads-up traffic visibility, easy stop-and-go dismounts, and zero neck strain over aerodynamic tuck. Because flat handlebars eliminate the extra 75–90 mm of forward reach found on drop-bar brake hoods, hybrid frames compensate with slightly longer top tubes and noticeably taller head tubes.',
    formulaNote: 'Hybrid Frame Size (cm) = Inseam (cm) × 0.625 · Target S/R Ratio ≈ 1.58–1.68 · Handlebar Rise = Level to +30 mm above saddle.',
    geometryBreakdown: [
      { label: 'Upright Stack Ratio', spec: 'S/R 1.58 – 1.68', detail: 'Keeps your torso at a relaxed 55°–65° angle so you can scan city traffic without craning your neck.' },
      { label: 'Step-Over Clearance', spec: '4.0 – 7.5 cm', detail: 'Crucial for frequent traffic-light stops; step-through frames eliminate top-tube standover constraints altogether.' },
      { label: 'Flat Bar Sweep', spec: '5° – 12° backsweep', detail: 'Slight backsweep aligns wrists neutrally and prevents carpal tunnel tingling on daily commutes.' },
      { label: 'Tire Width & Comfort', spec: '35 – 42 mm', detail: 'Wider puncture-resistant tires at 45–55 PSI absorb potholes far better than narrow 25 mm slicks.' },
    ],
    chartRows: [
      { heightFt: '4\'11" – 5\'3"', heightCm: '150 – 160 cm', inseamCm: '69 – 74 cm', frameSize: '14" – 15" (36–39 cm)', letter: 'XS', stackMm: '550 – 570', reachMm: '355 – 370', calcHeightCm: 156, calcInseamCm: 72 },
      { heightFt: '5\'3" – 5\'7"', heightCm: '160 – 170 cm', inseamCm: '74 – 79 cm', frameSize: '15.5" – 16.5" (40–43 cm)', letter: 'S', stackMm: '570 – 590', reachMm: '370 – 385', calcHeightCm: 165, calcInseamCm: 76 },
      { heightFt: '5\'7" – 5\'10"', heightCm: '170 – 178 cm', inseamCm: '79 – 83 cm', frameSize: '17" – 18.5" (44–47 cm)', letter: 'M', stackMm: '590 – 612', reachMm: '385 – 402', calcHeightCm: 174, calcInseamCm: 81 },
      { heightFt: '5\'10" – 6\'1"', heightCm: '178 – 185 cm', inseamCm: '83 – 88 cm', frameSize: '19" – 20.5" (48–52 cm)', letter: 'L', stackMm: '615 – 635', reachMm: '402 – 418', calcHeightCm: 182, calcInseamCm: 85 },
      { heightFt: '6\'1" – 6\'5"', heightCm: '185 – 196 cm', inseamCm: '88 – 94 cm', frameSize: '21" – 22.5" (53–57 cm)', letter: 'XL', stackMm: '638 – 660', reachMm: '418 – 435', calcHeightCm: 190, calcInseamCm: 90 },
    ],
    howToSteps: [
      { name: 'Choose diamond or step-through frame', text: 'If you ride with a rear child seat, heavy panniers, or wear everyday office clothes, a step-through frame simplifies mounting.' },
      { name: 'Set saddle height for knee efficiency', text: 'Even on an upright commuter, set saddle height near 0.86–0.88 × inseam — riding with knees bent too low causes front-of-knee ache.' },
      { name: 'Confirm 4+ cm standover clearance', text: 'Ensure you can straddle the top tube flat-footed in your normal commuting shoes.' },
    ],
    commonMistakes: [
      'Setting the saddle too low so both feet touch the ground while seated — this destroys pedaling leverage and strains the kneecap.',
      'Buying an oversized hybrid expecting a more upright ride, which actually stretches the arms further forward.',
    ],
    whoShouldSkip: 'Visit a local bike shop for a test ride if you have chronic lumbar disc issues or wrist arthritis — an ergonomic swept-back handlebar or suspension seatpost often matters more than raw frame numbers.',
    faqs: [
      { q: 'Are hybrid bikes sized in inches or centimeters?', a: 'Most US and UK brands list hybrids in S/M/L/XL alongside inches (15"–22"), while European commuter brands list centimeters (44–60 cm).' },
      { q: 'Should I size up or down on a hybrid bike?', a: 'Size down if you want a more upright, relaxed posture and easier standover; size up if you use the bike primarily for fast 15–25 mile fitness rides.' },
    ],
  },
  {
    slug: 'womens-bike',
    discipline: 'road',
    title: "Women's Bike Frame Size Calculator & Chart",
    metaDescription: "Calculate women's road, gravel, and MTB bike frame sizes with exact inseam-to-height ratios, narrower bar width, shorter cranks, and Liv/Trek charts.",
    h1: "WOMEN'S BIKE FRAME SIZE CALCULATOR & CHART",
    kicker: 'PROPORTIONAL FIT · REACH, CRANKS & CONTACT POINTS',
    quickAnswer: 'Use the exact same inseam-driven frame formulas (0.665 × inseam for road, 0.575 × inseam for MTB), then dial in contact points: shorter 165–170 mm cranks, narrower 36–38 cm handlebars, and a women-specific sit-bone saddle.',
    uniqueIntro: 'Large biomechanical datasets from Retul and Trek show that body proportions overlap heavily across genders — there is no universal "women\'s skeleton." However, riders between 4\'11" and 5\'6" (150–168 cm) frequently run into unisex bikes specced with overly long 172.5 mm cranks, wide 42 cm handlebars, and tall reach. Sizing by barefoot inseam and checking Stack/Reach lets you pick either a unisex frame or a dedicated women\'s line (like Liv) with zero guesswork.',
    formulaNote: 'Road Size = Inseam × 0.665 · Saddle = Inseam × 0.883 · Recommended Cranks (inseam < 75 cm) = 165 mm · Handlebar Width = Shoulder Acromion Width (typically 36–40 cm).',
    geometryBreakdown: [
      { label: 'Crank Length', spec: '160 – 170 mm', detail: 'Shortening cranks from 172.5 mm to 165 mm eliminates hip impingement at the top of the pedal stroke.' },
      { label: 'Handlebar Width', spec: '36 – 40 cm', detail: 'Matching bar width to shoulder-bone width opens breathing and prevents upper-trapezius tension.' },
      { label: 'Brake Lever Reach', spec: 'Short-reach adjust', detail: 'Dial in the reach-adjust screw on Shimano/SRAM levers so you can brake confidently from the drops.' },
      { label: 'Sit-Bone Saddle Width', spec: '145 – 160 mm', detail: 'Wider anatomical sit-bone support with a central cutout prevents soft-tissue pressure on long rides.' },
    ],
    chartRows: [
      { heightFt: '4\'10" – 5\'1"', heightCm: '147 – 155 cm', inseamCm: '67 – 71 cm', frameSize: '44 – 47 cm / 13" MTB', letter: 'XXS', stackMm: '495 – 510', reachMm: '355 – 366', calcHeightCm: 152, calcInseamCm: 70 },
      { heightFt: '5\'1" – 5\'4"', heightCm: '155 – 163 cm', inseamCm: '71 – 75 cm', frameSize: '47 – 50 cm / 14.5" MTB', letter: 'XS', stackMm: '510 – 525', reachMm: '366 – 374', calcHeightCm: 160, calcInseamCm: 73 },
      { heightFt: '5\'4" – 5\'7"', heightCm: '163 – 170 cm', inseamCm: '75 – 79 cm', frameSize: '50 – 52 cm / 16" MTB', letter: 'S', stackMm: '525 – 542', reachMm: '374 – 382', calcHeightCm: 165, calcInseamCm: 77 },
      { heightFt: '5\'7" – 5\'10"', heightCm: '170 – 178 cm', inseamCm: '79 – 83 cm', frameSize: '52 – 54 cm / 17.5" MTB', letter: 'M', stackMm: '542 – 562', reachMm: '382 – 390', calcHeightCm: 173, calcInseamCm: 81 },
      { heightFt: '5\'10" – 6\'0"', heightCm: '178 – 183 cm', inseamCm: '83 – 87 cm', frameSize: '54 – 56 cm / 18.5" MTB', letter: 'L', stackMm: '562 – 580', reachMm: '390 – 398', calcHeightCm: 180, calcInseamCm: 85 },
    ],
    howToSteps: [
      { name: 'Measure barefoot inseam and shoulder width', text: 'Measure pubic-bone inseam in cm and shoulder-bone width so you can check both frame size and stock handlebar width.' },
      { name: 'Check your inseam-to-height ratio', text: 'If inseam ÷ height exceeds 0.47, prioritize a taller Stack endurance frame so your handlebar drop stays comfortable.' },
      { name: 'Inspect stock cranks and saddle before checkout', text: 'Ask the shop to swap 172.5 mm cranks for 165 mm or 170 mm if your inseam is under 78 cm.' },
    ],
    commonMistakes: [
      'Assuming a "women\'s" frame is mandatory — many unisex frames fit identically once you swap the saddle, stem, and bar width.',
      'Accepting a stock 42 cm handlebar on a 50 cm frame, which flares the elbows outward and causes neck fatigue.',
    ],
    whoShouldSkip: 'Book a saddle-pressure mapping session and dynamic bike fit if you experience persistent saddle numbness, pelvic rocking, or are under 5\'0" where 650c/650b wheel geometry should be evaluated.',
    faqs: [
      { q: 'What size bike does a 5\'4" woman need?', a: 'A 5\'4" (163 cm) rider with an average 75 cm inseam typically rides a 49–51 cm (XS/S) road or gravel bike, or a 15"–16" (Small) mountain or hybrid bike.' },
      { q: 'Are women\'s bike frames actually different from men\'s?', a: 'Most modern brands (Trek, Specialized, Canyon) now build gender-neutral frames in extended XXS–XXL ranges, while Liv builds women-specific layups and shorter-reach cockpits out of the box.' },
    ],
  },
];

export const BIKE_TYPE_BY_SLUG = Object.fromEntries(BIKE_TYPE_PAGES.map((p) => [p.slug, p]));

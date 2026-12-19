export interface FitGuidePage {
  slug: string;
  title: string; // <= 41 chars so with " | BikeFrameCalc" <= 57 chars
  metaDescription: string;
  h1: string;
  kicker: string;
  quickAnswer: string;
  readTime: string;
  sections: { heading: string; body: string[]; bullets?: string[] }[];
  howToSteps: { name: string; text: string }[];
  workedExample: { title: string; lines: string[] };
  whoShouldSkip: string;
  calcDeepLink: string;
  calcDeepLinkLabel: string;
  faqs: { q: string; a: string }[];
}

export const FIT_GUIDE_PAGES: FitGuidePage[] = [
  {
    slug: 'how-to-measure-bike-inseam',
    title: 'How to Measure Bike Inseam Accurately',
    metaDescription: 'Measure your barefoot cycling inseam (PBH) in 60 seconds with the hardcover book-and-wall method — avoid the #1 trouser-inseam sizing error.',
    h1: 'HOW TO MEASURE BIKE INSEAM (PBH) ACCURATELY',
    kicker: 'FIT FUNDAMENTALS · 60-SECOND WALL PROTOCOL',
    quickAnswer: 'Stand barefoot with your back flat against a wall, feet 15 cm apart, pull a rigid hardcover book firmly upward against your pubic bone to mimic saddle pressure, mark the spine height on the wall, and measure to the floor in centimeters.',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Why Trouser Inseam Fails for Bike Sizing',
        body: [
          'Your jeans or dress-pant inseam is measured from the loose fabric crotch seam down to the ankle hem — typically 4 to 6 cm shorter than your actual skeletal Public Bone Height (PBH). Plugging a 30" pant inseam (76 cm) into a bike frame calculator when your true cycling inseam is 81 cm will under-size your road frame by two full steps (51 cm instead of 54 cm) and leave your LeMond saddle height 4.4 cm too low.',
          'Every formula in cycling biomechanics — including Greg LeMond\'s 0.883× saddle equation, Hamley\'s 1.09× pedal-axle method, and Canyon\'s PPS — requires barefoot skeletal pubic-bone height measured under light upward pressure.',
        ],
      },
      {
        heading: 'What You Need & Common Measurement Errors',
        body: [
          'Grab a rigid hardcover book (2–3 cm thick) or a carpenter\'s level, a pencil or painter\'s tape, and a metric tape measure. Wear cycling bibs or thin athletic shorts — never bulky denim or thick sneakers.',
        ],
        bullets: [
          'Error #1: Too little upward pressure. Pull the book firmly upward until it contacts your sit-bones/pubic bone with the same pressure as sitting on a bike saddle.',
          'Error #2: Tilting the book. Keep the back edge flush against the wall so the top spine stays dead-level horizontally.',
          'Error #3: Single measurement. Take three readings and average them — a 1 cm error shifts frame size by 0.67 cm and saddle height by 0.9 cm.',
        ],
      },
    ],
    howToSteps: [
      { name: 'Stand barefoot against a flat wall', text: 'Place your heels 5 cm from the baseboard with feet spaced ~15 cm (6 inches) apart to match bicycle Q-factor stance width.' },
      { name: 'Slide a hardcover book firmly upward', text: 'Place the spine between your legs and press firmly upward into your pubic bone while keeping the back edge flush against the wall.' },
      { name: 'Mark the top edge on the wall', text: 'Have a partner place painter\'s tape or a light pencil mark right at the top horizontal edge of the book spine.' },
      { name: 'Measure floor to mark in centimeters', text: 'Measure straight down from the mark to the floor in cm (to the nearest 0.5 cm), repeat twice, and average the three readings.' },
    ],
    workedExample: {
      title: 'Worked Example: 178 cm (5\'10") Rider',
      lines: [
        'Jeans Inseam (WRONG): 30.0" (76.2 cm) → Gives 50.7 cm road frame & 67.3 cm saddle (dangerously low).',
        'Barefoot Book-and-Wall PBH (CORRECT): 82.0 cm (32.3") → Gives 54.5–56 cm road frame & 72.4 cm LeMond saddle.',
        'Ratio Check: 82.0 ÷ 178 = 46.1% (typical cycling PBH sits between 44% and 48% of standing height).',
      ],
    },
    whoShouldSkip: 'If you have a known structural leg-length discrepancy (>6 mm) from prior hip/femur surgery or scoliosis, measure both sides with a physical therapist or bike fitter before setting cleat shims and saddle height.',
    calcDeepLink: '/calculator/?type=road&height=178&inseam=82',
    calcDeepLinkLabel: 'Plug Your Inseam Into the Workbench →',
    faqs: [
      { q: 'Should I wear cycling shoes when measuring bike inseam?', a: 'No. Always measure barefoot (or in thin cycling socks). All standard formulas (0.665× frame, 0.883× LeMond saddle) already bake in typical cycling shoe sole and cleat stack.' },
      { q: 'What is a normal cycling inseam-to-height ratio?', a: 'Most adults fall between 44% and 48% of total height (average ~45.5%). Below 44% means long torso/short legs; above 47.5% means long legs/short torso.' },
    ],
  },
  {
    slug: 'lemond-saddle-height-formula',
    title: 'LeMond 0.883× Saddle Height Formula',
    metaDescription: 'How to use the LeMond 0.883× inseam saddle height formula, cross-check with Hamley 1.09× and Holmes 25°–35° knee angle, and adjust for modern pedals.',
    h1: 'LEMOND 0.883× SADDLE HEIGHT FORMULA GUIDE',
    kicker: 'BIOMECHANICS · LEMOND VS HAMLEY VS HOLMES',
    quickAnswer: 'Multiply your barefoot cycling inseam in centimeters by 0.883 to get your baseline saddle height from the center of the bottom bracket to the top center of the saddle along the seat tube (e.g., 82 cm × 0.883 = 72.4 cm).',
    readTime: '5 min read',
    sections: [
      {
        heading: 'How Greg LeMond & Cyrille Guimard Derived 0.883',
        body: [
          'Developed in the 1980s by French coach Cyrille Guimard and popularized by three-time Tour de France winner Greg LeMond, the 0.883× multiplier remains the fastest reliable starting point for bottom-bracket-to-saddle-top measurement. Because it measures from the bottom bracket center rather than the pedal axle, you can transfer the exact number between bikes with a single tape measure.',
          'However, 1980s toe-clip pedals and thick leather shoes had ~5–8 mm more stack height than modern low-profile carbon road shoes and Speedplay/SPD-SL cleats. Many modern bike fitters treat 0.883× as the upper ceiling and subtract 3–5 mm if you ride low-stack cleats or 175 mm cranks.',
        ],
      },
      {
        heading: 'Cross-Checking With Hamley (1.09×) and Holmes Knee Flexion',
        body: [
          'Never rely blindly on a single static formula without validating your dynamic pedal stroke. Cross-check LeMond against two proven standards:',
        ],
        bullets: [
          'Hamley 1.09× Method: Multiply barefoot inseam by 1.09 to measure from the pedal axle at bottom dead center (crank aligned with seat tube) to saddle top — this automatically accounts for your crank length (165–175 mm).',
          'Holmes Method (25°–35° Knee Flexion): At the bottom of the pedal stroke under load, your knee should retain 25°–35° of bend (never locked straight).',
          'Symptom Check: Front-of-knee pain usually means saddle too low; back-of-knee pain, hip rocking, or saddle sores usually mean saddle too high.',
        ],
      },
    ],
    howToSteps: [
      { name: 'Compute 0.883 × barefoot inseam', text: 'Multiply your wall-measured barefoot inseam (cm) by 0.883. Example: 82.0 cm × 0.883 = 72.4 cm.' },
      { name: 'Measure from BB center along the seat tube', text: 'Hold the tape measure at the exact center of the crank bolt (bottom bracket) and run it up the seat tube to the top surface of the saddle at its sit-bone center.' },
      { name: 'Torque seatpost collar to spec', text: 'Use a 4–6 Nm bike torque wrench (especially on carbon posts) before test riding.' },
      { name: 'Fine-tune in 2–3 mm increments', text: 'Ride 30 minutes at tempo cadence; lower by 3 mm if your hips rock side-to-side or your heels drop excessively.' },
    ],
    workedExample: {
      title: 'Worked Comparison: 82.0 cm Inseam with 172.5 mm Cranks',
      lines: [
        'LeMond Formula: 82.0 × 0.883 = 72.4 cm (BB center to saddle top).',
        'Hamley Check: (82.0 × 1.09) − 17.25 cm crank = 89.38 − 17.25 = 72.1 cm.',
        'Practical Starting Window: Set saddle at 72.1–72.4 cm, then validate zero hip rocking on a smart trainer.',
      ],
    },
    whoShouldSkip: 'If you have patellar tendinitis, IT-band friction syndrome, or run very short 160 mm cranks / thick orthotic insoles, skip formula fine-tuning and get a goniometer/3D motion-capture saddle fit.',
    calcDeepLink: '/calculator/?type=road&height=178&inseam=82',
    calcDeepLinkLabel: 'Calculate Your LeMond & Hamley Height →',
    faqs: [
      { q: 'Does LeMond 0.883 work for mountain bikes and gravel bikes?', a: 'Yes as a climbing/pedaling baseline! Many trail MTB and technical gravel riders set full-extension saddle height 3–5 mm below LeMond for better seated control over bumps.' },
      { q: 'Where on the saddle do I measure LeMond height to?', a: 'Measure along the centerline of the seat tube to the top of the saddle surface — typically right around the mid-point where your sit-bones rest (not the nose or kicked-up tail).' },
    ],
  },
  {
    slug: 'stack-and-reach-explained',
    title: 'Bike Stack and Reach Explained (Chart)',
    metaDescription: 'Understand bicycle Stack and Reach in mm, calculate your ideal Stack-to-Reach ratio (1.38–1.62), and compare two frames without seat-tube confusion.',
    h1: 'BIKE STACK & REACH EXPLAINED: THE TRUE FIT METRICS',
    kicker: 'MODERN CAD GEOMETRY · STACK-TO-REACH RATIOS',
    quickAnswer: 'Stack is the vertical distance (mm) from the bottom bracket center to the top center of the head tube; Reach is the horizontal distance (mm) between those exact same two points. Together they let you compare any two bike frames regardless of sloping top tubes.',
    readTime: '5 min read',
    sections: [
      {
        heading: 'Why "56 cm" Means Nothing Across Different Brands',
        body: [
          'Two bikes both stamped "56 cm" can differ by 35 mm in handlebar height and 18 mm in cockpit length. Why? Because seat-tube length changes with top-tube slope, and effective top-tube length shifts with seat-tube angle (a 1° steeper seat tube shortens effective top tube by ~10 mm while leaving Reach untouched).',
          'Stack and Reach anchor every measurement to the bottom bracket — the fixed rotational axis of your legs. Once your saddle is positioned over the bottom bracket, Stack and Reach tell you with millimeter precision where the front of the frame sits relative to your hips.',
        ],
      },
      {
        heading: 'Target Stack-to-Reach (S/R) Ratio by Riding Goal',
        body: [
          'Dividing Stack by Reach produces a single posture index that immediately classifies how aggressive or relaxed a bike feels:',
        ],
        bullets: [
          'S/R 1.30 – 1.40 (Time Trial / Pro Aero): Low front end, deep back angle, high neck/core demand.',
          'S/R 1.41 – 1.47 (Race Road): Tarmac SL8, Madone, Ultimate — crisp handling with moderate 60–90 mm bar drop.',
          'S/R 1.48 – 1.56 (Endurance Road & Gravel): Domane, Roubaix, Defy, Diverge — comfortable 4–6 hour posture.',
          'S/R 1.58 – 1.68 (Hybrid / Upright Commuter): Handlebars level with or above the saddle for zero neck strain.',
        ],
      },
    ],
    howToSteps: [
      { name: 'Calculate your target Stack and Reach in our workbench', text: 'Enter height, barefoot inseam, discipline, and posture to generate your baseline Stack/Reach in mm.' },
      { name: 'Compare against manufacturer geometry charts', text: 'Look up Stack and Reach on the brand\'s spec sheet — ignore the arbitrary S/M/L sticker until numbers match.' },
      { name: 'Check headset spacers and stem length', text: 'Remember that 10 mm of headset spacers adds ~9.5 mm of Stack and reduces Reach by ~3 mm.' },
    ],
    workedExample: {
      title: 'Comparing Two "56 cm" Road Bikes (Same Label, Different Fit)',
      lines: [
        'Race Bike (Tarmac SL8 56): Stack 565 mm / Reach 395 mm → S/R Ratio = 1.43 (Aggressive).',
        'Endurance Bike (Domane 56): Stack 591 mm / Reach 377 mm → S/R Ratio = 1.57 (Upright Comfort).',
        'Real-World Difference: The Domane puts your hands 26 mm higher and 18 mm closer without changing a single spacer.',
      ],
    },
    whoShouldSkip: 'If you are copying an existing bike fit onto a new frame with a proprietary integrated cockpit, measure exact Saddle-Tip-to-Hoods and Saddle-to-Bar-Drop (or pay a fitter for a XY coordinate transfer) before ordering.',
    calcDeepLink: '/calculator/?type=road&height=178&inseam=82&posture=balanced',
    calcDeepLinkLabel: 'See Your Dynamic Stack & Reach Blueprint →',
    faqs: [
      { q: 'Can I fix a frame with too little Stack using headset spacers?', a: 'You can safely add up to 30–35 mm of spacers on most carbon steerers, but running a massive spacer tower reduces front-end stiffness. If you need 45+ mm of spacers, choose an endurance frame with taller native Stack.' },
      { q: 'Is Stack or Reach more important when choosing a frame?', a: 'Stack is harder to fix without ugly high-rise stems, while Reach can easily be tuned ±15 mm via stem length (90–110 mm) and compact handlebars.' },
    ],
  },
  {
    slug: 'between-two-bike-sizes',
    title: 'Between Two Bike Sizes: Up or Down?',
    metaDescription: 'Caught between two bike frame sizes (54 vs 56 or M vs L)? Use the 3-step Ape Index, inseam-to-height ratio, and standover veto matrix.',
    h1: 'BETWEEN TWO BIKE SIZES: SHOULD YOU SIZE UP OR DOWN?',
    kicker: 'DECISION MATRIX · 54 VS 56 · M VS L',
    quickAnswer: 'Size DOWN if you have a shorter inseam for your height (<44% ratio), race criteriums, or want snappy handling (easily lengthened with a +10 mm stem). Size UP if you have long legs (>47% ratio), tight hamstrings, or want a taller head tube and calmer endurance stability.',
    readTime: '4 min read',
    sections: [
      {
        heading: 'The 3-Variable Tie-Breaker Matrix',
        body: [
          'Sitting right on the border between 54 cm and 56 cm (or Medium and Large) happens to roughly 30% of all cyclists. Rather than flipping a coin or following generic "always size down" forum advice, check three measurable body signals:',
        ],
        bullets: [
          '1. Inseam-to-Height Ratio (PBH ÷ Height): Above 47% (long legs, shorter torso) → Size UP for taller Stack so your saddle isn\'t towering 12 cm above the bars, then use a 90 mm stem. Below 44% (short legs, long torso) → Size DOWN so you clear the top tube safely, then run a 110 mm stem.',
          '2. Ape Index (Arm Span − Height): Positive arm span (+3 cm or more) comfortably absorbs the longer Reach of the larger frame. Negative arm span prefers the shorter Reach of the smaller frame.',
          '3. Hamstring & Core Flexibility: If you struggle to touch your toes, the larger frame\'s +15–20 mm higher Stack relieves lower-back and neck pressure far better than slamming a smaller frame.',
        ],
      },
      {
        heading: 'Why "You Can Always Make a Small Bike Bigger" Has Limits',
        body: [
          'Old shop wisdom says "always size down because you can add a longer stem and raise the seatpost." That advice works great for flexible racers — but fails endurance riders with long legs. Raising the seatpost higher on a smaller frame increases saddle-to-bar drop simultaneously, forcing you to stack 40 mm of spacers under the stem.',
          'Conversely, sizing up when your standover clearance drops below 2 cm (road) or 5 cm (MTB) is a hard safety veto: never buy a frame you cannot straddle flat-footed.',
        ],
      },
    ],
    howToSteps: [
      { name: 'Run the Standover Veto Check first', text: 'If the larger size leaves less than 2 cm clearance on road (or 5 cm on MTB), eliminate it immediately and size down.' },
      { name: 'Divide barefoot inseam by standing height', text: 'Under 0.445 favors sizing down; over 0.470 favors sizing up for taller Stack.' },
      { name: 'Match to your primary riding style', text: 'Criterium racing, tight switchback singletrack, and playful jumping favor sizing down; century endurance, gravel touring, and high-speed descents favor sizing up.' },
    ],
    workedExample: {
      title: 'Two 5\'10" (178 cm) Riders — Opposite Correct Sizes',
      lines: [
        'Rider A (178 cm, 79 cm inseam, 44.4% ratio, flexible racer): Picks 54 cm with 110 mm stem → Clean standover, zero excess stack.',
        'Rider B (178 cm, 85 cm inseam, 47.8% ratio, endurance rider): Picks 56 cm with 90 mm stem → +20 mm higher Stack avoids neck pain.',
      ],
    },
    whoShouldSkip: 'If you are buying a direct-to-consumer bike (like Canyon) with an integrated one-piece cockpit and sit squarely between sizes, book a 45-minute pre-purchase sizing jig session before ordering.',
    calcDeepLink: '/calculator/?type=road&height=178&inseam=82',
    calcDeepLinkLabel: 'Test Your Limb Ratio in the Calculator →',
    faqs: [
      { q: 'Does sizing down make a bike faster?', a: 'A smaller frame saves ~40–70 grams and lets flexible racers run a lower, more aerodynamic front end — but if the lower bar causes neck fatigue and forces you onto the tops, the larger endurance fit is faster over 3+ hours.' },
      { q: 'What is the safest stem length range if I adjust between sizes?', a: 'On road bikes, keep stems between 80 mm and 120 mm (90–110 mm ideal). On modern mountain bikes, stay within 35–55 mm.' },
    ],
  },
];

export const FIT_GUIDE_BY_SLUG = Object.fromEntries(FIT_GUIDE_PAGES.map((p) => [p.slug, p]));

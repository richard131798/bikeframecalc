export type DisciplineId = 'road' | 'gravel' | 'mtb' | 'hybrid' | 'tt';
export type PostureId = 'aggressive' | 'balanced' | 'upright';
export type BrandId = 'trek' | 'specialized' | 'giant' | 'canyon' | 'cannondale';

export interface DisciplineSpec {
  id: DisciplineId;
  label: string;
  shortLabel: string;
  inseamFactor: number; // cm multiplier for classic seat-tube frame size
  wheelLabel: string;
  wheelRadiusMm: number;
  seatTubeAngleDeg: number;
  headTubeAngleDeg: number;
  bbDropMm: number;
  chainstayMm: number;
  baseStackToReach: number;
  baseBarDropMm: number;
  standoverMinCm: number;
  standoverMaxCm: number;
  barStyle: 'drop' | 'flare' | 'flat' | 'aero';
  matchedGearSlugs: string[];
}

export const DISCIPLINES: Record<DisciplineId, DisciplineSpec> = {
  road: {
    id: 'road',
    label: 'Road Bike',
    shortLabel: 'Road',
    inseamFactor: 0.665,
    wheelLabel: '700c × 28mm',
    wheelRadiusMm: 340,
    seatTubeAngleDeg: 73.5,
    headTubeAngleDeg: 73.0,
    bbDropMm: 70,
    chainstayMm: 410,
    baseStackToReach: 1.48,
    baseBarDropMm: 65,
    standoverMinCm: 2.5,
    standoverMaxCm: 5.0,
    barStyle: 'drop',
    matchedGearSlugs: ['smart-trainer', 'road-helmet', 'bike-computer'],
  },
  gravel: {
    id: 'gravel',
    label: 'Gravel Bike',
    shortLabel: 'Gravel',
    inseamFactor: 0.652,
    wheelLabel: '700c × 42mm',
    wheelRadiusMm: 354,
    seatTubeAngleDeg: 73.0,
    headTubeAngleDeg: 71.0,
    bbDropMm: 75,
    chainstayMm: 430,
    baseStackToReach: 1.54,
    baseBarDropMm: 42,
    standoverMinCm: 3.5,
    standoverMaxCm: 6.5,
    barStyle: 'flare',
    matchedGearSlugs: ['bike-saddle', 'bike-computer', 'torque-wrench'],
  },
  mtb: {
    id: 'mtb',
    label: 'Mountain (MTB)',
    shortLabel: 'MTB',
    inseamFactor: 0.575,
    wheelLabel: '29" × 2.35"',
    wheelRadiusMm: 368,
    seatTubeAngleDeg: 75.5,
    headTubeAngleDeg: 66.5,
    bbDropMm: 45,
    chainstayMm: 438,
    baseStackToReach: 1.44,
    baseBarDropMm: 5,
    standoverMinCm: 5.5,
    standoverMaxCm: 10.5,
    barStyle: 'flat',
    matchedGearSlugs: ['torque-wrench', 'bike-saddle', 'bike-computer'],
  },
  hybrid: {
    id: 'hybrid',
    label: 'Hybrid / City',
    shortLabel: 'Hybrid',
    inseamFactor: 0.625,
    wheelLabel: '700c × 38mm',
    wheelRadiusMm: 348,
    seatTubeAngleDeg: 73.0,
    headTubeAngleDeg: 71.5,
    bbDropMm: 65,
    chainstayMm: 440,
    baseStackToReach: 1.62,
    baseBarDropMm: -15,
    standoverMinCm: 4.0,
    standoverMaxCm: 7.5,
    barStyle: 'flat',
    matchedGearSlugs: ['road-helmet', 'bike-saddle', 'torque-wrench'],
  },
  tt: {
    id: 'tt',
    label: 'Time Trial / Tri',
    shortLabel: 'Time Trial',
    inseamFactor: 0.65,
    wheelLabel: '700c × 25mm',
    wheelRadiusMm: 336,
    seatTubeAngleDeg: 78.0,
    headTubeAngleDeg: 72.5,
    bbDropMm: 72,
    chainstayMm: 405,
    baseStackToReach: 1.32,
    baseBarDropMm: 105,
    standoverMinCm: 2.0,
    standoverMaxCm: 4.5,
    barStyle: 'aero',
    matchedGearSlugs: ['smart-trainer', 'bike-computer', 'torque-wrench'],
  },
};

export interface PostureSpec {
  id: PostureId;
  label: string;
  shortLabel: string;
  srDelta: number;
  barDropDeltaMm: number;
  stemRangeMm: string;
}

export const POSTURES: Record<PostureId, PostureSpec> = {
  aggressive: {
    id: 'aggressive',
    label: 'Aggressive Aero',
    shortLabel: 'Aero',
    srDelta: -0.07,
    barDropDeltaMm: 28,
    stemRangeMm: '110–120 mm',
  },
  balanced: {
    id: 'balanced',
    label: 'Balanced Endurance',
    shortLabel: 'Balanced',
    srDelta: 0,
    barDropDeltaMm: 0,
    stemRangeMm: '90–110 mm',
  },
  upright: {
    id: 'upright',
    label: 'Upright Comfort',
    shortLabel: 'Upright',
    srDelta: 0.08,
    barDropDeltaMm: -26,
    stemRangeMm: '70–90 mm',
  },
};

export interface BrandSizeRow {
  label: string;
  roadSize: string;
  mtbSize: string;
  minHeightCm: number;
  maxHeightCm: number;
  minInseamCm: number;
  maxInseamCm: number;
  typicalStackMm: number;
  typicalReachMm: number;
}

export interface BrandChartSpec {
  id: BrandId;
  name: string;
  slug: string;
  fitBias: string;
  officialUrl: string;
  rows: BrandSizeRow[];
}

export const BRAND_CHARTS: Record<BrandId, BrandChartSpec> = {
  trek: {
    id: 'trek',
    name: 'Trek',
    slug: 'trek-size-chart',
    fitBias: 'True-to-label H1.5 / Endurance geometry with 2 cm road increments (47–62 cm) and M/L bridge size for MTB.',
    officialUrl: 'https://www.trekbikes.com/us/en_US/size-fit-guide/',
    rows: [
      { label: 'XS / 47-50', roadSize: '50 cm', mtbSize: 'S (15.5")', minHeightCm: 152, maxHeightCm: 163, minInseamCm: 71, maxInseamCm: 76, typicalStackMm: 516, typicalReachMm: 374 },
      { label: 'S / 52', roadSize: '52 cm', mtbSize: 'M (17.5")', minHeightCm: 163, maxHeightCm: 168, minInseamCm: 76, maxInseamCm: 79, typicalStackMm: 531, typicalReachMm: 381 },
      { label: 'M / 54', roadSize: '54 cm', mtbSize: 'M (17.5")', minHeightCm: 168, maxHeightCm: 174, minInseamCm: 79, maxInseamCm: 82, typicalStackMm: 547, typicalReachMm: 386 },
      { label: 'M/L / 56', roadSize: '56 cm', mtbSize: 'M/L (18.5")', minHeightCm: 174, maxHeightCm: 180, minInseamCm: 82, maxInseamCm: 85, typicalStackMm: 563, typicalReachMm: 391 },
      { label: 'L / 58', roadSize: '58 cm', mtbSize: 'L (19.5")', minHeightCm: 180, maxHeightCm: 185, minInseamCm: 85, maxInseamCm: 88, typicalStackMm: 583, typicalReachMm: 396 },
      { label: 'XL / 60', roadSize: '60 cm', mtbSize: 'XL (21.5")', minHeightCm: 185, maxHeightCm: 191, minInseamCm: 88, maxInseamCm: 91, typicalStackMm: 601, typicalReachMm: 401 },
      { label: 'XXL / 62', roadSize: '62 cm', mtbSize: 'XXL (23")', minHeightCm: 191, maxHeightCm: 205, minInseamCm: 91, maxInseamCm: 98, typicalStackMm: 620, typicalReachMm: 407 },
    ],
  },
  specialized: {
    id: 'specialized',
    name: 'Specialized',
    slug: 'specialized-size-chart',
    fitBias: 'Retul-derived road sizing (49–61 cm) and reach-based S-Sizing (S1–S6) on mountain bikes.',
    officialUrl: 'https://www.specialized.com/us/en/bike-sizing/app',
    rows: [
      { label: '49 / S1', roadSize: '49 cm', mtbSize: 'S1 (XS)', minHeightCm: 152, maxHeightCm: 163, minInseamCm: 70, maxInseamCm: 75, typicalStackMm: 514, typicalReachMm: 375 },
      { label: '52 / S2', roadSize: '52 cm', mtbSize: 'S2 (S)', minHeightCm: 163, maxHeightCm: 170, minInseamCm: 75, maxInseamCm: 79, typicalStackMm: 526, typicalReachMm: 380 },
      { label: '54 / S3', roadSize: '54 cm', mtbSize: 'S3 (M)', minHeightCm: 170, maxHeightCm: 175, minInseamCm: 79, maxInseamCm: 82, typicalStackMm: 544, typicalReachMm: 387 },
      { label: '56 / S4', roadSize: '56 cm', mtbSize: 'S4 (L)', minHeightCm: 175, maxHeightCm: 180, minInseamCm: 82, maxInseamCm: 85, typicalStackMm: 565, typicalReachMm: 395 },
      { label: '58 / S5', roadSize: '58 cm', mtbSize: 'S5 (XL)', minHeightCm: 180, maxHeightCm: 188, minInseamCm: 85, maxInseamCm: 89, typicalStackMm: 591, typicalReachMm: 402 },
      { label: '61 / S6', roadSize: '61 cm', mtbSize: 'S6 (XXL)', minHeightCm: 188, maxHeightCm: 204, minInseamCm: 89, maxInseamCm: 97, typicalStackMm: 612, typicalReachMm: 410 },
    ],
  },
  giant: {
    id: 'giant',
    name: 'Giant',
    slug: 'giant-size-chart',
    fitBias: 'Compact Road sloping top-tube geometry using XS–XL labels with an M/L bridge size (55–57 cm equivalent).',
    officialUrl: 'https://www.giant-bicycles.com/global/campaigns/compact-road-design',
    rows: [
      { label: 'XS', roadSize: 'XS (51.5 cm ETT)', mtbSize: 'XS (14.5")', minHeightCm: 155, maxHeightCm: 165, minInseamCm: 71, maxInseamCm: 76, typicalStackMm: 517, typicalReachMm: 372 },
      { label: 'S', roadSize: 'S (53.5 cm ETT)', mtbSize: 'S (16")', minHeightCm: 165, maxHeightCm: 175, minInseamCm: 76, maxInseamCm: 81, typicalStackMm: 528, typicalReachMm: 383 },
      { label: 'M', roadSize: 'M (55 cm ETT)', mtbSize: 'M (17.5")', minHeightCm: 171, maxHeightCm: 181, minInseamCm: 80, maxInseamCm: 84, typicalStackMm: 545, typicalReachMm: 388 },
      { label: 'M/L', roadSize: 'M/L (56.5 cm ETT)', mtbSize: 'M/L (18.5")', minHeightCm: 177, maxHeightCm: 187, minInseamCm: 83, maxInseamCm: 87, typicalStackMm: 562, typicalReachMm: 393 },
      { label: 'L', roadSize: 'L (58 cm ETT)', mtbSize: 'L (19.5")', minHeightCm: 183, maxHeightCm: 193, minInseamCm: 86, maxInseamCm: 91, typicalStackMm: 581, typicalReachMm: 402 },
      { label: 'XL', roadSize: 'XL (60 cm ETT)', mtbSize: 'XL (21")', minHeightCm: 189, maxHeightCm: 204, minInseamCm: 90, maxInseamCm: 98, typicalStackMm: 596, typicalReachMm: 412 },
    ],
  },
  canyon: {
    id: 'canyon',
    name: 'Canyon',
    slug: 'canyon-size-chart',
    fitBias: 'German PPS sizing runs ~1 letter size larger than US brands (a Canyon M equals a typical 56 cm road frame).',
    officialUrl: 'https://www.canyon.com/en-us/buying-advice/pps/',
    rows: [
      { label: '2XS', roadSize: '2XS (50 cm eq.)', mtbSize: 'XS', minHeightCm: 158, maxHeightCm: 166, minInseamCm: 72, maxInseamCm: 77, typicalStackMm: 518, typicalReachMm: 373 },
      { label: 'XS', roadSize: 'XS (52 cm eq.)', mtbSize: 'S', minHeightCm: 166, maxHeightCm: 172, minInseamCm: 77, maxInseamCm: 81, typicalStackMm: 533, typicalReachMm: 381 },
      { label: 'S', roadSize: 'S (54 cm eq.)', mtbSize: 'M', minHeightCm: 172, maxHeightCm: 178, minInseamCm: 80, maxInseamCm: 84, typicalStackMm: 552, typicalReachMm: 389 },
      { label: 'M', roadSize: 'M (56 cm eq.)', mtbSize: 'M/L', minHeightCm: 178, maxHeightCm: 184, minInseamCm: 83, maxInseamCm: 88, typicalStackMm: 568, typicalReachMm: 393 },
      { label: 'L', roadSize: 'L (58 cm eq.)', mtbSize: 'L', minHeightCm: 184, maxHeightCm: 190, minInseamCm: 87, maxInseamCm: 91, typicalStackMm: 588, typicalReachMm: 401 },
      { label: 'XL', roadSize: 'XL (60 cm eq.)', mtbSize: 'XL', minHeightCm: 190, maxHeightCm: 196, minInseamCm: 90, maxInseamCm: 95, typicalStackMm: 608, typicalReachMm: 410 },
      { label: '2XL', roadSize: '2XL (62 cm eq.)', mtbSize: 'XXL', minHeightCm: 196, maxHeightCm: 206, minInseamCm: 94, maxInseamCm: 100, typicalStackMm: 626, typicalReachMm: 418 },
    ],
  },
  cannondale: {
    id: 'cannondale',
    name: 'Cannondale',
    slug: 'cannondale-size-chart',
    fitBias: 'Proportional Response geometry across 48–61 cm road frames and XS–XL MTB frames with balanced race stack.',
    officialUrl: 'https://www.cannondale.com/en-us/bike-size-guide',
    rows: [
      { label: '48 / XS', roadSize: '48 cm', mtbSize: 'XS (14.5")', minHeightCm: 154, maxHeightCm: 165, minInseamCm: 71, maxInseamCm: 76, typicalStackMm: 515, typicalReachMm: 373 },
      { label: '51 / S', roadSize: '51 cm', mtbSize: 'S (16")', minHeightCm: 165, maxHeightCm: 173, minInseamCm: 76, maxInseamCm: 80, typicalStackMm: 530, typicalReachMm: 380 },
      { label: '54 / M', roadSize: '54 cm', mtbSize: 'M (17.5")', minHeightCm: 170, maxHeightCm: 178, minInseamCm: 79, maxInseamCm: 83, typicalStackMm: 550, typicalReachMm: 386 },
      { label: '56 / L', roadSize: '56 cm', mtbSize: 'L (19")', minHeightCm: 177, maxHeightCm: 185, minInseamCm: 82, maxInseamCm: 86, typicalStackMm: 570, typicalReachMm: 392 },
      { label: '58 / XL', roadSize: '58 cm', mtbSize: 'XL (20.5")', minHeightCm: 182, maxHeightCm: 190, minInseamCm: 85, maxInseamCm: 90, typicalStackMm: 590, typicalReachMm: 398 },
      { label: '61 / XXL', roadSize: '61 cm', mtbSize: 'XL (21.5")', minHeightCm: 188, maxHeightCm: 204, minInseamCm: 89, maxInseamCm: 97, typicalStackMm: 615, typicalReachMm: 405 },
    ],
  },
};

export interface BikeFitResult {
  discipline: DisciplineId;
  posture: PostureId;
  brand: BrandId;
  heightCm: number;
  inseamCm: number;
  frameSizeCm: number;
  frameSizeIn: number;
  letterSize: string;
  lemondSaddleCm: number;
  hamleySaddleCm: number;
  targetStackMm: number;
  targetReachMm: number;
  stackToReachRatio: number;
  standoverHeightCm: number;
  standoverClearanceCm: number;
  standoverStatus: 'Optimal' | 'Tight' | 'Generous';
  barDropMm: number;
  crankLengthMm: number;
  stemRangeMm: string;
  brandMatch: string;
  brandRow: BrandSizeRow;
  betweenSizesNote: string;
}

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function getLetterSize(heightCm: number, inseamCm: number): string {
  const composite = heightCm * 0.55 + (inseamCm / 0.455) * 0.45;
  if (composite < 161) return 'XS';
  if (composite < 169) return 'S';
  if (composite < 176) return 'M';
  if (composite < 182) return 'M/L';
  if (composite < 189) return 'L';
  if (composite < 196) return 'XL';
  return 'XXL';
}

export function getCrankLengthMm(inseamCm: number): number {
  if (inseamCm < 74) return 165;
  if (inseamCm < 81) return 170;
  if (inseamCm < 87) return 172.5;
  return 175;
}

export function matchBrandRow(brand: BrandId, heightCm: number, inseamCm: number): BrandSizeRow {
  const chart = BRAND_CHARTS[brand] || BRAND_CHARTS.trek;
  let best = chart.rows[0];
  let bestScore = Infinity;
  for (const row of chart.rows) {
    const midH = (row.minHeightCm + row.maxHeightCm) / 2;
    const midI = (row.minInseamCm + row.maxInseamCm) / 2;
    const score = Math.abs(heightCm - midH) * 0.6 + Math.abs(inseamCm - midI) * 1.1;
    if (score < bestScore) {
      bestScore = score;
      best = row;
    }
  }
  return best;
}

export function calculateBikeFit(params: {
  discipline: DisciplineId;
  heightCm: number;
  inseamCm: number;
  posture: PostureId;
  brand: BrandId;
}): BikeFitResult {
  const discipline = DISCIPLINES[params.discipline] ? params.discipline : 'road';
  const posture = POSTURES[params.posture] ? params.posture : 'balanced';
  const brand = BRAND_CHARTS[params.brand] ? params.brand : 'trek';
  const heightCm = clamp(Number(params.heightCm) || 178, 145, 208);
  const inseamCm = clamp(Number(params.inseamCm) || 82, 65, 102);

  const dSpec = DISCIPLINES[discipline];
  const pSpec = POSTURES[posture];

  // Classic seat tube cm (blended 82% inseam + 18% height normalization for extreme torso ratios)
  const rawFrameCm = inseamCm * dSpec.inseamFactor * 0.82 + heightCm * 0.455 * dSpec.inseamFactor * 0.18;
  const frameSizeCm = Math.round(rawFrameCm * 2) / 2;
  const frameSizeIn = Math.round((frameSizeCm / 2.54) * 10) / 10;
  const letterSize = getLetterSize(heightCm, inseamCm);

  // LeMond 0.883x (BB center to saddle top)
  const lemondSaddleCm = Math.round(inseamCm * 0.883 * 10) / 10;
  const crankLengthMm = getCrankLengthMm(inseamCm);
  // Hamley 1.09x (pedal axle to saddle top minus crank length)
  const hamleySaddleCm = Math.round((inseamCm * 1.09 - crankLengthMm / 10) * 10) / 10;

  // Target Stack & Reach (mm)
  const stackToReachRatio = Math.round((dSpec.baseStackToReach + pSpec.srDelta) * 100) / 100;
  const baseStack = inseamCm * 6.85 + (discipline === 'mtb' ? 38 : discipline === 'hybrid' ? 28 : discipline === 'tt' ? -42 : 0);
  const targetStackMm = Math.round(baseStack + (posture === 'upright' ? 18 : posture === 'aggressive' ? -18 : 0));
  const torsoFactor = (heightCm - inseamCm) / 96; // normalized ~1.0
  const targetReachMm = Math.round((targetStackMm / stackToReachRatio) * clamp(torsoFactor, 0.93, 1.07));

  const barDropMm = Math.round(dSpec.baseBarDropMm + pSpec.barDropDeltaMm);

  // Standover height & clearance
  const standoverHeightCm = Math.round((inseamCm - (dSpec.standoverMinCm + dSpec.standoverMaxCm) / 2 + (posture === 'upright' ? -0.6 : 0.4)) * 10) / 10;
  const standoverClearanceCm = Math.round((inseamCm - standoverHeightCm) * 10) / 10;
  const standoverStatus: 'Optimal' | 'Tight' | 'Generous' =
    standoverClearanceCm < dSpec.standoverMinCm
      ? 'Tight'
      : standoverClearanceCm > dSpec.standoverMaxCm + 2
      ? 'Generous'
      : 'Optimal';

  const brandRow = matchBrandRow(brand, heightCm, inseamCm);
  const brandMatch = discipline === 'mtb' ? brandRow.mtbSize : brandRow.roadSize;

  const inseamRatio = inseamCm / heightCm;
  const betweenSizesNote =
    inseamRatio >= 0.475
      ? 'Long-legged ratio (>47.5%): prioritize Stack height and consider a 10 mm shorter stem rather than sizing down too aggressively.'
      : inseamRatio <= 0.435
      ? 'Long-torso ratio (<43.5%): verify Standover clearance first; sizing down with a +10 mm stem avoids top-tube clearance issues.'
      : 'Balanced limb ratio (44%–47%): standard brand chart sizing fits cleanly; size down for sharper crit handling or up for endurance stability.';

  return {
    discipline,
    posture,
    brand,
    heightCm,
    inseamCm,
    frameSizeCm,
    frameSizeIn,
    letterSize,
    lemondSaddleCm,
    hamleySaddleCm,
    targetStackMm,
    targetReachMm,
    stackToReachRatio,
    standoverHeightCm,
    standoverClearanceCm,
    standoverStatus,
    barDropMm,
    crankLengthMm,
    stemRangeMm: pSpec.stemRangeMm,
    brandMatch,
    brandRow,
    betweenSizesNote,
  };
}

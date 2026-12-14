import type {
  CalculateResultsOptions,
  Candidate,
  CandidatePosition,
  CandidateResult,
  NullableScore,
  PositionType,
  Question,
  QuestionImportance,
  QuestionWeights,
  RedlineNuanced,
  RedlineStrictMode,
  RedlineUndocumented,
  RedlineViolation,
  ScoreValue,
  Theme,
  ThemeProximity,
  TieBandGroup,
  UserAnswers,
  WeightingMode,
} from '../types/election';

export type { TieBandGroup } from '../types/election';

export const MIN_DYNAMIC_COVERAGE = 0.5;
export const MIN_COMMON_MEASURES = 5;
export const MIN_EXTENDED_COVERAGE = 0.3;
export const MIN_EXTENDED_COMMON_MEASURES = 25;
export const LOW_COVERAGE_THRESHOLD = 0.75;
export const PRIOR_UNDOCUMENTED = 0.25;
export const MISSING_WEIGHT_PENALTY_FACTOR = 1.0;
export const NON_STANDARD_ZERO_AGREEMENT = 0.75;
export const TIE_BAND_POINTS = 5;

/**
 * Symmetric 5x5 agreement matrix between user score u and candidate score s.
 * - u === s (including 0 vs 0 for standard positions): 1.00
 * - Same camp, 1 step apart (+2 vs +1, -2 vs -1): 0.80
 * - Moderate vs intermediate (±1 vs 0, 0 vs ±1): 0.55
 * - Radical vs intermediate (±2 vs 0, 0 vs ±2): 0.30
 * - Mild cleavage crossing (+1 vs -1): 0.20
 * - Strong cleavage crossing (±2 vs ∓1): 0.10
 * - Frontal opposition (+2 vs -2): 0.00
 */
export const AGREEMENT_MATRIX: Record<ScoreValue, Record<ScoreValue, number>> = {
  [-2]: { [-2]: 1.0, [-1]: 0.8, [0]: 0.3, [1]: 0.1, [2]: 0.0 },
  [-1]: { [-2]: 0.8, [-1]: 1.0, [0]: 0.55, [1]: 0.2, [2]: 0.1 },
  [0]: { [-2]: 0.3, [-1]: 0.55, [0]: 1.0, [1]: 0.55, [2]: 0.3 },
  [1]: { [-2]: 0.1, [-1]: 0.2, [0]: 0.55, [1]: 1.0, [2]: 0.8 },
  [2]: { [-2]: 0.0, [-1]: 0.1, [0]: 0.3, [1]: 0.8, [2]: 1.0 },
};

export type AgreementKind =
  | 'accord-fort'
  | 'accord'
  | 'nuance'
  | 'desaccord'
  | 'desaccord-fort'
  | 'non-documente'
  | 'passe';

export function isValidScore(value: unknown): value is ScoreValue {
  return value === -2 || value === -1 || value === 0 || value === 1 || value === 2;
}

export function isDirectionalScore(value: unknown): value is Exclude<ScoreValue, 0> {
  return value === -2 || value === -1 || value === 1 || value === 2;
}

export function clampPercentage(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, value));
}

export function getImportanceWeight(importance: QuestionImportance | undefined): number {
  if (importance === 'priority' || importance === 'redline') {
    return 2;
  }
  return 1;
}

export const getQuestionWeight = getImportanceWeight;

export function buildPositionMap(
  positions: CandidatePosition[],
): Map<string, CandidatePosition> {
  const map = new Map<string, CandidatePosition>();
  for (const pos of positions) {
    map.set(`${pos.candidateId}::${pos.questionId}`, pos);
  }
  return map;
}

export function isHistoricalPre2025(position: CandidatePosition | undefined): boolean {
  if (!position) return false;
  if (position.sourceTier === 'historical_2022_2024') return true;
  if (typeof position.sourceDate === 'string') {
    const trimmed = position.sourceDate.trim();
    if (trimmed !== '' && trimmed < '2025-01') {
      return true;
    }
  }
  return false;
}

function isNonStandardZero(
  userScore: ScoreValue,
  candidateScore: ScoreValue,
  positionType: PositionType,
): boolean {
  return userScore === 0 && candidateScore === 0 && positionType !== 'standard';
}

/**
 * Computes agreement in [0, 1] using the explicit 5x5 matrix.
 * - Skipped / no opinion (u === null) is excluded (returns null).
 * - Intermediate / nuanced (u === 0) IS included in the calculation.
 * - Undocumented candidate position (s === null) is excluded (returns null).
 * - Non-standard 0 ('conditional_or_local' or 'radical_supersede') caps 0 vs 0 at 0.75.
 */
export function computePairAgreement(
  userScore: NullableScore,
  candidateScore: NullableScore,
  positionType: PositionType = 'standard',
): number | null {
  if (!isValidScore(userScore) || !isValidScore(candidateScore)) {
    return null;
  }
  if (isNonStandardZero(userScore, candidateScore, positionType)) {
    return NON_STANDARD_ZERO_AGREEMENT;
  }
  return AGREEMENT_MATRIX[userScore][candidateScore];
}

/**
 * Normalized linear Manhattan agreement in [0, 1].
 * Caps 0 vs 0 at 0.75 for non-standard positions.
 */
export function computeManhattanAgreement(
  userScore: NullableScore,
  candidateScore: NullableScore,
  positionType: PositionType = 'standard',
): number | null {
  if (!isValidScore(userScore) || !isValidScore(candidateScore)) {
    return null;
  }
  if (isNonStandardZero(userScore, candidateScore, positionType)) {
    return NON_STANDARD_ZERO_AGREEMENT;
  }
  return 1 - Math.abs(userScore - candidateScore) / 4;
}

/**
 * Strict directional agreement in [0, 1].
 * - 0 vs 0: 0.75 for non-standard positions, 1.00 for standard.
 * - 0 vs non-zero: 0.00.
 * - Same sign (u * s > 0): 1.00.
 * - Opposite sign (u * s < 0): 0.00.
 */
export function computeDirectionalAgreement(
  userScore: NullableScore,
  candidateScore: NullableScore,
  positionType: PositionType = 'standard',
): number | null {
  if (!isValidScore(userScore) || !isValidScore(candidateScore)) {
    return null;
  }
  if (userScore === 0 && candidateScore === 0) {
    return positionType !== 'standard' ? NON_STANDARD_ZERO_AGREEMENT : 1.0;
  }
  if (userScore === 0 || candidateScore === 0) {
    return 0.0;
  }
  return userScore * candidateScore > 0 ? 1.0 : 0.0;
}

export function isRedlineViolation(
  userScore: NullableScore,
  candidateScore: NullableScore,
): boolean {
  if (!isValidScore(userScore) || !isValidScore(candidateScore)) {
    return false;
  }
  return userScore * candidateScore < 0;
}

interface SubsetCalculation {
  rawProximity: number | null;
  adjustedProximity: number | null;
  proximityBand: [number, number] | null;
  manhattanRaw: number | null;
  directionalRaw: number | null;
  manhattanAdjusted: number | null;
  directionalAdjusted: number | null;
  comparedCount: number;
  answeredInSubset: number;
  documentedInSubset: number;
  answeredWeight: number;
  comparedWeight: number;
  weightedCoverageRate: number;
}

function computeBayesianAdjusted(
  agreementSum: number,
  comparedWeight: number,
  missingWeight: number,
): number {
  const effectiveMissingWeight = MISSING_WEIGHT_PENALTY_FACTOR * Math.max(0, missingWeight);
  const totalWeight = comparedWeight + effectiveMissingWeight;
  if (totalWeight <= 0) {
    return clampPercentage(100 * PRIOR_UNDOCUMENTED);
  }
  if (comparedWeight <= 0) {
    return clampPercentage(100 * PRIOR_UNDOCUMENTED);
  }
  const rawPct = clampPercentage(100 * (agreementSum / comparedWeight));
  const pEff = Math.min(rawPct / 100, PRIOR_UNDOCUMENTED);
  return clampPercentage(
    100 * ((agreementSum + pEff * effectiveMissingWeight) / totalWeight),
  );
}

function getEffectiveCandidateScore(
  position: CandidatePosition | undefined,
  excludeHistoricalPre2025: boolean,
): NullableScore {
  const raw = position?.score ?? null;
  if (!isValidScore(raw)) {
    return null;
  }
  if (excludeHistoricalPre2025 && isHistoricalPre2025(position)) {
    return null;
  }
  return raw;
}

function computeSubsetAgreement(
  questions: Question[],
  candidateId: string,
  positionMap: Map<string, CandidatePosition>,
  userAnswers: UserAnswers,
  questionWeights: QuestionWeights,
  excludeHistoricalPre2025: boolean,
): SubsetCalculation {
  let sumMatrix = 0;
  let sumManhattan = 0;
  let sumDirectional = 0;
  let comparedWeight = 0;
  let answeredWeight = 0;
  let comparedCount = 0;
  let answeredInSubset = 0;
  let documentedInSubset = 0;

  for (const question of questions) {
    const position = positionMap.get(`${candidateId}::${question.id}`);
    const candidateScore = getEffectiveCandidateScore(position, excludeHistoricalPre2025);
    if (isValidScore(candidateScore)) {
      documentedInSubset += 1;
    }

    const userScore = userAnswers[question.id] ?? null;
    if (!isValidScore(userScore)) {
      continue;
    }

    const weight = getImportanceWeight(questionWeights[question.id]);
    answeredInSubset += 1;
    answeredWeight += weight;

    if (!isValidScore(candidateScore)) {
      continue;
    }

    const positionType: PositionType = position?.positionType ?? 'standard';
    const pairMatrix = computePairAgreement(userScore, candidateScore, positionType);
    const pairManhattan = computeManhattanAgreement(userScore, candidateScore, positionType);
    const pairDirectional = computeDirectionalAgreement(userScore, candidateScore, positionType);

    if (pairMatrix === null || pairManhattan === null || pairDirectional === null) {
      continue;
    }

    sumMatrix += weight * pairMatrix;
    sumManhattan += weight * pairManhattan;
    sumDirectional += weight * pairDirectional;
    comparedWeight += weight;
    comparedCount += 1;
  }

  const weightedCoverageRate = answeredWeight > 0 ? comparedWeight / answeredWeight : 0;

  if (answeredInSubset === 0 || answeredWeight === 0) {
    return {
      rawProximity: null,
      adjustedProximity: null,
      proximityBand: null,
      manhattanRaw: null,
      directionalRaw: null,
      manhattanAdjusted: null,
      directionalAdjusted: null,
      comparedCount: 0,
      answeredInSubset: 0,
      documentedInSubset,
      answeredWeight: 0,
      comparedWeight: 0,
      weightedCoverageRate: 0,
    };
  }

  if (comparedCount === 0 || comparedWeight === 0) {
    const priorPct = clampPercentage(100 * PRIOR_UNDOCUMENTED);
    return {
      rawProximity: null,
      adjustedProximity: priorPct,
      proximityBand: [0, 100],
      manhattanRaw: null,
      directionalRaw: null,
      manhattanAdjusted: priorPct,
      directionalAdjusted: priorPct,
      comparedCount: 0,
      answeredInSubset,
      documentedInSubset,
      answeredWeight,
      comparedWeight: 0,
      weightedCoverageRate: 0,
    };
  }

  const missingWeight = Math.max(0, answeredWeight - comparedWeight);
  const rawProximity = clampPercentage(100 * (sumMatrix / comparedWeight));
  const adjustedProximity = computeBayesianAdjusted(sumMatrix, comparedWeight, missingWeight);
  const minPossible = clampPercentage(100 * (sumMatrix / answeredWeight));
  const maxPossible = clampPercentage(
    100 * ((sumMatrix + 1.0 * missingWeight) / answeredWeight),
  );
  const manhattanRaw = clampPercentage(100 * (sumManhattan / comparedWeight));
  const directionalRaw = clampPercentage(100 * (sumDirectional / comparedWeight));
  const manhattanAdjusted = computeBayesianAdjusted(
    sumManhattan,
    comparedWeight,
    missingWeight,
  );
  const directionalAdjusted = computeBayesianAdjusted(
    sumDirectional,
    comparedWeight,
    missingWeight,
  );

  return {
    rawProximity,
    adjustedProximity,
    proximityBand: [minPossible, maxPossible],
    manhattanRaw,
    directionalRaw,
    manhattanAdjusted,
    directionalAdjusted,
    comparedCount,
    answeredInSubset,
    documentedInSubset,
    answeredWeight,
    comparedWeight,
    weightedCoverageRate,
  };
}

export function getRedlineStratum(
  result: CandidateResult,
  mode: RedlineStrictMode,
): 0 | 1 | 2 | 3 {
  if (mode === 'off') {
    return 0;
  }
  if (result.redlineViolations.length > 0) {
    return 3;
  }
  if (result.redlineUndocumented.length > 0) {
    return 2;
  }
  if (result.redlineNuanced.length > 0) {
    return 1;
  }
  return 0;
}

function normalizeRedlineMode(
  modeOrLegacy: RedlineStrictMode | boolean,
): RedlineStrictMode {
  if (typeof modeOrLegacy === 'boolean') {
    return modeOrLegacy ? 'strict' : 'off';
  }
  return modeOrLegacy;
}

function compareCandidateResultsByScore(
  a: CandidateResult,
  b: CandidateResult,
  mode: RedlineStrictMode,
  getScore: (result: CandidateResult) => number | null,
): number {
  if (a.insufficientData !== b.insufficientData) {
    return a.insufficientData ? 1 : -1;
  }

  if (!a.insufficientData) {
    const stratumA = getRedlineStratum(a, mode);
    const stratumB = getRedlineStratum(b, mode);
    if (stratumA !== stratumB) {
      return stratumA - stratumB;
    }
  }

  const scoreA = getScore(a);
  const scoreB = getScore(b);
  if (scoreA === null && scoreB !== null) return 1;
  if (scoreA !== null && scoreB === null) return -1;
  if (scoreA !== null && scoreB !== null && Math.abs(scoreB - scoreA) > 1e-9) {
    return scoreB - scoreA;
  }

  if (
    !a.insufficientData &&
    Math.abs(b.weightedDynamicCoverageRate - a.weightedDynamicCoverageRate) > 1e-9
  ) {
    return b.weightedDynamicCoverageRate - a.weightedDynamicCoverageRate;
  }

  if (b.comparedCount !== a.comparedCount) {
    return b.comparedCount - a.comparedCount;
  }

  return a.candidate.name.localeCompare(b.candidate.name, 'fr');
}

export function computeDynamicTieBandDelta(
  comparedCount: number,
  bandWidth: number,
): number {
  return Math.max(
    4,
    Math.min(
      12,
      Math.round(25 / Math.sqrt(Math.max(5, comparedCount)) + 0.15 * bandWidth),
    ),
  );
}

export function assignDisplayTieBands(
  sortedRankedResults: CandidateResult[],
  mode: RedlineStrictMode = 'strict',
  fixedTieBandPoints?: number,
): TieBandGroup[] {
  const ranked = sortedRankedResults.filter((r) => !r.insufficientData);
  const groups: TieBandGroup[] = [];
  let currentGroup: TieBandGroup | null = null;
  let bandLeader: CandidateResult | null = null;

  for (const candidate of ranked) {
    const stratum = getRedlineStratum(candidate, mode);
    const score = candidate.adjustedProximity;
    const leaderScore = bandLeader?.adjustedProximity ?? null;

    let startsNewBand =
      !currentGroup ||
      !bandLeader ||
      currentGroup.stratum !== stratum ||
      leaderScore === null ||
      score === null;

    if (!startsNewBand && bandLeader && leaderScore !== null && score !== null) {
      let delta: number;
      if (fixedTieBandPoints !== undefined) {
        delta = fixedTieBandPoints;
      } else {
        const nComp = Math.min(bandLeader.comparedCount, candidate.comparedCount);
        const leaderWidth = bandLeader.proximityBand
          ? bandLeader.proximityBand[1] - bandLeader.proximityBand[0]
          : 0;
        const candidateWidth = candidate.proximityBand
          ? candidate.proximityBand[1] - candidate.proximityBand[0]
          : 0;
        const bandWidth = Math.max(leaderWidth, candidateWidth);
        delta = computeDynamicTieBandDelta(nComp, bandWidth);
      }
      startsNewBand = leaderScore - score > delta + 1e-9;
    }

    if (startsNewBand) {
      bandLeader = candidate;
      currentGroup = {
        bandIndex: groups.length + 1,
        stratum,
        leaderScore: score ?? 0,
        items: [candidate],
      };
      groups.push(currentGroup);
    } else {
      currentGroup!.items.push(candidate);
    }
  }

  return groups;
}

export function countWithinTieBand(
  sortedRankedResults: CandidateResult[],
  mode: RedlineStrictMode = 'strict',
  fixedTieBandPoints?: number,
): number {
  const groups = assignDisplayTieBands(sortedRankedResults, mode, fixedTieBandPoints);
  return groups[0]?.items.length ?? 0;
}

function computeRankSensitivityWarning(
  sortedResults: CandidateResult[],
  mode: RedlineStrictMode,
): boolean {
  const ranked = sortedResults.filter((r) => !r.insufficientData);
  if (ranked.length <= 1) {
    return false;
  }

  const topSize = Math.min(
    ranked.length,
    Math.max(3, countWithinTieBand(ranked, mode)),
  );
  const primaryIds = ranked.map((r) => r.candidate.id);
  const primaryTop = primaryIds.slice(0, topSize);

  const divergesFrom = (
    hasMetric: boolean,
    getMetricScore: (r: CandidateResult) => number | null,
  ): boolean => {
    if (!hasMetric) return false;
    const altSorted = [...ranked].sort((a, b) =>
      compareCandidateResultsByScore(a, b, mode, getMetricScore),
    );
    const altIds = altSorted.map((r) => r.candidate.id);
    if (altIds[0] !== primaryIds[0]) {
      return true;
    }
    const altTop = altIds.slice(0, topSize);
    for (let i = 0; i < topSize; i += 1) {
      if (altTop[i] !== primaryTop[i]) {
        return true;
      }
    }
    return false;
  };

  const hasManhattan = ranked.some((r) => r.manhattanProximity !== null);
  const hasDirectional = ranked.some((r) => r.directionalProximity !== null);

  return (
    divergesFrom(hasManhattan, (r) => r.manhattanProximity) ||
    divergesFrom(hasDirectional, (r) => r.directionalProximity)
  );
}

export function sortCandidateResults(
  results: CandidateResult[],
  redlineStrictModeOrLegacy: RedlineStrictMode | boolean = 'strict',
): CandidateResult[] {
  const mode = normalizeRedlineMode(redlineStrictModeOrLegacy);
  const sorted = [...results].sort((a, b) =>
    compareCandidateResultsByScore(a, b, mode, (r) => r.adjustedProximity),
  );
  const warning = computeRankSensitivityWarning(sorted, mode);
  return sorted.map((r) => ({
    ...r,
    rankSensitivityWarning: warning,
  }));
}

export function calculateResults(
  candidates: Candidate[],
  themes: Theme[],
  questions: Question[],
  positions: CandidatePosition[],
  userAnswers: UserAnswers,
  questionWeights: QuestionWeights = {},
  options: CalculateResultsOptions = {},
): CandidateResult[] {
  const redlineStrictMode: RedlineStrictMode =
    options.redlineStrictMode ??
    (options.relegateRedlines === false ? 'off' : 'strict');
  const weightingMode: WeightingMode = options.weightingMode ?? 'theme-equal';
  const excludeHistoricalPre2025 = options.excludeHistoricalPre2025 ?? false;

  const positionMap = buildPositionMap(positions);

  const questionsByTheme = new Map<string, Question[]>();
  for (const theme of themes) {
    questionsByTheme.set(theme.id, []);
  }
  for (const question of questions) {
    const bucket = questionsByTheme.get(question.themeId);
    if (bucket) {
      bucket.push(question);
    }
  }

  const results: CandidateResult[] = candidates.map((candidate) => {
    const overall = computeSubsetAgreement(
      questions,
      candidate.id,
      positionMap,
      userAnswers,
      questionWeights,
      excludeHistoricalPre2025,
    );

    const themeCalcs = themes.map((theme) => {
      const themeQuestions = questionsByTheme.get(theme.id) ?? [];
      const calc = computeSubsetAgreement(
        themeQuestions,
        candidate.id,
        positionMap,
        userAnswers,
        questionWeights,
        excludeHistoricalPre2025,
      );
      const themeItem: ThemeProximity = {
        themeId: theme.id,
        proximity: calc.adjustedProximity,
        rawProximity: calc.rawProximity,
        adjustedProximity: calc.adjustedProximity,
        proximityBand: calc.proximityBand,
        comparedCount: calc.comparedCount,
        answeredInTheme: calc.answeredInSubset,
        totalInTheme: themeQuestions.length,
        documentedInTheme: calc.documentedInSubset,
        answeredWeightInTheme: calc.answeredWeight,
        comparedWeightInTheme: calc.comparedWeight,
        weightedCoverageRate: calc.weightedCoverageRate,
      };
      return { themeItem, calc };
    });

    const byTheme: ThemeProximity[] = themeCalcs.map((entry) => entry.themeItem);

    let rawProximity: number | null = null;
    let adjustedProximity: number | null = null;
    let proximityBand: [number, number] | null = null;
    let manhattanProximity: number | null = null;
    let directionalProximity: number | null = null;
    let weightedDynamicCoverageRate = 0;

    if (weightingMode === 'theme-equal') {
      const activeThemeCalcs = themeCalcs.filter(
        ({ themeItem }) => themeItem.answeredInTheme > 0,
      );
      if (overall.comparedCount > 0 && activeThemeCalcs.length > 0) {
        let rawWeightSum = 0;
        let rawSum = 0;
        let manhattanRawWeightSum = 0;
        let manhattanRawSum = 0;
        let directionalRawWeightSum = 0;
        let directionalRawSum = 0;

        for (const { themeItem, calc } of activeThemeCalcs) {
          const uT = Math.min(1, themeItem.answeredInTheme / 3);
          if (calc.comparedWeight > 0 && calc.rawProximity !== null) {
            rawWeightSum += uT;
            rawSum += uT * calc.rawProximity;
          }
          if (calc.comparedWeight > 0 && calc.manhattanRaw !== null) {
            manhattanRawWeightSum += uT;
            manhattanRawSum += uT * calc.manhattanRaw;
          }
          if (calc.comparedWeight > 0 && calc.directionalRaw !== null) {
            directionalRawWeightSum += uT;
            directionalRawSum += uT * calc.directionalRaw;
          }
        }

        rawProximity = rawWeightSum > 0 ? clampPercentage(rawSum / rawWeightSum) : null;
        const manhattanRawGlobal =
          manhattanRawWeightSum > 0
            ? clampPercentage(manhattanRawSum / manhattanRawWeightSum)
            : null;
        const directionalRawGlobal =
          directionalRawWeightSum > 0
            ? clampPercentage(directionalRawSum / directionalRawWeightSum)
            : null;

        const silentThemePct =
          rawProximity !== null
            ? clampPercentage(100 * Math.min(rawProximity / 100, PRIOR_UNDOCUMENTED))
            : clampPercentage(100 * PRIOR_UNDOCUMENTED);
        const silentManhattanPct =
          manhattanRawGlobal !== null
            ? clampPercentage(100 * Math.min(manhattanRawGlobal / 100, PRIOR_UNDOCUMENTED))
            : clampPercentage(100 * PRIOR_UNDOCUMENTED);
        const silentDirectionalPct =
          directionalRawGlobal !== null
            ? clampPercentage(100 * Math.min(directionalRawGlobal / 100, PRIOR_UNDOCUMENTED))
            : clampPercentage(100 * PRIOR_UNDOCUMENTED);

        let weightSum = 0;
        let adjSum = 0;
        let minBandSum = 0;
        let maxBandSum = 0;
        let covSum = 0;
        let manhattanSum = 0;
        let directionalSum = 0;

        for (const { themeItem, calc } of activeThemeCalcs) {
          const uT = Math.min(1, themeItem.answeredInTheme / 3);
          const isSilentTheme = calc.comparedWeight === 0;
          const themeAdj = isSilentTheme
            ? silentThemePct
            : (calc.adjustedProximity ?? silentThemePct);
          const themeManhattan = isSilentTheme
            ? silentManhattanPct
            : (calc.manhattanAdjusted ?? silentManhattanPct);
          const themeDirectional = isSilentTheme
            ? silentDirectionalPct
            : (calc.directionalAdjusted ?? silentDirectionalPct);

          if (isSilentTheme) {
            themeItem.adjustedProximity = silentThemePct;
            themeItem.proximity = silentThemePct;
          }

          weightSum += uT;
          adjSum += uT * themeAdj;
          minBandSum += uT * (themeItem.proximityBand ? themeItem.proximityBand[0] : 0);
          maxBandSum += uT * (themeItem.proximityBand ? themeItem.proximityBand[1] : 100);
          covSum += uT * themeItem.weightedCoverageRate;
          manhattanSum += uT * themeManhattan;
          directionalSum += uT * themeDirectional;
        }

        if (weightSum > 0) {
          adjustedProximity = clampPercentage(adjSum / weightSum);
          proximityBand = [
            clampPercentage(minBandSum / weightSum),
            clampPercentage(maxBandSum / weightSum),
          ];
          weightedDynamicCoverageRate = covSum / weightSum;
          manhattanProximity = clampPercentage(manhattanSum / weightSum);
          directionalProximity = clampPercentage(directionalSum / weightSum);
        }
      }
    } else if (overall.comparedCount > 0 && overall.answeredWeight > 0) {
      rawProximity = overall.rawProximity;
      adjustedProximity = overall.adjustedProximity;
      proximityBand = overall.proximityBand;
      manhattanProximity = overall.manhattanAdjusted;
      directionalProximity = overall.directionalAdjusted;
      weightedDynamicCoverageRate = overall.weightedCoverageRate;
    }

    const redlineViolations: RedlineViolation[] = [];
    const redlineUndocumented: RedlineUndocumented[] = [];
    const redlineNuanced: RedlineNuanced[] = [];

    for (const question of questions) {
      if (questionWeights[question.id] !== 'redline') {
        continue;
      }
      const userScore = userAnswers[question.id] ?? null;
      if (!isDirectionalScore(userScore)) {
        continue;
      }
      const pos = positionMap.get(`${candidate.id}::${question.id}`);
      const candidateScore = getEffectiveCandidateScore(pos, excludeHistoricalPre2025);

      if (!isValidScore(candidateScore)) {
        redlineUndocumented.push({
          questionId: question.id,
          questionNumber: question.number,
          statement: question.statement,
          userScore,
        });
        continue;
      }

      if (isRedlineViolation(userScore, candidateScore)) {
        redlineViolations.push({
          questionId: question.id,
          questionNumber: question.number,
          statement: question.statement,
          userScore,
          candidateScore,
          summary: pos?.summary ?? '',
        });
      } else if (candidateScore === 0) {
        redlineNuanced.push({
          questionId: question.id,
          questionNumber: question.number,
          statement: question.statement,
          userScore,
          summary: pos?.summary ?? '',
        });
      }
    }

    const corpusCoverageRate =
      questions.length > 0 ? overall.documentedInSubset / questions.length : 0;
    const dynamicCoverageRate =
      overall.answeredInSubset > 0 ? overall.comparedCount / overall.answeredInSubset : 0;
    const meetsCoverageThreshold =
      weightedDynamicCoverageRate >= MIN_DYNAMIC_COVERAGE ||
      (overall.comparedCount >= MIN_EXTENDED_COMMON_MEASURES &&
        weightedDynamicCoverageRate >= MIN_EXTENDED_COVERAGE);
    const insufficientData =
      overall.comparedCount === 0 ||
      !meetsCoverageThreshold ||
      overall.comparedCount < MIN_COMMON_MEASURES;
    const lowCoverageWarning =
      !insufficientData &&
      (weightedDynamicCoverageRate < LOW_COVERAGE_THRESHOLD ||
        corpusCoverageRate < LOW_COVERAGE_THRESHOLD);

    return {
      candidate,
      proximity: adjustedProximity,
      displayProximity: adjustedProximity === null ? null : Math.round(adjustedProximity),
      rawProximity,
      adjustedProximity,
      proximityBand,
      manhattanProximity,
      directionalProximity,
      rankSensitivityWarning: false,
      comparedCount: overall.comparedCount,
      answeredCount: overall.answeredInSubset,
      documentedCount: overall.documentedInSubset,
      comparedWeight: overall.comparedWeight,
      answeredWeight: overall.answeredWeight,
      weightedDynamicCoverageRate,
      dynamicCoverageRate,
      corpusCoverageRate,
      insufficientData,
      lowCoverageWarning,
      redlineViolations,
      redlineUndocumented,
      redlineNuanced,
      totalQuestions: questions.length,
      byTheme,
    };
  });

  return sortCandidateResults(results, redlineStrictMode);
}

export function getAgreementKind(
  userScore: NullableScore,
  candidateScore: NullableScore,
): AgreementKind {
  if (!isValidScore(candidateScore)) return 'non-documente';
  if (!isValidScore(userScore)) return 'passe';
  if (userScore === candidateScore) return 'accord-fort';
  if (userScore === 0 || candidateScore === 0) return 'nuance';
  if (userScore * candidateScore > 0) return 'accord';
  const diff = Math.abs(userScore - candidateScore);
  if (diff <= 3) return 'desaccord';
  return 'desaccord-fort';
}

export function getAgreementLabel(kind: AgreementKind): string {
  switch (kind) {
    case 'accord-fort':
      return 'Accord total';
    case 'accord':
      return 'Même camp';
    case 'nuance':
      return 'Position nuancée';
    case 'desaccord':
      return 'Camp opposé';
    case 'desaccord-fort':
      return 'Opposition frontale';
    case 'non-documente':
      return 'Non documenté';
    case 'passe':
      return 'Question passée';
  }
}

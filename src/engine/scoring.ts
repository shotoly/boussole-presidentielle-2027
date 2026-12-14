import type {
  Candidate,
  CandidatePosition,
  CandidateResult,
  NullableScore,
  Question,
  QuestionImportance,
  QuestionWeights,
  RedlineUndocumented,
  RedlineViolation,
  ScoreValue,
  Theme,
  ThemeProximity,
  UserAnswers,
} from '../types/election';

export const MIN_DYNAMIC_COVERAGE = 0.5;
export const MIN_COMMON_MEASURES = 5;
export const LOW_COVERAGE_THRESHOLD = 0.75;

/**
 * Symmetric 5x5 agreement matrix between user score u and candidate score s.
 * - u === s (including 0 vs 0): 1.00
 * - Same camp, 1 step apart (+2 vs +1, -2 vs -1): 0.80
 * - Moderate vs intermediate (±1 vs 0, 0 vs ±1): 0.65
 * - Radical vs intermediate (±2 vs 0, 0 vs ±2): 0.40
 * - Mild cleavage crossing (+1 vs -1): 0.20
 * - Strong cleavage crossing (±2 vs ∓1): 0.10
 * - Frontal opposition (+2 vs -2): 0.00
 */
export const AGREEMENT_MATRIX: Record<ScoreValue, Record<ScoreValue, number>> = {
  [-2]: { [-2]: 1.0, [-1]: 0.8, [0]: 0.4, [1]: 0.1, [2]: 0.0 },
  [-1]: { [-2]: 0.8, [-1]: 1.0, [0]: 0.65, [1]: 0.2, [2]: 0.1 },
  [0]: { [-2]: 0.4, [-1]: 0.65, [0]: 1.0, [1]: 0.65, [2]: 0.4 },
  [1]: { [-2]: 0.1, [-1]: 0.2, [0]: 0.65, [1]: 1.0, [2]: 0.8 },
  [2]: { [-2]: 0.0, [-1]: 0.1, [0]: 0.4, [1]: 0.8, [2]: 1.0 },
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

export function getQuestionWeight(importance: QuestionImportance | undefined): number {
  if (importance === 'priority' || importance === 'redline') {
    return 2;
  }
  return 1;
}

export function buildPositionMap(
  positions: CandidatePosition[],
): Map<string, CandidatePosition> {
  const map = new Map<string, CandidatePosition>();
  for (const pos of positions) {
    map.set(`${pos.candidateId}::${pos.questionId}`, pos);
  }
  return map;
}

/**
 * Computes agreement in [0, 1] using the explicit 5x5 matrix.
 * - Skipped / no opinion (u === null) is excluded (returns null).
 * - Intermediate / nuanced (u === 0) IS included in the calculation.
 * - Undocumented candidate position (s === null) is excluded (returns null).
 */
export function computePairAgreement(
  userScore: NullableScore,
  candidateScore: NullableScore,
): number | null {
  if (!isValidScore(userScore) || !isValidScore(candidateScore)) {
    return null;
  }
  return AGREEMENT_MATRIX[userScore][candidateScore];
}

export function isRedlineViolation(
  userScore: NullableScore,
  candidateScore: NullableScore,
): boolean {
  if (!isValidScore(userScore) || !isValidScore(candidateScore)) {
    return false;
  }
  if (userScore * candidateScore < 0) {
    return true;
  }
  return Math.abs(userScore) === 2 && candidateScore === 0;
}

function computeSubsetAgreement(
  questions: Question[],
  candidateId: string,
  positionMap: Map<string, CandidatePosition>,
  userAnswers: UserAnswers,
  questionWeights: QuestionWeights,
): {
  proximity: number | null;
  comparedCount: number;
  answeredInSubset: number;
  documentedInSubset: number;
} {
  let weightedAgreement = 0;
  let totalWeight = 0;
  let comparedCount = 0;
  let answeredInSubset = 0;
  let documentedInSubset = 0;

  for (const question of questions) {
    const position = positionMap.get(`${candidateId}::${question.id}`);
    const candidateScore = position?.score ?? null;
    if (isValidScore(candidateScore)) {
      documentedInSubset += 1;
    }

    const userScore = userAnswers[question.id] ?? null;
    if (!isValidScore(userScore)) {
      continue;
    }
    answeredInSubset += 1;

    const pairAgreement = computePairAgreement(userScore, candidateScore);
    if (pairAgreement === null) {
      continue;
    }

    const weight = getQuestionWeight(questionWeights[question.id]);
    weightedAgreement += weight * pairAgreement;
    totalWeight += weight;
    comparedCount += 1;
  }

  if (totalWeight === 0 || comparedCount === 0) {
    return {
      proximity: null,
      comparedCount: 0,
      answeredInSubset,
      documentedInSubset,
    };
  }

  const proximity = clampPercentage(100 * (weightedAgreement / totalWeight));
  return {
    proximity,
    comparedCount,
    answeredInSubset,
    documentedInSubset,
  };
}

export function sortCandidateResults(
  results: CandidateResult[],
  relegateRedlines = true,
): CandidateResult[] {
  return [...results].sort((a, b) => {
    // 1. Ranked candidates (sufficient dynamic coverage) always precede insufficient-data candidates
    if (a.insufficientData !== b.insufficientData) {
      return a.insufficientData ? 1 : -1;
    }

    // 2. When redline relegation is enabled, relegate candidates violating any redline below clean ones
    if (relegateRedlines && !a.insufficientData) {
      const aHasRedline = a.redlineViolations.length > 0;
      const bHasRedline = b.redlineViolations.length > 0;
      if (aHasRedline !== bHasRedline) {
        return aHasRedline ? 1 : -1;
      }
      if (aHasRedline && bHasRedline && a.redlineViolations.length !== b.redlineViolations.length) {
        return a.redlineViolations.length - b.redlineViolations.length;
      }
    }

    // 3. Score descending
    if (a.proximity === null && b.proximity === null) {
      return a.candidate.name.localeCompare(b.candidate.name, 'fr');
    }
    if (a.proximity === null) return 1;
    if (b.proximity === null) return -1;
    if (Math.abs(b.proximity - a.proximity) > 1e-9) {
      return b.proximity - a.proximity;
    }

    // 4. Tie-breakers: higher comparedCount, then alphabetical
    if (b.comparedCount !== a.comparedCount) {
      return b.comparedCount - a.comparedCount;
    }
    return a.candidate.name.localeCompare(b.candidate.name, 'fr');
  });
}

export function calculateResults(
  candidates: Candidate[],
  themes: Theme[],
  questions: Question[],
  positions: CandidatePosition[],
  userAnswers: UserAnswers,
  questionWeights: QuestionWeights = {},
  options: { relegateRedlines?: boolean } = {},
): CandidateResult[] {
  const relegateRedlines = options.relegateRedlines ?? true;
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
    );

    const byTheme: ThemeProximity[] = themes.map((theme) => {
      const themeQuestions = questionsByTheme.get(theme.id) ?? [];
      const themeCalc = computeSubsetAgreement(
        themeQuestions,
        candidate.id,
        positionMap,
        userAnswers,
        questionWeights,
      );
      return {
        themeId: theme.id,
        proximity: themeCalc.proximity,
        comparedCount: themeCalc.comparedCount,
        answeredInTheme: themeCalc.answeredInSubset,
        totalInTheme: themeQuestions.length,
        documentedInTheme: themeCalc.documentedInSubset,
      };
    });

    const redlineViolations: RedlineViolation[] = [];
    const redlineUndocumented: RedlineUndocumented[] = [];

    for (const question of questions) {
      if (questionWeights[question.id] !== 'redline') {
        continue;
      }
      const userScore = userAnswers[question.id] ?? null;
      if (!isValidScore(userScore)) {
        continue;
      }
      const pos = positionMap.get(`${candidate.id}::${question.id}`);
      const candidateScore = pos?.score ?? null;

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
      }
    }

    const corpusCoverageRate =
      questions.length > 0 ? overall.documentedInSubset / questions.length : 0;
    const dynamicCoverageRate =
      overall.answeredInSubset > 0 ? overall.comparedCount / overall.answeredInSubset : 0;
    const insufficientData =
      dynamicCoverageRate < MIN_DYNAMIC_COVERAGE ||
      overall.comparedCount < MIN_COMMON_MEASURES;
    const lowCoverageWarning =
      !insufficientData &&
      (dynamicCoverageRate < LOW_COVERAGE_THRESHOLD ||
        corpusCoverageRate < LOW_COVERAGE_THRESHOLD);

    return {
      candidate,
      proximity: overall.proximity,
      displayProximity: overall.proximity === null ? null : Math.round(overall.proximity),
      comparedCount: overall.comparedCount,
      answeredCount: overall.answeredInSubset,
      documentedCount: overall.documentedInSubset,
      dynamicCoverageRate,
      corpusCoverageRate,
      insufficientData,
      lowCoverageWarning,
      redlineViolations,
      redlineUndocumented,
      totalQuestions: questions.length,
      byTheme,
    };
  });

  return sortCandidateResults(results, relegateRedlines);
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

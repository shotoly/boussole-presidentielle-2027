import type {
  Candidate,
  CandidatePosition,
  CandidateResult,
  NullableScore,
  Question,
  QuestionImportance,
  QuestionWeights,
  RedlineViolation,
  ScoreValue,
  Theme,
  ThemeProximity,
  UserAnswers,
} from '../types/election';

export const LOW_COVERAGE_THRESHOLD = 0.75;
export const CLEAVAGE_CROSSING_PENALTY = 2;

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
 * Computes directional agreement in [0, 1] between a directional user score (u in {-2, -1, 1, 2})
 * and a documented candidate score (s in {-2, -1, 0, 1, 2}).
 *
 * Rules:
 * - User neutral/undecided (u === 0) or null -> excluded (returns null, no artificial >=50% floor).
 * - Candidate missing (s === null) -> excluded (returns null).
 * - Candidate explicitly neutral/conditional (s === 0) against a directional user -> 0.5 (50%).
 * - Otherwise, normalize distance against the user's real amplitude (dMax = |u| + 4)
 *   and apply a cleavage-crossing penalty (+2) whenever u * s < 0.
 */
export function computePairAgreement(
  userScore: NullableScore,
  candidateScore: NullableScore,
): number | null {
  if (!isDirectionalScore(userScore) || !isValidScore(candidateScore)) {
    return null;
  }
  if (candidateScore === 0) {
    return 0.5;
  }
  const dMax = Math.abs(userScore) + 4;
  const cleavagePenalty = userScore * candidateScore < 0 ? CLEAVAGE_CROSSING_PENALTY : 0;
  const penalizedDistance = Math.abs(userScore - candidateScore) + cleavagePenalty;
  const raw = 1 - penalizedDistance / dMax;
  return Math.min(1, Math.max(0, raw));
}

function computeSubsetDirectional(
  questions: Question[],
  candidateId: string,
  positionMap: Map<string, CandidatePosition>,
  userAnswers: UserAnswers,
  questionWeights: QuestionWeights,
): {
  proximity: number | null;
  comparedCount: number;
  directionalAnsweredInSubset: number;
  neutralAnsweredInSubset: number;
  answeredInSubset: number;
  documentedInSubset: number;
} {
  let weightedAgreement = 0;
  let totalWeight = 0;
  let comparedCount = 0;
  let directionalAnsweredInSubset = 0;
  let neutralAnsweredInSubset = 0;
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

    if (userScore === 0) {
      neutralAnsweredInSubset += 1;
      continue;
    }
    directionalAnsweredInSubset += 1;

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
      directionalAnsweredInSubset,
      neutralAnsweredInSubset,
      answeredInSubset,
      documentedInSubset,
    };
  }

  const proximity = clampPercentage(100 * (weightedAgreement / totalWeight));
  return {
    proximity,
    comparedCount,
    directionalAnsweredInSubset,
    neutralAnsweredInSubset,
    answeredInSubset,
    documentedInSubset,
  };
}

export function calculateResults(
  candidates: Candidate[],
  themes: Theme[],
  questions: Question[],
  positions: CandidatePosition[],
  userAnswers: UserAnswers,
  questionWeights: QuestionWeights = {},
): CandidateResult[] {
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
    const overall = computeSubsetDirectional(
      questions,
      candidate.id,
      positionMap,
      userAnswers,
      questionWeights,
    );

    const byTheme: ThemeProximity[] = themes.map((theme) => {
      const themeQuestions = questionsByTheme.get(theme.id) ?? [];
      const themeCalc = computeSubsetDirectional(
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
        directionalAnsweredInTheme: themeCalc.directionalAnsweredInSubset,
        totalInTheme: themeQuestions.length,
        documentedInTheme: themeCalc.documentedInSubset,
      };
    });

    const redlineViolations: RedlineViolation[] = [];
    for (const question of questions) {
      if (questionWeights[question.id] !== 'redline') {
        continue;
      }
      const userScore = userAnswers[question.id] ?? null;
      if (!isDirectionalScore(userScore)) {
        continue;
      }
      const pos = positionMap.get(`${candidate.id}::${question.id}`);
      const candidateScore = pos?.score ?? null;
      if (!isDirectionalScore(candidateScore)) {
        continue;
      }
      if (userScore * candidateScore < 0) {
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
    const coverageRate =
      overall.directionalAnsweredInSubset > 0
        ? overall.comparedCount / overall.directionalAnsweredInSubset
        : corpusCoverageRate;
    const lowCoverageWarning =
      coverageRate < LOW_COVERAGE_THRESHOLD || corpusCoverageRate < LOW_COVERAGE_THRESHOLD;

    return {
      candidate,
      proximity: overall.proximity,
      displayProximity: overall.proximity === null ? null : Math.round(overall.proximity),
      comparedCount: overall.comparedCount,
      directionalAnsweredCount: overall.directionalAnsweredInSubset,
      neutralAnsweredCount: overall.neutralAnsweredInSubset,
      answeredCount: overall.answeredInSubset,
      documentedCount: overall.documentedInSubset,
      coverageRate,
      corpusCoverageRate,
      lowCoverageWarning,
      redlineViolations,
      totalQuestions: questions.length,
      byTheme,
    };
  });

  return results.sort((a, b) => {
    if (a.proximity === null && b.proximity === null) {
      return a.candidate.name.localeCompare(b.candidate.name, 'fr');
    }
    if (a.proximity === null) return 1;
    if (b.proximity === null) return -1;
    if (Math.abs(b.proximity - a.proximity) > 1e-9) {
      return b.proximity - a.proximity;
    }
    if (b.comparedCount !== a.comparedCount) {
      return b.comparedCount - a.comparedCount;
    }
    return a.candidate.name.localeCompare(b.candidate.name, 'fr');
  });
}

export function getAgreementKind(
  userScore: NullableScore,
  candidateScore: NullableScore,
): AgreementKind {
  if (!isValidScore(candidateScore)) return 'non-documente';
  if (!isValidScore(userScore)) return 'passe';
  if (userScore === 0 || candidateScore === 0) return 'nuance';
  if (userScore === candidateScore) return 'accord-fort';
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

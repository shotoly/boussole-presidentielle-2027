import type {
  Candidate,
  CandidatePosition,
  CandidateResult,
  NullableScore,
  PriorityThemes,
  Question,
  ScoreValue,
  Theme,
  ThemeProximity,
  UserAnswers,
} from '../types/election';

export const MAX_DISTANCE_PER_QUESTION = 4;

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

export function clampPercentage(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, value));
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

export function computeSubsetProximity(
  questions: Question[],
  candidateId: string,
  positionMap: Map<string, CandidatePosition>,
  userAnswers: UserAnswers,
  priorityThemes: PriorityThemes,
): { proximity: number | null; comparedCount: number; answeredInSubset: number } {
  let weightedDistance = 0;
  let maxWeightedDistance = 0;
  let comparedCount = 0;
  let answeredInSubset = 0;

  for (const question of questions) {
    const userScore = userAnswers[question.id] ?? null;
    if (!isValidScore(userScore)) {
      continue;
    }
    answeredInSubset += 1;

    const position = positionMap.get(`${candidateId}::${question.id}`);
    const candidateScore = position?.score ?? null;
    if (!isValidScore(candidateScore)) {
      // Unbiased exclusion: null candidate positions are omitted from both numerator and denominator
      continue;
    }

    const weight = priorityThemes[question.themeId] ? 2 : 1;
    weightedDistance += weight * Math.abs(userScore - candidateScore);
    maxWeightedDistance += weight * MAX_DISTANCE_PER_QUESTION;
    comparedCount += 1;
  }

  if (maxWeightedDistance === 0 || comparedCount === 0) {
    return { proximity: null, comparedCount: 0, answeredInSubset };
  }

  const normalized = clampPercentage(100 * (1 - weightedDistance / maxWeightedDistance));
  return { proximity: normalized, comparedCount, answeredInSubset };
}

export function calculateResults(
  candidates: Candidate[],
  themes: Theme[],
  questions: Question[],
  positions: CandidatePosition[],
  userAnswers: UserAnswers,
  priorityThemes: PriorityThemes,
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
    const overall = computeSubsetProximity(
      questions,
      candidate.id,
      positionMap,
      userAnswers,
      priorityThemes,
    );

    const byTheme: ThemeProximity[] = themes.map((theme) => {
      const themeQuestions = questionsByTheme.get(theme.id) ?? [];
      const themeCalc = computeSubsetProximity(
        themeQuestions,
        candidate.id,
        positionMap,
        userAnswers,
        priorityThemes,
      );
      return {
        themeId: theme.id,
        proximity: themeCalc.proximity,
        comparedCount: themeCalc.comparedCount,
        answeredInTheme: themeCalc.answeredInSubset,
        totalInTheme: themeQuestions.length,
        isPriority: Boolean(priorityThemes[theme.id]),
      };
    });

    return {
      candidate,
      proximity: overall.proximity,
      displayProximity: overall.proximity === null ? null : Math.round(overall.proximity),
      comparedCount: overall.comparedCount,
      answeredCount: overall.answeredInSubset,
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
  const diff = Math.abs(userScore - candidateScore);
  if (diff === 0) return 'accord-fort';
  if (diff === 1) return 'accord';
  if (diff === 2) return 'nuance';
  if (diff === 3) return 'desaccord';
  return 'desaccord-fort';
}

export function getAgreementLabel(kind: AgreementKind): string {
  switch (kind) {
    case 'accord-fort':
      return 'Accord total';
    case 'accord':
      return 'Proche';
    case 'nuance':
      return 'Position nuancée';
    case 'desaccord':
      return 'Éloigné';
    case 'desaccord-fort':
      return 'Désaccord fort';
    case 'non-documente':
      return 'Non documenté';
    case 'passe':
      return 'Question passée';
  }
}

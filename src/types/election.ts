export type ScoreValue = -2 | -1 | 0 | 1 | 2;

export type NullableScore = ScoreValue | null;

export interface Theme {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
}

export interface Question {
  id: string;
  themeId: string;
  statement: string;
  context: string;
}

export interface Candidate {
  id: string;
  name: string;
  party: string;
  family: string;
  programStatus: string;
  note?: string;
  photoUrl: string;
  photoCredit: string;
  photoSourceUrl: string;
  mainSourceLabel: string;
  mainSourceUrl: string;
}

export interface CandidatePosition {
  candidateId: string;
  questionId: string;
  score: NullableScore;
  summary: string;
  sourceLabel: string | null;
  sourceUrl: string | null;
}

export type UserAnswers = Record<string, NullableScore>;

export type PriorityThemes = Record<string, boolean>;

export interface ThemeProximity {
  themeId: string;
  proximity: number | null;
  comparedCount: number;
  answeredInTheme: number;
  totalInTheme: number;
  isPriority: boolean;
}

export interface CandidateResult {
  candidate: Candidate;
  /** Exact normalized proximity in [0, 100], or null when no overlapping documented measures */
  proximity: number | null;
  /** Rounded integer proximity for display, or null */
  displayProximity: number | null;
  /** Number of questions where both user and candidate have a non-null score */
  comparedCount: number;
  /** Total questions answered by the user (non-null) */
  answeredCount: number;
  /** Total questions in the questionnaire (24) */
  totalQuestions: number;
  /** Breakdown by theme */
  byTheme: ThemeProximity[];
}

export const SCORE_LABELS: Record<ScoreValue, string> = {
  [-2]: 'Tout à fait opposé(e)',
  [-1]: 'Plutôt opposé(e)',
  [0]: 'Neutre / Mitigé(e)',
  [1]: 'Plutôt favorable',
  [2]: 'Tout à fait favorable',
};

export const SHORT_SCORE_LABELS: Record<ScoreValue, string> = {
  [-2]: 'Très opposé',
  [-1]: 'Opposé',
  [0]: 'Neutre',
  [1]: 'Favorable',
  [2]: 'Très favorable',
};

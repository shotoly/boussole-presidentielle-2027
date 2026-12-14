export type ScoreValue = -2 | -1 | 0 | 1 | 2;

export type NullableScore = ScoreValue | null;

export type QuestionImportance = 'normal' | 'priority' | 'redline';

export type QuestionWeights = Record<string, QuestionImportance>;

export interface Theme {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
}

export interface QuestionHelp {
  context: string;
  pro: string;
  con: string;
}

export interface Question {
  id: string;
  number: number;
  themeId: string;
  statement: string;
  help: QuestionHelp;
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

export interface RedlineViolation {
  questionId: string;
  questionNumber: number;
  statement: string;
  userScore: ScoreValue;
  candidateScore: ScoreValue;
  summary: string;
}

export interface RedlineUndocumented {
  questionId: string;
  questionNumber: number;
  statement: string;
  userScore: ScoreValue;
}

export interface ThemeProximity {
  themeId: string;
  proximity: number | null;
  comparedCount: number;
  answeredInTheme: number;
  totalInTheme: number;
  documentedInTheme: number;
}

export interface CandidateResult {
  candidate: Candidate;
  /** Exact 5x5 agreement score in [0, 100], or null when no answered questions overlap */
  proximity: number | null;
  /** Rounded integer proximity for display, or null */
  displayProximity: number | null;
  /** Number of questions where user answered (u != null, including 0) and candidate is documented (s != null) */
  comparedCount: number;
  /** Total questions answered by the user (u != null, including 0) */
  answeredCount: number;
  /** Total documented measures for this candidate across the 24-item corpus */
  documentedCount: number;
  /** Dynamic coverage rate on user's answered questions (comparedCount / answeredCount), in [0, 1] */
  dynamicCoverageRate: number;
  /** Candidate's primary documentation coverage across the 24 propositions, in [0, 1] */
  corpusCoverageRate: number;
  /** True when dynamicCoverageRate < 0.50 or comparedCount < 5 */
  insufficientData: boolean;
  /** True when ranked (!insufficientData) yet dynamicCoverageRate < 0.75 or corpusCoverageRate < 0.75 */
  lowCoverageWarning: boolean;
  /** Redline violations where u * s < 0 or (|u| === 2 && s === 0) */
  redlineViolations: RedlineViolation[];
  /** Redline questions where the candidate has no documented position (s === null) */
  redlineUndocumented: RedlineUndocumented[];
  /** Total questions in the questionnaire (24) */
  totalQuestions: number;
  /** Breakdown by theme (8 axes) */
  byTheme: ThemeProximity[];
}

export const SCORE_LABELS: Record<ScoreValue, string> = {
  [-2]: 'Tout à fait opposé(e)',
  [-1]: 'Plutôt opposé(e)',
  [0]: 'Position intermédiaire / Nuancée',
  [1]: 'Plutôt favorable',
  [2]: 'Tout à fait favorable',
};

export const SHORT_SCORE_LABELS: Record<ScoreValue, string> = {
  [-2]: 'Très opposé',
  [-1]: 'Opposé',
  [0]: 'Intermédiaire / Nuancé',
  [1]: 'Favorable',
  [2]: 'Très favorable',
};

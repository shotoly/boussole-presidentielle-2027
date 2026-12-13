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

export interface ThemeProximity {
  themeId: string;
  proximity: number | null;
  comparedCount: number;
  directionalAnsweredInTheme: number;
  totalInTheme: number;
  documentedInTheme: number;
}

export interface CandidateResult {
  candidate: Candidate;
  /** Exact directional agreement in [0, 100], or null when no directional user answers overlap */
  proximity: number | null;
  /** Rounded integer proximity for display, or null */
  displayProximity: number | null;
  /** Number of questions where user took a directional stand (u != 0) and candidate is documented (s != null) */
  comparedCount: number;
  /** Total questions where user took a directional stand (u in {-2, -1, 1, 2}) */
  directionalAnsweredCount: number;
  /** Total questions where user answered 0 (neutral / undecided) */
  neutralAnsweredCount: number;
  /** Total non-skipped questions (including 0) */
  answeredCount: number;
  /** Total documented measures for this candidate across the 24-item corpus */
  documentedCount: number;
  /** Coverage rate on user's directional answers (or corpus coverage if 0 directional answers), in [0, 1] */
  coverageRate: number;
  /** Candidate's primary documentation coverage across the 24 propositions, in [0, 1] */
  corpusCoverageRate: number;
  /** True when coverageRate < 0.75 or corpusCoverageRate < 0.75 (anti null-shielding guard) */
  lowCoverageWarning: boolean;
  /** List of redline questions where candidate has strictly opposite sign (u * s < 0) */
  redlineViolations: RedlineViolation[];
  /** Total questions in the questionnaire (24) */
  totalQuestions: number;
  /** Breakdown by theme (7 axes) */
  byTheme: ThemeProximity[];
}

export const SCORE_LABELS: Record<ScoreValue, string> = {
  [-2]: 'Tout à fait opposé(e)',
  [-1]: 'Plutôt opposé(e)',
  [0]: 'Neutre / Sans position tranchée',
  [1]: 'Plutôt favorable',
  [2]: 'Tout à fait favorable',
};

export const SHORT_SCORE_LABELS: Record<ScoreValue, string> = {
  [-2]: 'Très opposé',
  [-1]: 'Opposé',
  [0]: 'Neutre / Nuancé',
  [1]: 'Favorable',
  [2]: 'Très favorable',
};

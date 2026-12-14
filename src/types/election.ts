export type ScoreValue = -2 | -1 | 0 | 1 | 2;

export type NullableScore = ScoreValue | null;

export type QuestionImportance = 'normal' | 'priority' | 'redline';

export type QuestionWeights = Record<string, QuestionImportance>;

export type UserAnswers = Record<string, NullableScore>;

export type QuizMode = 'express' | 'full';

export type RedlineStrictMode = 'strict' | 'documented-only' | 'off';

export type WeightingMode = 'theme-equal' | 'question-weighted';

export type QuestionPolarity =
  | 'progressive_interventionist'
  | 'conservative_liberal'
  | 'transversal';

export type PositionType =
  | 'standard'
  | 'conditional_or_local'
  | 'radical_supersede';

export type SourceTier =
  | 'primary_campaign_2027'
  | 'primary_official_speech_or_bill'
  | 'party_platform_or_history'
  | 'historical_2022_2024'
  | 'secondary_parliamentary_media';

export interface Theme {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
}

export interface ContextSource {
  label: string;
  url: string;
  date: string;
}

export interface QuestionHelp {
  context: string;
  pro: string;
  con: string;
  contextSources?: ContextSource[];
}

export interface CodingRubric {
  scaleMinus2: string;
  scaleMinus1: string;
  scale0: string;
  scalePlus1: string;
  scalePlus2: string;
}

export interface Question {
  id: string;
  number: number;
  themeId: string;
  inExpressMode?: boolean;
  polarity?: QuestionPolarity;
  topicKeywords?: string[];
  statement: string;
  codingRubric?: CodingRubric;
  help: QuestionHelp;
}

export interface Candidate {
  id: string;
  name: string;
  party: string;
  family: string;
  parliamentaryGroup?: string;
  programStatus: string;
  note?: string;
  photoUrl: string;
  photoCredit: string;
  photoSourceUrl: string;
  photoYear?: number;
  mainSourceLabel: string;
  mainSourceUrl: string;
}

export interface CandidatePosition {
  candidateId: string;
  questionId: string;
  score: NullableScore;
  positionType?: PositionType;
  summary: string;
  verbatimQuote?: string | null;
  codingRationale?: string | null;
  sourceLabel: string | null;
  sourceUrl: string | null;
  sourceDate?: string | null;
  sourceTier?: SourceTier | null;
}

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

export interface RedlineNuanced {
  questionId: string;
  questionNumber: number;
  statement: string;
  userScore: ScoreValue;
  summary: string;
}

export interface ThemeProximity {
  themeId: string;
  /** Prudent alias equal to adjustedProximity for compatibility */
  proximity: number | null;
  rawProximity: number | null;
  adjustedProximity: number | null;
  proximityBand: [number, number] | null;
  comparedCount: number;
  answeredInTheme: number;
  totalInTheme: number;
  documentedInTheme: number;
  answeredWeightInTheme: number;
  comparedWeightInTheme: number;
  weightedCoverageRate: number;
}

export interface CandidateResult {
  candidate: Candidate;
  /** Primary sorting alias = adjustedProximity */
  proximity: number | null;
  /** Rounded integer of adjustedProximity for display, or null */
  displayProximity: number | null;
  /** Average agreement on documented positions only (u != null && s != null) */
  rawProximity: number | null;
  /** Prudent estimator penalizing s === null via PRIOR_UNDOCUMENTED = 0.25 */
  adjustedProximity: number | null;
  /** Exact bounds [minPossibleProximity, maxPossibleProximity] for s === null in [0.0, 1.0] */
  proximityBand: [number, number] | null;
  /** Parallel normalized Manhattan distance score (same weighting and PRIOR_UNDOCUMENTED) */
  manhattanProximity: number | null;
  /** Parallel strict directional agreement score (same weighting and PRIOR_UNDOCUMENTED) */
  directionalProximity: number | null;
  /** True if leading group ranking diverges across 5x5 matrix, Manhattan, and strict directional */
  rankSensitivityWarning: boolean;
  /** Number of questions where u != null and s != null */
  comparedCount: number;
  /** Total questions answered by the user (u != null, including 0) */
  answeredCount: number;
  /** Total documented measures for this candidate on the active question scope */
  documentedCount: number;
  /** Sum of weights w(q) on compared questions */
  comparedWeight: number;
  /** Sum of weights w(q) on all questions answered by the user */
  answeredWeight: number;
  /** Weighted dynamic coverage rate: comparedWeight / answeredWeight, in [0, 1] */
  weightedDynamicCoverageRate: number;
  /** Unweighted dynamic coverage rate: comparedCount / answeredCount, in [0, 1] */
  dynamicCoverageRate: number;
  /** Corpus documentation coverage on evaluated questions (documentedCount / totalQuestions), in [0, 1] */
  corpusCoverageRate: number;
  /** True when weightedDynamicCoverageRate < 0.50 or comparedCount < 5 */
  insufficientData: boolean;
  /** True when ranked (!insufficientData) yet weightedDynamicCoverageRate < 0.75 or corpusCoverageRate < 0.75 */
  lowCoverageWarning: boolean;
  /** Explicit redline violations: u * s < 0 only */
  redlineViolations: RedlineViolation[];
  /** Redline questions where user answered directionally (u != null && u !== 0) and s === null */
  redlineUndocumented: RedlineUndocumented[];
  /** Redline questions where user answered directionally (u != null && u !== 0) and candidate is nuanced (s === 0) */
  redlineNuanced: RedlineNuanced[];
  /** Total questions in evaluated scope */
  totalQuestions: number;
  /** Breakdown by thematic axis */
  byTheme: ThemeProximity[];
}

export interface CalculateResultsOptions {
  redlineStrictMode?: RedlineStrictMode;
  weightingMode?: WeightingMode;
  excludeHistoricalPre2025?: boolean;
  /** @deprecated Use redlineStrictMode instead */
  relegateRedlines?: boolean;
}

export interface TieBandGroup {
  bandIndex: number;
  stratum: 0 | 1 | 2 | 3;
  leaderScore: number;
  items: CandidateResult[];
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

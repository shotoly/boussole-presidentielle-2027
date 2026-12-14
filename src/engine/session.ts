import type {
  Question,
  QuestionImportance,
  QuestionWeights,
  QuizMode,
  RedlineStrictMode,
  UserAnswers,
  WeightingMode,
} from '../types/election';
import { isValidScore } from './scoring';

export const OPT_IN_STORAGE_KEY = 'boussole-2027-optin-session-v3';
export const SESSION_TTL_MS = 24 * 60 * 60 * 1000;

export interface SessionState {
  quizMode: QuizMode;
  extendedFromExpress: boolean;
  sessionSeed: number;
  answers: UserAnswers;
  questionWeights: QuestionWeights;
  excludeHistoricalPre2025: boolean;
  redlineStrictMode: RedlineStrictMode;
  weightingMode: WeightingMode;
}

export interface PersistedSessionPayload extends SessionState {
  savedAt: number;
  expiresAt: number;
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededShuffle<T>(items: readonly T[], seed: number): T[] {
  const copy = [...items];
  const nextRandom = mulberry32(seed);
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(nextRandom() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

export function createSessionSeed(): number {
  if (typeof globalThis.crypto?.getRandomValues === 'function') {
    const buf = new Uint32Array(1);
    globalThis.crypto.getRandomValues(buf);
    return (buf[0] & 0x7fffffff) || 1;
  }
  return Math.floor(Math.random() * 0x7ffffffe) + 1;
}

export function shouldSwapProCon(sessionSeed: number, questionId: string): boolean {
  let hash = sessionSeed >>> 0;
  for (let i = 0; i < questionId.length; i += 1) {
    hash = Math.imul(hash ^ questionId.charCodeAt(i), 0x01000193) >>> 0;
  }
  return (mulberry32(hash)() >= 0.5);
}

export function buildStratifiedRounds(
  pool: readonly Question[],
  seed: number,
): Question[] {
  if (pool.length === 0) {
    return [];
  }

  const bucketsByTheme = new Map<string, Question[]>();
  for (const question of pool) {
    const existing = bucketsByTheme.get(question.themeId);
    if (existing) {
      existing.push(question);
    } else {
      bucketsByTheme.set(question.themeId, [question]);
    }
  }

  const shuffledBuckets = new Map<string, Question[]>();
  let maxRounds = 0;
  let tIdx = 0;
  for (const [themeId, bucket] of bucketsByTheme.entries()) {
    const themeSeed = (seed ^ Math.imul(tIdx + 1, 0x85ebca6b)) >>> 0;
    const shuffled = seededShuffle(bucket, themeSeed);
    shuffledBuckets.set(themeId, shuffled);
    if (shuffled.length > maxRounds) {
      maxRounds = shuffled.length;
    }
    tIdx += 1;
  }

  const themeIds = Array.from(bucketsByTheme.keys());
  const ordered: Question[] = [];

  for (let r = 0; r < maxRounds; r += 1) {
    const activeThemeIds = themeIds.filter((themeId) => {
      const bucket = shuffledBuckets.get(themeId);
      return bucket !== undefined && r < bucket.length;
    });
    const roundSeed = (seed ^ Math.imul(r + 1, 0x9e3779b1)) >>> 0;
    const shuffledThemes = seededShuffle(activeThemeIds, roundSeed);
    for (const themeId of shuffledThemes) {
      const bucket = shuffledBuckets.get(themeId);
      if (bucket && r < bucket.length) {
        ordered.push(bucket[r]);
      }
    }
  }

  return ordered;
}

export function buildQuestionQueue(
  questions: readonly Question[],
  quizMode: QuizMode,
  sessionSeed: number,
  extendedFromExpress = false,
): Question[] {
  if (quizMode === 'express') {
    const expressQuestions = questions.filter((q) => q.inExpressMode === true);
    return buildStratifiedRounds(expressQuestions, sessionSeed);
  }

  if (extendedFromExpress) {
    const expressQuestions = questions.filter((q) => q.inExpressMode === true);
    const complementaryQuestions = questions.filter((q) => q.inExpressMode !== true);
    const complementarySeed = (sessionSeed ^ 0x9e3779b9) >>> 0;
    return [
      ...buildStratifiedRounds(expressQuestions, sessionSeed),
      ...buildStratifiedRounds(complementaryQuestions, complementarySeed),
    ];
  }

  return buildStratifiedRounds(questions, sessionSeed);
}

function isQuizMode(value: unknown): value is QuizMode {
  return value === 'express' || value === 'full';
}

function isRedlineStrictMode(value: unknown): value is RedlineStrictMode {
  return value === 'strict' || value === 'documented-only' || value === 'off';
}

function isWeightingMode(value: unknown): value is WeightingMode {
  return value === 'theme-equal' || value === 'question-weighted';
}

function isQuestionImportance(value: unknown): value is QuestionImportance {
  return value === 'normal' || value === 'priority' || value === 'redline';
}

function sanitizeAnswers(raw: unknown): UserAnswers | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return null;
  }
  const result: UserAnswers = {};
  for (const [key, val] of Object.entries(raw)) {
    if (val === null || isValidScore(val)) {
      result[key] = val;
    }
  }
  return result;
}

function sanitizeWeights(raw: unknown): QuestionWeights | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return null;
  }
  const result: QuestionWeights = {};
  for (const [key, val] of Object.entries(raw)) {
    if (isQuestionImportance(val) && val !== 'normal') {
      result[key] = val;
    }
  }
  return result;
}

export function clearOptInSession(storage: StorageLike | null | undefined): void {
  if (!storage) return;
  try {
    storage.removeItem(OPT_IN_STORAGE_KEY);
  } catch {
    // Ignore storage errors (e.g. strict private browsing)
  }
}

export function saveOptInSession(
  storage: StorageLike | null | undefined,
  state: SessionState,
  now: number = Date.now(),
): PersistedSessionPayload | null {
  if (!storage) return null;

  const payload: PersistedSessionPayload = {
    savedAt: now,
    expiresAt: now + SESSION_TTL_MS,
    quizMode: isQuizMode(state.quizMode) ? state.quizMode : 'express',
    extendedFromExpress: Boolean(state.extendedFromExpress),
    sessionSeed: Number.isFinite(state.sessionSeed) ? state.sessionSeed : 1,
    answers: sanitizeAnswers(state.answers) ?? {},
    questionWeights: sanitizeWeights(state.questionWeights) ?? {},
    excludeHistoricalPre2025: Boolean(state.excludeHistoricalPre2025),
    redlineStrictMode: isRedlineStrictMode(state.redlineStrictMode)
      ? state.redlineStrictMode
      : 'strict',
    weightingMode: isWeightingMode(state.weightingMode)
      ? state.weightingMode
      : 'theme-equal',
  };

  try {
    storage.setItem(OPT_IN_STORAGE_KEY, JSON.stringify(payload));
    return payload;
  } catch {
    return null;
  }
}

export function loadOptInSession(
  storage: StorageLike | null | undefined,
  now: number = Date.now(),
): PersistedSessionPayload | null {
  if (!storage) return null;

  let raw: string | null = null;
  try {
    raw = storage.getItem(OPT_IN_STORAGE_KEY);
  } catch {
    return null;
  }

  if (raw === null) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as Partial<PersistedSessionPayload> | null;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      clearOptInSession(storage);
      return null;
    }

    if (
      typeof parsed.savedAt !== 'number' ||
      !Number.isFinite(parsed.savedAt) ||
      typeof parsed.expiresAt !== 'number' ||
      !Number.isFinite(parsed.expiresAt) ||
      now > parsed.expiresAt
    ) {
      clearOptInSession(storage);
      return null;
    }

    if (
      !isQuizMode(parsed.quizMode) ||
      typeof parsed.extendedFromExpress !== 'boolean' ||
      typeof parsed.sessionSeed !== 'number' ||
      !Number.isFinite(parsed.sessionSeed) ||
      typeof parsed.excludeHistoricalPre2025 !== 'boolean' ||
      !isRedlineStrictMode(parsed.redlineStrictMode) ||
      !isWeightingMode(parsed.weightingMode)
    ) {
      clearOptInSession(storage);
      return null;
    }

    const answers = sanitizeAnswers(parsed.answers);
    const questionWeights = sanitizeWeights(parsed.questionWeights);
    if (!answers || !questionWeights) {
      clearOptInSession(storage);
      return null;
    }

    return {
      savedAt: parsed.savedAt,
      expiresAt: parsed.expiresAt,
      quizMode: parsed.quizMode,
      extendedFromExpress: parsed.extendedFromExpress,
      sessionSeed: parsed.sessionSeed,
      answers,
      questionWeights,
      excludeHistoricalPre2025: parsed.excludeHistoricalPre2025,
      redlineStrictMode: parsed.redlineStrictMode,
      weightingMode: parsed.weightingMode,
    };
  } catch {
    clearOptInSession(storage);
    return null;
  }
}

import { describe, expect, it } from 'vitest';
import candidatesData from '../data/candidates.json';
import positionsData from '../data/positions.json';
import questionsData from '../data/questions.json';
import themesData from '../data/themes.json';
import {
  AGREEMENT_MATRIX,
  LOW_COVERAGE_THRESHOLD,
  MIN_COMMON_MEASURES,
  MIN_DYNAMIC_COVERAGE,
  MIN_EXTENDED_COMMON_MEASURES,
  MIN_EXTENDED_COVERAGE,
  MISSING_WEIGHT_PENALTY_FACTOR,
  NON_STANDARD_ZERO_AGREEMENT,
  PRIOR_UNDOCUMENTED,
  TIE_BAND_POINTS,
  assignDisplayTieBands,
  calculateResults,
  computeDirectionalAgreement,
  computeDynamicTieBandDelta,
  computeManhattanAgreement,
  computePairAgreement,
  countWithinTieBand,
  getAgreementKind,
  getAgreementLabel,
  getImportanceWeight,
  getRedlineStratum,
  isRedlineViolation,
  sortCandidateResults,
} from './scoring';
import {
  OPT_IN_STORAGE_KEY,
  SESSION_TTL_MS,
  buildQuestionQueue,
  clearOptInSession,
  loadOptInSession,
  saveOptInSession,
  seededShuffle,
  shouldSwapProCon,
  type SessionState,
  type StorageLike,
} from './session';
import type {
  Candidate,
  CandidatePosition,
  CandidateResult,
  Question,
  QuestionWeights,
  ScoreValue,
  Theme,
  UserAnswers,
} from '../types/election';

const makeThemes = (count: number): Theme[] =>
  Array.from({ length: count }, (_, idx) => ({
    id: `t${idx + 1}`,
    label: `Axe ${idx + 1}`,
    shortLabel: `A${idx + 1}`,
    description: '',
  }));

const makeQuestion = (
  id: string,
  number: number,
  themeId: string,
  inExpressMode = false,
): Question => ({
  id,
  number,
  themeId,
  inExpressMode,
  statement: `Proposition ${id}`,
  help: { context: 'Contexte', pro: 'Pour', con: 'Contre' },
});

const makeCandidate = (id: string, name = `Candidat ${id}`): Candidate => ({
  id,
  name,
  party: `Parti ${id}`,
  family: `Famille ${id}`,
  programStatus: 'Corpus test',
  photoUrl: `/candidates/${id}.jpg`,
  photoCredit: 'Test',
  photoSourceUrl: 'https://commons.wikimedia.org/wiki/File:Test.jpg',
  mainSourceLabel: 'Source',
  mainSourceUrl: 'https://example.org/test',
});

const makePosition = (
  candidateId: string,
  questionId: string,
  score: ScoreValue | null,
  overrides: Partial<CandidatePosition> = {},
): CandidatePosition => ({
  candidateId,
  questionId,
  score,
  summary: score === null ? 'Non documenté' : `Position ${score}`,
  sourceLabel: score === null ? null : 'Programme',
  sourceUrl: score === null ? null : 'https://example.org/programme',
  ...overrides,
});

const createMemoryStorage = (): StorageLike & {
  store: Map<string, string>;
  setCalls: number;
  removeCalls: number;
} => {
  const store = new Map<string, string>();
  return {
    store,
    setCalls: 0,
    removeCalls: 0,
    getItem(key: string) {
      return store.get(key) ?? null;
    },
    setItem(key: string, value: string) {
      this.setCalls += 1;
      store.set(key, value);
    },
    removeItem(key: string) {
      this.removeCalls += 1;
      store.delete(key);
    },
  };
};

describe('Matrice 5×5, métriques parallèles & désambiguïsation de la modalité 0', () => {
  it('respecte exactement les valeurs et la symétrie complète de la matrice 5×5', () => {
    expect(AGREEMENT_MATRIX[0][0]).toBe(1.0);
    expect(computePairAgreement(0, 0)).toBe(1.0);
    expect(computePairAgreement(1, 0)).toBe(0.55);
    expect(computePairAgreement(0, -1)).toBe(0.55);
    expect(computePairAgreement(2, 0)).toBe(0.3);
    expect(computePairAgreement(0, -2)).toBe(0.3);
    expect(computePairAgreement(2, 1)).toBe(0.8);
    expect(computePairAgreement(-2, -1)).toBe(0.8);
    expect(computePairAgreement(1, -1)).toBe(0.2);
    expect(computePairAgreement(2, -1)).toBe(0.1);
    expect(computePairAgreement(-2, 1)).toBe(0.1);
    expect(computePairAgreement(2, -2)).toBe(0.0);

    expect(computePairAgreement(null, 2)).toBeNull();
    expect(computePairAgreement(null, 0)).toBeNull();
    expect(computePairAgreement(0, null)).toBeNull();

    const levels: ScoreValue[] = [-2, -1, 0, 1, 2];
    for (const u of levels) {
      for (const s of levels) {
        expect(computePairAgreement(u, s)).toBe(computePairAgreement(s, u));
        expect(computePairAgreement(u, s)).toBe(
          computePairAgreement(-u as ScoreValue, -s as ScoreValue),
        );
      }
    }
  });

  it('plafonne 0 vs 0 à 0.75 pour conditional_or_local et radical_supersede et vérifie la monotonie stricte autour de 0', () => {
    expect(NON_STANDARD_ZERO_AGREEMENT).toBe(0.75);
    expect(computePairAgreement(0, 0, 'standard')).toBe(1.0);
    expect(computeManhattanAgreement(0, 0, 'standard')).toBe(1.0);
    expect(computeDirectionalAgreement(0, 0, 'standard')).toBe(1.0);

    for (const nonStandard of ['conditional_or_local', 'radical_supersede'] as const) {
      expect(computePairAgreement(0, 0, nonStandard)).toBe(0.75);
      expect(computeManhattanAgreement(0, 0, nonStandard)).toBe(0.75);
      expect(computeDirectionalAgreement(0, 0, nonStandard)).toBe(0.75);
    }

    // Chaîne de monotonie stricte sur la modalité 0 : 1.00 > 0.75 > 0.55 > 0.30
    expect(computePairAgreement(0, 0, 'standard')!).toBeGreaterThan(
      computePairAgreement(0, 0, 'conditional_or_local')!,
    );
    expect(computePairAgreement(0, 0, 'conditional_or_local')!).toBeGreaterThan(
      computePairAgreement(0, 1, 'standard')!,
    );
    expect(computePairAgreement(0, 1, 'standard')!).toBeGreaterThan(
      computePairAgreement(0, 2, 'standard')!,
    );
    expect(computePairAgreement(0, 0, 'radical_supersede')!).toBeGreaterThan(
      computePairAgreement(0, -1, 'standard')!,
    );
    expect(computePairAgreement(0, -1, 'standard')!).toBeGreaterThan(
      computePairAgreement(0, -2, 'standard')!,
    );

    // Les autres cellules restent inchangées
    expect(computePairAgreement(1, 0, 'conditional_or_local')).toBe(0.55);
    expect(computeManhattanAgreement(1, 0, 'conditional_or_local')).toBe(0.75);
    expect(computeDirectionalAgreement(1, 0, 'conditional_or_local')).toBe(0.0);
    expect(computeDirectionalAgreement(1, 2, 'standard')).toBe(1.0);
    expect(computeDirectionalAgreement(1, -2, 'standard')).toBe(0.0);
    expect(computeManhattanAgreement(2, -2)).toBe(0.0);
    expect(computeManhattanAgreement(null, 0)).toBeNull();
    expect(computeDirectionalAgreement(0, null)).toBeNull();
  });

  it('garantit la monotonie stricte de computePairAgreement(u, ±2, radical_supersede)', () => {
    const posPole: ScoreValue[] = [-2, -1, 0, 1, 2];
    const scoresAtPlus2 = posPole.map((u) => computePairAgreement(u, 2, 'radical_supersede')!);
    expect(scoresAtPlus2).toEqual([0.0, 0.1, 0.3, 0.8, 1.0]);
    for (let i = 1; i < scoresAtPlus2.length; i += 1) {
      expect(scoresAtPlus2[i]).toBeGreaterThan(scoresAtPlus2[i - 1]);
    }

    const negPole: ScoreValue[] = [2, 1, 0, -1, -2];
    const scoresAtMinus2 = negPole.map((u) => computePairAgreement(u, -2, 'radical_supersede')!);
    expect(scoresAtMinus2).toEqual([0.0, 0.1, 0.3, 0.8, 1.0]);
    for (let i = 1; i < scoresAtMinus2.length; i += 1) {
      expect(scoresAtMinus2[i]).toBeGreaterThan(scoresAtMinus2[i - 1]);
    }
  });

  it('qualifie correctement les accords et leurs libellés', () => {
    const cases: Array<[ScoreValue | null, ScoreValue | null, ReturnType<typeof getAgreementKind>, string]> = [
      [2, 2, 'accord-fort', 'Accord total'],
      [1, 2, 'accord', 'Même camp'],
      [2, 0, 'nuance', 'Position nuancée'],
      [0, 2, 'nuance', 'Position nuancée'],
      [1, -1, 'desaccord', 'Camp opposé'],
      [2, -2, 'desaccord-fort', 'Opposition frontale'],
      [2, null, 'non-documente', 'Non documenté'],
      [null, 2, 'passe', 'Question passée'],
    ];
    for (const [u, s, expectedKind, expectedLabel] of cases) {
      const kind = getAgreementKind(u, s);
      expect(kind).toBe(expectedKind);
      expect(getAgreementLabel(kind)).toBe(expectedLabel);
    }
  });

  it('maintient tous les scores strictement bornés dans [0, 100] sans NaN sur 50 profils synthétiques', () => {
    const themes = makeThemes(5);
    const questions = Array.from({ length: 20 }, (_, i) =>
      makeQuestion(`q${i + 1}`, i + 1, themes[i % themes.length].id, i < 10),
    );
    const candidates = [makeCandidate('c1', 'Alpha'), makeCandidate('c2', 'Beta'), makeCandidate('c3', 'Gamma')];
    const scale: ScoreValue[] = [-2, -1, 0, 1, 2];
    const positions: CandidatePosition[] = [];
    for (let ci = 0; ci < candidates.length; ci += 1) {
      for (let qi = 0; qi < questions.length; qi += 1) {
        const pick = (ci * 5 + qi * 3) % 7;
        const score = pick >= 5 ? null : scale[pick];
        positions.push(
          makePosition(candidates[ci].id, questions[qi].id, score, {
            positionType: score === 0 && qi % 2 === 0 ? 'conditional_or_local' : 'standard',
            sourceTier: qi % 4 === 0 && score !== null ? 'historical_2022_2024' : score !== null ? 'primary_campaign_2027' : null,
            sourceDate: qi % 4 === 0 && score !== null ? '2024-05' : score !== null ? '2026-06' : null,
          }),
        );
      }
    }

    for (let trial = 0; trial < 50; trial += 1) {
      const answers: UserAnswers = {};
      const weights: QuestionWeights = {};
      for (let i = 0; i < questions.length; i += 1) {
        const pick = (trial * 7 + i * 3) % 6;
        answers[questions[i].id] = pick === 5 ? null : scale[pick];
        if (i % 6 === trial % 6) weights[questions[i].id] = 'priority';
        if (i % 9 === trial % 9) weights[questions[i].id] = 'redline';
      }

      const results = calculateResults(candidates, themes, questions, positions, answers, weights, {
        weightingMode: trial % 2 === 0 ? 'theme-equal' : 'question-weighted',
        excludeHistoricalPre2025: trial % 3 === 0,
        redlineStrictMode: trial % 3 === 0 ? 'strict' : trial % 3 === 1 ? 'documented-only' : 'off',
      });

      for (const res of results) {
        for (const metric of [
          res.proximity,
          res.rawProximity,
          res.adjustedProximity,
          res.manhattanProximity,
          res.directionalProximity,
        ]) {
          if (metric !== null) {
            expect(metric).toBeGreaterThanOrEqual(0);
            expect(metric).toBeLessThanOrEqual(100);
            expect(Number.isNaN(metric)).toBe(false);
          }
        }
        if (res.proximityBand !== null && res.adjustedProximity !== null && res.rawProximity !== null) {
          expect(res.proximityBand[0]).toBeLessThanOrEqual(res.adjustedProximity + 1e-9);
          expect(res.adjustedProximity).toBeLessThanOrEqual(res.rawProximity + 1e-9);
          expect(res.rawProximity).toBeLessThanOrEqual(res.proximityBand[1] + 1e-9);
        }
      }
    }
  });
});

describe('Anti-null-shielding, couverture pondérée & fourchette [min, max]', () => {
  it('pondère la couverture dynamique (s === null sur ×2 pénalise 2× plus que sur ×1) et applique les seuils', () => {
    const themes = makeThemes(1);
    const questions = Array.from({ length: 8 }, (_, i) => makeQuestion(`q${i + 1}`, i + 1, 't1'));
    const cPriorityMiss = makeCandidate('pmiss', 'Manque Prioritaire');
    const cNormalMiss = makeCandidate('nmiss', 'Manque Normal');
    const cTooFew = makeCandidate('few', 'Moins de 5');

    // q1..q5: normal (×1), q6..q8: priority (×2) -> total answeredWeight = 5 + 6 = 11
    const answers: UserAnswers = { q1: 2, q2: 2, q3: 2, q4: 2, q5: 2, q6: 2, q7: 2, q8: 2 };
    const weights: QuestionWeights = { q6: 'priority', q7: 'priority', q8: 'priority' };

    const positions: CandidatePosition[] = [
      // cPriorityMiss : q1..q5 documentées (5/8 = 62.5% non pondéré) mais q6..q8 null -> 5/11 = 45.45% < 50% -> insufficientData
      ...[1, 2, 3, 4, 5].map((n) => makePosition('pmiss', `q${n}`, 2)),
      ...[6, 7, 8].map((n) => makePosition('pmiss', `q${n}`, null)),
      // cNormalMiss : q1 null (×1) et q2..q8 documentées -> 10/11 = 90.9% >= 75% (ni insufficientData ni lowCoverage si corpus >= 75%)
      makePosition('nmiss', 'q1', null),
      ...[2, 3, 4, 5, 6, 7, 8].map((n) => makePosition('nmiss', `q${n}`, 2)),
      // cTooFew : q6..q8 documentées (weight 6/11 = 54.5% >= 50%), mais seulement 3 mesures (< 5) -> insufficientData
      ...[1, 2, 3, 4, 5].map((n) => makePosition('few', `q${n}`, null)),
      ...[6, 7, 8].map((n) => makePosition('few', `q${n}`, 2)),
    ];

    const results = calculateResults(
      [cPriorityMiss, cNormalMiss, cTooFew],
      themes,
      questions,
      positions,
      answers,
      weights,
    );

    const rNmiss = results.find((r) => r.candidate.id === 'nmiss')!;
    const rPmiss = results.find((r) => r.candidate.id === 'pmiss')!;
    const rFew = results.find((r) => r.candidate.id === 'few')!;

    expect(rNmiss.comparedWeight).toBe(10);
    expect(rNmiss.answeredWeight).toBe(11);
    expect(rNmiss.weightedDynamicCoverageRate).toBeCloseTo(10 / 11, 6);
    expect(rNmiss.insufficientData).toBe(false);
    expect(rNmiss.lowCoverageWarning).toBe(false);

    expect(rPmiss.dynamicCoverageRate).toBeCloseTo(5 / 8, 6);
    expect(rPmiss.weightedDynamicCoverageRate).toBeCloseTo(5 / 11, 6);
    expect(rPmiss.weightedDynamicCoverageRate).toBeLessThan(MIN_DYNAMIC_COVERAGE);
    expect(rPmiss.insufficientData).toBe(true);

    expect(rFew.comparedCount).toBe(3);
    expect(rFew.comparedCount).toBeLessThan(MIN_COMMON_MEASURES);
    expect(rFew.weightedDynamicCoverageRate).toBeCloseTo(6 / 11, 6);
    expect(rFew.insufficientData).toBe(true);

    // Vérifier lowCoverageWarning entre 50% et 75%
    const cMid = makeCandidate('mid', 'Couverture Moyenne');
    const midPositions = questions.map((q, idx) => makePosition('mid', q.id, idx < 5 ? 2 : null));
    const [rMid] = calculateResults([cMid], themes, questions, midPositions, answers, {});
    expect(rMid.weightedDynamicCoverageRate).toBeCloseTo(5 / 8, 6);
    expect(rMid.weightedDynamicCoverageRate).toBeLessThan(LOW_COVERAGE_THRESHOLD);
    expect(rMid.insufficientData).toBe(false);
    expect(rMid.lowCoverageWarning).toBe(true);
  });

  it('pénalise un candidat 65/100 (60.75) par rapport à un candidat 100/100 (80.0) avec λ=1.0 et PRIOR=0.25', () => {
    const themes = makeThemes(1);
    const questions = Array.from({ length: 100 }, (_, i) => makeQuestion(`q${i + 1}`, i + 1, 't1'));
    const c100 = makeCandidate('c100', 'Complet 100');
    const c65 = makeCandidate('c65', 'Lacunaire 65');

    const answers: UserAnswers = {};
    const positions: CandidatePosition[] = [];
    for (let i = 0; i < 100; i += 1) {
      const qid = `q${i + 1}`;
      answers[qid] = 2;
      // 0.80 exact partout : candidateScore = 1 quand userScore = 2
      positions.push(makePosition('c100', qid, 1));
      positions.push(makePosition('c65', qid, i < 65 ? 1 : null));
    }

    const results = calculateResults([c65, c100], themes, questions, positions, answers, {});
    expect(PRIOR_UNDOCUMENTED).toBe(0.25);
    expect(MISSING_WEIGHT_PENALTY_FACTOR).toBe(1.0);

    const res100 = results[0];
    const res65 = results[1];
    expect(res100.candidate.id).toBe('c100');
    expect(res100.rawProximity).toBeCloseTo(80.0, 6);
    expect(res100.adjustedProximity).toBeCloseTo(80.0, 6);
    expect(res100.proximityBand![0]).toBeCloseTo(80.0, 6);
    expect(res100.proximityBand![1]).toBeCloseTo(80.0, 6);

    expect(res65.candidate.id).toBe('c65');
    expect(res65.rawProximity).toBeCloseTo(80.0, 6);
    const expected65 =
      (100 * (65 * 0.8 + MISSING_WEIGHT_PENALTY_FACTOR * 35 * PRIOR_UNDOCUMENTED)) /
      (65 + MISSING_WEIGHT_PENALTY_FACTOR * 35);
    expect(res65.adjustedProximity).toBeCloseTo(expected65, 6);
    expect(res65.adjustedProximity).toBeCloseTo(60.75, 6);
    expect(res65.proximityBand![0]).toBeCloseTo(52.0, 6);
    expect(res65.proximityBand![1]).toBeCloseTo(87.0, 6);
    expect(res100.adjustedProximity!).toBeGreaterThan(res65.adjustedProximity!);
  });

  it('maintient minPossible <= adjustedProximity <= rawProximity <= maxPossible sur tout r ∈ [0, 1] dans un sous-ensemble', () => {
    const themes = makeThemes(1);
    const questions = Array.from({ length: 10 }, (_, i) => makeQuestion(`q${i + 1}`, i + 1, 't1'));
    const candidate = makeCandidate('c', 'Test Bornes');
    const answers: UserAnswers = Object.fromEntries(questions.map((q) => [q.id, 2]));

    // Différents taux bruts r ∈ {0.0, 0.1, 0.3, 0.8, 1.0} sur 5 documentées + 5 null
    const candidateScoresByR: Array<{ score: ScoreValue; expectedR: number }> = [
      { score: -2, expectedR: 0.0 },
      { score: -1, expectedR: 0.1 },
      { score: 0, expectedR: 0.3 },
      { score: 1, expectedR: 0.8 },
      { score: 2, expectedR: 1.0 },
    ];

    for (const { score, expectedR } of candidateScoresByR) {
      const positions = questions.map((q, idx) =>
        makePosition('c', q.id, idx < 5 ? score : null),
      );
      const [res] = calculateResults([candidate], themes, questions, positions, answers, {});
      const rawPct = expectedR * 100;
      const pEff = Math.min(expectedR, PRIOR_UNDOCUMENTED);
      const expectedAdjusted =
        (100 * (5 * expectedR + MISSING_WEIGHT_PENALTY_FACTOR * 5 * pEff)) /
        (5 + MISSING_WEIGHT_PENALTY_FACTOR * 5);

      expect(res.rawProximity).toBeCloseTo(rawPct, 6);
      expect(res.proximityBand![0]).toBeCloseTo(expectedR * 50, 6);
      expect(res.proximityBand![1]).toBeCloseTo(expectedR * 50 + 50, 6);
      expect(res.adjustedProximity!).toBeCloseTo(expectedAdjusted, 6);
      expect(res.proximityBand![0]).toBeLessThanOrEqual(res.adjustedProximity! + 1e-9);
      expect(res.adjustedProximity!).toBeLessThanOrEqual(res.rawProximity! + 1e-9);
      expect(res.rawProximity!).toBeLessThanOrEqual(res.proximityBand![1] + 1e-9);
    }

    // Cas r = 0.20 (1 vs -1) <= 0.25 -> p_eff = 0.20 -> adjustedProximity = 20.0
    const answersOne = Object.fromEntries(questions.map((q) => [q.id, 1 as ScoreValue]));
    const pos20 = questions.map((q, idx) => makePosition('c', q.id, idx < 5 ? -1 : null));
    const [res20] = calculateResults([candidate], themes, questions, pos20, answersOne, {});
    expect(res20.rawProximity).toBeCloseTo(20, 6);
    expect(res20.proximityBand![0]).toBeCloseTo(10, 6);
    expect(res20.adjustedProximity!).toBeCloseTo(20, 6);
    expect(res20.proximityBand![1]).toBeCloseTo(60, 6);
  });

  it('élimine strictement le null-shielding : remplacer s=0 (contre u=±2) par s=null baisse toujours adjustedProximity dès raw >= 30 %', () => {
    const themes = makeThemes(1);
    const questions = Array.from({ length: 12 }, (_, i) => makeQuestion(`q${i + 1}`, i + 1, 't1'));
    const cZero = makeCandidate('czero', 'Documenté 0');
    const cNull = makeCandidate('cnull', 'Passé en null');

    const baseScorePool: ScoreValue[] = [-2, -1, 0, 1, 2];
    let checkedProfiles = 0;

    for (let trial = 0; trial < 40; trial += 1) {
      const answers: UserAnswers = {};
      const weights: QuestionWeights = {};
      // q12 est toujours u = ±2 avec s = 0 vs s = null
      answers.q12 = trial % 2 === 0 ? 2 : -2;
      if (trial % 4 === 0) weights.q12 = 'priority';

      const zeroPositions: CandidatePosition[] = [];
      const nullPositions: CandidatePosition[] = [];
      for (let i = 0; i < 11; i += 1) {
        const qid = `q${i + 1}`;
        const u = baseScorePool[(trial + i) % 5];
        answers[qid] = u;
        const pick = (trial * 3 + i * 2) % 6;
        const s = pick === 5 ? null : baseScorePool[pick];
        zeroPositions.push(makePosition('czero', qid, s));
        nullPositions.push(makePosition('cnull', qid, s));
      }
      zeroPositions.push(makePosition('czero', 'q12', 0));
      nullPositions.push(makePosition('cnull', 'q12', null));

      for (const weightingMode of ['theme-equal', 'question-weighted'] as const) {
        const [rZero] = calculateResults([cZero], themes, questions, zeroPositions, answers, weights, {
          weightingMode,
        });
        const [rNull] = calculateResults([cNull], themes, questions, nullPositions, answers, weights, {
          weightingMode,
        });

        if ((rZero.rawProximity ?? 0) >= 30 && rZero.comparedCount >= 6) {
          checkedProfiles += 1;
          expect(rZero.adjustedProximity!).toBeGreaterThan(rNull.adjustedProximity!);
        }
      }
    }

    expect(checkedProfiles).toBeGreaterThan(20);
  });
});

describe('Équipondération par thème actif (theme-equal avec u_t & thèmes muets vs question-weighted)', () => {
  it('applique u_t = min(1, n_answered/3) sur thèmes inégaux (9 vs 1 -> 75/25) et 50/50 dès n >= 3 (9 vs 3)', () => {
    const themes = makeThemes(2);
    const questions9v1: Question[] = [
      ...Array.from({ length: 9 }, (_, i) => makeQuestion(`a${i + 1}`, i + 1, 't1')),
      makeQuestion('b1', 10, 't2'),
    ];
    const c = makeCandidate('c', 'Asymétrique');
    const answers9v1: UserAnswers = Object.fromEntries(questions9v1.map((q) => [q.id, 2]));
    const positions9v1: CandidatePosition[] = [
      ...Array.from({ length: 9 }, (_, i) => makePosition('c', `a${i + 1}`, 2)), // 100 % sur t1 (u1 = 1)
      makePosition('c', 'b1', -2), // 0 % sur t2 (u2 = 1/3)
    ];

    const [themeEqual9v1] = calculateResults([c], themes, questions9v1, positions9v1, answers9v1, {}, {
      weightingMode: 'theme-equal',
    });
    expect(themeEqual9v1.rawProximity).toBeCloseTo(75, 6);
    expect(themeEqual9v1.adjustedProximity).toBeCloseTo(75, 6);
    expect(themeEqual9v1.proximityBand).toEqual([75, 75]);

    const [questionWeighted9v1] = calculateResults(
      [c],
      themes,
      questions9v1,
      positions9v1,
      answers9v1,
      {},
      { weightingMode: 'question-weighted' },
    );
    expect(questionWeighted9v1.rawProximity).toBeCloseTo(90, 6);
    expect(questionWeighted9v1.adjustedProximity).toBeCloseTo(90, 6);
    expect(questionWeighted9v1.proximityBand).toEqual([90, 90]);

    // Dès >= 3 questions répondues par thème (9 vs 3), u1 = u2 = 1 -> 50 % exact en theme-equal vs 75 % en question-weighted
    const questions9v3: Question[] = [
      ...Array.from({ length: 9 }, (_, i) => makeQuestion(`a${i + 1}`, i + 1, 't1')),
      makeQuestion('b1', 10, 't2'),
      makeQuestion('b2', 11, 't2'),
      makeQuestion('b3', 12, 't2'),
    ];
    const answers9v3: UserAnswers = Object.fromEntries(questions9v3.map((q) => [q.id, 2]));
    const positions9v3: CandidatePosition[] = [
      ...Array.from({ length: 9 }, (_, i) => makePosition('c', `a${i + 1}`, 2)),
      makePosition('c', 'b1', -2),
      makePosition('c', 'b2', -2),
      makePosition('c', 'b3', -2),
    ];

    const [themeEqual9v3] = calculateResults([c], themes, questions9v3, positions9v3, answers9v3, {}, {
      weightingMode: 'theme-equal',
    });
    expect(themeEqual9v3.rawProximity).toBeCloseTo(50, 6);
    expect(themeEqual9v3.adjustedProximity).toBeCloseTo(50, 6);
    expect(themeEqual9v3.proximityBand).toEqual([50, 50]);

    const [questionWeighted9v3] = calculateResults(
      [c],
      themes,
      questions9v3,
      positions9v3,
      answers9v3,
      {},
      { weightingMode: 'question-weighted' },
    );
    expect(questionWeighted9v3.rawProximity).toBeCloseTo(75, 6);
    expect(questionWeighted9v3.adjustedProximity).toBeCloseTo(75, 6);
  });

  it('applique adj_t = 25, band_t = [0, 100] sur un thème actif muet et pondère par u_t = min(1, n/3)', () => {
    const themes = makeThemes(3);
    const questions: Question[] = [
      ...Array.from({ length: 5 }, (_, i) => makeQuestion(`a${i + 1}`, i + 1, 't1')),
      makeQuestion('b1', 6, 't2'),
      makeQuestion('c1', 7, 't3'), // thème t3 restera non répondu
    ];
    const c = makeCandidate('cand', 'Silence Thématique');
    const answers: UserAnswers = {
      a1: 2,
      a2: 2,
      a3: 2,
      a4: 2,
      a5: 2,
      b1: 2,
      c1: null,
    };
    const positions: CandidatePosition[] = [
      ...[1, 2, 3, 4, 5].map((n) => makePosition('cand', `a${n}`, 2)), // t1: 100%, u1 = 1
      makePosition('cand', 'b1', null), // t2: actif mais 0 documentée, u2 = 1/3, adj_2 = 25
      makePosition('cand', 'c1', 2), // t3: inactif (u === null)
    ];

    const [res] = calculateResults([c], themes, questions, positions, answers, {}, {
      weightingMode: 'theme-equal',
    });

    const t1 = res.byTheme.find((t) => t.themeId === 't1')!;
    const t2 = res.byTheme.find((t) => t.themeId === 't2')!;
    const t3 = res.byTheme.find((t) => t.themeId === 't3')!;

    expect(t1.adjustedProximity).toBe(100);
    expect(t2).toMatchObject({
      rawProximity: null,
      adjustedProximity: 25,
      proximity: 25,
      proximityBand: [0, 100],
      comparedCount: 0,
      answeredInTheme: 1,
    });
    expect(t3).toMatchObject({
      rawProximity: null,
      adjustedProximity: null,
      proximity: null,
      proximityBand: null,
      answeredInTheme: 0,
    });

    // Global theme-equal : U = 1 + 1/3 = 4/3
    // adj = (1*100 + (1/3)*25) / (4/3) = 81.25
    // band = [(1*100 + (1/3)*0)/(4/3), (1*100 + (1/3)*100)/(4/3)] = [75, 100]
    // cov = (1*1 + (1/3)*0)/(4/3) = 0.75
    expect(res.rawProximity).toBeCloseTo(100, 6);
    expect(res.adjustedProximity).toBeCloseTo(81.25, 6);
    expect(res.proximityBand![0]).toBeCloseTo(75, 6);
    expect(res.proximityBand![1]).toBeCloseTo(100, 6);
    expect(res.weightedDynamicCoverageRate).toBeCloseTo(0.75, 6);
    expect(res.manhattanProximity).toBeCloseTo(81.25, 6);
    expect(res.directionalProximity).toBeCloseTo(81.25, 6);

    // Si overall.comparedCount === 0, les métriques globales sont toutes null
    const allNullPositions = questions.map((q) => makePosition('cand', q.id, null));
    const [allNullRes] = calculateResults([c], themes, questions, allNullPositions, answers, {});
    expect(allNullRes.rawProximity).toBeNull();
    expect(allNullRes.adjustedProximity).toBeNull();
    expect(allNullRes.proximityBand).toBeNull();
    expect(allNullRes.manhattanProximity).toBeNull();
    expect(allNullRes.directionalProximity).toBeNull();
    expect(allNullRes.weightedDynamicCoverageRate).toBe(0);
    expect(allNullRes.insufficientData).toBe(true);
  });

  it('vérifie minBand <= adjustedProximity <= maxBand sur 500 distributions partielles et gère le crash-test 1×10 + 5×1 muets', () => {
    const themes = makeThemes(10);
    const questions: Question[] = [];
    for (let t = 0; t < 10; t += 1) {
      for (let k = 0; k < 10; k += 1) {
        questions.push(makeQuestion(`t${t + 1}q${k + 1}`, t * 10 + k + 1, `t${t + 1}`, k < 3));
      }
    }

    // 1. Scénario crash-test : 1 thème × 10 réponses documentées (100%) + 5 thèmes × 1 réponse null chacun
    const crashCand = makeCandidate('crash', 'Crash Test');
    const crashAnswers: UserAnswers = {};
    const crashPositions: CandidatePosition[] = [];
    for (let k = 0; k < 10; k += 1) {
      const qid = `t1q${k + 1}`;
      crashAnswers[qid] = 2;
      crashPositions.push(makePosition('crash', qid, 2));
    }
    for (let t = 2; t <= 6; t += 1) {
      const qid = `t${t}q1`;
      crashAnswers[qid] = 2;
      crashPositions.push(makePosition('crash', qid, null));
    }
    const [crashRes] = calculateResults([crashCand], themes, questions, crashPositions, crashAnswers, {}, {
      weightingMode: 'theme-equal',
    });
    expect(crashRes.comparedCount).toBe(10);
    // U = 1 + 5*(1/3) = 8/3 -> cov = 1 / (8/3) = 0.375 < 0.50 -> insufficientData = true
    expect(crashRes.weightedDynamicCoverageRate).toBeCloseTo(3 / 8, 6);
    expect(crashRes.insufficientData).toBe(true);
    expect(crashRes.proximityBand![0]).toBeCloseTo(37.5, 6);
    expect(crashRes.adjustedProximity!).toBeCloseTo(53.125, 6);
    expect(crashRes.proximityBand![1]).toBeCloseTo(100, 6);
    expect(crashRes.proximityBand![0]).toBeLessThanOrEqual(crashRes.adjustedProximity! + 1e-9);
    expect(crashRes.adjustedProximity!).toBeLessThanOrEqual(crashRes.proximityBand![1] + 1e-9);

    // 2. Scénario thème documenté à 0% (< 25%) + thème muet : p_eff = min(raw/100, 0.25) = 0 -> invariant exact min <= adj <= raw <= max !
    const lowPos = [
      ...Array.from({ length: 5 }, (_, i) => makePosition('crash', `t1q${i + 1}`, -2)),
      makePosition('crash', 't2q1', null),
    ];
    const lowAns: UserAnswers = {
      t1q1: 2,
      t1q2: 2,
      t1q3: 2,
      t1q4: 2,
      t1q5: 2,
      t2q1: 2,
    };
    const [lowRes] = calculateResults([crashCand], themes, questions, lowPos, lowAns, {}, {
      weightingMode: 'theme-equal',
    });
    expect(lowRes.rawProximity).toBeCloseTo(0, 6);
    expect(lowRes.adjustedProximity).toBeCloseTo(0, 6);
    expect(lowRes.proximityBand![0]).toBeCloseTo(0, 6);
    expect(lowRes.proximityBand![1]).toBeCloseTo(25, 6);
    expect(lowRes.proximityBand![0]).toBeLessThanOrEqual(lowRes.adjustedProximity! + 1e-9);
    expect(lowRes.adjustedProximity!).toBeLessThanOrEqual(lowRes.rawProximity! + 1e-9);
    expect(lowRes.rawProximity!).toBeLessThanOrEqual(lowRes.proximityBand![1] + 1e-9);

    // 3. Fuzz déterministe de 500 distributions partielles aléatoires
    const cFuzz = makeCandidate('fuzz', 'Fuzz');
    const scale: ScoreValue[] = [-2, -1, 0, 1, 2];
    let state = 0x13579bdf;
    const nextRand = () => {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      return state / 4294967296;
    };

    for (let trial = 0; trial < 500; trial += 1) {
      const answers: UserAnswers = {};
      const weights: QuestionWeights = {};
      const positions: CandidatePosition[] = [];
      for (const q of questions) {
        if (nextRand() < 0.35) {
          answers[q.id] = scale[Math.floor(nextRand() * 5)];
        }
        const rWeight = nextRand();
        if (rWeight < 0.1) weights[q.id] = 'priority';
        else if (rWeight < 0.15) weights[q.id] = 'redline';

        const docScore = nextRand() < 0.65 ? scale[Math.floor(nextRand() * 5)] : null;
        positions.push(makePosition('fuzz', q.id, docScore));
      }

      const [res] = calculateResults([cFuzz], themes, questions, positions, answers, weights, {
        weightingMode: 'theme-equal',
      });
      if (res.comparedCount > 0) {
        expect(res.proximityBand).not.toBeNull();
        expect(res.adjustedProximity).not.toBeNull();
        expect(res.rawProximity).not.toBeNull();
        expect(res.proximityBand![0]).toBeLessThanOrEqual(res.adjustedProximity! + 1e-9);
        expect(res.adjustedProximity!).toBeLessThanOrEqual(res.rawProximity! + 1e-9);
        expect(res.rawProximity!).toBeLessThanOrEqual(res.proximityBand![1] + 1e-9);
      } else {
        expect(res.adjustedProximity).toBeNull();
        expect(res.proximityBand).toBeNull();
        expect(res.insufficientData).toBe(true);
      }

      for (const th of res.byTheme) {
        if (th.comparedCount > 0 && th.proximityBand !== null && th.adjustedProximity !== null && th.rawProximity !== null) {
          expect(th.proximityBand[0]).toBeLessThanOrEqual(th.adjustedProximity + 1e-9);
          expect(th.adjustedProximity).toBeLessThanOrEqual(th.rawProximity + 1e-9);
          expect(th.rawProximity).toBeLessThanOrEqual(th.proximityBand[1] + 1e-9);
        }
      }
    }
  });
});

describe('Préordre monotone Ligne rouge en 4 strates (0/1/2/3), poids ×2 sans paradoxe & compatibilité ascendante', () => {
  it('ordonne strictement Strate 0 > Strate 1 (s=0) > Strate 2 (s=null) > Strate 3 (u*s<0) et trie chaque strate par score décroissant', () => {
    expect(getImportanceWeight('redline')).toBe(2);
    expect(getImportanceWeight('priority')).toBe(2);
    expect(getImportanceWeight('normal')).toBe(1);

    expect(isRedlineViolation(2, -1)).toBe(true);
    expect(isRedlineViolation(-1, 1)).toBe(true);
    expect(isRedlineViolation(2, 0)).toBe(false);
    expect(isRedlineViolation(-2, 0)).toBe(false);
    expect(isRedlineViolation(1, 0)).toBe(false);
    expect(isRedlineViolation(2, 1)).toBe(false);
    expect(isRedlineViolation(2, null)).toBe(false);

    const themes = makeThemes(1);
    const questions = Array.from({ length: 8 }, (_, i) => makeQuestion(`q${i + 1}`, i + 1, 't1'));
    const answers: UserAnswers = Object.fromEntries(questions.map((q) => [q.id, 2]));
    const weights: QuestionWeights = { q7: 'redline', q8: 'redline' }; // totalWeight = 6×1 + 2×2 = 10

    const cClean = makeCandidate('clean', 'Accord Explicite');
    const cNuanced = makeCandidate('nuanced', 'Nuancé Ligne Rouge');
    const cSilent = makeCandidate('silent', 'Silence Ligne Rouge');
    const cTwoViolHigh = makeCandidate('two-viol-high', '2 Violations 64%');
    const cOneViolLow = makeCandidate('one-viol-low', '1 Violation 23%');

    const finalPositions: CandidatePosition[] = [
      // cClean (Strate 0): 1 sur q1..q8 => 80%
      ...questions.map((q) => makePosition('clean', q.id, 1)),
      // cNuanced (Strate 1): 2 sur q1..q7 (8.0), 0 sur q8 (2×0.3=0.6) => 86% > cClean (80%), mais Strate 1 < Strate 0 !
      ...[1, 2, 3, 4, 5, 6, 7].map((n) => makePosition('nuanced', `q${n}`, 2)),
      makePosition('nuanced', 'q8', 0),
      // cSilent (Strate 2): 2 sur q1..q7 (8.0), null sur q8 (2×0.25=0.5) => 85%, Strate 2 < Strate 1 !
      ...[1, 2, 3, 4, 5, 6, 7].map((n) => makePosition('silent', `q${n}`, 2)),
      makePosition('silent', 'q8', null),
      // cTwoViolHigh (Strate 3): 2 sur q1..q6 (6.0), -1 sur q7 & q8 (4×0.1=0.4) => 64% avec 2 violations
      ...[1, 2, 3, 4, 5, 6].map((n) => makePosition('two-viol-high', `q${n}`, 2)),
      makePosition('two-viol-high', 'q7', -1),
      makePosition('two-viol-high', 'q8', -1),
      // cOneViolLow (Strate 3): q1..q2=+1 (1.6), q3=-1 (0.1), q4..q6=-2 (0), q7=0 (2×0.3=0.6), q8=-2 (0) => 2.3/10 = 23% avec 1 violation
      makePosition('one-viol-low', 'q1', 1),
      makePosition('one-viol-low', 'q2', 1),
      makePosition('one-viol-low', 'q3', -1),
      makePosition('one-viol-low', 'q4', -2),
      makePosition('one-viol-low', 'q5', -2),
      makePosition('one-viol-low', 'q6', -2),
      makePosition('one-viol-low', 'q7', 0),
      makePosition('one-viol-low', 'q8', -2),
    ];

    const strictResults = calculateResults(
      [cOneViolLow, cTwoViolHigh, cSilent, cNuanced, cClean],
      themes,
      questions,
      finalPositions,
      answers,
      weights,
      { redlineStrictMode: 'strict' },
    );

    expect(strictResults.map((r) => r.candidate.id)).toEqual([
      'clean', // Strate 0 (80%) > même si nuanced (86%) et silent (85%) ont un score brut supérieur !
      'nuanced', // Strate 1 (86%, s=0) > Strate 2 (s=null)
      'silent', // Strate 2 (85%, s=null) > Strate 3 (u*s<0)
      'two-viol-high', // Strate 3 (64%, 2 violations, devant one-viol-low à 23%!)
      'one-viol-low', // Strate 3 (23%, 1 violation)
    ]);

    const resClean = strictResults.find((r) => r.candidate.id === 'clean')!;
    const resNuanced = strictResults.find((r) => r.candidate.id === 'nuanced')!;
    const resSilent = strictResults.find((r) => r.candidate.id === 'silent')!;
    const resTwoViol = strictResults.find((r) => r.candidate.id === 'two-viol-high')!;
    const resOneViol = strictResults.find((r) => r.candidate.id === 'one-viol-low')!;

    expect(getRedlineStratum(resClean, 'strict')).toBe(0);
    expect(getRedlineStratum(resNuanced, 'strict')).toBe(1);
    expect(getRedlineStratum(resSilent, 'strict')).toBe(2);
    expect(getRedlineStratum(resTwoViol, 'strict')).toBe(3);
    expect(getRedlineStratum(resOneViol, 'strict')).toBe(3);

    expect(resNuanced.redlineViolations).toHaveLength(0);
    expect(resNuanced.redlineNuanced).toHaveLength(1);
    expect(resNuanced.redlineNuanced[0].questionId).toBe('q8');
    expect(resSilent.redlineUndocumented).toHaveLength(1);
    expect(resTwoViol.redlineViolations).toHaveLength(2);
    expect(resOneViol.redlineViolations).toHaveLength(1);
    expect(resOneViol.adjustedProximity).toBeCloseTo(23.0, 6);
    expect(resTwoViol.adjustedProximity).toBeCloseTo(64.0, 6);

    // Mode documented-only : préordre identique 0 > 1 (s=0) > 2 (s=null) > 3 (u*s<0) (un null ne surclasse jamais un accord ni une nuance)
    const docOnlyResults = sortCandidateResults(strictResults, 'documented-only');
    expect(getRedlineStratum(resClean, 'documented-only')).toBe(0);
    expect(getRedlineStratum(resNuanced, 'documented-only')).toBe(1);
    expect(getRedlineStratum(resSilent, 'documented-only')).toBe(2);
    expect(getRedlineStratum(resTwoViol, 'documented-only')).toBe(3);
    expect(docOnlyResults.map((r) => r.candidate.id)).toEqual([
      'clean',
      'nuanced',
      'silent',
      'two-viol-high',
      'one-viol-low',
    ]);

    // Mode off : tous en Strate 0, tri purement par adjustedProximity (poids ×2 conservé)
    const offResults = sortCandidateResults(strictResults, 'off');
    expect(offResults.every((r) => getRedlineStratum(r, 'off') === 0)).toBe(true);
    expect(offResults.map((r) => r.candidate.id)).toEqual([
      'nuanced', // 86%
      'silent', // 85%
      'clean', // 80%
      'two-viol-high', // 64%
      'one-viol-low', // 23%
    ]);

    // Compatibilité booléenne legacy
    expect(sortCandidateResults(strictResults, true).map((r) => r.candidate.id)).toEqual(
      strictResults.map((r) => r.candidate.id),
    );
    expect(sortCandidateResults(strictResults, false).map((r) => r.candidate.id)).toEqual(
      offResults.map((r) => r.candidate.id),
    );

    const legacyOptOff = calculateResults(
      [cClean, cTwoViolHigh],
      themes,
      questions,
      finalPositions,
      answers,
      weights,
      { relegateRedlines: false },
    );
    expect(legacyOptOff.map((r) => r.candidate.id)).toEqual(['clean', 'two-viol-high']);
  });

  it('garantit score(C, redline) === score(C, priority) sans paradoxe pour tout candidat (dont s = 0 et s = null)', () => {
    const themes = makeThemes(2);
    const questions = [
      ...Array.from({ length: 4 }, (_, i) => makeQuestion(`t1q${i + 1}`, i + 1, 't1')),
      ...Array.from({ length: 4 }, (_, i) => makeQuestion(`t2q${i + 1}`, i + 5, 't2')),
    ];
    const answers: UserAnswers = Object.fromEntries(questions.map((q) => [q.id, 2]));
    const candidates = [
      makeCandidate('agree', 'Accord'),
      makeCandidate('nuance', 'Nuance s=0'),
      makeCandidate('silent', 'Silence s=null'),
      makeCandidate('oppose', 'Opposé s=-2'),
    ];
    const positions: CandidatePosition[] = [
      ...questions.map((q) => makePosition('agree', q.id, 2)),
      ...questions.map((q) => makePosition('nuance', q.id, q.id === 't1q4' ? 0 : 2)),
      ...questions.map((q) => makePosition('silent', q.id, q.id === 't1q4' ? null : 2)),
      ...questions.map((q) => makePosition('oppose', q.id, q.id === 't1q4' ? -2 : 2)),
    ];

    for (const weightingMode of ['theme-equal', 'question-weighted'] as const) {
      const asPriority = calculateResults(
        candidates,
        themes,
        questions,
        positions,
        answers,
        { t1q4: 'priority' },
        { weightingMode, redlineStrictMode: 'off' },
      );
      const asRedline = calculateResults(
        candidates,
        themes,
        questions,
        positions,
        answers,
        { t1q4: 'redline' },
        { weightingMode, redlineStrictMode: 'strict' },
      );

      const priById = new Map(asPriority.map((r) => [r.candidate.id, r]));
      const redById = new Map(asRedline.map((r) => [r.candidate.id, r]));

      for (const c of candidates) {
        const pRes = priById.get(c.id)!;
        const rRes = redById.get(c.id)!;
        expect(rRes.adjustedProximity).toBeCloseTo(pRes.adjustedProximity!, 9);
        expect(rRes.rawProximity).toBeCloseTo(pRes.rawProximity!, 9);
        expect(rRes.proximityBand![0]).toBeCloseTo(pRes.proximityBand![0], 9);
        expect(rRes.proximityBand![1]).toBeCloseTo(pRes.proximityBand![1], 9);
      }
      // Et en redline strict, l'ordre exact des strates est agree (0) > nuance (1) > silent (2) > oppose (3)
      expect(asRedline.map((r) => r.candidate.id)).toEqual(['agree', 'nuance', 'silent', 'oppose']);
    }
  });
});

describe('Exclusion des positions historiques pré-2025 (excludeHistoricalPre2025)', () => {
  it('traite sourceTier=historical_2022_2024 et sourceDate < 2025-01 comme score = null lorsque activé', () => {
    const themes = makeThemes(1);
    const questions = Array.from({ length: 7 }, (_, i) => makeQuestion(`q${i + 1}`, i + 1, 't1'));
    const c = makeCandidate('hist', 'Historique');
    const answers: UserAnswers = Object.fromEntries(questions.map((q) => [q.id, 2]));
    const weights: QuestionWeights = { q6: 'redline', q7: 'redline' };

    const positions: CandidatePosition[] = [
      // 5 positions récentes (>= 2025-01) à +2 (100 %)
      ...[1, 2, 3, 4, 5].map((n) =>
        makePosition('hist', `q${n}`, 2, {
          sourceTier: 'primary_campaign_2027',
          sourceDate: '2026-03',
        }),
      ),
      // q6 : marquée historical_2022_2024 et violation redline (-2)
      makePosition('hist', 'q6', -2, {
        sourceTier: 'historical_2022_2024',
        sourceDate: '2023-09',
      }),
      // q7 : sourceDate < '2025-01' sans sourceTier historical explicite, accord (+2)
      makePosition('hist', 'q7', 2, {
        sourceTier: 'party_platform_or_history',
        sourceDate: '2024-12',
      }),
    ];

    const withHistory = calculateResults([c], themes, questions, positions, answers, weights, {
      excludeHistoricalPre2025: false,
    })[0];
    expect(withHistory.comparedCount).toBe(7);
    expect(withHistory.documentedCount).toBe(7);
    expect(withHistory.redlineViolations).toHaveLength(1);
    expect(withHistory.redlineUndocumented).toHaveLength(0);

    const withoutHistory = calculateResults([c], themes, questions, positions, answers, weights, {
      excludeHistoricalPre2025: true,
    })[0];
    expect(withoutHistory.comparedCount).toBe(5);
    expect(withoutHistory.documentedCount).toBe(5);
    expect(withoutHistory.redlineViolations).toHaveLength(0);
    expect(withoutHistory.redlineUndocumented).toHaveLength(2);
    expect(withoutHistory.rawProximity).toBeCloseTo(100, 6);
    // 5 normal (weight 5, sum 5) + 2 redline null (weight 4, λ=1.0 -> missing 4, prior=0.25) -> (5 + 0.25*4) / 9 = 6 / 9
    expect(withoutHistory.adjustedProximity).toBeCloseTo((6 / 9) * 100, 6);
  });
});

describe('Paliers d’ex-æquo dynamiques (complete-linkage) & sensibilité multi-métriques', () => {
  const makeStubResult = (
    id: string,
    adjustedProximity: number,
    overrides: Partial<CandidateResult> = {},
  ): CandidateResult => ({
    candidate: makeCandidate(id, id.toUpperCase()),
    proximity: adjustedProximity,
    displayProximity: Math.round(adjustedProximity),
    rawProximity: adjustedProximity,
    adjustedProximity,
    proximityBand: [adjustedProximity, adjustedProximity],
    manhattanProximity: adjustedProximity,
    directionalProximity: adjustedProximity,
    rankSensitivityWarning: false,
    comparedCount: 100,
    answeredCount: 100,
    documentedCount: 100,
    comparedWeight: 100,
    answeredWeight: 100,
    weightedDynamicCoverageRate: 1,
    dynamicCoverageRate: 1,
    corpusCoverageRate: 1,
    insufficientData: false,
    lowCoverageWarning: false,
    redlineViolations: [],
    redlineUndocumented: [],
    redlineNuanced: [],
    totalQuestions: 100,
    byTheme: [],
    ...overrides,
  });

  it('calcule computeDynamicTieBandDelta dans [4, 12] et groupe en complete-linkage sans chaînage ni mélange de strates', () => {
    expect(TIE_BAND_POINTS).toBe(5);
    expect(computeDynamicTieBandDelta(100, 0)).toBe(4); // 25/10 = 2.5 -> clamp 4
    expect(computeDynamicTieBandDelta(30, 20)).toBe(8); // round(4.56 + 3.0) = 8
    expect(computeDynamicTieBandDelta(5, 60)).toBe(12); // round(11.18 + 9.0) = 20 -> clamp 12

    // Corpus complet (N=100, bandWidth=0 -> delta=4) sans chaînage glissant
    const ranked = [
      makeStubResult('a', 82),
      makeStubResult('b', 79),
      makeStubResult('c', 78), // 82 - 78 = 4 <= 4 -> palier 1
      makeStubResult('d', 77), // 82 - 77 = 5 > 4 -> palier 2 (même si 78 - 77 = 1 !)
      makeStubResult('e', 76, {
        redlineUndocumented: [
          { questionId: 'q1', questionNumber: 1, statement: 'S1', userScore: 2 },
        ],
      }), // Strate 1 en mode strict, donc palier 3 séparé même si à 1 pt de d (77)
      makeStubResult('f', 74, { insufficientData: true }), // exclu des paliers
    ];

    const strictBands = assignDisplayTieBands(ranked, 'strict');
    expect(strictBands).toHaveLength(3);
    expect(strictBands[0]).toMatchObject({ bandIndex: 1, stratum: 0, leaderScore: 82 });
    expect(strictBands[0].items.map((r) => r.candidate.id)).toEqual(['a', 'b', 'c']);
    expect(strictBands[1]).toMatchObject({ bandIndex: 2, stratum: 0, leaderScore: 77 });
    expect(strictBands[1].items.map((r) => r.candidate.id)).toEqual(['d']);
    expect(strictBands[2]).toMatchObject({ bandIndex: 3, stratum: 2, leaderScore: 76 });
    expect(strictBands[2].items.map((r) => r.candidate.id)).toEqual(['e']);
    expect(countWithinTieBand(ranked, 'strict')).toBe(3);

    // En mode 'off', d (77) et e (76) partagent la strate 0 et fusionnent dans le palier 2 (77 - 76 = 1 <= 4)
    const offBands = assignDisplayTieBands(ranked, 'off');
    expect(offBands).toHaveLength(2);
    expect(offBands[1].items.map((r) => r.candidate.id)).toEqual(['d', 'e']);

    // Avec faible N et large fourchette (N=16, bandWidth=40 -> round(6.25 + 6) = 12), delta élargit le palier à 12 pts
    const wideRanked = [
      makeStubResult('w1', 70, { comparedCount: 16, proximityBand: [40, 80] }),
      makeStubResult('w2', 59, { comparedCount: 16, proximityBand: [35, 75] }), // 70 - 59 = 11 <= 12
      makeStubResult('w3', 57, { comparedCount: 16, proximityBand: [30, 70] }), // 70 - 57 = 13 > 12
    ];
    const wideBands = assignDisplayTieBands(wideRanked, 'strict');
    expect(wideBands).toHaveLength(2);
    expect(wideBands[0].items.map((r) => r.candidate.id)).toEqual(['w1', 'w2']);
    expect(wideBands[1].items.map((r) => r.candidate.id)).toEqual(['w3']);

    // Compatibilité avec 3e argument fixe explicite
    const fixedBands = assignDisplayTieBands(wideRanked, 'strict', 5);
    expect(fixedBands).toHaveLength(2);
    expect(fixedBands[0].items.map((r) => r.candidate.id)).toEqual(['w1']);

    expect(countWithinTieBand([makeStubResult('only-low', 90, { insufficientData: true })])).toBe(0);
  });

  it('déclenche rankSensitivityWarning quand #1 ou le groupe de tête diverge et reste frais après sortCandidateResults', () => {
    // Cas calculé de bout en bout : A est plus proche en matrice (0 vs ±1 = 0.55), B gagne en directionnel strict (1 vs 2 = 1.00)
    const themes = makeThemes(1);
    const questions = Array.from({ length: 6 }, (_, i) => makeQuestion(`q${i + 1}`, i + 1, 't1'));
    const answers: UserAnswers = Object.fromEntries(questions.map((q) => [q.id, 1]));
    const cA = makeCandidate('a', 'Nuancé');
    const cB = makeCandidate('b', 'Directionnel');
    const cC = makeCandidate('c', 'Opposé');

    const positions: CandidatePosition[] = [
      // cA: 5×(0) + 1×(1) => matrice: (5*0.55 + 1)/6 = 62.5%, directionnel: (5*0 + 1)/6 = 16.67%
      ...[1, 2, 3, 4, 5].map((n) => makePosition('a', `q${n}`, 0)),
      makePosition('a', 'q6', 1),
      // cB: 4×(2) + 2×(-1) => matrice: (4*0.8 + 2*0.2)/6 = 60.0%, directionnel: (4*1 + 2*0)/6 = 66.67%
      ...[1, 2, 3, 4].map((n) => makePosition('b', `q${n}`, 2)),
      ...[5, 6].map((n) => makePosition('b', `q${n}`, -1)),
      // cC: -2 partout => 10% matrice, 0% directionnel
      ...questions.map((q) => makePosition('c', q.id, -2)),
    ];

    const divergent = calculateResults([cA, cB, cC], themes, questions, positions, answers, {});
    expect(divergent[0].candidate.id).toBe('a');
    expect(divergent.every((r) => r.rankSensitivityWarning === true)).toBe(true);

    // Cas où tous les classements concordent
    const aligned = sortCandidateResults([
      makeStubResult('x', 90, { manhattanProximity: 92, directionalProximity: 95 }),
      makeStubResult('y', 75, { manhattanProximity: 76, directionalProximity: 70 }),
      makeStubResult('z', 50, { manhattanProximity: 52, directionalProximity: 45 }),
    ]);
    expect(aligned.every((r) => r.rankSensitivityWarning === false)).toBe(true);

    // Fraîcheur sur sortCandidateResults autonome lors d'un changement de mode ligne rouge :
    // En mode 'strict', 'rel' (violator) est relégué en Strate 1 derrière x/y/z -> top 3 concordants -> false.
    // En mode 'off', 'rel' monte #1 en matrice (95) mais pas en directionnel (30) -> divergence -> true !
    const withStratumSwap = [
      makeStubResult('x', 90, { manhattanProximity: 90, directionalProximity: 90 }),
      makeStubResult('y', 75, { manhattanProximity: 75, directionalProximity: 75 }),
      makeStubResult('z', 50, { manhattanProximity: 50, directionalProximity: 50 }),
      makeStubResult('rel', 95, {
        manhattanProximity: 95,
        directionalProximity: 30,
        redlineViolations: [
          {
            questionId: 'q1',
            questionNumber: 1,
            statement: 'S1',
            userScore: 2,
            candidateScore: -1,
            summary: 'v',
          },
        ],
      }),
    ];

    const sortedStrict = sortCandidateResults(withStratumSwap, 'strict');
    expect(sortedStrict[0].candidate.id).toBe('x');
    expect(sortedStrict.every((r) => r.rankSensitivityWarning === false)).toBe(true);

    const sortedOff = sortCandidateResults(sortedStrict, 'off');
    expect(sortedOff[0].candidate.id).toBe('rel');
    expect(sortedOff.every((r) => r.rankSensitivityWarning === true)).toBe(true);
  });
});

describe('Helpers de session (randomisation, extension Express → 100 & opt-in TTL 24h)', () => {
  it('détermine seededShuffle et shouldSwapProCon de manière déterministe et varie selon la graine', () => {
    const items = Array.from({ length: 20 }, (_, i) => `q${i + 1}`);
    const s1a = seededShuffle(items, 12345);
    const s1b = seededShuffle(items, 12345);
    const s2 = seededShuffle(items, 67890);

    expect(s1a).toEqual(s1b);
    expect(s1a).not.toEqual(items);
    expect(s1a).not.toEqual(s2);
    expect([...s1a].sort()).toEqual([...items].sort());

    // shouldSwapProCon est déterministe pour (seed, questionId) et alterne sur un lot de questions
    const swapsSeed1 = items.map((id) => shouldSwapProCon(12345, id));
    expect(swapsSeed1).toEqual(items.map((id) => shouldSwapProCon(12345, id)));
    expect(swapsSeed1.some((v) => v === true)).toBe(true);
    expect(swapsSeed1.some((v) => v === false)).toBe(true);
  });

  it('construit des rondes stratifiées (10 thèmes par tranche de 10) pour express, full direct et extension express → full sans perte', () => {
    const themes = makeThemes(10);
    const corpus100: Question[] = Array.from({ length: 100 }, (_, i) =>
      makeQuestion(`q${i + 1}`, i + 1, themes[i % 10].id, Math.floor(i / 10) < 3),
    );
    const seed = 424242;
    const allThemeIds = new Set(themes.map((t) => t.id));

    const assertTenThemeSlices = (queue: Question[]) => {
      expect(queue.length % 10).toBe(0);
      for (let start = 0; start < queue.length; start += 10) {
        const sliceThemes = queue.slice(start, start + 10).map((q) => q.themeId);
        expect(new Set(sliceThemes)).toEqual(allThemeIds);
      }
    };

    const expressQueue = buildQuestionQueue(corpus100, 'express', seed, false);
    expect(expressQueue).toHaveLength(30);
    expect(expressQueue.every((q) => q.inExpressMode === true)).toBe(true);
    assertTenThemeSlices(expressQueue);
    // Vérifie que l'ordre des thèmes varie entre les rondes (0..9 vs 10..19)
    expect(expressQueue.slice(0, 10).map((q) => q.themeId)).not.toEqual(
      expressQueue.slice(10, 20).map((q) => q.themeId),
    );

    const directFullQueue = buildQuestionQueue(corpus100, 'full', seed, false);
    expect(directFullQueue).toHaveLength(100);
    expect(directFullQueue.slice(0, 30).every((q) => q.inExpressMode === true)).toBe(false);
    assertTenThemeSlices(directFullQueue);

    const extendedQueue = buildQuestionQueue(corpus100, 'full', seed, true);
    expect(extendedQueue).toHaveLength(100);
    // Les 30 premières questions restent exactement expressQueue dans le même ordre
    expect(extendedQueue.slice(0, 30).map((q) => q.id)).toEqual(expressQueue.map((q) => q.id));
    // Les 70 suivantes sont exactement les questions complémentaires en 7 rondes de 10 thèmes
    const complementaryIds = extendedQueue.slice(30).map((q) => q.id);
    expect(complementaryIds).toHaveLength(70);
    expect(extendedQueue.slice(30).every((q) => q.inExpressMode !== true)).toBe(true);
    expect(new Set(extendedQueue.map((q) => q.id)).size).toBe(100);
    assertTenThemeSlices(extendedQueue);
  });

  it('gère le cycle complet Opt-in TTL 24h : zéro écriture par défaut, restauration valide, expiration et purge', () => {
    const storage = createMemoryStorage();
    const t0 = 1_700_000_000_000;

    // 1. Aucun stockage sans saveOptInSession
    expect(loadOptInSession(storage, t0)).toBeNull();
    expect(storage.setCalls).toBe(0);
    expect(storage.store.size).toBe(0);

    // 2. Sauvegarde opt-in + restauration valide dans la fenêtre 24h (86_400_000 ms)
    expect(SESSION_TTL_MS).toBe(86_400_000);
    const session: SessionState = {
      quizMode: 'express',
      extendedFromExpress: false,
      sessionSeed: 98765,
      answers: { q1: 2, q2: 0, q3: null },
      questionWeights: { q1: 'redline', q2: 'normal', q3: 'priority' },
      excludeHistoricalPre2025: true,
      redlineStrictMode: 'documented-only',
      weightingMode: 'question-weighted',
    };

    const saved = saveOptInSession(storage, session, t0);
    expect(saved).not.toBeNull();
    expect(saved!.savedAt).toBe(t0);
    expect(saved!.expiresAt).toBe(t0 + 86_400_000);
    expect(storage.store.has(OPT_IN_STORAGE_KEY)).toBe(true);

    const restoredWithinTtl = loadOptInSession(storage, t0 + 86_400_000 - 1);
    expect(restoredWithinTtl).not.toBeNull();
    expect(restoredWithinTtl!.answers).toEqual({ q1: 2, q2: 0, q3: null });
    // 'normal' est omis lors de la normalisation des poids
    expect(restoredWithinTtl!.questionWeights).toEqual({ q1: 'redline', q3: 'priority' });
    expect(restoredWithinTtl!.redlineStrictMode).toBe('documented-only');

    // Borne exacte expiresAt incluse
    expect(loadOptInSession(storage, t0 + 86_400_000)).not.toBeNull();

    // 3. Expiration après 24h -> retourne null et supprime la clé
    const expired = loadOptInSession(storage, t0 + 86_400_000 + 1);
    expect(expired).toBeNull();
    expect(storage.store.has(OPT_IN_STORAGE_KEY)).toBe(false);

    // 4. JSON corrompu ou structure invalide -> retourne null et supprime la clé
    storage.store.set(OPT_IN_STORAGE_KEY, '{not-valid-json');
    expect(loadOptInSession(storage, t0)).toBeNull();
    expect(storage.store.has(OPT_IN_STORAGE_KEY)).toBe(false);

    storage.store.set(
      OPT_IN_STORAGE_KEY,
      JSON.stringify({ savedAt: t0, expiresAt: t0 + 1000, quizMode: 'invalid' }),
    );
    expect(loadOptInSession(storage, t0)).toBeNull();
    expect(storage.store.has(OPT_IN_STORAGE_KEY)).toBe(false);

    // 5. clearOptInSession supprime immédiatement la clé
    saveOptInSession(storage, session, t0);
    expect(storage.store.has(OPT_IN_STORAGE_KEY)).toBe(true);
    clearOptInSession(storage);
    expect(storage.store.has(OPT_IN_STORAGE_KEY)).toBe(false);
  });
});

describe('Non-régression Express (30) → Complet (100) sans null-shielding', () => {
  it('maintient insufficientData=false dès >= 25 mesures et >= 30% en parcours étendu tout en pénalisant via PRIOR_UNDOCUMENTED=0.25', () => {
    expect(MIN_EXTENDED_COMMON_MEASURES).toBe(25);
    expect(MIN_EXTENDED_COVERAGE).toBe(0.3);

    const themes = makeThemes(1);
    const questions = Array.from({ length: 100 }, (_, i) => makeQuestion(`q${i + 1}`, i + 1, 't1'));
    const answers: UserAnswers = Object.fromEntries(questions.map((q) => [q.id, 2]));

    const c100 = makeCandidate('c100', 'Complet 100');
    const c43 = makeCandidate('c43', 'Étendu 43');
    const c29 = makeCandidate('c29', 'Insuffisant 29');
    const c25 = makeCandidate('c25', 'Insuffisant 25');
    const c24 = makeCandidate('c24', 'Insuffisant 24');
    const cPriorityDrop = makeCandidate('cpdrop', 'Chute Prioritaire');

    const positions: CandidatePosition[] = [
      ...questions.map((q) => makePosition('c100', q.id, 1)),
      ...questions.map((q, idx) => makePosition('c43', q.id, idx < 43 ? 1 : null)),
      ...questions.map((q, idx) => makePosition('c29', q.id, idx < 29 ? 1 : null)),
      ...questions.map((q, idx) => makePosition('c25', q.id, idx < 25 ? 1 : null)),
      ...questions.map((q, idx) => makePosition('c24', q.id, idx < 24 ? 1 : null)),
      // 30 normal questions documented (weight 30), 70 priority questions null -> 30 / (30 + 140) = 17.6% < 30%
      ...questions.map((q, idx) => makePosition('cpdrop', q.id, idx < 30 ? 1 : null)),
    ];

    const standardResults = calculateResults(
      [c100, c43, c29, c25, c24],
      themes,
      questions,
      positions,
      answers,
      {},
    );
    const byId = new Map(standardResults.map((r) => [r.candidate.id, r]));

    const r100 = byId.get('c100')!;
    const r43 = byId.get('c43')!;
    const r29 = byId.get('c29')!;
    const r25 = byId.get('c25')!;
    const r24 = byId.get('c24')!;

    expect(r43.insufficientData).toBe(false);
    expect(r43.lowCoverageWarning).toBe(true);
    expect(r43.rawProximity).toBeCloseTo(80.0, 6);
    // (43*0.8 + 1.0*57*0.25) / (43 + 1.0*57) = 48.65 -> strictement inférieur à r100 (80.0)
    const expected43 =
      (100 * (43 * 0.8 + MISSING_WEIGHT_PENALTY_FACTOR * 57 * PRIOR_UNDOCUMENTED)) /
      (43 + MISSING_WEIGHT_PENALTY_FACTOR * 57);
    expect(r43.adjustedProximity).toBeCloseTo(expected43, 6);
    expect(r43.adjustedProximity).toBeCloseTo(48.65, 6);
    expect(r100.adjustedProximity!).toBeGreaterThan(r43.adjustedProximity!);

    expect(r29.comparedCount).toBe(29);
    expect(r29.weightedDynamicCoverageRate).toBeCloseTo(0.29, 6);
    expect(r29.insufficientData).toBe(true);

    expect(r25.comparedCount).toBe(25);
    expect(r25.weightedDynamicCoverageRate).toBeCloseTo(0.25, 6);
    expect(r25.insufficientData).toBe(true);

    expect(r24.comparedCount).toBe(24);
    expect(r24.insufficientData).toBe(true);

    // Pondération prioritaire sur 70 manquantes -> weightedDynamicCoverageRate < 30% -> insufficientData=true
    const priorityWeights: QuestionWeights = Object.fromEntries(
      questions.slice(30).map((q) => [q.id, 'priority' as const]),
    );
    const [rPriorityDrop] = calculateResults(
      [cPriorityDrop],
      themes,
      questions,
      positions,
      answers,
      priorityWeights,
    );
    expect(rPriorityDrop.comparedCount).toBe(30);
    expect(rPriorityDrop.weightedDynamicCoverageRate).toBeLessThan(MIN_EXTENDED_COVERAGE);
    expect(rPriorityDrop.insufficientData).toBe(true);
  });

  it('garantit sur le corpus réel V3 qu’aucun candidat classé en Express (30) ne devient insufficientData en Complet (100)', () => {
    const candidates = candidatesData as Candidate[];
    const themes = themesData as Theme[];
    const questions = questionsData as Question[];
    const positions = positionsData as CandidatePosition[];

    const expressAnswers: UserAnswers = Object.fromEntries(
      questions.filter((q) => q.inExpressMode).map((q) => [q.id, 1 as ScoreValue]),
    );
    const fullAnswers: UserAnswers = Object.fromEntries(
      questions.map((q) => [q.id, 1 as ScoreValue]),
    );

    for (const excludeHistoricalPre2025 of [false, true]) {
      const expressResults = calculateResults(
        candidates,
        themes,
        questions,
        positions,
        expressAnswers,
        {},
        { excludeHistoricalPre2025 },
      );
      const fullResults = calculateResults(
        candidates,
        themes,
        questions,
        positions,
        fullAnswers,
        {},
        { excludeHistoricalPre2025 },
      );

      const fullById = new Map(fullResults.map((r) => [r.candidate.id, r]));
      for (const expRes of expressResults) {
        if (!expRes.insufficientData) {
          const fullRes = fullById.get(expRes.candidate.id)!;
          expect(
            fullRes.insufficientData,
            `Régression Express -> Complet pour ${expRes.candidate.id} (excludeHistoricalPre2025=${excludeHistoricalPre2025}): Express ${expRes.comparedCount}/30 vs Complet ${fullRes.comparedCount}/100`,
          ).toBe(false);
        }
      }
    }
  });
});

describe('Cohérence des 5 archétypes & invariants bayésiens sur le corpus réel V3', () => {
  const candidates = candidatesData as Candidate[];
  const themes = themesData as Theme[];
  const questions = questionsData as Question[];
  const positions = positionsData as CandidatePosition[];
  const expressQuestions = questions.filter((q) => q.inExpressMode);

  const buildArchetypeAnswers = (
    profile:
      | 'gauche_anticap'
      | 'gauche_socdem_euro'
      | 'centre_eurofed'
      | 'droite_lib_cons'
      | 'droite_nat_souv',
    qs: Question[],
  ): UserAnswers => {
    const answers: UserAnswers = {};
    for (const q of qs) {
      const id = q.id;
      let s: ScoreValue = 0;
      if (profile === 'gauche_anticap') {
        if (q.polarity === 'progressive_interventionist') s = 2;
        else if (q.polarity === 'conservative_liberal') s = -2;
        else {
          const map: Record<string, ScoreValue> = {
            'interdiction-reseaux-sociaux-15ans': 0,
            'revalorisation-salaires-enseignants': 2,
            'integration-ia-ecole': 0,
            'nouveaux-reacteurs-nucleaires': 0,
            'sortie-marche-europeen-electricite': 2,
            'suppression-zfe': 1,
            'renationalisation-autoroutes': 2,
            'interdiction-voile-universite-laicite': 2,
            'ric-toutes-matieres': 1,
            'federalisme-europeen-fin-veto': -2,
            'defense-europeenne-integree-dissuasion': -2,
            'soutien-militaire-ukraine': -2,
            'protectionnisme-clauses-miroirs-buy-european': 1,
          };
          s = map[id] ?? 0;
        }
        if (id === 'emprunt-commun-europeen') s = -1;
      } else if (profile === 'gauche_socdem_euro') {
        if (q.polarity === 'progressive_interventionist') s = 1;
        else if (q.polarity === 'conservative_liberal') s = -1;
        if (
          [
            'smic-hausse-legale',
            'revalorisation-point-indice-fonctionnaires',
            'retablissement-isf',
            'taxe-hauts-patrimoines-100m',
            'taxe-superprofits-rachats-actions',
            'alourdissement-droits-succession-hauts-patrimoines',
            'suppression-aides-entreprises-conditionnees',
            'garantie-autonomie-jeunes-rsa',
            'hausse-moyens-hopital-public',
            'sortie-t2a-hopital',
            'conditionnement-financement-prive-mixite',
            'prix-planchers-agricoles',
            'subventions-publiques-eolien-solaire',
            'interdiction-pesticides-synthese',
            'conditionnalite-ecologique-pac',
            'encadrement-loyers',
            'construction-logements-publics-requisition',
            'regularisation-metiers-tension',
            'voies-legales-immigration-travail',
            'droit-vote-etrangers-locales',
            'scrutin-proportionnel-legislatives',
            'emprunt-commun-europeen',
            'repartition-europeenne-demandeurs-asile',
            'reconnaissance-palestine-ue-israel',
          ].includes(id)
        ) {
          s = 2;
        }
        if (
          [
            'assurance-chomage-duree',
            'moratoire-fiscal-zero-hausse',
            'reduction-depense-publique-100md',
            'reduction-effectifs-fonctionnaires',
            'capitalisation-retraite-obligatoire',
            'gel-prestations-sociales-annee-blanche',
            'maitrise-ondam-franchises-medicales',
            'suppression-carte-scolaire',
            'groupes-niveau-fin-college-unique',
            'suppression-surtranspositions-agricoles',
            'arret-pacte-vert-europeen-ofb',
            'baisse-fiscalite-carburants',
            'abrogation-zan-normes-construction',
            'levee-interdictions-dpe',
            'suppression-droit-du-sol',
            'preference-nationale-aides-sociales',
            'delai-carence-aides-etrangers',
            'suppression-ame-aide-urgence',
            'peines-planchers-automatiques',
            'construction-places-prison',
            'primaute-droit-national-sur-ue',
          ].includes(id)
        ) {
          s = -2;
        }
        if (
          [
            'reduction-temps-travail-32h',
            'abrogation-reforme-retraites-60ans',
            'assemblee-constituante-vie-republique',
          ].includes(id)
        ) {
          s = 0;
        }
        if (id === 'maintien-commandement-otan') s = 1;
        const tmap: Record<string, ScoreValue> = {
          'interdiction-reseaux-sociaux-15ans': 2,
          'revalorisation-salaires-enseignants': 2,
          'integration-ia-ecole': 1,
          'nouveaux-reacteurs-nucleaires': 0,
          'sortie-marche-europeen-electricite': 1,
          'suppression-zfe': -1,
          'renationalisation-autoroutes': 1,
          'interdiction-voile-universite-laicite': 2,
          'ric-toutes-matieres': 1,
          'federalisme-europeen-fin-veto': 2,
          'defense-europeenne-integree-dissuasion': 2,
          'soutien-militaire-ukraine': 2,
          'protectionnisme-clauses-miroirs-buy-european': 2,
        };
        if (id in tmap) s = tmap[id];
      } else if (profile === 'centre_eurofed') {
        if (q.polarity === 'progressive_interventionist') s = -1;
        else if (q.polarity === 'conservative_liberal') s = 1;
        if (
          [
            'baisse-cotisations-salariales',
            'sortie-35h-heures-sup',
            'moratoire-fiscal-zero-hausse',
            'reduction-depense-publique-100md',
            'reduction-effectifs-fonctionnaires',
            'regle-or-constitutionnelle-deficit',
            'suppression-impots-production',
            'capitalisation-retraite-obligatoire',
            'capitalisation-retraite-incitative-jeunes',
            'rsa-heures-activite-obligatoires',
            'maitrise-ondam-franchises-medicales',
            'autonomie-chefs-etablissement-recrutement',
            'accession-propriete-bailleur-prive',
            'autorisation-reconnaissance-faciale-securite',
          ].includes(id)
        ) {
          s = 2;
        }
        if (
          [
            'reduction-temps-travail-32h',
            'retablissement-isf',
            'taxe-hauts-patrimoines-100m',
            'taxe-superprofits-rachats-actions',
            'alourdissement-droits-succession-hauts-patrimoines',
            'abrogation-reforme-retraites-60ans',
            'suppression-parcoursup',
            'prix-planchers-agricoles',
            'fermeture-cra-abrogation-loi-immigration',
            'assemblee-constituante-vie-republique',
          ].includes(id)
        ) {
          s = -2;
        }
        if (
          [
            'moratoire-migratoire-mayotte-outre-mer',
            'suppression-droit-du-sol',
            'delai-carence-aides-etrangers',
            'suppression-ame-aide-urgence',
            'levee-interdictions-dpe',
          ].includes(id)
        ) {
          s = -1;
        }
        if (
          ['preference-nationale-aides-sociales', 'primaute-droit-national-sur-ue'].includes(id)
        ) {
          s = -2;
        }
        if (
          [
            'fin-de-vie-aide-active-mourir',
            'pole-public-production-medicaments',
            'subventions-publiques-eolien-solaire',
          ].includes(id)
        ) {
          s = 1;
        }
        if (id === 'revalorisation-point-indice-fonctionnaires') s = 0;
        if (
          [
            'emprunt-commun-europeen',
            'maintien-commandement-otan',
            'budget-defense-3pourcent',
          ].includes(id)
        ) {
          s = 2;
        }
        const tmap: Record<string, ScoreValue> = {
          'interdiction-reseaux-sociaux-15ans': 2,
          'revalorisation-salaires-enseignants': 2,
          'integration-ia-ecole': 2,
          'nouveaux-reacteurs-nucleaires': 2,
          'sortie-marche-europeen-electricite': -1,
          'suppression-zfe': 0,
          'renationalisation-autoroutes': 0,
          'interdiction-voile-universite-laicite': 1,
          'ric-toutes-matieres': 0,
          'federalisme-europeen-fin-veto': 2,
          'defense-europeenne-integree-dissuasion': 2,
          'soutien-militaire-ukraine': 2,
          'protectionnisme-clauses-miroirs-buy-european': 1,
        };
        if (id in tmap) s = tmap[id];
      } else if (profile === 'droite_lib_cons') {
        if (q.polarity === 'progressive_interventionist') s = -2;
        else if (q.polarity === 'conservative_liberal') s = 2;
        if (['maintien-commandement-otan', 'budget-defense-3pourcent'].includes(id)) s = 2;
        if (id === 'emprunt-commun-europeen') s = -1;
        if (id === 'baisse-fiscalite-carburants') s = 0;
        const tmap: Record<string, ScoreValue> = {
          'interdiction-reseaux-sociaux-15ans': 1,
          'revalorisation-salaires-enseignants': 2,
          'integration-ia-ecole': 1,
          'nouveaux-reacteurs-nucleaires': 2,
          'sortie-marche-europeen-electricite': 0,
          'suppression-zfe': 2,
          'renationalisation-autoroutes': -1,
          'interdiction-voile-universite-laicite': -2,
          'ric-toutes-matieres': 0,
          'federalisme-europeen-fin-veto': -2,
          'defense-europeenne-integree-dissuasion': -1,
          'soutien-militaire-ukraine': 2,
          'protectionnisme-clauses-miroirs-buy-european': 0,
        };
        if (id in tmap) s = tmap[id];
      } else if (profile === 'droite_nat_souv') {
        if (q.polarity === 'progressive_interventionist') s = -2;
        else if (q.polarity === 'conservative_liberal') s = 2;
        if (
          [
            'retablissement-isf',
            'taxe-superprofits-rachats-actions',
            'abrogation-reforme-retraites-60ans',
            'revalorisation-petites-pensions-minimum',
            'hausse-moyens-hopital-public',
            'scrutin-proportionnel-legislatives',
          ].includes(id)
        ) {
          s = 1;
        }
        if (
          [
            'report-age-retraite-65ans',
            'gel-prestations-sociales-annee-blanche',
            'maintien-commandement-otan',
            'emprunt-commun-europeen',
            'repartition-europeenne-demandeurs-asile',
          ].includes(id)
        ) {
          s = -2;
        }
        if (
          [
            'moratoire-migratoire-mayotte-outre-mer',
            'suppression-droit-du-sol',
            'preference-nationale-aides-sociales',
            'delai-carence-aides-etrangers',
            'suppression-ame-aide-urgence',
            'suspension-durcissement-regroupement-familial',
            'peines-planchers-automatiques',
            'construction-places-prison',
            'majorite-penale-16ans-mineurs',
            'recrutement-magistrats-greffiers-delais',
            'primaute-droit-national-sur-ue',
            'budget-defense-3pourcent',
          ].includes(id)
        ) {
          s = 2;
        }
        const tmap: Record<string, ScoreValue> = {
          'interdiction-reseaux-sociaux-15ans': 1,
          'revalorisation-salaires-enseignants': 2,
          'integration-ia-ecole': -1,
          'nouveaux-reacteurs-nucleaires': 2,
          'sortie-marche-europeen-electricite': 2,
          'suppression-zfe': 2,
          'renationalisation-autoroutes': 2,
          'interdiction-voile-universite-laicite': -2,
          'ric-toutes-matieres': 2,
          'federalisme-europeen-fin-veto': -2,
          'defense-europeenne-integree-dissuasion': -2,
          'soutien-militaire-ukraine': -2,
          'protectionnisme-clauses-miroirs-buy-european': 2,
        };
        if (id in tmap) s = tmap[id];
      }
      answers[q.id] = s;
    }
    return answers;
  };

  it('garantit minPossible <= adjustedProximity <= rawProximity <= maxPossible sur tout le corpus réel dans tous les modes', () => {
    for (const qs of [expressQuestions, questions]) {
      const answers = buildArchetypeAnswers('gauche_socdem_euro', qs);
      for (const weightingMode of ['theme-equal', 'question-weighted'] as const) {
        const results = calculateResults(candidates, themes, questions, positions, answers, {}, {
          weightingMode,
        });
        for (const r of results) {
          if (r.rawProximity !== null && r.adjustedProximity !== null && r.proximityBand !== null) {
            expect(r.proximityBand[0]).toBeLessThanOrEqual(r.adjustedProximity + 1e-9);
            expect(r.adjustedProximity).toBeLessThanOrEqual(r.rawProximity + 1e-9);
            expect(r.rawProximity).toBeLessThanOrEqual(r.proximityBand[1] + 1e-9);
          }
        }
      }
    }
  });

  it('classe les 5 archétypes (et le profil documenté de Raphaël Glucksmann) de manière cohérente en Express 30 et Complet 100', () => {
    const posMap = new Map(positions.map((p) => [`${p.candidateId}::${p.questionId}`, p]));

    for (const qs of [expressQuestions, questions]) {
      // 0. Profil documenté exact de Raphaël Glucksmann -> #1 en Express 30 et Complet 100
      const gluckOwnAnswers: UserAnswers = {};
      for (const q of qs) {
        const pos = posMap.get(`raphael-glucksmann::${q.id}`);
        if (pos && pos.score !== null) gluckOwnAnswers[q.id] = pos.score;
      }
      const gluckOwnRes = calculateResults(candidates, themes, questions, positions, gluckOwnAnswers);
      expect(gluckOwnRes[0].candidate.id).toBe('raphael-glucksmann');

      // 1. Gauche anticapitaliste / rupture -> Top 3 Mélenchon/Arthaud/Roussel, Flop 2 droite libérale/identitaire
      const p1 = calculateResults(
        candidates,
        themes,
        questions,
        positions,
        buildArchetypeAnswers('gauche_anticap', qs),
      );
      expect(new Set(p1.slice(0, 3).map((r) => r.candidate.id))).toEqual(
        new Set(['jean-luc-melenchon', 'nathalie-arthaud', 'fabien-roussel']),
      );
      expect(
        p1.slice(-2).every((r) => ['david-lisnard', 'bruno-retailleau', 'eric-zemmour'].includes(r.candidate.id)),
      ).toBe(true);

      // 2. Gauche sociale-démocrate écologiste pro-européenne -> Raphaël Glucksmann #1 en proximité brute documentée (et bloc de gauche Top 4 en score ajusté anti-null-shielding après purge des imputations PS croisées)
      const p2 = calculateResults(
        candidates,
        themes,
        questions,
        positions,
        buildArchetypeAnswers('gauche_socdem_euro', qs),
      );
      const p2ByRaw = [...p2].sort((a, b) => (b.rawProximity ?? -1) - (a.rawProximity ?? -1));
      expect(p2ByRaw[0].candidate.id).toBe('raphael-glucksmann');
      expect(p2.slice(0, 4).map((r) => r.candidate.id)).toContain('raphael-glucksmann');
      expect(
        new Set(p2.slice(0, 4).map((r) => r.candidate.id)),
      ).toEqual(
        new Set(['raphael-glucksmann', 'fabien-roussel', 'jean-luc-melenchon', 'nathalie-arthaud']),
      );

      // 3. Centre / Bloc central euro-fédéraliste -> Gabriel Attal #1
      const p3 = calculateResults(
        candidates,
        themes,
        questions,
        positions,
        buildArchetypeAnswers('centre_eurofed', qs),
      );
      expect(p3[0].candidate.id).toBe('gabriel-attal');
      expect(new Set(p3.slice(-2).map((r) => r.candidate.id))).toEqual(
        new Set(['nathalie-arthaud', 'jean-luc-melenchon']),
      );

      // 4. Droite libérale-conservatrice -> Retailleau & Lisnard Top 2, Arthaud & Mélenchon Flop 2
      const p4 = calculateResults(
        candidates,
        themes,
        questions,
        positions,
        buildArchetypeAnswers('droite_lib_cons', qs),
      );
      expect(new Set(p4.slice(0, 2).map((r) => r.candidate.id))).toEqual(
        new Set(['bruno-retailleau', 'david-lisnard']),
      );
      expect(new Set(p4.slice(-2).map((r) => r.candidate.id))).toEqual(
        new Set(['nathalie-arthaud', 'jean-luc-melenchon']),
      );

      // 5. Droite nationale souverainiste -> Marine Le Pen et Nicolas Dupont-Aignan devancent David Lisnard et figurent dans le peloton de tête (Top 3)
      const p5 = calculateResults(
        candidates,
        themes,
        questions,
        positions,
        buildArchetypeAnswers('droite_nat_souv', qs),
      );
      const p5Rank = new Map(p5.map((r, idx) => [r.candidate.id, idx]));
      expect(p5Rank.get('marine-le-pen')!).toBeLessThan(p5Rank.get('david-lisnard')!);
      expect(p5Rank.get('nicolas-dupont-aignan')!).toBeLessThan(p5Rank.get('david-lisnard')!);
      expect(Math.min(p5Rank.get('marine-le-pen')!, p5Rank.get('nicolas-dupont-aignan')!)).toBeLessThan(3);
    }
  });
});

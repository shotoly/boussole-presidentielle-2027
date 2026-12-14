import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import themesData from '../data/themes.json';
import questionsData from '../data/questions.json';
import candidatesData from '../data/candidates.json';
import positionsData from '../data/positions.json';
import {
  AGREEMENT_MATRIX,
  calculateResults,
  computePairAgreement,
  getAgreementKind,
  isRedlineViolation,
  sortCandidateResults,
} from './scoring';
import type {
  Candidate,
  CandidatePosition,
  Question,
  QuestionWeights,
  ScoreValue,
  Theme,
  UserAnswers,
} from '../types/election';

const themes = themesData as Theme[];
const questions = questionsData as Question[];
const candidates = candidatesData as Candidate[];
const positions = positionsData as CandidatePosition[];

const FORBIDDEN_DOMAINS = [
  'swipetonvote.fr',
  'votons-2027.fr',
  'monvote2027.fr',
  'quizz-du-berger.com',
  'boussolepolitique.fr',
  'ifrap.org',
  'carriva.fr',
  'barometre-2027.fr',
  'civiqo.fr',
  'poligraph.fr',
];

const miniThemes: Theme[] = [
  { id: 't1', label: 'Axe 1', shortLabel: 'A1', description: '' },
  { id: 't2', label: 'Axe 2', shortLabel: 'A2', description: '' },
];

const miniQuestions: Question[] = [
  {
    id: 'q1',
    number: 1,
    themeId: 't1',
    statement: 'Q1',
    help: { context: 'c', pro: 'p', con: 'c' },
  },
  {
    id: 'q2',
    number: 2,
    themeId: 't1',
    statement: 'Q2',
    help: { context: 'c', pro: 'p', con: 'c' },
  },
  {
    id: 'q3',
    number: 3,
    themeId: 't2',
    statement: 'Q3',
    help: { context: 'c', pro: 'p', con: 'c' },
  },
  {
    id: 'q4',
    number: 4,
    themeId: 't2',
    statement: 'Q4',
    help: { context: 'c', pro: 'p', con: 'c' },
  },
  {
    id: 'q5',
    number: 5,
    themeId: 't2',
    statement: 'Q5',
    help: { context: 'c', pro: 'p', con: 'c' },
  },
  {
    id: 'q6',
    number: 6,
    themeId: 't2',
    statement: 'Q6',
    help: { context: 'c', pro: 'p', con: 'c' },
  },
];

const makeMiniCandidate = (id: string, name: string): Candidate => ({
  id,
  name,
  party: `Parti ${id}`,
  family: `Famille ${id}`,
  programStatus: 'Test',
  photoUrl: `/candidates/${id}.jpg`,
  photoCredit: 'Test',
  photoSourceUrl: 'https://commons.wikimedia.org/wiki/File:Test.jpg',
  mainSourceLabel: 'Source',
  mainSourceUrl: 'https://example.org/test',
});

describe('Matrice d’accord 5×5, couverture dynamique et veto Ligne rouge', () => {
  it('respecte exactement les valeurs de la matrice symétrique 5×5 et distingue 0 de null', () => {
    expect(AGREEMENT_MATRIX[0][0]).toBe(1.0);
    expect(computePairAgreement(0, 0)).toBe(1.0);
    expect(computePairAgreement(1, 0)).toBe(0.65);
    expect(computePairAgreement(0, -1)).toBe(0.65);
    expect(computePairAgreement(2, 0)).toBe(0.4);
    expect(computePairAgreement(0, -2)).toBe(0.4);
    expect(computePairAgreement(2, 1)).toBe(0.8);
    expect(computePairAgreement(-2, -1)).toBe(0.8);
    expect(computePairAgreement(1, -1)).toBe(0.2);
    expect(computePairAgreement(2, -1)).toBe(0.1);
    expect(computePairAgreement(-2, 1)).toBe(0.1);
    expect(computePairAgreement(2, -2)).toBe(0.0);

    // Passer (null) est exclu contrairement à 0 (intermédiaire)
    expect(computePairAgreement(null, 2)).toBeNull();
    expect(computePairAgreement(null, 0)).toBeNull();
    expect(computePairAgreement(0, null)).toBeNull();

    // Symétrie complète de la matrice
    const levels: ScoreValue[] = [-2, -1, 0, 1, 2];
    for (const u of levels) {
      for (const s of levels) {
        expect(computePairAgreement(u, s)).toBe(computePairAgreement(s, u));
        expect(computePairAgreement(u, s)).toBe(computePairAgreement(-u as ScoreValue, -s as ScoreValue));
      }
    }
  });

  it('inclut les réponses intermédiaires 0 dans le calcul (ex. 0 partout favorise les positions modérées/intermédiaires)', () => {
    const neutralAnswers: UserAnswers = {};
    for (const q of questions) {
      neutralAnswers[q.id] = 0;
    }

    const results = calculateResults(candidates, themes, questions, positions, neutralAnswers, {});
    for (const res of results) {
      expect(res.answeredCount).toBe(24);
      expect(res.comparedCount).toBe(res.documentedCount);
      expect(res.proximity).not.toBeNull();
      expect(res.proximity!).toBeGreaterThanOrEqual(40);
      expect(res.proximity!).toBeLessThanOrEqual(100);
    }
  });

  it('exclut du podium un candidat ayant < 50 % de couverture dynamique ou < 5 mesures communes', () => {
    const cFull = makeMiniCandidate('full', 'Candidat Complet');
    const cLow = makeMiniCandidate('low', 'Candidat Lacunaire');
    const miniPos: CandidatePosition[] = [
      // cFull : 5/6 communes (83 %) à 0.80 -> score 80 %
      { candidateId: 'full', questionId: 'q1', score: 1, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'full', questionId: 'q2', score: 1, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'full', questionId: 'q3', score: 1, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'full', questionId: 'q4', score: 1, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'full', questionId: 'q5', score: 1, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'full', questionId: 'q6', score: null, summary: 'nd', sourceLabel: null, sourceUrl: null },
      // cLow : 2/6 communes (33 % < 50 %) à 1.00 -> score 100 % mais insufficientData = true !
      { candidateId: 'low', questionId: 'q1', score: 2, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'low', questionId: 'q2', score: 2, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'low', questionId: 'q3', score: null, summary: 'nd', sourceLabel: null, sourceUrl: null },
      { candidateId: 'low', questionId: 'q4', score: null, summary: 'nd', sourceLabel: null, sourceUrl: null },
      { candidateId: 'low', questionId: 'q5', score: null, summary: 'nd', sourceLabel: null, sourceUrl: null },
      { candidateId: 'low', questionId: 'q6', score: null, summary: 'nd', sourceLabel: null, sourceUrl: null },
    ];
    const answers: UserAnswers = { q1: 2, q2: 2, q3: 2, q4: 2, q5: 2, q6: 2 };

    const results = calculateResults([cLow, cFull], miniThemes, miniQuestions, miniPos, answers, {});
    expect(results[0].candidate.id).toBe('full');
    expect(results[0].insufficientData).toBe(false);

    expect(results[1].candidate.id).toBe('low');
    expect(results[1].insufficientData).toBe(true);
    expect(results[1].dynamicCoverageRate).toBeCloseTo(2 / 6, 6);
  });

  it('déclenche une alerte Ligne rouge pour u * s < 0 ou (|u| === 2 && s === 0), gère s === null et relègue sur option', () => {
    expect(isRedlineViolation(2, -1)).toBe(true);
    expect(isRedlineViolation(2, 0)).toBe(true);
    expect(isRedlineViolation(-2, 0)).toBe(true);
    expect(isRedlineViolation(1, 0)).toBe(false);
    expect(isRedlineViolation(2, 1)).toBe(false);
    expect(isRedlineViolation(2, null)).toBe(false);

    const cClean = makeMiniCandidate('clean', 'Candidat Respectueux');
    const cViolator = makeMiniCandidate('violator', 'Candidat Ligne Rouge');
    const miniPos: CandidatePosition[] = [
      // cClean : 76 % de proximité, aucune ligne rouge violée, mais q6 non documentée
      { candidateId: 'clean', questionId: 'q1', score: 1, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'clean', questionId: 'q2', score: 1, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'clean', questionId: 'q3', score: 1, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'clean', questionId: 'q4', score: 1, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'clean', questionId: 'q5', score: 1, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'clean', questionId: 'q6', score: null, summary: 'nd', sourceLabel: null, sourceUrl: null },
      // cViolator : 100 % sur 5 questions mais s = 0 sur q6 (ligne rouge avec u = +2) -> score > cClean mais relégué !
      { candidateId: 'violator', questionId: 'q1', score: 2, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'violator', questionId: 'q2', score: 2, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'violator', questionId: 'q3', score: 2, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'violator', questionId: 'q4', score: 2, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'violator', questionId: 'q5', score: 2, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'violator', questionId: 'q6', score: 0, summary: 'Position médiane', sourceLabel: 'l', sourceUrl: 'https://example.org' },
    ];
    const answers: UserAnswers = { q1: 2, q2: 2, q3: 2, q4: 2, q5: 2, q6: 2 };
    const weights: QuestionWeights = { q6: 'redline' };

    // Avec relégation activée (défaut)
    const relegated = calculateResults(
      [cViolator, cClean],
      miniThemes,
      miniQuestions,
      miniPos,
      answers,
      weights,
    );
    expect(relegated[0].candidate.id).toBe('clean');
    expect(relegated[0].redlineViolations).toHaveLength(0);
    expect(relegated[0].redlineUndocumented).toHaveLength(1);
    expect(relegated[0].redlineUndocumented[0].questionId).toBe('q6');

    expect(relegated[1].candidate.id).toBe('violator');
    expect(relegated[1].redlineViolations).toHaveLength(1);
    expect(relegated[1].redlineViolations[0].candidateScore).toBe(0);

    // Sans relégation (interrupteur décoché) : cViolator repasse #1 grâce à son score supérieur
    const unrelegated = sortCandidateResults(relegated, false);
    expect(unrelegated[0].candidate.id).toBe('violator');
    expect(unrelegated[1].candidate.id).toBe('clean');
  });

  it('résiste au biais d’acquiescement : répondre +1 partout ne favorise pas un seul camp', () => {
    const acquiescenceAnswers: UserAnswers = {};
    for (const q of questions) {
      acquiescenceAnswers[q.id] = 1;
    }

    const results = calculateResults(
      candidates,
      themes,
      questions,
      positions,
      acquiescenceAnswers,
      {},
    );

    const leftIds = new Set(['nathalie-arthaud', 'jean-luc-melenchon', 'fabien-roussel', 'raphael-glucksmann']);
    const rightIds = new Set(['david-lisnard', 'bruno-retailleau', 'nicolas-dupont-aignan', 'marine-le-pen', 'eric-zemmour']);

    const avg = (ids: Set<string>) => {
      const subset = results.filter((r) => ids.has(r.candidate.id));
      return subset.reduce((acc, r) => acc + (r.proximity ?? 0), 0) / subset.length;
    };

    expect(Math.abs(avg(leftIds) - avg(rightIds))).toBeLessThan(10);
    const topFamilies = new Set(results.slice(0, 5).map((r) => r.candidate.family));
    expect(topFamilies.size).toBeGreaterThanOrEqual(3);
  });

  it('corrige la monotonie de Nathalie Arthaud sur Q2 (impôt hauts patrimoines = +2)', () => {
    const arthaudQ2 = positions.find(
      (p) => p.candidateId === 'nathalie-arthaud' && p.questionId === 'impot-hauts-patrimoines',
    );
    expect(arthaudQ2?.score).toBe(2);
    expect(computePairAgreement(-2, arthaudQ2!.score)).toBe(0.0);
  });

  it('maintient tous les scores strictement bornés dans [0, 100] sans NaN sur 50 profils variés', () => {
    const scale: ScoreValue[] = [-2, -1, 0, 1, 2];
    for (let trial = 0; trial < 50; trial += 1) {
      const answers: UserAnswers = {};
      const weights: QuestionWeights = {};
      for (let i = 0; i < questions.length; i += 1) {
        const pick = (trial * 7 + i * 3) % 6;
        answers[questions[i].id] = pick === 5 ? null : scale[pick];
        if (i % 7 === trial % 7) weights[questions[i].id] = 'priority';
        if (i % 11 === trial % 11) weights[questions[i].id] = 'redline';
      }

      const results = calculateResults(candidates, themes, questions, positions, answers, weights);
      for (const res of results) {
        if (res.proximity !== null) {
          expect(res.proximity).toBeGreaterThanOrEqual(0);
          expect(res.proximity).toBeLessThanOrEqual(100);
          expect(Number.isNaN(res.proximity)).toBe(false);
        }
      }
    }
  });

  it('qualifie correctement les accords', () => {
    expect(getAgreementKind(2, 2)).toBe('accord-fort');
    expect(getAgreementKind(1, 2)).toBe('accord');
    expect(getAgreementKind(2, 0)).toBe('nuance');
    expect(getAgreementKind(0, 2)).toBe('nuance');
    expect(getAgreementKind(1, -1)).toBe('desaccord');
    expect(getAgreementKind(2, -2)).toBe('desaccord-fort');
    expect(getAgreementKind(2, null)).toBe('non-documente');
    expect(getAgreementKind(null, 2)).toBe('passe');
  });
});

describe('Intégrité documentaire V2.1, dédoublonnage Q13 et séparation Logement/Immigration', () => {
  it('contient 8 thèmes (Logement séparé d’Immigration), 24 questions dont Q13 renouvelables, 12 candidats et 288 positions (253 documentées + 35 null)', () => {
    expect(themes).toHaveLength(8);
    expect(themes.some((t) => t.id === 'logement')).toBe(true);
    expect(themes.some((t) => t.id === 'immigration-nationalite')).toBe(true);

    expect(questions).toHaveLength(24);
    expect(questions[12].id).toBe('soutien-energies-renouvelables');
    expect(questions[15].themeId).toBe('logement');
    expect(questions[16].themeId).toBe('immigration-nationalite');

    expect(candidates).toHaveLength(12);
    expect(positions).toHaveLength(288);
    expect(positions.filter((p) => p.score !== null)).toHaveLength(253);
    expect(positions.filter((p) => p.score === null)).toHaveLength(35);

    for (let i = 0; i < questions.length; i += 1) {
      expect(questions[i].number).toBe(i + 1);
      expect(themes.some((t) => t.id === questions[i].themeId)).toBe(true);
    }
  });

  it('ne contient aucune occurrence des scories 2050221 ou 11393 dans src/data/*.json', () => {
    const dataDir = path.resolve(process.cwd(), 'src', 'data');
    for (const file of fs.readdirSync(dataDir)) {
      if (!file.endsWith('.json')) continue;
      const raw = fs.readFileSync(path.join(dataDir, file), 'utf-8');
      expect(raw).not.toContain('2050221');
      expect(raw).not.toContain('11393');
    }
  });

  it('vérifie la symétrie (±15 %) des 24 blocs help (context, pro, con)', () => {
    for (const q of questions) {
      expect(q.help.context.trim().length).toBeGreaterThan(40);
      expect(q.help.pro.trim().length).toBeGreaterThan(40);
      expect(q.help.con.trim().length).toBeGreaterThan(40);
      const maxLen = Math.max(q.help.pro.length, q.help.con.length);
      const relDiff = Math.abs(q.help.pro.length - q.help.con.length) / maxLen;
      expect(relDiff).toBeLessThanOrEqual(0.15);
    }
  });

  it('vérifie que 100 % des URLs proviennent verbatim de docs/programmes-2027-primaires.md et zéro domaine interdit', () => {
    const primaryDocPath = path.resolve(process.cwd(), 'docs', 'programmes-2027-primaires.md');
    const primaryDoc = fs.readFileSync(primaryDocPath, 'utf-8');

    const assertPrimaryUrl = (url: string, label: string) => {
      expect(url, `URL invalide pour ${label}: ${url}`).toMatch(/^https?:\/\/\S+$/);
      expect(url).not.toContain('](');
      for (const forbidden of FORBIDDEN_DOMAINS) {
        expect(url.toLowerCase()).not.toContain(forbidden);
      }
      expect(
        primaryDoc.includes(url),
        `URL absente de docs/programmes-2027-primaires.md pour ${label}: ${url}`,
      ).toBe(true);
    };

    for (const candidate of candidates) {
      assertPrimaryUrl(candidate.mainSourceUrl, `candidate:${candidate.id}`);
    }

    const seen = new Set<string>();
    const candidateIds = new Set(candidates.map((c) => c.id));
    const questionIds = new Set(questions.map((q) => q.id));

    for (const pos of positions) {
      expect(candidateIds.has(pos.candidateId)).toBe(true);
      expect(questionIds.has(pos.questionId)).toBe(true);
      const key = `${pos.candidateId}::${pos.questionId}`;
      expect(seen.has(key)).toBe(false);
      seen.add(key);

      if (pos.score !== null) {
        expect(pos.sourceLabel).toBeTruthy();
        expect(pos.sourceUrl).toBeTruthy();
        assertPrimaryUrl(pos.sourceUrl!, `${pos.candidateId}/${pos.questionId}`);
      } else {
        expect(pos.sourceLabel).toBeNull();
        expect(pos.sourceUrl).toBeNull();
      }
    }
  });

  it('vérifie la présence des 12 portraits locaux et crédits Wikimedia Commons', () => {
    for (const candidate of candidates) {
      expect(candidate.photoUrl).toMatch(/^\/candidates\/[a-z-]+\.jpg$/);
      expect(candidate.photoCredit.trim().length).toBeGreaterThan(5);
      expect(candidate.photoSourceUrl).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
      const localFile = path.resolve(
        process.cwd(),
        'public',
        candidate.photoUrl.replace(/^\//, ''),
      );
      expect(fs.existsSync(localFile)).toBe(true);
    }
  });
});

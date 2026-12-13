import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import themesData from '../data/themes.json';
import questionsData from '../data/questions.json';
import candidatesData from '../data/candidates.json';
import positionsData from '../data/positions.json';
import {
  calculateResults,
  getAgreementKind,
  isValidScore,
} from './scoring';
import type {
  Candidate,
  CandidatePosition,
  Question,
  ScoreValue,
  Theme,
  UserAnswers,
} from '../types/election';

const themes = themesData as Theme[];
const questions = questionsData as Question[];
const candidates = candidatesData as Candidate[];
const positions = positionsData as CandidatePosition[];

const miniThemes: Theme[] = [
  { id: 't1', label: 'Thème 1', shortLabel: 'T1', description: '' },
  { id: 't2', label: 'Thème 2', shortLabel: 'T2', description: '' },
];

const miniQuestions: Question[] = [
  { id: 'q1', themeId: 't1', statement: 'Q1', context: '' },
  { id: 'q2', themeId: 't1', statement: 'Q2', context: '' },
  { id: 'q3', themeId: 't2', statement: 'Q3', context: '' },
  { id: 'q4', themeId: 't2', statement: 'Q4', context: '' },
];

const miniCandidates: Candidate[] = [
  {
    id: 'c1',
    name: 'Candidat A',
    party: 'Parti A',
    family: 'Famille A',
    programStatus: 'Complet',
    mainSourceLabel: 'Source A',
    mainSourceUrl: 'https://example.org/a',
    photoUrl: '/candidates/a.jpg',
    photoCredit: 'Test A',
    photoSourceUrl: 'https://commons.wikimedia.org/wiki/File:A.jpg',
  },
  {
    id: 'c2',
    name: 'Candidat B',
    party: 'Parti B',
    family: 'Famille B',
    programStatus: 'Partiel',
    mainSourceLabel: 'Source B',
    mainSourceUrl: 'https://example.org/b',
    photoUrl: '/candidates/b.jpg',
    photoCredit: 'Test B',
    photoSourceUrl: 'https://commons.wikimedia.org/wiki/File:B.jpg',
  },
];

describe('Moteur de calcul Manhattan normalisé', () => {
  it('retourne 100 % en cas d’accord parfait et 0 % en cas d’opposition totale', () => {
    const miniPositions: CandidatePosition[] = [
      { candidateId: 'c1', questionId: 'q1', score: 2, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'c1', questionId: 'q2', score: -2, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'c1', questionId: 'q3', score: 1, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'c1', questionId: 'q4', score: -1, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'c2', questionId: 'q1', score: -2, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'c2', questionId: 'q2', score: 2, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'c2', questionId: 'q3', score: -2, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'c2', questionId: 'q4', score: 2, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
    ];

    const answers: UserAnswers = { q1: 2, q2: -2, q3: 1, q4: -1 };
    const results = calculateResults(miniCandidates, miniThemes, miniQuestions, miniPositions, answers, {});

    expect(results[0].candidate.id).toBe('c1');
    expect(results[0].proximity).toBe(100);
    expect(results[0].displayProximity).toBe(100);
    expect(results[0].comparedCount).toBe(4);

    // Opposition totale sur toutes les questions (-2 vs +2)
    const extremeAnswers: UserAnswers = { q1: 2, q2: -2, q3: 2, q4: -2 };
    const resExtreme = calculateResults(miniCandidates, miniThemes, miniQuestions, miniPositions, extremeAnswers, {});
    const c2 = resExtreme.find((r) => r.candidate.id === 'c2');
    expect(c2?.proximity).toBe(0);
    expect(c2?.displayProximity).toBe(0);
  });

  it('applique correctement la pondération ×2 sur les thèmes prioritaires', () => {
    const miniPositions: CandidatePosition[] = [
      // Sur t1 : accord total (distance 0)
      { candidateId: 'c1', questionId: 'q1', score: 2, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'c1', questionId: 'q2', score: 2, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      // Sur t2 : opposition totale (distance 4 par question)
      { candidateId: 'c1', questionId: 'q3', score: -2, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'c1', questionId: 'q4', score: -2, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
    ];
    const answers: UserAnswers = { q1: 2, q2: 2, q3: 2, q4: 2 };

    // Sans pondération : distance = 0 + 0 + 4 + 4 = 8, max = 16 -> 50 %
    const unweighted = calculateResults([miniCandidates[0]], miniThemes, miniQuestions, miniPositions, answers, {});
    expect(unweighted[0].proximity).toBeCloseTo(50, 6);

    // Avec t1 prioritaire (×2) : distance = 0 + 0 + 4 + 4 = 8, max = 8 + 8 + 4 + 4 = 24 -> 66.6667 %
    const weightedT1 = calculateResults(
      [miniCandidates[0]],
      miniThemes,
      miniQuestions,
      miniPositions,
      answers,
      { t1: true },
    );
    expect(weightedT1[0].proximity).toBeCloseTo((1 - 8 / 24) * 100, 6);
    expect(weightedT1[0].displayProximity).toBe(67);

    // Avec t2 prioritaire (×2) : distance = 0 + 0 + 8 + 8 = 16, max = 4 + 4 + 8 + 8 = 24 -> 33.3333 %
    const weightedT2 = calculateResults(
      [miniCandidates[0]],
      miniThemes,
      miniQuestions,
      miniPositions,
      answers,
      { t2: true },
    );
    expect(weightedT2[0].proximity).toBeCloseTo((1 - 16 / 24) * 100, 6);
    expect(weightedT2[0].displayProximity).toBe(33);
  });

  it('exclut les positions null du numérateur et du dénominateur sans biais', () => {
    const miniPositions: CandidatePosition[] = [
      // c1 a 2 positions en accord total et 2 null -> doit obtenir 100 % basé sur 2/4 mesures
      { candidateId: 'c1', questionId: 'q1', score: 2, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'c1', questionId: 'q2', score: null, summary: 'non doc', sourceLabel: null, sourceUrl: null },
      { candidateId: 'c1', questionId: 'q3', score: -1, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'c1', questionId: 'q4', score: null, summary: 'non doc', sourceLabel: null, sourceUrl: null },
      // c2 n'a aucune position documentée -> proximity null, pas de NaN
      { candidateId: 'c2', questionId: 'q1', score: null, summary: 'non doc', sourceLabel: null, sourceUrl: null },
      { candidateId: 'c2', questionId: 'q2', score: null, summary: 'non doc', sourceLabel: null, sourceUrl: null },
      { candidateId: 'c2', questionId: 'q3', score: null, summary: 'non doc', sourceLabel: null, sourceUrl: null },
      { candidateId: 'c2', questionId: 'q4', score: null, summary: 'non doc', sourceLabel: null, sourceUrl: null },
    ];
    const answers: UserAnswers = { q1: 2, q2: 2, q3: -1, q4: 2 };

    const results = calculateResults(miniCandidates, miniThemes, miniQuestions, miniPositions, answers, { t2: true });
    expect(results[0].candidate.id).toBe('c1');
    expect(results[0].proximity).toBe(100);
    expect(results[0].comparedCount).toBe(2);
    expect(results[0].answeredCount).toBe(4);

    expect(results[1].candidate.id).toBe('c2');
    expect(results[1].proximity).toBeNull();
    expect(results[1].displayProximity).toBeNull();
    expect(results[1].comparedCount).toBe(0);
  });

  it('exclut également les questions passées (null) par l’utilisateur', () => {
    const miniPositions: CandidatePosition[] = [
      { candidateId: 'c1', questionId: 'q1', score: 2, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'c1', questionId: 'q2', score: -2, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'c1', questionId: 'q3', score: 2, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
      { candidateId: 'c1', questionId: 'q4', score: -2, summary: 's', sourceLabel: 'l', sourceUrl: 'https://example.org' },
    ];
    // L'utilisateur ne répond qu'à q1 (accord parfait) et passe le reste
    const answers: UserAnswers = { q1: 2, q2: null, q3: null, q4: null };
    const results = calculateResults([miniCandidates[0]], miniThemes, miniQuestions, miniPositions, answers, {});
    expect(results[0].proximity).toBe(100);
    expect(results[0].comparedCount).toBe(1);
    expect(results[0].answeredCount).toBe(1);
  });

  it('maintient strictement tous les scores bornés entre 0 % et 100 % sur le corpus réel', () => {
    const scale: ScoreValue[] = [-2, -1, 0, 1, 2];
    for (let trial = 0; trial < 50; trial += 1) {
      const answers: UserAnswers = {};
      for (let i = 0; i < questions.length; i += 1) {
        const pick = (trial * 7 + i * 3) % 6;
        answers[questions[i].id] = pick === 5 ? null : scale[pick];
      }
      const priorities: Record<string, boolean> = {};
      priorities[themes[trial % themes.length].id] = true;

      const results = calculateResults(candidates, themes, questions, positions, answers, priorities);
      for (const res of results) {
        if (res.proximity !== null) {
          expect(res.proximity).toBeGreaterThanOrEqual(0);
          expect(res.proximity).toBeLessThanOrEqual(100);
          expect(Number.isNaN(res.proximity)).toBe(false);
        }
        for (const themeRes of res.byTheme) {
          if (themeRes.proximity !== null) {
            expect(themeRes.proximity).toBeGreaterThanOrEqual(0);
            expect(themeRes.proximity).toBeLessThanOrEqual(100);
          }
        }
      }
    }
  });

  it('qualifie correctement les niveaux d’accord', () => {
    expect(getAgreementKind(2, 2)).toBe('accord-fort');
    expect(getAgreementKind(2, 1)).toBe('accord');
    expect(getAgreementKind(2, 0)).toBe('nuance');
    expect(getAgreementKind(2, -1)).toBe('desaccord');
    expect(getAgreementKind(2, -2)).toBe('desaccord-fort');
    expect(getAgreementKind(2, null)).toBe('non-documente');
    expect(getAgreementKind(null, 2)).toBe('passe');
  });
});

describe('Intégrité et traçabilité du corpus présidentiel 2027', () => {
  it('contient exactement 6 thèmes × 4 questions = 24 questions équilibrées', () => {
    expect(themes).toHaveLength(6);
    expect(questions).toHaveLength(24);
    for (const theme of themes) {
      const count = questions.filter((q) => q.themeId === theme.id).length;
      expect(count).toBe(4);
    }
  });

  it('couvre les 12 candidats sur les 24 questions (288 positions uniques)', () => {
    expect(candidates).toHaveLength(12);
    expect(positions).toHaveLength(candidates.length * questions.length);

    const seen = new Set<string>();
    const candidateIds = new Set(candidates.map((c) => c.id));
    const questionIds = new Set(questions.map((q) => q.id));

    for (const pos of positions) {
      expect(candidateIds.has(pos.candidateId)).toBe(true);
      expect(questionIds.has(pos.questionId)).toBe(true);
      const key = `${pos.candidateId}::${pos.questionId}`;
      expect(seen.has(key)).toBe(false);
      seen.add(key);

      expect(pos.score === null || isValidScore(pos.score)).toBe(true);
      expect(pos.summary.trim().length).toBeGreaterThan(10);

      if (pos.score !== null) {
        expect(pos.sourceLabel).toBeTruthy();
        expect(pos.sourceUrl).toMatch(/^https:\/\/\S+$/);
        // Aucun artefact Markdown dans les URLs
        expect(pos.sourceUrl).not.toContain('](');
      } else {
        expect(pos.sourceUrl).toBeNull();
      }
    }
  });

  it('vérifie que 100 % des URLs sources proviennent verbatim de docs/programmes-2027.md', () => {
    const referenceDocPath = path.resolve(process.cwd(), 'docs', 'programmes-2027.md');
    const referenceDoc = fs.readFileSync(referenceDocPath, 'utf-8');

    for (const candidate of candidates) {
      expect(
        referenceDoc.includes(candidate.mainSourceUrl),
        `URL introuvable dans docs/programmes-2027.md pour ${candidate.id}: ${candidate.mainSourceUrl}`,
      ).toBe(true);
    }

    for (const pos of positions) {
      if (pos.sourceUrl !== null) {
        expect(
          referenceDoc.includes(pos.sourceUrl),
          `URL introuvable dans docs/programmes-2027.md pour ${pos.candidateId}/${pos.questionId}: ${pos.sourceUrl}`,
        ).toBe(true);
      }
    }
  });

  it('vérifie que chaque candidat dispose d’un portrait local existant et crédité', () => {
    for (const candidate of candidates) {
      expect(candidate.photoUrl).toMatch(/^\/candidates\/[a-z-]+\.jpg$/);
      expect(candidate.photoCredit.trim().length).toBeGreaterThan(5);
      expect(candidate.photoSourceUrl).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
      const localFile = path.resolve(process.cwd(), 'public', candidate.photoUrl.replace(/^\//, ''));
      expect(fs.existsSync(localFile), `Portrait absent : ${localFile}`).toBe(true);
      expect(fs.statSync(localFile).size).toBeGreaterThan(5000);
    }
  });
});

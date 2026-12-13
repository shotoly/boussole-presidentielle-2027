import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import themesData from '../data/themes.json';
import questionsData from '../data/questions.json';
import candidatesData from '../data/candidates.json';
import positionsData from '../data/positions.json';
import {
  calculateResults,
  computePairAgreement,
  getAgreementKind,
  isValidScore,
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
];

const miniCandidates: Candidate[] = [
  {
    id: 'c1',
    name: 'Candidat A',
    party: 'Parti A',
    family: 'Famille A',
    programStatus: '4/4',
    photoUrl: '/candidates/a.jpg',
    photoCredit: 'Test A',
    photoSourceUrl: 'https://commons.wikimedia.org/wiki/File:A.jpg',
    mainSourceLabel: 'Source A',
    mainSourceUrl: 'https://example.org/a',
  },
  {
    id: 'c2',
    name: 'Candidat B',
    party: 'Parti B',
    family: 'Famille B',
    programStatus: '0/4',
    photoUrl: '/candidates/b.jpg',
    photoCredit: 'Test B',
    photoSourceUrl: 'https://commons.wikimedia.org/wiki/File:B.jpg',
    mainSourceLabel: 'Source B',
    mainSourceUrl: 'https://example.org/b',
  },
];

describe('Moteur d’accord directionnel', () => {
  it('exclut les 0 utilisateur sans accorder de plancher artificiel >= 50 %', () => {
    const neutralAnswers: UserAnswers = {};
    for (const q of questions) {
      neutralAnswers[q.id] = 0;
    }

    const results = calculateResults(candidates, themes, questions, positions, neutralAnswers, {});
    for (const res of results) {
      expect(res.proximity).toBeNull();
      expect(res.displayProximity).toBeNull();
      expect(res.comparedCount).toBe(0);
      expect(res.directionalAnsweredCount).toBe(0);
      expect(res.neutralAnsweredCount).toBe(24);
    }
  });

  it('applique un malus de franchissement de clivage (+1 vs -1 < +1 vs +2) et normalise sur l’amplitude réelle', () => {
    const oppositeModerate = computePairAgreement(1, -1);
    const sameCampStronger = computePairAgreement(1, 2);
    const oppositeExtremeFromMod = computePairAgreement(1, -2);
    const candidateNeutral = computePairAgreement(2, 0);

    expect(oppositeModerate).not.toBeNull();
    expect(sameCampStronger).not.toBeNull();
    // +1 vs -1 (20 %) doit être strictement inférieur à +1 vs +2 (80 %)
    expect(oppositeModerate!).toBeLessThan(sameCampStronger!);
    expect(oppositeModerate!).toBeCloseTo(0.2, 6);
    expect(sameCampStronger!).toBeCloseTo(0.8, 6);

    // Symétrie négative : -1 vs +1 < -1 vs -2
    expect(computePairAgreement(-1, 1)!).toBeLessThan(computePairAgreement(-1, -2)!);

    // Amplitude réelle : +1 face à -2 vaut 0 (et non un plancher artificiel à 25 %)
    expect(oppositeExtremeFromMod).toBe(0);

    // Position explicitement conditionnelle (0) face à un utilisateur tranché vaut 50 %
    expect(candidateNeutral).toBe(0.5);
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

    const leftAvg = avg(leftIds);
    const rightAvg = avg(rightIds);
    // Aucune polarisation artificielle massive vers un seul bloc lors d'un acquiescement uniforme
    expect(Math.abs(leftAvg - rightAvg)).toBeLessThan(10);

    // Le top 5 regroupe plusieurs familles politiques (gauche, centre, droite nationale)
    const topFamilies = new Set(results.slice(0, 5).map((r) => r.candidate.family));
    expect(topFamilies.size).toBeGreaterThanOrEqual(3);
  });

  it('applique la pondération individuelle ×2 et détecte les lignes rouges uniquement sur opposition de signe', () => {
    const miniPositions: CandidatePosition[] = [
      { candidateId: 'c1', questionId: 'q1', score: 2, summary: 'Accord', sourceLabel: 'S', sourceUrl: 'https://example.org' },
      { candidateId: 'c1', questionId: 'q2', score: -2, summary: 'Opposition frontale', sourceLabel: 'S', sourceUrl: 'https://example.org' },
      { candidateId: 'c1', questionId: 'q3', score: 0, summary: 'Nuancé', sourceLabel: 'S', sourceUrl: 'https://example.org' },
      { candidateId: 'c1', questionId: 'q4', score: null, summary: 'Non doc', sourceLabel: null, sourceUrl: null },
    ];
    const answers: UserAnswers = { q1: 2, q2: 2, q3: 2, q4: 2 };

    // Poids normaux : (1.0 + 0.0 + 0.5) / 3 = 50 %
    const normal = calculateResults([miniCandidates[0]], miniThemes, miniQuestions, miniPositions, answers, {});
    expect(normal[0].proximity).toBeCloseTo(50, 6);
    expect(normal[0].redlineViolations).toHaveLength(0);

    // q1 en Prioritaire (×2) : (2*1.0 + 1*0.0 + 1*0.5) / 4 = 62.5 %
    const weighted = calculateResults([miniCandidates[0]], miniThemes, miniQuestions, miniPositions, answers, {
      q1: 'priority',
    });
    expect(weighted[0].proximity).toBeCloseTo(62.5, 6);

    // q2 en Ligne rouge (poids ×2 + alerte) et q3 en Ligne rouge (s=0 donc pas d'opposition de signe)
    const withRedline: QuestionWeights = { q2: 'redline', q3: 'redline' };
    const redlineRes = calculateResults(
      [miniCandidates[0]],
      miniThemes,
      miniQuestions,
      miniPositions,
      answers,
      withRedline,
    );
    expect(redlineRes[0].redlineViolations).toHaveLength(1);
    expect(redlineRes[0].redlineViolations[0].questionId).toBe('q2');
    expect(redlineRes[0].redlineViolations[0].candidateScore).toBe(-2);
    // (1*1.0 + 2*0.0 + 2*0.5) / 5 = 40 %
    expect(redlineRes[0].proximity).toBeCloseTo(40, 6);
  });

  it('neutralise le null-shielding en signalant une couverture < 75 % (ex. Glucksmann et Attal 16/24)', () => {
    const allPosAnswers: UserAnswers = {};
    for (const q of questions) {
      allPosAnswers[q.id] = 2;
    }

    const results = calculateResults(candidates, themes, questions, positions, allPosAnswers, {});
    const glucksmann = results.find((r) => r.candidate.id === 'raphael-glucksmann');
    const attal = results.find((r) => r.candidate.id === 'gabriel-attal');
    const melenchon = results.find((r) => r.candidate.id === 'jean-luc-melenchon');

    expect(glucksmann?.documentedCount).toBe(16);
    expect(glucksmann?.corpusCoverageRate).toBeCloseTo(16 / 24, 6);
    expect(glucksmann?.lowCoverageWarning).toBe(true);

    expect(attal?.documentedCount).toBe(16);
    expect(attal?.lowCoverageWarning).toBe(true);

    expect(melenchon?.documentedCount).toBe(24);
    expect(melenchon?.lowCoverageWarning).toBe(false);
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
        for (const themeRes of res.byTheme) {
          if (themeRes.proximity !== null) {
            expect(themeRes.proximity).toBeGreaterThanOrEqual(0);
            expect(themeRes.proximity).toBeLessThanOrEqual(100);
          }
        }
      }
    }
  });

  it('qualifie correctement les accords directionnels et clivages', () => {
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

describe('Intégrité documentaire primaire et neutralité pédagogique', () => {
  it('contient exactement 7 axes, 24 propositions numérotées et 12 candidats (254 documentées + 34 null = 288)', () => {
    expect(themes).toHaveLength(7);
    expect(questions).toHaveLength(24);
    expect(candidates).toHaveLength(12);
    expect(positions).toHaveLength(288);

    const nonNull = positions.filter((p) => p.score !== null);
    const nullItems = positions.filter((p) => p.score === null);
    expect(nonNull).toHaveLength(254);
    expect(nullItems).toHaveLength(34);

    for (let i = 0; i < questions.length; i += 1) {
      expect(questions[i].number).toBe(i + 1);
      expect(themes.some((t) => t.id === questions[i].themeId)).toBe(true);
    }
  });

  it('vérifie que les 24 questions disposent d’un bloc help (context, pro, con) non vide et symétrique (±15 %)', () => {
    for (const q of questions) {
      expect(q.help).toBeDefined();
      expect(q.help.context.trim().length).toBeGreaterThan(40);
      expect(q.help.pro.trim().length).toBeGreaterThan(40);
      expect(q.help.con.trim().length).toBeGreaterThan(40);

      const maxLen = Math.max(q.help.pro.length, q.help.con.length);
      const relDiff = Math.abs(q.help.pro.length - q.help.con.length) / maxLen;
      expect(
        relDiff,
        `Asymétrie > 15 % sur ${q.id}: pro=${q.help.pro.length}, con=${q.help.con.length}`,
      ).toBeLessThanOrEqual(0.15);
    }
  });

  it('vérifie que 100 % des sourceUrl non nulles et mainSourceUrl existent verbatim dans docs/programmes-2027-primaires.md et zéro domaine interdit', () => {
    const primaryDocPath = path.resolve(process.cwd(), 'docs', 'programmes-2027-primaires.md');
    const primaryDoc = fs.readFileSync(primaryDocPath, 'utf-8');

    const assertPrimaryUrl = (url: string, label: string) => {
      expect(url, `URL invalide pour ${label}: ${url}`).toMatch(/^https?:\/\/\S+$/);
      expect(url).not.toContain('](');
      for (const forbidden of FORBIDDEN_DOMAINS) {
        expect(
          url.toLowerCase(),
          `Domaine tiers interdit "${forbidden}" détecté pour ${label}: ${url}`,
        ).not.toContain(forbidden);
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

      expect(pos.score === null || isValidScore(pos.score)).toBe(true);
      expect(pos.summary.trim().length).toBeGreaterThan(10);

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

  it('vérifie que chaque candidat dispose toujours d’un portrait local et de ses crédits Wikimedia Commons', () => {
    for (const candidate of candidates) {
      expect(candidate.photoUrl).toMatch(/^\/candidates\/[a-z-]+\.jpg$/);
      expect(candidate.photoCredit.trim().length).toBeGreaterThan(5);
      expect(candidate.photoSourceUrl).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
      const localFile = path.resolve(
        process.cwd(),
        'public',
        candidate.photoUrl.replace(/^\//, ''),
      );
      expect(fs.existsSync(localFile), `Portrait absent : ${localFile}`).toBe(true);
      expect(fs.statSync(localFile).size).toBeGreaterThan(5000);
    }
  });
});

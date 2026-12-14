import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import candidatesRaw from '../data/candidates.json';
import positionsRaw from '../data/positions.json';
import questionsRaw from '../data/questions.json';
import themesRaw from '../data/themes.json';
import type {
  Candidate,
  CandidatePosition,
  Question,
  ScoreValue,
  Theme,
  UserAnswers,
} from '../types/election';
import { calculateResults } from './scoring';

const REPO_ROOT = path.resolve(__dirname, '../..');
const candidates = candidatesRaw as Candidate[];
const themes = themesRaw as Theme[];
const questions = questionsRaw as Question[];
const positions = positionsRaw as CandidatePosition[];

const primairesDoc = fs.readFileSync(
  path.join(REPO_ROOT, 'docs/programmes-2027-primaires.md'),
  'utf8',
);
const programmesDoc = fs.readFileSync(
  path.join(REPO_ROOT, 'docs/programmes-2027.md'),
  'utf8',
);
const protocoleDoc = fs.readFileSync(
  path.join(REPO_ROOT, 'docs/protocole-methodologique.md'),
  'utf8',
);

function normalizeForQuoteMatch(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’‘'"«»()[\]]/g, ' ')
    .replace(/[–—-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const STRIP_URLS = (text: string) => text.replace(/https?:\/\/[^\s)\]]+/g, ' ');
const COMBINED_DOCS_NORM = `${normalizeForQuoteMatch(STRIP_URLS(primairesDoc))} ${normalizeForQuoteMatch(STRIP_URLS(programmesDoc))}`;

const EXPECTED_THEME_IDS = [
  'salaires-travail-emploi',
  'fiscalite-budget-entreprises',
  'retraites-solidarites',
  'sante-bioethique-societal',
  'ecole-superieur-recherche',
  'energie-climat-agriculture',
  'logement-transports-amenagement',
  'immigration-nationalite-laicite',
  'justice-securite-institutions',
  'europe-defense-diplomatie',
];

const EXPECTED_CANDIDATE_IDS = [
  'nathalie-arthaud',
  'jean-luc-melenchon',
  'fabien-roussel',
  'raphael-glucksmann',
  'dominique-de-villepin',
  'gabriel-attal',
  'edouard-philippe',
  'david-lisnard',
  'bruno-retailleau',
  'nicolas-dupont-aignan',
  'marine-le-pen',
  'eric-zemmour',
];

const BANNED_COMPARATOR_DOMAINS = [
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
  'candidator.fr',
  'repere2027.fr',
  'objectif2027.fr',
  'polradar.fr',
  'komunemedia.fr',
  'noussommesvivants.co',
  'trajectoiresfrance.com',
  'presidentielle-france.fr',
  'politest',
  'smartvote',
  'elyze',
  'boussole-presidentielle',
  'mon-vote.',
];

const BANNED_URL_PATTERNS = [
  /https?:\/\/fede\d+\./i,
  /https?:\/\/[^\s)]*\/petition\//i,
  /https?:\/\/[^\s)]*\/(199\d|200\d|201\d)\//,
  new RegExp(
    `https?:\\/\\/[^\\s)]*(${BANNED_COMPARATOR_DOMAINS.map((d) => d.replace(/\./g, '\\.')).join('|')})`,
    'i',
  ),
];

const PRE_2022_PATH_RX = /(?:^|[\/_-])(199\d|200\d|201\d)(?:[\/_-]|$)/;

const EXPECTED_SOURCE_TIERS = new Set([
  'primary_campaign_2027',
  'primary_official_speech_or_bill',
  'party_platform_or_history',
  'historical_2022_2024',
  'secondary_parliamentary_media',
]);

describe('Boussole 2027 — Corpus & Integrity V3 (10x10)', () => {
  it('has exact 10 themes matching SPEC §3.1', () => {
    expect(themes.map((t) => t.id)).toEqual(EXPECTED_THEME_IDS);
  });

  it('has exact 100 atomic questions (10 per theme, 3 Express per theme, numbers 1..100)', () => {
    expect(questions).toHaveLength(100);
    expect(questions.map((q) => q.number)).toEqual(
      Array.from({ length: 100 }, (_, i) => i + 1),
    );
    expect(new Set(questions.map((q) => q.id)).size).toBe(100);

    const expressQuestions = questions.filter((q) => q.inExpressMode);
    expect(expressQuestions).toHaveLength(30);

    for (const theme of themes) {
      const themeQs = questions.filter((q) => q.themeId === theme.id);
      expect(themeQs).toHaveLength(10);
      expect(themeQs.filter((q) => q.inExpressMode)).toHaveLength(3);
    }
  });

  it('enforces neutral wording, zero "plutôt qu", topicKeywords, codingRubric, balanced help, and pluralist contextSources on all 100 questions', () => {
    const biasedPhrasing =
      /\b(afin d[e']|car\s+elle|car\s+il|pour éviter|fortement|massivement|drastiquement|immédiatement|sensiblement|substantiellement|considérablement)\b/i;

    let totalContextSources = 0;
    let gouvContextSources = 0;

    for (const q of questions) {
      expect(q.statement.length).toBeGreaterThanOrEqual(20);
      expect(q.statement, `Biased wording in Q${q.number}: ${q.statement}`).not.toMatch(
        biasedPhrasing,
      );
      expect(q.statement, `Comparative "plutôt qu" in Q${q.number}: ${q.statement}`).not.toMatch(
        /plutôt\s+qu/i,
      );
      const statementWithoutGpa = q.statement.replace(/gestation pour autrui/gi, '');
      expect(
        statementWithoutGpa,
        `Justifying/purpose "pour" clause in Q${q.number}: ${q.statement}`,
      ).not.toMatch(/\bpour\b/i);
      expect(['progressive_interventionist', 'conservative_liberal', 'transversal']).toContain(
        q.polarity,
      );

      expect(Array.isArray(q.topicKeywords), `Missing topicKeywords on Q${q.number}`).toBe(true);
      expect(q.topicKeywords!.length, `Q${q.number} topicKeywords length`).toBeGreaterThanOrEqual(3);
      expect(q.topicKeywords!.length, `Q${q.number} topicKeywords length`).toBeLessThanOrEqual(6);
      for (const kw of q.topicKeywords!) {
        const trimmed = kw.trim();
        expect(trimmed.length, `Q${q.number} keyword too short: "${kw}"`).toBeGreaterThanOrEqual(3);
        expect(trimmed, `Q${q.number} numeric-only keyword: "${kw}"`).not.toMatch(/^\d+$/);
        expect(normalizeForQuoteMatch(trimmed).length).toBeGreaterThanOrEqual(3);
      }

      expect(q.codingRubric).toBeDefined();
      expect(q.codingRubric?.scaleMinus2.length).toBeGreaterThan(10);
      expect(q.codingRubric?.scaleMinus1.length).toBeGreaterThan(10);
      expect(q.codingRubric?.scale0.length).toBeGreaterThan(10);
      expect(q.codingRubric?.scalePlus1.length).toBeGreaterThan(10);
      expect(q.codingRubric?.scalePlus2.length).toBeGreaterThan(10);

      expect(q.help.context.length).toBeGreaterThanOrEqual(40);
      expect(q.help.pro.length).toBeGreaterThanOrEqual(40);
      expect(q.help.con.length).toBeGreaterThanOrEqual(40);
      expect(
        q.help.pro.trim(),
        `Q${q.number} help.pro must start with Ses/Les partisans`,
      ).toMatch(/^(Ses|Les)\s+partisans\b/);
      expect(
        q.help.con.trim(),
        `Q${q.number} help.con must start with Ses/Les opposants`,
      ).toMatch(/^(Ses|Les)\s+opposants\b/);
      const maxHelpLen = Math.max(q.help.pro.length, q.help.con.length);
      const diffRatio = Math.abs(q.help.pro.length - q.help.con.length) / maxHelpLen;
      expect(diffRatio).toBeLessThanOrEqual(0.15);

      const sources = q.help.contextSources ?? [];
      expect(sources.length).toBeGreaterThanOrEqual(1);
      for (const s of sources) {
        expect(s.label.length).toBeGreaterThan(5);
        expect(s.url).toMatch(/^https:\/\//);
        expect(s.date).toMatch(/^202[2-6]-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?$/);
        expect(primairesDoc).toContain(s.url);
        totalContextSources += 1;
        const host = new URL(s.url).hostname.toLowerCase();
        if (host.endsWith('.gouv.fr') || host === 'gouv.fr') {
          gouvContextSources += 1;
        }
      }
    }

    expect(totalContextSources).toBeGreaterThan(0);
    expect(gouvContextSources / totalContextSources).toBeLessThan(0.4);
  });

  it('satisfies strict intra-theme polarity parity (prog === cons per theme), in Express (30), and in Full (100)', () => {
    for (const theme of themes) {
      const qs = questions.filter((q) => q.themeId === theme.id);
      const prog = qs.filter((q) => q.polarity === 'progressive_interventionist').length;
      const cons = qs.filter((q) => q.polarity === 'conservative_liberal').length;
      expect(prog, `Intra-theme polarity parity failed on ${theme.id}`).toBe(cons);
    }

    const exp = questions.filter((q) => q.inExpressMode);
    expect(exp.filter((q) => q.polarity === 'progressive_interventionist').length).toBe(
      exp.filter((q) => q.polarity === 'conservative_liberal').length,
    );

    expect(questions.filter((q) => q.polarity === 'progressive_interventionist').length).toBe(
      questions.filter((q) => q.polarity === 'conservative_liberal').length,
    );
  });

  it('keeps pure acquiescence gap (< 6 pts) between Left and Right across Express & Full and both weighting modes', () => {
    const leftIds = [
      'nathalie-arthaud',
      'jean-luc-melenchon',
      'fabien-roussel',
      'raphael-glucksmann',
    ];
    const rightIds = [
      'david-lisnard',
      'bruno-retailleau',
      'nicolas-dupont-aignan',
      'marine-le-pen',
      'eric-zemmour',
    ];
    const expQuestions = questions.filter((q) => q.inExpressMode);

    for (const subset of [
      { name: 'Express (30)', qs: expQuestions },
      { name: 'Full (100)', qs: questions },
    ]) {
      for (const val of [1, 2] as ScoreValue[]) {
        const answers: UserAnswers = {};
        for (const q of subset.qs) {
          answers[q.id] = val;
        }
        for (const weightingMode of ['theme-equal', 'question-weighted'] as const) {
          const results = calculateResults(
            candidates,
            themes,
            questions,
            positions,
            answers,
            {},
            { weightingMode },
          );
          const byId = new Map(results.map((r) => [r.candidate.id, r]));
          const leftMean =
            leftIds.reduce((s, id) => s + (byId.get(id)?.rawProximity ?? 0), 0) / leftIds.length;
          const rightMean =
            rightIds.reduce((s, id) => s + (byId.get(id)?.rawProximity ?? 0), 0) / rightIds.length;
          const gap = Math.abs(leftMean - rightMean);
          expect(
            gap,
            `${subset.name}, u=${val}, mode=${weightingMode}: left=${leftMean.toFixed(2)}, right=${rightMean.toFixed(2)}, gap=${gap.toFixed(2)}`,
          ).toBeLessThan(6);
        }
      }
    }
  });

  it('has exact 12 candidates with official nuance families, parliamentaryGroup, photoYear, local portraits, and no asymmetric judicial/count notes', () => {
    expect(candidates).toHaveLength(12);
    expect(candidates.map((c) => c.id)).toEqual(EXPECTED_CANDIDATE_IDS);

    const standardizedFamilies = new Set([
      'Extrême gauche',
      'Gauche',
      'Centre',
      'Droite',
      'Extrême droite',
    ]);

    for (const c of candidates) {
      expect(standardizedFamilies.has(c.family), `Invalid official family on ${c.id}: ${c.family}`).toBe(true);
      expect(typeof c.parliamentaryGroup, `Missing parliamentaryGroup on ${c.id}`).toBe('string');
      expect((c.parliamentaryGroup ?? '').trim().length).toBeGreaterThan(2);
      expect(c.photoYear).toBeTypeOf('number');
      expect(c.photoYear).toBeGreaterThanOrEqual(2010);
      expect(c.photoYear).toBeLessThanOrEqual(2026);

      expect(c.programStatus).not.toMatch(/\/24\b/);
      if (c.note) {
        expect(c.note).not.toMatch(/\/24\b|inéligibilit|cassation|pourvoi|bracelet/i);
      }

      expect(c.photoUrl).toBe(`/candidates/${c.id}.jpg`);
      expect(fs.existsSync(path.join(REPO_ROOT, 'public/candidates', `${c.id}.jpg`))).toBe(true);
    }
  });

  it('has exact 1,200 unique (candidateId, questionId) positions with >=10/12 Express, >=6/12 Full, and >=75% global coverage', () => {
    expect(positions).toHaveLength(1200);
    const seenPairs = new Set<string>();
    const candidateIds = new Set(candidates.map((c) => c.id));
    const questionIds = new Set(questions.map((q) => q.id));

    for (const p of positions) {
      expect(candidateIds.has(p.candidateId)).toBe(true);
      expect(questionIds.has(p.questionId)).toBe(true);
      const key = `${p.candidateId}::${p.questionId}`;
      expect(seenPairs.has(key)).toBe(false);
      seenPairs.add(key);
    }
    expect(seenPairs.size).toBe(1200);

    const expQuestions = questions.filter((q) => q.inExpressMode);
    for (const q of expQuestions) {
      const documented = positions.filter((p) => p.questionId === q.id && p.score !== null).length;
      expect(documented, `Express question ${q.id} documented count`).toBeGreaterThanOrEqual(10);
    }

    for (const q of questions) {
      const documented = positions.filter((p) => p.questionId === q.id && p.score !== null).length;
      expect(documented, `Full question ${q.id} documented count`).toBeGreaterThanOrEqual(6);
    }

    const totalDocumented = positions.filter((p) => p.score !== null).length;
    expect(totalDocumented).toBeGreaterThanOrEqual(900);

    // V3.1.1 : absence du doublon nucléaire Q52 et des 2 URLs bloquées en HTTP 403 Cloudflare
    expect(questionIds.has('sortie-nucleaire-100-enr')).toBe(false);
    expect(questionIds.has('prix-planchers-agricoles')).toBe(true);
    for (const q of questions) {
      for (const src of q.help.contextSources ?? []) {
        expect(src.url).not.toMatch(/parcoursup\.gouv\.fr|immigration\.interieur\.gouv\.fr/i);
      }
    }
  });

  it('enforces anti-invention, topicKeyword semantic match, anti-anachronism, monotone radical_supersede, zero banned URLs, and zero SW', () => {
    const questionById = new Map(questions.map((q) => [q.id, q]));

    for (const p of positions) {
      if (p.score === null) {
        expect(p.sourceUrl).toBeNull();
        expect(p.sourceLabel).toBeNull();
        expect(p.sourceDate).toBeNull();
        expect(p.sourceTier).toBeNull();
        expect(p.verbatimQuote).toBeNull();
        expect(p.codingRationale).toBeNull();
      } else {
        expect([-2, -1, 0, 1, 2]).toContain(p.score);
        expect(['standard', 'conditional_or_local', 'radical_supersede']).toContain(p.positionType);
        expect(
          EXPECTED_SOURCE_TIERS.has(p.sourceTier as string),
          `Invalid/unmapped sourceTier "${p.sourceTier}" for (${p.candidateId}, ${p.questionId})`,
        ).toBe(true);

        if (p.positionType === 'radical_supersede') {
          expect(
            Math.abs(p.score),
            `radical_supersede with score=0 for (${p.candidateId}, ${p.questionId})`,
          ).toBe(2);
        }

        expect(p.summary.length).toBeGreaterThan(10);
        expect(p.codingRationale?.length).toBeGreaterThan(10);
        expect(p.sourceLabel?.length).toBeGreaterThan(5);
        expect(p.sourceUrl).toMatch(/^https:\/\//);

        for (const rx of BANNED_URL_PATTERNS) {
          expect(p.sourceUrl).not.toMatch(rx);
        }
        const parsedUrl = new URL(p.sourceUrl as string);
        expect(
          parsedUrl.pathname,
          `Pre-2022 year token in URL path for (${p.candidateId}, ${p.questionId}): ${p.sourceUrl}`,
        ).not.toMatch(PRE_2022_PATH_RX);

        expect(p.sourceDate).toMatch(/^202[2-6]-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?$/);
        expect((p.sourceDate ?? '') <= '2026-12-13').toBe(true);

        const isPre2025 = (p.sourceDate ?? '') < '2025-01';
        if (isPre2025) {
          expect(p.sourceTier).toBe('historical_2022_2024');
        } else {
          expect(p.sourceTier).not.toBe('historical_2022_2024');
        }

        if (/\/202[234]\//.test(p.sourceUrl ?? '')) {
          expect(p.sourceTier).not.toBe('primary_campaign_2027');
        }

        expect(primairesDoc).toContain(p.sourceUrl as string);

        expect(p.verbatimQuote?.length).toBeGreaterThan(5);
        const normQuote = normalizeForQuoteMatch(p.verbatimQuote ?? '');
        expect(
          COMBINED_DOCS_NORM.includes(normQuote),
          `Missing verbatimQuote for (${p.candidateId}, ${p.questionId}): "${p.verbatimQuote}"`,
        ).toBe(true);

        const q = questionById.get(p.questionId);
        const keywords = q?.topicKeywords ?? [];
        const hasTopicKeyword = keywords.some((kw) =>
          normQuote.includes(normalizeForQuoteMatch(kw)),
        );
        expect(
          hasTopicKeyword,
          `Off-topic verbatimQuote for (${p.candidateId}, ${p.questionId}): "${p.verbatimQuote}" lacks any of [${keywords.join(', ')}]`,
        ).toBe(true);
      }
    }

    // Also enforce zero duplicate (candidateId, verbatimQuote) > 2 questions
    const quoteUsage = new Map<string, string[]>();
    for (const p of positions) {
      if (p.score !== null && p.verbatimQuote) {
        const key = `${p.candidateId}:::${normalizeForQuoteMatch(p.verbatimQuote)}`;
        const arr = quoteUsage.get(key) ?? [];
        arr.push(p.questionId);
        quoteUsage.set(key, arr);
      }
    }
    for (const [key, qIds] of quoteUsage.entries()) {
      expect(
        qIds.length,
        `Verbatim quote reused > 2 times (${qIds.join(', ')}): ${key}`,
      ).toBeLessThanOrEqual(2);
    }

    // Also enforce zero banned URLs, synchronized counts, and zero false primary-only claims in docs/
    for (const rx of BANNED_URL_PATTERNS) {
      expect(primairesDoc).not.toMatch(rx);
    }
    expect(primairesDoc).not.toMatch(/100\s*%\s*sources primaires|exclusivement à partir de sources primaires|exclusivement sur des sources primaires/i);
    const documentedTotal = positions.filter((p) => p.score !== null).length;
    const nullTotal = positions.filter((p) => p.score === null).length;
    expect(primairesDoc).toContain(`${documentedTotal} positions documentées`);
    expect(primairesDoc).toContain(`${nullTotal} positions`);
    expect(primairesDoc).not.toMatch(/\b(254|699|764)\s+positions documentées\b/);

    expect(protocoleDoc.length).toBeGreaterThan(1000);
    expect(protocoleDoc).toContain('2022-01');
    expect(protocoleDoc).toContain('Conseil constitutionnel');
    expect(protocoleDoc).toContain(`${documentedTotal}`);
    expect(protocoleDoc).toContain(`${nullTotal}`);
    for (const theme of themes) {
      expect(protocoleDoc).toContain(theme.id);
      expect(protocoleDoc).toContain(theme.label);
    }

    // Absence complète du Service Worker
    expect(fs.existsSync(path.join(REPO_ROOT, 'public/sw.js'))).toBe(false);
    const collectSrcFiles = (dir: string): string[] => {
      const out: string[] = [];
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          out.push(...collectSrcFiles(full));
        } else if (/\.(ts|tsx|js|jsx)$/.test(entry.name) && !/\.test\./.test(entry.name)) {
          out.push(full);
        }
      }
      return out;
    };
    for (const file of collectSrcFiles(path.join(REPO_ROOT, 'src'))) {
      const content = fs.readFileSync(file, 'utf8');
      expect(content, `Unexpected serviceWorker.register in ${file}`).not.toMatch(
        /serviceWorker\.register/,
      );
    }
  });
});

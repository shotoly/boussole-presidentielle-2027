import { useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import {
  assignDisplayTieBands,
  getRedlineStratum,
  sortCandidateResults,
} from '../engine/scoring';
import { useIsDesktop } from '../hooks/useIsDesktop';
import type {
  Candidate,
  CandidatePosition,
  CandidateResult,
  Question,
  QuestionWeights,
  QuizMode,
  RedlineStrictMode,
  Theme,
  UserAnswers,
  WeightingMode,
} from '../types/election';
import { ComparisonMatrix } from './ComparisonMatrix';
import { CandidateAvatar } from './CandidateAvatar';

interface ResultsViewProps {
  results: CandidateResult[];
  themes: Theme[];
  questions: Question[];
  candidates: Candidate[];
  positions: CandidatePosition[];
  userAnswers: UserAnswers;
  questionWeights: QuestionWeights;
  quizMode: QuizMode;
  complementaryCount: number;
  redlineStrictMode: RedlineStrictMode;
  weightingMode: WeightingMode;
  excludeHistoricalPre2025: boolean;
  persistOptIn: boolean;
  onChangeRedlineStrictMode: (mode: RedlineStrictMode) => void;
  onChangeWeightingMode: (mode: WeightingMode) => void;
  onToggleExcludeHistoricalPre2025: (checked: boolean) => void;
  onTogglePersistOptIn: (checked: boolean) => void;
  onExtendToFull: () => void;
  onEditPriorities: () => void;
  onEditAnswers: () => void;
  onReset: () => void;
}

type ResultsTab = 'ranking' | 'comparison';

function formatSignedScore(value: number): string {
  return value > 0 ? `+${value}` : `${value}`;
}

function formatBand(band: [number, number] | null): string {
  if (!band) return '—';
  return `[${Math.round(band[0])} % – ${Math.round(band[1])} %]`;
}

export function ResultsView({
  results,
  themes,
  questions,
  candidates,
  positions,
  userAnswers,
  questionWeights,
  quizMode,
  complementaryCount,
  redlineStrictMode,
  weightingMode,
  excludeHistoricalPre2025,
  persistOptIn,
  onChangeRedlineStrictMode,
  onChangeWeightingMode,
  onToggleExcludeHistoricalPre2025,
  onTogglePersistOptIn,
  onExtendToFull,
  onEditPriorities,
  onEditAnswers,
  onReset,
}: ResultsViewProps) {
  const isDesktop = useIsDesktop();
  const [activeTab, setActiveTab] = useState<ResultsTab>('ranking');
  const [selectedCandidateId, setSelectedCandidateId] = useState<string>('all');
  const [selectedThemeId, setSelectedThemeId] = useState<string>('all');
  const [hiddenCandidateIds, setHiddenCandidateIds] = useState<string[]>([]);

  const rankingTabRef = useRef<HTMLButtonElement>(null);
  const comparisonTabRef = useRef<HTMLButtonElement>(null);

  const sortedResults = useMemo(
    () => sortCandidateResults(results, redlineStrictMode),
    [results, redlineStrictMode],
  );

  const hiddenSet = useMemo(() => new Set(hiddenCandidateIds), [hiddenCandidateIds]);

  const visibleSortedResults = useMemo(
    () => sortedResults.filter((r) => !hiddenSet.has(r.candidate.id)),
    [sortedResults, hiddenSet],
  );

  const visibleRankedResults = useMemo(
    () => visibleSortedResults.filter((r) => !r.insufficientData),
    [visibleSortedResults],
  );

  const tieBandGroups = useMemo(
    () => assignDisplayTieBands(visibleRankedResults, redlineStrictMode),
    [visibleRankedResults, redlineStrictMode],
  );

  const qualifiedBandGroups = useMemo(
    () =>
      tieBandGroups.filter((b) =>
        redlineStrictMode === 'strict'
          ? b.stratum <= 1
          : redlineStrictMode === 'documented-only'
            ? b.stratum <= 2
            : true,
      ),
    [tieBandGroups, redlineStrictMode],
  );

  const excludedBandGroups = useMemo(
    () =>
      tieBandGroups.filter((b) =>
        redlineStrictMode === 'strict'
          ? b.stratum >= 2
          : redlineStrictMode === 'documented-only'
            ? b.stratum === 3
            : false,
      ),
    [tieBandGroups, redlineStrictMode],
  );

  const visibleInsufficientResults = useMemo(
    () => visibleSortedResults.filter((r) => r.insufficientData),
    [visibleSortedResults],
  );

  const visibleCandidates = useMemo(
    () => candidates.filter((c) => !hiddenSet.has(c.id)),
    [candidates, hiddenSet],
  );

  const sample = sortedResults[0];
  const answeredCount = sample?.answeredCount ?? 0;
  const hasRankSensitivityWarning = sortedResults.some((r) => r.rankSensitivityWarning);

  const priorityCount = questions.filter((q) => questionWeights[q.id] === 'priority').length;
  const redlineCount = questions.filter((q) => questionWeights[q.id] === 'redline').length;

  const customSettingsCount =
    (redlineStrictMode !== 'strict' ? 1 : 0) +
    (weightingMode !== 'theme-equal' ? 1 : 0) +
    (excludeHistoricalPre2025 ? 1 : 0) +
    (hiddenCandidateIds.length > 0 ? 1 : 0);

  const activeThemesForProfile = useMemo(() => {
    if (!sample) return themes;
    const active = themes.filter((t) => {
      const themeStat = sample.byTheme.find((b) => b.themeId === t.id);
      return (themeStat?.answeredInTheme ?? 0) > 0;
    });
    return active.length > 0 ? active : themes;
  }, [themes, sample]);

  const handleToggleCandidateVisibility = (candidateId: string) => {
    setHiddenCandidateIds((prev) => {
      const next = prev.includes(candidateId)
        ? prev.filter((id) => id !== candidateId)
        : [...prev, candidateId];
      if (next.includes(selectedCandidateId)) {
        setSelectedCandidateId('all');
      }
      return next;
    });
  };

  const handleInspectCandidate = (candidateId: string) => {
    setHiddenCandidateIds((prev) => prev.filter((id) => id !== candidateId));
    setSelectedCandidateId(candidateId);
    setSelectedThemeId('all');
    setActiveTab('comparison');
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (
      event.key === 'ArrowRight' ||
      event.key === 'ArrowLeft' ||
      event.key === 'Home' ||
      event.key === 'End'
    ) {
      event.preventDefault();
      const nextTab: ResultsTab =
        event.key === 'Home'
          ? 'ranking'
          : event.key === 'End'
            ? 'comparison'
            : activeTab === 'ranking'
              ? 'comparison'
              : 'ranking';
      setActiveTab(nextTab);
      if (nextTab === 'ranking') {
        rankingTabRef.current?.focus();
      } else {
        comparisonTabRef.current?.focus();
      }
    }
  };

  const renderCandidateCard = (item: CandidateResult, bandIndex: number | null) => {
    const stratum = getRedlineStratum(item, redlineStrictMode);
    const isDisqualified =
      !item.insufficientData &&
      (redlineStrictMode === 'strict'
        ? stratum >= 2
        : redlineStrictMode === 'documented-only'
          ? stratum === 3
          : false);
    const isTopBand = bandIndex === 1 && stratum === 0 && item.displayProximity !== null;

    const scoreText = item.displayProximity !== null ? `${item.displayProximity} %` : '—';
    const rawText = item.rawProximity !== null ? `${Math.round(item.rawProximity)} %` : '—';
    const bandText = formatBand(item.proximityBand);
    const bandSpread = item.proximityBand ? item.proximityBand[1] - item.proximityBand[0] : 0;
    const isBandPrimary = bandSpread > 25;
    const weightedCovPct = Math.round(item.weightedDynamicCoverageRate * 100);
    const corpusPct = Math.round(item.corpusCoverageRate * 100);

    const hasViolation = item.redlineViolations.length > 0;
    const hasUndocRedline = item.redlineUndocumented.length > 0;
    const hasNuancedRedline = item.redlineNuanced.length > 0;

    const hasBadges =
      item.insufficientData ||
      item.lowCoverageWarning ||
      isDisqualified ||
      hasViolation ||
      hasUndocRedline ||
      hasNuancedRedline;

    return (
      <li
        key={item.candidate.id}
        className={`result-card ${isTopBand ? 'result-card--top' : ''} ${
          hasViolation ? 'result-card--redline' : ''
        }`}
      >
        <div className="result-card__head">
          <div className="result-card__person">
            {bandIndex !== null && (
              <span
                className="result-card__rank"
                aria-label={`Palier ${bandIndex}`}
                title={`Palier ${bandIndex} (plage dynamique d'indistinguabilité ±4 à ±12 pts)`}
              >
                P{bandIndex}
              </span>
            )}
            <CandidateAvatar candidate={item.candidate} size="lg" highlight={isTopBand} />
            <div className="result-card__identity-col">
              <h3 className="result-card__name">{item.candidate.name}</h3>
              <p className="result-card__party">
                {item.candidate.party} · {item.candidate.family}
              </p>
            </div>
          </div>

          <div
            className={`result-card__score-box ${
              isBandPrimary ? 'result-card__score-box--band-first' : ''
            }`}
          >
            {isBandPrimary ? (
              <>
                <div className="result-card__primary-metrics result-card__primary-metrics--band-first">
                  <div className="result-card__metric">
                    <span className="result-card__score-label">Fourchette [min – max]</span>
                    <span className="result-card__band-value result-card__band-value--primary">
                      {bandText}
                    </span>
                  </div>
                </div>
                <span className="result-card__prudent-secondary">
                  Indice prudent : <strong>{scoreText}</strong>
                </span>
              </>
            ) : (
              <div className="result-card__primary-metrics">
                <div className="result-card__metric">
                  <span className="result-card__score-label">Indice prudent</span>
                  <span className="result-card__percent">{scoreText}</span>
                </div>
                <div className="result-card__metric">
                  <span className="result-card__score-label">Fourchette</span>
                  <span className="result-card__band-value">{bandText}</span>
                </div>
              </div>
            )}
            <span className="result-card__coverage result-card__coverage--desktop">
              Brut doc. {rawText} · Couv. pondérée {weightedCovPct} %
            </span>
          </div>
        </div>

        <div
          className="meter-track meter-track--band"
          role="img"
          aria-label={`Indice de concordance déclarative prudent de ${scoreText} (fourchette ${bandText}) avec ${item.candidate.name}, basé sur ${item.comparedCount} mesures documentées sur ${answeredCount}`}
        >
          {item.proximityBand && (
            <div
              className="meter-band-range"
              style={{
                left: `${item.proximityBand[0]}%`,
                width: `${Math.max(2, item.proximityBand[1] - item.proximityBand[0])}%`,
              }}
            />
          )}
          <div
            className="meter-fill"
            style={{
              ['--score-pct' as string]: `${item.adjustedProximity ?? 0}%`,
            }}
          />
        </div>

        {hasBadges && (
          <div className="result-card__meta-row">
            <div className="result-card__badges">
              {item.insufficientData && (
                <span className="badge badge--warning">
                  Données insuffisantes ({item.comparedCount}/{answeredCount})
                </span>
              )}
              {item.lowCoverageWarning && (
                <span
                  className="badge badge--warning"
                  title="Moins de 75 % des mesures documentées dans le corpus actif"
                >
                  Couv. &lt; 75 %
                </span>
              )}
              {isDisqualified && (
                <span className="badge badge--relegated">Écarté (ligne rouge)</span>
              )}
              {hasViolation && (
                <span className="badge badge--desaccord-fort">
                  {item.redlineViolations.length} ligne
                  {item.redlineViolations.length > 1 ? 's' : ''} rouge
                  {item.redlineViolations.length > 1 ? 's' : ''}
                </span>
              )}
              {hasUndocRedline && (
                <span
                  className="badge badge--warning"
                  title={item.redlineUndocumented
                    .map((u) => `P${u.questionNumber}. ${u.statement}`)
                    .join(' · ')}
                >
                  Silence ligne rouge ({item.redlineUndocumented.length})
                </span>
              )}
              {hasNuancedRedline && (
                <span
                  className="badge badge--nuance"
                  title={item.redlineNuanced
                    .map((n) => `P${n.questionNumber}. ${n.statement}`)
                    .join(' · ')}
                >
                  Nuancé ligne rouge
                  {item.redlineNuanced.length > 1 ? ` (${item.redlineNuanced.length})` : ''}
                </span>
              )}
            </div>
          </div>
        )}

        {item.redlineViolations.length > 0 && (
          <div className="redline-alert" role="alert">
            <p className="redline-alert__title">
              Alerte Ligne rouge ({item.redlineViolations.length} mesure
              {item.redlineViolations.length > 1 ? 's' : ''})
            </p>
            <ul className="redline-alert__list">
              {item.redlineViolations.map((v) => (
                <li key={v.questionId}>
                  <strong>
                    P{v.questionNumber}. {v.statement}
                  </strong>{' '}
                  — Vous : <code>{formatSignedScore(v.userScore)}</code> · Candidat :{' '}
                  <code>{formatSignedScore(v.candidateScore)}</code>
                </li>
              ))}
            </ul>
          </div>
        )}

        <details className="axes-disclosure">
          <summary className="axes-disclosure__summary">
            Détail par axe ({item.byTheme.length}) &amp; couverture ({corpusPct} %)
          </summary>
          <div className="axes-disclosure__body">
            <p className="result-card__tech-meta">
              {item.candidate.parliamentaryGroup ? `${item.candidate.parliamentaryGroup} · ` : ''}
              Brut doc. {rawText} · Couv. pondérée {weightedCovPct} % · Corpus{' '}
              {item.documentedCount}/{item.totalQuestions} ({corpusPct} %) · Comparées{' '}
              {item.comparedCount}/{answeredCount}
            </p>
            <div className="theme-breakdown">
              {item.byTheme.map((themeItem) => {
                const themeMeta = themes.find((t) => t.id === themeItem.themeId);
                const pct =
                  themeItem.adjustedProximity !== null
                    ? `${Math.round(themeItem.adjustedProximity)} %`
                    : '—';
                const themeBand = formatBand(themeItem.proximityBand);
                const hasPriorityOrRedline = questions.some(
                  (q) => q.themeId === themeItem.themeId && questionWeights[q.id],
                );
                return (
                  <div
                    key={themeItem.themeId}
                    className={`theme-pill ${hasPriorityOrRedline ? 'theme-pill--priority' : ''}`}
                  >
                    <div className="theme-pill__top">
                      <span>{themeMeta?.shortLabel}</span>
                      <span>{pct}</span>
                    </div>
                    <div className="theme-pill__meta">
                      {themeItem.comparedCount}/{themeItem.answeredInTheme} comp. · {themeBand}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </details>

        <div className="result-card__footer">
          <a
            href={item.candidate.mainSourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
          >
            Source ↗
          </a>
          <button
            type="button"
            className="btn btn--secondary btn--small"
            onClick={() => handleInspectCandidate(item.candidate.id)}
          >
            Voir les positions
          </button>
        </div>
      </li>
    );
  };

  const excludedTotalCount = excludedBandGroups.reduce((acc, b) => acc + b.items.length, 0);

  return (
    <>
      <section className="results-header">
        <div className="container">
          <span className="hero__eyebrow">
            Résultats · {answeredCount}/{questions.length} réponses · 13 déc. 2026
          </span>
          <h1>Vos résultats 2027</h1>
          <p className="hero__lead">
            Classement indicatif par paliers de concordance, avec marge d&apos;incertitude liée aux
            sujets non documentés.
          </p>
          <details className="inline-disclosure results-help-disclosure">
            <summary className="inline-disclosure__summary">Comment lire les paliers ?</summary>
            <p className="inline-disclosure__body">
              L&apos;<strong>indice prudent</strong> et sa{' '}
              <strong>fourchette [min – max]</strong> intègrent les sujets non documentés sans
              avantage au silence. Les candidats dans une même plage dynamique d&apos;indistinguabilité
              (<strong>±4 à ±12 points</strong>) sont regroupés en palier d&apos;ex-æquo.
            </p>
          </details>

          <div className="results-actions">
            <button type="button" className="btn btn--secondary btn--small" onClick={onEditAnswers}>
              Réponses ({answeredCount}/{questions.length})
            </button>
            <button
              type="button"
              className="btn btn--secondary btn--small"
              onClick={onEditPriorities}
            >
              Priorités ({priorityCount + redlineCount})
            </button>
            {quizMode === 'express' && complementaryCount > 0 && (
              <button
                type="button"
                className="btn btn--primary btn--small results-actions__extend"
                onClick={onExtendToFull}
              >
                Mode {questions.length + complementaryCount} questions (+{complementaryCount})
              </button>
            )}
            <button type="button" className="btn-link" onClick={onReset}>
              Effacer mes réponses
            </button>
          </div>

          {answeredCount < 15 && (
            <div className="callout callout--alert callout--compact sample-warning" role="alert">
              <p className="callout__title">
                Échantillon réduit ({answeredCount}/{questions.length} réponses)
              </p>
              <p>
                Sous <strong>15 réponses</strong>, l&apos;ordre des paliers reste sensible à chaque
                question. Complétez davantage de propositions pour stabiliser le profil.
              </p>
            </div>
          )}

          {hasRankSensitivityWarning && (
            <div
              className="callout callout--alert callout--compact sensitivity-warning"
              role="status"
            >
              <p className="callout__title">Écart serré en tête</p>
              <p>
                Les profils de tête sont très proches : consultez les fourchettes [min – max] et le
                détail par axe.
              </p>
            </div>
          )}

          <details className="results-settings-drawer">
            <summary className="results-settings-drawer__summary">
              <span>Paramètres de calcul &amp; filtres</span>
              <span className="results-settings-drawer__meta">
                {visibleCandidates.length}/{candidates.length} candidats
                {customSettingsCount > 0 ? ` · ${customSettingsCount} actif${customSettingsCount > 1 ? 's' : ''}` : ''}
              </span>
            </summary>

            <div className="results-settings-drawer__body">
              <div className="results-controls-grid" role="region" aria-label="Paramètres de calcul">
                <div className="results-control-card">
                  <label htmlFor="redline-mode-select" className="results-control-card__label">
                    Rigueur des Lignes rouges
                  </label>
                  <select
                    id="redline-mode-select"
                    value={redlineStrictMode}
                    onChange={(e) => onChangeRedlineStrictMode(e.target.value as RedlineStrictMode)}
                  >
                    <option value="strict">Strict — silence non garanti (défaut)</option>
                    <option value="documented-only">Positions documentées uniquement</option>
                    <option value="off">Désactivé (poids ×2 conservé)</option>
                  </select>
                </div>

                <div className="results-control-card">
                  <span className="results-control-card__label">Agrégation thématique</span>
                  <div className="weighting-toggle" role="radiogroup" aria-label="Mode d'agrégation">
                    <button
                      type="button"
                      role="radio"
                      aria-checked={weightingMode === 'theme-equal'}
                      className={`priority-seg-btn ${
                        weightingMode === 'theme-equal'
                          ? 'priority-seg-btn--priority priority-seg-btn--active'
                          : ''
                      }`}
                      onClick={() => onChangeWeightingMode('theme-equal')}
                    >
                      Équipondération 10 axes
                    </button>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={weightingMode === 'question-weighted'}
                      className={`priority-seg-btn ${
                        weightingMode === 'question-weighted'
                          ? 'priority-seg-btn--priority priority-seg-btn--active'
                          : ''
                      }`}
                      onClick={() => onChangeWeightingMode('question-weighted')}
                    >
                      Moyenne par question
                    </button>
                  </div>
                </div>

                <div className="results-control-card results-control-card--checks">
                  <label className="redline-toggle" htmlFor="exclude-pre2025-toggle">
                    <input
                      id="exclude-pre2025-toggle"
                      type="checkbox"
                      checked={excludeHistoricalPre2025}
                      onChange={(e) => onToggleExcludeHistoricalPre2025(e.target.checked)}
                    />
                    <span>Exclure les positions antérieures à 2025</span>
                  </label>

                  <label className="redline-toggle" htmlFor="results-optin-storage">
                    <input
                      id="results-optin-storage"
                      type="checkbox"
                      checked={persistOptIn}
                      onChange={(e) => onTogglePersistOptIn(e.target.checked)}
                    />
                    <span>Sauvegarder 24 h sur cet appareil</span>
                  </label>
                </div>
              </div>

              <div className="results-settings-drawer__candidates">
                <span className="results-control-card__label">
                  Candidats affichés ({visibleCandidates.length}/{candidates.length})
                </span>
                <div className="candidate-filter-chips">
                  {candidates.map((c) => {
                    const checked = !hiddenSet.has(c.id);
                    return (
                      <label key={c.id} className="candidate-filter-chip">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleToggleCandidateVisibility(c.id)}
                        />
                        <span>{c.name}</span>
                      </label>
                    );
                  })}
                </div>
                {hiddenCandidateIds.length > 0 && (
                  <button
                    type="button"
                    className="btn btn--tertiary btn--small"
                    onClick={() => setHiddenCandidateIds([])}
                  >
                    Tout réafficher ({candidates.length})
                  </button>
                )}
              </div>
            </div>
          </details>
        </div>
      </section>

      <section className="section section--compact-mobile">
        <div className="container">
          <div
            className="tabs-bar"
            role="tablist"
            aria-label="Vues des résultats"
            onKeyDown={handleTabKeyDown}
          >
            <button
              ref={rankingTabRef}
              id="tab-ranking"
              type="button"
              role="tab"
              className="tab-btn"
              aria-selected={activeTab === 'ranking'}
              tabIndex={activeTab === 'ranking' ? 0 : -1}
              onClick={() => setActiveTab('ranking')}
            >
              Paliers ({visibleSortedResults.length})
            </button>
            <button
              ref={comparisonTabRef}
              id="tab-comparison"
              type="button"
              role="tab"
              className="tab-btn"
              aria-selected={activeTab === 'comparison'}
              tabIndex={activeTab === 'comparison' ? 0 : -1}
              onClick={() => setActiveTab('comparison')}
            >
              Comparatif &amp; sources
            </button>
          </div>

          <div role="tabpanel" aria-labelledby="tab-ranking" hidden={activeTab !== 'ranking'}>
            {visibleRankedResults.length === 0 && visibleInsufficientResults.length === 0 && (
              <div className="callout">
                <p className="callout__title">Aucun candidat affiché</p>
                <p>Réactivez au moins un candidat dans les paramètres ci-dessus.</p>
              </div>
            )}

            {(qualifiedBandGroups.length > 0 || excludedBandGroups.length > 0) && (
              <div className="redline-sections-stack">
                <section
                  className="redline-section redline-section--qualified"
                  aria-labelledby="qualified-section-heading"
                >
                  {(redlineCount > 0 && redlineStrictMode !== 'off') ||
                  excludedBandGroups.length > 0 ? (
                    <h2 id="qualified-section-heading" className="redline-section__heading">
                      Candidats qualifiés (
                      {qualifiedBandGroups.reduce((acc, b) => acc + b.items.length, 0)})
                    </h2>
                  ) : (
                    <h2 id="qualified-section-heading" className="visually-hidden">
                      Candidats qualifiés
                    </h2>
                  )}

                  {qualifiedBandGroups.length > 0 ? (
                    <div className="tie-bands-stack">
                      {qualifiedBandGroups.map((band) => {
                        const qualifiedNote =
                          band.stratum === 1
                            ? ' · Nuancé sur ligne rouge'
                            : band.stratum === 2
                              ? ' · Silence ligne rouge'
                              : '';
                        return (
                          <section
                            key={`${band.bandIndex}-${band.stratum}`}
                            className={`tie-band-group ${
                              band.bandIndex === 1 && band.stratum === 0
                                ? 'tie-band-group--first'
                                : ''
                            }`}
                            aria-label={`Palier ${band.bandIndex}`}
                          >
                            <div className="tie-band-group__header">
                              <h3 className="tie-band-group__title">
                                Palier {band.bandIndex}
                                {band.items.length > 1
                                  ? ` — ex-æquo (${band.items.length})`
                                  : ''}
                                {qualifiedNote}
                              </h3>
                            </div>
                            <ol className="results-list">
                              {band.items.map((item) => renderCandidateCard(item, band.bandIndex))}
                            </ol>
                          </section>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="callout">
                      <p className="callout__title">Aucun candidat qualifié</p>
                      <p>
                        Tous les candidats classables affichent une opposition ou un silence sur une
                        ligne rouge.
                      </p>
                    </div>
                  )}
                </section>

                {excludedBandGroups.length > 0 && (
                  <details
                    className="accordion-item section-accordion section-accordion--excluded"
                    open={isDesktop}
                  >
                    <summary className="accordion-summary">
                      <span className="accordion-summary__label">
                        Candidats écartés — ligne rouge ({excludedTotalCount})
                      </span>
                      <span className="accordion-summary__meta">Voir</span>
                    </summary>
                    <div className="accordion-body">
                      <div className="tie-bands-stack">
                        {excludedBandGroups.map((band) => {
                          const bandNote =
                            band.stratum === 3
                              ? ' · Ligne rouge enfreinte'
                              : band.stratum === 2
                                ? ' · Silence ligne rouge'
                                : '';
                          return (
                            <section
                              key={`${band.bandIndex}-${band.stratum}`}
                              className="tie-band-group tie-band-group--excluded"
                              aria-label={`Palier ${band.bandIndex}`}
                            >
                              <div className="tie-band-group__header">
                                <h3 className="tie-band-group__title">
                                  Palier {band.bandIndex}
                                  {band.items.length > 1
                                    ? ` — ex-æquo (${band.items.length})`
                                    : ''}
                                  {bandNote}
                                </h3>
                              </div>
                              <ol className="results-list">
                                {band.items.map((item) =>
                                  renderCandidateCard(item, band.bandIndex),
                                )}
                              </ol>
                            </section>
                          );
                        })}
                      </div>
                    </div>
                  </details>
                )}
              </div>
            )}

            {visibleRankedResults.length > 0 && (
              <details
                className="accordion-item section-accordion profile-axes-section"
                open={isDesktop}
              >
                <summary className="accordion-summary">
                  <span className="accordion-summary__label">
                    Tableau comparatif sur {activeThemesForProfile.length} axes
                  </span>
                  <span className="accordion-summary__meta">Indice prudent</span>
                </summary>
                <div className="accordion-body">
                  <div
                    className="matrix-table-wrap"
                    tabIndex={0}
                    role="region"
                    aria-labelledby="profile-axes-caption"
                  >
                    <table className="matrix-table profile-axes-table">
                      <caption id="profile-axes-caption">
                        Comparaison par axe thématique (indice prudent en %)
                      </caption>
                      <thead>
                        <tr>
                          <th scope="col">Axe thématique</th>
                          {visibleRankedResults.map((r) => (
                            <th key={r.candidate.id} scope="col">
                              {r.candidate.name}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {activeThemesForProfile.map((theme) => (
                          <tr key={theme.id}>
                            <th scope="row">{theme.shortLabel}</th>
                            {visibleRankedResults.map((r) => {
                              const themeStat = r.byTheme.find((b) => b.themeId === theme.id);
                              const val = themeStat?.adjustedProximity ?? null;
                              return (
                                <td key={`${r.candidate.id}-${theme.id}`}>
                                  {val !== null ? `${Math.round(val)} %` : '—'}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </details>
            )}

            {visibleInsufficientResults.length > 0 && (
              <details
                className="accordion-item section-accordion insufficient-disclosure"
                open={isDesktop}
              >
                <summary className="accordion-summary">
                  <span className="accordion-summary__label">
                    Données insuffisantes ({visibleInsufficientResults.length})
                  </span>
                  <span className="accordion-summary__meta">Non classés</span>
                </summary>
                <div className="accordion-body">
                  <p className="accordion-body__intro">
                    Moins de <strong>50 %</strong> de couverture pondérée (ou &lt; 30 % au-delà de
                    25 mesures communes) ou moins de <strong>5 mesures communes</strong>.
                  </p>
                  <ul className="results-list">
                    {visibleInsufficientResults.map((item) => renderCandidateCard(item, null))}
                  </ul>
                </div>
              </details>
            )}
          </div>

          <div
            role="tabpanel"
            aria-labelledby="tab-comparison"
            hidden={activeTab !== 'comparison'}
          >
            <ComparisonMatrix
              themes={themes}
              questions={questions}
              candidates={visibleCandidates}
              positions={positions}
              userAnswers={userAnswers}
              questionWeights={questionWeights}
              excludeHistoricalPre2025={excludeHistoricalPre2025}
              selectedCandidateId={selectedCandidateId}
              selectedThemeId={selectedThemeId}
              onSelectCandidate={setSelectedCandidateId}
              onSelectTheme={setSelectedThemeId}
            />
          </div>
        </div>
      </section>
    </>
  );
}

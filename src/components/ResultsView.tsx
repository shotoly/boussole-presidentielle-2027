import { useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { sortCandidateResults } from '../engine/scoring';
import type {
  Candidate,
  CandidatePosition,
  CandidateResult,
  Question,
  QuestionWeights,
  Theme,
  UserAnswers,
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
  onEditPriorities: () => void;
  onEditAnswers: () => void;
  onReset: () => void;
}

type ResultsTab = 'ranking' | 'comparison';

function formatSignedScore(value: number): string {
  return value > 0 ? `+${value}` : `${value}`;
}

export function ResultsView({
  results,
  themes,
  questions,
  candidates,
  positions,
  userAnswers,
  questionWeights,
  onEditPriorities,
  onEditAnswers,
  onReset,
}: ResultsViewProps) {
  const [activeTab, setActiveTab] = useState<ResultsTab>('ranking');
  const [relegateRedlines, setRelegateRedlines] = useState<boolean>(true);
  const [selectedCandidateId, setSelectedCandidateId] = useState<string>('all');
  const [selectedThemeId, setSelectedThemeId] = useState<string>('all');

  const rankingTabRef = useRef<HTMLButtonElement>(null);
  const comparisonTabRef = useRef<HTMLButtonElement>(null);

  const sortedResults = useMemo(
    () => sortCandidateResults(results, relegateRedlines),
    [results, relegateRedlines],
  );

  const rankedResults = useMemo(
    () => sortedResults.filter((r) => !r.insufficientData),
    [sortedResults],
  );

  const insufficientResults = useMemo(
    () => sortedResults.filter((r) => r.insufficientData),
    [sortedResults],
  );

  const sample = sortedResults[0];
  const answeredCount = sample?.answeredCount ?? 0;

  const priorityCount = questions.filter((q) => questionWeights[q.id] === 'priority').length;
  const redlineCount = questions.filter((q) => questionWeights[q.id] === 'redline').length;

  const handleInspectCandidate = (candidateId: string) => {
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

  const renderCandidateCard = (item: CandidateResult, rankNumber: number | null) => {
    const isRelegated = relegateRedlines && !item.insufficientData && item.redlineViolations.length > 0;
    const isTop = rankNumber !== null && rankNumber <= 3 && !isRelegated && item.displayProximity !== null;
    const scoreText = item.displayProximity !== null ? `${item.displayProximity} %` : 'Indéterminé';
    const dynamicPct = Math.round(item.dynamicCoverageRate * 100);
    const corpusPct = Math.round(item.corpusCoverageRate * 100);

    return (
      <li
        key={item.candidate.id}
        className={`result-card ${isTop ? 'result-card--top' : ''} ${
          item.redlineViolations.length > 0 ? 'result-card--redline' : ''
        }`}
      >
        <div className="result-card__head">
          <div className="result-card__person">
            {rankNumber !== null && (
              <span className="result-card__rank" aria-label={`Rang ${rankNumber}`}>
                #{rankNumber}
              </span>
            )}
            <CandidateAvatar candidate={item.candidate} size="lg" highlight={isTop} />
            <div>
              <h2 className="result-card__name">{item.candidate.name}</h2>
              <p className="result-card__party" style={{ margin: '0.2rem 0 0' }}>
                {item.candidate.party} · {item.candidate.family}
              </p>
              <div className="result-card__badges">
                {item.insufficientData && (
                  <span className="badge badge--warning">
                    Données insuffisantes ({item.comparedCount}/{answeredCount} communes)
                  </span>
                )}
                {item.lowCoverageWarning && (
                  <span
                    className="badge badge--warning"
                    title="Moins de 75 % des mesures documentées dans les sources primaires"
                  >
                    Couverture partielle (&lt; 75 %)
                  </span>
                )}
                {isRelegated && (
                  <span className="badge badge--relegated">Relégué (ligne rouge)</span>
                )}
                {item.redlineViolations.length > 0 && (
                  <span className="badge badge--desaccord-fort">
                    {item.redlineViolations.length} ligne
                    {item.redlineViolations.length > 1 ? 's' : ''} rouge
                    {item.redlineViolations.length > 1 ? 's' : ''} franchie
                    {item.redlineViolations.length > 1 ? 's' : ''}
                  </span>
                )}
                {item.redlineUndocumented.length > 0 && (
                  <span
                    className="badge badge--passe"
                    title={item.redlineUndocumented
                      .map((u) => `P${u.questionNumber}. ${u.statement}`)
                      .join(' · ')}
                  >
                    Position non documentée sur cette ligne rouge
                    {item.redlineUndocumented.length > 1
                      ? ` (${item.redlineUndocumented.length})`
                      : ''}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="result-card__score-box">
            <span className="result-card__percent">{scoreText}</span>
            <span className="result-card__coverage">
              {answeredCount > 0
                ? `basé sur ${item.comparedCount}/${answeredCount} mesures (${dynamicPct} %)`
                : `${item.documentedCount}/${item.totalQuestions} mesures documentées (${corpusPct} %)`}
            </span>
            <span className="result-card__corpus-meta">
              Corpus primaire : {item.documentedCount}/{item.totalQuestions} ({corpusPct} %)
            </span>
          </div>
        </div>

        <div
          className="meter-track"
          role="img"
          aria-label={`Compatibilité de ${scoreText} avec ${item.candidate.name}, basée sur ${item.comparedCount} mesures documentées sur ${answeredCount}`}
        >
          <div
            className="meter-fill"
            style={{
              ['--score-pct' as string]: `${item.displayProximity ?? 0}%`,
            }}
          />
        </div>

        {item.redlineViolations.length > 0 && (
          <div className="redline-alert" role="alert">
            <p className="redline-alert__title">
              Alerte Ligne rouge — Désaccord ou position médiane face à une ligne rouge (
              {item.redlineViolations.length} mesure{item.redlineViolations.length > 1 ? 's' : ''}) :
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

        <div className="theme-breakdown">
          {item.byTheme.map((themeItem) => {
            const themeMeta = themes.find((t) => t.id === themeItem.themeId);
            const pct =
              themeItem.proximity !== null ? `${Math.round(themeItem.proximity)} %` : '—';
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
                  {themeItem.comparedCount}/{themeItem.answeredInTheme} comp. ·{' '}
                  {themeItem.documentedInTheme}/{themeItem.totalInTheme} doc.
                </div>
              </div>
            );
          })}
        </div>

        {item.candidate.note && (
          <p className="candidate-overview-card__note" style={{ marginBottom: '0.75rem' }}>
            {item.candidate.note}
          </p>
        )}

        <div className="result-card__footer">
          <a href={item.candidate.mainSourceUrl} target="_blank" rel="noopener noreferrer">
            Source primaire : {item.candidate.mainSourceLabel} ↗
          </a>
          <button
            type="button"
            className="btn btn--secondary btn--small"
            onClick={() => handleInspectCandidate(item.candidate.id)}
          >
            Voir les positions sourcées de {item.candidate.name}
          </button>
        </div>
      </li>
    );
  };

  return (
    <>
      <section className="results-header">
        <div className="container">
          <span className="hero__eyebrow">
            Résultats indicatifs · Matrice d&apos;accord 5×5 sur sources primaires · 13 décembre 2026
          </span>
          <h1>Votre proximité avec les programmes 2027</h1>
          <p className="hero__lead">
            Calcul établi à partir de <strong>{answeredCount}</strong> question
            {answeredCount > 1 ? 's' : ''} répondue{answeredCount > 1 ? 's' : ''} sur{' '}
            {questions.length} (y compris les positions intermédiaires <code>0</code>, hors
            questions passées). Les candidats dont la couverture dynamique est inférieure à{' '}
            <strong>50 %</strong> (ou moins de <strong>5 mesures communes</strong>) sont séparés du
            podium.
          </p>

          <div className="hero__actions">
            <button type="button" className="btn btn--secondary" onClick={onEditAnswers}>
              Modifier mes réponses ({answeredCount}/{questions.length})
            </button>
            <button type="button" className="btn btn--secondary" onClick={onEditPriorities}>
              Priorités (×2 : {priorityCount}) &amp; Lignes rouges ({redlineCount})
            </button>
            <button type="button" className="btn btn--tertiary" onClick={onReset}>
              Recommencer à zéro
            </button>
          </div>

          <div className="redline-toggle-bar">
            <label className="redline-toggle" htmlFor="relegate-redlines-toggle">
              <input
                id="relegate-redlines-toggle"
                type="checkbox"
                checked={relegateRedlines}
                onChange={(e) => setRelegateRedlines(e.target.checked)}
              />
              <span>Reléguer les candidats enfreignant une ligne rouge en bas de classement</span>
            </label>
          </div>
        </div>
      </section>

      <section className="section">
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
              Classement &amp; synthèse ({results.length} candidats)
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
              Comparatif détaillé &amp; sources
            </button>
          </div>

          <div role="tabpanel" aria-labelledby="tab-ranking" hidden={activeTab !== 'ranking'}>
            {rankedResults.length > 0 && (
              <ol className="results-list">
                {rankedResults.map((item, idx) => renderCandidateCard(item, idx + 1))}
              </ol>
            )}

            {insufficientResults.length > 0 && (
              <section
                className="insufficient-section"
                aria-labelledby="insufficient-heading"
              >
                <h2 id="insufficient-heading">
                  Données insuffisantes pour un classement fiable ({insufficientResults.length})
                </h2>
                <p>
                  Les candidatures ci-dessous disposent de moins de <strong>50 %</strong> de
                  couverture dynamique sur vos réponses ou de moins de{' '}
                  <strong>5 mesures communes</strong>. Elles sont exclues du classement principal
                  afin d&apos;éviter tout biais de faible échantillon.
                </p>
                <ul className="results-list">
                  {insufficientResults.map((item) => renderCandidateCard(item, null))}
                </ul>
              </section>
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
              candidates={candidates}
              positions={positions}
              userAnswers={userAnswers}
              questionWeights={questionWeights}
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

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
    const scoreText = item.displayProximity !== null ? `${item.displayProximity} %` : '—';
    const dynamicPct = Math.round(item.dynamicCoverageRate * 100);
    const corpusPct = Math.round(item.corpusCoverageRate * 100);

    const hasBadges =
      item.insufficientData ||
      item.lowCoverageWarning ||
      isRelegated ||
      item.redlineViolations.length > 0 ||
      item.redlineUndocumented.length > 0;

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
            <div className="result-card__identity-col">
              <h2 className="result-card__name">{item.candidate.name}</h2>
              <p className="result-card__party">{item.candidate.party}</p>
            </div>
          </div>

          <div className="result-card__score-box">
            <span className="result-card__percent">{scoreText}</span>
            <span className="result-card__coverage">
              {answeredCount > 0
                ? `${item.comparedCount}/${answeredCount} mes. (${dynamicPct} %)`
                : `${item.documentedCount}/${item.totalQuestions} doc.`}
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

        <div className="result-card__meta-row">
          <span className="result-card__corpus-meta">
            Corpus primaire : {item.documentedCount}/{item.totalQuestions} ({corpusPct} %)
          </span>
          {hasBadges && (
            <div className="result-card__badges">
              {item.insufficientData && (
                <span className="badge badge--warning">
                  Données insuffisantes ({item.comparedCount}/{answeredCount})
                </span>
              )}
              {item.lowCoverageWarning && (
                <span
                  className="badge badge--warning"
                  title="Moins de 75 % des mesures documentées dans les sources primaires"
                >
                  Couverture &lt; 75 %
                </span>
              )}
              {isRelegated && (
                <span className="badge badge--relegated">Relégué</span>
              )}
              {item.redlineViolations.length > 0 && (
                <span className="badge badge--desaccord-fort">
                  {item.redlineViolations.length} ligne
                  {item.redlineViolations.length > 1 ? 's' : ''} rouge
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
                  Ligne rouge non documentée
                  {item.redlineUndocumented.length > 1
                    ? ` (${item.redlineUndocumented.length})`
                    : ''}
                </span>
              )}
            </div>
          )}
        </div>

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
            Détail par axe ({item.byTheme.length})
          </summary>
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
        </details>

        <div className="result-card__footer">
          <a href={item.candidate.mainSourceUrl} target="_blank" rel="noopener noreferrer">
            Source primaire ↗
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

  return (
    <>
      <section className="results-header">
        <div className="container">
          <span className="hero__eyebrow">
            Matrice 5×5 · {answeredCount}/{questions.length} réponses · 13 déc. 2026
          </span>
          <h1>Vos résultats 2027</h1>
          <p className="hero__lead">
            Classement indicatif basé sur vos réponses (hors questions passées). Les candidatures à
            moins de <strong>50 %</strong> de couverture commune sont séparées du podium.
          </p>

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
            <button type="button" className="btn-link" onClick={onReset}>
              Réinitialiser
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
              <span>Reléguer les candidats enfreignant une ligne rouge</span>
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
              Classement ({results.length})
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
                  Données insuffisantes ({insufficientResults.length})
                </h2>
                <p>
                  Moins de <strong>50 %</strong> de couverture dynamique ou moins de{' '}
                  <strong>5 mesures communes</strong> : exclues du podium.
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

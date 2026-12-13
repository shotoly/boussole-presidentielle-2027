import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import type {
  Candidate,
  CandidatePosition,
  CandidateResult,
  PriorityThemes,
  Question,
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
  priorityThemes: PriorityThemes;
  onTogglePriority: (themeId: string) => void;
  onEditAnswers: () => void;
  onReset: () => void;
}

type ResultsTab = 'ranking' | 'comparison';

export function ResultsView({
  results,
  themes,
  questions,
  candidates,
  positions,
  userAnswers,
  priorityThemes,
  onTogglePriority,
  onEditAnswers,
  onReset,
}: ResultsViewProps) {
  const [activeTab, setActiveTab] = useState<ResultsTab>('ranking');
  const [selectedCandidateId, setSelectedCandidateId] = useState<string>('all');
  const [selectedThemeId, setSelectedThemeId] = useState<string>('all');

  const rankingTabRef = useRef<HTMLButtonElement>(null);
  const comparisonTabRef = useRef<HTMLButtonElement>(null);

  const answeredCount = results[0]?.answeredCount ?? 0;

  const handleInspectCandidate = (candidateId: string) => {
    setSelectedCandidateId(candidateId);
    setSelectedThemeId('all');
    setActiveTab('comparison');
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft' || event.key === 'Home' || event.key === 'End') {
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

  return (
    <>
      <section className="results-header">
        <div className="container">
          <span className="hero__eyebrow">
            Résultats indicatifs · Distance de Manhattan normalisée · État au 13 décembre 2026
          </span>
          <h1>Votre proximité avec les programmes 2027</h1>
          <p className="hero__lead">
            Calcul établi à partir de vos <strong>{answeredCount}</strong> réponse
            {answeredCount > 1 ? 's' : ''} sur {questions.length}. Les mesures non documentées pour
            un candidat (<code>null</code>) sont exclues de son dénominateur et signalées par le
            compteur <em>« basé sur X/{answeredCount} mesures »</em>.
          </p>

          <div className="hero__actions">
            <button type="button" className="btn btn--secondary" onClick={onEditAnswers}>
              Modifier mes réponses
            </button>
            <button type="button" className="btn btn--tertiary" onClick={onReset}>
              Recommencer à zéro
            </button>
          </div>

          <div className="priority-toolbar">
            <p className="priority-toolbar__title">
              Ajuster vos thèmes prioritaires en direct (poids ×2) :
            </p>
            <div className="priority-chips" role="group" aria-label="Basculer les thèmes prioritaires fois deux">
              {themes.map((theme) => {
                const active = Boolean(priorityThemes[theme.id]);
                return (
                  <button
                    key={theme.id}
                    type="button"
                    className="priority-chip"
                    aria-pressed={active}
                    onClick={() => onTogglePriority(theme.id)}
                  >
                    {theme.shortLabel} {active ? '×2 ✓' : ''}
                  </button>
                );
              })}
            </div>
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

          <div
            role="tabpanel"
            aria-labelledby="tab-ranking"
            hidden={activeTab !== 'ranking'}
          >
            <ol className="results-list">
              {results.map((item, idx) => {
                const isTop = idx < 3 && item.displayProximity !== null;
                const scoreText =
                  item.displayProximity !== null ? `${item.displayProximity} %` : 'N/A';

                return (
                  <li
                    key={item.candidate.id}
                    className={`result-card ${isTop ? 'result-card--top' : ''}`}
                  >
                    <div className="result-card__head">
                      <div className="result-card__person">
                        <span className="result-card__rank" aria-label={`Rang ${idx + 1}`}>
                          #{idx + 1}
                        </span>
                        <CandidateAvatar candidate={item.candidate} size="lg" highlight={isTop} />
                        <div>
                          <h2 className="result-card__name">{item.candidate.name}</h2>
                          <p className="result-card__party" style={{ margin: '0.2rem 0 0' }}>
                            {item.candidate.party} · {item.candidate.family}
                          </p>
                        </div>
                      </div>

                      <div className="result-card__score-box">
                        <span className="result-card__percent">{scoreText}</span>
                        <span className="result-card__coverage">
                          basé sur {item.comparedCount}/{item.answeredCount} mesure
                          {item.answeredCount > 1 ? 's' : ''}
                        </span>
                      </div>
                    </div>

                    <div
                      className="meter-track"
                      role="img"
                      aria-label={`Proximité de ${scoreText} avec ${item.candidate.name}, basée sur ${item.comparedCount} mesures sur ${item.answeredCount}`}
                    >
                      <div
                        className="meter-fill"
                        style={{
                          ['--score-pct' as string]: `${item.displayProximity ?? 0}%`,
                        }}
                      />
                    </div>

                    <div className="theme-breakdown">
                      {item.byTheme.map((themeItem) => {
                        const themeMeta = themes.find((t) => t.id === themeItem.themeId);
                        const pct =
                          themeItem.proximity !== null ? `${Math.round(themeItem.proximity)} %` : '—';
                        return (
                          <div
                            key={themeItem.themeId}
                            className={`theme-pill ${themeItem.isPriority ? 'theme-pill--priority' : ''}`}
                          >
                            <div className="theme-pill__top">
                              <span>
                                {themeMeta?.shortLabel}
                                {themeItem.isPriority ? ' ×2' : ''}
                              </span>
                              <span>{pct}</span>
                            </div>
                            <div className="theme-pill__meta">
                              {themeItem.comparedCount}/{themeItem.answeredInTheme} mes.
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
                      <a
                        href={item.candidate.mainSourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Programme de référence : {item.candidate.mainSourceLabel} ↗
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
              })}
            </ol>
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
              priorityThemes={priorityThemes}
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

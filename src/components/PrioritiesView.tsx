import { useMemo, useState } from 'react';
import { isValidScore } from '../engine/scoring';
import { useIsDesktop } from '../hooks/useIsDesktop';
import type {
  NullableScore,
  Question,
  QuestionImportance,
  QuestionWeights,
  ScoreValue,
  Theme,
  UserAnswers,
} from '../types/election';
import { SCORE_LABELS } from '../types/election';

interface PrioritiesViewProps {
  themes: Theme[];
  questions: Question[];
  answers: UserAnswers;
  questionWeights: QuestionWeights;
  answeredCount: number;
  totalQuestions: number;
  onSelectAnswer: (questionId: string, score: NullableScore) => void;
  onSetImportance: (questionId: string, importance: QuestionImportance) => void;
  onBackToQuiz: () => void;
  onShowResults: () => void;
}

type StatusFilter = 'all' | 'answered' | 'skipped' | 'weighted';

const SCORE_CHOICES: ScoreValue[] = [-2, -1, 0, 1, 2];

const IMPORTANCE_CHOICES: Array<{ value: QuestionImportance; label: string; title: string }> = [
  { value: 'normal', label: 'Standard', title: 'Poids normal (×1)' },
  {
    value: 'priority',
    label: 'Priorité ×2',
    title: 'Compte deux fois plus dans votre score final',
  },
  {
    value: 'redline',
    label: 'Ligne rouge',
    title: 'Sujet éliminatoire : écarte les candidats opposés ou silencieux (compte aussi ×2)',
  },
];

export function PrioritiesView({
  themes,
  questions,
  answers,
  questionWeights,
  answeredCount,
  totalQuestions,
  onSelectAnswer,
  onSetImportance,
  onBackToQuiz,
  onShowResults,
}: PrioritiesViewProps) {
  const isDesktop = useIsDesktop();
  const [selectedThemeId, setSelectedThemeId] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const priorityCount = questions.filter((q) => questionWeights[q.id] === 'priority').length;
  const redlineCount = questions.filter((q) => questionWeights[q.id] === 'redline').length;

  const filteredQuestions = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return questions.filter((q) => {
      if (selectedThemeId !== 'all' && q.themeId !== selectedThemeId) {
        return false;
      }

      const userScore = answers[q.id] ?? null;
      const isAnswered = isValidScore(userScore);
      const importance: QuestionImportance = questionWeights[q.id] ?? 'normal';

      if (statusFilter === 'answered' && !isAnswered) return false;
      if (statusFilter === 'skipped' && isAnswered) return false;
      if (statusFilter === 'weighted' && importance === 'normal') return false;

      if (normalizedQuery !== '') {
        const numberText = `p${q.number}`;
        const matchesStatement = q.statement.toLowerCase().includes(normalizedQuery);
        const matchesNumber =
          String(q.number).includes(normalizedQuery) || numberText.includes(normalizedQuery);
        if (!matchesStatement && !matchesNumber) {
          return false;
        }
      }

      return true;
    });
  }, [questions, selectedThemeId, statusFilter, searchQuery, answers, questionWeights]);

  const visibleThemes = useMemo(() => {
    const base =
      selectedThemeId === 'all' ? themes : themes.filter((t) => t.id === selectedThemeId);
    return base.filter((t) => filteredQuestions.some((q) => q.themeId === t.id));
  }, [themes, selectedThemeId, filteredQuestions]);

  const activeFiltersCount =
    (selectedThemeId !== 'all' ? 1 : 0) +
    (statusFilter !== 'all' ? 1 : 0) +
    (searchQuery.trim() !== '' ? 1 : 0);

  const hasActiveFilters = activeFiltersCount > 0;

  return (
    <section className="section section--compact-mobile">
      <div className="container">
        <span className="hero__eyebrow">
          Révision &amp; Pondération · {answeredCount}/{totalQuestions} réponses
        </span>
        <h1>Priorités &amp; Lignes rouges</h1>
        <p className="hero__lead">
          Ajustez vos réponses et indiquez les sujets qui comptent le plus pour vous :
        </p>

        <ul className="priorities-legend" aria-label="Explication des pondérations">
          <li>
            <span className="badge badge--info">Priorité ×2</span>{' '}
            <span>Compte deux fois plus dans votre pourcentage final.</span>
          </li>
          <li>
            <span className="badge badge--desaccord-fort">Ligne rouge</span>{' '}
            <span>
              Sujet éliminatoire (et ×2) : écarte les candidats en désaccord ou silencieux (avis
              tranché requis, ≠ 0).
            </span>
          </li>
        </ul>

        <div className="priorities-summary" role="status">
          <span className="badge badge--info">
            {priorityCount} priorité{priorityCount > 1 ? 's' : ''} (×2)
          </span>
          <span className="badge badge--desaccord-fort">
            {redlineCount} ligne{redlineCount > 1 ? 's' : ''} rouge{redlineCount > 1 ? 's' : ''}
          </span>
          <span className="badge badge--non-documente">
            {filteredQuestions.length}/{questions.length} affichées
          </span>
        </div>

        <details
          className="priorities-filters-drawer"
          open={isDesktop || hasActiveFilters}
        >
          <summary className="priorities-filters-drawer__summary">
            <span>Filtrer / Rechercher</span>
            {hasActiveFilters && (
              <span className="badge badge--info">
                {activeFiltersCount} actif{activeFiltersCount > 1 ? 's' : ''}
              </span>
            )}
          </summary>

          <div
            className="filters-bar priorities-filters"
            role="region"
            aria-label="Filtrer les propositions"
          >
            <div className="filter-field">
              <label htmlFor="priorities-theme-filter">Axe thématique</label>
              <select
                id="priorities-theme-filter"
                value={selectedThemeId}
                onChange={(e) => setSelectedThemeId(e.target.value)}
              >
                <option value="all">Tous les axes ({themes.length})</option>
                {themes.map((theme, idx) => (
                  <option key={theme.id} value={theme.id}>
                    Axe {idx + 1} · {theme.shortLabel}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-field">
              <label htmlFor="priorities-status-filter">Statut</label>
              <select
                id="priorities-status-filter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
              >
                <option value="all">Toutes ({questions.length})</option>
                <option value="answered">Répondues ({answeredCount})</option>
                <option value="skipped">
                  Passées ({questions.length - answeredCount})
                </option>
                <option value="weighted">
                  Priorités &amp; Lignes rouges ({priorityCount + redlineCount})
                </option>
              </select>
            </div>

            <div className="filter-field filter-field--search">
              <label htmlFor="priorities-search">Recherche rapide</label>
              <input
                id="priorities-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Mot-clé ou n° (ex. SMIC, 12)..."
              />
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                className="btn btn--tertiary btn--small"
                onClick={() => {
                  setSelectedThemeId('all');
                  setStatusFilter('all');
                  setSearchQuery('');
                }}
              >
                Réinitialiser
              </button>
            )}
          </div>
        </details>

        {filteredQuestions.length === 0 ? (
          <div className="callout">
            <p className="callout__title">Aucune proposition ne correspond à ces filtres</p>
            <p>Élargissez le filtre par axe, statut ou mot-clé pour afficher les questions.</p>
          </div>
        ) : (
          <div className="priorities-axes">
            {visibleThemes.map((theme, visibleIdx) => {
              const axisIndex = themes.findIndex((t) => t.id === theme.id);
              const themeQuestions = filteredQuestions.filter((q) => q.themeId === theme.id);
              const themeAnsweredCount = themeQuestions.filter((q) =>
                isValidScore(answers[q.id] ?? null),
              ).length;
              const themeWeightedCount = themeQuestions.filter(
                (q) => questionWeights[q.id] && questionWeights[q.id] !== 'normal',
              ).length;

              return (
                <details
                  key={theme.id}
                  className="priority-axis-block"
                  open={isDesktop || hasActiveFilters || visibleIdx === 0}
                >
                  <summary className="priority-axis-block__summary">
                    <span className="priority-axis-block__label">
                      Axe {axisIndex + 1} · {theme.shortLabel}
                    </span>
                    <span className="priority-axis-block__meta">
                      {themeAnsweredCount}/{themeQuestions.length} rép.
                      {themeWeightedCount > 0 ? ` · ${themeWeightedCount} pond.` : ''}
                    </span>
                  </summary>

                  <ul className="priority-question-list">
                    {themeQuestions.map((q) => {
                      const userScore = answers[q.id] ?? null;
                      const isAnswered = isValidScore(userScore);
                      const importance: QuestionImportance = questionWeights[q.id] ?? 'normal';

                      return (
                        <li
                          key={q.id}
                          className={`priority-question-row priority-question-row--${importance}`}
                        >
                          <div className="priority-question-row__info">
                            <span className="priority-question-row__statement">
                              <strong>P{q.number}.</strong> {q.statement}
                            </span>
                          </div>

                          <div className="priority-question-row__controls">
                            <div
                              className="inline-scale-group"
                              role="group"
                              aria-label={`Réponse directe pour la proposition ${q.number}`}
                            >
                              {SCORE_CHOICES.map((scoreVal) => {
                                const active = userScore === scoreVal;
                                return (
                                  <button
                                    key={scoreVal}
                                    type="button"
                                    aria-pressed={active}
                                    aria-label={`Proposition ${q.number} : ${SCORE_LABELS[scoreVal]}`}
                                    title={SCORE_LABELS[scoreVal]}
                                    className={`inline-scale-btn ${
                                      active ? 'inline-scale-btn--active' : ''
                                    }`}
                                    onClick={() => onSelectAnswer(q.id, scoreVal)}
                                  >
                                    {scoreVal > 0 ? `+${scoreVal}` : scoreVal}
                                  </button>
                                );
                              })}
                              <button
                                type="button"
                                aria-pressed={!isAnswered}
                                aria-label={`Proposition ${q.number} : Passer / Sans avis`}
                                className={`inline-scale-btn inline-scale-btn--skip ${
                                  !isAnswered ? 'inline-scale-btn--skip-active' : ''
                                }`}
                                onClick={() => onSelectAnswer(q.id, null)}
                              >
                                Passer
                              </button>
                            </div>

                            <div
                              className="priority-segmented"
                              role="radiogroup"
                              aria-label={`Importance de la proposition ${q.number}`}
                            >
                              {IMPORTANCE_CHOICES.map((choice) => {
                                const active = importance === choice.value;
                                return (
                                  <button
                                    key={choice.value}
                                    type="button"
                                    role="radio"
                                    aria-checked={active}
                                    title={choice.title}
                                    className={`priority-seg-btn priority-seg-btn--${choice.value} ${
                                      active ? 'priority-seg-btn--active' : ''
                                    }`}
                                    onClick={() => onSetImportance(q.id, choice.value)}
                                  >
                                    {choice.label}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </details>
              );
            })}
          </div>
        )}

        <div className="quiz-controls__nav priorities-footer-nav">
          <button type="button" className="btn btn--secondary" onClick={onBackToQuiz}>
            ← Questionnaire
          </button>
          <button
            type="button"
            className="btn btn--primary"
            onClick={onShowResults}
            disabled={answeredCount === 0}
          >
            Voir résultats →
          </button>
        </div>
      </div>
    </section>
  );
}

import type { PriorityThemes, Theme } from '../types/election';

interface PrioritiesViewProps {
  themes: Theme[];
  priorityThemes: PriorityThemes;
  answeredCount: number;
  totalQuestions: number;
  onTogglePriority: (themeId: string) => void;
  onBackToQuiz: () => void;
  onShowResults: () => void;
}

export function PrioritiesView({
  themes,
  priorityThemes,
  answeredCount,
  totalQuestions,
  onTogglePriority,
  onBackToQuiz,
  onShowResults,
}: PrioritiesViewProps) {
  const selectedCount = themes.filter((t) => priorityThemes[t.id]).length;

  return (
    <section className="section">
      <div className="container">
        <span className="hero__eyebrow">Étape facultative · Pondération ×2</span>
        <h1>Sélectionnez vos thèmes prioritaires</h1>
        <p className="hero__lead">
          Vous avez répondu à <strong>{answeredCount}</strong> question
          {answeredCount > 1 ? 's' : ''} sur {totalQuestions}. Cochez ci-dessous les thèmes qui
          comptent le plus dans votre choix : leur poids sera <strong>doublé (×2)</strong> dans le
          calcul de proximité. Vous pourrez modifier ces priorités en direct sur l&apos;écran des
          résultats.
        </p>

        <div className="priorities-grid" role="group" aria-label="Thèmes prioritaires pondérés fois deux">
          {themes.map((theme) => {
            const isSelected = Boolean(priorityThemes[theme.id]);
            const inputId = `priority-${theme.id}`;
            return (
              <label
                key={theme.id}
                htmlFor={inputId}
                className={`priority-card ${isSelected ? 'priority-card--selected' : ''}`}
              >
                <input
                  id={inputId}
                  type="checkbox"
                  className="priority-card__checkbox"
                  checked={isSelected}
                  onChange={() => onTogglePriority(theme.id)}
                />
                <span>
                  <strong>{theme.label}</strong>
                  {isSelected && <span className="priority-badge">Poids ×2</span>}
                  <br />
                  <span style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                    {theme.description}
                  </span>
                </span>
              </label>
            );
          })}
        </div>

        <div className="quiz-controls">
          <button type="button" className="btn btn--secondary" onClick={onBackToQuiz}>
            ← Retour aux questions
          </button>
          <button
            type="button"
            className="btn btn--primary"
            onClick={onShowResults}
            disabled={answeredCount === 0}
          >
            Afficher mes résultats
            {selectedCount > 0 ? ` (${selectedCount} thème${selectedCount > 1 ? 's' : ''} ×2)` : ''} →
          </button>
        </div>
      </div>
    </section>
  );
}

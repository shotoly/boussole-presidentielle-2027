import { isValidScore } from '../engine/scoring';
import type {
  Question,
  QuestionImportance,
  QuestionWeights,
  Theme,
  UserAnswers,
} from '../types/election';
import { SHORT_SCORE_LABELS } from '../types/election';

interface PrioritiesViewProps {
  themes: Theme[];
  questions: Question[];
  answers: UserAnswers;
  questionWeights: QuestionWeights;
  answeredCount: number;
  totalQuestions: number;
  onSetImportance: (questionId: string, importance: QuestionImportance) => void;
  onBackToQuiz: () => void;
  onShowResults: () => void;
}

const IMPORTANCE_CHOICES: Array<{ value: QuestionImportance; label: string }> = [
  { value: 'normal', label: 'Standard' },
  { value: 'priority', label: 'Priorité ×2' },
  { value: 'redline', label: 'Ligne rouge' },
];

export function PrioritiesView({
  themes,
  questions,
  answers,
  questionWeights,
  answeredCount,
  totalQuestions,
  onSetImportance,
  onBackToQuiz,
  onShowResults,
}: PrioritiesViewProps) {
  const priorityCount = questions.filter((q) => questionWeights[q.id] === 'priority').length;
  const redlineCount = questions.filter((q) => questionWeights[q.id] === 'redline').length;

  return (
    <section className="section">
      <div className="container">
        <span className="hero__eyebrow">Pondération · {answeredCount}/{totalQuestions} réponses</span>
        <h1>Priorités &amp; Lignes rouges</h1>
        <p className="hero__lead">
          Doublez le poids de vos mesures clés (<strong>×2</strong>) ou posez une{' '}
          <strong>ligne rouge</strong> (alerte et relégation en cas de désaccord).
        </p>

        <div className="priorities-summary" role="status">
          <span className="badge badge--info">
            {priorityCount} prioritaire{priorityCount > 1 ? 's' : ''} (×2)
          </span>
          <span className="badge badge--desaccord-fort">
            {redlineCount} ligne{redlineCount > 1 ? 's' : ''} rouge{redlineCount > 1 ? 's' : ''}
          </span>
        </div>

        <div className="priorities-axes">
          {themes.map((theme, idx) => {
            const themeQuestions = questions.filter((q) => q.themeId === theme.id);
            return (
              <section
                key={theme.id}
                className="priority-axis-block"
                aria-labelledby={`axis-heading-${theme.id}`}
              >
                <h2 id={`axis-heading-${theme.id}`} className="priority-axis-block__title">
                  Axe {idx + 1} · {theme.shortLabel}
                </h2>

                <ul className="priority-question-list">
                  {themeQuestions.map((q) => {
                    const userScore = answers[q.id] ?? null;
                    const importance: QuestionImportance = questionWeights[q.id] ?? 'normal';
                    const answerLabel = isValidScore(userScore)
                      ? `${SHORT_SCORE_LABELS[userScore]} (${userScore > 0 ? `+${userScore}` : userScore})`
                      : 'Passée';

                    return (
                      <li
                        key={q.id}
                        className={`priority-question-row priority-question-row--${importance}`}
                      >
                        <div className="priority-question-row__info">
                          <span className="priority-question-row__statement">
                            <strong>{q.number}.</strong> {q.statement}
                          </span>
                          <span className="priority-question-row__answer">
                            Votre avis : <strong>{answerLabel}</strong>
                          </span>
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
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>

        <div className="quiz-controls__nav priorities-footer-nav">
          <button type="button" className="btn btn--secondary" onClick={onBackToQuiz}>
            ← Questions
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

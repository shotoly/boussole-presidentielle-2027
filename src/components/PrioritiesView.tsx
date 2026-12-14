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
  { value: 'normal', label: 'Standard ×1' },
  { value: 'priority', label: 'Prioritaire ×2' },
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
        <span className="hero__eyebrow">Pondération mesure par mesure · Priorités &amp; Lignes rouges</span>
        <h1>Ajustez l&apos;importance de chaque proposition</h1>
        <p className="hero__lead">
          Vous avez répondu à <strong>{answeredCount}</strong> proposition
          {answeredCount > 1 ? 's' : ''} sur {totalQuestions}. Pour chaque mesure, vous pouvez
          laisser le poids <strong>Standard (×1)</strong>, la marquer comme{' '}
          <strong>Prioritaire (×2)</strong> pour doubler son poids dans le calcul, ou la définir
          comme <strong>Ligne rouge</strong> (poids ×2 et alerte explicite sur tout candidat en
          opposition de signe).
        </p>

        <div className="callout" role="status">
          <p className="callout__compact">
            Sélection actuelle : <strong>{priorityCount}</strong> mesure
            {priorityCount > 1 ? 's' : ''} prioritaire{priorityCount > 1 ? 's' : ''} (×2) ·{' '}
            <strong>{redlineCount}</strong> ligne{redlineCount > 1 ? 's' : ''} rouge
            {redlineCount > 1 ? 's' : ''}.
          </p>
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
                  Axe {idx + 1} · {theme.label}
                </h2>

                <ul className="priority-question-list">
                  {themeQuestions.map((q) => {
                    const userScore = answers[q.id] ?? null;
                    const importance: QuestionImportance = questionWeights[q.id] ?? 'normal';
                    const answerLabel = isValidScore(userScore)
                      ? `${SHORT_SCORE_LABELS[userScore]} (${userScore > 0 ? `+${userScore}` : userScore})`
                      : 'Non répondue / Passée';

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
                            Votre réponse : <strong>{answerLabel}</strong>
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
            {priorityCount + redlineCount > 0
              ? ` (${priorityCount} ×2 · ${redlineCount} ligne${redlineCount > 1 ? 's' : ''} rouge)`
              : ''} →
          </button>
        </div>
      </div>
    </section>
  );
}

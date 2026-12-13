import type { NullableScore, Question, ScoreValue, Theme, UserAnswers } from '../types/election';
import { SCORE_LABELS } from '../types/election';

interface QuestionnaireViewProps {
  themes: Theme[];
  questions: Question[];
  currentIndex: number;
  answers: UserAnswers;
  onSelectAnswer: (questionId: string, score: NullableScore) => void;
  onChangeIndex: (index: number) => void;
  onFinishToPriorities: () => void;
  onReset: () => void;
}

const SCALE_VALUES: ScoreValue[] = [-2, -1, 0, 1, 2];

function formatScoreCode(value: ScoreValue): string {
  return value > 0 ? `+${value}` : `${value}`;
}

export function QuestionnaireView({
  themes,
  questions,
  currentIndex,
  answers,
  onSelectAnswer,
  onChangeIndex,
  onFinishToPriorities,
  onReset,
}: QuestionnaireViewProps) {
  const currentQuestion = questions[currentIndex];
  const currentTheme = themes.find((t) => t.id === currentQuestion.themeId);
  const currentAnswer = answers[currentQuestion.id] ?? null;

  const answeredCount = questions.filter((q) => {
    const v = answers[q.id];
    return v !== undefined && v !== null;
  }).length;

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === questions.length - 1;

  const handleJumpTheme = (themeId: string) => {
    const firstIdx = questions.findIndex((q) => q.themeId === themeId);
    if (firstIdx >= 0) {
      onChangeIndex(firstIdx);
    }
  };

  const handleSkip = () => {
    onSelectAnswer(currentQuestion.id, null);
    if (!isLast) {
      onChangeIndex(currentIndex + 1);
    } else {
      onFinishToPriorities();
    }
  };

  return (
    <section className="quiz-shell">
      <div className="container">
        <h1>Questionnaire — Présidentielle 2027</h1>

        <div className="quiz-progress-box">
          <div className="quiz-progress-header">
            <span>
              <strong>
                Question {currentIndex + 1} sur {questions.length}
              </strong>{' '}
              · {currentTheme?.label}
            </span>
            <span>
              {answeredCount} réponse{answeredCount > 1 ? 's' : ''} enregistrée
              {answeredCount > 1 ? 's' : ''} sur {questions.length}
            </span>
          </div>
          <label htmlFor="quiz-progress" className="visually-hidden">
            Avancement du questionnaire
          </label>
          <progress
            id="quiz-progress"
            className="quiz-progress-bar"
            value={currentIndex + 1}
            max={questions.length}
          />

          <div className="theme-stepper" role="group" aria-label="Accès rapide par thème">
            {themes.map((theme, idx) => {
              const isActive = theme.id === currentQuestion.themeId;
              return (
                <button
                  key={theme.id}
                  type="button"
                  className={`theme-stepper__btn ${isActive ? 'theme-stepper__btn--active' : ''}`}
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => handleJumpTheme(theme.id)}
                >
                  {idx + 1}. {theme.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        <article className="question-card" aria-labelledby="question-heading">
          <span className="question-card__theme">{currentTheme?.label}</span>
          <h2 id="question-heading" className="question-card__statement">
            {currentQuestion.statement}
          </h2>
          <p className="question-card__context">{currentQuestion.context}</p>

          <fieldset className="scale-fieldset">
            <legend className="scale-legend">
              Quelle est votre position sur cette proposition ? (échelle de -2 à +2)
            </legend>
            <div className="scale-options">
              {SCALE_VALUES.map((val) => {
                const inputId = `q-${currentQuestion.id}-score-${val}`;
                const checked = currentAnswer === val;
                return (
                  <div key={val} className="scale-option">
                    <input
                      id={inputId}
                      className="scale-option__input"
                      type="radio"
                      name={`question-${currentQuestion.id}`}
                      value={val}
                      checked={checked}
                      onChange={() => onSelectAnswer(currentQuestion.id, val)}
                    />
                    <label htmlFor={inputId} className="scale-option__label">
                      <span className="scale-option__code">{formatScoreCode(val)}</span>
                      <span>{SCORE_LABELS[val]}</span>
                    </label>
                  </div>
                );
              })}
            </div>
          </fieldset>

          <div className="quiz-controls">
            <div className="quiz-controls__group">
              <button
                type="button"
                className="btn btn--secondary"
                disabled={isFirst}
                onClick={() => onChangeIndex(currentIndex - 1)}
              >
                ← Précédente
              </button>
              <button type="button" className="btn btn--tertiary" onClick={handleSkip}>
                Passer cette question
              </button>
            </div>

            <div className="quiz-controls__group">
              {!isLast ? (
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => onChangeIndex(currentIndex + 1)}
                >
                  Question suivante →
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={onFinishToPriorities}
                >
                  Choisir mes thèmes prioritaires (×2) →
                </button>
              )}
            </div>
          </div>

          <div className="question-dots" role="group" aria-label="Navigation directe par numéro de question">
            {questions.map((q, idx) => {
              const isAnswered = answers[q.id] !== undefined && answers[q.id] !== null;
              const isCurrent = idx === currentIndex;
              const statusLabel = isAnswered ? 'répondue' : 'non répondue';
              return (
                <button
                  key={q.id}
                  type="button"
                  className={`question-dot ${isAnswered ? 'question-dot--answered' : ''} ${isCurrent ? 'question-dot--current' : ''}`}
                  aria-label={`Question ${idx + 1} (${statusLabel})`}
                  aria-current={isCurrent ? 'true' : undefined}
                  onClick={() => onChangeIndex(idx)}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </article>

        <div className="quiz-controls" style={{ borderTop: 'none', marginTop: '1rem' }}>
          <button
            type="button"
            className="btn btn--tertiary btn--small"
            onClick={onReset}
            disabled={answeredCount === 0}
          >
            Effacer mes réponses
          </button>
          {answeredCount > 0 && !isLast && (
            <button
              type="button"
              className="btn btn--secondary btn--small"
              onClick={onFinishToPriorities}
            >
              Passer directement aux priorités et résultats ({answeredCount}/{questions.length})
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

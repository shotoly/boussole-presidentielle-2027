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

interface QuestionnaireViewProps {
  themes: Theme[];
  questions: Question[];
  currentIndex: number;
  answers: UserAnswers;
  questionWeights: QuestionWeights;
  onSelectAnswer: (questionId: string, score: NullableScore) => void;
  onSetImportance: (questionId: string, importance: QuestionImportance) => void;
  onChangeIndex: (index: number) => void;
  onFinishToPriorities: () => void;
  onReset: () => void;
}

const SCALE_VALUES: ScoreValue[] = [-2, -1, 0, 1, 2];

const IMPORTANCE_OPTIONS: Array<{
  value: QuestionImportance;
  label: string;
  hint: string;
}> = [
  { value: 'normal', label: 'Standard (×1)', hint: 'Poids normal' },
  { value: 'priority', label: 'Prioritaire (×2)', hint: 'Compte double' },
  { value: 'redline', label: 'Ligne rouge', hint: 'Poids ×2 + alerte si opposition' },
];

function formatScoreCode(value: ScoreValue): string {
  return value > 0 ? `+${value}` : `${value}`;
}

export function QuestionnaireView({
  themes,
  questions,
  currentIndex,
  answers,
  questionWeights,
  onSelectAnswer,
  onSetImportance,
  onChangeIndex,
  onFinishToPriorities,
  onReset,
}: QuestionnaireViewProps) {
  const currentQuestion = questions[currentIndex];
  const currentTheme = themes.find((t) => t.id === currentQuestion.themeId);
  const currentAnswer = answers[currentQuestion.id] ?? null;
  const currentImportance: QuestionImportance =
    questionWeights[currentQuestion.id] ?? 'normal';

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
                Proposition {currentQuestion.number} sur {questions.length}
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

          <div className="theme-stepper" role="group" aria-label="Accès rapide par axe">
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
          <span className="question-card__theme">
            Axe {themes.findIndex((t) => t.id === currentQuestion.themeId) + 1} ·{' '}
            {currentTheme?.label}
          </span>
          <h2 id="question-heading" className="question-card__statement">
            {currentQuestion.number}. {currentQuestion.statement}
          </h2>

          <details key={currentQuestion.id} className="help-disclosure">
            <summary className="help-disclosure__summary">Comprendre cette mesure</summary>
            <div className="help-disclosure__body">
              <p className="help-disclosure__context">{currentQuestion.help.context}</p>
              <div className="help-disclosure__args">
                <div className="help-disclosure__arg">
                  <h3>Arguments des partisans</h3>
                  <p>{currentQuestion.help.pro}</p>
                </div>
                <div className="help-disclosure__arg">
                  <h3>Arguments des opposants</h3>
                  <p>{currentQuestion.help.con}</p>
                </div>
              </div>
            </div>
          </details>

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
            <p className="scale-note">
              <strong>0 (Position intermédiaire / Nuancée)</strong> est inclus dans le calcul via la
              matrice 5×5 (100 % d&apos;accord avec une position intermédiaire, 65 % avec une
              position modérée). Pour exclure cette question du calcul, cliquez sur{' '}
              <strong>« Passer / Sans avis »</strong>.
            </p>
          </fieldset>

          <fieldset className="importance-fieldset">
            <legend className="importance-legend">
              Importance de cette mesure dans votre choix (facultatif) :
            </legend>
            <div className="importance-options">
              {IMPORTANCE_OPTIONS.map((opt) => {
                const impId = `imp-${currentQuestion.id}-${opt.value}`;
                const active = currentImportance === opt.value;
                return (
                  <div key={opt.value} className="importance-option">
                    <input
                      id={impId}
                      type="radio"
                      className="importance-option__input"
                      name={`importance-${currentQuestion.id}`}
                      value={opt.value}
                      checked={active}
                      onChange={() => onSetImportance(currentQuestion.id, opt.value)}
                    />
                    <label
                      htmlFor={impId}
                      className={`importance-option__label importance-option__label--${opt.value}`}
                    >
                      <strong>{opt.label}</strong>
                      <span>{opt.hint}</span>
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
                Passer / Sans avis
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
                  Vérifier mes priorités &amp; lignes rouges →
                </button>
              )}
            </div>
          </div>

          <div
            className="question-dots"
            role="group"
            aria-label="Navigation directe par numéro de question"
          >
            {questions.map((q, idx) => {
              const isAnswered = answers[q.id] !== undefined && answers[q.id] !== null;
              const isCurrent = idx === currentIndex;
              const imp = questionWeights[q.id];
              const statusLabel = isAnswered ? 'répondue' : 'non répondue';
              const impLabel =
                imp === 'redline' ? ', ligne rouge' : imp === 'priority' ? ', prioritaire ×2' : '';
              return (
                <button
                  key={q.id}
                  type="button"
                  className={`question-dot ${isAnswered ? 'question-dot--answered' : ''} ${
                    isCurrent ? 'question-dot--current' : ''
                  } ${imp === 'redline' ? 'question-dot--redline' : ''}`}
                  aria-label={`Proposition ${q.number} (${statusLabel}${impLabel})`}
                  aria-current={isCurrent ? 'true' : undefined}
                  onClick={() => onChangeIndex(idx)}
                >
                  {q.number}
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
            disabled={answeredCount === 0 && Object.keys(questionWeights).length === 0}
          >
            Effacer mes réponses
          </button>
          {answeredCount > 0 && !isLast && (
            <button
              type="button"
              className="btn btn--secondary btn--small"
              onClick={onFinishToPriorities}
            >
              Passer à la pondération et aux résultats ({answeredCount}/{questions.length})
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

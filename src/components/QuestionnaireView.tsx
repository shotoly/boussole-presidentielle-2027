import { useEffect, useRef, useState } from 'react';
import { isValidScore } from '../engine/scoring';
import { shouldSwapProCon } from '../engine/session';
import type {
  NullableScore,
  Question,
  QuestionImportance,
  QuestionWeights,
  QuizMode,
  ScoreValue,
  Theme,
  UserAnswers,
} from '../types/election';
import { SCORE_LABELS } from '../types/election';

interface QuestionnaireViewProps {
  themes: Theme[];
  questions: Question[];
  quizMode: QuizMode;
  complementaryCount: number;
  sessionSeed: number;
  currentIndex: number;
  answers: UserAnswers;
  questionWeights: QuestionWeights;
  onSelectAnswer: (questionId: string, score: NullableScore) => void;
  onSetImportance: (questionId: string, importance: QuestionImportance) => void;
  onChangeIndex: (index: number) => void;
  onExtendToFull: () => void;
  onFinishToPriorities: () => void;
  onViewResults: () => void;
  onReset: () => void;
}

const SCALE_VALUES: ScoreValue[] = [-2, -1, 0, 1, 2];

const IMPORTANCE_OPTIONS: Array<{
  value: QuestionImportance;
  label: string;
  shortLabel: string;
  hint: string;
}> = [
  { value: 'normal', label: 'Standard (×1)', shortLabel: 'Standard', hint: 'Poids normal' },
  { value: 'priority', label: 'Prioritaire (×2)', shortLabel: 'Priorité ×2', hint: 'Compte double' },
  { value: 'redline', label: 'Ligne rouge', shortLabel: 'Ligne rouge', hint: '×2 + alerte veto' },
];

function formatScoreCode(value: ScoreValue): string {
  return value > 0 ? `+${value}` : `${value}`;
}

export function QuestionnaireView({
  themes,
  questions,
  quizMode,
  complementaryCount,
  sessionSeed,
  currentIndex,
  answers,
  questionWeights,
  onSelectAnswer,
  onSetImportance,
  onChangeIndex,
  onExtendToFull,
  onFinishToPriorities,
  onViewResults,
  onReset,
}: QuestionnaireViewProps) {
  const [dismissedMilestones, setDismissedMilestones] = useState<Record<number, boolean>>({});
  const [confirmReset, setConfirmReset] = useState<boolean>(false);
  const questionCardRef = useRef<HTMLElement>(null);
  const previousIndexRef = useRef<number>(currentIndex);

  useEffect(() => {
    setDismissedMilestones({});
    setConfirmReset(false);
  }, [sessionSeed]);

  useEffect(() => {
    if (!confirmReset) return;
    const timer = window.setTimeout(() => setConfirmReset(false), 5000);
    return () => window.clearTimeout(timer);
  }, [confirmReset]);

  // Recentre la carte de question lorsqu'on change d'étape après avoir fait défiler les arguments
  useEffect(() => {
    if (previousIndexRef.current === currentIndex) return;
    previousIndexRef.current = currentIndex;
    const card = questionCardRef.current;
    if (!card || typeof window === 'undefined') return;
    const rect = card.getBoundingClientRect();
    if (rect.top < 0 || rect.top > window.innerHeight * 0.45) {
      const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      card.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }, [currentIndex]);

  if (questions.length === 0) {
    return null;
  }

  const currentQuestion = questions[currentIndex];
  const currentTheme = themes.find((t) => t.id === currentQuestion.themeId);
  const currentThemeIndex = themes.findIndex((t) => t.id === currentQuestion.themeId);
  const currentAnswer = answers[currentQuestion.id] ?? null;
  const currentImportance: QuestionImportance =
    questionWeights[currentQuestion.id] ?? 'normal';

  const answeredCount = questions.filter((q) => isValidScore(answers[q.id] ?? null)).length;
  const hasAnySessionInput =
    Object.keys(answers).length > 0 || Object.keys(questionWeights).length > 0;

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === questions.length - 1;
  const swapProCon = shouldSwapProCon(sessionSeed, currentQuestion.id);
  const contextSources = currentQuestion.help.contextSources ?? [];
  const codingRubric = currentQuestion.codingRubric;

  const isMilestoneStep =
    quizMode === 'full' &&
    questions.length >= 75 &&
    (currentIndex === 25 || currentIndex === 50 || currentIndex === 75) &&
    !dismissedMilestones[currentIndex];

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

  const proBlock = (
    <div key="pro" className="help-disclosure__arg">
      <h3>Arguments favorables</h3>
      <p>{currentQuestion.help.pro}</p>
    </div>
  );

  const conBlock = (
    <div key="con" className="help-disclosure__arg">
      <h3>Arguments opposés</h3>
      <p>{currentQuestion.help.con}</p>
    </div>
  );

  return (
    <section className="quiz-shell">
      <div className="container">
        <h1 className="quiz-page-title">
          Questionnaire ({quizMode === 'express' ? 'Mode Express' : 'Mode Approfondi'}) —
          Présidentielle 2027
        </h1>

        <div className="quiz-progress-box">
          <div className="quiz-progress-header">
            <span className="quiz-progress-header__step">
              <strong>
                Question {currentIndex + 1} / {questions.length}
              </strong>
              <span className="quiz-progress-header__ref">Réf. P{currentQuestion.number}</span>
              <span className="quiz-progress-header__theme">{currentTheme?.shortLabel}</span>
            </span>
            <span className="quiz-progress-header__count">
              {answeredCount}/{questions.length} rép.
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

          <details className="quiz-jump-drawer">
            <summary className="quiz-jump-drawer__summary">
              Accès rapide · Axes &amp; questions (1–{questions.length}, ordre randomisé)
            </summary>
            <div className="quiz-jump-drawer__body">
              <div className="theme-stepper" role="group" aria-label="Accès rapide par axe">
                {themes.map((theme, idx) => {
                  const isActive = theme.id === currentQuestion.themeId;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      className={`theme-stepper__btn ${
                        isActive ? 'theme-stepper__btn--active' : ''
                      }`}
                      aria-current={isActive ? 'step' : undefined}
                      onClick={() => handleJumpTheme(theme.id)}
                    >
                      {idx + 1}. {theme.shortLabel}
                    </button>
                  );
                })}
              </div>

              <div
                className="question-dots"
                role="group"
                aria-label="Navigation directe par étape du questionnaire"
              >
                {questions.map((q, idx) => {
                  const isAnswered = isValidScore(answers[q.id] ?? null);
                  const isSkipped = answers[q.id] === null;
                  const isCurrent = idx === currentIndex;
                  const imp = questionWeights[q.id];
                  const statusLabel = isAnswered
                    ? 'répondue'
                    : isSkipped
                      ? 'passée'
                      : 'non répondue';
                  const impLabel =
                    imp === 'redline'
                      ? ', ligne rouge'
                      : imp === 'priority'
                        ? ', prioritaire ×2'
                        : '';
                  return (
                    <button
                      key={q.id}
                      type="button"
                      className={`question-dot ${isAnswered ? 'question-dot--answered' : ''} ${
                        isSkipped ? 'question-dot--skipped' : ''
                      } ${isCurrent ? 'question-dot--current' : ''} ${
                        imp === 'redline' ? 'question-dot--redline' : ''
                      }`}
                      title={`Étape ${idx + 1} · Proposition P${q.number}`}
                      aria-label={`Étape ${idx + 1}, Proposition ${q.number} (${statusLabel}${impLabel})`}
                      aria-current={isCurrent ? 'true' : undefined}
                      onClick={() => onChangeIndex(idx)}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </details>
        </div>

        {isMilestoneStep && (
          <div className="milestone-banner" role="region" aria-label="Jalon de progression">
            <div className="milestone-banner__body">
              <p className="milestone-banner__title">
                Palier {currentIndex}/{questions.length} atteint
              </p>
              <p className="milestone-banner__text">
                Prenez une courte pause ou consultez déjà vos résultats partiels sans perdre votre
                avancement.
              </p>
            </div>
            <div className="milestone-banner__actions">
              <button
                type="button"
                className="btn btn--secondary btn--small"
                onClick={onViewResults}
                disabled={answeredCount === 0}
              >
                Résultats partiels ({answeredCount})
              </button>
              <button
                type="button"
                className="btn btn--primary btn--small"
                onClick={() =>
                  setDismissedMilestones((prev) => ({ ...prev, [currentIndex]: true }))
                }
              >
                Poursuivre
              </button>
            </div>
          </div>
        )}

        <article ref={questionCardRef} className="question-card" aria-labelledby="question-heading">
          <div className="question-card__meta-top">
            <span className="question-card__theme">
              Axe {currentThemeIndex + 1} · {currentTheme?.shortLabel}
            </span>
            <span className="question-card__num-pill">Proposition P{currentQuestion.number}</span>
          </div>

          <h2 id="question-heading" className="question-card__statement">
            {currentQuestion.statement}
          </h2>

          <div className="context-box" aria-label="Contexte factuel">
            <p className="context-box__text">{currentQuestion.help.context}</p>
            {contextSources.length > 0 && (
              <div className="context-box__sources">
                <span className="context-box__sources-label">Sources contextuelles :</span>
                <ul className="context-box__sources-list">
                  {contextSources.map((src, idx) => (
                    <li key={`${src.url}-${idx}`}>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        referrerPolicy="no-referrer"
                      >
                        {src.label} ({src.date}) ↗
                      </a>
                    </li>
                  ))}
                </ul>
                <span className="context-box__ext-hint">
                  Liens externes (<code>no-referrer</code>) : les sites cibles peuvent journaliser la
                  visite.
                </span>
              </div>
            )}
          </div>

          <details key={`${currentQuestion.id}-args`} className="help-disclosure">
            <summary className="help-disclosure__summary">
              Arguments favorables &amp; opposés (ordre alterné)
            </summary>
            <div className="help-disclosure__body">
              <div className="help-disclosure__args">
                {swapProCon ? (
                  <>
                    {conBlock}
                    {proBlock}
                  </>
                ) : (
                  <>
                    {proBlock}
                    {conBlock}
                  </>
                )}
              </div>
            </div>
          </details>

          {codingRubric && (
            <details key={`${currentQuestion.id}-rubric`} className="rubric-disclosure">
              <summary className="rubric-disclosure__summary">
                Repères de codage de l&apos;échelle (-2 à +2)
              </summary>
              <dl className="rubric-list">
                <div className="rubric-list__row">
                  <dt>-2</dt>
                  <dd>{codingRubric.scaleMinus2}</dd>
                </div>
                <div className="rubric-list__row">
                  <dt>-1</dt>
                  <dd>{codingRubric.scaleMinus1}</dd>
                </div>
                <div className="rubric-list__row">
                  <dt>0</dt>
                  <dd>{codingRubric.scale0}</dd>
                </div>
                <div className="rubric-list__row">
                  <dt>+1</dt>
                  <dd>{codingRubric.scalePlus1}</dd>
                </div>
                <div className="rubric-list__row">
                  <dt>+2</dt>
                  <dd>{codingRubric.scalePlus2}</dd>
                </div>
              </dl>
            </details>
          )}

          <fieldset className="scale-fieldset">
            <legend className="scale-legend">Votre position (-2 à +2)</legend>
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
                      <span className="scale-option__text">{SCORE_LABELS[val]}</span>
                    </label>
                  </div>
                );
              })}
            </div>
            <p className="scale-note">
              <strong>0 (Position intermédiaire / Nuancée)</strong> compte dans le score · utilisez{' '}
              <strong>« Passer / Sans avis »</strong> pour ne pas répondre à cette mesure.
            </p>
          </fieldset>

          <fieldset className="importance-fieldset">
            <legend className="importance-legend">Importance (facultatif)</legend>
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
                      <strong className="importance-option__title">{opt.shortLabel}</strong>
                      <span className="importance-option__hint">{opt.hint}</span>
                    </label>
                  </div>
                );
              })}
            </div>
          </fieldset>

          {quizMode === 'express' && isLast && complementaryCount > 0 && (
            <div className="callout express-extend-callout">
              <p className="callout__title">
                Vous avez terminé les {questions.length} questions du Mode Express
              </p>
              <p>
                Vous pouvez consulter vos résultats dès maintenant ou prolonger sans perdre aucune
                réponse ni pondération déjà saisie.
              </p>
              <div className="express-extend-callout__actions">
                <button type="button" className="btn btn--secondary" onClick={onExtendToFull}>
                  Affiner avec les {complementaryCount} questions complémentaires (Mode{' '}
                  {questions.length + complementaryCount} questions)
                </button>
              </div>
            </div>
          )}

          <div className="quiz-controls">
            <div className="quiz-controls__nav">
              <button
                type="button"
                className="btn btn--secondary"
                disabled={isFirst}
                onClick={() => onChangeIndex(currentIndex - 1)}
              >
                ← Précédente
              </button>

              {!isLast ? (
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => onChangeIndex(currentIndex + 1)}
                >
                  Suivante →
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={onFinishToPriorities}
                >
                  Priorités &amp; résultats →
                </button>
              )}
            </div>

            <div className="quiz-controls__sub">
              <button
                type="button"
                className="btn btn--tertiary btn--small"
                onClick={handleSkip}
              >
                Passer / Sans avis
              </button>
              {answeredCount > 0 && !isLast && (
                <button
                  type="button"
                  className="btn btn--secondary btn--small"
                  onClick={onFinishToPriorities}
                >
                  Priorités &amp; résultats ({answeredCount}/{questions.length})
                </button>
              )}
              <button
                type="button"
                className={`btn-link ${confirmReset ? 'btn-link--danger' : ''}`}
                onClick={() => {
                  if (!confirmReset) {
                    setConfirmReset(true);
                    return;
                  }
                  setConfirmReset(false);
                  onReset();
                }}
                disabled={!hasAnySessionInput}
                aria-live="polite"
              >
                {confirmReset ? 'Confirmer l’effacement ?' : 'Effacer tout'}
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

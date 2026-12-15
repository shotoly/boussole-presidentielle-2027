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
  shortLabel: string;
  hint: string;
}> = [
  { value: 'normal', shortLabel: 'Standard', hint: 'Normal' },
  { value: 'priority', shortLabel: 'Priorité ×2', hint: 'Compte double' },
  { value: 'redline', shortLabel: 'Ligne rouge', hint: 'Éliminatoire' },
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
  const [jumpOpen, setJumpOpen] = useState<boolean>(false);
  const [contextExpanded, setContextExpanded] = useState<boolean>(false);
  const [importanceHelpOpen, setImportanceHelpOpen] = useState<boolean>(false);
  const [confirmReset, setConfirmReset] = useState<boolean>(false);
  const questionCardRef = useRef<HTMLElement>(null);
  const previousIndexRef = useRef<number>(currentIndex);

  useEffect(() => {
    setDismissedMilestones({});
    setConfirmReset(false);
    setJumpOpen(false);
  }, [sessionSeed]);

  useEffect(() => {
    if (!confirmReset) return;
    const timer = window.setTimeout(() => setConfirmReset(false), 5000);
    return () => window.clearTimeout(timer);
  }, [confirmReset]);

  const currentQuestion = questions[currentIndex];
  const currentQuestionId = currentQuestion?.id ?? '';

  // Réinitialise l'état déplié du contexte à chaque nouvelle question
  useEffect(() => {
    setContextExpanded(false);
  }, [currentQuestionId]);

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

  if (questions.length === 0 || !currentQuestion) {
    return null;
  }

  const currentTheme = themes.find((t) => t.id === currentQuestion.themeId);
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
      setJumpOpen(false);
    }
  };

  const handleJumpQuestion = (idx: number) => {
    onChangeIndex(idx);
    setJumpOpen(false);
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

  const selectedAnswerText = isValidScore(currentAnswer)
    ? `${SCORE_LABELS[currentAnswer]} (${formatScoreCode(currentAnswer)})`
    : null;

  return (
    <section className="quiz-shell">
      <div className="container">
        <h1 className="quiz-page-title">
          Questionnaire ({quizMode === 'express' ? 'Mode Express' : 'Mode Approfondi'}) —
          Présidentielle 2027
        </h1>

        <div className="quiz-progress-box">
          <div className="quiz-progress-row">
            <button
              type="button"
              className="quiz-progress-trigger"
              aria-expanded={jumpOpen}
              aria-controls="quiz-jump-panel"
              onClick={() => setJumpOpen((prev) => !prev)}
            >
              <strong className="quiz-progress-trigger__num">
                Q. {currentIndex + 1}/{questions.length}
              </strong>
              <span
                className={`quiz-progress-trigger__chevron ${
                  jumpOpen ? 'quiz-progress-trigger__chevron--open' : ''
                }`}
                aria-hidden="true"
              >
                ▾
              </span>
              {currentTheme && (
                <span className="quiz-progress-trigger__theme">· {currentTheme.shortLabel}</span>
              )}
            </button>

            <button
              type="button"
              className="quiz-progress-results-btn"
              onClick={onViewResults}
              disabled={answeredCount === 0}
              title={
                answeredCount === 0
                  ? 'Répondez à au moins une question pour voir vos résultats'
                  : 'Consulter vos résultats actuels'
              }
            >
              Résultats ({answeredCount}/{questions.length})
            </button>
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

          {jumpOpen && (
            <div id="quiz-jump-panel" className="quiz-jump-panel">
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
                      title={`Étape ${idx + 1}`}
                      aria-label={`Étape ${idx + 1} (${statusLabel}${impLabel})`}
                      aria-current={isCurrent ? 'true' : undefined}
                      onClick={() => handleJumpQuestion(idx)}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="quiz-jump-panel__footer">
                <button
                  type="button"
                  className="btn btn--secondary btn--small"
                  onClick={() => {
                    setJumpOpen(false);
                    onFinishToPriorities();
                  }}
                >
                  Priorités &amp; lignes rouges
                </button>
                <button
                  type="button"
                  className={`btn-link ${confirmReset ? 'btn-link--danger' : ''}`}
                  onClick={() => {
                    if (!confirmReset) {
                      setConfirmReset(true);
                      return;
                    }
                    setConfirmReset(false);
                    setJumpOpen(false);
                    onReset();
                  }}
                  disabled={!hasAnySessionInput}
                  aria-live="polite"
                >
                  {confirmReset ? 'Confirmer l’effacement ?' : 'Effacer tout'}
                </button>
              </div>
            </div>
          )}
        </div>

        {isMilestoneStep && (
          <div className="milestone-banner" role="region" aria-label="Jalon de progression">
            <div className="milestone-banner__body">
              <p className="milestone-banner__title">
                Palier {currentIndex}/{questions.length} atteint
              </p>
              <p className="milestone-banner__text">
                Consultez déjà vos résultats partiels ou poursuivez sans perdre votre avancement.
              </p>
            </div>
            <div className="milestone-banner__actions">
              <button
                type="button"
                className="btn btn--secondary btn--small"
                onClick={onViewResults}
                disabled={answeredCount === 0}
              >
                Résultats ({answeredCount})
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
            <span className="question-card__num-pill">Proposition P{currentQuestion.number}</span>
          </div>

          <h2 id="question-heading" className="question-card__statement">
            {currentQuestion.statement}
          </h2>

          <div className="context-box context-box--compact" aria-label="Contexte, arguments et explications">
            <p
              className={`context-box__text ${
                !contextExpanded ? 'context-box__text--clamped context-box__text--clickable' : ''
              }`}
              onClick={() => {
                if (!contextExpanded) {
                  setContextExpanded(true);
                }
              }}
            >
              {currentQuestion.help.context}
            </p>
            <button
              type="button"
              className="context-box__toggle"
              aria-expanded={contextExpanded}
              aria-controls={`context-extra-${currentQuestion.id}`}
              onClick={() => setContextExpanded((prev) => !prev)}
            >
              {contextExpanded
                ? 'Réduire ▴'
                : 'Voir plus · Arguments & explications ▾'}
            </button>

            {contextExpanded && (
              <div id={`context-extra-${currentQuestion.id}`} className="context-box__extra">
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

                {codingRubric && (
                  <div className="help-disclosure__section">
                    <h3 className="help-disclosure__subheading">
                      Repères de codage de l&apos;échelle (-2 à +2)
                    </h3>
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
                  </div>
                )}
              </div>
            )}
          </div>

          {contextSources.length > 0 && (
            <details key={`${currentQuestion.id}-sources`} className="help-disclosure sources-disclosure">
              <summary className="help-disclosure__summary">
                Sources factuelles ({contextSources.length})
              </summary>
              <div className="help-disclosure__body">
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
              </div>
            </details>
          )}

          <fieldset className="scale-fieldset">
            <legend className="visually-hidden">Votre position de -2 à +2</legend>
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

            <div className="scale-poles" aria-hidden="true">
              <span>← Opposé</span>
              <span>Nuancé</span>
              <span>Favorable →</span>
            </div>

            <p
              className={`scale-selected-readout ${
                selectedAnswerText ? 'scale-selected-readout--active' : ''
              }`}
              aria-live="polite"
            >
              {selectedAnswerText ?? 'Choisissez une note (-2 à +2) ou passez'}
            </p>

            {isFirst && (
              <p className="scale-note">
                <strong>0</strong> compte dans le score · <strong>Passer</strong> exclut la
                question.
              </p>
            )}
          </fieldset>

          <fieldset className="importance-fieldset">
            <legend className="visually-hidden">Importance de cette question (facultatif)</legend>
            <div className="importance-header">
              <span className="importance-header__label">Importance pour vous</span>
              <button
                type="button"
                className="importance-help-btn"
                aria-expanded={importanceHelpOpen}
                aria-controls="importance-help-panel"
                onClick={() => setImportanceHelpOpen((prev) => !prev)}
              >
                {importanceHelpOpen ? 'Masquer l’aide' : '? À quoi ça sert'}
              </button>
            </div>

            {importanceHelpOpen && (
              <div id="importance-help-panel" className="importance-help-box">
                <p>
                  <strong>Priorité ×2 :</strong> cette question compte{' '}
                  <strong>deux fois plus</strong> dans votre score final.
                </p>
                <p>
                  <strong>Ligne rouge :</strong> sujet <strong>éliminatoire</strong> (compte aussi
                  ×2). Un candidat qui défend l&apos;avis opposé — ou qui reste silencieux sur ce
                  sujet — est écarté de vos candidats qualifiés.{' '}
                  <em>Actif uniquement avec un avis tranché (-2, -1, +1 ou +2).</em>
                </p>
              </div>
            )}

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

            {currentImportance === 'priority' && (
              <p className="importance-feedback importance-feedback--priority" aria-live="polite">
                Compte double dans votre pourcentage final.
              </p>
            )}

            {currentImportance === 'redline' && (
              <p
                className={`importance-feedback ${
                  currentAnswer === null || currentAnswer === 0
                    ? 'importance-feedback--warn'
                    : 'importance-feedback--redline'
                }`}
                aria-live="polite"
              >
                {currentAnswer === null || currentAnswer === 0
                  ? 'Choisissez un avis tranché (-2, -1, +1 ou +2) pour activer l’effet éliminatoire.'
                  : 'Éliminatoire : écarte les candidats en désaccord (ou silencieux) et compte ×2.'}
              </p>
            )}
          </fieldset>

          {quizMode === 'express' && isLast && complementaryCount > 0 && (
            <div className="callout express-extend-callout">
              <p className="callout__title">
                Mode Express terminé ({questions.length} questions)
              </p>
              <p>
                Consultez vos résultats ou prolongez sans perdre vos réponses ni vos pondérations.
              </p>
              <div className="express-extend-callout__actions">
                <button type="button" className="btn btn--secondary btn--small" onClick={onExtendToFull}>
                  Affiner (+{complementaryCount} questions · Mode{' '}
                  {questions.length + complementaryCount})
                </button>
              </div>
            </div>
          )}

          <div className="quiz-controls">
            <div className="quiz-controls__nav quiz-controls__nav--trio">
              <button
                type="button"
                className="btn btn--secondary quiz-nav-btn"
                aria-label="Question précédente"
                disabled={isFirst}
                onClick={() => onChangeIndex(currentIndex - 1)}
              >
                <span className="quiz-nav-btn__full" aria-hidden="true">
                  ← Précédente
                </span>
                <span className="quiz-nav-btn__short" aria-hidden="true">
                  ← Préc.
                </span>
              </button>

              <button
                type="button"
                className="btn btn--tertiary quiz-nav-btn quiz-nav-btn--skip"
                aria-label="Passer cette question (sans avis)"
                onClick={handleSkip}
              >
                Passer
              </button>

              {!isLast ? (
                <button
                  type="button"
                  className="btn btn--primary quiz-nav-btn"
                  aria-label="Question suivante"
                  onClick={() => onChangeIndex(currentIndex + 1)}
                >
                  <span className="quiz-nav-btn__full" aria-hidden="true">
                    Suivante →
                  </span>
                  <span className="quiz-nav-btn__short" aria-hidden="true">
                    Suiv. →
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn--primary quiz-nav-btn"
                  aria-label="Terminer et accéder aux priorités et résultats"
                  onClick={onFinishToPriorities}
                >
                  <span className="quiz-nav-btn__full" aria-hidden="true">
                    Priorités &amp; résultats →
                  </span>
                  <span className="quiz-nav-btn__short" aria-hidden="true">
                    Terminer →
                  </span>
                </button>
              )}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

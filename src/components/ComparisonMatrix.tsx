import { useMemo } from 'react';
import {
  buildPositionMap,
  getAgreementKind,
  getAgreementLabel,
  isRedlineViolation as checkRedlineViolation,
  isValidScore,
} from '../engine/scoring';
import type {
  Candidate,
  CandidatePosition,
  Question,
  QuestionWeights,
  Theme,
  UserAnswers,
} from '../types/election';
import { SCORE_LABELS, SHORT_SCORE_LABELS } from '../types/election';
import { CandidateAvatar } from './CandidateAvatar';

interface ComparisonMatrixProps {
  themes: Theme[];
  questions: Question[];
  candidates: Candidate[];
  positions: CandidatePosition[];
  userAnswers: UserAnswers;
  questionWeights: QuestionWeights;
  selectedCandidateId: string;
  selectedThemeId: string;
  onSelectCandidate: (candidateId: string) => void;
  onSelectTheme: (themeId: string) => void;
}

export function ComparisonMatrix({
  themes,
  questions,
  candidates,
  positions,
  userAnswers,
  questionWeights,
  selectedCandidateId,
  selectedThemeId,
  onSelectCandidate,
  onSelectTheme,
}: ComparisonMatrixProps) {
  const positionMap = useMemo(() => buildPositionMap(positions), [positions]);

  const visibleThemes =
    selectedThemeId === 'all' ? themes : themes.filter((t) => t.id === selectedThemeId);

  const visibleCandidates =
    selectedCandidateId === 'all'
      ? candidates
      : candidates.filter((c) => c.id === selectedCandidateId);

  return (
    <div>
      <div className="filters-bar" role="region" aria-label="Filtres du comparatif détaillé">
        <div className="filter-field">
          <label htmlFor="filter-candidate">Filtrer par candidat</label>
          <select
            id="filter-candidate"
            value={selectedCandidateId}
            onChange={(e) => onSelectCandidate(e.target.value)}
          >
            <option value="all">Tous les candidats ({candidates.length})</option>
            {candidates.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} — {c.party}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="filter-theme">Filtrer par axe thématique</label>
          <select
            id="filter-theme"
            value={selectedThemeId}
            onChange={(e) => onSelectTheme(e.target.value)}
          >
            <option value="all">Tous les axes ({themes.length})</option>
            {themes.map((t, idx) => (
              <option key={t.id} value={t.id}>
                Axe {idx + 1} · {t.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="accordion-group">
        {visibleThemes.map((theme, idx) => {
          const themeQuestions = questions.filter((q) => q.themeId === theme.id);
          const defaultOpen = idx === 0 || selectedThemeId !== 'all' || selectedCandidateId !== 'all';

          return (
            <details key={theme.id} className="accordion-item" open={defaultOpen}>
              <summary className="accordion-summary">
                <span className="accordion-summary__label">{theme.label}</span>
                <span className="accordion-summary__meta">
                  {themeQuestions.length} proposition{themeQuestions.length > 1 ? 's' : ''}
                </span>
              </summary>

              <div className="accordion-body">
                {themeQuestions.map((question) => {
                  const userScore = userAnswers[question.id] ?? null;
                  const imp = questionWeights[question.id] ?? 'normal';

                  return (
                    <div key={question.id} className="question-comparison">
                      <div className="question-comparison__header">
                        <h3 className="question-comparison__title">
                          {question.number}. {question.statement}
                        </h3>
                        {imp === 'priority' && (
                          <span className="badge badge--info">Prioritaire ×2</span>
                        )}
                        {imp === 'redline' && (
                          <span className="badge badge--desaccord-fort">Ligne rouge</span>
                        )}
                      </div>

                      <p className="question-comparison__user">
                        Votre réponse :{' '}
                        <strong>
                          {isValidScore(userScore)
                            ? `${SCORE_LABELS[userScore]} (${userScore > 0 ? `+${userScore}` : userScore})`
                            : 'Question passée (exclue du calcul)'}
                        </strong>
                      </p>

                      <ul className="positions-list">
                        {visibleCandidates.map((candidate) => {
                          const pos = positionMap.get(`${candidate.id}::${question.id}`);
                          const score = pos?.score ?? null;
                          const agreement = getAgreementKind(userScore, score);
                          const agreementText = getAgreementLabel(agreement);
                          const isRedlineViolation =
                            imp === 'redline' &&
                            checkRedlineViolation(userScore, score);
                          const isRedlineUndocumented =
                            imp === 'redline' &&
                            isValidScore(userScore) &&
                            !isValidScore(score);

                          return (
                            <li
                              key={candidate.id}
                              className={`position-card ${
                                isRedlineViolation ? 'position-card--redline' : ''
                              }`}
                            >
                              <div className="position-card__top">
                                <span className="position-card__candidate-group">
                                  <CandidateAvatar candidate={candidate} size="sm" />
                                  <span className="position-card__candidate">{candidate.name}</span>
                                </span>
                                <span className={`badge badge--${agreement}`}>
                                  {isValidScore(score)
                                    ? `${SHORT_SCORE_LABELS[score]} (${score > 0 ? `+${score}` : score}) · ${agreementText}`
                                    : 'Non documenté (exclu)'}
                                </span>
                              </div>

                              {isRedlineViolation && (
                                <p className="position-card__redline-flag">
                                  Opposition sur ligne rouge
                                </p>
                              )}

                              {isRedlineUndocumented && (
                                <p className="position-card__redline-undoc">
                                  Position non documentée sur cette ligne rouge
                                </p>
                              )}

                              <p className="position-card__summary">
                                {pos?.summary ??
                                  'Non documenté dans les sources primaires au 13 décembre 2026.'}
                              </p>

                              <div className="position-card__source">
                                {pos?.sourceUrl && pos?.sourceLabel ? (
                                  <a
                                    href={pos.sourceUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="position-card__source-link"
                                  >
                                    Source primaire : {pos.sourceLabel} ↗
                                  </a>
                                ) : (
                                  <span style={{ color: 'var(--color-text-muted)' }}>
                                    Aucune source primaire documentée au 13/12/2026 — exclue du
                                    calcul.
                                  </span>
                                )}
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}

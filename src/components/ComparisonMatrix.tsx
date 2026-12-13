import { useMemo } from 'react';
import {
  buildPositionMap,
  getAgreementKind,
  getAgreementLabel,
  isValidScore,
} from '../engine/scoring';
import type {
  Candidate,
  CandidatePosition,
  PriorityThemes,
  Question,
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
  priorityThemes: PriorityThemes;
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
  priorityThemes,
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
          <label htmlFor="filter-theme">Filtrer par thème</label>
          <select
            id="filter-theme"
            value={selectedThemeId}
            onChange={(e) => onSelectTheme(e.target.value)}
          >
            <option value="all">Tous les thèmes ({themes.length})</option>
            {themes.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label} {priorityThemes[t.id] ? '(Prioritaire ×2)' : ''}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="accordion-group">
        {visibleThemes.map((theme, idx) => {
          const themeQuestions = questions.filter((q) => q.themeId === theme.id);
          const isPriority = Boolean(priorityThemes[theme.id]);
          const defaultOpen = idx === 0 || selectedThemeId !== 'all' || selectedCandidateId !== 'all';

          return (
            <details key={theme.id} className="accordion-item" open={defaultOpen}>
              <summary className="accordion-summary">
                <span className="accordion-summary__label">{theme.label}</span>
                <span className="accordion-summary__meta">
                  {isPriority ? 'Prioritaire ×2 · ' : ''}
                  {themeQuestions.length} questions
                </span>
              </summary>

              <div className="accordion-body">
                {themeQuestions.map((question) => {
                  const userScore = userAnswers[question.id] ?? null;

                  return (
                    <div key={question.id} className="question-comparison">
                      <h3 className="question-comparison__title">{question.statement}</h3>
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

                          return (
                            <li key={candidate.id} className="position-card">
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

                              <p className="position-card__summary">
                                {pos?.summary ??
                                  'Position non documentée dans le corpus de référence au 13 décembre 2026.'}
                              </p>

                              <div className="position-card__source">
                                {pos?.sourceUrl && pos?.sourceLabel ? (
                                  <a
                                    href={pos.sourceUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="position-card__source-link"
                                  >
                                    Source : {pos.sourceLabel} ↗
                                  </a>
                                ) : (
                                  <span style={{ color: 'var(--color-text-muted)' }}>
                                    Aucune position chiffrée dans le corpus au 13/12/2026 — exclue du
                                    dénominateur.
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

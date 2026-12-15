import { useMemo } from 'react';
import {
  buildPositionMap,
  getAgreementKind,
  getAgreementLabel,
  isDirectionalScore,
  isHistoricalPre2025,
  isRedlineViolation as checkRedlineViolation,
  isValidScore,
} from '../engine/scoring';
import type {
  Candidate,
  CandidatePosition,
  PositionType,
  Question,
  QuestionWeights,
  SourceTier,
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
  excludeHistoricalPre2025: boolean;
  selectedCandidateId: string;
  selectedThemeId: string;
  onSelectCandidate: (candidateId: string) => void;
  onSelectTheme: (themeId: string) => void;
}

const SOURCE_TIER_LABELS: Record<SourceTier, string> = {
  primary_campaign_2027: 'Programme 2027',
  primary_official_speech_or_bill: 'Discours / texte parl.',
  party_platform_or_history: 'Plateforme du parti',
  historical_2022_2024: 'Archive 2022–2024',
  secondary_parliamentary_media: 'Média / source parl.',
};

const POSITION_TYPE_LABELS: Record<Exclude<PositionType, 'standard'>, string> = {
  conditional_or_local: 'Conditionnelle / locale (plafonné 75 %)',
  radical_supersede: 'Dépassement radical',
};

function formatHistoricalYear(sourceDate: string | null | undefined): string {
  if (typeof sourceDate === 'string' && /^\d{4}/.test(sourceDate.trim())) {
    return sourceDate.trim().slice(0, 4);
  }
  return '2022–2024';
}

export function ComparisonMatrix({
  themes,
  questions,
  candidates,
  positions,
  userAnswers,
  questionWeights,
  excludeHistoricalPre2025,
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
          <label htmlFor="filter-candidate">Candidat</label>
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
          <label htmlFor="filter-theme">Axe thématique</label>
          <select
            id="filter-theme"
            value={selectedThemeId}
            onChange={(e) => onSelectTheme(e.target.value)}
          >
            <option value="all">Tous les axes ({themes.length})</option>
            {themes.map((t, idx) => (
              <option key={t.id} value={t.id}>
                Axe {idx + 1} · {t.shortLabel}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="accordion-group">
        {visibleThemes.map((theme, idx) => {
          const themeQuestions = questions.filter((q) => q.themeId === theme.id);
          if (themeQuestions.length === 0) return null;
          const defaultOpen = idx === 0 || selectedThemeId !== 'all';

          return (
            <details key={theme.id} className="accordion-item" open={defaultOpen}>
              <summary className="accordion-summary">
                <span className="accordion-summary__label">{theme.label}</span>
                <span className="accordion-summary__meta">
                  {themeQuestions.length} prop.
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
                          P{question.number}. {question.statement}
                        </h3>
                        {imp === 'priority' && (
                          <span className="badge badge--info">Priorité ×2</span>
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
                            : 'Passée'}
                        </strong>
                      </p>

                      <ul className="positions-list">
                        {visibleCandidates.map((candidate) => {
                          const pos = positionMap.get(`${candidate.id}::${question.id}`);
                          const rawScore = pos?.score ?? null;
                          const isPre2025 = isValidScore(rawScore) && isHistoricalPre2025(pos);
                          const isExcludedPre2025 = excludeHistoricalPre2025 && isPre2025;
                          const effectiveScore = isExcludedPre2025 ? null : rawScore;

                          const sourceTier = pos?.sourceTier ?? null;
                          const positionType = pos?.positionType ?? 'standard';
                          const showNonStandardType =
                            isValidScore(rawScore) && positionType !== 'standard';
                          const isCappedZeroMatch =
                            userScore === 0 &&
                            effectiveScore === 0 &&
                            positionType !== 'standard';

                          const rawAgreement = getAgreementKind(userScore, effectiveScore);
                          const agreement = isCappedZeroMatch ? 'nuance' : rawAgreement;
                          const agreementText = isCappedZeroMatch
                            ? 'Plafonné 75 %'
                            : getAgreementLabel(rawAgreement);

                          const isRedlineViolation =
                            imp === 'redline' &&
                            checkRedlineViolation(userScore, effectiveScore);
                          const isRedlineUndocumented =
                            imp === 'redline' &&
                            isDirectionalScore(userScore) &&
                            !isValidScore(effectiveScore);
                          const isRedlineNuanced =
                            imp === 'redline' &&
                            isDirectionalScore(userScore) &&
                            effectiveScore === 0;

                          const hasDetails = Boolean(
                            pos?.verbatimQuote ||
                              pos?.codingRationale ||
                              pos?.sourceUrl ||
                              pos?.sourceLabel ||
                              sourceTier ||
                              pos?.sourceDate ||
                              isPre2025 ||
                              showNonStandardType,
                          );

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
                                  {isValidScore(rawScore)
                                    ? `${SHORT_SCORE_LABELS[rawScore]} (${rawScore > 0 ? `+${rawScore}` : rawScore}) · ${isExcludedPre2025 ? 'Exclue' : agreementText}`
                                    : 'Non documenté'}
                                </span>
                              </div>

                              {isRedlineViolation && (
                                <p className="position-card__redline-flag">
                                  Opposition sur ligne rouge
                                </p>
                              )}

                              {isRedlineUndocumented && (
                                <p className="position-card__redline-undoc">
                                  Silence sur ligne rouge
                                </p>
                              )}

                              {isRedlineNuanced && (
                                <p className="position-card__redline-nuanced">
                                  <span className="badge badge--nuance">
                                    Nuancé sur ligne rouge
                                  </span>
                                </p>
                              )}

                              <p className="position-card__summary">
                                {pos?.summary ??
                                  'Non documenté dans les sources vérifiées au 13 déc. 2026.'}
                              </p>

                              {hasDetails ? (
                                <details className="inline-disclosure position-card__details">
                                  <summary className="inline-disclosure__summary">
                                    Source, citation &amp; justification
                                  </summary>
                                  <div className="position-card__details-body">
                                    {(sourceTier ||
                                      pos?.sourceDate ||
                                      isPre2025 ||
                                      isExcludedPre2025 ||
                                      showNonStandardType) && (
                                      <div className="position-card__meta-badges">
                                        {sourceTier && (
                                          <span className="badge badge--tier">
                                            {SOURCE_TIER_LABELS[sourceTier]}
                                          </span>
                                        )}
                                        {pos?.sourceDate && (
                                          <span className="badge badge--date">
                                            {pos.sourceDate}
                                          </span>
                                        )}
                                        {pos?.sourceTier === 'historical_2022_2024' && (
                                          <span className="badge badge--warning">
                                            Antérieure ({formatHistoricalYear(pos.sourceDate)})
                                          </span>
                                        )}
                                        {isExcludedPre2025 && (
                                          <span className="badge badge--relegated">
                                            Exclue (&lt; 2025)
                                          </span>
                                        )}
                                        {showNonStandardType && (
                                          <span className="badge badge--nuance">
                                            {POSITION_TYPE_LABELS[positionType]}
                                          </span>
                                        )}
                                      </div>
                                    )}

                                    {pos?.verbatimQuote && (
                                      <blockquote className="position-card__quote">
                                        « {pos.verbatimQuote} »
                                      </blockquote>
                                    )}

                                    {pos?.codingRationale && (
                                      <p className="position-card__rationale">
                                        <strong>Codage :</strong> {pos.codingRationale}
                                      </p>
                                    )}

                                    <div className="position-card__source">
                                      {pos?.sourceUrl && pos?.sourceLabel ? (
                                        <a
                                          href={pos.sourceUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          referrerPolicy="no-referrer"
                                          className="position-card__source-link"
                                        >
                                          {pos.sourceLabel} ↗
                                        </a>
                                      ) : pos?.sourceLabel ? (
                                        <span className="position-card__empty-source">
                                          {pos.sourceLabel}
                                        </span>
                                      ) : null}
                                    </div>
                                  </div>
                                </details>
                              ) : (
                                <span className="position-card__empty-source">
                                  Pris en compte dans la fourchette d&apos;incertitude.
                                </span>
                              )}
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

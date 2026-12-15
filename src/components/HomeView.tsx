import { isValidScore } from '../engine/scoring';
import { useIsDesktop } from '../hooks/useIsDesktop';
import type {
  Candidate,
  CandidatePosition,
  Question,
  QuizMode,
  Theme,
} from '../types/election';
import { CandidateAvatar } from './CandidateAvatar';

interface HomeViewProps {
  themes: Theme[];
  questions: Question[];
  candidates: Candidate[];
  positions: CandidatePosition[];
  quizMode: QuizMode;
  expressCount: number;
  answeredCount: number;
  totalActiveQuestions: number;
  persistOptIn: boolean;
  onSelectQuizMode: (mode: QuizMode) => void;
  onTogglePersistOptIn: (checked: boolean) => void;
  onStartQuiz: () => void;
  onViewResults: () => void;
  onOpenMethodology: () => void;
}

export function HomeView({
  themes,
  questions,
  candidates,
  positions,
  quizMode,
  expressCount,
  answeredCount,
  totalActiveQuestions,
  persistOptIn,
  onSelectQuizMode,
  onTogglePersistOptIn,
  onStartQuiz,
  onViewResults,
  onOpenMethodology,
}: HomeViewProps) {
  const isDesktop = useIsDesktop();
  const documentedPositionsCount = positions.filter((p) => isValidScore(p.score)).length;
  const fullCount = questions.length;
  const hasSeparateExpress = expressCount > 0 && expressCount < fullCount;

  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="hero__eyebrow">Présidentielle 2027 · Corpus au 13 déc. 2026</span>
          <h1>Comparez vos convictions aux programmes 2027</h1>
          <p className="hero__lead">
            <strong>{fullCount} propositions</strong> · <strong>{themes.length} axes</strong> ·{' '}
            <strong>{candidates.length} candidatures sourcées</strong>. 100 % privé sur votre
            appareil.
          </p>

          <fieldset className="mode-selector">
            <legend className="mode-selector__legend">Choisissez votre parcours</legend>
            <div className="mode-selector__grid">
              <label
                className={`mode-card ${quizMode === 'express' ? 'mode-card--selected' : ''}`}
                htmlFor="mode-express"
              >
                <input
                  id="mode-express"
                  type="radio"
                  name="quiz-mode"
                  value="express"
                  checked={quizMode === 'express'}
                  onChange={() => onSelectQuizMode('express')}
                  className="mode-card__input"
                />
                <span className="mode-card__body">
                  <span className="mode-card__title">
                    Express ({expressCount} q. · ~5 min)
                  </span>
                  <span className="mode-card__desc">
                    {hasSeparateExpress
                      ? `Propositions clés sur ${themes.length} axes, prolongeable à ${fullCount}.`
                      : `${expressCount} propositions en ordre randomisé.`}
                  </span>
                </span>
              </label>

              <label
                className={`mode-card ${quizMode === 'full' ? 'mode-card--selected' : ''}`}
                htmlFor="mode-full"
              >
                <input
                  id="mode-full"
                  type="radio"
                  name="quiz-mode"
                  value="full"
                  checked={quizMode === 'full'}
                  onChange={() => onSelectQuizMode('full')}
                  className="mode-card__input"
                />
                <span className="mode-card__body">
                  <span className="mode-card__title">
                    Approfondi ({fullCount} q. · ~15 min)
                  </span>
                  <span className="mode-card__desc">
                    Couverture intégrale des {themes.length} axes et précision maximale.
                  </span>
                </span>
              </label>
            </div>
          </fieldset>

          <div className="hero__actions">
            <button type="button" className="btn btn--primary" onClick={onStartQuiz}>
              {answeredCount > 0
                ? `Reprendre (${answeredCount}/${totalActiveQuestions})`
                : `Commencer (${quizMode === 'express' ? `${expressCount} questions` : `${fullCount} questions`})`}
            </button>
            <div className="hero__actions-secondary">
              {answeredCount > 0 && (
                <button type="button" className="btn btn--secondary" onClick={onViewResults}>
                  Mes résultats ({answeredCount}/{totalActiveQuestions})
                </button>
              )}
              <button type="button" className="btn btn--tertiary" onClick={onOpenMethodology}>
                Méthodologie &amp; Sources
              </button>
            </div>
          </div>

          <div className="privacy-optin-box" role="region" aria-label="Confidentialité de votre session">
            <label className="privacy-optin-box__label" htmlFor="home-optin-storage">
              <input
                id="home-optin-storage"
                type="checkbox"
                checked={persistOptIn}
                onChange={(e) => onTogglePersistOptIn(e.target.checked)}
              />
              <span>Sauvegarder mes réponses 24 h sur cet appareil</span>
            </label>
            <details className="inline-disclosure">
              <summary className="inline-disclosure__summary">
                Confidentialité : aucune donnée envoyée
              </summary>
              <p className="inline-disclosure__body">
                Par défaut, vos réponses et lignes rouges restent uniquement en mémoire vive et
                disparaissent à la fermeture de la page (aucun compte, aucun cookie, aucun suivi).
                La sauvegarde temporaire 24 h est déconseillée sur un appareil partagé.
              </p>
            </details>
          </div>

          <div className="hero__stats" aria-label="Chiffres clés du corpus">
            <div className="stat-card">
              <span className="stat-card__value">{fullCount}</span>
              <span className="stat-card__label">Propositions ({themes.length} axes)</span>
            </div>
            <div className="stat-card">
              <span className="stat-card__value">{documentedPositionsCount}</span>
              <span className="stat-card__label">Positions sourcées</span>
            </div>
            <div className="stat-card">
              <span className="stat-card__value">{candidates.length}</span>
              <span className="stat-card__label">Candidatures</span>
            </div>
            <div className="stat-card">
              <span className="stat-card__value">{persistOptIn ? '24 h' : '0'}</span>
              <span className="stat-card__label">
                {persistOptIn ? 'Sauvegarde locale' : 'Donnée envoyée'}
              </span>
            </div>
          </div>

          <details className="compact-disclosure">
            <summary className="compact-disclosure__summary">
              Sources vérifiables &amp; cadre électoral (13 déc. 2026)
            </summary>
            <div className="compact-disclosure__body">
              <p>
                Sources officielles et parlementaires vérifiables, classées par niveau de preuve,
                arrêtées au <strong>13 décembre 2026</strong> (hors comparateurs tiers). La liste
                officielle des candidatures sera arrêtée par le Conseil constitutionnel en{' '}
                <strong>mars 2027</strong>. Les positions non documentées sont prises en compte via
                une fourchette d&apos;incertitude.
              </p>
            </div>
          </details>
        </div>
      </section>

      <section className="section section--compact-mobile" aria-labelledby="home-themes-heading">
        <div className="container">
          <h2 id="home-themes-heading" className="visually-hidden">
            Les {themes.length} axes du questionnaire
          </h2>
          <details className="accordion-item section-accordion" open={isDesktop}>
            <summary className="accordion-summary">
              <span className="accordion-summary__label">
                Les {themes.length} axes du questionnaire
              </span>
              <span className="accordion-summary__meta">{fullCount} mesures</span>
            </summary>
            <div className="accordion-body">
              <ul className="themes-grid">
                {themes.map((theme, index) => {
                  const count = questions.filter((q) => q.themeId === theme.id).length;
                  const expCount = questions.filter(
                    (q) => q.themeId === theme.id && q.inExpressMode === true,
                  ).length;
                  return (
                    <li key={theme.id} className="theme-tile">
                      <div className="theme-tile__head">
                        <span className="theme-tile__meta">Axe {index + 1}</span>
                        <span className="theme-tile__count">
                          {count} mesure{count > 1 ? 's' : ''}
                          {expCount > 0 ? ` (${expCount} Express)` : ''}
                        </span>
                      </div>
                      <h3>{theme.label}</h3>
                      <p>{theme.description}</p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </details>
        </div>
      </section>

      <section
        className="section section--alt section--compact-mobile"
        aria-labelledby="home-candidates-heading"
      >
        <div className="container">
          <h2 id="home-candidates-heading" className="visually-hidden">
            {candidates.length} candidatures incluses au 13 décembre 2026
          </h2>
          <details className="accordion-item section-accordion" open={isDesktop}>
            <summary className="accordion-summary">
              <span className="accordion-summary__label">
                {candidates.length} candidatures incluses (13 déc. 2026)
              </span>
              <span className="accordion-summary__meta">Panel public</span>
            </summary>
            <div className="accordion-body">
              <p className="section-head__sub">
                Panel établi selon un protocole d&apos;inclusion public (sans seuil de sondage), en
                attente de la liste officielle du Conseil constitutionnel en mars 2027.
              </p>

              <ul className="candidates-grid">
                {candidates.map((candidate) => (
                  <li key={candidate.id} className="candidate-overview-card">
                    <div className="candidate-overview-card__head">
                      <CandidateAvatar candidate={candidate} size="md" />
                      <div className="candidate-overview-card__titles">
                        <h3 className="candidate-overview-card__name">{candidate.name}</h3>
                        <span className="candidate-overview-card__party">{candidate.party}</span>
                        <span className="candidate-overview-card__family">{candidate.family}</span>
                      </div>
                    </div>

                    <details className="inline-disclosure candidate-overview-card__details" open={isDesktop}>
                      <summary className="inline-disclosure__summary">
                        Programme &amp; source
                      </summary>
                      <div className="candidate-overview-card__extra">
                        {candidate.parliamentaryGroup && (
                          <span className="candidate-overview-card__group">
                            {candidate.parliamentaryGroup}
                          </span>
                        )}
                        <span className="candidate-overview-card__status">
                          {candidate.programStatus}
                        </span>
                        {candidate.note && (
                          <p className="candidate-overview-card__note">{candidate.note}</p>
                        )}
                        <a
                          href={candidate.mainSourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          referrerPolicy="no-referrer"
                          className="position-card__source-link candidate-overview-card__source"
                        >
                          {candidate.mainSourceLabel} ↗
                        </a>
                      </div>
                    </details>
                  </li>
                ))}
              </ul>
            </div>
          </details>
        </div>
      </section>
    </>
  );
}

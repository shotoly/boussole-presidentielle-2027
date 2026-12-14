import { isValidScore } from '../engine/scoring';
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
  const documentedPositionsCount = positions.filter((p) => isValidScore(p.score)).length;
  const fullCount = questions.length;
  const hasSeparateExpress = expressCount > 0 && expressCount < fullCount;

  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="hero__eyebrow">Présidentielle 2027 · Corpus arrêté au 13 déc. 2026</span>
          <h1>Comparez vos convictions aux programmes 2027</h1>
          <p className="hero__lead">
            <strong>{fullCount} propositions</strong> réparties sur{' '}
            <strong>{themes.length} axes</strong>,{' '}
            <strong>{candidates.length} candidatures</strong> documentées, priorités (×2) et lignes
            rouges. Vos réponses restent strictement privées sur votre appareil.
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
                    Mode Express ({expressCount} questions — ~5 min)
                  </span>
                  <span className="mode-card__desc">
                    {hasSeparateExpress
                      ? `Sélection équilibrée de ${expressCount} propositions clés sur ${themes.length} axes, prolongeable ensuite vers les ${fullCount} questions sans perdre vos réponses.`
                      : `Parcours complet sur ${expressCount} propositions, avec ordre randomisé à chaque session.`}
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
                    Mode Approfondi ({fullCount} questions — ~15–20 min)
                  </span>
                  <span className="mode-card__desc">
                    Couverture intégrale des {themes.length} axes thématiques, jalons de pause
                    toutes les 25 questions et précision maximale sur la fourchette de concordance.
                  </span>
                </span>
              </label>
            </div>
          </fieldset>

          <div className="hero__actions">
            <button type="button" className="btn btn--primary" onClick={onStartQuiz}>
              {answeredCount > 0
                ? `Reprendre (${answeredCount}/${totalActiveQuestions})`
                : `Commencer le mode ${quizMode === 'express' ? `Express (${expressCount})` : `Approfondi (${fullCount})`}`}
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
            <p className="privacy-optin-box__status">
              <strong>Confidentialité par défaut :</strong> vos réponses et lignes rouges restent
              strictement sur votre appareil et disparaissent dès la fermeture de la page (aucun
              compte, aucun suivi, aucun envoi).
            </p>
            <label className="privacy-optin-box__label" htmlFor="home-optin-storage">
              <input
                id="home-optin-storage"
                type="checkbox"
                checked={persistOptIn}
                onChange={(e) => onTogglePersistOptIn(e.target.checked)}
              />
              <span>
                Conserver temporairement mes réponses sur cet appareil (24 h max — déconseillé sur
                un appareil partagé)
              </span>
            </label>
          </div>

          <div className="hero__stats" aria-label="Chiffres clés du corpus">
            <div className="stat-card">
              <span className="stat-card__value">{fullCount}</span>
              <span className="stat-card__label">
                Propositions ({themes.length} axes · {expressCount} en Express)
              </span>
            </div>
            <div className="stat-card">
              <span className="stat-card__value">{documentedPositionsCount}</span>
              <span className="stat-card__label">Positions documentées</span>
            </div>
            <div className="stat-card">
              <span className="stat-card__value">{candidates.length}</span>
              <span className="stat-card__label">Candidatures suivies</span>
            </div>
            <div className="stat-card">
              <span className="stat-card__value">{persistOptIn ? '24 h' : '0'}</span>
              <span className="stat-card__label">
                {persistOptIn ? 'Sauvegarde temporaire active' : 'Donnée envoyée'}
              </span>
            </div>
          </div>

          <div className="callout callout--alert callout--compact">
            <p className="callout__title">Sources vérifiables &amp; cadre électoral</p>
            <p>
              Sources officielles et parlementaires vérifiables, classées par niveau de preuve,
              arrêtées au <strong>13 décembre 2026</strong> (hors comparateurs tiers). La liste
              officielle des candidatures sera arrêtée par le Conseil constitutionnel en{' '}
              <strong>mars 2027</strong>. Les positions non documentées sont prises en compte de
              manière transparente via une fourchette d&apos;incertitude.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Les {themes.length} axes du questionnaire</h2>
            <p className="section-head__sub">
              Contexte factuel daté, arguments symétriques en ordre randomisé et pondération
              individuelle sur chaque proposition.
            </p>
          </div>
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
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <h2>{candidates.length} candidatures incluses au 13 décembre 2026</h2>
            <p className="section-head__sub">
              Panel établi selon un protocole d&apos;inclusion public (sans seuil de sondage a
              posteriori), en attente de la liste officielle du Conseil constitutionnel en mars 2027.
            </p>
          </div>

          <p className="external-link-notice">
            Les liens ci-dessous affichent une confirmation de sortie avant d&apos;ouvrir des sites
            externes (campagnes, institutions) qui appliquent leur propre politique de
            confidentialité.
          </p>

          <ul className="candidates-grid">
            {candidates.map((candidate) => (
              <li key={candidate.id} className="candidate-overview-card">
                <div className="candidate-overview-card__head">
                  <CandidateAvatar candidate={candidate} size="md" />
                  <div className="candidate-overview-card__titles">
                    <h3 className="candidate-overview-card__name">{candidate.name}</h3>
                    <span className="candidate-overview-card__party">{candidate.party}</span>
                    <span className="candidate-overview-card__family">
                      {candidate.family}
                      {candidate.parliamentaryGroup ? ` · ${candidate.parliamentaryGroup}` : ''}
                    </span>
                  </div>
                </div>
                <span className="candidate-overview-card__status">{candidate.programStatus}</span>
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
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

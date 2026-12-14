import type { Candidate, Question, Theme } from '../types/election';
import { CandidateAvatar } from './CandidateAvatar';

interface HomeViewProps {
  themes: Theme[];
  questions: Question[];
  candidates: Candidate[];
  answeredCount: number;
  totalQuestions: number;
  onStartQuiz: () => void;
  onViewResults: () => void;
  onOpenMethodology: () => void;
}

export function HomeView({
  themes,
  questions,
  candidates,
  answeredCount,
  totalQuestions,
  onStartQuiz,
  onViewResults,
  onOpenMethodology,
}: HomeViewProps) {
  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="hero__eyebrow">Présidentielle 2027 · Données au 13 déc. 2026</span>
          <h1>Comparez vos convictions aux programmes 2027</h1>
          <p className="hero__lead">
            <strong>24 propositions</strong> sourcées, <strong>{candidates.length} candidats</strong>
            , priorités (×2) et lignes rouges. Calcul 100 % local dans votre navigateur.
          </p>

          <div className="hero__actions">
            <button type="button" className="btn btn--primary" onClick={onStartQuiz}>
              {answeredCount > 0
                ? `Reprendre (${answeredCount}/${totalQuestions})`
                : 'Commencer le questionnaire'}
            </button>
            <div className="hero__actions-secondary">
              {answeredCount > 0 && (
                <button type="button" className="btn btn--secondary" onClick={onViewResults}>
                  Mes résultats
                </button>
              )}
              <button type="button" className="btn btn--tertiary" onClick={onOpenMethodology}>
                Méthodologie
              </button>
            </div>
          </div>

          <div className="hero__stats" aria-label="Chiffres clés de la boussole">
            <div className="stat-card">
              <span className="stat-card__value">24</span>
              <span className="stat-card__label">Propositions ({themes.length} axes)</span>
            </div>
            <div className="stat-card">
              <span className="stat-card__value">253</span>
              <span className="stat-card__label">Sources primaires</span>
            </div>
            <div className="stat-card">
              <span className="stat-card__value">{candidates.length}</span>
              <span className="stat-card__label">Candidatures</span>
            </div>
            <div className="stat-card">
              <span className="stat-card__value">0</span>
              <span className="stat-card__label">Donnée collectée</span>
            </div>
          </div>

          <div className="callout callout--alert callout--compact">
            <p className="callout__title">Sources primaires &amp; cadre électoral</p>
            <p>
              Sources primaires arrêtées au <strong>13 décembre 2026</strong> (hors comparateurs
              tiers). Liste officielle arrêtée par le Conseil constitutionnel en{' '}
              <strong>mars 2027</strong>. Les positions absentes (<code>null</code>) sont exclues.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Les {themes.length} axes du questionnaire</h2>
            <p className="section-head__sub">
              Fiche pédagogique neutre et pondération individuelle sur chaque proposition.
            </p>
          </div>
          <ul className="themes-grid">
            {themes.map((theme, index) => {
              const count = questions.filter((q) => q.themeId === theme.id).length;
              return (
                <li key={theme.id} className="theme-tile">
                  <div className="theme-tile__head">
                    <span className="theme-tile__meta">Axe {index + 1}</span>
                    <span className="theme-tile__count">
                      {count} mesure{count > 1 ? 's' : ''}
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
            <h2>{candidates.length} candidatures incluses</h2>
            <p className="section-head__sub">
              Classées de gauche à droite, selon les programmes publiés au 13 décembre 2026.
            </p>
          </div>
          <ul className="candidates-grid">
            {candidates.map((candidate) => (
              <li key={candidate.id} className="candidate-overview-card">
                <div className="candidate-overview-card__head">
                  <CandidateAvatar candidate={candidate} size="md" />
                  <div className="candidate-overview-card__titles">
                    <h3 className="candidate-overview-card__name">{candidate.name}</h3>
                    <span className="candidate-overview-card__party">{candidate.party}</span>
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

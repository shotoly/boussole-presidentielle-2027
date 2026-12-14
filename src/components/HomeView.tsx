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
          <span className="hero__eyebrow">Élection présidentielle 2027 · État au 13 décembre 2026</span>
          <h1>Comparez vos convictions aux programmes sourcés des candidats</h1>
          <p className="hero__lead">
            Répondez à <strong>24 propositions atomiques</strong> réparties sur{' '}
            <strong>{themes.length} grands axes</strong>, consultez des fiches pédagogiques neutres
            (arguments des partisans et des opposants), définissez vos{' '}
            <strong>priorités (×2)</strong> et vos <strong>lignes rouges</strong>, puis mesurez
            votre compatibilité avec <strong>{candidates.length} candidatures</strong> sur la
            base de <strong>253 positions primaires sourcées</strong>.
          </p>

          <div className="hero__actions">
            <button type="button" className="btn btn--primary" onClick={onStartQuiz}>
              {answeredCount > 0
                ? `Reprendre le questionnaire (${answeredCount}/${totalQuestions})`
                : 'Commencer le questionnaire (24 propositions)'}
            </button>
            {answeredCount > 0 && (
              <button type="button" className="btn btn--secondary" onClick={onViewResults}>
                Voir mes résultats actuels
              </button>
            )}
            <button type="button" className="btn btn--tertiary" onClick={onOpenMethodology}>
              Lire la méthodologie
            </button>
          </div>

          <div className="callout callout--alert">
            <p className="callout__title">Repère légal et sources primaires vérifiées</p>
            <p>
              Les données reflètent exclusivement les <strong>sources primaires</strong>{' '}
              (programmes officiels, livrets PDF de partis, médias parlementaires Public Sénat et
              LCP) arrêtées au <strong>13 décembre 2026</strong>, sans aucun comparateur tiers. La
              liste officielle des candidats ne sera arrêtée par le Conseil constitutionnel qu&apos;en{' '}
              <strong>mars 2027</strong>. Toute mesure non documentée (<code>null</code>) est exclue
              du calcul et le taux de couverture exact est affiché pour chaque candidat.
            </p>
          </div>

          <div className="hero__stats" aria-label="Chiffres clés de la boussole">
            <div className="stat-card">
              <span className="stat-card__value">24</span>
              <span className="stat-card__label">Propositions atomiques sur {themes.length} axes</span>
            </div>
            <div className="stat-card">
              <span className="stat-card__value">253</span>
              <span className="stat-card__label">Positions primaires sourcées (87,8 % de la matrice)</span>
            </div>
            <div className="stat-card">
              <span className="stat-card__value">{candidates.length}</span>
              <span className="stat-card__label">Candidatures déclarées analysées</span>
            </div>
            <div className="stat-card">
              <span className="stat-card__value">0</span>
              <span className="stat-card__label">Donnée personnelle envoyée (calcul 100 % local)</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Les {themes.length} axes du questionnaire</h2>
          <p>
            Chaque proposition dispose d&apos;une fiche pédagogique neutre et peut être marquée
            individuellement en <strong>Prioritaire (×2)</strong> ou en <strong>Ligne rouge</strong>.
          </p>
          <ul className="themes-grid">
            {themes.map((theme, index) => {
              const count = questions.filter((q) => q.themeId === theme.id).length;
              return (
                <li key={theme.id} className="theme-tile">
                  <span className="theme-tile__meta">
                    Axe {index + 1} · {count} propositions
                  </span>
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
          <h2>Candidatures incluses (état au 13 décembre 2026)</h2>
          <p>
            Panel couvrant les 12 principales candidatures déclarées au 13 décembre 2026, classées
            de gauche à droite, avec mention transparente de leur couverture documentaire sur les 24
            propositions.
          </p>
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
                  Source primaire : {candidate.mainSourceLabel} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

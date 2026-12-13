import type { Candidate, Theme } from '../types/election';
import { CandidateAvatar } from './CandidateAvatar';

interface HomeViewProps {
  themes: Theme[];
  candidates: Candidate[];
  answeredCount: number;
  totalQuestions: number;
  onStartQuiz: () => void;
  onViewResults: () => void;
  onOpenMethodology: () => void;
}

export function HomeView({
  themes,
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
            Répondez à <strong>24 questions clivantes</strong> réparties sur 6 grands thèmes,
            pondérez vos sujets prioritaires (×2) et consultez votre proximité idéologique avec{' '}
            <strong>{candidates.length} candidatures structurées</strong>, accompagnée pour chaque
            mesure d&apos;un extrait factuel et d&apos;un lien vers la source exacte.
          </p>

          <div className="hero__actions">
            <button type="button" className="btn btn--primary" onClick={onStartQuiz}>
              {answeredCount > 0
                ? `Reprendre le questionnaire (${answeredCount}/${totalQuestions})`
                : 'Commencer le questionnaire (24 questions)'}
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
            <p className="callout__title">Repère légal et état d&apos;avancement des programmes</p>
            <p>
              Les données reflètent l&apos;état documenté au <strong>13 décembre 2026</strong>{' '}
              (incluant l&apos;accord de coalition LFI–Les Écologistes ratifié ce jour). La liste
              officielle des candidats ne sera arrêtée par le Conseil constitutionnel qu&apos;en{' '}
              <strong>mars 2027</strong>. Lorsqu&apos;un candidat n&apos;a pas pris position sur une
              mesure, celle-ci est exclue du calcul sans biais et signalée explicitement.
            </p>
          </div>

          <div className="hero__stats" aria-label="Chiffres clés de la boussole">
            <div className="stat-card">
              <span className="stat-card__value">24</span>
              <span className="stat-card__label">Questions clivantes (6 thèmes × 4)</span>
            </div>
            <div className="stat-card">
              <span className="stat-card__value">{candidates.length}</span>
              <span className="stat-card__label">Candidatures structurées analysées</span>
            </div>
            <div className="stat-card">
              <span className="stat-card__value">100 %</span>
              <span className="stat-card__label">Positions sourcées ou marquées non documentées</span>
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
          <h2>Les 6 thèmes du questionnaire</h2>
          <p>
            Chaque thème comporte 4 propositions équilibrées issues des grands clivages documentés de
            la pré-campagne 2027. Vous pourrez doubler le poids (×2) de vos thèmes prioritaires.
          </p>
          <ul className="themes-grid">
            {themes.map((theme, index) => (
              <li key={theme.id} className="theme-tile">
                <span className="theme-tile__meta">Thème {index + 1} · 4 questions</span>
                <h3>{theme.label}</h3>
                <p>{theme.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2>Candidatures incluses (état au 13 décembre 2026)</h2>
          <p>
            Panel couvrant les principales candidatures déclarées disposant d&apos;un programme
            publié ou d&apos;un corpus thématique structuré au 13 décembre 2026, classées de gauche
            à droite.
          </p>
          <ul className="candidates-grid">
            {candidates.map((candidate) => (
              <li key={candidate.id} className="candidate-overview-card">
                <div className="candidate-overview-card__head">
                  <CandidateAvatar candidate={candidate} size="md" />
                  <div className="candidate-overview-card__titles">
                    <h3 style={{ marginBottom: '0.15rem' }}>{candidate.name}</h3>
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
                  className="position-card__source-link"
                >
                  Source : {candidate.mainSourceLabel} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

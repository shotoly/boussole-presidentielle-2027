import type { Candidate } from '../types/election';

interface MethodologyViewProps {
  candidates: Candidate[];
  onStartQuiz: () => void;
}

export function MethodologyView({ candidates, onStartQuiz }: MethodologyViewProps) {
  return (
    <section className="section">
      <div className="container">
        <span className="hero__eyebrow">Transparence &amp; Vérifiabilité</span>
        <h1>Méthodologie, formule de calcul et sources</h1>

        <div className="callout callout--alert">
          <p className="callout__title">Avertissement légal et calendrier électoral</p>
          <p>
            <strong>Initiative citoyenne indépendante</strong> — Ce site n&apos;est pas affilié au
            Gouvernement français ni au Ministère de l&apos;Intérieur. Les données reflètent
            l&apos;état des programmes au <strong>13 décembre 2026</strong>. À cette date, aucun
            prétendant n&apos;est encore officiellement candidat au sens juridique : la liste
            définitive ne sera arrêtée par le Conseil constitutionnel qu&apos;au plus tard le{' '}
            <strong>26 mars 2027</strong>, après clôture du recueil des 500 parrainages le 12 mars
            2027.
          </p>
        </div>

        <h2>1. Formule mathématique (distance de Manhattan normalisée)</h2>
        <p>
          Chaque proposition est notée sur une échelle symétrique à 5 niveaux : <code>-2</code>{' '}
          (Tout à fait opposé), <code>-1</code> (Plutôt opposé), <code>0</code> (Neutre / Mitigé),{' '}
          <code>+1</code> (Plutôt favorable) et <code>+2</code> (Tout à fait favorable).
        </p>
        <p>
          Pour un candidat <em>c</em>, seul l&apos;ensemble <em>Q(c)</em> des questions où{' '}
          <strong>à la fois l&apos;utilisateur et le candidat</strong> disposent d&apos;une position
          renseignée (non <code>null</code>) est pris en compte. Le poids <em>w(q)</em> vaut{' '}
          <code>2</code> si le thème de la question est coché prioritaire par l&apos;utilisateur, et{' '}
          <code>1</code> sinon :
        </p>
        <div className="formula-box">
          Proximité(c) = 100 × ( 1 − [ Σ w(q) × |u(q) − s(c,q)| ] / [ Σ 4 × w(q) ] ) pour q ∈ Q(c)
        </div>
        <p>
          L&apos;écart maximal sur une question étant <code>|2 − (−2)| = 4</code>, le score est
          garanti entre <strong>0 %</strong> (opposition totale sur chaque mesure comparée) et{' '}
          <strong>100 %</strong> (accord parfait).
        </p>

        <h2>2. Gestion transparente des positions manquantes (null)</h2>
        <p>
          Aucune position politique n&apos;est inventée ou extrapolée. Si un candidat n&apos;a pas
          publié de proposition sur un sujet dans le document de référence au 13 décembre 2026 (par
          exemple pour les livrets encore « à venir » ou les programmes courts), sa position vaut{' '}
          <code>null</code>. Cette mesure est alors exclue simultanément du numérateur et du
          dénominateur, et le nombre exact de mesures comparées est affiché sous la forme{' '}
          <strong>« basé sur X/Y mesures »</strong>.
        </p>

        <h2>3. Source unique de vérité et traçabilité</h2>
        <p>
          L&apos;ensemble des fiches candidats, synthèses factuelles et URLs externes provient
          exclusivement du panorama documentaire au <strong>13 décembre 2026</strong> versionné dans
          le dépôt public (<code>docs/programmes-2027.md</code>). Un test automatisé vérifie que
          100 % des URLs publiées dans l&apos;application figurent verbatim dans ce document de
          référence.
        </p>

        <div className="accordion-group" style={{ marginTop: '1.25rem' }}>
          <details className="accordion-item" open>
            <summary className="accordion-summary">
              <span className="accordion-summary__label">
                Sources principales des {candidates.length} candidatures incluses
              </span>
              <span className="accordion-summary__meta">Liens vérifiés</span>
            </summary>
            <div className="accordion-body">
              <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'grid', gap: '0.5rem' }}>
                {candidates.map((c) => (
                  <li key={c.id}>
                    <strong>{c.name}</strong> ({c.party}) — {c.programStatus} ·{' '}
                    <a href={c.mainSourceUrl} target="_blank" rel="noopener noreferrer">
                      {c.mainSourceLabel} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </details>

          <details className="accordion-item">
            <summary className="accordion-summary">
              <span className="accordion-summary__label">
                Crédits photographiques des portraits (Wikimedia Commons)
              </span>
              <span className="accordion-summary__meta">Licences libres</span>
            </summary>
            <div className="accordion-body">
              <p style={{ margin: 0 }}>
                Les portraits sont hébergés localement dans l&apos;application (zéro appel tiers) à
                partir de fichiers libres issus de Wikimedia Commons :
              </p>
              <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'grid', gap: '0.45rem' }}>
                {candidates.map((c) => (
                  <li key={c.id}>
                    <strong>{c.name}</strong> — {c.photoCredit} ·{' '}
                    <a href={c.photoSourceUrl} target="_blank" rel="noopener noreferrer">
                      Fiche Wikimedia Commons ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </details>

          <details className="accordion-item">
            <summary className="accordion-summary">
              <span className="accordion-summary__label">
                Protection de la vie privée (zéro serveur, zéro traceur)
              </span>
              <span className="accordion-summary__meta">100 % local</span>
            </summary>
            <div className="accordion-body">
              <p style={{ margin: 0 }}>
                Cette application est entièrement statique. Aucun cookie publicitaire, outil de
                mesure d&apos;audience ou appel réseau tiers n&apos;est exécuté. Vos réponses sont
                uniquement conservées dans le stockage local (<code>localStorage</code>) de votre
                navigateur et peuvent être effacées d&apos;un clic.
              </p>
            </div>
          </details>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <button type="button" className="btn btn--primary" onClick={onStartQuiz}>
            Accéder au questionnaire →
          </button>
        </div>
      </div>
    </section>
  );
}

import type { Candidate } from '../types/election';

interface MethodologyViewProps {
  candidates: Candidate[];
  onStartQuiz: () => void;
}

export function MethodologyView({ candidates, onStartQuiz }: MethodologyViewProps) {
  return (
    <section className="section">
      <div className="container">
        <span className="hero__eyebrow">Transparence, Psychométrie &amp; Sources Primaires</span>
        <h1>Méthodologie, formule directionnelle et limites</h1>

        <div className="callout callout--alert">
          <p className="callout__title">Avertissement légal et calendrier électoral</p>
          <p>
            <strong>Initiative citoyenne indépendante</strong> — Ce site n&apos;est pas affilié au
            Gouvernement français ni au Ministère de l&apos;Intérieur. Les données reflètent
            l&apos;état des programmes et déclarations primaires au{' '}
            <strong>13 décembre 2026</strong>. À cette date, la liste officielle des candidats
            n&apos;est pas encore arrêtée par le Conseil constitutionnel (au plus tard le{' '}
            <strong>26 mars 2027</strong>, après clôture des 500 parrainages le 12 mars 2027).
          </p>
        </div>

        <h2>1. Formule d&apos;accord directionnel (sans biais neutre ni d&apos;amplitude)</h2>
        <p>
          Chaque proposition est codée sur une échelle ordinale à 5 modalités : <code>-2</code>{' '}
          (Tout à fait opposé), <code>-1</code> (Plutôt opposé), <code>0</code> (Neutre / Position
          conditionnelle ou intermédiaire explicite), <code>+1</code> (Plutôt favorable) et{' '}
          <code>+2</code> (Tout à fait favorable).
        </p>
        <ul>
          <li>
            <strong>Exclusion des positions neutres utilisateur (<code>u = 0</code>)</strong> : si
            vous choisissez <code>0</code> (« Neutre / Sans position tranchée ») ou passez la
            question, celle-ci est exclue du calcul directionnel. Un répondant neutre partout
            n&apos;obtient aucun plancher artificiel ≥ 50 % : son score reste indéterminé tant
            qu&apos;aucune orientation n&apos;est exprimée.
          </li>
          <li>
            <strong>Normalisation sur l&apos;amplitude réelle de l&apos;utilisateur</strong> : pour
            une réponse tranchée (<code>|u| ∈ {'{1, 2}'}</code>), la distance maximale est{' '}
            <code>d_max = |u| + 4</code> (soit <code>5</code> pour <code>±1</code> et{' '}
            <code>6</code> pour <code>±2</code>), supprimant le plancher de 25 % pour les réponses
            modérées.
          </li>
          <li>
            <strong>Malus de franchissement de clivage (<code>u × s &lt; 0</code>)</strong> :
            lorsque votre position et celle du candidat sont de signes strictement opposés, un malus
            de <code>+2</code> points de distance s&apos;applique. Une opposition frontale (
            <code>+1</code> vs <code>-1</code> → <strong>20 %</strong>) est ainsi nettement plus
            pénalisée qu&apos;une nuance dans le même camp (<code>+1</code> vs <code>+2</code> →{' '}
            <strong>80 %</strong>).
          </li>
          <li>
            <strong>Position conditionnelle du candidat (<code>s = 0</code>)</strong> : face à un
            utilisateur tranché, une position explicitement nuancée ou intermédiaire du candidat
            vaut exactement <strong>50 %</strong> (<code>0,5</code>).
          </li>
        </ul>
        <div className="formula-box">
          a(u, s) = 0,5 si s = 0 ; sinon max(0, 1 − [ |u − s| + (2 si u·s &lt; 0 sinon 0) ] / (|u| + 4))
          <br />
          Score(c) = 100 × [ Σ w(q) · a(u(q), s(c,q)) ] / [ Σ w(q) ] pour q ∈ Q_directionnel(c)
        </div>

        <h2>2. Pondération individuelle (×2) et Lignes rouges</h2>
        <p>
          Vous pouvez pondérer les propositions <strong>question par question</strong> (et non par
          macro-thème) :
        </p>
        <ul>
          <li>
            <strong>Standard (<code>×1</code>)</strong> : poids unitaire par défaut.
          </li>
          <li>
            <strong>Prioritaire (<code>×2</code>)</strong> : double le poids de la proposition dans
            la moyenne pondérée.
          </li>
          <li>
            <strong>Ligne rouge</strong> : double le poids (<code>×2</code>) et déclenche une{' '}
            <strong>alerte visuelle explicite</strong> sur la fiche de tout candidat en opposition de
            signe (<code>u × s &lt; 0</code>) sur cette mesure.
          </li>
        </ul>

        <h2>3. Neutralisation du null-shielding et couverture documentaire</h2>
        <p>
          Sur les 288 observations de la matrice (12 candidats × 24 propositions),{' '}
          <strong>254 positions (88,2 %)</strong> sont documentées par des sources primaires et{' '}
          <strong>34 (11,8 %)</strong> sont marquées <code>null</code> (non documenté). Afin
          d&apos;éviter qu&apos;un candidat peu documenté ne bénéficie mécaniquement d&apos;un
          effet de refuge statistique (<em>null-shielding</em>), le taux de couverture exact{' '}
          <code>X/Y mesures documentées</code> est affiché à côté de chaque score, accompagné d&apos;un
          avertissement visuel explicite dès que la couverture est{' '}
          <strong>inférieure à 75 %</strong> (par exemple 16/24 pour Raphaël Glucksmann ou Gabriel
          Attal au 13 décembre 2026).
        </p>

        <h2>4. Sources primaires &amp; limites d&apos;un codage indépendant</h2>
        <p>
          L&apos;ensemble des positions et URLs provient exclusivement de{' '}
          <code>docs/programmes-2027-primaires.md</code> (sites officiels de campagne, livrets PDF
          des partis et comptes rendus parlementaires de Public Sénat et LCP – Assemblée nationale),{' '}
          <strong>à l&apos;exclusion absolue de tout comparateur ou quiz électoral tiers</strong>.
        </p>
        <div className="callout">
          <p className="callout__title">Limites méthodologiques d&apos;un codage citoyen</p>
          <p>
            Ce codage s&apos;inspire des protocoles académiques CEVIPOF / Smartvote, mais il est
            réalisé de manière <strong>indépendante</strong> et{' '}
            <strong>n&apos;a pas été validé par les équipes de campagne</strong> des candidats.
            L&apos;interprétation d&apos;une proposition sur une échelle à 5 modalités comporte une
            part d&apos;arbitrage documentaire (explicité dans chaque justification factuelle) et
            les programmes publiés fin 2026 peuvent évoluer d&apos;ici le dépôt officiel des
            candidatures en mars 2027.
          </p>
          <p style={{ marginBottom: 0 }}>
            Vous constatez une imprécision ou une source primaire plus récente ?{' '}
            <a
              href="https://github.com/shotoly/boussole-presidentielle-2027/issues"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontWeight: 700 }}
            >
              Signaler une erreur de codage ou de source ↗
            </a>
          </p>
        </div>

        <div className="accordion-group" style={{ marginTop: '1.25rem' }}>
          <details className="accordion-item" open>
            <summary className="accordion-summary">
              <span className="accordion-summary__label">
                Sources primaires principales des {candidates.length} candidatures
              </span>
              <span className="accordion-summary__meta">Sources vérifiées</span>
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
                mesure d&apos;audience ou appel réseau tiers n&apos;est exécuté. Vos réponses,
                priorités et lignes rouges sont uniquement conservés dans le stockage local (
                <code>localStorage</code>) de votre navigateur et peuvent être effacés d&apos;un
                clic.
              </p>
            </div>
          </details>
        </div>

        <div style={{ marginTop: '2rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <button type="button" className="btn btn--primary" onClick={onStartQuiz}>
            Accéder au questionnaire →
          </button>
          <a
            href="https://github.com/shotoly/boussole-presidentielle-2027/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--secondary"
          >
            Signaler une erreur de codage ou de source ↗
          </a>
        </div>
      </div>
    </section>
  );
}

import { AGREEMENT_MATRIX } from '../engine/scoring';
import type { Candidate, ScoreValue } from '../types/election';

interface MethodologyViewProps {
  candidates: Candidate[];
  onStartQuiz: () => void;
}

const MATRIX_LEVELS: Array<{ value: ScoreValue; label: string }> = [
  { value: -2, label: '-2 (Tout à fait opposé)' },
  { value: -1, label: '-1 (Plutôt opposé)' },
  { value: 0, label: '0 (Intermédiaire / Nuancé)' },
  { value: 1, label: '+1 (Plutôt favorable)' },
  { value: 2, label: '+2 (Tout à fait favorable)' },
];

export function MethodologyView({ candidates, onStartQuiz }: MethodologyViewProps) {
  return (
    <section className="section">
      <div className="container methodology-content">
        <span className="hero__eyebrow">Transparence, Psychométrie &amp; Sources Primaires</span>
        <h1>Méthodologie, matrice d&apos;accord 5×5 et limites</h1>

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

        <h2>1. Matrice d&apos;accord 5×5 explicite</h2>
        <p>
          Chaque proposition est codée sur une échelle ordinale à 5 modalités : <code>-2</code>,{' '}
          <code>-1</code>, <code>0</code> (<strong>Position intermédiaire / Nuancée</strong>),{' '}
          <code>+1</code> et <code>+2</code>. L&apos;option <strong>« Passer / Sans avis »</strong>{' '}
          (<code>null</code>) est strictement distincte de <code>0</code> : elle est exclue du calcul,
          tandis que la position intermédiaire <code>0</code> est <strong>incluse</strong> et
          comparée via la matrice symétrique ci-dessous.
        </p>

        <div
          className="matrix-table-wrap"
          tabIndex={0}
          role="region"
          aria-labelledby="matrix-table-caption"
        >
          <table className="matrix-table">
            <caption id="matrix-table-caption">
              Table de correspondance symétrique d&apos;accord par question (en pourcentage)
            </caption>
            <thead>
              <tr>
                <th scope="col">Votre réponse \ Candidat</th>
                {MATRIX_LEVELS.map((col) => (
                  <th key={col.value} scope="col">
                    {col.value > 0 ? `+${col.value}` : col.value}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MATRIX_LEVELS.map((row) => (
                <tr key={row.value}>
                  <th scope="row">{row.label}</th>
                  {MATRIX_LEVELS.map((col) => {
                    const pct = Math.round(AGREEMENT_MATRIX[row.value][col.value] * 100);
                    return <td key={col.value}>{pct} %</td>;
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="formula-box">
          Score(c) = 100 × [ Σ w(q) · AGREEMENT_MATRIX[u(q)][s(c,q)] ] / [ Σ w(q) ] pour u(q) ≠
          null et s(c,q) ≠ null
        </div>

        <h2>2. Pondération individuelle (×2) et Veto Ligne rouge</h2>
        <p>
          Vous pouvez pondérer les propositions <strong>question par question</strong> :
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
            <strong>alerte explicite</strong> dès que le candidat est de signe opposé (
            <code>u × s &lt; 0</code>) <strong>ou</strong> adopte une position médiane (
            <code>s = 0</code>) face à une conviction tranchée (<code>|u| = 2</code>). Si la
            position du candidat n&apos;est pas documentée (<code>s = null</code>), un badge neutre{' '}
            <em>« Position non documentée sur cette ligne rouge »</em> est affiché. Un interrupteur
            activé par défaut relègue en bas du classement principal tout candidat enfreignant au
            moins une ligne rouge.
          </li>
        </ul>

        <h2>3. Couverture dynamique &amp; protection contre le biais d&apos;omission</h2>
        <p>
          Sur les 288 observations de la matrice (12 candidats × 24 propositions),{' '}
          <strong>253 positions (87,8 %)</strong> sont documentées par des sources primaires et{' '}
          <strong>35 (12,2 %)</strong> sont marquées <code>null</code> (non documenté). La
          couverture est calculée dynamiquement sur les questions auxquelles vous avez effectivement
          répondu (<code>u ≠ null</code>) :
        </p>
        <ul>
          <li>
            Si un candidat dispose de <strong>moins de 50 %</strong> de couverture dynamique ou de{' '}
            <strong>moins de 5 mesures communes</strong> avec vos réponses, il est placé dans une
            section distincte <strong>« Données insuffisantes pour un classement fiable »</strong>{' '}
            (exclu du podium).
          </li>
          <li>
            Entre 50 % et 75 % (ou lorsque sa couverture sur les 24 mesures est &lt; 75 %, comme
            pour Raphaël Glucksmann ou Gabriel Attal à 16/24 au 13 décembre 2026), un badge{' '}
            <strong>« Couverture partielle (&lt; 75 %) »</strong> signale la complétude réduite.
          </li>
        </ul>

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
          <p className="callout__footer">
            Vous constatez une imprécision ou une source primaire plus récente ?{' '}
            <a
              href="https://github.com/shotoly/boussole-presidentielle-2027/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="callout__cta-link"
            >
              Signaler une erreur de codage ou de source ↗
            </a>
          </p>
        </div>

        <div className="accordion-group methodology-accordions">
          <details className="accordion-item" open>
            <summary className="accordion-summary">
              <span className="accordion-summary__label">
                Sources primaires principales des {candidates.length} candidatures
              </span>
              <span className="accordion-summary__meta">Sources vérifiées</span>
            </summary>
            <div className="accordion-body">
              <ul className="methodology-list">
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
              <p className="accordion-body__intro">
                Les portraits sont hébergés localement dans l&apos;application (zéro appel tiers) à
                partir de fichiers libres issus de Wikimedia Commons :
              </p>
              <ul className="methodology-list">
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
              <p className="accordion-body__intro">
                Cette application est entièrement statique. Aucun cookie publicitaire, outil de
                mesure d&apos;audience ou appel réseau tiers n&apos;est exécuté. Vos réponses,
                priorités et lignes rouges sont uniquement conservés dans le stockage local (
                <code>localStorage</code>) de votre navigateur et peuvent être effacés d&apos;un
                clic.
              </p>
            </div>
          </details>
        </div>

        <div className="methodology-actions">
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

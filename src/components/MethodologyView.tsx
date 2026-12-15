import { legalConfig } from '../config/legal';
import {
  AGREEMENT_MATRIX,
  isValidScore,
  MISSING_WEIGHT_PENALTY_FACTOR,
  NON_STANDARD_ZERO_AGREEMENT,
  PRIOR_UNDOCUMENTED,
} from '../engine/scoring';
import { useIsDesktop } from '../hooks/useIsDesktop';
import type {
  Candidate,
  CandidatePosition,
  Question,
  ScoreValue,
  Theme,
} from '../types/election';

interface MethodologyViewProps {
  themes: Theme[];
  questions: Question[];
  candidates: Candidate[];
  positions: CandidatePosition[];
  expressCount: number;
  onStartQuiz: () => void;
}

const MATRIX_LEVELS: Array<{ value: ScoreValue; label: string }> = [
  { value: -2, label: '-2 (Tout à fait opposé)' },
  { value: -1, label: '-1 (Plutôt opposé)' },
  { value: 0, label: '0 (Intermédiaire / Nuancé)' },
  { value: 1, label: '+1 (Plutôt favorable)' },
  { value: 2, label: '+2 (Tout à fait favorable)' },
];

const SOURCE_TIERS: Array<{ code: string; title: string; detail: string }> = [
  {
    code: '1',
    title: 'Programme de campagne 2027 (primary_campaign_2027)',
    detail:
      'Plateforme officielle de candidature 2027, livrets programmatiques publiés ou profession de foi dédiée.',
  },
  {
    code: '2',
    title: 'Discours officiel ou texte parlementaire (primary_official_speech_or_bill)',
    detail:
      'Propositions de loi, amendements, scrutins publics, discours ou communiqués officiels datés.',
  },
  {
    code: '3',
    title: 'Plateforme de parti (party_platform_or_history)',
    detail: 'Texte doctrinal ou programme national du parti portant la candidature (2025–2026).',
  },
  {
    code: '4',
    title: 'Position antérieure 2022–2024 (historical_2022_2024)',
    detail:
      'Programme présidentiel 2022 ou vote parlementaire 2022–2024 non démenti depuis. Signalé par un badge daté et excluable en un clic dans les résultats.',
  },
  {
    code: '5',
    title: 'Source parlementaire / média de référence (secondary_parliamentary_media)',
    detail:
      'Comptes rendus de Public Sénat, LCP – Assemblée nationale ou entretiens datés et sourcés.',
  },
];

function formatFrenchPct(part: number, total: number): string {
  if (total <= 0) return '0,0';
  return ((part / total) * 100).toFixed(1).replace('.', ',');
}

export function MethodologyView({
  themes,
  questions,
  candidates,
  positions,
  expressCount,
  onStartQuiz,
}: MethodologyViewProps) {
  const isDesktop = useIsDesktop();
  const totalQuestions = questions.length;
  const totalObservations = candidates.length * totalQuestions;
  const documentedCount = positions.filter((p) => isValidScore(p.score)).length;
  const undocumentedCount = Math.max(0, totalObservations - documentedCount);
  const documentedPct = formatFrenchPct(documentedCount, totalObservations);
  const undocumentedPct = formatFrenchPct(undocumentedCount, totalObservations);
  const priorPct = Math.round(PRIOR_UNDOCUMENTED * 100);
  const nonStandardZeroPct = Math.round(NON_STANDARD_ZERO_AGREEMENT * 100);

  return (
    <section className="section section--compact-mobile">
      <div className="container methodology-content">
        <span className="hero__eyebrow">
          Transparence mathématique, niveaux de preuve &amp; gouvernance
        </span>
        <h1>Méthodologie et sources</h1>

        <div className="callout callout--compact methodology-tldr">
          <p className="callout__title">L&apos;essentiel en bref</p>
          <ul className="methodology-tldr__list">
            <li>
              <strong>Calcul transparent :</strong> matrice 5×5, équipondération des {themes.length}{' '}
              axes, fourchette d&apos;incertitude <code>[min – max]</code> et paliers d&apos;ex-æquo
              (sans prime au silence).
            </li>
            <li>
              <strong>Corpus daté :</strong> {documentedCount}/{totalObservations} positions
              documentées ({documentedPct} %) au <strong>13 décembre 2026</strong>, hors liste
              officielle du Conseil constitutionnel (mars 2027).
            </li>
            <li>
              <strong>Vie privée :</strong> 100 % local en mémoire vive (0 cookie, 0 serveur), avec
              sauvegarde 24 h uniquement sur opt-in.
            </li>
          </ul>
        </div>

        <div className="accordion-group methodology-accordions">
          <details className="accordion-item" open={isDesktop}>
            <summary className="accordion-summary">
              <span className="accordion-summary__label">
                1. Matrice d&apos;accord 5×5 &amp; modalité 0
              </span>
              <span className="accordion-summary__meta">Barème</span>
            </summary>
            <div className="accordion-body">
              <p className="accordion-body__intro">
                Chaque proposition atomique est codée sur 5 modalités : <code>-2</code>,{' '}
                <code>-1</code>, <code>0</code> (<strong>Position intermédiaire / Nuancée</strong>),{' '}
                <code>+1</code> et <code>+2</code>. L&apos;option <strong>« Passer »</strong> (
                <code>null</code>) exclut la question, tandis que <code>0</code> est inclus.
                Lorsqu&apos;un candidat est codé <code>0</code> pour une posture{' '}
                <strong>conditionnelle/locale</strong> ou un <strong>dépassement radical</strong>,
                l&apos;accord <code>0</code> contre <code>0</code> est plafonné à{' '}
                <strong>{nonStandardZeroPct} %</strong> (
                <code>{NON_STANDARD_ZERO_AGREEMENT.toFixed(2).replace('.', ',')}</code>).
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
            </div>
          </details>

          <details className="accordion-item">
            <summary className="accordion-summary">
              <span className="accordion-summary__label">
                2. Indice prudent, fourchette [min – max] &amp; équipondération
              </span>
              <span className="accordion-summary__meta">Formules</span>
            </summary>
            <div className="accordion-body">
              <p className="accordion-body__intro">
                Pour éliminer tout avantage lié au silence (<em>null-shielding</em>), toute question
                répondue mais non documentée chez un candidat (<code>W_miss</code>) entre dans le
                dénominateur (<code>MISSING_WEIGHT_PENALTY_FACTOR = {MISSING_WEIGHT_PENALTY_FACTOR.toFixed(1)}</code>)
                au prior conservateur <code>{PRIOR_UNDOCUMENTED}</code> ({priorPct} %), plafonné à
                l&apos;indice brut <code>rawProximity</code>. La fourchette <code>[min, max]</code>{' '}
                encadre le score selon que les silences vaudraient 0 % ou 100 % :
              </p>

              <div className="formula-box">
                W = W_compared + {MISSING_WEIGHT_PENALTY_FACTOR.toFixed(1)} · W_miss
                <br />
                p_eff = W_compared &gt; 0 ? min(rawProximity / 100, {PRIOR_UNDOCUMENTED}) :{' '}
                {PRIOR_UNDOCUMENTED}
                <br />
                adjustedProximity(S) = 100 × (A + p_eff · W_miss) / W
                <br />
                proximityBand(S) = [ 100 · A / W , 100 · (A + W_miss) / W ]
              </div>

              <ul className="methodology-list">
                <li>
                  <strong>Équipondération des {themes.length} axes thématiques :</strong> chaque axe
                  actif pèse <code>u_t = min(1, n_réponses(t) / 3)</code> (plein poids dès 3
                  réponses ; bascule possible vers la moyenne par question dans les résultats).
                </li>
                <li>
                  <strong>Paliers d&apos;ex-æquo dynamiques (±4 à ±12 pts) :</strong> regroupement
                  par lien complet (<em>complete-linkage</em>) selon{' '}
                  <code>
                    Δ = max(4, min(12, round(25 / √max(5, N_comp) + 0,15 × largeur_fourchette)))
                  </code>
                  . Au-delà de 25 pts d&apos;écart, la fourchette devient l&apos;indicateur principal.
                </li>
                <li>
                  <strong>Analyse de sensibilité :</strong> le classement 5×5 est comparé à une
                  distance de Manhattan et à un accord directionnel strict ; toute divergence en
                  tête affiche une alerte.
                </li>
              </ul>
            </div>
          </details>

          <details className="accordion-item">
            <summary className="accordion-summary">
              <span className="accordion-summary__label">
                3. Pondération (×2), Lignes rouges &amp; seuils de fiabilité
              </span>
              <span className="accordion-summary__meta">4 strates</span>
            </summary>
            <div className="accordion-body">
              <ul className="methodology-list">
                <li>
                  <strong>Standard (×1) &amp; Priorité (×2) :</strong> ajustent le poids{' '}
                  <code>w(q)</code> dans les sommes pondérées et la couverture dynamique pondérée.
                </li>
                <li>
                  <strong>Ligne rouge (×2 + veto) :</strong> même poids <code>×2</code> que{' '}
                  <em>Prioritaire</em>, couplé à un préordre strict en 4 strates (désactivé si votre
                  réponse est <code>0</code> ou <code>Passer</code>) :
                  <ol>
                    <li>
                      <strong>Strate 0 — Accord explicite :</strong> aucune opposition, aucun silence
                      et aucune nuance sur vos lignes rouges.
                    </li>
                    <li>
                      <strong>Strate 1 — Position nuancée (<code>s = 0</code>) :</strong> au moins une
                      position intermédiaire sur une ligne rouge.
                    </li>
                    <li>
                      <strong>Strate 2 — Silence non garanti (<code>s = null</code>) :</strong>{' '}
                      écarté en mode « Strict », classé après l&apos;accord et la nuance en mode
                      « Positions documentées uniquement ».
                    </li>
                    <li>
                      <strong>Strate 3 — Opposition explicite (<code>u × s &lt; 0</code>) :</strong>{' '}
                      toujours reléguée en dernière strate.
                    </li>
                  </ol>
                </li>
                <li>
                  <strong>Couverture &amp; échantillon minimal :</strong> sur {totalObservations}{' '}
                  observations ({candidates.length} candidats × {totalQuestions} propositions, dont{' '}
                  {expressCount} Express), <strong>{documentedCount} ({documentedPct} %)</strong>{' '}
                  sont documentées et <strong>{undocumentedCount} ({undocumentedPct} %)</strong>{' '}
                  sont codées <code>null</code>. Sous 50 % de couverture pondérée (ou &lt; 30 %
                  au-delà de 25 mesures communes) ou sous 5 mesures communes, un candidat passe en
                  « Données insuffisantes ».
                </li>
              </ul>
            </div>
          </details>

          <details className="accordion-item">
            <summary className="accordion-summary">
              <span className="accordion-summary__label">
                4. Nomenclature officielle, niveaux de preuve &amp; gel éditorial
              </span>
              <span className="accordion-summary__meta">13/12/2026</span>
            </summary>
            <div className="accordion-body">
              <p className="accordion-body__intro">
                Positions établies à partir de sources officielles et parlementaires vérifiables
                (plancher temporel : janvier 2022 ; comparateurs tiers exclus). Les étiquettes
                utilisent les <strong>5 nuances officielles du Ministère de l&apos;Intérieur</strong>{' '}
                (<em>Extrême gauche</em>, <em>Gauche</em>, <em>Centre</em>, <em>Droite</em>,{' '}
                <em>Extrême droite</em>) complétées par le groupe parlementaire factuel.
              </p>

              <ul className="methodology-list">
                {SOURCE_TIERS.map((tier) => (
                  <li key={tier.code}>
                    <strong>
                      Niveau {tier.code} — {tier.title} :
                    </strong>{' '}
                    {tier.detail}
                  </li>
                ))}
              </ul>

              <div className="callout callout--compact">
                <p className="callout__title">
                  Protocole de gel par millésime (Corpus Snapshot Freeze — 13/12/2026)
                </p>
                <p>
                  Aucune sélection par seuil de sondage a posteriori. Sont incluses au 13 décembre
                  2026 les candidatures disposant d&apos;une déclaration ou plateforme 2027 et
                  d&apos;un corpus écrit couvrant au moins 50 % des {themes.length} axes. Le panel
                  basculera sur la liste officielle du Conseil constitutionnel en mars 2027. Toute
                  évolution passe par des livraisons groupées versionnées (
                  <code>docs/CHANGELOG-CORPUS.md</code>).
                </p>
                <p className="callout__footer">
                  <strong>Signalement documentaire :</strong>{' '}
                  <a href={`mailto:${legalConfig.editorialEmail}`} className="callout__cta-link">
                    {legalConfig.editorialEmail}
                  </a>{' '}
                  (avec source primaire datée et extrait verbatim).
                </p>
              </div>
            </div>
          </details>

          <details className="accordion-item">
            <summary className="accordion-summary">
              <span className="accordion-summary__label">
                5. Sources de référence des {candidates.length} candidatures
              </span>
              <span className="accordion-summary__meta">Liens vérifiés</span>
            </summary>
            <div className="accordion-body">
              <ul className="methodology-list">
                {candidates.map((c) => (
                  <li key={c.id}>
                    <strong>{c.name}</strong> ({c.party} · {c.family}
                    {c.parliamentaryGroup ? ` · ${c.parliamentaryGroup}` : ''}) — {c.programStatus}{' '}
                    ·{' '}
                    <a
                      href={c.mainSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      referrerPolicy="no-referrer"
                    >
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
                6. Crédits photographiques (Wikimedia Commons)
              </span>
              <span className="accordion-summary__meta">Locaux</span>
            </summary>
            <div className="accordion-body">
              <p className="accordion-body__intro">
                Les portraits sont servis localement (zéro requête tiers au chargement) à partir de
                fichiers libres Wikimedia Commons :
              </p>
              <ul className="methodology-list">
                {candidates.map((c) => (
                  <li key={c.id}>
                    <strong>{c.name}</strong> — {c.photoCredit}
                    {c.photoYear ? ` (${c.photoYear})` : ''} ·{' '}
                    <a
                      href={c.photoSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      referrerPolicy="no-referrer"
                    >
                      Wikimedia Commons ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </details>

          <details className="accordion-item">
            <summary className="accordion-summary">
              <span className="accordion-summary__label">
                7. Vie privée : RAM volatile par défaut + opt-in 24 h
              </span>
              <span className="accordion-summary__meta">0 octet</span>
            </summary>
            <div className="accordion-body">
              <p className="accordion-body__intro">
                Application 100 % statique : aucun cookie, aucune télémétrie, aucun appel API
                externe, et zéro octet persistant sur disque par défaut (<code>localStorage</code>,{' '}
                <code>sessionStorage</code>, <code>IndexedDB</code> et <code>CacheStorage</code>{' '}
                vides). Vos réponses restent en mémoire vive volatile et disparaissent à la
                fermeture de l&apos;onglet. En cas d&apos;opt-in explicite, la sauvegarde locale
                expire après 24 heures et reste effaçable en un clic. Tout lien externe passe par un
                sas de confirmation (<code>no-referrer</code>).
              </p>
            </div>
          </details>
        </div>

        <div className="methodology-actions">
          <button type="button" className="btn btn--primary" onClick={onStartQuiz}>
            Accéder au questionnaire →
          </button>
          <a href={`mailto:${legalConfig.editorialEmail}`} className="btn btn--secondary">
            Rectification / Signalement
          </a>
          <a
            href="https://github.com/shotoly/boussole-presidentielle-2027"
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
            className="btn btn--tertiary"
          >
            Code source (GitHub) ↗
          </a>
        </div>
      </div>
    </section>
  );
}

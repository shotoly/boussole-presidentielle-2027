import { legalConfig } from '../config/legal';
import {
  AGREEMENT_MATRIX,
  isValidScore,
  MISSING_WEIGHT_PENALTY_FACTOR,
  PRIOR_UNDOCUMENTED,
  TIE_BAND_POINTS,
} from '../engine/scoring';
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
    detail: 'Plateforme officielle de candidature 2027, livrets programmatiques publiés ou profession de foi dédiée.',
  },
  {
    code: '2',
    title: 'Discours officiel ou texte parlementaire (primary_official_speech_or_bill)',
    detail: 'Propositions de loi, amendements, scrutins publics, discours ou communiqués officiels datés.',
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
    detail: 'Comptes rendus de Public Sénat, LCP – Assemblée nationale ou entretiens datés et sourcés.',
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
  const totalQuestions = questions.length;
  const totalObservations = candidates.length * totalQuestions;
  const documentedCount = positions.filter((p) => isValidScore(p.score)).length;
  const undocumentedCount = Math.max(0, totalObservations - documentedCount);
  const documentedPct = formatFrenchPct(documentedCount, totalObservations);
  const undocumentedPct = formatFrenchPct(undocumentedCount, totalObservations);
  const priorPct = Math.round(PRIOR_UNDOCUMENTED * 100);

  return (
    <section className="section">
      <div className="container methodology-content">
        <span className="hero__eyebrow">
          Transparence mathématique, niveaux de preuve &amp; gouvernance
        </span>
        <h1>Méthodologie, modèle de concordance et limites</h1>

        <div className="callout callout--alert">
          <p className="callout__title">Avertissement légal et calendrier électoral</p>
          <p>
            <strong>Initiative citoyenne indépendante</strong> — Ce site n&apos;est pas affilié au
            Gouvernement français, au Ministère de l&apos;Intérieur ni au Conseil constitutionnel. Les
            données reflètent l&apos;état des programmes et positions vérifiables au{' '}
            <strong>13 décembre 2026</strong>. À cette date, la liste officielle des candidats
            n&apos;est pas encore arrêtée par le Conseil constitutionnel (attendue en{' '}
            <strong>mars 2027</strong> après clôture des 500 parrainages).
          </p>
        </div>

        <h2>1. Matrice d&apos;accord 5×5 &amp; désambiguïsation de la modalité 0</h2>
        <p>
          Chaque proposition atomique est codée sur une échelle ordinale à 5 modalités :{' '}
          <code>-2</code>, <code>-1</code>, <code>0</code> (
          <strong>Position intermédiaire / Nuancée</strong>), <code>+1</code> et <code>+2</code>.
          L&apos;option <strong>« Passer / Sans avis »</strong> (<code>null</code>) exclut la
          question de votre calcul, tandis que la position <code>0</code> est{' '}
          <strong>incluse</strong>.
        </p>
        <p>
          Lorsque la position d&apos;un candidat codée <code>0</code> relève d&apos;une posture{' '}
          <strong>conditionnelle/locale</strong> (<code>conditional_or_local</code>) ou d&apos;un{' '}
          <strong>dépassement radical</strong> rejetant les deux pôles (
          <code>radical_supersede</code>), l&apos;accord <code>0</code> contre <code>0</code> est
          plafonné à <strong>50 %</strong> (<code>0,50</code>) au lieu de <code>100 %</code>.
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

        <h2>2. Indice prudent, fourchette [min – max] &amp; équipondération</h2>
        <p>
          Pour éviter qu&apos;un programme peu détaillé ne soit avantagé par le silence (biais de{' '}
          <em>null-shielding</em>), toute question à laquelle vous avez répondu mais où le candidat
          est non documenté (<code>s = null</code>, poids manquant <code>W_miss</code>) entre dans
          l&apos;estimateur bayésien via un amortissement partiel{' '}
          <code>MISSING_WEIGHT_PENALTY_FACTOR = {MISSING_WEIGHT_PENALTY_FACTOR}</code> vers le prior
          conservateur <code>PRIOR_UNDOCUMENTED = {PRIOR_UNDOCUMENTED}</code> ({priorPct} %), plafonné
          à l&apos;indice brut <code>rawProximity</code>. En parallèle, la fourchette exacte{' '}
          <code>[min, max]</code> conserve l&apos;intégralité des poids manquants (selon que les
          silences valaient 0 % ou 100 %) :
        </p>

        <div className="formula-box">
          W_eff = {MISSING_WEIGHT_PENALTY_FACTOR} · W_miss
          <br />
          adjustedProximity(S) = min(rawProximity(S), 100 × [ W_compared · (rawProximity / 100) +{' '}
          {PRIOR_UNDOCUMENTED} · W_eff ] / (W_compared + W_eff))
          <br />
          proximityBand(S) = [ 100 · Σ w(q)·a(u,s) / W_answered , 100 · (Σ w(q)·a(u,s) + W_miss) /
          W_answered ]
        </div>

        <ul>
          <li>
            <strong>Équipondération par défaut des {themes.length} axes thématiques</strong> :
            chaque axe ayant au moins une réponse utilisateur reçoit le même poids global, quelle que
            soit la répartition de vos réponses (bascule possible vers la moyenne par question dans
            les résultats).
          </li>
          <li>
            <strong>Paliers d&apos;ex-æquo (±{TIE_BAND_POINTS} pts)</strong> : les candidats dont
            l&apos;indice prudent se situe à moins de {TIE_BAND_POINTS} points du premier candidat de
            leur palier (au sein de la même strate de ligne rouge) sont regroupés visuellement sans
            médaille triomphale artificielle.
          </li>
          <li>
            <strong>Analyse de sensibilité multi-métriques</strong> : le classement principal (matrice
            5×5) est comparé en permanence à une distance linéaire de Manhattan et à un accord
            directionnel strict ; toute divergence dans le groupe de tête déclenche un avertissement
            explicite.
          </li>
        </ul>

        <h2>3. Pondération (×2), tri 3 strates des Lignes rouges &amp; seuils de fiabilité</h2>
        <ul>
          <li>
            <strong>Standard (<code>×1</code>) &amp; Prioritaire (<code>×2</code>)</strong> :
            ajustent le poids <code>w(q)</code> dans les sommes pondérées et la couverture dynamique
            pondérée (<code>weightedDynamicCoverageRate</code>).
          </li>
          <li>
            <strong>Tri 3 strates des Lignes rouges (mode « Strict » par défaut)</strong> :
            <ol>
              <li>
                <strong>Strate 0</strong> : aucune ligne rouge enfreinte et toutes documentées ;
              </li>
              <li>
                <strong>Strate 1</strong> : aucune violation constatée mais silence du candidat sur au
                moins une ligne rouge (<em>« Ligne rouge non garantie — silence du candidat »</em>) ;
              </li>
              <li>
                <strong>Strate 2</strong> : au moins une ligne rouge enfreinte (
                <code>u × s &lt; 0</code> ou <code>|u| = 2</code> face à <code>s = 0</code>).
              </li>
            </ol>
            Vous pouvez basculer vers « Positions documentées uniquement » ou « Désactivé » sur la
            page des résultats.
          </li>
          <li>
            <strong>Couverture &amp; échantillon minimal</strong> : sur les {totalObservations}{' '}
            observations ({candidates.length} candidats × {totalQuestions} propositions, dont{' '}
            {expressCount} en Mode Express), <strong>{documentedCount} ({documentedPct} %)</strong>{' '}
            sont documentées et <strong>{undocumentedCount} ({undocumentedPct} %)</strong> sont
            codées <code>null</code>. En dessous de 50 % de couverture dynamique pondérée (sauf si
            au moins 25 mesures communes et 30 % de couverture pondérée sont réunis en parcours
            étendu, toujours sous prior 0,35 et badge &lt; 75 %) ou de 5 mesures communes, un
            candidat est séparé en « Données insuffisantes ». Un bandeau non masquable avertit
            également si vous avez répondu à moins de 15 questions.
          </li>
        </ul>

        <h2>4. Sources vérifiables classées par niveau de preuve &amp; protocole 12 candidats</h2>
        <p>
          Les positions sont établies à partir de{' '}
          <strong>
            sources officielles et parlementaires vérifiables, classées par niveau de preuve
          </strong>{' '}
          (plancher temporel strict à janvier 2022 : aucune source antérieure à 2022 n&apos;est
          retenue, et les fédérations locales, pétitions isolées et comparateurs tiers sont exclus).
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

        <div className="callout">
          <p className="callout__title">
            Protocole objectif d&apos;inclusion des {candidates.length} candidatures (13/12/2026)
          </p>
          <p>
            Aucune sélection par seuil de sondage a posteriori n&apos;est pratiquée. Ont été incluses
            au 13 décembre 2026 les candidatures ou plateformes publiques remplissant cumulativement :
            (1) une déclaration publique ou une plateforme programmatique nominative dédiée à
            2027 (incluant les coalitions et retraits officiellement ratifiés au 13/12/2026), (2)
            l&apos;existence d&apos;un corpus écrit permettant de documenter au moins 50 % des{' '}
            {themes.length} axes thématiques. Le panel basculera sur la liste officielle arrêtée par
            le Conseil constitutionnel en mars 2027.
          </p>
          <p>
            Ce codage citoyen indépendant n&apos;a pas été validé par les équipes de campagne et
            comporte une part d&apos;arbitrage documentaire explicitée dans chaque fiche.
          </p>
          <p className="callout__footer">
            <strong>Droit de rectification &amp; signalement (sans compte requis) :</strong>{' '}
            écrivez à{' '}
            <a href={`mailto:${legalConfig.editorialEmail}`} className="callout__cta-link">
              {legalConfig.editorialEmail}
            </a>{' '}
            (en précisant la proposition, une source datée &ge; 2022-01 et l&apos;extrait exact).
          </p>
        </div>

        <p className="external-link-notice">
          Avertissement : les liens externes ci-dessous ouvrent des sites tiers (
          <code>no-referrer</code>) susceptibles de journaliser votre visite ou déposer leurs
          propres traceurs.
        </p>

        <div className="accordion-group methodology-accordions">
          <details className="accordion-item" open>
            <summary className="accordion-summary">
              <span className="accordion-summary__label">
                Sources de référence des {candidates.length} candidatures
              </span>
              <span className="accordion-summary__meta">Liens vérifiés</span>
            </summary>
            <div className="accordion-body">
              <ul className="methodology-list">
                {candidates.map((c) => (
                  <li key={c.id}>
                    <strong>{c.name}</strong> ({c.party} · {c.family}) — {c.programStatus} ·{' '}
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
                Crédits photographiques des portraits (Wikimedia Commons)
              </span>
              <span className="accordion-summary__meta">Hébergés localement</span>
            </summary>
            <div className="accordion-body">
              <p className="accordion-body__intro">
                Les portraits sont servis localement par l&apos;application (zéro requête tiers au
                chargement) à partir de fichiers libres Wikimedia Commons :
              </p>
              <ul className="methodology-list">
                {candidates.map((c) => (
                  <li key={c.id}>
                    <strong>{c.name}</strong> — {c.photoCredit}
                    {c.photoYear ? ` (prise de vue : ${c.photoYear})` : ''} ·{' '}
                    <a
                      href={c.photoSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      referrerPolicy="no-referrer"
                    >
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
                Vie privée : mémoire vive volatile (RAM) par défaut + opt-in 24 h
              </span>
              <span className="accordion-summary__meta">0 octet par défaut</span>
            </summary>
            <div className="accordion-body">
              <p className="accordion-body__intro">
                Application 100 % statique : aucun cookie, aucune télémétrie, aucun appel API
                externe. Par défaut, vos réponses et pondérations restent uniquement en{' '}
                <strong>mémoire vive volatile (RAM React)</strong> et sont détruites à la fermeture
                de l&apos;onglet. Si vous cochez explicitement la sauvegarde temporaire, la session
                est conservée au maximum 24 heures dans votre navigateur et peut être effacée à
                tout instant via le bouton permanent de l&apos;en-tête.
              </p>
            </div>
          </details>
        </div>

        <div className="methodology-actions">
          <button type="button" className="btn btn--primary" onClick={onStartQuiz}>
            Accéder au questionnaire →
          </button>
          <a href={`mailto:${legalConfig.editorialEmail}`} className="btn btn--secondary">
            Rectification / Signalement ({legalConfig.editorialEmail})
          </a>
          <a
            href="https://github.com/shotoly/boussole-presidentielle-2027"
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
            className="btn btn--tertiary"
          >
            Dépôt source (GitHub, site tiers) ↗
          </a>
        </div>
      </div>
    </section>
  );
}

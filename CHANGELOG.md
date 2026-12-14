# Changelog

## [3.1.0] — 2026-12-14

Gel de corpus **V3.1** (*Corpus Snapshot Freeze*, date de référence **13 décembre 2026**) et audit intégral de neutralité et de traçabilité documentaire (`docs/CHANGELOG-CORPUS.md`).

### Ajouté
- **Densité et audit complet des 1 200 positions** : passage de `701` (`58,4 %`) à **`958` positions documentées (`79,8 %`)** et `242` `null`, avec `>= 10/12` candidats documentés sur chacune des 30 questions Express et `>= 7/12` sur chacune des 100 questions Complètes, tout en maintenant des `null` honnêtes sur les silences programmatiques authentiques.
- **Ancrage sémantique (`topicKeywords`) et traçabilité renforcée** : ajout de 3 à 6 radicaux spécifiques par question vérifiés automatiquement contre chaque `verbatimQuote`, limitation stricte à `2` réutilisations maximum par `(candidat, verbatimQuote)`, et création de `docs/CHANGELOG-CORPUS.md`.
- **Protocole de gel daté (*Corpus Snapshot Freeze*)** : formalisation dans `CONTRIBUTING.md` et `docs/protocole-methodologique.md` (traitement public par *Pull Request* / *Issue* avec exigence de 2 sources indépendantes et gel entre instantanés datés).

### Modifié
- **Réécritures atomiques et parité intra-thème exacte** : suppression de toutes les formulations comparatives (« plutôt qu'… ») ou justificatives, remplacement de 8 questions sous-documentées (`Q8`, `Q10`, `Q30`, `Q37`, `Q43`, `Q68`, `Q82`, `Q86`), parité exacte `progressive_interventionist === conservative_liberal` dans chacun des 10 thèmes, correction des inversions `help.pro` / `help.con` et diversification pluraliste des `contextSources` (`3,7 %` de `*.gouv.fr`, `81,5 %` d'instituts statistiques, juridictions financières et autorités indépendantes).
- **Modèle de calcul V3.1 (`src/engine/scoring.ts`)** : alignement de la matrice d'accord (`±1 vs 0 = 55 %`, `±2 vs 0 = 30 %`, `0 vs 0` non-standard plafonné à `0,75`), du prior conservateur (`PRIOR_UNDOCUMENTED = 0,25`, `MISSING_WEIGHT_PENALTY_FACTOR = 1,0` par défaut), de l'équipondération par axe actif pondéré par $u_t = \min(1, n_t/3)$, du tri des Lignes rouges en **2 sections** avec poids neutre `×1` et alerte nuancée `s === 0`, et des paliers d'ex-æquo dynamiques (*complete-linkage* `±4 à ±12 pts`).
- **Nomenclature officielle symétrique (`src/data/candidates.json`) & niveaux de preuve** : alignement sur les 5 nuances officielles du Ministère de l'Intérieur et du Conseil d'État (`Extrême gauche`, `Gauche`, `Centre`, `Droite`, `Extrême droite`) + rattachement parlementaire factuel (`parliamentaryGroup`), reclassification sur les 5 `sourceTier` officiels (`0` `parliamentary_vote` résiduel), et application de la monotonie stricte `|score| === 2` sur toutes les positions `radical_supersede`.

## [3.0.0] — 2026-12-14

Refonte méthodologique, psychométrique, UX et juridique majeure de **Boussole 2027**.

### Ajouté
- **Double parcours de questionnaire (30 / 100 questions)** : choix entre un **Mode Express** (30 propositions, ~5 min) et un **Mode Approfondi** (100 propositions, ~15–20 min) répartis sur **10 axes thématiques équilibrés**, avec possibilité de prolonger une session Express vers les 70 questions complémentaires sans perdre ses réponses.
- **Édition directe des réponses dans l'écran des priorités** : modification sur place de chaque réponse (`-2` à `+2` ou `Passer / Sans avis`) à côté de sa pondération (`Standard ×1`, `Prioritaire ×2`, `Ligne rouge`), accompagnée de filtres par thème, par statut et d'une recherche textuelle.
- **Traçabilité documentaire granulaire (1 200 positions)** : ajout sur chaque question d'une grille d'opérationnalisation (`codingRubric`) et de sources factuelles (`contextSources`), et sur chaque position documentée (`701 / 1 200`) d'un extrait vérifiable (`verbatimQuote`), d'une justification de codage (`codingRationale`), d'une date ISO (`sourceDate >= 2022-01`) et d'un niveau de preuve (`sourceTier`).
- **Contrôles d'analyse sur l'écran Résultats** : fourchette d'incertitude exacte `[min – max %]`, regroupement par paliers d'ex-æquo (`±5` points), bascule d'équipondération par thème / par question, sélecteur de rigueur des Lignes rouges, filtre d'exclusion des positions antérieures à 2025 (`historical_2022_2024`) et filtrage individuel des candidats.
- **Conformité LCEN & Droit de rectification** : modale *Mentions légales & Confidentialité* configurable au build via variables `VITE_LEGAL_*` (`.env.example`) et procédure contradictoire publique dans `CONTRIBUTING.md` et `docs/protocole-methodologique.md`.

### Modifié
- **Modèle de calcul (`src/engine/scoring.ts`)** :
  - Passage à l'**équipondération par axe thématique actif** par défaut afin d'éliminer la pondération implicite liée au nombre de questions par thème.
  - Introduction d'un **indice ajusté bayésien** (`PRIOR_UNDOCUMENTED = 0.35`, `MISSING_WEIGHT_PENALTY_FACTOR = 0.25`) neutralisant la prime au silence (*null-shielding*) tout en préservant la hiérarchie des profils politiques réels.
  - Fermeture de l'évasion par le silence sur les **Lignes rouges** : en mode `'strict'` (défaut), un candidat non documenté (`null`) sur une ligne rouge est classé après les candidats documentés sans violation.
  - Désambiguïsation des positions `0` non standard (`conditional_or_local`, `radical_supersede`) avec plafonnement de concordance à `50 %`.
- **Neutralisation des biais de cadrage et d'acquiescement** : scission intégrale des anciennes questions composées en propositions strictement atomiques, parité structurelle des polarités sur chaque axe, affichage direct du contexte factuel sourcé, et randomisation par session (`sessionSeed`) de l'ordre des questions comme de l'ordre *Arguments favorables / opposés*.
- **Présentation des résultats** : remplacement de l'ancien podium en `%` de compatibilité par un **Indice de concordance déclarative** accompagné d'un indicateur de sensibilité multi-métriques (Manhattan et accord directionnel) et d'un avertissement sous 15 réponses.

### Sécurité & Vie privée (RGPD / LIL)
- **Zéro persistance par défaut** : suppression de toute écriture automatique dans `localStorage`. Les réponses et pondérations restent exclusivement en mémoire vive (`useState`) et disparaissent à la fermeture de l'onglet.
- **Sauvegarde locale sur opt-in explicite avec TTL 24 h** : option désactivée par défaut permettant une sauvegarde temporaire locale purgée automatiquement après 24 heures, complétée par un bouton permanent d'effacement immédiat dans l'en-tête.
- **Durcissement serveur & réseau (`nginx.conf`, `Dockerfile`)** : désactivation des journaux d'accès HTTP (`access_log off;`), masquage de version (`server_tokens off;`), application systématique de `Content-Security-Policy` (`connect-src 'none'`), `Referrer-Policy: no-referrer`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff` et `Permissions-Policy` sur l'ensemble des routes, et ajout de `referrerPolicy="no-referrer"` avec avertissement de sortie sur tous les liens externes.

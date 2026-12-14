# Changelog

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

# Protocole méthodologique — Boussole 2027

**Date de référence du corpus** : 13 décembre 2026 (mise à jour corpus V3 — 10 thèmes × 10 questions atomiques, 12 personnalités, 1 200 paires dont 701 documentées et 499 `null`).

Ce document formalise les règles éditoriales, documentaires, statistiques et mathématiques régissant la constitution du corpus, le codage des positions et le calcul des proximités politiques dans **Boussole 2027**. Il constitue la référence publique destinée aux utilisateurs, observateurs, équipes de campagne et contributeurs souhaitant vérifier ou contester un codage (voir également `CONTRIBUTING.md`).

---

## 1. Critères objectifs d'inclusion des personnalités politiques

### 1.1 Périmètre arrêté au 13 décembre 2026 (phase pré-officielle)

À la date d'arrêté du 13 décembre 2026 — soit avant l'ouverture du recueil officiel des parrainages — la liste des 12 personnalités intégrées dans le comparateur repose sur des critères objectifs et publics vérifiables :

1. **Candidature déclarée ou investiture partisane structurante** : personnalité ayant officiellement annoncé sa candidature à l'élection présidentielle de 2027, remporté une primaire nationale ou été investie par un parti ou une coalition nationale disposant d'une représentation parlementaire ou d'une implantation nationale établie.
2. **Représentation du spectre politique pluraliste** : couverture équilibrée de l'ensemble des grands courants politiques français (extrême gauche, gauche radicale et écologiste, gauche communiste, gauche sociale-démocrate, centre humaniste, centre libéral, centre droit, droite libérale, droite républicaine, droite souverainiste, droite nationale, droite identitaire) sans sélection discrétionnaire.
3. **Seuil minimal de corpus documenté** : disponibilité d'un socle public de déclarations ou de documents programmatiques vérifiables permettant de documenter au moins 15 des 30 questions du parcours Express (≥ 50 % de couverture Express).

Les situations judiciaires en cours, les procédures d'appel ou les controverses politiques individuelles ne constituent **jamais** un motif d'exclusion ou de commentaire asymétrique tant que l'inéligibilité définitive n'est pas prononcée en droit électoral applicable.

### 1.2 Nomenclature uniformisée des 12 familles politiques et portraits

Chaque fiche candidat (`src/data/candidates.json`) renseigne une famille politique normalisée et l'année exacte du portrait archivé (`photoYear`, fichiers locaux sous `public/candidates/<id>.jpg`) :

| Candidat | Parti / Mouvement | Famille normalisée | `photoYear` |
|---|---|---|---|
| Nathalie Arthaud | Lutte ouvrière (LO) | Extrême gauche | 2024 |
| Jean-Luc Mélenchon | La France insoumise (coalition Les Écologistes) | Gauche radicale & écologiste | 2026 |
| Fabien Roussel | Parti communiste français (PCF) | Gauche communiste | 2018 |
| Raphaël Glucksmann | Place publique (Primaire social-démocrate) | Gauche sociale-démocrate | 2024 |
| Dominique de Villepin | La France humaniste | Centre humaniste | 2010 |
| Gabriel Attal | Renaissance | Centre libéral | 2025 |
| Édouard Philippe | Horizons | Centre droit | 2024 |
| David Lisnard | Nouvelle Énergie | Droite libérale | 2026 |
| Bruno Retailleau | Les Républicains (LR) | Droite républicaine | 2025 |
| Nicolas Dupont-Aignan | Debout la France (DLF) | Droite souverainiste | 2019 |
| Marine Le Pen | Rassemblement national (RN) | Droite nationale | 2025 |
| Éric Zemmour | Reconquête (REC) | Droite identitaire | 2022 |

*(Note : les valeurs exactes de `photoYear` dans `src/data/candidates.json` sont `2024, 2026, 2018, 2024, 2010, 2025, 2024, 2026, 2025, 2019, 2025, 2022`.)*

### 1.3 Règle de bascule officielle de mars 2027 (Conseil constitutionnel)

Dès la publication au *Journal officiel* en mars 2027 de la liste des candidats officiellement habilités à se présenter par le **Conseil constitutionnel** (validation d'au moins 500 parrainages d'élus), le corpus bascule mécaniquement sur cette liste légale :
- Toute personnalité figurant dans la liste pré-officielle qui ne recueillerait pas les parrainages requis ou se retirerait est archivée hors comparateur principal.
- Toute candidature qualifiée par le Conseil constitutionnel qui n'était pas encore présente dans le périmètre de décembre 2026 est intégrée avec la même grille de codage et les mêmes règles de sourcing.

---

## 2. Structure du questionnaire : 10 thèmes × 10 questions atomiques

### 2.1 Découpage thématique et mode Express

Le questionnaire comprend exactement **100 questions atomiques** réparties à parité sur **10 thèmes** (10 questions par thème) couvrant l'ensemble des politiques publiques françaises :

1. `salaires-travail-emploi` — Salaires, travail & emploi
2. `fiscalite-budget-entreprises` — Fiscalité, budget & entreprises
3. `retraites-solidarites` — Retraites & solidarités
4. `sante-bioethique-societal` — Santé, bioéthique & droits sociétaux
5. `ecole-superieur-recherche` — École, enseignement supérieur & recherche
6. `energie-climat-agriculture` — Énergie, climat & agriculture
7. `logement-transports-amenagement` — Logement, transports & aménagement / Outre-mer
8. `immigration-nationalite-laicite` — Immigration, nationalité & laïcité
9. `justice-securite-institutions` — Justice, sécurité & institutions démocratiques
10. `europe-defense-diplomatie` — Union européenne, défense & diplomatie internationale

Dans chaque thème, exactement **3 questions** sont marquées `inExpressMode: true`, formant un parcours rapide de **30 questions** garantissant :
- une documentation effective d'au moins **8 candidats sur 12** sur chacune des 30 questions Express ;
- une couverture d'au moins **50 % (≥ 15/30)** pour chacun des 12 candidats pris individuellement.

### 2.2 Règles d'atomicité, de neutralité et de calibrage empirique

- **Atomicité stricte** : chaque question porte sur une proposition politique unique et homogène ; aucune question ne combine deux propositions autonomes (pas de question double).
- **Neutralité rédactionnelle** : suppression des subordonnées justificatives (« afin de… », « car… ») et des adverbes non quantifiés (« massivement », « immédiatement » sans seuil opérationnel).
- **Encadrement factuel et pluraliste (`help`)** :
  - `help.context` présente le cadre juridique ou statistique neutre, adossé à au moins une source institutionnelle datée (`help.contextSources` : Vie publique, INSEE, Service-public.gouv.fr, ministère du Travail, Parcoursup, Légifrance, etc.).
  - `help.pro` et `help.con` exposent les arguments des partisans et des opposants avec un déséquilibre de longueur strictement contenu (`|len(pro) - len(con)| / max(len(pro), len(con)) ≤ 15 %`, minimum 40 caractères chacun).
- **Grille de codage explicite (`codingRubric`)** : chaque question définit précisément les cinq ancres de l'échelle (`scaleMinus2`, `scaleMinus1`, `scale0`, `scalePlus1`, `scalePlus2`).
- **Parité de polarité et neutralité à l'acquiescement pur** :
  - Chaque thème de 10 questions respecte `|progressive_interventionist − conservative_liberal| ≤ 1`.
  - En mode Express (30 questions) comme en mode Complet (100 questions), la parité globale est exacte (`progressive_interventionist === conservative_liberal`).
  - Sous acquiescement pur (réponses uniformes `+1` partout ou `+2` partout), l'écart entre le score moyen `rawProximity` des candidats de gauche (`arthaud`, `melenchon`, `roussel`, `glucksmann`) et des candidats de droite (`lisnard`, `retailleau`, `dupont-aignan`, `le-pen`, `zemmour`) reste strictement inférieur à **6 points** en Express comme en Complet, sous pondération thématique égale et pondération par question.

---

## 3. Hiérarchie des sources, borne temporelle et traçabilité

### 3.1 Niveaux de sources (`SourceTier`)

Le corpus ne revendique **pas** une composition « 100 % sources primaires », mais distingue explicitement cinq niveaux hiérarchisés (`SourceTier`) afin d'assurer la transparence :

1. `primary_campaign_2027` : programmes officiels 2027, livrets thématiques 2025–2026, sites officiels de campagne, discours publiés.
2. `primary_official_speech_or_bill` : propositions de loi, amendements, comptes rendus parlementaires ou discours officiels datés.
3. `party_platform_or_history` : plateformes doctrinales nationales, résolutions de congrès ou communiqués nationaux publiés en 2025–2026.
4. `historical_2022_2024` : positions documentées entre `2022-01` et `2024-12` (programmes présidentiels 2022, législatives 2024 ou débats parlementaires 2022–2024) en l'absence d'actualisation 2025–2026 contraire.
5. `secondary_parliamentary_media` : articles de presse parlementaire ou institutionnelle de référence (*Public Sénat*, *LCP – Assemblée nationale*) rapportant précisément les déclarations ou votes d'un candidat.

### 3.2 Borne temporelle `2022-01`, règle symétrique `2022–2024` et exclusions strictes

- **Borne temporelle dure `2022-01`** : toute source antérieure à janvier 2022 (`2007`, `2009`, `2012`, `2017`, `2019`, etc.) non réaffirmée depuis janvier 2022 est exclue ; à défaut d'engagement récent, la paire est codée `score: null`.
- **Cohérence calendrier / `sourceTier`** : toute position documentée comporte une date ISO (`YYYY-MM` ou `YYYY-MM-DD`, comprise entre `2022-01` et `2026-12-13`). Une source antérieure à `2025-01` est obligatoirement taguée `historical_2022_2024` et aucune URL comportant `/2022/`, `/2023/` ou `/2024/` ne peut recevoir le tag `primary_campaign_2027`.
- **Symétrie d'application** : la règle de repli `historical_2022_2024` est appliquée à l'identique aux 12 candidats. Dans l'interface, l'utilisateur peut activer l'option `excludeHistoricalPre2025` pour ne retenir que les engagements `≥ 2025-01`.
- **Exclusions formelles** : sont systématiquement rejetées :
  - les pages locales de fédérations départementales (`fedeXX.*`) ;
  - les URL de pétitions militantes isolées (`/petition/`) ;
  - les comparateurs ou quiz politiques tiers.
- **Extraits factuels vérifiables (`verbatimQuote`)** : chaque position documentée (`score !== null`) comporte un extrait réel vérifiable dans `docs/programmes-2027-primaires.md` ou `docs/programmes-2027.md`, et toute URL active figure dans `docs/programmes-2027-primaires.md`.

---

## 4. Règles de codage et modèle mathématique de scoring

### 4.1 Types de positions (`positionType`) et règle de monotonie

Chaque position documentée précise son statut via `positionType` :
- `standard` : prise de position directe sur l'échelle `-2..+2`.
- `conditional_or_local` : mesure conditionnée, différée ou renvoyée à l'échelon local (ex. renvoi aux maires codé `0` sur l'encadrement des loyers).
- `radical_supersede` : position anticapitaliste ou hors-système jugeant la mesure posée insuffisante ou interne au système :
  - **Règle de monotonie** : lorsqu'un candidat soutient la direction de la mesure tout en la jugeant insuffisante (ex. dépassement anticapitaliste d'une mesure sociale ou écologique), son score est nécessairement extrême dans cette direction (`+2` ou `-2`, jamais `±1`). Le score `0` avec `radical_supersede` est réservé au rejet symétrique des deux pôles de la question (ex. refus de trancher pour ou contre le nucléaire sous le capitalisme).

### 4.2 Matrice d'accord et traitement des positions non documentées

- **Matrice d'accord (`AGREEMENT_MATRIX`)** : l'accord sur une question documentée varie de `0,00` (opposition maximale `+2` vs `-2`) à `1,00` (accord exact). Pour une position de type `'standard'`, l'accord `0 vs 0` vaut **`1,00`** (`100 %`) ; en revanche, lorsque le codage du candidat relève de `'conditional_or_local'` ou de `'radical_supersede'`, l'accord `0 vs 0` est plafonné à **`0,50`** (`50 %`) afin d'éviter qu'un renvoi local ou un rejet hors-système ne produise un accord artificiellement maximal.
- **Prior conservateur et amortissement bayésien partiel (`PRIOR_UNDOCUMENTED = 0,35`, `MISSING_WEIGHT_PENALTY_FACTOR = 0,25`)** : une position non documentée (`score: null`) n'est ni supprimée ni créditée d'un accord neutre à 50 % ; le poids manquant est amorti par un facteur `0,25` (`W_eff = 0,25 × missingWeight`, ou `0,25 × (1 - c)` via `weightedDynamicCoverageRate` sous `theme-equal`) vers une vraisemblance a priori de `0,35` et plafonné à `rawProximity`, garantissant l'invariant `minPossible <= adjustedProximity <= rawProximity <= maxPossible` sur une fourchette exacte `[minScore, maxScore]` évaluant les bornes hypothétiques `[0,00 ; 1,00]` sur l'intégralité des items manquants.
- **Seuils d'échantillon minimal (`insufficientData`)** : un candidat est isolé dans *« Données insuffisantes »* s'il compte moins de `5` mesures communes ou moins de `50 %` de couverture dynamique pondérée, sauf en parcours étendu lorsqu'il réunit au moins `25` mesures communes **et** au moins `30 %` de couverture dynamique pondérée (toujours soumis au prior `0,35` et au signalement `< 75 %`).

### 4.3 Pondération thématique, lignes rouges et robustesse

- **Pondération par défaut (`theme-equal`)** : chaque thème contribue pour `1/10` (ou `1/T` des thèmes répondus) indépendamment de la densité d'items répondus dans chaque thème ; le mode `question-weighted` permet alternativement de pondérer directement par le poids de chaque question.
- **Filtrage par lignes rouges (`redlines`) en 3 strates** : les résultats trient d'abord les candidats sans rupture de ligne rouge documentée (strate 0), puis les candidats présentant une ligne rouge non documentée (strate 1, avec avertissement), puis les candidats en opposition directe avec une ligne rouge de l'utilisateur (strate 2).
- **Bande d'égalité (`TIE_BAND_POINTS = 5`)** et **analyse de sensibilité** : les candidats situés à moins de 5 points du premier sont signalés comme statistiquement proches, et la robustesse du classement est mesurée parallèlement selon une métrique de Manhattan et une métrique directionnelle pure.

---

## 5. Procédure de rectification et de maintenance

Toute erreur factuelle, lien brisé, nouvelle prise de position postérieure au 13 décembre 2026 ou contestation argumentée d'un score peut être signalée selon la procédure décrite dans `CONTRIBUTING.md`. Chaque demande doit comporter la référence exacte `(candidateId, questionId)`, la source primaire ou parlementaire datée et l'extrait verbatim correspondant. Toute modification du corpus est soumise à la suite automatisée `src/engine/corpus.test.ts` garantissant l'intégrité des 100 questions, des 1 200 paires et de la neutralité statistique globale.
